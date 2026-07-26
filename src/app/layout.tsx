import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SafeTrail - Intelligent Tourist Safety System",
  description:
    "Real-time geofencing, blockchain-verified digital IDs, and 3-tier SOS for Indian tourists.",
  openGraph: {
    title: "SafeTrail - Intelligent Tourist Safety System",
    description:
      "Real-time geofencing, blockchain-verified digital IDs, and 3-tier SOS for Indian tourists.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
