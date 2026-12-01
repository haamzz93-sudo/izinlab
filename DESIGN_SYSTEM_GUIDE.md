# Panduan Design System & Standar UI/UX
## Sistem Izin Akses Lab & Ruangan Mahasiswa — UNS Kampus Madiun

> **Dokumen Spesifikasi Visual, Warna, Tipografi, Komponen UI, dan Aturan Desain Eksekutif**  
> Mengacu pada standar identitas digital resmi Universitas Sebelas Maret (UNS) dan sistem Ruangku & Cosco UNS Madiun.

---

## 1. Palet Warna Resmi (*Color Palette & Tokens*)

Design system ini menggunakan kombinasi warna **UNS Executive Navy Blue**, **Warm Gold/Amber**, dan **Emerald Green** dengan latar belakang **Clean White & Slate Light/Dark Canvas**.

### A. Palet Warna Utama (*Primary & Brand Colors*)

| Nama Token | Kode HEX | Nilai Tailwind CSS | Penggunaan Utama |
| :--- | :--- | :--- | :--- |
| **UNS Midnight Blue** | `#020617` / `#0F172A` | `bg-slate-950` / `bg-slate-900` | Latar Hero Banner, Navbar Dark, Footer Utama |
| **UNS Deep Navy** | `#172554` / `#1E3A8A` | `bg-blue-950` / `bg-blue-900` | Header Tabel, Aksen Kontainer Utama, Sidebar |
| **UNS Royal Blue** | `#1E40AF` / `#2563EB` | `bg-blue-800` / `bg-blue-600` | Tombol Utama (*Primary Button*), Link Aktif |
| **UNS Soft Blue Tint**| `#EFF6FF` / `#DBEAFE` | `bg-blue-50` / `border-blue-200` | Kartu Ruangan Tersedia, Badge Informasi Lembut |

### B. Palet Warna Status Izin & Verifikasi

| Status / Peruntukan | Kode HEX | Nilai Tailwind CSS | Contoh Komponen & Arti Status |
| :--- | :--- | :--- | :--- |
| **Disetujui / ACC (Aktif)** | `#059669` / `#10B981` | `bg-emerald-600` / `text-emerald-400` | Izin telah disetujui Kalab/Pembina, QR Pass Aktif |
| **Menunggu Verifikasi** | `#D97706` / `#F59E0B` | `bg-amber-600` / `bg-amber-500` | Permohonan baru diajukan, menunggu review |
| **Sedang Digunakan (Live)** | `#2563EB` / `#1D4ED8` | `bg-blue-600` / `text-white` | Mahasiswa sudah check-in di pos Satpam |
| **Ditolak / Batal** | `#DC2626` / `#EF4444` | `bg-red-600` / `text-red-400` | Berkas tidak memenuhi syarat atau jadwal bentrok |
| **Aksen Emas (*Warm Gold*)** | `#FACC15` / `#EAB308` | `bg-amber-400` / `text-amber-400` | Tombol CTA Hero, Badge Gate Pass, Counter Waktu |

---

## 2. Standar Tipografi (*Typography System*)

```html
<!-- Import Google Fonts resmi di <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
```

- **Judul Banner Hero & Judul Halaman:** `Montserrat` (Bold 700 / ExtraBold 800 / Black 900)
- **Nama Ruangan, Sub-header & Label:** `Montserrat` (SemiBold 600 / Bold 700)
- **Teks Paragraf & Input Formulir:** `Inter` / `Plus Jakarta Sans` (Regular 400 / Medium 500 / Bold 700)

---

## 3. Aturan Desain Ketat Anti-AI Slop (*Design Constraints*)

1. **Dilarang memakai bentuk kapsul bulat overload (`rounded-full`):**
   * Gunakan sudut membulat modern yang kokoh dan berwibawa: `rounded-xl` (12px) atau `rounded-2xl` (16px).
   * Kapsul `rounded-full` HANYA diperbolehkan untuk switcher tombol geser atau status dot kecil.
2. **Dilarang memakai emoji sistem pada tombol dan menu:**
   * Dilarang keras menempelkan emoji (karakter sistem) pada navigasi UI.
   * Seluruh ikon **wajib menggunakan Custom SVG Vector Icons** (`lucide-react` / Heroicons) berukuran proporsional (`size-4` s.d. `size-6`).
