"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const input =
  "mt-1.5 h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm outline-none placeholder:text-muted focus:border-ink aria-[invalid=true]:border-[#e5483b]";

const FIELD = {
  nama: { label: "Nama lengkap", type: "text", autoComplete: "name" },
  username: { label: "Username", type: "text", autoComplete: "username" },
  email: { label: "Email", type: "email", autoComplete: "email" },
  password: { label: "Sandi", type: "password", autoComplete: "current-password" },
} as const;

/** Form registrasi & login; keduanya memanggil /api/auth/<mode>. */
export function FormAuth({ mode }: { mode: "masuk" | "daftar" }) {
  const router = useRouter();
  const [galat, setGalat] = useState<Record<string, string>>({});
  const [proses, setProses] = useState(false);
  const daftar = mode === "daftar";
  const fields = daftar ? (["nama", "username", "email", "password"] as const) : (["email", "password"] as const);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setProses(true);
    const res = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    });
    const body = await res.json().catch(() => ({}));
    setProses(false);
    if (!res.ok) {
      setGalat({ _: body.pesan ?? "Terjadi kesalahan.", ...body.galat });
      return;
    }
    router.push(body.peran === "admin" ? "/admin" : "/");
    router.refresh();
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,.05)] sm:p-8"
    >
      {fields.map((name) => {
        const f = FIELD[name];
        return (
          <div key={name}>
            <label htmlFor={name} className="text-sm font-semibold">
              {f.label}
            </label>
            <input
              id={name}
              name={name}
              type={f.type}
              required
              autoComplete={daftar && name === "password" ? "new-password" : f.autoComplete}
              aria-invalid={Boolean(galat[name])}
              aria-describedby={galat[name] ? `g-${name}` : undefined}
              className={input}
            />
            {galat[name] && (
              <p id={`g-${name}`} className="mt-1.5 text-xs text-[#c43a28]">
                {galat[name]}
              </p>
            )}
          </div>
        );
      })}

      {galat._ && (
        <p role="alert" className="rounded-xl bg-[#fde9e5] px-3.5 py-2.5 text-sm text-[#a6321f]">
          {galat._}
        </p>
      )}

      <button
        type="submit"
        disabled={proses}
        className="h-11 w-full rounded-full bg-ink text-sm font-semibold text-white hover:bg-black disabled:opacity-60"
      >
        {proses ? "Memproses…" : daftar ? "Buat akun" : "Masuk"}
      </button>

      <p className="text-center text-sm text-ink-soft">
        {daftar ? "Sudah punya akun? " : "Belum punya akun? "}
        <Link href={daftar ? "/masuk" : "/daftar"} className="font-semibold text-ink hover:underline">
          {daftar ? "Masuk" : "Daftar"}
        </Link>
      </p>
    </form>
  );
}
