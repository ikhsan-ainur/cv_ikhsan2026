# Portofolio Ikhsan Ainur Rohman

Website statis dengan Bootstrap v4.3.1 dan Custom SCSS. Semua konten utama ditulis dalam HTML; JavaScript menambahkan reveal animations, filter, galeri, dan navigasi interaktif.

## Menjalankan secara lokal

1. Jalankan npm ci untuk memasang dependensi sesuai package-lock.json.
2. Jalankan npm run vendor untuk menyalin CSS Bootstrap dan lisensinya ke assets/vendor/bootstrap/.
3. Jalankan npm run build:css untuk mengompilasi SCSS.
4. Jalankan npm run preview lalu buka http://127.0.0.1:8787.

Gunakan npm run watch:css saat mengedit style. Halaman juga dapat dibuka langsung dari index.html; fitur clipboard lebih andal melalui localhost atau HTTPS.

## Struktur dan sumber perubahan

| Lokasi | Fungsi |
| --- | --- |
| index.html | Profil, pengalaman, Proyek pilihan, keahlian, prestasi, kontak |
| proyek.html | Arsip proyek dengan filter dan anchor detail |
| pengalaman.html | Detail pengalaman profesional |
| prestasi.html | Arsip penghargaan dan galeri bukti |
| assets/scss/_base.scss | Style dasar yang dipertahankan dari website sebelumnya |
| assets/scss/main.scss | Token SCSS, mixin, style modern, responsif, dan animasi |
| assets/css/style.css | Hasil kompilasi; jangan diedit langsung |
| assets/js/main.js | Menu, filter, galeri dialog, clipboard, reveal, indikator scroll |
| assets/vendor/bootstrap/ | Bootstrap 4.3.1 lokal beserta lisensi MIT |
| scripts/vendor.cjs | Menyalin aset vendor dari dependensi |
| scripts/serve.cjs | Server preview lokal, bukan server produksi |

## Identitas visual dan logo

Palet navy, putih, dan oranye mengikuti identitas website yang sudah ada. Ringkasan berjudul Proyek pilihan hanya ada di index. Halaman proyek memakai judul Arsip proyek dan tetap mempertahankan seluruh anchor detail.

| Berkas logo | Penempatan |
| --- | --- |
| assets/img/logo/lengis hijau.jpeg | Kartu proyek PT Lengis Hijau di index |
| assets/img/logo/china state construction.jpeg | Kartu pengalaman China State Construction di index |
| assets/img/logo/artawesana sakti gemilang.jpeg | Kartu pengalaman Arthawenasakti di index |

Logo menggunakan object-fit: contain agar proporsinya tetap utuh. BOSAGA, PTLF, LOGISTICHAMP, dan Go Barber memakai label tipografi, karena logo aslinya belum tersedia. Logo perusahaan lain tidak dipakai sebagai pengganti.

## Interaksi dan aksesibilitas

- Reveal berjalan sekali ketika konten memasuki viewport. Tanpa JavaScript atau IntersectionObserver, konten tetap terlihat.
- prefers-reduced-motion menonaktifkan animasi dan smooth scroll. Konten tetap terlihat saat preferensi berubah maupun saat dicetak.
- Navigasi mobile mendukung Escape, penutupan melalui tautan, dan klik di luar header.
- Indikator scroll memakai requestAnimationFrame dan tidak mengubah kendali scroll pengguna.
- Filter proyek dan prestasi memakai aria-pressed dan pengumuman jumlah hasil.
- Galeri bukti memakai dialog native, tombol sebelumnya/berikutnya, Escape, dan tombol panah keyboard.
- Tautan detail, email, LinkedIn, dan PDF tetap berupa tautan HTML biasa.
- CSS Bootstrap dimuat sebelum CSS khusus. JavaScript Bootstrap/jQuery tidak dibutuhkan oleh komponen yang dipakai.

## Mengubah konten

Edit HTML pada halaman terkait. Untuk menambah kartu, ikuti struktur project-list atau achievement-card. Reveal otomatis diterapkan pada jenis kartu yang didukung oleh main.js. Nama berkas dengan spasi harus memakai URL encoding pada src atau href. Semua CTA CV diarahkan ke assets/docs/cvIkhsan3.pdf.

Setelah mengedit SCSS, jalankan npm run build:css dan commit sumber SCSS beserta CSS hasilnya. Untuk hosting statis, salin empat HTML dan folder assets; node_modules tidak perlu dipublikasikan. Tidak ada publikasi hosting yang dilakukan oleh pembaruan ini.

## Pemeriksaan

Jalankan node --check assets/js/main.js dan npm run build:css. Pemeriksaan tautan lokal dapat dijalankan dengan scripts/audit.py menggunakan Python 3. Periksa manual pada lebar 360, 768, dan 1440 px: menu, kartu, filter, dialog, reduced motion, dan print. Lihat validation.md untuk hasil serta batas verifikasi terakhir.

## Homepage CV 2

Penilaian dan rencana pembaruan ada di plancv2.md. Style khusus index ada di assets/scss/_home-v2.scss, diimpor terakhir oleh main.scss dan dibatasi .home-v2. Keahlian di index memakai details/summary native yang dapat dibuka dengan keyboard tanpa JavaScript. Hero memakai foto asli dan tombol CV utama; berkas CV tetap assets/docs/cvIkhsan3.pdf.

## Lapisan transisi modern

assets/scss/_home-motion.scss mengatur motion token, hover/focus/pressed, reveal, dan menu mobile untuk homepage. Accordion native ditingkatkan dengan Web Animations API, dapat dibalik saat diklik cepat, dan kembali ke tinggi natural setelah selesai. Reduced motion, perubahan ukuran, print, dan tab yang disembunyikan menyelesaikan animasi yang aktif. Jalankan npm run check:motion untuk pemeriksaan state; ini tidak menggantikan pengujian layout dan keyboard pada browser.

## Adaptasi DeveloperFolio

Plan dan audit independen sebelum eksekusi ada di planDeveloperFolio.md. Index kini memakai navigasi anchor dan indikator section aktif. Link detail tetap pada kartu/arsip. Tautan sosial tetap email dan LinkedIn pemilik. Hero penting tetap terlihat tanpa menunggu reveal; gambar asli memakai bingkai minimal dan crop CSS, bukan background removal. Jalankan npm run check:navigation dan npm run check:motion untuk memeriksa state; pengujian ini tidak menggantikan audit visual browser.
