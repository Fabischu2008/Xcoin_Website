import { createHash, randomBytes } from "crypto"
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { normalizeEmail, sendWaitlistConfirmation } from "@/lib/email"
import { clientIp, rateLimit } from "@/lib/rate-limit"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { ui } from "@/lib/i18n/ui"
import { facts } from "@/lib/site"

const WINDOW_MS = 15 * 60 * 1000

function ipHash(ip: string): string {
  const salt = process.env.WAITLIST_IP_SALT || "xcoin-waitlist-set-WAITLIST_IP_SALT"
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex")
}

function doubleOptInRequired(): boolean {
  return process.env.WAITLIST_REQUIRE_DOUBLE_OPT_IN === "true"
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    if (typeof body?.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ ok: true, status: "accepted" })
    }

    const email = normalizeEmail(body?.email)
    const consent = body?.consent === true
    const locale: Locale = typeof body?.locale === "string" && isLocale(body.locale) ? body.locale : "en"
    const source = typeof body?.source === "string" ? body.source.slice(0, 200) : null

    if (!email || !consent) {
      return NextResponse.json({ error: "invalid" }, { status: 400 })
    }

    const ip = clientIp(request)
    if (!rateLimit(`waitlist:ip:${ip}`, 5, WINDOW_MS) || !rateLimit(`waitlist:email:${email}`, 3, WINDOW_MS)) {
      return NextResponse.json({ error: "rate" }, { status: 429 })
    }

    const consentText = ui[locale].waitlist.consent
    const token = randomBytes(32).toString("hex")
    const requireConfirm = doubleOptInRequired()
    const now = new Date()

    const existing = await prisma.waitlistSignup.findUnique({ where: { email } })
    if (existing && existing.confirmedAt && !existing.unsubscribedAt) {
      return NextResponse.json({ ok: true, status: "already" })
    }

    const saved = existing
      ? await prisma.waitlistSignup.update({
          where: { email },
          data: {
            locale,
            consentAt: now,
            consentText,
            privacyVersion: facts.privacyVersion,
            confirmToken: token,
            confirmedAt: requireConfirm ? null : now,
            unsubscribedAt: null,
            source,
            ipHash: ipHash(ip),
          },
        })
      : await prisma.waitlistSignup.create({
          data: {
            email,
            locale,
            consentAt: now,
            consentText,
            privacyVersion: facts.privacyVersion,
            confirmToken: token,
            confirmedAt: requireConfirm ? null : now,
            source,
            ipHash: ipHash(ip),
          },
        })

    if (requireConfirm) {
      const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin
      const confirmUrl = `${origin}/api/waitlist/confirm?token=${saved.confirmToken}`
      const sent = await sendWaitlistConfirmation({ to: email, locale, confirmUrl })
      if (!sent) {
        return NextResponse.json({ ok: true, status: "pending_no_mail" })
      }
      return NextResponse.json({ ok: true, status: "confirm_sent" })
    }

    return NextResponse.json({ ok: true, status: "confirmed" })
  } catch {
    return NextResponse.json({ error: "server" }, { status: 500 })
  }
}
