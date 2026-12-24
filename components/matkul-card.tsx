import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { MataKuliah } from "@/lib/data";
import { palet } from "@/lib/warna";
import { IkonMatkulIcon } from "./ikon-matkul";
import { PastelDecor, gradienPastel } from "./pastel";

/** Kartu mata kuliah: sampul pastel bertekstur seperti kartu di hero. */
export function MatkulCard({
  matkul,
  jumlah,
  varian = 0,
}: {
  matkul: MataKuliah;
  jumlah: number;
  varian?: number;
}) {
  const p = palet(matkul.warna);
  return (
    <Link
      href={`/matkul/${matkul.slug}`}
      className="group flex flex-col rounded-[24px] bg-white p-2 ring-1 ring-line transition-[transform,box-shadow] duration-200 hover:-translate-y-1"
      style={{ boxShadow: `0 24px 40px -30px ${p.glow}` }}
    >
      <div
        className="relative h-36 overflow-hidden rounded-[18px] p-4 text-white"
        style={{ background: gradienPastel(matkul.warna) }}
      >
        <PastelDecor warna={matkul.warna} varian={varian} />
        <div className="relative flex items-center justify-between">
          <span className="rounded-full bg-white/25 px-2.5 py-1 text-[11px] font-semibold tracking-wide ring-1 ring-white/40">
            {matkul.kode}
          </span>
          <span className="text-xs font-medium text-white/90">
            Semester {matkul.semester}
          </span>
        </div>
        <span className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-2xl bg-white/25 ring-1 ring-white/50 backdrop-blur-sm">
          <IkonMatkulIcon ikon={matkul.ikon} size={26} weight="bold" />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3 pt-4 pb-3">
        <h3 className="text-lg leading-snug font-bold">{matkul.nama}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
          {matkul.deskripsi}
        </p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-sm text-muted">
            <span className="font-semibold text-ink">{jumlah}</span> catatan
            {matkul.sks > 0 && ` · ${matkul.sks} SKS`}
          </span>
          <span
            className="grid size-9 place-items-center rounded-full bg-[var(--s)] text-[var(--d)] transition-colors group-hover:bg-[var(--d)] group-hover:text-white"
            style={
              { "--s": p.soft, "--d": p.dark } as React.CSSProperties
            }
          >
            <ArrowRight
              weight="bold"
              aria-hidden
              className="transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
