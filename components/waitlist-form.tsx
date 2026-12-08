"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { getUi } from "@/lib/i18n/ui"
import { localizePath, type Locale } from "@/lib/i18n/config"
import RiskDisclaimer from "@/components/risk-disclaimer"

type Status = "idle" | "sending" | "confirmed" | "confirm_sent" | "pending_no_mail" | "already" | "invalid" | "rate" | "error"

export default function WaitlistForm({ locale, source }: { locale: Locale; source?: string }) {
  const t = getUi(locale).waitlist
  const [status, setStatus] = useState<Status>("idle")

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus("sending")
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
          locale,
          source: source || (typeof window !== "undefined" ? window.location.pathname : ""),
        }),
      })
      const payload = await response.json().catch(() => ({}))
      if (response.status === 429) {
        setStatus("rate")
        return
      }
      if (response.status === 400) {
        setStatus("invalid")
        return
      }
      if (!response.ok) {
        setStatus("error")
        return
      }
      const next = (payload.status || "confirmed") as Status
      setStatus(next === "idle" || next === "sending" ? "confirmed" : next)
      if (payload.status === "confirmed" || payload.status === "already") form.reset()
    } catch {
      setStatus("error")
    }
  }

  const message =
    status === "confirmed"
      ? t.success
      : status === "confirm_sent"
        ? t.confirmSent
        : status === "pending_no_mail"
          ? t.confirmSent
          : status === "already"
            ? t.already
            : status === "invalid"
              ? t.invalid
              : status === "rate"
                ? t.rate
                : status === "error"
                  ? t.error
                  : ""

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          {t.honeypot}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <label htmlFor="waitlist-email" className="mb-2 block text-sm text-white/80">
          {t.email}
        </label>
        <input
          id="waitlist-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white outline-none ring-accent focus:ring-2"
        />
      </div>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-white/80">
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 accent-[#93c5fd]" />
        <span>
          {t.consent}{" "}
          <Link href={localizePath(locale, "/datenschutz")} className="underline">
            {locale === "de" ? "Datenschutz" : "Privacy policy"}
          </Link>
        </span>
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-[#93c5fd] px-6 py-3 font-medium text-black transition hover:bg-white disabled:opacity-60"
      >
        {status === "sending" ? t.sending : t.submit}
      </button>
      {message ? (
        <p role="status" className="text-sm text-white">
          {message}
        </p>
      ) : null}
      <RiskDisclaimer locale={locale} />
    </form>
  )
}
