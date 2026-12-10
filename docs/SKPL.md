# Spesifikasi Kebutuhan Perangkat Lunak (SKPL) — Website Berbagi Catatan Mata Kuliah (CatatanMatkul)

Dec 10, 2026 · @Sultan

SKPL ini menetapkan kebutuhan CatatanMatkul v1.0, website pusat catatan
kuliah per mata kuliah yang dirilis dalam 12 minggu. Dokumen ini menjadi
dasar desain, pengembangan, pengujian, dan UAT.

## Informasi Dokumen

| Atribut        | Keterangan                                                             |
|----------------|------------------------------------------------------------------------|
| Nama produk    | CatatanMatkul — Website Berbagi Catatan Mata Kuliah                    |
| Kode dokumen   | SKPL-CM-01                                                             |
| Versi          | 1.0 (draf)                                                             |
| Disusun oleh   | Sultan Faiz Mochammad (L200240278), Project Manager                    |
| Mata kuliah    | Manajemen Proyek Perangkat Lunak                                       |
| Dosen pengampu | Geri Gebyar Giwangkoro, S.Kom., M.Kom.                                 |
| Institusi      | Teknik Informatika, FKI, Universitas Muhammadiyah Surakarta, 2025/2026 |
| Dokumen acuan  | Mini Project Charter dan Stakeholder Register CatatanMatkul            |

### Riwayat Revisi

| Versi | Tanggal          | Penyusun              | Perubahan                            |
|-------|------------------|-----------------------|--------------------------------------|
| 1.0   | 10 Desember 2026 | Sultan Faiz Mochammad | Penyusunan awal dari project charter |

### Lembar Persetujuan

| Peran                                  | Nama                  | Tanda tangan | Tanggal |
|----------------------------------------|-----------------------|--------------|---------|
| Sponsor (Dosen pengampu / Ketua Prodi) |                       |              |         |
| Project Manager                        | Sultan Faiz Mochammad |              |         |
| Perwakilan tim pengembang              |                       |              |         |

## 1. Pendahuluan

### 1.1 Tujuan Dokumen

SKPL ini mendefinisikan kebutuhan fungsional, non-fungsional, antarmuka,
dan data CatatanMatkul v1.0. Pembacanya adalah sponsor, tim pengembang
(3–4 orang), admin/moderator, dan penguji UAT. Setiap kebutuhan diberi
kode unik agar bisa dilacak ke desain, kode, dan kasus uji.

### 1.2 Lingkup Produk

CatatanMatkul adalah aplikasi web tempat mahasiswa mengunggah, mencari,
mempratinjau, dan mengunduh catatan kuliah yang dikelompokkan per mata
kuliah dan semester. Masalah yang diselesaikan: catatan tersebar di grup
chat, drive pribadi, dan galeri HP sehingga sulit dicari, mudah hilang,
dan lambat dibagikan.

Sasaran terukur v1.0:

- Waktu menemukan catatan turun dari baseline ±10 menit menjadi ≤ 2
  menit (turun ≥ 70%).

- Kontributor cukup satu kali unggah dalam ≤ 2 menit.

- Rilis v1.0 dalam 12 minggu, paling lambat 3 bulan + 1 minggu.

**Termasuk lingkup:** registrasi dan login; unggah catatan PDF/gambar;
kategori mata kuliah dan semester; pencarian dan filter; pratinjau dan
unduh; moderasi admin dan tombol lapor; rating "bermanfaat"; badge
kontributor dan leaderboard sederhana.

**Di luar lingkup:** aplikasi mobile native; forum diskusi; jual beli
catatan; integrasi dengan sistem akademik atau website bank soal; OCR
tulisan tangan; edit kolaboratif real-time.

### 1.3 Definisi dan Akronim

| Istilah           | Arti                                                                           |
|-------------------|--------------------------------------------------------------------------------|
| SKPL              | Spesifikasi Kebutuhan Perangkat Lunak (padanan SRS)                            |
| Catatan           | Berkas PDF atau gambar (JPG/PNG) berisi materi kuliah buatan mahasiswa sendiri |
| Pencari           | Pengguna yang mencari, mempratinjau, dan mengunduh catatan                     |
| Kontributor       | Pengguna terdaftar yang mengunggah catatan                                     |
| Admin / Moderator | Pengguna dengan hak meninjau, menyetujui, menolak, dan menghapus konten        |
| Antrean moderasi  | Daftar catatan berstatus "Menunggu" yang belum tampil publik                   |
| Rating bermanfaat | Penanda satu klik bahwa sebuah catatan membantu                                |
| Badge             | Tanda pengakuan pada profil kontributor                                        |
| UAT               | User Acceptance Testing, uji penerimaan oleh pengguna                          |
| MoSCoW            | Prioritas Must, Should, Could, Won't                                           |

### 1.4 Referensi

1.  Sultan Faiz Mochammad, *Mini Project Charter dan Stakeholder
    Register: Website Berbagi Catatan Mata Kuliah (CatatanMatkul)*, UMS,
    2025/2026.

2.  IEEE Std 830-1998, *Recommended Practice for Software Requirements
    Specifications*.

3.  ISO/IEC 25010:2011, *Systems and software Quality Requirements and
    Evaluation (SQuaRE)*.

4.  Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.

### 1.5 Sistematika Dokumen

Bagian 2 menjelaskan gambaran umum produk. Bagian 3–8 memuat kebutuhan
rinci: fungsional, use case, non-fungsional, antarmuka, data, dan aturan
bisnis. Bagian 9–10 memuat kriteria penerimaan, keterlacakan, dan
rencana rilis.

## 2. Deskripsi Umum

### 2.1 Perspektif Produk

CatatanMatkul adalah sistem baru yang berdiri sendiri, bukan pengganti
sistem lama. Produk ini melengkapi bank soal ujian yang sudah ada,
tetapi tidak terhubung dengannya. Arsitekturnya web tiga lapis: peramban
pengguna, server aplikasi dengan basis data, dan penyimpanan berkas.
Semuanya berjalan di hosting gratis atau murah.

### 2.2 Fungsi Utama Produk

1.  Manajemen akun: registrasi, login, logout, reset kata sandi, profil.

