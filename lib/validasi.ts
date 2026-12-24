import type { IkonMatkul } from "./data";
import type { Warna } from "./warna";

/**
 * Validasi input API (batas kepercayaan). Tanpa dependensi supaya bisa
 * dipakai route handler, skema Drizzle, dan tes `node --test`.
 * Hanya kunci yang ada di skema yang dikembalikan, jadi field liar
 * seperti `peran` dari klien otomatis dibuang.
 */

export const PERAN = ["mahasiswa", "admin"] as const;
export const WARNA = ["teal", "amber", "rose", "blue", "violet", "coral"] as const satisfies readonly Warna[];
export const IKON = [
  "tree",
  "database",
  "code",
  "network",
  "cpu",
  "math",
  "chart",
  "cursor",
  "book",
  "chat",
  "camera",
  "brain",
] as const satisfies readonly IkonMatkul[];
export const STATUS_CATATAN = ["Ditinjau", "Terverifikasi", "Ditolak"] as const;
export const KATEGORI_LAPORAN = ["spam", "plagiat", "tidak-pantas", "salah-matkul", "lainnya"] as const;
export const STATUS_LAPORAN = ["Terbuka", "Selesai", "Ditolak"] as const;

type Aturan<T> = (v: unknown) => { v: T } | string;
export type Skema = Record<string, Aturan<unknown>>;
type Galat = Record<string, string>;
type Data<S> = { [K in keyof S]: S[K] extends Aturan<infer T> ? T : never };
export type Hasil<T> = { ok: true; data: T } | { ok: false; galat: Galat };

const teks = (min: number, max: number): Aturan<string> => (v) => {
  const s = typeof v === "string" ? v.trim() : v == null ? "" : null;
  if (s === null) return "Harus berupa teks.";
  return s.length >= min && s.length <= max ? { v: s } : `Panjang ${min}–${max} karakter.`;
};

// sandi tidak di-trim: spasi di awal/akhir tetap bagian dari sandi
const sandi = (min: number): Aturan<string> => (v) =>
  typeof v === "string" && v.length >= min && v.length <= 128
    ? { v }
    : `Sandi ${min}–128 karakter.`;

const bulat = (min: number, max: number): Aturan<number> => (v) => {
  const n = typeof v === "number" || (typeof v === "string" && v.trim() !== "") ? Number(v) : NaN;
  return Number.isInteger(n) && n >= min && n <= max ? { v: n } : `Bilangan bulat ${min}–${max}.`;
};

const pola = (re: RegExp, pesan: string, ubah = (s: string) => s): Aturan<string> => (v) => {
  const s = typeof v === "string" ? ubah(v.trim()) : "";
  return re.test(s) ? { v: s } : pesan;
};

const salahSatu = <T extends string>(daftar: readonly T[]): Aturan<T> => (v) =>
  daftar.includes(v as T) ? { v: v as T } : `Pilih salah satu: ${daftar.join(", ")}.`;

// tag boleh "a, b" (form) atau ["a","b"] (JSON)
const tag: Aturan<string[]> = (v) => {
  const arr = Array.isArray(v) ? v : typeof v === "string" ? v.split(",") : v == null ? [] : null;
  if (!arr || arr.some((t) => typeof t !== "string")) return "Tag harus teks.";
  const bersih = [...new Set(arr.map((t: string) => t.trim()).filter(Boolean))];
  return bersih.length <= 8 && bersih.every((t) => t.length <= 30) ? { v: bersih } : "Maksimal 8 tag, masing-masing ≤ 30 karakter.";
};

export function periksa<S extends Record<string, Aturan<unknown>>>(skema: S, input: unknown): Hasil<Data<S>>;
export function periksa<S extends Record<string, Aturan<unknown>>>(skema: S, input: unknown, parsial: true): Hasil<Partial<Data<S>>>;
export function periksa(skema: Record<string, Aturan<unknown>>, input: unknown, parsial = false) {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, galat: { _: "Body harus objek JSON." } };
  }
  const obj = input as Record<string, unknown>;
  const data: Record<string, unknown> = {};
  const galat: Galat = {};
  for (const [k, aturan] of Object.entries(skema)) {
    if (parsial && obj[k] === undefined) continue;
    const r = aturan(obj[k]);
    if (typeof r === "string") galat[k] = r;
    else data[k] = r.v;
  }
  if (Object.keys(galat).length) return { ok: false, galat };
  if (parsial && !Object.keys(data).length) return { ok: false, galat: { _: "Tidak ada field yang diubah." } };
  return { ok: true, data };
}

export const SKEMA = {
  semester: { nomor: bulat(1, 14), nama: teks(3, 40) },
  matkul: {
    // kode resmi UMS bisa panjang (SIF3251301, KOM50643) atau kode Camat (TI407, TIP001)
    kode: pola(/^[A-Z]{2,4}\d{3,8}$/, "Format kode mis. SIF3251301 atau TI407.", (s) => s.toUpperCase()),
    nama: teks(3, 100),
    semester: bulat(1, 14),
    sks: bulat(0, 8),
    dosen: teks(0, 100),
    prodi: teks(2, 60),
    deskripsi: teks(10, 300),
    warna: salahSatu(WARNA),
    ikon: salahSatu(IKON),
  },
  daftar: {
    username: pola(/^[a-z0-9](?:[a-z0-9-]{1,28})[a-z0-9]$/, "3–30 huruf kecil, angka, atau tanda hubung.", (s) => s.toLowerCase()),
    nama: teks(3, 60),
    email: pola(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email tidak valid.", (s) => s.toLowerCase()),
    password: sandi(8),
  },
  masuk: {
    email: pola(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email tidak valid.", (s) => s.toLowerCase()),
    password: sandi(1),
  },
  catatan: {
    matkul: pola(/^[a-z0-9-]{1,80}$/, "Pilih mata kuliahnya dulu."),
    judul: teks(5, 150),
    pertemuan: bulat(1, 16),
    isi: teks(30, 20000),
    tag,
  },
  moderasiCatatan: { status: salahSatu(STATUS_CATATAN) },
  laporan: {
    catatan: teks(1, 200),
    kategori: salahSatu(KATEGORI_LAPORAN),
    keterangan: teks(0, 500),
  },
  moderasiLaporan: { status: salahSatu(STATUS_LAPORAN) },
};

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}
