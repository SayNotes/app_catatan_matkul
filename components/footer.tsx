import Link from "next/link";
import Image from "next/image";
import { matkulPopuler } from "@/lib/data";

/* footer gelap, menyambung suasana malam dari hero */
export function Footer() {
  return (
    <footer className="border-t border-kertas/10 bg-[#0a101d] text-kertas-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-xs">
          <Link href="/" aria-label="Camat, ke beranda" className="inline-block">
            <Image src="/brand/camat-logo.webp" alt="" width={480} height={242} className="h-auto w-[112px]" />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-kertas-soft/80">
            Catatan kuliah dari mahasiswa, untuk mahasiswa. Dirapikan per mata
            kuliah dan per pertemuan supaya gampang dicari.
          </p>
        </div>
        <div>
          <h3 className="font-serif text-base font-bold text-kertas">Mata kuliah populer</h3>
          <ul className="mt-3 space-y-2 text-sm text-kertas-soft/80">
            {matkulPopuler(4).map((m) => (
              <li key={m.slug}>
                <Link href={`/matkul/${m.slug}`} className="hover:text-lampu">
                  {m.nama}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-base font-bold text-kertas">Camat</h3>
          <ul className="mt-3 space-y-2 text-sm text-kertas-soft/80">
            <li>
              <Link href="/kirim" className="hover:text-lampu">
                Kirim catatan
              </Link>
            </li>
            <li>
              <Link href="/kontributor" className="hover:text-lampu">
                Kontributor
              </Link>
            </li>
            <li>
              <Link href="/#cara-kerja" className="hover:text-lampu">
                Cara kerja
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-kertas/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-kertas-soft/60">
          © 2026 Camat. Dibuat untuk belajar bareng.
        </p>
      </div>
    </footer>
  );
}
