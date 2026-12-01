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
      anggotaLain, dosenPembimbing, dosenNip, verifikator,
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

    // Rekam Log Notifikasi WhatsApp ke Verifikator
    await db.query(
      `INSERT INTO wa_logs (penerima_nama, penerima_role, no_wa, tipe_notif, pesan, status)
       VALUES (?, 'Dosen Pembimbing / Kalab', ?, 'Perizinan Baru', ?, 'terkirim')`,
      [
        verifikator,
        "085648918953",
        `[MahaLab UNS] Permohonan izin akses baru di ${ruang} oleh ${nama} (${nim}) menunggu verifikasi Anda.`
      ]
    );

    return NextResponse.json({
      success: true,
      message: `Permohonan izin ${noTiket} berhasil diajukan dan disimpan di database MySQL!`,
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

    const { id, noTiket, status, catatanVerifikator, alasanPenolakan, satpamPetugas } = body;

    if (!id && !noTiket) {
      return NextResponse.json({ success: false, message: "ID atau No Tiket wajib disertakan." }, { status: 400 });
    }

    const whereClause = id ? "id = ?" : "no_tiket = ?";
    const whereVal = id || noTiket;

    if (status === "disetujui") {
      await db.query(
        `UPDATE permohonans 
         SET status = 'disetujui', waktu_validasi = NOW(), catatan_verifikator = ?, notif_wa_terkirim = 1
         WHERE ${whereClause}`,
        [catatanVerifikator || "Disetujui untuk kegiatan riset/praktikum resmi.", whereVal]
      );

      // Log kirim Gate Pass ke Mahasiswa & Satpam
      await db.query(
        `INSERT INTO wa_logs (penerima_nama, penerima_role, no_wa, tipe_notif, pesan, status)
         VALUES ('Mahasiswa Pemohon', 'Mahasiswa', '081234567890', 'Approval Izin', 'Permohonan izin Anda telah DISETUJUI. e-Gate Pass resmi telah diterbitkan.', 'terkirim'),
                ('Pos Jaga Keamanan Satpam', 'Satpam Pos Gerbang', '082245891102', 'Gate Pass Masuk', 'Gate Pass Valid Disetujui: Akses ruang diizinkan malam ini.', 'terkirim')`
      );
    } else if (status === "ditolak") {
      await db.query(
        `UPDATE permohonans 
         SET status = 'ditolak', waktu_validasi = NOW(), alasan_penolakan = ?
         WHERE ${whereClause}`,
        [alasanPenolakan || "Ruangan bentrok dengan jadwal pemeliharaan rutin laboratorium.", whereVal]
      );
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
