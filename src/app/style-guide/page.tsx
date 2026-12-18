import type { Metadata } from 'next'
import { Google_Sans_Flex, Google_Sans_Code } from 'next/font/google'
import { Icon } from '@/components/ui/Icon'
import { StarMark } from '@/components/ui/bits'
import './sg.css'

/* Tara style guide. A working reference for the website: every token here is
   the value the site should use, and every sample is rendered with real CSS. */

const display = Google_Sans_Flex({ subsets: ['latin'], axes: ['ROND', 'opsz'], variable: '--sg-display', display: 'swap' })
const mono = Google_Sans_Code({ subsets: ['latin'], variable: '--sg-mono', display: 'swap' })

export const metadata: Metadata = {
  title: 'Style guide | Tara',
  robots: { index: false, follow: false },
}

/* ---------- data ---------- */

const primary = [
  { name: 'Ink 900', token: '--ink-900', hex: '#1A0F0A', use: 'Headlines, body text, primary buttons, dark sections, footer', on: '#FFF6EF' },
  { name: 'Ink 800', token: '--ink-800', hex: '#2A1A11', use: 'Hover on primary buttons, raised surfaces on dark', on: '#FFF6EF' },
  { name: 'Ink 700', token: '--ink-700', hex: '#3D2A1E', use: 'Borders and dividers on dark sections', on: '#FFF6EF' },
]
const secondary = [
  { name: 'Rust', token: '--ember-900', hex: '#7A2A0C', use: 'Deep end of the dusk gradient', on: '#FFF6EF' },
  { name: 'Ember 700', token: '--ember-700', hex: '#C2410C', use: 'Filled ember button, links, labels, any orange text', on: '#FFFFFF' },
  { name: 'Ember 500', token: '--ember-500', hex: '#F25F1C', use: 'Glows, gradients, icons, the logo star. Never small text', on: '#1A0F0A' },
  { name: 'Ember 400', token: '--ember-400', hex: '#FF7A2E', use: 'Hover glow, highlights in illustrations', on: '#1A0F0A' },
  { name: 'Peach', token: '--peach', hex: '#FFC9A3', use: 'Light end of the gradient, soft tints behind product frames', on: '#1A0F0A' },
]
const neutrals = [
  { name: 'Cream', token: '--cream', hex: '#F8F4EE', use: 'Page background', on: '#1A0F0A' },
  { name: 'Sand', token: '--sand', hex: '#F2ECE4', use: 'Sunken areas, inputs, alternate sections', on: '#1A0F0A' },
  { name: 'Clay', token: '--clay', hex: '#E6DDD2', use: 'Borders on cream, disabled fills', on: '#1A0F0A' },
  { name: 'Surface', token: '--surface', hex: '#FFFFFF', use: 'Cards, product frames, popovers', on: '#1A0F0A' },
]
const text = [
  { name: 'Text 1', token: '--text-1', hex: '#1A0F0A', ratio: '17.2', use: 'Headlines and body' },
  { name: 'Text 2', token: '--text-2', hex: '#5C4F47', ratio: '7.2', use: 'Paragraphs under headings, descriptions' },
  { name: 'Text 3', token: '--text-3', hex: '#7A6C63', ratio: '4.6', use: 'Captions, metadata, placeholders' },
  { name: 'Text on dark', token: '--text-inverse', hex: '#FFF6EF', ratio: '17.6', use: 'All text on Ink' },
]
const semantic = [
  { name: 'Approved', token: '--success', hex: '#1F6B37', tint: '#E3F1E6', use: 'Claim approved, check passed' },
  { name: 'Needs info', token: '--warning', hex: '#9A5B00', tint: '#FBEFD9', use: 'Waiting on the customer, missing receipt' },
  { name: 'Rejected', token: '--danger', hex: '#B42318', tint: '#FBE4E1', use: 'Claim declined, error, failed upload' },
  { name: 'Routed', token: '--routed', hex: '#1A0F0A', tint: '#F2ECE4', use: 'Sent to your team for a decision' },
]

