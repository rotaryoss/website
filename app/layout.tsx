import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rotary — Audit Secret Health Across Your Vaults",
  description:
    "CLI that connects to your secret managers, reads only metadata, and gives you a health report. Open source, MIT licensed.",
  openGraph: {
    title: "Rotary — Secret Health Auditing",
    description:
      "Find stale, unowned, and unused secrets. No migration, no storage, no trust problem.",
    url: "https://rotary.dev",
    siteName: "Rotary",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rotary — Audit Secret Health",
    description:
      "CLI for secret health auditing. Metadata-only. Open source.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
