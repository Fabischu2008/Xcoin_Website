import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ogImage, siteUrl } from "@/lib/seo"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Xcoin — private, quantum-safe cryptocurrency",
    template: "%s | Xcoin",
  },
  description:
    "Pre-launch site for a private, quantum-safe cryptocurrency. Fixed supply of 21 million coins, created at genesis, no mining.",
  openGraph: {
    type: "website",
    siteName: "Xcoin",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage.url],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#070b14",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/PPNeueMontreal-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="apple-touch-icon" href="/xcoin-logo.png" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