const typeScale = [
  { name: 'Display', cls: 't-display', spec: 'Google Sans Flex 600 · 64–112px · 1.0 · −4.5%', sample: 'Warranty, handled' },
  { name: 'H1', cls: 't-h1', spec: 'Google Sans Flex 600 · 40–80px · 1.03 · −4.2%', sample: 'Resolve warranty claims' },
  { name: 'H2', cls: 't-h2', spec: 'Google Sans Flex 600 · 30–48px · 1.08 · −3.5%', sample: 'Trained on real claims data' },
  { name: 'H3', cls: 't-h3', spec: 'Google Sans Flex 600 · 25–34px · 1.14 · −3%', sample: 'Every decision has a saved record' },
  { name: 'H4', cls: 't-h4', spec: 'Google Sans Flex 600 · 17–19px · 1.3 · −2%', sample: 'You set the limits Tara works within' },
  { name: 'Lead', cls: 't-lead', spec: 'Google Sans Flex 400 · 16.5–19px · 1.55 · −1%', sample: 'Tara talks to your customers, checks warranty coverage and decides routine claims within the guardrails you set.' },
  { name: 'Body', cls: 't-body', spec: 'Google Sans Flex 400 · 17px · 1.55', sample: 'Complex or high-value claims go to your team with a summary and a decision recommended from your claim history.' },
  { name: 'Small', cls: 't-small', spec: 'Google Sans Flex 500 · 14–15px · 1.5', sample: 'Customers are always told when they are talking to an AI agent.' },
  { name: 'Eyebrow', cls: 't-eyebrow', spec: 'Google Sans Code 500 · 12px · uppercase · +8%', sample: 'Warranty claims automation' },
  { name: 'Data', cls: 't-data', spec: 'Google Sans Code 400 · 14px · tabular', sample: 'CLM-20481 · SN 7F3K-22A9 · 14 months' },
]

const icons = ['arrowRight', 'check', 'x', 'plus', 'chat', 'phone', 'video', 'upload', 'search', 'users', 'shuffle', 'wrench', 'chart', 'eye', 'file', 'plug', 'scale', 'shield', 'message', 'sliders', 'history', 'lock', 'info', 'clock', 'inbox', 'mic', 'image', 'sparkle', 'layers', 'package', 'book', 'truck', 'receipt', 'calendar', 'flag', 'droplet']

const sections = [
  ['principles', 'Principles'], ['colour', 'Colour'], ['gradients', 'Gradients'], ['type', 'Typography'],
  ['layout', 'Spacing & layout'], ['radius', 'Radius & elevation'], ['glass', 'Glass'], ['buttons', 'Buttons'],
  ['forms', 'Forms'], ['badges', 'Badges & status'], ['cards', 'Cards'], ['icons', 'Icons'], ['logo', 'Logo'],
  ['motion', 'Motion'], ['tokens', 'Tokens'],
] as const

/* ---------- small helpers ---------- */

function Swatch({ s, big = false }: { s: { name: string; token: string; hex: string; use: string; on?: string }; big?: boolean }) {
  return (
    <figure className={`sw${big ? ' sw--big' : ''}`}>
      <div className="sw__chip" style={{ background: s.hex, color: s.on ?? '#1A0F0A' }}>
        <span className="sw__aa">Aa</span>
      </div>
      <figcaption>
        <strong>{s.name}</strong>
        <code>{s.hex}</code>
        <code className="sw__tok">{s.token}</code>
        <span>{s.use}</span>
      </figcaption>
    </figure>
  )
}

function Head({ id, n, title, intro }: { id: string; n: string; title: string; intro: string }) {
  return (
    <header className="sg-head" id={id}>
      <span className="t-eyebrow">{n}</span>
      <h2 className="t-h2">{title}</h2>
      <p className="t-lead">{intro}</p>
    </header>
  )
}

function Rule({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className={`rule rule--${ok ? 'do' : 'dont'}`}>
      <span className="rule__mark"><Icon name={ok ? 'check' : 'x'} size={14} strokeWidth={2.4} /></span>
      {children}
    </li>
  )
}

/* ---------- page ---------- */

