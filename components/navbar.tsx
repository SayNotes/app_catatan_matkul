"use client";

import Link from "next/link";
import Image from "next/image";
import Form from "next/form";
import { usePathname } from "next/navigation";
import { sfx } from "@/lib/suara";
import { AKUN_UBAH } from "./data-klien";
import { Jumlah, MENU_AKUN, MenuAkun, useKeluar, type Saya } from "./menu-akun";
import { Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import {
  CaretDown,
  List,
  MagnifyingGlass,
  NotePencil,
  UserCircle,
  X,
} from "@phosphor-icons/react/dist/ssr";

const LINKS = [
  { href: "/matkul", label: "Mata Kuliah" },
  { href: "/#cara-kerja", label: "Cara Kerja" },
];

/**
 * Logo Camat (huruf krem, latar transparan) di pojok kiri atas, mengangguk saat di-hover.
 * Di beranda langsung di atas video; di halaman lain (latar putih) diberi label gelap supaya terbaca.
 */
function LogoStiker({ beranda }: { beranda: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Camat, catatan matkul. Ke beranda"
      className={`stiker-logo pointer-events-auto relative block ${
        beranda ? "logo-camat" : "label-adegan px-3 pt-1.5 pb-1"
      }`}
    >
      <Image
        src="/brand/camat-logo.webp"
        alt=""
        width={480}
        height={242}
        priority
        className={
          beranda
            ? "h-auto w-[92px] sm:w-[118px]"
            : "h-auto w-[76px] sm:w-[88px]"
        }
      />
    </Link>
  );
}

/**
 * Selalu ada di header, supaya catatan bisa dicari dari halaman mana pun (SKPL-F-10, UI bagian 6.1).
 * Di HP tempatnya tidak cukup, jadi menjadi tombol ke halaman pencarian.
 */
function KotakCari() {
  return (
    <>
      <Form
        role="search"
        action="/cari"
        className="label-adegan pointer-events-auto mt-1 hidden h-10 w-60 -rotate-1 items-center gap-2 pl-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#1597f0] sm:flex"
      >
        <MagnifyingGlass size={16} aria-hidden className="shrink-0 text-lampu" />
        <label htmlFor="cari-header" className="sr-only">
          Cari catatan
        </label>
        <input
          id="cari-header"
          name="q"
          type="search"
          enterKeyHint="search"
          maxLength={120}
          placeholder="Cari catatan"
          className="h-full min-w-0 flex-1 bg-transparent pr-3 text-sm text-kertas outline-none! placeholder:text-kertas-soft/80 [&::-webkit-search-cancel-button]:invert"
        />
      </Form>
      <Link
        href="/cari"
        aria-label="Cari catatan"
        className="label-adegan pointer-events-auto mt-1 grid size-10 shrink-0 place-items-center sm:hidden"
      >
        <MagnifyingGlass size={18} aria-hidden />
      </Link>
    </>
  );
}

/* Kertas ditempel tangan: miring, tinggi, posisi paku, dan warna paku sedikit beda-beda. */
const MIRING_KARTU = [-3.2, 2.4, -1.4, 3, -2.2, 1.6];
const TURUN_KARTU = [6, 0, 9, 3, 1, 8];
const PAKU_X = ["50%", "44%", "55%", "48%", "52%", "46%"];
const WARNA_PAKU = [
  "#d9443a",
  "#f2b632",
  "#3f7fd6",
  "#3aa06b",
  "#d9443a",
  "#e9e2d0",
];
const gantung = (i: number) =>
  ({
    "--miring": `${MIRING_KARTU[i % 6]}deg`,
    "--turun": `${TURUN_KARTU[i % 6]}px`,
    "--paku-x": PAKU_X[i % 6],
    "--warna-paku": WARNA_PAKU[i % 6],
  }) as CSSProperties;

/**
 * Di halaman beralamat dinamis (mis. /matkul/[slug]) alamatnya baru diketahui saat ada permintaan.
 * Sampai saat itu kerangka statisnya memakai navbar yang sama, hanya tanpa menu aktif
 * (halaman seperti itu tidak pernah beranda, jadi tampilannya tidak berubah).
 */
export function Navbar() {
  return (
    <Suspense fallback={<IsiNavbar pathname="" />}>
      <NavbarAktif />
    </Suspense>
  );
}

function NavbarAktif() {
  return <IsiNavbar pathname={usePathname()} />;
}

function IsiNavbar({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [saya, setSaya] = useState<Saya>(null);
  const [belumDibaca, setBelumDibaca] = useState(0);
  const { galat: galatKeluar, keluar, bersihkan } = useKeluar();
  const headerRef = useRef<HTMLElement>(null);
  const tombolMenu = useRef<HTMLButtonElement>(null);

  const beranda = pathname === "/";

  // tutup menu saat pindah halaman (pola "adjust state during render" dari React)
  const [pathTerakhir, setPathTerakhir] = useState(pathname);
  if (pathname !== pathTerakhir) {
    setPathTerakhir(pathname);
    setOpen(false);
  }

  // dicek ulang tiap pindah halaman supaya ikut berubah setelah masuk/keluar
  useEffect(() => {
    let batal = false;
    async function muat() {
      const u: Saya = await fetch("/api/auth/saya").then((r) => r.json(), () => null);
      if (batal) return;
      setSaya(u);
      const n = u ? await fetch("/api/notifikasi").then((r) => (r.ok ? r.json() : null), () => null) : null;
      if (batal) return;
      setBelumDibaca(n?.belumDibaca ?? 0);
    }
    muat().catch(() => {});
    window.addEventListener(AKUN_UBAH, muat);
    return () => {
      batal = true;
      window.removeEventListener(AKUN_UBAH, muat);
    };
  }, [pathname]);

  // menu HP terbuka: isi di baliknya tidak bisa difokus atau digulir, Esc menutup
  useEffect(() => {
    const header = headerRef.current;
    if (!open || !header?.parentElement) return;
    const balik = [...header.parentElement.children].filter((el) => el !== header && !el.hasAttribute("inert"));
    balik.forEach((el) => el.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      tombolMenu.current?.focus();
    };
    // di layar xl menunya disembunyikan CSS, jadi jangan sampai halamannya tertinggal terkunci
    const xl = window.matchMedia("(min-width: 80rem)");
    const melebar = () => xl.matches && setOpen(false);
    document.addEventListener("keydown", esc);
    xl.addEventListener("change", melebar);
    return () => {
      balik.forEach((el) => el.removeAttribute("inert"));
      document.body.style.overflow = "";
      document.removeEventListener("keydown", esc);
      xl.removeEventListener("change", melebar);
    };
  }, [open]);

  const aktif = (href: string) =>
    !href.includes("#") && pathname.startsWith(href);
  const namaDepan = saya?.nama.split(" ")[0] ?? "";
  const n = (i: number) => ({ "--n": i }) as CSSProperties;

  return (
    <>
      <header
        ref={headerRef}
        className={`${beranda ? "fixed" : "sticky [&_.label-adegan]:outline [&_.label-adegan]:outline-kertas/20"} pointer-events-none inset-x-0 top-0 z-50`}
      >
        <div className="relative z-10 flex items-start justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
          <div className="flex items-start gap-4 sm:gap-6">
            <LogoStiker beranda={beranda} />
            {/* halaman pencarian punya kotaknya sendiri */}
            {!aktif("/cari") && <KotakCari />}
          </div>

          {/* desktop: tiap menu = kertas yang ditancap paku payung ke dinding, ujung bawahnya terangkat saat disentuh */}
          {!beranda && (
            <nav
              aria-label="Utama"
              className="jemuran pointer-events-auto hidden xl:block"
            >
              <ul className="relative flex items-start gap-3">
                {LINKS.map((l, i) => (
                  <li
                    key={l.href}
                    className="kartu-gantung"
                    style={gantung(i)}
                    onMouseEnter={() => sfx("flick")}
                  >
                    <span aria-hidden className="paku-payung" />
                    <Link
                      href={l.href}
                      aria-current={aktif(l.href) ? "page" : undefined}
                      className="kartu"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li
                  className="kartu-gantung"
                  style={gantung(LINKS.length)}
                  onMouseEnter={() => sfx("flick")}
                >
                  <span aria-hidden className="paku-payung" />
                  <Link
                    href="/kirim"
                    aria-current={aktif("/kirim") ? "page" : undefined}
                    className="kartu kartu-kirim inline-flex items-center gap-1.5"
                  >
                    <NotePencil weight="bold" aria-hidden /> Kirim Catatan
                  </Link>
                </li>
                <li
                  className="kartu-gantung"
                  style={gantung(LINKS.length + 1)}
                  onMouseEnter={() => sfx("flick")}
                >
                  <span aria-hidden className="paku-payung" />
                  {saya ? (
                    <MenuAkun
                      key={pathname}
                      saya={saya}
                      belumDibaca={belumDibaca}
                      className="kartu inline-flex items-center gap-1.5"
                    >
                      <UserCircle size={16} aria-hidden /> <span className="max-w-[14ch] truncate">{namaDepan}</span>
                      <Jumlah n={belumDibaca} />
                      <CaretDown size={11} weight="bold" aria-hidden />
                    </MenuAkun>
                  ) : (
                    <Link
                      href="/masuk"
                      aria-current={aktif("/masuk") ? "page" : undefined}
                      className="kartu"
                    >
                      Masuk
                    </Link>
                  )}
                </li>
              </ul>
            </nav>
          )}

          {/* layar kecil: tombol Menu (jadi krem saat menu terbuka supaya tetap terlihat di latar navy) */}
          <button
            ref={tombolMenu}
            type="button"
            onClick={() => {
              bersihkan();
              setOpen((v) => !v);
            }}
            className={`pointer-events-auto mt-1 flex rotate-2 items-center gap-2 px-3.5 py-2 text-[14px] font-medium xl:hidden ${
              open
                ? "bg-kertas text-malam shadow-[5px_4px_0_rgb(0_0_0/0.25)]"
                : "label-adegan"
            }`}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            {open ? (
              <X size={18} aria-hidden />
            ) : (
              <List size={18} aria-hidden />
            )}
            {open ? "Tutup" : "Menu"}
            {!open && <Jumlah n={belumDibaca} />}
          </button>
        </div>

        {/* menu HP: selalu terpasang, dibuka dengan lingkaran yang melebar dari tombol Menu */}
        <nav
          id="menu-mobile"
          aria-label="Menu"
          data-buka={open}
          inert={!open}
          className="menu-hp pointer-events-auto fixed inset-0 overflow-y-auto bg-malam px-6 pt-32 pb-10 xl:hidden"
        >
          <ul className="flex flex-col gap-1">
            {LINKS.map((l, i) => (
              <li key={l.href} className="item-hp" style={n(i)}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={aktif(l.href) ? "page" : undefined}
                  className="block py-2.5 font-serif text-4xl text-kertas underline decoration-kertas/25 decoration-1 underline-offset-[6px] aria-[current=page]:text-lampu"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div
            className="item-hp mt-10 flex flex-col gap-3 border-t border-kertas/10 pt-8"
            style={n(LINKS.length)}
          >
            <Link
              href="/kirim"
              onClick={() => setOpen(false)}
              className="inline-flex h-12 items-center justify-center gap-2 bg-lampu text-base font-semibold text-malam"
            >
              <NotePencil weight="bold" aria-hidden /> Kirim Catatan
            </Link>
            {saya ? (
              <>
                <Link
                  href={`/profil/${saya.username}`}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center text-lg text-kertas [overflow-wrap:anywhere]"
                >
                  Profil saya ({saya.nama})
                </Link>
                {MENU_AKUN.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center gap-2 text-lg text-kertas"
                  >
                    {label}
                    {href === "/notifikasi" && <Jumlah n={belumDibaca} />}
                  </Link>
                ))}
                {saya.peran === "admin" && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center text-lg text-kertas"
                  >
                    Dashboard admin
                  </Link>
                )}
                {galatKeluar && (
                  <p role="alert" className="rounded-lg bg-[#fde9e5] px-3.5 py-2.5 text-sm text-[#a6321f]">
                    {galatKeluar}
                  </p>
                )}
                <button
                  type="button"
                  onClick={keluar}
                  className="flex min-h-11 items-center text-left text-lg text-kertas-soft"
                >
                  Keluar
                </button>
              </>
            ) : (
              <Link
                href="/masuk"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-lg text-kertas underline decoration-kertas/30 underline-offset-[5px]"
              >
                Masuk
              </Link>
            )}
          </div>
        </nav>
      </header>
      {/* pengingat (SKPL-F-02); di beranda tidak menutupi video, dan dua halaman ini sudah membahasnya sendiri */}
      {saya && !saya.emailTerverifikasi && !beranda && !aktif("/verifikasi") && !aktif("/kirim") && (
        <p className="bg-[#fdf0dc] px-5 py-2.5 text-center text-sm text-[#6b4409]">
          Emailmu belum terverifikasi, jadi kamu belum bisa mengunggah catatan.{" "}
          <Link href="/verifikasi" className="font-semibold whitespace-nowrap underline underline-offset-2">
            Verifikasi sekarang
          </Link>
        </p>
      )}
      {beranda && <DindingCatatan saya={saya} belumDibaca={belumDibaca} />}
    </>
  );
}

/*
 * Beranda: menu = kertas yang ditancap paku payung ke dinding kayu di video hero.
 * (x, y) = posisi paku dalam piksel video (1888x1072), sesuai tanda dari Rifki.
 * `hadap` = kertas diputar sedikit (rotateY) mengikuti arah dinding: tiang di antara
 * jendela menghadap ke kanan (+), papan di kanan jendela menghadap ke kiri (-).
 * Cahaya lampu meja datang dari bawah kiri.
 */
const VIDEO_W = 1888;
const VIDEO_H = 1072;
type Tempel = {
  href: string;
  label: string;
  x: number;
  y: number;
  miring: number;
  hadap: number;
  sticky?: boolean;
};
const TEMPEL: Tempel[] = [
  {
    href: "/matkul",
    label: "Mata Kuliah",
    x: 1105,
    y: 58,
    miring: -3,
    hadap: 16,
  },
  {
    href: "/#cara-kerja",
    label: "Cara Kerja",
    x: 1105,
    y: 222,
    miring: 2.5,
    hadap: 16,
  },
  {
    href: "/kirim",
    label: "Kirim Catatan",
    x: 1464,
    y: 84,
    miring: 2,
    hadap: -16,
    sticky: true,
  },
];
const AKUN = { x: 1470, y: 272, miring: -2.5, hadap: -16 };

const posisi = (t: Pick<Tempel, "x" | "y" | "miring" | "hadap">) =>
  ({
    "--x": `${(t.x / VIDEO_W) * 100}%`,
    "--y": `${(t.y / VIDEO_H) * 100}%`,
    "--miring": `${t.miring}deg`,
    "--hadap": `${t.hadap}deg`,
  }) as CSSProperties;

function DindingCatatan({ saya, belumDibaca }: { saya: Saya; belumDibaca: number }) {
  return (
    <div className="dinding pointer-events-none">
      <nav aria-label="Utama" className="dinding-video hidden xl:block">
        <ul>
          {TEMPEL.map((t) => (
            <li
              key={t.href}
              className={`tempel ${t.sticky ? "tempel-sticky" : ""}`}
              style={posisi(t)}
              onMouseEnter={() => sfx("flick")}
            >
              <span aria-hidden className="paku-payung" />
              <Link href={t.href} className="tempel-kertas">
                {t.label}
              </Link>
            </li>
          ))}
          <li className="tempel" style={posisi(AKUN)} onMouseEnter={() => sfx("flick")}>
            <span aria-hidden className="paku-payung" />
            {saya ? (
              <MenuAkun saya={saya} belumDibaca={belumDibaca} className="tempel-kertas cursor-pointer">
                Hai,&nbsp;<span className="inline-block max-w-[14ch] truncate align-bottom">{saya.nama.split(" ")[0]}</span>
                <Jumlah n={belumDibaca} />
              </MenuAkun>
            ) : (
              <Link href="/masuk" className="tempel-kertas">
                Masuk
              </Link>
            )}
          </li>
        </ul>
      </nav>
    </div>
  );
}
