# Plan adaptasi interaksi DeveloperFolio untuk index

Tanggal: 6 Desember 2026. Status: draft sebelum audit UI/UX independen; implementasi belum dimulai.

## Tujuan

Index terasa seperti portofolio satu halaman yang mudah dijelajahi: hero ramah, navigasi section, reveal berarah yang ringan, akses kontak/CV, kartu responsif, dan foto clean. Pertahankan bahasa Indonesia, identitas navy/oranye, Bootstrap 4.3.1, HTML/JS statis, konten dan URL halaman detail.

## Referensi yang diperiksa

- https://github.com/saadpasta/developerFolio
- Greeting.js: fade dari bawah, ilustrasi di samping hero, social links dan CTA resume/kontak.
- Skills.js: fade kiri/kanan untuk pasangan visual dan konten.
- Header.js: navigasi anchor section serta header berbasis Headroom.
- Ini adaptasi pola perilaku dengan implementasi sendiri, bukan penyalinan source/aset atau migrasi React. Tidak mengambil klaim, ilustrasi, ikon, atau data pemilik referensi.

## Rencana interaksi

1. Navigasi utama index mengarah ke anchor Profil, Pengalaman, Proyek, Prestasi, Kontak. Halaman detail tetap dapat diakses dari kartu/tautan arsip. Hilangkan navigasi section kedua agar tidak duplikat.
2. Header tetap sticky; jangan menyembunyikannya saat scroll karena navigasi rekruter harus tetap mudah ditemukan. Tampilkan active section dengan aria-current=location.
3. Hero menampilkan sapaan singkat Halo, saya Ikhsan, nama lengkap, bidang kerja, akademik dan ringkasan. CV tetap aksi utama; social links LinkedIn/email adalah tautan nyata berlabel, tanpa jaringan sosial fiktif.
4. Reveal kiri/kanan untuk pasangan konten, bawah untuk kartu; durasi 500–650 ms, perpindahan maksimal 20 px, sekali saja. Tanpa animasi berulang, tilt/parallax, loader, atau scroll hijacking.
5. Tampilan kartu merespons hover dan keyboard focus; semua informasi/CTA penting tetap terlihat tanpa hover. Accordion yang sudah ada tetap dipertahankan.
6. Tambahkan tautan kembali ke profil yang tampil setelah scroll, target minimum 44 px, nama aksesibel dan reduced-motion. Jangan menyembunyikan elemen saat fokus masih berada di dalamnya.

## Rencana gambar clean

- Foto asli JPEG 900x1600 tetap dipakai. Jangan memakai PNG 21 MB atau memalsukan wajah/background.
- Bersihkan presentasi: hilangkan label dekoratif INDUSTRIAL ENGINEERING dan bingkai navy tebal; gunakan bingkai netral 12–16 px radius, crop 4:5 yang menjaga wajah dan selempang, bayangan tipis, satu caption.
- Ini crop CSS dan penataan area foto, bukan klaim bahwa background foto sudah dihapus. Foto asli tidak diubah.
- Logo tetap object-fit:contain pada alas putih; gambar sertifikat tetap contain agar teks/bukti tidak terpotong.
- Width/height eksplisit, hero eager/high priority; gambar di bawah fold lazy. Pertahankan alt yang tepat dan aset relatif.

## Aksesibilitas dan batas implementasi

- Konten terlihat tanpa JavaScript, IntersectionObserver, serta ketika reduced-motion aktif.
- Keyboard focus langsung menampilkan reveal ancestor. Mobile menu Escape dan aria-expanded tetap bekerja.
- Header nav tidak mengganti URL detail selain link pada index. Anchor lama tetap tersedia.
- Aktif section dihitung dari header nyata, bukan angka offset tetap; profil aktif di awal halaman dan kontak aktif mendekati dasar halaman.
- Aturan baru dimasukkan ke partial yang sudah relevan, hindari menumpuk stylesheet override.
- Theme toggle, Lottie dan animasi wave tidak termasuk karena tidak membantu tugas rekruter pada scope ini.

## Urutan kerja

1. Tulis plan ini.
2. Minta audit independen berperan reviewer UI/UX; catat risiko dan revisi plan sebelum mengedit source.
3. Implementasikan keputusan final.
4. Build Sass, sintaks JS, audit asset/anchor, uji state motion, serta cek regresi nav/section dan reduced-motion.
5. Coba browser preview bila tool dapat dimulai. Jika gagal seperti sebelumnya, laporkan keterbatasan dan jangan klaim pengujian visual browser.
6. Dokumentasikan hasil di plan ini dan validation.md. Tidak commit atau publish otomatis.

## Audit UI/UX independen sebelum implementasi

Reviewer: agent independen berperan reviewer UI/UX; audit atas plan, bukan klaim review oleh manusia atau inspeksi visual browser. Keputusan: lanjut setelah refinemen.

P1: CV, isi penting dan tautan tidak boleh bergantung hover/reveal; fokus keyboard segera membuka reveal ancestor. Offset anchor wajib mengikuti tinggi header dan diperbarui setelah resize. Semua ID anchor dan rute detail dipertahankan. Crop 4:5 tidak boleh dianggap otomatis benar: face/selempang harus diperiksa visual saat browser tersedia; sediakan fallback crop.

P2: urutan hero nama → arah profesional → ringkasan → CV; akademik subordinat. Tombol kembali ke profil minimal 44px, punya ruang aman mobile, tidak menutupi CTA, dan tidak hilang saat fokus. Motion sekali saja, pendek dan tidak menunda pembacaan.

Refinemen yang diadopsi: nama, bidang, ringkasan, dan CTA hero tidak di-opacity-hide; navigasi anchor memakai scroll-padding satu sumber sehingga offset tidak terhitung ganda; mobile punya clearance khusus untuk back-to-top; foto memakai frame netral dan JPEG asli; visual crop/320px/200% zoom dicatat sebagai belum terverifikasi jika browser tidak dapat dimulai.

Status: audit plan selesai sebelum perubahan source; implementasi dilanjutkan dengan refinemen di atas.

## Hasil eksekusi setelah audit

Implementasi selesai: nav index satu halaman dengan active section dan offset header dinamis; akses halaman detail tetap dari kartu/arsip; social links nyata; reveal berarah sekali dengan hero penting tetap langsung terlihat; tombol kembali ke profil dengan perlindungan fokus dan ruang footer; foto JPEG asli dengan bingkai netral tipis dan crop 4:5 tanpa perubahan background/identitas. Menu collapse diperluas sampai 991px agar tablet tidak padat.

Build SCSS dan sintaks JavaScript lulus. Audit 127 referensi lokal pada empat halaman lulus. Enam skenario state accordion dan enam skenario navigasi/struktur lulus lewat DOM boundary simulasi. Preview HTTP memberi respons berhasil untuk halaman dan aset. Browser CUA kembali gagal dibuka (kernel exited); layout 320px, zoom 200%, crop visual lintas viewport, dan pengujian keyboard browser belum terverifikasi. Ini batas verifikasi, bukan klaim semua kriteria visual sudah lulus.

Referensi pola: Greeting.js dan Skills.js dari DeveloperFolio (fade/directional reveal, social links/CTA), Header.js (anchor navigation). Tidak menyalin source/aset repositori; tidak menambahkan React, Lottie, atau perubahan tema.
