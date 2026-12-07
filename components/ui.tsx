import { CheckCircle, Clock } from "@phosphor-icons/react/dist/ssr";
import type { Catatan, MataKuliah } from "@/lib/data";
import { palet, type Warna } from "@/lib/warna";
import { GeoArt } from "./geo-art";

/* Cincin progres (gambar 2, "Reading now") */
export function Ring({
  value,
  warna,
  size = 52,
  label,
}: {
  value: number;
  warna: Warna;
  size?: number;
  label?: string;
}) {
  const p = palet(warna);
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div
      className="relative grid shrink-0 place-items-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={label ?? `${value}%`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={p.soft}
          strokeWidth="4"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={p.base}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
        />
      </svg>
      <span className="absolute text-[11px] font-bold text-ink">{value}%</span>
    </div>
  );
}

export function StatusPill({ status }: { status: Catatan["status"] }) {
  const ok = status === "Terverifikasi";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        ok ? "bg-[#e2f5e9] text-[#24894f]" : "bg-[#fdf0dc] text-[#b5761a]"
      }`}
    >
      {ok ? <CheckCircle weight="fill" /> : <Clock weight="fill" />}
      {status}
    </span>
  );
}

/* Sampul catatan kecil, seperti sampul buku di "Bookshelf" */
export function SampulCatatan({
  catatan,
  matkul,
  className = "",
}: {
  catatan: Catatan;
  matkul: MataKuliah;
  className?: string;
}) {
  const p = palet(matkul.warna);
  return (
    <div
      className={`relative flex aspect-[3/4] w-24 flex-col overflow-hidden rounded-md bg-white shadow-[0_12px_24px_-10px_rgba(0,0,0,.35)] ${className}`}
      aria-hidden
    >
      <div className="h-2" style={{ background: p.base }} />
      <div className="flex flex-1 flex-col px-2 pt-2">
        <span
          className="text-[7px] font-bold tracking-wider"
          style={{ color: p.dark }}
        >
          {matkul.kode} · P{catatan.pertemuan}
        </span>
        <span className="mt-1 line-clamp-3 text-[9px] leading-tight font-bold text-ink">
          {catatan.judul}
        </span>
        <span className="mt-1.5 space-y-1">
          <span className="block h-[3px] w-full rounded bg-line" />
          <span className="block h-[3px] w-4/5 rounded bg-line" />
          <span className="block h-[3px] w-3/5 rounded bg-line" />
        </span>
      </div>
      <GeoArt
        warna={matkul.warna}
        seed={catatan.id}
        className="absolute -right-1 -bottom-1 w-14"
      />
    </div>
  );
}

/* Banner gelap dengan bentuk Bauhaus (gambar 2) */
export function BauhausBanner({ className = "" }: { className?: string }) {
  const R = "#e5483b";
  const Y = "#f6b928";
  const P = "#f38bb5";
  const C = "#fbf3e4";
  const s = 56;
  return (
    <svg
      viewBox={`0 0 ${s * 6} ${s * 2}`}
      className={className}
      aria-hidden
      preserveAspectRatio="xMaxYMid slice"
    >
      {/* kolom 0 */}
      <path d={`M${s} 0 A${s} ${s} 0 0 0 0 ${s} L${s} ${s} Z`} fill={P} />
      <path d={`M0 ${s} L${s} ${s} A${s} ${s} 0 0 1 0 ${s * 2} Z`} fill={Y} />
      {/* kolom 1 */}
      <rect x={s} y={0} width={s} height={s} fill={R} />
      <circle cx={s * 1.5} cy={s / 2} r={s / 2.6} fill="#1d1d1f" />
      <path
        d={`M${s} ${s * 2} A${s} ${s} 0 0 1 ${s * 2} ${s} L${s * 2} ${s * 2} Z`}
        fill={Y}
      />
      {/* kolom 2: titik-titik */}
      {Array.from({ length: 5 }).map((_, i) =>
        Array.from({ length: 5 }).map((__, j) => (
          <circle
            key={`${i}-${j}`}
            cx={s * 2 + 8 + i * 10}
            cy={8 + j * 10}
            r="1.6"
            fill={Y}
          />
        )),
      )}
      <path d={`M${s * 2} ${s} L${s * 3} ${s} L${s * 3} ${s * 2} Z`} fill={C} />
      {/* kolom 3 */}
      <path
        d={`M${s * 3} 0 L${s * 4} 0 L${s * 4} ${s} A${s} ${s} 0 0 1 ${s * 3} 0 Z`}
        fill={R}
      />
      <rect x={s * 3} y={s} width={s} height={s} fill={P} />
      <circle cx={s * 3.5} cy={s * 1.5} r={s / 2.6} fill="#1d1d1f" />
      {/* kolom 4 */}
      <path d={`M${s * 4} 0 L${s * 5} 0 L${s * 4} ${s} Z`} fill={C} />
      <path
        d={`M${s * 4} ${s * 2} A${s} ${s} 0 0 1 ${s * 5} ${s} L${s * 5} ${s * 2} Z`}
        fill={R}
      />
      {/* kolom 5 */}
      <path d={`M${s * 5} 0 A${s} ${s} 0 0 1 ${s * 6} ${s} L${s * 5} ${s} Z`} fill={C} />
      <rect x={s * 5} y={s} width={s} height={s} fill={Y} />
      <circle cx={s * 5.5} cy={s * 1.5} r={s / 3} fill={R} />
    </svg>
  );
}

export function SectionTitle({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <h2 className="text-xl font-bold tracking-tight text-ink">{title}</h2>
      {action}
    </div>
  );
}
