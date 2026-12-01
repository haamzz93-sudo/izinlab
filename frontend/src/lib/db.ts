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

    // Pastikan kolom footer_portals_json dan wa_groups_json ada di pengaturan_sistems
    try {
      await db.query(`
        ALTER TABLE pengaturan_sistems 
        ADD COLUMN IF NOT EXISTS footer_portals_json TEXT NULL,
        ADD COLUMN IF NOT EXISTS wa_groups_json TEXT NULL
      `);
    } catch {
      // Ignore if table column already exists or syntax variation
    }

    // Pastikan 15 Master Ruangan Resmi (Gedung Biru 8 & Gedung Oren 7) ada di tabel ruangans
    try {
      const [ruangRows]: any = await db.query(`SELECT COUNT(*) as cnt FROM ruangans`);
      if (ruangRows && ruangRows[0] && ruangRows[0].cnt < 15) {
        await db.query(`
          INSERT INTO ruangans (nama, gedung, kategori, kursi, meja, fasilitas, verifikator_default, status) VALUES
          ('Aula Utama (Gedung Biru)', 'GEDUNG BIRU', 'ruang', 40, 20, '["Proyektor", "Smart TV", "AC", "Sound System"]', 'Dosen Pembimbing HIMA', 'tersedia'),
          ('Kelas Aula C', 'GEDUNG BIRU', 'ruang', 40, 20, '["Proyektor", "Smart TV", "AC", "Papan Tulis"]', 'Dosen Pembimbing HIMA', 'tersedia'),
          ('Kelas Aula D', 'GEDUNG BIRU', 'ruang', 40, 20, '["Proyektor", "Smart TV", "AC", "Sound System"]', 'Dosen Pembimbing HIMA', 'tersedia'),
          ('Lab AI', 'GEDUNG BIRU', 'lab', 30, 30, '["Proyektor", "Papan Tulis", "PC High-End GPU", "Gigabit LAN", "AC"]', 'Dr. Darmawan Lahru Riatma, S.Kom., M.MT.', 'tersedia'),
          ('Lab Mikrokontroller', 'GEDUNG BIRU', 'lab', 30, 30, '["Proyektor", "Smart TV", "Oscilloscope", "Kit Arduino & ESP32"]', 'Dr. Darmawan Lahru Riatma, S.Kom., M.MT.', 'tersedia'),
          ('Lab Multimedia', 'GEDUNG BIRU', 'lab', 30, 30, '["Proyektor", "Papan Tulis", "Workstation Video Editing", "Lighting Studio"]', 'Ahmad Faisal Sani, M.Kom', 'tersedia'),
          ('RUANG LAB 1', 'GEDUNG BIRU', 'lab', 30, 30, '["Proyektor", "Papan Tulis", "Jaringan Switch Cisco", "AC"]', 'Dr. Darmawan Lahru Riatma, S.Kom., M.MT.', 'tersedia'),
          ('Ruang Pertemuan Lantai 1', 'GEDUNG BIRU', 'aula', 40, 20, '["Proyektor", "Smart TV", "Sound System Wireless", "Meja Konferensi"]', 'Dosen Pembimbing HIMA', 'tersedia'),
          ('L1R4(LAB THP 2)', 'GEDUNG OREN', 'lab', 30, 30, '["Proyektor", "Papan Tulis", "Wastafel", "Meja Praktikum THP"]', 'Dr. Darmawan Lahru Riatma, S.Kom., M.MT.', 'tersedia'),
          ('L3R3', 'GEDUNG OREN', 'ruang', 30, 30, '["Proyektor", "Papan Tulis", "AC", "Stopkontak"]', 'Dosen Pembimbing HIMA', 'tersedia'),
          ('L3R4', 'GEDUNG OREN', 'ruang', 30, 30, '["Proyektor", "Papan Tulis", "AC", "Stopkontak"]', 'Dosen Pembimbing HIMA', 'tersedia'),
          ('Lab 3 THP', 'GEDUNG OREN', 'lab', 30, 30, '["Proyektor", "Papan Tulis", "Peralatan Uji Sensorik", "Freezer Lab"]', 'Dr. Darmawan Lahru Riatma, S.Kom., M.MT.', 'tersedia'),
          ('Lab Komputer 1 (L2R2)', 'GEDUNG OREN', 'lab', 30, 30, '["Proyektor", "Papan Tulis", "30 PC All-in-One", "AC", "Mikrotik Router"]', 'Ahmad Faisal Sani, M.Kom', 'tersedia'),
          ('Ruang Kelas (L3R1)', 'GEDUNG OREN', 'ruang', 30, 30, '["Proyektor", "Papan Tulis", "AC", "Podium Kuliah"]', 'Dosen Pembimbing HIMA', 'tersedia'),
          ('Ruang Kelas III (L3R2)', 'GEDUNG OREN', 'ruang', 30, 30, '["Proyektor", "Papan Tulis", "AC", "Podium Kuliah"]', 'Dosen Pembimbing HIMA', 'tersedia')
          ON DUPLICATE KEY UPDATE 
            gedung = VALUES(gedung),
            kategori = VALUES(kategori),
            kursi = VALUES(kursi),
            meja = VALUES(meja),
            fasilitas = VALUES(fasilitas),
            verifikator_default = VALUES(verifikator_default);
        `);
      }
    } catch (rErr) {
      console.warn("Seeding 15 ruangans notice:", rErr);
    }

    // Update nama penanggung jawab dan user jika ada Dr.
    const activePool = pool || getDbPool();
    await activePool.query(
      `UPDATE ruangs SET penanggung_jawab = REPLACE(penanggung_jawab, 'Dr. Darmawan Lahru Riatma', 'Darmawan Lahru Riatma') WHERE penanggung_jawab LIKE '%Dr. Darmawan%'`
    ).catch(() => {});
    await activePool.query(
      `UPDATE users SET nama = 'Darmawan Lahru Riatma, S.Kom., M.MT.', no_wa = '085648918953' WHERE (nip = '1991091420200801' OR email = 'user11@gmail.com')`
    ).catch(() => {});

    return { success: true };
  } catch (error) {
    console.error("Inisialisasi database MySQL gagal:", error);
    return { success: false, error };
  }
}
