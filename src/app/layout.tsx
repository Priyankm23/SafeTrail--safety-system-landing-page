import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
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
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
