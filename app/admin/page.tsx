import { HalamanAdmin, Ringkasan } from "@/components/panel-admin";
import { StatistikAdmin } from "@/components/statistik-admin";

export const instant = false; // lihat Penjaga di app/admin/layout.tsx

export default function AdminPage() {
  return (
    <HalamanAdmin
      judul="Ringkasan"
      sub="Yang perlu ditindaklanjuti hari ini, dan perkembangan situs 30 hari terakhir."
      pita="h-48 lg:h-64"
    >
      <Ringkasan />
      <StatistikAdmin />
    </HalamanAdmin>
  );
}