export default function StyleGuide() {
  return (
    <div className={`sg ${display.variable} ${mono.variable}`}>
      {/* Cover: the dusk gradient with the glass nav floating over it */}
      <section className="sg-cover">
        <div className="sg-cover__nav glass glass--dark">
          <span className="sg-logo"><StarMark className="sg-logo__mark" /> Tara</span>
          <nav>{sections.slice(0, 6).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          <a className="btn btn--light btn--sm" href="#tokens">Tokens</a>
        </div>
        <div className="sg-cover__body">
          <span className="t-eyebrow sg-cover__eyebrow">Tara design system · v1 · December 2026</span>
          <h1 className="t-display">Style guide</h1>
          <p className="t-lead">Colour, type, glass, components and motion for the Tara website. Tara means star: the system is a star rising at dusk. Ink sky, one ember of light, warm paper below.</p>
        </div>
      </section>

      <div className="sg-wrap">
        <aside className="sg-toc">
          <span className="t-eyebrow">Contents</span>
          <ol>{sections.map(([id, label], i) => <li key={id}><a href={`#${id}`}><span>{String(i + 1).padStart(2, '0')}</span>{label}</a></li>)}</ol>
        </aside>

        <main className="sg-main">
          {/* 01 Principles */}
          <Head id="principles" n="01" title="Principles" intro="Five rules every page follows. When a choice is unclear, these decide it." />
          <div className="principles">
            {[
              ['Ink is the voice', 'Text, primary buttons and the footer are warm ink, not pure black. Warm ink sits naturally on cream and next to ember.'],
              ['One ember of light', 'Orange appears where Tara acts or where we want attention: the logo star, a glow, one call to action. Never as a fill for whole sections.'],
              ['Dusk, not rainbow', 'Colour moves in one direction only: ink to rust to ember to peach to cream. No blues, purples or unrelated tints.'],
              ['Glass only over something', 'Glass is for surfaces that float above imagery or the gradient, like the nav or a call card. On flat cream it is just a white card.'],
              ['Proof over decoration', 'Every visual shows the product: a claim, a receipt check, a decision. Shapes and effects never stand in for content.'],
            ].map(([t, d], i) => (
              <div key={t} className="principle">
                <span className="t-data">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="t-h4">{t}</h3>
                <p className="t-small">{d}</p>
              </div>
            ))}
          </div>

          {/* 02 Colour */}
          <Head id="colour" n="02" title="Colour" intro="Taken from the Tara star: a glowing ember against a dark sky. Warm ink is primary, ember is secondary, cream is the paper everything sits on." />

          <div className="ratio">
            <div style={{ flex: 60, background: '#F8F4EE' }}><span>Cream 60%</span></div>
            <div style={{ flex: 30, background: '#1A0F0A', color: '#FFF6EF' }}><span>Ink 30%</span></div>
            <div style={{ flex: 10, background: '#C2410C', color: '#fff' }}><span>Ember 10%</span></div>
          </div>
          <p className="t-small sg-note">Rough share of any page. If ember covers more than about a tenth of the screen, pull it back.</p>

          <h3 className="t-h3 sg-sub">Primary · Ink</h3>
          <div className="sw-grid sw-grid--3">{primary.map((s) => <Swatch key={s.hex} s={s} big />)}</div>

          <h3 className="t-h3 sg-sub">Secondary · Ember</h3>
          <div className="sw-grid sw-grid--5">{secondary.map((s) => <Swatch key={s.hex} s={s} />)}</div>
          <div className="callout">
            <Icon name="info" size={18} />
            <p className="t-small"><strong>Ember 500 is for light, not for text.</strong> White on Ember 500 is only 3.3:1 and fails WCAG AA. Filled orange buttons use Ember 700 (white text, 5.2:1). Orange text on cream uses Ember 700 (4.7:1).</p>
          </div>

          <h3 className="t-h3 sg-sub">Neutrals</h3>
          <div className="sw-grid sw-grid--4">{neutrals.map((s) => <Swatch key={s.hex} s={s} />)}</div>

          <h3 className="t-h3 sg-sub">Text</h3>
          <div className="text-levels">
            {text.map((t) => (
              <div key={t.name} className={`text-level${t.name === 'Text on dark' ? ' text-level--dark' : ''}`}>
                <span className="text-level__aa" style={{ color: t.hex }}>Aa</span>
                <div>
                  <strong>{t.name}</strong> <code>{t.hex}</code>
                  <span className="t-small">{t.use}</span>
                </div>
                <span className="text-level__ratio">{t.ratio}:1</span>
              </div>
            ))}
          </div>

          <h3 className="t-h3 sg-sub">Status</h3>
          <p className="t-small sg-note">Used only inside product visuals (claim cards, dashboards), never for page decoration. Each has a text colour and a tint for its background.</p>
          <div className="sw-grid sw-grid--4">
            {semantic.map((s) => (
              <figure key={s.name} className="sw">
                <div className="sw__chip sw__chip--split"><span style={{ background: s.hex }} /><span style={{ background: s.tint }} /></div>
                <figcaption><strong>{s.name}</strong><code>{s.hex} · {s.tint}</code><code className="sw__tok">{s.token}</code><span>{s.use}</span></figcaption>
              </figure>
            ))}
          </div>

          <h3 className="t-h3 sg-sub">Approved pairs</h3>
          <div className="pairs">
            {[
              ['#1A0F0A', '#F8F4EE', 'Ink on cream', '17.2'], ['#FFF6EF', '#1A0F0A', 'Cream on ink', '17.6'], ['#FFFFFF', '#C2410C', 'White on Ember 700', '5.2'],
              ['#1A0F0A', '#F25F1C', 'Ink on Ember 500', '5.8'], ['#1A0F0A', '#FFC9A3', 'Ink on peach', '12.7'], ['#C2410C', '#F8F4EE', 'Ember 700 on cream', '4.7'],
            ].map(([fg, bg, label, r]) => (
              <div key={label} className="pair" style={{ background: bg, color: fg }}>
                <span className="pair__big">Aa</span>
                <span className="t-small">{label}</span>
                <span className="pair__r">{r}:1 · AA</span>
              </div>
            ))}
            <div className="pair pair--bad" style={{ background: '#F25F1C', color: '#fff' }}>
              <span className="pair__big">Aa</span><span className="t-small">White on Ember 500</span><span className="pair__r">3.3:1 · fails</span>
            </div>
          </div>

          {/* 03 Gradients */}
          <Head id="gradients" n="03" title="Gradients" intro="Two gradients, both from the dusk sky. They mark the start and end of a page: the hero rises out of the dark, the footer sets back into it." />
          <div className="grads">
            <figure className="grad">
              <div className="grad__chip g-dusk" />
              <figcaption><strong>Dusk</strong><span className="t-small">Hero and footer only. Ink → rust → ember → peach → cream, top to bottom. Headline sits in the dark top third so contrast holds.</span>
                <code>linear-gradient(180deg, #1A0F0A 0%, #2A1309 30%, #7A2A0C 52%, #F25F1C 72%, #FFC9A3 88%, #F8F4EE 100%)</code></figcaption>
            </figure>
            <figure className="grad">
              <div className="grad__chip g-glow" />
              <figcaption><strong>Ember glow</strong><span className="t-small">A soft light behind one product frame or the final call to action. One per screen.</span>
                <code>radial-gradient(60% 60% at 50% 100%, rgba(242,95,28,.55), rgba(255,201,163,.25) 45%, transparent 70%)</code></figcaption>
            </figure>
            <figure className="grad">
              <div className="grad__chip g-peach" />
              <figcaption><strong>Peach wash</strong><span className="t-small">Background for product frames on cream sections, so a white UI card has something to sit on.</span>
                <code>linear-gradient(160deg, #FFC9A3 0%, #FDE3CF 45%, #F8F4EE 100%)</code></figcaption>
            </figure>
          </div>
          <ul className="rules">
            <Rule ok>Add the grain texture (3% opacity) over Dusk so large gradients don’t band on cheap screens.</Rule>
            <Rule ok={false}>No gradient text, no gradient buttons, no gradients in any other hue.</Rule>
          </ul>

          {/* 04 Typography */}
          <Head id="type" n="04" title="Typography" intro="Loud, wide headlines and a calm, friendly body. Headlines are set wide and heavy so the main claim lands at a glance; body text stays light and easy to read." />
          <div className="fonts">
            <div className="font font--display">
              <span className="font__aa" style={{ fontFamily: 'var(--sg-display)', fontWeight: 600 }}>Aa</span>
              <div><strong>Google Sans Flex · rounded</strong><span className="t-small">Headlines at weight 600, normal width, rounded corners (ROND 100), tight tracking. The same family the colour reference uses.</span></div>
            </div>
            <div className="font">
              <span className="font__aa" style={{ fontFamily: 'var(--sg-body)', fontWeight: 500 }}>Aa</span>
              <div><strong>Google Sans Flex · text</strong><span className="t-small">Body, UI and buttons in the same family, weights 400–600, so the page reads as one voice.</span></div>
            </div>
            <div className="font">
              <span className="font__aa" style={{ fontFamily: 'var(--sg-mono)' }}>Aa</span>
              <div><strong>Google Sans Code</strong><span className="t-small">Eyebrows, claim IDs, serial numbers, data in product visuals.</span></div>
            </div>
          </div>

          <div className="scale">
            {typeScale.map((t) => (
              <div key={t.name} className="scale__row">
                <div className="scale__meta"><strong>{t.name}</strong><code>.{t.cls}</code><span>{t.spec}</span></div>
                <div className={t.cls}>{t.sample}</div>
              </div>
            ))}
          </div>
          <ul className="rules">
            <Rule ok>H1 and Display in uppercase only when the line is short (under about 6 words). Otherwise sentence case.</Rule>
            <Rule ok>Headlines left-aligned in sections; centred only in the hero and the final call to action.</Rule>
            <Rule ok>Body lines 60–75 characters wide (max-width 680px for paragraphs).</Rule>
            <Rule ok={false}>No stretched or condensed widths. Headlines stay at weight 600; never 800–900.</Rule>
          </ul>

          {/* 05 Layout */}
          <Head id="layout" n="05" title="Spacing & layout" intro="Everything sits on a 4px grid. Sections are roomy; components inside them are tight." />
          <div className="space">
            {[4, 8, 12, 16, 24, 32, 48, 64, 96, 128].map((v, i) => (
              <div key={v} className="space__row"><code>--s-{i + 1}</code><span className="space__bar" style={{ width: v * 2 }} /><span className="t-small">{v}px</span></div>
            ))}
          </div>
          <div className="specs">
            {[
              ['Content width', '1200px', 'Main container. Gutter 24px mobile, 40px desktop.'],
              ['Reading width', '880px', 'Centred headings and long text.'],
              ['Paragraph width', '680px', 'Any block of body copy.'],
              ['Section padding', '96–144px', 'Vertical, scales with viewport (clamp).'],
              ['Grid', '12 columns', '24px gap. Cards in 2, 3 or 4 across; stack below 760px.'],
              ['Breakpoints', '760 · 1040 · 1280', 'Phone, tablet, desktop, wide.'],
            ].map(([a, b, c]) => <div key={a} className="spec"><span className="t-eyebrow">{a}</span><strong className="t-h3">{b}</strong><span className="t-small">{c}</span></div>)}
          </div>

          {/* 06 Radius & elevation */}
          <Head id="radius" n="06" title="Radius & elevation" intro="Soft rounded rectangles, never sharp and never full pills on buttons. Shadows are warm-tinted, so they read as light on paper rather than grey smudges." />
          <div className="radii">
            {[['xs', 6, 'Chips, tags'], ['sm', 10, 'Inputs, small buttons'], ['md', 14, 'Buttons'], ['lg', 20, 'Cards'], ['xl', 28, 'Product frames, glass panels'], ['full', 999, 'Avatars, status dots only']].map(([n, v, u]) => (
              <div key={n as string} className="radius"><span className="radius__box" style={{ borderRadius: v as number }} /><strong>--r-{n}</strong><code>{v === 999 ? '999px' : `${v}px`}</code><span className="t-small">{u}</span></div>
            ))}
          </div>
          <div className="elev">
            {[['Ring', 'e-ring', 'Hairline edge on cards and inputs', '0 0 0 1px rgba(20,10,5,.06)'], ['Card', 'e-card', 'Resting cards', 'ring + 0 1px 2px rgba(20,10,5,.04) + 0 18px 40px -28px rgba(80,30,5,.25)'], ['Lift', 'e-lift', 'Hover, popovers, product frames', 'ring + 0 1px 2px rgba(20,10,5,.05) + 0 24px 44px -26px rgba(80,30,5,.34)'], ['Glow', 'e-glow', 'Primary CTA on dark', '0 10px 30px -10px rgba(242,95,28,.6)']].map(([n, c, u, v]) => (
              <div key={n} className={`elev__card ${c}`}><strong>{n}</strong><span className="t-small">{u}</span><code>{v}</code></div>
            ))}
          </div>

          {/* 07 Glass */}
          <Head id="glass" n="07" title="Glass" intro="Frosted surfaces that let the sky or a photo show through, blurred. They float, so they are only used for things that sit above other content." />
          <div className="glass-stage g-dusk">
            <div className="glass-demo glass glass--dark">
              <strong>Glass · dark</strong>
              <span className="t-small">Nav over the hero, controls over video.</span>
              <code>rgba(26,15,10,.42) · blur 16px · saturate 140% · 1px rgba(255,240,228,.14) inner edge</code>
            </div>
            <div className="glass-demo glass glass--light">
              <strong>Glass · light</strong>
              <span className="t-small">Nav once scrolled onto cream, call cards over photos, footer card.</span>
              <code>rgba(255,250,246,.62) · blur 18px · saturate 160% · 1px rgba(255,255,255,.7) inner edge</code>
            </div>
            <div className="glass-demo glass glass--ember">
              <strong>Glass · ember</strong>
              <span className="t-small">Tab switchers and segmented controls on the gradient.</span>
              <code>rgba(255,214,190,.16) · blur 14px · 1px rgba(255,214,190,.3) inner edge</code>
            </div>
          </div>
          <div className="glass-stage glass-stage--photo">
            <div className="glass glass--light call-pill"><span className="dot dot--live" /> Live video with Tara <span className="t-data">01:25</span></div>
            <div className="glass glass--dark call-ctrl"><Icon name="mic" size={18} /><Icon name="video" size={18} /><span className="call-end"><Icon name="hangup" size={18} /></span></div>
          </div>
          <ul className="rules">
            <Rule ok>Always add the 1px inner edge. Without it glass looks like a smudge.</Rule>
            <Rule ok>Provide a solid fallback (Ink 900 at 92% or Cream at 94%) for browsers without backdrop-filter.</Rule>
            <Rule ok={false}>No glass on flat cream with nothing behind it. No glass cards inside glass cards.</Rule>
            <Rule ok={false}>No more than two glass surfaces visible at once.</Rule>
          </ul>

          {/* 08 Buttons */}
          <Head id="buttons" n="08" title="Buttons" intro="Soft rounded rectangles (14px radius) with medium-weight labels. One primary action per view; everything else steps down." />
          <div className="btn-board">
            <div className="btn-panel">
              <span className="t-eyebrow">On cream</span>
              <div className="btn-row">
                <a className="btn btn--primary">Book a demo <Icon name="arrowRight" size={18} /></a>
                <a className="btn btn--secondary">See how Tara works</a>
                <a className="btn btn--ghost">Read the docs <Icon name="arrowRight" size={16} /></a>
              </div>
              <div className="btn-row">
                <a className="btn btn--ember">Book a demo <Icon name="arrowRight" size={18} /></a>
                <a className="btn btn--primary is-disabled" aria-disabled="true">Disabled</a>
                <a className="btn btn--primary is-focus">Focus ring</a>
              </div>
            </div>
            <div className="btn-panel btn-panel--dark">
              <span className="t-eyebrow">On ink / dusk</span>
              <div className="btn-row">
                <a className="btn btn--light">Book a demo <Icon name="arrowRight" size={18} /></a>
                <a className="btn btn--outline-light">See how Tara works</a>
              </div>
              <div className="btn-row">
                <a className="btn btn--ember e-glow">Book a demo <Icon name="arrowRight" size={18} /></a>
              </div>
            </div>
          </div>
          <div className="btn-sizes">
            <a className="btn btn--primary btn--sm">Small · 40px</a>
            <a className="btn btn--primary">Medium · 50px</a>
            <a className="btn btn--primary btn--lg">Large · 58px</a>
          </div>
          <table className="sg-table">
            <thead><tr><th>Variant</th><th>Use</th><th>Rest</th><th>Hover</th></tr></thead>
            <tbody>
              <tr><td>Primary</td><td>The one main action: Book a demo</td><td>Ink 900 bg, cream text</td><td>Ink 800, lifts 1px</td></tr>
              <tr><td>Secondary</td><td>Second action next to primary</td><td>Transparent, 1.5px ink border</td><td>Ink at 5% fill</td></tr>
              <tr><td>Ember</td><td>Rare emphasis on dark, or a single highlight CTA</td><td>Ember 700 bg, white text</td><td>Ember 500 glow appears</td></tr>
              <tr><td>Light</td><td>Primary action on ink or the dusk hero</td><td>White bg, ink text, warm shadow</td><td>Cream bg</td></tr>
              <tr><td>Ghost</td><td>Tertiary links inside cards</td><td>Ink text, arrow</td><td>Arrow moves 3px right</td></tr>
            </tbody>
          </table>
          <ul className="rules">
            <Rule ok>Label is a verb plus object, sentence case. Arrow icon only on forward actions.</Rule>
            <Rule ok>Focus: 2px Ember 700 ring with 2px offset, on every interactive element.</Rule>
            <Rule ok={false}>No full pill buttons, no gradient buttons, no two primary buttons side by side.</Rule>
          </ul>

          {/* 09 Forms */}
          <Head id="forms" n="09" title="Forms" intro="Sand fields that turn white on focus. Labels always visible above the field, never only a placeholder." />
          <div className="form-demo">
            <label className="field"><span>Work email</span><input placeholder="name@company.com" /></label>
            <label className="field field--focus"><span>Company</span><input defaultValue="Northwind Appliances" /></label>
            <label className="field field--error"><span>Monthly claims</span><input defaultValue="abc" /><em><Icon name="info" size={14} /> Enter a number, for example 2,000</em></label>
            <label className="field"><span>Product category</span><select defaultValue="Home appliances"><option>Home appliances</option><option>Consumer electronics</option><option>E-bikes</option></select></label>
            <label className="field field--wide"><span>Anything else</span><textarea rows={3} placeholder="Tell us about your warranty process" /></label>
            <div className="checks">
              <label className="check"><input type="checkbox" defaultChecked /> <span>Send me product updates</span></label>
              <label className="check"><input type="radio" name="r" defaultChecked /> <span>Recommend only</span></label>
              <label className="check"><input type="radio" name="r" /> <span>Automated</span></label>
            </div>
          </div>

          {/* 10 Badges */}
          <Head id="badges" n="10" title="Badges & status" intro="Small labels that name a section or the state of a claim." />
          <div className="badge-row">
            <span className="eyebrow-pill"><span className="star4" /> AI agent for warranty claims</span>
            <span className="eyebrow-pill eyebrow-pill--dark"><span className="star4" /> Live video troubleshooting</span>
            <span className="tag">Warranty terms</span><span className="tag">Proof of purchase</span>
          </div>
          <div className="badge-row">
            <span className="status status--ok"><span className="dot" />Approved</span>
            <span className="status status--warn"><span className="dot" />Needs info</span>
            <span className="status status--bad"><span className="dot" />Rejected</span>
            <span className="status status--routed"><span className="dot" />Routed to your team</span>
          </div>

          {/* 11 Cards */}
          <Head id="cards" n="11" title="Cards" intro="White on cream with a hairline ring. One idea per card, no cards inside cards." />
          <div className="card-demo">
            <div className="card">
              <span className="icon-tile"><Icon name="sliders" size={20} /></span>
              <h3 className="t-h4">You set the limits Tara works within</h3>
              <p className="t-small">Tara evaluates each claim against your rules, like claim value, and routes anything outside them to a person.</p>
              <a className="btn btn--ghost">How guardrails work <Icon name="arrowRight" size={16} /></a>
            </div>
            <div className="card card--frame g-peach">
              <div className="claim">
                <div className="claim__top"><span className="t-data">CLM-20481</span><span className="status status--ok"><span className="dot" />Approved</span></div>
                <strong>Kettle stopped heating</strong>
                <ul>
                  <li><Icon name="check" size={14} /> Receipt matched · 14 months ago</li>
                  <li><Icon name="check" size={14} /> Serial 7F3K-22A9 in warranty</li>
                  <li><Icon name="check" size={14} /> Known fault: heating element</li>
                </ul>
                <span className="t-small">Replacement sent within your auto-approve limit</span>
              </div>
            </div>
            <div className="card card--dark">
              <span className="t-eyebrow">Final call to action</span>
              <h3 className="t-h3">See Tara handle a real claim</h3>
              <p className="t-small">See Tara handle a warranty claim for one of your products.</p>
              <a className="btn btn--light">Book a demo <Icon name="arrowRight" size={18} /></a>
            </div>
          </div>

          {/* 12 Icons */}
          <Head id="icons" n="12" title="Icons" intro="Lucide line icons only, drawn on a 24px grid with a 1.75 stroke and round ends. Icons label things; they never decorate." />
          <div className="icon-grid">
            {icons.map((n) => <div key={n} className="icon-cell"><Icon name={n} size={24} /><code>{n}</code></div>)}
          </div>
          <div className="icon-sizes">
            {[16, 20, 24, 32].map((s) => <div key={s}><Icon name="shield" size={s} /><code>{s}px</code></div>)}
            <div><span className="icon-tile"><Icon name="shield" size={20} /></span><code>tile · sand</code></div>
            <div><span className="icon-tile icon-tile--dark"><Icon name="shield" size={20} /></span><code>tile · ink</code></div>
            <div><span className="icon-tile icon-tile--ember"><Icon name="shield" size={20} /></span><code>tile · ember</code></div>
          </div>
          <ul className="rules">
            <Rule ok>16px inside text and chips, 20px in buttons and tiles, 24px standalone.</Rule>
            <Rule ok>Icon colour follows the text next to it. Ember only in the ember tile, used once per section at most.</Rule>
            <Rule ok={false}>No filled, duotone, emoji or 3D icons. No icon library other than Lucide.</Rule>
          </ul>

          {/* 13 Logo */}
          <Head id="logo" n="13" title="Logo" intro="The star mark with the wordmark set in Google Sans Flex. The star is the only place the full ember glow appears at full strength." />
          <div className="logo-row">
            <div className="logo-tile"><span className="sg-logo sg-logo--lg"><StarMark className="sg-logo__mark" /> Tara</span><span className="t-small">On cream</span></div>
            <div className="logo-tile logo-tile--dark"><span className="sg-logo sg-logo--lg"><StarMark className="sg-logo__mark" /> Tara</span><span className="t-small">On ink</span></div>
            <div className="logo-tile logo-tile--dusk g-dusk"><span className="sg-logo sg-logo--lg"><StarMark className="sg-logo__mark" bare /> Tara</span><span className="t-small">Bare star on the gradient</span></div>
          </div>
          <ul className="rules">
            <Rule ok>Clear space around the logo equals the height of the star.</Rule>
            <Rule ok>Minimum size 20px tall for the mark, 80px wide for mark plus wordmark.</Rule>
            <Rule ok={false}>Don’t recolour, stretch, outline or put the logo on busy photos without glass behind it.</Rule>
          </ul>

          {/* 14 Motion */}
          <Head id="motion" n="14" title="Motion" intro="Motion explains, it doesn’t decorate. One animation per section, and each one shows how Tara works: a claim moving, a check passing, a step unlocking." />
          <div className="motion">
            {[
              ['Enter', 'cubic-bezier(.16, 1, .3, 1)', '700–900ms', 'Sections and cards rising 24px into place as they scroll in. Children stagger 70ms.'],
              ['Respond', 'cubic-bezier(.2, .8, .2, 1)', '140–200ms', 'Hover, press, focus. Buttons lift 1px, arrows move 3px.'],
              ['Move', 'cubic-bezier(.65, 0, .35, 1)', '400–600ms', 'Tabs, state changes, step-to-step transitions.'],
              ['Scroll-linked', 'linear to scroll', 'follows scroll', 'Progress lines and step chains that fill as the visitor scrolls.'],
            ].map(([n, e, d, u]) => (
              <div key={n} className="motion__card">
                <div className="motion__track"><span className={`motion__ball motion__ball--${n.toLowerCase().replace('-linked', '')}`} /></div>
                <strong>{n}</strong><code>{e}</code><code>{d}</code><span className="t-small">{u}</span>
              </div>
            ))}
          </div>
          <ul className="rules">
            <Rule ok>Respect prefers-reduced-motion: show the end state, no movement.</Rule>
            <Rule ok>Pause anything looping when it is off screen.</Rule>
            <Rule ok={false}>No parallax, no particles or floating blobs, no motion on every card in a grid.</Rule>
          </ul>

          {/* 15 Tokens */}
          <Head id="tokens" n="15" title="Tokens" intro="Copy these into globals.css. Every value on this page comes from this block." />
          <pre className="tokens"><code>{`:root {
  /* Primary · Ink */
  --ink-900: #1A0F0A;  --ink-800: #2A1A11;  --ink-700: #3D2A1E;

  /* Secondary · Ember */
  --ember-900: #7A2A0C; --ember-700: #C2410C; --ember-500: #F25F1C;
  --ember-400: #FF7A2E; --peach: #FFC9A3;

  /* Neutrals */
  --cream: #F8F4EE;  --sand: #F2ECE4;  --clay: #E6DDD2;  --surface: #FFFFFF;

  /* Text */
  --text-1: #1A0F0A;  --text-2: #5C4F47;  --text-3: #7A6C63;  --text-inverse: #FFF6EF;
  --hair: rgba(20,10,5,.06);

  /* Status */
  --success: #1F6B37; --success-tint: #E3F1E6;
  --warning: #9A5B00; --warning-tint: #FBEFD9;
  --danger:  #B42318; --danger-tint:  #FBE4E1;

  /* Gradients */
  --g-dusk: linear-gradient(180deg, #1A0F0A 0%, #2A1309 30%, #7A2A0C 52%, #F25F1C 72%, #FFC9A3 88%, #F8F4EE 100%);
  --g-glow: radial-gradient(60% 60% at 50% 100%, rgba(242,95,28,.55), rgba(255,201,163,.25) 45%, transparent 70%);
  --g-peach: linear-gradient(160deg, #FFC9A3 0%, #FDE3CF 45%, #F8F4EE 100%);

  /* Glass */
  --glass-dark:  rgba(26,15,10,.42);   --glass-dark-edge:  rgba(255,240,228,.14);
  --glass-light: rgba(255,250,246,.62); --glass-light-edge: rgba(255,255,255,.7);
  --glass-blur: blur(16px) saturate(150%);

  /* Type */
  --font-display: 'Google Sans Flex', system-ui, sans-serif;   /* weight 600, "ROND" 100 */
  --font-body: 'Google Sans Flex', system-ui, sans-serif;
  --font-mono: 'Google Sans Code', ui-monospace, monospace;

  /* Space (4px grid) */
  --s-1: 4px; --s-2: 8px; --s-3: 12px; --s-4: 16px; --s-5: 24px;
  --s-6: 32px; --s-7: 48px; --s-8: 64px; --s-9: 96px; --s-10: 128px;

  /* Radius */
  --r-xs: 6px; --r-sm: 10px; --r-md: 14px; --r-lg: 20px; --r-xl: 28px;

  /* Elevation */
  --e-ring: 0 0 0 1px rgba(20,10,5,.06);
  --e-card: var(--e-ring), 0 1px 2px rgba(20,10,5,.04), 0 18px 40px -28px rgba(80,30,5,.25);
  --e-lift: var(--e-ring), 0 1px 2px rgba(20,10,5,.05), 0 24px 44px -26px rgba(80,30,5,.34);
  --e-glow: 0 10px 30px -10px rgba(242,95,28,.6);

  /* Motion */
  --ease-enter: cubic-bezier(.16,1,.3,1);
  --ease-respond: cubic-bezier(.2,.8,.2,1);
  --ease-move: cubic-bezier(.65,0,.35,1);
  --t-respond: 160ms; --t-move: 500ms; --t-enter: 800ms; --stagger: 70ms;
}`}</code></pre>
        </main>
      </div>

      <footer className="sg-foot g-dusk-up">
        <span className="sg-logo"><StarMark className="sg-logo__mark" bare /> Tara</span>
        <span className="t-small">Style guide v1 · references studied: tasteskill.dev (colour, glass), loopreturns.com (type)</span>
      </footer>
    </div>
  )
}
