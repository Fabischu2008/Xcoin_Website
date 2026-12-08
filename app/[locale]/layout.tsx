import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { headers } from "next/headers"
import Header from "@/components/header"
import Footer from "@/components/footer"
import SetHtmlLang from "@/components/set-html-lang"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { ogImage, organizationJsonLd, siteUrl } from "@/lib/seo"

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "de" }]
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const headerList = await headers()
  const pathname = headerList.get("x-pathname") || `/${locale}`
  const bare = pathname.replace(/^\/(en|de)/, "") || ""
  return {
    alternates: {
      canonical: pathname,
      languages: {
        en: `/en${bare}`,
        de: `/de${bare}`,
        "x-default": `/en${bare}`,
      },
    },
    openGraph: {
      url: `${siteUrl}${pathname}`,
      locale: locale === "de" ? "de_DE" : "en_US",
      images: [ogImage],
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const jsonLd = organizationJsonLd()

  return (
    <>
      <SetHtmlLang locale={locale as Locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  )
}
