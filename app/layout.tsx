import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const siteUrl = "https://portfolio-five-roan-67.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jay Sharma | Full Stack Web Developer",
    template: "%s | Jay Sharma",
  },
  description:
    "Full Stack Web Developer building fast, SEO-friendly websites and web apps with React, Next.js, Node.js, WordPress and eCommerce integrations.",
  keywords: [
    "Jay Sharma",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "WordPress Developer",
    "eCommerce Developer",
  ],
  authors: [{ name: "Jay Sharma" }],
  creator: "Jay Sharma",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Jay Sharma | Full Stack Web Developer",
    description:
      "Premium websites crafted for bold brands. Managed 4 business websites as the sole developer.",
    siteName: "Jay Sharma",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay Sharma | Full Stack Web Developer",
    description: "Premium websites crafted for bold brands.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${displayFont.variable} antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