2.  Unggah catatan PDF/gambar dengan metadata mata kuliah, semester,
    judul, dan deskripsi.

3.  Penjelajahan per mata kuliah dan semester.

4.  Pencarian kata kunci dengan filter dan pengurutan.

5.  Pratinjau di peramban dan unduh berkas.

6.  Rating "bermanfaat" dan tombol lapor.

7.  Moderasi admin: antrean persetujuan, penanganan laporan, pengelolaan
    data master.

8.  Badge kontributor dan leaderboard sederhana.

### 2.3 Karakteristik Pengguna

| Kelas pengguna        | Deskripsi                                      | Hak akses                                               | Frekuensi                        |
|-----------------------|------------------------------------------------|---------------------------------------------------------|----------------------------------|
| Pengunjung (tamu)     | Mahasiswa yang belum login                     | Menjelajah, mencari, melihat daftar catatan             | Sesekali                         |
| Mahasiswa pencari     | Pengguna utama; terbiasa memakai web dan HP    | Semua hak tamu + pratinjau, unduh, rating, lapor        | Tinggi, terutama menjelang ujian |
| Mahasiswa kontributor | Pencari yang juga mengunggah; ingin pengakuan  | Semua hak pencari + unggah, edit, hapus catatan sendiri | Sedang                           |
| Admin / Moderator     | Penjaga kualitas konten; ditunjuk tim atau UKM | Moderasi, kelola pengguna, kelola mata kuliah           | Harian                           |

### 2.4 Lingkungan Operasi

- Klien: peramban modern (Chrome, Edge, Firefox, Safari dua versi
  terakhir) di desktop dan HP, layar mulai 360 px.

- Server: hosting gratis/murah dengan dukungan aplikasi web, basis data
  relasional, dan penyimpanan objek.

- Jaringan: akses internet; seluruh lalu lintas melalui HTTPS.

### 2.5 Batasan Desain dan Implementasi

- Waktu pengembangan 3 bulan (12 minggu) dengan tim 3–4 orang.

- Anggaran minim; layanan pihak ketiga harus punya paket gratis.

- Ukuran berkas maksimal 10 MB; format terbatas PDF, JPG, JPEG, PNG.

- Hanya catatan buatan sendiri yang boleh diunggah; konten buatan
  chatbot AI dilarang.

- Kuota penyimpanan hosting terbatas sehingga gambar perlu dikompresi.

### 2.6 Asumsi dan Ketergantungan

- Pengguna memiliki akses internet.

- Ada mahasiswa yang bersedia berkontribusi; isi awal disiapkan tim.

- Dosen tidak keberatan catatan mata kuliahnya dibagikan.

- Baseline ±10 menit divalidasi lewat survei kecil di awal proyek.

- Layanan hosting, basis data, dan pengirim email tetap tersedia dalam
  kuota gratis selama proyek.

## 3. Kebutuhan Fungsional

CatatanMatkul v1.0 memiliki 24 kebutuhan fungsional dalam 6 modul.
Prioritas memakai MoSCoW: M = wajib untuk rilis, S = sebaiknya ada, C =
bila waktu cukup.

### 3.1 Daftar Kebutuhan Fungsional

| Kode      | Kebutuhan                            | Aktor                    | Prioritas |
|-----------|--------------------------------------|--------------------------|-----------|
| SKPL-F-01 | Registrasi akun                      | Tamu                     | M         |
| SKPL-F-02 | Verifikasi email                     | Tamu                     | S         |
| SKPL-F-03 | Login dan logout                     | Semua pengguna terdaftar | M         |
| SKPL-F-04 | Reset kata sandi                     | Pengguna terdaftar       | S         |
| SKPL-F-05 | Kelola profil                        | Pengguna terdaftar       | S         |
| SKPL-F-06 | Unggah catatan                       | Kontributor              | M         |
| SKPL-F-07 | Edit dan hapus catatan sendiri       | Kontributor              | M         |
| SKPL-F-08 | Kompresi gambar otomatis             | Sistem                   | S         |
| SKPL-F-09 | Jelajah per mata kuliah dan semester | Tamu, Pencari            | M         |
| SKPL-F-10 | Pencarian kata kunci                 | Tamu, Pencari            | M         |
| SKPL-F-11 | Filter dan pengurutan hasil          | Tamu, Pencari            | M         |
| SKPL-F-12 | Pratinjau catatan                    | Pencari                  | M         |
| SKPL-F-13 | Unduh catatan                        | Pencari                  | M         |
| SKPL-F-14 | Rating "bermanfaat"                  | Pencari                  | M         |
| SKPL-F-15 | Lapor catatan                        | Pencari                  | M         |
| SKPL-F-16 | Antrean moderasi unggahan            | Admin                    | M         |
| SKPL-F-17 | Penanganan laporan                   | Admin                    | M         |
| SKPL-F-18 | Kelola pengguna                      | Admin                    | S         |
| SKPL-F-19 | Kelola data mata kuliah dan semester | Admin                    | M         |
| SKPL-F-20 | Notifikasi status catatan            | Sistem                   | S         |
| SKPL-F-21 | Persetujuan syarat dan ketentuan     | Tamu, Kontributor        | M         |
| SKPL-F-22 | Badge kontributor                    | Sistem                   | C         |
| SKPL-F-23 | Leaderboard kontributor              | Tamu, Pencari            | C         |
| SKPL-F-24 | Dasbor statistik admin               | Admin                    | C         |

### 3.2 Modul Akun

**SKPL-F-01 Registrasi akun.** Sistem harus menyediakan formulir berisi
nama lengkap, email, program studi, angkatan, dan kata sandi.

- Email harus unik; email yang sudah terdaftar ditolak dengan pesan yang
  jelas.

- Kata sandi minimal 8 karakter dan mengandung huruf serta angka.

- Pendaftar wajib mencentang persetujuan syarat dan ketentuan
  (SKPL-F-21).

- Seluruh proses registrasi dapat diselesaikan dalam ≤ 3 menit.

**SKPL-F-02 Verifikasi email.** Sistem harus mengirim tautan verifikasi
yang berlaku 24 jam. Akun yang belum terverifikasi bisa login, tetapi
belum bisa mengunggah.

