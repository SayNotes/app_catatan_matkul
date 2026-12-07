import type { Metadata } from "next";
import { FormAuth } from "@/components/form-auth";

export const metadata: Metadata = {
  title: "Daftar",
  description: "Buat akun Catatku.",
};

export default function DaftarPage() {
  return (
    <div className="min-h-[70vh] bg-canvas">
      <div className="mx-auto max-w-md px-5 pt-12 pb-20">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Buat akun</h1>
        <p className="mt-2 text-ink-soft">Gratis. Dengan akun kamu bisa membagikan catatan kuliahmu.</p>
        <div className="mt-8">
          <FormAuth mode="daftar" />
        </div>
      </div>
    </div>
  );
}
