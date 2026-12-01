const mysql = require('mysql2/promise');

async function main() {
  const conn = await mysql.createConnection({
    host: '127.0.0.1',
    port: 3307,
    user: 'root',
    password: '',
    database: 'unsmadiun_id_03',
  });

  // Set seluruh dosen pengajar biasa menjadi role 'dosen' (belum ditugaskan sebagai pembimbing/pembina)
  // Kecuali Darmawan (id: 16) sebagai dosen_pembimbing & Rifa (id: 11) sebagai pembina_hima
  await conn.query("UPDATE users SET role = 'dosen' WHERE role = 'dosen_pembimbing' AND id != 16");
  
  const [active] = await conn.query("SELECT id, name, role, tipe_user FROM users WHERE role IN ('dosen_pembimbing', 'pembina_hima')");
  console.log("Aktif Verifikator Sekarang:", active);

  const [dosenBiasa] = await conn.query("SELECT count(*) as total FROM users WHERE role = 'dosen'");
  console.log("Total Dosen Biasa Belum Diset:", dosenBiasa[0].total);

  await conn.end();
}

main().catch(console.error);
