import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { StickyBook } from "@/components/StickyBook";
import { brand } from "@/lib/content";
import "./globals.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://muse-social.example"),
  title: {
    default: "MUSE SOCIAL | Luxury Interactive Photo Booth Experiences",
    template: "%s | MUSE SOCIAL",
  },
  description:
    "MUSE SOCIAL creates premium interactive mirror photo booth experiences for weddings, parties, and brand events in Toronto, Ontario.",
  keywords: [
    "photo booth Toronto",
    "mirror photo booth rental",
    "wedding photo booth",
    "interactive photo booth",
    "MUSE SOCIAL",
  ],
  openGraph: {
    title: "MUSE SOCIAL",
    description: brand.tagline,
    locale: "en_CA",
    type: "website",
    images: [{ url: "/images/logo.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MUSE SOCIAL",
    description: brand.tagline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        <Nav />
        <main>{children}</main>
        <Footer />
        <StickyBook />
        <Analytics />
      </body>
    </html>
  );
}