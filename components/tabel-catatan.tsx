import Link from "next/link";
import type { Catatan } from "@/lib/data";
import { formatTanggal, getMatkul, getPengguna } from "@/lib/data";
import { StatusPill } from "./ui";

export function TabelCatatan({
  daftar,
  tampilkanPenulis = true,
}: {
  daftar: Catatan[];
  tampilkanPenulis?: boolean;
}) {
  return (
    <div className="-mx-1 overflow-x-auto px-1">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead>
          <tr className="border-b border-line text-xs text-muted">
            <th className="w-[42%] py-2.5 pr-3 font-medium">Catatan</th>
            <th className="py-2.5 pr-3 font-medium">Mata kuliah</th>
            <th className="py-2.5 pr-3 font-medium">Tanggal</th>
            <th className="py-2.5 pr-3 font-medium">Status</th>
            <th className="py-2.5 text-right font-medium">Suka</th>
          </tr>
        </thead>
        <tbody>
          {daftar.map((c, i) => {
            const m = getMatkul(c.matkul)!;
            const u = getPengguna(c.penulis)!;
            return (
              <tr key={c.id} className="border-b border-line/70 last:border-0">
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-canvas text-xs font-semibold text-ink-soft">
                      {String(daftar.length - i).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/catatan/${c.id}`}
                        className="line-clamp-2 leading-snug font-semibold hover:underline"
                      >
                        {c.judul}
                      </Link>
                      {tampilkanPenulis && (
                        <Link
                          href={`/profil/${u.username}`}
                          className="text-xs text-muted hover:text-ink"
                        >
                          {u.nama}
                        </Link>
                      )}
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-3 text-ink-soft">{m.nama}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-ink-soft">
                  {formatTanggal(c.tanggal)}
                </td>
                <td className="py-3 pr-3">
                  <StatusPill status={c.status} />
                </td>
                <td className="py-3 text-right font-bold">{c.disukai}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
