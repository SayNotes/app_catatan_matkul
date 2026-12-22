"use client";

import { useEffect, useRef, useState } from "react";
import { sfx } from "@/lib/suara";

/**
 * Papan rak + lampu strip LED di sisi bawahnya, seolah halaman di bawah hero adalah kolong meja.
 * Papan dan lampu menempel (sticky) di atas layar; isi halaman tergulir lewat di bawah lampu.
 * Lampu menyala (berkedip sebentar) saat papan sudah naik ke ~3/4 layar, sekali per kunjungan.
 */
export function LampuLed() {
  const ref = useRef<HTMLDivElement>(null);
  const [nyala, setNyala] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNyala(true);
        sfx("klik");
        io.disconnect();
      },
      // nyala saat lampu sudah naik ke ~3/4 layar, supaya kedipnya terlihat
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* papan rak + lampu: menempel di atas layar, isi halaman lewat di bawahnya */}
      <div ref={ref} aria-hidden data-nyala={nyala} className="lekat-papan">
        <div className="papan-rak" />
        <span className="lampu-led-profil">
          <i />
        </span>
      </div>
      <div aria-hidden data-nyala={nyala} className="lekat-cahaya">
        <span className="lampu-led-cahaya" />
      </div>
      <div aria-hidden data-nyala={nyala} className="lekat-sorot">
        <span />
      </div>
    </>
  );
}
