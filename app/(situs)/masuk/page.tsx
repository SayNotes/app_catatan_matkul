import type { Metadata } from "next";
import { FormAuth } from "@/components/form-auth";

export const metadata: Metadata = {
  title: "Masuk",
  description: "Masuk ke Catatku untuk mengirim dan melaporkan catatan.",
};

export default function MasukPage() {
  return (
    <div className="min-h-[70vh] bg-canvas">
      <div className="mx-auto max-w-md px-5 pt-12 pb-20">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Masuk</h1>
        <p className="mt-2 text-ink-soft">Masuk untuk mengirim catatan atau melaporkan catatan yang bermasalah.</p>
        <div className="mt-8">
          <FormAuth mode="masuk" />
        </div>
      </div>
    </div>
  );
}
