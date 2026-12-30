"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";
import type { BlokIsi } from "@/lib/data";
import { formatUkuran, labelProdi } from "@/lib/format";
import type { AKSI_MODERASI, TipeBerkas } from "@/lib/validasi";
import { palet, type Warna } from "@/lib/warna";
import { IsiCatatan } from "./isi-catatan";
import { GagalMuat, KotakPesan, useData } from "./data-klien";
import { moderasi, PilStatus, RemahAdmin, wajibBeralasan, type StatusCatatan } from "./panel-admin";
import { PenampilBerkas } from "./penampil-berkas";

type CatatanTinjau = {
  id: string;
  judul: string;
  ringkasan: string;
  deskripsi: string;
  tahunAjaran: string;
  pertemuan: number;
  tag: string[];
  status: StatusCatatan;
  isi: BlokIsi[];
  adaBerkas: boolean;
  tipeBerkas: TipeBerkas | null;
  ukuranByte: number | null;
  namaBerkasAsli: string | null;
  dibuat: string;
  diperbarui: string;
  matkulDetail: { kode: string; nama: string; semester: number; warna: Warna };
  penulisDetail: { nama: string; prodi: string; angkatan: number };
};

/** Pratinjau, metadata, dan keputusan untuk satu catatan dalam satu layar (SKPL-F-16, UI-11). */
export function TinjauCatatan({ id }: { id: string }) {
  const q = useData<CatatanTinjau>(`/api/catatan/${id}`);
  const antrean = useData<{ id: string }[]>("/api/catatan?status=Menunggu");
  const c = q.data;
  return (
    // di layar lebar tingginya pas satu layar: yang bergulir hanya pratinjau dan metadatanya
    <div className="flex flex-1 flex-col lg:h-svh lg:min-h-[560px] lg:flex-none">
      <header className="shrink-0 bg-malam px-5 pt-3 pb-5 text-kertas lg:px-8 lg:pt-6">
        <RemahAdmin judul="Tinjau" />
        {(c || q.gagal) && (
          <h1 className="mt-2 text-[26px] leading-tight font-bold tracking-tight [overflow-wrap:anywhere] sm:text-[30px] lg:line-clamp-2">
            {c ? c.judul : "Catatan tidak bisa dibuka"}
          </h1>
        )}
      </header>
      {c ? (
        <>
          <div className="grid gap-5 p-5 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[minmax(0,1fr)] lg:px-8">
            <Metadata c={c} />
            <Isi c={c} />
          </div>
          <Keputusan c={c} q={q} lain={antrean.data?.filter((x) => x.id !== id) ?? []} />
        </>
      ) : q.gagal ? (
        <div className="p-5 lg:px-8">
          <GagalMuat pesan={q.gagal} muat={q.muat} />
        </div>
      ) : (
        <div role="status" className="m-5 min-h-96 flex-1 bg-chip motion-safe:animate-pulse lg:mx-8">
          <span className="sr-only">Memuat catatan…</span>
        </div>
      )}
    </div>
  );
}

