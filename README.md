# CatatanMatkul — Website Berbagi Catatan Mata Kuliah

CatatanMatkul adalah aplikasi web tempat mahasiswa mengunggah, mencari, mempratinjau, dan mengunduh catatan kuliah yang dikelompokkan per mata kuliah dan semester. Masalah yang diselesaikan: catatan tersebar di grup chat, drive pribadi, dan galeri HP sehingga sulit dicari, mudah hilang, dan lambat dibagikan.

Proyek mata kuliah Manajemen Proyek Perangkat Lunak, Teknik Informatika FKI, Universitas Muhammadiyah Surakarta, 2025/2026.

> **Dokumen acuan:** [`docs/SKPL.md`](docs/SKPL.md) (SKPL-CM-01 v1.0). Semua fitur, aturan, dan kriteria penerimaan mengikuti dokumen itu. Kalau README ini dan SKPL berbeda, SKPL yang berlaku.

## Sasaran v1.0

- Waktu menemukan catatan turun dari ±10 menit menjadi **≤ 2 menit**.
- Kontributor cukup satu kali unggah dalam **≤ 2 menit**.
- Rilis dalam **12 minggu**, paling lambat 3 bulan + 1 minggu.
- **≥ 100 catatan dari ≥ 5 mata kuliah** dalam 30 hari setelah peluncuran.

## Lingkup

**Termasuk:** registrasi dan login, unggah catatan PDF/gambar, kategori mata kuliah dan semester, pencarian dan filter, pratinjau dan unduh, moderasi admin dan tombol lapor, rating "bermanfaat", badge kontributor dan leaderboard sederhana.

**Di luar lingkup:** aplikasi mobile native, forum diskusi, jual beli catatan, integrasi dengan sistem akademik atau bank soal, OCR tulisan tangan, edit kolaboratif real-time. Memasukkan salah satunya butuh persetujuan sponsor.

## Peran Pengguna

| Peran | Hak akses |
| --- | --- |
| Tamu | Menjelajah, mencari, melihat daftar catatan |
| Mahasiswa pencari | Hak tamu + pratinjau, unduh, rating, lapor |
| Mahasiswa kontributor | Hak pencari + unggah, edit, hapus catatan sendiri (email harus terverifikasi) |
| Admin / moderator | Moderasi unggahan dan laporan, kelola pengguna, mata kuliah, dan semester |

## Kebutuhan Fungsional dan Prioritas

