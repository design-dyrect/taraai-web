'use client'

import { useEffect, useRef } from 'react'

/**
 * Hero background: Tara is listening.
 * Soft rings ripple out from the conversation on the phone, like a voice spreading out.
 * Rings brighten where the cursor passes, so the page responds without stealing focus.
 * With reduced motion it draws a few still rings.
 */
export function HeroField({ targetSelector }: { targetSelector: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = wrap.current
    const cv = canvas.current
    if (!el || !cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let dpr = 1
    let cx = 0
    let cy = 0
    let maxR = 0
    let raf = 0
    let running = false
    const PERIOD = 2600 // ms between rings
    const LIFE = 9000 // ms a ring takes to reach the edge
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999 }

    const measure = () => {
      const r = el.getBoundingClientRect()
      w = r.width
      h = r.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      const target = document.querySelector(targetSelector)
      if (target) {
        const t = target.getBoundingClientRect()
        cx = t.left + t.width / 2 - r.left
        cy = t.top + t.height * 0.42 - r.top
      } else {
        cx = w * 0.72
        cy = h * 0.5
      }
      maxR = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) * 1.05
    }

    const ring = (radius: number, alpha: number, ember: boolean) => {
      if (radius <= 0 || alpha <= 0.002) return
      const seg = 96
      for (let i = 0; i < seg; i++) {
        const a0 = (i / seg) * Math.PI * 2
        const a1 = ((i + 1) / seg) * Math.PI * 2
        const mx = cx + Math.cos((a0 + a1) / 2) * radius
        const my = cy + Math.sin((a0 + a1) / 2) * radius
        const d = Math.hypot(mx - mouse.sx, my - mouse.sy)
        const boost = Math.max(0, 1 - d / 220)
        const al = alpha * (1 + boost * 3.2)
        ctx.strokeStyle = ember ? `rgba(238,106,44,${Math.min(al * 1.4, 0.7)})` : `rgba(10,10,10,${Math.min(al, 0.4)})`
        ctx.lineWidth = 1 + boost * 0.8
        ctx.beginPath()
        ctx.arc(cx, cy, radius, a0, a1 + 0.002)
        ctx.stroke()
      }
    }

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      mouse.sx += (mouse.x - mouse.sx) * 0.12
      mouse.sy += (mouse.y - mouse.sy) * 0.12

      // Soft glow behind the phone
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 340)
      g.addColorStop(0, 'rgba(238,106,44,0.13)')
      g.addColorStop(1, 'rgba(238,106,44,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)

      if (reduced) {
        for (let k = 1; k <= 5; k++) ring(140 + k * 110, 0.07 - k * 0.009, k === 2)
        return
      }
      const count = Math.ceil(LIFE / PERIOD) + 1
      const base = Math.floor(now / PERIOD)
      for (let k = 0; k < count; k++) {
        const n = base - k
        const age = (now - n * PERIOD) / LIFE
        if (age < 0 || age > 1) continue
        const eased = 1 - Math.pow(1 - age, 1.6)
        const radius = 150 + eased * (maxR - 150)
        const fadeIn = Math.min(1, age / 0.08)
        const alpha = 0.085 * fadeIn * (1 - age)
        ring(radius, alpha, n % 3 === 0)
      }
    }

    const loop = (now: number) => {
      draw(now)
      if (running) raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || reduced) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      if (mouse.sx < -1000) { mouse.sx = mouse.x; mouse.sy = mouse.y }
    }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }

    measure()
    draw(performance.now())
    const ro = new ResizeObserver(() => { measure(); draw(performance.now()) })
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(el)
    const host = el.parentElement
    host?.addEventListener('pointermove', onMove)
    host?.addEventListener('pointerleave', onLeave)
    // Re-measure once fonts and the scene have settled
    const t = window.setTimeout(() => { measure(); draw(performance.now()) }, 600)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      host?.removeEventListener('pointermove', onMove)
      host?.removeEventListener('pointerleave', onLeave)
      window.clearTimeout(t)
    }
  }, [targetSelector])

  return (
    <div ref={wrap} className="hero__field" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  )
}
