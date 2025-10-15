"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface GsapCounterProps {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
  className?: string
}

export function GsapCounter({ end, duration = 2, suffix = "", prefix = "", className = "" }: GsapCounterProps) {
  const counterRef = useRef<HTMLSpanElement>(null)
  const valueRef = useRef({ value: 0 })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(valueRef.current, {
        value: end,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: counterRef.current,
          start: "top bottom-=100",
          toggleActions: "play none none reverse",
        },
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = `${prefix}${Math.round(valueRef.current.value)}${suffix}`
          }
        },
      })
    }, counterRef)

    return () => ctx.revert()
  }, [end, duration, suffix, prefix])

  return (
    <span ref={counterRef} className={className}>
      0
    </span>
  )
}
