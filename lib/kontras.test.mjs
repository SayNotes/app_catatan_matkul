import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PALET } from "./warna.ts";

/** Rasio kontras WCAG 2 (NF-09) dari token warna di app/globals.css. */
const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const token = (nama) => {
  const m = css.match(new RegExp(`--color-${nama}:\\s*(#[0-9a-f]{6});`, "i"));
  assert.ok(m, `token --color-${nama} tidak ada`);
  return m[1];
};
const terang = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const rasio = (a, b) => {
  const [t, g] = [terang(a), terang(b)].sort((x, y) => y - x);
  return (t + 0.05) / (g + 0.05);
};
const minimal = (depan, belakang, batas) =>
  assert.ok(rasio(depan, belakang) >= batas, `${depan} di ${belakang} hanya ${rasio(depan, belakang).toFixed(2)}:1`);

// chip = latar form di panel admin
const LATAR = () => ["#ffffff", token("chip"), token("canvas"), token("lembar")];

test("teks ink, ink-soft, dan muted minimal 4,5:1 di latar terang", () => {
  for (const teks of ["ink", "ink-soft", "muted"]) {
    for (const latar of LATAR()) minimal(token(teks), latar, 4.5);
  }
});

test("teks bahaya minimal 4,5:1 di latar terang", () => {
  for (const latar of [...LATAR(), token("danger-soft")]) minimal(token("danger"), latar, 4.5);
});

test("batas isian form minimal 3:1", () => {
  for (const latar of LATAR()) minimal(token("isian"), latar, 3);
});

/** Warna `depan` seburam `kadar` di atas `belakang`. */
const campur = (depan, belakang, kadar) =>
  "#" +
  [1, 3, 5]
    .map((i) => {
      const [d, b] = [depan, belakang].map((h) => parseInt(h.slice(i, i + 2), 16));
      return Math.round(d * kadar + b * (1 - kadar)).toString(16).padStart(2, "0");
    })
    .join("");

test("teks poster terbaca di keempat gaya warnanya", () => {
  for (const p of Object.values(PALET)) {
    minimal(p.pekat, p.light, 4.5);
    minimal(p.pekat, token("kertas"), 4.5);
    minimal(token("kertas"), p.pekat, 4.5);
    minimal(token("kertas"), p.dark, 4.5); // nomor pertemuan di kartu catatan
  }
});

test("teks di latar malam dan tombol lampu minimal 4,5:1", () => {
  const malam = token("malam");
  minimal(campur(token("kertas-soft"), malam, 0.8), malam, 4.5);
  minimal(campur(token("kertas"), malam, 0.55), malam, 4.5); // langkah yang tidak aktif di "Cara kerja"
  for (const latar of [token("lampu"), token("kertas")]) minimal(malam, latar, 4.5);
  minimal(token("lampu"), malam, 4.5);
  // pembatas map di panel admin
  for (const teks of ["kertas-soft", "lampu"]) minimal(token(teks), token("malam-2"), 4.5);
});

test("warna gelap tiap palet terbaca: di latar lembutnya, dan sebagai latar teks putih", () => {
  for (const p of Object.values(PALET)) {
    minimal(p.dark, p.soft, 4.5);
    minimal("#ffffff", p.dark, 4.5);
  }
});
