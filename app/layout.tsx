import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/caveat-brush";
import "@fontsource-variable/fraunces";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Camat — Catatan kuliah terpusat per mata kuliah",
    template: "%s · Camat",
  },
  description:
    "Kumpulan catatan kuliah dari mahasiswa, dirapikan per mata kuliah dan per pertemuan. Cari, baca, dan bagikan catatanmu.",
};

/**
 * Animasi masuk rak di beranda (sampul muncul satu per satu dari bawah), hanya sekali per sesi,
 * seperti paulfey.me. Dijalankan sebelum halaman tergambar supaya rak tidak berkedip.
 */
const SKRIP_RAK = `try{if(location.pathname==='/'){if(!sessionStorage.getItem('catatku-rak')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var s=document.createElement('style');s.textContent='.rak-isi>li{animation:rak-naik .6s var(--spring) backwards;animation-delay:calc(var(--i) * 70ms + 350ms)}';document.head.appendChild(s);setTimeout(function(){s.remove()},2600)}sessionStorage.setItem('catatku-rak','1')}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Script id="rak-masuk" strategy="beforeInteractive">
          {SKRIP_RAK}
        </Script>
        {children}
      </body>
    </html>
  );
}
