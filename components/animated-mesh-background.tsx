"use client"

import { useEffect, useRef } from "react"

export function AnimatedMeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      time += 0.005

      // Clear canvas
      ctx.fillStyle = "transparent"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Create gradient mesh
      const gridSize = 50
      const cols = Math.ceil(canvas.width / gridSize) + 1
      const rows = Math.ceil(canvas.height / gridSize) + 1

      // Draw animated gradient mesh
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize
          const y = j * gridSize

          // Animated wave effect
          const wave1 = Math.sin(x * 0.01 + time) * 20
          const wave2 = Math.cos(y * 0.01 + time) * 20

          const finalX = x + wave1
          const finalY = y + wave2

          // Create gradient based on position
          const hue = (i / cols) * 60 + 160 // Teal to cyan range
          const saturation = 60 + (j / rows) * 20
          const lightness = 85 + Math.sin(time + i + j) * 5

          ctx.fillStyle = `hsla(${hue}, ${saturation}%, ${lightness}%, 0.03)`
          ctx.beginPath()
          ctx.arc(finalX, finalY, 2, 0, Math.PI * 2)
          ctx.fill()

          // Draw connecting lines
          if (i < cols - 1) {
            const nextX = (i + 1) * gridSize + Math.sin((i + 1) * gridSize * 0.01 + time) * 20
            const nextY = y + Math.cos(y * 0.01 + time) * 20

            ctx.strokeStyle = `hsla(${hue}, ${saturation}%, ${lightness}%, 0.02)`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(finalX, finalY)
            ctx.lineTo(nextX, nextY)
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 pointer-events-none" style={{ opacity: 0.4 }} />
}
