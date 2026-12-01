import { NextResponse } from "next/server";
import { getDbPool } from "@/lib/db";
import { RowDataPacket } from "mysql2";
import { sendReminderPermohonan } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

// POST: Picu Pengiriman Pengingat H-1 Jam / Jam Selesai untuk Permohonan Aktif Hari Ini
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { type = "h-1", specificId } = body;

    const db = getDbPool();

    let query = `
      SELECT p.*, DATE_FORMAT(p.tgl, '%Y-%m-%d') as tgl_formatted
      FROM permohonans p
      WHERE (p.status = 'disetujui' OR p.status = 'checkin')
    `;
    const params: any[] = [];

    if (specificId) {
      query += ` AND (p.id = ? OR p.no_tiket = ?)`;
      params.push(specificId, specificId);
    } else {
      // Default: permohonan untuk hari ini
      query += ` AND p.tgl = CURDATE()`;
    }

    const [rows] = await db.query<RowDataPacket[]>(query, params);

    if (!rows || rows.length === 0) {
      return NextResponse.json({
        success: true,
        message: "Tidak ada permohonan disetujui yang aktif pada hari ini untuk dikirimkan pengingat.",
        totalProcessed: 0,
      });
    }

    const summaryResults: any[] = [];

    for (const r of rows) {
      const permohonan = {
        id: r.id,
        noTiket: r.no_tiket,
        nama: r.nama,
        nim: r.nim,
        noWa: r.no_wa,
        ruang: r.ruang,
        gedung: r.gedung,
        jam: r.jam,
        tgl: r.tgl_formatted,
        dosenPembimbing: r.dosen_pembimbing,
      };

      const res = await sendReminderPermohonan(permohonan, type === "jam_selesai" ? "jam_selesai" : "h-1");
      summaryResults.push({ noTiket: r.no_tiket, ruang: r.ruang, dispatches: res });
    }

    return NextResponse.json({
      success: true,
      type: type === "jam_selesai" ? "Pengingat Jam Selesai" : "Pengingat H-1 Jam",
      message: `Berhasil memproses pengingat untuk ${rows.length} permohonan aktif hari ini.`,
      totalProcessed: rows.length,
      details: summaryResults,
    });
  } catch (error: any) {
    console.error("Gagal memproses reminder WA:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memproses reminder: " + error.message },
      { status: 500 }
    );
  }
}
