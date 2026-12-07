import { bacaBody, konflik, UNIK } from "@/lib/api";
import { buatSesi, emailAdmin } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { hashSandi } from "@/lib/sandi";
import { SKEMA } from "@/lib/validasi";

export async function POST(req: Request) {
  const d = await bacaBody(req, SKEMA.daftar);
  if (d instanceof Response) return d;
  const p = schema.pengguna;
  try {
    const [u] = await (await db())
      .insert(p)
      .values({
        username: d.username,
        nama: d.nama,
        email: d.email,
        sandiHash: await hashSandi(d.password),
        peran: emailAdmin(d.email) ? "admin" : "mahasiswa",
      })
      .returning({ id: p.id, username: p.username, nama: p.nama, peran: p.peran });
    await buatSesi(u.id);
    return Response.json(u, { status: 201 });
  } catch (e) {
    return konflik(e, { [UNIK]: "Username atau email sudah dipakai." });
  }
}
