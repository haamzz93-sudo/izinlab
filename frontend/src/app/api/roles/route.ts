import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export const dynamic = "force-dynamic";

// GET: Ambil 7 Role & Permissions Resmi dari Database MySQL
export async function GET() {
  try {
    await initDatabase();
    const db = getDbPool();

    const [roles] = await db.query<RowDataPacket[]>(
      `SELECT id, role_key, nama_role, deskripsi, kategori, jumlah_pengguna, permissions 
       FROM roles_permissions 
       ORDER BY id ASC`
    );

    const formattedRoles = roles.map((r) => ({
      id: r.id,
      role_key: r.role_key,
      nama_role: r.nama_role,
      deskripsi: r.deskripsi,
      kategori: r.kategori,
      jumlah_pengguna: r.jumlah_pengguna,
      permissions: typeof r.permissions === "string" ? JSON.parse(r.permissions) : r.permissions,
    }));

    return NextResponse.json({
      success: true,
      database: "MySQL Local unsmadiun_id_03 (Port 3307)",
      total: formattedRoles.length,
      roles: formattedRoles,
    });
  } catch (error: any) {
    console.error("Gagal mengambil data roles:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil data roles: " + error.message },
      { status: 500 }
    );
  }
}

// PUT: Perbarui Permissions atau Deskripsi Role
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const db = getDbPool();

    const { role_key, nama_role, deskripsi, permissions } = body;

    if (!role_key) {
      return NextResponse.json({ success: false, message: "Kunci role wajib disertakan." }, { status: 400 });
    }

    const permJson = JSON.stringify(Array.isArray(permissions) ? permissions : []);

    await db.query(
      `UPDATE roles_permissions 
       SET nama_role = COALESCE(?, nama_role),
           deskripsi = COALESCE(?, deskripsi),
           permissions = ?
       WHERE role_key = ?`,
      [nama_role, deskripsi, permJson, role_key]
    );

    return NextResponse.json({
      success: true,
      message: `Hak akses role ${role_key} berhasil diperbarui di database.`,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: "Gagal memperbarui role: " + error.message },
      { status: 500 }
    );
  }
}
