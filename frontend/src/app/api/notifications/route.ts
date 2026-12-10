import { NextRequest, NextResponse } from "next/server";
import { getDbPool } from "@/lib/db";
import { RowDataPacket, ResultSetHeader } from "mysql2";

interface NotificationRow extends RowDataPacket {
  id: number;
  title: string;
  description: string;
  time_label: string;
  type: "success" | "info" | "warning";
  is_read: number;
  created_at: string;
}

async function ensureNotificationsTable() {
  const db = getDbPool();
  await db.query(`
    CREATE TABLE IF NOT EXISTS notifications (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      time_label VARCHAR(100) NOT NULL DEFAULT 'Baru saja',
      type ENUM('success', 'info', 'warning') NOT NULL DEFAULT 'info',
      is_read TINYINT(1) NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  const [countRows] = await db.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS total FROM notifications"
  );
  const total = Number(countRows[0]?.total ?? 0);

  if (total === 0) {
    await db.query(`
      INSERT INTO notifications (title, description, time_label, type, is_read) VALUES
      ('Pengajuan Izin TA Terbaru', 'Ilham Eka Saputra (V3924005) mengajukan permohonan akses Laboratorium Software Engineering.', 'Aktif', 'success', 0),
      ('WhatsApp Gateway Terhubung', 'Layanan Wablas API siap mengirimkan broadcast otomatis ke WAG Satpam & Pemohon.', 'Sistem Online', 'info', 0),
      ('Regulasi Akses Malam Hari', 'SOP BMN: Akses hari kerja berakhir pukul 20.00 WIB (Kunci wajib kembali ke Satpam).', 'SOP Resmi', 'warning', 0)
    `);
  }
}

async function fetchNotificationsPayload() {
  const db = getDbPool();
  const [rows] = await db.query<NotificationRow[]>(
    "SELECT id, title, description, time_label, type, is_read, created_at FROM notifications ORDER BY id DESC LIMIT 30"
  );
  const unreadCount = rows.filter((r) => !r.is_read).length;
  return {
    notifications: rows.map((r) => ({
      id: String(r.id),
      title: r.title,
      desc: r.description,
      time: r.time_label,
      type: r.type,
      is_read: Boolean(r.is_read),
      created_at: r.created_at,
    })),
    unreadCount,
  };
}

export async function GET() {
  try {
    await ensureNotificationsTable();
    const payload = await fetchNotificationsPayload();
    return NextResponse.json(payload);
  } catch (error) {
    console.error("GET /api/notifications error:", error);
    return NextResponse.json(
      { error: "Gagal memuat notifikasi" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureNotificationsTable();
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const description = String(body.description ?? body.desc ?? "").trim();
    const timeLabel = String(body.time_label ?? body.time ?? "Baru saja").trim();
    const type = ["success", "info", "warning"].includes(body.type)
      ? body.type
      : "info";

    if (!title || !description) {
      return NextResponse.json(
        { error: "title dan description wajib diisi" },
        { status: 400 }
      );
    }

    const db = getDbPool();
    await db.query<ResultSetHeader>(
      "INSERT INTO notifications (title, description, time_label, type, is_read) VALUES (?, ?, ?, ?, 0)",
      [title, description, timeLabel, type]
    );

    const payload = await fetchNotificationsPayload();
    return NextResponse.json(payload, { status: 201 });
  } catch (error) {
    console.error("POST /api/notifications error:", error);
    return NextResponse.json(
      { error: "Gagal menambah notifikasi" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await ensureNotificationsTable();
    const body = await req.json();
    const db = getDbPool();

    if (body.markAll) {
      await db.query("UPDATE notifications SET is_read = 1 WHERE is_read = 0");
    } else if (body.id) {
      await db.query("UPDATE notifications SET is_read = 1 WHERE id = ?", [
        Number(body.id),
      ]);
    } else {
      return NextResponse.json(
        { error: "id atau markAll wajib diisi" },
        { status: 400 }
      );
    }

    const payload = await fetchNotificationsPayload();
    return NextResponse.json(payload);
  } catch (error) {
    console.error("PATCH /api/notifications error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui status notifikasi" },
      { status: 500 }
    );
  }
}
