import { useSyncExternalStore } from "react";
import { musikSedangNyala } from "./musik";

/**
 * Suara suasana (hujan, ombak, orang ngobrol, alam) + efek kecil.
 * Tiap suara = rekaman pendek yang di-loop tanpa jeda lewat Web Audio,
 * baru diunduh saat pertama kali dinyalakan. Volume tiap suara disimpan di browser.
 * Efek (sfx) hanya bunyi kalau hujan sedang nyala, seperti di paulfey.me.
 */

export type Ambien = "hujan" | "ombak" | "ramai" | "alam";

export const DAFTAR_AMBIEN: { id: Ambien; judul: string }[] = [
  { id: "hujan", judul: "Hujan" },
  { id: "ombak", judul: "Ombak" },
  { id: "ramai", judul: "Orang ngobrol" },
  { id: "alam", judul: "Suara alam" },
];

type Saluran = { nyala: boolean; volume: number };
type Status = Record<Ambien, Saluran>;

const AWAL: Status = {
  hujan: { nyala: false, volume: 0.6 },
  ombak: { nyala: false, volume: 0.6 },
  ramai: { nyala: false, volume: 0.5 },
  alam: { nyala: false, volume: 0.6 },
};
let status: Status = AWAL;
const pendengar = new Set<() => void>();
const kunci = (id: Ambien) => `catatku-volume-${id}`;

if (typeof window !== "undefined") {
  const s = { ...AWAL };
  for (const { id } of DAFTAR_AMBIEN) {
    const v = Number(localStorage.getItem(kunci(id)) ?? NaN);
    if (Number.isFinite(v)) s[id] = { ...s[id], volume: Math.min(1, Math.max(0, v)) };
  }
  status = s;
}

function ubah(id: Ambien, s: Partial<Saluran>) {
  status = { ...status, [id]: { ...status[id], ...s } };
  pendengar.forEach((f) => f());
}

let ctx: AudioContext | null = null;
const gain = new Map<Ambien, GainNode>();
const sumber = new Map<Ambien, AudioBufferSourceNode>();
const buffer = new Map<Ambien, Promise<AudioBuffer>>();
const jedaStop = new Map<Ambien, ReturnType<typeof setTimeout>>();

function konteks() {
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** kurva kuadrat supaya geseran volume terasa rata di telinga */
const target = (id: Ambien) => (status[id].nyala ? status[id].volume ** 2 : 0);

function muat(id: Ambien) {
  let p = buffer.get(id);
  if (!p) {
    const c = konteks();
    p = fetch(`/suara/${id}.m4a`)
      .then((r) => r.arrayBuffer())
      .then((b) => c.decodeAudioData(b));
    p.catch(() => buffer.delete(id));
    buffer.set(id, p);
  }
  return p;
}

async function mulai(id: Ambien) {
  const c = konteks();
  let g = gain.get(id);
  if (!g) {
    g = c.createGain();
    g.gain.value = 0;
    g.connect(c.destination);
    gain.set(id, g);
  }
  clearTimeout(jedaStop.get(id));
  if (!sumber.has(id)) {
    const buf = await muat(id);
    if (!status[id].nyala || sumber.has(id)) return;
    const s = c.createBufferSource();
    s.buffer = buf;
    s.loop = true;
    s.connect(g);
    s.start();
    sumber.set(id, s);
  }
  g.gain.cancelScheduledValues(c.currentTime);
  g.gain.setTargetAtTime(target(id), c.currentTime, 0.5);
}

function berhenti(id: Ambien) {
  const g = gain.get(id);
  if (!ctx || !g) return;
  g.gain.cancelScheduledValues(ctx.currentTime);
  g.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
  // setelah suara habis memudar, hentikan sumbernya supaya hemat CPU
  jedaStop.set(
    id,
    setTimeout(() => {
      sumber.get(id)?.stop();
      sumber.delete(id);
    }, 2000),
  );
}

export function toggleAmbien(id: Ambien) {
  const nyala = !status[id].nyala;
  ubah(id, { nyala });
  if (nyala) void mulai(id).catch(() => ubah(id, { nyala: false }));
  else berhenti(id);
}

export function aturVolumeAmbien(id: Ambien, v: number) {
  const volume = Math.min(1, Math.max(0, v));
  localStorage.setItem(kunci(id), String(volume));
  ubah(id, { volume });
  const g = gain.get(id);
  if (ctx && g) {
    g.gain.cancelScheduledValues(ctx.currentTime);
    g.gain.setTargetAtTime(target(id), ctx.currentTime, 0.08);
  }
}

/**
 * "flick" = sampul terangkat, "slide" = kertas ditarik keluar dari buku, "klik" = saklar lampu.
 * Hanya berbunyi kalau ada suara yang sedang nyala (musik atau suasana).
 */
export function sfx(jenis: "flick" | "slide" | "klik") {
  const adaSuara = musikSedangNyala() || DAFTAR_AMBIEN.some(({ id }) => status[id].nyala);
  if (!adaSuara) return;
  const c = konteks();
  const t = c.currentTime;
  const dur = jenis === "flick" ? 0.09 : jenis === "klik" ? 0.035 : 0.32;
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.Q.value = jenis === "slide" ? 0.8 : 1.2;
  f.frequency.setValueAtTime(jenis === "flick" ? 3200 : jenis === "klik" ? 2300 : 900, t);
  if (jenis === "slide") f.frequency.exponentialRampToValueAtTime(2600, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  const puncak = jenis === "flick" ? 0.3 : jenis === "klik" ? 0.4 : 0.2;
  g.gain.exponentialRampToValueAtTime(puncak, t + (jenis === "klik" ? 0.002 : 0.012));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + dur + 0.02);
}

function subscribe(f: () => void) {
  pendengar.add(f);
  return () => {
    pendengar.delete(f);
  };
}

/** Status semua suara suasana (nyala + volume). */
export function useAmbien() {
  return useSyncExternalStore(
    subscribe,
    () => status,
    () => AWAL,
  );
}