**SKPL-F-03 Login dan logout.** Sistem harus mengautentikasi pengguna
dengan email dan kata sandi.

- Login gagal 5 kali berturut-turut mengunci akun selama 15 menit.

- Sesi berakhir otomatis setelah 7 hari tidak aktif.

- Logout menghapus sesi di perangkat tersebut.

**SKPL-F-04 Reset kata sandi.** Sistem harus mengirim tautan reset satu
kali pakai yang berlaku 1 jam ke email terdaftar.

**SKPL-F-05 Kelola profil.** Pengguna dapat mengubah nama, program
studi, angkatan, foto profil, dan kata sandi. Halaman profil publik
menampilkan nama, jumlah catatan, total rating, dan badge.

### 3.3 Modul Catatan

**SKPL-F-06 Unggah catatan.** Kontributor terverifikasi dapat mengunggah
satu berkas per catatan.

- Format yang diterima: PDF, JPG, JPEG, PNG; ukuran maksimal 10 MB.

- Metadata wajib: judul (maks. 120 karakter), mata kuliah, semester, dan
  tahun ajaran. Deskripsi (maks. 500 karakter) dan tag bersifat
  opsional.

- Kontributor wajib mencentang pernyataan bahwa catatan adalah karya
  sendiri dan bukan buatan chatbot AI.

- Catatan baru berstatus "Menunggu" dan belum tampil publik sampai
  disetujui admin.

- Sistem menampilkan progres unggah dan pesan galat yang spesifik bila
  format atau ukuran tidak sesuai.

- Alur unggah dari halaman awal sampai terkirim dapat diselesaikan dalam
  ≤ 2 menit.

**SKPL-F-07 Edit dan hapus catatan sendiri.** Kontributor dapat mengubah
metadata dan mengganti berkas catatannya. Penggantian berkas
mengembalikan status ke "Menunggu". Penghapusan meminta konfirmasi dan
menghapus catatan dari tampilan publik.

**SKPL-F-08 Kompresi gambar otomatis.** Sistem harus mengompresi gambar
JPG/PNG yang diunggah tanpa mengubah resolusi yang membuat tulisan tidak
terbaca. Berkas PDF disimpan apa adanya.

### 3.4 Modul Pencarian dan Akses

**SKPL-F-09 Jelajah per mata kuliah dan semester.** Sistem harus
menampilkan daftar semester, lalu daftar mata kuliah per semester
beserta jumlah catatan yang disetujui.

**SKPL-F-10 Pencarian kata kunci.** Sistem harus mencari pada judul,
deskripsi, tag, dan nama mata kuliah.

- Pencarian tidak peka huruf besar-kecil dan menoleransi kata yang tidak
  lengkap.

- Hasil muncul dalam ≤ 2 detik untuk kumpulan data hingga 5.000 catatan.

- Bila tidak ada hasil, sistem menampilkan saran kata kunci atau tautan
  jelajah mata kuliah.

**SKPL-F-11 Filter dan pengurutan.** Hasil dapat difilter berdasarkan
mata kuliah, semester, tahun ajaran, dan tipe berkas. Hasil dapat
diurutkan berdasarkan terbaru, rating terbanyak, dan unduhan terbanyak.
Daftar dipaginasi 20 catatan per halaman.

**SKPL-F-12 Pratinjau catatan.** Halaman detail menampilkan pratinjau
PDF atau gambar langsung di peramban tanpa mengunduh, beserta metadata,
nama kontributor, jumlah rating, dan jumlah unduhan.

**SKPL-F-13 Unduh catatan.** Pengguna yang login dapat mengunduh berkas
asli. Sistem mencatat jumlah unduhan per catatan.

### 3.5 Modul Interaksi

**SKPL-F-14 Rating "bermanfaat".** Pengguna yang login dapat memberi
satu tanda "bermanfaat" per catatan dan membatalkannya. Kontributor
tidak dapat memberi rating pada catatan sendiri.

**SKPL-F-15 Lapor catatan.** Pengguna yang login dapat melaporkan
catatan dengan memilih alasan: pelanggaran hak cipta, buatan AI, konten
tidak pantas, salah kategori, berkas rusak, atau lainnya (dengan
keterangan). Satu pengguna hanya dapat melapor satu kali per catatan.

### 3.6 Modul Moderasi dan Administrasi

**SKPL-F-16 Antrean moderasi unggahan.** Admin melihat daftar catatan
berstatus "Menunggu", urut dari yang terlama.

- Admin dapat mempratinjau berkas dan metadata dalam satu layar.

- Admin dapat menyetujui, atau menolak dengan alasan wajib.

- Setiap keputusan dicatat: admin, waktu, dan alasan.

**SKPL-F-17 Penanganan laporan.** Admin melihat daftar laporan yang
dikelompokkan per catatan.

- Catatan dengan ≥ 3 laporan terbuka otomatis disembunyikan sampai
  ditinjau.

- Admin dapat menolak laporan, menyembunyikan catatan, atau menghapus
  catatan.

- Pelapor dan kontributor menerima notifikasi hasil peninjauan.

**SKPL-F-18 Kelola pengguna.** Admin dapat mencari pengguna,
menonaktifkan atau mengaktifkan akun, dan memberi atau mencabut peran
admin.

**SKPL-F-19 Kelola data mata kuliah dan semester.** Admin dapat
menambah, mengubah, dan menonaktifkan mata kuliah beserta kode, nama,
semester, dan program studi. Mata kuliah yang masih memiliki catatan
tidak dapat dihapus, hanya dinonaktifkan.

### 3.7 Modul Pendukung

**SKPL-F-20 Notifikasi status catatan.** Sistem memberi notifikasi di
aplikasi, dan email bila tersedia, saat catatan disetujui, ditolak
(beserta alasan), disembunyikan, atau saat laporan selesai ditinjau.

**SKPL-F-21 Persetujuan syarat dan ketentuan.** Sistem menampilkan
halaman syarat dan ketentuan yang mengatur hak cipta, larangan konten
buatan AI, dan larangan jual beli. Persetujuan wajib saat registrasi dan
dicatat beserta versinya.

