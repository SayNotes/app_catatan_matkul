// FILE HASIL GENERATE dari scripts/data/mata-kuliah-fki-ums.csv. Jangan diedit manual:
// ubah CSV atau scripts/impor-matkul.py, lalu jalankan `python3 scripts/impor-matkul.py`.
import type { MataKuliah } from "./data";

export const PRODI = [
  {
    "nama": "Teknik Informatika",
    "singkat": "TI"
  },
  {
    "nama": "Sistem Informasi",
    "singkat": "SI"
  },
  {
    "nama": "Kecerdasan Buatan",
    "singkat": "AI"
  },
  {
    "nama": "Ilmu Komunikasi",
    "singkat": "Ilkom"
  }
] as const;

export const PRODI_MKU = "Umum (MKU)";

export const MATKUL_FKI: MataKuliah[] = [
  {
    "slug": "agama",
    "kode": "MKU101",
    "nama": "Agama",
    "semester": 1,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "teal",
    "ikon": "book"
  },
  {
    "slug": "english-for-academic-purpose",
    "kode": "MKU102",
    "nama": "English for Academic Purpose",
    "semester": 1,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "amber",
    "ikon": "book"
  },
  {
    "slug": "kepemimpinan-dan-komunikasi-interpersonal",
    "kode": "MKU103",
    "nama": "Kepemimpinan dan Komunikasi Interpersonal",
    "semester": 1,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, dan AI.",
    "warna": "rose",
    "ikon": "book"
  },
  {
    "slug": "ibadah-dan-muamalah",
    "kode": "MKU201",
    "nama": "Ibadah dan Muamalah",
    "semester": 2,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "blue",
    "ikon": "book"
  },
  {
    "slug": "standardized-test-preparation",
    "kode": "MKU202",
    "nama": "Standardized Test Preparation",
    "semester": 2,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "violet",
    "ikon": "book"
  },
  {
    "slug": "islam-dan-ipteks",
    "kode": "MKU301",
    "nama": "Islam dan IPTEKS",
    "semester": 3,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "coral",
    "ikon": "book"
  },
  {
    "slug": "pancasila",
    "kode": "MKU302",
    "nama": "Pancasila",
    "semester": 3,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "teal",
    "ikon": "book"
  },
  {
    "slug": "bahasa-indonesia",
    "kode": "MKU401",
    "nama": "Bahasa Indonesia",
    "semester": 4,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "amber",
    "ikon": "book"
  },
  {
    "slug": "kemuhammadiyahan",
    "kode": "MKU402",
    "nama": "Kemuhammadiyahan",
    "semester": 4,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "rose",
    "ikon": "book"
  },
  {
    "slug": "informatika-sosial",
    "kode": "MKU501",
    "nama": "Informatika Sosial",
    "semester": 5,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "blue",
    "ikon": "book"
  },
  {
    "slug": "kewarganegaraan",
    "kode": "MKU601",
    "nama": "Kewarganegaraan",
    "semester": 6,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "violet",
    "ikon": "book"
  },
  {
    "slug": "keterampilan-berkehidupan",
    "kode": "MKU701",
    "nama": "Keterampilan Berkehidupan",
    "semester": 7,
    "sks": 2,
    "dosen": "",
    "prodi": "Umum (MKU)",
    "deskripsi": "Mata kuliah umum, diambil di prodi TI, SI, AI, dan Ilkom.",
    "warna": "coral",
    "ikon": "book"
  },
  {
    "slug": "algoritma-dan-pemrograman",
    "kode": "TI101",
    "nama": "Algoritma dan Pemrograman",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 1, Teknik Informatika. Teori dan praktikum.",
    "warna": "teal",
    "ikon": "tree"
  },
  {
    "slug": "kalkulus-ti",
    "kode": "TI102",
    "nama": "Kalkulus",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 1, Teknik Informatika.",
    "warna": "amber",
    "ikon": "math"
  },
  {
    "slug": "pemrograman-visual",
    "kode": "TI103",
    "nama": "Pemrograman Visual",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 1, Teknik Informatika.",
    "warna": "rose",
    "ikon": "code"
  },
  {
    "slug": "logika-dan-himpunan-ti",
    "kode": "TI104",
    "nama": "Logika dan Himpunan",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 1, Teknik Informatika.",
    "warna": "blue",
    "ikon": "math"
  },
  {
    "slug": "sistem-dan-teknologi-informasi",
    "kode": "TI201",
    "nama": "Sistem dan Teknologi Informasi",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 2, Teknik Informatika.",
    "warna": "violet",
    "ikon": "cpu"
  },
  {
    "slug": "sistem-digital",
    "kode": "TI202",
    "nama": "Sistem Digital",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 2, Teknik Informatika. Teori dan praktikum.",
    "warna": "coral",
    "ikon": "cpu"
  },
  {
    "slug": "matematika-diskrit-ti",
    "kode": "TI203",
    "nama": "Matematika Diskrit",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 2, Teknik Informatika.",
    "warna": "teal",
    "ikon": "math"
  },
  {
    "slug": "aljabar-linear-dan-matriks-ti",
    "kode": "TI204",
    "nama": "Aljabar Linear dan Matriks",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 2, Teknik Informatika.",
    "warna": "amber",
    "ikon": "math"
  },
  {
    "slug": "sistem-basis-data-ti",
    "kode": "TI205",
    "nama": "Sistem Basis Data",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 2, Teknik Informatika. Teori dan praktikum.",
    "warna": "rose",
    "ikon": "database"
  },
  {
    "slug": "sistem-operasi-ti",
    "kode": "TI301",
    "nama": "Sistem Operasi",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 3, Teknik Informatika. Teori dan praktikum.",
    "warna": "blue",
    "ikon": "cpu"
  },
  {
    "slug": "metode-numerik",
    "kode": "TI302",
    "nama": "Metode Numerik",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 3, Teknik Informatika.",
    "warna": "violet",
    "ikon": "math"
  },
  {
    "slug": "pemrograman-berorientasi-objek-ti",
    "kode": "TI303",
    "nama": "Pemrograman Berorientasi Objek",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 3, Teknik Informatika. Teori dan praktikum.",
    "warna": "coral",
    "ikon": "code"
  },
  {
    "slug": "teori-bahasa-dan-automata",
    "kode": "TI304",
    "nama": "Teori Bahasa dan Automata",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 3, Teknik Informatika.",
    "warna": "teal",
    "ikon": "math"
  },
  {
    "slug": "komunikasi-data",
    "kode": "TI305",
    "nama": "Komunikasi Data",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 3, Teknik Informatika.",
    "warna": "amber",
    "ikon": "network"
  },
  {
    "slug": "algoritma-dan-struktur-data-ti",
    "kode": "TI401",
    "nama": "Algoritma dan Struktur Data",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 4, Teknik Informatika. Teori dan praktikum.",
    "warna": "rose",
    "ikon": "tree"
  },
  {
    "slug": "pemrograman-web-ti",
    "kode": "TI402",
    "nama": "Pemrograman Web",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 4, Teknik Informatika. Teori dan praktikum.",
    "warna": "blue",
    "ikon": "code"
  },
  {
    "slug": "jaringan-komputer",
    "kode": "TI403",
    "nama": "Jaringan Komputer",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 4, Teknik Informatika. Teori dan praktikum.",
    "warna": "violet",
    "ikon": "network"
  },
  {
    "slug": "rekayasa-perangkat-lunak-ti",
    "kode": "TI404",
    "nama": "Rekayasa Perangkat Lunak",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 4, Teknik Informatika.",
    "warna": "coral",
    "ikon": "code"
  },
  {
    "slug": "organisasi-dan-arsitektur-komputer",
    "kode": "TI405",
    "nama": "Organisasi dan Arsitektur Komputer",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 4, Teknik Informatika.",
    "warna": "teal",
    "ikon": "cpu"
  },
  {
    "slug": "pemrograman-web-berbasis-framework",
    "kode": "TI501",
    "nama": "Pemrograman Web Berbasis Framework",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "amber",
    "ikon": "code"
  },
  {
    "slug": "infrastruktur-dan-platform-sains-data",
    "kode": "TI502",
    "nama": "Infrastruktur dan Platform Sains Data",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "rose",
    "ikon": "database"
  },
  {
    "slug": "probabilitas-dan-statistik",
    "kode": "TI503",
    "nama": "Probabilitas dan Statistik",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "blue",
    "ikon": "math"
  },
  {
    "slug": "metodologi-penelitian-dan-publikasi-ilmiah-ti",
    "kode": "TI504",
    "nama": "Metodologi Penelitian dan Publikasi Ilmiah",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "violet",
    "ikon": "chart"
  },
  {
    "slug": "manajemen-proyek-perangkat-lunak",
    "kode": "TI505",
    "nama": "Manajemen Proyek Perangkat Lunak",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "coral",
    "ikon": "code"
  },
  {
    "slug": "data-warehousing-dan-data-mining",
    "kode": "TI506",
    "nama": "Data Warehousing dan Data Mining",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika. Teori dan praktikum.",
    "warna": "teal",
    "ikon": "database"
  },
  {
    "slug": "analisis-dan-perancangan-sistem",
    "kode": "TI507",
    "nama": "Analisis dan Perancangan Sistem",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "amber",
    "ikon": "chart"
  },
  {
    "slug": "administrasi-jaringan-komputer",
    "kode": "TI508",
    "nama": "Administrasi Jaringan Komputer",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "rose",
    "ikon": "network"
  },
  {
    "slug": "cloud-computing",
    "kode": "TI509",
    "nama": "Cloud Computing",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "blue",
    "ikon": "network"
  },
  {
    "slug": "internet-of-things-iot",
    "kode": "TI510",
    "nama": "Internet of Things (IoT)",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika. Teori dan praktikum.",
    "warna": "violet",
    "ikon": "network"
  },
  {
    "slug": "kecerdasan-buatan",
    "kode": "TI511",
    "nama": "Kecerdasan Buatan",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "coral",
    "ikon": "brain"
  },
  {
    "slug": "animasi-komputer",
    "kode": "TI512",
    "nama": "Animasi Komputer",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "teal",
    "ikon": "cursor"
  },
  {
    "slug": "virtual-world",
    "kode": "TI513",
    "nama": "Virtual World",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 5, Teknik Informatika.",
    "warna": "amber",
    "ikon": "cursor"
  },
  {
    "slug": "praktek-kerja-nyata-pkn",
    "kode": "TI601",
    "nama": "Praktek Kerja Nyata (PKN)",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 6, Teknik Informatika.",
    "warna": "rose",
    "ikon": "book"
  },
  {
    "slug": "pemrograman-perangkat-mobile",
    "kode": "TI602",
    "nama": "Pemrograman Perangkat Mobile",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 6, Teknik Informatika.",
    "warna": "blue",
    "ikon": "code"
  },
  {
    "slug": "sistem-multimedia",
    "kode": "TI603",
    "nama": "Sistem Multimedia",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 6, Teknik Informatika.",
    "warna": "violet",
    "ikon": "cursor"
  },
  {
    "slug": "capstone-project",
    "kode": "TI604",
    "nama": "Capstone Project",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 6, Teknik Informatika.",
    "warna": "coral",
    "ikon": "code"
  },
  {
    "slug": "audit-dan-tata-kelola-teknologi-informasi",
    "kode": "TI605",
    "nama": "Audit dan Tata Kelola Teknologi Informasi",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 6, Teknik Informatika.",
    "warna": "teal",
    "ikon": "cpu"
  },
  {
    "slug": "pengujian-perangkat-lunak",
    "kode": "TI606",
    "nama": "Pengujian Perangkat Lunak",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 6, Teknik Informatika.",
    "warna": "amber",
    "ikon": "code"
  },
  {
    "slug": "keamanan-jaringan-komputer",
    "kode": "TI607",
    "nama": "Keamanan Jaringan Komputer",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 6, Teknik Informatika. Teori dan praktikum.",
    "warna": "rose",
    "ikon": "network"
  },
  {
    "slug": "perancangan-sistem-jaringan-komputer",
    "kode": "TI608",
    "nama": "Perancangan Sistem Jaringan Komputer",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 6, Teknik Informatika. Teori dan praktikum.",
    "warna": "blue",
    "ikon": "network"
  },
  {
    "slug": "pemrograman-game",
    "kode": "TI609",
    "nama": "Pemrograman Game",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 6, Teknik Informatika. Teori dan praktikum.",
    "warna": "violet",
    "ikon": "code"
  },
  {
    "slug": "machine-learning",
    "kode": "TI610",
    "nama": "Machine Learning",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 6, Teknik Informatika.",
    "warna": "coral",
    "ikon": "brain"
  },
  {
    "slug": "interaksi-manusia-dan-komputer-ti",
    "kode": "TI701",
    "nama": "Interaksi Manusia dan Komputer",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 7, Teknik Informatika.",
    "warna": "teal",
    "ikon": "cursor"
  },
  {
    "slug": "etika-dan-hukum-profesi",
    "kode": "TI702",
    "nama": "Etika & Hukum Profesi",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 7, Teknik Informatika.",
    "warna": "amber",
    "ikon": "book"
  },
  {
    "slug": "technopreneurship-ti",
    "kode": "TI703",
    "nama": "Technopreneurship",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 7, Teknik Informatika.",
    "warna": "rose",
    "ikon": "chart"
  },
  {
    "slug": "skripsi-ti",
    "kode": "TI801",
    "nama": "Skripsi",
    "semester": 8,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah wajib semester 8, Teknik Informatika.",
    "warna": "blue",
    "ikon": "book"
  },
  {
    "slug": "perancangan-content-management-systems-cms",
    "kode": "TIP001",
    "nama": "Perancangan Content Management Systems (CMS)",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah pilihan Teknik Informatika.",
    "warna": "violet",
    "ikon": "code"
  },
  {
    "slug": "komputer-grafik",
    "kode": "TIP002",
    "nama": "Komputer Grafik",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah pilihan Teknik Informatika.",
    "warna": "coral",
    "ikon": "cursor"
  },
  {
    "slug": "kriptologi",
    "kode": "TIP003",
    "nama": "Kriptologi",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah pilihan Teknik Informatika.",
    "warna": "teal",
    "ikon": "network"
  },
  {
    "slug": "sistem-pendukung-keputusan-ti",
    "kode": "TIP004",
    "nama": "Sistem Pendukung Keputusan",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah pilihan Teknik Informatika.",
    "warna": "amber",
    "ikon": "chart"
  },
  {
    "slug": "sistem-pakar",
    "kode": "TIP005",
    "nama": "Sistem Pakar",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah pilihan Teknik Informatika.",
    "warna": "rose",
    "ikon": "brain"
  },
  {
    "slug": "pengolahan-citra",
    "kode": "TIP006",
    "nama": "Pengolahan Citra",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah pilihan Teknik Informatika.",
    "warna": "blue",
    "ikon": "brain"
  },
  {
    "slug": "pemrosesan-bahasa-alami",
    "kode": "TIP007",
    "nama": "Pemrosesan Bahasa Alami",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Teknik Informatika",
    "deskripsi": "Mata kuliah pilihan Teknik Informatika.",
    "warna": "violet",
    "ikon": "brain"
  },
  {
    "slug": "konsep-sistem-informasi",
    "kode": "SIF3251301",
    "nama": "Konsep Sistem Informasi",
    "semester": 1,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 1, Sistem Informasi.",
    "warna": "coral",
    "ikon": "cpu"
  },
  {
    "slug": "pengantar-teknologi-informasi",
    "kode": "SIF3251302",
    "nama": "Pengantar Teknologi Informasi",
    "semester": 1,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 1, Sistem Informasi.",
    "warna": "teal",
    "ikon": "cpu"
  },
  {
    "slug": "dasar-pemrograman",
    "kode": "SIF3251303",
    "nama": "Dasar Pemrograman",
    "semester": 1,
    "sks": 4,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 1, Sistem Informasi. Teori dan praktikum.",
    "warna": "amber",
    "ikon": "code"
  },
  {
    "slug": "kalkulus-si",
    "kode": "SIF3251305",
    "nama": "Kalkulus",
    "semester": 1,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 1, Sistem Informasi.",
    "warna": "rose",
    "ikon": "math"
  },
  {
    "slug": "sistem-basis-data-si",
    "kode": "SIF3251309",
    "nama": "Sistem Basis Data",
    "semester": 2,
    "sks": 4,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 2, Sistem Informasi. Teori dan praktikum.",
    "warna": "blue",
    "ikon": "database"
  },
  {
    "slug": "sistem-operasi-si",
    "kode": "SIF3251311",
    "nama": "Sistem Operasi",
    "semester": 2,
    "sks": 4,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 2, Sistem Informasi. Teori dan praktikum.",
    "warna": "violet",
    "ikon": "cpu"
  },
  {
    "slug": "statistika-dan-probabilitas-si",
    "kode": "SIF3251313",
    "nama": "Statistika dan Probabilitas",
    "semester": 2,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 2, Sistem Informasi.",
    "warna": "coral",
    "ikon": "math"
  },
  {
    "slug": "manajemen-organisasi",
    "kode": "SIF3251316",
    "nama": "Manajemen Organisasi",
    "semester": 2,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 2, Sistem Informasi.",
    "warna": "teal",
    "ikon": "chart"
  },
  {
    "slug": "manajemen-proses-bisnis",
    "kode": "SIF3251318",
    "nama": "Manajemen Proses Bisnis",
    "semester": 3,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 3, Sistem Informasi.",
    "warna": "amber",
    "ikon": "chart"
  },
  {
    "slug": "pemrograman-berorientasi-objek-si",
    "kode": "SIF3251319",
    "nama": "Pemrograman Berorientasi Objek",
    "semester": 3,
    "sks": 4,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 3, Sistem Informasi. Teori dan praktikum.",
    "warna": "rose",
    "ikon": "code"
  },
  {
    "slug": "matematika-diskrit-si",
    "kode": "SIF3251322",
    "nama": "Matematika Diskrit",
    "semester": 3,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 3, Sistem Informasi.",
    "warna": "blue",
    "ikon": "math"
  },
  {
    "slug": "manajemen-jaringan-komputer",
    "kode": "SIF3251324",
    "nama": "Manajemen Jaringan Komputer",
    "semester": 3,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 3, Sistem Informasi.",
    "warna": "violet",
    "ikon": "network"
  },
  {
    "slug": "manajemen-basis-data",
    "kode": "SIF3251325",
    "nama": "Manajemen Basis Data",
    "semester": 3,
    "sks": 4,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 3, Sistem Informasi. Teori dan praktikum.",
    "warna": "coral",
    "ikon": "database"
  },
  {
    "slug": "etika-profesi-dan-profesional",
    "kode": "SIF3251227",
    "nama": "Etika Profesi dan Profesional",
    "semester": 4,
    "sks": 2,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 4, Sistem Informasi.",
    "warna": "teal",
    "ikon": "book"
  },
  {
    "slug": "strategi-bisnis-digital",
    "kode": "SIF3251328",
    "nama": "Strategi Bisnis Digital",
    "semester": 4,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 4, Sistem Informasi.",
    "warna": "amber",
    "ikon": "chart"
  },
  {
    "slug": "analisis-dan-perancangan-sistem-informasi",
    "kode": "SIF3251330",
    "nama": "Analisis dan Perancangan Sistem Informasi",
    "semester": 4,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 4, Sistem Informasi.",
    "warna": "rose",
    "ikon": "cpu"
  },
  {
    "slug": "analisis-bisnis",
    "kode": "SIF3251331",
    "nama": "Analisis Bisnis",
    "semester": 4,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 4, Sistem Informasi.",
    "warna": "blue",
    "ikon": "chart"
  },
  {
    "slug": "algoritma-dan-struktur-data-si",
    "kode": "SIF3251332",
    "nama": "Algoritma dan Struktur Data",
    "semester": 4,
    "sks": 4,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 4, Sistem Informasi. Teori dan praktikum.",
    "warna": "violet",
    "ikon": "tree"
  },
  {
    "slug": "pemrograman-web-si",
    "kode": "SIF3251334",
    "nama": "Pemrograman Web",
    "semester": 4,
    "sks": 4,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 4, Sistem Informasi. Teori dan praktikum.",
    "warna": "coral",
    "ikon": "code"
  },
  {
    "slug": "manajemen-proyek-sistem-informasi",
    "kode": "SIF3251336",
    "nama": "Manajemen Proyek Sistem Informasi",
    "semester": 5,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 5, Sistem Informasi.",
    "warna": "teal",
    "ikon": "cpu"
  },
  {
    "slug": "sistem-enterprise",
    "kode": "SIF3251337",
    "nama": "Sistem Enterprise",
    "semester": 5,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 5, Sistem Informasi.",
    "warna": "amber",
    "ikon": "cpu"
  },
  {
    "slug": "transformasi-digital",
    "kode": "SIF3251238",
    "nama": "Transformasi Digital",
    "semester": 5,
    "sks": 2,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 5, Sistem Informasi.",
    "warna": "rose",
    "ikon": "chart"
  },
  {
    "slug": "interaksi-manusia-dan-komputer-si",
    "kode": "SIF3251340",
    "nama": "Interaksi Manusia dan Komputer",
    "semester": 5,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 5, Sistem Informasi.",
    "warna": "blue",
    "ikon": "cursor"
  },
  {
    "slug": "manajemen-hubungan-pelanggan",
    "kode": "SIF3251342",
    "nama": "Manajemen Hubungan Pelanggan",
    "semester": 5,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 5, Sistem Informasi.",
    "warna": "violet",
    "ikon": "chart"
  },
  {
    "slug": "mobile-apps",
    "kode": "SIF3251343",
    "nama": "Mobile Apps",
    "semester": 5,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 5, Sistem Informasi.",
    "warna": "coral",
    "ikon": "code"
  },
  {
    "slug": "keamanan-sistem-informasi",
    "kode": "SIF3251244",
    "nama": "Keamanan Sistem Informasi",
    "semester": 6,
    "sks": 2,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 6, Sistem Informasi.",
    "warna": "teal",
    "ikon": "network"
  },
  {
    "slug": "kerja-praktek",
    "kode": "SIF3251245",
    "nama": "Kerja Praktek",
    "semester": 6,
    "sks": 2,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 6, Sistem Informasi.",
    "warna": "amber",
    "ikon": "book"
  },
  {
    "slug": "metodologi-penelitian-dan-publikasi-ilmiah-si",
    "kode": "SIF3251346",
    "nama": "Metodologi Penelitian dan Publikasi Ilmiah",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 6, Sistem Informasi.",
    "warna": "rose",
    "ikon": "chart"
  },
  {
    "slug": "capstone-i",
    "kode": "SIF3251347",
    "nama": "Capstone I",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 6, Sistem Informasi.",
    "warna": "blue",
    "ikon": "code"
  },
  {
    "slug": "capstone-ii",
    "kode": "SIF3251348",
    "nama": "Capstone II",
    "semester": 7,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 7, Sistem Informasi.",
    "warna": "violet",
    "ikon": "code"
  },
  {
    "slug": "skripsi-si",
    "kode": "SIF3251650",
    "nama": "Skripsi",
    "semester": 8,
    "sks": 6,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah wajib semester 8, Sistem Informasi.",
    "warna": "coral",
    "ikon": "book"
  },
  {
    "slug": "audit-dan-tata-kelola-si",
    "kode": "SIF3251351",
    "nama": "Audit dan Tata Kelola SI",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah pilihan Sistem Informasi.",
    "warna": "teal",
    "ikon": "chart"
  },
  {
    "slug": "manajemen-kualitas-si",
    "kode": "SIF3251352",
    "nama": "Manajemen Kualitas SI",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah pilihan Sistem Informasi.",
    "warna": "amber",
    "ikon": "chart"
  },
  {
    "slug": "sistem-informasi-medis",
    "kode": "SIF3251353",
    "nama": "Sistem Informasi Medis",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah pilihan Sistem Informasi.",
    "warna": "rose",
    "ikon": "cpu"
  },
  {
    "slug": "sistem-pendukung-keputusan-si",
    "kode": "SIF3251354",
    "nama": "Sistem Pendukung Keputusan",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah pilihan Sistem Informasi.",
    "warna": "blue",
    "ikon": "chart"
  },
  {
    "slug": "kecerdasan-bisnis-si",
    "kode": "SIF3251355",
    "nama": "Kecerdasan Bisnis",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah pilihan Sistem Informasi.",
    "warna": "violet",
    "ikon": "chart"
  },
  {
    "slug": "teknologi-big-data-si",
    "kode": "SIF3251356",
    "nama": "Teknologi Big Data",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah pilihan Sistem Informasi.",
    "warna": "coral",
    "ikon": "database"
  },
  {
    "slug": "sains-data-si",
    "kode": "SIF3251357",
    "nama": "Sains Data",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah pilihan Sistem Informasi.",
    "warna": "teal",
    "ikon": "database"
  },
  {
    "slug": "sistem-rekomendasi-si",
    "kode": "SIF3251358",
    "nama": "Sistem Rekomendasi",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah pilihan Sistem Informasi.",
    "warna": "amber",
    "ikon": "brain"
  },
  {
    "slug": "manajemen-kepemimpinan-proyek-sistem-informasi",
    "kode": "SIF3251359",
    "nama": "Manajemen Kepemimpinan Proyek Sistem Informasi",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Sistem Informasi",
    "deskripsi": "Mata kuliah pilihan Sistem Informasi.",
    "warna": "rose",
    "ikon": "cpu"
  },
  {
    "slug": "logika-dan-himpunan-ai",
    "kode": "AI101",
    "nama": "Logika dan Himpunan",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 1, Kecerdasan Buatan.",
    "warna": "blue",
    "ikon": "math"
  },
  {
    "slug": "konsep-kecerdasan-artifisial",
    "kode": "AIF3261302",
    "nama": "Konsep Kecerdasan Artifisial",
    "semester": 1,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 1, Kecerdasan Buatan.",
    "warna": "violet",
    "ikon": "brain"
  },
  {
    "slug": "pemrograman-dasar",
    "kode": "AI102",
    "nama": "Pemrograman Dasar",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 1, Kecerdasan Buatan. Teori dan praktikum.",
    "warna": "coral",
    "ikon": "code"
  },
  {
    "slug": "kalkulus-ai",
    "kode": "AI103",
    "nama": "Kalkulus",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 1, Kecerdasan Buatan.",
    "warna": "teal",
    "ikon": "math"
  },
  {
    "slug": "literasi-digital",
    "kode": "AIF1261209",
    "nama": "Literasi Digital",
    "semester": 2,
    "sks": 2,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 2, Kecerdasan Buatan.",
    "warna": "amber",
    "ikon": "book"
  },
  {
    "slug": "aljabar-linear-dan-matriks-ai",
    "kode": "AI201",
    "nama": "Aljabar Linear dan Matriks",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 2, Kecerdasan Buatan.",
    "warna": "rose",
    "ikon": "math"
  },
  {
    "slug": "struktur-data",
    "kode": "AIF3261311",
    "nama": "Struktur Data",
    "semester": 2,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 2, Kecerdasan Buatan. Teori dan praktikum.",
    "warna": "blue",
    "ikon": "tree"
  },
  {
    "slug": "statistika-dan-probabilitas-ai",
    "kode": "AI202",
    "nama": "Statistika dan Probabilitas",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 2, Kecerdasan Buatan.",
    "warna": "violet",
    "ikon": "math"
  },
  {
    "slug": "basis-data",
    "kode": "AI203",
    "nama": "Basis Data",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 2, Kecerdasan Buatan. Teori dan praktikum.",
    "warna": "coral",
    "ikon": "database"
  },
  {
    "slug": "matematika-diskrit-ai",
    "kode": "AI301",
    "nama": "Matematika Diskrit",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 3, Kecerdasan Buatan.",
    "warna": "teal",
    "ikon": "math"
  },
  {
    "slug": "rekayasa-perangkat-lunak-ai",
    "kode": "AI302",
    "nama": "Rekayasa Perangkat Lunak",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 3, Kecerdasan Buatan.",
    "warna": "amber",
    "ikon": "code"
  },
  {
    "slug": "pembelajaran-mesin",
    "kode": "AIF3261320",
    "nama": "Pembelajaran Mesin",
    "semester": 3,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 3, Kecerdasan Buatan. Teori dan praktikum.",
    "warna": "rose",
    "ikon": "brain"
  },
  {
    "slug": "pemrograman-berorientasi-objek-ai",
    "kode": "AI303",
    "nama": "Pemrograman Berorientasi Objek",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 3, Kecerdasan Buatan. Teori dan praktikum.",
    "warna": "blue",
    "ikon": "code"
  },
  {
    "slug": "sistem-digital-terapan",
    "kode": "AI304",
    "nama": "Sistem Digital Terapan",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 3, Kecerdasan Buatan.",
    "warna": "violet",
    "ikon": "cpu"
  },
  {
    "slug": "internet-of-things",
    "kode": "AIF3261328",
    "nama": "Internet of Things",
    "semester": 4,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 4, Kecerdasan Buatan.",
    "warna": "coral",
    "ikon": "network"
  },
  {
    "slug": "pemrosesan-bahasa-natural",
    "kode": "AIF3261329",
    "nama": "Pemrosesan Bahasa Natural",
    "semester": 4,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 4, Kecerdasan Buatan.",
    "warna": "teal",
    "ikon": "brain"
  },
  {
    "slug": "agen-kecerdasan-buatan",
    "kode": "AIF3261330",
    "nama": "Agen Kecerdasan Buatan",
    "semester": 4,
    "sks": 4,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 4, Kecerdasan Buatan. Teori dan praktikum.",
    "warna": "amber",
    "ikon": "brain"
  },
  {
    "slug": "pembelajaran-mendalam",
    "kode": "AIF3261332",
    "nama": "Pembelajaran Mendalam",
    "semester": 4,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 4, Kecerdasan Buatan.",
    "warna": "rose",
    "ikon": "brain"
  },
  {
    "slug": "visi-komputer",
    "kode": "AIF3261334",
    "nama": "Visi Komputer",
    "semester": 4,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 4, Kecerdasan Buatan.",
    "warna": "blue",
    "ikon": "brain"
  },
  {
    "slug": "gim-cerdas",
    "kode": "AIF3261335",
    "nama": "Gim Cerdas",
    "semester": 5,
    "sks": 4,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 5, Kecerdasan Buatan. Teori dan praktikum.",
    "warna": "violet",
    "ikon": "brain"
  },
  {
    "slug": "generative-ai-advanced-deep-learning",
    "kode": "AIF3261337",
    "nama": "Generative AI (Advanced Deep Learning)",
    "semester": 5,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 5, Kecerdasan Buatan.",
    "warna": "coral",
    "ikon": "brain"
  },
  {
    "slug": "etika-dalam-kecerdasan-buatan",
    "kode": "AIF3261338",
    "nama": "Etika dalam Kecerdasan Buatan",
    "semester": 5,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 5, Kecerdasan Buatan.",
    "warna": "teal",
    "ikon": "brain"
  },
  {
    "slug": "web-intelligence",
    "kode": "AIF3261340",
    "nama": "Web Intelligence",
    "semester": 5,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 5, Kecerdasan Buatan.",
    "warna": "amber",
    "ikon": "brain"
  },
  {
    "slug": "otomasi-kecerdasan-buatan",
    "kode": "AIF3261341",
    "nama": "Otomasi Kecerdasan Buatan",
    "semester": 5,
    "sks": 4,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 5, Kecerdasan Buatan. Teori dan praktikum.",
    "warna": "rose",
    "ikon": "brain"
  },
  {
    "slug": "analisis-dan-perancangan-sistem-cerdas",
    "kode": "AIF3261343",
    "nama": "Analisis dan Perancangan Sistem Cerdas",
    "semester": 5,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 5, Kecerdasan Buatan.",
    "warna": "blue",
    "ikon": "brain"
  },
  {
    "slug": "proyek-kecerdasan-artifisial-1",
    "kode": "AIF3261344",
    "nama": "Proyek Kecerdasan Artifisial 1",
    "semester": 6,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 6, Kecerdasan Buatan.",
    "warna": "violet",
    "ikon": "brain"
  },
  {
    "slug": "interaksi-manusia-dan-komputer-ai",
    "kode": "AI601",
    "nama": "Interaksi Manusia dan Komputer",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 6, Kecerdasan Buatan.",
    "warna": "coral",
    "ikon": "cursor"
  },
  {
    "slug": "sains-data-ai",
    "kode": "AI602",
    "nama": "Sains Data",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 6, Kecerdasan Buatan.",
    "warna": "teal",
    "ikon": "database"
  },
  {
    "slug": "kapita-selekta",
    "kode": "AI603",
    "nama": "Kapita Selekta",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 6, Kecerdasan Buatan.",
    "warna": "amber",
    "ikon": "book"
  },
  {
    "slug": "metodologi-penelitian-dan-publikasi-ilmiah-ai",
    "kode": "AI604",
    "nama": "Metodologi Penelitian dan Publikasi Ilmiah",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 6, Kecerdasan Buatan.",
    "warna": "rose",
    "ikon": "chart"
  },
  {
    "slug": "praktik-kerja-nyata-magang",
    "kode": "AI605",
    "nama": "Praktik Kerja Nyata (Magang)",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 6, Kecerdasan Buatan.",
    "warna": "blue",
    "ikon": "book"
  },
  {
    "slug": "proyek-kecerdasan-artifisial-2",
    "kode": "AIF3261351",
    "nama": "Proyek Kecerdasan Artifisial 2",
    "semester": 7,
    "sks": 3,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 7, Kecerdasan Buatan.",
    "warna": "violet",
    "ikon": "brain"
  },
  {
    "slug": "kecerdasan-buatan-untuk-kebaikan-sosial",
    "kode": "AI701",
    "nama": "Kecerdasan Buatan untuk Kebaikan Sosial",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 7, Kecerdasan Buatan.",
    "warna": "coral",
    "ikon": "brain"
  },
  {
    "slug": "technopreneurship-ai",
    "kode": "AI702",
    "nama": "Technopreneurship",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 7, Kecerdasan Buatan.",
    "warna": "teal",
    "ikon": "chart"
  },
  {
    "slug": "tugas-akhir-skripsi",
    "kode": "AI801",
    "nama": "Tugas Akhir / Skripsi",
    "semester": 8,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah wajib semester 8, Kecerdasan Buatan.",
    "warna": "amber",
    "ikon": "book"
  },
  {
    "slug": "kecerdasan-buatan-untuk-kesehatan",
    "kode": "AIP001",
    "nama": "Kecerdasan Buatan untuk Kesehatan",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah pilihan Kecerdasan Buatan.",
    "warna": "rose",
    "ikon": "brain"
  },
  {
    "slug": "kecerdasan-buatan-untuk-pendidikan",
    "kode": "AIP002",
    "nama": "Kecerdasan Buatan untuk Pendidikan",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah pilihan Kecerdasan Buatan.",
    "warna": "blue",
    "ikon": "brain"
  },
  {
    "slug": "kecerdasan-buatan-untuk-ekonomi-hijau",
    "kode": "AIP003",
    "nama": "Kecerdasan Buatan untuk Ekonomi Hijau",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah pilihan Kecerdasan Buatan.",
    "warna": "violet",
    "ikon": "brain"
  },
  {
    "slug": "kecerdasan-buatan-untuk-rekayasa-perangkat-lunak",
    "kode": "AIP004",
    "nama": "Kecerdasan Buatan untuk Rekayasa Perangkat Lunak",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah pilihan Kecerdasan Buatan.",
    "warna": "coral",
    "ikon": "brain"
  },
  {
    "slug": "sistem-rekomendasi-ai",
    "kode": "AIP005",
    "nama": "Sistem Rekomendasi",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah pilihan Kecerdasan Buatan.",
    "warna": "teal",
    "ikon": "brain"
  },
  {
    "slug": "kecerdasan-bisnis-ai",
    "kode": "AIP006",
    "nama": "Kecerdasan Bisnis",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah pilihan Kecerdasan Buatan.",
    "warna": "amber",
    "ikon": "chart"
  },
  {
    "slug": "teknologi-big-data-ai",
    "kode": "AIP007",
    "nama": "Teknologi Big Data",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah pilihan Kecerdasan Buatan.",
    "warna": "rose",
    "ikon": "database"
  },
  {
    "slug": "teknologi-blockchain",
    "kode": "AIP008",
    "nama": "Teknologi Blockchain",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah pilihan Kecerdasan Buatan.",
    "warna": "blue",
    "ikon": "network"
  },
  {
    "slug": "ilmu-komputasi-sosial",
    "kode": "AIP009",
    "nama": "Ilmu Komputasi Sosial",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Kecerdasan Buatan",
    "deskripsi": "Mata kuliah pilihan Kecerdasan Buatan.",
    "warna": "violet",
    "ikon": "cpu"
  },
  {
    "slug": "pengantar-ilmu-komunikasi",
    "kode": "KOM101",
    "nama": "Pengantar Ilmu Komunikasi",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 1, Ilmu Komunikasi.",
    "warna": "coral",
    "ikon": "chat"
  },
  {
    "slug": "pengantar-public-relations-pr",
    "kode": "KOM102",
    "nama": "Pengantar Public Relations (PR)",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 1, Ilmu Komunikasi.",
    "warna": "teal",
    "ikon": "chat"
  },
  {
    "slug": "pengantar-penyiaran",
    "kode": "KOM103",
    "nama": "Pengantar Penyiaran",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 1, Ilmu Komunikasi.",
    "warna": "amber",
    "ikon": "camera"
  },
  {
    "slug": "perkembangan-teknologi-komunikasi",
    "kode": "KOM104",
    "nama": "Perkembangan Teknologi Komunikasi",
    "semester": 1,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 1, Ilmu Komunikasi.",
    "warna": "rose",
    "ikon": "chat"
  },
  {
    "slug": "teori-komunikasi",
    "kode": "KOM201",
    "nama": "Teori Komunikasi",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 2, Ilmu Komunikasi.",
    "warna": "blue",
    "ikon": "chat"
  },
  {
    "slug": "filsafat-komunikasi",
    "kode": "KOM202",
    "nama": "Filsafat Komunikasi",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 2, Ilmu Komunikasi.",
    "warna": "violet",
    "ikon": "chat"
  },
  {
    "slug": "komunikasi-massa",
    "kode": "KOM203",
    "nama": "Komunikasi Massa",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 2, Ilmu Komunikasi.",
    "warna": "coral",
    "ikon": "chat"
  },
  {
    "slug": "jurnalistik",
    "kode": "KOM204",
    "nama": "Jurnalistik",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 2, Ilmu Komunikasi.",
    "warna": "teal",
    "ikon": "chat"
  },
  {
    "slug": "dasar-logika",
    "kode": "KOM205",
    "nama": "Dasar Logika",
    "semester": 2,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 2, Ilmu Komunikasi.",
    "warna": "amber",
    "ikon": "math"
  },
  {
    "slug": "metode-penelitian-sosial",
    "kode": "KOM301",
    "nama": "Metode Penelitian Sosial",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 3, Ilmu Komunikasi.",
    "warna": "rose",
    "ikon": "chart"
  },
  {
    "slug": "komunikasi-antarpribadi",
    "kode": "KOM302",
    "nama": "Komunikasi Antarpribadi",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 3, Ilmu Komunikasi.",
    "warna": "blue",
    "ikon": "chat"
  },
  {
    "slug": "psikologi-komunikasi",
    "kode": "KOM303",
    "nama": "Psikologi Komunikasi",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 3, Ilmu Komunikasi.",
    "warna": "violet",
    "ikon": "chat"
  },
  {
    "slug": "komunikasi-kelompok-dan-organisasi",
    "kode": "KOM304",
    "nama": "Komunikasi Kelompok dan Organisasi",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 3, Ilmu Komunikasi.",
    "warna": "coral",
    "ikon": "chat"
  },
  {
    "slug": "komunikasi-politik",
    "kode": "KOM305",
    "nama": "Komunikasi Politik",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 3, Ilmu Komunikasi.",
    "warna": "teal",
    "ikon": "chat"
  },
  {
    "slug": "sosiologi-komunikasi",
    "kode": "KOM306",
    "nama": "Sosiologi Komunikasi",
    "semester": 3,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 3, Ilmu Komunikasi.",
    "warna": "amber",
    "ikon": "chat"
  },
  {
    "slug": "dasar-fotografi",
    "kode": "KOM401",
    "nama": "Dasar Fotografi",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 4, Ilmu Komunikasi.",
    "warna": "rose",
    "ikon": "camera"
  },
  {
    "slug": "statistik",
    "kode": "KOM402",
    "nama": "Statistik",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 4, Ilmu Komunikasi.",
    "warna": "blue",
    "ikon": "math"
  },
  {
    "slug": "sinematografi",
    "kode": "KOM403",
    "nama": "Sinematografi",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 4, Ilmu Komunikasi.",
    "warna": "violet",
    "ikon": "camera"
  },
  {
    "slug": "metode-penelitian-komunikasi-kualitatif",
    "kode": "KOM404",
    "nama": "Metode Penelitian Komunikasi Kualitatif",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 4, Ilmu Komunikasi.",
    "warna": "coral",
    "ikon": "chat"
  },
  {
    "slug": "komunikasi-sosial-pembangunan",
    "kode": "KOM405",
    "nama": "Komunikasi Sosial Pembangunan",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 4, Ilmu Komunikasi.",
    "warna": "teal",
    "ikon": "chat"
  },
  {
    "slug": "cyber-public-relations",
    "kode": "KOM406",
    "nama": "Cyber Public Relations",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 4, Ilmu Komunikasi.",
    "warna": "amber",
    "ikon": "chat"
  },
  {
    "slug": "audio-radio",
    "kode": "KOM407",
    "nama": "Audio Radio",
    "semester": 4,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 4, Ilmu Komunikasi.",
    "warna": "rose",
    "ikon": "camera"
  },
  {
    "slug": "metode-penelitian-komunikasi-kuantitatif",
    "kode": "KOM501",
    "nama": "Metode Penelitian Komunikasi Kuantitatif",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 5, Ilmu Komunikasi.",
    "warna": "blue",
    "ikon": "chat"
  },
  {
    "slug": "public-speaking",
    "kode": "KOM502",
    "nama": "Public Speaking",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 5, Ilmu Komunikasi.",
    "warna": "violet",
    "ikon": "chat"
  },
  {
    "slug": "komunikasi-antarbudaya",
    "kode": "KOM503",
    "nama": "Komunikasi Antarbudaya",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 5, Ilmu Komunikasi.",
    "warna": "coral",
    "ikon": "chat"
  },
  {
    "slug": "desain-grafis",
    "kode": "KOM504",
    "nama": "Desain Grafis",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 5, Ilmu Komunikasi.",
    "warna": "teal",
    "ikon": "cursor"
  },
  {
    "slug": "komunikasi-pemasaran-terpadu",
    "kode": "KOM505",
    "nama": "Komunikasi Pemasaran Terpadu",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 5, Ilmu Komunikasi.",
    "warna": "amber",
    "ikon": "chat"
  },
  {
    "slug": "isu-risiko-dan-komunikasi-krisis",
    "kode": "KOM50643",
    "nama": "Isu, Risiko, dan Komunikasi Krisis",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 5, Ilmu Komunikasi.",
    "warna": "rose",
    "ikon": "chat"
  },
  {
    "slug": "branding",
    "kode": "KOM50744",
    "nama": "Branding",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 5, Ilmu Komunikasi.",
    "warna": "blue",
    "ikon": "chat"
  },
  {
    "slug": "fotografi-terapan",
    "kode": "KOM50843",
    "nama": "Fotografi Terapan",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 5, Ilmu Komunikasi.",
    "warna": "violet",
    "ikon": "camera"
  },
  {
    "slug": "reportase-penyiaran",
    "kode": "KOM50944",
    "nama": "Reportase Penyiaran",
    "semester": 5,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 5, Ilmu Komunikasi.",
    "warna": "coral",
    "ikon": "camera"
  },
  {
    "slug": "magang",
    "kode": "KOM601",
    "nama": "Magang",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 6, Ilmu Komunikasi.",
    "warna": "teal",
    "ikon": "book"
  },
  {
    "slug": "media-baru",
    "kode": "KOM602",
    "nama": "Media Baru",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 6, Ilmu Komunikasi.",
    "warna": "amber",
    "ikon": "chat"
  },
  {
    "slug": "etika-hukum-dan-profesi",
    "kode": "KOM603",
    "nama": "Etika Hukum dan Profesi",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 6, Ilmu Komunikasi.",
    "warna": "rose",
    "ikon": "book"
  },
  {
    "slug": "penulisan-ilmiah",
    "kode": "KOM604",
    "nama": "Penulisan Ilmiah",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 6, Ilmu Komunikasi.",
    "warna": "blue",
    "ikon": "book"
  },
  {
    "slug": "komunikasi-bisnis",
    "kode": "KOM605",
    "nama": "Komunikasi Bisnis",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 6, Ilmu Komunikasi.",
    "warna": "violet",
    "ikon": "chat"
  },
  {
    "slug": "manajemen-event",
    "kode": "KOM606",
    "nama": "Manajemen Event",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 6, Ilmu Komunikasi.",
    "warna": "coral",
    "ikon": "chat"
  },
  {
    "slug": "produksi-konten-media",
    "kode": "KOM60843",
    "nama": "Produksi Konten Media",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 6, Ilmu Komunikasi.",
    "warna": "teal",
    "ikon": "camera"
  },
  {
    "slug": "produksi-film",
    "kode": "KOM607",
    "nama": "Produksi Film",
    "semester": 6,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 6, Ilmu Komunikasi.",
    "warna": "amber",
    "ikon": "camera"
  },
  {
    "slug": "budaya-kontemporer-dan-media",
    "kode": "KOM701",
    "nama": "Budaya Kontemporer dan Media",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 7, Ilmu Komunikasi.",
    "warna": "rose",
    "ikon": "chat"
  },
  {
    "slug": "kampanye-public-relations",
    "kode": "KOM702",
    "nama": "Kampanye Public Relations",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 7, Ilmu Komunikasi.",
    "warna": "blue",
    "ikon": "chat"
  },
  {
    "slug": "kajian-perilaku-konsumen",
    "kode": "KOM703",
    "nama": "Kajian Perilaku Konsumen",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 7, Ilmu Komunikasi.",
    "warna": "violet",
    "ikon": "chart"
  },
  {
    "slug": "kajian-audiens-media",
    "kode": "KOM704",
    "nama": "Kajian Audiens Media",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 7, Ilmu Komunikasi.",
    "warna": "coral",
    "ikon": "chat"
  },
  {
    "slug": "produksi-tv",
    "kode": "KOM705",
    "nama": "Produksi TV",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 7, Ilmu Komunikasi.",
    "warna": "teal",
    "ikon": "camera"
  },
  {
    "slug": "skripsi-ikom",
    "kode": "KOM801",
    "nama": "Skripsi",
    "semester": 8,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah wajib semester 8, Ilmu Komunikasi.",
    "warna": "amber",
    "ikon": "book"
  },
  {
    "slug": "kajian-media-dan-gender",
    "kode": "KOMP001",
    "nama": "Kajian Media dan Gender",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah pilihan Ilmu Komunikasi.",
    "warna": "rose",
    "ikon": "chat"
  },
  {
    "slug": "narasi-media",
    "kode": "KOMP002",
    "nama": "Narasi Media",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah pilihan Ilmu Komunikasi.",
    "warna": "blue",
    "ikon": "chat"
  },
  {
    "slug": "komunikasi-dakwah",
    "kode": "KOMP003",
    "nama": "Komunikasi Dakwah",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah pilihan Ilmu Komunikasi.",
    "warna": "violet",
    "ikon": "chat"
  },
  {
    "slug": "komunikasi-kesehatan",
    "kode": "KOMP004",
    "nama": "Komunikasi Kesehatan",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah pilihan Ilmu Komunikasi.",
    "warna": "coral",
    "ikon": "chat"
  },
  {
    "slug": "industri-komunikasi-kreatif",
    "kode": "KOMP005",
    "nama": "Industri Komunikasi Kreatif",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah pilihan Ilmu Komunikasi.",
    "warna": "teal",
    "ikon": "chat"
  },
  {
    "slug": "komunikasi-persuasif",
    "kode": "KOMP006",
    "nama": "Komunikasi Persuasif",
    "semester": 7,
    "sks": 0,
    "dosen": "",
    "prodi": "Ilmu Komunikasi",
    "deskripsi": "Mata kuliah pilihan Ilmu Komunikasi.",
    "warna": "amber",
    "ikon": "chat"
  }
];