function Metadata({ c }: { c: CatatanTinjau }) {
  const { matkulDetail: m, penulisDetail: p } = c;
  const keterangan = c.deskripsi || (c.ringkasan === c.judul ? "" : c.ringkasan);
  const baris: [string, string][] = [
    ["Mata kuliah", `${m.nama} (${m.kode})`],
    ["Semester", `Semester ${m.semester}, pertemuan ${c.pertemuan}`],
    ["Ditulis oleh", `${p.nama}, ${labelProdi(p)}`],
    ["Dikirim", new Date(c.dibuat).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })],
    ["Tahun ajaran", c.tahunAjaran],
    ["Tag", c.tag.join(", ")],
  ];
  return (
    <div className="min-w-0 bg-lembar p-5 shadow-kertas lg:order-last lg:overflow-y-auto">
      <PilStatus status={c.status} />
      {keterangan && <p className="mt-3 text-sm whitespace-pre-line text-ink-soft [overflow-wrap:anywhere]">{keterangan}</p>}
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm [overflow-wrap:anywhere]">
        {baris.map(
          ([nama, nilai]) =>
            nilai && (
              <div key={nama}>
                <dt className="text-[13px] text-ink-soft">{nama}</dt>
                <dd className="mt-0.5 font-medium">{nilai}</dd>
              </div>
            ),
        )}
        {c.adaBerkas && c.tipeBerkas && (
          <div className="col-span-2">
            <dt className="text-[13px] text-ink-soft">Berkas</dt>
            <dd className="mt-0.5 font-medium">
              {c.tipeBerkas.toUpperCase()}, {formatUkuran(c.ukuranByte ?? 0)}
              {c.namaBerkasAsli && <span className="block font-normal text-ink-soft">{c.namaBerkasAsli}</span>}
              <a
                href={`/api/catatan/${c.id}/berkas`}
                target="_blank"
                className="mt-1 inline-flex items-center gap-1 font-semibold underline-offset-2 hover:underline"
              >
                Buka di tab baru <ArrowSquareOut size={14} aria-hidden />
              </a>
            </dd>
          </div>
        )}
      </dl>
      {c.status === "Menunggu" && (
        <p className="mt-5 bg-chip px-3.5 py-3 text-[13px] leading-relaxed text-ink">
          Yang dinilai: karya sendiri (bukan salinan atau buatan AI), cocok dengan mata kuliahnya, dan bisa dibaca.
        </p>
      )}
      <Riwayat id={c.id} />
    </div>
  );
}

const AKSI: Record<(typeof AKSI_MODERASI)[number], string> = {
  setujui: "Disetujui",
  tolak: "Ditolak",
  sembunyikan: "Disembunyikan",
  hapus: "Dihapus",
  pulihkan: "Dipulihkan",
};
type Putusan = { id: number; aksi: keyof typeof AKSI; alasan: string; dibuat: string; admin: { nama: string } | null };

