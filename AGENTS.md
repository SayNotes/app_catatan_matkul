<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# CatatanMatkul — Panduan untuk Agent

Website berbagi catatan kuliah per mata kuliah dan semester (CatatanMatkul v1.0). Ringkasan untuk manusia ada di `README.md`.

## Sumber kebenaran

- **`docs/SKPL.md` adalah spesifikasi resmi.** Sebelum mengerjakan fitur, baca bagian SKPL yang relevan: kebutuhan fungsional (bagian 3), use case (4), non-fungsional (5), antarmuka (6), kamus data (7), aturan bisnis (8), kriteria penerimaan (9).
- Kalau permintaan pengguna bertentangan dengan SKPL, sebutkan konfliknya dan tanyakan dulu. Jangan diam-diam menyimpang dari SKPL atau diam-diam mengubahnya.
- Jangan mengerjakan butir **di luar lingkup** (SKPL 1.2): aplikasi mobile native, forum diskusi, jual beli catatan, integrasi sistem akademik/bank soal, OCR, edit kolaboratif real-time.
- Jangan memutuskan sendiri **pertanyaan terbuka** (SKPL 10.2): pembatasan domain email UMS, admin awal, pratinjau untuk tamu, pilihan hosting/penyimpanan, keberatan dosen. Buat agar mudah diubah (konstanta atau env), lalu tanyakan.

## Konvensi kode

- Antarmuka berbahasa Indonesia. Nama variabel, fungsi, tabel, dan route juga berbahasa Indonesia, mengikuti kode yang sudah ada (`catatan`, `pengguna`, `periksa`, `hashSandi`).
- Next.js 16 (App Router), React 19, Tailwind v4, Drizzle ORM + PostgreSQL (PGlite lokal bila `DATABASE_URL` kosong), ikon Phosphor.
- Halaman publik di `app/(situs)/`, panel admin di `app/admin/`, API di `app/api/`, komponen di `components/`, logika di `lib/`.
- Semua input API divalidasi di server lewat `lib/validasi.ts` (`periksa`). Tambahkan skema baru di sana, bukan validasi ad-hoc di route.
- Ubah skema DB hanya lewat `lib/db/schema.ts` lalu `npm run db:generate`. Jangan mengedit file migrasi yang sudah ada di `drizzle/`.
- Tampilan mengikuti tema "ruang belajar malam": kepala halaman di atas latar `.halaman-malam`, isinya di atas kertas (`bg-kertas`, kartu `bg-lembar shadow-kertas`), sudut hampir siku, judul `font-serif`, dan `font-poster` (Anton) hanya untuk poster, angka besar, dan teks raksasa. Halaman sederhana memakai `HalamanKertas`, halaman admin memakai `HalamanAdmin` dan `Bagian` (`components/panel-admin.tsx`). Bagian hero beranda tidak diubah.
- Pesan galat menyebut penyebab dan cara memperbaikinya ("Ukuran berkas 14 MB melebihi batas 10 MB."). Tombol memakai kata kerja jelas ("Unggah Catatan", "Setujui"). Aksi hapus selalu minta konfirmasi.

## Aturan yang wajib ditegakkan di server

| Kode | Aturan |
| --- | --- |
| AB-02 | Catatan baru dan catatan yang berkasnya diganti berstatus Menunggu dan tidak tampil publik sampai disetujui admin |
| AB-03 | Berkas ≤ 10 MB (10.485.760 byte), hanya PDF/JPG/JPEG/PNG; tipe dicek dari isi berkas (magic bytes), di klien dan di server |
| AB-04 | Satu catatan = satu berkas = tepat satu mata kuliah |
| AB-05 | Hanya akun dengan email terverifikasi yang boleh mengunggah |
| AB-06 | Tamu boleh jelajah dan cari; pratinjau penuh, unduh, rating, dan lapor butuh login |
| AB-07 | Satu rating per pengguna per catatan; tidak boleh menilai catatan sendiri |
| AB-08 | Satu laporan per pengguna per catatan |
| AB-09 | ≥ 3 laporan terbuka → catatan otomatis Disembunyikan |
| AB-10 | Tolak, sembunyikan, dan hapus oleh admin wajib beralasan; alasan dikirim ke kontributor dan dicatat di log moderasi |
| AB-12 | Mata kuliah yang masih punya catatan hanya bisa dinonaktifkan |
| AB-13 | Badge dan leaderboard hanya menghitung catatan Disetujui |
| NF-10 | Kata sandi di-hash (SKPL menyebut bcrypt atau Argon2), tidak pernah disimpan atau di-log dalam teks biasa |
| NF-12 | Halaman `/admin` dan semua aksi moderasi dicek perannya di server, bukan hanya disembunyikan di UI |
| NF-13 | Lindungi dari SQL injection (pakai query Drizzle, bukan SQL mentah dari input), XSS, dan CSRF |
| NF-15 | Email pengguna tidak pernah ditampilkan publik atau dikirim ke klien selain pemiliknya dan admin |

Batas lain dari SKPL: kata sandi minimal 8 karakter berisi huruf dan angka; login gagal 5 kali → kunci 15 menit; sesi berakhir setelah 7 hari tidak aktif; judul ≤ 120 karakter; deskripsi ≤ 500 karakter; daftar dipaginasi 20 per halaman; tautan verifikasi email berlaku 24 jam; tautan reset sandi sekali pakai, berlaku 1 jam.

