import type { Metadata } from "next";
import { ShellAdmin } from "@/components/panel-admin";

export const metadata: Metadata = {
  title: { default: "Dashboard Admin", template: "%s · Admin Camat" },
  robots: { index: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <ShellAdmin>{children}</ShellAdmin>;
}
