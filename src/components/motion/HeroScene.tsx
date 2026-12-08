'use client'

import { Stage, useScene, on, Photo } from './scene'
import { Icon } from '../ui/Icon'

// 0 call starts · 1 Tara frames the door · 2 Tara found card · 3 Tara speaks · 4 hold · 5 outcome · 6 out
const T = [900, 1200, 1100, 2000, 900, 3400, 700]

export function HeroScene() {
  const { ref, step, out } = useScene(T, 5)

  return (
    <Stage
      w={560}
      h={620}
      bare
      sceneRef={ref}
      label="A customer shows their washing machine to Tara, an AI agent, on a live video call. Tara spots that the door seal is blocked, explains how to clear it, and the problem is fixed on the call with no warranty claim needed."
    >
      <div className={`hero-scene scene-fade${out ? ' out' : ''}`}>
        <Photo src="/images/photos/laundry-room.webp" x={0} y={40} w={400} h={540} pos="58% 50%" className="photo--soft" />

        <div className="phone hs-phone">
          <div className="phone__screen">
            <div className="phone__notch" />
            <div className="hs-feed">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/photos/laundry-room.webp" alt="" className="hs-feed__img" />
            </div>
            <div className="hs-top">
              <span className="ui-chip ui-chip--glass"><span className="dot dot--live" />Live video with Tara</span>
            </div>
            <div className={on(step >= 1, 'pc pc--scale hs-ring')} />
            <div className={on(step >= 3, 'pc hs-bubble')}>
              <div className="bubble bubble--tara">
                <span className="bubble__who">Tara &middot; AI agent</span>
                A sock is caught in the door seal. Pull it out and close the door.
              </div>
            </div>
          </div>
        </div>

        <div className={on(step >= 2, 'pc pc--left chip-card hs-found')}>
          <span className="chip-card__icon chip-card__icon--soft"><Icon name="search" size={17} /></span>
          <div><small>Tara found</small><b>Door seal blocked</b></div>
        </div>

        <div className={on(step >= 5, 'pc pc--scale chip-card chip-card--lg hs-done')}>
          <span className="chip-card__icon"><Icon name="check" size={22} strokeWidth={2.6} /></span>
          <div><b>Fixed on the call</b><small>No warranty claim needed</small></div>
        </div>
      </div>
    </Stage>
  )
}
