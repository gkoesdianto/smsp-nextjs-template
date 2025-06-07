import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SMS Perkasa - Distributor Baja dan Material Bangunan Terpercaya",
  description: "Platform B2B terpercaya untuk kebutuhan baja dan material bangunan di Indonesia. Harga transparan, pengiriman ke seluruh Indonesia.",
  keywords: "baja, steel, material bangunan, B2B, Indonesia, konstruksi, wholesale, SMS Perkasa",
  openGraph: {
    title: "SMS Perkasa - Distributor Baja dan Material Bangunan",
    description: "Platform B2B terpercaya untuk kebutuhan baja dan material bangunan di Indonesia",
    type: "website",
    locale: "id_ID",
    siteName: "SMS Perkasa",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}