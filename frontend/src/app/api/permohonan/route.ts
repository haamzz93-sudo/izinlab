import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export const dynamic = "force-dynamic";

// GET: Ambil Seluruh Data Permohonan Izin Akses dari MySQL
export async function GET(req: Request) {
  try {
    await initDatabase();
    const db = getDbPool();

    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role");
    const nim = searchParams.get("nim");
    const verifikator = searchParams.get("verifikator");

    let query = `
      SELECT p.*, 
        DATE_FORMAT(p.tgl, '%Y-%m-%d') as tgl_formatted
      FROM permohonans p
      ORDER BY p.id DESC
    `;

    const [rows] = await db.query<RowDataPacket[]>(query);

    // Ambil detail anggota untuk tiap permohonan
    const [anggotaRows] = await db.query<RowDataPacket[]>(
      `SELECT permohonan_id, nim, nama, prodi FROM anggota_permohonans`
    );

    const anggotaMap: Record<number, any[]> = {};
    for (const a of anggotaRows) {
      if (!anggotaMap[a.permohonan_id]) {
        anggotaMap[a.permohonan_id] = [];
      }
      anggotaMap[a.permohonan_id].push({
        nim: a.nim,
        nama: a.nama,
        prodi: a.prodi,
      });
    }

    const permohonans = rows.map((r) => ({
      id: String(r.id),
      noTiket: r.no_tiket,
      no_tiket: r.no_tiket,
      jenisIzin: r.jenis_izin,
      nim: r.nim,
      nama: r.nama,
      prodi: r.prodi,
      noWa: r.no_wa,
      namaHima: r.nama_hima,
      jabatanOrmawa: r.jabatan_ormawa,
      ruang: r.ruang,
      gedung: r.gedung,
      kategori: r.kategori,
      tgl: r.tgl_formatted,
      jam: r.jam,
      agenda: r.agenda,
      peserta: r.peserta,
      anggotaLain: anggotaMap[r.id] || [],
      dosenPembimbing: r.dosen_pembimbing,
      dosenNip: r.dosen_nip,
      verifikator: r.verifikator,
      status: r.status,
      waktuValidasi: r.waktu_validasi,
      catatanVerifikator: r.catatan_verifikator,
      alasanPenolakan: r.alasan_penolakan,
      notifWaTerkirim: Boolean(r.notif_wa_terkirim),
      fasilitasTambahan: r.fasilitas_tambahan ? (typeof r.fasilitas_tambahan === 'string' ? JSON.parse(r.fasilitas_tambahan) : r.fasilitas_tambahan) : [],
      catatanFasilitas: r.catatan_fasilitas,
    }));

    return NextResponse.json({
      success: true,
      database: "MySQL Local unsmadiun_id_03 (Port 3307)",
      total: permohonans.length,
      data: permohonans,
    });
  } catch (error: any) {
    console.error("Gagal mengambil permohonan:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil data permohonan: " + error.message },
      { status: 500 }
    );
  }
}

