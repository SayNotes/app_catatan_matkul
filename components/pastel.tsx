import { palet, type Warna } from "@/lib/warna";

/** Bahasa visual hero: gradien pastel, gumpalan lembut, sparkle, dan grain. */

export function Sparkle({
  className = "",
  color = "#fff",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0 Z"
        fill={color}
      />
    </svg>
  );
}

export function gradienPastel(w: Warna, kuat = false) {
  const p = palet(w);
  return kuat
    ? `linear-gradient(160deg, ${p.base} 0%, ${p.base} 40%, ${p.light} 135%)`
    : `linear-gradient(160deg, ${p.base} 0%, ${p.light} 100%)`;
}

/** Lapisan dekorasi untuk dipasang di dalam elemen `relative overflow-hidden`. */
export function PastelDecor({
  warna,
  varian = 0,
  sparkle = true,
}: {
  warna: Warna;
  varian?: number;
  /** matikan bila kartu penuh teks, supaya sparkle tidak menimpa tulisan */
  sparkle?: boolean;
}) {
  const p = palet(warna);
  const v = varian % 3;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {v === 0 && (
        <>
          <span
            className="absolute -top-16 -right-12 size-52 rounded-full opacity-60"
            style={{ background: p.light }}
          />
          <span
            className="absolute -bottom-20 -left-14 size-48 rounded-[45%] opacity-40"
            style={{ background: p.dark }}
          />
          {sparkle && <Sparkle className="absolute top-[38%] right-6 size-12 opacity-70" />}
          {sparkle && <Sparkle className="absolute top-[30%] right-20 size-5 opacity-60" />}
        </>
      )}
      {v === 1 && (
        <>
          <span
            className="absolute -top-10 -right-16 h-56 w-40 rotate-12 rounded-[48%] opacity-70"
            style={{ background: p.light }}
          />
          <span
            className="absolute -bottom-24 left-10 size-48 rounded-full opacity-35"
            style={{ background: p.dark }}
          />
          {sparkle && <Sparkle className="absolute top-[42%] right-8 size-9 opacity-80" />}
        </>
      )}
      {v === 2 && (
        <>
          <span
            className="absolute -top-12 -right-10 size-56 rounded-[42%] opacity-55"
            style={{ background: p.light }}
          />
          <span
            className="absolute -bottom-20 -left-8 h-44 w-64 rounded-[50%] opacity-40"
            style={{ background: p.dark }}
          />
          {sparkle && <Sparkle className="absolute top-[34%] right-16 size-6" color={p.dark} />}
          {sparkle && <Sparkle className="absolute top-[46%] right-5 size-10 opacity-75" />}
        </>
      )}
      <div className="grain absolute inset-0 opacity-40" />
    </div>
  );
}

/** Pil judul kecil seperti badge di hero. */
export function Pil({
  children,
  warna = "blue",
}: {
  children: React.ReactNode;
  warna?: Warna;
}) {
  const p = palet(warna);
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium"
      style={{ background: p.soft, color: p.dark }}
    >
      <span className="size-1.5 rounded-full" style={{ background: p.base }} />
      {children}
    </span>
  );
}

/** Cincin spiral putih, seperti pengikat buku di hero. */
export function CincinAtas({ jumlah = 7 }: { jumlah?: number }) {
  return (
    <div
      aria-hidden
      className="absolute inset-x-7 top-0 z-10 flex justify-between"
    >
      {Array.from({ length: jumlah }).map((_, i) => (
        <span
          key={i}
          className="block h-[24px] w-[11px] rounded-full bg-white shadow-[inset_-2px_0_0_rgba(0,0,0,.08),0_1px_3px_rgba(0,0,0,.15)]"
        />
      ))}
    </div>
  );
}
