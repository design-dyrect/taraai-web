'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icon'

/**
 * Setup steps that light up in order (1 → 2 → 3 → 4) the first time they scroll into view:
 * each number fills, the line to the next one draws, then the next step appears.
 * Runs once. With ?static or reduced motion, everything is shown at once.
 */
export function SetupSteps({ items }: { items: readonly { title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('static')) {
      setK(items.length + 1)
      return
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [items.length])

  useEffect(() => {
    if (!started || k > items.length) return
    const t = window.setTimeout(() => setK((v) => v + 1), k === 0 ? 200 : 850)
    return () => window.clearTimeout(t)
  }, [started, k, items.length])

  return (
    <div ref={ref}>
      <ol className="hw-steps">
        {items.map((s, i) => (
          <li key={s.title} className={`${k > i ? 'is-on' : ''}${k === i + 1 ? ' is-now' : ''}`}>
            <div className="hw-steps__mark">
              <span className="hw-steps__num">{i + 1}</span>
              {i < items.length - 1 && (
                <span className={`hw-steps__line${k > i + 1 ? ' is-full' : k > i ? ' is-drawing' : ''}`} aria-hidden="true">
                  <i />
                  <Icon name="arrowRight" size={16} />
                </span>
              )}
            </div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <p className={`hw-next${k > items.length ? ' is-on' : ''}`}><span className="icon-tile"><Icon name="sliders" size={16} /></span>Then let Tara handle more, one claim type at a time, when you&rsquo;re ready.</p>
    </div>
  )
}
