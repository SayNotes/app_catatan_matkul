import Link from "next/link";
import { MATKUL } from "@/lib/data";
import { Logo } from "./navbar";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Catatan kuliah dari mahasiswa, untuk mahasiswa. Dirapikan per mata
            kuliah dan per pertemuan supaya gampang dicari.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Mata kuliah populer</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            {MATKUL.slice(0, 4).map((m) => (
              <li key={m.slug}>
                <Link href={`/matkul/${m.slug}`} className="hover:text-ink">
                  {m.nama}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Catatku</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            <li>
              <Link href="/kirim" className="hover:text-ink">
                Kirim catatan
              </Link>
            </li>
            <li>
              <Link href="/kontributor" className="hover:text-ink">
                Kontributor
              </Link>
            </li>
            <li>
              <Link href="/#cara-kerja" className="hover:text-ink">
                Cara kerja
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted">
          © 2026 Catatku. Dibuat untuk belajar bareng.
        </p>
      </div>
    </footer>
  );
}
