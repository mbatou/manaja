import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const displayFont = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manaja.AI — You handle the talent. Manaja handles the business.",
  description:
    "AI-powered business manager for African creatives. Generate professional contracts, invoices, and proposals in seconds. Built for Ghana first.",
  keywords: [
    "Manaja",
    "African creatives",
    "contracts",
    "invoices",
    "proposals",
    "Ghana",
    "freelance",
    "music management",
  ],
  openGraph: {
    title: "Manaja.AI",
    description:
      "You handle the talent. Manaja handles the business. Contracts, proposals, pricing — built for African creatives.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body className="grain font-sans">{children}</body>
    </html>
  );
}
