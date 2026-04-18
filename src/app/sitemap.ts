import { MetadataRoute } from "next";
import { brands, cities, materialComparisons } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://interiorcompare.in";

  const comparisons: string[] = [];
  for (let i = 0; i < brands.length; i++) {
    for (let j = i + 1; j < brands.length; j++) {
      comparisons.push(`${brands[i].slug}-vs-${brands[j].slug}`);
    }
  }

  return [
    { url: base, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${base}/leaderboard`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/cost`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/gallery`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/quotes`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/news`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    ...brands.map((b) => ({
      url: `${base}/brands/${b.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...comparisons.map((slug) => ({
      url: `${base}/compare/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...cities.map((c) => ({
      url: `${base}/city/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...materialComparisons.map((m) => ({
      url: `${base}/materials/${m.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
