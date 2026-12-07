import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Sparkle } from "@/components/pastel";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] flex-1 flex-col items-center justify-center bg-canvas px-5 text-center">
        <div className="relative h-24 w-32" aria-hidden>
          <Sparkle className="absolute top-0 left-6 size-16" color="#38cbf3" />
          <Sparkle className="absolute right-0 bottom-0 size-10" color="#f3b4bd" />
          <Sparkle className="absolute bottom-2 left-0 size-6" color="#f6d27c" />
        </div>
        <h1 className="mt-8 text-3xl font-extrabold tracking-tight">
          Halaman ini belum ada catatannya
        </h1>
        <p className="mt-2 max-w-md text-ink-soft">
          Mungkin tautannya salah ketik, atau catatannya sudah dipindah.
        </p>
        <Link
          href="/matkul"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-semibold text-white"
        >
          Lihat semua mata kuliah
        </Link>
      </main>
      <Footer />
    </>
  );
}
