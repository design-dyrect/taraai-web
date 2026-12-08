'use client'

import { Stage, useScene, on, Photo } from './scene'
import { Icon } from '../ui/Icon'

// 0 customer asks · 1 Tara typing · 2 Tara replies · 3 customer confirms · 4 outcome · 5 out
const T = [1300, 1000, 2200, 1300, 3200, 700]

export function TroubleshootScene() {
  const { ref, step, out } = useScene(T, 4)

  return (
    <Stage
      w={560}
      h={520}
      sceneRef={ref}
      label="A customer asks Tara if her air conditioner showing error E21 is broken. Tara says it is not and tells her to rinse the air filter and restart it. She confirms it works. Outcome: fixed in chat, no warranty claim needed."
    >
      <div className={`ts scene-fade${out ? ' out' : ''}`}>
        <Photo src="/images/photos/air-conditioner.webp" x={40} y={0} w={480} h={250} pos="50% 35%" />

        <div className="ts-thread">
          <div className="msg msg--you">
            <div className="bubble bubble--user"><span className="bubble__who">Emma W.</span>My AC shows E21. Is it broken?</div>
          </div>

          {step === 1 && (
            <div className="msg"><span className="tara-av" /><div className="ts-typing"><i /><i /><i /></div></div>
          )}

          <div className={on(step >= 2, 'pc msg')}>
            <span className="tara-av" />
            <div className="bubble bubble--tara"><span className="bubble__who">Tara &middot; AI agent</span>Not broken. E21 means the air filter needs a rinse. Rinse it, refit it and restart in Cool mode.</div>
          </div>

          <div className={on(step >= 3, 'pc pc--right msg msg--you')}>
            <div className="bubble bubble--user"><span className="bubble__who">Emma W.</span>Done. It&rsquo;s cooling again, thanks!</div>
          </div>
        </div>

        <div className={on(step >= 4, 'pc pc--scale chip-card ts-done')}>
          <span className="chip-card__icon"><Icon name="check" size={18} strokeWidth={2.6} /></span>
          <div><b>Fixed in chat</b><small>No claim, no return, no visit</small></div>
        </div>
      </div>
    </Stage>
  )
}
