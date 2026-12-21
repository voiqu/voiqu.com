import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "The 10 Best LLM Monitoring Tools for Brand Visibility in 2027",
  description:
    "The 10 best LLM visibility tools for 2027. I tested LLM brand monitoring for Honda.com in Genezio, Profound, Peec AI, Semrush, and 6 more.",
  openGraph: {
    title: "The 10 Best LLM Monitoring Tools for Brand Visibility in 2027",
    description:
      "The 10 best LLM visibility tools for 2027. I tested LLM brand monitoring for Honda.com in Genezio, Profound, Peec AI, Semrush, and 6 more.",
    url: "https://voiqu.com/growth-lab/best-llm-monitoring-tools-brand-visibility",
    type: "article",
    images: [
      {
        url: "/posts/thumbnail-10-ai-visibility-tools.webp",
        alt: "The 10 Best LLM Monitoring Tools for Brand Visibility in 2027",
        width: 1200,
        height: 630,
      },
    ],
    publishedTime: "2026-02-24T09:00:00+02:00",
    modifiedTime: "2026-12-21T09:00:00+02:00",
  },
  other: {
    "og:logo": "https://voiqu.com/logo.svg",
  },
  twitter: {
    card: "summary_large_image",
    title: "The 10 Best LLM Monitoring Tools for Brand Visibility in 2027",
    description:
      "The 10 best LLM visibility tools for 2027. I tested LLM brand monitoring for Honda.com in Genezio, Profound, Peec AI, Semrush, and 6 more.",
    images: ["/posts/thumbnail-10-ai-visibility-tools.webp"],
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
