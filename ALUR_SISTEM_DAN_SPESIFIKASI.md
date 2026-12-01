# Spesifikasi Kebutuhan Sistem & Detail Alur Kerja
## Sistem Izin Akses Lab & Ruangan Mahasiswa — UNS Kampus Madiun

---

## 1. Validasi Logika Waktu & Jam Operasional (*Time Validation Engine*)

Sistem menerapkan validasi ketat pada saat pengajuan izin agar tidak bertabrakan dengan jadwal perkuliahan reguler dan batas malam kampus:

### A. Aturan Waktu Sistem (*Strict Validation Rules*)
1. **Hari Senin s.d. Jumat (Hari Kuliah Reguler):**
   - Waktu Mulai Izin: Minimal **17:15 WIB** (setelah jam kuliah selesai).
   - Waktu Selesai Izin: Maksimal **21:00 WIB** (semua kegiatan selesai, lampu dimatikan, lab dikunci).
   - Sistem menolak input jam di bawah 17:15 atau di atas 21:00.
2. **Hari Sabtu s.d. Minggu (Akhir Pekan):**
   - Waktu Mulai Izin: Minimal **08:00 WIB**.
   - Waktu Selesai Izin: Maksimal **20:00 WIB**.
3. **Pengecekan Bentrok Jadwal (*Collision Detection*):**
   - Sistem mengecek apakah ruangan/lab yang dipilih sudah memiliki izin lain berstatus `DISETUJUI` pada interval waktu yang sama.
   - Jika terjadi bentrok, sistem menampilkan peringatan dan opsi alternatif waktu atau ruangan lain.
4. **Batas Pengajuan (*Submission Lead Time*):**
   - Pengajuan minimal dilakukan **H-1 sebelum tanggal kegiatan**, agar verifikator (Kalab / Pembina HIMA) memiliki waktu yang cukup untuk meninjau berkas.

---

## 2. Formulir Pengajuan Mahasiswa (*Data Input Spec*)

| No | Nama Kolom / Input | Tipe Data | Keterangan & Validasi |
| :--- | :--- | :--- | :--- |
| 1 | **NIM & Nama Mahasiswa** | String | Otomatis terisi dari akun login SSO Google UNS (`@student.uns.ac.id`) |
| 2 | **Program Studi** | Select Dropdown | D3 Teknik Informatika / D3 Kebidanan / S1 dll. |
| 3 | **Nomor WhatsApp Aktif** | String (Tel) | Digunakan untuk notifikasi status pengajuan via WA Gateway |
| 4 | **Kategori Akses Ruang** | Radio Select | - `Akses Laboratorium (Praktikum / Riset Mahasiswa)`<br>- `Akses Ruang Kelas / Aula (Kegiatan HIMA / Organisasi)` |
| 5 | **Pilihan Ruang / Lab** | Select Dinamis | Difilter otomatis sesuai kategori yang dipilih |
| 6 | **Tanggal Kegiatan** | Date Picker | Minimal H-1, maksimal H+14 |
| 7 | **Jam Mulai & Jam Selesai** | Time Picker | Wajib patuh aturan: Senin-Jumat (17.15-21.00) & Sabtu-Minggu (08.00-20.00) |
| 8 | **Nama Agenda / Keperluan** | String / Text | Contoh: "Praktikum Pemrograman Web Lanjutan" atau "Rapat Kerja HIMA TIF" |
| 9 | **Jumlah Peserta** | Number | Maksimal kapasitas aman ruangan |
| 10 | **Daftar Peserta / Anggota** | File Upload / Textarea | Nama & NIM anggota yang ikut hadir |
| 11 | **Dokumen Pendukung** | File Upload (PDF) | Surat Pengantar HIMA / Modul Tugas Akhir (Maks. 5 MB) |

---

## 3. Logika Verifikasi & Routing Approval

```mermaid
sequenceDiagram
    autonumber
    actor M as Mahasiswa
    participant S as Web Portal Izin
    actor K as Kalab
    actor H as Pembina HIMA
    actor P as Satpam Kampus

    M->>S: Submit Formulir Izin (Waktu Sesuai Aturan)
    
    alt Kategori Lab Praktikum
        S->>K: Kirim Notif WA & Tiket Verifikasi Lab
        K->>S: Review Berkas & Keputusan (Setujui / Tolak)
    else Kategori Ruang HIMA
        S->>H: Kirim Notif WA & Tiket Verifikasi HIMA
        H->>S: Review Berkas & Keputusan (Setujui / Tolak)
    end

    alt Jika Disetujui (ACC)
        S->>M: Kirim Tiket Digital Gate Pass & QR Code
        S->>P: Push Notifikasi WA & Daftar Izin Hari Ini ke Pos Satpam
        Note over M,P: Mahasiswa Datang ke Kampus pada Jam Izin
        M->>P: Tunjukkan QR Code Gate Pass di Pos Satpam
        P->>S: Scan QR -> Check-In Fisik Berhasil
        Note over M,P: Selesai Kegiatan (Sebelum 21.00 / 20.00 WIB)
        P->>S: Verifikasi Penutupan Ruangan & Check-Out
    else Jika Ditolak
        S->>M: Notifikasi Alasan Penolakan / Permintaan Revisi
    end
```

---

## 4. Format Pesan Notifikasi WhatsApp Otomatis (*WA Gateway*)

