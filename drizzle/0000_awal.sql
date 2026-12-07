CREATE TYPE "public"."kategori_laporan" AS ENUM('spam', 'plagiat', 'tidak-pantas', 'salah-matkul', 'lainnya');--> statement-breakpoint
CREATE TYPE "public"."peran" AS ENUM('mahasiswa', 'admin');--> statement-breakpoint
CREATE TYPE "public"."status_catatan" AS ENUM('Ditinjau', 'Terverifikasi', 'Ditolak');--> statement-breakpoint
CREATE TYPE "public"."status_laporan" AS ENUM('Terbuka', 'Selesai', 'Ditolak');--> statement-breakpoint
CREATE TABLE "catatan" (
	"id" text PRIMARY KEY NOT NULL,
	"judul" text NOT NULL,
	"ringkasan" text NOT NULL,
	"matkul" text NOT NULL,
	"penulis" integer NOT NULL,
	"pertemuan" integer NOT NULL,
	"tag" text[] DEFAULT '{}' NOT NULL,
	"status" "status_catatan" DEFAULT 'Ditinjau' NOT NULL,
	"dibaca" integer DEFAULT 0 NOT NULL,
	"disukai" integer DEFAULT 0 NOT NULL,
	"isi" jsonb NOT NULL,
	"dibuat" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "laporan" (
	"id" serial PRIMARY KEY NOT NULL,
	"catatan" text NOT NULL,
	"pelapor" integer NOT NULL,
	"kategori" "kategori_laporan" NOT NULL,
	"keterangan" text DEFAULT '' NOT NULL,
	"status" "status_laporan" DEFAULT 'Terbuka' NOT NULL,
	"dibuat" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "mata_kuliah" (
	"slug" text PRIMARY KEY NOT NULL,
	"kode" text NOT NULL,
	"nama" text NOT NULL,
	"semester" integer NOT NULL,
	"sks" integer NOT NULL,
	"dosen" text NOT NULL,
	"prodi" text NOT NULL,
	"deskripsi" text NOT NULL,
	"warna" text NOT NULL,
	"ikon" text NOT NULL,
	CONSTRAINT "mata_kuliah_kode_unique" UNIQUE("kode")
);
--> statement-breakpoint
CREATE TABLE "pengguna" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"email" text NOT NULL,
	"nama" text NOT NULL,
	"sandi_hash" text NOT NULL,
	"peran" "peran" DEFAULT 'mahasiswa' NOT NULL,
	"prodi" text DEFAULT '' NOT NULL,
	"angkatan" integer,
	"kampus" text DEFAULT '' NOT NULL,
	"bio" text DEFAULT '' NOT NULL,
	"warna" text DEFAULT 'blue' NOT NULL,
	"dibuat" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "pengguna_username_unique" UNIQUE("username"),
	CONSTRAINT "pengguna_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "semester" (
	"nomor" integer PRIMARY KEY NOT NULL,
	"nama" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sesi" (
	"token_hash" text PRIMARY KEY NOT NULL,
	"pengguna" integer NOT NULL,
	"kedaluwarsa" timestamp with time zone NOT NULL
);
--> statement-breakpoint
ALTER TABLE "catatan" ADD CONSTRAINT "catatan_matkul_mata_kuliah_slug_fk" FOREIGN KEY ("matkul") REFERENCES "public"."mata_kuliah"("slug") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catatan" ADD CONSTRAINT "catatan_penulis_pengguna_id_fk" FOREIGN KEY ("penulis") REFERENCES "public"."pengguna"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "laporan" ADD CONSTRAINT "laporan_catatan_catatan_id_fk" FOREIGN KEY ("catatan") REFERENCES "public"."catatan"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "laporan" ADD CONSTRAINT "laporan_pelapor_pengguna_id_fk" FOREIGN KEY ("pelapor") REFERENCES "public"."pengguna"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mata_kuliah" ADD CONSTRAINT "mata_kuliah_semester_semester_nomor_fk" FOREIGN KEY ("semester") REFERENCES "public"."semester"("nomor") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sesi" ADD CONSTRAINT "sesi_pengguna_pengguna_id_fk" FOREIGN KEY ("pengguna") REFERENCES "public"."pengguna"("id") ON DELETE cascade ON UPDATE no action;