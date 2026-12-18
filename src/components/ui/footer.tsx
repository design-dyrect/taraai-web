'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { Icon } from './Icon'
import { DEMO_URL, Logo, StarMark } from './bits'
import { nav } from '@/content/home'
import './footer.css'

const WORD = ['Tara-mark', 'T', 'a', 'r', 'a'] as const

/**
 * Dark footer that continues the night. On cream pages it opens with a dusk band (cream -> ember -> ink);
 * pass `seamless` when it follows the home page's night scene. A sunrise glow and the giant wordmark
 * rise as the footer scrolls into view (Tara's light closing the page).
 */
export function SiteFooter({ seamless = false }: { seamless?: boolean }) {
  const rise = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = rise.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const glow = el.querySelector<HTMLElement>('.sfoot__glow')!
    const letters = Array.from(el.querySelectorAll<HTMLElement>('.sfoot__l'))
    const mid = (letters.length - 1) / 2
    const maxD = Math.max(...letters.map((_, i) => Math.abs(i - mid)))
    const stagger = 0.045
    const dur = 1 - maxD * stagger // each letter's share of the progress
    const p2Out = (t: number) => 1 - Math.pow(1 - t, 3)
    const p3Out = (t: number) => 1 - Math.pow(1 - t, 4)
    let raf = 0

    const render = () => {
      raf = 0
      // From the moment the wordmark's top enters the viewport to the end of the page
      const vh = window.innerHeight
      const top = el.getBoundingClientRect().top + window.scrollY
      const start = Math.max(0, top - vh)
      const end = document.documentElement.scrollHeight - vh
      // Too little scroll left to drive it (short page): show the finished state
      const p = end - start < 40 ? 1 : Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)))
      const g = p2Out(p)
      glow.style.transform = `translate3d(0, ${(14 * (1 - g)).toFixed(2)}%, 0) scale(${(0.72 + 0.28 * g).toFixed(4)}, ${(0.42 + 0.58 * g).toFixed(4)})`
      glow.style.opacity = (0.55 + 0.45 * g).toFixed(3)
      letters.forEach((l, i) => {
        const d = Math.abs(i - mid) * stagger
        const t = Math.min(1, Math.max(0, (p - d) / dur))
        l.style.transform = `translate3d(0, ${(104 * (1 - p3Out(t))).toFixed(2)}%, 0)`
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(render) }
    el.classList.add('is-live')
    render()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      el.classList.remove('is-live')
      glow.removeAttribute('style')
      letters.forEach((l) => l.removeAttribute('style'))
    }
  }, [])

  return (
    <footer className={`sfoot${seamless ? ' sfoot--seamless' : ''}`} data-nav-dark={seamless ? '1' : undefined}>
      {!seamless && <div className="sfoot__dusk" aria-hidden="true" />}
      <div className="sfoot__night" data-nav-dark={seamless ? undefined : '1'}>
        <div className="container">
          <div className="sfoot__card">
            <div className="sfoot__top">
              <div className="sfoot__brand">
                <Logo />
                <p>AI agent for warranty claims processing and product support, built for OEMs.</p>
              </div>
              <div className="sfoot__cta">
                <p>See Tara handle a warranty claim for one of your products.</p>
                <a href={DEMO_URL} target="_blank" rel="noopener" className="btn btn--primary">Book a demo <Icon name="arrowRight" size={16} /></a>
              </div>
            </div>

            <nav className="sfoot__grid" aria-label="Footer">
              <div>
                <h4>Product</h4>
                <ul>
                  {nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
                </ul>
              </div>
              <div>
                <h4>Company</h4>
                <ul>
                  <li><Link href="/contact">Contact</Link></li>
                  <li><a href={DEMO_URL} target="_blank" rel="noopener">Book a demo</a></li>
                </ul>
              </div>
              <div>
                <h4>Legal</h4>
                <ul>
                  <li><Link href="/privacy">Privacy policy</Link></li>
                  <li><Link href="/terms">Terms of use</Link></li>
                </ul>
              </div>
            </nav>

            <div className="sfoot__bottom">
              <span>&copy; 2026 Ingenious Minds. All rights reserved.</span>
              <span>Customers are always told when they are talking to an AI agent.</span>
            </div>
          </div>
        </div>

        <div className="sfoot__rise" ref={rise} aria-hidden="true">
          <div className="sfoot__glow" />
          <div className="sfoot__mega">
            {WORD.map((ch, i) => (
              <span key={i} className="sfoot__clip">
                <span className={`sfoot__l${i === 0 ? ' sfoot__l--mark' : ''}`}>
                  {i === 0 ? <StarMark bare className="sfoot__megamark" /> : ch}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
