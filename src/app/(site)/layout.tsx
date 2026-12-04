import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { StickyBook } from "@/components/StickyBook";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
      <StickyBook />
    </>
  );
}