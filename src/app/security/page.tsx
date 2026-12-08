import type { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/ui/Icon'
import { DemoButton, Pill } from '@/components/ui/bits'
import { FaqList, Nav, RevealObserver } from '@/components/ui/client'
import { SiteFooter } from '@/components/ui/footer'
import { FeatureMenu } from '@/components/features/scenes'
import { SecurityHeroScene, SecurityScene } from '@/components/security/scenes'
import { FeatureSubs } from '@/components/ui/story'
import { hero, sections, securityFaqs } from '@/content/security'
import '../features/features.css'
import './security.css'

const title = 'Security and Compliance for AI Warranty Claims | Tara'
const description =
  'How Tara keeps warranty claims automation secure and in your control: data in your own systems, AI disclosure, guardrails, human review and an audit trail on every claim.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: securityFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function SecurityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <RevealObserver />

      <main id="main" className="fp sx-page">
        {/* ---------- Hero ---------- */}
        <section className="hero hero--features" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__copy">
              <Pill>{hero.pill}</Pill>
              <h1 id="hero-title" className="h1">{hero.title}</h1>
              <p className="lead">{hero.lead}</p>
              <div className="hero__actions">
                <DemoButton />
                <Link href="/features" className="btn btn--secondary">See all features</Link>
              </div>
              <p className="hero__proof">
                <span className="hero__proof-mark"><Icon name="shield" size={20} /></span>
                <span>Built by the team behind <a href="https://www.dyrect.co" target="_blank" rel="noopener">Dyrect</a>, the warranty management software used by 500+ brands.</span>
              </p>
            </div>
            <div className="hero__visual sx-hero"><SecurityHeroScene /></div>
          </div>
        </section>

        <FeatureMenu items={sections} />

        {/* ---------- Controls: same panel pattern as the features page ---------- */}
        <section id="controls" className="section section--features" aria-labelledby="ct-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>How Tara keeps you in control</Pill>
              <h2 id="ct-title" className="h2">Five ways Tara protects your customers, your data and your decisions</h2>
              <p className="lead">From the first message to the final decision, here is what keeps every warranty claim secure, transparent and in your team&rsquo;s hands.</p>
            </div>
            <div className="features">
              {sections.map((s, i) => (
                <article key={s.id} id={s.id} className={`fpanel${i % 2 ? ' fpanel--flip' : ''} reveal`} aria-labelledby={`${s.id}-title`}>
                  <div className="fpanel__copy">
                    <Pill>{s.pill}</Pill>
                    <h2 id={`${s.id}-title`} className="h2 h2--feature">{s.title}</h2>
                    <FeatureSubs id={s.id} subs={s.subs} />
                  </div>
                  <div className="fpanel__visual"><SecurityScene scene={s.scene} /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="section section--band" aria-labelledby="faq-title">
          <div className="container faq">
            <div className="section-head reveal" style={{ marginBottom: 0 }}>
              <Pill>FAQ</Pill>
              <h2 id="faq-title" className="h2">Questions about Tara&rsquo;s security and compliance</h2>
            </div>
            <div className="reveal"><FaqList items={securityFaqs} /></div>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section id="cta" className="cta" aria-labelledby="cta-title">
          <div className="container">
            <div className="cta__card cta__card--ember reveal">
              <h2 id="cta-title" className="h2 h2--cta">Talk to us about your security review</h2>
              <p className="lead">We&rsquo;ll show your team how Tara works with your systems, how guardrails and human review are set up, and what&rsquo;s recorded on every claim.</p>
              <div className="hero__actions" style={{ justifyContent: 'center' }}><DemoButton /></div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
