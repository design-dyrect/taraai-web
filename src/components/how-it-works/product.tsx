'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon, type IconName } from '@/components/ui/Icon'
import { StarMark } from '@/components/ui/bits'
import { MediaStage, useLoop } from '@/components/motion/media'

/*
 * How it works: what the product actually looks like at each step. One window per step (phone call,
 * video call, web chat, messages, reviewer view), each with its own example. Messages arrive one by
 * one, Tara "types" before it replies, and the window ends on a one-line outcome, then loops.
 * Loops only while on screen; ?static or reduced motion shows the finished conversation.
 */

type Msg =
  | { who: 'tara' | 'cust'; text: string }
  | { who: 'file'; text: string; icon: IconName }
  | { who: 'sys'; text: string; icon: IconName }
  | { who: 'day'; text: string }

/** Turns a script into loop timings: Tara types first, then replies. Last step holds the outcome. */
function plan(script: Msg[]) {
  const frames: { count: number; typing: boolean }[] = [{ count: 0, typing: false }]
  const times: number[] = [600]
  script.forEach((m, i) => {
    if (m.who === 'tara') { frames.push({ count: i, typing: true }); times.push(900) }
    frames.push({ count: i + 1, typing: false })
    times.push(m.who === 'day' ? 500 : m.who === 'tara' ? 1500 : 1300)
  })
  frames.push({ count: script.length, typing: false }) // outcome
  times.push(4600)
  return { frames, times }
}

function useVisible(onVisible: (v: boolean) => void) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { onVisible(e.isIntersecting); if (e.isIntersecting) setShown(true) }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [onVisible])
  return { ref, shown }
}

function Bubble({ m }: { m: Msg }) {
  if (m.who === 'day') return <li className="cv-day">{m.text}</li>
  if (m.who === 'sys') return <li className="cv-sys"><Icon name={m.icon} size={14} />{m.text}</li>
  if (m.who === 'file') return <li className="cv-msg cv-msg--cust cv-file"><span><Icon name={m.icon} size={16} /></span>{m.text}</li>
  return <li className={`cv-msg cv-msg--${m.who}`}>{m.text}</li>
}

function Typing() {
  return <li className="cv-msg cv-msg--tara cv-typing" aria-hidden="true"><i /><i /><i /></li>
}

