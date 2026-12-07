import Link from "next/link";
import { Eye, Heart } from "@phosphor-icons/react/dist/ssr";
import {
  formatAngka,
  formatTanggal,
  getMatkul,
  getPengguna,
  type Catatan,
} from "@/lib/data";
import { palet } from "@/lib/warna";
import { Avatar } from "./avatar";
import { StatusPill } from "./ui";

/** Satu baris catatan: judul ke halaman catatan, penulis ke profilnya. */
export function KartuCatatan({
  catatan,
  tampilkanMatkul = false,
}: {
  catatan: Catatan;
  tampilkanMatkul?: boolean;
}) {
  const m = getMatkul(catatan.matkul)!;
  const u = getPengguna(catatan.penulis)!;
  const p = palet(m.warna);
  return (
    <article className="group relative flex gap-4 rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.05)] transition-shadow hover:shadow-[0_14px_30px_-18px_rgba(0,0,0,.3)]">
      <div
        className="flex size-12 shrink-0 flex-col items-center justify-center rounded-xl leading-none"
        style={{ background: p.soft, color: p.dark }}
      >
        <span className="text-[9px] font-semibold tracking-wider">PERT.</span>
        <span className="text-lg font-extrabold">{catatan.pertemuan}</span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          {tampilkanMatkul && (
            <span className="text-xs font-semibold" style={{ color: p.dark }}>
              {m.nama}
            </span>
          )}
          <StatusPill status={catatan.status} />
        </div>
        <h3 className="mt-1.5 text-base leading-snug font-bold">
          {/* seluruh kartu bisa diklik lewat pseudo-element */}
          <Link
            href={`/catatan/${catatan.id}`}
            className="after:absolute after:inset-0 after:rounded-2xl group-hover:underline"
          >
            {catatan.judul}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-ink-soft">
          {catatan.ringkasan}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
          <Link
            href={`/profil/${u.username}`}
            className="relative z-10 flex items-center gap-2 font-semibold text-ink hover:underline"
          >
            <Avatar nama={u.nama} warna={u.warna} size="xs" />
            {u.nama}
          </Link>
          <span>{formatTanggal(catatan.tanggal)}</span>
          <span className="flex items-center gap-1">
            <Eye aria-hidden /> {formatAngka(catatan.dibaca)}
          </span>
          <span className="flex items-center gap-1">
            <Heart aria-hidden weight="fill" className="text-[#e5483b]" />
            {catatan.disukai}
          </span>
        </div>
      </div>
    </article>
  );
}
