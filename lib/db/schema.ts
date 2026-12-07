import { integer, jsonb, pgEnum, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import type { BlokIsi, IkonMatkul } from "../data";
import type { Warna } from "../warna";
import { KATEGORI_LAPORAN, PERAN, STATUS_CATATAN, STATUS_LAPORAN } from "../validasi";

export const peran = pgEnum("peran", PERAN);
export const statusCatatan = pgEnum("status_catatan", STATUS_CATATAN);
export const kategoriLaporan = pgEnum("kategori_laporan", KATEGORI_LAPORAN);
export const statusLaporan = pgEnum("status_laporan", STATUS_LAPORAN);

export const semester = pgTable("semester", {
  nomor: integer().primaryKey(),
  nama: text().notNull(),
});

export const mataKuliah = pgTable("mata_kuliah", {
  slug: text().primaryKey(),
  kode: text().notNull().unique(),
  nama: text().notNull(),
  // restrict: semester yang masih dipakai tidak boleh dihapus
  semester: integer().notNull().references(() => semester.nomor, { onDelete: "restrict" }),
  sks: integer().notNull(),
  dosen: text().notNull(),
  prodi: text().notNull(),
  deskripsi: text().notNull(),
  warna: text().$type<Warna>().notNull(),
  ikon: text().$type<IkonMatkul>().notNull(),
});

export const pengguna = pgTable("pengguna", {
  id: serial().primaryKey(),
  username: text().notNull().unique(),
  email: text().notNull().unique(),
  nama: text().notNull(),
  sandiHash: text("sandi_hash").notNull(),
  peran: peran().notNull().default("mahasiswa"),
  prodi: text().notNull().default(""),
  angkatan: integer(),
  kampus: text().notNull().default(""),
  bio: text().notNull().default(""),
  warna: text().$type<Warna>().notNull().default("blue"),
  dibuat: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export const sesi = pgTable("sesi", {
  tokenHash: text("token_hash").primaryKey(),
  pengguna: integer().notNull().references(() => pengguna.id, { onDelete: "cascade" }),
  kedaluwarsa: timestamp({ withTimezone: true }).notNull(),
});

export const catatan = pgTable("catatan", {
  id: text().primaryKey(),
  judul: text().notNull(),
  ringkasan: text().notNull(),
  // restrict: mata kuliah yang masih punya catatan tidak boleh dihapus
  matkul: text().notNull().references(() => mataKuliah.slug, { onDelete: "restrict" }),
  penulis: integer().notNull().references(() => pengguna.id, { onDelete: "cascade" }),
  pertemuan: integer().notNull(),
  tag: text().array().notNull().default([]),
  status: statusCatatan().notNull().default("Ditinjau"),
  dibaca: integer().notNull().default(0),
  disukai: integer().notNull().default(0),
  isi: jsonb().$type<BlokIsi[]>().notNull(),
  dibuat: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export const laporan = pgTable("laporan", {
  id: serial().primaryKey(),
  catatan: text().notNull().references(() => catatan.id, { onDelete: "cascade" }),
  pelapor: integer().notNull().references(() => pengguna.id, { onDelete: "cascade" }),
  kategori: kategoriLaporan().notNull(),
  keterangan: text().notNull().default(""),
  status: statusLaporan().notNull().default("Terbuka"),
  dibuat: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
