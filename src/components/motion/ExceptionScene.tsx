'use client'

import { Stage, useScene, on, Cursor, Photo } from './scene'
import { Icon } from '../ui/Icon'

// 0 claim arrives · 1 recommendation · 2 cursor moves · 3 click · 4 approved + customer told · 5 out
const T = [1200, 1500, 1000, 700, 3400, 700]
// Where the Approve button sits on the canvas
const CX = 226
const CY = 340

export function ExceptionScene() {
  const { ref, step, out } = useScene(T, 4)
  const approved = step >= 4

  return (
    <Stage
      w={560}
      h={520}
      sceneRef={ref}
      label="A $1,240 treadmill motor claim is above the brand's $500 guardrail, so Tara sends it to a support agent with a recommended decision: approve a repair, not a replacement. He clicks Approve and the customer is told."
    >
      <div className={`ex scene-fade${out ? ' out' : ''}`}>
        <Photo src="/images/photos/support-agent.webp" x={0} y={0} w={420} h={290} pos="62% 40%" />

        <div className="chip-card ex-card">
          <div className="ex-claim"><b>Treadmill motor failure</b><span className="ex-value">$1,240</span></div>
          <span className="ex-flag"><Icon name="users" size={14} />Above your $500 guardrail, sent to your team</span>
          <div className={on(step >= 1, 'pc ex-rec')}>
            <small>Tara recommends</small>
            <b>Approve a repair, not a replacement</b>
            <span>Based on historical data and your policy</span>
          </div>
          <div className={on(step >= 1, 'pc ex-actions')}>
            <span className={`ex-btn ex-btn--primary press${step === 3 ? ' pressed' : ''}`}>
              {approved ? <><Icon name="check" size={15} strokeWidth={2.6} />Approved</> : 'Approve'}
            </span>
            <span className="ex-btn">Change</span>
          </div>
        </div>

        <div className={on(approved, 'pc pc--scale chip-card ex-done')}>
          <span className="chip-card__icon"><Icon name="message" size={17} /></span>
          <div><b>Customer told: repair approved</b><small>Your team made the final call</small></div>
        </div>

        {step >= 1 && step <= 3 && <Cursor x={step >= 2 ? CX : 520} y={step >= 2 ? CY : 500} tap={step === 3} />}
      </div>
    </Stage>
  )
}
