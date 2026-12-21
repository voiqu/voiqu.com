import type { MetadataRoute } from "next"

// 1. Aici îți vei adăuga DOAR articolele noi, foarte simplu, pe o singură linie:
const blogPosts = [
  { slug: "is-geo-going-to-ruin-the-web-like-seo-did", date: "2026-08-12", priority: 0.9, frequency: "weekly" },
  { slug: "how-to-run-an-llm-brand-visibility-audit", date: "2026-06-25", priority: 0.9, frequency: "weekly" },
  { slug: "how-i-use-n8n-to-automate-seo-newsletters-and-link-building", date: "2026-05-29", priority: 0.9, frequency: "yearly" },
  { slug: "where-does-chatgpt-get-its-information", date: "2026-05-28", priority: 0.9, frequency: "yearly" },
  { slug: "the-ultimate-guide-llm-brand-visibility-geo", date: "2026-03-11", priority: 0.9, frequency: "yearly" },
  { slug: "website-page-speed-guide-2026", date: "2026-03-06", priority: 0.9, frequency: "yearly" },
  { slug: "best-llm-monitoring-tools-brand-visibility", date: "2026-12-21", priority: 0.9, frequency: "monthly" },
  { slug: "web-analytics-fundamentals", date: "2024-07-29", priority: 0.8, frequency: "yearly" },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://voiqu.com"

  // 2. Rutele statice ale site-ului rămân neatinse
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date("2026-02-24"), changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/my-work`, lastModified: new Date("2026-02-24"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date("2026-02-24"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date("2026-02-24"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/growth-lab`, lastModified: new Date("2026-02-24"), changeFrequency: "weekly", priority: 0.9 },
    ...(process.env.NODE_ENV !== "production"
      ? [
          {
            url: `${baseUrl}/geo-analyzer`,
            lastModified: new Date("2026-07-01"),
            changeFrequency: "monthly" as const,
            priority: 0.8,
          },
        ]
      : []),
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date("2026-05-05"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms-of-service`, lastModified: new Date("2026-05-05"), changeFrequency: "yearly", priority: 0.3 },
  ]

  // 3. Generăm automat rutele pentru blog pe baza listei de sus
  const dynamicBlogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/growth-lab/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: post.frequency as "monthly" | "yearly" | "weekly" | "daily" | "always" | "hourly" | "never",
    priority: post.priority,
  }))

  return [...staticRoutes, ...dynamicBlogRoutes]
}