export type Warna = "teal" | "amber" | "rose" | "blue" | "violet" | "coral";

export interface Palet {
  base: string;
  light: string;
  dark: string;
  soft: string;
  glow: string;
}

export const PALET: Record<Warna, Palet> = {
  teal: {
    base: "#14a085",
    light: "#8fd9c8",
    dark: "#0b6f5c",
    soft: "#e3f5f0",
    glow: "rgba(20,160,133,.35)",
  },
  amber: {
    base: "#e9ac2c",
    light: "#f6d27c",
    dark: "#a9761a",
    soft: "#fdf3dc",
    glow: "rgba(233,172,44,.35)",
  },
  rose: {
    base: "#e2717f",
    light: "#f3b4bd",
    dark: "#b14457",
    soft: "#fce8eb",
    glow: "rgba(226,113,127,.35)",
  },
  blue: {
    base: "#4d86d9",
    light: "#a3c2f1",
    dark: "#2b58a6",
    soft: "#e7effc",
    glow: "rgba(77,134,217,.35)",
  },
  violet: {
    base: "#8c5ad6",
    light: "#c7a9f1",
    dark: "#5c33a1",
    soft: "#f1e9fc",
    glow: "rgba(140,90,214,.35)",
  },
  coral: {
    base: "#e4513d",
    light: "#f39f90",
    dark: "#a6321f",
    soft: "#fde9e5",
    glow: "rgba(228,81,61,.35)",
  },
};

export function palet(w: Warna): Palet {
  return PALET[w];
}
