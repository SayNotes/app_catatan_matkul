"use client";

import { useEffect, useRef } from "react";

/**
 * Video latar hero. Diputar otomatis (tanpa suara, berulang).
 * Pengguna yang memilih "kurangi gerakan" hanya melihat gambar poster.
 */
export function VideoHero({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let terlihat = true;
    // seperti paulfey.me: video hanya jalan selama terlihat dan tab aktif (hemat baterai/CPU)
    const atur = () => {
      if (media.matches || !terlihat || document.hidden) video.pause();
      else video.play().catch(() => {});
    };
    const io = new IntersectionObserver(
      ([e]) => {
        terlihat = e.isIntersecting;
        atur();
      },
      { threshold: 0.05 },
    );
    io.observe(video);
    atur();
    media.addEventListener("change", atur);
    document.addEventListener("visibilitychange", atur);
    return () => {
      io.disconnect();
      media.removeEventListener("change", atur);
      document.removeEventListener("visibilitychange", atur);
      // halaman disembunyikan (Next menyimpan halaman lama di <Activity>): hentikan video
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 -z-20 size-full object-cover object-[50%_30%]"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
    />
  );
}
