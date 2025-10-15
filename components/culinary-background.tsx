"use client"

import { useEffect, useRef } from "react"

export function CulinaryBackground() {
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

    // Culinary icons as floating elements
    const icons = [
      { x: 0, y: 0, speed: 0.3, rotation: 0, rotationSpeed: 0.01, type: "fork" },
      { x: 0, y: 0, speed: 0.25, rotation: 0, rotationSpeed: 0.008, type: "knife" },
      { x: 0, y: 0, speed: 0.35, rotation: 0, rotationSpeed: 0.012, type: "spoon" },
      { x: 0, y: 0, speed: 0.28, rotation: 0, rotationSpeed: 0.009, type: "plate" },
      { x: 0, y: 0, speed: 0.32, rotation: 0, rotationSpeed: 0.011, type: "chef-hat" },
    ]

    // Initialize random positions
    icons.forEach((icon) => {
      icon.x = Math.random() * canvas.width
      icon.y = Math.random() * canvas.height
    })

    const drawFork = (x: number, y: number, rotation: number, opacity: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.strokeStyle = `rgba(98, 176, 186, ${opacity})`
      ctx.lineWidth = 2
      ctx.beginPath()
      // Handle
      ctx.moveTo(0, -20)
      ctx.lineTo(0, 20)
      // Prongs
      ctx.moveTo(-8, -20)
      ctx.lineTo(-8, -5)
      ctx.moveTo(-3, -20)
      ctx.lineTo(-3, -5)
      ctx.moveTo(3, -20)
      ctx.lineTo(3, -5)
      ctx.moveTo(8, -20)
      ctx.lineTo(8, -5)
      ctx.stroke()
      ctx.restore()
    }

    const drawKnife = (x: number, y: number, rotation: number, opacity: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.strokeStyle = `rgba(186, 98, 98, ${opacity})`
      ctx.lineWidth = 2
      ctx.beginPath()
      // Handle
      ctx.moveTo(0, 10)
      ctx.lineTo(0, 20)
      // Blade
      ctx.moveTo(-5, -20)
      ctx.lineTo(0, 10)
      ctx.lineTo(5, -20)
      ctx.closePath()
      ctx.stroke()
      ctx.restore()
    }

    const drawSpoon = (x: number, y: number, rotation: number, opacity: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.strokeStyle = `rgba(98, 176, 186, ${opacity})`
      ctx.lineWidth = 2
      ctx.beginPath()
      // Handle
      ctx.moveTo(0, -10)
      ctx.lineTo(0, 20)
      // Bowl
      ctx.arc(0, -15, 6, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()
    }

    const drawPlate = (x: number, y: number, rotation: number, opacity: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.strokeStyle = `rgba(186, 98, 98, ${opacity})`
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(0, 0, 15, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(0, 0, 10, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()
    }

    const drawChefHat = (x: number, y: number, rotation: number, opacity: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.strokeStyle = `rgba(98, 176, 186, ${opacity})`
      ctx.lineWidth = 2
      ctx.beginPath()
      // Base
      ctx.moveTo(-12, 5)
      ctx.lineTo(12, 5)
      // Top
      ctx.moveTo(-10, 5)
      ctx.quadraticCurveTo(-10, -15, 0, -15)
      ctx.quadraticCurveTo(10, -15, 10, 5)
      ctx.stroke()
      ctx.restore()
    }

    let animationId: number

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      icons.forEach((icon) => {
        // Update position
        icon.y += icon.speed
        icon.rotation += icon.rotationSpeed

        // Reset position when off screen
        if (icon.y > canvas.height + 50) {
          icon.y = -50
          icon.x = Math.random() * canvas.width
        }

        // Calculate opacity based on position
        const opacity = Math.min(0.15, ((canvas.height - icon.y) / canvas.height) * 0.15)

        // Draw icon based on type
        switch (icon.type) {
          case "fork":
            drawFork(icon.x, icon.y, icon.rotation, opacity)
            break
          case "knife":
            drawKnife(icon.x, icon.y, icon.rotation, opacity)
            break
          case "spoon":
            drawSpoon(icon.x, icon.y, icon.rotation, opacity)
            break
          case "plate":
            drawPlate(icon.x, icon.y, icon.rotation, opacity)
            break
          case "chef-hat":
            drawChefHat(icon.x, icon.y, icon.rotation, opacity)
            break
        }
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ opacity: 0.4 }} />
}
