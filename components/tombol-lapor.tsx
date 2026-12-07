"use client";

import Link from "next/link";
import { useState } from "react";
import { Flag } from "@phosphor-icons/react/dist/ssr";
import { KATEGORI_LAPORAN } from "@/lib/validasi";

export const LABEL_KATEGORI: Record<(typeof KATEGORI_LAPORAN)[number], string> = {
  spam: "Spam / iklan",
  plagiat: "Plagiat",
  "tidak-pantas": "Konten tidak pantas",
  "salah-matkul": "Salah mata kuliah",
  lainnya: "Lainnya",
};

export function TombolLapor({ catatan }: { catatan: string }) {
  const [buka, setBuka] = useState(false);
  const [pesan, setPesan] = useState<React.ReactNode>(null);

  async function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = await fetch("/api/laporan", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...Object.fromEntries(new FormData(e.currentTarget)), catatan }),
    });
    if (res.status === 401) {
      setPesan(
        <>
          Kamu perlu{" "}
          <Link href="/masuk" className="font-semibold underline">
            masuk
          </Link>{" "}
          dulu untuk melapor.
        </>,
      );
    } else if (!res.ok) {
      setPesan((await res.json().catch(() => null))?.pesan ?? "Gagal mengirim laporan.");
    } else {
      setBuka(false);
      setPesan("Terima kasih, laporan sudah dikirim ke admin.");
    }
  }

  return (
    <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.05)]">
      {buka ? (
        <form onSubmit={kirim} className="space-y-3">
          <h2 className="font-bold">Laporkan catatan</h2>
          <div>
            <label htmlFor="kategori" className="text-sm font-semibold">
              Alasan
            </label>
            <select
              id="kategori"
              name="kategori"
              required
              defaultValue=""
              className="mt-1.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-sm outline-none focus:border-ink"
            >
              <option value="" disabled>
                Pilih alasan
              </option>
              {KATEGORI_LAPORAN.map((k) => (
                <option key={k} value={k}>
                  {LABEL_KATEGORI[k]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="keterangan" className="text-sm font-semibold">
              Keterangan <span className="font-normal text-muted">(opsional)</span>
            </label>
            <textarea
              id="keterangan"
              name="keterangan"
              rows={3}
              maxLength={500}
              className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none focus:border-ink"
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="h-9 rounded-full bg-ink px-4 text-sm font-semibold text-white">
              Kirim laporan
            </button>
            <button
              type="button"
              onClick={() => setBuka(false)}
              className="h-9 rounded-full border border-line px-4 text-sm font-semibold"
            >
              Batal
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => {
            setBuka(true);
            setPesan(null);
          }}
          className="flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-[#c43a28]"
        >
          <Flag aria-hidden /> Laporkan catatan ini
        </button>
      )}
      {pesan && (
        <p role="status" className="mt-3 text-sm text-ink-soft">
          {pesan}
        </p>
      )}
    </div>
  );
}
