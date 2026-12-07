import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  MagnifyingGlass,
  NotePencil,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/hero";
import { MatkulCard } from "@/components/matkul-card";
import { Avatar } from "@/components/avatar";
import { IkonMatkulIcon } from "@/components/ikon-matkul";
import {
  CincinAtas,
  PastelDecor,
  Pil,
  Sparkle,
  gradienPastel,
} from "@/components/pastel";
import {
  MATKUL,
  catatanByMatkul,
  catatanTerbaru,
  catatanTerpopuler,
  formatAngka,
  formatTanggal,
  getMatkul,
  getPengguna,
  kontributorTeratas,
} from "@/lib/data";
import { palet } from "@/lib/warna";

export default function Home() {
  return (
    <>
      <Hero />
      <SeksiMatkul />
      <SeksiKomunitas />
      <SeksiCaraKerja />
      <SeksiAjakan />
    </>
  );
}

function JudulSeksi({
  pil,
  warna,
  judul,
  sub,
}: {
  pil: string;
  warna: "blue" | "amber" | "rose" | "teal";
  judul: string;
  sub: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Pil warna={warna}>{pil}</Pil>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-[40px] sm:leading-tight">
        {judul}
      </h2>
      <p className="mt-3 text-ink-soft">{sub}</p>
    </div>
  );
}

/* ---------------- Mata kuliah ---------------- */

