# Rencana pembaruan CV dan portofolio Ikhsan

Tanggal penyusunan: 6 Desember 2026 (Asia/Jakarta).
Status: spesifikasi dan handoff implementasi; website belum diubah.
Target: website CV/portofolio profesional yang lebih interaktif, berwarna solid dan tegas, serta cepat dipahami rekruter PPIC, inventory control, logistics, dan procurement.

## 1. Instruksi awal untuk model pelaksana

1. Baca dokumen ini, `plan.md`, seluruh HTML, `assets/css/style.css`, dan `assets/js/main.js`. Periksa instruksi `AGENTS.md` yang berlaku jika ada.
2. Kerjakan di proyek statis yang sudah ada. Pertahankan HTML, CSS, dan JavaScript murni; tidak perlu migrasi framework, build system, backend, atau layanan berbayar.
3. Implementasikan arah desain yang sudah dipilih di bawah. Tidak perlu meminta pengguna memilih ulang palet atau tata letak untuk memulai.
4. Pertahankan URL empat halaman dan anchor lama. Tambahkan anchor baru secara kompatibel; jangan memutus tautan bukti dan navigasi.
5. Semua data faktual harus bisa ditelusuri ke dokumen pemilik. Bedakan data yang tercantum di CV, data yang didukung sertifikat, serta klaim yang masih perlu konfirmasi.
6. Selesaikan pekerjaan visual dan fungsi yang tidak bergantung pada data hilang. Catat kekurangan materi dalam dokumen internal, bukan mengisi fakta atau angka rekaan.
7. Setelah implementasi, laporkan perubahan, hasil pemeriksaan nyata, serta hal yang masih menunggu data. Jangan menyatakan pengujian browser atau verifikasi sertifikat sudah dilakukan jika belum.

### Batas pekerjaan saat handoff

- Pekerjaan saat ini hanya menghasilkan `cvPlan.md`.
- Implementasi berikutnya mencakup empat halaman, CSS bersama, interaksi bersama, penataan konten, dan penyiapan unduhan CV publik.
- Publikasi hosting bukan bagian dari implementasi lokal otomatis.
- Panduan ini menggantikan arahan visual lama di `plan.md` yang bertentangan; fakta pemilik dan instruksi pengguna terbaru tetap diutamakan.

## 2. Hasil audit proyek yang menjadi dasar

| Bagian | Kondisi sekarang | Tindakan yang direncanakan |
|---|---|---|
| `index.html` | Profil, sorotan, proyek, penghargaan, pengalaman, kontak | Perjelas positioning profesional; tambah pendidikan, keterampilan berbukti, sertifikasi; rapikan prioritas |
| `proyek.html` | Lengis Hijau, BOSAGA, PTLF masih judul; beberapa proyek memiliki narasi; ada dua contoh studi | Lengkapi hanya dari sumber; prioritaskan kasus aktual; keluarkan contoh studi yang tidak memiliki bukti dari tampilan publik |
| `prestasi.html` | Enam entri; filter akademik/nonakademik; PDF sertifikat | Pertahankan arsip dan filter, tambah tingkat kompetisi, perjelas status juara/peserta/penerima pendanaan |
| `pengalaman.html` | Dua magang; CSC baru berupa foto dokumentasi | Jadikan CSC entri pengalaman terbaru, lengkapi kronologi dan kontribusi dari CV |
| `assets/css/style.css` | Forest green, warna krem, judul serif, foto miring, kartu pastel | Ganti ke navy/oranye solid; judul sans tebal; foto lurus; konsolidasi token dan aturan lama |
| `assets/js/main.js` | Menu mobile, filter prestasi, dialog galeri, gerak ringan sudah ada | Refaktor dan perluas; jangan menduplikasi listener, dialog, atau fitur yang sudah berfungsi |
| Kontak | Email dan LinkedIn contoh | Ganti dengan kontak pemilik yang ditemukan di CV |
| Unduhan | Semua CTA menuju `cv-ikhsan-contoh.pdf` | Siapkan PDF publik aktual, periksa isinya, kemudian ubah semua CTA secara konsisten |

### Sumber lokal yang sudah diperiksa

- Empat HTML, `plan.md`, CSS, dan JavaScript sudah dibaca.
- Teks dari `ENG CV ATS_IKHSAN AINUR ROHMAN_PPIC.pdf` sudah diekstrak; PDF berjumlah tiga halaman. Tautan anotasinya juga diperiksa.
- Pemeriksaan PDF pada tahap perencanaan adalah ekstraksi teks, bukan inspeksi visual setiap halaman. Model pelaksana harus memeriksa layout PDF sebelum menerbitkan versi publik.
- Folder `IKHSAN AINUR ROHMAN UPDATE/` berisi bahan foto dan sertifikat asli. `assets/img/` dan `assets/docs/` berisi versi yang digunakan website.
- Isi sertifikat belum diaudit satu per satu dalam penyusunan rencana ini. Keberadaan file tidak berarti semua klaim di dalam website sudah terbukti.

## 3. Referensi yang diteliti dan cara menggunakannya

Referensi diakses 6 Desember 2026. Catatan berikut merupakan sintesis desain untuk proyek ini. Konten halaman telah dibaca melalui web; tidak ada klaim bahwa seluruh perilaku visual referensi telah diuji langsung dalam browser.

