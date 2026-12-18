'use client'

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Icon } from '../ui/Icon'
import { MediaStage, Pointer, useLoop } from './media'

/*
 * Each scene: a real customer photo plus ONE small card that says, in plain words, what is happening.
 * The card builds up line by line so a first-time visitor can follow the story without guessing.
 */

const on = (c: boolean, base: string) => `${base}${c ? ' on' : ''}`

function Layer({ className, d = 10, children }: { className: string; d?: number; children: ReactNode }) {
  return <div className={className} data-depth="" style={{ '--d': d } as CSSProperties}>{children}</div>
}

/** "Tara · AI warranty agent" header, so it is always clear who is talking. */
function TaraHead({ right }: { right?: ReactNode }) {
  return (
    <div className="ov-head">
      <span className="ov-av" aria-hidden="true" />
      <span className="ov-who"><b>Tara</b><small>AI warranty agent</small></span>
      {right}
    </div>
  )
}

function Tick({ done, children }: { done: boolean; children: ReactNode }) {
  return (
    <li className={on(done, 'ov-tickrow')}>
      <span className="ov-tick"><Icon name="check" size={12} strokeWidth={3} /></span>
      <span>{children}</span>
    </li>
  )
}

function Status({ show, children }: { show: boolean; children: ReactNode }) {
  return <div className={on(show, 'ov-status mg')}><Icon name="check" size={14} strokeWidth={2.6} />{children}</div>
}

/** Call timer that ticks while the scene is on screen. */
function useCallTimer(from: number, running = true, reset = false) {
  const [t, setT] = useState(from)
  useEffect(() => { if (reset && !running) setT(from) }, [reset, running, from])
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setT((v) => (v >= from + 59 ? from : v + 1)), 1000)
    return () => window.clearInterval(id)
  }, [from, running])
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}

/** Call controls: mute, camera (video calls only) and the red hang-up button. */
function CallControls({ video = false, press = false }: { video?: boolean; press?: boolean }) {
  return (
    <div className="cc">
      <span className="cc__btn"><Icon name="mic" size={18} /></span>
      {video && <span className="cc__btn"><Icon name="video" size={18} /></span>}
      <span className={`cc__btn cc__btn--end${press ? ' is-press' : ''}`}><Icon name="hangup" size={20} /></span>
    </div>
  )
}

/** The outcome, said plainly and big enough to read while scrolling. */
function Outcome({ show, title, sub, icon = 'check' }: { show: boolean; title: string; sub?: string; icon?: string }) {
  return (
    <div className={on(show, 'oc mg')}>
      <span className="oc__ic"><Icon name={icon} size={18} strokeWidth={2.4} /></span>
      <span className="oc__txt"><b>{title}</b>{sub && <small>{sub}</small>}</span>
    </div>
  )
}

/* ---------- Hero: customer shows the fault to Tara on a live video call; fixed on the call ---------- */
const HERO_T = [3400, 800, 3800]
export function HeroMedia() {
  const { step, setVisible, visible } = useLoop(HERO_T, 2)
  const ended = step >= 2
  const time = useCallTimer(83, visible && !ended, step === 0)
  return (
    <MediaStage
      className="mx-hero"
      poster="/images/photos/customer-live.webp"
      pos="100% 45%"
      ratio="5 / 4"
      onVisible={setVisible}
      label="A customer shows her faulty oven to Tara, an AI warranty agent, on a live video call. Tara guides her through the fix, the call ends and the issue is resolved."
    >
      <Layer className="ov ov--tl" d={8}>
        <span className={`callpill${ended ? ' is-ended' : ''}`}>
          <span className="live-dot" /><span className="ov-av ov-av--sm" />{ended ? 'Call ended' : 'Live video with Tara'}<span className="callpill__time">{time}</span>
        </span>
      </Layer>
      <Layer className="ov ov--bc" d={14}>
        {ended ? (
          <Outcome show title="Issue resolved on the call" sub="Call summary saved to your helpdesk" />
        ) : (
          <CallControls video press={step === 1} />
        )}
      </Layer>
    </MediaStage>
  )
}

