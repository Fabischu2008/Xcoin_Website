import type { Metadata } from "next"
import type { Locale } from "@/lib/i18n/config"

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://xcoin-website.vercel.app"

export const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Xcoin — private, quantum-safe cryptocurrency",
} as const

export function pageMetadata(opts: {
  locale: Locale
  path: string
  title: string
  description: string
}): Metadata {
  const path = opts.path === "/" ? "" : opts.path
  const canonicalPath = `/${opts.locale}${path}`
  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: `/en${path}`,
        de: `/de${path}`,
        "x-default": `/en${path}`,
      },
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonicalPath,
      siteName: "Xcoin",
      type: "website",
      locale: opts.locale === "de" ? "de_DE" : "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [ogImage.url],
    },
  }
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Xcoin",
    url: siteUrl,
    logo: `${siteUrl}/og.png`,
    description:
      "Pre-launch project for a private, quantum-safe cryptocurrency with a fixed supply of 21 million coins and no mining.",
  }
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }
}
