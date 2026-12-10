import { getDbPool } from "@/lib/db";
import { RowDataPacket } from "mysql2";

export interface WablasConfig {
  server: string;
  token: string;
  secret: string;
  deviceId?: string;
  senderNumber?: string;
  groupSatpamId: string;
  groupSatpamName: string;
  groupSatpamSapaan: string;
}

// Normalisasi nomor telepon Indonesia (08... -> 628...)
export function normalizePhone(phone: string): string {
  if (!phone) return "";
  let clean = phone.replace(/[^0-9@.a-zA-Z_-]/g, "");
  // Jika ini adalah Group ID (@g.us), biarkan utuh
  if (clean.endsWith("@g.us")) {
    return clean;
  }
  // Hapus tanda '+' jika ada
  if (clean.startsWith("+")) {
    clean = clean.substring(1);
  }
  // Jika berawalan '08', ubah menjadi '628'
  if (clean.startsWith("0")) {
    clean = "62" + clean.substring(1);
  }
  return clean;
}

// Ambil konfigurasi Wablas & Group dari MySQL
export async function getWablasConfig(): Promise<{
  config: WablasConfig;
  templates: Record<string, string>;
  additionalGroups: Array<{ id: string; name: string; groupId: string; sapaan?: string; aktif: boolean }>;
}> {
  const db = getDbPool();
  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT * FROM pengaturan_sistems WHERE id = 1 LIMIT 1`
  );

  const row = rows && rows.length > 0 ? rows[0] : ({} as any);

  const config: WablasConfig = {
    server: (row.wa_gateway_server || "https://smg.wablas.com").replace(/\/+$/, ""),
    token: row.wa_gateway_token || "MBJ6HeYdeuKbVwqJe2aAweZm3WVdTpjhh3xu6fnKN0qnYB3M0wA9URU",
    secret: row.wa_api_secret_key || "9ScrDrmZ",
    deviceId: row.wa_device_id || "MLNHYR",
    senderNumber: row.wa_sender_number || "628971194648",
    groupSatpamId: row.wa_group_satpam_id || "120363401334355735@g.us",
    groupSatpamName: row.wa_group_satpam_name || "SECURITY VOKASI MADIUN",
    groupSatpamSapaan: row.wa_group_satpam_sapaan || "Petugas Keamanan & Satpam Kampus Madiun",
  };

  const templates: Record<string, string> = {
    submit_pinjam_ruang:
      row.template_izin_baru ||
      `*[MahaLab UNS] PERMOHONAN IZIN AKSES LAB BARU*\n\nYth. Bapak/Ibu {nama_verifikator},\nMahasiswa: {nama_mahasiswa} ({nim})\nRuangan: {nama_ruang} ({gedung})\nTanggal: {tanggal} ({jam})\nAgenda: {agenda}\n\nSilakan tinjau dan verifikasi permohonan melalui portal:\n{link_verifikasi}`,
    approve_pinjam_ruang:
      row.template_acc_mahasiswa ||
      `*[MahaLab UNS] IZIN AKSES DISETUJUI*\n\nYth. {nama_mahasiswa},\nPermohonan izin akses ruangan Anda telah DISETUJUI oleh {nama_verifikator}.\n\nNo. Tiket: {no_tiket}\nRuangan: {nama_ruang}\nJadwal: {tanggal} | {jam}\n\nTunjukkan e-Gate Pass resmi ini kepada Petugas Satpam di pos gerbang kampus untuk check-in:\n{link_sistem}`,
    broadcast_satpam_pass:
      row.template_gatepass_satpam ||
      `*[GATE PASS SATPAM UNS MADIUN] NOTIFIKASI IZIN AKSES VALID*\n\nKepada {sapaan_satpam},\nIzin Akses Resmi Telah Disetujui:\nTiket: {no_tiket}\nPenanggung Jawab: {nama_mahasiswa} ({nim})\nRuang: {nama_ruang} ({gedung})\nJam Akses: {jam}\nVerifikator: {nama_verifikator}\n\nMohon lakukan verifikasi check-in saat mahasiswa tiba di lokasi.\nAkses Verifikasi: {link_sistem}`,
    tolak_pinjam_ruang:
      row.template_tolak_mahasiswa ||
      `*[MahaLab UNS] PEMBERITAHUAN PENOLAKAN IZIN AKSES*\n\nYth. {nama_mahasiswa},\nPermohonan izin akses ruangan No. {no_tiket} di {nama_ruang} BELUM DAPAT DISETUJUI.\nAlasan: {alasan_penolakan}\n\nSilakan sesuaikan jadwal atau koordinasikan kembali dengan dosen pembimbing.`,
    finish_pinjam_ruang:
      row.template_pengingat_selesai ||
      `*[MahaLab UNS] PENGINGAT SELESAI AKSES RUANGAN*\n\nYth. {nama_mahasiswa} & {sapaan_satpam},\nPenggunaan fasilitas {nama_ruang} telah selesai dan kunci telah diserahterimakan di Pos Satpam. Status ruangan kembali TERSEDIA pada sistem.`,
  };

  let additionalGroups: any[] = [];
  if (row.wa_groups_json) {
    try {
      const parsed = JSON.parse(row.wa_groups_json);
      if (Array.isArray(parsed)) {
        additionalGroups = parsed;
      }
    } catch {
      // ignore
    }
  }

  return { config, templates, additionalGroups };
}

// Kirim Pesan via Wablas Gateway API
export async function sendWablasRaw({
  phone,
  message,
  penerimaNama,
  role,
  tipeNotif,
}: {
  phone: string;
  message: string;
  penerimaNama: string;
  role: string;
  tipeNotif: string;
}): Promise<{ success: boolean; message: string; responseData?: any }> {
  const db = getDbPool();
  const { config } = await getWablasConfig();

  const isGroup = phone.includes("@g.us");
  const normalizedPhone = isGroup ? phone.trim() : normalizePhone(phone);

  const authHeader = config.secret ? `${config.token}.${config.secret}` : config.token;

  let sendSuccess = false;
  let responseText = "";

  try {
    // 1. Coba Endpoint Wablas v2: POST /api/v2/send-message
    const endpointV2 = `${config.server}/api/v2/send-message`;
    const payloadV2 = {
      data: [
        {
          phone: normalizedPhone,
          message: message,
          secret: false,
          retry: false,
          isGroup: isGroup,
        },
      ],
    };

    const resV2 = await fetch(endpointV2, {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
        "User-Agent": "MahaLabPASS/UNS-Madiun",
      },
      body: JSON.stringify(payloadV2),
    });

    const resJson = await resV2.json().catch(() => null);
    responseText = resJson ? JSON.stringify(resJson) : await resV2.text().catch(() => "");

    if (resV2.ok && (resJson?.status === true || resJson?.status === "success")) {
      sendSuccess = true;
    } else {
      // 2. Jika v2 gagal, coba fallback Endpoint v1: POST /api/send-message
      const endpointV1 = `${config.server}/api/send-message`;
      const params = new URLSearchParams();
      params.append("phone", normalizedPhone);
      params.append("message", message);
      if (isGroup) {
        params.append("isGroup", "true");
      }

      const resV1 = await fetch(endpointV1, {
        method: "POST",
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "MahaLabPASS/UNS-Madiun",
        },
        body: params.toString(),
      });

      const resJsonV1 = await resV1.json().catch(() => null);
      if (resV1.ok && (resJsonV1?.status === true || resJsonV1?.status === "success")) {
        sendSuccess = true;
        responseText = JSON.stringify(resJsonV1);
      }
    }
  } catch (err: any) {
    responseText = "Connection error: " + (err.message || String(err));
  }

  // Catat riwayat pengiriman ke database MySQL wa_logs
  try {
    const logStatus = sendSuccess ? "terkirim" : "gagal: " + responseText.slice(0, 100);
    await db.query(
      `INSERT INTO wa_logs (penerima_nama, penerima_role, no_wa, tipe_notif, pesan, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [penerimaNama, role, normalizedPhone, tipeNotif, message, logStatus.slice(0, 50)]
    );
  } catch (logErr) {
    console.error("Gagal mencatat log WA ke database:", logErr);
  }

  return {
    success: sendSuccess,
    message: sendSuccess ? "Pesan WhatsApp berhasil dikirim." : responseText || "Gagal mengirim pesan WhatsApp.",
    responseData: responseText,
  };
}

