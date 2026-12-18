'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Icon } from './Icon'
import { compareRows, pains, steps } from '@/content/home'

/** True when the user prefers reduced motion, or the page is opened with ?static (review screenshots). */
function useStill() {
  const [still, setStill] = useState(false)
  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).has('static')
    setStill(forced || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])
  return still
}

function useInView<T extends HTMLElement>(threshold = 0.35, once = false) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting)
      if (e.isIntersecting && once) io.disconnect()
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, once])
  return { ref, inView }
}

/* ======================================================================
   Problem: tab strip across the top, one problem at a time below
   ====================================================================== */

export function PainTabs() {
  const [active, setActive] = useState(0)
  const pick = (i: number) => setActive(i)

  return (
    <div className="pt">
      <div className="pt__tabs" role="tablist" aria-label="Problems with manual warranty claims">
        {pains.map((p, i) => (
          <button key={p.id} type="button" role="tab" id={`pt-tab-${p.id}`} aria-selected={i === active} aria-controls={`pt-panel-${p.id}`} className={`pt__tab${i === active ? ' is-active' : ''}`} onClick={() => pick(i)}>
            <span className="pt__bar" aria-hidden="true"><i /></span>
            
            <span className="pt__tabtitle">{p.title}</span>
          </button>
        ))}
      </div>
      <div className="pt__panels">
        {pains.map((p, i) => (
          <div key={p.id} id={`pt-panel-${p.id}`} role="tabpanel" aria-labelledby={`pt-tab-${p.id}`} className={`pt__panel${i === active ? ' is-active' : ''}`}>
            <div className="pt__copy">
              <span className="pt__icon"><Icon name={p.icon} size={20} /></span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
            <div className="pt__visual">
              {p.id === 'customers' && <EmailThread />}
              {p.id === 'manual' && <ManualChecks />}
              {p.id === 'costly' && <CostlyClaim />}
              {p.id === 'late' && <LateSignal />}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* Pain 1: the email chain a customer goes through */
function EmailThread() {
  const mails = [
    { who: 'Support', day: 'Mon', text: 'Thanks for reaching out. Please send a copy of your receipt.' },
    { who: 'You', day: 'Tue', text: 'Attached. The dishwasher is leaking from the bottom.' },
    { who: 'Support', day: 'Thu', text: 'We also need the serial number and photos of the fault.' },
    { who: 'You', day: 'Fri', text: 'Here are the photos. Where do I find the serial?' },
  ]
  return (
    <div className="pv pv-mail">
      <div className="pv__bar"><Icon name="inbox" size={15} /><span>Re: Re: Re: Warranty claim, dishwasher leak</span><span className="pv__chip pv__chip--bad">Day 5 &middot; still open</span></div>
      <ol>
        {mails.map((m, i) => (
          <li key={i} className={m.who === 'You' ? 'is-you' : ''} style={{ '--d': `${i * 450 + 200}ms` } as CSSProperties}>
            <span className="pv-mail__who">{m.who}<small>{m.day}</small></span>
            <span>{m.text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* Pain 2: three systems, two agents, two outcomes */
function ManualChecks() {
  return (
    <div className="pv pv-checks">
      <div className="pv-checks__wins">
        <div className="pv-win" style={{ '--d': '150ms' } as CSSProperties}><span className="pv-win__t">Orders</span><b>Purchased 14 Mar 2025</b><small>Retailer order lookup</small></div>
        <div className="pv-win" style={{ '--d': '450ms' } as CSSProperties}><span className="pv-win__t">Serial lookup</span><b>DW-500 &middot; 2025 batch</b><small>Manufacturing records</small></div>
        <div className="pv-win" style={{ '--d': '750ms' } as CSSProperties}><span className="pv-win__t">Warranty terms.pdf</span><b>Section 4.2, pumps</b><small>Page 11 of 38</small></div>
      </div>
      <p className="pv-checks__q">Same model, same fault, two agents:</p>
      <div className="pv-checks__out">
        <span className="pv__chip pv__chip--ok" style={{ '--d': '1200ms' } as CSSProperties}><Icon name="check" size={13} strokeWidth={2.6} />Agent A: approved</span>
        <span className="pv__chip pv__chip--bad" style={{ '--d': '1500ms' } as CSSProperties}><Icon name="x" size={13} strokeWidth={2.6} />Agent B: rejected</span>
      </div>
    </div>
  )
}

/* Pain 3: a simple fix that became a technician visit */
function CostlyClaim() {
  return (
    <div className="pv pv-cost">
      <div className="pv-cost__code" style={{ '--d': '100ms' } as CSSProperties}><span className="pv-cost__lcd">E21</span><span>Washer shows an error code</span></div>
      <div className="pv-cost__paths">
        <div className="pv-cost__path pv-cost__path--did" style={{ '--d': '600ms' } as CSSProperties}>
          <span className="pv__label">What happened</span>
          <b>Technician visit booked</b>
          <span>Replacement part shipped, return label sent</span>
        </div>
        <div className="pv-cost__path pv-cost__path--fix" style={{ '--d': '1100ms' } as CSSProperties}>
          <span className="pv__label">What it needed</span>
          <b>Clean the drain filter</b>
          <span>A guided fix the customer could do at home</span>
        </div>
      </div>
    </div>
  )
}

/* Pain 4: a defect pattern that was visible weeks before anyone saw it */
function LateSignal() {
  const bars = [2, 3, 3, 5, 7, 9, 12, 15]
  return (
    <div className="pv pv-late">
      <div className="pv__bar"><Icon name="chart" size={15} /><span>Pump leak reports &middot; Model DW-500</span></div>
      <div className="pv-late__chart">
        {bars.map((b, i) => (
          <span key={i} className={i < 6 ? 'is-hidden' : 'is-seen'} style={{ '--h': `${b * 6.2}%`, '--d': `${i * 120}ms` } as CSSProperties}><small>W{i + 1}</small></span>
        ))}
        <span className="pv-late__zone">Weeks 1&ndash;6: in emails and call notes</span>
        <span className="pv-late__flag">Pattern spotted, week 7</span>
      </div>
    </div>
  )
}

/* ======================================================================
   Manual vs Tara: two lists that stand on their own
   ====================================================================== */

type CompareRow = { readonly generic: readonly [string, string]; readonly tara: readonly [string, string] }

export function CompareLists({
  rows = compareRows,
  generic = ['General AI chatbot', 'Built to answer questions'],
  tara = ['Tara', 'Built to resolve warranty claims'],
}: { rows?: readonly CompareRow[]; generic?: readonly [string, string]; tara?: readonly [string, string] }) {
  return (
    <div className="vs" style={{ '--n': rows.length } as CSSProperties}>
      <div className="vs__col vs__col--generic">
        <div className="vs__head">
          <span className="vs__badge vs__badge--generic"><Icon name="message" size={18} /></span>
          <div><h3>{generic[0]}</h3><p>{generic[1]}</p></div>
        </div>
        {rows.map((r) => (
          <div key={r.generic[0]} className="vs__row">
            <span className="vs__mark vs__mark--x"><Icon name="x" size={13} strokeWidth={2.8} /></span>
            <div><b>{r.generic[0]}</b><p>{r.generic[1]}</p></div>
          </div>
        ))}
      </div>
      <div className="vs__col vs__col--tara">
        <div className="vs__head">
          <span className="vs__badge vs__badge--tara" aria-hidden="true" />
          <div><h3>{tara[0]}</h3><p>{tara[1]}</p></div>
        </div>
        {rows.map((r) => (
          <div key={r.tara[0]} className="vs__row">
            <span className="vs__mark vs__mark--ok"><Icon name="check" size={13} strokeWidth={2.8} /></span>
            <div><b>{r.tara[0]}</b><p>{r.tara[1]}</p></div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ======================================================================
   Feature subsections: numbered list, one open at a time
   ====================================================================== */

export function FeatureSubs({ id, subs }: { id: string; subs: readonly { title: string; text: string }[] }) {
  const [open, setOpen] = useState(0)
  return (
    <ul className="fs">
      {subs.map((s, i) => (
        <li key={s.title} className={`fs__item${i === open ? ' is-open' : ''}`}>
          <button type="button" aria-expanded={i === open} aria-controls={`${id}-sub-${i}`} onClick={() => setOpen(i)}>
            <h3>{s.title}</h3>
            <span className="fs__toggle" aria-hidden="true"><Icon name="plus" size={16} /></span>
          </button>
          <div className="fs__body" id={`${id}-sub-${i}`}><div><p>{s.text}</p></div></div>
        </li>
      ))}
    </ul>
  )
}

/* ======================================================================
   Going live: a timeline that fills as you scroll past it
   ====================================================================== */

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null)
  const still = useStill()
  const [p, setP] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const v = (vh * 0.8 - r.top) / (r.height + vh * 0.25)
      setP(Math.max(0, Math.min(1, v)))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const prog = still ? 1 : p
  // Scroll walks through the steps: each card lights up, then a line draws to the next one.
  // seg runs 0..4; card i is on once seg passes i + 0.2, the link after it fills between i + 0.35 and i + 1.15.
  const seg = prog * (steps.length + 0.3)
  const clamp = (v: number) => Math.max(0, Math.min(1, v))
  return (
    <ol ref={ref} className="tl tl--chain">
      {steps.map((s, i) => {
        const on = seg >= i + 0.2
        const link = clamp((seg - (i + 0.35)) / 0.8)
        return (
          <li key={s.title} className={`tl__step${on ? ' is-on' : ''}`}>
            <span className="tl__dot">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            {i < steps.length - 1 && (
              <span className="tl__link" aria-hidden="true" style={{ '--l': link } as CSSProperties}><i /></span>
            )}
          </li>
        )
      })}
    </ol>
  )
}

/* ======================================================================
   Teams: switch tabs, one role at a time
   ====================================================================== */
