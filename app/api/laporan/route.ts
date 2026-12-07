import { desc, eq } from "drizzle-orm";
import type { NextRequest } from "next/server";
import { bacaBody, FK, konflik } from "@/lib/api";
import { wajibAdmin, wajibLogin } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { SKEMA, STATUS_LAPORAN } from "@/lib/validasi";

const { laporan: l, catatan: c, pengguna: p } = schema;

/** Admin: daftar laporan, ?status=Terbuka untuk menyaring. */
export async function GET(req: NextRequest) {
  const admin = await wajibAdmin();
  if (admin instanceof Response) return admin;
  const status = STATUS_LAPORAN.find((s) => s === req.nextUrl.searchParams.get("status"));
  const rows = await (await db())
    .select({
      id: l.id,
      kategori: l.kategori,
      keterangan: l.keterangan,
      status: l.status,
      dibuat: l.dibuat,
      catatan: { id: c.id, judul: c.judul, status: c.status },
      pelapor: { username: p.username, nama: p.nama },
    })
    .from(l)
    .innerJoin(c, eq(c.id, l.catatan))
    .innerJoin(p, eq(p.id, l.pelapor))
    .where(status ? eq(l.status, status) : undefined)
    .orderBy(desc(l.dibuat));
  return Response.json(rows);
}

/** Pengguna yang login melaporkan catatan. */
export async function POST(req: Request) {
  const u = await wajibLogin();
  if (u instanceof Response) return u;
  const d = await bacaBody(req, SKEMA.laporan);
  if (d instanceof Response) return d;
  try {
    const [row] = await (await db())
      .insert(l)
      .values({ ...d, pelapor: u.id })
      .returning({ id: l.id, status: l.status });
    return Response.json(row, { status: 201 });
  } catch (e) {
    return konflik(e, { [FK]: "Catatan tidak ditemukan." });
  }
}