// Render Template Pesan dengan Variabel Dinamis
export function renderTemplate(
  tpl: string,
  vars: Record<string, string | undefined>
): string {
  let result = tpl;
  for (const [key, value] of Object.entries(vars)) {
    const regex = new RegExp(`{${key}}`, "g");
    result = result.replace(regex, value || "");
  }
  return result;
}

// 1. Notifikasi Permohonan Baru ke Dosen Pembimbing / Verifikator
export async function notifyDosenNewPermohonan(permohonan: any) {
  const { config, templates } = await getWablasConfig();
  const db = getDbPool();

  let dosenNama = permohonan.dosenPembimbing || permohonan.verifikator || "Dosen Pembimbing";
  let dosenPhone = (permohonan.dosenWa || permohonan.dosen_wa || "").trim();

  // Jika belum ada nomor WA dari permohonan, cari dari DB
  if (!dosenPhone) {
    try {
      // 1. Cek tabel dosen_verifikators
      const [rows] = await db.query<RowDataPacket[]>(
        `SELECT no_wa, nama FROM dosen_verifikators WHERE (nip IS NOT NULL AND nip != '' AND nip = ?) OR nama LIKE ? LIMIT 1`,
        [permohonan.dosenNip || "", `%${dosenNama}%`]
      );
      if (rows && rows.length > 0 && rows[0].no_wa) {
        dosenPhone = rows[0].no_wa;
        dosenNama = rows[0].nama || dosenNama;
      } else {
        // 2. Cek tabel users
        const [uRows] = await db.query<RowDataPacket[]>(
          `SELECT no_wa AS target_wa, COALESCE(name, username) AS target_nama 
           FROM users 
           WHERE (nip IS NOT NULL AND nip != '' AND nip = ?) 
              OR name LIKE ? 
              OR username LIKE ?
           LIMIT 1`,
          [permohonan.dosenNip || "", `%${dosenNama}%`, `%${dosenNama}%`]
        );
        if (uRows && uRows.length > 0 && uRows[0].target_wa) {
          dosenPhone = uRows[0].target_wa;
          dosenNama = uRows[0].target_nama || dosenNama;
        }
      }
    } catch (e) {
      console.warn("Lookup dosen phone notice:", e);
    }
  }

  // Fallback cerdas jika DB belum mengembalikan nomor
  if (!dosenPhone) {
    if (dosenNama.toLowerCase().includes("test")) {
      dosenPhone = "085231287023"; // Test User
    } else {
      dosenPhone = "085648918953"; // Pak Darmawan
    }
  }

  const message = renderTemplate(templates.submit_pinjam_ruang, {
    nama_verifikator: dosenNama,
    nama_mahasiswa: permohonan.nama,
    nim: permohonan.nim,
    nama_ruang: permohonan.ruang,
    gedung: permohonan.gedung,
    tanggal: permohonan.tgl,
    jam: permohonan.jam,
    agenda: permohonan.agenda,
    link_verifikasi: `https://izinlab.unsmadiun.id/login?redirect=/dashboard`,
    link_sistem: `https://izinlab.unsmadiun.id/surat/${permohonan.noTiket || permohonan.no_tiket}`,
  });

  return await sendWablasRaw({
    phone: dosenPhone,
    message,
    penerimaNama: dosenNama,
    role: "Dosen Pembimbing / Kalab",
    tipeNotif: "submit_pinjam_ruang",
  });
}

