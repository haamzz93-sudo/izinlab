import mysql, { Pool } from "mysql2/promise";

let pool: Pool | null = null;

export function getDbPool(): Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT) || 3307,
      user: process.env.DB_USERNAME || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_DATABASE || "unsmadiun_id_03",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
  }
  return pool;
}

// Inisialisasi Tabel Tambahan untuk Mahasiswa & Google Student jika belum ada
export async function initDatabase() {
  const db = getDbPool();
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS mahasiswa_accounts (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        nim VARCHAR(50) NOT NULL UNIQUE,
        nama VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        prodi VARCHAR(255) NOT NULL,
        no_wa VARCHAR(50) NOT NULL,
        password VARCHAR(255) NULL,
        auth_provider VARCHAR(50) DEFAULT 'google',
        avatar_url VARCHAR(255) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Seed Data Mahasiswa Demo ke Database Asli
    await db.query(`
      INSERT IGNORE INTO mahasiswa_accounts (nim, nama, email, prodi, no_wa, auth_provider) VALUES
      ('V3423001', 'Budi Santoso', 'budi.santoso@student.uns.ac.id', 'D3 Teknik Informatika', '081234567890', 'google'),
      ('V3423014', 'Dewi Anggraini', 'dewi.anggraini@student.uns.ac.id', 'D3 Teknik Informatika', '081234567891', 'google'),
      ('V3423089', 'Ahmad Fauzi', 'ahmad.fauzi@student.uns.ac.id', 'D3 Teknik Informatika', '0895378033823', 'google');
    `);

    // Pastikan kolom footer_portals_json ada di pengaturan_sistems
    try {
      await db.query(`
        ALTER TABLE pengaturan_sistems 
        ADD COLUMN IF NOT EXISTS footer_portals_json TEXT NULL
      `);
    } catch {
      // Ignore if table column already exists or syntax variation
    }

    return { success: true };
  } catch (error) {
    console.error("Inisialisasi database MySQL gagal:", error);
    return { success: false, error };
  }
}

