import { eq } from "drizzle-orm";
import { bacaBodyParsial, DIPAKAI, konflik, tidakAda } from "@/lib/api";
import { wajibAdmin } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { SKEMA } from "@/lib/validasi";

const s = schema.semester;

// nomor adalah primary key yang dirujuk mata kuliah, jadi hanya nama yang bisa diubah
export async function PATCH(req: Request, ctx: RouteContext<"/api/semester/[nomor]">) {
  const admin = await wajibAdmin();
  if (admin instanceof Response) return admin;
  const nomor = Number((await ctx.params).nomor);
  if (!Number.isInteger(nomor)) return tidakAda();
  const d = await bacaBodyParsial(req, { nama: SKEMA.semester.nama });
  if (d instanceof Response) return d;
  const [row] = await (await db()).update(s).set(d).where(eq(s.nomor, nomor)).returning();
  return row ? Response.json(row) : tidakAda();
}

export async function DELETE(_req: Request, ctx: RouteContext<"/api/semester/[nomor]">) {
  const admin = await wajibAdmin();
  if (admin instanceof Response) return admin;
  const nomor = Number((await ctx.params).nomor);
  if (!Number.isInteger(nomor)) return tidakAda();
  try {
    const [row] = await (await db()).delete(s).where(eq(s.nomor, nomor)).returning();
    return row ? new Response(null, { status: 204 }) : tidakAda();
  } catch (e) {
    return konflik(e, { [DIPAKAI]: "Masih ada mata kuliah di semester ini. Pindahkan atau hapus dulu." });
  }
}
