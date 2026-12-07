import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const scryptAsync = (sandi: string, salt: Buffer, len: number) =>
  new Promise<Buffer>((ok, gagal) => scrypt(sandi, salt, len, (e, k) => (e ? gagal(e) : ok(k))));

/** Format simpan: `<salt hex>:<hash hex>` (scrypt, 64 byte). */
export async function hashSandi(sandi: string) {
  const salt = randomBytes(16);
  return `${salt.toString("hex")}:${(await scryptAsync(sandi, salt, 64)).toString("hex")}`;
}

export async function cocokSandi(sandi: string, simpan: string) {
  const [salt, hash] = simpan.split(":");
  if (!salt || !hash) return false; // akun seed tanpa sandi tidak bisa login
  const h = Buffer.from(hash, "hex");
  return timingSafeEqual(await scryptAsync(sandi, Buffer.from(salt, "hex"), h.length), h);
}
