"use client"

import { useEffect, useRef } from "react"

interface Ripple {
  x: number
  y: number
  radius: number
  maxRadius: number
  opacity: number
  color: string
}

export function RippleEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    setCanvasSize()

    const ripples: Ripple[] = []
    const colors = ["#62b0ba", "#ba6262"]

    const createRipple = (x: number, y: number) => {
      ripples.push({
        x,
        y,
        radius: 0,
        maxRadius: Math.random() * 200 + 100,
        opacity: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    // Create random ripples
    const interval = setInterval(() => {
      createRipple(Math.random() * canvas.width, Math.random() * canvas.height)
    }, 2000)

    const handleClick = (e: MouseEvent) => {
      createRipple(e.clientX, e.clientY)
    }

    window.addEventListener("click", handleClick)
    window.addEventListener("resize", setCanvasSize)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      ripples.forEach((ripple, index) => {
        ripple.radius += 2
        ripple.opacity -= 0.01

        if (ripple.opacity <= 0) {
          ripples.splice(index, 1)
          return
        }

        ctx.beginPath()
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `${ripple.color}${Math.floor(ripple.opacity * 255)
          .toString(16)
          .padStart(2, "0")}`
        ctx.lineWidth = 2
        ctx.stroke()

        // Inner ripple
        if (ripple.radius > 20) {
          ctx.beginPath()
          ctx.arc(ripple.x, ripple.y, ripple.radius - 20, 0, Math.PI * 2)
          ctx.strokeStyle = `${ripple.color}${Math.floor(ripple.opacity * 128)
            .toString(16)
            .padStart(2, "0")}`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      clearInterval(interval)
      window.removeEventListener("click", handleClick)
      window.removeEventListener("resize", setCanvasSize)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ opacity: 0.4 }} />
}
