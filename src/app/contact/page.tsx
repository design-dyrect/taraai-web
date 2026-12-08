import type { Metadata } from 'next'
import { Icon, type IconName } from '@/components/ui/Icon'
import { DemoButton, Pill } from '@/components/ui/bits'
import { Nav } from '@/components/ui/client'
import { SiteFooter } from '@/components/ui/footer'
import '../pages.css'

const title = 'Contact Tara | AI Agent for Warranty Claims'
const description = 'Book a demo with the Tara team to see how an AI agent handles your warranty claims, and get answers to your questions about setup, guardrails and security.'

export const metadata: Metadata = { title, description, openGraph: { title, description, type: 'website' } }

const blocks: { icon: IconName; title: string; body: React.ReactNode }[] = [
  {
    icon: 'calendar',
    title: 'Book a 30-minute demo',
    body: <p>Pick a time that suits you on our booking page. You&rsquo;ll get a calendar invite with the call link straight away.</p>,
  },
  {
    icon: 'eye',
    title: 'What we’ll show you',
    body: (
      <ul>
        <li>One warranty claim, from the first message to a decision</li>
        <li>How an exception reaches your team</li>
        <li>How guardrails and recommend-only mode work</li>
        <li>The claims analytics view</li>
      </ul>
    ),
  },
  {
    icon: 'users',
    title: 'Who should join',
    body: <p>Anyone who runs or supports your warranty process: warranty and service managers, customer support leads, operations, and your IT or security team if they have questions.</p>,
  },
]

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="page-hero" aria-labelledby="contact-title">
          <div className="container page-hero__inner">
            <Pill>Contact</Pill>
            <h1 id="contact-title" className="h1">Talk to the Tara team</h1>
            <p className="lead">The quickest way to reach us is to book a demo. Bring your questions about your products, your warranty process, setup or security, and we&rsquo;ll answer them on the call.</p>
            <div className="hero__actions"><DemoButton /></div>
          </div>
        </section>
        <div className="container">
          <ul className="contact-grid">
            {blocks.map((b) => (
              <li key={b.title}>
                <span className="icon-tile"><Icon name={b.icon} size={20} /></span>
                <h2>{b.title}</h2>
                {b.body}
              </li>
            ))}
          </ul>
          <div className="contact-cta">
            <DemoButton />
            <p>Tara is built by the team behind <a href="https://www.dyrect.co" target="_blank" rel="noopener">Dyrect</a>, warranty management software for 500+ brands.</p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
