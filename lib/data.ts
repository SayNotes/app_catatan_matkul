import type { Warna } from "./warna";

/**
 * Data contoh. Struktur dibuat mirip tabel database supaya nanti
 * fungsi-fungsi get* di bawah tinggal diganti query Drizzle/Supabase.
 */

export type IkonMatkul =
  | "tree"
  | "database"
  | "code"
  | "network"
  | "cpu"
  | "math"
  | "chart"
  | "cursor";

export interface MataKuliah {
  slug: string;
  kode: string;
  nama: string;
  semester: number;
  sks: number;
  dosen: string;
  prodi: string;
  deskripsi: string;
  warna: Warna;
  ikon: IkonMatkul;
}

export interface Pengguna {
  username: string;
  nama: string;
  prodi: string;
  angkatan: number;
  kampus: string;
  bio: string;
  warna: Warna;
  bergabung: string; // ISO date
  pro?: boolean;
}

export type BlokIsi =
  | { t: "h"; teks: string }
  | { t: "p"; teks: string }
  | { t: "list"; item: string[] }
  | { t: "code"; teks: string }
  | { t: "tip"; teks: string };

export interface Catatan {
  id: string;
  judul: string;
  ringkasan: string;
  matkul: string; // slug
  penulis: string; // username
  pertemuan: number;
  tanggal: string; // ISO date
  tag: string[];
  status: "Terverifikasi" | "Ditinjau";
  dibaca: number;
  disukai: number;
  isi: BlokIsi[];
}

export const MATKUL: MataKuliah[] = [
  {
    slug: "struktur-data",
    kode: "IF2110",
    nama: "Struktur Data",
    semester: 3,
    sks: 3,
    dosen: "Dr. Hendra Wijaya, M.Kom.",
    prodi: "Informatika",
    deskripsi:
      "Array, linked list, stack, queue, pohon, graf, dan analisis kompleksitas.",
    warna: "teal",
    ikon: "tree",
  },
  {
    slug: "basis-data",
    kode: "IF2240",
    nama: "Basis Data",
    semester: 4,
    sks: 3,
    dosen: "Rina Kartika, S.T., M.Sc.",
    prodi: "Informatika",
    deskripsi:
      "Model relasional, SQL, normalisasi, transaksi, dan desain skema.",
    warna: "amber",
    ikon: "database",
  },
  {
    slug: "pemrograman-web",
    kode: "IF2250",
    nama: "Pemrograman Web",
    semester: 4,
    sks: 3,
    dosen: "Aditya Saputra, S.Kom., M.T.",
    prodi: "Informatika",
    deskripsi: "HTML, CSS, JavaScript, HTTP, dan dasar framework modern.",
    warna: "rose",
    ikon: "code",
  },
  {
    slug: "jaringan-komputer",
    kode: "IF3130",
    nama: "Jaringan Komputer",
    semester: 5,
    sks: 3,
    dosen: "Ir. Bambang Sutrisno, M.T.",
    prodi: "Teknik Komputer",
    deskripsi: "Model OSI & TCP/IP, subnetting, routing, dan keamanan dasar.",
    warna: "blue",
    ikon: "network",
  },
  {
    slug: "sistem-operasi",
    kode: "IF2230",
    nama: "Sistem Operasi",
    semester: 4,
    sks: 3,
    dosen: "Dewi Anggraini, S.Kom., M.Kom.",
    prodi: "Informatika",
    deskripsi: "Proses, penjadwalan CPU, sinkronisasi, memori, dan berkas.",
    warna: "violet",
    ikon: "cpu",
  },
  {
    slug: "kalkulus-1",
    kode: "MA1101",
    nama: "Kalkulus I",
    semester: 1,
    sks: 4,
    dosen: "Prof. Siti Marlina, Ph.D.",
    prodi: "Matematika",
    deskripsi: "Limit, turunan, aplikasi turunan, dan pengantar integral.",
    warna: "coral",
    ikon: "math",
  },
  {
    slug: "statistika",
    kode: "MA2181",
    nama: "Statistika & Probabilitas",
    semester: 3,
    sks: 3,
    dosen: "Yusuf Maulana, S.Si., M.Stat.",
    prodi: "Matematika",
    deskripsi: "Peluang, distribusi, estimasi, dan uji hipotesis.",
    warna: "blue",
    ikon: "chart",
  },
  {
    slug: "imk",
    kode: "IF3151",
    nama: "Interaksi Manusia & Komputer",
    semester: 5,
    sks: 3,
    dosen: "Laras Setyaningrum, S.Ds., M.Ds.",
    prodi: "Sistem Informasi",
    deskripsi: "Prinsip usability, riset pengguna, prototipe, dan evaluasi.",
    warna: "violet",
    ikon: "cursor",
  },
];

