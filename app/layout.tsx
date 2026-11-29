import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { createPersonJsonLd, createWebSiteJsonLd, JsonLd } from "@/shared/lib";
import "./globals.css";

const SITE_NAME = "aidenahn.com";
const SITE_DESCRIPTION =
  "Aiden Ahn — AX, AI 에이전트, 바이브 코딩과 업무 자동화를 다루는 개발 블로그.";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aidenahn.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Aiden Ahn",
    "안승원",
    "개발 블로그",
    "소프트웨어 엔지니어",
    "AI",
    "바이브 코딩",
    "vibe coding",
    "자동화",
    "n8n",
    "Claude Code",
    "대모산개발단",
    "DemoDev",
    "터미널 블로그",
    "고1 확률과 통계",
  ],
  authors: [{ name: "Aiden Ahn", url: "https://github.com/seungwonme" }],
  creator: "Aiden Ahn",
  publisher: "Aiden Ahn",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    images: [
      {
        url: "/og-image.png",
        width: 2400,
        height: 1260,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
      "naver-site-verification":
        process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION || "",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#d9eee5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" data-theme="dark">
      <body className="antialiased">
        <JsonLd data={createPersonJsonLd()} />
        <JsonLd data={createWebSiteJsonLd()} />
        {children}
        <footer className="px-4 py-2 text-center text-xs opacity-60">
          상호: 에이든 / 대표자: 안승원 / Business name: 에이든 (Aiden) /{" "}
          <Link href="/business" className="underline underline-offset-2">
            Business
          </Link>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
