import { asc, count, eq } from "drizzle-orm";
import { connection } from "next/server";
import { bacaBody, konflik, UNIK } from "@/lib/api";
import { wajibAdmin } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { SKEMA } from "@/lib/validasi";

const { semester: s, mataKuliah: m } = schema;

export async function GET() {
  await connection(); // data DB, jangan di-prerender saat build
  const rows = await (await db())
    .select({ nomor: s.nomor, nama: s.nama, jumlahMatkul: count(m.slug) })
    .from(s)
    .leftJoin(m, eq(m.semester, s.nomor))
    .groupBy(s.nomor)
    .orderBy(asc(s.nomor));
  return Response.json(rows);
}

export async function POST(req: Request) {
  const admin = await wajibAdmin();
  if (admin instanceof Response) return admin;
  const d = await bacaBody(req, SKEMA.semester);
  if (d instanceof Response) return d;
  try {
    const [row] = await (await db()).insert(s).values(d).returning();
    return Response.json(row, { status: 201 });
  } catch (e) {
    return konflik(e, { [UNIK]: `Semester ${d.nomor} sudah ada.` });
  }
}
