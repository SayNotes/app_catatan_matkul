import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { TransisiHalaman } from "@/components/transisi-halaman";

/** Kerangka situs publik. Dashboard admin punya kerangka sendiri di app/admin. */
export default function SitusLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <TransisiHalaman />
    </>
  );
}
