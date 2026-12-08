import { getUi } from "@/lib/i18n/ui"
import type { Locale } from "@/lib/i18n/config"

export default function RiskDisclaimer({ locale, className = "" }: { locale: Locale; className?: string }) {
  const text = getUi(locale).risk
  return <p className={`text-xs leading-relaxed text-white/70 ${className}`}>{text}</p>
}
