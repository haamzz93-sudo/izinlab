import { NextResponse } from "next/server";
import { getDbPool, initDatabase } from "@/lib/db";
import { RowDataPacket } from "mysql2";

export const dynamic = "force-dynamic";

// GET: Ambil Riwayat Log Notifikasi WhatsApp dari MySQL
export async function GET() {
  try {
    await initDatabase();
    const db = getDbPool();

    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT id, penerima_nama, penerima_role, no_wa, tipe_notif, pesan, status, 
              DATE_FORMAT(waktu_kirim, '%Y-%m-%d %H:%i:%s') as waktu_kirim
       FROM wa_logs 
       ORDER BY id DESC 
       LIMIT 100`
    );

    const logs = rows.map((r) => ({
      id: String(r.id),
      penerima: r.penerima_nama,
      role: r.penerima_role,
      noWa: r.no_wa,
      tipeNotif: r.tipe_notif,
      pesan: r.pesan,
      status: r.status,
      waktu: r.waktu_kirim,
    }));

    return NextResponse.json({
      success: true,
      database: "MySQL Local unsmadiun_id_03 (Port 3307)",
      total: logs.length,
      logs,
    });
  } catch (error: any) {
    console.error("Gagal mengambil log WA:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil log WA: " + error.message },
      { status: 500 }
    );
  }
}

// POST: Tambah Catatan Log WA Baru
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = getDbPool();

    const { penerima, role, noWa, tipeNotif, pesan, status } = body;

    await db.query(
      `INSERT INTO wa_logs (penerima_nama, penerima_role, no_wa, tipe_notif, pesan, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [penerima, role, noWa, tipeNotif, pesan, status || "terkirim"]
    );

    return NextResponse.json({
      success: true,
      message: "Log pesan WhatsApp berhasil dicatat ke database MySQL.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: "Gagal mencatat log WA: " + error.message },
      { status: 500 }
    );
  }
}
