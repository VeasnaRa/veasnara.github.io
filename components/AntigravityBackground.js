'use client'

import { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import siteConfig from '../site.config'

// Palette adapted to the site's accent system (sky -> violet -> rose -> amber -> mint)
// Deep enough to show crisp circular dash-dots without overpowering page text.
const LIGHT_PALETTE = [
  [37, 99, 235],   // blue-600
  [109, 40, 217],  // violet-700
  [225, 29, 72],   // rose-600
  [217, 119, 6],   // amber-600
  [5, 150, 105],   // emerald-600
]

const DARK_PALETTE = [
  [125, 211, 252], // sky-300
  [196, 181, 253], // violet-300
  [253, 164, 175], // rose-300
  [252, 211, 77],  // amber-300
  [110, 231, 183], // emerald-300
]

function samplePalette(palette, t) {
  const n = palette.length
  const wrapped = ((t % 1) + 1) % 1
  const scaled = wrapped * n
  const idx = Math.floor(scaled)
  const next = (idx + 1) % n
  const frac = scaled - idx
  const c1 = palette[idx]
  const c2 = palette[next]
  return [
    Math.round(c1[0] + (c2[0] - c1[0]) * frac),
    Math.round(c1[1] + (c2[1] - c1[1]) * frac),
    Math.round(c1[2] + (c2[2] - c1[2]) * frac),
  ]
}

export default function AntigravityBackground() {
  const canvasRef = useRef(null)
  const { resolvedTheme } = useTheme()
  const themeRef = useRef(resolvedTheme)

  useEffect(() => {
    themeRef.current = resolvedTheme
  }, [resolvedTheme])

  useEffect(() => {
    const config = siteConfig.backgroundEffect
    if (config && config.enabled === false) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles = []
    let animationId = null

    // Pointer starts near upper-center (matching the Antigravity hero focal aura)
    // and smoothly tracks the mouse once the visitor interacts.
    const pointer = {
      x: width * 0.42,
      y: height * 0.36,
      targetX: width * 0.42,
      targetY: height * 0.36,
      active: false,
      lastMoveTime: 0,
    }

    let lastScrollY = window.scrollY
    let scrollVelocity = 0

    const buildParticles = () => {
      // Wide spacing between points while forming a clear circular aura around the cursor
      const spacing = width < 640 ? 62 : 58
      const cols = Math.ceil(width / spacing) + 2
      const rows = Math.ceil(height / spacing) + 2
      const next = []

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = (c - 0.5) * spacing + (Math.random() - 0.5) * spacing * 0.65
          const baseY = (r - 0.5) * spacing + (Math.random() - 0.5) * spacing * 0.65
          next.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            vx: 0,
            vy: 0,
            seed: Math.random() * Math.PI * 2,
            baseRadius: 1.25 + Math.random() * 0.95,
            depth: 0.55 + Math.random() * 0.75,
          })
        }
      }
      particles = next
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildParticles()
    }

    const onPointerMove = (e) => {
      pointer.targetX = e.clientX
      pointer.targetY = e.clientY
      pointer.active = true
      pointer.lastMoveTime = performance.now()
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    const onScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastScrollY
      lastScrollY = currentY
      scrollVelocity = Math.max(-45, Math.min(45, scrollVelocity + delta * 0.35))
    }

    resize()

    const renderFrame = (now) => {
      const t = now * 0.001
      const isDark = themeRef.current === 'dark'
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE

      // Gentle ambient focal drift when idle so the field always feels alive
      if (!pointer.active || now - pointer.lastMoveTime > 4500) {
        pointer.targetX = width * (0.45 + Math.sin(t * 0.28) * 0.14)
        pointer.targetY = height * (0.38 + Math.cos(t * 0.22) * 0.1)
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.08
      pointer.y += (pointer.targetY - pointer.y) * 0.08

      // Smoothly decay scroll impulse
      scrollVelocity *= 0.9

      ctx.clearRect(0, 0, width, height)

      const influenceRadius = Math.min(width, height) * 0.48
      const ringRadius = influenceRadius * 0.48
      const maxRadius = Math.max(influenceRadius, 260)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Subtle organic ambient drift + scroll parallax
        const driftX = Math.sin(t * 0.65 + p.seed) * 4.5 * p.depth
        const driftY = Math.cos(t * 0.55 + p.seed * 1.3) * 4.5 * p.depth
        const homeX = p.baseX + driftX
        const homeY = ((p.baseY - lastScrollY * 0.08 * p.depth) % (height + 80) + (height + 80)) % (height + 80) - 40 + driftY

        const dx = homeX - pointer.x
        const dy = homeY - pointer.y
        const dist = Math.hypot(dx, dy) || 0.001

        let targetX = homeX
        let targetY = homeY
        let energy = 0

        if (dist < maxRadius) {
          // Bell-shaped energy peaking along the Antigravity orbital ring
          const normalized = dist / maxRadius
          const radialFalloff = 1 - normalized
          const ringBand = Math.exp(-Math.pow((dist - ringRadius) / (maxRadius * 0.38), 2))
          energy = Math.min(1, radialFalloff * 0.55 + ringBand * 0.75)

          // Gentle outward repulsion + subtle orbital swirl around cursor
          const push = (1 - normalized) * 26 * p.depth
          const nx = dx / dist
          const ny = dy / dist
          const swirl = ringBand * 10
          targetX = homeX + nx * push - ny * swirl
          targetY = homeY + ny * push + nx * swirl
        }

        // Spring physics toward target position + scroll kick
        p.vx = (p.vx + (targetX - p.x) * 0.14) * 0.76
        p.vy = (p.vy + (targetY - p.y) * 0.14 - scrollVelocity * 0.045 * p.depth) * 0.76
        p.x += p.vx
        p.y += p.vy

        // Angle points radially from the focal center (matching Antigravity's radial dashes)
        const angle = Math.atan2(p.y - pointer.y, p.x - pointer.x)

        // Larger dash-dot size & slightly deeper visibility
        const dashLength = p.baseRadius * 2.0 + energy * 12.5 * p.depth
        const dashWidth = p.baseRadius * (1.15 + energy * 0.8)

        if (energy > 0.08) {
          const colorT = (angle / (Math.PI * 2)) + 0.5 + t * 0.025
          const [r, g, b] = samplePalette(palette, colorT)
          const alpha = isDark
            ? 0.16 + energy * 0.52
            : 0.15 + energy * 0.48
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
        } else {
          const ambientAlpha = isDark ? 0.18 : 0.16
          ctx.strokeStyle = isDark
            ? `rgba(148, 163, 184, ${ambientAlpha})`
            : `rgba(71, 85, 105, ${ambientAlpha})`
        }

        ctx.lineWidth = dashWidth
        ctx.lineCap = 'round'

        const half = dashLength * 0.5
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)

        ctx.beginPath()
        ctx.moveTo(p.x - cos * half, p.y - sin * half)
        ctx.lineTo(p.x + cos * half, p.y + sin * half)
        ctx.stroke()
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame)
      }
    }

    const onVisibilityChange = () => {
      if (document.hidden && animationId !== null) {
        window.cancelAnimationFrame(animationId)
        animationId = null
      } else if (!document.hidden && animationId === null && !reducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame)
      }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)

    animationId = window.requestAnimationFrame(renderFrame)

    return () => {
      if (animationId !== null) window.cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="antigravity-bg fixed inset-0 pointer-events-none z-0 print:hidden"
    />
  )
}
