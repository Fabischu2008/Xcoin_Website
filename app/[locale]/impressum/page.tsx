import { notFound } from "next/navigation"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { pageCopy } from "@/lib/i18n/pages"
import { pageMetadata } from "@/lib/seo"

const fields = {
  en: [
    ["Name of the operator", "[PLACEHOLDER: legal name of the person or company]"],
    ["Address", "[PLACEHOLDER: street, postal code, city, country]"],
    ["Email", "[PLACEHOLDER: contact email]"],
    ["Phone", "[PLACEHOLDER: phone number, if you publish one]"],
    ["Represented by", "[PLACEHOLDER: authorised representative]"],
    ["Register", "[PLACEHOLDER: register court and number, if any]"],
    ["VAT ID", "[PLACEHOLDER: VAT identification number, if any]"],
    ["Responsible for content", "[PLACEHOLDER: name of the person responsible for editorial content]"],
  ],
  de: [
    ["Anbieter", "[PLACEHOLDER: Name der Person oder Firma]"],
    ["Anschrift", "[PLACEHOLDER: Straße, PLZ, Ort, Land]"],
    ["E-Mail", "[PLACEHOLDER: Kontakt-E-Mail]"],
    ["Telefon", "[PLACEHOLDER: Telefonnummer, falls veröffentlicht]"],
    ["Vertreten durch", "[PLACEHOLDER: vertretungsberechtigte Person]"],
    ["Register", "[PLACEHOLDER: Registergericht und Nummer, falls vorhanden]"],
    ["Umsatzsteuer-ID", "[PLACEHOLDER: USt-IdNr., falls vorhanden]"],
    ["Verantwortlich für den Inhalt", "[PLACEHOLDER: Name der inhaltlich verantwortlichen Person]"],
  ],
} as const

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const copy = pageCopy[locale].impressum
  return pageMetadata({ locale, path: "/impressum", title: copy.metaTitle, description: copy.metaDescription })
}

export default async function ImpressumPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const copy = pageCopy[locale].impressum

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-36">
      <h1 className="text-4xl text-white md:text-5xl">{copy.title}</h1>
      <p className="mt-4 leading-relaxed text-white/75">{copy.intro}</p>
      <dl className="mt-10 space-y-6">
        {fields[locale].map(([label, value]) => (
          <div key={label} className="border-b border-white/10 pb-4">
            <dt className="text-sm text-white/50">{label}</dt>
            <dd className="mt-1 text-lg text-[#93c5fd]">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
