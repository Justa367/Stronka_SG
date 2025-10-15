"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Card, CardContent } from "@/components/ui/card"

gsap.registerPlugin(ScrollTrigger)

interface GsapCardsProps {
  cards: Array<{
    title: string
    description: string
    icon: React.ReactNode
  }>
}

export function GsapCards({ cards }: GsapCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        gsap.from(card, {
          y: 100,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
            toggleActions: "play none none reverse",
          },
        })

        // Hover animation
        const hoverTl = gsap.timeline({ paused: true })
        hoverTl.to(card, {
          y: -10,
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out",
        })

        card?.addEventListener("mouseenter", () => hoverTl.play())
        card?.addEventListener("mouseleave", () => hoverTl.reverse())
      })
    }, containerRef)

    return () => ctx.revert()
  }, [cards])

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          ref={(el) => {
            cardsRef.current[index] = el
          }}
        >
          <Card className="h-full border-2 hover:border-primary transition-colors">
            <CardContent className="p-6">
              <div className="mb-4 text-primary">{card.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
              <p className="text-muted-foreground">{card.description}</p>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  )
}
