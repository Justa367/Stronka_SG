"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)

interface GsapTextRevealProps {
  children: string
  className?: string
}

export function GsapTextReveal({ children, className = "" }: GsapTextRevealProps) {
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!textRef.current) return

    const ctx = gsap.context(() => {
      const split = new SplitText(textRef.current, { type: "words,chars" })

      gsap.from(split.chars, {
        opacity: 0,
        y: 50,
        rotateX: -90,
        stagger: 0.02,
        duration: 0.8,
        ease: "back.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top bottom-=100",
          toggleActions: "play none none reverse",
        },
      })
    }, textRef)

    return () => ctx.revert()
  }, [children])

  return (
    <div ref={textRef} className={className}>
      {children}
    </div>
  )
}
