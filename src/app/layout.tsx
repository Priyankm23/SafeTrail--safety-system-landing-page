import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  DM_Sans,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/sections/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SafeTrail — Intelligent Tourist Safety Infrastructure",
  description:
    "Real-time geofencing, 30-minute risk grid scoring, 3-tier SOS routing, and Polygon L2 verified digital IDs for Indian tourism.",
  icons: {
    icon: "/safetrail-logo.png?v=2",
    shortcut: "/safetrail-logo.png?v=2",
    apple: "/safetrail-logo.png?v=2",
  },
  openGraph: {
    title: "SafeTrail — Intelligent Tourist Safety Infrastructure",
    description:
      "Real-time geofencing, 30-minute risk grid scoring, 3-tier SOS routing, and Polygon L2 verified digital IDs for Indian tourism.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${plusJakarta.variable} ${bricolage.variable} dark`}
    >
      <body className="min-h-screen flex flex-col bg-[#09090b] text-zinc-100 antialiased">
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
