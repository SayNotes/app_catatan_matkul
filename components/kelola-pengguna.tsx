"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import { labelProdi } from "@/lib/format";
import { DaftarBerhalaman } from "./daftar-berhalaman";
import { api, GagalMuat, PesanMengambang, useData, type Aksi } from "./data-klien";
import { EmptyState } from "./empty-state";
import { Bagian } from "./panel-admin";

type Pengguna = {
  id: number;
  username: string;
  nama: string;
  email: string;
  emailTerverifikasi: boolean;
  prodi: string;
  angkatan: number | null;
  peran: "mahasiswa" | "admin";
  aktif: boolean;
};
type Hasil = { total: number; perHalaman: number; daftar: Pengguna[] };

const pil = "inline-block px-1.5 text-xs leading-5 font-semibold";
const tombol =
  "relative h-9 rounded-[3px] border border-isian/50 bg-lembar px-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:-inset-y-1 hover:border-ink active:translate-y-px disabled:pointer-events-none disabled:opacity-45";

/** Cari, aktifkan atau nonaktifkan akun, dan atur peran admin (SKPL-F-18, UI-12). */
export function KelolaPengguna() {
  const [ketikan, setKetikan] = useState("");
  const [cari, setCari] = useState({ kata: "", halaman: 1 });
  const q = useData<Hasil>(`/api/pengguna?cari=${encodeURIComponent(cari.kata)}&halaman=${cari.halaman}`);
  const { data: saya } = useData<{ username: string } | null>("/api/auth/saya");

  useEffect(() => {
    const tunda = setTimeout(
      () => setCari((c) => (c.kata === ketikan.trim() ? c : { kata: ketikan.trim(), halaman: 1 })),
      300,
    );
    return () => clearTimeout(tunda);
  }, [ketikan]);

  return (
    <Bagian judul={`Daftar pengguna${q.data ? ` (${q.data.total})` : ""}`}>
      <div className="relative mb-5 max-w-md">
        <label htmlFor="cari-pengguna" className="sr-only">
          Cari pengguna
        </label>
        <MagnifyingGlass
          aria-hidden
          size={16}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-soft"
        />
        <input
          id="cari-pengguna"
          type="search"
          value={ketikan}
          onChange={(e) => setKetikan(e.target.value)}
          placeholder="Nama, username, atau email"
          className="h-11 w-full rounded-[3px] border border-isian bg-lembar pr-4 pl-11 text-base outline-none focus:border-ink sm:text-sm"
        />
      </div>
      <PesanMengambang pesan={q.pesan} tutup={q.tutupPesan} />
      {q.gagal && !q.data ? (
        <GagalMuat pesan={q.gagal} muat={q.muat} />
      ) : !q.data ? (
        <div role="status" className="h-64 bg-chip motion-safe:animate-pulse">
          <span className="sr-only">Memuat pengguna…</span>
        </div>
      ) : q.data.daftar.length ? (
        <DaftarBerhalaman
          halaman={cari.halaman}
          total={Math.ceil(q.data.total / q.data.perHalaman)}
          onPilih={(halaman) => setCari((c) => ({ ...c, halaman }))}
          className="scroll-mt-4"
        >
          <ul className="divide-y divide-line border-t border-line">
            {q.data.daftar.map((u) => (
              <Baris key={u.id} u={u} sendiri={u.username === saya?.username} aksi={q.aksi} />
            ))}
          </ul>
        </DaftarBerhalaman>
      ) : (
        <EmptyState
          judul="Tidak ada pengguna yang cocok"
          teks="Periksa ejaannya, atau cari dengan sebagian nama atau emailnya."
          className="shadow-none!"
        />
      )}
    </Bagian>
  );
}

function Baris({ u, sendiri, aksi }: { u: Pengguna; sendiri: boolean; aksi: Aksi }) {
  const [proses, setProses] = useState(false);
  async function atur(tanya: string, isi: Partial<Pick<Pengguna, "aktif" | "peran">>, ok: string) {
    if (!confirm(tanya)) return;
    setProses(true);
    await aksi(() => api(`/api/pengguna/${u.username}`, "PATCH", isi), ok);
    setProses(false);
  }
  return (
    <li className="grid items-center gap-x-6 gap-y-3 py-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_15.5rem]">
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <p className="flex flex-wrap items-center gap-1.5">
          <Link href={`/profil/${u.username}`} className="text-[15px] font-semibold underline-offset-4 hover:underline">
            {u.nama}
          </Link>
          {u.peran === "admin" && <span className={`${pil} bg-ink text-lembar`}>Admin</span>}
          {!u.aktif && <span className={`${pil} bg-danger-soft text-danger`}>Nonaktif</span>}
          {!u.emailTerverifikasi && <span className={`${pil} bg-chip text-ink-soft`}>Email belum terverifikasi</span>}
        </p>
        <p className="text-[13px] text-ink-soft">@{u.username}</p>
      </div>
      <div className="min-w-0 text-[13px] text-ink-soft [overflow-wrap:anywhere]">
        <p>{u.email}</p>
        <p>{labelProdi({ prodi: u.prodi, angkatan: u.angkatan ?? 0 })}</p>
      </div>
      {sendiri ? (
        <p className="text-[13px] text-ink-soft">Ini akunmu. Hanya admin lain yang bisa mengubahnya.</p>
      ) : (
        <div className="flex flex-wrap gap-2 lg:justify-end">
          <button
            type="button"
            disabled={proses || (!u.aktif && u.peran !== "admin")}
            title={!u.aktif && u.peran !== "admin" ? "Aktifkan akunnya dulu" : undefined}
            onClick={() =>
              u.peran === "admin"
                ? atur(`Cabut peran admin dari ${u.nama}?`, { peran: "mahasiswa" }, `${u.nama} bukan admin lagi.`)
                : atur(
                    `Jadikan ${u.nama} admin? Admin bisa memoderasi catatan dan mengatur semua pengguna.`,
                    { peran: "admin" },
                    `${u.nama} sekarang admin.`,
                  )
            }
            className={tombol}
          >
            {u.peran === "admin" ? "Cabut Admin" : "Jadikan Admin"}
          </button>
          <button
            type="button"
            disabled={proses}
            onClick={() =>
              u.aktif
                ? atur(
                    `Nonaktifkan akun ${u.nama}? Akun ini langsung dikeluarkan dan tidak bisa masuk sampai diaktifkan lagi.`,
                    { aktif: false },
                    `Akun ${u.nama} dinonaktifkan.`,
                  )
                : atur(`Aktifkan lagi akun ${u.nama}?`, { aktif: true }, `Akun ${u.nama} aktif lagi.`)
            }
            className={`${tombol} ${u.aktif ? "text-danger hover:border-danger" : ""}`}
          >
            {u.aktif ? "Nonaktifkan" : "Aktifkan"}
          </button>
        </div>
      )}
    </li>
  );
}
