import { penggunaSaatIni } from "@/lib/auth";

/** Pengguna yang sedang login, atau null. */
export async function GET() {
  return Response.json(await penggunaSaatIni());
}
