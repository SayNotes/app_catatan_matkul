import { useSyncExternalStore } from "react";

/**
 * Musik latar lofi (Super Lofi World, bebas dipakai non-profit dengan kredit).
 * 28 lagu di public/musik, diputar berurutan mulai dari lagu acak.
 * Satu pemutar untuk seluruh situs, jadi musik tetap jalan saat pindah halaman.
 */

export const JUMLAH_LAGU = 28;
const lagu = (i: number) => `/musik/lofi-${String(i + 1).padStart(2, "0")}.m4a`;

type Status = { nyala: boolean; volume: number; lagu: number };

const KUNCI_VOLUME = "catatku-volume-musik";
const AWAL: Status = { nyala: false, volume: 0.5, lagu: 0 };
let status: Status = AWAL;
let audio: HTMLAudioElement | null = null;
const pendengar = new Set<() => void>();

if (typeof window !== "undefined") {
  const v = Number(localStorage.getItem(KUNCI_VOLUME) ?? NaN);
  status = { ...status, volume: Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.5 };
}

function ubah(s: Partial<Status>) {
  status = { ...status, ...s };
  pendengar.forEach((f) => f());
}

/** kurva kuadrat: geseran slider terasa lebih rata di telinga */
const kekerasan = (v: number) => v * v;

function siapkan() {
  const a = new Audio();
  a.preload = "auto";
  a.volume = kekerasan(status.volume);
  const awal = Math.floor(Math.random() * JUMLAH_LAGU);
  a.src = lagu(awal);
  a.addEventListener("play", () => ubah({ nyala: true }));
  a.addEventListener("pause", () => ubah({ nyala: false }));
  a.addEventListener("ended", () => putar(status.lagu + 1));
  audio = a;
  ubah({ lagu: awal });
  return a;
}

function putar(i: number) {
  const a = audio ?? siapkan();
  const n = (i + JUMLAH_LAGU) % JUMLAH_LAGU;
  a.src = lagu(n);
  ubah({ lagu: n });
  void a.play().catch(() => ubah({ nyala: false }));
}

/** dipakai efek suara kecil: bunyi hanya kalau ada suara yang sedang diputar */
export function musikSedangNyala() {
  return status.nyala;
}

export function toggleMusik() {
  const a = audio ?? siapkan();
  if (a.paused) void a.play().catch(() => ubah({ nyala: false }));
  else a.pause();
}

export function laguBerikut() {
  putar(status.lagu + 1);
}

export function laguSebelum() {
  // lewat 3 detik pertama: ulang lagu ini dulu (seperti pemutar musik biasa)
  if (audio && !audio.paused && audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  putar(status.lagu - 1);
}

/** Volume musik 0..1, disimpan di browser. */
export function aturVolumeMusik(v: number) {
  const vol = Math.min(1, Math.max(0, v));
  if (audio) audio.volume = kekerasan(vol);
  localStorage.setItem(KUNCI_VOLUME, String(vol));
  ubah({ volume: vol });
}

function subscribe(f: () => void) {
  pendengar.add(f);
  return () => {
    pendengar.delete(f);
  };
}

export function useMusik() {
  const s = useSyncExternalStore(
    subscribe,
    () => status,
    () => AWAL,
  );
  return {
    ...s,
    toggle: toggleMusik,
    berikut: laguBerikut,
    sebelum: laguSebelum,
    aturVolume: aturVolumeMusik,
  };
}
