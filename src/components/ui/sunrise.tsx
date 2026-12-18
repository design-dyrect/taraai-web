'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { DemoButton } from './bits'
import './sunrise.css'

/*
  Light-flood CTA. The story in one scroll:
  - cream (calm space): your team reads "A customer reports a fault." in ink;
  - an ember sun rises behind the words (Tara acting) and "Tara resolves the claim." pulls into focus in cream;
  - the light floods the whole stage (automation takes over the work);
  - the lead line blurs away, night sweeps down from the top (the work is done, the record is settled);
  - the key line settles and the real CTA rises in on the dark, continuing into the dark footer.
  Without JS or with reduced motion the section is a static cream -> ember -> night stack with everything visible.
*/

const LEAD = 'A customer reports a fault.'
const KEY = 'Tara resolves the claim.'

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const seg = (p: number, start: number, dur: number) => clamp01((p - start) / dur)
const p1Out = (t: number) => 1 - (1 - t) * (1 - t)
const p1In = (t: number) => t * t
const p1InOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
const p2In = (t: number) => t * t * t
const p3Out = (t: number) => 1 - Math.pow(1 - t, 4)
const sInOut = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2
const sOut = (t: number) => Math.sin((Math.PI * t) / 2)
const sIn = (t: number) => 1 - Math.cos((Math.PI * t) / 2)

// Desktop values first, phone values second (below 768px)
const TUNE = {
  desk: { s: [0.5, 1, 3, 1.15], y: [0.12, -0.12], apex: 0.58 },
  phone: { s: [0.6, 1.2, 3.6, 1.3], y: [0.08, -0.17], apex: 0.62 },
}

/** Cross-fade weights for three blurred copies + the sharp line: [blur-most, mid, light, sharp]. */
function focusIn(p: number, starts: number[], durs: number[]) {
  const inn = starts.map((s, i) => sInOut(seg(p, s, durs[i] * 0.6)))
  const out = starts.map((s, i) => sInOut(seg(p, s + durs[i] * 0.4, durs[i] * 0.6)))
  return [1 - out[0], inn[0] * (1 - out[1]), inn[1] * (1 - out[2]), inn[2]]
}

