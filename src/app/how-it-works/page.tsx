import type { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/ui/Icon'
import { DemoButton, Pill } from '@/components/ui/bits'
import { FaqList, Nav, RevealObserver } from '@/components/ui/client'
import { SiteFooter } from '@/components/ui/footer'
import { FeatureMenu } from '@/components/features/scenes'
import { HowScene } from '@/components/how-it-works/product'
import { SetupSteps } from '@/components/how-it-works/steps'
import { HowHeroScene } from '@/components/how-it-works/scenes'
import { FeatureSubs } from '@/components/ui/story'
import { hero, howFaqs, setup, steps } from '@/content/how-it-works'
import '../features/features.css'
import './how-it-works.css'
import '../system.css'

const title = 'How Warranty Claims Automation Works | Tara'
const description =
  'See how Tara handles a warranty claim in six steps: the customer gets in touch, Tara tries a fix, checks the evidence, evaluates the claim against your guardrails, routes exceptions to your team and arranges the fix.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' },
}

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How Tara handles a warranty claim',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.subs.map((x) => x.title).join('. ') + '.' })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: howFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

export default function HowItWorksPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <RevealObserver />

      <main id="main" className="fp hw-page">
        {/* ---------- Hero ---------- */}
        <section className="hero hero--features" data-nav-dark="0.55" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__copy">
              <Pill>{hero.pill}</Pill>
              <h1 id="hero-title" className="h1">{hero.title}</h1>
              <p className="lead">{hero.lead}</p>
              <div className="hero__actions">
                <DemoButton />
                <Link href="/features" className="btn btn--secondary">See all features</Link>
              </div>
              <p className="hero__proof"><span className="hero__proof-mark"><Icon name="sliders" size={20} /></span>{hero.proof}</p>
            </div>
            <div className="hero__visual"><HowHeroScene /></div>
          </div>
        </section>

        <FeatureMenu items={steps} />

        {/* ---------- The claim, step by step ---------- */}
        <section id="steps" className="section section--features" aria-labelledby="st-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>The warranty claim process with Tara AI agent</Pill>
              <h2 id="st-title" className="h2">Six steps from the customer&rsquo;s first message to a resolved claim</h2>
              <p className="lead">Here is what happens to every warranty claim, what the customer sees and where your team comes in.</p>
            </div>
            <div className="features">
              {steps.map((s, i) => (
                <article key={s.id} id={s.id} className={`fpanel${i % 2 ? ' fpanel--flip' : ''} reveal`} aria-labelledby={`${s.id}-title`}>
                  <div className="fpanel__copy">
                    <Pill>{s.pill}</Pill>
                    <h2 id={`${s.id}-title`} className="h2 h2--feature">{s.title}</h2>
                    <FeatureSubs id={s.id} subs={s.subs} />
                  </div>
                  <div className="fpanel__visual art"><HowScene id={s.id} /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Getting started ---------- */}
        <section id="getting-started" className="section section--band" aria-labelledby="gs-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>Getting started with Tara</Pill>
              <h2 id="gs-title" className="h2">Four things to set up before Tara handles your first claim</h2>
              <p className="lead">You choose how much Tara does. Most teams start with suggestions only and widen Tara&rsquo;s guardrails over time.</p>
            </div>
            <SetupSteps items={setup} />
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="section" aria-labelledby="faq-title">
          <div className="container faq">
            <div className="section-head reveal" style={{ marginBottom: 0 }}>
              <Pill>FAQ</Pill>
              <h2 id="faq-title" className="h2">Questions about how Tara handles warranty claims</h2>
            </div>
            <div className="reveal"><FaqList items={howFaqs} /></div>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section id="cta" className="cta" aria-labelledby="cta-title">
          <div className="container">
            <div className="cta__card cta__card--ember reveal">
              <h2 id="cta-title" className="h2 h2--cta">See Tara handle a claim for one of your products</h2>
              <p className="lead">In a demo, we&rsquo;ll take one claim from the first message to the final fix, and show what your customer and your team see at each step.</p>
              <div className="hero__actions" style={{ justifyContent: 'center' }}><DemoButton /></div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