// POST: Buat Permohonan Izin Baru ke Database MySQL
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = getDbPool();

    const {
      jenisIzin, nim, nama, prodi, noWa, namaHima, jabatanOrmawa,
      ruang, gedung, kategori, tgl, jam, agenda, peserta,
      anggotaLain, dosenPembimbing, dosenNip, dosenWa, verifikator,
      fasilitasTambahan, catatanFasilitas,
    } = body;

    if (!nim || !nama || !ruang || !tgl || !jam) {
      return NextResponse.json({ success: false, message: "Data formulir belum lengkap." }, { status: 400 });
    }

    // Generate No Tiket Otomatis
    const dateStr = (tgl || new Date().toISOString().slice(0, 10)).replace(/-/g, "");
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const noTiket = `IZN/${dateStr}/${randomSuffix}`;

    const [insertResult] = await db.query<ResultSetHeader>(
      `INSERT INTO permohonans (
        no_tiket, jenis_izin, nim, nama, prodi, no_wa, nama_hima, jabatan_ormawa,
        ruang, gedung, kategori, tgl, jam, agenda, peserta, dosen_pembimbing,
        dosen_nip, verifikator, status, fasilitas_tambahan, catatan_fasilitas
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'menunggu', ?, ?)`,
      [
        noTiket, jenisIzin || "praktikum_ta", nim, nama, prodi || "D3 Teknik Informatika",
        noWa || "081234567890", namaHima || null, jabatanOrmawa || null, ruang,
        gedung || "GEDUNG BIRU", kategori || "lab", tgl, jam, agenda || "-",
        peserta || 1, dosenPembimbing || verifikator, dosenNip || null,
        verifikator, JSON.stringify(fasilitasTambahan || []), catatanFasilitas || null
      ]
    );

    const permohonanId = insertResult.insertId;

    // Masukkan data anggota tambahan jika ada
    if (Array.isArray(anggotaLain) && anggotaLain.length > 0) {
      for (const a of anggotaLain) {
        if (a.nim && a.nama) {
          await db.query(
            `INSERT INTO anggota_permohonans (permohonan_id, nim, nama, prodi) VALUES (?, ?, ?, ?)`,
            [permohonanId, a.nim, a.nama, a.prodi || prodi || "D3 Teknik Informatika"]
          );
        }
      }
    }

    // Kirim Notifikasi WhatsApp Otomatis ke Dosen Pembimbing / Verifikator via Wablas
    try {
      const { notifyDosenNewPermohonan } = await import("@/lib/whatsapp");
      notifyDosenNewPermohonan({
        id: permohonanId,
        noTiket,
        jenisIzin,
        nim,
        nama,
        prodi,
        noWa,
        ruang,
        gedung,
        kategori,
        tgl,
        jam,
        agenda,
        peserta,
        dosenPembimbing,
        dosenNip,
        dosenWa,
        verifikator,
      }).catch((e) => console.error("Async WA to dosen error:", e));
    } catch (waErr) {
      console.error("Gagal memicu kirim WA dosen:", waErr);
    }

    const { createNotification } = await import("@/lib/notifications");
    // 1. Notifikasi khusus ke Dosen Verifikator yang dituju
    await createNotification({
      title: "Pengajuan Izin Baru",
      description: `${nama} (${nim}) mengajukan permohonan akses ${ruang}.`,
      timeLabel: noTiket,
      type: "info",
      targetRole: "dosen",
      targetName: dosenPembimbing || verifikator || "",
      targetNim: dosenNip || "",
    });
    // 2. Notifikasi konfirmasi khusus ke Mahasiswa pemohon tersebut
    await createNotification({
      title: "Permohonan Izin Terkirim",
      description: `Pengajuan akses ${ruang} (${noTiket}) berhasil dikirim dan menunggu verifikasi ${dosenPembimbing || verifikator || "Dosen"}.`,
      timeLabel: noTiket,
      type: "info",
      targetRole: "mahasiswa",
      targetNim: nim,
      targetName: nama,
    });

    return NextResponse.json({
      success: true,
      message: `Permohonan izin ${noTiket} berhasil diajukan dan disimpan di database MySQL! Notifikasi WhatsApp otomatis telah dikirimkan ke Dosen Verifikator.`,
      noTiket,
      id: permohonanId,
    });
  } catch (error: any) {
    console.error("Gagal simpan permohonan:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan permohonan: " + error.message },
      { status: 500 }
    );
  }
}

