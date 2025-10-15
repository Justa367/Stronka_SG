"use client"

import { useEffect, useRef } from "react"

export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Animated waves
    const waves = [
      { y: 0, length: 0.01, amplitude: 100, frequency: 0.002 },
      { y: 0, length: 0.015, amplitude: 80, frequency: 0.003 },
      { y: 0, length: 0.02, amplitude: 60, frequency: 0.004 },
    ]

    let animationId: number
    let frame = 0

    const animate = () => {
      frame += 0.5
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      waves.forEach((wave, index) => {
        ctx.beginPath()
        ctx.moveTo(0, canvas.height / 2)

        for (let x = 0; x < canvas.width; x++) {
          const y = canvas.height / 2 + Math.sin(x * wave.length + frame * wave.frequency) * wave.amplitude
          ctx.lineTo(x, y)
        }

        ctx.lineTo(canvas.width, canvas.height)
        ctx.lineTo(0, canvas.height)
        ctx.closePath()

        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)

        if (index === 0) {
          gradient.addColorStop(0, "rgba(98, 176, 186, 0.15)")
          gradient.addColorStop(1, "rgba(98, 176, 186, 0.05)")
        } else if (index === 1) {
          gradient.addColorStop(0, "rgba(186, 98, 98, 0.12)")
          gradient.addColorStop(1, "rgba(186, 98, 98, 0.03)")
        } else {
          gradient.addColorStop(0, "rgba(98, 176, 186, 0.08)")
          gradient.addColorStop(1, "rgba(98, 176, 186, 0.02)")
        }

        ctx.fillStyle = gradient
        ctx.fill()
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity: 0.6 }} />
}
