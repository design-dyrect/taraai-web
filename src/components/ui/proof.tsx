import type { CSSProperties } from 'react'
import { Icon } from './Icon'
import { controls, teams } from '@/content/home'
import './proof.css'

/** CSS custom properties used to sequence the one-shot reveals in proof.css. */
const v = (vars: Record<string, number | string>) => vars as CSSProperties

const knows = ['Warranty terms', 'Proof-of-purchase checks', 'Common faults', 'How similar claims ended']
const adds = [
  { label: 'Product manuals', icon: 'book' },
  { label: 'Warranty policy', icon: 'file' },
  { label: 'Past decisions', icon: 'history' },
]

/**
 * Training: what Tara knows (peach) + what you add (dawn) = Tara uses both (ember night).
 * Each card and operator is its own [data-reveal] trigger, so on mobile (stacked) every card
 * plays as it scrolls in; on desktop they enter together and the CSS delays give the sequence:
 * cards rise in turn, rows fill in, and card 3 waits for cards 1 and 2, as Tara combines both.
 */
export function TrainingCards() {
  return (
    <div className="tc">
      <article className="tc__card tc__card--know" data-reveal="">
        <div className="tc__copy">
          <span className="tc__tag tc__tag--know"><i aria-hidden="true" />What Tara already knows</span>
          <h3>How warranty claims work</h3>
          <p>Learned from thousands of real warranty claims and support conversations.</p>
        </div>
        <div className="tc__art art">
          <div className="frag tc__frag">
            <div className="frag__bar" aria-hidden="true"><span>What Tara already knows</span></div>
            <ul className="tc__rows">
              {knows.map((k, r) => (
                <li key={k} className="tc__row" style={v({ '--r': r })}>
                  <span className="tc__check"><Icon name="check" size={12} strokeWidth={2.4} /></span>
                  {k}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <span className="tc__op tc__op--plus" aria-hidden="true" data-reveal=""><b>+</b></span>

      <article className="tc__card tc__card--you" data-reveal="">
        <div className="tc__copy">
          <span className="tc__tag tc__tag--you"><i aria-hidden="true" />What you add</span>
          <h3>Your products and your rules</h3>
          <p>Your product manuals, warranty policy and past claim decisions, added when you set Tara up.</p>
        </div>
        <div className="tc__art art art--dawn">
          <div className="frag tc__frag">
            <div className="frag__bar" aria-hidden="true"><span>What you add</span></div>
            <ul className="tc__rows">
              {adds.map((a, r) => (
                <li key={a.label} className="tc__row tc__row--file" style={v({ '--r': r })}>
                  <span className="tc__file"><Icon name={a.icon} size={15} /></span>
                  <span className="tc__grow">{a.label}</span>
                  <span className="tc__added" aria-hidden="true"><Icon name="check" size={13} strokeWidth={2.4} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <span className="tc__op tc__op--eq" aria-hidden="true" data-reveal=""><b>=</b></span>

      <article className="tc__card tc__card--out" data-reveal="">
        <div className="tc__copy">
          <span className="tc__tag tc__tag--out"><i aria-hidden="true" />Tara uses both</span>
          <h3>Answers that fit your products and your policy</h3>
        </div>
        <div className="tc__art art art--dark">
          <div className="frag tc__frag tc__frag--eg">
            <div className="tc__row tc__q" style={v({ '--r': 0 })}>
              <span className="tc__qic" aria-hidden="true"><Icon name="message" size={14} /></span>
              <q>My kettle stopped heating. I bought it 14 months ago.</q>
            </div>
            <ul className="tc__ev">
              <li className="tc__row" style={v({ '--r': 1 })}>
                <span className="chip chip--ember">Tara knows</span>
                <span>Known fault: failed heating element</span>
              </li>
              <li className="tc__row" style={v({ '--r': 2 })}>
                <span className="chip chip--ink">You added</span>
                <span>Your policy: kettles have a 2-year warranty</span>
              </li>
            </ul>
            <div className="frag__foot tc__row tc__out" style={v({ '--r': 3 })}>
              <span className="tc__spark" aria-hidden="true"><Icon name="sparkle" size={14} strokeWidth={2} /></span>
              <b>Tara recommends a replacement and follows your approval rules</b>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

/**
 * Control: one feature card. Left, the claim record Tara keeps in your helpdesk (ember night);
 * right, the four controls. On .is-in each record row ticks in (its tile flashes from ember,
 * Tara acting, to ink, the record), and the matching control on the right rises with it.
 */
export function ClaimRecordCard() {
  return (
    <div className="cr reveal">
      <div className="cr__art art art--dark">
        <div className="frag cr__frag" role="group" aria-label="Example: one warranty claim record, showing each control in practice">
          <div className="frag__bar cr__bar">
            <span className="cr__app"><Icon name="inbox" size={15} />Claim record in your helpdesk</span>
            <span className="cr__id">#4182</span>
          </div>
          <div className="cr__title"><b>E-bike battery claim</b></div>
          <ul className="cr__log">
            {controls.map((c, i) => (
              <li key={c.title} className="cr__row" style={v({ '--r': i })}>
                <span className="cr__tile"><Icon name={c.icon} size={16} /></span>
                <span className="cr__txt"><small>{c.short}</small>{c.example}</span>
                <span className="cr__tick" aria-hidden="true"><Icon name="check" size={12} strokeWidth={2.6} /></span>
              </li>
            ))}
          </ul>
          <div className="frag__foot cr__foot">
            <span className="frag__ok"><Icon name="check" size={14} strokeWidth={2.4} />{controls[3].short}</span>
          </div>
        </div>
      </div>
      <ul className="cr__list" data-reveal="">
        {controls.map((c, i) => (
          <li key={c.title} className="cr__item" style={v({ '--r': i })}>
            <span className="cr__icon"><Icon name={c.icon} size={20} /></span>
            <div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

const TEAM_ART = ['art', 'art art--dawn', 'art art--dark', 'art art--dawn']

/* One simple picture per team. Decorative (aria-hidden): the card's heading and text carry the meaning. */
function TeamVisual({ i }: { i: number }) {
  if (i === 0) return (
    <div className="tv tv--split">
      <div className="tv__lane tv__lane--tara">
        <span className="tv__who"><Icon name="bot" size={18} />Resolved by Tara</span>
        <span className="tv__dots">{[0, 1, 2, 3, 4, 5].map((d) => <i key={d} style={v({ '--r': d })}><Icon name="check" size={11} strokeWidth={2.6} /></i>)}</span>
      </div>
      <div className="tv__lane tv__lane--team">
        <span className="tv__who"><Icon name="users" size={18} />Sent to your team</span>
        <span className="tv__dots"><i style={v({ '--r': 6 })}><Icon name="arrowRight" size={12} strokeWidth={2.4} /></i></span>
      </div>
    </div>
  )
  if (i === 1) return (
    <div className="tv tv--cover">
      <span className="tv__item"><Icon name="package" size={20} />Kettle</span>
      <div className="tv__bar"><b /></div>
      <div className="tv__scale"><span>Bought</span><span>14 months</span><span>2-year warranty</span></div>
      <span className="tv__ok"><Icon name="check" size={14} strokeWidth={2.6} />Covered</span>
    </div>
  )
  if (i === 2) return (
    <div className="tv tv--limit">
      <div className="tv__track">
        <span className="tv__claim tv__claim--ok" style={v({ '--x': '30%' })}>$320</span>
        <span className="tv__mark"><em>Your limit $500</em></span>
        <span className="tv__claim tv__claim--hold" style={v({ '--x': '82%' })}>$780</span>
      </div>
      <div className="tv__sides"><span>Tara approves</span><span>A person approves</span></div>
    </div>
  )
  return (
    <div className="tv tv--bars">
      <span className="tv__title">Most reported faults</span>
      {[['Kettle', 92], ['E-bike', 58], ['Blender', 34]].map(([n, h], j) => (
        <div key={n} className={`tv__col${j === 0 ? ' is-top' : ''}`} style={v({ '--h': `${h}%`, '--r': j })}>
          <b /><span>{n}</span>
        </div>
      ))}
    </div>
  )
}

/** Benefits by team: what Tara does for each team, with one simple picture each. */
export function TeamCards() {
  return (
    <ul className="tc tm">
      {teams.map((t, i) => (
        <li key={t.role} className="tc__card" data-reveal="" style={v({ '--i': i % 2, '--d': '.35s' })}>
          <div className="tc__copy">
            <span className="tc__tag tc__tag--know"><i aria-hidden="true" />{t.role}</span>
            <h3>{t.title}</h3>
            <p>{t.body}</p>
          </div>
          <div className={`tc__art ${TEAM_ART[i]}`} aria-hidden="true">
            <TeamVisual i={i} />
          </div>
        </li>
      ))}
    </ul>
  )
}
