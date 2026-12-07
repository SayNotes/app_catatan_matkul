import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

/** Kerangka situs publik. Dashboard admin punya kerangka sendiri di app/admin. */
export default function SitusLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