### A. Notifikasi ke Verifikator (Kalab / Pembina HIMA)
```text
*NOTIFIKASI PERMOHONAN IZIN AKSES RUANGAN*
Halo Bapak/Ibu Verifikator,

Terdapat pengajuan izin baru dari mahasiswa:
- Pemohon: [Nama Mahasiswa] ([NIM])
- Program Studi: [Nama Prodi]
- Ruang/Lab: [Nama Lab / Ruangan]
- Keperluan: [Nama Agenda]
- Hari/Tanggal: [Hari, Tanggal]
- Waktu Akses: [Jam Mulai] s.d. [Jam Selesai] WIB ([Durasi] Jam)

Silakan tinjau dan verifikasi pengajuan melalui tautan berikut:
https://akses.unsmadiun.id/verifikasi/[TOKEN_ID]

Sistem Izin Akses UNS Kampus Madiun
```

### B. Notifikasi ke Satpam Kampus Madiun (Setelah di-ACC Verifikator)
```text
*IZIN AKSES LAB/RUANG TELAH DISETUJUI*
Yth. Petugas Keamanan / Satpam Kampus UNS Madiun,

Berikut rincian kegiatan mahasiswa yang telah DISETUJUI oleh [Nama Verifikator - Jabatan]:
- No. Tiket: [NO_TIKET]
- Ruangan: [Nama Lab / Ruang]
- Penanggung Jawab: [Nama Mahasiswa] ([NIM] - [No. WA])
- Jumlah Peserta: [X] Orang
- Waktu Izin: [Hari, Tanggal] | [Jam Mulai] - [Jam Selesai] WIB
- Batas Maksimal Keluar: [Jam Selesai] WIB

Mohon dapat melakukan pengecekan kartu identitas/QR Gate Pass saat mahasiswa melapor di Pos Keamanan.
Dashboard Satpam: https://akses.unsmadiun.id/satpam
```

### C. Notifikasi Tiket Gate Pass ke Mahasiswa
```text
*IZIN AKSES RUANGAN TELAH DISETUJUI*
Halo [Nama Mahasiswa],

Pengajuan izin akses ruangan Anda telah DISETUJUI oleh [Nama Verifikator]:
- No. Tiket: [NO_TIKET]
- Ruang/Lab: [Nama Ruangan]
- Waktu: [Hari, Tanggal] pukul [Jam Mulai] - [Jam Selesai] WIB

*Ketentuan Wajib Mahasiswa:*
1. Wajib lapor ke Pos Satpam sebelum masuk ruangan dengan menunjukkan QR Pass.
2. Jaga kebersihan, kerapian peralatan lab, dan matikan AC/lampu setelah selesai.
3. Seluruh peserta wajib meninggalkan area ruangan maksimal pukul [Jam Selesai] WIB.

Unduh Gate Pass & QR Code Anda di sini:
https://akses.unsmadiun.id/tiket/[KODE_TIKET]
```

---

## 5. Rancangan Skema Tabel Database (*Database ERD*)

```sql
-- 1. Tabel Master Ruangan & Lab
CREATE TABLE ruangs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    kode_ruang VARCHAR(50) UNIQUE NOT NULL,
    nama_ruang VARCHAR(150) NOT NULL,
    kategori ENUM('lab_komputer', 'lab_bahasa', 'ruang_kelas', 'aula', 'ruang_hima') NOT NULL,
    gedung VARCHAR(100) NOT NULL, -- Contoh: Gedung Biru, Gedung Oranye
    lantai INT NOT NULL,
    kapasitas INT NOT NULL,
    status_aktif BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);

-- 2. Tabel Users (Kalab, Pembina Hima, Satpam, Admin)
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(30) NULL,
    role ENUM('kalab', 'pembina_hima', 'satpam', 'admin') NOT NULL,
    prodi VARCHAR(100) NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);

-- 3. Tabel Pemetaan Verifikator Ruangan
CREATE TABLE ruang_verifikators (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    ruang_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    kategori_kegiatan ENUM('praktikum_riset', 'kegiatan_hima') NOT NULL,
    FOREIGN KEY (ruang_id) REFERENCES ruangs(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 4. Tabel Pengajuan Izin Akses Mahasiswa
CREATE TABLE perizinan_akses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    no_tiket VARCHAR(50) UNIQUE NOT NULL, -- Format: IZN/YYYYMMDD/XXXX
    nim VARCHAR(30) NOT NULL,
    nama_mahasiswa VARCHAR(150) NOT NULL,
    email_student VARCHAR(150) NOT NULL,
    no_whatsapp VARCHAR(30) NOT NULL,
    prodi VARCHAR(100) NOT NULL,
    
    ruang_id BIGINT NOT NULL,
    kategori_pengajuan ENUM('praktikum_riset', 'kegiatan_hima') NOT NULL,
    nama_kegiatan VARCHAR(255) NOT NULL,
    jumlah_peserta INT NOT NULL DEFAULT 1,
    berkas_permohonan VARCHAR(255) NULL,
    
    tgl_kegiatan DATE NOT NULL,
    jam_mulai TIME NOT NULL,
    jam_selesai TIME NOT NULL,
    
    status ENUM('menunggu_verifikasi', 'disetujui', 'ditolak', 'selesai', 'dibatalkan') DEFAULT 'menunggu_verifikasi',
    verifikator_id BIGINT NULL,
    catatan_verifikator TEXT NULL,
    verified_at TIMESTAMP NULL,
    
    qr_token VARCHAR(100) UNIQUE NULL,
    waktu_checkin_satpam TIMESTAMP NULL,
    waktu_checkout_satpam TIMESTAMP NULL,
    satpam_id BIGINT NULL,
    catatan_satpam TEXT NULL,
    
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (ruang_id) REFERENCES ruangs(id),
    FOREIGN KEY (verifikator_id) REFERENCES users(id),
    FOREIGN KEY (satpam_id) REFERENCES users(id)
);
```