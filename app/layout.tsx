import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/caveat-brush";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: {
    default: "Catatku — Catatan kuliah terpusat per mata kuliah",
    template: "%s · Catatku",
  },
  description:
    "Kumpulan catatan kuliah dari mahasiswa, dirapikan per mata kuliah dan per pertemuan. Cari, baca, dan bagikan catatanmu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
