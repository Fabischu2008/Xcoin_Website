import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { isLocale, type Locale } from "@/lib/i18n/config"

function localeFromReferer(request: NextRequest): Locale | null {
  const referer = request.headers.get("referer")
  if (!referer) return null
  try {
    const path = new URL(referer).pathname
    const segment = path.split("/")[1]
    return segment && isLocale(segment) ? segment : null
  } catch {
    return null
  }
}

function preferredLocale(request: NextRequest): Locale {
  return localeFromReferer(request) ?? (/\bde\b/i.test(request.headers.get("accept-language") || "") ? "de" : "en")
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname.startsWith("/api")) return NextResponse.next()

  const segment = pathname.split("/")[1]
  const hasLocale = Boolean(segment && isLocale(segment))

  if (!hasLocale) {
    const locale = preferredLocale(request)
    const url = request.nextUrl.clone()
    url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`
    return NextResponse.redirect(url)
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-pathname", pathname)
  requestHeaders.set("x-locale", segment)
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
}