// 2. Notifikasi Persetujuan (ACC Dosen) ke Mahasiswa & Broadcast ke Seluruh WAG (Satpam & Tim)
const DEFAULT_BROADCAST_SATPAM_TEMPLATE =
  `*[GATE PASS SATPAM UNS MADIUN] NOTIFIKASI IZIN AKSES VALID*\n\nKepada {sapaan_satpam},\nIzin Akses Resmi Telah Disetujui:\nTiket: {no_tiket}\nPenanggung Jawab: {nama_mahasiswa} ({nim})\nRuang: {nama_ruang} ({gedung})\nJam Akses: {jam}\nVerifikator: {nama_verifikator}\n\nMohon lakukan verifikasi check-in saat mahasiswa tiba di lokasi.\nAkses Verifikasi: {link_sistem}`;

const DEFAULT_TOLAK_TEMPLATE =
  `*[MahaLab UNS] PEMBERITAHUAN PENOLAKAN IZIN AKSES*\n\nYth. {nama_mahasiswa},\nPermohonan izin akses ruangan No. {no_tiket} di {nama_ruang} BELUM DAPAT DISETUJUI.\nAlasan: {alasan_penolakan}\n\nSilakan sesuaikan jadwal atau koordinasikan kembali dengan dosen pembimbing.`;

