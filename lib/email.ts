const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null
  const email = value.trim().toLowerCase()
  if (email.length < 3 || email.length > 254) return null
  if (!EMAIL_RE.test(email)) return null
  return email
}

type ConfirmMail = {
  to: string
  locale: "en" | "de"
  confirmUrl: string
}

/** Sends a double opt-in message when Resend is configured. Returns false if it did not send. */
export async function sendWaitlistConfirmation(mail: ConfirmMail): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.EMAIL_FROM
  if (!apiKey || !from) return false

  const subject = mail.locale === "de" ? "Bitte bestätigen Sie Ihre Xcoin-Warteliste" : "Confirm your Xcoin waitlist signup"
  const html =
    mail.locale === "de"
      ? `<p>Bitte bestätigen Sie, dass wir diese Adresse auf der Xcoin-Warteliste speichern dürfen.</p><p><a href="${mail.confirmUrl}">Anmeldung bestätigen</a></p><p>Wenn Sie das nicht waren, ignorieren Sie diese E-Mail.</p>`
      : `<p>Please confirm that we may store this address on the Xcoin waitlist.</p><p><a href="${mail.confirmUrl}">Confirm signup</a></p><p>If you did not request this, ignore this email.</p>`

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: mail.to, subject, html }),
  })

  return response.ok
}
