import { getDbPool } from "@/lib/db";

export async function createNotification(params: {
  title: string;
  description: string;
  timeLabel?: string;
  type?: "success" | "info" | "warning";
}) {
  try {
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

    await db.query(
      "INSERT INTO notifications (title, description, time_label, type, is_read) VALUES (?, ?, ?, ?, 0)",
      [
        params.title,
        params.description,
        params.timeLabel ?? "Baru saja",
        params.type ?? "info",
      ]
    );
  } catch (err) {
    console.error("Gagal membuat notifikasi:", err);
  }
}
