import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Dr. Yunus KAYA | Geomatics & Remote Sensing Researcher",
  description:
    "Assistant Professor at Harran University. Researcher in Remote Sensing, UAV Photogrammetry, Satellite Altimetry, LiDAR and GIS.",
  keywords: ["Yunus Kaya", "Harran University", "Remote Sensing", "Photogrammetry", "Geomatics", "LiDAR", "ICESat-2"],
  authors: [{ name: "Dr. Yunus KAYA", url: "https://kayayunus.github.io" }],
  openGraph: {
    title: "Dr. Yunus KAYA | Geomatics & Remote Sensing",
    description: "Assistant Professor at Harran University.",
    url: "https://kayayunus.github.io",
    siteName: "Dr. Yunus KAYA",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#030303] text-white antialiased">{children}</body>
    </html>
  );
}
