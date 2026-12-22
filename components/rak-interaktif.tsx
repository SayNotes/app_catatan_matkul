"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { sfx } from "@/lib/suara";

/**
 * Interaksi rak ala paulfey.me/work:
 * - sampul baru terangkat setelah kursor "diam" sebentar di atasnya (40/90 ms),
 *   jadi kalau kursor menyapu rak, sampul tidak loncat semua
 * - turun lagi 120 ms setelah kursor pergi
 * - klik: kertas catatan ditarik keluar dari buku, lalu tirai warna membuka halaman matkul
 * - sentuh: ketuk pertama mengangkat, ketuk kedua membuka
 * - keyboard: fokus mengangkat sampul, panah kiri/kanan pindah sampul
 */

export interface ItemRak {
  key: string;
  href: string;
  label: string;
  warna: string;
  judul: string;
  sub: string;
  kode: string;
  miring: number;
  sampul: ReactNode;
}

const kurangiGerak = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function RakInteraktif({ items }: { items: ItemRak[] }) {
  const router = useRouter();
  const ulRef = useRef<HTMLUListElement>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [tarik, setTarik] = useState<number | null>(null);
  const selRef = useRef<number | null>(null);
  const tarikRef = useRef(false);
  const hovRef = useRef<number[]>([]);
  const outRef = useRef<number[]>([]);
  const pointerRef = useRef("");
  const sudahRef = useRef(false);

  function pilih(i: number) {
    if (selRef.current === i) return;
    selRef.current = i;
    setSel(i);
    sfx("flick");
    const ul = ulRef.current;
    const li = ul?.children[i] as HTMLElement | undefined;
    if (ul && li && ul.scrollWidth > ul.clientWidth + 4) {
      const r = li.getBoundingClientRect();
      const s = ul.getBoundingClientRect();
      if (r.left < s.left || r.right > s.right) {
        li.scrollIntoView({ behavior: kurangiGerak() ? "auto" : "smooth", inline: "center", block: "nearest" });
      }
    }
  }

  function lepas() {
    selRef.current = null;
    setSel(null);
  }

  function buka(i: number, el: HTMLElement) {
    if (tarikRef.current) return;
    const it = items[i];
    pilih(i);
    if (kurangiGerak()) {
      router.push(it.href);
      return;
    }
    tarikRef.current = true;
    setTarik(i);
    sfx("slide");
    window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      const ev = new CustomEvent("catatku:buka", {
        cancelable: true,
        detail: {
          href: it.href,
          warna: it.warna,
          judul: it.judul,
          rect: { top: r.top, left: r.left, right: r.right, bottom: r.bottom },
        },
      });
      // kalau tidak ada tirai transisi yang menangkap, langsung pindah halaman
      if (window.dispatchEvent(ev)) router.push(it.href);
    }, 420);
  }

  useEffect(() => {
    const hov = hovRef.current;
    const out = outRef.current;
    // sentuh: ketuk di luar rak menurunkan sampul yang terangkat
    const luar = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && selRef.current !== null && !ulRef.current?.contains(e.target as Node)) {
        lepas();
      }
    };
    document.addEventListener("pointerdown", luar);
    return () => {
      document.removeEventListener("pointerdown", luar);
      hov.forEach((t) => clearTimeout(t));
      out.forEach((t) => clearTimeout(t));
      // beranda disembunyikan/ditinggal (Next menyimpan halaman lama di <Activity>):
      // kembalikan rak ke posisi awal supaya saat kembali buku sudah di tempatnya
      selRef.current = null;
      tarikRef.current = false;
      setSel(null);
      setTarik(null);
    };
  }, []);

  return (
    <nav aria-label="Rak mata kuliah">
      <ul
        ref={ulRef}
        className="rak-isi"
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && !tarikRef.current) lepas();
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null) && !tarikRef.current) lepas();
        }}
        onKeyDownCapture={() => {
          pointerRef.current = "";
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          const links = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>("a.sampul"));
          const i = links.indexOf(document.activeElement as HTMLAnchorElement);
          if (i < 0) return;
          e.preventDefault();
          const j = Math.min(links.length - 1, Math.max(0, i + (e.key === "ArrowRight" ? 1 : -1)));
          links[j].focus();
        }}
      >
        {items.map((it, i) => (
          <li
            key={it.key}
            className={`${sel === i ? "sel" : ""} ${tarik === i ? "tarik" : ""}`}
            style={{ "--r": `${it.miring}deg`, "--i": i } as CSSProperties}
            onPointerDown={(e) => {
              pointerRef.current = e.pointerType;
              sudahRef.current = selRef.current === i;
            }}
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse" || selRef.current === i) return;
              clearTimeout(hovRef.current[i]);
              hovRef.current[i] = window.setTimeout(() => pilih(i), selRef.current !== null ? 90 : 40);
            }}
            onPointerEnter={() => clearTimeout(outRef.current[i])}
            onPointerLeave={(e) => {
              clearTimeout(hovRef.current[i]);
              if (e.pointerType !== "mouse") return;
              clearTimeout(outRef.current[i]);
              outRef.current[i] = window.setTimeout(() => {
                if (selRef.current === i && !tarikRef.current) lepas();
              }, 120);
            }}
          >
            <Link
              href={it.href}
              className="sampul"
              aria-label={it.label}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) pilih(i);
              }}
              onClick={(e) => {
                // ctrl/cmd/shift-klik tetap buka tab baru seperti link biasa
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                const sentuh = window.matchMedia("(hover: none)").matches;
                const pt = pointerRef.current;
                if (pt && (pt !== "mouse" || sentuh) && !sudahRef.current) {
                  sudahRef.current = true;
                  pilih(i);
                  return;
                }
                buka(i, e.currentTarget);
              }}
            >
              <span aria-hidden className="kertas-dalam" />
              {it.sampul}
              <span aria-hidden className="tag-info">
                <b>{it.judul}</b>
                <span>{it.sub}</span>
                <i>{it.kode}</i>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
