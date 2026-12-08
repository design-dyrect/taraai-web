'use client'

import { Icon } from '@/components/ui/Icon'
import { StarMark } from '@/components/ui/bits'
import { MediaStage, useLoop } from '@/components/motion/media'

/* Hero: one claim moving through the five stages, on a photo of the product (brand removed) */
const RUN = ['Understanding the problem', 'Trying a fix first', 'Checking the evidence', 'Evaluating against your guardrails', 'Arranging the repair']
const DONE = ['Problem understood', 'Fix tried first', 'Evidence checked', 'Evaluated against your guardrails', 'Repair arranged']
const T_HERO = [900, 1300, 1300, 1300, 1300, 1300, 4800]

export function HowHeroScene() {
  const { step, setVisible } = useLoop(T_HERO, 6)
  // step 0: card appears, 1-5: each stage runs, 6: all done
  return (
    <MediaStage
      className="fx-hero hw-hero"
      poster="/images/photos/ebike-claim.webp"
      pos="50% 70%"
      ratio="4 / 5"
      onVisible={setVisible}
      label="An e-bike parked on a street. Tara moves a warranty claim through five stages: it understands the problem, tries a fix first, checks the evidence, evaluates the claim against your guardrails and arranges the repair, keeping the customer updated."
    >
      <div className="ov ov--tl" data-depth="">
        <div className="ov-card fx-checks hw-checks">
          <div className="fx-who"><StarMark className="fx-star" bare /><span><b>{step >= 6 ? 'Claim resolved' : 'Tara is handling the claim'}</b><small>AI warranty agent</small></span></div>
          <ul>
            {RUN.map((c, i) => {
              const state = step >= i + 2 ? 'done' : step === i + 1 ? 'run' : 'wait'
              return (
                <li key={c} className={`fx-check is-${state}`}>
                  <span className="fx-check__ic">{state === 'done' ? <Icon name="check" size={12} strokeWidth={3} /> : <i />}</span>
                  {state === 'done' ? DONE[i] : `${c}…`}
                </li>
              )
            })}
          </ul>
          <div className={`fx-verdict${step >= 6 ? ' on is-done' : ''}`}>
            <span className="fx-verdict__ic"><Icon name="message" size={15} strokeWidth={2.4} /></span>
            <span><b>Customer kept updated</b><small>At every step of the claim</small></span>
          </div>
        </div>
      </div>
    </MediaStage>
  )
}
