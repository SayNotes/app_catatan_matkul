"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { BlokIsi, MataKuliah } from "@/lib/data";
import { IKON, STATUS_CATATAN, STATUS_LAPORAN, WARNA } from "@/lib/validasi";
import { EmptyState } from "./empty-state";
import { LABEL_KATEGORI } from "./tombol-lapor";

type Semester = { nomor: number; nama: string; jumlahMatkul: number };
type CatatanAdmin = {
  id: string;
  judul: string;
  pertemuan: number;
  status: (typeof STATUS_CATATAN)[number];
  matkul: { slug: string; nama: string };
  penulis: { username: string; nama: string };
};
type Laporan = {
  id: number;
  kategori: keyof typeof LABEL_KATEGORI;
  keterangan: string;
  status: (typeof STATUS_LAPORAN)[number];
  dibuat: string;
  catatan: { id: string; judul: string; status: string };
  pelapor: { username: string; nama: string };
};

/** fetch JSON; lempar Error berisi pesan + galat validasi dari API. */
async function api(url: string, method = "GET", body?: unknown) {
  const res = await fetch(url, {
    method,
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    const detail = data?.galat ? " " + Object.entries(data.galat).map(([k, v]) => `${k}: ${v}`).join("; ") : "";
    throw new Error((data?.pesan ?? `Gagal (${res.status}).`) + detail);
  }
  return data;
}

function useData<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [pesan, setPesan] = useState("");
  const muat = useCallback(
    () => api(url).then(setData, (e: Error) => setPesan(e.message)),
    [url],
  );
  useEffect(() => {
    muat();
  }, [muat]);
  async function aksi(fn: () => Promise<unknown>, ok = "Tersimpan.") {
    setPesan("");
    try {
      await fn();
      await muat();
      setPesan(ok);
    } catch (e) {
      setPesan((e as Error).message);
    }
  }
  return { data, pesan, aksi };
}

const btn = "h-8 rounded-full border border-line px-3 text-xs font-semibold hover:border-ink disabled:opacity-50";
const btnHapus = "h-8 rounded-full px-3 text-xs font-semibold text-[#c43a28] hover:bg-[#fde9e5]";
const pilihStatus = "h-10 rounded-xl border border-line bg-white px-3 text-sm outline-none focus:border-ink";
const field = `${pilihStatus} w-full`;
const th = "py-2.5 pr-3 font-medium";
const td = "py-2.5 pr-3 align-top";

function Pesan({ teks }: { teks: string }) {
  return teks ? (
    <p role="status" className="mb-4 rounded-xl bg-canvas px-3.5 py-2.5 text-sm text-ink-soft">
      {teks}
    </p>
  ) : null;
}

