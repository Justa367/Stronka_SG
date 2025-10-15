"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"

gsap.registerPlugin(ScrollTrigger)

interface GsapImageRevealProps {
  src: string
  alt: string
  className?: string
}

export function GsapImageReveal({ src, alt, className = "" }: GsapImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom-=100",
          toggleActions: "play none none reverse",
        },
      })

      tl.from(imageRef.current, {
        scale: 1.3,
        duration: 1.5,
        ease: "power3.out",
      }).to(
        overlayRef.current,
        {
          xPercent: 100,
          duration: 1.2,
          ease: "power4.inOut",
        },
        0.3,
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div ref={imageRef} className="w-full h-full">
        <Image src={src || "/placeholder.svg"} alt={alt} fill className="object-cover" />
      </div>
      <div ref={overlayRef} className="absolute inset-0 bg-primary z-10" />
    </div>
  )
}
