import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Icon } from '@/components/ui/Icon'
import { DemoButton, Logo, Pill } from '@/components/ui/bits'
import { FaqList, Nav, RevealObserver } from '@/components/ui/client'
import { CompareLists, FeatureSubs, Timeline } from '@/components/ui/story'
import { ChannelsMedia, DecisionMedia, HeroMedia, ReviewMedia, TroubleshootMedia } from '@/components/motion/MediaScenes'
import { IndustryArt } from '@/components/motion/products'
import { capabilities, controls, faqs, features, industries, nav, teams } from '@/content/home'

const stagger = (i: number) => ({ '--i': i }) as CSSProperties

const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'Tara', description: 'AI agent for warranty claims processing and product support for OEMs.' },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Tara',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'Tara is an AI agent for warranty claims processing. It troubleshoots issues, checks coverage, decides routine claims and routes exceptions to your team.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <RevealObserver />

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__copy">
              <Pill>AI agent for warranty claims processing</Pill>
              <h1 id="hero-title" className="h1">
                Resolve OEM warranty claims with the most advanced AI agent
              </h1>
              <p className="lead">
                Tara talks to your customers, troubleshoots the problem, checks warranty coverage and decides routine claims
                within the guardrails you set. Complex or high-value claims go to your team with a summary and a decision recommended from your claim history and warranty policy.
              </p>
              <div className="hero__actions">
                <DemoButton />
                <Link href="/how-it-works" className="btn btn--secondary">See how Tara works</Link>
              </div>
            </div>
            <div className="hero__visual">
              <HeroMedia />
            </div>
          </div>
        </section>

        {/* ---------- Trust strip (in place of a logo strip) ---------- */}
        <section className="trust" aria-label="Why teams trust Tara">
          <div className="container">
            <ul className="trust__row reveal">
              <li className="trust__item">
                <span className="trust__icon"><Icon name="users" size={22} /></span>
                <div>
                  <b>Built by the team behind <a href="https://www.dyrect.co" target="_blank" rel="noopener">Dyrect</a></b>
                  <span>The same trusted team behind Dyrect&rsquo;s warranty management software</span>
                </div>
              </li>
              <li className="trust__item">
                <span className="trust__icon"><Icon name="shield" size={22} /></span>
                <div>
                  <b><span className="trust__num">500+</span> brands run warranty on Dyrect</b>
                  <span>Brands already manage their warranty programmes with Dyrect</span>
                </div>
              </li>
              <li className="trust__item">
                <span className="trust__icon"><Icon name="layers" size={22} /></span>
                <div>
                  <b>Trained on warranty claims data</b>
                  <span>Real warranty claims processing data, not generic support chats</span>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* ---------- General AI vs Tara ---------- */}
        <section id="compare" className="section" aria-labelledby="ba-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>General AI vs warranty AI</Pill>
              <h2 id="ba-title" className="h2">A general AI chatbot answers questions. Tara resolves warranty claims.</h2>
              <p className="lead">
                Most AI chatbots stop at the answer. Tara carries the claim through to the decision and the fix.
              </p>
            </div>
            <div className="reveal"><CompareLists /></div>
          </div>
        </section>

        {/* ---------- Features ---------- */}
        <section id="features" className="section section--band" aria-labelledby="ft-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>AI warranty claims agent features</Pill>
              <h2 id="ft-title" className="h2">Handle every warranty claim from first report to final decision</h2>
              <p className="lead">
                Tara handles the whole warranty conversation: it takes the customer&rsquo;s report, troubleshoots the fault, decides
                routine claims within your guardrails and sends the rest to your team with a recommended decision.
              </p>
            </div>
          <div className="features">
            {features.map((f, i) => (
              <article key={f.id} id={f.id} className={`fpanel fpanel--${f.tint}${i % 2 ? ' fpanel--flip' : ''} reveal`} aria-labelledby={`${f.id}-title`}>
                <div className="fpanel__copy">
                  <Pill>{f.eyebrow}</Pill>
                  <h2 id={`${f.id}-title`} className="h2 h2--feature">{f.title}</h2>
                  <FeatureSubs id={f.id} subs={f.subs} />
                </div>
                <div className="fpanel__visual">
                  {f.id === 'conversations' && <ChannelsMedia />}
                  {f.id === 'troubleshooting' && <TroubleshootMedia />}
                  {f.id === 'decisions' && <DecisionMedia />}
                  {f.id === 'review' && <ReviewMedia />}
                </div>
              </article>
            ))}
          </div>
          </div>
        </section>

        {/* ---------- Capabilities ---------- */}
        <section id="service" className="section" aria-labelledby="cap-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>Warranty service and reporting</Pill>
              <h2 id="cap-title" className="h2">Run warranty service and claims reporting from one place</h2>
              <p className="lead">
                Once a claim is decided, Tara also runs what comes next: the service steps for your customer, and the records and
                reports for your team.
              </p>
            </div>
            <ul className="caps">
              {capabilities.map((c, i) => (
                <li key={c.title} className="cap reveal" style={stagger(i % 3)}>
                  <span className="icon-tile"><Icon name={c.icon} size={20} /></span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Training data ---------- */}
        <section id="training" className="section section--block" aria-labelledby="tr-title">
          <div className="container"><div className="block">
            <div className="section-head section-head--center reveal">
              <Pill>Warranty-trained AI agent</Pill>
              <h2 id="tr-title" className="h2">An AI agent trained on real warranty claims processing data</h2>
              <p className="lead">General AI can talk about products. Tara combines warranty know-how with your own products and rules.</p>
            </div>
            <div className="flow3 reveal">
              <div className="flow3__step flow3__step--know">
                <span className="flow3__tag"><i />What Tara already knows</span>
                <h3>How warranty claims work</h3>
                <p>Learned from thousands of real warranty claims and support conversations.</p>
                <ul className="flow3__chips"><li>Warranty terms</li><li>Proof-of-purchase checks</li><li>Common faults</li><li>How similar claims ended</li></ul>
              </div>
              <span className="flow3__op" aria-hidden="true">+</span>
              <div className="flow3__step flow3__step--you">
                <span className="flow3__tag"><i />What you add</span>
                <h3>Your products and your rules</h3>
                <p>Your product manuals, warranty policy and past claim decisions, added when you set Tara up.</p>
                <ul className="flow3__chips"><li>Product manuals</li><li>Warranty policy</li><li>Past decisions</li></ul>
              </div>
              <span className="flow3__op" aria-hidden="true">=</span>
              <div className="flow3__step flow3__step--out">
                <span className="flow3__tag"><i />Tara uses both</span>
                <h3>Answers that fit your products and your policy</h3>
                <div className="flow3__eg">
                  <q>My kettle stopped heating. I bought it 14 months ago.</q>
                  <span className="flow3__src flow3__src--know">Known fault: failed heating element</span>
                  <span className="flow3__src flow3__src--you">Your policy: kettles have a 2-year warranty</span>
                  <b>Tara recommends a replacement and follows your approval rules</b>
                </div>
              </div>
            </div>
          </div></div>
        </section>

        {/* ---------- Go live ---------- */}
        <section id="go-live" className="section section--band" aria-labelledby="gl-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>Warranty support automation setup</Pill>
              <h2 id="gl-title" className="h2">Start automating warranty claims in four steps</h2>
            </div>
            <Timeline />
            <div className="tl-cta reveal">
              <DemoButton />
              <p>You stay in recommend-only mode until you choose to switch automation on.</p>
            </div>
          </div>
        </section>

        {/* ---------- Control ---------- */}
        <section id="control" className="section" aria-labelledby="ct-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <Pill>Warranty AI security and control</Pill>
              <h2 id="ct-title" className="h2">Your warranty data stays in your systems, and your team stays in control</h2>
              <p className="lead">
                Tara works inside the tools you already use and within the limits you set, so customer data stays where it is today and
                every decision can be traced.
              </p>
            </div>
            <div className="sec reveal">
              <div className="sec__visual">
                <div className="rec" aria-label="Example: one warranty claim record, showing each control in practice">
                  <div className="rec__top">
                    <span className="rec__app"><Icon name="inbox" size={15} />Claim record in your helpdesk</span>
                  </div>
                  <div className="rec__title">
                    <b>E-bike battery claim</b>
                    <span className="rec__id">#4182</span>
                  </div>
                  <ul className="rec__log">
                    {controls.map((c) => (
                      <li key={c.title}>
                        <span className="rec__ic"><Icon name={c.icon} size={16} /></span>
                        <span><small>{c.short}</small>{c.example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <ul className="sec__list">
                {controls.map((c) => (
                  <li key={c.title}>
                    <span className="sec__icon"><Icon name={c.icon} size={20} /></span>
                    <div>
                      <h3>{c.title}</h3>
                      <p>{c.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="center-link reveal">
              <Link href="/security" className="text-link">Read about security and compliance <Icon name="arrowRight" size={16} /></Link>
            </div>
          </div>
        </section>

        {/* ---------- Industries ---------- */}
        <section id="industries" className="section section--band" aria-labelledby="in-title">
          <div className="container">
            <div className="section-head reveal">
              <Pill>Warranty AI by industry</Pill>
              <h2 id="in-title" className="h2">Built for OEMs and product brands that handle warranty claims at scale</h2>
              <p className="lead">Tara works best where products are physical, faults are visible, and customers buy through several channels.</p>
            </div>
            <ul className="industries">
              {industries.map((ind, i) => (
                <li key={ind.title} className="industry reveal" style={stagger(i)}>
                  <div className="industry__art"><IndustryArt kind={ind.kind} /></div>
                  <div className="industry__name">
                    <h3>{ind.title}</h3>
                    <ul aria-label="Common claims">{ind.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  </div>
                  <p>{ind.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Teams ---------- */}
        <section id="teams" className="section" aria-labelledby="tm-title">
          <div className="container">
            <div className="section-head reveal">
              <Pill>Benefits by team</Pill>
              <h2 id="tm-title" className="h2">Less manual warranty work for support, warranty, finance and product teams</h2>
            </div>
            <ul className="teams reveal">
              {teams.map((t, i) => (
                <li key={t.role} className="team">
                  <span className="team__icon"><Icon name={(['users', 'shield', 'chart', 'search'] as const)[i]} size={20} /></span>
                  <h3>{t.role}</h3>
                  <p>{t.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="section section--band" aria-labelledby="faq-title">
          <div className="container faq">
            <div className="section-head reveal" style={{ marginBottom: 0 }}>
              <Pill>Warranty AI questions</Pill>
              <h2 id="faq-title" className="h2">Frequently asked questions about AI for warranty claims</h2>
            </div>
            <div className="reveal" style={stagger(1)}><FaqList /></div>
          </div>
        </section>

        {/* ---------- Final CTA ---------- */}
        <section id="cta" className="cta" aria-labelledby="cta-title">
          <div className="container">
            <div className="cta__card cta__card--ember reveal">
              <h2 id="cta-title" className="h2 h2--cta">See how Tara handles a real warranty claim</h2>
              <p className="lead">
                A 30-minute demo: one claim from first message to decision, an exception handed to your team, and the analytics view.
              </p>
              <div className="hero__actions" style={{ justifyContent: 'center' }}>
                <DemoButton />
                <Link href="/how-it-works" className="btn btn--secondary">See how Tara works</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <Logo />
              <p>AI agent for warranty claims processing and product support, built for OEMs.</p>
              <p>Built by the team behind <a href="https://www.dyrect.co" target="_blank" rel="noopener">Dyrect</a>, warranty management software for 500+ brands.</p>
            </div>
            <div>
              <h4>Product</h4>
              <ul>
                {nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
                <li><Link href="/demo">Book a Demo</Link></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><Link href="/demo#contact">Contact</Link></li>
                <li><Link href="/privacy">Privacy</Link></li>
                <li><Link href="/terms">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer__bottom">
            <span>&copy; 2026 Tara</span>
            <span>Customers are always told when they are talking to an AI agent.</span>
          </div>
        </div>
      </footer>
    </>
  )
}
