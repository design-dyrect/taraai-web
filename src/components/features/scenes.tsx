'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Icon } from '@/components/ui/Icon'
import { StarMark } from '@/components/ui/bits'
import { MediaStage, useLoop } from '@/components/motion/media'
import type { Scene } from '@/content/features'

/*
 * Features page scenes. Same language as the home page: one small card that builds up line by line,
 * says plainly what is happening, ends on the outcome, then loops. Two use real photos; the rest sit
 * on a soft tinted stage. Photos here are not used on the home page.
 */

export const on = (c: boolean, base: string) => `${base}${c ? ' on' : ''}`

export function Tick({ done, children }: { done: boolean; children: ReactNode }) {
  return (
    <li className={on(done, 'ov-tickrow')}>
      <span className="ov-tick"><Icon name="check" size={12} strokeWidth={3} /></span>
      <span>{children}</span>
    </li>
  )
}

export function Row({ show, label, value }: { show: boolean; label: string; value: string }) {
  return (
    <li className={on(show, 'fx-row mg')}>
      <small>{label}</small>
      <b>{value}</b>
    </li>
  )
}

export function Status({ show, icon = 'check', outline, children }: { show: boolean; icon?: string; outline?: boolean; children: ReactNode }) {
  return (
    <div className={on(show, `ov-status mg${outline ? ' fx-status--outline' : ''}`)}>
      <Icon name={icon} size={14} strokeWidth={2.6} />
      {children}
    </div>
  )
}

export function Head({ title, tag }: { title: string; tag?: string }) {
  return (
    <div className="ov-head">
      <StarMark className="fx-star" bare />
      <span className="ov-who"><b>{title}</b><small>Tara, AI warranty agent</small></span>
      {tag && <span className="ov-tag">{tag}</span>}
    </div>
  )
}

/** A soft tinted stage with one centred card. Reports when it is on screen so the loop only runs then. */
export function Stage({ label, onVisible, children }: { label: string; onVisible: (v: boolean) => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { onVisible(e.isIntersecting); if (e.isIntersecting) setShown(true) }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [onVisible])
  return (
    <div ref={ref} className={`fx-stage${shown ? ' is-shown' : ''}`} role="img" aria-label={label}>
      <div className="fx-card ov-card" aria-hidden="true">{children}</div>
    </div>
  )
}

/* ---------- Hero: a customer reports a washing machine fault; Tara checks the claim (photo) ---------- */
const CHECKS = ['Checking the receipt', 'Checking the serial number', 'Checking the warranty dates', 'Checking for signs of fraud']
const DONE = ['Receipt checked', 'Serial number matches', 'Still under warranty', 'No signs of fraud']
const HERO_T = [1400, 1600, 1300, 1300, 1300, 1300, 1600, 4600]
export function HeroScene() {
  const { step, setVisible } = useLoop(HERO_T, 7)
  // step 0: customer message, 1: Tara replies, 2-5: each check runs, 6: processing the results, 7: valid claim
  return (
    <MediaStage
      className="fx-hero"
      poster="/images/photos/laundry-room.webp"
      pos="45% 50%"
      ratio="1 / 1"
      onVisible={setVisible}
      label="A customer tells Tara on a video call that her washing machine won't drain and shares the receipt. Tara checks the receipt, the serial number, the warranty dates and for signs of fraud."
    >
      <div className="ov ov--tl" data-depth="">
        <div className="ov-card fx-chat">
          <div className="fx-who"><StarMark className="fx-star" bare /><span><b>Video call with Tara</b><small>AI warranty agent</small></span><span className="live-dot" /></div>
          <p className="fx-bubble fx-bubble--cust">My washing machine won&rsquo;t drain.</p>
          <p className={on(step >= 1, 'fx-bubble fx-bubble--tara mg')}>Sorry about that. I&rsquo;ll check your claim now.</p>
        </div>
      </div>
      <div className="ov ov--br" data-depth="">
        <div className={on(step >= 2, 'ov-card fx-checks mg')}>
          <div className="fx-who"><StarMark className="fx-star" bare /><span><b>{step >= 7 ? 'Claim checked' : 'Tara is checking the claim'}</b><small>Washing machine, won&rsquo;t drain</small></span></div>
          <ul>
            {CHECKS.map((c, i) => {
              const state = step >= i + 3 ? 'done' : step === i + 2 ? 'run' : 'wait'
              return (
                <li key={c} className={`fx-check is-${state}`}>
                  <span className="fx-check__ic">{state === 'done' ? <Icon name="check" size={12} strokeWidth={3} /> : <i />}</span>
                  {state === 'done' ? DONE[i] : `${c}\u2026`}
                </li>
              )
            })}
          </ul>
          <div className={`fx-verdict${step >= 6 ? ' on' : ''}${step >= 7 ? ' is-done' : ''}`}>
            <span className="fx-verdict__ic">{step >= 7 ? <Icon name="check" size={16} strokeWidth={3} /> : <i />}</span>
            {step >= 7
              ? <span><b>Valid claim</b><small>All 4 checks passed</small></span>
              : <span><b>Processing the results&hellip;</b><small>Almost done</small></span>}
          </div>
        </div>
      </div>
    </MediaStage>
  )
}

