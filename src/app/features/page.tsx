import type { Metadata } from 'next'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Icon, type IconName } from '@/components/ui/Icon'
import { DemoButton, Pill } from '@/components/ui/bits'
import { FaqList, Nav, RevealObserver } from '@/components/ui/client'
import { SiteFooter } from '@/components/ui/footer'
import { FeatureMenu, FeatureScene, HeroScene } from '@/components/features/scenes'
import { FeatureSubs } from '@/components/ui/story'
import { compare, featureFaqs, hero, platform, sections } from '@/content/features'
import './features.css'
import '../system.css'

const title = 'Automated Warranty Claims Processing Features | Tara'
const description =
  'Automate warranty claims processing with Tara: AI troubleshooting, claim validation, automated decisions, AI fraud detection and human review in one agent.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' },
}

const at = (i: number) => ({ '--i': i }) as CSSProperties

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Tara',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'AI agent for automated warranty claims processing, claim validation and AI warranty fraud detection.',
    featureList: sections.map((s) => s.pill),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: featureFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

export default function FeaturesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <RevealObserver />

      <main id="main" className="fp">
        {/* ---------- Hero ---------- */}
        <section className="hero hero--features" data-nav-dark="0.55" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__copy">
              <Pill>{hero.pill}</Pill>
              <h1 id="hero-title" className="h1">{hero.title}</h1>
              <p className="lead">{hero.lead}</p>
              <div className="hero__actions">
                <DemoButton />
                <Link href="/how-it-works" className="btn btn--secondary">See how it works</Link>
              </div>
              <p className="hero__proof"><span className="hero__proof-mark"><Icon name="layers" size={20} /></span>{hero.proof}</p>
            </div>
            <div className="hero__visual"><HeroScene /></div>
          </div>
        </section>

        <FeatureMenu items={sections} />

        {/* ---------- Feature sections: same panel pattern as the home page ---------- */}
        <section id="features" className="section section--features" aria-labelledby="ft-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>Every Tara feature</Pill>
              <h2 id="ft-title" className="h2">Everything you need to automate warranty claims, in one AI agent</h2>
              <p className="lead">From the customer&rsquo;s first message to the repair or replacement, here is what Tara does at each step of a warranty claim.</p>
            </div>
            <div className="features">
              {sections.map((s, i) => (
                <article key={s.id} id={s.id} className={`fpanel${i % 2 ? ' fpanel--flip' : ''} reveal`} aria-labelledby={`${s.id}-title`}>
                  <div className="fpanel__copy">
                    <Pill>{s.pill}</Pill>
                    <h2 id={`${s.id}-title`} className="h2 h2--feature">{s.title}</h2>
                    <FeatureSubs id={s.id} subs={s.subs} />
                  </div>
                  <div className="fpanel__visual art"><FeatureScene scene={s.scene} /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Platform ---------- */}
        <section id="platform" className="section section--band" aria-labelledby="platform-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>Platform</Pill>
              <h2 id="platform-title" className="h2">Built to fit your warranty operations</h2>
            </div>
            <ul className="fplat">
              {platform.map((p, i) => (
                <li key={p.title} className="reveal" style={at(i % 3)}>
                  <span className="icon-tile"><Icon name={p.icon as IconName} size={20} /></span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Rules-based vs AI agent ---------- */}
        <section id="compare" className="section" aria-labelledby="compare-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>Rules-based vs AI agent</Pill>
              <h2 id="compare-title" className="h2">Rules-based warranty automation vs an AI agent for warranty claims</h2>
              <p className="lead">Many warranty systems automate approvals with fixed rules. Tara keeps your rules as guardrails and adds what rules alone can&rsquo;t do.</p>
            </div>
            <div className="rvs reveal">
              <div className="rvs__head" aria-hidden="true">
                <span className="rvs__h">{compare.rules}</span>
                <span className="rvs__h rvs__h--tara">{compare.tara}</span>
              </div>
              {compare.rows.map(([label, rules, tara]) => (
                <div key={label} className="rvs__row">
                  <span className="rvs__label">{label}</span>
                  <span className="rvs__rules"><Icon name="x" size={14} strokeWidth={2.6} /><span><em className="sr-only">{compare.rules}: </em>{rules}</span></span>
                  <span className="rvs__tara"><Icon name="check" size={14} strokeWidth={2.6} /><span><em className="sr-only">Tara: </em>{tara}</span></span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="section section--band" aria-labelledby="faq-title">
          <div className="container faq">
            <div className="section-head reveal" style={{ marginBottom: 0 }}>
              <Pill>FAQ</Pill>
              <h2 id="faq-title" className="h2">Questions about automating warranty claims processing</h2>
            </div>
            <div className="reveal" style={at(1)}><FaqList items={featureFaqs} /></div>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section id="cta" className="cta" aria-labelledby="cta-title">
          <div className="container">
            <div className="cta__card cta__card--ember reveal">
              <h2 id="cta-title" className="h2 h2--cta">See automated warranty claims processing on one of your products</h2>
              <p className="lead">In a demo, we&rsquo;ll run a claim from first message to decision, show the validation and fraud checks, hand an exception to a reviewer, and open the analytics view.</p>
              <div className="hero__actions" style={{ justifyContent: 'center' }}><DemoButton /></div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
