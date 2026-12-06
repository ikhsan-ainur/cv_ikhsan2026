# Rencana website portofolio lulusan Teknik Industri

Bangun website statis berbahasa Indonesia dengan **HTML, CSS, dan JavaScript murni**. Pengunjung utamanya adalah rekruter, calon klien, dan mitra proyek. Dari beranda, mereka bisa mengenali bidang minat pemilik, memilih karya yang relevan, lalu melihat kontribusi pribadi dan buktinya.

## Acuan desain

Beranda Sebastian Salutare menampilkan profil dan ringkasan akademik di awal, kemudian memberi jalan ke proyek, kompetisi, kepemimpinan, dan penghargaan. Halaman kompetisinya menjelaskan masalah, solusi, metode, dan hasil yang bisa diperiksa. Gunakan pola ini untuk menyusun pengalaman milik klien. [Beranda Sebastian](https://portfolio-sebastian-theta.vercel.app/) · [Contoh halaman kompetisi](https://portfolio-sebastian-theta.vercel.app/competitions)

Untuk versi fresh graduate, letakkan **proyek dan prestasi sebelum pengalaman magang**. Beri prestasi nonakademik ruang yang setara dengan prestasi akademik. Semua nama, angka, foto, dokumen, dan cerita berasal dari pemilik portofolio.

## Halaman dan isi

| Halaman | Susunan yang dibangun |
|---|---|
| Beranda · `index.html` | Nama, gelar atau program studi, bidang minat, foto bila tersedia, tombol **Lihat karya** dan **Unduh CV**. Setelah itu tampilkan maksimal tiga sorotan terverifikasi, proyek pilihan, satu prestasi akademik, satu prestasi nonakademik, lalu kontak. |
| Proyek · `proyek.html` | Kumpulan tugas akhir, praktikum, proyek mandiri, atau proyek magang. Setiap ringkasan memuat judul, konteks, peran, dan hasil. Tautkan ke studi kasus di bagian bawah halaman dengan alamat tetap, misalnya `proyek.html#simulasi-antrean`. |
| Lomba & prestasi · `prestasi.html` | Sediakan filter **Semua**, **Akademik**, dan **Nonakademik**. Tampilkan nama ajang atau penghargaan, penyelenggara, tahun, tingkat, peran individu atau tim, serta hasil sebenarnya. Sertakan foto, poster, sertifikat, atau tautan penyelenggara jika tersedia. |
| Pengalaman · `pengalaman.html` | Susun organisasi, kepanitiaan, relawan, asisten laboratorium, dan magang menurut waktu terbaru. Untuk tiap peran, jelaskan tanggung jawab, satu tindakan pribadi, dan hasil kegiatan. |
| Profil & kontak · `index.html#profil` dan `index.html#kontak` | Ringkas pendidikan dan keterampilan. Kaitkan alat seperti Excel, Minitab, atau perangkat simulasi ke karya yang menunjukkan penggunaannya. Sediakan email, LinkedIn, dan CV yang siap dibagikan. |

**Aturan penyuntingan.** Satu karya punya satu cerita utama. Jika proyek akhir juga memenangi lomba, letakkan metodenya di halaman proyek dan cantumkan peringkat beserta tautan **Baca proyek** di halaman prestasi. Bedakan peran peserta, finalis, juara, dan panitia. Jika hasilnya belum diukur, jelaskan luaran yang benar-benar selesai.

## Bahan yang perlu dikumpulkan

- **Profil** — nama tampilan, program studi, kampus, tahun lulus, satu kalimat tentang masalah industri yang ingin dikerjakan, foto pilihan, CV PDF, dan kontak profesional.
- **Proyek** — judul, periode, masalah awal, batas lingkup, ukuran tim, peran pemilik, metode, alat, hasil, dan satu bukti. Untuk angka perbaikan, catat kondisi awal, kondisi akhir, satuan, dan apakah angka berasal dari simulasi atau penerapan.
- **Prestasi** — nama resmi, kategori, tingkat, penyelenggara, tahun, status atau peringkat, serta bukti yang boleh ditampilkan. Prestasi nonakademik bisa berupa olahraga, seni, debat, atau pengabdian.
- **Organisasi dan magang** — posisi, periode, kegiatan yang ditangani, keputusan atau kontribusi pribadi, dan luaran. Pilih foto atau dokumen yang telah disetujui untuk publikasi.

### Contoh alur satu studi kasus

Untuk proyek simulasi antrean praktikum, buka dengan pertanyaan yang ingin dijawab, misalnya *berapa loket yang dibutuhkan pada jam sibuk?* Tampilkan alur awal, jelaskan bagaimana data kedatangan dikumpulkan dan apa yang dikerjakan pemilik dalam tim. Bandingkan skenario dengan tabel waktu tunggu, cantumkan asumsi, lalu tutup dengan rekomendasi dan tautan ke poster atau laporan. Ganti contoh ini dengan proyek aktual sebelum terbit.

## Tata letak dan gaya visual

- **Desktop.** Pakai kontainer maksimal 1120 px. Pada bagian pembuka, tempatkan nama, ringkasan, dan tombol di kiri, lalu foto atau visual proyek di kanan. Di bawahnya, gunakan dua kolom untuk kartu proyek. Jika hanya ada satu proyek unggulan, berikan ruang lebih untuk gambar dan ringkasannya.
- **Ponsel.** Di bawah 768 px, ubah susunan menjadi satu kolom. Urutkan nama, ringkasan, tombol, lalu gambar. Biarkan filter membungkus ke baris berikutnya. Pastikan kartu tetap mudah dibaca pada lebar 360 px.
- **Warna.** Mulai dengan latar putih kelabu `#F6F8FA`, permukaan kartu putih, teks biru tua `#142C43`, dan aksen hijau gelap `#08685E` untuk tautan serta tombol utama. Definisikan nilai tersebut sebagai variabel di `:root`.
- **Tipografi dan gambar.** Gunakan Inter dengan cadangan `system-ui, sans-serif`. Mulai dari teks isi 16 px, tinggi baris 1.6, dan judul utama `clamp(2.25rem, 5vw, 4rem)`. Utamakan foto prototipe, diagram proses, atau poster lomba. Tambahkan keterangan yang menjelaskan apa yang perlu dilihat pembaca.

## Struktur berkas

```text
portofolio/
├── index.html
├── proyek.html
├── prestasi.html
├── pengalaman.html
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── img/
    └── docs/               # CV, poster, sertifikat, atau laporan publik
```

Tulis konten utama langsung dalam HTML supaya halaman dan tautan bukti tetap terbaca saat JavaScript mati. Gunakan jalur relatif seperti `assets/docs/cv.pdf` agar website juga berjalan di subfolder GitHub Pages. Muat `main.js` dengan atribut `defer`.

## Perilaku JavaScript

1. **Menu ponsel.** Tombol menu mengubah `aria-expanded` dan visibilitas navigasi. Tombol Escape menutup menu dan mengembalikan fokus ke tombol pembuka. Sebelum JavaScript aktif, tautan navigasi tetap terlihat.
2. **Filter prestasi.** Beri setiap entri atribut `data-kategori="akademik"` atau `data-kategori="nonakademik"`. Saat tombol dipilih, perbarui `aria-pressed`, tampilkan entri yang cocok, dan umumkan jumlah hasil melalui `aria-live="polite"`. Mulai dengan semua entri terlihat. Tampilkan pesan singkat jika filter kosong.
3. **Detail dan bukti.** Gunakan tautan HTML biasa untuk menuju studi kasus atau membuka PDF. Untuk uraian panjang di dalam satu entri, gunakan `<details>` dan `<summary>`. Tulis label spesifik seperti **Lihat poster final** atau **Unduh CV (PDF)**.

## Urutan pengerjaan

1. Pilih materi dari klien. Mulai dengan satu proyek lengkap, satu prestasi, dan satu pengalaman organisasi untuk menguji seluruh alur.
2. Bangun empat halaman HTML dan navigasi bersama. Pastikan setiap tautan dari beranda sudah menuju isi yang tepat.
3. Selesaikan tampilan ponsel terlebih dahulu, lalu atur tata letak desktop, komponen kartu, dan gaya fokus keyboard di CSS.
4. Tambahkan menu dan filter di JavaScript. Lengkapi konten setelah pola satu entri terasa jelas dan mudah dibaca.
5. Uji di peramban melalui server lokal. Jika Python tersedia, jalankan `python -m http.server 8000` dari folder proyek dan buka `http://localhost:8000`. Setelah materi disetujui klien, unggah berkas statis ke hosting pilihannya dan uji ulang tautan publik.

## Kriteria selesai

- [ ] Dari beranda, pengunjung dapat mencapai studi kasus, prestasi nonakademik, dan CV dalam paling banyak dua klik masing-masing.
- [ ] Setiap proyek menyebutkan peran pemilik dan hasil. Prestasi menampilkan status yang akurat dan setiap tombol bukti membuka dokumen yang sesuai.
- [ ] Filter akademik dan nonakademik berfungsi. Memilih **Semua** menampilkan kembali seluruh entri.
- [ ] Semua halaman berfungsi pada lebar 360, 768, dan 1440 px tanpa gulir horizontal. Menu, filter, dan tautan dapat dioperasikan dengan keyboard.
- [ ] Setiap halaman memiliki satu judul utama, judul tab yang unik, teks alternatif untuk gambar informatif, dan penanda bagian aktif pada navigasi.
- [ ] Tautan CV, kontak, gambar, dan tautan langsung ke studi kasus berfungsi setelah publikasi. Seluruh contoh dan dokumen sudah diganti dengan materi klien.