import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "@phosphor-icons/react/dist/ssr";
import { Avatar } from "@/components/avatar";
import { Sparkle } from "@/components/pastel";
import { palet } from "@/lib/warna";
import { Ring } from "@/components/ui";
import { formatAngka, getMatkul, kontributorTeratas, PENGGUNA } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kontributor",
  description: "Mahasiswa yang membagikan catatan kuliahnya.",
};

export default function KontributorPage() {
  const daftar = kontributorTeratas(PENGGUNA.length);
  return (
    <div className="min-h-[70vh] bg-canvas">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-20">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Kontributor
        </h1>
        <p className="mt-2 max-w-lg text-ink-soft">
          Diurutkan dari jumlah suka terbanyak. Buka profil untuk melihat semua
          catatan mereka.
        </p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {daftar.map((k, i) => (
            <li key={k.username}>
              <Link
                href={`/profil/${k.username}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,.05)] transition-transform hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <Avatar nama={k.nama} warna={k.warna} size="lg" />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 font-bold">
                      <span className="truncate">{k.nama}</span>
                      {k.pro && (
                        <Star weight="fill" className="shrink-0 text-[#f6b928]" aria-label="Kontributor Pro" />
                      )}
                    </p>
                    <p className="text-sm text-muted">
                      {k.prodi} ’{String(k.angkatan).slice(2)}
                    </p>
                  </div>
                  <span className="text-sm font-extrabold text-line">#{i + 1}</span>
                </div>
                <p className="mt-4 line-clamp-2 text-sm text-ink-soft">{k.bio}</p>
                <p className="mt-3 text-xs text-muted">
                  {k.stat.matkul.map((s) => getMatkul(s)!.nama).join(" · ")}
                </p>
                <div className="relative z-10 mt-auto flex items-end justify-between pt-6">
                  <div className="text-sm">
                    <span className="font-bold">{k.stat.jumlah}</span>{" "}
                    <span className="text-muted">catatan ·</span>{" "}
                    <span className="font-bold">{formatAngka(k.stat.disukai)}</span>{" "}
                    <span className="text-muted">suka</span>
                  </div>
                  <Ring
                    value={k.stat.persenVerif}
                    warna={k.warna}
                    label={`${k.stat.persenVerif}% terverifikasi`}
                  />
                </div>
                <Sparkle
                  className="pointer-events-none absolute top-5 right-14 size-6"
                  color={palet(k.warna).light}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