| Referensi | Temuan relevan | Penerapan untuk Ikhsan |
|---|---|---|
| [Brittany Chiang](https://brittanychiang.com/) | Identitas profesi langsung terbaca, pengalaman berurutan, proyek dan teknologi terkait | Ringkasan peran yang jelas, entri pengalaman yang mudah dipindai, tautan keterampilan ke karya |
| [Sebastian Salutare](https://portfolio-sebastian-theta.vercel.app/) | Portofolio Teknik Industri dengan pengalaman profesional, kompetensi, kontribusi, dan proyek | Struktur yang relevan bagi industri; angka capaian selalu terikat pada konteks pekerjaan pemilik |
| [Bruno Simon](https://bruno-simon.com/) | Eksplorasi portofolio melalui dunia interaktif dan kendali eksplisit | Ambil semangat interaksi yang memberi respons; terjemahkan menjadi filter, timeline, dan galeri ringan. Dunia 3D tidak termasuk scope |
| [Josh W. Comeau](https://www.joshwcomeau.com/) | Konten editorial dan eksplorasi animasi/interaksi web | Microinteraction seperlunya dan detail kasus yang bisa dieksplorasi; bukan meniru seluruh situs blog |
| [Harvard MCS: Strong Resume](https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/) | Bahasa spesifik, aktif, faktual; organisasi konsisten; pengalaman terbaru dahulu | Pedoman penulisan bullet dan urutan pengalaman, serta pemeriksaan kontak dan hasil |
| [MIT CAPD: Resumes](https://capd.mit.edu/resources/resumes/) | Sesuaikan CV dengan posisi, format mudah dikenali, jelaskan cara melakukan pekerjaan | Fokus PPIC/logistik; pilih bukti relevan; sediakan versi PDF ringkas bagi rekruter |

### Prinsip CV umum yang dipakai

- Website menjadi ruang eksplorasi bukti dan kasus. PDF menjadi ringkasan lamaran yang mudah dipindai.
- Isi PDF: identitas/kontak, ringkasan singkat bila berguna, pengalaman relevan, pendidikan, kompetensi teknis, sertifikasi, serta penghargaan terpilih.
- Gunakan kronologi terbaru dahulu di dalam setiap kelompok pengalaman.
- Tulis bullet dengan pola tindakan + lingkup/metode + hasil yang benar-benar tercantum dalam sumber.
- Rekomendasi editorial: siapkan CV target satu halaman; boleh dua halaman bila memang diperlukan untuk mempertahankan bukti relevan. CV master tiga halaman tetap disimpan sebagai sumber.
- Foto boleh dipakai di website. Panduan Harvard tentang tanpa foto berlaku untuk format resume yang mereka sarankan; kebiasaan perekrutan dapat berbeda menurut negara dan lowongan.
- Gunakan satu kolom dan teks yang dapat dipilih pada PDF lamaran. Jangan menjanjikan kelulusan ATS; keterbacaan perlu diuji melalui ekstraksi teks dan inspeksi hasil.
- Hindari radar chart, persentase penguasaan skill, rating bintang, dan angka pengalaman yang tidak memiliki dasar.

## 4. Keputusan desain utama

Konsep: **industrial, solid, presisi, profesional**.

- Latar mayoritas putih dan abu sangat muda, diselingi blok navy solid untuk hero dan kontak.
- Oranye menjadi penanda aksi utama dan detail aktif. Warna tidak dipakai sebagai satu-satunya pembeda status.
- Judul besar dengan sans serif berbobot 700–800. Hilangkan serif dekoratif pada nama dan judul bagian.
- Gunakan garis pemisah yang jelas, grid rapi, radius kecil, dan ruang kosong yang cukup.
- Foto profil tegak dengan crop yang baik; foto lapangan menjadi bukti konteks, bukan tumpukan polaroid miring.
- Kesan tegas dicapai lewat kontras, hierarki, dan bentuk. Hindari gradient dominan, glassmorphism, pastel berlebihan, glow, custom cursor, typewriter, scroll hijacking, autoplay, dan loading intro.
- Tidak perlu theme switcher di versi awal. Satu sistem warna yang konsisten lebih mudah dirawat.

### 4.1 Token warna

```css
:root {
  --color-ink: #0B1220;
  --color-navy: #13233A;
  --color-bg: #F4F6F8;
  --color-surface: #FFFFFF;
  --color-text: #0B1220;
  --color-muted: #475569;
  --color-on-dark: #FFFFFF;
  --color-muted-on-dark: #CBD5E1;
  --color-accent: #FF6B35;
  --color-accent-hover: #F85A22;
  --color-accent-text: #B93815;
  --color-line: #CBD5E1;
  --color-control-line: #64748B;
  --radius-sm: 4px;
  --radius-md: 8px;
  --container: 1160px;
}
```

Penggunaan wajib:

| Peran | Pasangan warna | Aturan |
|---|---|---|
| Hero/kontak | Putih di `#0B1220` | Teks utama dan judul |
| Teks sekunder gelap | `#CBD5E1` di `#0B1220` | Deskripsi dan metadata |
| Tombol utama | Teks `#0B1220` di `#FF6B35` | Jangan gunakan teks putih pada tombol oranye ini |
| Link pada putih | `#B93815` di putih | Garis bawah atau penanda lain untuk tautan dalam paragraf |
| Teks biasa | Navy di putih | Konten utama |
| Batas kontrol | `#64748B` di putih | Batas yang perlu jelas untuk mengenali kontrol |

Kontras dihitung dari nilai sRGB pada tahap perencanaan: putih/ink 18,72:1; ink/oranye 6,60:1; putih/oranye hanya 2,84:1; oranye teks/putih 5,77:1; muted/putih 7,58:1. Hitung ulang setiap kombinasi aktual termasuk hover, focus, gambar latar, dan opacity saat implementasi.

### 4.2 Tipografi dan ukuran

- Gunakan Inter yang sudah dipakai, fallback `system-ui, sans-serif`. Jangan menambah keluarga font hanya untuk dekorasi.
- H1: `clamp(2.6rem, 6vw, 5.4rem)`, weight 800, line-height 1–1.08; wrapping nama harus wajar pada mobile.
- H2: `clamp(1.8rem, 3.2vw, 2.8rem)`, weight 750 atau 800 yang benar-benar tersedia.
- H3: 20–24px, weight 700; body: 16–18px, line-height 1.6–1.7; metadata minimal 14px.
- Lebar paragraf maksimal sekitar 65 karakter; judul tidak dirapatkan sampai sulit dibaca.
- Gunakan angka tabular hanya untuk tanggal atau angka yang memang disejajarkan.
- Spacing dasar: 4, 8, 12, 16, 24, 32, 48, 64, 96px; padding section desktop 80–96px, mobile 48–64px.

## 5. Arsitektur informasi dan wireframe

Navigasi seluruh halaman: **Beranda · Pengalaman · Proyek · Prestasi · Kontak**, ditambah tombol **Unduh CV** bila PDF publik sudah siap. Semua label navigasi berbahasa Indonesia; istilah pekerjaan resmi boleh tetap bahasa Inggris.

### 5.1 Beranda: alur informasi

Urutan yang dipilih mengikuti CV aktual yang sudah memiliki tiga pengalaman industri. Ini memperbarui asumsi fresh graduate pada rencana lama yang mendahulukan proyek.

```text
HEADER: identitas singkat | navigasi | Unduh CV
HERO NAVY
  Kiri: nama, fokus PPIC / inventory / logistics, ringkasan 2–3 baris
        [Lihat pengalaman] [Unduh CV]
  Kanan: foto profil tegak + caption singkat
SOROTAN: maksimal tiga capaian dengan konteks dan tautan sumber pengalaman
PENGALAMAN PILIHAN: CSC, Arthawenasakti, Wahana; ringkasan -> detail
PROYEK PILIHAN: kasus aktual dengan judul, kontribusi, luaran
KOMPETENSI: kelompok skill + tautan contoh penerapan
PENDIDIKAN & SERTIFIKASI: ringkasan yang dapat dipindai
PRESTASI PILIHAN: nasional/internasional + akses arsip lengkap
KONTAK NAVY: email, LinkedIn, salin email, unduh CV
FOOTER
```

- Identitas: Ikhsan Ainur Rohman.
- Headline usulan: `PPIC, Inventory Control & Logistics`.
- Ringkasan usulan, berdasarkan CV: `Lulusan Teknik Industri Universitas Trunojoyo Madura dengan pengalaman di perencanaan produksi, pengendalian persediaan, serta logistik dan pengadaan.`
- Hindari klaim status mencari pekerjaan/tersedia bekerja sebelum ada sumber yang masih berlaku.
- Sorotan awal dari CV: 98% pemenuhan target pengiriman beton (CSC), 95% akurasi untuk 5.000+ skid ETP (Arthawenasakti), penurunan biaya persediaan 13% pada 76 material (Wahana). Cantumkan bahwa ini capaian yang dilaporkan di CV; jangan mengubahnya menjadi hasil audit independen.
- Jika dokumentasi metode/basis angka belum tersedia, pertahankan konteks dan sumber internal; jangan menambah periode, baseline, atau angka pembanding.

### 5.2 Pengalaman: timeline yang bisa diperluas

- Hero singkat, lalu timeline vertikal; hindari timeline horizontal yang memerlukan geser untuk membaca.
- Setiap entri langsung menampilkan tanggal, perusahaan, jabatan, satu ringkasan, dan capaian utama.
- `<details>` membuka 3–5 kontribusi, alat/metode, serta dokumentasi terkait. Identitas dan hasil inti tetap terlihat tanpa membuka detail.
- Urutan awal berdasarkan CV: CSC Oktober 2026–sekarang; Arthawenasakti Agustus–Oktober 2026; Wahana Februari–Juni 2025.
- `Sekarang` adalah status pada CV yang diperiksa 6 Desember 2026; konfirmasi ulang bila implementasi dilakukan jauh setelah tanggal tersebut.
- Gunakan `<time datetime="2026-10">` untuk tanggal yang hanya diketahui bulan/tahun. Jangan mengarang tanggal harian.
- Pindahkan foto CSC ke entri CSC dengan caption. Tetap sediakan galeri dokumentasi bagi pengunjung yang ingin melihat foto lain.
- Wahana memiliki tanggal lebih rinci pada HTML lama: 5 Februari–5 Juni 2025. Cocokkan ke sertifikat sebelum mempertahankan format harian.

### 5.3 Proyek: ringkasan dan studi kasus dalam satu halaman

- Filter kategori ringan: Semua / Riset / Operasi & PPIC / Kewirausahaan / Kompetisi. Kategori hanya muncul jika memiliki entri aktual.
- Satu proyek boleh memiliki beberapa kategori; pencocokan filter menggunakan token kategori, bukan pencarian substring.
- Kartu memuat judul, periode jika diketahui, konteks, peran, satu hasil/luaran, dan tautan `Baca studi kasus` menuju anchor.
- Studi kasus lengkap tetap berupa HTML di halaman yang sama, bukan hanya modal.
- Format studi kasus: Masalah -> Konteks dan batas lingkup -> Peran pribadi -> Pendekatan/metode -> Luaran/hasil -> Bukti dan catatan batas data.
- Angka harus menyebut konteks, satuan, serta apakah hasil penerapan atau simulasi jika sumber membedakan keduanya.
- Siapkan urutan berdasarkan kelengkapan: studi persediaan Wahana (bila materi mencukupi), BOSAGA, desain kemasan LOGISTICHAMP, Go Barber; Lengis Hijau dan PTLF masuk ketika narasinya siap.
- Satu cerita utama per proyek. PENA menautkan ke BOSAGA, bukan membuat cerita proyek duplikat yang bertentangan.
- Contoh EOQ generik tidak otomatis menjadi studi Wahana. Tulis ulang dari sumber aktual; contoh rute distribusi dikeluarkan sampai ada karya pemilik.
- Judul-only tidak mendapat CTA palsu atau modal kosong. Jika tetap relevan untuk arsip, tampilkan sebagai entri ringkas faktual tanpa menjanjikan detail yang belum ada.

### 5.4 Prestasi: arsip dengan bukti

- Pertahankan enam entri lama sampai audit isi sertifikat selesai; jangan menghapus PIMNAS hanya karena tidak tercantum di CV terbaru.
- Sediakan dua kelompok filter: kategori (Semua/Akademik/Nonakademik) dan tingkat (Semua/Internasional/Nasional/Fakultas) bila tingkat resmi setiap entri sudah diketahui.
- Dua kelompok digabung menggunakan AND; tombol `Semua` hanya mereset kelompoknya sendiri.
- Tombol `Reset filter` mengembalikan semua kelompok dan jumlah hasil.
- Setiap entri: nama resmi, tahun/tanggal, peringkat/status, penyelenggara, individu/tim bila diketahui, thumbnail sertifikat, `Lihat sertifikat`, dan tautan proyek terkait bila ada.
- Jangan menyimpulkan tingkat kompetisi dari nama institusi saja. Nilai yang belum jelas tidak dimasukkan ke filter tingkat tertentu.
- Sertifikat dibaca penuh melalui link asli. Galeri preview memakai gambar yang tersedia dan bukan mengklaim menampilkan keseluruhan PDF multi-halaman.

### 5.5 Pendidikan, sertifikasi, kompetensi, kontak

- Pendidikan menurut CV: S1 Teknik Industri, Universitas Trunojoyo Madura; Juni 2022–Juni 2026; IPK 3,70/4,00. Cek konsistensi dengan dokumen pendidikan bila tersedia.
- Judul tugas akhir pada CV terkait BOSAGA dan rantai pasok biomassa Madura. Jangan memperluasnya menjadi platform produksi yang sudah beroperasi tanpa bukti.
- Sertifikasi menurut CV: BNSP Supply Chain Management – Inventory Management (2025), Data Analyst Using Microsoft Excel – IBLU Academy (2025), Professional PPIC Training – Chahra Event (tahun belum disebut).
- Kelompok skill: Perencanaan produksi; Inventory & warehouse; Logistics & procurement; Analisis data dan tools. Cantumkan skill yang ditulis sumber, dengan contoh penerapan yang benar-benar ada.
- Hubungkan Microsoft Dynamics ERP/MPS/MRP/EOQ ke Wahana; WMS/FIFO/cycle counting ke Arthawenasakti; Excel/penjadwalan delivery ke CSC.
- Alat tambahan seperti Python, MATLAB, SPSS, Minitab, LINGO, dan Super Decisions tercantum di CV, tetapi bukti proyeknya belum dipetakan. Jangan memberi rating/level ahli otomatis.
- Kontak dari PDF: `ikhsannainurrohman@gmail.com`; [LinkedIn pemilik](https://www.linkedin.com/in/ikhsan-ainur-rohman-9071a3260/).
- Lokasi publik cukup `Nganjuk, Jawa Timur`. Tidak perlu alamat rinci.
- Telepon pemilik tersedia di sumber, tetapi website versi awal cukup email dan LinkedIn. Jangan menyalin kontak pribadi orang yang menjadi referensi CV ke halaman publik.
- Gunakan tautan email nyata; tidak perlu formulir kontak tanpa backend.

## 6. Spesifikasi interaksi dan kondisi kegagalan

P0 = wajib versi awal; P1 = pengayaan setelah P0 stabil; P2 = opsi masa depan.

| Prioritas | Fitur | Perilaku normal | Fallback/kondisi khusus |
|---|---|---|---|
| P0 | Header sticky | Header mengikuti scroll; halaman aktif jelas | Tanpa JS tetap berfungsi; anchor memakai `scroll-margin-top` agar tidak tertutup |
| P0 | Menu mobile | Tombol mengubah `aria-expanded`; Escape menutup dan mengembalikan fokus | Tanpa JS navigasi tetap terlihat; saat pindah desktop reset status; saat tertutup link tidak bisa terfokus |
| P0 | Timeline detail | Native `<details>/<summary>`; tanda buka/tutup jelas | Ringkasan inti tetap terlihat; semua bagian ikut tercetak |
| P0 | Filter proyek/prestasi | Button nyata, `aria-pressed`, jumlah hasil `aria-live="polite"` | Tanpa JS semua entri tampil; nol hasil menampilkan pesan dan reset; fokus tetap di kontrol |
| P0 | Galeri sertifikat/foto | Dialog bernama, tombol Tutup/Sebelumnya/Berikutnya, link sumber | Tanpa dukungan dialog link sumber tetap membuka; Escape menutup; fokus kembali ke pemicu |
| P0 | Unduh CV | Link relatif menuju PDF publik yang nyata | Bila PDF belum siap, sembunyikan CTA melalui HTML pada tahap authoring; jangan link ke contoh atau file kosong |
| P0 | Salin email | Salin setelah klik; status sukses hanya setelah Promise selesai | HTTPS/localhost sesuai dukungan Clipboard; jika gagal tampilkan `Pilih dan salin email ini` beserta teks email yang dapat dipilih |
| P1 | Navigasi bagian lokal | Daftar isi kecil pada halaman detail menandai section yang terlihat | `aria-current="location"` hanya pada link lokal; tidak mengganti `aria-current="page"` di nav utama; gunakan IntersectionObserver |
| P1 | Gerak masuk ringan | Fade/translate 6–10px, sekali per elemen, 180–250ms | Konten default terlihat; reduced-motion menonaktifkan gerak; kegagalan observer tidak menyembunyikan konten |
| P1 | Hover/focus kartu | Garis aksen atau perpindahan maksimal 2px | Judul dan CTA selalu terbaca pada touch; hindari kartu bertautan dengan link nested |
| P2 | Pratinjau CV | Halaman/area preview hanya jika ada kebutuhan nyata | Tombol unduh langsung tetap tersedia; jangan menambah modal kedua sebelum diperlukan |

### Rincian implementasi filter

- Gunakan `data-project-category="riset kompetisi"` untuk kategori proyek dan atribut terpisah untuk kategori/tingkat prestasi.
- Tidak perlu memindahkan seluruh konten ke JSON dan merender dengan JS; HTML tetap sumber konten publik utama.
- Filter tidak perlu disimpan ke URL/localStorage di versi awal. Deep link ke satu entri harus membuka entri tersebut meskipun filter sebelumnya menyembunyikannya: reset filter pada `hashchange` jika target berada di entri tersembunyi.
- Pertahankan atribut/selector lama selama migrasi atau perbarui CSS dan JS secara bersamaan.

### Rincian galeri

- Satu dialog bersama per halaman; gunakan fungsi inisialisasi yang aman bila elemen tidak ada.
- Dialog hanya diaktifkan setelah inisialisasi berhasil. Jangan `preventDefault()` sebelum tahu viewer dapat dibuka.
- Daftar galeri dibatasi section atau galeri terkait dan hanya entri yang terlihat setelah filter.
- Navigasi panah kiri/kanan bekerja dalam dialog; jangan mencegat pengetikan pada kontrol editable bila kemudian ditambahkan.
- Setelah Tutup, Escape, atau backdrop click, kembalikan fokus ke thumbnail pemicu. Jika pemicu sudah tersembunyi, pindahkan ke kontrol filter atau heading yang sesuai secara terencana.
- Jangan membuka dialog kedua di atas dialog aktif; jangan menyalin UI framework untuk focus trap yang sudah ditangani dialog native.
- `Buka PDF lengkap` mengarah ke PDF asli; preview gambar sertifikat tidak menggantikan dokumen tersebut.

### Motion dan aksesibilitas

- Durasi hover/focus sekitar 120–180ms; dialog 150–200ms. Animasi bukan prasyarat navigasi.
- `prefers-reduced-motion: reduce`: scroll otomatis normal, tanpa translate/scale atau animasi berulang.
- Semua interaksi dapat dilakukan dengan keyboard. Focus ring terlihat di permukaan putih, navy, dan oranye, misalnya outline dua lapis yang kontras.
- Target sentuh rancangan minimal 44x44 CSS px untuk tombol utama/menu/filter. Ini target kenyamanan proyek; WCAG 2.2 AA 2.5.8 memakai minimum 24x24 dengan beberapa pengecualian.
- Kontras teks normal minimal 4,5:1, teks besar 3:1; batas kontrol yang diperlukan untuk identifikasi minimal 3:1. Verifikasi seluruh state, bukan hanya token dasar.
- Nama tombol spesifik, satu H1 per halaman, urutan heading logis, skip link, `alt` gambar informatif, dan status dinamis yang ringkas.

Sumber implementasi: [MDN dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog), [MDN IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API), [MDN Clipboard.writeText](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText), [W3C kontras](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [W3C ukuran target](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [W3C pengurangan animasi](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions).

## 7. Data asli, konflik sumber, dan materi yang masih dibutuhkan

Data pada CV adalah pernyataan pemilik, bukan hasil verifikasi independen. Ketika angka dipakai, simpan lokasi sumber pada catatan internal. Jangan tampilkan label audit terverifikasi otomatis.

| Topik | Yang sudah diketahui | Aturan penanganan |
|---|---|---|
| CSC | CV menyebut Logistics and Procurement Staff, Oktober 2026–sekarang, 98% target delivery dan 97% akurasi inventori | Tambahkan pengalaman; cocokkan nama perusahaan resmi dan foto; jangan mengarang lokasi proyek |
| Arthawenasakti | Agustus–Oktober 2026, PPIC Intern, 5.000+ skid ETP dan 95% akurasi menurut CV | Ganti narasi `diterima magang` menjadi pengalaman yang sudah berlangsung sesuai sumber; cek label Batch 1 terpisah |
| Wahana | Februari–Juni 2025, ERP/MPS/MRP/EOQ; penurunan biaya persediaan 13% pada 76 material menurut CV | Minta/cek laporan jika ingin grafik before/after. Tanpa baseline jangan membuat chart peningkatan |
| BOSAGA | Judul tugas akhir dan gagasan rantai pasok biomassa; CV menghubungkan ke PENA | Bangun narasi konsep dari sumber; peran pribadi, ukuran tim, metode, tampilan platform perlu bahan tambahan |
| Lengis Hijau | HTML hanya menyebut Research Assistant | Cari laporan/foto/deskripsi pemilik; jangan menambahkan periode atau tanggung jawab tanpa sumber |
| PTLF | HTML hanya menyebut Asisten PTLF | Kepanjangan resmi, mata praktikum, periode, kontribusi dan jumlah peserta belum tersedia; jangan menebak |
| Go Barber/P2MW | HTML menyebut peserta tahapan awal; CV menyebut penerima pendanaan | Cocokkan sertifikat dan dokumen pendanaan. Sampai jelas, gunakan status paling spesifik yang bukti mendukung; jangan otomatis menaikkan status |
| LOGISTICHAMP | HTML dan CV memiliki variasi ejaan nama ajang | Ikuti ejaan pada sertifikat resmi; nama proyek dan tautan tetap konsisten |
| ISS | CV menyebut konsep Chili AI; HTML menampilkan medali perunggu | Hubungkan konsep ke penghargaan hanya setelah peran dan sumber diperiksa; jangan menyebut aplikasi AI sudah diproduksi |
| PIMNAS | Ada entri dan file lokal; tidak muncul di CV terbaru | Periksa nama resmi ajang dan sertifikat. Jangan menyamakannya otomatis dengan ajang lain yang akronimnya mirip |
| Sertifikasi | Tiga pelatihan/sertifikasi tercantum di CV | Tanggal dan dokumen yang belum tersedia tetap dicatat; sertifikasi BNSP jangan diberi status masih berlaku tanpa memeriksa masa berlaku |
| CV publik | CV master memiliki kontak dua orang referensi | Pertahankan sumber asli. Buat salinan publik yang menghapus bagian referensi dan kontak pihak ketiga; jangan menautkan master mentah ke semua CTA |

### Catatan internal yang perlu dibuat saat implementasi

Disarankan `content-audit.md` dengan kolom: ID entri, klaim, sumber lokal/halaman, status (tercantum di CV/didukung dokumen/perlu konfirmasi), tindakan, dan URL publik terkait. Jangan memasukkan kontak referensi pihak ketiga ke dokumen yang ikut dipublikasikan.

Materi hilang tidak menghalangi penyelesaian CSS, layout, menu, filter, galeri, pendidikan, dan kontak yang sudah bersumber. Jangan membiarkan placeholder seperti `[isi hasil]`, `lorem ipsum`, badge `data belum lengkap`, atau tombol tanpa tujuan muncul di halaman publik.

## 8. Responsif, performa, dan cetak

### Tata letak responsif

| Ukuran | Perilaku |
|---|---|
| 320–767px | Satu kolom; padding 16–20px; nama -> ringkasan -> CTA -> foto; tombol membungkus; timeline vertikal |
| 768–1023px | Grid menyesuaikan; jangan memaksakan nav lengkap jika tidak muat; kartu maksimal dua kolom |
| 1024px ke atas | Hero dua kolom sekitar 60:40; grid dua/tiga kolom sesuai kepadatan; container maksimal 1160px |

- Tentukan breakpoint menu berdasarkan ruang nyata; daftar nav plus CTA mungkin perlu collapse sebelum 1024px.
- Thumbnail sertifikat `object-fit: contain`; foto lapangan boleh `cover` dengan crop yang tetap memperlihatkan subjek.
- Semua gambar memakai ukuran intrinsik atau `aspect-ratio` yang jelas; foto hero tidak lazy-loaded; gambar bawah fold memakai lazy loading dan decoding async.
- Pakai aset WebP yang sudah ada bila sesuai. Jangan mengganti foto asli dengan foto generik atau gambar AI.
- Hindari library animasi, embed video otomatis, dan download PDF pada load halaman.
- Target teknis: tidak ada console error atau aset lokal 404; JS tetap kecil dan terpisah dari konten; hindari layout shift dari gambar/font.
- Sasaran saat pengukuran tersedia: Lighthouse accessibility >=95 dan performance mobile >=90 dalam kondisi uji yang dilaporkan. Ini sasaran, bukan hasil yang sudah dicapai.
- Jika memakai font eksternal, sediakan fallback yang baik. Self-host font hanya jika file dan hak pakainya jelas; jangan memblokir halaman bila jaringan font gagal.

### Cetak dan PDF

- Tambahkan `@media print`: putih/hitam, hilangkan header sticky, kontrol filter, tombol galeri, dan elemen dekoratif.
- Tampilkan semua entri yang difilter dan semua detail saat mencetak; jangan mencetak backdrop/dialog yang tidak relevan.
- CSS saja tidak selalu membuka `<details>` tertutup: gunakan mekanisme `beforeprint`/`afterprint` yang menyimpan state open/hidden, membuka konten untuk print, lalu mengembalikannya; uji di browser sasaran.
- Jaga pemenggalan entri agar heading tidak terpisah dari kontennya. Jangan memaksakan `break-inside: avoid` pada kasus panjang melebihi satu halaman.
- Cetak website bukan pengganti otomatis CV ATS. PDF lamaran disiapkan sebagai dokumen tersendiri.
- Nama target unduhan: `assets/docs/cv-ikhsan-ainur-rohman.pdf`. Buat dari konten aktual yang sudah ditinjau, tanpa kontak pihak ketiga. Buka PDF, inspeksi seluruh halaman, lalu ekstrak teks untuk mengecek urutan dan keterbacaan.

## 9. Struktur file dan strategi perubahan

```text
index.html                       # Hero, sorotan, ringkasan, pendidikan, kontak
pengalaman.html                  # Timeline + detail + dokumentasi
proyek.html                      # Filter + studi kasus dengan anchor tetap
prestasi.html                    # Filter kategori/tingkat + arsip bukti
assets/css/style.css             # Token, base, layout, komponen, responsif, motion, print
assets/js/main.js                # Initializer fitur; aman pada halaman tanpa komponen
assets/img/                      # Aset asli/optimasi yang relevan
assets/docs/                     # Sertifikat dan CV publik
cvPlan.md                        # Spesifikasi ini
content-audit.md                  # Catatan sumber dan gap saat implementasi
```

- Pertahankan semua anchor lama: `profil`, `akademik`, `proyek-pilihan`, `kompetisi`, `pengalaman`, `kontak`, `arthawenasakti`, `wahana`, `dokumentasi`, `riset-lengis-hijau`, `bosaga`, `asisten-ptlf`, `desain-kemasan`, `go-barber`, `esai-pena`, `rute-distribusi`, `persediaan`, `pena`, `iss`, `mahasiswa-berprestasi`, `pimnas`, `logistichamp`, `p2mw`.
- Untuk contoh studi yang dikeluarkan, anchor lama dapat diarahkan ke heading arsip relevan atau elemen alias yang tidak menampilkan klaim contoh sebagai karya nyata. Setiap ID harus unik; jangan membuat elemen kosong yang mengganggu pembaca layar.
- Tambah `csc` pada pengalaman; `pendidikan`, `sertifikasi`, dan `kompetensi` pada beranda.
- Main JS disarankan memisahkan fungsi `initMenu`, `initFilters`, `initGallery`, `initCopyEmail`, `initSectionNav`, dan `initPrint`. Tetap satu file bila ukuran kecil.
- `aria-current="page"` ditulis langsung pada HTML halaman aktif, tidak menunggu JS.
- Jangan menghapus aset asli atau menimpa master CV. Bersihkan aset duplikat hanya bila semua referensinya sudah diaudit dan penghapusan memang diperlukan.
- Tidak ada kebutuhan menambah package manager, npm dependency, tracking, cookie banner, atau service worker untuk scope ini.

## 10. Tahapan implementasi dan kriteria selesai tiap tahap

### Tahap A — Inventaris dan sumber (P0)

1. Periksa kondisi kerja agar perubahan pengguna tidak tertimpa; baca file sebelum menyunting.
2. Baca CV master dan audit dokumen/foto yang berkaitan dengan klaim utama.
3. Buat `content-audit.md`; putuskan narasi yang aman dipublikasikan saat bahan belum lengkap.
4. Siapkan konten CSC, kronologi pengalaman, pendidikan, kontak, dan sertifikasi dari sumber.

Selesai bila setiap angka/nama/periode yang akan ditampilkan memiliki rujukan, serta konflik P2MW/nama ajang dicatat dengan keputusan sementara yang jelas.

### Tahap B — Sistem visual dan satu halaman contoh (P0)

1. Konsolidasi CSS lama; hapus font/warna/pola polaroid yang tidak dipakai setelah migrasi.
2. Terapkan token navy/oranye, tipografi, spacing, button, link, chip, kartu, focus, dan header.
3. Bangun beranda sampai hero, sorotan, pengalaman, dan kontak konsisten di mobile/desktop.
4. Tetapkan proporsi foto dan judul sebelum menerapkan komponen ke semua halaman.

Selesai bila beranda sudah menunjukkan gaya solid-tegas pada 360px dan 1440px, dan semua CTA menuju tujuan nyata.

### Tahap C — Konten dan tiga halaman detail (P0)

1. Implementasikan timeline CSC/Arthawenasakti/Wahana.
2. Tata proyek yang sudah memiliki isi; tambah template studi kasus HTML yang konsisten.
3. Rapikan arsip prestasi, hubungan proyek-penghargaan, dan label status.
4. Tambahkan pendidikan, kompetensi, dan sertifikasi di beranda tanpa menjadikannya deretan kartu kosong.
5. Buat PDF publik yang layak diunduh atau tandai CTA belum tersedia saat authoring sampai PDF selesai.

Selesai bila tidak ada placeholder kontak/CV, cerita contoh yang menyamar sebagai karya, atau tombol detail yang membuka konten kosong.

### Tahap D — Interaksi (P0, kemudian P1)

1. Adaptasi menu/filter/viewer lama dengan struktur baru.
2. Implementasikan timeline native, filter multi-kelompok, reset, hashchange, dan salin email dengan feedback sukses/gagal.
3. Pastikan dialog, Escape, navigasi galeri, dan pengembalian fokus benar.
4. Tambahkan section navigation dan motion ringan hanya setelah alur P0 selesai.

Selesai bila semua fungsi inti bekerja dengan mouse, keyboard, dan touch, serta konten tetap terbaca tanpa JS.

### Tahap E — Pemeriksaan dan handoff hasil

1. Jalankan website melalui server HTTP lokal memakai runtime yang tersedia.
2. Lakukan pemeriksaan di bagian 11; catat PASS/FAIL/NOT RUN dengan bukti singkat.
3. Simpan screenshot desktop/mobile yang representatif jika tooling tersedia, lalu inspeksi hasilnya.
4. Tulis laporan akhir berisi file yang berubah, fungsi baru, hasil uji, gap materi, dan petunjuk menjalankan lokal.

Selesai bila seluruh P0 lulus atau blocker data spesifik sudah didokumentasikan tanpa klaim selesai palsu. Jangan mempublikasikan hosting hanya karena implementasi lokal selesai.

## 11. Pemeriksaan penerimaan yang harus dicatat terpisah

### Pemeriksaan konten dan sumber

- [ ] Identitas, email, LinkedIn, pendidikan, periode kerja sesuai sumber.
- [ ] CSC tampil sebagai pengalaman terbaru sesuai status bertanggal sumber.
- [ ] Setiap angka pencapaian memiliki konteks dan sumber; tidak ada metrik buatan.
- [ ] P2MW, BNSP, nama ajang, dan peran tim tidak dilebihkan dari bukti.
- [ ] Tiga judul proyek yang minim bahan tidak diberi narasi rekaan.
- [ ] Kontak pihak ketiga tidak ikut pada website atau PDF publik.
- [ ] Tidak ada `example.com`, `LinkedIn (contoh)`, `CV contoh`, lorem ipsum, atau CTA kosong pada tampilan akhir.

### Pemeriksaan navigasi dan aset

- [ ] Keempat halaman dapat dijangkau; halaman aktif benar.
- [ ] Semua `href`, `src`, PDF, gambar, dan anchor internal dicek keberadaannya.
- [ ] Link hero/sorotan menuju pengalaman atau studi kasus yang benar.
- [ ] Anchor tidak tertutup header sticky; anchor lama punya tujuan kompatibel.
- [ ] Jalur relatif bekerja dari root hosting maupun subfolder.
- [ ] Tidak ada error JS atau request aset lokal 404.

### Pemeriksaan interaksi

- [ ] Menu: buka/tutup, Escape, pindah desktop, fokus saat tertutup.
- [ ] Filter proyek: tiap kategori, semua, jumlah hasil, hasil nol, reset.
- [ ] Filter prestasi: kombinasi AND, reset per kelompok, reset seluruhnya.
- [ ] Deep link/hashchange memunculkan target yang sedang tersembunyi.
- [ ] Galeri: buka, next/previous, Escape, backdrop, link PDF penuh, fokus kembali.
- [ ] Timeline: ringkasan penting terbaca tanpa membuka detail.
- [ ] Clipboard: sukses nyata, penolakan izin, API tidak tersedia; email tetap bisa disalin manual.
- [ ] Semua konten inti tetap tampil dengan JS dimatikan atau observer tidak tersedia.

### Pemeriksaan visual dan aksesibilitas

- [ ] Inspeksi 320, 360, 390, 768, 1024, dan 1440px; tanpa scroll horizontal halaman.
- [ ] Zoom 200%: navigasi, heading, CTA, filter, dan dialog tetap terbaca/terjangkau.
- [ ] Keyboard saja: Tab, Shift+Tab, Enter, Space, Escape; fokus tidak terjebak di luar dialog atau hilang.
- [ ] Focus ring dan kontras normal/hover/active terlihat di seluruh permukaan.
- [ ] Reduced-motion benar-benar menghilangkan gerak nonesensial.
- [ ] Nama tombol, `alt`, urutan heading, landmark, skip link, dan status filter diperiksa.
- [ ] Sertifikat utuh dalam thumbnail/preview; foto tidak memotong wajah atau konteks penting.
- [ ] Bandingkan visual ke spesifikasi navy/oranye, bukan hanya memastikan tidak ada console error.

### Pemeriksaan PDF dan cetak

- [ ] Unduhan mengarah ke CV aktual yang sudah disiapkan untuk publik.
- [ ] PDF dapat dibuka, teks dapat dipilih/diekstrak, dan seluruh halaman telah diinspeksi.
- [ ] Tidak ada kontak referensi pihak ketiga pada PDF publik.
- [ ] Print preview menampilkan entri terfilter dan isi `<details>`; state kembali benar setelah print dibatalkan/selesai.
- [ ] Judul, bullet, margin, dan page break tetap layak dibaca; tidak ada teks terpotong.

### Pemeriksaan performa

- [ ] Gambar berukuran sesuai kebutuhan; dimensi ditentukan; tidak ada PDF yang otomatis diunduh saat load.
- [ ] Tidak ada dependency/animasi berat yang tidak diperlukan.
- [ ] Bila Lighthouse dijalankan, laporkan skor, browser, mode perangkat, dan kondisi server; jangan menuliskan target sebagai skor aktual.

## 12. Prompt handoff siap pakai

> Implementasikan pembaruan CV/portofolio di proyek ini berdasarkan `cvPlan.md`. Baca sumber lokal terlebih dahulu dan ikuti fase serta kriteria penerimaannya. Gunakan arah navy gelap, putih bersih, dan oranye solid dengan tipografi tebal. Pertahankan HTML/CSS/JS murni, empat halaman, anchor lama, dan dokumen asli. Gunakan data dari CV serta sertifikat/foto pemilik, catat konflik dan kekurangan sumber, dan jangan mengarang prestasi atau metrik. Dahulukan konten profesional, menu, timeline, filter, galeri, kontak asli, dan CV publik yang aman dibagikan. Selesaikan perubahan lokal serta pemeriksaan yang tersedia; laporkan hasil nyata dan gap materi. Tidak perlu deploy hosting.

## 13. Keputusan yang tidak perlu dibuka ulang

- Palet awal navy/oranye sudah dipilih untuk memenuhi permintaan warna solid dan tegas.
- Bahasa antarmuka utama Indonesia; istilah teknis/jabatan resmi dipertahankan seperlunya.
- Stack statis tetap digunakan.
- Pengalaman profesional didahulukan berdasarkan kelengkapan CV aktual, lalu proyek, kompetensi/pendidikan, dan prestasi.
- Interaktif berarti membantu menemukan konteks dan bukti; fitur 3D, efek mengikuti kursor, dan animasi besar tidak masuk scope.
- Hasil akhir dinilai dari ketepatan konten, kemudahan eksplorasi, konsistensi visual, aksesibilitas, dan fungsi yang benar-benar diuji.
