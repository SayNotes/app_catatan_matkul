import type { Metadata } from "next";
import { PanelAdmin } from "@/components/panel-admin";

export const metadata: Metadata = {
  title: "Admin",
  description: "Kelola semester, mata kuliah, catatan, dan laporan.",
  robots: { index: false },
};

export default function AdminPage() {
  return (
    <div className="min-h-[70vh] bg-canvas">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-20">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Panel admin</h1>
        <p className="mt-2 max-w-lg text-ink-soft">
          Kelola semester dan mata kuliah, tinjau catatan baru, dan tindak lanjuti laporan.
        </p>
        <div className="mt-8">
          <PanelAdmin />
        </div>
      </div>
    </div>
  );
}
