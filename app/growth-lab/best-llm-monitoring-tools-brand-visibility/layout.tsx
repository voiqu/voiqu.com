import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "The 10 Best LLM Monitoring Tools for Brand Visibility in 2027",
  description:
    "Compare the 10 best LLM monitoring tools for 2027. I tested Honda.com in Genezio, Profound, Scrunch AI, Chatbeat, Otterly.AI, Peec AI, Writesonic, LLMrefs, Semrush, and SimilarWeb.",
  openGraph: {
    title: "The 10 Best LLM Monitoring Tools for Brand Visibility in 2027",
    description:
      "Compare the 10 best LLM monitoring tools for 2027. I tested Honda.com in Genezio, Profound, Scrunch AI, Chatbeat, Otterly.AI, Peec AI, Writesonic, LLMrefs, Semrush, and SimilarWeb.",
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
      "Compare the 10 best LLM monitoring tools for 2027. I tested Honda.com in Genezio, Profound, Scrunch AI, Chatbeat, Otterly.AI, Peec AI, Writesonic, LLMrefs, Semrush, and SimilarWeb.",
    images: ["/posts/thumbnail-10-ai-visibility-tools.webp"],
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
