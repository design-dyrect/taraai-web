'use client'

import { useEffect, useRef } from 'react'
import { DemoButton, Pill } from './bits'
import { steps } from '@/content/home'
import './golive.css'

/*
  Go live: "the light rises as you automate".
  Desktop (wide and tall enough, motion allowed): the section is tall and its stage is sticky. Scroll progress p (0..1)
  is written to --p on the section; CSS turns it into the sun's rise, the dawn and the ember night. Steps light at fixed
  points of p, exactly when the spark on the connector reaches their number.
  Phones and short screens: no pinning; each step lights as its number crosses a line just below the viewport centre.
  Reduced motion or no JS: everything is lit and static (CSS only hides states under .js + no-preference).
*/

/** p at which steps 1..4 light. Step 4 (automation on) is also the middle of the fade into ember night. */
const T = [0.03, 0.26, 0.49, 0.72] as const
const MQ_MOTION = '(prefers-reduced-motion: no-preference)'
const MQ_PIN = '(min-width: 960px) and (min-height: 700px)'
const MQ_ROW = '(min-width: 960px)'

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

export function GoLive() {
  const secRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const numRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const sec = secRef.current
    const stage = stageRef.current
    if (!sec || !stage) return
    const motion = window.matchMedia(MQ_MOTION)
    const pin = window.matchMedia(MQ_PIN)
    const row = window.matchMedia(MQ_ROW)
    const items = Array.from(sec.querySelectorAll<HTMLElement>('.gl__step'))
    const nums = items.map((li) => li.querySelector<HTMLElement>('.gl__num'))
    const links = items.map((li) => li.querySelector<HTMLElement>('.gl__link'))
    const list = sec.querySelector<HTMLElement>('.gl__steps')

    let raf = 0
    let lastStep = -1
    let lastDark = false
    let lastStatic: boolean | null = null
    const fills = [0, 0, 0]

    const fromP = (p: number) => {
      for (let i = 0; i < 3; i++) fills[i] = clamp01((p - T[i]) / (T[i + 1] - T[i]))
      return T.filter((t) => p >= t).length
    }

    const render = (step: number, dark: boolean, isStatic = false) => {
      links.forEach((l, i) => { if (l && i < 3) l.style.setProperty('--l', fills[i].toFixed(4)) })
      if (step !== lastStep || isStatic !== lastStatic) {
        lastStep = step
        lastStatic = isStatic
        sec.dataset.step = String(step)
        items.forEach((li, i) => {
          li.classList.toggle('is-lit', i < step)
          li.classList.toggle('is-now', i === step - 1)
          // Static (reduced motion): every step is shown as done, so none is announced as the current one.
          if (!isStatic && i === step - 1) li.setAttribute('aria-current', 'step')
          else li.removeAttribute('aria-current')
        })
        if (numRef.current) numRef.current.textContent = String(Math.max(1, step))
      }
      if (dark !== lastDark) {
        lastDark = dark
        // Step 4 is now a light ember sunrise, so the nav stays light
        delete stage.dataset.navDark
        // The nav reads [data-nav-dark] on scroll; nudge it so it switches in the same frame the stage turns dark.
        window.dispatchEvent(new Event('scroll'))
      }
    }

    const update = () => {
      raf = 0
      if (!motion.matches) {
        sec.style.removeProperty('--p')
        fills.fill(1)
        render(4, false, true)
        return
      }
      const vh = window.innerHeight
      const r = sec.getBoundingClientRect()
      if (r.bottom < -vh || r.top > vh * 2) return // far off screen: keep the last state
      if (pin.matches) {
        const p = clamp01(-r.top / Math.max(1, r.height - vh))
        sec.style.setProperty('--p', p.toFixed(4))
        const step = fromP(p)
        render(step, step === 4)
        return
      }
      sec.style.removeProperty('--p')
      if (row.matches && list) {
        // Short desktop screens: the row lights left to right while it rises from 80% to 25% of the viewport.
        const lr = list.getBoundingClientRect()
        const q = clamp01((vh * 0.8 - lr.top) / (vh * 0.55))
        render(fromP(q * T[3]), false)
        return
      }
      // Phones: a step lights when its number crosses the reading line; the connector fills towards the next number.
      const line = vh * 0.55
      const ys = nums.map((n) => { if (!n) return Infinity; const b = n.getBoundingClientRect(); return b.top + b.height / 2 })
      for (let i = 0; i < 3; i++) fills[i] = clamp01((line - ys[i]) / Math.max(1, ys[i + 1] - ys[i]))
      render(ys.filter((y) => y <= line).length, false)
    }

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    motion.addEventListener('change', onScroll)
    pin.addEventListener('change', onScroll)
    row.addEventListener('change', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      motion.removeEventListener('change', onScroll)
      pin.removeEventListener('change', onScroll)
      row.removeEventListener('change', onScroll)
      cancelAnimationFrame(raf)
      delete stage.dataset.navDark
      if (lastDark) window.dispatchEvent(new Event('scroll')) // let the nav leave its dark state
    }
  }, [])

  return (
    <section ref={secRef} id="go-live" className="gl" aria-labelledby="gl-title">
      <div ref={stageRef} className="gl__stage">
        <div className="gl__sky" aria-hidden="true">
          <i className="gl__dawn" />
          <i className="gl__night" />
          <i className="gl__sun"><i className="gl__halo" /><i className="gl__core" /></i>
          <i className="gl__floor" />
          <i className="gl__grain" />
        </div>

        <div className="container gl__inner">
          <div className="section-head section-head--center gl__head reveal">
            <Pill>Warranty support automation setup</Pill>
            <h2 id="gl-title" className="h2">Start automating warranty claims in four steps</h2>
            <span className="gl__meta" aria-hidden="true"><i />Step <b ref={numRef}>1</b> of 4</span>
          </div>

          <ol className="gl__steps">
            {steps.map((s, i) => (
              <li key={s.title} className="gl__step">
                <span className="gl__num">{i + 1}</span>
                {i < steps.length - 1 && <span className="gl__link" aria-hidden="true"><i /><b /></span>}
                <div className="gl__card">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  {s.mode && <span className={`chip ${i === steps.length - 1 ? 'chip--ember' : 'chip--ink'} gl__mode`}>{s.mode}</span>}
                </div>
              </li>
            ))}
          </ol>

          <div className="gl__cta">
            <DemoButton />
            <p>You stay in recommend-only mode until you choose to switch automation on.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
