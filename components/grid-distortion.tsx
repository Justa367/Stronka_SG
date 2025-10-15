"use client"

import { useEffect, useRef } from "react"

interface GridDistortionProps {
  imageSrc?: string
  grid?: number
  mouse?: number
  strength?: number
  relaxation?: number
  className?: string
}

export function GridDistortion({
  imageSrc = "https://picsum.photos/1920/1080?grayscale",
  grid = 10,
  mouse = 0.1,
  strength = 0.15,
  relaxation = 0.9,
  className = "",
}: GridDistortionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const gridPointsRef = useRef<{ x: number; y: number; vx: number; vy: number; ox: number; oy: number }[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = "anonymous"
    img.src = imageSrc
    imageRef.current = img

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initGrid()
    }

    const initGrid = () => {
      gridPointsRef.current = []
      const cols = grid
      const rows = Math.floor((canvas.height / canvas.width) * grid)

      for (let i = 0; i <= rows; i++) {
        for (let j = 0; j <= cols; j++) {
          const x = (j / cols) * canvas.width
          const y = (i / rows) * canvas.height
          gridPointsRef.current.push({
            x,
            y,
            ox: x,
            oy: y,
            vx: 0,
            vy: 0,
          })
        }
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    const animate = () => {
      if (!ctx || !imageRef.current || !imageRef.current.complete) {
        requestAnimationFrame(animate)
        return
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update grid points
      gridPointsRef.current.forEach((point) => {
        const dx = mouseRef.current.x - point.x
        const dy = mouseRef.current.y - point.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const maxDist = canvas.width * mouse

        if (dist < maxDist) {
          const force = (1 - dist / maxDist) * strength
          point.vx += (dx / dist) * force * 10
          point.vy += (dy / dist) * force * 10
        }

        // Apply relaxation
        point.vx += (point.ox - point.x) * (1 - relaxation)
        point.vy += (point.oy - point.y) * (1 - relaxation)

        // Apply velocity
        point.x += point.vx
        point.y += point.vy

        // Damping
        point.vx *= 0.95
        point.vy *= 0.95
      })

      // Draw distorted image
      const cols = grid
      const rows = Math.floor((canvas.height / canvas.width) * grid)

      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          const idx = i * (cols + 1) + j
          const p1 = gridPointsRef.current[idx]
          const p2 = gridPointsRef.current[idx + 1]
          const p3 = gridPointsRef.current[idx + cols + 2]
          const p4 = gridPointsRef.current[idx + cols + 1]

          if (!p1 || !p2 || !p3 || !p4) continue

          const sx = (j / cols) * imageRef.current.width
          const sy = (i / rows) * imageRef.current.height
          const sw = imageRef.current.width / cols
          const sh = imageRef.current.height / rows

          ctx.save()
          ctx.beginPath()
          ctx.moveTo(p1.x, p1.y)
          ctx.lineTo(p2.x, p2.y)
          ctx.lineTo(p3.x, p3.y)
          ctx.lineTo(p4.x, p4.y)
          ctx.closePath()
          ctx.clip()

          ctx.drawImage(imageRef.current, sx, sy, sw, sh, p1.x, p1.y, p2.x - p1.x, p4.y - p1.y)
          ctx.restore()
        }
      }

      requestAnimationFrame(animate)
    }

    img.onload = () => {
      resizeCanvas()
      animate()
    }

    window.addEventListener("resize", resizeCanvas)
    canvas.addEventListener("mousemove", handleMouseMove)

    resizeCanvas()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      canvas.removeEventListener("mousemove", handleMouseMove)
    }
  }, [imageSrc, grid, mouse, strength, relaxation])

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} />
}
