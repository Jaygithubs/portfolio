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
  variable: "--font-space",
  subsets: ["latin"],
});

const siteUrl = "https://portfolio-five-roan-67.vercel.app";
const siteName = "Jay Sharma";
const siteTitle = "Jay Sharma | Freelance Full Stack Web Developer";
const siteDescription =
  "Freelance full stack web developer in Varanasi, India, building fast, SEO-friendly websites and web apps with Next.js, React, Node.js and WordPress.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Jay Sharma",
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "Jay Sharma",
    "Freelance Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "WordPress Developer",
    "eCommerce Developer",
    "Web Developer in Varanasi",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  // "./" gives every page its own canonical URL
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "./",
    siteName,
    title: siteTitle,
    description:
      "Premium websites crafted for bold brands. Managed 4 business websites as the sole developer.",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: "Premium websites crafted for bold brands.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: siteName,
      url: siteUrl,
      jobTitle: "Full Stack Web Developer",
      description: siteDescription,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Varanasi",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      worksFor: {
        "@type": "Organization",
        name: "Beggars Corporation",
      },
      knowsAbout: [
        "Next.js",
        "React",
        "Node.js",
        "WordPress",
        "eCommerce development",
        "Laravel",
        "PHP",
        "PostgreSQL",
        "MongoDB",
        "AWS",
        "Docker",
        "n8n automation",
      ],
      // Add your profile links like this:
      // sameAs: ["https://github.com/your-username", "https://linkedin.com/in/your-username"],
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
