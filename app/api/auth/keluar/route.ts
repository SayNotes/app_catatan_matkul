import { hapusSesi } from "@/lib/auth";

export async function POST() {
  await hapusSesi();
  return new Response(null, { status: 204 });
}
