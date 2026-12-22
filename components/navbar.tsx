"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { sfx } from "@/lib/suara";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  CaretDown,
  List,
  NotePencil,
  SignOut,
  SquaresFour,
  UserCircle,
  X,
} from "@phosphor-icons/react/dist/ssr";

const LINKS = [
  { href: "/matkul", label: "Mata Kuliah" },
  { href: "/#cara-kerja", label: "Cara Kerja" },
];

type Saya = { username: string; nama: string; peran: string } | null;

/** Logo teks, dipakai juga di footer & panel admin (latar terang). */
export function Logo({ terang = false }: { terang?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Camat, ke beranda"
      className={`font-brush text-[28px] leading-none ${terang ? "text-kertas" : "text-ink"}`}
    >
      Ca<span className={terang ? "text-lampu" : "text-lampu-tua"}>mat</span>
    </Link>
  );
}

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

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [menuAkun, setMenuAkun] = useState(false);
  const [saya, setSaya] = useState<Saya>(null);
  const akunRef = useRef<HTMLDivElement>(null);

  const beranda = pathname === "/";

  // tutup menu saat pindah halaman (pola "adjust state during render" dari React)
  const [pathTerakhir, setPathTerakhir] = useState(pathname);
  if (pathname !== pathTerakhir) {
    setPathTerakhir(pathname);
    setOpen(false);
    setMenuAkun(false);
  }

  // dicek ulang tiap pindah halaman supaya ikut berubah setelah masuk/keluar
  useEffect(() => {
    fetch("/api/auth/saya")
      .then((r) => r.json())
      .then(setSaya, () => setSaya(null));
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // menu akun tertutup saat klik di luar atau tekan Esc
  useEffect(() => {
    if (!menuAkun) return;
    const klik = (e: MouseEvent) => {
      if (!akunRef.current?.contains(e.target as Node)) setMenuAkun(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenuAkun(false);
    document.addEventListener("mousedown", klik);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", klik);
      document.removeEventListener("keydown", esc);
    };
  }, [menuAkun]);

  async function keluar() {
    await fetch("/api/auth/keluar", { method: "POST" });
    setSaya(null);
    setMenuAkun(false);
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  const aktif = (href: string) =>
    !href.includes("#") && pathname.startsWith(href);
  const namaDepan = saya?.nama.split(" ")[0] ?? "";
  const n = (i: number) => ({ "--n": i }) as CSSProperties;

  return (
    <>
      <header
        className={`${beranda ? "fixed" : "sticky"} pointer-events-none inset-x-0 top-0 z-50`}
      >
        <div className="relative z-10 flex items-start justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
          <LogoStiker beranda={beranda} />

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
                    <div ref={akunRef} className="relative">
                      <button
                        type="button"
                        onClick={() => setMenuAkun((v) => !v)}
                        aria-expanded={menuAkun}
                        aria-haspopup="menu"
                        className="kartu inline-flex items-center gap-1.5"
                      >
                        <UserCircle size={16} aria-hidden /> {namaDepan}
                        <CaretDown size={11} weight="bold" aria-hidden />
                      </button>
                      {menuAkun && (
                        <div
                          role="menu"
                          className="label-adegan absolute top-full right-0 mt-3 w-56 p-1.5 text-sm"
                        >
                          <p className="truncate px-3 py-2 text-xs text-kertas-soft">
                            {saya.nama}
                          </p>
                          <Link
                            role="menuitem"
                            href={`/profil/${saya.username}`}
                            className="flex items-center gap-2 px-3 py-2 hover:bg-kertas/10"
                          >
                            <UserCircle aria-hidden /> Profil saya
                          </Link>
                          {saya.peran === "admin" && (
                            <Link
                              role="menuitem"
                              href="/admin"
                              className="flex items-center gap-2 px-3 py-2 hover:bg-kertas/10"
                            >
                              <SquaresFour aria-hidden /> Dashboard admin
                            </Link>
                          )}
                          <button
                            role="menuitem"
                            type="button"
                            onClick={keluar}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-kertas/10"
                          >
                            <SignOut aria-hidden /> Keluar
                          </button>
                        </div>
                      )}
                    </div>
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
            type="button"
            onClick={() => setOpen((v) => !v)}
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
                  className="flex min-h-11 items-center text-lg text-kertas"
                >
                  Profil saya ({saya.nama})
                </Link>
                {saya.peran === "admin" && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center text-lg text-kertas"
                  >
                    Dashboard admin
                  </Link>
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
      {beranda && <DindingCatatan saya={saya} />}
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

const posisi = (t: Tempel) =>
  ({
    "--x": `${(t.x / VIDEO_W) * 100}%`,
    "--y": `${(t.y / VIDEO_H) * 100}%`,
    "--miring": `${t.miring}deg`,
    "--hadap": `${t.hadap}deg`,
  }) as CSSProperties;

function DindingCatatan({ saya }: { saya: Saya }) {
  const akun: Tempel = saya
    ? {
        ...AKUN,
        href: `/profil/${saya.username}`,
        label: `Hai, ${saya.nama.split(" ")[0]}`,
      }
    : { ...AKUN, href: "/masuk", label: "Masuk" };
  return (
    <div className="dinding pointer-events-none">
      <nav aria-label="Utama" className="dinding-video hidden xl:block">
        <ul>
          {[...TEMPEL, akun].map((t) => (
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
        </ul>
      </nav>
    </div>
  );
}
