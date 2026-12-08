import { notFound } from "next/navigation"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { getUi } from "@/lib/i18n/ui"
import { pageMetadata } from "@/lib/seo"
import WaitlistForm from "@/components/waitlist-form"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const copy = getUi(locale).waitlist
  return pageMetadata({
    locale,
    path: "/waitlist",
    title: copy.title,
    description: copy.intro,
  })
}

export default async function WaitlistPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ status?: string }>
}) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const query = await searchParams
  const t = getUi(locale).waitlist
  const banner =
    query.status === "confirmed"
      ? locale === "de"
        ? "Ihre E-Mail ist bestätigt."
        : "Your email is confirmed."
      : query.status === "invalid"
        ? locale === "de"
          ? "Dieser Bestätigungslink ist ungültig."
          : "This confirmation link is invalid."
        : ""

  return (
    <div className="mx-auto max-w-xl px-6 pb-24 pt-36">
      <h1 className="text-4xl text-white">{t.title}</h1>
      <p className="mt-4 text-white/75">{t.intro}</p>
      {banner ? <p className="mt-6 rounded-xl border border-white/15 px-4 py-3 text-white">{banner}</p> : null}
      <div id="waitlist" className="mt-8">
        <WaitlistForm locale={locale} />
      </div>
    </div>
  )
}
