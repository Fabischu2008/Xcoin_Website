"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { getUi } from "@/lib/i18n/ui"
import { localizePath, splitLocale } from "@/lib/i18n/config"
import { socialLinks } from "@/lib/site"
import RiskDisclaimer from "@/components/risk-disclaimer"

export default function Footer() {
  const pathname = usePathname() || "/en"
  const { locale } = splitLocale(pathname)
  const t = getUi(locale)
  const columns = [
    { title: t.footerColumns.product, links: t.footerProduct },
    { title: t.footerColumns.resources, links: t.footerResources },
    { title: t.footerColumns.legal, links: t.footerLegal },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16 text-center">
        <Image src="/img/xcoin.svg" alt="" width={96} height={96} className="mx-auto h-24 w-24" />
        <p className="mt-6 font-[family-name:var(--font-heading)] text-4xl uppercase text-white md:text-6xl">{t.footerBanner}</p>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link href={localizePath(locale, "/")} className="text-2xl font-semibold text-[#93c5fd]">
            Xcoin
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{t.footerBlurb}</p>
          <ul className="mt-6 space-y-2 text-sm">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <a href={link.href} className="text-white/80 underline-offset-4 hover:underline" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-white/50">{t.socialTodo}</p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-semibold text-white">{column.title}</h2>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={localizePath(locale, link.href)} className="text-sm text-white/70 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 px-6 py-8">
        <RiskDisclaimer locale={locale} className="mx-auto max-w-3xl text-center text-sm text-white/70" />
      </div>
    </footer>
  )
}