3. **Hindari kartu bertumpuk (*Card-in-Card Clutter*):**
   * Gunakan hierarki *Single-Layer Card* berbatas tegas `border border-slate-200/90` dan bayangan lembut `shadow-xs` / `shadow-sm`.
4. **Default theme dashboard wajib Light Theme:**
   * Antarmuka dashboard dan portal publik mahasiswa wajib berlatar terang (*Clean White Canvas*), tidak otomatis mengikuti dark mode OS perangkat.

---

## 4. Komponen UI Kunci (*Key UI Components*)

### A. Digital Gate Pass & QR Code Card (Untuk Mahasiswa & Satpam)
Komponen kartu tiket yang muncul setelah perizinan di-ACC oleh verifikator:
```html
<div class="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
    <!-- Header Tiket Navy UNS -->
    <div class="bg-blue-950 p-5 text-white flex items-center justify-between border-b border-blue-900">
        <div class="flex items-center gap-3">
            <img src="/images/logo_uns.png" alt="UNS" class="h-9 object-contain" />
            <div>
                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-400">Digital Gate Pass</h4>
                <p class="text-[10px] text-slate-300">Kampus UNS Madiun</p>
            </div>
        </div>
        <span class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            DISETUJUI
        </span>
    </div>

    <!-- QR Code & Data Pemohon -->
    <div class="p-6 space-y-4 text-center">
        <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl inline-block shadow-2xs">
            <img src="/api/qr/IZN-20260912-001" alt="QR Verifikasi" class="size-44 mx-auto" />
            <span class="font-mono text-xs font-bold text-slate-700 block mt-2">IZN/20260912/001</span>
        </div>

        <div class="text-left space-y-2 border-t border-slate-100 pt-3 text-xs">
            <div class="flex justify-between py-1 border-b border-slate-50">
                <span class="text-slate-500">Ruang / Lab</span>
                <span class="font-bold text-slate-900">Lab Komputer Jaringan (Lt. 2)</span>
            </div>
            <div class="flex justify-between py-1 border-b border-slate-50">
                <span class="text-slate-500">Penanggung Jawab</span>
                <span class="font-bold text-slate-900">Budi Santoso (M3123001)</span>
            </div>
            <div class="flex justify-between py-1 border-b border-slate-50">
                <span class="text-slate-500">Waktu Izin</span>
                <span class="font-bold text-blue-900">17:15 - 20:30 WIB</span>
            </div>
            <div class="flex justify-between py-1 border-b border-slate-50">
                <span class="text-slate-500">Verifikator</span>
                <span class="font-bold text-slate-900">Dr. Darmawan (Kalab)</span>
            </div>
        </div>
    </div>

    <!-- Footer Tindakan Satpam -->
    <div class="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
        <span class="text-[11px] text-slate-500">Tunjukkan tiket ini kepada Satpam</span>
        <button class="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-950 text-white text-xs font-bold shadow-xs">
            Unduh PDF
        </button>
    </div>
</div>
```

### B. Keterangan Waktu Akses
```html
<!-- Keterangan Hari Kerja -->
<div class="p-4 rounded-xl bg-blue-50/80 border border-blue-200 text-blue-950 flex items-center gap-3">
    <div class="size-9 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold shrink-0">
        17+
    </div>
    <div>
        <div class="text-xs font-bold">Senin – Jumat (Di Atas Jam Kuliah)</div>
        <div class="text-[11px] text-blue-800">Akses dibuka pukul 17.15 s.d. 21.00 WIB</div>
    </div>
</div>

<!-- Keterangan Akhir Pekan -->
<div class="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-950 flex items-center gap-3 mt-2">
    <div class="size-9 rounded-lg bg-amber-600 text-white flex items-center justify-center font-bold shrink-0">
        WKD
    </div>
    <div>
        <div class="text-xs font-bold">Sabtu – Minggu (Akhir Pekan)</div>
        <div class="text-[11px] text-amber-800">Akses dibuka pukul 08.00 s.d. 20.00 WIB</div>
    </div>
</div>
```