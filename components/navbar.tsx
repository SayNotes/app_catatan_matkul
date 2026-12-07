"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  List,
  MagnifyingGlass,
  NotePencil,
  SignOut,
  X,
} from "@phosphor-icons/react/dist/ssr";

const LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/matkul", label: "Mata Kuliah" },
  { href: "/kontributor", label: "Kontributor" },
  { href: "/#cara-kerja", label: "Cara Kerja" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Catatku, ke beranda">
      <span className="grid size-9 place-items-center rounded-xl bg-ink text-white shadow-[0_4px_10px_-4px_rgba(0,0,0,.5)]">
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
          <circle cx="8" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="15.5" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </span>
      <span className="text-[17px] font-bold tracking-tight">Catatku</span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saya, setSaya] = useState<{ nama: string; peran: string } | null>(null);

  // dicek ulang tiap pindah halaman supaya ikut berubah setelah masuk/keluar
  useEffect(() => {
    fetch("/api/auth/saya")
      .then((r) => r.json())
      .then(setSaya, () => setSaya(null));
  }, [pathname]);

  async function keluar() {
    await fetch("/api/auth/keluar", { method: "POST" });
    setSaya(null);
    router.push("/");
    router.refresh();
  }

  const links = [
    ...LINKS,
    ...(saya?.peran === "admin" ? [{ href: "/admin", label: "Admin" }] : []),
    ...(saya ? [] : [{ href: "/masuk", label: "Masuk" }]),
  ];

  const aktif = (href: string) =>
    href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Logo />

        <nav aria-label="Utama" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`rounded-full px-3.5 py-2 transition-colors ${
                    aktif(l.href)
                      ? "bg-canvas font-semibold text-ink"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/matkul"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-[#d9dade] px-3.5 text-sm font-medium transition-colors hover:border-ink sm:inline-flex"
          >
            <MagnifyingGlass aria-hidden /> Cari
          </Link>
          <Link
            href="/kirim"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-sm font-semibold text-white transition-colors hover:bg-black"
          >
            <NotePencil aria-hidden weight="bold" />
            <span className="hidden sm:inline">Kirim Catatan</span>
            <span className="sm:hidden">Kirim</span>
          </Link>
          {saya && (
            <button
              type="button"
              onClick={keluar}
              className="grid size-9 place-items-center rounded-lg border border-[#d9dade] transition-colors hover:border-ink"
              aria-label={`Keluar (${saya.nama})`}
              title={`Keluar (${saya.nama})`}
            >
              <SignOut aria-hidden />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-lg border border-[#d9dade] md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            {open ? <X /> : <List />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="border-t border-line bg-white md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-sm ${
                    aktif(l.href) ? "bg-canvas font-semibold" : "text-ink-soft"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
