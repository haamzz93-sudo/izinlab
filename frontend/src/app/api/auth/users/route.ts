import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket } from "mysql2";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await initDatabase();
    const db = getDbPool();

    // Ambil seluruh akun staf & dosen riil dari MySQL unsmadiun_id_03
    const [staffRows] = await db.query<RowDataPacket[]>(
      `SELECT id, name, username, email, role, nip, no_wa, tipe_user FROM users 
       ORDER BY id ASC`
    );

    // Ambil seluruh akun mahasiswa riil dari MySQL
    const [mhsRows] = await db.query<RowDataPacket[]>(
      `SELECT id, nim, nama, email, prodi, no_wa FROM mahasiswa_accounts 
       ORDER BY id ASC`
    );

    return NextResponse.json({
      success: true,
      database: "MySQL Local unsmadiun_id_03 (Port 3307)",
      staff: staffRows,
      students: mhsRows,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
