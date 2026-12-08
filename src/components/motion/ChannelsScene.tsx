'use client'

import { Stage, useScene, on, Cursor, Photo } from './scene'
import { Icon } from '../ui/Icon'

// 0 Tara asks · 1 cursor moves · 2 click "Live video" · 3 call opens · 4 Tara speaks · 5 outcome · 6 out
const T = [1300, 1000, 700, 1200, 1500, 3200, 700]

const options = [
  { icon: 'chat', label: 'Chat' },
  { icon: 'phone', label: 'Call' },
  { icon: 'video', label: 'Live video' },
]

export function ChannelsScene() {
  const { ref, step, out } = useScene(T, 5)
  const call = step >= 3
  const cursor = step === 0 ? { x: 520, y: 470 } : { x: 452, y: 368 }

  return (
    <Stage
      w={560}
      h={520}
      sceneRef={ref}
      label="A customer opens help on her phone. Tara asks what is wrong with the product and offers chat, a call or live video. She clicks Live video and is talking to Tara straight away, with no claim form."
    >
      <div className={`cs scene-fade${out ? ' out' : ''}`}>
        <Photo src="/images/photos/customer-phone.webp" x={0} y={10} w={420} h={330} pos="72% 50%" />

        <div className="chip-card cs-card">
          <div className={`cs-ask${call ? ' gone' : ''}`}>
            <div className="cs-hi"><span className="tara-av" />Hi, I&rsquo;m Tara. What&rsquo;s wrong with your product?</div>
            <div className="cs-box">
              <span className="cs-box__ph">Describe the problem&hellip;</span>
              <div className="cs-options">
                {options.map((o, i) => (
                  <span key={o.label} className={`cs-opt press${i === 2 && step >= 2 ? ' picked' : ''}${i === 2 && step === 2 ? ' pressed' : ''}`}>
                    <Icon name={o.icon} size={15} />
                    {o.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className={`cs-call${call ? ' on' : ''}`}>
            <div className="cs-call__head"><span className="dot dot--live" />Live video with Tara<span className="cs-call__time">00:04</span></div>
            <div className={on(step >= 4, 'pc msg')}>
              <span className="tara-av" />
              <div className="bubble bubble--tara">Hi Emma. Point your camera at the product and show me what&rsquo;s happening.</div>
            </div>
            <div className="cs-call__ctrl">
              <span><Icon name="mic" size={16} /></span>
              <span className="hs-end"><Icon name="phone" size={16} /></span>
              <span><Icon name="video" size={16} /></span>
            </div>
          </div>
        </div>

        <div className={on(step >= 5, 'pc pc--scale chip-card cs-done')}>
          <span className="chip-card__icon"><Icon name="check" size={18} strokeWidth={2.6} /></span>
          <div><b>Connected in one tap</b><small>No claim form to fill in</small></div>
        </div>

        {step <= 2 && <Cursor x={cursor.x} y={cursor.y} tap={step === 2} />}
      </div>
    </Stage>
  )
}