function Tabel({ kepala, children }: { kepala: string[]; children: React.ReactNode }) {
  return (
    <div className="-mx-1 overflow-x-auto px-1">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-line text-xs text-muted">
            {kepala.map((k) => (
              <th key={k} className={th}>
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&>tr]:border-b [&>tr]:border-line/70">{children}</tbody>
      </table>
    </div>
  );
}

const TAB = { semester: "Semester", matkul: "Mata Kuliah", catatan: "Moderasi Catatan", laporan: "Laporan" } as const;

export function PanelAdmin() {
  const [saya, setSaya] = useState<{ peran: string } | null | undefined>(undefined);
  const [tab, setTab] = useState<keyof typeof TAB>("laporan");

  useEffect(() => {
    api("/api/auth/saya").then(setSaya, () => setSaya(null));
  }, []);

  if (saya === undefined) return <p className="text-sm text-muted">Memuat…</p>;
  if (saya?.peran !== "admin") {
    return (
      <EmptyState
        judul="Khusus admin"
        teks="Masuk dengan akun yang berperan admin untuk membuka panel ini."
        aksi={
          <Link href="/masuk" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white">
            Masuk
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <div role="tablist" aria-label="Bagian admin" className="flex gap-2 overflow-x-auto pb-1">
        {(Object.keys(TAB) as (keyof typeof TAB)[]).map((k) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`h-9 shrink-0 rounded-full px-4 text-sm font-medium ${
              tab === k ? "bg-ink text-white" : "bg-white text-ink-soft shadow-[0_1px_2px_rgba(0,0,0,.06)] hover:text-ink"
            }`}
          >
            {TAB[k]}
          </button>
        ))}
      </div>
      <section role="tabpanel" aria-label={TAB[tab]} className="mt-6 rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.05)] sm:p-7">
        {tab === "semester" && <KelolaSemester />}
        {tab === "matkul" && <KelolaMatkul />}
        {tab === "catatan" && <ModerasiCatatan />}
        {tab === "laporan" && <ModerasiLaporan />}
      </section>
    </div>
  );
}

/* ---------------- Semester ---------------- */

function KelolaSemester() {
  const { data, pesan, aksi } = useData<Semester[]>("/api/semester");
  return (
    <div>
      <Pesan teks={pesan} />
      <form
        className="mb-6 flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const d = Object.fromEntries(new FormData(f));
          aksi(() => api("/api/semester", "POST", d).then(() => f.reset()), "Semester ditambahkan.");
        }}
      >
        <label className="w-28 text-sm font-semibold">
          Nomor
          <input name="nomor" type="number" min={1} max={14} required className={`${field} mt-1.5`} />
        </label>
        <label className="min-w-48 flex-1 text-sm font-semibold">
          Nama
          <input name="nama" required placeholder="mis. Semester 9" className={`${field} mt-1.5`} />
        </label>
        <button type="submit" className="h-10 rounded-full bg-ink px-5 text-sm font-semibold text-white">
          Tambah semester
        </button>
      </form>
      <Tabel kepala={["No.", "Nama", "Mata kuliah", ""]}>
        {data?.map((s) => (
          <tr key={s.nomor}>
            <td className={`${td} font-bold`}>{s.nomor}</td>
            <td className={td}>
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const nama = new FormData(e.currentTarget).get("nama");
                  aksi(() => api(`/api/semester/${s.nomor}`, "PATCH", { nama }));
                }}
              >
                <input name="nama" defaultValue={s.nama} aria-label={`Nama semester ${s.nomor}`} className={`${field} h-8 max-w-56`} />
                <button type="submit" className={btn}>
                  Simpan
                </button>
              </form>
            </td>
            <td className={td}>{s.jumlahMatkul}</td>
            <td className={`${td} text-right`}>
              <button
                type="button"
                className={btnHapus}
                onClick={() =>
                  confirm(`Hapus ${s.nama}?`) && aksi(() => api(`/api/semester/${s.nomor}`, "DELETE"), "Semester dihapus.")
                }
              >
                Hapus
              </button>
            </td>
          </tr>
        ))}
      </Tabel>
    </div>
  );
}

/* ---------------- Mata kuliah ---------------- */

