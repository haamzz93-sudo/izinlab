import { getDbPool } from "@/lib/db";
import { RowDataPacket } from "mysql2";

export interface CreateNotificationParams {
  title: string;
  description: string;
  timeLabel?: string;
  type?: "success" | "info" | "warning";
  targetRole?: "mahasiswa" | "dosen" | "satpam" | "admin";
  targetNim?: string;
  targetEmail?: string;
  targetName?: string;
}

export interface NotificationUserContext {
  role: string;
  email: string;
  nim: string;
  nip: string;
  name: string;
}

let schemaEnsured = false;

export async function ensureNotificationsSchema() {
  const db = getDbPool();

  await db.query(`
    CREATE TABLE IF NOT EXISTS notifications (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      time_label VARCHAR(100) NOT NULL DEFAULT 'Baru saja',
      type ENUM('success', 'info', 'warning') NOT NULL DEFAULT 'info',
      target_role VARCHAR(50) NULL DEFAULT NULL,
      target_nim VARCHAR(100) NULL DEFAULT NULL,
      target_email VARCHAR(255) NULL DEFAULT NULL,
      target_name VARCHAR(255) NULL DEFAULT NULL,
      is_read TINYINT(1) NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS notification_reads (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      notification_id BIGINT UNSIGNED NOT NULL,
      reader_key VARCHAR(255) NOT NULL,
      read_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY uniq_notif_reader (notification_id, reader_key)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  if (!schemaEnsured) {
    const alterStatements = [
      "ALTER TABLE notifications ADD COLUMN target_role VARCHAR(50) NULL DEFAULT NULL",
      "ALTER TABLE notifications ADD COLUMN target_nim VARCHAR(100) NULL DEFAULT NULL",
      "ALTER TABLE notifications ADD COLUMN target_email VARCHAR(255) NULL DEFAULT NULL",
      "ALTER TABLE notifications ADD COLUMN target_name VARCHAR(255) NULL DEFAULT NULL",
    ];

    for (const sql of alterStatements) {
      try {
        await db.query(sql);
      } catch {
        // Kolom sudah ada
      }
    }

    // Ubah notifikasi lama yang belum punya target_role agar hanya terlihat oleh Admin (tidak merakyat ke semua user)
    try {
      await db.query(
        "UPDATE notifications SET target_role = 'admin' WHERE target_role IS NULL"
      );
    } catch {
      // ignore
    }

    schemaEnsured = true;
  }
}

export function buildReaderKey(ctx: NotificationUserContext): string {
  const role = (ctx.role || "guest").toLowerCase().trim();
  const email = (ctx.email || "").toLowerCase().trim();
  const nim = (ctx.nim || "").toUpperCase().trim();
  const nip = (ctx.nip || "").trim();
  const name = (ctx.name || "").toLowerCase().trim();

  if (role === "super_admin" || role === "admin" || role === "admin_prodi") {
    return `admin:${email || name || role}`;
  }
  if (email) return `${role}:email:${email}`;
  if (nim) return `${role}:nim:${nim}`;
  if (nip) return `${role}:nip:${nip}`;
  if (name) return `${role}:name:${name}`;
  return `role:${role}`;
}

export function isAdminRole(role: string): boolean {
  const r = (role || "").toLowerCase().trim();
  return r === "super_admin" || r === "admin" || r === "admin_prodi";
}

export function buildVisibilityWhereClause(ctx: NotificationUserContext): {
  whereSql: string;
  params: any[];
} {
  const role = (ctx.role || "").toLowerCase().trim();
  const email = (ctx.email || "").toLowerCase().trim();
  const nim = (ctx.nim || "").toUpperCase().trim();
  const nip = (ctx.nip || "").trim();
  const name = (ctx.name || "").toLowerCase().trim();

  // Admin bisa melihat SEMUA notifikasi dari seluruh user
  if (isAdminRole(role)) {
    return { whereSql: "1 = 1", params: [] };
  }

  // Satpam hanya melihat notifikasi khusus Satpam
  if (role === "satpam") {
    return { whereSql: "n.target_role = 'satpam'", params: [] };
  }

  // Dosen / Kalab / Pembina HIMA / Koordinator hanya melihat notifikasi yang ditujukan ke beliau
  if (
    role === "dosen_pembimbing" ||
    role === "pembina_hima" ||
    role === "dosen" ||
    role === "koordinator"
  ) {
    const conds: string[] = [];
    const params: any[] = [];

    if (email) {
      conds.push("(n.target_email IS NOT NULL AND n.target_email != '' AND LOWER(n.target_email) = ?)");
      params.push(email);
    }
    if (nip) {
      conds.push("(n.target_nim IS NOT NULL AND n.target_nim != '' AND n.target_nim = ?)");
      params.push(nip);
    }
    if (name) {
      conds.push(
        "(n.target_name IS NOT NULL AND n.target_name != '' AND (LOWER(n.target_name) = ? OR LOWER(n.target_name) LIKE ? OR ? LIKE CONCAT('%', LOWER(n.target_name), '%')))"
      );
      params.push(name, `%${name}%`, name);
    }

    if (conds.length === 0) {
      return { whereSql: "1 = 0", params: [] };
    }

    return {
      whereSql: `n.target_role = 'dosen' AND (${conds.join(" OR ")})`,
      params,
    };
  }

  // Mahasiswa / Kahim: hanya melihat notifikasi milik akunnya sendiri (berdasarkan NIM atau Email)
  const mhsConds: string[] = [];
  const mhsParams: any[] = [];

  if (nim) {
    mhsConds.push("(n.target_nim IS NOT NULL AND n.target_nim != '' AND UPPER(n.target_nim) = ?)");
    mhsParams.push(nim);
  }
  if (email) {
    mhsConds.push("(n.target_email IS NOT NULL AND n.target_email != '' AND LOWER(n.target_email) = ?)");
    mhsParams.push(email);
  }
  if (!nim && !email && name) {
    mhsConds.push(
      "((n.target_nim IS NULL OR n.target_nim = '') AND (n.target_email IS NULL OR n.target_email = '') AND n.target_name IS NOT NULL AND LOWER(n.target_name) = ?)"
    );
    mhsParams.push(name);
  }

  if (mhsConds.length === 0) {
    return { whereSql: "1 = 0", params: [] };
  }

  return {
    whereSql: `n.target_role = 'mahasiswa' AND (${mhsConds.join(" OR ")})`,
    params: mhsParams,
  };
}

export async function createNotification(params: CreateNotificationParams) {
  try {
    await ensureNotificationsSchema();
    const db = getDbPool();

    await db.query(
      `INSERT INTO notifications
        (title, description, time_label, type, target_role, target_nim, target_email, target_name, is_read)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)`,
      [
        params.title,
        params.description,
        params.timeLabel ?? "Baru saja",
        params.type ?? "info",
        params.targetRole ?? "admin",
        params.targetNim ? params.targetNim.trim().toUpperCase() : null,
        params.targetEmail ? params.targetEmail.trim().toLowerCase() : null,
        params.targetName ? params.targetName.trim() : null,
      ]
    );
  } catch (err) {
    console.error("Gagal membuat notifikasi:", err);
  }
}

export async function queryUserNotifications(ctx: NotificationUserContext) {
  await ensureNotificationsSchema();
  const db = getDbPool();
  const readerKey = buildReaderKey(ctx);
  const { whereSql, params } = buildVisibilityWhereClause(ctx);

  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT
       n.id,
       n.title,
       n.description,
       n.time_label,
       n.type,
       n.target_role,
       n.target_name,
       n.target_nim,
       n.created_at,
       CASE WHEN nr.id IS NOT NULL THEN 1 ELSE 0 END AS user_is_read
     FROM notifications n
     LEFT JOIN notification_reads nr
       ON nr.notification_id = n.id AND nr.reader_key = ?
     WHERE ${whereSql}
     ORDER BY n.id DESC
     LIMIT 40`,
    [readerKey, ...params]
  );

  const unreadCount = rows.filter((r) => !r.user_is_read).length;

  return {
    notifications: rows.map((r) => ({
      id: String(r.id),
      title: r.title,
      desc: r.description,
      time: r.time_label,
      type: r.type as "success" | "info" | "warning",
      is_read: Boolean(r.user_is_read),
      created_at: r.created_at,
    })),
    unreadCount,
  };
}