async function verifyPermohonanStatusInDb(
  permohonan: any,
  expectedStatus: "disetujui" | "ditolak"
): Promise<{ valid: boolean; actualStatus: string | null }> {
  const db = getDbPool();
  const noTiket = permohonan?.noTiket || permohonan?.no_tiket;
  const id = permohonan?.id;

  if (!id && !noTiket) {
    return { valid: false, actualStatus: null };
  }

  const [rows] = await db.query<RowDataPacket[]>(
    id
      ? "SELECT status FROM permohonans WHERE id = ? LIMIT 1"
      : "SELECT status FROM permohonans WHERE no_tiket = ? LIMIT 1",
    [id || noTiket]
  );

  const actualStatus = rows && rows.length > 0 ? String(rows[0].status) : null;
  return { valid: actualStatus === expectedStatus, actualStatus };
}

export async function notifyApprovalAndBroadcast(permohonan: any, verifikatorName?: string) {
  const noTiket = permohonan.noTiket || permohonan.no_tiket;
  const statusCheck = await verifyPermohonanStatusInDb(permohonan, "disetujui");
  if (!statusCheck.valid) {
    console.warn(
      `[WA GUARD] Batal kirim notifyApprovalAndBroadcast untuk ${noTiket}: status DB='${statusCheck.actualStatus}', diharapkan='disetujui'`
    );
    return [{ target: "guard", aborted: true, reason: `Status DB saat ini '${statusCheck.actualStatus}'` }];
  }

  const { config, templates, additionalGroups } = await getWablasConfig();

  const rawSatpamTpl = templates.broadcast_satpam_pass || DEFAULT_BROADCAST_SATPAM_TEMPLATE;
  const safeSatpamTpl =
    /PENOLAKAN|BELUM DAPAT DISETUJUI|\{alasan_penolakan\}/i.test(rawSatpamTpl)
      ? DEFAULT_BROADCAST_SATPAM_TEMPLATE
      : rawSatpamTpl;

  const verifikator = verifikatorName || permohonan.dosenPembimbing || permohonan.verifikator || "Dosen Pembimbing";
  const linkSurat = `https://izinlab.unsmadiun.id/surat/${noTiket}`;

  const results: any[] = [];

  // A. Kirim ke Mahasiswa Pemohon
  if (permohonan.noWa || permohonan.no_wa) {
    const studentMsg = renderTemplate(templates.approve_pinjam_ruang, {
      nama_mahasiswa: permohonan.nama,
      nama_verifikator: verifikator,
      no_tiket: noTiket,
      nama_ruang: permohonan.ruang,
      gedung: permohonan.gedung,
      tanggal: permohonan.tgl,
      jam: permohonan.jam,
      link_sistem: linkSurat,
    });

    const resStudent = await sendWablasRaw({
      phone: permohonan.noWa || permohonan.no_wa,
      message: studentMsg,
      penerimaNama: permohonan.nama,
      role: "Mahasiswa Pemohon",
      tipeNotif: "approve_pinjam_ruang",
    });
    results.push({ target: "mahasiswa", phone: permohonan.noWa || permohonan.no_wa, ...resStudent });
  }

  // B. Kirim ke Rekan Mahasiswa Tambahan jika ada nomor WA
  if (Array.isArray(permohonan.anggotaLain)) {
    for (const a of permohonan.anggotaLain) {
      if (a.noWa || a.no_wa) {
        const memberMsg = `*[MahaLab UNS] PERIZINAN RUANG TIM DISETUJUI*\nHalo ${a.nama},\nAnda terdaftar sebagai anggota peminjaman ruang ${permohonan.ruang} oleh ${permohonan.nama} (Tiket: ${noTiket}). Izin telah disetujui resmi oleh ${verifikator}.\nJadwal: ${permohonan.tgl} | ${permohonan.jam}\nSurat: ${linkSurat}`;
        await sendWablasRaw({
          phone: a.noWa || a.no_wa,
          message: memberMsg,
          penerimaNama: a.nama,
          role: "Anggota Mahasiswa",
          tipeNotif: "approve_anggota_tim",
        });
      }
    }
  }

  // C. Kirim Broadcast ke WAG Satpam Utama
  const satpamMsg = renderTemplate(safeSatpamTpl, {
    sapaan_satpam: config.groupSatpamSapaan,
    no_tiket: noTiket,
    nama_mahasiswa: permohonan.nama,
    nim: permohonan.nim,
    nama_ruang: permohonan.ruang,
    gedung: permohonan.gedung,
    jam: permohonan.jam,
    tanggal: permohonan.tgl,
    nama_verifikator: verifikator,
    link_sistem: linkSurat,
  });

  const resSatpam = await sendWablasRaw({
    phone: config.groupSatpamId,
    message: satpamMsg,
    penerimaNama: config.groupSatpamName,
    role: "WAG Satpam",
    tipeNotif: "broadcast_satpam_pass",
  });
  results.push({ target: "wag_satpam", phone: config.groupSatpamId, ...resSatpam });

  // D. Kirim ke Seluruh WhatsApp Group Tambahan yang Aktif (Multi-Group)
  for (const grp of additionalGroups) {
    if (grp.aktif && grp.groupId && grp.groupId !== config.groupSatpamId) {
      const customSapaan = grp.sapaan || `Tim ${grp.name}`;
      const grpMsg = renderTemplate(safeSatpamTpl, {
        sapaan_satpam: customSapaan,
        no_tiket: noTiket,
        nama_mahasiswa: permohonan.nama,
        nim: permohonan.nim,
        nama_ruang: permohonan.ruang,
        gedung: permohonan.gedung,
        jam: permohonan.jam,
        tanggal: permohonan.tgl,
        nama_verifikator: verifikator,
        link_sistem: linkSurat,
      });

      const resGrp = await sendWablasRaw({
        phone: grp.groupId,
        message: grpMsg,
        penerimaNama: grp.name,
        role: "WAG Koordinasi",
        tipeNotif: "broadcast_group_tambahan",
      });
      results.push({ target: "wag_tambahan", name: grp.name, phone: grp.groupId, ...resGrp });
    }
  }

  return results;
}

