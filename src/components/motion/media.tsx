'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/**
 * A real video (or photo) of a customer, with icon-only motion graphics floating above it.
 * - Loads the video only when it gets close to the screen, plays while visible, pauses when not.
 * - Reveals with a clip + scale transition the first time it enters the screen.
 * - Tilts slightly toward the pointer; overlay layers marked data-depth move further, for a sense of depth.
 * - With reduced motion: shows the poster, no tilt, no autoplay.
 */
export function MediaStage({
  video,
  poster,
  pos = '50% 50%',
  ratio = '5 / 4',
  label,
  className = '',
  onVisible,
  clip,
  children,
}: {
  video?: string
  poster: string
  pos?: string
  ratio?: string
  label: string
  className?: string
  onVisible?: (visible: boolean, gone?: boolean) => void
  /** Play only this part of the clip, in seconds: [start, end]. */
  clip?: [number, number]
  children?: ReactNode
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  const [shown, setShown] = useState(false)
  const [reduced, setReduced] = useState(false)
  const visible = useRef(false)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('static'))
  }, [])

  // Load when near, play when visible
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const nearIo = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); nearIo.disconnect() } }, { rootMargin: '600px 0px' })
    // A scene counts as "in view" only once most of it is on screen, so its story starts when the visitor can
    // actually watch it (not while just its top edge peeks in below the hero). Leaving the screen resets it.
    const visIo = new IntersectionObserver(([e]) => {
      const v = vid.current
      const inView = e.isIntersecting && (e.intersectionRatio >= 0.6 || e.intersectionRect.height >= innerHeight * 0.6)
      visible.current = inView
      if (e.intersectionRatio > 0.15) setShown(true)
      onVisible?.(inView, !e.isIntersecting)
      if (!v || reduced) return
      if (inView) v.play().catch(() => {})
      else v.pause()
    }, { threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9] })
    nearIo.observe(el)
    visIo.observe(el)
    return () => { nearIo.disconnect(); visIo.disconnect() }
  }, [reduced, onVisible])

  // Pointer tilt + depth, and scroll parallax
  useEffect(() => {
    const el = wrap.current
    if (!el || reduced) return
    let raf = 0
    const set = (k: string, v: string) => el.style.setProperty(k, v)
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const mx = ((e.clientX - r.left) / r.width) * 2 - 1
      const my = ((e.clientY - r.top) / r.height) * 2 - 1
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => { set('--mx', mx.toFixed(3)); set('--my', my.toFixed(3)) })
    }
    const onLeave = () => { set('--mx', '0'); set('--my', '0') }
    const onScroll = () => {
      const r = el.getBoundingClientRect()
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight))
      set('--sp', p.toFixed(3))
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave); removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [reduced])

  return (
    <div ref={wrap} className={`media${shown ? ' is-shown' : ''} ${className}`} style={{ '--ratio': ratio } as CSSProperties} role="img" aria-label={label}>
      <div className="media__frame">
        {video && near && !reduced ? (
          <video ref={vid} className="media__video" src={video} poster={poster} muted loop playsInline autoPlay preload="auto" onPlay={(e) => { if (!visible.current) e.currentTarget.pause() }}
            onLoadedMetadata={(e) => { if (clip) e.currentTarget.currentTime = clip[0] }}
            onTimeUpdate={(e) => { const v = e.currentTarget; if (clip && (v.currentTime >= clip[1] || v.currentTime < clip[0] - 0.5)) v.currentTime = clip[0] }} style={{ objectPosition: pos }} aria-hidden="true" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="media__video" src={poster} alt="" style={{ objectPosition: pos }} />
        )}
        <div className="media__shade" aria-hidden="true" />
      </div>
      <div className="media__layers" aria-hidden="true">{children}</div>
    </div>
  )
}

/** Tara's mark: an Ember orb. With `talking`, sound bars move beside it. */
export function TaraOrb({ talking = false, size = 44 }: { talking?: boolean; size?: number }) {
  return (
    <span className={`orb${talking ? ' is-talking' : ''}`} style={{ '--s': `${size}px` } as CSSProperties}>
      <span className="orb__core" />
      <span className="orb__bars"><i /><i /><i /><i /><i /></span>
    </span>
  )
}

/** Ember check seal that pops in with a burst ring: the outcome. */
export function Seal({ on, icon }: { on: boolean; icon?: ReactNode }) {
  return (
    <span className={`seal${on ? ' on' : ''}`}>
      <span className="seal__burst" />
      <span className="seal__core">{icon ?? <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path className="seal__tick" d="M20 6 9 17l-5-5" /></svg>}</span>
    </span>
  )
}

/** Pointer that glides to a target and shows a click ripple. Coordinates are relative to its positioned parent. */
export function Pointer({ x, y, click }: { x: number | string; y: number | string; click: boolean }) {
  return (
    <span className={`pointer${click ? ' click' : ''}`} style={{ left: x, top: y }}>
      <span className="pointer__ripple" />
      <svg width="28" height="28" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18.5Z" fill="#0A0A0A" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    </span>
  )
}

/** Simple timed loop that only runs while visible. */
export function useLoop(timings: number[], end: number) {
  const [step, setStep] = useState(0)
  const [visible, setVisible] = useState(false)
  const [still, setStill] = useState(false)
  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('static'))
  }, [])
  useEffect(() => {
    if (still || !visible) return
    const t = window.setTimeout(() => setStep((s) => (s + 1) % timings.length), timings[step])
    return () => window.clearTimeout(t)
  }, [step, visible, still, timings])
  // Start from the first beat each time the scene comes back on screen
  const onVisible = useCallback((v: boolean, gone?: boolean) => { setVisible(v); if (gone) setStep(0) }, [])
  return { step: still ? end : step, setVisible: onVisible, visible }
}
