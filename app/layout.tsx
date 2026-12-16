
import type { Metadata, Viewport } from "next";
import Script from "next/script";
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
  "Freelance Full Stack Web Developer in Varanasi, India, building modern, fast and SEO-friendly websites, web applications and automation tools using Next.js, React, Node.js and WordPress.";

const socialImage = `${siteUrl}/social-preview.png`;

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
    "Node.js Developer",
    "WordPress Developer",
    "eCommerce Developer",
    "Web Developer in Varanasi",
    "Website Developer India",
    "Web Application Development",
    "Automation Developer",
  ],

  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,

  verification: {
    google: "UTmbmybZd034W7nC5jUn_qoj3ditCqYMqKd_mn5Nf18",
  },

  alternates: {
    canonical: "./",
  },

  // Open Graph Social Preview
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,

    images: [
      {
        url: socialImage,
        width: 1648,
        height: 928,
        alt: "Jay Sharma - Freelance Full Stack Web Developer",
        type: "image/png",
      },
    ],
  },

  // Twitter / X Social Preview
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,

    images: [
      {
        url: socialImage,
        alt: "Jay Sharma - Freelance Full Stack Web Developer",
      },
    ],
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

// Structured Data / JSON-LD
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
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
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
        "eCommerce Development",
        "Laravel",
        "PHP",
        "PostgreSQL",
        "MongoDB",
        "AWS",
        "Docker",
        "n8n Automation",
      ],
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
        {/* Google Tag Manager */}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NXS9X7HX"
          strategy="afterInteractive"
        />

        {/* Google Analytics / gtag initialization */}
        <Script
          id="google-analytics-init"
          strategy="afterInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        {/* Google Search Console Verification */}
        {/* Handled through metadata.verification.google */}

        {/* Structured Data / JSON-LD */}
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
