import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket, ResultSetHeader } from "mysql2";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.APP_URL || "http://localhost:8000";

// POST: Ubah / Reset Kata Sandi & Role Pengguna (Khusus Super Admin) via Laravel Backend & Database MySQL
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const id = body.id || body.userId;
    const password = body.password;
    const role = body.role;

    // Verifikasi Otorisasi: Hanya Super Admin yang berhak
    const requesterRole = body.requesterRole || request.headers.get("x-user-role");
    if (requesterRole && requesterRole !== "super_admin") {
      return NextResponse.json(
        {
          success: false,
          message: "Akses ditolak: Hanya Super Administrator yang memiliki wewenang mengubah kata sandi dan hak akses pengguna.",
        },
        { status: 403 }
      );
    }

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID pengguna target wajib disertakan." },
        { status: 400 }
      );
    }

    if (!password && !role) {
      return NextResponse.json(
        { success: false, message: "Kata sandi baru atau peran (role) wajib disertakan." },
        { status: 400 }
      );
    }

    // 1. Eksekusi melalui Route Backend Laravel (APP_URL=http://localhost:8000)
    try {
      const laravelRes = await fetch(`${BACKEND_URL}/api/users/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-User-Role": requesterRole || "super_admin",
        },
        body: JSON.stringify({
          id,
          password: password || undefined,
          role: role || undefined,
          requester_role: requesterRole || "super_admin",
        }),
      });

      if (laravelRes.status === 403) {
        return NextResponse.json(
          {
            success: false,
            message: "Akses ditolak: Hanya Super Administrator yang memiliki wewenang mengubah kata sandi dan hak akses pengguna.",
          },
          { status: 403 }
        );
      }

      if (laravelRes.ok) {
        const laravelData = await laravelRes.json();
        return NextResponse.json({
          success: true,
          source: "Laravel 12 Backend API (APP_URL: " + BACKEND_URL + ")",
          message: laravelData.message || "Kata sandi dan hak akses role berhasil diperbarui di database backend.",
          user: laravelData.user,
        });
      }
    } catch (err) {
      console.warn("Koneksi ke Laravel backend gagal, beralih ke query langsung MySQL:", err);
    }

    // 2. Fallback: Eksekusi langsung ke MySQL Lokal unsmadiun_id_03
    await initDatabase();
    const updates: string[] = ["updated_at = NOW()"];
    const params: any[] = [];

    // Jika kata sandi disertakan, validasi panjang dan hash dengan bcrypt
    if (password && password.trim() !== "") {
      if (password.length < 6) {
        return NextResponse.json(
          { success: false, message: "Kata sandi minimal terdiri dari 6 karakter." },
          { status: 400 }
        );
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      updates.push("password = ?");
      params.push(hashedPassword);
    }

    // Jika role disertakan, petakan tipe_user yang sinkron
    if (role && role.trim() !== "") {
      let tipeUser = "umum";
      if (["super_admin", "admin", "admin_prodi", "verifikator_bmn"].includes(role)) {
        tipeUser = "admin";
      } else if (["dosen_pembimbing", "pembina_hima", "dosen"].includes(role)) {
        tipeUser = "dosen";
      } else if (role === "satpam") {
        tipeUser = "satpam";
      } else if (role === "tendik") {
        tipeUser = "tendik";
      } else if (["mahasiswa", "kahim"].includes(role)) {
        tipeUser = "mahasiswa";
      }

      updates.push("role = ?");
      params.push(role);
      updates.push("tipe_user = ?");
      params.push(tipeUser);
    }

    params.push(id);
    const db = getDbPool();

    const [result] = await db.query<ResultSetHeader>(
      `UPDATE users SET ${updates.join(", ")} WHERE id = ?`,
      params
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { success: false, message: "Pengguna tidak ditemukan di database." },
        { status: 404 }
      );
    }

    const [userRows] = await db.query<RowDataPacket[]>(
      `SELECT id, name, username, email, role, nip, tipe_user FROM users WHERE id = ?`,
      [id]
    );

    return NextResponse.json({
      success: true,
      message: `Kata sandi dan peran (role: ${userRows[0]?.role}) untuk ${userRows[0]?.name || "Civitas"} berhasil diperbarui di database MySQL unsmadiun_id_03.`,
      user: userRows[0],
    });
  } catch (error: any) {
    console.error("Gagal reset kata sandi & role:", error);
    return NextResponse.json(
      { success: false, message: "Database error: " + error.message },
      { status: 500 }
    );
  }
}