export const PENGGUNA: Pengguna[] = [
  {
    username: "nadia-putri",
    nama: "Nadia Putri",
    prodi: "Informatika",
    angkatan: 2023,
    kampus: "Universitas Nusantara",
    bio: "Suka merangkum materi jadi peta konsep. Fokus di struktur data dan basis data.",
    warna: "rose",
    bergabung: "2025-02-14",
    pro: true,
  },
  {
    username: "rizky-pratama",
    nama: "Rizky Pratama",
    prodi: "Informatika",
    angkatan: 2022,
    kampus: "Universitas Nusantara",
    bio: "Asisten praktikum Sistem Operasi. Catatanku banyak contoh kode.",
    warna: "teal",
    bergabung: "2024-09-03",
    pro: true,
  },
  {
    username: "salsabila-azzahra",
    nama: "Salsabila Azzahra",
    prodi: "Sistem Informasi",
    angkatan: 2023,
    kampus: "Universitas Nusantara",
    bio: "Senang hal-hal UX dan desain database. Catatan rapi, warna-warni.",
    warna: "amber",
    bergabung: "2025-03-21",
  },
  {
    username: "bima-aditya",
    nama: "Bima Aditya",
    prodi: "Teknik Komputer",
    angkatan: 2022,
    kampus: "Universitas Nusantara",
    bio: "Anak lab jaringan. Kalau ada soal subnetting, tanya aku.",
    warna: "blue",
    bergabung: "2024-11-10",
  },
  {
    username: "intan-kirana",
    nama: "Intan Kirana",
    prodi: "Informatika",
    angkatan: 2024,
    kampus: "Universitas Nusantara",
    bio: "Mahasiswa baru yang rajin nyatet. Mulai dari Kalkulus dulu.",
    warna: "violet",
    bergabung: "2025-08-30",
  },
  {
    username: "fajar-hidayat",
    nama: "Fajar Hidayat",
    prodi: "Matematika",
    angkatan: 2023,
    kampus: "Universitas Nusantara",
    bio: "Membuat ringkasan rumus dan contoh soal bertahap.",
    warna: "coral",
    bergabung: "2025-01-05",
  },
];

