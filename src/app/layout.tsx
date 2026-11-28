import type { Metadata, Viewport } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor/CustomCursor";

export const viewport: Viewport = {
  themeColor: "#f4f4f0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Madan Lal — Agentic AI & AI Systems Engineer",
  description:
    "Portfolio of Madan Lal, an Agentic AI and AI Systems Engineer specializing in LangGraph workflows, high-throughput RAG microservices, Playwright data crawling, FastAPI, Qdrant, Redis, and Docker.",
  keywords: [
    "Madan Lal",
    "Agentic AI Engineer",
    "AI Systems Engineer",
    "LangGraph",
    "RAG Pipelines",
    "FastAPI",
    "Qdrant",
    "Redis",
    "Docker",
    "Playwright",
    "University of Sindh",
  ],
  authors: [{ name: "Madan Lal", url: "https://github.com/madan164k" }],
  creator: "Madan Lal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/madan164k",
    title: "Madan Lal — Agentic AI & AI Systems Engineer",
    description:
      "Specializing in stateful LangGraph graph orchestration, table-preserving RAG pipelines, and containerized backend microservices.",
    siteName: "Madan Lal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Madan Lal — Agentic AI & AI Systems Engineer",
    description:
      "Building verifiable AI systems with LangGraph, FastAPI, Qdrant, Redis, and Docker.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col bg-background text-ink font-sans selection:bg-accent-lime selection:text-ink">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