**SKPL-F-22 Badge kontributor.** Sistem memberi badge otomatis
berdasarkan pencapaian, misalnya catatan pertama disetujui, 10 catatan
disetujui, dan 50 rating diterima.

**SKPL-F-23 Leaderboard kontributor.** Sistem menampilkan 10 kontributor
teratas per bulan berdasarkan jumlah catatan disetujui dan rating
diterima.

**SKPL-F-24 Dasbor statistik admin.** Admin melihat jumlah pengguna,
catatan per status, catatan per mata kuliah, unduhan, dan laporan dalam
30 hari terakhir. Dasbor ini mendukung pemantauan target ≥ 100 catatan
dari ≥ 5 mata kuliah.

## 4. Model Use Case

Sistem memiliki 4 aktor dan 13 use case. Mahasiswa pencari mewarisi use
case tamu, dan kontributor mewarisi use case pencari.

### 4.1 Aktor

| Aktor                 | Deskripsi                                                                    |
|-----------------------|------------------------------------------------------------------------------|
| Tamu                  | Pengunjung yang belum login; dapat registrasi, menjelajah, dan mencari       |
| Mahasiswa pencari     | Pengguna terdaftar yang mempratinjau, mengunduh, memberi rating, dan melapor |
| Mahasiswa kontributor | Pencari yang juga mengunggah dan mengelola catatannya                        |
| Admin / moderator     | Pengguna terdaftar dengan peran admin; juga memakai UC-03 untuk login        |

### 4.2 Diagram Use Case

![Diagram use case CatatanMatkul: 4 aktor, 13 use case](media/diagram-use-case.png)

Garis dengan segitiga menunjukkan pewarisan antar-aktor; garis biasa
menunjukkan aktor yang menjalankan use case.

### 4.3 Daftar Use Case

| Kode  | Use case                 | Aktor utama    | Kebutuhan terkait |
|-------|--------------------------|----------------|-------------------|
| UC-01 | Registrasi akun          | Tamu           | F-01, F-02, F-21  |
| UC-02 | Jelajah dan cari catatan | Tamu           | F-09, F-10, F-11  |
| UC-03 | Login / logout           | Pencari, Admin | F-03, F-04        |
| UC-04 | Pratinjau dan unduh      | Pencari        | F-12, F-13        |
| UC-05 | Beri rating bermanfaat   | Pencari        | F-14              |
| UC-06 | Lapor catatan            | Pencari        | F-15              |
| UC-07 | Unggah catatan           | Kontributor    | F-06, F-08, F-20  |
| UC-08 | Kelola catatan sendiri   | Kontributor    | F-07              |
| UC-09 | Moderasi unggahan        | Admin          | F-16, F-20        |
| UC-10 | Tangani laporan          | Admin          | F-17, F-20        |
| UC-11 | Kelola pengguna          | Admin          | F-18              |
| UC-12 | Kelola mata kuliah       | Admin          | F-19              |
| UC-13 | Lihat dasbor statistik   | Admin          | F-24              |

### 4.4 Skenario Use Case Utama

**UC-02 Jelajah dan cari catatan**

- Prakondisi: tidak ada; tamu maupun pengguna terdaftar dapat mencari.

- Alur utama:

  1.  Pengguna mengetik kata kunci di kotak pencarian, misalnya "basis
      data normalisasi".

  2.  Sistem menampilkan daftar catatan berstatus disetujui yang cocok,
      20 per halaman.

  3.  Pengguna mempersempit hasil dengan filter mata kuliah, semester,
      atau tipe berkas.

  4.  Pengguna mengurutkan hasil berdasarkan rating terbanyak.

  5.  Pengguna memilih satu catatan dan sistem membuka halaman detail
      (lanjut ke UC-04).

- Alur alternatif: bila tidak ada hasil, sistem menampilkan saran kata
  kunci dan tautan ke daftar mata kuliah.

- Pascakondisi: pengguna menemukan catatan dalam ≤ 2 menit.

**UC-07 Unggah catatan**

- Prakondisi: kontributor sudah login dan emailnya terverifikasi.

- Alur utama:

  1.  Kontributor membuka halaman Unggah Catatan.

  2.  Kontributor memilih atau menyeret berkas PDF/JPG/PNG.

  3.  Sistem memeriksa format dan ukuran berkas (≤ 10 MB).

  4.  Kontributor mengisi judul, mata kuliah, semester, tahun ajaran,
      serta deskripsi dan tag bila perlu.

  5.  Kontributor mencentang pernyataan karya sendiri dan bukan buatan
      AI, lalu menekan "Unggah Catatan".

  6.  Sistem menyimpan berkas, mengompresi gambar, memberi status
      "Menunggu", dan menampilkan konfirmasi.

- Alur alternatif:

  1.  Berkas melebihi 10 MB atau formatnya tidak didukung: sistem
      menolak dan menyebutkan penyebabnya.

  2.  Metadata wajib kosong: sistem menandai kolom yang belum diisi.

  3.  Koneksi terputus saat unggah: sistem menampilkan galat dan
      kontributor dapat mengulang tanpa mengisi ulang metadata.

- Pascakondisi: catatan masuk antrean moderasi; alur selesai dalam ≤ 2
  menit.

**UC-09 Moderasi unggahan**

- Prakondisi: admin sudah login dan ada catatan berstatus "Menunggu".

- Alur utama:

  1.  Admin membuka antrean moderasi yang urut dari unggahan terlama.

  2.  Admin memilih catatan; sistem menampilkan pratinjau dan metadata
      dalam satu layar.

  3.  Admin menilai keaslian, kesesuaian kategori, dan keterbacaan.

  4.  Admin menekan "Setujui"; status berubah menjadi "Disetujui" dan
      catatan tampil publik.

  5.  Sistem mencatat keputusan di log moderasi dan mengirim notifikasi
      ke kontributor.

- Alur alternatif: admin menekan "Tolak", wajib mengisi alasan; status
  menjadi "Ditolak" dan alasan dikirim ke kontributor.

- Pascakondisi: catatan memiliki status final dan jejak audit.