/** Susunan kurikulum asli per prodi (MKU yang digabung tetap tercatat di semester masing-masing prodi). */
export const KURIKULUM: {
  prodi: string;
  semester: number | "Pilihan";
  slug: string;
  praktikum?: boolean;
}[] = [
  {
    "prodi": "Teknik Informatika",
    "semester": 1,
    "slug": "agama"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 1,
    "slug": "english-for-academic-purpose"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 1,
    "slug": "algoritma-dan-pemrograman"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 1,
    "slug": "kalkulus-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 1,
    "slug": "kepemimpinan-dan-komunikasi-interpersonal"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 1,
    "slug": "pemrograman-visual"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 1,
    "slug": "logika-dan-himpunan-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 2,
    "slug": "ibadah-dan-muamalah"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 2,
    "slug": "standardized-test-preparation"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 2,
    "slug": "sistem-dan-teknologi-informasi"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 2,
    "slug": "sistem-digital"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 2,
    "slug": "matematika-diskrit-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 2,
    "slug": "aljabar-linear-dan-matriks-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 2,
    "slug": "sistem-basis-data-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 3,
    "slug": "islam-dan-ipteks"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 3,
    "slug": "pancasila"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 3,
    "slug": "sistem-operasi-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 3,
    "slug": "metode-numerik"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 3,
    "slug": "pemrograman-berorientasi-objek-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 3,
    "slug": "teori-bahasa-dan-automata"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 3,
    "slug": "komunikasi-data"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 4,
    "slug": "bahasa-indonesia"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 4,
    "slug": "kemuhammadiyahan"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 4,
    "slug": "algoritma-dan-struktur-data-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 4,
    "slug": "pemrograman-web-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 4,
    "slug": "jaringan-komputer"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 4,
    "slug": "rekayasa-perangkat-lunak-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 4,
    "slug": "organisasi-dan-arsitektur-komputer"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "pemrograman-web-berbasis-framework"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "infrastruktur-dan-platform-sains-data"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "probabilitas-dan-statistik"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "metodologi-penelitian-dan-publikasi-ilmiah-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "manajemen-proyek-perangkat-lunak"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "data-warehousing-dan-data-mining"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "analisis-dan-perancangan-sistem"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "administrasi-jaringan-komputer"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "cloud-computing"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "internet-of-things-iot"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "kecerdasan-buatan"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "animasi-komputer"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "virtual-world"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "praktek-kerja-nyata-pkn"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "kewarganegaraan"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "pemrograman-perangkat-mobile"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "sistem-multimedia"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "capstone-project"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "audit-dan-tata-kelola-teknologi-informasi"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "pengujian-perangkat-lunak"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "keamanan-jaringan-komputer"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "perancangan-sistem-jaringan-komputer"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "pemrograman-game"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "machine-learning"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 7,
    "slug": "informatika-sosial"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 7,
    "slug": "interaksi-manusia-dan-komputer-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 7,
    "slug": "etika-dan-hukum-profesi"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 7,
    "slug": "technopreneurship-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 7,
    "slug": "keterampilan-berkehidupan"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 8,
    "slug": "skripsi-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": "Pilihan",
    "slug": "perancangan-content-management-systems-cms"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": "Pilihan",
    "slug": "komputer-grafik"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": "Pilihan",
    "slug": "kriptologi"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": "Pilihan",
    "slug": "sistem-pendukung-keputusan-ti"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": "Pilihan",
    "slug": "sistem-pakar"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": "Pilihan",
    "slug": "pengolahan-citra"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": "Pilihan",
    "slug": "pemrosesan-bahasa-alami"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 1,
    "slug": "pengantar-ilmu-komunikasi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 1,
    "slug": "pengantar-public-relations-pr"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 1,
    "slug": "pengantar-penyiaran"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 1,
    "slug": "perkembangan-teknologi-komunikasi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 1,
    "slug": "agama"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 1,
    "slug": "pancasila"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 1,
    "slug": "bahasa-indonesia"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 1,
    "slug": "english-for-academic-purpose"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 2,
    "slug": "teori-komunikasi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 2,
    "slug": "filsafat-komunikasi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 2,
    "slug": "komunikasi-massa"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 2,
    "slug": "jurnalistik"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 2,
    "slug": "dasar-logika"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 2,
    "slug": "ibadah-dan-muamalah"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 2,
    "slug": "kewarganegaraan"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 2,
    "slug": "standardized-test-preparation"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 3,
    "slug": "metode-penelitian-sosial"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 3,
    "slug": "komunikasi-antarpribadi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 3,
    "slug": "psikologi-komunikasi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 3,
    "slug": "komunikasi-kelompok-dan-organisasi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 3,
    "slug": "komunikasi-politik"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 3,
    "slug": "sosiologi-komunikasi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 3,
    "slug": "islam-dan-ipteks"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 4,
    "slug": "kemuhammadiyahan"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 4,
    "slug": "dasar-fotografi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 4,
    "slug": "statistik"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 4,
    "slug": "sinematografi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 4,
    "slug": "metode-penelitian-komunikasi-kualitatif"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 4,
    "slug": "komunikasi-sosial-pembangunan"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 4,
    "slug": "cyber-public-relations"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 4,
    "slug": "audio-radio"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 5,
    "slug": "metode-penelitian-komunikasi-kuantitatif"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 5,
    "slug": "public-speaking"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 5,
    "slug": "komunikasi-antarbudaya"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 5,
    "slug": "desain-grafis"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 5,
    "slug": "komunikasi-pemasaran-terpadu"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 5,
    "slug": "isu-risiko-dan-komunikasi-krisis"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 5,
    "slug": "branding"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 5,
    "slug": "fotografi-terapan"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 5,
    "slug": "reportase-penyiaran"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 6,
    "slug": "magang"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 6,
    "slug": "media-baru"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 6,
    "slug": "etika-hukum-dan-profesi"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 6,
    "slug": "informatika-sosial"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 6,
    "slug": "penulisan-ilmiah"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 6,
    "slug": "komunikasi-bisnis"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 6,
    "slug": "manajemen-event"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 6,
    "slug": "produksi-konten-media"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 6,
    "slug": "produksi-film"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 7,
    "slug": "budaya-kontemporer-dan-media"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 7,
    "slug": "keterampilan-berkehidupan"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 7,
    "slug": "kampanye-public-relations"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 7,
    "slug": "kajian-perilaku-konsumen"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 7,
    "slug": "kajian-audiens-media"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 7,
    "slug": "produksi-tv"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": 8,
    "slug": "skripsi-ikom"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": "Pilihan",
    "slug": "kajian-media-dan-gender"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": "Pilihan",
    "slug": "narasi-media"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": "Pilihan",
    "slug": "komunikasi-dakwah"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": "Pilihan",
    "slug": "komunikasi-kesehatan"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": "Pilihan",
    "slug": "industri-komunikasi-kreatif"
  },
  {
    "prodi": "Ilmu Komunikasi",
    "semester": "Pilihan",
    "slug": "komunikasi-persuasif"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 1,
    "slug": "konsep-sistem-informasi"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 1,
    "slug": "pengantar-teknologi-informasi"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 1,
    "slug": "dasar-pemrograman"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 1,
    "slug": "kalkulus-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 1,
    "slug": "agama"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 1,
    "slug": "english-for-academic-purpose"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 1,
    "slug": "kepemimpinan-dan-komunikasi-interpersonal"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 2,
    "slug": "sistem-basis-data-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 2,
    "slug": "sistem-operasi-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 2,
    "slug": "statistika-dan-probabilitas-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 2,
    "slug": "standardized-test-preparation"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 2,
    "slug": "pancasila"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 2,
    "slug": "manajemen-organisasi"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 2,
    "slug": "ibadah-dan-muamalah"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 3,
    "slug": "manajemen-proses-bisnis"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 3,
    "slug": "pemrograman-berorientasi-objek-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 3,
    "slug": "islam-dan-ipteks"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 3,
    "slug": "matematika-diskrit-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 3,
    "slug": "bahasa-indonesia"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 3,
    "slug": "manajemen-jaringan-komputer"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 3,
    "slug": "manajemen-basis-data"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 4,
    "slug": "etika-profesi-dan-profesional"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 4,
    "slug": "strategi-bisnis-digital"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 4,
    "slug": "kemuhammadiyahan"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 4,
    "slug": "analisis-dan-perancangan-sistem-informasi"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 4,
    "slug": "analisis-bisnis"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 4,
    "slug": "algoritma-dan-struktur-data-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 4,
    "slug": "pemrograman-web-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 5,
    "slug": "manajemen-proyek-sistem-informasi"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 5,
    "slug": "sistem-enterprise"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 5,
    "slug": "transformasi-digital"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 5,
    "slug": "kewarganegaraan"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 5,
    "slug": "interaksi-manusia-dan-komputer-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 5,
    "slug": "informatika-sosial"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 5,
    "slug": "manajemen-hubungan-pelanggan"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 5,
    "slug": "mobile-apps"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 6,
    "slug": "keamanan-sistem-informasi"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 6,
    "slug": "kerja-praktek"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 6,
    "slug": "metodologi-penelitian-dan-publikasi-ilmiah-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 6,
    "slug": "capstone-i"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 7,
    "slug": "capstone-ii"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 7,
    "slug": "keterampilan-berkehidupan"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 8,
    "slug": "skripsi-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": "Pilihan",
    "slug": "audit-dan-tata-kelola-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": "Pilihan",
    "slug": "manajemen-kualitas-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": "Pilihan",
    "slug": "sistem-informasi-medis"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": "Pilihan",
    "slug": "sistem-pendukung-keputusan-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": "Pilihan",
    "slug": "kecerdasan-bisnis-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": "Pilihan",
    "slug": "teknologi-big-data-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": "Pilihan",
    "slug": "sains-data-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": "Pilihan",
    "slug": "sistem-rekomendasi-si"
  },
  {
    "prodi": "Sistem Informasi",
    "semester": "Pilihan",
    "slug": "manajemen-kepemimpinan-proyek-sistem-informasi"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 1,
    "slug": "logika-dan-himpunan-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 1,
    "slug": "konsep-kecerdasan-artifisial"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 1,
    "slug": "pemrograman-dasar"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 1,
    "slug": "agama"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 1,
    "slug": "english-for-academic-purpose"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 1,
    "slug": "kepemimpinan-dan-komunikasi-interpersonal"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 1,
    "slug": "kalkulus-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 2,
    "slug": "literasi-digital"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 2,
    "slug": "aljabar-linear-dan-matriks-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 2,
    "slug": "struktur-data"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 2,
    "slug": "statistika-dan-probabilitas-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 2,
    "slug": "ibadah-dan-muamalah"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 2,
    "slug": "standardized-test-preparation"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 2,
    "slug": "basis-data"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 3,
    "slug": "matematika-diskrit-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 3,
    "slug": "rekayasa-perangkat-lunak-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 3,
    "slug": "pembelajaran-mesin"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 3,
    "slug": "pemrograman-berorientasi-objek-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 3,
    "slug": "islam-dan-ipteks"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 3,
    "slug": "pancasila"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 3,
    "slug": "sistem-digital-terapan"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 4,
    "slug": "bahasa-indonesia"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 4,
    "slug": "internet-of-things"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 4,
    "slug": "pemrosesan-bahasa-natural"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 4,
    "slug": "agen-kecerdasan-buatan"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 4,
    "slug": "pembelajaran-mendalam"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 4,
    "slug": "kemuhammadiyahan"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 4,
    "slug": "visi-komputer"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 5,
    "slug": "gim-cerdas"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 5,
    "slug": "generative-ai-advanced-deep-learning"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 5,
    "slug": "etika-dalam-kecerdasan-buatan"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 5,
    "slug": "informatika-sosial"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 5,
    "slug": "web-intelligence"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 5,
    "slug": "otomasi-kecerdasan-buatan"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 5,
    "slug": "analisis-dan-perancangan-sistem-cerdas"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 6,
    "slug": "proyek-kecerdasan-artifisial-1"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 6,
    "slug": "interaksi-manusia-dan-komputer-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 6,
    "slug": "sains-data-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 6,
    "slug": "kapita-selekta"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 6,
    "slug": "kewarganegaraan"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 6,
    "slug": "metodologi-penelitian-dan-publikasi-ilmiah-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 6,
    "slug": "praktik-kerja-nyata-magang"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 7,
    "slug": "proyek-kecerdasan-artifisial-2"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 7,
    "slug": "kecerdasan-buatan-untuk-kebaikan-sosial"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 7,
    "slug": "technopreneurship-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 7,
    "slug": "keterampilan-berkehidupan"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 8,
    "slug": "tugas-akhir-skripsi"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": "Pilihan",
    "slug": "kecerdasan-buatan-untuk-kesehatan"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": "Pilihan",
    "slug": "kecerdasan-buatan-untuk-pendidikan"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": "Pilihan",
    "slug": "kecerdasan-buatan-untuk-ekonomi-hijau"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": "Pilihan",
    "slug": "kecerdasan-buatan-untuk-rekayasa-perangkat-lunak"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": "Pilihan",
    "slug": "sistem-rekomendasi-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": "Pilihan",
    "slug": "kecerdasan-bisnis-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": "Pilihan",
    "slug": "teknologi-big-data-ai"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": "Pilihan",
    "slug": "teknologi-blockchain"
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": "Pilihan",
    "slug": "ilmu-komputasi-sosial"
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 1,
    "slug": "algoritma-dan-pemrograman",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 2,
    "slug": "sistem-digital",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 2,
    "slug": "sistem-basis-data-ti",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 3,
    "slug": "sistem-operasi-ti",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 3,
    "slug": "pemrograman-berorientasi-objek-ti",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 4,
    "slug": "algoritma-dan-struktur-data-ti",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 4,
    "slug": "pemrograman-web-ti",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 4,
    "slug": "jaringan-komputer",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "data-warehousing-dan-data-mining",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 5,
    "slug": "internet-of-things-iot",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "keamanan-jaringan-komputer",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "perancangan-sistem-jaringan-komputer",
    "praktikum": true
  },
  {
    "prodi": "Teknik Informatika",
    "semester": 6,
    "slug": "pemrograman-game",
    "praktikum": true
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 1,
    "slug": "dasar-pemrograman",
    "praktikum": true
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 2,
    "slug": "sistem-basis-data-si",
    "praktikum": true
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 2,
    "slug": "sistem-operasi-si",
    "praktikum": true
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 3,
    "slug": "pemrograman-berorientasi-objek-si",
    "praktikum": true
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 3,
    "slug": "manajemen-basis-data",
    "praktikum": true
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 4,
    "slug": "algoritma-dan-struktur-data-si",
    "praktikum": true
  },
  {
    "prodi": "Sistem Informasi",
    "semester": 4,
    "slug": "pemrograman-web-si",
    "praktikum": true
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 1,
    "slug": "pemrograman-dasar",
    "praktikum": true
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 2,
    "slug": "struktur-data",
    "praktikum": true
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 2,
    "slug": "basis-data",
    "praktikum": true
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 3,
    "slug": "pembelajaran-mesin",
    "praktikum": true
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 3,
    "slug": "pemrograman-berorientasi-objek-ai",
    "praktikum": true
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 4,
    "slug": "agen-kecerdasan-buatan",
    "praktikum": true
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 5,
    "slug": "gim-cerdas",
    "praktikum": true
  },
  {
    "prodi": "Kecerdasan Buatan",
    "semester": 5,
    "slug": "otomasi-kecerdasan-buatan",
    "praktikum": true
  }
];