export function SunriseCta() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const stage = el.querySelector<HTMLElement>('.sun__stage')!
    const copy = el.querySelector<HTMLElement>('.sun__copy')!
    const lines = el.querySelector<HTMLElement>('.sun__lines--real')!
    const key = lines.querySelector<HTMLElement>('.sun__key')!
    const cta = el.querySelector<HTMLElement>('.sun__cta')!
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqPhone = window.matchMedia('(max-width: 767px)')
    const flat = (navigator.hardwareConcurrency || 8) <= 4

    let live = false
    let raf = 0
    let last = 0
    let cur = 0
    let target = 0
    // Layout measured with transforms ignored (offsetTop/offsetHeight)
    let H = 1
    let keyDy = 0
    let keyEnd = 1
    let keyStays = true

    const progress = () => {
      const r = el.getBoundingClientRect()
      const range = el.offsetHeight - stage.offsetHeight
      return range > 0 ? clamp01(-r.top / range) : 0
    }

    const measure = () => {
      if (!live) return
      H = stage.offsetHeight || window.innerHeight
      const phone = mqPhone.matches
      const navClear = phone ? 84 : 96
      const gap = Math.min(36, Math.max(18, H * 0.03))
      const copyTop = (H - copy.offsetHeight) / 2
      const keyTop = copyTop + lines.offsetTop + key.offsetTop
      const keyH = key.offsetHeight
      const ctaH = cta.offsetHeight
      const bottomPad = 24
      // The key line settles smaller so it and the CTA share the screen; never grows.
      const fit = (H - navClear - bottomPad - gap - ctaH) / keyH
      keyStays = fit >= 0.5
      let ctaTop: number
      if (keyStays) {
        keyEnd = Math.min(phone ? 0.86 : 0.8, fit)
        const groupH = keyH * keyEnd + gap + ctaH
        const groupTop = Math.max(navClear, (H - groupH) / 2)
        keyDy = groupTop - keyTop
        ctaTop = groupTop + keyH * keyEnd + gap
      } else {
        // Very short screens: both will not fit, so the key line lifts and fades and the CTA takes the screen
        // (otherwise the buttons would be clipped below the stage and never reachable).
        keyEnd = 0.9
        keyDy = -0.06 * H
        ctaTop = Math.max(8, Math.max((H - ctaH) / 2, Math.min(navClear, H - bottomPad - ctaH)))
      }
      el.style.setProperty('--cta-top', `${ctaTop - copyTop}px`)
    }

    const render = (p: number) => {
      const t = mqPhone.matches ? TUNE.phone : TUNE.desk
      const s = t.s
      // Sun: rises and grows, swells to fill the stage, then sinks as night falls
      const sunScale =
        s[0] + (s[1] - s[0]) * p1Out(seg(p, 0, 0.24)) + (s[2] - s[1]) * p2In(seg(p, 0.24, 0.18)) + (s[3] - s[2]) * p1In(seg(p, 0.64, 0.32))
      const sunY = t.y[0] + (t.y[1] - t.y[0]) * p1Out(seg(p, 0, 0.3)) + (0.25 - t.y[1]) * p1In(seg(p, 0.64, 0.32))
      const nightY = -1.5 + (t.apex - 1.2 + 1.5) * p1InOut(seg(p, 0.54, 0.3))

      // Key focus pull. Runs a little later than the reference (.165/.225/.285) so the sharp cream line only
      // reaches full opacity once the swelling ember core is behind it (cream on peach would fail contrast).
      const k = flat ? [0, 0, 0, sInOut(seg(p, 0.2, 0.16))] : focusIn(p, [0.205, 0.265, 0.325], [0.055, 0.055, 0.05])
      // Lead: sharp -> blurred (focus-in reversed), then the most blurred copy fades away
      const lf = focusIn(p, [0.53, 0.565, 0.6], [0.045, 0.045, 0.045])
      // Opacity slots: 0 = most blurred, 1 = mid, 2 = light blur, 3 = sharp (the real line)
      const l = flat ? [0, 0, 0, 1 - sInOut(seg(p, 0.53, 0.2))] : [lf[3] * (1 - seg(p, 0.63, 0.12)), lf[2], lf[1], lf[0]]
      const leadE = sIn(seg(p, 0.52, 0.22))
      const keyMove = sInOut(seg(p, 0.74, 0.16))
      if (!keyStays) k[3] *= 1 - keyMove
      const ctaE = p3Out(seg(p, 0.78, 0.14))

      const st = el.style
      st.setProperty('--sun-s', sunScale.toFixed(4))
      st.setProperty('--sun-y', `${(sunY * H).toFixed(1)}px`)
      st.setProperty('--sun-o', (1 - seg(p, 0.76, 0.12)).toFixed(3))
      st.setProperty('--halo-o', (1 - seg(p, 0.56, 0.14)).toFixed(3))
      st.setProperty('--core-o', seg(p, 0.3, 0.12).toFixed(3))
      st.setProperty('--nightg-o', seg(p, 0.62, 0.18).toFixed(3))
      st.setProperty('--night-y', `${(nightY * H).toFixed(1)}px`)
      for (let i = 0; i < 4; i++) {
        st.setProperty(`--k${i}`, k[i].toFixed(3))
        st.setProperty(`--l${i}`, l[i].toFixed(3))
      }
      st.setProperty('--k-s', (1.05 - 0.05 * sOut(seg(p, 0.2, 0.125)) - (1 - keyEnd) * keyMove).toFixed(4))
      st.setProperty('--k-y', `${(keyDy * keyMove).toFixed(1)}px`)
      st.setProperty('--l-s', (1 - 0.05 * leadE).toFixed(4))
      st.setProperty('--l-y', `${(-0.03 * H * leadE).toFixed(1)}px`)
      st.setProperty('--cta-o', ctaE.toFixed(3))
      st.setProperty('--cta-y', `${((1 - ctaE) * 28).toFixed(1)}px`)
      el.classList.toggle('is-cta', ctaE > 0.02)
    }

    // Smoothly follow the scroll position (like a short scrub), stop when settled
    const tick = (now: number) => {
      const dt = Math.min(0.1, last ? (now - last) / 1000 : 1 / 60)
      last = now
      const a = 1 - Math.exp(-dt / 0.1)
      cur += (target - cur) * a
      if (Math.abs(target - cur) < 0.0004) cur = target
      render(cur)
      raf = cur === target ? 0 : requestAnimationFrame(tick)
    }
    const onScroll = () => {
      target = progress()
      if (!raf) {
        last = 0
        raf = requestAnimationFrame(tick)
      }
    }
    const onResize = () => {
      if (!live) return
      measure()
      target = cur = progress()
      render(cur)
    }

    // Keyboard users tabbing into the CTA jump to the end of the scene, where it is visible
    const onFocus = (e: FocusEvent) => {
      if (!live || !cta.contains(e.target as Node) || cur > 0.9) return
      const range = el.offsetHeight - stage.offsetHeight
      const top = el.getBoundingClientRect().top + window.scrollY + range * 0.97
      window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })
      target = cur = progress()
      render(cur)
    }

    const ro = new ResizeObserver(() => onResize())

    const start = () => {
      if (live) return
      live = true
      el.classList.add('is-live')
      if (flat) el.classList.add('is-flat')
      measure()
      target = cur = progress()
      render(cur)
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onResize, { passive: true })
      el.addEventListener('focusin', onFocus)
      ro.observe(stage)
      ro.observe(cta)
      document.fonts?.ready.then(() => live && onResize())
    }
    const stop = () => {
      if (!live) return
      live = false
      cancelAnimationFrame(raf)
      raf = 0
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      el.removeEventListener('focusin', onFocus)
      ro.disconnect()
      el.classList.remove('is-live', 'is-flat', 'is-cta')
      el.removeAttribute('style')
    }
    const sync = () => (mqReduce.matches ? stop() : start())
    sync()
    mqReduce.addEventListener('change', sync)
    mqPhone.addEventListener('change', onResize)
    return () => {
      mqReduce.removeEventListener('change', sync)
      mqPhone.removeEventListener('change', onResize)
      stop()
    }
  }, [])

  const softCopy = (n: 1 | 2 | 3) => (
    <p className={`sun__lines sun__soft sun__soft--${n}`} aria-hidden="true">
      <span className="sun__lead">{LEAD}</span>
      <span className="sun__key">{KEY}</span>
    </p>
  )

  return (
    <section ref={root} id="cta" className="sun" aria-labelledby="cta-title">
      <div className="sun__stage">
        <div className="sun__ground sun__ground--day" aria-hidden="true" />
        <div className="sun__ground sun__ground--core" aria-hidden="true" />
        <div className="sun__ground sun__ground--night" aria-hidden="true" />
        <div className="sun__sun" aria-hidden="true">
          <i className="sun__halo" />
          <i className="sun__core" />
        </div>
        <div className="sun__night" aria-hidden="true"><i /></div>
        <div className="sun__grain" aria-hidden="true" />

        <div className="sun__copy">
          <div className="sun__type">
            {softCopy(1)}
            {softCopy(2)}
            {softCopy(3)}
            <p className="sun__lines sun__lines--real">
              <span className="sun__lead">{LEAD}</span>
              <span className="sun__key">{KEY}</span>
            </p>
          </div>
          <div className="sun__cta" data-nav-dark="1">
            <h2 id="cta-title" className="h2 h2--cta">See how Tara handles a real warranty claim</h2>
            <p className="lead">
              A 30-minute demo: one claim from first message to decision, an exception handed to your team, and the analytics view.
            </p>
            <div className="sun__actions">
              <DemoButton />
              <Link href="/how-it-works" className="btn btn--secondary">See how Tara works</Link>
            </div>
          </div>
        </div>
      </div>
      {/* Night has fallen from p ~ .7 to the end: a static marker the Nav reads (no per-frame attribute toggling) */}
      <div className="sun__navmark" data-nav-dark="1" aria-hidden="true" />
    </section>
  )
}