function KelolaMatkul() {
  const { data, pesan, aksi } = useData<MataKuliah[]>("/api/matkul");
  const { data: semester } = useData<Semester[]>("/api/semester");
  const [edit, setEdit] = useState<MataKuliah | null>(null);

  function simpan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    aksi(
      () => (edit ? api(`/api/matkul/${edit.slug}`, "PATCH", d) : api("/api/matkul", "POST", d)).then(() => setEdit(null)),
      edit ? "Mata kuliah diperbarui." : "Mata kuliah ditambahkan.",
    );
  }

  const input = (name: keyof MataKuliah, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="text-sm font-semibold">
      {label}
      <input name={name} required defaultValue={edit?.[name] as string | number | undefined} className={`${field} mt-1.5`} {...props} />
    </label>
  );

  return (
    <div>
      <Pesan teks={pesan} />
      <form key={edit?.slug ?? "baru"} onSubmit={simpan} className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <h2 className="font-bold sm:col-span-2 lg:col-span-4">{edit ? `Ubah ${edit.nama}` : "Tambah mata kuliah"}</h2>
        {input("kode", "Kode", { placeholder: "IF2110" })}
        {input("nama", "Nama")}
        <label className="text-sm font-semibold">
          Semester
          <select name="semester" required defaultValue={edit?.semester ?? ""} className={`${field} mt-1.5`}>
            <option value="" disabled>
              Pilih
            </option>
            {semester?.map((s) => (
              <option key={s.nomor} value={s.nomor}>
                {s.nama}
              </option>
            ))}
          </select>
        </label>
        {input("sks", "SKS", { type: "number", min: 1, max: 6 })}
        {input("dosen", "Dosen")}
        {input("prodi", "Prodi")}
        <label className="text-sm font-semibold">
          Warna
          <select name="warna" defaultValue={edit?.warna ?? WARNA[0]} className={`${field} mt-1.5`}>
            {WARNA.map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Ikon
          <select name="ikon" defaultValue={edit?.ikon ?? IKON[0]} className={`${field} mt-1.5`}>
            {IKON.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2 lg:col-span-4">
          Deskripsi
          <textarea
            name="deskripsi"
            required
            rows={2}
            defaultValue={edit?.deskripsi}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none focus:border-ink"
          />
        </label>
        <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
          <button type="submit" className="h-10 rounded-full bg-ink px-5 text-sm font-semibold text-white">
            {edit ? "Simpan perubahan" : "Tambah"}
          </button>
          {edit && (
            <button type="button" onClick={() => setEdit(null)} className="h-10 rounded-full border border-line px-5 text-sm font-semibold">
              Batal
            </button>
          )}
        </div>
      </form>
      <Tabel kepala={["Kode", "Nama", "Semester", "SKS", ""]}>
        {data?.map((m) => (
          <tr key={m.slug}>
            <td className={`${td} font-semibold`}>{m.kode}</td>
            <td className={td}>{m.nama}</td>
            <td className={td}>{m.semester}</td>
            <td className={td}>{m.sks}</td>
            <td className={`${td} space-x-1 text-right whitespace-nowrap`}>
              <button type="button" className={btn} onClick={() => setEdit(m)}>
                Ubah
              </button>
              <button
                type="button"
                className={btnHapus}
                onClick={() => confirm(`Hapus ${m.nama}?`) && aksi(() => api(`/api/matkul/${m.slug}`, "DELETE"), "Mata kuliah dihapus.")}
              >
                Hapus
              </button>
            </td>
          </tr>
        ))}
      </Tabel>
    </div>
  );
}

/* ---------------- Moderasi catatan ---------------- */

function teksBlok(b: BlokIsi) {
  return b.t === "list" ? b.item.map((i) => `• ${i}`).join("\n") : b.teks;
}

function ModerasiCatatan() {
  const [status, setStatus] = useState("Ditinjau");
  const { data, pesan, aksi } = useData<CatatanAdmin[]>(`/api/catatan?status=${status}`);
  const [isi, setIsi] = useState<{ id: string; blok: BlokIsi[] } | null>(null);

  async function lihat(id: string) {
    if (isi?.id === id) return setIsi(null);
    const c = await api(`/api/catatan/${id}`);
    setIsi({ id, blok: c.isi });
  }

  return (
    <div>
      <Pesan teks={pesan} />
      <label className="mb-5 flex items-center gap-2 text-sm text-ink-soft">
        Status
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={pilihStatus}>
          <option value="">Semua</option>
          {STATUS_CATATAN.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      {data?.length === 0 && <p className="text-sm text-muted">Tidak ada catatan dengan status ini.</p>}
      <ul className="space-y-3">
        {data?.map((c) => (
          <li key={c.id} className="rounded-xl border border-line p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold">{c.judul}</p>
                <p className="text-xs text-muted">
                  {c.matkul.nama} · P{c.pertemuan} · {c.penulis.nama} · <span className="font-semibold">{c.status}</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-1">
                <button type="button" className={btn} onClick={() => lihat(c.id)} aria-expanded={isi?.id === c.id}>
                  {isi?.id === c.id ? "Tutup" : "Lihat isi"}
                </button>
                <button
                  type="button"
                  className={btn}
                  disabled={c.status === "Terverifikasi"}
                  onClick={() => aksi(() => api(`/api/catatan/${c.id}`, "PATCH", { status: "Terverifikasi" }), "Catatan diverifikasi.")}
                >
                  Verifikasi
                </button>
                <button
                  type="button"
                  className={btn}
                  disabled={c.status === "Ditolak"}
                  onClick={() => aksi(() => api(`/api/catatan/${c.id}`, "PATCH", { status: "Ditolak" }), "Catatan ditolak.")}
                >
                  Tolak
                </button>
                <button
                  type="button"
                  className={btnHapus}
                  onClick={() => confirm(`Hapus "${c.judul}"?`) && aksi(() => api(`/api/catatan/${c.id}`, "DELETE"), "Catatan dihapus.")}
                >
                  Hapus
                </button>
              </div>
            </div>
            {isi?.id === c.id && (
              <div className="mt-3 space-y-2 rounded-lg bg-canvas p-3 text-sm leading-relaxed whitespace-pre-line text-[#34363b]">
                {isi.blok.map((b, i) => (
                  <p key={i}>{teksBlok(b)}</p>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Laporan ---------------- */

function ModerasiLaporan() {
  const [status, setStatus] = useState("Terbuka");
  const { data, pesan, aksi } = useData<Laporan[]>(`/api/laporan?status=${status}`);
  const tandai = (id: number, s: Laporan["status"]) => api(`/api/laporan/${id}`, "PATCH", { status: s });

  return (
    <div>
      <Pesan teks={pesan} />
      <label className="mb-5 flex items-center gap-2 text-sm text-ink-soft">
        Status
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={pilihStatus}>
          <option value="">Semua</option>
          {STATUS_LAPORAN.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      {data?.length === 0 && <p className="text-sm text-muted">Tidak ada laporan.</p>}
      <ul className="space-y-3">
        {data?.map((l) => (
          <li key={l.id} className="rounded-xl border border-line p-4">
            <p className="text-xs font-semibold tracking-wide text-[#c43a28] uppercase">{LABEL_KATEGORI[l.kategori]}</p>
            <p className="mt-1 font-semibold">{l.catatan.judul}</p>
            <p className="text-xs text-muted">
              Dilaporkan {l.pelapor.nama} · {new Date(l.dibuat).toLocaleDateString("id-ID")} · laporan {l.status} · catatan {l.catatan.status}
            </p>
            {l.keterangan && <p className="mt-2 text-sm text-ink-soft">“{l.keterangan}”</p>}
            <div className="mt-3 flex flex-wrap gap-1">
              <button type="button" className={btn} disabled={l.status === "Selesai"} onClick={() => aksi(() => tandai(l.id, "Selesai"), "Laporan ditandai selesai.")}>
                Tandai selesai
              </button>
              <button type="button" className={btn} disabled={l.status === "Ditolak"} onClick={() => aksi(() => tandai(l.id, "Ditolak"), "Laporan diabaikan.")}>
                Abaikan
              </button>
              <button
                type="button"
                className={btn}
                disabled={l.catatan.status === "Ditolak"}
                onClick={() =>
                  aksi(
                    () => api(`/api/catatan/${l.catatan.id}`, "PATCH", { status: "Ditolak" }).then(() => tandai(l.id, "Selesai")),
                    "Catatan disembunyikan, laporan selesai.",
                  )
                }
              >
                Sembunyikan catatan
              </button>
              <button
                type="button"
                className={btnHapus}
                onClick={() =>
                  confirm(`Hapus catatan "${l.catatan.judul}" beserta laporannya?`) &&
                  aksi(() => api(`/api/catatan/${l.catatan.id}`, "DELETE"), "Catatan dan laporannya dihapus.")
                }
              >
                Hapus catatan
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
