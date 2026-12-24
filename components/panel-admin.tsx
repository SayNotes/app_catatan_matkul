"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ArrowSquareOut,
  Books,
  CalendarBlank,
  CaretRight,
  CheckCircle,
  Clock,
  DotsThree,
  Flag,
  Notebook,
  NoteBlank,
  Plus,
  SignOut,
  SquaresFour,
  WarningCircle,
  XCircle,
} from "@phosphor-icons/react/dist/ssr";
import type { BlokIsi, IkonMatkul, MataKuliah } from "@/lib/data";
import { IKON, STATUS_CATATAN, STATUS_LAPORAN, WARNA } from "@/lib/validasi";
import { palet, type Warna } from "@/lib/warna";
import { Avatar } from "./avatar";
import { EmptyState } from "./empty-state";
import { IkonMatkulIcon } from "./ikon-matkul";
import { Logo } from "./navbar";
import { LABEL_KATEGORI } from "./tombol-lapor";

type Semester = { nomor: number; nama: string; jumlahMatkul: number };
type StatusCatatan = (typeof STATUS_CATATAN)[number];
type StatusLaporan = (typeof STATUS_LAPORAN)[number];
type CatatanAdmin = {
  id: string;
  judul: string;
  pertemuan: number;
  status: StatusCatatan;
  matkul: { slug: string; nama: string; warna: Warna; ikon: IkonMatkul };
  penulis: { username: string; nama: string };
};
type Laporan = {
  id: number;
  kategori: keyof typeof LABEL_KATEGORI;
  keterangan: string;
  status: StatusLaporan;
  dibuat: string;
  catatan: { id: string; judul: string; status: StatusCatatan };
  pelapor: { username: string; nama: string };
};
type Galat = Record<string, string>;
type Pesan = { teks: string; galat: boolean } | null;
type Aksi = (fn: () => Promise<unknown>, ok: string) => Promise<boolean>;

/* ---------------- data ---------------- */

// semua daftar di dashboard memuat ulang saat event ini dikirim (setelah aksi apa pun)
const UBAH = "admin:ubah";

/** fetch JSON; Error membawa pesan API plus `galat` per field bila ada. */
async function api(url: string, method = "GET", body?: unknown) {
  const res = await fetch(url, {
    method,
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    const galat: Galat | undefined = data?.galat;
    const teks = galat ? "Periksa isian yang ditandai." : (data?.pesan ?? `Gagal (${res.status}). Coba lagi.`);
    throw Object.assign(new Error(teks), { galat });
  }
  return data;
}

function useData<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [gagal, setGagal] = useState("");
  const [pesan, setPesan] = useState<Pesan>(null);
  const muat = useCallback(
    () =>
      api(url).then(
        (d) => {
          setData(d);
          setGagal("");
        },
        (e: Error) => setGagal(e.message),
      ),
    [url],
  );
  useEffect(() => {
    muat();
    window.addEventListener(UBAH, muat);
    return () => window.removeEventListener(UBAH, muat);
  }, [muat]);
  const aksi: Aksi = async (fn, ok) => {
    setPesan(null);
    try {
      await fn();
      window.dispatchEvent(new Event(UBAH));
      setPesan({ teks: ok, galat: false });
      return true;
    } catch (e) {
      setPesan({ teks: (e as Error).message, galat: true });
      return false;
    }
  };
  return { data, gagal, pesan, aksi, muat };
}

/* ---------------- warna ---------------- */

const tint = (w: Warna, persen: number) => `color-mix(in oklab, ${palet(w).base} ${persen}%, white)`;
const teksPastel = (w: Warna) => `color-mix(in oklab, ${palet(w).dark} 55%, #1c1c1e)`;

const WARNA_KATEGORI: Record<Laporan["kategori"], Warna> = {
  spam: "amber",
  plagiat: "rose",
  "tidak-pantas": "coral",
  "salah-matkul": "blue",
  lainnya: "violet",
};

