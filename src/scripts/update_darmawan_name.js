const mysql = require('mysql2/promise');
(async () => {
  const conn = await mysql.createConnection({
    host: '127.0.0.1',
    port: 3307,
    user: 'root',
    password: '',
    database: 'unsmadiun_id_03'
  });
  await conn.query("UPDATE dosen_verifikators SET nama = 'Darmawan Lahru Riatma, S.Kom., M.MT.' WHERE nip = '1991091420200801' OR id = 1");
  await conn.query("UPDATE users SET name = 'Darmawan Lahru Riatma, S.Kom., M.MT.' WHERE nip = '1991091420200801' OR email = 'user11@gmail.com'");
  const [rows] = await conn.query("SELECT id, nip, nama, jabatan FROM dosen_verifikators");
  console.log(rows);
  await conn.end();
})();
