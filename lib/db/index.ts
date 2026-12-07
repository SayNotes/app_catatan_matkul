import { mkdirSync } from "node:fs";
import path from "node:path";
import { count } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { CATATAN, MATKUL, PENGGUNA } from "../data";
import * as schema from "./schema";

export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;
export { schema };

const MIGRASI = path.join(process.cwd(), "drizzle");

/** DATABASE_URL (Postgres/Supabase) kalau ada; kalau kosong pakai PGlite di ./.data/pglite. */
async function buka(): Promise<Db> {
  let db: Db;
  if (process.env.DATABASE_URL) {
    const { drizzle } = await import("drizzle-orm/postgres-js");
    const { migrate } = await import("drizzle-orm/postgres-js/migrator");
    // prepare:false supaya jalan di pooler Supabase (mode transaction)
    const pg = drizzle({ connection: { url: process.env.DATABASE_URL, prepare: false }, schema });
    await migrate(pg, { migrationsFolder: MIGRASI });
    db = pg as unknown as Db;
  } else {
    const { drizzle } = await import("drizzle-orm/pglite");
    const { migrate } = await import("drizzle-orm/pglite/migrator");
    const dataDir = path.join(process.cwd(), ".data", "pglite");
    mkdirSync(dataDir, { recursive: true }); // PGlite tidak membuat folder induk
    const lite = drizzle({ connection: { dataDir }, schema });
    await migrate(lite, { migrationsFolder: MIGRASI });
    db = lite as unknown as Db;
  }
  await seed(db);
  return db;
}

/** Isi data contoh dari lib/data.ts sekali saja, saat tabel semester masih kosong. */
async function seed(db: Db) {
  const [{ n }] = await db.select({ n: count() }).from(schema.semester);
  if (n > 0) return;
  await db.transaction(async (tx) => {
    await tx.insert(schema.semester).values(
      Array.from({ length: 8 }, (_, i) => ({ nomor: i + 1, nama: `Semester ${i + 1}` })),
    );
    await tx.insert(schema.mataKuliah).values(MATKUL);
    const akun = await tx
      .insert(schema.pengguna)
      .values(
        PENGGUNA.map((p) => ({
          username: p.username,
          email: `${p.username}@contoh.ac.id`,
          nama: p.nama,
          sandiHash: "", // akun contoh: tidak bisa login
          prodi: p.prodi,
          angkatan: p.angkatan,
          kampus: p.kampus,
          bio: p.bio,
          warna: p.warna,
          dibuat: new Date(p.bergabung),
        })),
      )
      .returning({ id: schema.pengguna.id, username: schema.pengguna.username });
    const idDari = new Map(akun.map((a) => [a.username, a.id]));
    await tx.insert(schema.catatan).values(
      CATATAN.map((c) => ({
        id: c.id,
        judul: c.judul,
        ringkasan: c.ringkasan,
        matkul: c.matkul,
        penulis: idDari.get(c.penulis)!,
        pertemuan: c.pertemuan,
        tag: c.tag,
        status: c.status,
        dibaca: c.dibaca,
        disukai: c.disukai,
        isi: c.isi,
        dibuat: new Date(c.tanggal),
      })),
    );
  });
}

// satu koneksi per proses: PGlite tidak boleh dibuka dua kali di folder yang sama
const g = globalThis as { __db?: Promise<Db> };

export function db() {
  return (g.__db ??= buka().catch((e) => {
    g.__db = undefined;
    throw e;
  }));
}