export const CATATAN: Catatan[] = [
  {
    id: "avl-tree-rotasi",
    judul: "Pohon AVL & Rotasi Penyeimbang",
    ringkasan:
      "Kapan pohon perlu diseimbangkan, empat jenis rotasi, dan cara menghitung balance factor.",
    matkul: "struktur-data",
    penulis: "nadia-putri",
    pertemuan: 9,
    tanggal: "2026-11-28",
    tag: ["pohon", "rotasi", "UTS"],
    status: "Terverifikasi",
    dibaca: 1240,
    disukai: 312,
    isi: [
      { t: "h", teks: "Kenapa butuh AVL?" },
      {
        t: "p",
        teks: "Binary search tree biasa bisa berubah jadi seperti linked list kalau data masuk berurutan, sehingga pencarian jadi O(n). AVL menjaga tinggi pohon tetap O(log n) dengan memastikan selisih tinggi subpohon kiri dan kanan setiap simpul paling banyak 1.",
      },
      { t: "h", teks: "Balance factor" },
      {
        t: "code",
        teks: "bf(node) = tinggi(node.kiri) - tinggi(node.kanan)\n// valid jika bf ∈ {-1, 0, 1}",
      },
      { t: "h", teks: "Empat kasus rotasi" },
      {
        t: "list",
        item: [
          "LL (kiri-kiri): rotasi kanan sekali.",
          "RR (kanan-kanan): rotasi kiri sekali.",
          "LR (kiri-kanan): rotasi kiri di anak kiri, lalu rotasi kanan.",
          "RL (kanan-kiri): rotasi kanan di anak kanan, lalu rotasi kiri.",
        ],
      },
      {
        t: "tip",
        teks: "Soal UTS tahun lalu meminta menggambar pohon setelah setiap penyisipan. Latih urutan 30, 20, 10, 25, 28.",
      },
    ],
  },
  {
    id: "linked-list-dasar",
    judul: "Linked List: Single, Double, Circular",
    ringkasan:
      "Perbandingan tiga jenis linked list beserta operasi sisip dan hapus.",
    matkul: "struktur-data",
    penulis: "rizky-pratama",
    pertemuan: 4,
    tanggal: "2026-10-02",
    tag: ["linked list", "pointer"],
    status: "Terverifikasi",
    dibaca: 980,
    disukai: 204,
    isi: [
      { t: "h", teks: "Ide dasar" },
      {
        t: "p",
        teks: "Setiap simpul menyimpan data dan pointer ke simpul berikutnya. Berbeda dari array, ukuran linked list tidak tetap dan penyisipan di tengah tidak perlu menggeser elemen lain.",
      },
      {
        t: "code",
        teks: "typedef struct Node {\n  int data;\n  struct Node *next;\n} Node;",
      },
      {
        t: "list",
        item: [
          "Single: satu arah, hemat memori.",
          "Double: punya prev, mudah mundur dan menghapus.",
          "Circular: simpul terakhir menunjuk ke kepala.",
        ],
      },
    ],
  },
  {
    id: "graf-bfs-dfs",
    judul: "Penelusuran Graf: BFS vs DFS",
    ringkasan: "Cara kerja, struktur data pendukung, dan contoh penelusuran.",
    matkul: "struktur-data",
    penulis: "intan-kirana",
    pertemuan: 12,
    tanggal: "2026-12-03",
    tag: ["graf", "queue", "stack"],
    status: "Ditinjau",
    dibaca: 310,
    disukai: 58,
    isi: [
      {
        t: "p",
        teks: "BFS memakai queue dan menjelajah per level, cocok untuk mencari jalur terpendek pada graf tanpa bobot. DFS memakai stack (atau rekursi) dan masuk sedalam mungkin sebelum mundur.",
      },
      {
        t: "list",
        item: [
          "Kompleksitas keduanya O(V + E) dengan adjacency list.",
          "Tandai simpul yang sudah dikunjungi agar tidak berputar.",
        ],
      },
    ],
  },
  {
    id: "normalisasi-3nf",
    judul: "Normalisasi sampai 3NF dan BCNF",
    ringkasan:
      "Langkah memecah tabel berdasarkan dependensi fungsional, dengan contoh tabel KRS.",
    matkul: "basis-data",
    penulis: "salsabila-azzahra",
    pertemuan: 6,
    tanggal: "2026-11-20",
    tag: ["normalisasi", "FD"],
    status: "Terverifikasi",
    dibaca: 1580,
    disukai: 401,
    isi: [
      { t: "h", teks: "Tahapan" },
      {
        t: "list",
        item: [
          "1NF: setiap kolom bernilai atomik, tidak ada grup berulang.",
          "2NF: tidak ada dependensi parsial terhadap kunci komposit.",
          "3NF: tidak ada dependensi transitif ke atribut bukan kunci.",
          "BCNF: setiap determinan adalah candidate key.",
        ],
      },
      { t: "h", teks: "Contoh" },
      {
        t: "p",
        teks: "Tabel KRS(nim, nama_mhs, kode_mk, nama_mk, nilai) dipecah menjadi Mahasiswa(nim, nama_mhs), MataKuliah(kode_mk, nama_mk), dan KRS(nim, kode_mk, nilai).",
      },
      {
        t: "tip",
        teks: "Cari dulu semua dependensi fungsional sebelum memecah tabel, jangan menebak dari nama kolom.",
      },
    ],
  },
  {
    id: "sql-join",
    judul: "Ragam JOIN di SQL dengan Diagram",
    ringkasan: "INNER, LEFT, RIGHT, FULL, dan kapan memakai masing-masing.",
    matkul: "basis-data",
    penulis: "nadia-putri",
    pertemuan: 8,
    tanggal: "2026-11-24",
    tag: ["SQL", "JOIN"],
    status: "Terverifikasi",
    dibaca: 1120,
    disukai: 276,
    isi: [
      {
        t: "code",
        teks: "SELECT m.nama, k.kode_mk\nFROM mahasiswa m\nLEFT JOIN krs k ON k.nim = m.nim;",
      },
      {
        t: "p",
        teks: "LEFT JOIN mempertahankan semua baris dari tabel kiri walaupun tidak ada pasangan di tabel kanan; kolom kanan akan bernilai NULL.",
      },
    ],
  },
  {
    id: "transaksi-acid",
    judul: "Transaksi dan Sifat ACID",
    ringkasan: "Atomicity, consistency, isolation, durability dengan contoh transfer saldo.",
    matkul: "basis-data",
    penulis: "rizky-pratama",
    pertemuan: 11,
    tanggal: "2026-12-01",
    tag: ["transaksi", "ACID"],
    status: "Ditinjau",
    dibaca: 420,
    disukai: 87,
    isi: [
      {
        t: "list",
        item: [
          "Atomicity: semua langkah berhasil atau dibatalkan semua.",
          "Consistency: data tetap memenuhi aturan setelah transaksi.",
          "Isolation: transaksi paralel tidak saling mengganggu.",
          "Durability: hasil commit tidak hilang walau server mati.",
        ],
      },
    ],
  },
  {
    id: "flexbox-grid",
    judul: "Layout CSS: Flexbox vs Grid",
    ringkasan: "Kapan satu dimensi, kapan dua dimensi, plus pola layout umum.",
    matkul: "pemrograman-web",
    penulis: "salsabila-azzahra",
    pertemuan: 3,
    tanggal: "2026-09-26",
    tag: ["CSS", "layout"],
    status: "Terverifikasi",
    dibaca: 890,
    disukai: 190,
    isi: [
      {
        t: "p",
        teks: "Flexbox mengatur elemen dalam satu arah (baris atau kolom). Grid mengatur baris dan kolom sekaligus, cocok untuk kerangka halaman.",
      },
      {
        t: "code",
        teks: ".kartu {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 1rem;\n}",
      },
    ],
  },
  {
    id: "http-rest",
    judul: "HTTP, Status Code, dan REST API",
    ringkasan: "Metode HTTP, arti status code, dan prinsip desain endpoint.",
    matkul: "pemrograman-web",
    penulis: "bima-aditya",
    pertemuan: 7,
    tanggal: "2026-11-05",
    tag: ["HTTP", "API"],
    status: "Terverifikasi",
    dibaca: 760,
    disukai: 142,
    isi: [
      {
        t: "list",
        item: [
          "2xx berhasil, 3xx pengalihan, 4xx kesalahan klien, 5xx kesalahan server.",
          "GET membaca, POST membuat, PUT/PATCH mengubah, DELETE menghapus.",
          "Gunakan kata benda jamak untuk resource: /mahasiswa/123.",
        ],
      },
    ],
  },
  {
    id: "subnetting-cepat",
    judul: "Subnetting Cepat dengan Tabel Blok",
    ringkasan: "Trik menghitung network, broadcast, dan host tanpa kalkulator.",
    matkul: "jaringan-komputer",
    penulis: "bima-aditya",
    pertemuan: 5,
    tanggal: "2026-10-15",
    tag: ["IPv4", "subnet"],
    status: "Terverifikasi",
    dibaca: 1430,
    disukai: 355,
    isi: [
      { t: "h", teks: "Ukuran blok" },
      {
        t: "p",
        teks: "Ukuran blok = 256 − nilai oktet subnet mask yang tidak 255 atau 0. Untuk /26 (255.255.255.192) ukuran bloknya 64, jadi jaringan dimulai di .0, .64, .128, dan .192.",
      },
      {
        t: "tip",
        teks: "Jumlah host = 2^(32 − prefix) − 2. Untuk /26 berarti 62 host.",
      },
    ],
  },
  {
    id: "osi-tcpip",
    judul: "Model OSI vs TCP/IP",
    ringkasan: "Tujuh lapisan, fungsinya, dan pemetaan ke empat lapisan TCP/IP.",
    matkul: "jaringan-komputer",
    penulis: "fajar-hidayat",
    pertemuan: 2,
    tanggal: "2026-09-12",
    tag: ["OSI", "protokol"],
    status: "Terverifikasi",
    dibaca: 670,
    disukai: 120,
    isi: [
      {
        t: "list",
        item: [
          "Aplikasi, Presentasi, Sesi → Application (TCP/IP).",
          "Transport → Transport.",
          "Network → Internet.",
          "Data Link, Fisik → Network Access.",
        ],
      },
    ],
  },
  {
    id: "penjadwalan-cpu",
    judul: "Algoritma Penjadwalan CPU",
    ringkasan: "FCFS, SJF, Round Robin, Priority, dengan Gantt chart.",
    matkul: "sistem-operasi",
    penulis: "rizky-pratama",
    pertemuan: 5,
    tanggal: "2026-10-20",
    tag: ["scheduling", "Gantt"],
    status: "Terverifikasi",
    dibaca: 1310,
    disukai: 298,
    isi: [
      {
        t: "p",
        teks: "Waiting time = waktu mulai − waktu datang. Turnaround time = waktu selesai − waktu datang. Round Robin adil untuk sistem interaktif, tapi quantum yang terlalu kecil menambah overhead context switch.",
      },
      {
        t: "code",
        teks: "Proses  Datang  Burst\nP1      0       5\nP2      1       3\nP3      2       8",
      },
    ],
  },
  {
    id: "deadlock",
    judul: "Deadlock: Syarat dan Pencegahan",
    ringkasan: "Empat kondisi Coffman dan algoritma Banker.",
    matkul: "sistem-operasi",
    penulis: "nadia-putri",
    pertemuan: 8,
    tanggal: "2026-11-12",
    tag: ["deadlock", "Banker"],
    status: "Terverifikasi",
    dibaca: 720,
    disukai: 166,
    isi: [
      {
        t: "list",
        item: [
          "Mutual exclusion",
          "Hold and wait",
          "No preemption",
          "Circular wait",
        ],
      },
      {
        t: "p",
        teks: "Deadlock hanya terjadi jika keempat kondisi terpenuhi sekaligus, jadi pencegahan cukup mematahkan salah satunya.",
      },
    ],
  },
  {
    id: "limit-fungsi",
    judul: "Limit Fungsi & Teknik Penyelesaian",
    ringkasan: "Substitusi, faktorisasi, kali sekawan, dan limit tak hingga.",
    matkul: "kalkulus-1",
    penulis: "intan-kirana",
    pertemuan: 2,
    tanggal: "2026-09-15",
    tag: ["limit"],
    status: "Terverifikasi",
    dibaca: 950,
    disukai: 211,
    isi: [
      {
        t: "p",
        teks: "Selalu coba substitusi langsung. Jika hasilnya 0/0, faktorkan atau kalikan dengan bentuk sekawan untuk menghilangkan bentuk tak tentu.",
      },
      { t: "code", teks: "lim (x→2) (x² − 4)/(x − 2)\n= lim (x→2) (x + 2)\n= 4" },
    ],
  },
  {
    id: "turunan-aturan",
    judul: "Aturan Turunan: Rantai, Hasil Kali, Hasil Bagi",
    ringkasan: "Ringkasan rumus dan contoh soal bertahap.",
    matkul: "kalkulus-1",
    penulis: "fajar-hidayat",
    pertemuan: 6,
    tanggal: "2026-10-27",
    tag: ["turunan", "rumus"],
    status: "Terverifikasi",
    dibaca: 1190,
    disukai: 284,
    isi: [
      {
        t: "list",
        item: [
          "(uv)' = u'v + uv'",
          "(u/v)' = (u'v − uv') / v²",
          "(f∘g)'(x) = f'(g(x)) · g'(x)",
        ],
      },
    ],
  },
  {
    id: "distribusi-normal",
    judul: "Distribusi Normal & Nilai Z",
    ringkasan: "Membaca tabel Z dan menghitung peluang pada kurva normal.",
    matkul: "statistika",
    penulis: "fajar-hidayat",
    pertemuan: 9,
    tanggal: "2026-11-30",
    tag: ["normal", "Z-score"],
    status: "Ditinjau",
    dibaca: 380,
    disukai: 74,
    isi: [
      { t: "code", teks: "z = (x − μ) / σ" },
      {
        t: "p",
        teks: "Setelah dibakukan, peluang P(X < x) sama dengan luas di kiri nilai z pada tabel distribusi normal baku.",
      },
    ],
  },
  {
    id: "heuristik-nielsen",
    judul: "10 Heuristik Usability Nielsen",
    ringkasan: "Daftar heuristik beserta contoh pelanggaran di aplikasi kampus.",
    matkul: "imk",
    penulis: "salsabila-azzahra",
    pertemuan: 4,
    tanggal: "2026-10-09",
    tag: ["usability", "evaluasi"],
    status: "Terverifikasi",
    dibaca: 640,
    disukai: 151,
    isi: [
      {
        t: "p",
        teks: "Contoh pelanggaran 'visibility of system status': tombol unggah KRS tidak menunjukkan proses, sehingga mahasiswa menekan berkali-kali.",
      },
    ],
  },
];

