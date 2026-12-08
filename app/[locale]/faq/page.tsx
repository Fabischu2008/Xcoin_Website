import { notFound } from "next/navigation"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { faqByLocale, pageCopy } from "@/lib/i18n/pages"
import { faqJsonLd, pageMetadata } from "@/lib/seo"
import Link from "next/link"
import { localizePath } from "@/lib/i18n/config"
import RiskDisclaimer from "@/components/risk-disclaimer"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const title = locale === "de" ? "Häufige Fragen" : "Frequently asked questions"
  const description =
    locale === "de"
      ? "Preis, Einlösung 1:1, Solana, feste Menge, Risiken. Kein Verkauf ist geöffnet."
      : "Price, 1:1 redemption, Solana, fixed supply, and risks. No sale is open."
  return pageMetadata({ locale, path: "/faq", title, description })
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const groups = faqByLocale[locale]
  const flat = groups.flatMap((group) => group.items)

  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(flat)) }} />
      <h1 className="text-4xl text-white md:text-5xl">{locale === "de" ? "Häufige Fragen" : "Frequently asked questions"}</h1>
      <p className="mt-4 text-white/70">
        {locale === "de"
          ? "Die Antworten folgen den Projektfakten. Ältere Verkaufstexte auf Fachartikeln sind daran gemessen."
          : "These answers follow the project facts. Older sales lines on article pages are measured against them."}
      </p>
      <div className="mt-10 space-y-10">
        {groups.map((group) => (
          <section key={group.category}>
            <h2 className="text-sm uppercase tracking-[0.18em] text-[#93c5fd]">{group.category}</h2>
            <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {group.items.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="cursor-pointer text-lg text-white">{item.q}</summary>
                  <p className="mt-3 text-white/75">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="mt-10">
        <Link href={localizePath(locale, "/waitlist")} className="rounded-full bg-[#93c5fd] px-6 py-3 font-medium text-black">
          {locale === "de" ? "Auf die Warteliste" : "Join the waitlist"}
        </Link>
        <RiskDisclaimer locale={locale} className="mt-4" />
      </div>
      <p className="mt-8 text-sm text-white/50">
        {pageCopy[locale].legal.updated}
      </p>
    </div>
  )
}
