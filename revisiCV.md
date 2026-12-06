# Revisi CV — Putaran 2: audit profesional UI/UX index

Tanggal: 6 Desember 2026. Objek: index.html pada portofolio Ikhsan Ainur Rohman. Metode: inspeksi source HTML, SCSS, JavaScript, dokumen audit konten, aset, dan foto yang sudah ditinjau. Audit ini bukan studi pengguna atau penilaian visual lintas perangkat; tool browser sebelumnya gagal dijalankan.

## Komentar profesional

Portofolio punya fondasi konten yang baik untuk target PPIC, inventory, logistics dan procurement: pengalaman industri, capaian dengan konteks perusahaan, proyek tugas akhir, dan bukti penghargaan. Identitas navy/oranye sudah konsisten dan aksi unduh CV mudah ditemukan.

Masalah utama berikutnya bukan menambah animasi. Index perlu membantu rekruter memahami siapa pemiliknya, bidang kerjanya, apa yang pernah dikerjakan, dan cara menghubunginya tanpa membaca terlalu banyak elemen dekoratif. Modern tidak harus berarti semakin banyak kartu, label, atau gerakan.

## Temuan dan keputusan

| Prioritas | Temuan pada index | Dampak | Perubahan yang dieksekusi |
| --- | --- | --- | --- |
| Tinggi | Hero memiliki label portofolio, label bidang, akademik, ringkasan, catatan CV, dua slogan, serta caption foto berulang | Terlalu banyak pesan bersaing sebelum bukti pengalaman | Hilangkan slogan dan pengulangan; satu label bidang, nama, akademik, dan paragraf ringkas yang menjelaskan konteks |
| Tinggi | Unduh CV tidak menawarkan jalur baca sebelum menyimpan | Pengunjung harus mengunduh untuk melihat dokumen | Pertahankan unduh sebagai utama; tambahkan tautan Pratinjau CV dengan tab baru yang dijelaskan dan rel noopener |
| Tinggi | Konten reveal memakai opacity 0 tetapi tautan tetap dapat menerima fokus | Pengguna keyboard dapat fokus pada konten yang belum terlihat | Saat focusin, munculkan target reveal beserta ancestor-nya dan hentikan observasi pada elemen itu |
| Sedang | Pengalaman dan prestasi memakai judul metaforis | Pengunjung perlu menafsirkan isi bagian | Gunakan Pengalaman profesional dan Prestasi terpilih; bahasa ringkas pada kontak |
| Sedang | Proyek ringkasan sangat singkat mendapat label Lihat proyek yang sama dengan karya berbukti | Ekspektasi pengunjung tidak sesuai isi halaman detail | Prioritaskan desain kemasan berbukti dan Go Barber; beri Lengis Hijau dan PTLF label Lihat ringkasan tanpa membuat detail baru |
| Sedang | Ikon Unicode proyek berbeda karakter dan ketebalannya | Konsistensi bergantung font perangkat | Ganti glyph proyek dengan SVG inline sederhana yang konsisten dan dekoratif |
| Sedang | Navigasi global menuju halaman detail, navigasi section menuju anchor, tanpa penjelasan | Pengunjung bisa menganggap keduanya duplikat | Beri konteks Di halaman ini; link section tetap kompatibel dengan anchor lama |
| Sedang | CSS menumpuk base, modernisasi awal, dan motion | Perubahan mudah saling menimpa | Edit partial yang relevan langsung, bukan menambah stylesheet override lagi; Bootstrap dan CSS hasil build tetap dipertahankan |
| Rendah | Label bidang menjadi 12 px pada mobile | Identitas peran sulit dipindai | Naikkan menjadi minimal 14 px dan izinkan pembungkusan pada lebar kecil |

## Batas editorial dan fakta

- Angka 13%, 95%, 98%, periode, IPK, dan peran tetap mengacu ke konten CV yang sudah ada; bukan hasil verifikasi independen baru.
- Foto asli tetap digunakan; crop tidak memotong wajah dan tidak mengubah identitas. Tidak membuat foto AI atau mengklaim telah memeriksa crop browser terbaru.
- BOSAGA tetap diberi konteks konsep tugas akhir, bukan produk yang sudah diterapkan.
- Lengis Hijau dan PTLF belum punya rincian kontribusi yang cukup untuk studi kasus; tidak menambah hasil atau periode rekaan.
- Aset CV, kontak, logo yang sesuai perusahaan, URL empat halaman, dan anchor lama dipertahankan.

## Eksekusi dan penerimaan

1. Dokumen ini ditulis sebelum revisi.
2. Ubah index dan partial SCSS yang sudah ada; perbaiki akses keyboard pada reveal.
3. Jalankan build Sass, audit lokal seluruh halaman, pemeriksaan JavaScript, dan pemeriksaan state animasi yang tersedia.
4. Tambahkan pemeriksaan semantic headline, CTA CV, landmark, dan alt gambar.
5. Coba browser preview jika dapat dijalankan; tulis batas verifikasi secara eksplisit jika gagal. Jangan menggunakan screenshot versi lama sebagai bukti hasil baru.
6. Catat hasil aktual di bagian akhir dokumen ini dan validation.md. Tidak melakukan commit atau publikasi otomatis.

Status: rencana siap; revisi langsung dieksekusi.

## Hasil pelaksanaan

Revisi index selesai. SCSS dikompilasi, sintaks JS lulus, 129 referensi lokal pada empat halaman lulus audit, dan enam pemeriksaan state accordion lulus. Pemeriksaan terpisah memastikan nama lengkap, satu h1/main, empat tautan CV yang konsisten, pratinjau tab baru, dan reveal target/ancestor yang langsung terlihat saat menerima fokus keyboard. Pengujian focus/state menggunakan boundary DOM simulasi; bukan pengukuran visual browser. Browser CUA dicoba lagi dan kernel gagal dimulai; belum ada verifikasi visual lintas viewport atau screenshot baru. Foto asli, klaim, dan konten halaman detail dipertahankan.
