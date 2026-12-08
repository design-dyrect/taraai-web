'use client'

import { Icon } from '@/components/ui/Icon'
import { StarMark } from '@/components/ui/bits'
import { MediaStage, useLoop } from '@/components/motion/media'
import { Head, Row, Stage, Status, Tick, on } from '@/components/features/scenes'
import type { SecurityScene } from '@/content/security'

/*
 * Security page scenes. Same card language as the features page: one card builds up line by line,
 * ends on a plain outcome, then loops (only while on screen; static with ?static or reduced motion).
 */

/* ---------- Hero: a warranty team at work while Tara evaluates and routes each claim (photo) ---------- */
const CHECKS = ['Checking the evidence', 'Evaluating against your guardrails', 'Routing exceptions to your team', 'Saving the decision record']
const DONE = ['Evidence checked', 'Evaluated against your guardrails', 'Exceptions routed to your team', 'Decision record saved']
const T_HERO = [900, 1300, 1300, 1300, 1300, 4800]
export function SecurityHeroScene() {
  const { step, setVisible } = useLoop(T_HERO, 5)
  // step 0: card appears, 1-4: each check runs, 5: all done
  return (
    <MediaStage
      className="fx-hero sx-hero-media"
      poster="/images/photos/team-review.webp"
      pos="72% 50%"
      ratio="1 / 1"
      onVisible={setVisible}
      label="A member of a warranty team at their desk. Tara checks the evidence on each claim, evaluates it against the team's guardrails, routes exceptions to the team and saves a record of every decision."
    >
      <div className="ov ov--bl" data-depth="">
        <div className="ov-card fx-checks sx-checks">
          <div className="fx-who"><StarMark className="fx-star" bare /><span><b>{step >= 5 ? 'Claim evaluated' : 'Tara is evaluating the claim'}</b><small>AI warranty agent</small></span></div>
          <ul>
            {CHECKS.map((c, i) => {
              const state = step >= i + 2 ? 'done' : step === i + 1 ? 'run' : 'wait'
              return (
                <li key={c} className={`fx-check is-${state}`}>
                  <span className="fx-check__ic">{state === 'done' ? <Icon name="check" size={12} strokeWidth={3} /> : <i />}</span>
                  {state === 'done' ? DONE[i] : `${c}\u2026`}
                </li>
              )
            })}
          </ul>
          <div className={`fx-verdict${step >= 5 ? ' on is-done' : ''}`}>
            <span className="fx-verdict__ic"><Icon name="users" size={15} strokeWidth={2.4} /></span>
            <span><b>Your team stays in control</b><small>Every decision is on record</small></span>
          </div>
        </div>
      </div>
    </MediaStage>
  )
}

/* ---------- Section scenes ---------- */

const T_DATA = [900, 900, 900, 900, 3600]
function Data() {
  const { step, setVisible } = useLoop(T_DATA, 4)
  return (
    <Stage onVisible={setVisible} label="A claim is saved in the customer's own systems: the conversation and photos in the helpdesk, the decision and repair in the warranty system, and the customer record in the CRM.">
      <Head title="Saving claim #4182" />
      <ul className="fx-rows">
        <Row show={step >= 1} label="Helpdesk" value="Conversation and photos" />
        <Row show={step >= 2} label="Warranty system" value="Decision and repair" />
        <Row show={step >= 3} label="CRM" value="Customer record" />
      </ul>
      <Status show={step >= 4} icon="lock">Saved in your own systems</Status>
    </Stage>
  )
}

const T_DIS = [1200, 1400, 1200, 4000]
function Disclosure() {
  const { step, setVisible } = useLoop(T_DIS, 3)
  return (
    <Stage onVisible={setVisible} label="Tara opens a chat by saying it is an AI warranty agent. The customer then describes the problem.">
      <div className="fx-who"><StarMark className="fx-star" bare /><span><b>Chat with Tara</b><small>AI warranty agent</small></span></div>
      <p className={on(step >= 1, 'fx-bubble fx-bubble--tara mg')}>Hi, I&rsquo;m Tara, an AI agent. I can help with your warranty claim.</p>
      <p className={on(step >= 2, 'fx-bubble fx-bubble--cust mg')}>My e&#8209;bike battery won&rsquo;t charge.</p>
      <Status show={step >= 3} icon="message">Customer told it&rsquo;s AI in the first message</Status>
    </Stage>
  )
}

const T_GR = [900, 900, 900, 900, 3600]
function Guardrails() {
  const { step, setVisible } = useLoop(T_GR, 4)
  return (
    <Stage onVisible={setVisible} label="Example guardrails: Tara may handle claims under $300; every rejection and every possible fraud case always goes to a person. Recommend-only mode is on.">
      <Head title="Your guardrails" />
      <ul className="fx-rows">
        <Row show={step >= 1} label="Tara may handle" value="Claims under $300" />
        <Row show={step >= 2} label="Always a person" value="Every rejection" />
        <Row show={step >= 3} label="Always a person" value="Possible fraud" />
      </ul>
      <Status show={step >= 4} icon="sliders" outline>Recommend-only mode is on</Status>
    </Stage>
  )
}

const T_FAIR = [900, 900, 900, 900, 3800]
function Fairness() {
  const { step, setVisible } = useLoop(T_FAIR, 4)
  return (
    <Stage onVisible={setVisible} label="Before any decision, Tara checks local consumer rights first, applies the same rules as every other channel, and holds possible fraud for your team instead of rejecting it.">
      <Head title="Before any decision" />
      <ul className="fx-ticks">
        <Tick done={step >= 1}>Local consumer rights checked first</Tick>
        <Tick done={step >= 2}>Same rules as every other channel</Tick>
        <Tick done={step >= 3}>Possible fraud held, not rejected</Tick>
      </ul>
      <Status show={step >= 4} icon="users" outline>Ready for your team to review</Status>
    </Stage>
  )
}

const T_AUD = [900, 900, 900, 900, 3800]
function Audit() {
  const { step, setVisible } = useLoop(T_AUD, 4)
  return (
    <Stage onVisible={setVisible} label="Why a claim was decided: the evidence was a receipt and two photos, the guardrail sent claims over $300 to the team, the decision was a repair, and it was reviewed by the warranty team.">
      <Head title="Why was this claim decided?" />
      <ul className="fx-rows">
        <Row show={step >= 1} label="Evidence" value="Receipt, 2 photos" />
        <Row show={step >= 2} label="Guardrail" value="Over $300: your team" />
        <Row show={step >= 3} label="Decision" value="Repair" />
        <Row show={step >= 4} label="Reviewed by" value="Your warranty team" />
      </ul>
    </Stage>
  )
}

export function SecurityScene({ scene }: { scene: SecurityScene }) {
  const map = { data: Data, disclosure: Disclosure, guardrails: Guardrails, fairness: Fairness, audit: Audit }
  const C = map[scene]
  return <C />
}
