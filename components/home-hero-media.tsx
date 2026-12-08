"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Desktop loads the compressed hero video only when the section is near the viewport.
 * Phones keep the poster unless the visitor presses play, because no smaller mobile file exists.
 */
export default function HomeHeroMedia({ playLabel }: { playLabel: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [loadVideo, setLoadVideo] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setIsDesktop(media.matches && !reduced.matches)
    sync()
    media.addEventListener("change", sync)
    reduced.addEventListener("change", sync)
    return () => {
      media.removeEventListener("change", sync)
      reduced.removeEventListener("change", sync)
    }
  }, [])

  useEffect(() => {
    const node = videoRef.current
    if (!node || !isDesktop) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setLoadVideo(true)
          observer.disconnect()
        }
      },
      { rootMargin: "200px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [isDesktop])

  useEffect(() => {
    if (loadVideo) videoRef.current?.play().catch(() => undefined)
  }, [loadVideo])

  return (
    <div className="absolute inset-0 -z-10">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        poster="/xcoin-vid-poster.jpg"
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
      >
        {loadVideo ? <source src="/xcoin-vid-compressed.mp4" type="video/mp4" /> : null}
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-[#070b14]" />
      {!loadVideo ? (
        <button
          type="button"
          className="absolute bottom-8 right-6 rounded-full border border-white/30 bg-black/50 px-4 py-2 text-sm text-white md:hidden"
          onClick={() => setLoadVideo(true)}
        >
          {playLabel}
        </button>
      ) : null}
    </div>
  )
}
