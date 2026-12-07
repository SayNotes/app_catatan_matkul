import { eq } from "drizzle-orm";
import { bacaBody, tidakAda } from "@/lib/api";
import { wajibAdmin } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { SKEMA } from "@/lib/validasi";

const l = schema.laporan;

/** Admin menandai laporan Selesai / Ditolak / Terbuka lagi. */
export async function PATCH(req: Request, ctx: RouteContext<"/api/laporan/[id]">) {
  const admin = await wajibAdmin();
  if (admin instanceof Response) return admin;
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return tidakAda();
  const d = await bacaBody(req, SKEMA.moderasiLaporan);
  if (d instanceof Response) return d;
  const [row] = await (await db()).update(l).set(d).where(eq(l.id, id)).returning({ id: l.id, status: l.status });
  return row ? Response.json(row) : tidakAda();
}
