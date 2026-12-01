# Sistem Izin Akses Lab & Ruangan Mahasiswa — UNS Kampus Madiun
> **Portal Layanan Mandiri Perizinan Akses Laboratorium & Ruang Kuliah Khusus Mahasiswa di Luar Jam Perkuliahan Reguler**

---

## 1. Latar Belakang & Gambaran Umum
Sistem Izin Akses Lab & Ruangan adalah aplikasi berbasis web mandiri (*standalone web*) yang dirancang khusus bagi mahasiswa Program Studi di Lingkungan UNS Kampus Madiun untuk mengajukan perizinan penggunaan laboratorium dan ruang gedung kampus.

Sistem ini memastikan penggunaan fasilitas kampus di luar jam dinas/kuliah tercatat secara tertib, aman, terverifikasi oleh penanggung jawab berwenang (Kepala Lab / Pembina HIMA), serta termonitor secara realtime oleh petugas keamanan (Satpam).

---

## 2. Ketentuan Jam Operasional & Batas Akses
Sesuai arahan dan regulasi resmi Kampus UNS Madiun, izin akses ruangan hanya dapat diajukan pada rentang waktu berikut:

| Hari | Jam Operasional Izin Akses | Keterangan Aturan |
| :--- | :--- | :--- |
| **Senin – Jumat** | **17.15 – 21.00 WIB** | Di luar jam perkuliahan reguler kampus |
| **Sabtu – Minggu** | **08.00 – 20.00 WIB** | Layanan kegiatan akhir pekan (Praktikum Mandiri / Agenda Ormawa) |

> [!WARNING]
> Pengajuan di luar rentang jam di atas akan ditolak otomatis oleh sistem (*validation rule lock*). Batas toleransi kepulangan maksimal 15 menit setelah batas jam izin berakhir.

---

## 3. Alur Verifikasi & Routing Persetujuan Dinamis

```mermaid
graph TD
    A([Mahasiswa Mengajukan Izin]):::student --> B{Jenis Akses Ruangan}
    
    %% Cabang 1: Lab Praktikum
    B -->|Akses Lab Komputer / Riset / Praktikum| C[Verifikator: Kepala Laboratorium / Kalab]:::kalab
    C -->|Ditolak / Revisi| C1[Notifikasi Penolakan ke Mahasiswa]:::rejected
    C -->|Disetujui / ACC| E[Sistem Terbitkan Digital Gate Pass & QR Code]:::approved
    
    %% Cabang 2: Ruang Hima
    B -->|Akses Ruangan Kelas / Aula / HIMA| D[Verifikator: Pembina HIMA / Kemahasiswaan]:::hima
    D -->|Ditolak / Revisi| D1[Notifikasi Penolakan ke Mahasiswa]:::rejected
    D -->|Disetujui / ACC| E
    
    %% Penerusan ke Satpam
    E --> F[Kirim Notifikasi Otomatis WA & Dashboard Satpam]:::security
    F --> G[Pemeriksaan & Validasi Fisik di Pos Satpam / Depan Lab]:::security
    G --> H([Selesai / Akses Diizinkan]):::done

    classDef student fill:#eff6ff,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
    classDef kalab fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#92400e;
    classDef hima fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#5b21b6;
    classDef approved fill:#ecfdf5,stroke:#059669,stroke-width:2px,color:#065f46;
    classDef rejected fill:#fef2f2,stroke:#dc2626,stroke-width:2px,color:#991b1b;
    classDef security fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#ffffff;
    classDef done fill:#172554,stroke:#3b82f6,stroke-width:2px,color:#ffffff;
```

### Rincian Tahapan Alur:
1. **Pengajuan oleh Mahasiswa:**
   - Mahasiswa login (menggunakan SSO Google UNS `@student.uns.ac.id` atau verifikasi NIM aktif).
   - Memilih jenis ruangan (Laboratorium atau Ruang Kuliah/Aula).
   - Mengisi agenda kegiatan, jumlah anggota rombongan, waktu mulai & selesai (wajib sesuai batas jam izin).
   - Mengunggah berkas pendukung (Surat Permohonan / Modul Riset / Jadwal Kegiatan HIMA).
2. **Routing Verifikasi Cerdas (*Smart Role Routing*):**
   - **Akses Lab Praktikum / Riset:** Tiket diteruskan ke **Kepala Laboratorium (Kalab)**.
   - **Akses Ruangan / Kegiatan HIMA / Ormawa:** Tiket diteruskan ke **Pembina HIMA / Dosen Pendamping**.