// 3. Notifikasi Penolakan Izin ke Mahasiswa
export async function notifyRejection(permohonan: any, alasanPenolakan: string) {
  const noTiket = permohonan.noTiket || permohonan.no_tiket;
  const statusCheck = await verifyPermohonanStatusInDb(permohonan, "ditolak");
  if (!statusCheck.valid) {
    console.warn(
      `[WA GUARD] Batal kirim notifyRejection untuk ${noTiket}: status DB='${statusCheck.actualStatus}', diharapkan='ditolak'`
    );
    return { status: false, aborted: true, reason: `Status DB saat ini '${statusCheck.actualStatus}'` };
  }

  const { templates } = await getWablasConfig();
  const rawTolakTpl = templates.tolak_pinjam_ruang || DEFAULT_TOLAK_TEMPLATE;
  const safeTolakTpl =
    /IZIN AKSES DISETUJUI/i.test(rawTolakTpl) && !/BELUM DAPAT DISETUJUI/i.test(rawTolakTpl)
      ? DEFAULT_TOLAK_TEMPLATE
      : rawTolakTpl;

  const message = renderTemplate(safeTolakTpl, {
    nama_mahasiswa: permohonan.nama,
    no_tiket: noTiket,
    nama_ruang: permohonan.ruang,
    alasan_penolakan: alasanPenolakan || "Jadwal bertabrakan dengan agenda lain atau pemeliharaan laboratorium.",
  });

  return await sendWablasRaw({
    phone: permohonan.noWa || permohonan.no_wa,
    message,
    penerimaNama: permohonan.nama,
    role: "Mahasiswa Pemohon",
    tipeNotif: "tolak_pinjam_ruang",
  });
}

