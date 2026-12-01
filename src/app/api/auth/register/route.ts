import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket } from "mysql2";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    await initDatabase();
    const { nim, nama, email, prodi, noWa, password } = await request.json();

    if (!nim || !nama || !email) {
      return NextResponse.json(
        { success: false, message: "NIM, Nama Lengkap, dan Email wajib diisi." },
        { status: 400 }
      );
    }

    const db = getDbPool();

    // Cek duplikasi
    const [existing] = await db.query<RowDataPacket[]>(
      `SELECT id FROM mahasiswa_accounts WHERE email = ? OR nim = ? LIMIT 1`,
      [email.toLowerCase(), nim.toUpperCase()]
    );

    if (existing.length > 0) {
      return NextResponse.json(
        { success: false, message: "NIM atau Email tersebut sudah terdaftar di database." },
        { status: 409 }
      );
    }

    await db.query(
      `INSERT INTO mahasiswa_accounts (nim, nama, email, prodi, no_wa, password, auth_provider)
       VALUES (?, ?, ?, ?, ?, ?, 'mandiri')`,
      [
        nim.toUpperCase().trim(),
        nama.trim(),
        email.toLowerCase().trim(),
        prodi || "D3 Teknik Informatika",
        noWa || "081234567890",
        password || "password123",
      ]
    );

    return NextResponse.json({
      success: true,
      message: "Pendaftaran mahasiswa berhasil disimpan ke MySQL unsmadiun_id_03.",
      user: {
        nim: nim.toUpperCase().trim(),
        nama: nama.trim(),
        email: email.toLowerCase().trim(),
        prodi: prodi || "D3 Teknik Informatika",
        role: "mahasiswa",
        noWa: noWa || "081234567890",
      },
    });
  } catch (error: any) {
    console.error("Register Error:", error);
    return NextResponse.json(
      { success: false, message: "Pendaftaran gagal di database MySQL: " + error.message },
      { status: 500 }
    );
  }
}
