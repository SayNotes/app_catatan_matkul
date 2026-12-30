"use client";

import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Fragment, useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ArrowSquareOut,
  Books,
  CalendarBlank,
  CaretRight,
  CheckCircle,
  Clock,
  DotsThree,
  Flag,
  MagnifyingGlass,
  Notebook,
  Plus,
  SignOut,
  SquaresFour,
  Users,
  XCircle,
} from "@phosphor-icons/react/dist/ssr";
import type { IkonMatkul, MataKuliah } from "@/lib/data";
import { IKON, type AKSI_LAPORAN, type AKSI_MODERASI, STATUS_CATATAN, STATUS_LAPORAN, WARNA } from "@/lib/validasi";
import { palet, type Warna } from "@/lib/warna";
import { Avatar } from "./avatar";
import { DaftarBerhalaman } from "./daftar-berhalaman";
import { EmptyState } from "./empty-state";
import { IkonMatkulIcon } from "./ikon-matkul";
import {
  api,
  DITOLAK,
  GagalMuat,
  keluarAkun,
  PesanMengambang,
  UBAH,
  useData,
  type Aksi,
  type Galat,
  type Pesan,
} from "./data-klien";
import { PosterCatatan, SampulCatatan } from "./poster";
import { LABEL_KATEGORI } from "./tombol-lapor";

type Semester = { nomor: number; nama: string; jumlahMatkul: number };
export type StatusCatatan = (typeof STATUS_CATATAN)[number];
type StatusLaporan = (typeof STATUS_LAPORAN)[number];
type CatatanAdmin = {
  id: string;
  judul: string;
  pertemuan: number;
  status: StatusCatatan;
  matkul: { slug: string; nama: string; warna: Warna; ikon: IkonMatkul };
  penulis: { username: string; nama: string };
  diperbarui: string;
};
type Laporan = {
  id: number;
  kategori: keyof typeof LABEL_KATEGORI;
  keterangan: string;
  status: StatusLaporan;
  dibuat: string;
  pelapor: { username: string; nama: string };
};
/** Semua laporan untuk satu catatan. */
type GrupLaporan = {
  catatan: { id: string; judul: string; status: StatusCatatan };
  terbuka: number;
  laporan: Laporan[];
};

const WARNA_KATEGORI: Record<Laporan["kategori"], Warna> = {
  hak_cipta: "rose",
  buatan_ai: "teal",
  tidak_pantas: "coral",
  salah_kategori: "blue",
  berkas_rusak: "amber",
  lainnya: "violet",
};

const tanggal = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

/* ---------------- kerangka ---------------- */

const MENU = [
  { href: "/admin", label: "Ringkasan", Icon: SquaresFour },
  { href: "/admin/laporan", label: "Laporan", Icon: Flag, hitung: "laporan" },
  { href: "/admin/catatan", label: "Moderasi catatan", Icon: Notebook, hitung: "catatan" },
  { href: "/admin/pengguna", label: "Pengguna", Icon: Users },
  { href: "/admin/matkul", label: "Mata kuliah", Icon: Books },
  { href: "/admin/semester", label: "Semester", Icon: CalendarBlank },
] as const;

const tombolIkon =
  "grid size-10 place-items-center rounded-[3px] text-kertas-soft transition-colors hover:bg-kertas/10 hover:text-kertas active:translate-y-px";

/** Lebar isi yang sama untuk kepala halaman dan lembar-lembarnya. */
const WADAH = "mx-auto w-full max-w-6xl px-5 sm:px-10";
/** Tombol kecil di baris daftar: tingginya 36px, daerah sentuhnya 44px. */
const tombolBaris =
  "relative inline-flex h-9 shrink-0 items-center justify-center rounded-[3px] px-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:-inset-y-1 active:translate-y-px disabled:pointer-events-none disabled:opacity-45";
const garis = "border border-isian/50 bg-lembar text-ink hover:border-ink";
const isi = "bg-ink text-lembar hover:bg-lampu hover:text-malam";

export function MemuatShell() {
  return (
    <div className="flex min-h-screen flex-col bg-malam pt-56 lg:pl-[260px]" role="status">
      <span className="sr-only">Memuat dashboard…</span>
      <div className="flex-1 bg-kertas motion-safe:animate-pulse" />
    </div>
  );
}

