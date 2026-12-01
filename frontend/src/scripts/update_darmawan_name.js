const mysql = require('mysql2/promise');
(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'unsmadiun_id_03',
    password: process.env.DB_PASSWORD || 'xG27d6NZZMhC3X8m',
    database: process.env.DB_NAME || 'unsmadiun_id_03'
  });
  console.log("Terhubung ke database...");
  await conn.query("UPDATE users SET nama = 'Darmawan Lahru Riatma, S.Kom., M.MT.', no_wa = '085648918953' WHERE nip = '1991091420200801' OR email = 'user11@gmail.com' OR nama LIKE '%Darmawan%'");
  await conn.query("UPDATE ruangs SET penanggung_jawab = REPLACE(penanggung_jawab, 'Dr. Darmawan Lahru Riatma', 'Darmawan Lahru Riatma') WHERE penanggung_jawab LIKE '%Dr. Darmawan%'");
  await conn.query("UPDATE permohonans SET dosen_pembimbing = REPLACE(dosen_pembimbing, 'Dr. Darmawan Lahru Riatma', 'Darmawan Lahru Riatma') WHERE dosen_pembimbing LIKE '%Dr. Darmawan%'");
  await conn.query("UPDATE permohonans SET verifikator = REPLACE(verifikator, 'Dr. Darmawan Lahru Riatma', 'Darmawan Lahru Riatma') WHERE verifikator LIKE '%Dr. Darmawan%'");
  const [rows] = await conn.query("SELECT id, nip, nama, email, role, no_wa FROM users WHERE nama LIKE '%Darmawan%'");
  console.log("Data Dosen Terupdate:", rows);
  await conn.end();
})();
