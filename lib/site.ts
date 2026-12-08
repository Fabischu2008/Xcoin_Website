/**
 * Official project facts. Use these strings everywhere new copy is written.
 * Do not add price targets, return promises, or a live sale.
 */
export const facts = {
  tokenPrice: "EUR 10",
  redemption: "1 XXX Token = 1 Xcoin",
  network: "Solana",
  supply: "21 million",
  fundingGoal: "EUR 6 million",
  privacyVersion: "2026-12-08",
} as const

export type SocialLink = {
  id: "x" | "telegram" | "discord" | "github"
  label: string
  /** TODO(Fabian): replace with the official profile before launch. */
  href: string
}

/**
 * TODO(Fabian): there are no official handles yet.
 * These example.com URLs are placeholders so the site does not point at someone else's account.
 */
export const socialLinks: SocialLink[] = [
  { id: "x", label: "X", href: "https://example.com/TODO-xcoin-x" },
  { id: "telegram", label: "Telegram", href: "https://example.com/TODO-xcoin-telegram" },
  { id: "discord", label: "Discord", href: "https://example.com/TODO-xcoin-discord" },
  { id: "github", label: "GitHub", href: "https://example.com/TODO-xcoin-github" },
]