/** Kerangka dashboard: dinding malam di kiri dan atas, meja kertas di sisanya. Terpisah dari navbar/footer situs. */
export function ShellAdmin({ nama, children }: { nama: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [jumlah, setJumlah] = useState({ laporan: 0, catatan: 0 });
  const menuRef = useRef<HTMLElement>(null);
  const [gagalKeluar, setGagalKeluar] = useState<Pesan>(null);
  const tutupGagalKeluar = useCallback(() => setGagalKeluar(null), []);

  // peran bisa dicabut saat panel terbuka: layout mengeceknya lagi di server
  useEffect(() => {
    const cekUlang = () => router.refresh();
    window.addEventListener(DITOLAK, cekUlang);
    return () => window.removeEventListener(DITOLAK, cekUlang);
  }, [router]);

  useEffect(() => {
    const hitung = () =>
      Promise.all([api("/api/laporan?status=Terbuka"), api("/api/catatan?status=Menunggu")]).then(
        ([l, c]) => setJumlah({ laporan: l.length, catatan: c.length }),
        () => {},
      );
    hitung();
    window.addEventListener(UBAH, hitung);
    return () => window.removeEventListener(UBAH, hitung);
  }, []);

  // di HP menu jadi strip geser: item aktif ditaruh di tengah, juga setelah angkanya datang dan lebarnya berubah
  useEffect(() => {
    const strip = menuRef.current;
    const item = strip?.querySelector('[aria-current="page"]')?.getBoundingClientRect();
    if (!strip || !item) return;
    const kotak = strip.getBoundingClientRect();
    strip.scrollLeft += item.left + item.width / 2 - (kotak.left + kotak.width / 2);
  }, [pathname, jumlah]);

  async function keluar() {
    setGagalKeluar(null);
    try {
      await keluarAkun();
    } catch (e) {
      setGagalKeluar({ teks: (e as Error).message, galat: true });
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-malam lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="flex min-w-0 flex-col px-5 pt-4 pb-2 text-kertas lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:pt-8 lg:pb-6">
        <div className="flex items-center justify-between lg:px-3">
          <Link href="/" aria-label="Camat, ke beranda" className="stiker-logo block">
            <Image src="/brand/camat-logo.webp" alt="" width={480} height={242} priority className="h-auto w-[76px] lg:w-[104px]" />
          </Link>
          <div className="flex gap-1 lg:hidden">
            <Link href="/cari" aria-label="Cari catatan" title="Cari catatan" className={tombolIkon}>
              <MagnifyingGlass size={18} aria-hidden />
            </Link>
            <button type="button" onClick={keluar} aria-label="Keluar" title="Keluar" className={tombolIkon}>
              <SignOut size={18} aria-hidden />
            </button>
          </div>
        </div>

        <Form
          role="search"
          action="/cari"
          className="mt-8 hidden h-10 items-center gap-2 rounded-[3px] border border-kertas/40 bg-malam-2 px-3.5 focus-within:outline-2 focus-within:outline-lampu lg:flex"
        >
          <MagnifyingGlass size={16} aria-hidden className="shrink-0 text-kertas-soft" />
          <input
            name="q"
            type="search"
            enterKeyHint="search"
            maxLength={120}
            aria-label="Cari catatan"
            placeholder="Cari catatan"
            className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none! placeholder:text-kertas-soft/80"
          />
        </Form>

        <nav ref={menuRef} aria-label="Dashboard" className="-mx-5 mt-3 overflow-x-auto px-5 py-1 [scrollbar-width:none] lg:mx-0 lg:mt-6 lg:overflow-visible lg:px-0">
          <ul className="flex gap-1 lg:flex-col">
            {MENU.map((m) => {
              const aktif = m.href === "/admin" ? pathname === m.href : pathname.startsWith(m.href);
              const n = "hitung" in m ? jumlah[m.hitung] : 0;
              return (
                <li key={m.href} className="shrink-0">
                  <Link
                    href={m.href}
                    aria-current={aktif ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-[3px] px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors active:translate-y-px ${
                      aktif ? "label-kertas lg:-rotate-1" : "text-kertas-soft hover:bg-kertas/10 hover:text-kertas"
                    }`}
                  >
                    <m.Icon size={18} aria-hidden weight={aktif ? "fill" : "regular"} />
                    {m.label}
                    {n > 0 && (
                      <span className="relative ml-auto grid h-5 min-w-5 place-items-center rounded-[3px] bg-lampu px-1.5 text-[11px] font-bold text-malam tabular-nums">
                        <span aria-hidden>{n}</span>
                        <span className="sr-only">, {n} menunggu</span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto hidden pt-8 lg:block">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-[3px] px-3.5 py-2.5 text-sm font-medium text-kertas-soft transition-colors hover:bg-kertas/10 hover:text-kertas active:translate-y-px"
          >
            <ArrowSquareOut size={18} aria-hidden /> Lihat situs
          </Link>
          <div className="mt-3 flex items-center gap-3 border-t border-kertas/15 pt-5 pl-2">
            <Avatar nama={nama} warna="violet" size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{nama}</p>
              <p className="text-xs text-kertas-soft/80">Admin</p>
            </div>
            <button type="button" onClick={keluar} aria-label="Keluar" title="Keluar" className={tombolIkon}>
              <SignOut size={18} aria-hidden />
            </button>
          </div>
        </div>
      </aside>

      {/* ruang tambahan selama ada pesan mengambang, supaya tombol terbawah tetap bisa digulir ke atasnya */}
      <main tabIndex={-1} className="flex min-w-0 flex-1 flex-col bg-kertas text-ink outline-none! has-[[data-pesan]]:pb-28">
        {children}
        <PesanMengambang pesan={gagalKeluar} tutup={tutupGagalKeluar} />
      </main>
    </div>
  );
}

/** Jejak untuk halaman di bawah sebuah menu, misalnya layar tinjau. `judul` = halaman yang sedang dibuka. */
export function RemahAdmin({ judul }: { judul: string }) {
  const pathname = usePathname();
  const menu = MENU.findLast((m) => pathname.startsWith(m.href)) ?? MENU[0];
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex min-w-0 items-center gap-2 text-sm text-kertas-soft">
        {[{ href: "/admin", label: "Admin" }, menu].map((m) => (
          <Fragment key={m.href}>
            <li className="shrink-0">
              <Link href={m.href} className="underline-offset-4 transition-colors hover:text-kertas hover:underline">
                {m.label}
              </Link>
            </li>
            <li aria-hidden className="shrink-0">
              <CaretRight size={12} />
            </li>
          </Fragment>
        ))}
        <li aria-current="page" className="min-w-0 truncate font-medium text-kertas">
          {judul}
        </li>
      </ol>
    </nav>
  );
}

/**
 * Judul di latar malam, isinya lembar-lembar di atas kertas (padanan HalamanKertas untuk dashboard).
 * `pita` = tinggi latar malam yang masih menyambung di belakang lembar pertama.
 */
export function HalamanAdmin({
  judul,
  sub,
  pita = "h-28",
  children,
}: {
  judul: string;
  sub: string;
  pita?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="bg-malam text-kertas">
        <div className={`${WADAH} pt-6 pb-8 lg:pt-14 lg:pb-10`}>
          <h1 className="text-[36px] leading-[1.05] font-bold tracking-tight text-balance sm:text-[52px]">{judul}</h1>
          <p className="mt-3 max-w-[56ch] text-kertas-soft/85 sm:text-lg">{sub}</p>
        </div>
      </header>
      <div className="relative flex-1 pb-20">
        <div aria-hidden className={`absolute inset-x-0 top-0 bg-malam ${pita}`} />
        <div className={`relative space-y-8 ${WADAH}`}>{children}</div>
      </div>
    </>
  );
}

/** Selembar kertas dengan judul. `chips` = pembatas map yang menempel di tepi atasnya. */
export function Bagian({
  judul,
  aksi,
  chips,
  children,
}: {
  judul: string;
  aksi?: React.ReactNode;
  chips?: React.ReactNode;
  children: React.ReactNode;
}) {
  const id = useId();
  return (
    <section aria-labelledby={id}>
      {chips}
      <div className="bg-lembar px-5 pt-5 pb-6 shadow-kertas sm:px-8 sm:pt-6 sm:pb-8">
        <div className="mb-4 flex min-h-10 items-center justify-between gap-3">
          <h2 id={id} className="text-[22px] leading-tight font-bold tracking-tight">
            {judul}
          </h2>
          {aksi}
        </div>
        {children}
      </div>
    </section>
  );
}

const tombolKepala = `${tombolBaris} ${garis} gap-1.5 aria-expanded:border-ink`;

/** Saringan sebagai pembatas map: yang terpilih menyatu dengan lembar di bawahnya. */
function Chips<T extends string>({
  label,
  nilai,
  opsi,
  ubah,
}: {
  label: string;
  nilai: T;
  opsi: { v: T; l: string }[];
  ubah: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-0.5 overflow-x-auto [scrollbar-width:none]">
      {opsi.map((o) => (
        <button
          key={o.v}
          type="button"
          aria-pressed={nilai === o.v}
          onClick={() => ubah(o.v)}
          className={`h-11 shrink-0 rounded-t-[4px] px-4 text-[13px] font-semibold whitespace-nowrap transition-colors focus-visible:-outline-offset-4! ${
            nilai === o.v ? "bg-lembar text-ink" : "bg-malam-2 text-kertas-soft hover:text-lampu"
          }`}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

/** Baris-baris kosong selama daftarnya dimuat. */
function Memuat() {
  return (
    <div className="divide-y divide-line border-y border-line" role="status">
      <span className="sr-only">Memuat…</span>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-4 py-4 motion-safe:animate-pulse">
          <span className="h-[54px] w-24 shrink-0 bg-chip" />
          <span className="h-4 w-1/2 bg-chip" />
        </div>
      ))}
    </div>
  );
}

const PER_HALAMAN = 20;

/** Memuat / gagal / kosong / isi untuk daftar berbaris. `batas` = cuplikan tanpa paginasi. */
function Daftar<T>({
  q,
  kosong,
  batas,
  children,
}: {
  q: { data: T[] | null; gagal: string; muat: () => unknown };
  /** Tanpa `judul`, cukup sebaris teks. */
  kosong: { judul?: string; teks: string };
  batas?: number;
  children: (item: T) => React.ReactNode;
}) {
  const [halaman, setHalaman] = useState(1);
  const total = Math.max(1, Math.ceil((q.data?.length ?? 0) / PER_HALAMAN));
  // isi halaman terakhir baru saja habis
  if (q.data && halaman > total) setHalaman(total);

  if (q.gagal) return <GagalMuat pesan={q.gagal} muat={q.muat} />;
  if (!q.data) return <Memuat />;
  if (!q.data.length) {
    return kosong.judul ? (
      <EmptyState judul={kosong.judul} teks={kosong.teks} className="shadow-none!" />
    ) : (
      <p className="max-w-[60ch] text-sm text-ink-soft">{kosong.teks}</p>
    );
  }
  const awal = batas ? 0 : (halaman - 1) * PER_HALAMAN;
  return (
    <DaftarBerhalaman halaman={halaman} total={batas ? 1 : total} onPilih={setHalaman} className="scroll-mt-4">
      <div className="divide-y divide-line border-t border-line">
        {q.data.slice(awal, awal + (batas ?? PER_HALAMAN)).map(children)}
      </div>
    </DaftarBerhalaman>
  );
}

/* ---------------- baris dengan aksi ---------------- */

type ItemMenu = {
  label: string;
  jalankan: (alasan: string) => void;
  nonaktif?: boolean;
  bahaya?: boolean;
  konfirmasi?: string;
  /** minta alasan dulu; dikirim ke kontributor (AB-10) */
  butuhAlasan?: boolean;
};

/** onInput isian alasan: spasi saja ditahan di form, sama dengan aturan server (AB-10). */
export function wajibBeralasan(e: React.InputEvent<HTMLTextAreaElement>) {
  const t = e.currentTarget;
  t.setCustomValidity(t.value.trim() ? "" : "Isi alasannya dulu. Alasan ini dikirim ke kontributor.");
}

/** Satu benda di daftar: isinya, tombol utamanya, dan aksi lain yang dibuka di tempat. `tegak` = kolom poster. */
function ItemAksi({
  nama,
  utama,
  menu,
  tegak = false,
  children,
}: {
  /** Dibaca di tombol aksinya, dan nama untuk seluruh bendanya. */
  nama: string;
  utama?: React.ReactNode;
  menu: ItemMenu[];
  tegak?: boolean;
  children: React.ReactNode;
}) {
  const [buka, setBuka] = useState(false);
  const [minta, setMinta] = useState<ItemMenu | null>(null);
  const menuId = useId();
  const pemicu = useRef<HTMLButtonElement>(null);

  function tutup() {
    setBuka(false);
    setMinta(null);
    pemicu.current?.focus();
  }

  return (
    <article aria-label={nama} onKeyDown={(e) => e.key === "Escape" && buka && tutup()} className={tegak ? "min-w-0" : "py-4"}>
      <div className={tegak ? "" : "flex flex-wrap items-center gap-x-6 gap-y-3"}>
        <div className={tegak ? "" : "min-w-0 flex-1 basis-[min(100%,20rem)]"}>{children}</div>
        <div className={`flex items-center gap-2 ${tegak ? "mt-2" : "w-full sm:w-auto"}`}>
          {utama}
          <button
            ref={pemicu}
            type="button"
            aria-label={`Aksi untuk ${nama}`}
            aria-expanded={buka}
            aria-controls={menuId}
            onClick={() => {
              setBuka((v) => !v);
              setMinta(null);
            }}
            className="relative ml-auto grid size-9 shrink-0 place-items-center rounded-[3px] text-ink transition-colors after:absolute after:-inset-1 hover:bg-chip active:translate-y-px aria-expanded:bg-chip"
          >
            <DotsThree size={22} weight="bold" aria-hidden />
          </button>
        </div>
      </div>
      {buka && minta && (
        <form
          id={menuId}
          className="mt-3 max-w-xl bg-chip p-4"
          onSubmit={(e) => {
            e.preventDefault();
            const alasan = String(new FormData(e.currentTarget).get("alasan")).trim();
            tutup();
            minta.jalankan(alasan);
          }}
        >
          <label htmlFor={`${menuId}-alasan`} className="text-sm font-semibold text-ink">
            Alasan <span className="font-normal text-ink-soft">(dikirim ke kontributor)</span>
          </label>
          <textarea
            id={`${menuId}-alasan`}
            name="alasan"
            required
            autoFocus
            rows={2}
            maxLength={300}
            onInput={wajibBeralasan}
            className="mt-1.5 w-full rounded-[3px] border border-isian bg-lembar px-3 py-2 text-base outline-none focus:border-ink sm:text-sm"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="submit" className={`${tombolBaris} ${minta.bahaya ? "bg-danger text-lembar hover:bg-ink" : isi}`}>
              {minta.label}
            </button>
            <button type="button" onClick={tutup} className={`${tombolBaris} ${garis}`}>
              Batal
            </button>
          </div>
        </form>
      )}
      {buka && !minta && (
        <div id={menuId} className={`mt-3 flex flex-wrap gap-2 ${tegak ? "" : "sm:justify-end"}`}>
          {menu.map((m) => (
            <button
              key={m.label}
              type="button"
              disabled={m.nonaktif}
              onClick={() => {
                if (m.konfirmasi && !confirm(m.konfirmasi)) return;
                if (m.butuhAlasan) return setMinta(m);
                tutup();
                m.jalankan("");
              }}
              className={`${tombolBaris} ${m.bahaya ? "border border-danger/50 bg-lembar text-danger hover:border-danger hover:bg-danger-soft" : garis}`}
            >
              {m.label}
            </button>
          ))}
        </div>
      )}
    </article>
  );
}

const NADA = {
  Disetujui: "ok",
  Ditindaklanjuti: "ok",
  Menunggu: "wait",
  Terbuka: "wait",
  Ditolak: "danger",
  Disembunyikan: "danger",
  Dihapus: "danger",
} as const;

export function PilStatus({ status, awalan = "" }: { status: keyof typeof NADA; awalan?: string }) {
  const n = NADA[status];
  const Icon = n === "ok" ? CheckCircle : n === "wait" ? Clock : XCircle;
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap text-ink">
      <Icon size={16} weight="fill" aria-hidden className={n === "ok" ? "text-ok" : n === "wait" ? "text-wait" : "text-danger"} />
      {awalan}
      {status}
    </span>
  );
}

function TautanCatatan({ id, judul, label, menonjol = false }: { id: string; judul: string; label: string; menonjol?: boolean }) {
  return (
    <Link href={`/admin/catatan/${id}`} aria-label={`${label} ${judul}`} className={`${tombolBaris} ${menonjol ? isi : garis}`}>
      {label}
    </Link>
  );
}

function BarisLaporan({ g, aksi }: { g: GrupLaporan; aksi: Aksi }) {
  const { catatan, laporan, terbuka } = g;
  // sama dengan aturan moderasi: hanya catatan yang tampil (atau sudah disembunyikan) yang bisa disembunyikan
  const bisaSembunyi = catatan.status === "Disetujui" || catatan.status === "Disembunyikan";
  const tangani = (a: (typeof AKSI_LAPORAN)[number], ok: string) => (alasan: string) =>
    aksi(() => api(`/api/catatan/${catatan.id}/laporan`, "POST", { aksi: a, alasan }), ok);
  // sama dengan akibatnya di lib/laporan.ts
  const akibatTolak =
    catatan.status === "Disetujui"
      ? "catatan tetap tampil"
      : catatan.status === "Disembunyikan"
        ? "catatan ditampilkan lagi"
        : `catatan masih berstatus ${catatan.status}`;
  return (
    <ItemAksi
      nama={catatan.judul}
      utama={
        <>
          <span className="sm:mr-4">
            <PilStatus status={catatan.status} awalan="Catatan " />
          </span>
          <TautanCatatan id={catatan.id} judul={catatan.judul} label="Lihat" />
        </>
      }
      menu={[
        { label: "Tolak laporan", nonaktif: !terbuka, jalankan: tangani("tolak", `Laporan ditolak, ${akibatTolak}.`) },
        {
          label: catatan.status === "Disembunyikan" ? "Tetap sembunyikan" : "Sembunyikan catatan",
          nonaktif: !terbuka || !bisaSembunyi,
          butuhAlasan: true,
          jalankan: tangani("sembunyikan", "Catatan disembunyikan dan laporan ditindaklanjuti."),
        },
        {
          label: "Hapus catatan",
          bahaya: true,
          nonaktif: !terbuka,
          butuhAlasan: true,
          jalankan: tangani("hapus", "Catatan dihapus dan laporan ditindaklanjuti."),
        },
      ]}
    >
      <div className="flex gap-4 sm:gap-6">
        <p className="w-11 shrink-0 text-center sm:w-16">
          <span className="block font-poster text-[34px] leading-none tabular-nums sm:text-[44px]">{laporan.length}</span>
          <span className="mt-1 block text-xs text-ink-soft">laporan</span>
        </p>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[15px] leading-snug font-semibold [overflow-wrap:anywhere]">{catatan.judul}</h3>
          <p className="mt-0.5 text-[13px] text-ink-soft">
            Sejak {tanggal(laporan[0].dibuat)}, {terbuka ? `${terbuka} belum ditangani` : "sudah ditangani"}
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label={`Daftar laporan untuk ${catatan.judul}`}
            className="mt-3 max-h-48 overflow-y-auto focus-visible:-outline-offset-2!"
          >
            <ul className="space-y-2.5 text-[13px] leading-relaxed text-ink-soft [overflow-wrap:anywhere]">
              {laporan.map((l) => {
                const w = palet(WARNA_KATEGORI[l.kategori]);
                return (
                  <li key={l.id}>
                    <span className="mr-1.5 inline-block px-1.5 text-xs leading-5 font-semibold" style={{ background: w.soft, color: w.pekat }}>
                      {LABEL_KATEGORI[l.kategori]}
                    </span>
                    dari <span className="font-medium text-ink">{l.pelapor.nama}</span>, {l.status.toLowerCase()}
                    {l.keterangan && <span className="mt-0.5 block text-ink">“{l.keterangan}”</span>}
                  </li>
                );
              })}
            </ul>
          </div>
          {terbuka > 0 && (catatan.status === "Menunggu" || catatan.status === "Ditolak") && (
            <p className="mt-3 text-[13px] leading-relaxed text-ink">
              Catatan ini sedang tidak tampil, jadi tidak perlu disembunyikan.{" "}
              <Link href={`/admin/catatan/${catatan.id}`} className="font-semibold underline underline-offset-2">
                {catatan.status === "Menunggu" ? "Tinjau catatannya" : "Lihat tinjauannya"}
              </Link>
            </p>
          )}
        </div>
      </div>
    </ItemAksi>
  );
}

/** `diperbarui` ikut dikirim supaya keputusan tidak jatuh ke versi yang belum dilihat admin (AB-02). */
export const moderasi = (c: { id: string; diperbarui: string }, aksi: (typeof AKSI_MODERASI)[number], alasan = "") =>
  api(`/api/catatan/${c.id}/moderasi`, "POST", { aksi, alasan, versi: c.diperbarui }).catch((e) => {
    if (e.status === 409) window.dispatchEvent(new Event(UBAH)); // datanya basi: tampilkan yang terbaru
    throw e;
  });

/** Aksi moderasi untuk satu catatan; yang tidak berlaku untuk statusnya dimatikan. */
function menuCatatan(c: CatatanAdmin, aksi: Aksi): ItemMenu[] {
  const ubah = (a: (typeof AKSI_MODERASI)[number], ok: string) => (alasan: string) => aksi(() => moderasi(c, a, alasan), ok);
  return [
    { label: "Setujui", nonaktif: c.status !== "Menunggu", jalankan: ubah("setujui", "Catatan disetujui.") },
    { label: "Tolak", nonaktif: c.status !== "Menunggu", butuhAlasan: true, jalankan: ubah("tolak", "Catatan ditolak.") },
    c.status === "Disembunyikan"
      ? { label: "Pulihkan", jalankan: ubah("pulihkan", "Catatan ditampilkan lagi.") }
      : {
          label: "Sembunyikan",
          nonaktif: c.status !== "Disetujui",
          butuhAlasan: true,
          jalankan: ubah("sembunyikan", "Catatan disembunyikan."),
        },
    {
      label: "Hapus",
      bahaya: true,
      nonaktif: c.status === "Dihapus",
      butuhAlasan: true,
      jalankan: ubah("hapus", "Catatan dihapus."),
    },
  ];
}

/** Data API admin dalam bentuk yang dipakai poster. */
const untukPoster = (c: CatatanAdmin) => ({ id: c.id, judul: c.judul, pertemuan: c.pertemuan, matkulDetail: c.matkul });

function BarisCatatan({ c, aksi }: { c: CatatanAdmin; aksi: Aksi }) {
  return (
    <ItemAksi
      nama={c.judul}
      utama={
        <>
          <span className="sm:w-32">
            <PilStatus status={c.status} />
          </span>
          <TautanCatatan id={c.id} judul={c.judul} label={c.status === "Menunggu" ? "Tinjau" : "Lihat"} />
        </>
      }
      menu={menuCatatan(c, aksi)}
    >
      <div className="flex items-center gap-4">
        <SampulCatatan c={untukPoster(c)} varian={c.pertemuan} className="w-24 shrink-0" />
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[15px] leading-snug font-semibold [overflow-wrap:anywhere]">{c.judul}</h3>
          <p className="mt-0.5 text-[13px] text-ink-soft [overflow-wrap:anywhere]">
            {c.matkul.nama}, pertemuan {c.pertemuan}
          </p>
          <p className="text-[13px] text-ink-soft [overflow-wrap:anywhere]">oleh {c.penulis.nama}</p>
        </div>
      </div>
    </ItemAksi>
  );
}

/** Satu poster di antrean. Yang paling lama menunggu (`giliran`) mendapat tombol utama. */
function PosterAntrean({ c, varian, giliran, aksi }: { c: CatatanAdmin; varian: number; giliran: boolean; aksi: Aksi }) {
  return (
    <ItemAksi
      tegak
      nama={c.judul}
      utama={<TautanCatatan id={c.id} judul={c.judul} label="Tinjau" menonjol={giliran} />}
      menu={menuCatatan(c, aksi)}
    >
      <Link
        href={`/admin/catatan/${c.id}`}
        tabIndex={-1}
        className="relative block aspect-2/3 shadow-poster transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1.5"
      >
        <PosterCatatan c={untukPoster(c)} varian={varian} />
      </Link>
      {/* tinggi tetap supaya tombol di bawahnya sejajar, satu atau dua baris namanya */}
      <div className="mt-4 min-h-16">
        <p className="line-clamp-2 text-[15px] leading-snug font-semibold">{c.matkul.nama}</p>
        <p className="mt-0.5 truncate text-[13px] text-ink-soft">oleh {c.penulis.nama}</p>
      </div>
    </ItemAksi>
  );
}

const POSTER_ANTREAN = 4;
const kisiPoster = "grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 md:grid-cols-4";

/** Catatan yang menunggu tinjauan, digantung sebagai poster dari yang paling lama. */
function Antrean({ q }: { q: ReturnType<typeof useData<CatatanAdmin[]>> }) {
  const id = useId();
  const kosong = q.data?.length === 0;
  return (
    <section aria-labelledby={id}>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-kertas">
        <h2 id={id} className="text-[22px] leading-tight font-bold tracking-tight">
          {kosong ? "Semua catatan sudah ditinjau" : `Menunggu tinjauan${q.data ? ` (${q.data.length})` : ""}`}
        </h2>
        <Link href="/admin/catatan" className="text-sm font-semibold text-lampu underline-offset-4 hover:underline">
          Semua catatan
        </Link>
      </div>
      {q.gagal && !q.data ? (
        <GagalMuat pesan={q.gagal} muat={q.muat} />
      ) : !q.data ? (
        <div role="status" className={kisiPoster}>
          <span className="sr-only">Memuat antrean…</span>
          {Array.from({ length: POSTER_ANTREAN }, (_, i) => (
            <div key={i} className="aspect-2/3 bg-malam-2 motion-safe:animate-pulse" />
          ))}
        </div>
      ) : kosong ? (
        <p className="text-sm text-kertas-soft">Catatan baru dari halaman Kirim Catatan akan menunggu di sini.</p>
      ) : (
        <div className={kisiPoster}>
          {q.data.slice(0, POSTER_ANTREAN).map((c, i) => (
            <PosterAntrean key={c.id} c={c} varian={i} giliran={i === 0} aksi={q.aksi} />
          ))}
        </div>
      )}
    </section>
  );
}

/* ---------------- Ringkasan ---------------- */

export function Ringkasan() {
  const lap = useData<GrupLaporan[]>("/api/laporan?status=Terbuka");
  const cat = useData<CatatanAdmin[]>("/api/catatan?status=Menunggu");
  return (
    <>
      <Antrean q={cat} />
      <Bagian
        judul={`Catatan yang dilaporkan${lap.data ? ` (${lap.data.length})` : ""}`}
        aksi={
          <Link href="/admin/laporan" className={tombolKepala}>
            Semua laporan
          </Link>
        }
      >
        <Daftar q={lap} batas={3} kosong={{ teks: "Tidak ada laporan terbuka. Laporan dari tombol “Laporkan catatan” di halaman catatan muncul di sini." }}>
          {(g) => <BarisLaporan key={g.catatan.id} g={g} aksi={lap.aksi} />}
        </Daftar>
      </Bagian>
      <PesanMengambang pesan={lap.pesan} tutup={lap.tutupPesan} />
      <PesanMengambang pesan={cat.pesan} tutup={cat.tutupPesan} />
    </>
  );
}

/* ---------------- Laporan ---------------- */

export function ModerasiLaporan() {
  const [status, setStatus] = useState<StatusLaporan | "">("Terbuka");
  const q = useData<GrupLaporan[]>(`/api/laporan${status ? `?status=${status}` : ""}`);
  return (
    <Bagian
      judul="Daftar laporan"
      chips={
        <Chips
          label="Saring status laporan"
          nilai={status}
          ubah={setStatus}
          opsi={[...STATUS_LAPORAN.map((s) => ({ v: s, l: s })), { v: "" as const, l: "Semua" }]}
        />
      }
    >
      <PesanMengambang pesan={q.pesan} tutup={q.tutupPesan} />
      <Daftar key={status} q={q} kosong={{ judul: "Tidak ada laporan di sini", teks: "Pilih status lain untuk melihat laporan yang sudah ditangani." }}>
        {(g) => <BarisLaporan key={g.catatan.id} g={g} aksi={q.aksi} />}
      </Daftar>
    </Bagian>
  );
}

/* ---------------- Moderasi catatan ---------------- */

export function ModerasiCatatan() {
  const [status, setStatus] = useState<StatusCatatan | "">("Menunggu");
  const q = useData<CatatanAdmin[]>(`/api/catatan${status ? `?status=${status}` : ""}`);
  return (
    <Bagian
      judul="Daftar catatan"
      chips={
        <Chips
          label="Saring status catatan"
          nilai={status}
          ubah={setStatus}
          opsi={[...STATUS_CATATAN.map((s) => ({ v: s, l: s })), { v: "" as const, l: "Semua" }]}
        />
      }
    >
      <PesanMengambang pesan={q.pesan} tutup={q.tutupPesan} />
      <Daftar key={status} q={q} kosong={{ judul: "Tidak ada catatan di sini", teks: "Pilih status lain, atau tunggu kiriman catatan baru." }}>
        {(c) => <BarisCatatan key={c.id} c={c} aksi={q.aksi} />}
      </Daftar>
    </Bagian>
  );
}

/** Simpan form: galat per isian tinggal di form, galat lain dan keberhasilan lewat pesan mengambang. */
async function simpanForm(
  q: { aksi: Aksi; tutupPesan: () => void },
  setGalat: (g: Galat) => void,
  kirim: () => Promise<unknown>,
  ok: string,
) {
  setGalat({});
  q.tutupPesan();
  try {
    await kirim();
  } catch (e) {
    const { galat } = e as { galat?: Galat };
    if (!galat) return q.aksi(() => Promise.reject(e), ok);
    setGalat(galat);
    return false;
  }
  return q.aksi(async () => {}, ok);
}

function PesanForm({ galat }: { galat: Galat }) {
  if (!Object.keys(galat).length) return null;
  return (
    <p role="alert" className="w-full text-xs font-semibold text-danger">
      Periksa isian yang ditandai.
    </p>
  );
}

/* ---------------- Mata kuliah ---------------- */

const masukan =
  "mt-1.5 h-10 w-full rounded-[3px] border border-isian bg-lembar px-3 text-base sm:text-sm font-normal outline-none transition-colors focus:border-ink aria-[invalid=true]:border-danger";

function Isian({ label, name, galat, children }: { label: string; name: string; galat?: string; children: React.ReactNode }) {
  return (
    <div className="text-sm font-semibold">
      <label htmlFor={`f-${name}`}>{label}</label>
      {children}
      {galat && (
        <p id={`g-${name}`} className="mt-1 text-xs font-normal text-danger">
          {galat}
        </p>
      )}
    </div>
  );
}

/** Satu semester: nomornya besar di kiri, isinya di kanan. */
function Baris({ nomor, label, children }: { nomor: number; label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-3 border-t border-line py-5 last:pb-0 sm:grid-cols-[96px_minmax(0,1fr)]">
      <div className="flex items-baseline gap-3 sm:block">
        <span className="font-poster text-[40px] leading-none tabular-nums" aria-hidden>
          {nomor}
        </span>
        {label}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function KelolaMatkul() {
  const q = useData<MataKuliah[]>("/api/matkul");
  const { data: semester } = useData<Semester[]>("/api/semester");
  const [form, setForm] = useState<MataKuliah | "baru" | null>(null);
  const [sem, setSem] = useState("semua");
  const [galat, setGalat] = useState<Galat>({});
  const [proses, setProses] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const edit = form && form !== "baru" ? form : null;

  useEffect(() => {
    if (form) formRef.current?.scrollIntoView({ block: "nearest" });
  }, [form]);

  function buka(f: MataKuliah | "baru" | null) {
    setGalat({});
    setForm(f);
  }

  async function simpan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    setProses(true);
    const ok = await simpanForm(
      q,
      setGalat,
      () => (edit ? api(`/api/matkul/${edit.slug}`, "PATCH", d) : api("/api/matkul", "POST", d)),
      edit ? `${edit.nama} diperbarui.` : "Mata kuliah ditambahkan.",
    );
    setProses(false);
    if (ok) setForm(null);
  }

  const isian = (name: keyof MataKuliah, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Isian label={label} name={name} galat={galat[name]}>
      <input
        id={`f-${name}`}
        name={name}
        required
        defaultValue={edit?.[name] as string | number | undefined}
        aria-invalid={Boolean(galat[name])}
        aria-describedby={galat[name] ? `g-${name}` : undefined}
        className={masukan}
        {...props}
      />
    </Isian>
  );

  const pilih = (name: "semester" | "warna" | "ikon", label: string, opsi: { v: string | number; l: string }[], awal: string | number) => (
    <Isian label={label} name={name} galat={galat[name]}>
      <select
        id={`f-${name}`}
        name={name}
        required
        defaultValue={awal}
        aria-invalid={Boolean(galat[name])}
        aria-describedby={galat[name] ? `g-${name}` : undefined}
        className={masukan}
      >
        {name === "semester" && (
          <option value="" disabled>
            Pilih semester
          </option>
        )}
        {opsi.map((o) => (
          <option key={o.v} value={o.v}>
            {o.l}
          </option>
        ))}
      </select>
    </Isian>
  );

  const tampil = (semester ?? []).filter((s) => sem === "semua" || String(s.nomor) === sem);

  return (
    <Bagian
      judul="Mata kuliah per semester"
      aksi={
        <button type="button" onClick={() => buka(form === "baru" ? null : "baru")} aria-expanded={form === "baru"} className={tombolKepala}>
          <Plus size={14} weight="bold" aria-hidden /> Tambah
        </button>
      }
      chips={
        <Chips
          label="Saring semester"
          nilai={sem}
          ubah={setSem}
          opsi={[{ v: "semua", l: "Semua" }, ...(semester ?? []).map((s) => ({ v: String(s.nomor), l: s.nama }))]}
        />
      }
    >
      <PesanMengambang pesan={q.pesan} tutup={q.tutupPesan} />

      {form && (
        <form
          ref={formRef}
          key={edit?.slug ?? "baru"}
          onSubmit={simpan}
          noValidate
          className="mb-6 grid scroll-mt-4 gap-4 bg-chip p-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <h3 className="text-base font-semibold sm:col-span-2 lg:col-span-4">{edit ? `Ubah ${edit.nama}` : "Mata kuliah baru"}</h3>
          {isian("kode", "Kode", { placeholder: "SIF3251301 atau TI407" })}
          <div className="lg:col-span-2">{isian("nama", "Nama")}</div>
          {pilih("semester", "Semester", (semester ?? []).map((s) => ({ v: s.nomor, l: s.nama })), edit?.semester ?? (sem !== "semua" ? sem : ""))}
          {isian("sks", "SKS (0 = belum tahu)", { type: "number", min: 0, max: 8, inputMode: "numeric" })}
          {isian("dosen", "Dosen")}
          {isian("prodi", "Prodi")}
          <div className="grid grid-cols-2 gap-4">
            {pilih("warna", "Warna", WARNA.map((w) => ({ v: w, l: w })), edit?.warna ?? WARNA[0])}
            {pilih("ikon", "Ikon", IKON.map((i) => ({ v: i, l: i })), edit?.ikon ?? IKON[0])}
          </div>
          <div className="sm:col-span-2 lg:col-span-4">
            <Isian label="Deskripsi" name="deskripsi" galat={galat.deskripsi}>
              <textarea
                id="f-deskripsi"
                name="deskripsi"
                required
                rows={2}
                defaultValue={edit?.deskripsi}
                aria-invalid={Boolean(galat.deskripsi)}
                aria-describedby={galat.deskripsi ? "g-deskripsi" : undefined}
                className={`${masukan} h-auto py-2 leading-relaxed`}
              />
            </Isian>
          </div>
          <div className="flex flex-wrap gap-2 sm:col-span-2 lg:col-span-4">
            <PesanForm galat={galat} />
            <button type="submit" disabled={proses} className="h-10 rounded-[3px] bg-ink px-5 text-sm font-semibold text-lembar transition-colors hover:bg-lampu hover:text-malam active:translate-y-px disabled:opacity-60">
              {proses ? "Menyimpan…" : edit ? "Simpan perubahan" : "Tambah mata kuliah"}
            </button>
            <button type="button" onClick={() => buka(null)} className="h-10 rounded-[3px] border border-isian/50 bg-lembar px-5 text-sm font-semibold transition-colors hover:border-ink active:translate-y-px">
              Batal
            </button>
          </div>
        </form>
      )}

      {q.gagal && !q.data ? (
        <GagalMuat pesan={q.gagal} muat={q.muat} />
      ) : !q.data || !semester ? (
        <Memuat />
      ) : (
        tampil.map((s) => {
          const isi = q.data!.filter((m) => m.semester === s.nomor);
          return (
            <Baris key={s.nomor} nomor={s.nomor} label={<h3 className="text-[13px] font-medium text-ink-soft sm:mt-1.5">{s.nama}</h3>}>
              {isi.length ? (
                <div className="-my-4 divide-y divide-line">
                  {isi.map((m) => (
                    <BarisMatkul key={m.slug} m={m} ubah={() => buka(m)} aksi={q.aksi} />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-ink-soft">Belum ada mata kuliah.</p>
              )}
            </Baris>
          );
        })
      )}
    </Bagian>
  );
}

function BarisMatkul({ m, ubah, aksi }: { m: MataKuliah; ubah: () => void; aksi: Aksi }) {
  const nonaktif = m.aktif === false;
  const p = palet(m.warna);
  return (
    <ItemAksi
      nama={m.nama}
      utama={
        <span className="text-[13px] sm:w-44">
          {nonaktif ? (
            <span className="bg-danger-soft px-1.5 py-0.5 font-semibold text-danger">Nonaktif</span>
          ) : (
            <span className="text-ink-soft">{m.prodi}</span>
          )}
        </span>
      }
      menu={[
        { label: "Ubah", jalankan: ubah },
        {
          label: nonaktif ? "Aktifkan" : "Nonaktifkan",
          jalankan: () =>
            aksi(() => api(`/api/matkul/${m.slug}`, "PATCH", { aktif: nonaktif }), `${m.nama} ${nonaktif ? "diaktifkan" : "dinonaktifkan"}.`),
        },
        {
          label: "Hapus",
          bahaya: true,
          konfirmasi: `Hapus mata kuliah ${m.nama}?`,
          jalankan: () => aksi(() => api(`/api/matkul/${m.slug}`, "DELETE"), `${m.nama} dihapus.`),
        },
      ]}
    >
      <div className="flex gap-4">
        <span aria-hidden className="grid h-[60px] w-10 shrink-0 place-items-center" style={{ background: p.light, color: p.pekat }}>
          <IkonMatkulIcon ikon={m.ikon} size={22} weight="fill" />
        </span>
        <div className="min-w-0">
          <h4 className="text-[15px] leading-snug font-semibold [overflow-wrap:anywhere]">{m.nama}</h4>
          <p className="mt-0.5 text-[13px] text-ink-soft [overflow-wrap:anywhere]">
            {m.kode}
            {m.sks > 0 && ` (${m.sks} SKS)`}
            {m.dosen && `, ${m.dosen}`}
          </p>
          <p className="truncate text-[13px] text-ink-soft">{m.deskripsi}</p>
        </div>
      </div>
    </ItemAksi>
  );
}

/* ---------------- Semester ---------------- */

export function KelolaSemester() {
  const q = useData<Semester[]>("/api/semester");
  const [tambah, setTambah] = useState(false);
  const [galat, setGalat] = useState<Galat>({});

  const isian = (name: "nomor" | "nama", label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <Isian label={label} name={`s-${name}`} galat={galat[name]}>
      <input
        id={`f-s-${name}`}
        name={name}
        required
        aria-invalid={Boolean(galat[name])}
        aria-describedby={galat[name] ? `g-s-${name}` : undefined}
        className={masukan}
        {...props}
      />
    </Isian>
  );

  return (
    <Bagian
      judul="Daftar semester"
      aksi={
        <button
          type="button"
          onClick={() => {
            setGalat({});
            setTambah((v) => !v);
          }}
          aria-expanded={tambah}
          className={tombolKepala}
        >
          <Plus size={14} weight="bold" aria-hidden /> Tambah
        </button>
      }
    >
      <PesanMengambang pesan={q.pesan} tutup={q.tutupPesan} />

      {tambah && (
        <form
          className="mb-5 flex flex-wrap items-start gap-3 bg-chip p-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const d = Object.fromEntries(new FormData(e.currentTarget));
            const ok = await simpanForm(q, setGalat, () => api("/api/semester", "POST", d), "Semester ditambahkan.");
            if (ok) setTambah(false);
          }}
        >
          <div className="w-24">{isian("nomor", "Nomor", { type: "number", min: 1, max: 14, inputMode: "numeric" })}</div>
          <div className="min-w-44 flex-1">{isian("nama", "Nama", { placeholder: "mis. Semester 9" })}</div>
          <button type="submit" className={`${tombolBaris} mt-[26px] h-10! px-5 ${isi}`}>
            Simpan
          </button>
          <PesanForm galat={galat} />
        </form>
      )}

      {q.gagal && !q.data ? (
        <GagalMuat pesan={q.gagal} muat={q.muat} />
      ) : !q.data ? (
        <Memuat />
      ) : (
        q.data.map((s) => <BarisSemester key={s.nomor} s={s} q={q} />)
      )}
    </Bagian>
  );
}

function BarisSemester({ s, q }: { s: Semester; q: { aksi: Aksi; tutupPesan: () => void } }) {
  const [galat, setGalat] = useState<Galat>({});
  const galatId = useId();
  return (
    <Baris nomor={s.nomor} label={<h3 className="sr-only">{s.nama}</h3>}>
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const nama = new FormData(e.currentTarget).get("nama");
          simpanForm(q, setGalat, () => api(`/api/semester/${s.nomor}`, "PATCH", { nama }), `Nama semester ${s.nomor} disimpan.`);
        }}
      >
        <input
          name="nama"
          defaultValue={s.nama}
          aria-label={`Nama semester ${s.nomor}`}
          aria-invalid={Boolean(galat.nama)}
          aria-describedby={galat.nama ? galatId : undefined}
          className="h-10 w-full rounded-[3px] border border-isian bg-lembar px-3 text-base sm:text-sm outline-none transition-colors focus:border-ink aria-[invalid=true]:border-danger sm:w-60"
        />
        <span className="text-[13px] text-ink-soft sm:pl-3">
          {s.jumlahMatkul} mata kuliah
        </span>
        <span className="ml-auto flex gap-2">
          <button type="submit" className={`${tombolBaris} ${garis}`}>
            Simpan
          </button>
          <button
            type="button"
            disabled={s.jumlahMatkul > 0}
            title={s.jumlahMatkul > 0 ? "Pindahkan atau hapus mata kuliahnya dulu" : undefined}
            onClick={() => confirm(`Hapus ${s.nama}?`) && q.aksi(() => api(`/api/semester/${s.nomor}`, "DELETE"), `${s.nama} dihapus.`)}
            className={`${tombolBaris} text-danger hover:bg-danger-soft`}
          >
            Hapus
          </button>
        </span>
        <PesanForm galat={galat} />
        {galat.nama && (
          <p id={galatId} className="w-full text-xs text-danger">
            {galat.nama}
          </p>
        )}
      </form>
    </Baris>
  );
}
