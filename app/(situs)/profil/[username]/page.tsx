import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpenText,
  CalendarBlank,
  CheckFat,
  GraduationCap,
  Heart,
  Star,
  Buildings,
} from "@phosphor-icons/react/dist/ssr";
import { Avatar } from "@/components/avatar";
import { EmptyState } from "@/components/empty-state";
import { IkonMatkulIcon } from "@/components/ikon-matkul";
import { TabelCatatan } from "@/components/tabel-catatan";
import {
  BauhausBanner,
  Ring,
  SampulCatatan,
  SectionTitle,
} from "@/components/ui";
import {
  PENGGUNA,
  catatanByPenulis,
  formatAngka,
  formatTanggal,
  getMatkul,
  getPengguna,
  statistikPengguna,
} from "@/lib/data";
import { palet } from "@/lib/warna";

export function generateStaticParams() {
  return PENGGUNA.map((p) => ({ username: p.username }));
}

export async function generateMetadata({
  params,
}: PageProps<"/profil/[username]">): Promise<Metadata> {
  const { username } = await params;
  const u = getPengguna(username);
  return u
    ? { title: `${u.nama} · Profil`, description: u.bio }
    : {};
}

function Lencana({ pro }: { pro?: boolean }) {
  return pro ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#f6b928] px-2.5 py-1 text-xs font-bold text-ink shadow-[0_4px_10px_-2px_rgba(246,185,40,.5)]">
      <Star weight="fill" aria-hidden /> Kontributor Pro
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-ink">
      Kontributor
    </span>
  );
}