/* ---------- Query helper ---------- */

export function getMatkul(slug: string) {
  return MATKUL.find((m) => m.slug === slug);
}

export function getPengguna(username: string) {
  return PENGGUNA.find((p) => p.username === username);
}

export function getCatatan(id: string) {
  return CATATAN.find((c) => c.id === id);
}

export function catatanByMatkul(slug: string) {
  return CATATAN.filter((c) => c.matkul === slug).sort(
    (a, b) => a.pertemuan - b.pertemuan,
  );
}

export function catatanByPenulis(username: string) {
  return CATATAN.filter((c) => c.penulis === username).sort((a, b) =>
    b.tanggal.localeCompare(a.tanggal),
  );
}

export function catatanTerbaru(n = 5) {
  return [...CATATAN]
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
    .slice(0, n);
}

export function catatanTerpopuler(n = 3) {
  return [...CATATAN].sort((a, b) => b.disukai - a.disukai).slice(0, n);
}

export function statistikPengguna(username: string) {
  const list = catatanByPenulis(username);
  const terverifikasi = list.filter((c) => c.status === "Terverifikasi").length;
  return {
    jumlah: list.length,
    terverifikasi,
    persenVerif: list.length ? Math.round((terverifikasi / list.length) * 100) : 0,
    dibaca: list.reduce((s, c) => s + c.dibaca, 0),
    disukai: list.reduce((s, c) => s + c.disukai, 0),
    matkul: Array.from(new Set(list.map((c) => c.matkul))),
  };
}

export function kontributorTeratas(n = 4) {
  return [...PENGGUNA]
    .map((p) => ({ ...p, stat: statistikPengguna(p.username) }))
    .sort((a, b) => b.stat.disukai - a.stat.disukai)
    .slice(0, n);
}

export function kontributorMatkul(slug: string) {
  const usernames = Array.from(
    new Set(catatanByMatkul(slug).map((c) => c.penulis)),
  );
  return usernames
    .map((u) => getPengguna(u))
    .filter((p): p is Pengguna => Boolean(p));
}

export function ringkasanSitus() {
  return {
    catatan: CATATAN.length,
    matkul: MATKUL.length,
    kontributor: PENGGUNA.length,
    dibaca: CATATAN.reduce((s, c) => s + c.dibaca, 0),
  };
}

/* ---------- Format ---------- */

const BULAN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export function formatTanggal(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${BULAN[m - 1]} ${y}`;
}

export function formatAngka(n: number) {
  if (n < 1000) return String(n);
  const v = (n / 1000).toFixed(1);
  return `${v.endsWith(".0") ? v.slice(0, -2) : v.replace(".", ",")}rb`;
}

export function inisial(nama: string) {
  return nama
    .split(" ")
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();
}
