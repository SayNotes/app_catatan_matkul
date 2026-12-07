import { randomBytes } from "node:crypto";
import { desc, eq } from "drizzle-orm";
import type { NextRequest } from "next/server";
import { bacaBody } from "@/lib/api";
import { penggunaSaatIni, wajibLogin } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { SKEMA, slugify, STATUS_CATATAN } from "@/lib/validasi";

const { catatan: c, mataKuliah: m, pengguna: p } = schema;

/** Publik: hanya yang terverifikasi. Admin: semua, bisa disaring ?status=Ditinjau. */
export async function GET(req: NextRequest) {
  const u = await penggunaSaatIni();
  const minta = req.nextUrl.searchParams.get("status");
  const status =
    u?.peran === "admin"
      ? STATUS_CATATAN.find((s) => s === minta)
      : "Terverifikasi";
  const rows = await (await db())
    .select({
      id: c.id,
      judul: c.judul,
      pertemuan: c.pertemuan,
      status: c.status,
      dibuat: c.dibuat,
      matkul: { slug: m.slug, nama: m.nama, warna: m.warna, ikon: m.ikon },
      penulis: { username: p.username, nama: p.nama },
    })
    .from(c)
    .innerJoin(m, eq(m.slug, c.matkul))
    .innerJoin(p, eq(p.id, c.penulis))
    .where(status ? eq(c.status, status) : undefined)
    .orderBy(desc(c.dibuat));
  return Response.json(rows);
}

export async function POST(req: Request) {
  const u = await wajibLogin();
  if (u instanceof Response) return u;
  const d = await bacaBody(req, SKEMA.catatan);
  if (d instanceof Response) return d;
  const conn = await db();
  // validasi kategori: mata kuliah harus terdaftar
  const [ada] = await conn.select({ slug: m.slug }).from(m).where(eq(m.slug, d.matkul));
  if (!ada) {
    return Response.json({ pesan: "Data tidak valid.", galat: { matkul: "Mata kuliah tidak ditemukan." } }, { status: 400 });
  }
  const paragraf = d.isi.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean);
  const [row] = await conn
    .insert(c)
    .values({
      id: `${slugify(d.judul) || "catatan"}-${randomBytes(3).toString("hex")}`,
      judul: d.judul,
      ringkasan: paragraf[0].slice(0, 160),
      matkul: d.matkul,
      penulis: u.id,
      pertemuan: d.pertemuan,
      tag: d.tag,
      isi: paragraf.map((teks) => ({ t: "p" as const, teks })),
    })
    .returning({ id: c.id, status: c.status });
  return Response.json(row, { status: 201 });
}