## 5. Kebutuhan Non-Fungsional

Kebutuhan non-fungsional dikelompokkan menurut karakteristik ISO/IEC
25010. Setiap butir memiliki ukuran dan cara uji agar bisa diverifikasi
saat pengujian dan UAT.

| Kode       | Kategori      | Kebutuhan                                                        | Ukuran dan cara uji                                                                    |
|------------|---------------|------------------------------------------------------------------|----------------------------------------------------------------------------------------|
| SKPL-NF-01 | Kinerja       | Halaman utama, hasil pencarian, dan detail catatan terbuka cepat | ≤ 3 detik pada jaringan 4G; diukur dengan Lighthouse                                   |
| SKPL-NF-02 | Kinerja       | Respons pencarian                                                | ≤ 2 detik untuk data hingga 5.000 catatan                                              |
| SKPL-NF-03 | Kinerja       | Kapasitas pengguna bersamaan                                     | 100 pengguna aktif bersamaan tanpa galat; uji beban                                    |
| SKPL-NF-04 | Kegunaan      | Waktu menemukan catatan                                          | ≤ 2 menit; 10 mahasiswa, diukur dengan stopwatch                                       |
| SKPL-NF-05 | Kegunaan      | Keberhasilan tugas pencarian                                     | ≥ 85% dari 30 tugas uji berhasil                                                       |
| SKPL-NF-06 | Kegunaan      | Waktu registrasi dan unggah                                      | Registrasi ≤ 3 menit; unggah ≤ 2 menit                                                 |
| SKPL-NF-07 | Kegunaan      | Kepuasan pengguna                                                | Rata-rata ≥ 4 dari 5 dan ≥ 80% responden menilai lebih praktis; kuesioner pasca-UAT    |
| SKPL-NF-08 | Kegunaan      | Tampilan responsif                                               | Dapat dipakai penuh pada lebar layar 360–1920 px                                       |
| SKPL-NF-09 | Aksesibilitas | Kontras dan navigasi                                             | Memenuhi WCAG 2.1 level AA untuk kontras, label formulir, dan navigasi papan ketik     |
| SKPL-NF-10 | Keamanan      | Penyimpanan kata sandi                                           | Di-hash dengan bcrypt atau Argon2; tidak pernah disimpan dalam teks biasa              |
| SKPL-NF-11 | Keamanan      | Enkripsi transport                                               | Seluruh halaman dan API melalui HTTPS                                                  |
| SKPL-NF-12 | Keamanan      | Otorisasi berbasis peran                                         | Halaman admin dan aksi moderasi hanya untuk peran admin; diuji dengan akun non-admin   |
| SKPL-NF-13 | Keamanan      | Proteksi serangan umum                                           | Validasi input sisi server; perlindungan terhadap SQL injection, XSS, dan CSRF         |
| SKPL-NF-14 | Keamanan      | Validasi berkas                                                  | Tipe berkas diperiksa dari isinya, bukan hanya ekstensi; berkas di luar format ditolak |
| SKPL-NF-15 | Privasi       | Pelindungan data pribadi                                         | Email tidak ditampilkan publik; pengguna dapat meminta penghapusan akun sesuai UU PDP  |
| SKPL-NF-16 | Keandalan     | Ketersediaan                                                     | ≥ 99% per bulan di luar pemeliharaan terjadwal                                         |
| SKPL-NF-17 | Keandalan     | Cadangan data                                                    | Basis data dicadangkan otomatis minimal 1 kali per minggu                              |
| SKPL-NF-18 | Pemeliharaan  | Kualitas kode                                                    | Kode di repositori Git dengan code review; dokumentasi teknis dan README pemasangan    |
| SKPL-NF-19 | Portabilitas  | Kompatibilitas peramban                                          | Berjalan di Chrome, Edge, Firefox, dan Safari dua versi terakhir                       |
| SKPL-NF-20 | Kapasitas     | Efisiensi penyimpanan                                            | Gambar terkompresi; penggunaan penyimpanan dipantau agar tetap di bawah kuota hosting  |

## 6. Kebutuhan Antarmuka Eksternal

### 6.1 Antarmuka Pengguna

Antarmuka berbahasa Indonesia, responsif, dan memakai pola navigasi yang
konsisten di semua halaman. Kotak pencarian selalu tersedia di header
agar catatan bisa dicari dari halaman mana pun.

| Kode  | Halaman              | Isi utama                                                                       | Akses                    |
|-------|----------------------|---------------------------------------------------------------------------------|--------------------------|
| UI-01 | Beranda              | Kotak pencarian, daftar semester, catatan terbaru dan terpopuler, leaderboard   | Semua                    |
| UI-02 | Registrasi dan Login | Formulir daftar, masuk, lupa kata sandi, tautan syarat dan ketentuan            | Tamu                     |
| UI-03 | Daftar Mata Kuliah   | Mata kuliah per semester beserta jumlah catatan                                 | Semua                    |
| UI-04 | Hasil Pencarian      | Daftar kartu catatan, panel filter, pengurutan, paginasi                        | Semua                    |
| UI-05 | Detail Catatan       | Pratinjau berkas, metadata, tombol unduh, bermanfaat, lapor                     | Semua (aksi butuh login) |
| UI-06 | Unggah Catatan       | Area seret-lepas berkas, formulir metadata, pernyataan karya sendiri, progres   | Kontributor              |
| UI-07 | Catatan Saya         | Daftar catatan sendiri beserta status, edit, hapus                              | Kontributor              |
| UI-08 | Profil               | Data diri, statistik, badge, ubah kata sandi                                    | Pengguna terdaftar       |
| UI-09 | Notifikasi           | Daftar pemberitahuan status catatan dan laporan                                 | Pengguna terdaftar       |
| UI-10 | Dasbor Admin         | Ringkasan statistik, antrean moderasi, laporan                                  | Admin                    |
| UI-11 | Moderasi             | Pratinjau dan metadata dalam satu layar, tombol setujui dan tolak dengan alasan | Admin                    |
| UI-12 | Kelola Data          | Pengguna, mata kuliah, dan semester                                             | Admin                    |
| UI-13 | Syarat dan Ketentuan | Aturan hak cipta, larangan konten AI, larangan jual beli                        | Semua                    |

