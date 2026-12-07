import { HalamanAdmin, Ringkasan } from "@/components/panel-admin";

export default function AdminPage() {
  return (
    <HalamanAdmin judul="Ringkasan" sub="Yang perlu ditindaklanjuti hari ini.">
      <Ringkasan />
    </HalamanAdmin>
  );
}
