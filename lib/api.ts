import { periksa, type Skema } from "./validasi";

/** Baca body JSON lalu validasi; kembalikan data atau Response 400. */
export async function bacaBody<S extends Skema>(req: Request, skema: S) {
  const r = periksa(skema, await req.json().catch(() => null));
  return r.ok ? r.data : Response.json({ pesan: "Data tidak valid.", galat: r.galat }, { status: 400 });
}

export async function bacaBodyParsial<S extends Skema>(req: Request, skema: S) {
  const r = periksa(skema, await req.json().catch(() => null), true);
  return r.ok ? r.data : Response.json({ pesan: "Data tidak valid.", galat: r.galat }, { status: 400 });
}

/** Ubah pelanggaran constraint Postgres jadi 409 yang bisa dibaca; selain itu lempar lagi. */
export function konflik(e: unknown, pesan: Record<string, string>) {
  const kode = (e as { cause?: { code?: string }; code?: string })?.cause?.code ?? (e as { code?: string })?.code;
  if (kode && pesan[kode]) return Response.json({ pesan: pesan[kode] }, { status: 409 });
  throw e;
}

export const UNIK = "23505";
export const FK = "23503";
export const DIPAKAI = "23001"; // ON DELETE RESTRICT

export const tidakAda = () => Response.json({ pesan: "Tidak ditemukan." }, { status: 404 });
