import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import { db, schema } from "./db";

const COOKIE = "sesi";
const UMUR_MS = 30 * 24 * 60 * 60 * 1000;
const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");

export type Sesi = { id: number; username: string; nama: string; peran: "mahasiswa" | "admin" };

/** Token acak di cookie httpOnly; di DB hanya disimpan hash-nya. */
export async function buatSesi(penggunaId: number) {
  const token = randomBytes(32).toString("base64url");
  await (await db()).insert(schema.sesi).values({
    tokenHash: hashToken(token),
    pengguna: penggunaId,
    kedaluwarsa: new Date(Date.now() + UMUR_MS),
  });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax", // juga penahan CSRF untuk POST/PATCH/DELETE lintas situs
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: UMUR_MS / 1000,
  });
}

export async function penggunaSaatIni(): Promise<Sesi | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const { pengguna: p, sesi: s } = schema;
  const [u] = await (await db())
    .select({ id: p.id, username: p.username, nama: p.nama, peran: p.peran })
    .from(s)
    .innerJoin(p, eq(p.id, s.pengguna))
    .where(and(eq(s.tokenHash, hashToken(token)), gt(s.kedaluwarsa, new Date())));
  return u ?? null;
}

export async function hapusSesi() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await (await db()).delete(schema.sesi).where(eq(schema.sesi.tokenHash, hashToken(token)));
  jar.delete(COOKIE);
}

/** Untuk route handler: kembalikan pengguna, atau Response 401/403 yang langsung di-return. */
export async function wajibLogin(): Promise<Sesi | Response> {
  return (await penggunaSaatIni()) ?? Response.json({ pesan: "Masuk dulu." }, { status: 401 });
}

export async function wajibAdmin(): Promise<Sesi | Response> {
  const u = await wajibLogin();
  if (u instanceof Response || u.peran === "admin") return u;
  return Response.json({ pesan: "Khusus admin." }, { status: 403 });
}

export function emailAdmin(email: string) {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .includes(email);
}
