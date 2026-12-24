import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CaretLeft,
  ChalkboardTeacher,
  NotePencil,
} from "@phosphor-icons/react/dist/ssr";
import { Avatar } from "@/components/avatar";
import { DaftarCatatan } from "@/components/daftar-catatan";
import { PastelDecor, gradienPastel } from "@/components/pastel";
import { IkonMatkulIcon } from "@/components/ikon-matkul";
import {
  MATKUL,
  labelSks,
  catatanByMatkul,
  getMatkul,
  kontributorMatkul,
} from "@/lib/data";
import { palet } from "@/lib/warna";

export function generateStaticParams() {
  return MATKUL.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/matkul/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = getMatkul(slug);
  return m ? { title: m.nama, description: m.deskripsi } : {};
}

export default async function MatkulDetailPage({
  params,
}: PageProps<"/matkul/[slug]">) {
  const { slug } = await params;
  const m = getMatkul(slug);
  if (!m) notFound();

  const p = palet(m.warna);
  const daftar = catatanByMatkul(m.slug);
  const kontributor = kontributorMatkul(m.slug);
  const pertemuanTerisi = new Set(daftar.map((c) => c.pertemuan)).size;

  return (
    <div className="bg-canvas pb-20">
      <div className="mx-auto max-w-6xl px-5 pt-8">
        <Link
          href="/matkul"
          className="inline-flex items-center gap-1 text-sm font-medium text-ink-soft hover:text-ink"
        >
          <CaretLeft aria-hidden /> Semua mata kuliah
        </Link>

        {/* banner berwarna bergaya kartu unggulan gambar 3 */}
        <header
          className="relative mt-4 overflow-hidden rounded-[28px] px-6 py-8 text-white sm:px-10 sm:py-10"
          style={{
            background: gradienPastel(m.warna, true),
            boxShadow: `0 30px 50px -30px ${p.glow}`,
          }}
        >
          <div className="relative z-10 max-w-xl [text-shadow:0_1px_2px_rgba(0,0,0,.08)]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wider">
              <IkonMatkulIcon ikon={m.ikon} weight="fill" />
              {[m.kode, `SEMESTER ${m.semester}`, labelSks(m)].filter(Boolean).join(" · ")}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-[42px] sm:leading-tight">
              {m.nama}
            </h1>
            <p className="mt-2 text-white/85">{m.deskripsi}</p>
            {m.dosen && (
              <p className="mt-4 flex items-center gap-2 text-sm text-white/85">
                <ChalkboardTeacher size={18} aria-hidden /> {m.dosen}
              </p>
            )}
            <dl className="mt-6 flex gap-8">
              <div className="flex flex-col-reverse">
                <dt className="text-xs text-white/75">catatan</dt>
                <dd className="text-2xl font-extrabold">{daftar.length}</dd>
              </div>
              <div className="flex flex-col-reverse">
                <dt className="text-xs text-white/75">pertemuan tercatat</dt>
                <dd className="text-2xl font-extrabold">{pertemuanTerisi}</dd>
              </div>
              <div className="flex flex-col-reverse">
                <dt className="text-xs text-white/75">kontributor</dt>
                <dd className="text-2xl font-extrabold">{kontributor.length}</dd>
              </div>
            </dl>
          </div>
          <PastelDecor warna={m.warna} varian={1} />
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_300px]">
          <section aria-labelledby="judul-daftar">
            <h2 id="judul-daftar" className="mb-4 text-xl font-bold">
              Rak catatan
            </h2>
            <DaftarCatatan daftar={daftar} />
          </section>

          <aside className="space-y-5">
            <div className="rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.05)]">
              <h2 className="font-bold">Kontributor di sini</h2>
              {kontributor.length ? (
                <ul className="mt-4 space-y-3">
                  {kontributor.map((u) => {
                    const n = daftar.filter((c) => c.penulis === u.username).length;
                    return (
                      <li key={u.username}>
                        <Link
                          href={`/profil/${u.username}`}
                          className="flex items-center gap-3 rounded-xl p-1.5 hover:bg-canvas"
                        >
                          <Avatar nama={u.nama} warna={u.warna} size="sm" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold">
                              {u.nama}
                            </span>
                            <span className="block text-xs text-muted">
                              {u.prodi} ’{String(u.angkatan).slice(2)}
                            </span>
                          </span>
                          <span className="text-xs font-semibold text-ink-soft">
                            {n} catatan
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-ink-soft">Belum ada.</p>
              )}
            </div>

            <div
              className="rounded-2xl p-5"
              style={{ background: p.soft }}
            >
              <h2 className="font-bold" style={{ color: p.dark }}>
                Punya catatan {m.nama}?
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                Isi pertemuan yang belum ada catatannya.
              </p>
              <Link
                href={`/kirim?matkul=${m.slug}`}
                className="mt-4 inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white"
                style={{ background: p.dark }}
              >
                <NotePencil weight="bold" aria-hidden /> Kirim catatan
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