// 5. Pengingat Sisa Waktu 15 Menit ke Mahasiswa & Grup Satpam
export async function notifyReminder15Min(permohonan: any, jamSelesai: string) {
  const { config } = await getWablasConfig();
  const noTiket = permohonan.noTiket || permohonan.no_tiket;
  const results: any[] = [];

  if (permohonan.noWa || permohonan.no_wa) {
    const studentMsg = `*[MahaLab UNS] PENGINGAT SISA WAKTU 15 MENIT*\n\nYth. ${permohonan.nama} (${permohonan.nim}),\nWaktu izin akses ruangan Anda akan berakhir dalam *15 menit* lagi.\n\nNo. Tiket: ${noTiket}\nRuangan: ${permohonan.ruang} (${permohonan.gedung})\nBatas Waktu: ${jamSelesai} WIB\n\nMohon segera merapikan peralatan, mematikan lampu/AC, dan mengembalikan kunci ruangan ke Pos Satpam tepat waktu.`;

    const resStudent = await sendWablasRaw({
      phone: permohonan.noWa || permohonan.no_wa,
      message: studentMsg,
      penerimaNama: permohonan.nama,
      role: "Mahasiswa Pemohon",
      tipeNotif: "reminder_15m_mahasiswa",
    });
    results.push({ target: "mahasiswa", ...resStudent });
  }

  if (config.groupSatpamId) {
    const satpamMsg = `*[MahaLab UNS] INFO SISA WAKTU 15 MENIT*\n\nKepada ${config.groupSatpamSapaan},\nPeminjaman ruangan berikut akan berakhir dalam *15 menit*:\n\nTiket: ${noTiket}\nMahasiswa: ${permohonan.nama} (${permohonan.nim})\nRuangan: ${permohonan.ruang} (${permohonan.gedung})\nSelesai: ${jamSelesai} WIB\n\nMohon bersiap untuk serah terima kunci dan proses selesai di sistem.`;

    const resSatpam = await sendWablasRaw({
      phone: config.groupSatpamId,
      message: satpamMsg,
      penerimaNama: config.groupSatpamName,
      role: "WAG Satpam",
      tipeNotif: "reminder_15m_satpam",
    });
    results.push({ target: "wag_satpam", ...resSatpam });
  }

  return results;
}

