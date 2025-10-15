"use client"

import { useEffect, useRef } from "react"

export function MeshGradientBg() {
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
    window.addEventListener("resize", setCanvasSize)

    let animationId: number
    let time = 0

    const animate = () => {
      time += 0.005

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Create mesh gradient effect
      const gradient1 = ctx.createRadialGradient(
        canvas.width * 0.2 + Math.sin(time) * 100,
        canvas.height * 0.3 + Math.cos(time * 0.8) * 100,
        0,
        canvas.width * 0.2 + Math.sin(time) * 100,
        canvas.height * 0.3 + Math.cos(time * 0.8) * 100,
        canvas.width * 0.4,
      )
      gradient1.addColorStop(0, "rgba(98, 176, 186, 0.15)")
      gradient1.addColorStop(1, "rgba(98, 176, 186, 0)")

      const gradient2 = ctx.createRadialGradient(
        canvas.width * 0.8 + Math.cos(time * 1.2) * 100,
        canvas.height * 0.6 + Math.sin(time * 0.9) * 100,
        0,
        canvas.width * 0.8 + Math.cos(time * 1.2) * 100,
        canvas.height * 0.6 + Math.sin(time * 0.9) * 100,
        canvas.width * 0.4,
      )
      gradient2.addColorStop(0, "rgba(186, 98, 98, 0.12)")
      gradient2.addColorStop(1, "rgba(186, 98, 98, 0)")

      const gradient3 = ctx.createRadialGradient(
        canvas.width * 0.5 + Math.sin(time * 0.7) * 150,
        canvas.height * 0.8 + Math.cos(time * 1.1) * 150,
        0,
        canvas.width * 0.5 + Math.sin(time * 0.7) * 150,
        canvas.height * 0.8 + Math.cos(time * 1.1) * 150,
        canvas.width * 0.35,
      )
      gradient3.addColorStop(0, "rgba(98, 176, 186, 0.1)")
      gradient3.addColorStop(1, "rgba(98, 176, 186, 0)")

      ctx.fillStyle = gradient1
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = gradient2
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = gradient3
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasSize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} />
}
