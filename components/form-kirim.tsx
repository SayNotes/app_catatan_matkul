"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { MATKUL, getMatkul } from "@/lib/data";

type Galat = Partial<Record<"matkul" | "judul" | "pertemuan" | "isi", string>>;

function validasi(d: FormData): Galat {
  const g: Galat = {};
  if (!d.get("matkul")) g.matkul = "Pilih mata kuliahnya dulu.";
  const judul = String(d.get("judul") ?? "").trim();
  if (judul.length < 5) g.judul = "Judul minimal 5 karakter supaya mudah dicari.";
  const p = Number(d.get("pertemuan"));
  if (!p || p < 1 || p > 16) g.pertemuan = "Isi angka pertemuan 1–16.";
  const isi = String(d.get("isi") ?? "").trim();
  if (isi.length < 30) g.isi = "Tulis minimal 30 karakter isi catatan.";
  return g;
}

const input =
  "mt-1.5 w-full rounded-xl border bg-white px-3.5 text-sm outline-none placeholder:text-muted focus:border-ink aria-[invalid=true]:border-[#e5483b]";

export function FormKirim() {
  const sp = useSearchParams();
  const awal = getMatkul(sp.get("matkul") ?? "")?.slug ?? "";
  const [galat, setGalat] = useState<Galat>({});
  const [terkirim, setTerkirim] = useState<{ judul: string; matkul: string } | null>(null);

  function cekField(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const form = e.currentTarget.form;
    if (!form) return;
    const name = e.currentTarget.name as keyof Galat;
    const g = validasi(new FormData(form));
    setGalat((prev) => ({ ...prev, [name]: g[name] }));
  }

  function hapusGalat(name: keyof Galat) {
    if (galat[name]) setGalat((prev) => ({ ...prev, [name]: undefined }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const g = validasi(d);
    setGalat(g);
    if (Object.values(g).some(Boolean)) return;
    setTerkirim({
      judul: String(d.get("judul")),
      matkul: getMatkul(String(d.get("matkul")))!.nama,
    });
  }

  if (terkirim) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-[0_1px_2px_rgba(0,0,0,.05)]">
        <CheckCircle size={48} weight="fill" className="mx-auto text-[#14a085]" aria-hidden />
        <h2 className="mt-4 text-xl font-bold">Catatan siap ditinjau</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft">
          “{terkirim.judul}” untuk {terkirim.matkul} sudah tercatat di
          formulir. Penyimpanan ke database belum disambungkan, jadi catatan
          ini belum muncul di rak.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setTerkirim(null)}
            className="h-10 rounded-full border border-line px-5 text-sm font-semibold hover:border-ink"
          >
            Tulis catatan lain
          </button>
          <Link
            href="/matkul"
            className="inline-flex h-10 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white"
          >
            Kembali ke mata kuliah
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,.05)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-[1fr_140px]">
        <div>
          <label htmlFor="matkul" className="text-sm font-semibold">
            Mata kuliah
          </label>
          <select
            id="matkul"
            name="matkul"
            defaultValue={awal}
            onBlur={cekField}
            onChange={() => hapusGalat("matkul")}
            aria-invalid={Boolean(galat.matkul)}
            aria-describedby={galat.matkul ? "g-matkul" : undefined}
            className={`${input} h-11 border-line`}
          >
            <option value="" disabled>
              Pilih mata kuliah
            </option>
            {MATKUL.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.kode} · {m.nama}
              </option>
            ))}
          </select>
          {galat.matkul && <p id="g-matkul" className="mt-1.5 text-xs text-[#c43a28]">{galat.matkul}</p>}
        </div>
        <div>
          <label htmlFor="pertemuan" className="text-sm font-semibold">
            Pertemuan ke
          </label>
          <input
            id="pertemuan"
            name="pertemuan"
            type="number"
            min={1}
            max={16}
            inputMode="numeric"
            placeholder="1–16"
            onBlur={cekField}
            onChange={() => hapusGalat("pertemuan")}
            aria-invalid={Boolean(galat.pertemuan)}
            aria-describedby={galat.pertemuan ? "g-pertemuan" : undefined}
            className={`${input} h-11 border-line`}
          />
          {galat.pertemuan && <p id="g-pertemuan" className="mt-1.5 text-xs text-[#c43a28]">{galat.pertemuan}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="judul" className="text-sm font-semibold">
          Judul catatan
        </label>
        <input
          id="judul"
          name="judul"
          placeholder="mis. Normalisasi sampai 3NF"
          onBlur={cekField}
          onChange={() => hapusGalat("judul")}
          aria-invalid={Boolean(galat.judul)}
          aria-describedby={galat.judul ? "g-judul" : undefined}
          className={`${input} h-11 border-line`}
        />
        {galat.judul && <p id="g-judul" className="mt-1.5 text-xs text-[#c43a28]">{galat.judul}</p>}
      </div>

      <div>
        <label htmlFor="isi" className="text-sm font-semibold">
          Isi catatan
        </label>
        <textarea
          id="isi"
          name="isi"
          rows={9}
          placeholder="Tulis poin-poin penting, rumus, atau contoh soal dari pertemuan ini."
          onBlur={cekField}
          onChange={() => hapusGalat("isi")}
          aria-invalid={Boolean(galat.isi)}
          aria-describedby={galat.isi ? "g-isi" : undefined}
          className={`${input} border-line py-3 leading-relaxed`}
        />
        {galat.isi && <p id="g-isi" className="mt-1.5 text-xs text-[#c43a28]">{galat.isi}</p>}
      </div>

      <div>
        <label htmlFor="tag" className="text-sm font-semibold">
          Tag <span className="font-normal text-muted">(opsional)</span>
        </label>
        <input
          id="tag"
          name="tag"
          placeholder="pisahkan dengan koma: SQL, JOIN"
          className={`${input} h-11 border-line`}
        />
      </div>

      <div className="flex flex-col-reverse items-stretch gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Catatan akan ditinjau kurator sebelum diberi tanda terverifikasi.
        </p>
        <button
          type="submit"
          className="h-11 rounded-full bg-ink px-6 text-sm font-semibold text-white hover:bg-black"
        >
          Kirim untuk ditinjau
        </button>
      </div>
    </form>
  );
}