/* ---------- Channels: customer picks chat, call or live video; the call starts ---------- */
const CH_T = [1000, 1000, 700, 3600]
export function ChannelsMedia() {
  const { step, setVisible } = useLoop(CH_T, 3)
  const opts: { icon: string; label: string }[] = [
    { icon: 'chat', label: 'Chat' },
    { icon: 'phone', label: 'Call' },
    { icon: 'video', label: 'Live video' },
  ]
  const calling = step >= 3
  return (
    <MediaStage
      className="mx-ch"
      poster="/images/photos/customer-chat.webp"
      pos="70% 40%"
      onVisible={setVisible}
      label="A frustrated customer whose laptop stopped working chooses how to reach Tara, an AI warranty agent: chat, call or live video. He taps live video and the call with Tara starts."
    >
      <Layer className="ov ov--bl" d={12}>
        {!calling ? (
          <div className="ov-card ov-card--pick on mg">
            <div className="ov-title">How would you like to get help?</div>
            <div className="ov-opts">
              {opts.map((o, i) => (
                <span key={o.label} className={`ov-opt${i === 2 && step === 2 ? ' is-press is-on' : ''}`}>
                  <Icon name={o.icon} size={18} />{o.label}
                  {i === 2 && <Pointer x={step >= 1 ? 38 : 110} y={step >= 1 ? 18 : 70} click={step === 2} />}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="ov-stack">
            <span className="callpill on mg"><span className="live-dot" /><span className="ov-av ov-av--sm" />Live video with Tara</span>
            <CallControls video />
          </div>
        )}
      </Layer>
    </MediaStage>
  )
}

/* ---------- Troubleshooting: Tara talks the customer through a fix on a phone call ---------- */
const TS_T = [3400, 800, 3800]
export function TroubleshootMedia() {
  const { step, setVisible } = useLoop(TS_T, 2)
  const ended = step >= 2
  const time = useCallTimer(134, !ended)
  return (
    <MediaStage
      className="mx-ts"
      poster="/images/photos/customer-guide.webp"
      pos="50% 22%"
      onVisible={setVisible}
      label="A customer is on a phone call with Tara, an AI warranty agent, about her washing machine. Tara talks her through the fix, the call ends and the issue is resolved."
    >
      <Layer className="ov ov--tl" d={12}>
        <div className={`phonecall${ended ? ' is-ended' : ''}`}>
          <span className="ov-av ov-av--lg" />
          <b>Tara</b>
          <small>AI warranty agent</small>
          <span className="phonecall__time"><Icon name="phone" size={12} />{ended ? `Call ended · ${time}` : time}</span>
          {!ended && <CallControls press={step === 1} />}
        </div>
      </Layer>
      <Layer className="ov ov--br" d={16}>
        <Outcome show={ended} title="Issue resolved on the call" sub="Steps saved to the customer record" />
      </Layer>
    </MediaStage>
  )
}

/* ---------- Routine decisions: the support team sees routine claims decided, exceptions routed to them ---------- */
const DC_T = [900, 900, 900, 900, 3600]
export function DecisionMedia() {
  const { step, setVisible } = useLoop(DC_T, 4)
  const rows: { item: string; status: string; review?: boolean }[] = [
    { item: 'Kettle, not heating', status: 'Approved' },
    { item: 'Headphones, no sound', status: 'Approved' },
    { item: 'Steam iron, leaking', status: 'Approved' },
    { item: 'Treadmill motor, $1,240', status: 'Sent to you', review: true },
  ]
  return (
    <MediaStage
      className="mx-dc"
      poster="/images/photos/support-routing.webp"
      pos="70% 40%"
      onVisible={setVisible}
      label="A support team member watches the claims queue: routine claims are decided automatically by Tara, and the one high-value claim is routed to the team for review."
    >
      <Layer className="ov ov--tl" d={12}>
        <div className="ov-card ov-queue">
          <div className="ov-title">Today&rsquo;s warranty claims</div>
          <ul>
            {rows.map((r, i) => (
              <li key={r.item} className={on(step >= i + 1, 'qrow')}>
                <span>{r.item}</span>
                <span className={`qstat${r.review ? ' qstat--review' : ''}`}>{!r.review && <Icon name="check" size={12} strokeWidth={3} />}{r.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </Layer>
    </MediaStage>
  )
}

/* ---------- Review: an exception reaches a person with Tara's recommendation ---------- */
const RV_T = [1000, 1300, 1200, 600, 3200]
export function ReviewMedia() {
  const { step, setVisible } = useLoop(RV_T, 4)
  return (
    <MediaStage
      className="mx-rv"
      video="/media/review.mp4"
      poster="/media/review-poster.webp"
      pos="80% 40%"
      onVisible={setVisible}
      label="A support agent receives a high-value claim from Tara with a summary and a recommended decision. She approves it in one click and Tara updates the customer."
    >
      <Layer className="ov ov--tl" d={12}>
        <div className={on(true, 'ov-card mg')}>
          <div className="ov-claimhead"><span className="ov-tag ov-tag--warn">Needs your review</span><b>Treadmill motor, $1,240</b></div>
          <div className="ov-sub">Above your $500 guardrail</div>
          <div className={on(step >= 1, 'ov-rec mg')}><Icon name="sparkle" size={15} /><span><small>Tara recommends</small>Approve repair</span></div>
          <div className={on(step >= 1, 'ov-actions mg')}>
            <span className={`ov-btn ov-btn--primary${step >= 3 ? ' is-done' : ''}${step === 3 ? ' is-press' : ''}`}>
              {step >= 4 ? <><Icon name="check" size={14} strokeWidth={2.6} />Approved</> : 'Approve'}
              <Pointer x={step >= 2 ? 34 : 150} y={step >= 2 ? 18 : 80} click={step === 3} />
            </span>
            <span className="ov-btn">Change</span>
          </div>
          <Status show={step >= 4}>Customer updated by Tara</Status>
        </div>
      </Layer>
    </MediaStage>
  )
}
