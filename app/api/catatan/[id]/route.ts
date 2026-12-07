import { eq } from "drizzle-orm";
import { bacaBody, tidakAda } from "@/lib/api";
import { penggunaSaatIni, wajibAdmin, wajibLogin } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { SKEMA } from "@/lib/validasi";

const c = schema.catatan;

/** Isi lengkap. Yang belum terverifikasi hanya untuk admin dan penulisnya. */
export async function GET(_req: Request, ctx: RouteContext<"/api/catatan/[id]">) {
  const [row] = await (await db()).select().from(c).where(eq(c.id, (await ctx.params).id));
  if (!row) return tidakAda();
  if (row.status !== "Terverifikasi") {
    const u = await penggunaSaatIni();
    if (u?.peran !== "admin" && u?.id !== row.penulis) return tidakAda();
  }
  return Response.json(row);
}

/** Moderasi: admin mengubah status (Ditinjau / Terverifikasi / Ditolak). */
export async function PATCH(req: Request, ctx: RouteContext<"/api/catatan/[id]">) {
  const admin = await wajibAdmin();
  if (admin instanceof Response) return admin;
  const d = await bacaBody(req, SKEMA.moderasiCatatan);
  if (d instanceof Response) return d;
  const [row] = await (await db())
    .update(c)
    .set(d)
    .where(eq(c.id, (await ctx.params).id))
    .returning({ id: c.id, status: c.status });
  return row ? Response.json(row) : tidakAda();
}

/** Admin atau penulisnya sendiri. Laporan terkait ikut terhapus (cascade). */
export async function DELETE(_req: Request, ctx: RouteContext<"/api/catatan/[id]">) {
  const u = await wajibLogin();
  if (u instanceof Response) return u;
  const conn = await db();
  const id = (await ctx.params).id;
  const [row] = await conn.select({ penulis: c.penulis }).from(c).where(eq(c.id, id));
  if (!row) return tidakAda();
  if (u.peran !== "admin" && row.penulis !== u.id) {
    return Response.json({ pesan: "Bukan catatanmu." }, { status: 403 });
  }
  await conn.delete(c).where(eq(c.id, id));
  return new Response(null, { status: 204 });
}
