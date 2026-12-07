import { eq } from "drizzle-orm";
import { bacaBody } from "@/lib/api";
import { buatSesi } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { cocokSandi } from "@/lib/sandi";
import { SKEMA } from "@/lib/validasi";

export async function POST(req: Request) {
  const d = await bacaBody(req, SKEMA.masuk);
  if (d instanceof Response) return d;
  const [u] = await (await db()).select().from(schema.pengguna).where(eq(schema.pengguna.email, d.email));
  if (!u || !(await cocokSandi(d.password, u.sandiHash))) {
    return Response.json({ pesan: "Email atau sandi salah." }, { status: 401 });
  }
  await buatSesi(u.id);
  return Response.json({ id: u.id, username: u.username, nama: u.nama, peran: u.peran });
}