/** A conversation window on the tinted stage */
function Convo({ kind, title, sub, icon, script, outcome, label, live }: {
  kind: 'call' | 'chat' | 'sms'
  title: string
  sub: string
  icon: IconName
  script: Msg[]
  outcome: ReactNode
  label: string
  live?: boolean
}) {
  const [{ frames, times }] = useState(() => plan(script))
  const { step, setVisible } = useLoop(times, frames.length - 1)
  const { ref, shown } = useVisible(setVisible)
  const f = frames[step] ?? frames[frames.length - 1]
  const done = step === frames.length - 1
  return (
    <div ref={ref} className={`fx-stage cv-stage${shown ? ' is-shown' : ''}`} role="img" aria-label={label}>
      <div className={`cv-win cv-win--${kind}`} aria-hidden="true">
        <div className="cv-head">
          <span className="cv-avatar"><StarMark className="fx-star" bare /></span>
          <span className="cv-title"><b>{title}</b><small>{sub}</small></span>
          {live ? <span className="cv-live"><i />Live</span> : <span className="cv-ch"><Icon name={icon} size={16} /></span>}
        </div>
        {kind === 'call' && <div className={`cv-wave${f.typing ? ' is-talk' : ''}`}>{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 7) * 90}ms` }} />)}</div>}
        <ul className="cv-body">
          {script.slice(0, f.count).map((m, i) => <Bubble key={i} m={m} />)}
          {f.typing && <Typing />}
        </ul>
        <div className={`cv-out${done ? ' on' : ''}`}><Icon name="check" size={14} strokeWidth={2.6} />{outcome}</div>
      </div>
    </div>
  )
}

/* ---------- Step 1: a phone call ---------- */
function PhoneCall() {
  return (
    <Convo
      kind="call"
      title="Phone call with Tara"
      sub="AI warranty agent"
      icon="phone"
      live
      label="A customer calls about a dishwasher that stopped halfway with error E24. Tara asks for the model, and starts a claim."
      script={[
        { who: 'tara', text: 'Hi, I’m Tara. How can I help with your product today?' },
        { who: 'cust', text: 'My dishwasher stopped halfway and shows E24.' },
        { who: 'tara', text: 'Sorry about that. Which model is it? It’s printed inside the door.' },
        { who: 'cust', text: 'It says DW-600.' },
        { who: 'tara', text: 'Thanks. I’ve started a claim for your DW-600.' },
      ]}
      outcome="Claim started from a phone call"
    />
  )
}

/* ---------- Step 2: a video call (photo of the product) ---------- */
const VIDEO: { who: 'tara' | 'cust'; text: string }[] = [
  { who: 'tara', text: 'I can see the filter light is on.' },
  { who: 'tara', text: 'Lift the front panel and slide the filter out.' },
  { who: 'cust', text: 'It’s out. It’s really dusty.' },
  { who: 'tara', text: 'Rinse it, let it dry and slide it back in.' },
  { who: 'cust', text: 'Done. It’s cooling again!' },
]
const T_VIDEO = [900, 1700, 1700, 1500, 1700, 1500, 4600]
function VideoCall() {
  const { step, setVisible } = useLoop(T_VIDEO, 6)
  const shown = VIDEO.slice(0, Math.min(step, 5)).slice(-2)
  return (
    <MediaStage
      className="cv-video"
      poster="/images/photos/ac-video-call.webp"
      ratio="7 / 5"
      onVisible={setVisible}
      label="On a video call, Tara sees the filter light on an air conditioner and talks the customer through cleaning the filter. The air conditioner works again, so no claim is needed."
    >
      <div className="ov ov--tl" data-depth="">
        <div className="cv-vbar"><StarMark className="fx-star" bare /><b>Video call with Tara</b><span className="cv-live"><i />Live</span></div>
      </div>
      <span className={`cv-focus${step >= 1 && step < 6 ? ' on' : ''}`} aria-hidden="true" />
      <div className="ov ov--bc" data-depth="">
        <ul className="cv-captions">
          {step >= 6
            ? <li className="cv-out on" key="out"><Icon name="check" size={14} strokeWidth={2.6} />Fixed on the call. No claim needed.</li>
            : shown.map((m) => <li key={m.text} className={`cv-cap cv-cap--${m.who}`}>{m.who === 'tara' && <StarMark className="fx-star" bare />}{m.text}</li>)}
        </ul>
      </div>
    </MediaStage>
  )
}

/* ---------- Step 3: web chat with uploads ---------- */
function WebChat() {
  return (
    <Convo
      kind="chat"
      title="Chat with Tara"
      sub="AI warranty agent"
      icon="chat"
      label="In a web chat about wireless headphones, the customer uploads a receipt and a photo of the serial number. Tara confirms the purchase date, that the headphones are under warranty and that the serial number matches."
      script={[
        { who: 'tara', text: 'Could you send a photo of your receipt?' },
        { who: 'file', text: 'receipt.jpg', icon: 'receipt' },
        { who: 'tara', text: 'Thanks. Bought on 14 March, so you’re still under warranty.' },
        { who: 'file', text: 'serial-number.jpg', icon: 'image' },
        { who: 'tara', text: 'The serial number matches your headphones.' },
      ]}
      outcome="Receipt, serial number and dates checked"
    />
  )
}

/* ---------- Step 4: a routine claim evaluated against a guardrail ---------- */
function Evaluate() {
  return (
    <Convo
      kind="chat"
      title="Chat with Tara"
      sub="AI warranty agent"
      icon="chat"
      label="A customer's drill charger has stopped working. Tara confirms it is under warranty and the fault is covered. The claim is within the brand's guardrail for claims under $100, so Tara arranges a replacement charger."
      script={[
        { who: 'cust', text: 'My drill charger stopped working.' },
        { who: 'tara', text: 'I’ve checked it: it’s under warranty and the fault is covered.' },
        { who: 'sys', text: 'Within your guardrails: claims under $100', icon: 'sliders' },
        { who: 'tara', text: 'I’ve arranged a replacement charger for you.' },
        { who: 'cust', text: 'Great, thank you!' },
      ]}
      outcome="Routine claim handled within your guardrails"
    />
  )
}

/* ---------- Step 5: the reviewer's view ---------- */
const T_REV = [800, 900, 900, 900, 1100, 1200, 4600]
function Review() {
  const { step, setVisible } = useLoop(T_REV, 6)
  const { ref, shown } = useVisible(setVisible)
  const facts = ['Call summary and photos', 'Receipt and serial number checked', 'Motor fault, within 2-year warranty']
  return (
    <div ref={ref} className={`fx-stage cv-stage${shown ? ' is-shown' : ''}`} role="img" aria-label="A $1,400 treadmill claim is above the $500 guardrail, so it reaches a reviewer with a call summary, photos, the checks Tara ran and a suggested technician repair. The reviewer approves it in one click and the customer is told.">
      <div className="cv-win cv-win--review" aria-hidden="true">
        <div className="cv-head">
          <span className="cv-ch cv-ch--dark"><Icon name="users" size={16} /></span>
          <span className="cv-title"><b>Treadmill claim, $1,400</b><small>Above your $500 guardrail</small></span>
          <span className="ov-tag ov-tag--warn">Needs review</span>
        </div>
        <ul className="cv-facts">
          {facts.map((t, i) => (
            <li key={t} className={step >= i + 1 ? 'on' : ''}><span className="ov-tick"><Icon name="check" size={12} strokeWidth={3} /></span>{t}</li>
          ))}
        </ul>
        <div className={`cv-suggest${step >= 4 ? ' on' : ''}`}><Icon name="sparkle" size={15} /><span><small>Tara suggests</small>Repair by a technician</span></div>
        <div className="cv-actions">
          <span className={`cv-btn cv-btn--primary${step >= 5 ? ' is-pressed' : ''}`}>Approve</span>
          <span className="cv-btn">Change</span>
          <span className="cv-btn">Reject</span>
          <span className={`cv-cursor${step >= 4 ? ' is-in' : ''}${step >= 5 ? ' is-click' : ''}`} />
        </div>
        <div className={`cv-out${step >= 6 ? ' on' : ''}`}><Icon name="check" size={14} strokeWidth={2.6} />Approved by your team. Customer told.</div>
      </div>
    </div>
  )
}

/* ---------- Step 6: updates by text message ---------- */
function Messages() {
  return (
    <Convo
      kind="sms"
      title="Tara"
      sub="Warranty updates"
      icon="message"
      label="Text messages from Tara about a replacement coffee machine: it has been ordered and arrives Thursday, a return label is attached, and on Thursday Tara checks it was delivered and works. The customer says all is good."
      script={[
        { who: 'day', text: 'Monday' },
        { who: 'tara', text: 'Your replacement coffee machine is ordered. It arrives Thursday.' },
        { who: 'file', text: 'return-label.pdf', icon: 'file' },
        { who: 'day', text: 'Thursday' },
        { who: 'tara', text: 'Your replacement was delivered today. Is everything working?' },
        { who: 'cust', text: 'Yes, all good. Thanks!' },
      ]}
      outcome="Claim closed and saved to your helpdesk"
    />
  )
}

export function HowScene({ id }: { id: string }) {
  const map: Record<string, () => ReactNode> = {
    'get-in-touch': PhoneCall,
    'fix-first': VideoCall,
    check: WebChat,
    evaluate: Evaluate,
    review: Review,
    resolve: Messages,
  }
  const C = map[id]
  return C ? <C /> : null
}