24 kebutuhan dalam 6 modul, prioritas MoSCoW. Rincian dan kriteria tiap kode ada di [SKPL bagian 3](docs/SKPL.md#3-kebutuhan-fungsional).

| Modul | Kebutuhan |
| --- | --- |
| Akun | F-01 Registrasi (M) · F-02 Verifikasi email (S) · F-03 Login/logout (M) · F-04 Reset kata sandi (S) · F-05 Kelola profil (S) |
| Catatan | F-06 Unggah (M) · F-07 Edit/hapus milik sendiri (M) · F-08 Kompresi gambar (S) |
| Pencarian dan akses | F-09 Jelajah per matkul/semester (M) · F-10 Pencarian kata kunci (M) · F-11 Filter dan urutan (M) · F-12 Pratinjau (M) · F-13 Unduh (M) |
| Interaksi | F-14 Rating "bermanfaat" (M) · F-15 Lapor catatan (M) |
| Moderasi dan admin | F-16 Antrean moderasi (M) · F-17 Penanganan laporan (M) · F-18 Kelola pengguna (S) · F-19 Kelola matkul/semester (M) |
| Pendukung | F-20 Notifikasi status (S) · F-21 Persetujuan S&K (M) · F-22 Badge (C) · F-23 Leaderboard (C) · F-24 Dasbor statistik admin (C) |

Urutan pengerjaan: semua **M** dulu sampai stabil, lalu **S**, lalu **C**. Kalau jadwal molor, C ditunda lebih dulu, kemudian S. F-24 tetap diusahakan karena dipakai untuk memantau target konten.

## Aturan Utama

- Berkas maksimal **10 MB**, format **PDF, JPG, JPEG, PNG**; tipe diperiksa dari isi berkas, bukan hanya ekstensi.
- Hanya catatan buatan sendiri; konten buatan chatbot AI dan materi berhak cipta pihak lain dilarang.
- Catatan baru dan catatan yang berkasnya diganti wajib lewat moderasi sebelum tampil publik.
- Satu rating dan satu laporan per pengguna per catatan; kontributor tidak bisa menilai catatannya sendiri.
- Catatan dengan **≥ 3 laporan terbuka** otomatis disembunyikan sampai ditinjau admin.
- Penolakan, penyembunyian, dan penghapusan oleh admin wajib disertai alasan.
- Mata kuliah yang masih punya catatan hanya bisa dinonaktifkan, tidak dihapus.

Daftar lengkap AB-01 sampai AB-13 ada di [SKPL bagian 8](docs/SKPL.md#8-aturan-bisnis).

### Siklus Status Catatan

```mermaid
stateDiagram-v2
    [*] --> Menunggu: kontributor mengunggah
    Menunggu --> Disetujui: admin menyetujui
    Menunggu --> Ditolak: admin menolak (alasan wajib)
    Ditolak --> Menunggu: kontributor mengganti berkas
    Disetujui --> Menunggu: kontributor mengganti berkas
    Disetujui --> Disembunyikan: ≥ 3 laporan terbuka / admin
    Disembunyikan --> Disetujui: admin memulihkan
    Menunggu --> Dihapus: hapus
    Ditolak --> Dihapus: hapus
    Disetujui --> Dihapus: hapus
    Disembunyikan --> Dihapus: hapus
    Dihapus --> [*]: berkas dibersihkan setelah 30 hari
```

## Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env.local   # isi DATABASE_URL dan ADMIN_EMAILS bila perlu
npm run dev                  # http://localhost:3000
```

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi (wajib lolos sebelum PR) |
| `npm run lint` | ESLint |
| `npm test` | Tes validasi (`node --test lib/`) |
| `npm run db:generate` | Buat migrasi setelah mengubah `lib/db/schema.ts` |

## Alur Kerja Tim

1. **Ambil tugas dari SKPL.** Setiap pekerjaan merujuk ke kode kebutuhan (mis. `SKPL-F-06`) atau aturan (mis. `AB-03`).
2. **Kerjakan di branch sendiri:** `dev-sultan`, `dev-joan`, `dev-rifki`. Jangan push langsung ke `main`.
3. **Commit kecil dengan format Conventional Commits** dan sebut kode SKPL-nya:
   ```
   feat(catatan): unggah berkas PDF/gambar maks. 10 MB (SKPL-F-06, AB-03)
   fix(laporan): sembunyikan catatan saat 3 laporan terbuka (AB-09)
   docs: perbarui alur moderasi
   ```
   Tipe yang dipakai: `feat`, `fix`, `docs`, `build`, `refactor`, `test`, `chore`.
4. **Sebelum PR:** `npm run lint`, `npm test`, dan `npm run build` harus lolos.
5. **Buka Pull Request ke `main`.** Di deskripsi PR tulis kode SKPL yang dikerjakan dan cara mengujinya. Minimal satu anggota lain me-review sebelum merge (SKPL-NF-18).
6. **Setelah merge,** perbarui branch masing-masing dari `main` sebelum lanjut kerja.

**Perubahan kebutuhan** diajukan ke Project Manager dan dicatat di riwayat revisi SKPL, beserta dampaknya ke jadwal 12 minggu, beban tim, dan kuota hosting.

## Kriteria Rilis v1.0

UAT lolos **≥ 90%** kasus uji tanpa bug kritis, halaman terbuka **≤ 3 detik** (Lighthouse), pencarian **≤ 2 detik** untuk 5.000 catatan, registrasi **≤ 3 menit**, kepuasan pengguna **≥ 4/5**. Indikator lengkap ada di [SKPL bagian 9](docs/SKPL.md#9-kriteria-penerimaan-dan-keterlacakan).

Bug kritis: fungsi berprioritas M tidak bisa dipakai, data pribadi bocor, atau non-admin mendapat akses admin.

## Pertanyaan Terbuka

Belum diputuskan; jangan diasumsikan di kode sebelum ada keputusan PM:

- Pendaftaran dibatasi email kampus UMS atau terbuka untuk semua email?
- Siapa admin/moderator awal: tim pengembang, UKM, atau perwakilan angkatan?
- Tamu boleh melihat pratinjau penuh atau hanya halaman pertama?
- Layanan hosting, basis data, dan penyimpanan mana yang dipakai sesuai kuota gratis?
- Bagaimana jika dosen keberatan catatan mata kuliahnya dibagikan?

## 🛠️ Tech Stack

### Environment & Framework
![Node.js](https://img.shields.io/badge/Node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)

### Frontend & Styling
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Phosphor Icons](https://img.shields.io/badge/Phosphor_Icons-000000?style=for-the-badge&logo=react&logoColor=61DAFB)

### Database, ORM & Auth
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase_Auth-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)

### Search & Deployment
![Typesense](https://img.shields.io/badge/Typesense-D63031?style=for-the-badge&logo=typesense&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## Database, Auth & Admin

- **Database**: Drizzle ORM + PostgreSQL. Isi `DATABASE_URL` (mis. Supabase) di `.env.local`; kalau kosong, otomatis pakai PGlite lokal di `.data/pglite`. Migrasi (`drizzle/`) dijalankan dan data contoh dari `lib/data.ts` di-seed otomatis saat DB pertama kali dibuka.
- **Ubah skema**: edit `lib/db/schema.ts` lalu `npm run db:generate`. Kamus data acuan ada di [SKPL bagian 7](docs/SKPL.md#7-kebutuhan-data).
- **Admin**: daftarkan email yang tercantum di `ADMIN_EMAILS` (lihat `.env.example`) lewat `/daftar`; akun itu otomatis berperan admin. Panel di `/admin`.
- **Tes validasi**: `npm test`.

| Endpoint | Metode | Akses |
| --- | --- | --- |
| `/api/auth/daftar`, `/api/auth/masuk`, `/api/auth/keluar` | POST | publik |
| `/api/auth/saya` | GET | publik (null jika belum masuk) |
| `/api/semester` | GET / POST | publik / admin |
| `/api/semester/[nomor]` | PATCH / DELETE | admin |
| `/api/matkul` (`?semester=`) | GET / POST | publik / admin |
| `/api/matkul/[slug]` | GET / PATCH / DELETE | publik / admin / admin |
| `/api/catatan` (`?status=`) | GET / POST | publik (admin lihat semua) / login |
| `/api/catatan/[id]` | GET / PATCH / DELETE | publik* / admin / admin atau penulis |
| `/api/laporan` (`?status=`) | GET / POST | admin / login |
| `/api/laporan/[id]` | PATCH | admin |

\* catatan yang belum terverifikasi hanya bisa dibaca admin dan penulisnya.