export default async function ProfilPage({
  params,
}: PageProps<"/profil/[username]">) {
  const { username } = await params;
  const u = getPengguna(username);
  if (!u) notFound();

  const semua = catatanByPenulis(u.username);
  const st = statistikPengguna(u.username);
  const rak = [...semua].sort((a, b) => b.disukai - a.disukai).slice(0, 3);
  const aktifDi = st.matkul
    .map((slug) => {
      const m = getMatkul(slug)!;
      const n = semua.filter((c) => c.matkul === slug).length;
      return { m, n, persen: Math.round((n / semua.length) * 100) };
    })
    .sort((a, b) => b.n - a.n)
    .slice(0, 4);

  const statistik = [
    { n: String(st.jumlah), l: "catatan" },
    { n: formatAngka(st.dibaca), l: "dibaca" },
    { n: formatAngka(st.disukai), l: "suka" },
  ];

  return (
    <div className="bg-sand/60 px-3 py-8 sm:px-5 sm:py-12">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-40px_rgba(60,40,10,.35)]">
        {/* ---------- header ---------- */}
        <div className="relative h-36 overflow-hidden bg-ink sm:h-44">
          <BauhausBanner className="absolute top-0 right-0 h-full w-[75%] max-w-[480px] sm:w-[55%]" />
          <div className="absolute bottom-6 left-[188px] hidden items-center gap-3 sm:flex">
            <h1 className="text-3xl font-bold text-white">{u.nama}</h1>
            <Lencana pro={u.pro} />
          </div>
        </div>

        <div className="flex flex-col gap-4 px-6 sm:flex-row sm:items-start sm:gap-5 sm:px-10">
          <Avatar
            nama={u.nama}
            warna={u.warna}
            size="xl"
            ring
            className="-mt-14 shadow-lg sm:-mt-16"
          />
          <div className="min-w-0 flex-1 sm:pt-4">
            <div className="flex flex-wrap items-center gap-2 sm:hidden">
              <h1 className="text-2xl font-bold">{u.nama}</h1>
              <Lencana pro={u.pro} />
            </div>
            <ul className="mt-1 flex flex-wrap gap-2 sm:mt-0">
              {st.matkul.map((slug) => {
                const m = getMatkul(slug)!;
                return (
                  <li key={slug}>
                    <Link
                      href={`/matkul/${slug}`}
                      className="inline-block rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink-soft hover:border-ink hover:text-ink"
                    >
                      #{m.nama.replace(/\s|&/g, "")}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <dl className="flex gap-6 sm:gap-8 sm:pt-3">
            {statistik.map((x) => (
              <div key={x.l} className="flex flex-col-reverse">
                <dt className="text-xs text-muted">{x.l}</dt>
                <dd className="text-xl font-extrabold">{x.n}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ---------- isi ---------- */}
        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0 space-y-10">
            <section>
              <SectionTitle title="Rak catatan" />
              {rak.length ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {rak.map((c, i) => {
                    const m = getMatkul(c.matkul)!;
                    const pertama = i === 0;
                    return pertama ? (
                      <div
                        key={c.id}
                        className="flex flex-col rounded-2xl bg-[#e5483b] p-4 text-white"
                      >
                        <div className="flex h-28 justify-center">
                          <SampulCatatan catatan={c} matkul={m} className="-mt-1 rotate-6" />
                        </div>
                        <p className="mt-3 line-clamp-2 text-sm leading-snug font-bold">
                          {c.judul}
                        </p>
                        <p className="text-xs text-white/80">{m.nama}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <Link
                            href={`/catatan/${c.id}`}
                            className="rounded-full bg-ink px-3 py-1.5 text-xs font-semibold"
                          >
                            Baca
                          </Link>
                          <span className="inline-flex items-center gap-1 rounded-full border border-white/50 px-3 py-1.5 text-xs font-semibold">
                            <Heart weight="fill" aria-hidden /> {c.disukai}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <Link
                        key={c.id}
                        href={`/catatan/${c.id}`}
                        className="flex flex-col rounded-2xl bg-canvas p-4 transition-transform hover:-translate-y-0.5"
                      >
                        <div className="flex h-28 justify-center">
                          <SampulCatatan catatan={c} matkul={m} />
                        </div>
                        <p className="mt-3 line-clamp-2 text-sm leading-snug font-bold">
                          {c.judul}
                        </p>
                        <p className="text-xs text-muted">{m.nama}</p>
                        <span className="mt-3 w-fit rounded-full bg-[#e5483b] px-3 py-1.5 text-xs font-semibold text-white">
                          Baca catatan
                        </span>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  judul="Belum ada catatan"
                  teks={`${u.nama.split(" ")[0]} belum membagikan catatan.`}
                />
              )}
            </section>

            {semua.length > 0 && (
              <section>
                <SectionTitle title={`Semua catatan (${semua.length})`} />
                <TabelCatatan daftar={semua} tampilkanPenulis={false} />
              </section>
            )}
          </div>

          <div className="min-w-0 space-y-10">
            <section>
              <SectionTitle title="Aktif di mata kuliah" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {aktifDi.map(({ m, n, persen }) => (
                  <Link
                    key={m.slug}
                    href={`/matkul/${m.slug}`}
                    className="rounded-2xl border border-line p-4 transition-colors hover:border-[#cfd0d4]"
                  >
                    <p className="line-clamp-1 text-sm font-bold">{m.nama}</p>
                    <p className="text-xs text-muted">{m.dosen || m.prodi}</p>
                    <div className="mt-3 flex items-end justify-between">
                      <span className="inline-flex items-center gap-1 rounded-md bg-canvas px-2 py-1 text-xs font-semibold">
                        <BookOpenText aria-hidden /> {n} catatan
                      </span>
                      <Ring
                        value={persen}
                        warna={m.warna}
                        label={`${persen}% dari catatan ${u.nama}`}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section>
              <SectionTitle title="Tentang" />
              <div className="rounded-2xl bg-canvas p-5">
                <p className="text-sm leading-relaxed text-ink-soft">{u.bio}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  <li className="flex items-center gap-2.5">
                    <GraduationCap className="text-muted" size={18} aria-hidden />
                    {u.prodi}, angkatan {u.angkatan}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Buildings className="text-muted" size={18} aria-hidden />
                    {u.kampus}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CalendarBlank className="text-muted" size={18} aria-hidden />
                    Bergabung {formatTanggal(u.bergabung)}
                  </li>
                </ul>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-white p-3">
                  <span className="text-sm">
                    <span className="font-bold">{st.terverifikasi}</span>
                    <span className="text-ink-soft"> dari {st.jumlah} catatan terverifikasi</span>
                  </span>
                  <Ring value={st.persenVerif} warna="teal" />
                </div>
              </div>
            </section>

            {rak.length > 0 && (
              <section>
                <SectionTitle title="Paling disukai" />
                <ul className="space-y-2.5">
                  {rak.map((c, i) => {
                    const m = getMatkul(c.matkul)!;
                    const p = palet(m.warna);
                    return (
                      <li key={c.id}>
                        <Link
                          href={`/catatan/${c.id}`}
                          className="group flex items-center gap-3 rounded-xl bg-canvas p-2.5 pr-4 hover:bg-[#efede8]"
                        >
                          <span
                            className="grid size-11 shrink-0 place-items-center rounded-lg text-white"
                            style={{ background: p.base }}
                          >
                            <IkonMatkulIcon ikon={m.ikon} size={22} weight="fill" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold">
                              {c.judul}
                            </span>
                            <span className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                              <Heart weight="fill" className="text-[#e5483b]" aria-hidden />
                              {c.disukai} suka
                            </span>
                          </span>
                          {i === 0 && c.disukai >= 300 ? (
                            <span className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-ink px-2.5 py-1.5 text-[11px] font-semibold text-white sm:inline-flex">
                              <span className="grid size-4 place-items-center rounded bg-[#f6b928] text-ink">
                                <CheckFat size={10} weight="fill" aria-hidden />
                              </span>
                              Pilihan mahasiswa
                            </span>
                          ) : (
                            <ArrowRight aria-hidden className="shrink-0 text-muted" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
