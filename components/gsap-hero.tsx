"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLanguage } from "@/lib/language-context"

gsap.registerPlugin(ScrollTrigger)

export function GsapHero() {
  const { t } = useLanguage()
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      })

      // Subtitle animation
      gsap.from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      })

      // Image parallax effect
      gsap.to(imageRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={heroRef} className="relative min-h-[600px] overflow-hidden">
      <div
        ref={imageRef}
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: "url(/placeholder.svg?height=800&width=1600&query=elegant+catering+food+spread)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      <div className="container mx-auto px-4 py-32">
        <div className="max-w-3xl">
          <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
            {t("hero.title")}
          </h1>
          <p ref={subtitleRef} className="text-xl md:text-2xl text-muted-foreground">
            {t("hero.subtitle")}
          </p>
        </div>
      </div>
    </div>
  )
}
