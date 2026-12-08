import Link from "next/link"
import { notFound } from "next/navigation"
import { isLocale, localizePath, type Locale } from "@/lib/i18n/config"
import { pageCopy } from "@/lib/i18n/pages"
import { pageMetadata } from "@/lib/seo"
import RiskDisclaimer from "@/components/risk-disclaimer"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const copy = pageCopy[locale].legal
  return pageMetadata({ locale, path: "/legal", title: copy.metaTitle, description: copy.metaDescription })
}

export default async function LegalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const copy = pageCopy[locale].legal

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-36">
      <h1 className="text-4xl text-white md:text-5xl">{copy.title}</h1>
      <p className="mt-3 text-sm text-white/50">{copy.updated}</p>
      <RiskDisclaimer locale={locale} className="mt-6" />
      <div className="mt-10 space-y-8">
        {copy.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl text-white">{section.title}</h2>
            <p className="mt-3 leading-relaxed text-white/75">{section.body}</p>
          </section>
        ))}
      </div>
      <p className="mt-10 text-sm text-white/70">
        <Link className="underline" href={localizePath(locale, "/impressum")}>
          {locale === "de" ? "Impressum" : "Legal notice"}
        </Link>
        {" · "}
        <Link className="underline" href={localizePath(locale, "/datenschutz")}>
          {locale === "de" ? "Datenschutz" : "Privacy policy"}
        </Link>
      </p>
    </article>
  )
}