/* ---------- Section scenes ---------- */

const T_INTAKE = [900, 900, 900, 900, 3600]
function Intake() {
  const { step, setVisible } = useLoop(T_INTAKE, 4)
  return (
    <Stage onVisible={setVisible} label="A customer on a video call describes a washing machine that won't drain and sends two photos. Tara turns it into a new warranty claim.">
      <Head title="New warranty claim" tag="Video call" />
      <ul className="fx-rows">
        <Row show={step >= 1} label="Product" value="Washing machine" />
        <Row show={step >= 2} label="Problem" value="Won't drain" />
        <Row show={step >= 3} label="Photos" value="2 added" />
      </ul>
      <Status show={step >= 4}>Claim created</Status>
    </Stage>
  )
}

const T_TS = [1000, 1400, 1400, 4000]
function Troubleshoot() {
  const { step, setVisible } = useLoop(T_TS, 3)
  return (
    <Stage onVisible={setVisible} label="Tara talks a customer through two steps to fix a washing machine that won't drain. The machine works again and the steps are saved.">
      <Head title="Washing machine won't drain" tag="Phone call" />
      <ul className="fx-ticks">
        <Tick done={step >= 1}>Step 1: Clean the drain filter</Tick>
        <Tick done={step >= 2}>Step 2: Run a rinse cycle</Tick>
      </ul>
      <Status show={step >= 3}>Fixed on the call, steps saved</Status>
    </Stage>
  )
}

const T_VAL = [900, 900, 900, 900, 3600]
function Validate() {
  const { step, setVisible } = useLoop(T_VAL, 4)
  return (
    <Stage onVisible={setVisible} label="Tara checks a claim: the receipt shows it was bought 8 months ago, the serial number matches the model, and the 2-year warranty applies. The claim is valid.">
      <Head title="Checking the claim" />
      <ul className="fx-ticks">
        <Tick done={step >= 1}>Receipt: bought 8 months ago</Tick>
        <Tick done={step >= 2}>Serial number matches the model</Tick>
        <Tick done={step >= 3}>Warranty: 2 years</Tick>
      </ul>
      <Status show={step >= 4}>Claim is valid</Status>
    </Stage>
  )
}

const T_DEC = [1000, 900, 900, 900, 3600]
function Decide() {
  const { step, setVisible } = useLoop(T_DEC, 4)
  const rows = [
    { item: 'Kettle, $45', status: 'Within guardrails' },
    { item: 'Vacuum, $180', status: 'Within guardrails' },
    { item: 'TV, $650', status: 'Sent to your team', review: true },
  ]
  return (
    <Stage onVisible={setVisible} label="Your guardrail lets Tara handle claims under $300. A $45 kettle and a $180 vacuum are within the guardrail; a $650 TV is sent to your team.">
      <div className={on(step >= 1, 'fx-rule mg')}><Icon name="sliders" size={16} />Your guardrail: Tara handles claims under $300</div>
      <ul className="ov-queue fx-queue">
        {rows.map((r, i) => (
          <li key={r.item} className={on(step >= i + 2, 'qrow')}>
            <span>{r.item}</span>
            <span className={`qstat${r.review ? ' qstat--review' : ''}`}>{!r.review && <Icon name="check" size={12} strokeWidth={3} />}{r.status}</span>
          </li>
        ))}
      </ul>
    </Stage>
  )
}

const T_FR = [900, 1100, 1300, 3800]
function Fraud() {
  const { step, setVisible } = useLoop(T_FR, 3)
  return (
    <Stage onVisible={setVisible} label="A new claim for a robot vacuum uses a serial number that was already claimed in March. Tara holds it for your team to review.">
      <Head title="New claim: Robot vacuum" />
      <ul className="fx-rows">
        <Row show={step >= 1} label="Serial number" value="SN 4471" />
        <li className={on(step >= 2, 'fx-alert mg')}><Icon name="flag" size={15} />Already claimed in March</li>
      </ul>
      <Status show={step >= 3} icon="users" outline>Held for your team to review</Status>
    </Stage>
  )
}

