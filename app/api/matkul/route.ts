import { asc, eq } from "drizzle-orm";
import type { NextRequest } from "next/server";
import { bacaBody, FK, konflik, UNIK } from "@/lib/api";
import { wajibAdmin } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { SKEMA, slugify } from "@/lib/validasi";

const m = schema.mataKuliah;

/** ?semester=3 untuk menyaring per semester. */
export async function GET(req: NextRequest) {
  const sem = Number(req.nextUrl.searchParams.get("semester"));
  const rows = await (await db())
    .select()
    .from(m)
    .where(Number.isInteger(sem) && sem > 0 ? eq(m.semester, sem) : undefined)
    .orderBy(asc(m.semester), asc(m.kode));
  return Response.json(rows);
}

export async function POST(req: Request) {
  const admin = await wajibAdmin();
  if (admin instanceof Response) return admin;
  const d = await bacaBody(req, SKEMA.matkul);
  if (d instanceof Response) return d;
  try {
    const [row] = await (await db())
      .insert(m)
      .values({ ...d, slug: slugify(d.nama) || d.kode.toLowerCase() })
      .returning();
    return Response.json(row, { status: 201 });
  } catch (e) {
    return konflik(e, {
      [UNIK]: "Kode atau nama mata kuliah sudah dipakai.",
      [FK]: `Semester ${d.semester} belum ada. Tambahkan dulu.`,
    });
  }
}
