import { palet, type Warna } from "@/lib/warna";

/**
 * Pola geometris bergaya "potongan kayu" (gambar 3): susunan kotak 3x2
 * berisi seperempat lingkaran, lingkaran, setengah lingkaran, dan kotak,
 * dengan garis-garis lengkung tipis di dalamnya.
 */

type Bentuk =
  | "q-tl"
  | "q-tr"
  | "q-br"
  | "q-bl"
  | "circle"
  | "half"
  | "square"
  | "ring";

const SEMUA: Bentuk[] = [
  "q-tl",
  "circle",
  "q-br",
  "half",
  "square",
  "q-tr",
  "ring",
  "q-bl",
];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const S = 40;

function titik(cx: number, cy: number, r: number, derajat: number) {
  const a = (derajat * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)].map((v) =>
    Number(v.toFixed(2)),
  );
}

function busur(cx: number, cy: number, r: number, a0: number, span = 90) {
  const [x1, y1] = titik(cx, cy, r, a0);
  const [x2, y2] = titik(cx, cy, r, a0 + span);
  return `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`;
}

function Sel({
  x,
  y,
  bentuk,
  isi,
  garis,
}: {
  x: number;
  y: number;
  bentuk: Bentuk;
  isi: string;
  garis: string;
}) {
  const arcs = [10, 18, 26, 34];
  if (bentuk.startsWith("q-")) {
    const pos = {
      "q-tl": { cx: x, cy: y, a0: 0 },
      "q-tr": { cx: x + S, cy: y, a0: 90 },
      "q-br": { cx: x + S, cy: y + S, a0: 180 },
      "q-bl": { cx: x, cy: y + S, a0: 270 },
    }[bentuk as "q-tl"];
    const [x1, y1] = titik(pos.cx, pos.cy, S, pos.a0);
    const [x2, y2] = titik(pos.cx, pos.cy, S, pos.a0 + 90);
    return (
      <g>
        <path
          d={`M${pos.cx} ${pos.cy} L${x1} ${y1} A${S} ${S} 0 0 1 ${x2} ${y2} Z`}
          fill={isi}
        />
        {arcs.map((r) => (
          <path
            key={r}
            d={busur(pos.cx, pos.cy, r, pos.a0)}
            stroke={garis}
            strokeWidth="1.6"
            fill="none"
          />
        ))}
      </g>
    );
  }
  if (bentuk === "circle" || bentuk === "ring") {
    const cx = x + S / 2;
    const cy = y + S / 2;
    return (
      <g>
        <circle cx={cx} cy={cy} r={S / 2} fill={isi} />
        {(bentuk === "ring" ? [5, 10, 15] : [8, 14]).map((r) => (
          <circle
            key={r}
            cx={cx}
            cy={cy}
            r={r}
            stroke={garis}
            strokeWidth="1.6"
            fill="none"
          />
        ))}
      </g>
    );
  }
  if (bentuk === "half") {
    const cx = x + S / 2;
    const cy = y + S;
    return (
      <g>
        <path
          d={`M${x} ${cy} A${S / 2} ${S / 2} 0 0 1 ${x + S} ${cy} Z`}
          fill={isi}
        />
        {[7, 13].map((r) => (
          <path
            key={r}
            d={busur(cx, cy, r, 180, 180)}
            stroke={garis}
            strokeWidth="1.6"
            fill="none"
          />
        ))}
      </g>
    );
  }
  // square
  return (
    <g>
      <rect x={x} y={y} width={S} height={S} fill={isi} />
      <circle cx={x + S / 2} cy={y + S / 2} r={S / 3.2} fill={garis} />
    </g>
  );
}

export function GeoArt({
  warna,
  seed,
  className = "",
  terang = false,
}: {
  warna: Warna;
  seed: string;
  className?: string;
  /** versi pucat untuk dipasang di atas latar berwarna */
  terang?: boolean;
}) {
  const p = palet(warna);
  const h = hash(seed);
  const isiList = terang
    ? ["rgba(255,255,255,.55)", "rgba(255,255,255,.35)", "rgba(255,255,255,.75)"]
    : [p.base, p.dark, p.light];
  const garis = terang ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.45)";

  // tata letak tangga: baris atas hanya 2 sel kanan
  const sel: { x: number; y: number }[] = [
    { x: S, y: 0 },
    { x: S * 2, y: 0 },
    { x: 0, y: S },
    { x: S, y: S },
    { x: S * 2, y: S },
  ];

  return (
    <svg
      viewBox={`0 0 ${S * 3} ${S * 2}`}
      className={className}
      aria-hidden
      shapeRendering="geometricPrecision"
    >
      {sel.map((c, i) => {
        const bentuk = SEMUA[(h >>> (i * 3)) % SEMUA.length];
        const isi = isiList[(h >>> (i * 2 + 1)) % isiList.length];
        return (
          <Sel key={i} x={c.x} y={c.y} bentuk={bentuk} isi={isi} garis={garis} />
        );
      })}
    </svg>
  );
}
