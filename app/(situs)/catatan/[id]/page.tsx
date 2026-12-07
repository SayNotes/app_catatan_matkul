import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CalendarBlank,
  CaretRight,
  Eye,
  Heart,
  Lightbulb,
} from "@phosphor-icons/react/dist/ssr";
import { Avatar } from "@/components/avatar";
import { Sparkle } from "@/components/pastel";
import { TombolLapor } from "@/components/tombol-lapor";
import { StatusPill } from "@/components/ui";
import {
  CATATAN,
  catatanByMatkul,
  formatAngka,
  formatTanggal,
  getCatatan,
  getMatkul,
  getPengguna,
  statistikPengguna,
  type BlokIsi,
} from "@/lib/data";
import { palet } from "@/lib/warna";

export function generateStaticParams() {
  return CATATAN.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/catatan/[id]">): Promise<Metadata> {
  const { id } = await params;
  const c = getCatatan(id);
  return c ? { title: c.judul, description: c.ringkasan } : {};
}

function Blok({ b, aksen }: { b: BlokIsi; aksen: string }) {
  switch (b.t) {
    case "h":
      return <h2 className="mt-8 text-xl font-bold first:mt-0">{b.teks}</h2>;
    case "p":
      return <p className="mt-3 leading-[1.8] text-[#34363b]">{b.teks}</p>;
    case "list":
      return (
        <ul className="mt-3 space-y-2">
          {b.item.map((it) => (
            <li key={it} className="flex gap-3 leading-relaxed text-[#34363b]">
              <span
                className="mt-[9px] size-1.5 shrink-0 rounded-full"
                style={{ background: aksen }}
              />
              {it}
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre className="mt-4 overflow-x-auto rounded-xl bg-ink p-4 font-mono text-[13px] leading-relaxed text-[#e8e8ea]">
          <code>{b.teks}</code>
        </pre>
      );
    case "tip":
      return (
        <div className="mt-5 flex gap-3 rounded-xl border border-[#f6dc9c] bg-[#fdf6e3] p-4 text-sm leading-relaxed text-[#6b5214]">
          <Lightbulb size={20} weight="fill" className="shrink-0 text-[#e9a21a]" aria-hidden />
          <p>{b.teks}</p>
        </div>
      );
  }
}

export default async function CatatanPage({
  params,
}: PageProps<"/catatan/[id]">) {
  const { id } = await params;
  const c = getCatatan(id);
  if (!c) notFound();

  const m = getMatkul(c.matkul)!;
  const u = getPengguna(c.penulis)!;
  const st = statistikPengguna(u.username);
  const p = palet(m.warna);
  const lain = catatanByMatkul(m.slug).filter((x) => x.id !== c.id).slice(0, 4);

  return (
    <div className="bg-canvas pb-20">
      <div className="mx-auto max-w-6xl px-5 pt-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-ink-soft">
          <Link href="/matkul" className="hover:text-ink">
            Mata kuliah
          </Link>
          <CaretRight size={12} aria-hidden />
          <Link href={`/matkul/${m.slug}`} className="hover:text-ink">
            {m.nama}
          </Link>
          <CaretRight size={12} aria-hidden />
          <span className="text-ink">Pertemuan {c.pertemuan}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_320px]">
          <article className="min-w-0 overflow-hidden rounded-[24px] bg-white shadow-[0_1px_2px_rgba(0,0,0,.05)]">
            <header
              className="relative overflow-hidden px-6 pt-8 pb-7 sm:px-10"
              style={{ background: p.soft }}
            >
              <div className="relative z-10 max-w-2xl sm:pr-32">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wider text-white"
                    style={{ background: p.base }}
                  >
                    {m.kode} · P{c.pertemuan}
                  </span>
                  <StatusPill status={c.status} />
                </div>
                <h1 className="mt-4 text-[28px] leading-tight font-extrabold tracking-tight sm:text-4xl">
                  {c.judul}
                </h1>
                <p className="mt-3 text-ink-soft">{c.ringkasan}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
                  <Link
                    href={`/profil/${u.username}`}
                    className="flex items-center gap-2 font-semibold text-ink hover:underline"
                  >
                    <Avatar nama={u.nama} warna={u.warna} size="xs" />
                    {u.nama}
                  </Link>
                  <span className="flex items-center gap-1.5">
                    <CalendarBlank aria-hidden /> {formatTanggal(c.tanggal)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Eye aria-hidden /> {formatAngka(c.dibaca)} dibaca
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Heart aria-hidden weight="fill" className="text-[#e5483b]" />
                    {c.disukai} suka
                  </span>
                </div>
              </div>
              <Sparkle
                className="pointer-events-none absolute top-8 right-10 hidden size-16 sm:block"
                color={p.light}
              />
              <Sparkle
                className="pointer-events-none absolute right-28 bottom-8 hidden size-7 sm:block"
                color={p.base}
              />
            </header>

            <div className="px-6 py-8 sm:px-10">
              {c.isi.map((b, i) => (
                <Blok key={i} b={b} aksen={p.base} />
              ))}

              <ul className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6">
                {c.tag.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft"
                  >
                    #{t}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <aside className="space-y-5">
            {/* kartu penulis */}
            <div className="overflow-hidden rounded-[24px] bg-white shadow-[0_1px_2px_rgba(0,0,0,.05)]">
              <div className="h-16 bg-ink" />
              <div className="-mt-8 px-5 pb-5">
                <Avatar nama={u.nama} warna={u.warna} size="lg" ring />
                <p className="mt-3 text-xs font-semibold tracking-wider text-muted">
                  DITULIS OLEH
                </p>
                <p className="text-lg font-bold">{u.nama}</p>
                <p className="text-sm text-ink-soft">
                  {u.prodi} · Angkatan {u.angkatan}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{u.bio}</p>
                <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-canvas p-3 text-center">
                  {[
                    { n: st.jumlah, l: "catatan" },
                    { n: formatAngka(st.dibaca), l: "dibaca" },
                    { n: formatAngka(st.disukai), l: "suka" },
                  ].map((x) => (
                    <div key={x.l} className="flex flex-col-reverse">
                      <dt className="text-[11px] text-muted">{x.l}</dt>
                      <dd className="font-extrabold">{x.n}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={`/profil/${u.username}`}
                  className="mt-4 flex h-10 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white hover:bg-black"
                >
                  Lihat profil {u.nama.split(" ")[0]}
                </Link>
              </div>
            </div>

            <TombolLapor catatan={c.id} />

            {lain.length > 0 && (
              <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.05)]">
                <h2 className="font-bold">Lainnya di {m.nama}</h2>
                <ul className="mt-3 space-y-1">
                  {lain.map((x) => (
                    <li key={x.id}>
                      <Link
                        href={`/catatan/${x.id}`}
                        className="flex gap-3 rounded-lg p-2 hover:bg-canvas"
                      >
                        <span
                          className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md text-[11px] font-bold"
                          style={{ background: p.soft, color: p.dark }}
                        >
                          {x.pertemuan}
                        </span>
                        <span className="text-sm leading-snug font-medium">
                          {x.judul}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