/** Setiap keputusan: siapa, kapan, dan alasannya (SKPL-F-16). */
function Riwayat({ id }: { id: string }) {
  const { data, gagal, muat } = useData<Putusan[]>(`/api/catatan/${id}/moderasi`);
  return (
    <section className="mt-5 border-t border-line pt-4">
      <h2 className="text-sm font-semibold">Riwayat keputusan</h2>
      {gagal && !data ? (
        <div className="mt-2">
          <GagalMuat pesan={gagal} muat={muat} />
        </div>
      ) : !data ? (
        <p className="mt-1.5 text-[13px] text-ink-soft">Memuat…</p>
      ) : data.length ? (
        <ol className="mt-2.5 space-y-3">
          {data.toReversed().map((p) => (
            <li key={p.id} className="border-l-2 border-line pl-3 text-[13px] text-ink-soft [overflow-wrap:anywhere]">
              <p>
                <span className="text-sm font-semibold text-ink">{AKSI[p.aksi]}</span> oleh {p.admin?.nama ?? "sistem"}
              </p>
              <p>{new Date(p.dibuat).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}</p>
              {p.alasan && <p className="mt-1 text-ink">{p.alasan}</p>}
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-1.5 text-[13px] text-ink-soft">Belum pernah diputuskan.</p>
      )}
    </section>
  );
}

function Isi({ c }: { c: CatatanTinjau }) {
  // berkas yang diganti penulisnya diambil ulang; keputusan admin sendiri tidak memuatnya lagi
  const [versi, setVersi] = useState(c.diperbarui);
  if (c.status === "Menunggu" && c.diperbarui !== versi) setVersi(c.diperbarui);
  if (c.adaBerkas && c.tipeBerkas) {
    return (
      <PenampilBerkas
        key={versi}
        id={c.id}
        judul={c.judul}
        tipe={c.tipeBerkas}
        ukuran={c.ukuranByte ?? 0}
        saran="tolak catatan ini supaya penulisnya mengunggah ulang"
        segar
        className="h-[70svh] min-h-96 min-w-0 lg:h-full lg:min-h-0"
      />
    );
  }
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={`Isi ${c.judul}`}
      className="min-w-0 bg-lembar p-5 shadow-kertas focus-visible:-outline-offset-2! sm:p-8 lg:overflow-y-auto"
    >
      {c.isi.length ? (
        <IsiCatatan isi={c.isi} aksen={palet(c.matkulDetail.warna).base} />
      ) : (
        <p className="text-sm text-ink-soft">Berkas catatan ini sudah tidak disimpan.</p>
      )}
    </div>
  );
}

const tombol = "grid h-11 flex-1 place-items-center rounded-[3px] px-6 text-sm font-semibold whitespace-nowrap transition-colors active:translate-y-px disabled:opacity-60 sm:flex-none";
const tombolUtama = `${tombol} bg-ink text-lembar hover:bg-lampu hover:text-malam`;
const tombolBiasa = `${tombol} border border-isian/50 bg-lembar hover:border-ink`;

function Keputusan({
  c,
  q,
  lain,
}: {
  c: CatatanTinjau;
  q: ReturnType<typeof useData<CatatanTinjau>>;
  /** Catatan lain yang masih menunggu, dari yang paling lama. */
  lain: { id: string }[];
}) {
  const [menolak, setMenolak] = useState(false);
  const [proses, setProses] = useState<"setujui" | "tolak" | null>(null);
  const bilah = useRef<HTMLDivElement>(null);
  const alasanId = useId();

  async function putuskan(aksi: "setujui" | "tolak", alasan = "") {
    setProses(aksi);
    const ok = await q.aksi(
      () => moderasi(c, aksi, alasan),
      aksi === "setujui" ? "Catatan disetujui dan sudah tampil." : "Catatan ditolak. Alasannya dikirim ke kontributor.",
    );
    await q.muat(); // status terbarunya, juga kalau admin lain sudah lebih dulu memutuskan
    setProses(null);
    if (ok) setMenolak(false);
    bilah.current?.focus(); // tombol yang tadi ditekan sudah hilang
  }

  return (
    <div
      ref={bilah}
      tabIndex={-1}
      className="sticky bottom-0 z-10 border-t border-line bg-lembar px-5 py-3 outline-none lg:px-8"
    >
      {c.status !== "Menunggu" ? (
        <div className="flex flex-wrap items-center justify-end gap-3">
          <p role="status" className="w-full text-sm font-semibold sm:mr-auto sm:w-auto">
            {q.pesan?.teks ?? `Catatan ini sudah berstatus ${c.status}.`}
          </p>
          <Link href="/admin/catatan" className={tombolBiasa}>
            Kembali ke antrean
          </Link>
          {lain.length > 0 && (
            <Link href={`/admin/catatan/${lain[0].id}`} className={tombolUtama}>
              Tinjau berikutnya ({lain.length})
            </Link>
          )}
        </div>
      ) : (
        <>
          {q.pesan?.galat && <KotakPesan pesan={q.pesan} />}
          {menolak ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                putuskan("tolak", String(new FormData(e.currentTarget).get("alasan")).trim());
              }}
            >
              <label htmlFor={alasanId} className="text-sm font-semibold">
                Alasan penolakan <span className="font-normal text-ink-soft">(dikirim ke kontributor)</span>
              </label>
              <textarea
                id={alasanId}
                name="alasan"
                required
                autoFocus
                rows={3}
                maxLength={300}
                placeholder="Contoh: fotonya buram, halaman 2 tidak terbaca. Foto ulang lalu unggah lagi."
                onInput={wajibBeralasan}
                className="mt-1.5 block w-full rounded-[3px] border border-isian bg-lembar px-3 py-2 text-base outline-none focus:border-ink sm:text-sm"
              />
              <div className="mt-3 flex justify-end gap-3">
                <button
                  type="button"
                  disabled={Boolean(proses)}
                  onClick={() => {
                    setMenolak(false);
                    bilah.current?.focus();
                  }}
                  className={tombolBiasa}
                >
                  Batal
                </button>
                <button type="submit" disabled={Boolean(proses)} className={`${tombol} bg-danger text-lembar hover:bg-ink`}>
                  {proses ? "Menolak…" : "Tolak Catatan"}
                </button>
              </div>
            </form>
          ) : (
            <div className="flex justify-end gap-3">
              <button type="button" disabled={Boolean(proses)} onClick={() => setMenolak(true)} className={`${tombolBiasa} text-danger`}>
                Tolak
              </button>
              <button type="button" disabled={Boolean(proses)} onClick={() => putuskan("setujui")} className={tombolUtama}>
                {proses ? "Menyetujui…" : "Setujui"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
