# Panduan Anti-AI Slop (Craft & Technical Documentation Standards)
> **Pedoman Wajib bagi AI Assistant dan Developer dalam Mendesain UI, Menulis Copywriting, Menyusun Dokumentasi Markdown, dan Mengembangkan Source Code**  
> *Sistem Izin Akses Lab & Ruangan Mahasiswa — Universitas Sebelas Maret (UNS) Kampus Madiun*

---

## 1. Definisi "AI Slop"
AI Slop adalah hasil kerja kecerdasan buatan yang generik, klise, malas, berlebihan, dan tidak memiliki sentuhan kualitas serta cita rasa manusia (lack of craft). AI slop merusak kredibilitas sistem melalui empat ranah utama:
1. **Dokumentasi Markdown:** Menaburkan emoji hiasan (✨, 🚀, 💡, 📌, 🏛️, ⚙️, 🛡️, 📋, 🔥, 🎯) pada setiap judul bab H1/H2/H3 dan bullet list sehingga tampak kekanak-kanakan dan murahan.
2. **Desain Antarmuka (UI/UX):** Warna gradasi ungu-biru pasaran, tombol dan badge kapsul bulat (`rounded-full`) berlebihan, ikon emoji sistem pada UI web, dan tata letak hampa tanpa hierarki proporsional.
3. **Copywriting & Konten:** Frasa robotik klise (*delve into, seamlessly, revolutionize, testament, tapestry, elevate*), kalimat pembuka basa-basi, dan nada hiperbolis.
4. **Source Code:** Komentar kode yang menyatakan hal sepele (*obvious comments*), lapisan abstraksi yang tidak berguna (*over-engineering*), dan penanganan error palsu yang memperlambat performa.

---

## 2. Anti-AI Slop: Aturan Format Dokumentasi Markdown (.md)

Dokumentasi teknis institusi resmi (seperti standar RFC, Stripe, Apple Developer, Laravel, dan GitHub Docs) bercirikan kesederhanaan, ketegasan struktur, dan kejelasan substansi:

### Larangan Format Markdown:
1. **Dilarang menaruh emoji pada Heading (H1, H2, H3, H4):**
   * *Buruk (AI Slop):* `# 🏛️ Sistem Izin Lab`, `## 📌 Latar Belakang`, `## ⚙️ Validasi Logika`, `## 🚀 Cara Menjalankan`.
   * *Standar Bersih:* `# Sistem Izin Lab`, `## 1. Latar Belakang`, `## 2. Validasi Logika`, `## 3. Panduan Instalasi`.
2. **Dilarang menaburkan emoji pada bullet points dan tabel:**
   * *Buruk (AI Slop):* `✨ Fitur Unggulan:`, `🔥 Kecepatan Tinggi`, `💡 Catatan Penting:`.
   * *Standar Bersih:* Gunakan bullet standar (`-` atau `*`) dan sintaks Callout resmi GitHub:
     ```markdown
     > [!NOTE]
     > Informasi tambahan atau konteks implementasi.

     > [!IMPORTANT]
     > Ketentuan wajib atau pembatasan jam operasional.

     > [!WARNING]
     > Konsekuensi keamanan atau potensi pembatalan izin.
     ```
3. **Dilarang menggunakan kata pengantar basa-basi pada awal dokumen:**
   * *Buruk (AI Slop):* "Dalam era digital yang terus berkembang ini, penting bagi kita untuk menyelami..."
   * *Standar Bersih:* Langsung ke tujuan teknis dokumen (*executive summary*).

---

## 3. Anti-AI Slop: Aturan Desain Antarmuka (UI/UX)

### Larangan Desain Antarmuka:
1. **Dilarang memakai warna gradasi ungu-biru / AI Neon Glow:**
   * *Larangan:* `bg-gradient-to-r from-purple-600 to-indigo-600`, `bg-violet-500`, efek neon glowing.
   * *Standar UNS:* Gunakan palet resmi institusi: **UNS Deep Navy (`#172554` / `#1E3A8A`)**, **Royal Blue (`#1E40AF`)**, **Emerald Green (`#059669`)**, dan aksen **Warm Gold (`#FACC15`)**.
2. **Dilarang memakai bentuk kapsul bulat overload (`rounded-full`):**
   * *Larangan:* Seluruh tombol, badge status, kartu, dan filter berbentuk kapsul pil lonjong.
   * *Standar UNS:* Gunakan sudut tegas modern berwibawa: **`rounded-xl` (12px)** atau **`rounded-2xl` (16px)**. Bentuk `rounded-full` hanya untuk status dot berukuran kecil (`size-2.5`) atau switcher tombol geser.
3. **Dilarang keras memakai karakter Emoji Sistem pada elemen UI:**
   * *Larangan:* Tombol `[Ajukan 🚀]`, menu `[Daftar Izin 📋]`, badge `[Terverifikasi 🛡️]`.
   * *Standar UNS:* Seluruh ikon **wajib menggunakan Custom SVG Vector Icons** (`lucide-react` atau Heroicons) dengan kontainer terukur (`size-8` s.d. `size-10`, `rounded-xl`).
