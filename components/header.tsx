"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { ChevronDown } from "lucide-react"
import { getUi } from "@/lib/i18n/ui"
import { localizePath, splitLocale, swapLocale, type Locale } from "@/lib/i18n/config"
import RiskDisclaimer from "@/components/risk-disclaimer"

export default function Header() {
  const pathname = usePathname() || "/en"
  const { locale } = splitLocale(pathname)
  const t = getUi(locale)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const other: Locale = locale === "de" ? "en" : "de"

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <nav className="header-nav" aria-label="Main">
        <Link href={localizePath(locale, "/")} className="header-logo" aria-label="Xcoin">
          <div className="header-logo-icon">
            <Image src="/img/xcoin.svg" alt="" width={40} height={40} className="header-logo-image" />
            <div className="header-logo-glow" />
          </div>
          <span className="header-logo-text">Xcoin</span>
        </Link>

        <div className="header-nav-desktop">
          {t.nav.map((group) => (
            <div key={group.label} className="nav-dropdown">
              <Link href={localizePath(locale, group.href)} className="header-nav-link">
                {group.label}
                <ChevronDown className="ml-1 inline h-4 w-4 opacity-70" aria-hidden />
                <span className="header-nav-link-underline" />
              </Link>
              <div className="nav-dropdown-panel">
                {group.children.map((item) => (
                  <Link key={item.href + item.label} href={localizePath(locale, item.href)} className="nav-dropdown-link">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="header-actions">
          <Link href={swapLocale(pathname, other)} className="header-lang" hrefLang={other} lang={other}>
            {other.toUpperCase()}
          </Link>
          <div className="flex max-w-[11rem] flex-col items-end gap-1">
            <Link href={localizePath(locale, "/waitlist")} className="header-cta">
              {t.cta}
            </Link>
            <p className="text-right text-[10px] leading-snug text-white/60">{t.riskShort}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href={swapLocale(pathname, other)} className="header-lang" hrefLang={other}>
            {other.toUpperCase()}
          </Link>
          <button
            type="button"
            className={`menu-button ${mobileOpen ? "close" : ""}`}
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileOpen}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 15 14" fill="none" className="menu-button__icon" aria-hidden>
              <path d="M7.02441 0.2C7.02441 0.0895426 7.11396 0 7.22441 0H8.57441C8.68487 0 8.77441 0.0895431 8.77441 0.2V13.8C8.77441 13.9105 8.68487 14 8.57441 14H7.22441C7.11396 14 7.02441 13.9105 7.02441 13.8V0.2Z" fill="currentColor" />
              <path d="M14.6994 6.125C14.8099 6.125 14.8994 6.21454 14.8994 6.325V7.675C14.8994 7.78546 14.8099 7.875 14.6994 7.875L1.09941 7.875C0.988957 7.875 0.899414 7.78546 0.899414 7.675L0.899414 6.325C0.899414 6.21454 0.988957 6.125 1.09941 6.125L14.6994 6.125Z" fill="currentColor" />
            </svg>
            <div className="button-bg" />
          </button>
        </div>
      </nav>

      <div className={`menu-bg ${mobileOpen ? "open" : ""}`} onClick={() => setMobileOpen(false)} />
      <div className={`nav-menu ${mobileOpen ? "open" : ""}`}>
        <div className="nav-menu-eyebrow">
          <div className="eyebrow">{t.menu}</div>
        </div>
        <div className="nav-menu__links">
          {t.nav.map((group) => (
            <div key={group.label}>
              <button type="button" className="link nav-link w-full" onClick={() => setOpenGroup((current) => (current === group.label ? null : group.label))}>
                <p className="nav-link-text">{group.label}</p>
              </button>
              {openGroup === group.label ? (
                <div className="mb-4 ml-2 flex flex-col gap-3">
                  {group.children.map((item) => (
                    <Link key={item.href + item.label} href={localizePath(locale, item.href)} className="text-white/80" onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
        <div className="nav-menu-buttons">
          <Link href={localizePath(locale, "/waitlist")} className="button" onClick={() => setMobileOpen(false)}>
            <div className="u--clip u--rel">
              <p className="p-reg">{t.cta}</p>
            </div>
            <div className="button-bg is--dark-outline" />
          </Link>
          <RiskDisclaimer locale={locale} className="mt-4" />
        </div>
      </div>
    </header>
  )
}
