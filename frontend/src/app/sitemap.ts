import { type MetadataRoute } from "next";

/**
 * Enterprise SEO Sitemap generating indexed keynote documentary routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://netsentry-ai.vercel.app";
  const lastModified = new Date().toISOString();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "hourly",
      priority: 1.0,
    },
  ];
}
