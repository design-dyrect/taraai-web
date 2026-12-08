'use client'

import { Stage, useScene, on, Photo } from './scene'
import { Icon } from '../ui/Icon'

// 0 customer sends receipt + photo · 1-3 checks tick · 4 approved · 5 out
const T = [1400, 700, 700, 900, 3400, 700]

const checks = ['In warranty', 'Serial number valid', 'Under your $500 guardrail']

export function DecisionScene() {
  const { ref, step, out } = useScene(T, 4)

  return (
    <Stage
      w={560}
      h={520}
      sceneRef={ref}
      label="An e-bike owner sends a receipt and a photo of a battery that won't hold a charge. Tara checks it is in warranty, the serial number is valid and the claim is under the brand's $500 guardrail, then approves a new battery."
    >
      <div className={`dc scene-fade${out ? ' out' : ''}`}>
        <Photo src="/images/photos/ebike.webp" x={20} y={0} w={270} h={520} pos="50% 62%" />

        <div className="msg msg--you dc-ask">
          <div className="bubble bubble--user">
            <span className="bubble__who">Liam R.</span>
            <span className="dc-files">
              <span className="dc-file"><Icon name="file" size={16} />Receipt.pdf</span>
              <span className="dc-file"><Icon name="image" size={16} />battery.jpg</span>
            </span>
            My battery won&rsquo;t hold a charge.
          </div>
        </div>

        <ul className="dc-checks">
          {checks.map((c, i) => (
            <li key={c} className={step >= 1 + i ? 'done' : ''}>
              <span className="dc-tick"><Icon name="check" size={13} strokeWidth={3} /></span>
              {c}
            </li>
          ))}
        </ul>

        <div className={on(step >= 4, 'pc pc--scale chip-card chip-card--lg dc-done')}>
          <span className="chip-card__icon"><Icon name="check" size={22} strokeWidth={2.6} /></span>
          <div><b>Approved: new battery</b><small>Decided by Tara within your guardrails</small></div>
        </div>
      </div>
    </Stage>
  )
}
