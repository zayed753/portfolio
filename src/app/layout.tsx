import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { ScrollbarVisibility } from "@/components/ScrollbarVisibility";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: "Zayed Khan — Software Developer",
  description:
    "I fix and finish half-built Next.js, Supabase & Stripe apps — and add AI features that work. Freelance developer in Dhaka, available on Upwork.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${instrumentSerif.variable} min-h-dvh overflow-x-hidden font-sans`}
      >
        <SmoothScroll />
        <ScrollbarVisibility />
        {children}
      </body>
    </html>
  );
}