Pedoman umum:

- Pesan galat menyebutkan penyebab dan cara memperbaikinya, misalnya
  "Ukuran berkas 14 MB melebihi batas 10 MB."

- Aksi yang menghapus data selalu meminta konfirmasi.

- Tombol memakai kata kerja yang jelas, misalnya "Unggah Catatan" dan
  "Setujui".

### 6.2 Antarmuka Perangkat Keras

Tidak ada perangkat keras khusus. Pengguna memerlukan komputer atau HP
dengan peramban dan koneksi internet. Unggah dari HP dapat memakai
kamera melalui pemilih berkas bawaan peramban.

### 6.3 Antarmuka Perangkat Lunak

| Komponen              | Fungsi                                            | Catatan                                                    |
|-----------------------|---------------------------------------------------|------------------------------------------------------------|
| Peramban web          | Menjalankan antarmuka klien                       | Chrome, Edge, Firefox, Safari dua versi terakhir           |
| Basis data relasional | Menyimpan pengguna, catatan, rating, laporan      | Misalnya PostgreSQL atau MySQL pada paket gratis           |
| Penyimpanan objek     | Menyimpan berkas catatan dan foto profil          | Kuota terbatas; berkas diakses melalui URL bertanda tangan |
| Layanan email         | Mengirim verifikasi, reset kata sandi, notifikasi | Paket gratis dengan batas kiriman harian                   |
| Pustaka penampil PDF  | Menampilkan pratinjau PDF di peramban             | Misalnya PDF.js                                            |

Pilihan teknologi final ditetapkan pada dokumen desain teknis selama
tetap memenuhi batasan pada bagian 2.5.

### 6.4 Antarmuka Komunikasi

- Klien dan server berkomunikasi melalui HTTPS (TLS 1.2 atau lebih baru)
  dengan format data JSON.

- Pengiriman email memakai SMTP atau API penyedia email melalui koneksi
  terenkripsi.

- Unggah berkas memakai multipart/form-data dengan batas ukuran 10 MB
  yang diperiksa di klien dan di server.

## 7. Kebutuhan Data

Sistem menyimpan 8 entitas utama. Berkas catatan disimpan di penyimpanan
objek, sedangkan basis data hanya menyimpan path dan metadatanya.

### 7.1 Kamus Data

**PENGGUNA**

| Atribut             | Tipe         | Keterangan                                |
|---------------------|--------------|-------------------------------------------|
| id_pengguna         | UUID         | Kunci utama                               |
| nama                | VARCHAR(100) | Wajib                                     |
| email               | VARCHAR(150) | Wajib, unik                               |
| kata_sandi_hash     | VARCHAR(255) | Hash bcrypt/Argon2                        |
| prodi               | VARCHAR(100) | Program studi                             |
| angkatan            | SMALLINT     | Tahun angkatan                            |
| peran               | ENUM         | mahasiswa, admin                          |
| status              | ENUM         | aktif, nonaktif                           |
| email_terverifikasi | BOOLEAN      | Default false                             |
| foto_profil         | VARCHAR(255) | Path berkas, opsional                     |
| versi_sk_disetujui  | VARCHAR(10)  | Versi syarat dan ketentuan yang disetujui |
| dibuat_pada         | TIMESTAMP    | Waktu registrasi                          |

**MATA_KULIAH**

| Atribut   | Tipe         | Keterangan             |
|-----------|--------------|------------------------|
| id_matkul | INT          | Kunci utama            |
| kode      | VARCHAR(20)  | Kode mata kuliah, unik |
| nama      | VARCHAR(120) | Wajib                  |
| semester  | SMALLINT     | 1–8                    |
| prodi     | VARCHAR(100) | Program studi pemilik  |
| aktif     | BOOLEAN      | Default true           |

**CATATAN**

| Atribut                      | Tipe         | Keterangan                                           |
|------------------------------|--------------|------------------------------------------------------|
| id_catatan                   | UUID         | Kunci utama                                          |
| id_pengguna                  | UUID         | Kunci tamu ke PENGGUNA (kontributor)                 |
| id_matkul                    | INT          | Kunci tamu ke MATA_KULIAH                            |
| judul                        | VARCHAR(120) | Wajib                                                |
| deskripsi                    | VARCHAR(500) | Opsional                                             |
| tag                          | VARCHAR(200) | Kata kunci dipisah koma                              |
| tahun_ajaran                 | VARCHAR(9)   | Contoh 2025/2026                                     |
| path_berkas                  | VARCHAR(255) | Lokasi di penyimpanan objek                          |
| tipe_berkas                  | ENUM         | pdf, jpg, png                                        |
| ukuran_byte                  | INT          | ≤ 10.485.760                                         |
| status                       | ENUM         | menunggu, disetujui, ditolak, disembunyikan, dihapus |
| jumlah_unduhan               | INT          | Default 0                                            |
| pernyataan_karya_sendiri     | BOOLEAN      | Wajib true                                           |
| dibuat_pada, diperbarui_pada | TIMESTAMP    | Jejak waktu                                          |

**RATING**

| Atribut     | Tipe      | Keterangan             |
|-------------|-----------|------------------------|
| id_pengguna | UUID      | Kunci tamu ke PENGGUNA |
| id_catatan  | UUID      | Kunci tamu ke CATATAN  |
| dibuat_pada | TIMESTAMP | Waktu rating           |

Kunci utama gabungan (id_pengguna, id_catatan) menjamin satu rating per
pengguna per catatan.

**LAPORAN**

| Atribut     | Tipe         | Keterangan                                                                |
|-------------|--------------|---------------------------------------------------------------------------|
| id_laporan  | INT          | Kunci utama                                                               |
| id_catatan  | UUID         | Kunci tamu ke CATATAN                                                     |
| id_pelapor  | UUID         | Kunci tamu ke PENGGUNA; unik bersama id_catatan                           |
| alasan      | ENUM         | hak_cipta, buatan_ai, tidak_pantas, salah_kategori, berkas_rusak, lainnya |
| keterangan  | VARCHAR(300) | Wajib bila alasan "lainnya"                                               |
| status      | ENUM         | terbuka, ditolak, ditindaklanjuti                                         |
| dibuat_pada | TIMESTAMP    | Waktu lapor                                                               |

