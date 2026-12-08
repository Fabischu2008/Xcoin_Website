"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Coins, Rocket } from "lucide-react"
import type { Locale } from "@/lib/i18n/config"
import { localizePath } from "@/lib/i18n/config"

const copy = {
  en: {
    left: [
      "Privacy by Default",
      "Fully Hidden Transactions",
      "10,000+ TPS",
      "View Keys for Audits",
      "Energy-Efficient by Design",
      "Ring Signatures",
    ],
    right: [
      "Quantum-Safe Security",
      "Fixed Supply: 21M Coins",
      "DAO-Governed",
      "Unlinkable Outputs",
      "Untraceable Transactions",
      "AES-256-GCM encryption",
    ],
    title: "The Future of Financial Privacy Starts Here",
    primary: "How to use",
    secondary: "Explore Xcoin",
    description:
      "Xcoin isn't just another coin. It's a next-generation privacy cryptocurrency designed for total anonymity, quantum resistance, and real-world utility. The Xcoin blockchain is built on a unique foundation of cutting-edge innovations, including quantum-safe cryptography, zero-knowledge proofs, and breakthrough privacy technology. Discover the cryptographic building blocks that make Xcoin unstoppable.",
  },
  de: {
    left: [
      "Privatsphäre als Standard",
      "Vollständig verborgene Transaktionen",
      "10.000+ TPS",
      "View Keys für Prüfungen",
      "Energiesparend gebaut",
      "Ringsignaturen",
    ],
    right: [
      "Quantensichere Kryptografie",
      "Feste Menge: 21 Mio. Münzen",
      "DAO-verwaltet",
      "Nicht verknüpfbare Outputs",
      "Nicht nachverfolgbare Transaktionen",
      "AES-256-GCM-Verschlüsselung",
    ],
    title: "Die Zukunft der finanziellen Privatsphäre beginnt hier",
    primary: "So wird es genutzt",
    secondary: "Xcoin entdecken",
    description:
      "Xcoin ist nicht einfach eine weitere Coin. Es ist eine Privatsphäre-Kryptowährung der nächsten Generation, gebaut für vollständige Anonymität, Quantenresistenz und Nutzen im Alltag. Die Xcoin-Blockchain steht auf einem eigenen Fundament aus quantensicherer Kryptografie, Zero-Knowledge-Proofs und Privatsphäre-Technik. Entdecke die kryptografischen Bausteine, die Xcoin unaufhaltsam machen.",
  },
} as const

export default function Hero({ locale }: { locale: Locale }) {
  const text = copy[locale]
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const handleLoadedMetadataRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isMobile) {
      video.load()
      const handleLoadedMetadata = () => {
        setIsLoaded(true)
        video.play().catch(() => {
          setIsLoaded(true)
        })
      }
      handleLoadedMetadataRef.current = handleLoadedMetadata
      video.addEventListener("loadedmetadata", handleLoadedMetadata, { once: true })

      const handleTimeUpdate = () => {
        if (video.duration && video.currentTime >= video.duration - 0.1) {
          video.currentTime = 0
        }
      }
      video.addEventListener("timeupdate", handleTimeUpdate)

      return () => {
        video.removeEventListener("timeupdate", handleTimeUpdate)
        if (handleLoadedMetadataRef.current) {
          video.removeEventListener("loadedmetadata", handleLoadedMetadataRef.current)
          handleLoadedMetadataRef.current = null
        }
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.load()
            const handleLoadedMetadata = () => {
              setIsLoaded(true)
              video.play().catch(() => {
                setIsLoaded(true)
              })
            }
            handleLoadedMetadataRef.current = handleLoadedMetadata
            video.addEventListener("loadedmetadata", handleLoadedMetadata, { once: true })
            observer.disconnect()
          }
        })
      },
      { rootMargin: "50px", threshold: 0.1 },
    )

    observer.observe(video)

    const handleTimeUpdate = () => {
      if (video.duration && video.currentTime >= video.duration - 0.1) {
        video.currentTime = 0
      }
    }
    video.addEventListener("timeupdate", handleTimeUpdate)

    return () => {
      observer.disconnect()
      video.removeEventListener("timeupdate", handleTimeUpdate)
      if (handleLoadedMetadataRef.current) {
        video.removeEventListener("loadedmetadata", handleLoadedMetadataRef.current)
        handleLoadedMetadataRef.current = null
      }
    }
  }, [isMobile])

  const primaryHref = localizePath(locale, "/waitlist")
  const secondaryHref = localizePath(locale, "/overview")

  return (
    <section className="hero-section">
      <div className="hero-video-container">
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          autoPlay
          preload={isMobile ? "auto" : "none"}
          className="hero-video"
          style={{ opacity: isLoaded ? 1 : 0 }}
        >
          <source src="/vid/city-1.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />
        <div className="hero-gradient" />
      </div>

      <div className="hero-content">
        <div className="hero-inner">
          <div className="hero-features">
            <div className="hero-feature-column">
              {text.left.map((item) => (
                <div key={item} className="hero-feature-item">
                  {item}
                </div>
              ))}
            </div>
            <div className="hero-feature-column">
              {text.right.map((item) => (
                <div key={item} className="hero-feature-item">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="hero-main">
            <h1 className="hero-title">{text.title}</h1>

            <div className="hidden md:flex flex-col gap-2 hero-buttons-container">
              <Link href={primaryHref} className="hero-button hero-button-primary" aria-label={text.primary}>
                <div className="button-inner-row">
                  <p className="p-reg">{text.primary}</p>
                  <Coins className="w-6 h-6" />
                </div>
                <div className="button-bg"></div>
              </Link>
              <Link href={secondaryHref} className="hero-button hero-button-secondary" aria-label={text.secondary}>
                <div className="button-inner-row">
                  <p className="p-reg">{text.secondary}</p>
                  <Rocket className="w-6 h-6" />
                </div>
                <div className="button-bg is--secondary"></div>
              </Link>
            </div>

            <p className="hero-description">{text.description}</p>

            <div className="flex flex-col gap-4 mt-6 w-full items-center px-4 md:hidden">
              <Link href={primaryHref} className="hero-button hero-button-primary w-full max-w-md mx-auto" aria-label={text.primary}>
                <div className="button-inner-row">
                  <p className="p-reg">{text.primary}</p>
                  <Coins className="w-6 h-6" />
                </div>
                <div className="button-bg"></div>
              </Link>
              <Link href={secondaryHref} className="hero-button hero-button-secondary w-full max-w-md mx-auto" aria-label={text.secondary}>
                <div className="button-inner-row">
                  <p className="p-reg">{text.secondary}</p>
                  <Rocket className="w-6 h-6" />
                </div>
                <div className="button-bg is--secondary"></div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
