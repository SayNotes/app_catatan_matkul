import type { ReactNode } from "react";
import { GeoArt } from "./geo-art";
import { IkonMatkulIcon } from "./ikon-matkul";
import { RakInteraktif, type ItemRak } from "./rak-interaktif";
import { MATKUL, catatanByMatkul, labelSks, matkulPopuler, type MataKuliah } from "@/lib/data";
import { palet } from "@/lib/warna";

/**
 * Rak mata kuliah di bawah hero, meniru rak kaset di paulfey.me/work:
 * tiap mata kuliah jadi sampul buku yang berdiri di balik papan kayu.
 * Sampul digambar di server; interaksinya (angkat, tarik, tirai) di RakInteraktif.
 */

/** ukuran relatif terhadap lebar sampul, supaya desainnya ikut membesar/mengecil */
const u = (k: number) => `calc(var(--sampul-w) * ${k})`;

const MIRING = [-1.3, 1.1, -0.8, 1.4, -1.2, 0.7, -0.5, 1.3, -1];

const MALAM = "#0e1626";
const MALAM_2 = "#16213a";
const KERTAS = "#f6ecd9";
const INK = "#1c1c1e";

const BINTANG = `polygon(${Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
  const r = i % 2 ? 38 : 50;
  return `${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`;
}).join(", ")})`;

export function RakMatkul() {
  // rak hero cukup 8 buku (matkul dengan catatan terbanyak) + sampul "Semua Mata Kuliah"
  const items: ItemRak[] = matkulPopuler(8).map((m, i) => {
    const jumlah = catatanByMatkul(m.slug).length;
    return {
      key: m.slug,
      href: `/matkul/${m.slug}`,
      label: `${m.nama}, semester ${m.semester}, ${jumlah} catatan`,
      warna: palet(m.warna).dark,
      judul: m.nama,
      sub: [`Semester ${m.semester}`, labelSks(m)].filter(Boolean).join(" · "),
      kode: `${m.kode} · ${jumlah} catatan`,
      miring: MIRING[i % MIRING.length],
      sampul: <Sampul m={m} varian={i % 4} />,
    };
  });
  items.push({
    key: "semua",
    href: "/matkul",
    label: `Semua mata kuliah (${MATKUL.length})`,
    warna: MALAM,
    judul: "Semua Mata Kuliah",
    sub: "Koleksi lengkap",
    kode: `${MATKUL.length} matkul`,
    miring: MIRING[8 % MIRING.length],
    sampul: <SampulSemua jumlah={MATKUL.length} />,
  });

  return (
    <div className="rak pointer-events-none absolute inset-x-0 bottom-0 z-20">
      <RakInteraktif items={items} />
      <div aria-hidden className="papan-rak" />
    </div>
  );
}

/* ---------------- sampul ---------------- */

function Kulit({ bg, children }: { bg: string; children: ReactNode }) {
  return (
    <span
      className="kulit relative block overflow-hidden rounded-[2px_4px_4px_2px] select-none"
      style={{ width: "var(--sampul-w)", height: "var(--sampul-h)", background: bg }}
    >
      {children}
      <span aria-hidden className="grain pointer-events-none absolute inset-0 opacity-50" />
      {/* bayangan bibir papan di bagian bawah sampul */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgb(0_0_0/.32)_74%)]"
      />
      <span aria-hidden className="punggung pointer-events-none absolute inset-y-0 left-0" />
    </span>
  );
}

function Teks({ children }: { children: ReactNode }) {
  return (
    <span
      className="absolute inset-x-0 top-0 block"
      style={{ padding: `${u(0.1)} ${u(0.09)} 0 ${u(0.15)}` }}
    >
      {children}
    </span>
  );
}

function Meta({ m, warna }: { m: MataKuliah; warna: string }) {
  return (
    <span
      className="block font-semibold tracking-[0.1em] whitespace-nowrap uppercase"
      style={{ fontSize: `max(8px, ${u(0.072)})`, color: warna }}
    >
      Semester {m.semester}
    </span>
  );
}

/** ukuran judul mengikuti kata terpanjang supaya tidak terpotong; lebar = ruang teks per lebar sampul */
function ukuranJudul(nama: string, lebar: number) {
  const terpanjang = Math.max(...nama.split(/\s+/).map((k) => k.length));
  return Math.min(0.128, lebar / (terpanjang * 0.7));
}

function Judul({ nama, warna, lebar }: { nama: string; warna: string; lebar: number }) {
  return (
    <span
      className="mt-[0.35em] line-clamp-3 block font-serif leading-[1.04] font-bold tracking-tight [overflow-wrap:anywhere] [text-wrap:balance]"
      style={{ fontSize: u(ukuranJudul(nama, lebar)), color: warna }}
    >
      {nama}
    </span>
  );
}

