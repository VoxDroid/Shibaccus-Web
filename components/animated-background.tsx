"use client"

import { useEffect, useRef } from "react"

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasDimensions()
    window.addEventListener("resize", setCanvasDimensions)

    // Create particles
    const particlesArray: Particle[] = []
    const numberOfParticles = 50 // Increased number of particles

    // Check if we're in light or dark mode
    const isLightMode = document.documentElement.classList.contains("light")

    const colors = isLightMode
      ? [
          "rgba(200, 100, 120, 0.15)", // Light rose gold
          "rgba(200, 100, 120, 0.10)", // Lighter rose gold
          "rgba(200, 100, 120, 0.12)", // Medium rose gold
          "rgba(180, 90, 110, 0.15)", // Darker rose gold
          "rgba(220, 110, 130, 0.10)", // Brighter rose gold
        ]
      : [
          "rgba(225, 94, 102, 0.25)", // Rose gold
          "rgba(225, 94, 102, 0.15)", // Lighter rose gold
          "rgba(225, 94, 102, 0.20)", // Medium rose gold
          "rgba(212, 105, 122, 0.25)", // Darker rose gold
          "rgba(240, 98, 146, 0.15)", // Brighter rose gold
        ]

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 4 + 1 // Slightly smaller particles
        this.speedX = Math.random() * 0.4 - 0.2 // Slower movement
        this.speedY = Math.random() * 0.4 - 0.2 // Slower movement
        this.color = colors[Math.floor(Math.random() * colors.length)]
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x > canvas.width) this.x = 0
        else if (this.x < 0) this.x = canvas.width
        if (this.y > canvas.height) this.y = 0
        else if (this.y < 0) this.y = canvas.height
      }

      draw() {
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const init = () => {
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle())
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw subtle gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)

      if (isLightMode) {
        gradient.addColorStop(0, "rgba(250, 245, 245, 0.2)")
        gradient.addColorStop(0.5, "rgba(245, 240, 240, 0.2)")
        gradient.addColorStop(1, "rgba(240, 235, 235, 0.2)")
      } else {
        gradient.addColorStop(0, "rgba(18, 10, 15, 0.2)")
        gradient.addColorStop(0.5, "rgba(15, 8, 12, 0.2)")
        gradient.addColorStop(1, "rgba(12, 6, 10, 0.2)")
      }

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update()
        particlesArray[i].draw()
      }

      // Draw connecting lines with increased opacity
      connectParticles()

      requestAnimationFrame(animate)
    }

    const connectParticles = () => {
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x
          const dy = particlesArray[a].y - particlesArray[b].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 180) {
            // Increased connection distance
            // More visible connections
            const opacity = isLightMode
              ? 0.04 - distance / 6000 // Less visible in light mode
              : 0.08 - distance / 3000 // More visible in dark mode

            // Use rose gold colors for connections
            const lineColor = isLightMode ? `rgba(200, 100, 120, ${opacity})` : `rgba(225, 94, 102, ${opacity})`

            ctx.strokeStyle = lineColor
            ctx.lineWidth = isLightMode ? 0.4 : 0.6 // Thinner lines in light mode
            ctx.beginPath()
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y)
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y)
            ctx.stroke()
          }
        }
      }
    }

    // Check for theme changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "class") {
          // Reinitialize particles with new colors
          particlesArray.length = 0
          init()
        }
      })
    })

    observer.observe(document.documentElement, { attributes: true })

    init()
    animate()

    return () => {
      window.removeEventListener("resize", setCanvasDimensions)
      observer.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 bg-background" style={{ pointerEvents: "none" }} />
}

