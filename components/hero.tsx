import Link from "next/link";
import {
  BookOpenText,
  CalendarCheck,
  ChatsCircle,
  Check,
  CheckSquareOffset,
  Laptop,
  Lightbulb,
  NotePencil,
  Play,
  Microphone,
} from "@phosphor-icons/react/dist/ssr";
import { ringkasanSitus, formatAngka } from "@/lib/data";
import { Avatar } from "./avatar";
import { Sparkle } from "./pastel";

function Rings() {
  return (
    <div
      aria-hidden
      className="absolute top-3 bottom-3 -left-[18px] z-10 hidden flex-col justify-around md:flex"
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className="block h-[11px] w-[26px] rounded-full bg-white shadow-[inset_0_-2px_0_rgba(0,0,0,.08),0_1px_2px_rgba(0,0,0,.12)]"
        />
      ))}
    </div>
  );
}

function Bar({ w, className = "" }: { w: string; className?: string }) {
  return (
    <span
      className={`block h-[7px] rounded-full bg-white/85 ${className}`}
      style={{ width: w }}
    />
  );
}

function HeroCard({
  title,
  background,
  children,
  rings = false,
  blobs,
}: {
  title: [string, string];
  background: string;
  children: React.ReactNode;
  rings?: boolean;
  blobs: React.ReactNode;
}) {
  return (
    <div className="relative h-[250px] sm:h-[262px]">
      {rings && <Rings />}
      <div
        className="relative h-full overflow-hidden rounded-[22px] p-5 text-white"
        style={{ background }}
      >
        {blobs}
        <div className="grain pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative">
          <h3 className="text-[22px] leading-[1.15] font-bold tracking-tight drop-shadow-[0_1px_0_rgba(0,0,0,.05)]">
            {title[0]}
            <br />
            {title[1]}
          </h3>
          <div className="mt-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

const IKON_MELAYANG = [
  { Icon: NotePencil, cls: "left-[14%] top-[6%] text-[#f19aa8]", r: "-12deg", d: "0s" },
  { Icon: Laptop, cls: "left-[6%] top-[30%] text-[#86a8e6]", r: "-8deg", d: "1.2s" },
  { Icon: BookOpenText, cls: "left-[20%] top-[46%] text-[#66c9a1]", r: "10deg", d: ".6s" },
  { Icon: Microphone, cls: "left-[4%] top-[58%] text-[#b3c3f3]", r: "-14deg", d: "2s" },
  { Icon: CalendarCheck, cls: "right-[20%] top-[8%] text-[#c59af0]", r: "8deg", d: ".3s" },
  { Icon: CheckSquareOffset, cls: "right-[8%] top-[30%] text-[#66c9a1]", r: "12deg", d: "1.6s" },
  { Icon: ChatsCircle, cls: "right-[6%] top-[58%] text-[#b292ee]", r: "-6deg", d: ".9s" },
  { Icon: Lightbulb, cls: "right-[22%] top-[66%] text-[#f5b36b]", r: "16deg", d: "2.4s" },
];

export function Hero() {
  const s = ringkasanSitus();
  const statistik = [
    { n: String(s.catatan), l: "catatan dibagikan" },
    { n: String(s.matkul), l: "mata kuliah" },
    { n: String(s.kontributor), l: "kontributor aktif" },
    { n: formatAngka(s.dibaca), l: "kali dibaca" },
  ];

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 60% at 85% 100%, #5ad8f6 0%, transparent 60%), radial-gradient(90% 50% at 0% 80%, #22b4f4 0%, transparent 60%), linear-gradient(160deg, #0d8bec 0%, #1aa6f2 50%, #36c6f2 100%)",
      }}
    >
      {/* sisi atas tetap putih menyatu dengan navbar */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[58%] rounded-b-[60%_90px] bg-white"
      />

      <div className="relative mx-2.5 sm:mx-4 lg:mx-6">
        <div className="page-cut relative rounded-b-[40px] bg-white pb-14 md:pb-20">
          {/* ikon melayang */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
            {IKON_MELAYANG.map(({ Icon, cls, r, d }, i) => (
              <span
                key={i}
                className={`absolute animate-float opacity-70 ${cls}`}
                style={{ ["--r" as string]: r, animationDelay: d }}
              >
                <Icon size={30} weight="duotone" />
              </span>
            ))}
          </div>

          <div className="relative mx-auto max-w-5xl px-4 pt-10 text-center sm:pt-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fde3e6] px-3.5 py-1.5 text-xs font-medium text-[#df5b6d]">
              <span className="size-1.5 rounded-full bg-[#ef7f8f]" />
              Catatan kuliah terpusat untuk satu angkatan
            </span>

            <h1 className="mx-auto mt-6 max-w-3xl text-[34px] leading-[1.15] font-extrabold tracking-tight text-ink sm:text-5xl sm:leading-[1.12] lg:text-[54px]">
              Satu Tempat untuk Semua
              <br />
              Catatan Kuliah{" "}
              <span className="relative ml-2 inline-block px-3 align-baseline whitespace-nowrap sm:ml-3">
                <svg
                  viewBox="0 0 300 84"
                  preserveAspectRatio="none"
                  className="absolute -inset-x-2 -top-1 -bottom-2 -z-0 h-[calc(100%+12px)] w-[calc(100%+16px)] -rotate-2"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="kuas" x1="0" x2="1">
                      <stop offset="0" stopColor="#1689ee" />
                      <stop offset=".7" stopColor="#2aa6f5" />
                      <stop offset="1" stopColor="#7fd0fb" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M8 20 C44 8 122 6 202 8 C242 9 270 4 290 12 C284 22 298 30 286 38 C296 44 284 52 294 58 C268 66 236 72 186 74 C128 77 62 78 16 72 C4 64 12 52 3 42 C10 36 0 28 8 20 Z"
                    fill="url(#kuas)"
                  />
                  <path d="M282 14 L299 13 L296 18 Z M288 46 L300 46 L292 50 Z M276 64 L297 62 L284 67 Z" fill="#8fd6fb" />
                  <path
                    d="M20 30 C90 26 170 24 260 26 M24 52 C100 50 180 48 270 50"
                    stroke="#fff"
                    strokeOpacity=".18"
                    strokeWidth="3"
                    fill="none"
                  />
                </svg>
                <span className="relative font-brush font-normal text-white">
                  Per Matkul
                </span>
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-ink-soft">
              Catatan dari teman sekelas, dirapikan per mata kuliah dan per
              pertemuan. Cari materi, cek siapa penulisnya, lalu bagikan
              catatanmu sendiri.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/matkul"
                className="inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                Jelajahi Mata Kuliah
              </Link>
              <Link
                href="#cara-kerja"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#dedfe3] px-5 text-sm font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink"
              >
                <Play weight="fill" aria-hidden /> Lihat Cara Kerja
              </Link>
            </div>
          </div>

          {/* tiga kartu "buku spiral" */}
          <div className="relative mx-auto mt-12 grid max-w-5xl gap-3 px-4 sm:px-6 md:mt-16 md:grid-cols-3 md:gap-2.5">
            <HeroCard
              title={["Catatan", "Terbaru"]}
              background="linear-gradient(160deg,#df8796 0%,#eba5b0 55%,#f1c0c7 100%)"
              blobs={
                <>
                  <span className="absolute -top-16 -right-10 size-56 rounded-full bg-[#f4c3ca]/70 blur-[2px]" />
                  <span className="absolute -bottom-20 -left-16 size-56 rounded-[45%] bg-[#d97586]/60" />
                  <Sparkle className="absolute top-8 right-6 size-20 opacity-60" />
                  <Sparkle className="absolute right-20 bottom-10 size-10 opacity-50" />
                  <Sparkle className="absolute bottom-6 left-6 size-9" color="#d66c80" />
                </>
              }
            >
              <div className="flex items-center gap-3">
                <Avatar nama="Nadia Putri" warna="rose" size="md" className="ring-2 ring-white/80" />
                <div className="flex-1 space-y-1.5">
                  <Bar w="90%" />
                  <Bar w="70%" />
                </div>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm font-semibold">
                <li className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-white" /> Pohon AVL
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-white" /> Normalisasi 3NF
                </li>
              </ul>
              <div className="mt-4 space-y-1.5">
                <Bar w="92%" />
                <Bar w="64%" />
              </div>
            </HeroCard>

            <HeroCard
              rings
              title={["Progres", "Pertemuan"]}
              background="linear-gradient(160deg,#f4bb35 0%,#f7c954 55%,#fad672 100%)"
              blobs={
                <>
                  <span className="absolute -top-10 -right-20 h-64 w-48 rotate-12 rounded-[48%] bg-[#fbd87a]/80" />
                  <span className="absolute -bottom-24 left-8 size-52 rounded-full bg-[#f1ae22]/50" />
                </>
              }
            >
              <ul className="space-y-3">
                {[
                  { w: "78%", done: true },
                  { w: "56%", done: true },
                  { w: "70%", done: false },
                  { w: "44%", done: false },
                ].map((row, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span
                      className={`grid size-5 shrink-0 place-items-center rounded-full ${
                        row.done ? "bg-[#e79a12]" : "bg-[#f0a91c]/80"
                      }`}
                    >
                      {row.done && <Check size={11} weight="bold" />}
                    </span>
                    <Bar w={row.w} className="bg-white/80" />
                  </li>
                ))}
              </ul>
            </HeroCard>

            <HeroCard
              rings
              title={["Diskusi", "Kelas"]}
              background="linear-gradient(160deg,#5b8bd0 0%,#77a0da 50%,#9cbae6 100%)"
              blobs={
                <>
                  <span className="absolute -top-12 -right-12 size-60 rounded-[42%] bg-[#a9c4ec]/60" />
                  <span className="absolute -bottom-24 -left-10 h-56 w-72 rounded-[50%] bg-[#4f7fc6]/50" />
                  <Sparkle className="absolute top-[46%] left-[38%] size-10" color="#4a74b9" />
                  <Sparkle className="absolute right-4 bottom-4 size-14 opacity-70" />
                </>
              }
            >
              <div className="space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <Avatar nama="Bima Aditya" warna="blue" size="xs" className="ring-2 ring-white" />
                  <div className="flex-1 space-y-1">
                    <Bar w="75%" />
                    <Bar w="50%" />
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2.5">
                  <div className="flex flex-1 flex-col items-end space-y-1">
                    <Bar w="62%" />
                    <Bar w="40%" />
                  </div>
                  <Avatar nama="Salsabila Azzahra" warna="amber" size="xs" className="ring-2 ring-white" />
                </div>
                <div className="flex items-center gap-2.5">
                  <Avatar nama="Rizky Pratama" warna="teal" size="xs" className="ring-2 ring-white" />
                  <div className="flex-1 space-y-1">
                    <Bar w="80%" />
                    <Bar w="56%" />
                  </div>
                </div>
              </div>
            </HeroCard>
          </div>
        </div>

        {/* sudut kertas tergulung */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 bottom-0 hidden size-[124px] md:block"
          style={{ filter: "drop-shadow(-8px 10px 12px rgba(4,60,110,.28))" }}
        >
          <div className="page-flap size-full rounded-tl-[6px]" />
        </div>
      </div>

      {/* pita biru: statistik */}
      <div className="relative mx-auto max-w-5xl px-5 pt-12 pb-14 text-center text-white">
        <p className="text-xs font-semibold tracking-[0.2em] text-white/85">
          SUDAH TERKUMPUL DI CATATKU
        </p>
        <dl className="mt-7 grid grid-cols-2 gap-y-6 sm:grid-cols-4">
          {statistik.map((x) => (
            <div key={x.l}>
              <dt className="sr-only">{x.l}</dt>
              <dd className="text-3xl font-extrabold tracking-tight sm:text-4xl">{x.n}</dd>
              <dd className="mt-1 text-sm text-white/80">{x.l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
