'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Icon } from './Icon'
import { DEMO_URL, Logo, Rich } from './bits'
import { nav, faqs } from '@/content/home'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [onDark, setOnDark] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // The nav switches to dark glass while it floats over the dark top of a dusk hero ([data-nav-dark]),
    // and to light glass once it reaches the cream page.
    const f = () => {
      setScrolled(window.scrollY > 8)
      let d = false
      document.querySelectorAll<HTMLElement>('[data-nav-dark]').forEach((el) => {
        const r = el.getBoundingClientRect()
        const share = Number(el.dataset.navDark) || 0.5
        if (r.top < 44 && r.top + r.height * share > 44) d = true
      })
      setOnDark(d)
    }
    // Hero headlines: wrap each word so it can rise out of a clipped line on load
    let w = 0
    const splitText = (node: Node) => {
      if (node.nodeType === 3) {
        const parts = (node.textContent || '').split(/(\s+)/)
        const frag = document.createDocumentFragment()
        for (const part of parts) {
          if (!part) continue
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); continue }
          const outer = document.createElement('span'); outer.className = 'split-word'
          const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--w', String(w++))
          outer.appendChild(inner); frag.appendChild(outer)
        }
        node.parentNode?.replaceChild(frag, node)
      } else if (node.nodeType === 1 && !(node as HTMLElement).classList.contains('split-word')) {
        Array.from(node.childNodes).forEach(splitText)
      }
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll<HTMLElement>('.hero .h1, .page-hero .h1').forEach((h) => {
        if (h.dataset.split) return
        h.dataset.split = '1'; w = 0
        h.setAttribute('aria-label', h.textContent || '')
        Array.from(h.childNodes).forEach(splitText)
        h.classList.add('is-split')
      })
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}${onDark ? ' nav--on-dark' : ''}`}>
        <div className="container nav__inner">
          <Logo />
          <nav className="nav__links" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
          </nav>
          <div className="nav__right">
            <a href={DEMO_URL} target="_blank" rel="noopener" className="btn btn--primary btn--sm">Book a demo</a>
            <button className="nav__menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <Icon name={open ? 'x' : 'menu'} size={18} />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="mobile-menu" role="dialog" aria-label="Menu">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
          <a href={DEMO_URL} target="_blank" rel="noopener" className="btn btn--primary" onClick={() => setOpen(false)}>
            Book a demo <Icon name="arrowRight" size={16} />
          </a>
        </div>
      )}
    </>
  )
}

/** Adds .is-in to .reveal / .grow / [data-reveal] elements the first time they enter the viewport. */
export function RevealObserver() {
  useEffect(() => {
    ;(window as unknown as { __revealReady?: boolean }).__revealReady = true
    const sel = '.reveal:not(.is-in), .grow:not(.is-in), [data-reveal]:not(.is-in)'
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0 },
    )
    const scan = () => document.querySelectorAll(sel).forEach((el) => io.observe(el))
    scan()
    // Re-scan when React re-renders or adds elements, so nothing stays hidden.
    let queued = false
    const mo = new MutationObserver(() => {
      if (queued) return
      queued = true
      requestAnimationFrame(() => { queued = false; scan() })
    })
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
  return null
}

export function FaqList({ items = faqs }: { items?: { q: string; a: string; link?: { href: string; label: string } }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="faq__list">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q} className={`faq__item${isOpen ? ' open' : ''}`}>
            <h3>
              <button className="faq__q" aria-expanded={isOpen} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                {f.q}
                <span className="faq__icon"><Icon name="plus" size={15} /></span>
              </button>
            </h3>
            <div className="faq__a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
              <div>
                <p>
                  <Rich text={f.a} />
                  {f.link && (<>{' '}<Link href={f.link.href}>{f.link.label}</Link></>)}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
