import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket } from "mysql2";

export const dynamic = "force-dynamic";

// GET: Ambil 15 Ruangan, Regulasi Jam & Dosen Verifikator Nyata dari MySQL
export async function GET() {
  try {
    await initDatabase();
    const db = getDbPool();

    const [ruangans] = await db.query<RowDataPacket[]>(
      `SELECT id, nama, gedung, kategori, kursi, meja, fasilitas, verifikator_default, status 
       FROM ruangans 
       ORDER BY id ASC`
    );

    const [regulasi] = await db.query<RowDataPacket[]>(
      `SELECT id, hari_jenis, nama_sesi, jam_mulai, jam_selesai, keterangan, status 
       FROM regulasi_akses 
       ORDER BY id ASC`
    );

    // HANYA ambil Dosen yang SUDAH DI-SET rolenya oleh Admin sebagai dosen_pembimbing atau pembina_hima
    const [userRows] = await db.query<RowDataPacket[]>(
      `SELECT id, name, username, email, nip, role, no_wa, tipe_user
       FROM users 
       WHERE role IN ('dosen_pembimbing', 'pembina_hima')
       ORDER BY id ASC`
    );

    const seenNipOrName = new Set<string>();
    const activeVerifikatorList: any[] = [];

    for (const u of userRows) {
      const nameKey = (u.name || u.username || "").toLowerCase();
      const nipKey = u.nip ? String(u.nip) : "";
      if (!seenNipOrName.has(nameKey) && (!nipKey || !seenNipOrName.has(nipKey))) {
        seenNipOrName.add(nameKey);
        if (nipKey) seenNipOrName.add(nipKey);
        activeVerifikatorList.push({
          id: u.id,
          nip: u.nip || `DOSEN-${u.id}`,
          nama: (u.name || u.username).replace(/^Dr\.\s+(?=Darmawan)/i, ""),
          jabatan:
            u.role === "pembina_hima"
              ? "Dosen Pembina HIMA & Ormawa"
              : "Dosen Pembimbing TA & Riset Kalab",
          role: u.role,
          email: u.email,
          noWa: u.no_wa || "081234567890",
          status: "aktif",
        });
      }
    }

    const [prodiRows] = await db.query<RowDataPacket[]>(
      `SELECT id, nama_program_studi 
       FROM program_studis 
       ORDER BY id ASC`
    );

    // Format fasilitas JSON string jika bertipe string
    const formattedRuangans = ruangans.map((r) => ({
      ...r,
      fasilitas: typeof r.fasilitas === "string" ? JSON.parse(r.fasilitas) : r.fasilitas,
    }));

    return NextResponse.json({
      success: true,
      ruangans: formattedRuangans,
      regulasi,
      verifikators: activeVerifikatorList,
      totalDosen: activeVerifikatorList.length,
      prodi: prodiRows.map((p) => p.nama_program_studi),
    });
  } catch (error: any) {
    console.error("Gagal mengambil master data:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil master data: " + error.message },
      { status: 500 }
    );
  }
}

// POST: Tambah Ruangan Baru ke Database MySQL
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = getDbPool();

    const { nama, gedung, kategori, kursi, meja, fasilitas, verifikator_default } = body;

    if (!nama || !gedung) {
      return NextResponse.json(
        { success: false, message: "Nama ruangan dan gedung wajib diisi." },
        { status: 400 }
      );
    }

    const fasJson = JSON.stringify(Array.isArray(fasilitas) ? fasilitas : ["Proyektor", "Papan Tulis"]);

    const [result] = await db.query(
      `INSERT INTO ruangans (nama, gedung, kategori, kursi, meja, fasilitas, verifikator_default, status, created_at, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 'tersedia', NOW(), NOW())`,
      [nama, gedung, kategori || "lab", kursi || 30, meja || 15, fasJson, verifikator_default || "Dosen Pembimbing TA"]
    );

    return NextResponse.json({
      success: true,
      message: `Ruangan ${nama} (${gedung}) berhasil ditambahkan ke database MySQL.`,
      id: (result as any).insertId,
    });
  } catch (error: any) {
    console.error("Gagal menambah ruangan:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menambah ruangan: " + error.message },
      { status: 500 }
    );
  }
}