// 4. Notifikasi Reminder Segera Selesai (H-1 Jam & Jam Selesai Sesuai Arahan Pak Darmawan)
export async function sendReminderPermohonan(
  permohonan: any,
  type: "h-1" | "jam_selesai"
) {
  const { config, additionalGroups } = await getWablasConfig();

  const noTiket = permohonan.noTiket || permohonan.no_tiket;
  let studentMsg = "";
  let groupMsg = "";

  if (type === "h-1") {
    studentMsg = `*[MahaLab UNS] PENGINGAT H-1 JAM SEGERA SELESAI*\nHalo kak ${permohonan.nama},\nSatu jam lagi waktu izin akses di ruangan *${permohonan.ruang}* akan berakhir (Jadwal: ${permohonan.jam}).\nMohon bersiap merapikan peralatan dan mengosongkan ruangan tepat waktu sesuai batas jam malam kampus.`;

    groupMsg = `*[MahaLab UNS] PENGINGAT H-1 JAM AKSES RUANGAN*\nKepada ${config.groupSatpamSapaan} & Dosen Pembimbing,\nIzin akses ruang *${permohonan.ruang}* (Tiket: ${noTiket} - PIC: ${permohonan.nama}) akan selesai 1 jam lagi (${permohonan.jam}). Petugas jaga pos dapat bersiap untuk serah terima kunci.`;
  } else {
    studentMsg = `*[MahaLab UNS] PENGINGAT WAKTU AKSES RUANGAN TELAH BERAKHIR*\nYth. ${permohonan.nama},\nWaktu izin akses ruangan *${permohonan.ruang}* telah BERAKHIR saat ini (${permohonan.jam}).\nMohon segera meninggalkan ruangan, memastikan lampu/AC telah dimatikan, dan mengembalikan kunci ke Pos Keamanan Satpam.`;

    groupMsg = `*[MahaLab UNS] PENGINGAT WAKTU AKSES SELESAI*\nKepada ${config.groupSatpamSapaan},\nWaktu izin akses di *${permohonan.ruang}* (Tiket: ${noTiket} - PIC: ${permohonan.nama}) telah BERAKHIR. Mohon verifikasi pengembalian kunci dan penutupan fasilitas di Pos Satpam.`;
  }

  const results: any[] = [];

  // Kirim ke Mahasiswa Pemohon
  if (permohonan.noWa || permohonan.no_wa) {
    const resMhs = await sendWablasRaw({
      phone: permohonan.noWa || permohonan.no_wa,
      message: studentMsg,
      penerimaNama: permohonan.nama,
      role: "Mahasiswa Pemohon",
      tipeNotif: `reminder_${type}_mahasiswa`,
    });
    results.push({ target: "mahasiswa", ...resMhs });
  }

  // Kirim ke Dosen Pembimbing / Verifikator
  try {
    const db = getDbPool();
    let dosenWa = permohonan.dosenWa || permohonan.dosen_wa;
    let dosenNama = permohonan.dosenPembimbing || permohonan.dosen_pembimbing || permohonan.verifikator || "Dosen Pembimbing";

    if (!dosenWa && (permohonan.dosenPembimbing || permohonan.dosen_pembimbing)) {
      const dName = permohonan.dosenPembimbing || permohonan.dosen_pembimbing;
      const [uRows] = await db.query<RowDataPacket[]>(
        `SELECT no_wa, name as nama FROM users WHERE name LIKE ? AND (no_wa IS NOT NULL AND no_wa != '') LIMIT 1`,
        [`%${dName}%`]
      );
      if (uRows && uRows.length > 0) {
        dosenWa = uRows[0].no_wa;
        dosenNama = uRows[0].nama;
      }
    }

    if (dosenWa) {
      const dosenMsg =
        type === "h-1"
          ? `*[MahaLab UNS] PENGINGAT H-1 JAM SELESAI AKSES*\nYth. Bapak/Ibu ${dosenNama},\nIzin akses ruang *${permohonan.ruang}* (Tiket: ${noTiket} - Mahasiswa: ${permohonan.nama}) akan selesai 1 jam lagi (${permohonan.jam}). Mahasiswa diarahkan merapikan fasilitas dan mengembalikan kunci ke Satpam.`
          : `*[MahaLab UNS] PENGINGAT WAKTU AKSES RUANGAN SELESAI*\nYth. Bapak/Ibu ${dosenNama},\nWaktu izin akses di *${permohonan.ruang}* (Tiket: ${noTiket} - Mahasiswa: ${permohonan.nama}) telah BERAKHIR (${permohonan.jam}). Penggunaan fasilitas dinyatakan selesai.`;

      const resDosen = await sendWablasRaw({
        phone: dosenWa,
        message: dosenMsg,
        penerimaNama: dosenNama,
        role: "Dosen Verifikator",
        tipeNotif: `reminder_${type}_dosen`,
      });
      results.push({ target: "dosen", phone: dosenWa, ...resDosen });
    }
  } catch (errDosen) {
    console.error("Gagal mengirim reminder ke dosen:", errDosen);
  }

  // Kirim ke WAG Satpam
  const resSatpam = await sendWablasRaw({
    phone: config.groupSatpamId,
    message: groupMsg,
    penerimaNama: config.groupSatpamName,
    role: "WAG Satpam",
    tipeNotif: `reminder_${type}_satpam`,
  });
  results.push({ target: "wag_satpam", ...resSatpam });

  // Kirim ke seluruh WAG tambahan yang aktif
  for (const grp of additionalGroups) {
    if (grp.aktif && grp.groupId && grp.groupId !== config.groupSatpamId) {
      const resGrp = await sendWablasRaw({
        phone: grp.groupId,
        message: groupMsg,
        penerimaNama: grp.name,
        role: "WAG Koordinasi",
        tipeNotif: `reminder_${type}_group_tambahan`,
      });
      results.push({ target: "wag_tambahan", name: grp.name, ...resGrp });
    }
  }

  return results;
}
