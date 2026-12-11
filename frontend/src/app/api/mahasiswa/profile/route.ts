import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket } from "mysql2";

export const dynamic = "force-dynamic";

// GET: Ambil data profil mahasiswa berdasarkan email student
export async function GET(request: Request) {
  try {
    await initDatabase();
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Parameter email wajib disertakan." },
        { status: 400 }
      );
    }

    const db = getDbPool();
    const [rows] = await db.query<RowDataPacket[]>(
      "SELECT id, nim, nama, email, prodi, no_wa, auth_provider, avatar_url, created_at, updated_at FROM mahasiswa_accounts WHERE LOWER(email) = LOWER(?) LIMIT 1",
      [email.trim()]
    );

    if (rows.length > 0) {
      return NextResponse.json({
        success: true,
        mahasiswa: rows[0],
      });
    }

    return NextResponse.json({
      success: true,
      mahasiswa: null,
      message: "Data profil mahasiswa belum tersimpan di database.",
    });
  } catch (err: any) {
    console.error("Gagal mengambil data profil mahasiswa:", err);
    return NextResponse.json(
      { success: false, message: "Koneksi database MySQL gagal: " + err.message },
      { status: 500 }
    );
  }
}

// POST: Simpan dan sinkronkan data profil mahasiswa ke MySQL
export async function POST(request: Request) {
  try {
    await initDatabase();
    const body = await request.json();
    const { email, nama, nim, prodi, noWa } = body;

    if (!email || !email.endsWith("@student.uns.ac.id")) {
      return NextResponse.json(
        { success: false, message: "Email mahasiswa wajib menggunakan domain resmi @student.uns.ac.id" },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanNama = (nama || "").trim();
    const cleanNim = (nim || "").trim().toUpperCase();
    const cleanProdi = (prodi || "D3 Teknik Informatika").trim();
    const cleanNoWa = (noWa || "").trim();

    const db = getDbPool();

    // Cek apakah akun sudah ada di database
    const [existing] = await db.query<RowDataPacket[]>(
      "SELECT id FROM mahasiswa_accounts WHERE LOWER(email) = ? LIMIT 1",
      [cleanEmail]
    );

    if (existing.length > 0) {
      // Update data profil mahasiswa yang ada
      await db.query(
        "UPDATE mahasiswa_accounts SET nama = ?, nim = ?, prodi = ?, no_wa = ?, updated_at = NOW() WHERE LOWER(email) = ?",
        [cleanNama, cleanNim, cleanProdi, cleanNoWa, cleanEmail]
      );
    } else {
      // Insert baru jika belum ada
      await db.query(
        "INSERT INTO mahasiswa_accounts (nim, nama, email, prodi, no_wa, auth_provider, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 'google_sso', NOW(), NOW())",
        [cleanNim, cleanNama, cleanEmail, cleanProdi, cleanNoWa]
      );
    }

    // Buat notifikasi pembaruan profil (hanya untuk akun mahasiswa ini + Admin)
    const { createNotification } = await import("@/lib/notifications");
    await createNotification({
      title: "Profil Mahasiswa Diperbarui",
      description: `Data profil Anda (Nama: ${cleanNama || cleanEmail}) telah berhasil diperbarui.`,
      timeLabel: "Baru saja",
      type: "info",
      targetRole: "mahasiswa",
      targetEmail: cleanEmail,
      targetNim: cleanNim,
      targetName: cleanNama,
    });

    // Ambil data terbaru hasil update
    const [updated] = await db.query<RowDataPacket[]>(
      "SELECT id, nim, nama, email, prodi, no_wa, auth_provider, avatar_url FROM mahasiswa_accounts WHERE LOWER(email) = ? LIMIT 1",
      [cleanEmail]
    );

    return NextResponse.json({
      success: true,
      message: "Profil mahasiswa berhasil disimpan dan disinkronkan ke database MySQL.",
      mahasiswa: updated[0],
    });
  } catch (err: any) {
    console.error("Gagal menyimpan profil mahasiswa:", err);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan data ke MySQL: " + err.message },
      { status: 500 }
    );
  }
}