**LOG_MODERASI**

| Atribut     | Tipe         | Keterangan                                   |
|-------------|--------------|----------------------------------------------|
| id_log      | INT          | Kunci utama                                  |
| id_catatan  | UUID         | Kunci tamu ke CATATAN                        |
| id_admin    | UUID         | Kunci tamu ke PENGGUNA (peran admin)         |
| aksi        | ENUM         | setujui, tolak, sembunyikan, hapus, pulihkan |
| alasan      | VARCHAR(300) | Wajib untuk tolak, sembunyikan, hapus        |
| dibuat_pada | TIMESTAMP    | Waktu keputusan                              |

**NOTIFIKASI**

| Atribut       | Tipe         | Keterangan                                                |
|---------------|--------------|-----------------------------------------------------------|
| id_notifikasi | INT          | Kunci utama                                               |
| id_pengguna   | UUID         | Kunci tamu ke PENGGUNA (penerima)                         |
| jenis         | VARCHAR(30)  | disetujui, ditolak, disembunyikan, laporan_selesai, badge |
| pesan         | VARCHAR(300) | Isi pemberitahuan                                         |
| sudah_dibaca  | BOOLEAN      | Default false                                             |
| dibuat_pada   | TIMESTAMP    | Waktu kirim                                               |

**BADGE** dan **PENGGUNA_BADGE**

| Entitas        | Atribut                               | Keterangan                                         |
|----------------|---------------------------------------|----------------------------------------------------|
| BADGE          | id_badge, nama, deskripsi, syarat     | Daftar badge dan aturan pemberiannya               |
| PENGGUNA_BADGE | id_pengguna, id_badge, diberikan_pada | Badge yang dimiliki pengguna; kunci utama gabungan |

### 7.2 Relasi Antar-Entitas

| Relasi                                  | Kardinalitas | Arti                                             |
|-----------------------------------------|--------------|--------------------------------------------------|
| PENGGUNA – CATATAN                      | 1 : N        | Satu kontributor mengunggah banyak catatan       |
| MATA_KULIAH – CATATAN                   | 1 : N        | Satu mata kuliah memiliki banyak catatan         |
| PENGGUNA – CATATAN melalui RATING       | M : N        | Banyak pengguna menilai banyak catatan           |
| PENGGUNA – CATATAN melalui LAPORAN      | M : N        | Banyak pengguna melaporkan banyak catatan        |
| CATATAN – LOG_MODERASI                  | 1 : N        | Satu catatan memiliki riwayat keputusan moderasi |
| PENGGUNA – NOTIFIKASI                   | 1 : N        | Satu pengguna menerima banyak notifikasi         |
| PENGGUNA – BADGE melalui PENGGUNA_BADGE | M : N        | Satu pengguna dapat memiliki banyak badge        |

### 7.3 Retensi Data

- Catatan yang dihapus kontributor disembunyikan dan berkasnya dihapus
  permanen setelah 30 hari.

- Akun yang dihapus atas permintaan pengguna dianonimkan; catatannya
  tetap tampil atas nama "Kontributor" kecuali pengguna meminta
  penghapusan catatan.

- Log moderasi disimpan minimal selama masa operasi proyek untuk audit.

## 8. Aturan Bisnis

Aturan bisnis berikut berlaku di seluruh fungsi dan menjadi dasar
validasi di sisi server.

| Kode  | Aturan                                                                                                                 | Kebutuhan terkait |
|-------|------------------------------------------------------------------------------------------------------------------------|-------------------|
| AB-01 | Hanya catatan buatan sendiri yang boleh diunggah; konten buatan chatbot AI dan materi berhak cipta pihak lain dilarang | F-06, F-15, F-21  |
| AB-02 | Catatan baru dan catatan yang berkasnya diganti wajib melewati moderasi sebelum tampil publik                          | F-06, F-07, F-16  |
| AB-03 | Ukuran berkas maksimal 10 MB; format hanya PDF, JPG, JPEG, PNG                                                         | F-06              |
| AB-04 | Satu catatan berisi satu berkas dan terikat pada tepat satu mata kuliah                                                | F-06              |
| AB-05 | Hanya akun dengan email terverifikasi yang boleh mengunggah                                                            | F-02, F-06        |
| AB-06 | Tamu boleh menjelajah dan mencari; pratinjau penuh, unduh, rating, dan lapor memerlukan login                          | F-09 – F-15       |
| AB-07 | Satu pengguna memberi maksimal satu rating per catatan dan tidak boleh menilai catatan sendiri                         | F-14              |
| AB-08 | Satu pengguna melapor maksimal satu kali per catatan                                                                   | F-15              |
| AB-09 | Catatan dengan ≥ 3 laporan terbuka otomatis disembunyikan sampai ditinjau admin                                        | F-17              |
| AB-10 | Penolakan, penyembunyian, dan penghapusan oleh admin wajib disertai alasan yang dikirim ke kontributor                 | F-16, F-17, F-20  |
| AB-11 | Catatan tidak boleh diperjualbelikan; seluruh catatan gratis diakses                                                   | F-21              |
| AB-12 | Mata kuliah yang masih memiliki catatan hanya bisa dinonaktifkan, tidak dihapus                                        | F-19              |
| AB-13 | Badge dan peringkat leaderboard hanya menghitung catatan berstatus disetujui                                           | F-22, F-23        |

### 8.1 Siklus Status Catatan

| Status asal    | Pemicu                                         | Status tujuan                                |
|----------------|------------------------------------------------|----------------------------------------------|
| —              | Kontributor mengunggah                         | Menunggu                                     |
| Menunggu       | Admin menyetujui                               | Disetujui                                    |
| Menunggu       | Admin menolak dengan alasan                    | Ditolak                                      |
| Ditolak        | Kontributor memperbaiki dan mengganti berkas   | Menunggu                                     |
| Disetujui      | Kontributor mengganti berkas                   | Menunggu                                     |
| Disetujui      | ≥ 3 laporan terbuka, atau admin menyembunyikan | Disembunyikan                                |
| Disembunyikan  | Admin menolak laporan dan memulihkan           | Disetujui                                    |
| Status apa pun | Kontributor atau admin menghapus               | Dihapus (berkas dibersihkan setelah 30 hari) |

