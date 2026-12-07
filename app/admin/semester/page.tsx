import type { Metadata } from "next";
import { HalamanAdmin, KelolaSemester } from "@/components/panel-admin";

export const metadata: Metadata = { title: "Semester" };

export default function AdminKelolaSemesterPage() {
  return (
    <HalamanAdmin judul="Semester" sub="Kelola daftar semester untuk mengelompokkan mata kuliah.">
      <KelolaSemester />
    </HalamanAdmin>
  );
}
