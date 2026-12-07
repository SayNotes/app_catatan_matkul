import type { Metadata } from "next";
import { MatkulExplorer } from "@/components/matkul-explorer";

export const metadata: Metadata = {
  title: "Mata Kuliah",
  description: "Semua mata kuliah beserta rak catatannya.",
};

export default function MatkulPage() {
  return (
    <div className="min-h-[70vh] bg-canvas">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-20">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Mata kuliah
        </h1>
        <p className="mt-2 max-w-lg text-ink-soft">
          Cari berdasarkan nama, kode, atau topik catatan. Saring per semester
          kalau sudah tahu mau ke mana.
        </p>
        <div className="mt-8">
          <MatkulExplorer />
        </div>
      </div>
    </div>
  );
}
