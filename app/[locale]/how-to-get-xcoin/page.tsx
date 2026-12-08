import Link from "next/link"
import { notFound } from "next/navigation"
import { isLocale, localizePath, type Locale } from "@/lib/i18n/config"
import { faqByLocale, pageCopy } from "@/lib/i18n/pages"
import { pageMetadata } from "@/lib/seo"
import { getUi } from "@/lib/i18n/ui"
import RiskDisclaimer from "@/components/risk-disclaimer"
import WaitlistForm from "@/components/waitlist-form"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const copy = pageCopy[locale].howto
  return pageMetadata({ locale, path: "/how-to-get-xcoin", title: copy.metaTitle, description: copy.metaDescription })
}

export default async function HowToPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const copy = pageCopy[locale].howto
  const risks = faqByLocale[locale].find((group) => group.category === "Risk" || group.category === "Risiko")

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-36">
      <h1 className="text-4xl text-white md:text-5xl">{copy.title}</h1>
      <p className="mt-4 text-lg text-white/75">{copy.intro}</p>
      <ol className="mt-10 space-y-6">
        {copy.steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl border border-white/10 p-6">
            <p className="text-sm text-[#93c5fd]">{index + 1}</p>
            <h2 className="mt-2 text-2xl text-white">{step.title}</h2>
            <p className="mt-3 text-white/75">{step.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8">
        <Link href={localizePath(locale, "/waitlist")} className="rounded-full bg-[#93c5fd] px-6 py-3 font-medium text-black">
          {getUi(locale).cta}
        </Link>
        <RiskDisclaimer locale={locale} className="mt-4" />
      </div>
      <section className="mt-16">
        <h2 className="text-3xl text-white">{copy.riskTitle}</h2>
        <div className="mt-6 space-y-6">
          {risks?.items.map((item) => (
            <div key={item.q}>
              <h3 className="text-xl text-white">{item.q}</h3>
              <p className="mt-2 text-white/75">{item.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-6">
          <Link href={localizePath(locale, "/faq")} className="text-[#93c5fd] underline">
            FAQ
          </Link>
        </p>
      </section>
      <section className="mt-16">
        <h2 className="text-3xl text-white">{getUi(locale).waitlist.title}</h2>
        <div className="mt-6">
          <WaitlistForm locale={locale} />
        </div>
      </section>
    </article>
  )
}
