import Link from "next/link"
import type { Locale } from "@/lib/i18n/config"
import { isLocale, localizePath } from "@/lib/i18n/config"
import { pageCopy } from "@/lib/i18n/pages"
import { pageMetadata } from "@/lib/seo"
import { getUi } from "@/lib/i18n/ui"
import { socialLinks } from "@/lib/site"
import HomeHeroMedia from "@/components/home-hero-media"
import WaitlistForm from "@/components/waitlist-form"
import RiskDisclaimer from "@/components/risk-disclaimer"
import { notFound } from "next/navigation"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const copy = pageCopy[locale].home
  return pageMetadata({ locale, path: "/", title: copy.metaTitle, description: copy.metaDescription })
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const copy = pageCopy[locale].home
  const cta = getUi(locale).cta

  return (
    <div>
      <section className="relative flex min-h-[100svh] items-end overflow-hidden">
        <HomeHeroMedia playLabel={locale === "de" ? "Video abspielen" : "Play video"} />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-20 pt-36">
          <p className="text-sm uppercase tracking-[0.2em] text-[#93c5fd]">{copy.kicker}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-medium leading-tight text-white md:text-6xl">{copy.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{copy.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={localizePath(locale, "/waitlist")} className="rounded-full bg-[#93c5fd] px-6 py-3 text-center font-medium text-black">
              {cta}
            </Link>
            <Link href={localizePath(locale, "/how-to-get-xcoin")} className="rounded-full border border-white/30 px-6 py-3 text-center text-white">
              {copy.learn}
            </Link>
            <Link href={localizePath(locale, "/validator")} className="rounded-full border border-white/30 px-6 py-3 text-center text-white">
              {copy.validator}
            </Link>
          </div>
          <RiskDisclaimer locale={locale} className="mt-4 max-w-xl" />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-sm uppercase tracking-[0.2em] text-[#93c5fd]">{copy.factsTitle}</h2>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {copy.facts.map((fact) => (
            <div key={fact.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <dt className="text-sm text-white/60">{fact.label}</dt>
              <dd className="mt-2 text-lg text-white">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-8">
        <h2 className="text-3xl text-white">{copy.stepsTitle}</h2>
        <ol className="mt-6 space-y-4">
          {copy.steps.map((step, index) => (
            <li key={step} className="flex gap-4 text-white/80">
              <span className="text-[#93c5fd]">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <Link href={localizePath(locale, "/how-to-get-xcoin")} className="mt-6 inline-block text-[#93c5fd] underline">
          {copy.stepsLink}
        </Link>
      </section>

      <section id="waitlist" className="mx-auto max-w-xl px-6 py-16">
        <h2 className="text-3xl text-white">{getUi(locale).waitlist.title}</h2>
        <p className="mt-4 text-white/75">{getUi(locale).waitlist.intro}</p>
        <div className="mt-8">
          <WaitlistForm locale={locale} source={`/${locale}`} />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="text-3xl text-white">{copy.communityTitle}</h2>
        <p className="mt-4 max-w-2xl text-white/75">{copy.communityBody}</p>
        <ul className="mt-6 flex flex-wrap gap-4">
          {socialLinks.map((link) => (
            <li key={link.id}>
              <a href={link.href} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
