export const locales = ["en", "de"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "en"

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "de"
}

/** Prefix an in-site path with the locale. Hash and external URLs are unchanged. */
export function localizePath(locale: Locale, path: string): string {
  if (!path.startsWith("/")) return path
  if (path === "/") return `/${locale}`
  return `/${locale}${path}`
}

export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const parts = pathname.split("/")
  const maybe = parts[1]
  if (maybe && isLocale(maybe)) {
    const rest = `/${parts.slice(2).join("/")}`.replace(/\/$/, "")
    return { locale: maybe, path: rest === "" ? "/" : rest }
  }
  return { locale: defaultLocale, path: pathname || "/" }
}

export function swapLocale(pathname: string, next: Locale): string {
  const { path } = splitLocale(pathname)
  return localizePath(next, path)
}
