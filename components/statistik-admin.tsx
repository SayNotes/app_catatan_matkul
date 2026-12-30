"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import type { ambilStatistikAdmin } from "@/lib/statistik";
import { GagalMuat, useData } from "./data-klien";
import { Bagian } from "./panel-admin";

type Statistik = Awaited<ReturnType<typeof ambilStatistikAdmin>>;
type Hari = Statistik["trenHarian"][number];

const angka = (n: number) => n.toLocaleString("id-ID");
const hariBulan = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "short", timeZone: "UTC" });

/** Statistik 30 hari terakhir dan target konten v1.0 (SKPL-F-24, UC-13). */
export function StatistikAdmin() {
  const q = useData<Statistik>("/api/admin/statistik");
  const s = q.data;
  return (
    <Bagian judul="30 hari terakhir">
      {q.gagal && !s ? (
        <GagalMuat pesan={q.gagal} muat={q.muat} />
      ) : !s ? (
        <div role="status" className="divide-y divide-line border-y border-line">
          <span className="sr-only">Memuat statistik…</span>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="grid gap-4 py-4 motion-safe:animate-pulse sm:grid-cols-[13rem_minmax(0,1fr)]">
              <span className="h-14 bg-chip" />
              <span className="hidden h-14 bg-chip sm:block" />
            </div>
          ))}
        </div>
      ) : (
        <Isi s={s} />
      )}
    </Bagian>
  );
}

