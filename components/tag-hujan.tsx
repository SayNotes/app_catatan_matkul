"use client";

import { useEffect, useRef, useState } from "react";
import { MusicNotes, Play } from "@phosphor-icons/react/dist/ssr";
import { IsiMixer } from "@/components/mixer-suara";
import { useMusik } from "@/lib/musik";

/**
 * Tag hitam di adegan, padanan "Play the shop" di paulfey.me.
 * Klik pertama memutar musik lofi dan membuka panel suara (volume musik + hujan),
 * sama seperti panel di menu.
 */
export function TagHujan() {
  const musik = useMusik();
  const [buka, setBuka] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!buka) return;
    const luar = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setBuka(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBuka(false);
    };
    document.addEventListener("pointerdown", luar);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", luar);
      document.removeEventListener("keydown", esc);
    };
  }, [buka]);

  const klik = () => {
    // buka panel; musik langsung diputar kalau belum jalan
    if (!buka && !musik.nyala) musik.toggle();
    setBuka((v) => !v);
  };

  return (
    <div ref={ref} className="absolute top-[24%] right-[3%] z-20 flex flex-col items-end lg:top-[40%]">
      <button
        type="button"
        onClick={klik}
        aria-expanded={buka}
        aria-haspopup="dialog"
        className="label-adegan tag-adegan inline-flex items-center gap-3 px-4 py-2.5 text-base font-medium sm:px-5 sm:py-3 sm:text-xl"
      >
        <span
          aria-hidden
          className={`grid size-7 shrink-0 place-items-center rounded-full bg-lampu text-malam ${musik.nyala ? "" : "ping-hujan"}`}
        >
          {musik.nyala ? <MusicNotes weight="fill" size={14} /> : <Play weight="fill" size={13} />}
        </span>
        {musik.nyala ? "Musik nyala" : "Putar musik"}
      </button>
      {buka && (
        <div
          role="dialog"
          aria-label="Pengaturan suara"
          className="label-adegan mt-3 w-[min(15rem,calc(100vw-2rem))] -rotate-2 p-3 text-sm"
        >
          <IsiMixer />
        </div>
      )}
    </div>
  );
}
