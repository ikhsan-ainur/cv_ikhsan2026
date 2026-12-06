# Plan CV 2 — evaluasi dan perbaikan index

Tanggal: 6 Desember 2026. Ruang lingkup: index.html, SCSS yang khusus untuk index, interaksi terkait, dan pemeriksaan. Bootstrap 4.3.1 tetap dipakai. Halaman detail dan URL bukti dipertahankan.

## Penilaian sebelum perubahan

Penilaian ini berdasarkan source halaman dan inspeksi foto asli; bukan hasil pengujian visual browser.

1. Hierarki hero belum tepat: aksi utama mengarah ke pengalaman, sedangkan unduhan CV yang dibutuhkan rekruter hanya berupa tautan kecil.
2. Nama perlu pemisahan baris eksplisit dan whitespace yang benar agar tidak terbaca AinurRohman. Heading harus tetap satu h1 dengan teks lengkap Ikhsan Ainur Rohman.
3. PPIC / INVENTORY / LOGISTICS sudah menjelaskan bidang, tetapi paragraf pembuka abstrak dan kurang memberi konteks kontribusi. Pertahankan makna, ringkas kalimat.
4. Foto asli cukup personal dan relevan untuk profil lulusan Teknik Industri. Latar sangat ramai; perbaiki crop dan komposisinya tanpa mengubah identitas atau menyunting wajah. Tampilkan sebagai foto profil dengan caption, bukan tombol palsu.
5. Grid kartu berulang pada pengalaman, proyek, kompetensi, dan prestasi menimbulkan ritme seragam. Animasi saja tidak menyelesaikan masalah layout ini.
6. Sertifikat terlalu dominan dan halaman panjang. Jadikan satu prestasi sebagai fokus dan sisanya daftar ringkas dengan tautan bukti yang tetap dapat dibuka.
7. Logo perusahaan dipakai hanya pada perusahaan yang sesuai. Label tipografi proyek bukan logo resmi.

## Arah desain

Editorial industrial: dominan putih, teks navy, bidang foto navy, dan aksen oranye untuk aksi penting. Variasi dibuat melalui komposisi dan skala, bukan warna ramai atau animasi berlebihan. Heading dan teks isi tetap sans serif.

## Implementasi langsung

| Bagian | Perubahan |
| --- | --- |
| Hero | Nama dua baris terkontrol; label bidang; akademik tetap lengkap; ringkasan singkat; tombol CV utama; pengalaman sekunder; foto dengan caption dan bingkai lebih bersih |
| Bukti pengalaman | Tiga capaian dari konten yang sudah tersedia, masing-masing menaut ke konteks pengalaman; tidak menambah angka baru |
| Pengalaman | Baris editorial dengan logo perusahaan dan penanda peran, menggantikan tiga kartu identik |
| Proyek | Satu proyek BOSAGA ditonjolkan dengan alur konseptual biomassa; empat proyek lain punya hierarki yang lebih ringkas dan tetap klik ke detail |
| Keahlian | Accordion native untuk eksplorasi metode dan bukti penerapan; tetap berfungsi tanpa JavaScript |
| Pendidikan | Blok ringkas dengan pembeda yang jelas dari sertifikasi |
| Prestasi | Satu sorotan dengan gambar bukti dan tiga daftar pendukung |
| Kontak | CTA singkat; email, salin email, LinkedIn dan CV tetap dapat dipakai |

## Aturan konten dan fungsi

- Pertahankan nama, program studi, kampus, email, tanggal, angka dan tautan sumber yang sudah ada. Jangan membuat klaim status open-to-work, keahlian baru, atau hasil terukur baru.
- Foto memakai assets/img/pasFotoIkhsan2.jpg, crop CSS; tidak membuat foto AI.
- Semua tombol CV menuju assets/docs/cvIkhsan.pdf; periksa file ada dan bertipe PDF.
- Reveal tetap ringan dan menghormati reduced motion; konten wajib tampil tanpa JavaScript dan saat print.
- Navbar, anchor lama, focus keyboard dan galeri bukti dipertahankan.
- Style baru dibatasi oleh .home-v2 agar halaman lain tidak berubah tanpa diminta.

## Urutan dan validasi

1. Tulis rencana ini sebelum implementasi.
2. Tulis ulang struktur index, tambahkan partial _home-v2.scss dan impor setelah style sebelumnya.
3. Sesuaikan target reveal untuk struktur baru tanpa menggandakan event listener.
4. Jalankan build SCSS, node --check, audit aset dan anchor. Periksa header PDF dan ukuran gambar.
5. Coba preview browser. Bila tool browser gagal, laporkan batas verifikasi dan jangan mengklaim responsivitas telah diuji visual.
6. Catat hasil nyata di validation.md; tidak melakukan commit atau publikasi otomatis.

Status awal: rencana ditulis; implementasi langsung mengikuti.

## Status akhir

Implementasi selesai. Build SCSS, sintaks JS, audit tautan dan aset, serta pemeriksaan file CV lulus. Foto asli sudah diinspeksi. Verifikasi visual browser belum dilakukan karena tool browser gagal dimulai (sandbox Windows 1920). Tidak ada klaim bahwa viewport atau interaksi sudah diuji melalui browser. Tidak melakukan commit atau publikasi.

## Audit lanjutan: modern look dan transisi

Temuan source: menu mobile memakai display:none sehingga tidak dapat bertransisi; accordion native berubah instan; baris pengalaman kurang respons; delay reveal memakai urutan global sehingga ritmenya tidak konsisten. Perbaikan: lapisan _home-motion.scss yang dibatasi homepage, navigasi mobile visibility/opacity, accordion Web Animations dengan penanganan klik cepat dan reduced motion, reveal per kelompok, hover/focus dan pressed state. Tidak ada animasi berulang, scroll hijacking, atau penundaan navigasi antarhalaman. Verifikasi browser tetap harus dilakukan jika tool tersedia.