## 9. Kriteria Penerimaan dan Keterlacakan

CatatanMatkul v1.0 diterima bila UAT lolos ≥ 90% kasus uji tanpa bug
kritis dan seluruh indikator keberhasilan di bawah tercapai.

### 9.1 Kriteria Penerimaan

| No  | Indikator (dari project charter) | Target                                                              | Cara verifikasi               | Kebutuhan terkait  |
|-----|----------------------------------|---------------------------------------------------------------------|-------------------------------|--------------------|
| 1   | Waktu menemukan catatan          | ≤ 2 menit (turun ≥ 70% dari ±10 menit)                              | 10 mahasiswa, stopwatch       | F-09 – F-11, NF-04 |
| 2   | Keberhasilan pencarian           | ≥ 85% dari 30 tugas uji                                             | Uji usabilitas berbasis tugas | F-10, F-11, NF-05  |
| 3   | Kecepatan halaman                | ≤ 3 detik                                                           | Lighthouse                    | NF-01              |
| 4   | Waktu pembuatan akun             | ≤ 3 menit                                                           | Uji usabilitas, stopwatch     | F-01, NF-06        |
| 5   | Jumlah konten                    | ≥ 100 catatan dari ≥ 5 mata kuliah dalam 30 hari setelah peluncuran | Dasbor statistik admin        | F-06, F-24         |
| 6   | Kepuasan pengguna                | ≥ 4/5 dan ≥ 80% menilai lebih praktis                               | Kuesioner pasca-UAT           | NF-07              |
| 7   | Kualitas rilis                   | UAT lolos ≥ 90%, tanpa bug kritis                                   | Laporan pengujian dan UAT     | Semua kebutuhan M  |
| 8   | Ketepatan jadwal                 | Rilis paling lambat 3 bulan + 1 minggu                              | Tanggal rilis aktual          | —                  |

Bug kritis adalah galat yang membuat fungsi berprioritas M tidak bisa
dipakai, membocorkan data pribadi, atau memberi akses admin kepada
non-admin.

### 9.2 Matriks Keterlacakan

Matriks ini menghubungkan setiap butir scope pada project charter ke
kebutuhan SKPL, risiko yang ditangani, dan stakeholder yang
memverifikasinya.

| Scope charter                           | Kebutuhan SKPL                   | Risiko yang ditangani                  | Diverifikasi oleh                 |
|-----------------------------------------|----------------------------------|----------------------------------------|-----------------------------------|
| \(1\) Registrasi dan login              | F-01 – F-05, F-21, NF-10 – NF-12 | —                                      | Mahasiswa pencari, tim pengembang |
| \(2\) Unggah catatan PDF/gambar         | F-06 – F-08, NF-14, NF-20        | Penyimpanan penuh                      | Mahasiswa kontributor             |
| \(3\) Kategori mata kuliah dan semester | F-09, F-19                       | —                                      | Admin, mahasiswa pencari          |
| \(4\) Pencarian dan filter              | F-10, F-11, NF-02, NF-04, NF-05  | —                                      | Mahasiswa pencari                 |
| \(5\) Pratinjau dan unduh               | F-12, F-13                       | —                                      | Mahasiswa pencari                 |
| \(6\) Moderasi admin dan tombol lapor   | F-15 – F-18, F-20                | Kualitas rendah, pelanggaran hak cipta | Admin / moderator                 |
| \(7\) Rating "bermanfaat"               | F-14                             | Kualitas rendah                        | Mahasiswa pencari                 |
| Mitigasi risiko: badge dan leaderboard  | F-22, F-23                       | Kontributor sedikit                    | Mahasiswa kontributor             |
| Pemantauan indikator                    | F-24                             | Jadwal molor, kontributor sedikit      | Sponsor, PM                       |

## 10. Prioritas dan Rencana Rilis

Dari 24 kebutuhan fungsional, 15 berprioritas M, 6 berprioritas S, dan 3
berprioritas C. Bila jadwal molor, kebutuhan C ditunda lebih dulu, lalu
S, sesuai mitigasi risiko "prioritaskan fitur inti" pada project
charter.

| Prioritas       | Jumlah | Kebutuhan                                       | Kebijakan                                                                                                              |
|-----------------|--------|-------------------------------------------------|------------------------------------------------------------------------------------------------------------------------|
| M (wajib)       | 15     | F-01, F-03, F-06, F-07, F-09 – F-17, F-19, F-21 | Harus selesai dan lolos UAT sebelum rilis v1.0                                                                         |
| S (sebaiknya)   | 6      | F-02, F-04, F-05, F-08, F-18, F-20              | Dikerjakan setelah semua M stabil                                                                                      |
| C (bila sempat) | 3      | F-22, F-23, F-24                                | Boleh ditunda ke v1.1 tanpa mengubah kriteria penerimaan, kecuali F-24 yang dibutuhkan untuk memantau indikator konten |

### 10.1 Pengendalian Perubahan

- Usulan perubahan kebutuhan diajukan ke Project Manager dan dicatat
  dalam riwayat revisi.

- Perubahan scope, termasuk memasukkan butir dari daftar "di luar
  lingkup", memerlukan persetujuan sponsor.

- Setiap perubahan disertai dampaknya terhadap jadwal 12 minggu, beban
  tim, dan kuota hosting.

### 10.2 Pertanyaan Terbuka

- Apakah pendaftaran dibatasi email kampus (domain UMS) atau terbuka
  untuk semua email?

- Siapa yang ditunjuk sebagai admin/moderator awal: tim pengembang,
  UKM, atau perwakilan angkatan?

- Apakah tamu boleh melihat pratinjau penuh, atau hanya halaman
  pertama?

- Layanan hosting, basis data, dan penyimpanan mana yang dipilih
  sesuai kuota gratis?

- Bagaimana mekanisme jika dosen keberatan catatan mata kuliahnya
  dibagikan?
