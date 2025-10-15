"use client"

import { useEffect, useRef } from "react"

export function DotsPattern() {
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

    const dots: { x: number; y: number; vx: number; vy: number; radius: number }[] = []
    const spacing = 40
    const dotRadius = 2

    // Create grid of dots
    for (let x = 0; x < canvas.width; x += spacing) {
      for (let y = 0; y < canvas.height; y += spacing) {
        dots.push({
          x: x + Math.random() * 10,
          y: y + Math.random() * 10,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: dotRadius,
        })
      }
    }

    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener("mousemove", handleMouseMove)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      dots.forEach((dot, i) => {
        // Move dots slightly
        dot.x += dot.vx
        dot.y += dot.vy

        // Bounce off edges
        if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1
        if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1

        // Mouse interaction
        const dx = mouseX - dot.x
        const dy = mouseY - dot.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 150) {
          const force = (150 - distance) / 150
          dot.x -= dx * force * 0.03
          dot.y -= dy * force * 0.03
        }

        // Draw dot
        const gradient = ctx.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, dot.radius * 2)
        gradient.addColorStop(0, "rgba(98, 176, 186, 0.8)")
        gradient.addColorStop(1, "rgba(98, 176, 186, 0)")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
        ctx.fill()

        // Connect nearby dots
        dots.slice(i + 1).forEach((otherDot) => {
          const dx = otherDot.x - dot.x
          const dy = otherDot.y - dot.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < spacing * 2) {
            const opacity = (1 - distance / (spacing * 2)) * 0.3
            ctx.strokeStyle = `rgba(98, 176, 186, ${opacity})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(dot.x, dot.y)
            ctx.lineTo(otherDot.x, otherDot.y)
            ctx.stroke()
          }
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-40" />
}