4. **Dilarang membuat Floating Blur Blobs / Orbs hampa:**
   * *Larangan:* Lingkaran warna ungu/merah kabur bertebaran di latar belakang (`blur-3xl bg-purple-500/20`).
   * *Standar UNS:* Kanvas bersih bertekstur grid halus, batas kartu tegas `border border-slate-200/90`, bayangan lembut `shadow-xs` / `shadow-sm`.
5. **Dilarang membuat efek Kartu Bertumpuk (Card-in-Card Clutter):**
   * *Larangan:* Kartu di dalam kartu bertingkat yang membuat tampilan sesak.
   * *Standar UNS:* Arsitektur *Single-Layer Card* dengan garis batas horizontal tipis (`border-b border-slate-100`).
6. **Dilarang memakai Ikon Sparkling / AI Gimmick (`Sparkles`, `✨`):**
   * *Larangan:* Memasang icon kilauan bintang/sparkles pada badge fitur, heading, maupun tombol UI yang terkesan murahan (*AI slop gimmick*).
   * *Standar UNS:* Gunakan ikon institusional yang mencerminkan fungsi nyata dan berwibawa: `Layers`, `Building2`, `ShieldCheck`, `FileCheck`, `Lock`.
6. **Dilarang memaksakan Dark Mode secara otomatis:**
   * *Larangan:* Dashboard otomatis hitam pekat mengikuti OS Windows tanpa kontras teks yang layak.
   * *Standar UNS:* Inisialisasi awal tema wajib **Clean Light Mode** (*white canvas*), opsi dark mode dapat diaktifkan secara eksplisit oleh pengguna.

---

## 4. Anti-AI Slop: Aturan Bahasa & Teks (Copywriting)

Teks antarmuka harus mencerminkan instansi pendidikan tinggi negeri resmi (UNS): ringkas, lugas, tegas, dan mudah dipahami oleh mahasiswa, dosen, serta petugas keamanan.

### Daftar Kata & Frasa Terlarang (Banned AI Clichés):
| Frasa Terlarang (AI Slop) | Alasan Penolakan | Alternatif Bahasa Manusia & Resmi |
| :--- | :--- | :--- |
| *Delve into... / Mari kita telusuri...* | Klise pembuka AI nomor satu | Langsung ke inti (contoh: *Pilih Ruangan*) |
| *Revolutionize / Merevolusi* | Hiperbolis & tidak realistis | *Mempermudah / Menertibkan* |
| *Seamlessly / Mulus tanpa hambatan* | Klise marketing hampa | *Otomatis / Realtime* |
| *Elevate / Tingkatkan ke level baru* | Bertele-tele | *Perbarui / Lengkapi* |
| *Testament to / Bukti nyata dari* | Klise dramatis AI | Tuliskan data konkret atau angka |
| *In conclusion / Kesimpulannya* | Basa-basi pengisi kata | Langsung ke langkah aksi |
| *It is important to remember that...* | Nada menggurui robotik | Berikan instruksi langsung (contoh: *Wajib hadir tepat waktu*) |
| *Tapestry / Jalinan yang kaya* | Metafora klise | Tuliskan penjelasan teknis langsung |

---

## 5. Anti-AI Slop: Aturan Kode Program (Clean Code Standards)

1. **Hapus Komentar Sepele (No Obvious Comments):**
   Jangan menulis komentar yang hanya mengulang fungsi sintaks kode (`// Set loading to true`, `// Fetch data`).
2. **Jangan Membuat Abstraksi Kosong (No Premature Over-engineering):**
   Tulis kode yang langsung pada tujuannya, hindari membuat puluhan file wrapper kecil jika fungsinya dapat diselesaikan secara ringkas.
3. **Gunakan Tipe Data Kuat (Strict Typing):**
   Definisikan interface/type eksplisit untuk data model (`IzinAkses`, `RuangLab`, `UserVerifikator`) daripada mencemari kode dengan tipe `any`.
4. **Validasi Waktu Sesuai Regulasi:**
   Kunci jam input: **17.15 - 21.00 WIB (Senin–Jumat)** dan **08.00 - 20.00 WIB (Sabtu–Minggu)**.

---

## 6. Checklist Kepatuhan Sebelum Commit
- [ ] Tidak ada emoji hiasan (✨, 🚀, 💡, dll.) pada judul heading atau dokumen Markdown.
- [ ] Tidak ada warna gradasi ungu/indigo neon.
- [ ] Tidak ada badge atau tombol berbentuk kapsul bulat berulang (`rounded-full`).
- [ ] Seluruh ikon UI menggunakan SVG vector bersih, bukan emoji sistem.
- [ ] Tidak ada frasa klise AI (*delve, seamlessly, revolutionize*).
- [ ] Tema default adalah Clean Light Mode.
- [ ] Pembagian verifikator sesuai peran: Kalab (Lab) dan Pembina HIMA (Ruang Ormawa).
- [ ] Notifikasi otomatis terhubung ke pos Satpam setelah izin disetujui.