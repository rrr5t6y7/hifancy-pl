import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { absoluteUrl, locales } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" },
    ...products.map((product) => ({
      path: `/products/${product.slug}`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    })),
    { path: "/wholesale", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.4, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.2, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "monthly" },
  ];

  return paths.flatMap((entry) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, entry.path),
      lastModified: now,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      alternates: {
        languages: {
          pl: absoluteUrl("pl", entry.path),
          en: absoluteUrl("en", entry.path),
        },
      },
    })),
  );
}
