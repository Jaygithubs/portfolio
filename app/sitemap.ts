import type { MetadataRoute } from "next";

const siteUrl = "https://portfolio-five-roan-67.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    // Add every new page here, for example:
    // { url: `${siteUrl}/services/nextjs`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
