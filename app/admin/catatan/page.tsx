import type { Metadata } from "next";
import { HalamanAdmin, ModerasiCatatan } from "@/components/panel-admin";

export const metadata: Metadata = { title: "Moderasi catatan" };

export default function AdminModerasiCatatanPage() {
  return (
    <HalamanAdmin judul="Moderasi catatan" sub="Tinjau catatan baru sebelum diberi tanda terverifikasi.">
      <ModerasiCatatan />
    </HalamanAdmin>
  );
}