const T_ESC = [900, 900, 900, 900, 3800]
function Escalate() {
  const { step, setVisible } = useLoop(T_ESC, 4)
  return (
    <Stage onVisible={setVisible} label="A $650 TV claim above your guardrail reaches your team with a call summary, photos and receipt, the checks Tara ran and a suggested repair.">
      <div className="fx-esc">
        <span className="ov-tag ov-tag--warn">Needs your review</span>
        <b>TV, $650</b>
        <small>Above your $300 guardrail</small>
      </div>
      <ul className="fx-ticks">
        <Tick done={step >= 1}>Call summary</Tick>
        <Tick done={step >= 2}>Photos and receipt</Tick>
        <Tick done={step >= 3}>Checks Tara ran</Tick>
      </ul>
      <div className={on(step >= 4, 'ov-rec mg')}><Icon name="sparkle" size={15} /><span><small>Tara suggests</small>Repair</span></div>
    </Stage>
  )
}

const T_RES = [900, 900, 900, 900, 3600]
function Resolve() {
  const { step, setVisible } = useLoop(T_RES, 4)
  return (
    <Stage onVisible={setVisible} label="Once a claim is decided, Tara orders the replacement, tells the customer it arrives Thursday and sends a return label for the faulty unit.">
      <div className={on(step >= 1, 'ov-status mg')}><Icon name="check" size={14} strokeWidth={2.6} />Claim decided: replacement</div>
      <ul className="fx-ticks">
        <Tick done={step >= 2}>Replacement ordered</Tick>
        <Tick done={step >= 3}>Customer told: arrives Thursday</Tick>
        <Tick done={step >= 4}>Return label sent</Tick>
      </ul>
    </Stage>
  )
}

const T_AN = [800, 3800, 600]
function Analytics() {
  const { step, setVisible } = useLoop(T_AN, 1)
  const bars = [
    { label: "Won't drain", n: 42, top: true },
    { label: 'Door seal leak', n: 18 },
    { label: 'Noisy spin', n: 9 },
  ]
  return (
    <Stage onVisible={setVisible} label="A chart of this month's washing machine claims by problem: won't drain 42, door seal leak 18, noisy spin 9. Won't drain is rising.">
      <div className="ov-title">Claims by problem, this month</div>
      <ul className="fx-bars">
        {bars.map((b) => (
          <li key={b.label} className={b.top ? 'is-top' : undefined}>
            <span>{b.label}</span>
            <i style={{ '--w': step === 1 ? `${(b.n / 42) * 100}%` : '0%' } as CSSProperties} />
            <em>{b.n}</em>
          </li>
        ))}
      </ul>
      <Status show={step === 1} icon="chart" outline>Won&rsquo;t drain is rising</Status>
    </Stage>
  )
}

const scenes: Record<Scene, () => ReactNode> = {
  intake: Intake,
  troubleshoot: Troubleshoot,
  validate: Validate,
  decide: Decide,
  fraud: Fraud,
  escalate: Escalate,
  resolve: Resolve,
  analytics: Analytics,
}

export function FeatureScene({ scene }: { scene: Scene }) {
  const S = scenes[scene]
  return <S />
}

/** Sticky feature menu under the hero: one block per feature. Highlights the feature on screen; click jumps to it. */
export function FeatureMenu({ items }: { items: readonly { id: string; menu: string; icon: string }[] }) {
  const [active, setActive] = useState('')
  const [stuck, setStuck] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const navRef = useRef<HTMLElement>(null)

  // Stuck under the header or still sitting on the hero edge (one observer, no scroll handler)
  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const io = new IntersectionObserver(([e]) => setStuck(e.intersectionRatio < 1 && e.boundingClientRect.top < 120), { threshold: [1], rootMargin: '-73px 0px 0px 0px' })
    io.observe(nav)
    return () => io.disconnect()
  }, [])

  // Which feature is in the middle band of the screen. IntersectionObserver: no work on every scroll frame.
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    // Clear the highlight above the first feature and below the last one
    const wrap = els[0]?.parentElement
    const edge = wrap && new IntersectionObserver(([e]) => { if (!e.isIntersecting) setActive('') }, { rootMargin: '-40% 0px -55% 0px' })
    if (wrap && edge) edge.observe(wrap)
    return () => { io.disconnect(); edge?.disconnect() }
  }, [items])

  // On narrow screens, slide the menu sideways so the active block stays in view (never scrolls the page)
  useEffect(() => {
    const ul = listRef.current
    const a = ul?.querySelector<HTMLElement>('.is-active')
    if (!ul || !a || ul.scrollWidth <= ul.clientWidth) return
    ul.scrollTo({ left: a.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  return (
    <nav ref={navRef} className={`fmenu${stuck ? ' is-stuck' : ''}`} aria-label="Tara features">
      <div className="container">
        <ul ref={listRef}>
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} className={active === i.id ? 'is-active' : undefined} aria-current={active === i.id ? 'true' : undefined}>
                <Icon name={i.icon} size={22} />
                <span>{i.menu}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
