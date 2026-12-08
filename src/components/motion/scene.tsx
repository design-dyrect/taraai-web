'use client'

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'

/**
 * Drives a looping product animation as a list of timed steps.
 * - Runs only while the scene is on screen.
 * - With prefers-reduced-motion, it jumps to the static end frame (`endStep`) and never advances.
 * The last step in `timings` should be the "fade out" step before the loop restarts.
 */
export function useScene(timings: number[], endStep: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    // ?static shows every scene's end frame (handy for review and screenshots)
    const forced = new URLSearchParams(window.location.search).has('static')
    const apply = () => setReduced(forced || mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (reduced || !visible) return
    const t = window.setTimeout(() => setStep((s) => (s + 1) % timings.length), timings[step])
    return () => window.clearTimeout(t)
  }, [step, visible, reduced, timings])

  const current = reduced ? endStep : step
  return { ref, step: current, out: !reduced && step === timings.length - 1 }
}

/** Fixed-size design canvas, scaled to fit its container so the scene looks identical at any width. */
export function Stage({
  w,
  h,
  label,
  sceneRef,
  bare = false,
  tone,
  children,
}: {
  tone?: 'blue' | 'green' | 'ember' | 'violet'
  w: number
  h: number
  label: string
  sceneRef?: RefObject<HTMLDivElement | null>
  bare?: boolean
  children: ReactNode
}) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / w))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])

  return (
    <div
      ref={(node) => {
        box.current = node
        if (sceneRef) sceneRef.current = node
      }}
      className={bare ? 'stage-bare' : `stage${tone ? ` stage--${tone}` : ''}`}
      style={{ aspectRatio: `${w} / ${h}`, position: 'relative' }}
      role="img"
      aria-label={label}
    >
            <div
        aria-hidden="true"
        style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, transform: `scale(${scale})`, transformOrigin: '0 0' }}
      >
        {children}
      </div>
    </div>
  )
}

/** Pointer that glides to (x, y). With `tap` it shows a click ripple and a small "Click" label. */
export function Cursor({ x, y, tap }: { x: number; y: number; tap?: boolean }) {
  return (
    <div className={`cursor${tap ? ' tap' : ''}`} style={{ left: x, top: y }}>
      <span className="cursor__tap" />
      <svg width="26" height="26" viewBox="0 0 24 24">
        <path d="M5 3l14 7.5-6.2 1.6L10 18.5Z" fill="#0A0A0A" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className="cursor__label">Click</span>
    </div>
  )
}

export const on = (cond: boolean, base = 'pc') => (cond ? `${base} on` : base)

/** A real photo placed on the scene canvas. `pos` is the CSS object-position used to frame the subject. */
export function Photo({ src, x, y, w, h, pos = '50% 50%', className = '' }: { src: string; x: number; y: number; w: number; h: number; pos?: string; className?: string }) {
  return (
    <div className={`photo ${className}`} style={{ left: x, top: y, width: w, height: h }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" decoding="async" style={{ objectPosition: pos }} />
    </div>
  )
}
