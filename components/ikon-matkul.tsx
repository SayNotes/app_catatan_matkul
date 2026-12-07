import {
  ChartBar,
  Code,
  Cpu,
  CursorClick,
  Database,
  MathOperations,
  Network,
  TreeStructure,
} from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import type { IkonMatkul } from "@/lib/data";

const MAP = {
  tree: TreeStructure,
  database: Database,
  code: Code,
  network: Network,
  cpu: Cpu,
  math: MathOperations,
  chart: ChartBar,
  cursor: CursorClick,
} as const;

export function IkonMatkulIcon({
  ikon,
  ...props
}: { ikon: IkonMatkul } & IconProps) {
  const Icon = MAP[ikon];
  return <Icon aria-hidden {...props} />;
}
