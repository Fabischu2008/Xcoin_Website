import type { MetadataRoute } from "next"
import { readdirSync, statSync } from "fs"
import path from "path"
import { siteUrl } from "@/lib/seo"

function routesFromLocaleDir(dir: string, prefix = ""): string[] {
  const found: string[] = []
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry)
    if (statSync(full).isDirectory()) {
      found.push(...routesFromLocaleDir(full, `${prefix}/${entry}`))
    } else if (entry === "page.tsx") {
      found.push(prefix || "")
    }
  }
  return found
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = path.join(process.cwd(), "app", "[locale]")
  const routes = routesFromLocaleDir(base)
  const now = new Date()

  return routes.flatMap((route) => {
    const en = `${siteUrl}/en${route}`
    const de = `${siteUrl}/de${route}`
    const item = (url: string, locale: "en" | "de"): MetadataRoute.Sitemap[number] => ({
      url,
      lastModified: now,
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : 0.7,
      alternates: { languages: { en, de } },
    })
    return [item(en, "en"), item(de, "de")]
  })
}