const tanggal = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

/* ---------------- kerangka ---------------- */

const MENU = [
  { href: "/admin", label: "Ringkasan", Icon: SquaresFour },
  { href: "/admin/laporan", label: "Laporan", Icon: Flag, hitung: "laporan" },
  { href: "/admin/catatan", label: "Moderasi catatan", Icon: Notebook, hitung: "catatan" },
  { href: "/admin/matkul", label: "Mata kuliah", Icon: Books },
  { href: "/admin/semester", label: "Semester", Icon: CalendarBlank },
] as const;

const tombolIkon = "grid size-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-white hover:text-ink";

/** Kerangka dashboard: sidebar lavender + panel putih, terpisah dari navbar/footer situs. */
export function ShellAdmin({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [saya, setSaya] = useState<{ nama: string; peran: string } | null | undefined>(undefined);
  const [jumlah, setJumlah] = useState({ laporan: 0, catatan: 0 });
  const admin = saya?.peran === "admin";

  useEffect(() => {
    api("/api/auth/saya").then(setSaya, () => setSaya(null));
  }, []);

  useEffect(() => {
    if (!admin) return;
    const hitung = () =>
      Promise.all([api("/api/laporan?status=Terbuka"), api("/api/catatan?status=Ditinjau")]).then(
        ([l, c]) => setJumlah({ laporan: l.length, catatan: c.length }),
        () => {},
      );
    hitung();
    window.addEventListener(UBAH, hitung);
    return () => window.removeEventListener(UBAH, hitung);
  }, [admin]);

  // di HP menu jadi strip geser; pastikan item aktif terlihat
  useEffect(() => {
    document.querySelector('nav[aria-label="Dashboard"] [aria-current="page"]')?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [pathname, admin]);

  async function keluar() {
    await fetch("/api/auth/keluar", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  if (saya === undefined) {
    return (
      <div className="min-h-screen bg-mist p-3" role="status">
        <span className="sr-only">Memuat dashboard…</span>
        <div className="h-[calc(100vh-24px)] animate-pulse rounded-[28px] bg-white/70 lg:ml-[260px]" />
      </div>
    );
  }
  if (!admin) {
    return (
      <div className="grid min-h-screen place-items-center bg-mist p-5">
        <EmptyState
          judul="Khusus admin"
          teks="Masuk dengan akun yang berperan admin untuk membuka dashboard."
          aksi={
            <Link href="/masuk" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white">
              Masuk
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(165deg,var(--color-mist-deep)_0%,var(--color-mist)_42%,#f6f6f8_100%)] lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="flex flex-col px-4 pt-4 pb-3 lg:sticky lg:top-0 lg:h-screen lg:px-5 lg:pt-7 lg:pb-6">
        <div className="flex items-center justify-between px-1">
          <Logo />
          <button type="button" onClick={keluar} aria-label="Keluar" title="Keluar" className={`${tombolIkon} lg:hidden`}>
            <SignOut size={18} aria-hidden />
          </button>
        </div>

        <p className="mt-9 hidden px-3 text-xs font-medium text-ink-soft lg:block">Menu utama</p>
        <nav aria-label="Dashboard" className="-mx-4 mt-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:mt-3 lg:px-0">
          <ul className="flex gap-1 lg:flex-col">
            {MENU.map((m) => {
              const aktif = m.href === "/admin" ? pathname === m.href : pathname.startsWith(m.href);
              const n = "hitung" in m ? jumlah[m.hitung] : 0;
              return (
                <li key={m.href} className="shrink-0">
                  <Link
                    href={m.href}
                    aria-current={aktif ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-full px-3.5 py-2.5 text-sm whitespace-nowrap text-ink transition-[background-color,box-shadow] duration-200 ${
                      aktif ? "bg-white font-semibold shadow-[0_6px_16px_-8px_rgba(48,36,84,.35)]" : "hover:bg-white/60"
                    }`}
                  >
                    <m.Icon size={18} aria-hidden weight={aktif ? "fill" : "regular"} />
                    {m.label}
                    {n > 0 && (
                      <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1.5 text-[10px] font-bold text-white tabular-nums">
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

        <div className="mt-auto hidden lg:block">
          <p className="px-3 text-xs font-medium text-ink-soft">Situs</p>
          <Link
            href="/"
            className="mt-2 flex items-center gap-3 rounded-full px-3.5 py-2.5 text-sm text-ink transition-colors hover:bg-white/60"
          >
            <ArrowSquareOut size={18} aria-hidden /> Lihat situs
          </Link>
          <p className="mt-7 px-3 text-xs font-medium text-ink-soft">Akun</p>
          <div className="mt-3 flex items-center gap-3 px-2">
            <Avatar nama={saya.nama} warna="violet" size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{saya.nama}</p>
              <p className="text-xs text-ink-soft">Admin</p>
            </div>
            <button type="button" onClick={keluar} aria-label="Keluar" title="Keluar" className={tombolIkon}>
              <SignOut size={18} aria-hidden />
            </button>
          </div>
        </div>
      </aside>

      <main className="min-w-0 lg:py-3 lg:pr-3">
        <div className="min-h-[calc(100vh-24px)] rounded-t-[28px] bg-white shadow-[0_18px_50px_-30px_rgba(48,36,84,.45)] lg:rounded-[28px]">
          {children}
        </div>
      </main>
    </div>
  );
}

export function HalamanAdmin({ judul, sub, children }: { judul: string; sub: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const Icon = (MENU.find((m) => m.href === pathname) ?? MENU[0]).Icon;
  return (
    <>
      <div className="p-3">
        <nav aria-label="Breadcrumb" className="flex h-12 items-center rounded-2xl border border-line px-4">
          <ol className="flex min-w-0 items-center gap-2 text-sm">
            <li>
              <Link href="/admin" className="text-ink-soft transition-colors hover:text-ink">
                Admin
              </Link>
            </li>
            <li aria-hidden className="text-ink-soft">
              <CaretRight size={12} />
            </li>
            <li aria-current="page" className="flex min-w-0 items-center gap-1.5 font-medium text-ink">
              <Icon size={16} aria-hidden className="shrink-0" />
              <span className="truncate">{judul}</span>
            </li>
          </ol>
        </nav>
      </div>
      <header className="border-b border-line px-6 pt-6 pb-7 sm:px-10">
        <h1 className="text-[26px] font-bold tracking-tight text-balance">{judul}</h1>
        <p className="mt-1.5 max-w-2xl text-[15px] text-ink-soft">{sub}</p>
      </header>
      {children}
    </>
  );
}

function Bagian({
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
    <section aria-labelledby={id} className="border-b border-line last:border-b-0">
      <div className="flex min-h-[68px] items-center justify-between gap-3 px-6 py-3 sm:px-10">
        <h2 id={id} className="text-lg font-semibold tracking-tight">
          {judul}
        </h2>
        {aksi}
      </div>
      {chips && <div className="border-t border-line py-3">{chips}</div>}
      <div className="border-t border-line px-6 py-5 sm:px-10">{children}</div>
    </section>
  );
}

const tombolKepala =
  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-xs font-semibold text-ink transition-colors hover:border-ink aria-expanded:border-ink";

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
    <div role="group" aria-label={label} className="flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] sm:px-10">
      {opsi.map((o) => (
        <button
          key={o.v}
          type="button"
          aria-pressed={nilai === o.v}
          onClick={() => ubah(o.v)}
          className={`h-9 shrink-0 rounded-full px-5 text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${
            nilai === o.v ? "bg-ink text-white shadow-[0_6px_14px_-6px_rgba(0,0,0,.55)]" : "bg-chip text-ink-soft hover:bg-[#e8e8ec] hover:text-ink"
          }`}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

function KotakPesan({ pesan }: { pesan: Pesan }) {
  if (!pesan) return null;
  const Icon = pesan.galat ? WarningCircle : CheckCircle;
  return (
    <p
      role={pesan.galat ? "alert" : "status"}
      className={`mb-5 flex items-start gap-2 rounded-2xl px-4 py-3 text-sm ${pesan.galat ? "bg-danger-soft text-danger" : "bg-ok-soft text-ok"}`}
    >
      <Icon size={18} weight="fill" aria-hidden className="mt-px shrink-0" />
      {pesan.teks}
    </p>
  );
}

function GagalMuat({ pesan, muat }: { pesan: string; muat: () => unknown }) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-3 rounded-2xl bg-danger-soft px-4 py-3 text-sm text-danger">
      <WarningCircle size={18} weight="fill" aria-hidden />
      Gagal memuat: {pesan}
      <button type="button" onClick={() => muat()} className="ml-auto h-8 rounded-full bg-white px-3 text-xs font-semibold text-ink">
        Coba lagi
      </button>
    </div>
  );
}

function Memuat() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3" role="status">
      <span className="sr-only">Memuat…</span>
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-[178px] animate-pulse rounded-[20px] bg-chip" />
      ))}
    </div>
  );
}

/** Memuat / gagal / kosong / isi untuk daftar kartu. */
function Daftar<T>({
  q,
  kosong,
  batas,
  children,
}: {
  q: { data: T[] | null; gagal: string; muat: () => unknown };
  kosong: { judul: string; teks: string };
  batas?: number;
  children: (item: T) => React.ReactNode;
}) {
  if (q.gagal && !q.data) return <GagalMuat pesan={q.gagal} muat={q.muat} />;
  if (!q.data) return <Memuat />;
  if (!q.data.length) return <EmptyState judul={kosong.judul} teks={kosong.teks} />;
  return <div className="grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-3">{q.data.slice(0, batas).map(children)}</div>;
}

/* ---------------- kartu pastel ---------------- */

type ItemMenu = { label: string; jalankan: () => void; nonaktif?: boolean; bahaya?: boolean; konfirmasi?: string };

function KartuPastel({
  warna,
  label,
  judul,
  sub,
  ikon,
  isiJudul,
  isiSub,
  kaki,
  menu,
  children,
}: {
  warna: Warna;
  label: string;
  judul: string;
  sub: string;
  ikon: React.ReactNode;
  isiJudul: string;
  isiSub: string;
  kaki: React.ReactNode;
  menu: ItemMenu[];
  children?: React.ReactNode;
}) {
  const [buka, setBuka] = useState(false);
  const menuId = useId();
  return (
    <article className="flex flex-col overflow-hidden rounded-[20px]" style={{ background: tint(warna, 30) }}>
      <header className="flex items-center gap-3 px-3 pt-3 pb-2.5">
        <span className="grid h-10 min-w-10 shrink-0 place-items-center rounded-xl bg-white px-2 text-xs font-bold text-ink tabular-nums shadow-[0_1px_2px_rgba(0,0,0,.06)]">
          {label}
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-ink">{judul}</h3>
          <p className="truncate text-xs" style={{ color: teksPastel(warna) }}>
            {sub}
          </p>
        </div>
      </header>
      <div className="mx-2.5 mb-2.5 flex gap-3 rounded-2xl bg-white p-3">
        <span
          className="grid size-9 shrink-0 place-items-center rounded-lg"
          style={{ background: tint(warna, 16), color: palet(warna).dark }}
        >
          {ikon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-[13px] leading-snug font-semibold text-ink">{isiJudul}</p>
          <p className="mt-0.5 truncate text-xs text-ink-soft">{isiSub}</p>
          {children}
        </div>
      </div>
      <div className="mt-auto px-2.5 pt-2 pb-2.5" style={{ background: tint(warna, 40) }}>
        <div className="flex items-center gap-1.5">
          {kaki}
          <button
            type="button"
            aria-label={`Aksi untuk ${isiJudul}`}
            aria-expanded={buka}
            aria-controls={menuId}
            onClick={() => setBuka((v) => !v)}
            className="ml-auto grid size-8 place-items-center rounded-full text-ink transition-colors hover:bg-white/70 aria-expanded:bg-white"
          >
            <DotsThree size={20} weight="bold" aria-hidden />
          </button>
        </div>
        {buka && (
          <div id={menuId} className="mt-2 flex flex-wrap gap-1.5">
            {menu.map((m) => (
              <button
                key={m.label}
                type="button"
                disabled={m.nonaktif}
                onClick={() => {
                  if (m.konfirmasi && !confirm(m.konfirmasi)) return;
                  setBuka(false);
                  m.jalankan();
                }}
                className={`h-8 rounded-full bg-white px-3 text-xs font-semibold transition-colors disabled:pointer-events-none disabled:opacity-45 ${
                  m.bahaya ? "text-danger hover:bg-danger hover:text-white" : "text-ink hover:bg-ink hover:text-white"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

const NADA = { Terverifikasi: "ok", Selesai: "ok", Ditinjau: "wait", Terbuka: "wait", Ditolak: "danger" } as const;

function PilStatus({ status, awalan = "" }: { status: keyof typeof NADA; awalan?: string }) {
  const n = NADA[status];
  const Icon = n === "ok" ? CheckCircle : n === "wait" ? Clock : XCircle;
  return (
    <span className="inline-flex h-7 items-center gap-1 rounded-full bg-white px-2.5 text-[11px] font-semibold whitespace-nowrap text-ink">
      <Icon size={14} weight="fill" aria-hidden className={n === "ok" ? "text-ok" : n === "wait" ? "text-wait" : "text-danger"} />
      {awalan}
      {status}
    </span>
  );
}

function KartuLaporan({ l, aksi }: { l: Laporan; aksi: Aksi }) {
  const tandai = (s: StatusLaporan) => api(`/api/laporan/${l.id}`, "PATCH", { status: s });
  return (
    <KartuPastel
      warna={WARNA_KATEGORI[l.kategori]}
      label={`#${l.id}`}
      judul={LABEL_KATEGORI[l.kategori]}
      sub={tanggal(l.dibuat)}
      ikon={<NoteBlank size={18} weight="bold" aria-hidden />}
      isiJudul={l.catatan.judul}
      isiSub={`Dilaporkan ${l.pelapor.nama}`}
      kaki={
        <>
          <PilStatus status={l.status} />
          {l.catatan.status === "Ditolak" && <PilStatus status="Ditolak" awalan="Catatan " />}
        </>
      }
      menu={[
        { label: "Tandai selesai", nonaktif: l.status === "Selesai", jalankan: () => aksi(() => tandai("Selesai"), "Laporan ditandai selesai.") },
        { label: "Abaikan", nonaktif: l.status === "Ditolak", jalankan: () => aksi(() => tandai("Ditolak"), "Laporan diabaikan.") },
        {
          label: "Sembunyikan catatan",
          nonaktif: l.catatan.status === "Ditolak",
          jalankan: () =>
            aksi(
              () => api(`/api/catatan/${l.catatan.id}`, "PATCH", { status: "Ditolak" }).then(() => tandai("Selesai")),
              "Catatan disembunyikan dan laporan selesai.",
            ),
        },
        {
          label: "Hapus catatan",
          bahaya: true,
          konfirmasi: `Hapus catatan "${l.catatan.judul}" beserta semua laporannya?`,
          jalankan: () => aksi(() => api(`/api/catatan/${l.catatan.id}`, "DELETE"), "Catatan dan laporannya dihapus."),
        },
      ]}
    >
      {l.keterangan && <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-soft">“{l.keterangan}”</p>}
    </KartuPastel>
  );
}

function teksBlok(b: BlokIsi) {
  return b.t === "list" ? b.item.map((i) => `• ${i}`).join("\n") : b.teks;
}

function KartuCatatan({ c, aksi }: { c: CatatanAdmin; aksi: Aksi }) {
  const [isi, setIsi] = useState<BlokIsi[] | "memuat" | "gagal" | null>(null);
  const ubah = (status: StatusCatatan, ok: string) => aksi(() => api(`/api/catatan/${c.id}`, "PATCH", { status }), ok);

  function lihat() {
    if (isi) return setIsi(null);
    setIsi("memuat");
    api(`/api/catatan/${c.id}`).then((r) => setIsi(r.isi), () => setIsi("gagal"));
  }

  return (
    <KartuPastel
      warna={c.matkul.warna}
      label={`P${c.pertemuan}`}
      judul={c.matkul.nama}
      sub={c.penulis.nama}
      ikon={<IkonMatkulIcon ikon={c.matkul.ikon} size={18} weight="bold" />}
      isiJudul={c.judul}
      isiSub={`Pertemuan ${c.pertemuan}`}
      kaki={
        <>
          <PilStatus status={c.status} />
          <button
            type="button"
            onClick={lihat}
            aria-expanded={Boolean(isi)}
            className="h-7 rounded-full bg-white px-2.5 text-[11px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
          >
            {isi ? "Tutup isi" : "Lihat isi"}
          </button>
        </>
      }
      menu={[
        { label: "Verifikasi", nonaktif: c.status === "Terverifikasi", jalankan: () => ubah("Terverifikasi", "Catatan diverifikasi.") },
        { label: "Tolak", nonaktif: c.status === "Ditolak", jalankan: () => ubah("Ditolak", "Catatan ditolak dan disembunyikan.") },
        {
          label: "Hapus",
          bahaya: true,
          konfirmasi: `Hapus catatan "${c.judul}"?`,
          jalankan: () => aksi(() => api(`/api/catatan/${c.id}`, "DELETE"), "Catatan dihapus."),
        },
      ]}
    >
      {isi && (
        <div className="mt-2.5 max-h-60 space-y-2 overflow-y-auto border-t border-line pt-2.5 text-xs leading-relaxed whitespace-pre-line text-[#34363b]">
          {isi === "memuat" ? (
            <p className="text-ink-soft">Memuat isi…</p>
          ) : isi === "gagal" ? (
            <p className="text-danger">Isi catatan gagal dimuat.</p>
          ) : (
            isi.map((b, i) => <p key={i}>{teksBlok(b)}</p>)
          )}
        </div>
      )}
    </KartuPastel>
  );
}

/* ---------------- Ringkasan ---------------- */

export function Ringkasan() {
  const lap = useData<Laporan[]>("/api/laporan?status=Terbuka");
  const cat = useData<CatatanAdmin[]>("/api/catatan?status=Ditinjau");
  const n = (d: unknown[] | null) => (d ? ` (${d.length})` : "");
  return (
    <>
      <Bagian
        judul={`Laporan terbuka${n(lap.data)}`}
        aksi={
          <Link href="/admin/laporan" className={tombolKepala}>
            Semua laporan <CaretRight size={12} aria-hidden />
          </Link>
        }
      >
        <KotakPesan pesan={lap.pesan} />
        <Daftar q={lap} batas={3} kosong={{ judul: "Tidak ada laporan terbuka", teks: "Laporan dari tombol “Laporkan catatan” di halaman catatan muncul di sini." }}>
          {(l) => <KartuLaporan key={l.id} l={l} aksi={lap.aksi} />}
        </Daftar>
      </Bagian>
      <Bagian
        judul={`Menunggu tinjauan${n(cat.data)}`}
        aksi={
          <Link href="/admin/catatan" className={tombolKepala}>
            Semua catatan <CaretRight size={12} aria-hidden />
          </Link>
        }
      >
        <KotakPesan pesan={cat.pesan} />
        <Daftar q={cat} batas={3} kosong={{ judul: "Semua catatan sudah ditinjau", teks: "Catatan baru dari halaman Kirim Catatan akan menunggu di sini." }}>
          {(c) => <KartuCatatan key={c.id} c={c} aksi={cat.aksi} />}
        </Daftar>
      </Bagian>
    </>
  );
}

/* ---------------- Laporan ---------------- */

export function ModerasiLaporan() {
  const [status, setStatus] = useState<StatusLaporan | "">("Terbuka");
  const q = useData<Laporan[]>(`/api/laporan${status ? `?status=${status}` : ""}`);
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
      <KotakPesan pesan={q.pesan} />
      <Daftar q={q} kosong={{ judul: "Tidak ada laporan di sini", teks: "Pilih status lain untuk melihat laporan yang sudah ditangani." }}>
        {(l) => <KartuLaporan key={l.id} l={l} aksi={q.aksi} />}
      </Daftar>
    </Bagian>
  );
}

/* ---------------- Moderasi catatan ---------------- */

export function ModerasiCatatan() {
  const [status, setStatus] = useState<StatusCatatan | "">("Ditinjau");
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
      <KotakPesan pesan={q.pesan} />
      <Daftar q={q} kosong={{ judul: "Tidak ada catatan di sini", teks: "Pilih status lain, atau tunggu kiriman catatan baru." }}>
        {(c) => <KartuCatatan key={c.id} c={c} aksi={q.aksi} />}
      </Daftar>
    </Bagian>
  );
}

/* ---------------- Mata kuliah ---------------- */

const masukan =
  "mt-1.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-sm font-normal outline-none transition-colors focus:border-ink aria-[invalid=true]:border-danger";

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

function Baris({ nomor, label, children }: { nomor: number; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 border-b border-line py-4 first:pt-0 last:border-b-0 last:pb-0">
      <span className="w-6 shrink-0 text-center text-sm font-medium text-ink-soft tabular-nums" aria-hidden>
        {nomor}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="sr-only">{label}</h3>
        {children}
      </div>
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
    setGalat({});
    const ok = await q.aksi(async () => {
      try {
        await (edit ? api(`/api/matkul/${edit.slug}`, "PATCH", d) : api("/api/matkul", "POST", d));
      } catch (err) {
        setGalat((err as { galat?: Galat }).galat ?? {});
        throw err;
      }
    }, edit ? `${edit.nama} diperbarui.` : "Mata kuliah ditambahkan.");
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
      <KotakPesan pesan={q.pesan} />

      {form && (
        <form
          ref={formRef}
          key={edit?.slug ?? "baru"}
          onSubmit={simpan}
          noValidate
          className="mb-6 grid scroll-mt-4 gap-4 rounded-[20px] border border-line bg-[#fafafb] p-5 sm:grid-cols-2 lg:grid-cols-4"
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
          <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
            <button type="submit" disabled={proses} className="h-10 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-black disabled:opacity-60">
              {proses ? "Menyimpan…" : edit ? "Simpan perubahan" : "Tambah mata kuliah"}
            </button>
            <button type="button" onClick={() => buka(null)} className="h-10 rounded-full border border-line bg-white px-5 text-sm font-semibold transition-colors hover:border-ink">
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
            <Baris key={s.nomor} nomor={s.nomor} label={s.nama}>
              {isi.length ? (
                <div className="grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {isi.map((m) => (
                    <KartuPastel
                      key={m.slug}
                      warna={m.warna}
                      label={m.kode.replace(/^\D+/, "")}
                      judul={m.nama}
                      sub={m.sks > 0 ? `${m.kode} · ${m.sks} SKS` : m.kode}
                      ikon={<IkonMatkulIcon ikon={m.ikon} size={18} weight="bold" />}
                      isiJudul={m.dosen}
                      isiSub={m.deskripsi}
                      kaki={<span className="inline-flex h-7 items-center rounded-full bg-white px-2.5 text-[11px] font-semibold text-ink">{m.prodi}</span>}
                      menu={[
                        { label: "Ubah", jalankan: () => buka(m) },
                        {
                          label: "Hapus",
                          bahaya: true,
                          konfirmasi: `Hapus mata kuliah ${m.nama}?`,
                          jalankan: () => q.aksi(() => api(`/api/matkul/${m.slug}`, "DELETE"), `${m.nama} dihapus.`),
                        },
                      ]}
                    />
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

/* ---------------- Semester ---------------- */

export function KelolaSemester() {
  const q = useData<Semester[]>("/api/semester");
  const [tambah, setTambah] = useState(false);
  const kecil = "h-9 rounded-full px-4 text-xs font-semibold transition-colors";

  return (
    <Bagian
      judul="Daftar semester"
      aksi={
        <button type="button" onClick={() => setTambah((v) => !v)} aria-expanded={tambah} className={tombolKepala}>
          <Plus size={14} weight="bold" aria-hidden /> Tambah
        </button>
      }
    >
      <KotakPesan pesan={q.pesan} />

      {tambah && (
        <form
          className="mb-5 flex flex-wrap items-end gap-3 rounded-[20px] border border-line bg-[#fafafb] p-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const f = e.currentTarget;
            const ok = await q.aksi(() => api("/api/semester", "POST", Object.fromEntries(new FormData(f))), "Semester ditambahkan.");
            if (ok) setTambah(false);
          }}
        >
          <div className="w-24 text-sm font-semibold">
            <label htmlFor="s-nomor">Nomor</label>
            <input id="s-nomor" name="nomor" type="number" min={1} max={14} required inputMode="numeric" className={masukan} />
          </div>
          <div className="min-w-44 flex-1 text-sm font-semibold">
            <label htmlFor="s-nama">Nama</label>
            <input id="s-nama" name="nama" required placeholder="mis. Semester 9" className={masukan} />
          </div>
          <button type="submit" className={`${kecil} h-10 bg-ink px-5 text-white hover:bg-black`}>
            Simpan
          </button>
        </form>
      )}

      {q.gagal && !q.data ? (
        <GagalMuat pesan={q.gagal} muat={q.muat} />
      ) : !q.data ? (
        <Memuat />
      ) : (
        q.data.map((s) => (
          <Baris key={s.nomor} nomor={s.nomor} label={s.nama}>
            <form
              className="flex flex-wrap items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const nama = new FormData(e.currentTarget).get("nama");
                q.aksi(() => api(`/api/semester/${s.nomor}`, "PATCH", { nama }), `Nama semester ${s.nomor} disimpan.`);
              }}
            >
              <input
                name="nama"
                defaultValue={s.nama}
                aria-label={`Nama semester ${s.nomor}`}
                className="h-9 w-full max-w-60 rounded-full border border-line bg-white px-4 text-sm outline-none transition-colors focus:border-ink sm:w-60"
              />
              <span className="inline-flex h-7 items-center rounded-full bg-chip px-2.5 text-[11px] font-semibold text-ink-soft">
                {s.jumlahMatkul} mata kuliah
              </span>
              <span className="ml-auto flex gap-1">
                <button type="submit" className={`${kecil} border border-line hover:border-ink`}>
                  Simpan
                </button>
                <button
                  type="button"
                  disabled={s.jumlahMatkul > 0}
                  title={s.jumlahMatkul > 0 ? "Pindahkan atau hapus mata kuliahnya dulu" : undefined}
                  onClick={() =>
                    confirm(`Hapus ${s.nama}?`) && q.aksi(() => api(`/api/semester/${s.nomor}`, "DELETE"), `${s.nama} dihapus.`)
                  }
                  className={`${kecil} text-danger hover:bg-danger-soft disabled:pointer-events-none disabled:opacity-40`}
                >
                  Hapus
                </button>
              </span>
            </form>
          </Baris>
        ))
      )}
    </Bagian>
  );
}
