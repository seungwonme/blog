import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aidenahn.com";

const TITLE = "Business";

export const BUSINESS_DESCRIPTION =
  "Aiden (에이든) is a sole proprietorship of Seungwon Ahn in the Republic of Korea. It develops and maintains Fishcut, an open-source video editor for macOS.";

export const BUSINESS_URL = new URL("/business", SITE_URL).href;

export const CONTACT_EMAIL = "hello@aidenahn.com";

export const FISHCUT_LINKS = {
  site: "https://fishcut.nomadamas.org",
  privacy: "https://fishcut.nomadamas.org/privacy/",
  terms: "https://fishcut.nomadamas.org/terms/",
} as const;

export function getBusinessMetadata(): Metadata {
  const socialTitle = `${TITLE} | aidenahn.com`;
  return {
    title: TITLE,
    description: BUSINESS_DESCRIPTION,
    alternates: { canonical: BUSINESS_URL },
    openGraph: {
      title: socialTitle,
      description: BUSINESS_DESCRIPTION,
      type: "website",
      locale: "en_US",
      url: BUSINESS_URL,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: BUSINESS_DESCRIPTION,
    },
  };
}