function SeksiMatkul() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <JudulSeksi
          pil="Rak per mata kuliah"
          warna="blue"
          judul="Mau belajar apa hari ini?"
          sub="Setiap mata kuliah punya raknya sendiri, diurutkan per pertemuan. Tinggal pilih dan baca."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MATKUL.slice(0, 6).map((m, i) => (
            <MatkulCard
              key={m.slug}
              matkul={m}
              jumlah={catatanByMatkul(m.slug).length}
              varian={i}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/matkul"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#dedfe3] px-6 text-sm font-semibold text-ink transition-colors hover:border-ink"
          >
            Lihat semua mata kuliah <ArrowRight weight="bold" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Komunitas ---------------- */

function SeksiKomunitas() {
  const unggulan = catatanTerpopuler(3);
  const terbaru = catatanTerbaru(5);
  const kontributor = kontributorTeratas(5);

  return (
    <section className="relative overflow-hidden bg-[#f3f8fd] py-20 sm:py-24">
      <Sparkle className="absolute top-16 left-[8%] hidden size-8 lg:block" color="#bfe0fb" />
      <Sparkle className="absolute top-40 right-[10%] hidden size-5 lg:block" color="#f3b4bd" />

      <div className="relative mx-auto max-w-6xl px-5">
        <JudulSeksi
          pil="Papan komunitas"
          warna="amber"
          judul="Paling banyak dibaca minggu ini"
          sub="Catatan unggulan pilihan teman-teman, yang baru masuk, dan siapa yang paling rajin berbagi."
        />

        {/* catatan unggulan: buku catatan berspiral */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {unggulan.map((c, i) => {
            const m = getMatkul(c.matkul)!;
            const u = getPengguna(c.penulis)!;
            return (
              <Link
                key={c.id}
                href={`/catatan/${c.id}`}
                className="group relative block pt-3 transition-transform hover:-translate-y-1"
              >
                <CincinAtas />
                <article
                  className="relative flex h-[250px] flex-col overflow-hidden rounded-[22px] p-5 pt-8 text-white"
                  style={{ background: gradienPastel(m.warna, true) }}
                >
                  <PastelDecor warna={m.warna} varian={i} sparkle={false} />
                  <Sparkle className="absolute right-24 bottom-6 size-5 opacity-80" />
                  <div className="relative flex items-center gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-white/25 px-2.5 py-1 ring-1 ring-white/40">
                      {m.nama}
                    </span>
                    <span className="text-white/85">Pertemuan {c.pertemuan}</span>
                  </div>
                  <h3 className="relative mt-3 text-[22px] leading-[1.2] font-bold tracking-tight">
                    {c.judul}
                  </h3>
                  <p className="relative mt-2 line-clamp-2 text-sm text-white/90">
                    {c.ringkasan}
                  </p>
                  <div className="relative mt-auto flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <Avatar
                        nama={u.nama}
                        warna={u.warna}
                        size="xs"
                        className="ring-2 ring-white/80"
                      />
                      {u.nama}
                    </span>
                    <span className="flex items-center gap-1 rounded-full bg-white/25 px-2.5 py-1 text-xs font-semibold">
                      <Heart weight="fill" aria-hidden /> {c.disukai}
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* baru masuk */}
          <div className="rounded-[24px] bg-white p-6 ring-1 ring-[#e6eef6] sm:p-7">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Baru masuk</h3>
              <Link
                href="/matkul"
                className="text-sm font-semibold text-sky-deep hover:underline"
              >
                Lihat semua
              </Link>
            </div>
            <ul className="mt-3 divide-y divide-line">
              {terbaru.map((c) => {
                const m = getMatkul(c.matkul)!;
                const u = getPengguna(c.penulis)!;
                const p = palet(m.warna);
                return (
                  <li key={c.id} className="flex items-center gap-4 py-3.5">
                    <span
                      className="grid size-11 shrink-0 place-items-center rounded-2xl"
                      style={{ background: p.soft, color: p.dark }}
                    >
                      <IkonMatkulIcon ikon={m.ikon} size={20} weight="bold" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/catatan/${c.id}`}
                        className="line-clamp-1 font-semibold hover:underline"
                      >
                        {c.judul}
                      </Link>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                        <span>{m.nama}</span>
                        <span aria-hidden>·</span>
                        <Link
                          href={`/profil/${u.username}`}
                          className="font-medium text-ink-soft hover:text-ink"
                        >
                          {u.nama}
                        </Link>
                      </p>
                    </div>
                    <span className="hidden shrink-0 text-xs text-muted sm:block">
                      {formatTanggal(c.tanggal)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* kontributor */}
          <div className="flex flex-col rounded-[24px] bg-white p-6 ring-1 ring-[#e6eef6] sm:p-7">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Kontributor teratas</h3>
              <Link
                href="/kontributor"
                className="text-sm font-semibold text-sky-deep hover:underline"
              >
                Semua
              </Link>
            </div>
            <ol className="mt-3 mb-5 space-y-1">
              {kontributor.map((k, i) => (
                <li key={k.username}>
                  <Link
                    href={`/profil/${k.username}`}
                    className="flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-[#f3f8fd]"
                  >
                    <span className="w-5 text-center text-sm font-bold text-muted">
                      {i + 1}
                    </span>
                    <Avatar nama={k.nama} warna={k.warna} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {k.nama}
                      </span>
                      <span className="block text-xs text-muted">
                        {k.stat.jumlah} catatan · {formatAngka(k.stat.disukai)} suka
                      </span>
                    </span>
                    <ArrowRight aria-hidden className="text-muted" />
                  </Link>
                </li>
              ))}
            </ol>
            <Link
              href="/kirim"
              className="mt-auto flex h-11 items-center justify-center gap-2 rounded-full bg-[#eaf5fe] text-sm font-semibold text-sky-deep transition-colors hover:bg-[#dcefff]"
            >
              <NotePencil weight="bold" aria-hidden /> Jadi kontributor
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Cara kerja ---------------- */

function SeksiCaraKerja() {
  const langkah = [
    {
      Icon: MagnifyingGlass,
      judul: "Pilih mata kuliah",
      teks: "Buka rak mata kuliahmu, lalu saring catatan per pertemuan atau kata kunci.",
      warna: "blue" as const,
    },
    {
      Icon: UserCircle,
      judul: "Cek penulisnya",
      teks: "Setiap catatan menampilkan profil pengirim: prodi, angkatan, dan catatan lainnya.",
      warna: "rose" as const,
    },
    {
      Icon: NotePencil,
      judul: "Kirim catatanmu",
      teks: "Unggah ringkasanmu. Kurator meninjau sebelum diberi tanda terverifikasi.",
      warna: "amber" as const,
    },
  ];
  return (
    <section id="cara-kerja" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <JudulSeksi
          pil="Cara kerja"
          warna="rose"
          judul="Tiga langkah, tanpa ribet"
          sub="Tidak perlu grup chat berisi ratusan foto papan tulis lagi."
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {langkah.map(({ Icon, judul, teks, warna }, i) => (
            <li
              key={judul}
              className="rounded-[24px] bg-white p-2 ring-1 ring-line"
            >
              <div
                className="relative flex h-28 items-end overflow-hidden rounded-[18px] p-4 text-white"
                style={{ background: gradienPastel(warna) }}
              >
                <PastelDecor warna={warna} varian={i} />
                <span className="relative grid size-11 place-items-center rounded-2xl bg-white/25 ring-1 ring-white/50">
                  <Icon size={22} weight="bold" aria-hidden />
                </span>
                <span className="absolute right-5 bottom-2 text-4xl font-extrabold text-white/80">
                  {i + 1}
                </span>
              </div>
              <div className="px-3 pt-4 pb-3">
                <h3 className="text-lg font-bold">{judul}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{teks}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Ajakan: pita biru seperti bawah hero ---------------- */

function SeksiAjakan() {
  return (
    <section className="px-3 pb-16 sm:px-5">
      <div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] px-8 py-14 text-center text-white sm:px-12"
        style={{
          background:
            "radial-gradient(80% 90% at 90% 100%, #5ad8f6 0%, transparent 60%), radial-gradient(60% 70% at 0% 0%, #22b4f4 0%, transparent 60%), linear-gradient(160deg, #0d8bec 0%, #1aa6f2 50%, #36c6f2 100%)",
        }}
      >
        <Sparkle className="absolute top-8 left-[10%] size-10 opacity-70" />
        <Sparkle className="absolute right-[12%] bottom-10 size-14 opacity-60" />
        <Sparkle className="absolute top-12 right-[22%] size-5 opacity-80" />
        <div className="relative mx-auto max-w-xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Catatanmu rapi?{" "}
            <span className="font-brush font-normal">Bagikan!</span>
          </h2>
          <p className="mt-3 text-white/85">
            Satu catatan bisa menyelamatkan teman yang izin sakit minggu lalu.
          </p>
          <Link
            href="/kirim"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-[#eef7ff]"
          >
            Kirim catatan <ArrowUpRight weight="bold" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