function Sampul({ m, varian }: { m: MataKuliah; varian: number }) {
  const p = palet(m.warna);

  // 0: matahari terbenam di atas bukit (mirip poster di dinding toko Paul)
  if (varian === 0) {
    return (
      <Kulit bg={p.dark}>
        <svg viewBox="0 0 120 160" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full">
          <circle cx="80" cy="96" r="30" fill={p.light} />
          <path d="M0 104 Q28 84 58 100 T120 94 V160 H0Z" fill={p.base} />
          <path d="M0 122 Q42 106 82 120 T120 116 V160 H0Z" fill={MALAM} fillOpacity=".7" />
        </svg>
        <Teks>
          <Meta m={m} warna="rgb(246 236 217 / .8)" />
          <Judul nama={m.nama} warna={KERTAS} lebar={0.74} />
        </Teks>
      </Kulit>
    );
  }

  // 1: label kertas tertempel ala buku teks lama, pola geometris di bawah
  if (varian === 1) {
    return (
      <Kulit bg={p.base}>
        <span className="absolute bottom-[22%] left-[13%] block w-[78%]">
          <GeoArt warna={m.warna} seed={m.slug} terang className="block w-full" />
        </span>
        <span
          className="absolute top-[8%] right-[8%] left-[15%] block shadow-[0_1px_2px_rgb(0_0_0/.25)]"
          style={{ background: KERTAS, padding: u(0.07) }}
        >
          <Meta m={m} warna={p.dark} />
          <Judul nama={m.nama} warna={INK} lebar={0.6} />
        </span>
      </Kulit>
    );
  }

  // 2: kertas krem dengan lengkungan warna-warni
  if (varian === 2) {
    const tinggi = [88, 66, 100, 78];
    return (
      <Kulit bg={KERTAS}>
        <span className="absolute right-[10%] bottom-[12%] left-[14%] flex h-[44%] items-end gap-[5%]">
          {[p.base, p.light, p.dark, MALAM_2].map((w, i) => (
            <span
              key={i}
              className="block flex-1 rounded-t-full"
              style={{ background: w, height: `${tinggi[i]}%` }}
            />
          ))}
        </span>
        <Teks>
          <Meta m={m} warna={p.dark} />
          <Judul nama={m.nama} warna={INK} lebar={0.74} />
        </Teks>
      </Kulit>
    );
  }

  // 3: malam, ikon di dalam bulatan warna (di bawah judul, tidak menimpa teks)
  return (
    <Kulit bg={MALAM_2}>
      <span
        aria-hidden
        className="absolute block rounded-full"
        style={{ width: u(0.7), height: u(0.7), right: u(-0.14), bottom: u(0.12), background: p.base }}
      />
      <IkonMatkulIcon
        ikon={m.ikon}
        weight="duotone"
        className="absolute"
        style={{ width: u(0.34), height: u(0.34), right: u(0.04), bottom: u(0.3), color: KERTAS }}
      />
      <Teks>
        <Meta m={m} warna={p.light} />
        <Judul nama={m.nama} warna={KERTAS} lebar={0.74} />
      </Teks>
    </Kulit>
  );
}

/** Sampul penutup ala album kompilasi: putih polos + stiker bintang di pojok kanan atas. */
function SampulSemua({ jumlah }: { jumlah: number }) {
  return (
    <Kulit bg="#ffffff">
      <span
        aria-hidden
        className="absolute z-[1] grid place-items-center font-serif leading-none font-black"
        style={{
          right: u(0.03),
          top: u(0.04),
          width: u(0.3),
          height: u(0.3),
          clipPath: BINTANG,
          background: MALAM,
          color: "#ffffff",
          // angka 3 digit (mis. 200) dikecilkan supaya tetap di dalam bintang
          fontSize: u(jumlah >= 100 ? 0.095 : 0.13),
        }}
      >
        {jumlah}
      </span>
      <Teks>
        <span
          className="mt-[0.2em] block font-serif leading-[0.98] font-black text-malam italic"
          style={{ fontSize: u(0.13) }}
        >
          Semua
          <br />
          Mata
          <br />
          Kuliah
        </span>
        <span
          className="mt-[0.6em] block font-semibold tracking-[0.1em] whitespace-nowrap text-malam/70 uppercase"
          style={{ fontSize: `max(8px, ${u(0.072)})` }}
        >
          Koleksi lengkap
        </span>
      </Teks>
    </Kulit>
  );
}