## Selisih kode saat ini dengan SKPL

Hasil pengecekan Desember 2026. Cek ulang di kode sebelum mengandalkannya, dan perbarui daftar ini saat ada yang selesai.

- **Catatan berkas di sisi backend sudah tersedia** (`POST /api/catatan` multipart + kompresi gambar `sharp`, `PATCH /api/catatan/[id]` edit & ganti berkas, `/api/catatan/[id]/berkas`, `/api/catatan/[id]/unduh`, `jumlah_unduhan`, dan `riwayat_unduhan`), dan frontend sudah memakainya untuk unggah (F-06), pratinjau (F-12, juga di halaman tinjau admin `/admin/catatan/[id]`), unduh (F-13), serta edit dan ganti berkas (F-07, `/catatan/[id]/ubah`).
- **Rating** sudah memakai tabel `rating` (kunci gabungan `(pengguna, catatan)`) dan API `/api/catatan/[id]/rating` (AB-07), dipakai tombol "Bermanfaat" di halaman detail. Data contoh punya angka `disukai` karangan yang kembali ke jumlah sebenarnya saat pertama kali dinilai.
- **Hash sandi** memakai scrypt, sedangkan SKPL NF-10 menyebut bcrypt/Argon2.
- **Isi halaman `/syarat`** (F-21) disusun dari aturan SKPL dan belum disetujui tim. Kalau isinya berubah, naikkan `VERSI_SK` di `lib/validasi.ts`.
- **Skor leaderboard** (F-23) ikut menghitung unduhan, sedangkan SKPL hanya menyebut jumlah catatan disetujui dan rating.
- **Foto profil** disimpan di database (`foto_profil`), bukan penyimpanan objek, sampai layanan penyimpanan diputuskan (SKPL 10.2).
- **Berkas catatan** disimpan di folder `STORAGE_DIR` (bawaan `.data/berkas`), jadi hosting tanpa disk tetap butuh penyimpanan objek (SKPL 10.2). Berkas catatan Dihapus dibersihkan setelah 30 hari oleh `bersihkanBerkasTerhapus`, yang jalan saat ada catatan lain dihapus atau dimoderasi, bukan terjadwal.
- **Supabase Auth dan Typesense** pernah tercantum di README, tetapi tidak dipakai: kode memakai auth sendiri (scrypt + tabel `sesi`) dan pencarian memakai query PostgreSQL/Drizzle (`lib/pencarian.ts`). Konfirmasi ke tim sebelum menambah salah satunya.

Mengubah nama status, kategori, atau algoritma hash menyentuh data yang sudah ada. Buat migrasi yang memetakan nilai lama ke nilai baru, dan untuk hash pastikan akun lama tetap bisa login (verifikasi format lama, lalu hash ulang saat login berhasil).

## Alur kerja agent

1. **Petakan permintaan ke SKPL.** Sebutkan kode kebutuhan atau aturan yang dikerjakan (mis. `SKPL-F-06`, `AB-03`). Kalau tidak ada kodenya, tanyakan apakah ini perubahan kebutuhan.
2. **Hormati prioritas.** Kerjakan M sebelum S, S sebelum C (SKPL bagian 10), kecuali pengguna meminta lain.
3. **Baca dulu.** Kode yang terkait, bagian SKPL yang relevan, dan dokumentasi Next.js di `node_modules/next/dist/docs/` (lihat blok di atas).
4. **Implementasi.** Validasi di server, cek peran di server, pesan galat yang jelas. Kalau skema DB berubah, buat migrasi lewat `npm run db:generate`.
5. **Uji.** Tambahkan tes untuk aturan baru di `lib/*.test.mjs`; yang butuh database memakai `siapkanDb()` dari `lib/uji/db.mjs`. Jalankan `npm run lint`, `npm test`, dan `npm run build`; semuanya harus lolos.
6. **Perbarui dokumentasi.** Endpoint baru masuk ke tabel di `README.md`. Tugas yang selesai dicentang di checklist "Pembagian Tugas" di `README.md`, beserta angkanya. Perbarui daftar selisih di atas bila ada yang selesai.
7. **Commit dan PR.**
   - Kerjakan di branch anggota (`dev-sultan`, `dev-joan`, `dev-rifki`) atau branch fitur dari situ, lalu PR ke `main`. Jangan push langsung ke `main` dan jangan force push tanpa izin eksplisit.
   - Format Conventional Commits dengan kode SKPL: `feat(catatan): unggah berkas maks. 10 MB (SKPL-F-06, AB-03)`.
   - Jangan menambahkan trailer `Co-Authored-By` atau tautan sesi AI di pesan commit maupun deskripsi PR.
   - Deskripsi PR memuat: kode SKPL yang dikerjakan, ringkasan perubahan, dan cara mengujinya.

## Definisi selesai

Sebuah kebutuhan dianggap selesai bila semua kriteria di SKPL untuk kode itu terpenuhi, aturan bisnis terkait ditegakkan di server, `lint`/`test`/`build` lolos, dan bisa diuji di layar 360–1920 px. Bug kritis (fungsi M tidak bisa dipakai, data pribadi bocor, non-admin mendapat akses admin) harus diperbaiki sebelum apa pun.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
