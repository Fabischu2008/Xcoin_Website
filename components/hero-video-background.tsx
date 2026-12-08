"use client"

import { useEffect, useRef, useState } from "react"

interface HeroVideoBackgroundProps {
  src: string
  mobileSrc?: string
  poster?: string
  className?: string
}

export default function HeroVideoBackground({ src, mobileSrc, poster = "/xcoin-vid-poster.jpg", className = "" }: HeroVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(false)
  const [source, setSource] = useState(src)

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 767px)")
    const pick = () => setSource(narrow.matches && mobileSrc ? mobileSrc : src)
    pick()
    narrow.addEventListener("change", pick)
    return () => narrow.removeEventListener("change", pick)
  }, [src, mobileSrc])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { rootMargin: "120px" },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active) return
    const video = videoRef.current
    if (!video) return
    video.load()
    video.play().catch(() => undefined)
  }, [active, source])

  return (
    <div className="absolute inset-0 -z-20">
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        preload="none"
        poster={poster}
        className={`h-full w-full object-cover ${className}`}
      >
        {active ? <source src={source} type="video/mp4" /> : null}
      </video>
    </div>
  )
}
