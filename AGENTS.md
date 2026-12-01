# Agent Guidelines & Coding Instructions — Izin Lab & Ruang Mahasiswa UNS
> **Instruksi Wajib untuk AI Assistant, Cursor, Claude Code, Windsurf, dan Vibe Coding Agent**

---

## 1. Prinsip Inti Proyek (*Core Principles*)
1. **Single Source of Truth:** Seluruh aturan visual, warna, dan komponen wajib mematuhi [`DESIGN_SYSTEM_GUIDE.md`](./DESIGN_SYSTEM_GUIDE.md) dan [`anti-ai-slop.md`](./anti-ai-slop.md).
2. **Business Logic Integrity:**
   - Jam Akses Hari Kerja (Senin–Jumat): **Hanya 17.15 – 21.00 WIB**.
   - Jam Akses Akhir Pekan (Sabtu–Minggu): **08.00 – 20.00 WIB**.
   - Verifikasi Lab Praktikum/Riset: **Wajib melalui Kalab**.
   - Verifikasi Ruang Ormawa/HIMA: **Wajib melalui Pembina HIMA**.
   - Notifikasi & Gate Pass: **Wajib terkirim ke Satpam setelah di-ACC**.
3. **Standar Desain UNS Eksekutif:**
   - Palet warna: UNS Deep Navy (`#172554`), Royal Blue (`#1E40AF`), Warm Gold (`#FACC15`), Emerald (`#059669`).
   - Font: `Montserrat` (Heading) + `Inter` / `Plus Jakarta Sans` (Body).

---

## 2. Strict Anti-AI Slop Rules
- **NO PURPLE/INDIGO GRADIENTS:** Jangan gunakan gradasi ungu/violet klise.
- **NO CAPSULE OVERLOAD (`rounded-full`):** Gunakan sudut membulat modern berwibawa (`rounded-xl` atau `rounded-2xl`). Kapsul bulat hanya untuk status dot atau switch geser.
- **NO EMOJIS IN UI & MARKDOWN:** Dilarang menggunakan emoji sistem pada tombol, badge, tabel, menu UI, maupun pada judul heading Markdown (H1, H2, H3). Gunakan SVG vector icons (`lucide-react`) pada UI dan penomoran bersih pada Markdown.
- **NO SPARKLES / AI GIMMICK ICONS:** Dilarang menggunakan ikon `Sparkles` / kilauan / `✨` pada UI web, badge fitur, maupun dokumentasi. Gunakan ikon institusional struktural (`Layers`, `Building2`, `ShieldCheck`, `FileCheck`).
- **PRE-EXECUTION BRIEFING (Wajib Keterangan Sebelum Eksekusi):** Setiap AI agent/asisten wajib menyampaikan penjelasan ringkas mengenai apa yang akan diubah sebelum mengeksekusi perubahan kode atau file ke pengguna.
- **DEFAULT LIGHT THEME:** Dashboard dan halaman publik wajib berlatar belakang terang (*clean white canvas*) secara default.

---

## 3. Navigasi Dokumen Spesifikasi
- [`README.md`](./README.md) — Gambaran umum sistem, regulasi jam, dan matriks hak akses.
- [`ALUR_SISTEM_DAN_SPESIFIKASI.md`](./ALUR_SISTEM_DAN_SPESIFIKASI.md) — SRS, alur approval, format WhatsApp Gateway, dan skema database ERD.
- [`DESIGN_SYSTEM_GUIDE.md`](./DESIGN_SYSTEM_GUIDE.md) — Panduan visual, warna token, dan komponen UI Gate Pass.
- [`anti-ai-slop.md`](./anti-ai-slop.md) — Pedoman detail eliminasi AI Slop.