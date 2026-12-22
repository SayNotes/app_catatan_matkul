"use client";

import type { CSSProperties } from "react";
import { Pause, Play, SkipBack, SkipForward } from "@phosphor-icons/react/dist/ssr";
import { JUMLAH_LAGU, useMusik } from "@/lib/musik";
import { DAFTAR_AMBIEN, aturVolumeAmbien, toggleAmbien, useAmbien } from "@/lib/suara";

/** Satu baris di mixer: tombol putar/jeda + geseran volume. */
function Baris({
  judul,
  nyala,
  onToggle,
  volume,
  onVolume,
  info,
  onBerikut,
  onSebelum,
}: {
  judul: string;
  nyala: boolean;
  onToggle: () => void;
  volume: number;
  onVolume: (v: number) => void;
  info?: string;
  onBerikut?: () => void;
  onSebelum?: () => void;
}) {
  const kecil = "grid size-5 place-items-center text-kertas/80 hover:text-lampu";
  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={nyala}
        aria-label={`${nyala ? "Jeda" : "Putar"} ${judul.toLowerCase()}`}
        className="grid size-7 shrink-0 place-items-center rounded-full bg-lampu text-malam transition-transform duration-200 hover:scale-105"
      >
        {nyala ? <Pause weight="fill" size={11} /> : <Play weight="fill" size={11} />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] leading-tight font-semibold text-kertas">{judul}</span>
          {onBerikut && (
            <span className="flex items-center gap-1 text-[10.5px] text-kertas-soft/70">
              {info && <span className="mr-1">{info}</span>}
              {onSebelum && (
                <button
                  type="button"
                  onClick={onSebelum}
                  aria-label="Lagu sebelumnya"
                  title="Lagu sebelumnya"
                  className={kecil}
                >
                  <SkipBack weight="fill" size={11} />
                </button>
              )}
              <button
                type="button"
                onClick={onBerikut}
                aria-label="Lagu berikutnya"
                title="Lagu berikutnya"
                className={kecil}
              >
                <SkipForward weight="fill" size={11} />
              </button>
            </span>
          )}
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(volume * 100)}
          onChange={(e) => onVolume(Number(e.target.value) / 100)}
          aria-label={`Volume ${judul.toLowerCase()}`}
          style={{ "--isi": `${Math.round(volume * 100)}%` } as CSSProperties}
          className="geser-volume mt-1 w-full"
        />
      </div>
    </div>
  );
}

/** Isi mixer: musik lofi + suara suasana, masing-masing dengan volume sendiri. */
export function IsiMixer() {
  const musik = useMusik();
  const ambien = useAmbien();
  return (
    <div className="grid gap-2.5">
      <Baris
        judul="Musik lofi"
        nyala={musik.nyala}
        onToggle={musik.toggle}
        volume={musik.volume}
        onVolume={musik.aturVolume}
        info={musik.nyala ? `Lagu ${musik.lagu + 1}/${JUMLAH_LAGU}` : undefined}
        onBerikut={musik.berikut}
        onSebelum={musik.sebelum}
      />
      {DAFTAR_AMBIEN.map(({ id, judul }) => (
        <Baris
          key={id}
          judul={judul}
          nyala={ambien[id].nyala}
          onToggle={() => toggleAmbien(id)}
          volume={ambien[id].volume}
          onVolume={(v) => aturVolumeAmbien(id, v)}
        />
      ))}
    </div>
  );
}