function Isi({ s }: { s: Statistik }) {
  const { total, dalamPeriode } = s.catatanPerStatus;
  const status = (["Disetujui", "Menunggu", "Ditolak", "Disembunyikan", "Dihapus"] as const).map((k) => ({
    label: k,
    n: total[k],
    ket: `${angka(dalamPeriode[k])} dikirim dalam 30 hari terakhir`,
  }));
  return (
    <>
      <Tren
        tren={s.trenHarian}
        baris={[
          {
            label: "Pengguna baru",
            n: s.pengguna.baruDalamPeriode,
            sub: `${angka(s.pengguna.total)} pengguna seluruhnya`,
            kolom: "penggunaBaru",
          },
          {
            label: "Catatan masuk",
            n: dalamPeriode.semua,
            sub: `${angka(dalamPeriode.Disetujui)} sudah tampil`,
            kolom: "catatanBaru",
          },
          {
            label: "Unduhan",
            n: s.unduhan.dalamPeriode,
            sub: `${angka(s.unduhan.totalSepanjangWaktu)} sepanjang waktu`,
            kolom: "unduhan",
          },
          {
            label: "Laporan masuk",
            n: s.laporan.dalamPeriode.semua,
            sub: `${angka(s.laporan.total.Terbuka)} masih terbuka`,
            kolom: "laporanBaru",
          },
        ]}
      />

      <div className="mt-10 grid gap-x-14 gap-y-10 lg:grid-cols-2">
        <div>
          <h3 className="text-[15px] font-semibold">Target rilis v1.0</h3>
          <div className="mt-4 space-y-4">
            <Target
              label="Catatan disetujui"
              n={s.targetKonten.catatanDisetujui}
              target={s.targetKonten.targetCatatan}
            />
            <Target
              label="Mata kuliah yang punya catatan"
              n={s.targetKonten.matkulDenganCatatan}
              target={s.targetKonten.targetMatkul}
            />
          </div>
          <h3 className="mt-9 text-[15px] font-semibold">Catatan per status</h3>
          <Batang baris={status} />
        </div>
        <div>
          <h3 className="text-[15px] font-semibold">Catatan disetujui per mata kuliah</h3>
          {s.catatanPerMatkul.length ? (
            <PerMatkul daftar={s.catatanPerMatkul} />
          ) : (
            <p className="mt-3 text-sm text-ink-soft">Belum ada catatan yang disetujui.</p>
          )}
        </div>
      </div>

      <details className="mt-8 text-sm">
        <summary className="w-fit cursor-pointer font-semibold underline underline-offset-4">
          Lihat angka per hari
        </summary>
        <div className="mt-4 max-h-80 overflow-auto border-y border-line">
          <table className="w-full min-w-[460px] text-left tabular-nums">
            <thead className="sticky top-0 bg-lembar text-[13px]">
              <tr>
                {["Tanggal", "Pengguna baru", "Catatan masuk", "Unduhan", "Laporan masuk"].map((h) => (
                  <th key={h} scope="col" className="py-2.5 pr-4 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.trenHarian.toReversed().map((h) => (
                <tr key={h.tanggal} className="border-t border-line">
                  <th scope="row" className="py-2 pr-4 font-medium whitespace-nowrap">
                    {hariBulan(h.tanggal)}
                  </th>
                  {[h.penggunaBaru, h.catatanBaru, h.unduhan, h.laporanBaru].map((n, i) => (
                    <td key={i} className="py-2 pr-4">
                      {angka(n)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}

/**
 * Empat angka dengan batang hariannya di satu garis waktu, jadi hari yang ramai terbaca lurus dari atas ke bawah.
 * Arahkan kursor (atau sentuh) untuk melihat satu hari di keempatnya.
 */
function Tren({
  tren,
  baris,
}: {
  tren: Hari[];
  baris: { label: string; n: number; sub: string; kolom: Exclude<keyof Hari, "tanggal"> }[];
}) {
  const [pilih, setPilih] = useState<number | null>(null);
  const hari = pilih === null ? undefined : tren[pilih];
  const kolom = "sm:grid sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-x-8";
  return (
    <div onPointerLeave={() => setPilih(null)}>
      {baris.map((b) => {
        const maks = Math.max(1, ...tren.map((h) => h[b.kolom]));
        return (
          <div key={b.kolom} className={`border-t border-line pt-4 ${kolom}`}>
            <div className="flex items-end gap-3 pb-3 sm:pb-4">
              <p className="min-w-12 font-poster text-[44px] leading-none tabular-nums">{angka(b.n)}</p>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{b.label}</p>
                <p className="text-[13px] text-ink-soft tabular-nums">
                  {hari ? `${angka(hari[b.kolom])} pada ${hariBulan(hari.tanggal)}` : b.sub}
                </p>
              </div>
            </div>
            <div aria-hidden className="flex h-14 items-end self-end">
              {tren.map((h, i) => (
                <div
                  key={h.tanggal}
                  onPointerEnter={() => setPilih(i)}
                  onPointerDown={() => setPilih(i)}
                  className={`flex h-full flex-1 items-end px-px ${pilih === i ? "bg-chip" : ""}`}
                >
                  <div
                    className="w-full bg-lampu-tua"
                    style={{ height: h[b.kolom] ? `${Math.max(6, (h[b.kolom] / maks) * 100)}%` : 0 }}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <div aria-hidden className={`border-t border-line pt-2 ${kolom}`}>
        <p className="flex justify-between text-xs text-ink-soft tabular-nums sm:col-start-2">
          <span>{tren.length > 0 && hariBulan(tren[0].tanggal)}</span>
          <span>{tren.length > 0 && hariBulan(tren[tren.length - 1].tanggal)}</span>
        </p>
      </div>
    </div>
  );
}

function Target({ label, n, target }: { label: string; n: number; target: number }) {
  const tercapai = n >= target;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span>{label}</span>
        <span className="flex items-center gap-1 tabular-nums">
          {tercapai && <CheckCircle weight="fill" className="text-ok" aria-hidden />}
          <span className="font-semibold">{angka(n)}</span>
          <span className="text-ink-soft">
            dari {angka(target)}
            {tercapai && <span className="sr-only">, tercapai</span>}
          </span>
        </span>
      </div>
      <div aria-hidden className="mt-2 h-2.5 bg-chip">
        <div className="h-full bg-lampu-tua" style={{ width: `${Math.min(100, (n / target) * 100)}%` }} />
      </div>
    </div>
  );
}

function Batang({ baris }: { baris: { label: string; n: number; ket: string; href?: string }[] }) {
  const maks = Math.max(1, ...baris.map((b) => b.n));
  return (
    <ul className="mt-3 space-y-2.5">
      {baris.map((b) => (
        <li
          key={b.href ?? b.label}
          title={`${b.label}: ${b.ket}`}
          className="grid grid-cols-[minmax(0,9.5rem)_1fr] items-center gap-3 text-sm sm:grid-cols-[minmax(0,11rem)_1fr]"
        >
          {b.href ? (
            <Link href={b.href} className="truncate hover:underline">
              {b.label}
            </Link>
          ) : (
            <span className="truncate">{b.label}</span>
          )}
          <span className="flex items-center gap-2">
            {b.n > 0 && (
              <span
                aria-hidden
                className="h-3.5 bg-lampu-tua"
                style={{ width: `calc((100% - 3rem) * ${b.n / maks})`, minWidth: 3 }}
              />
            )}
            <span className="font-semibold tabular-nums">{angka(b.n)}</span>
            <span className="sr-only">, {b.ket}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function PerMatkul({ daftar }: { daftar: Statistik["catatanPerMatkul"] }) {
  const [semua, setSemua] = useState(false);
  return (
    <>
      <Batang
        baris={(semua ? daftar : daftar.slice(0, 8)).map((m) => ({
          label: m.nama,
          n: m.jumlahDisetujui,
          ket: `${m.kode}, ${angka(m.jumlahDalamPeriode)} di antaranya dalam 30 hari terakhir`,
          href: `/matkul/${m.slug}`,
        }))}
      />
      {daftar.length > 8 && (
        <button
          type="button"
          aria-expanded={semua}
          onClick={() => setSemua(!semua)}
          className="mt-4 text-sm font-semibold underline underline-offset-4"
        >
          {semua ? "Tampilkan 8 teratas" : `Tampilkan semua (${daftar.length})`}
        </button>
      )}
    </>
  );
}
