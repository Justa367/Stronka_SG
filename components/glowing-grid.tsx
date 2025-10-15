"use client"

import { useEffect, useRef } from "react"

export function GlowingGrid() {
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

    const gridSize = 50
    const glowingCells: Array<{ x: number; y: number; intensity: number; growing: boolean }> = []

    // Initialize some glowing cells
    for (let i = 0; i < 15; i++) {
      glowingCells.push({
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize)),
        intensity: Math.random(),
        growing: Math.random() > 0.5,
      })
    }

    window.addEventListener("resize", setCanvasSize)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw grid
      ctx.strokeStyle = "rgba(98, 176, 186, 0.1)"
      ctx.lineWidth = 1

      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }

      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Update and draw glowing cells
      glowingCells.forEach((cell) => {
        if (cell.growing) {
          cell.intensity += 0.02
          if (cell.intensity >= 1) cell.growing = false
        } else {
          cell.intensity -= 0.02
          if (cell.intensity <= 0) {
            cell.x = Math.floor(Math.random() * (canvas.width / gridSize))
            cell.y = Math.floor(Math.random() * (canvas.height / gridSize))
            cell.growing = true
          }
        }

        const gradient = ctx.createRadialGradient(
          cell.x * gridSize + gridSize / 2,
          cell.y * gridSize + gridSize / 2,
          0,
          cell.x * gridSize + gridSize / 2,
          cell.y * gridSize + gridSize / 2,
          gridSize * 2,
        )

        gradient.addColorStop(0, `rgba(98, 176, 186, ${cell.intensity * 0.4})`)
        gradient.addColorStop(0.5, `rgba(186, 98, 98, ${cell.intensity * 0.2})`)
        gradient.addColorStop(1, "rgba(98, 176, 186, 0)")

        ctx.fillStyle = gradient
        ctx.fillRect(cell.x * gridSize - gridSize, cell.y * gridSize - gridSize, gridSize * 3, gridSize * 3)
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasSize)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ opacity: 0.5 }} />
}
