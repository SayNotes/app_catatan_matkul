// Jalankan: npm test  (Node >= 23 menjalankan .ts langsung)
import { test } from "node:test";
import assert from "node:assert/strict";
import { periksa, SKEMA, slugify } from "./validasi.ts";
import { hashSandi, cocokSandi } from "./sandi.ts";

const matkul = {
  kode: "if2110",
  nama: "Struktur Data",
  semester: "3",
  sks: 3,
  dosen: "Dr. Hendra",
  prodi: "Informatika",
  deskripsi: "Array, linked list, stack, queue.",
  warna: "teal",
  ikon: "tree",
};

test("matkul valid dinormalisasi", () => {
  const r = periksa(SKEMA.matkul, matkul);
  assert.ok(r.ok);
  assert.equal(r.data.kode, "IF2110");
  assert.equal(r.data.semester, 3);
});

test("kategori (warna/ikon/semester) di luar daftar ditolak", () => {
  const r = periksa(SKEMA.matkul, { ...matkul, warna: "hitam", ikon: "x", semester: 15 });
  assert.ok(!r.ok);
  assert.deepEqual(Object.keys(r.galat).sort(), ["ikon", "semester", "warna"]);
});

test("parsial hanya cek field yang dikirim, field liar dibuang", () => {
  const r = periksa(SKEMA.matkul, { sks: 4, peran: "admin" }, true);
  assert.ok(r.ok);
  assert.deepEqual(r.data, { sks: 4 });
  assert.ok(!periksa(SKEMA.matkul, {}, true).ok);
});

test("angka kosong/boolean bukan bilangan", () => {
  for (const v of ["", null, true, 2.5]) assert.ok(!periksa(SKEMA.semester, { nomor: v, nama: "Semester" }).ok);
});

test("kategori laporan & status moderasi", () => {
  assert.ok(periksa(SKEMA.laporan, { catatan: "x", kategori: "spam" }).ok);
  assert.ok(!periksa(SKEMA.laporan, { catatan: "x", kategori: "iklan" }).ok);
  assert.ok(!periksa(SKEMA.moderasiCatatan, { status: "Hapus" }).ok);
});

test("tag dari string koma", () => {
  const r = periksa(SKEMA.catatan, { matkul: "basis-data", judul: "Judul ok", pertemuan: 2, isi: "x".repeat(30), tag: "SQL, JOIN, SQL," });
  assert.ok(r.ok);
  assert.deepEqual(r.data.tag, ["SQL", "JOIN"]);
});

test("body bukan objek", () => assert.ok(!periksa(SKEMA.masuk, "a").ok));

test("slugify", () => assert.equal(slugify("Interaksi Manusia & Komputer"), "interaksi-manusia-komputer"));

test("hash sandi", async () => {
  const h = await hashSandi("rahasia123");
  assert.ok(await cocokSandi("rahasia123", h));
  assert.ok(!(await cocokSandi("salah", h)));
  assert.ok(!(await cocokSandi("apa", "")));
});
