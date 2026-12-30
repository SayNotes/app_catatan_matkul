import type { CSSProperties } from "react";
import type { IkonMatkul, MataKuliah } from "@/lib/data";
import { ukuranJudul } from "@/lib/kipas";
import { palet, type Warna } from "@/lib/warna";
import { GeoArt } from "./geo-art";
import { IkonMatkulIcon } from "./ikon-matkul";

const KERTAS = "#f6ecd9";

/** Yang dibutuhkan untuk menggambar poster catatan; panel admin tidak punya data selengkap CatatanRingkas. */
type IsiPoster = { id: string; judul: string; pertemuan: number; matkulDetail: Pick<MataKuliah, "nama" | "warna" | "ikon"> };

type Motif = { warna: Warna; ikon: IkonMatkul; seed: string; varian: number };

/** Empat gaya poster bergiliran. Pasangan warnanya dipilih supaya teksnya selalu terbaca (NF-09). */
function gaya({ warna, varian }: Motif) {
  const p = palet(warna);
  return [
    { latar: p.light, teks: p.pekat },
    { latar: KERTAS, teks: p.pekat },
    { latar: p.pekat, teks: KERTAS },
    { latar: p.dark, teks: "#ffffff" },
  ][varian % 4];
}

/**
 * Poster kertas kusut, digambar dari warna dan ikon mata kuliahnya. Ukurannya mengikuti wadah:
 * semua ukuran di dalamnya memakai cqw, dan wadahnya harus `position: relative` berbanding 2:3.
 */
function Poster({ motif, atas, judul, ukuran }: { motif: Motif; atas: [string, string]; judul: string; ukuran?: number }) {
  const { warna, ikon, seed } = motif;
  const varian = motif.varian % 4;
  const p = palet(warna);
  const { latar, teks } = gaya(motif);
  return (
    <span className="poster" style={{ background: latar, color: teks }}>
      {varian === 0 && (
        <IkonMatkulIcon
          ikon={ikon}
          weight="fill"
          className="absolute -right-[8%] -bottom-[4%] h-auto w-[78%] -rotate-12"
          style={{ color: p.dark }}
        />
      )}
      {varian === 1 && <span aria-hidden className="poster-titik" style={{ "--titik": p.dark } as CSSProperties} />}
      {varian === 2 && (
        <svg viewBox="0 0 200 300" aria-hidden className="absolute inset-0 size-full">
          <circle cx="100" cy="216" r="112" fill={p.dark} fillOpacity=".55" />
          <circle cx="100" cy="216" r="84" fill={p.base} />
          <circle cx="100" cy="216" r="54" fill={p.light} />
          <path d="M0 238 Q52 214 104 236 T200 230 V300 H0Z" fill="#0e1626" />
        </svg>
      )}
      {varian === 3 && (
        <span className="absolute inset-x-[8%] bottom-[6%] block">
          <GeoArt warna={warna} seed={seed} terang className="block w-full" />
        </span>
      )}
      <span className="relative block p-[8%]">
        <span className="flex justify-between gap-2 text-[5cqw] font-bold tracking-wide uppercase">
          <span className="truncate">{atas[0]}</span>
          <span className="shrink-0">{atas[1]}</span>
        </span>
        <span
          className="mt-[5cqw] line-clamp-6 block font-poster leading-[1.08] uppercase [overflow-wrap:anywhere]"
          style={{ fontSize: `${ukuran ?? ukuranJudul(judul)}cqw` }}
        >
          {judul}
        </span>
      </span>
      <span aria-hidden className="poster-kusut" />
    </span>
  );
}

export function PosterMatkul({ m, varian }: { m: MataKuliah; varian: number }) {
  return (
    <Poster
      motif={{ warna: m.warna, ikon: m.ikon, seed: m.slug, varian }}
      atas={[m.kode, `Smt ${m.semester}`]}
      judul={m.nama}
    />
  );
}

export function PosterCatatan({ c, varian }: { c: IsiPoster; varian: number }) {
  const m = c.matkulDetail;
  return (
    <Poster
      motif={{ warna: m.warna, ikon: m.ikon, seed: c.id, varian }}
      atas={[m.nama, `P${c.pertemuan}`]}
      judul={c.judul}
    />
  );
}

/** Poster polos tanpa mata kuliah, untuk langkah "Cara kerja". */
export function PosterLangkah({ nomor, dari, motif }: { nomor: number; dari: number; motif: Motif }) {
  return <Poster motif={motif} atas={["Langkah", `${nomor} dari ${dari}`]} judul={String(nomor)} ukuran={64} />;
}

/** Potongan poster melebar (16:9) sebagai gambar kartu catatan. */
export function SampulCatatan({ c, varian, className = "" }: { c: IsiPoster; varian: number; className?: string }) {
  const m = c.matkulDetail;
  const p = palet(m.warna);
  const { latar, teks } = gaya({ warna: m.warna, ikon: m.ikon, seed: c.id, varian });
  return (
    <span aria-hidden className={`relative block aspect-video overflow-hidden ${className}`}>
      <span className="poster" style={{ background: latar, color: teks }}>
        {varian % 4 === 1 && <span className="poster-titik" style={{ "--titik": p.dark, left: "42%", bottom: "-40%", width: "70%" } as CSSProperties} />}
        {varian % 4 === 3 ? (
          <span className="absolute top-[12%] right-[6%] block w-[60%]">
            <GeoArt warna={m.warna} seed={c.id} terang className="block w-full" />
          </span>
        ) : (
          <IkonMatkulIcon
            ikon={m.ikon}
            weight="fill"
            className="absolute -right-[4%] -bottom-[18%] h-auto w-[52%] -rotate-12"
            style={{ color: varian % 4 === 2 ? p.base : p.dark }}
          />
        )}
        <span className="absolute bottom-[5cqw] left-[5cqw] font-poster text-[24cqw] leading-[0.9]">P{c.pertemuan}</span>
        <span className="poster-kusut" />
      </span>
    </span>
  );
}