// PUT: Update Status (Verifikasi ACC / Tolak oleh Kalab / Pembina, atau Check-in Satpam)
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const db = getDbPool();

    const { id, noTiket, status, catatanVerifikator, alasanPenolakan, satpamPetugas, verifikatorName } = body;

    if (!id && !noTiket) {
      return NextResponse.json({ success: false, message: "ID atau No Tiket wajib disertakan." }, { status: 400 });
    }

    const whereClause = id ? "id = ?" : "no_tiket = ?";
    const whereVal = id || noTiket;

    // Ambil data permohonan saat ini untuk keperluan notifikasi WA
    const [existingRows] = await db.query<RowDataPacket[]>(
      `SELECT p.*, DATE_FORMAT(p.tgl, '%Y-%m-%d') as tgl_formatted FROM permohonans p WHERE ${whereClause} LIMIT 1`,
      [whereVal]
    );
    const targetPermohonan = existingRows && existingRows.length > 0 ? existingRows[0] : null;

    if (status === "disetujui") {
      await db.query(
        `UPDATE permohonans 
         SET status = 'disetujui', waktu_validasi = NOW(), catatan_verifikator = ?, notif_wa_terkirim = 1
         WHERE ${whereClause}`,
        [catatanVerifikator || "Disetujui untuk kegiatan riset/praktikum resmi.", whereVal]
      );

      // Kirim Notifikasi WhatsApp Otomatis ke Mahasiswa & Broadcast ke Seluruh WAG (Satpam & Tim)
      if (targetPermohonan) {
        try {
          const { notifyApprovalAndBroadcast } = await import("@/lib/whatsapp");
          const permData = {
            id: targetPermohonan.id,
            noTiket: targetPermohonan.no_tiket,
            nim: targetPermohonan.nim,
            nama: targetPermohonan.nama,
            noWa: targetPermohonan.no_wa,
            ruang: targetPermohonan.ruang,
            gedung: targetPermohonan.gedung,
            jam: targetPermohonan.jam,
            tgl: targetPermohonan.tgl_formatted,
            agenda: targetPermohonan.agenda,
            dosenPembimbing: targetPermohonan.dosen_pembimbing,
            verifikator: verifikatorName || targetPermohonan.verifikator,
          };
          notifyApprovalAndBroadcast(permData, verifikatorName).catch((e) =>
            console.error("Async broadcast WA approval error:", e)
          );
        } catch (waErr) {
          console.error("Gagal memicu WA approval:", waErr);
        }
      }

      const { createNotification } = await import("@/lib/notifications");
      await createNotification({
        title: "Permohonan Disetujui",
        description: `Tiket ${targetPermohonan?.no_tiket ?? whereVal} (${targetPermohonan?.ruang ?? "Ruangan"}) telah disetujui.`,
        timeLabel: "Disetujui",
        type: "success",
        targetRole: "mahasiswa",
        targetNim: targetPermohonan?.nim || "",
        targetName: targetPermohonan?.nama || "",
      });
      await createNotification({
        title: "Gate Pass Aktif (Disetujui)",
        description: `${targetPermohonan?.nama ?? "Mahasiswa"} (${targetPermohonan?.nim ?? "-"}) diizinkan mengakses ${targetPermohonan?.ruang ?? "Ruangan"} (${targetPermohonan?.no_tiket ?? whereVal}).`,
        timeLabel: "Disetujui",
        type: "success",
        targetRole: "satpam",
      });
    } else if (status === "ditolak") {
      await db.query(
        `UPDATE permohonans 
         SET status = 'ditolak', waktu_validasi = NOW(), alasan_penolakan = ?
         WHERE ${whereClause}`,
        [alasanPenolakan || "Ruangan bentrok dengan jadwal pemeliharaan rutin laboratorium.", whereVal]
      );

      // Kirim Notifikasi Penolakan ke Mahasiswa
      if (targetPermohonan) {
        try {
          const { notifyRejection } = await import("@/lib/whatsapp");
          notifyRejection(targetPermohonan, alasanPenolakan || "Ruangan bentrok dengan jadwal pemeliharaan rutin laboratorium.").catch((e) =>
            console.error("Async WA rejection error:", e)
          );
        } catch (waErr) {
          console.error("Gagal memicu WA rejection:", waErr);
        }
      }

      const { createNotification } = await import("@/lib/notifications");
      await createNotification({
        title: "Permohonan Ditolak",
        description: `Tiket ${targetPermohonan?.no_tiket ?? whereVal} (${targetPermohonan?.ruang ?? "Ruangan"}) belum dapat disetujui. Alasan: ${alasanPenolakan || "Tidak disetujui"}.`,
        timeLabel: "Ditolak",
        type: "warning",
        targetRole: "mahasiswa",
        targetNim: targetPermohonan?.nim || "",
        targetName: targetPermohonan?.nama || "",
      });
    } else if (status === "checkin") {
      await db.query(
        `UPDATE permohonans 
         SET status = 'checkin', checkin_time = NOW(), satpam_petugas = ?
         WHERE ${whereClause}`,
        [satpamPetugas || "Petugas Pos Gerbang", whereVal]
      );
    } else if (status === "selesai") {
      await db.query(
        `UPDATE permohonans 
         SET status = 'selesai', checkout_time = NOW()
         WHERE ${whereClause}`,
        [whereVal]
      );
    }

    return NextResponse.json({
      success: true,
      message: `Status permohonan berhasil diperbarui menjadi ${status} di database MySQL.`,
    });
  } catch (error: any) {
    console.error("Gagal update permohonan:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memperbarui permohonan: " + error.message },
      { status: 500 }
    );
  }
}
