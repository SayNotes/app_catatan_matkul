"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react/dist/ssr";
import { CATATAN, MATKUL, getMatkul, getPengguna } from "@/lib/data";
import { palet } from "@/lib/warna";
import { MatkulCard } from "./matkul-card";
import { IkonMatkulIcon } from "./ikon-matkul";
import { EmptyState } from "./empty-state";

const SEMESTER = Array.from(new Set(MATKUL.map((m) => m.semester))).sort(
  (a, b) => a - b,
);

export function MatkulExplorer() {
  const [q, setQ] = useState("");
  const [sem, setSem] = useState<number | null>(null);

  const kata = q.trim().toLowerCase();

  const matkul = useMemo(
    () =>
      MATKUL.filter(
        (m) =>
          (sem === null || m.semester === sem) &&
          (!kata ||
            m.nama.toLowerCase().includes(kata) ||
            m.kode.toLowerCase().includes(kata) ||
            m.deskripsi.toLowerCase().includes(kata)),
      ),
    [kata, sem],
  );

  const catatan = useMemo(
    () =>
      kata
        ? CATATAN.filter(
            (c) =>
              (sem === null || getMatkul(c.matkul)?.semester === sem) &&
              (c.judul.toLowerCase().includes(kata) ||
                c.ringkasan.toLowerCase().includes(kata) ||
                c.tag.some((t) => t.toLowerCase().includes(kata))),
          )
        : [],
    [kata, sem],
  );

  const reset = () => {
    setQ("");
    setSem(null);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-md">
          <label htmlFor="cari" className="sr-only">
            Cari mata kuliah atau catatan
          </label>
          <MagnifyingGlass
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
            size={18}
          />
          <input
            id="cari"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="mis. normalisasi, kalkulus, TI407"
            className="h-12 w-full rounded-xl border border-line bg-white pr-10 pl-11 text-sm shadow-[0_1px_2px_rgba(0,0,0,.04)] outline-none placeholder:text-muted focus:border-ink"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label="Hapus pencarian"
              className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted hover:bg-canvas hover:text-ink"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Saring semester"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0 md:pb-0"
        >
          <Chip aktif={sem === null} onClick={() => setSem(null)}>
            Semua
          </Chip>
          {SEMESTER.map((s) => (
            <Chip key={s} aktif={sem === s} onClick={() => setSem(s)}>
              Semester {s}
            </Chip>
          ))}
        </div>
      </div>

      {kata && catatan.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-semibold text-ink-soft">
            {catatan.length} catatan cocok dengan “{q.trim()}”
          </h2>
          <ul className="mt-3 grid gap-2 md:grid-cols-2">
            {catatan.map((c) => {
              const m = getMatkul(c.matkul)!;
              const u = getPengguna(c.penulis)!;
              return (
                <li key={c.id}>
                  <Link
                    href={`/catatan/${c.id}`}
                    className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,.05)] hover:shadow-md"
                  >
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-lg text-white"
                      style={{ background: palet(m.warna).base }}
                    >
                      <IkonMatkulIcon ikon={m.ikon} size={20} weight="fill" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">
                        {c.judul}
                      </span>
                      <span className="block truncate text-xs text-muted">
                        {m.nama} · P{c.pertemuan} · {u.nama}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {matkul.length > 0 ? (
        <>
          {kata && (
            <h2 className="mt-10 text-sm font-semibold text-ink-soft">
              Mata kuliah
            </h2>
          )}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {matkul.map((m, i) => (
              <MatkulCard
                varian={i}
                key={m.slug}
                matkul={m}
                jumlah={CATATAN.filter((c) => c.matkul === m.slug).length}
              />
            ))}
          </div>
        </>
      ) : (
        catatan.length === 0 && (
          <EmptyState
            className="mt-10"
            judul="Belum ada yang cocok"
            teks="Coba kata kunci lain, atau tampilkan semua semester."
            aksi={
              <button
                type="button"
                onClick={reset}
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white"
              >
                Tampilkan semua
              </button>
            }
          />
        )
      )}
    </div>
  );
}

function Chip({
  aktif,
  onClick,
  children,
}: {
  aktif: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={aktif}
      className={`h-9 shrink-0 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors ${
        aktif
          ? "bg-ink text-white"
          : "bg-white text-ink-soft shadow-[0_1px_2px_rgba(0,0,0,.06)] hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
