import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export const dynamic = "force-dynamic";

// GET: Ambil Seluruh Data Dosen, Tendik & Super Admin dari Database Asli MySQL
export async function GET() {
  try {
    await initDatabase();
    const db = getDbPool();

    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT id, name, username, email, role, nip, no_wa, tipe_user, status, created_at 
       FROM users 
       ORDER BY id ASC`
    );

    return NextResponse.json({
      success: true,
      database: "MySQL Local unsmadiun_id_03 (Port 3307)",
      total: rows.length,
      users: rows.map((u) => {
        let label = "Civitas";
        if (u.role === "admin_prodi") label = "Admin Prodi";
        else if (u.role === "super_admin" || u.role === "admin") label = "Super Admin";
        else if (u.role === "satpam" || u.role === "bmn") label = "Satpam / BMN";
        else if (u.role === "pembina_hima") label = "Dosen Pembina HIMA";
        else if (u.role === "dosen_pembimbing") label = "Dosen Pembimbing TA";
        else if (u.role === "dosen") label = "Dosen Pengajar";
        else if (u.role === "tendik") label = "Tendik";
        else if (u.role === "mahasiswa") label = "Mahasiswa";
        else if (u.role === "kahim") label = "Ketua HIMA";
        else if (u.tipe_user === "dosen") label = "Dosen Pengajar";

        return {
          id: u.id,
          nama: u.name,
          username: u.username || "",
          email: u.email,
          nim_nip: u.nip || "-",
          role: u.role || (u.tipe_user === "dosen" ? "dosen" : "civitas"),
          nama_role: label,
          tipe_user: u.tipe_user || (u.role === "admin" || u.role === "super_admin" ? "admin" : "dosen"),
          prodi: "D3 Teknik Informatika",
          status: u.status || "aktif",
          no_wa: u.no_wa || "-",
        };
      }),
    });
  } catch (error: any) {
    console.error("Gagal mengambil data users:", error);
    return NextResponse.json(
      { success: false, message: "Database error: " + error.message },
      { status: 500 }
    );
  }
}

// POST: Ubah / Set Data & Role Pengguna Langsung ke Database MySQL (Konsep Ruangku UNS)
export async function POST(request: Request) {
  try {
    await initDatabase();
    const body = await request.json();
    const { id, name, nip, email, role, tipe_user, no_wa } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID pengguna wajib disertakan." },
        { status: 400 }
      );
    }

    const db = getDbPool();

    // Tentukan tipe_user otomatis jika relevan dengan role
    let computedTipeUser = tipe_user;
    if (role === "dosen_pembimbing" || role === "pembina_hima" || role === "dosen") {
      computedTipeUser = "dosen";
    } else if (role === "mahasiswa" || role === "kahim") {
      computedTipeUser = "mahasiswa";
    } else if (role === "satpam") {
      computedTipeUser = "satpam";
    } else if (role === "super_admin" || role === "admin_prodi") {
      computedTipeUser = "admin";
    }

    const [result] = await db.query<ResultSetHeader>(
      `UPDATE users 
       SET role = COALESCE(?, role), 
           name = COALESCE(?, name),
           nip = COALESCE(?, nip),
           email = COALESCE(?, email),
           tipe_user = COALESCE(?, tipe_user), 
           no_wa = COALESCE(?, no_wa),
           updated_at = NOW() 
       WHERE id = ?`,
      [
        role !== undefined ? role : null,
        name !== undefined ? name : null,
        nip !== undefined ? nip : null,
        email !== undefined ? email : null,
        computedTipeUser !== undefined ? computedTipeUser : null,
        no_wa !== undefined ? no_wa : null,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { success: false, message: "Pengguna tidak ditemukan di database." },
        { status: 404 }
      );
    }

    // Ambil data user terupdate
    const [updatedRows] = await db.query<RowDataPacket[]>(
      `SELECT id, name, username, email, role, nip, no_wa, tipe_user FROM users WHERE id = ?`,
      [id]
    );

    return NextResponse.json({
      success: true,
      message: `Data dan role pengguna ${updatedRows[0]?.name} berhasil diperbarui di database MySQL unsmadiun_id_03.`,
      user: updatedRows[0],
    });
  } catch (error: any) {
    console.error("Gagal update role user:", error);
    return NextResponse.json(
      { success: false, message: "Database error: " + error.message },
      { status: 500 }
    );
  }
}
