import { NextResponse } from "next/server";
import { getDbPool } from "@/lib/db";
import { RowDataPacket } from "mysql2";
import { sendReminderPermohonan, notifyReminder15Min } from "@/lib/whatsapp";
import { createNotification } from "@/lib/notifications";

export const dynamic = "force-dynamic";

async function ensureReminderColumn() {
  const db = getDbPool();
  try {
    await db.query(
      "ALTER TABLE permohonans ADD COLUMN reminder_15m_sent TINYINT(1) NOT NULL DEFAULT 0"
    );
  } catch {
    // Kolom sudah ada
  }
}

function parseEndTimeMinutes(jamStr: string): { jamSelesai: string; endMinutes: number } | null {
  const matches = String(jamStr || "").match(/(\d{1,2})[:.](\d{2})/g);
  if (!matches || matches.length === 0) return null;
  const last = matches[matches.length - 1].replace(".", ":");
  const [hStr, mStr] = last.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return {
    jamSelesai: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    endMinutes: h * 60 + m,
  };
}

// GET: Cek otomatis permohonan aktif hari ini yang sisa waktunya <= 15 menit
export async function GET() {
  try {
    await ensureReminderColumn();
    const db = getDbPool();

    const [rows] = await db.query<RowDataPacket[]>(`
      SELECT p.*, DATE_FORMAT(p.tgl, '%Y-%m-%d') as tgl_formatted
      FROM permohonans p
      WHERE (p.status = 'disetujui' OR p.status = 'checkin')
        AND p.tgl = CURDATE()
        AND COALESCE(p.reminder_15m_sent, 0) = 0
    `);

    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const triggered: any[] = [];

    for (const r of rows) {
      const parsed = parseEndTimeMinutes(r.jam);
      if (!parsed) continue;
      const diff = parsed.endMinutes - nowMinutes;

      if (diff > 0 && diff <= 15) {
        await db.query(
          "UPDATE permohonans SET reminder_15m_sent = 1 WHERE id = ?",
          [r.id]
        );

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
        };

        const dispatches = await notifyReminder15Min(permohonan, parsed.jamSelesai);
        await createNotification({
          title: "Pengingat Sisa Waktu 15 Menit",
          description: `Izin akses ${r.ruang} (${r.no_tiket}) akan berakhir pada ${parsed.jamSelesai} WIB. Segera kembalikan kunci ke Pos Satpam.`,
          timeLabel: "15 Menit Lagi",
          type: "warning",
          targetRole: "mahasiswa",
          targetNim: r.nim,
          targetName: r.nama,
        });
        await createNotification({
          title: "Info Sisa Waktu 15 Menit",
          description: `Peminjaman ${r.ruang} oleh ${r.nama} (${r.nim} • ${r.no_tiket}) akan berakhir pukul ${parsed.jamSelesai} WIB.`,
          timeLabel: "15 Menit Lagi",
          type: "warning",
          targetRole: "satpam",
        });

        triggered.push({ noTiket: r.no_tiket, ruang: r.ruang, jamSelesai: parsed.jamSelesai, dispatches });
      }
    }

    return NextResponse.json({
      success: true,
      checked: rows.length,
      triggeredCount: triggered.length,
      triggered,
    });
  } catch (error: any) {
    console.error("GET /api/wa-reminder error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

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
