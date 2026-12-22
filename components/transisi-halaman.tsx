"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Tirai transisi saat buku di rak dibuka (ala laci studi kasus paulfey.me):
 * warna sampul melebar dari posisi sampul sampai menutup layar, halaman matkul dimuat,
 * lalu tirai tersingkap ke atas. Dipasang di layout supaya tetap ada saat pindah halaman.
 */

type Detail = {
  href: string;
  warna: string;
  judul: string;
  rect: { top: number; left: number; right: number; bottom: number };
};
type Tirai = Detail & { keluar: boolean };

export function TransisiHalaman() {
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState<Tirai | null>(null);

  useEffect(() => {
    const buka = (e: Event) => {
      e.preventDefault(); // tanda: tirai yang mengurus pindah halaman
      setT({ ...(e as CustomEvent<Detail>).detail, keluar: false });
    };
    window.addEventListener("catatku:buka", buka);
    return () => window.removeEventListener("catatku:buka", buka);
  }, []);

  // halaman tujuan sudah tampil di balik tirai: saatnya menyingkap
  if (t && !t.keluar && pathname === t.href) {
    setT({ ...t, keluar: true });
  }

  // buka: dari kotak sampul melebar ke layar penuh (paksa reflow dulu supaya transisinya jalan)
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !t || t.keluar) return;
    const { rect, href } = t;
    el.style.transition = "none";
    el.style.clipPath = `inset(${rect.top}px ${window.innerWidth - rect.right}px ${window.innerHeight - rect.bottom}px ${rect.left}px round 4px)`;
    el.getBoundingClientRect();
    el.style.transition = "";
    el.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
    el.dataset.fase = "penuh";
    const pindah = window.setTimeout(() => router.push(href), 600);
    // jaga-jaga kalau halaman tujuan tidak pernah tiba
    const darurat = window.setTimeout(() => setT((v) => (v ? { ...v, keluar: true } : v)), 4000);
    return () => {
      clearTimeout(pindah);
      clearTimeout(darurat);
    };
  }, [t, router]);

  // singkap ke atas, lalu lepas
  const keluar = t?.keluar ?? false;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !keluar) return;
    el.dataset.fase = "keluar";
    el.style.clipPath = "inset(0px 0px 100% 0px round 0px)";
    const id = window.setTimeout(() => setT(null), 560);
    return () => clearTimeout(id);
  }, [keluar]);

  if (!t) return null;
  return (
    <div ref={ref} aria-hidden className="tirai fixed inset-0 z-[70]" style={{ background: t.warna }}>
      <span className="tirai-judul">{t.judul}</span>
    </div>
  );
}
