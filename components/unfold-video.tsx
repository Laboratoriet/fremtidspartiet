'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

/**
 * The prototype on a folding phone: closed on the list of cases, then opened
 * on one case. Plays once each time it scrolls into view and rests on the
 * open phone. With reduced motion there is no video, only the open phone.
 */
export function UnfoldVideo({ alt }: { alt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Autoplay can be refused (low power mode); the poster then stays
          video.play().catch(() => {})
        } else {
          video.pause()
          video.currentTime = 0
        }
      },
      { threshold: 0.6 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <video
        ref={videoRef}
        muted
        playsInline
        preload="metadata"
        poster="/images/duo-utbrett-start.webp"
        aria-label={alt}
        className="size-full object-cover motion-reduce:hidden"
      >
        <source src="/images/duo-utbrett.mp4" type="video/mp4" />
      </video>
      <Image
        src="/images/duo-utbrett-slutt.webp"
        alt={alt}
        width={1440}
        height={960}
        sizes="(min-width: 1024px) 70vw, 100vw"
        className="hidden size-full object-cover motion-reduce:block"
      />
    </>
  )
}