3. **Penerbitan Digital Gate Pass & QR Code:**
   - Saat disetujui, sistem menerbitkan **Tiket Akses Digital Resmi** lengkap dengan barcode/QR verification token yang memuat identitas mahasiswa, waktu izin, penanggung jawab, dan stempel tanda tangan digital verifikator.
4. **Notifikasi Realtime ke Satpam:**
   - Sistem mengirim pesan WhatsApp Gateway otomatis dan push notification ke **Dashboard Security / Satpam Kampus Madiun**.
   - Satpam dapat memindai QR Code atau mencocokkan nomor tiket saat mahasiswa melapor di gerbang/pos pengamanan.

---

## 4. Matriks Peran & Hak Akses (*Role Matrix*)

| Peran (*Role*) | Hak Akses Utama | Tanggung Jawab |
| :--- | :--- | :--- |
| **Mahasiswa (Pemohon)** | Mengajukan izin, cek status tiket, unduh Digital Gate Pass QR | Bertanggung jawab atas ketertiban & kebersihan ruangan |
| **Kalab (Verifikator Lab)** | Review, verifikasi, setujui/tolak permohonan lab | Memastikan kepatuhan SOP lab & ketersediaan asisten |
| **Pembina HIMA (Verifikator Ruang)** | Review, verifikasi, setujui/tolak permohonan ruang HIMA | Memastikan kegiatan organisasi sesuai perizinan fakultas |
| **Satpam / Security** | Dashboard monitoring izin hari ini, scanner QR Gate Pass, konfirmasi *Check-In* & *Check-Out* fisik | Mengawasi keamanan, ketepatan waktu keluar (max 21.00/20.00 WIB) |
| **Admin Pengelola / BMN** | Kelola data master lab & ruang, jadwal pemeliharaan, rekap log | Manajemen master data & laporan perizinan berkala |

---

## 5. Prosedur Pengembangan & Eksekusi Kode

Untuk menjaga stabilitas sistem dan estetika berstandar institusi resmi, setiap proses pengembangan wajib mematuhi aturan berikut:

### 1. Keterangan Wajib Sebelum Eksekusi (*Pre-Execution Briefing*)
* Setiap asisten AI atau developer **wajib memberikan penjelasan ringkas dan transparan mengenai rencana perubahan kode/tampilan sebelum mengeksekusi tindakan**.
* Dilarang melakukan modifikasi file skala besar secara sepihak tanpa memaparkan poin-poin yang akan dikerjakan kepada pengguna terlebih dahulu.

### 2. Eliminasi Elemen AI-Slop & Ikon Sparkling
* **Dilarang keras memakai ikon Sparkling / Kilau (`Sparkles`, `✨`)** pada antarmuka web, badge fitur, maupun dokumentasi karena terkesan generik (*AI slop / gimmick*).
* Gunakan selalu ikon institusional yang fungsional, tegas, dan bermakna arsitektural (seperti `Layers`, `Building2`, `ShieldCheck`, `FileCheck`, `Lock`).
* Pertahankan kanvas berlatar terang (*clean white canvas*), sudut membulat proporsional (`rounded-xl` / `rounded-2xl`), dan palet warna resmi UNS (Deep Navy, Royal Blue, Warm Gold, Emerald).

---

## 6. Daftar Dokumen Spesifikasi
Berikut dokumen teknis pelengkap dalam repositori ini:
- [`ALUR_SISTEM_DAN_SPESIFIKASI.md`](./ALUR_SISTEM_DAN_SPESIFIKASI.md) — Rincian SRS, Entity Relationship Diagram (ERD), API Endpoints, dan Validasi Jam.
- [`DESIGN_SYSTEM_GUIDE.md`](./DESIGN_SYSTEM_GUIDE.md) — Standar antarmuka UI/UX eksekutif UNS, palet warna, tipografi, komponen formulir, dan aturan anti-AI slop.
- [`anti-ai-slop.md`](./anti-ai-slop.md) — Panduan ketat eliminasi AI Slop pada UI, copywriting, dokumen, dan kode program.
- [`AGENTS.md`](./AGENTS.md) — Pedoman instruksi dan batasan perilaku bagi AI Assistant dan coding agent.