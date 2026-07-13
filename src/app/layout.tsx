import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SITE } from "@/lib/site";

const inter = Inter({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const playfair = Playfair_Display({ variable: "--font-display", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Properties for sale & rent in Prishtina`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Avison Real Estate — apartments, houses, offices and commercial spaces for sale and rent in Prishtina, Kosovo. Browse curated listings with photos, prices and details.",
  keywords: ["real estate", "Prishtina", "Kosovo", "apartments", "patundshmëri", "banesa", "qira", "shitje", "prona"],
  openGraph: {
    type: "website",
    title: `${SITE.name} — Properties in Prishtina`,
    description: "Apartments, houses, offices and commercial spaces for sale and rent in Prishtina.",
    url: SITE.url,
    siteName: SITE.name,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sq" suppressHydrationWarning className={`${inter.variable} ${playfair.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
