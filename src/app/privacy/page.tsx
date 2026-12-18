import type { Metadata } from 'next'
import { DEMO_URL, Pill } from '@/components/ui/bits'
import { Nav } from '@/components/ui/client'
import { SiteFooter } from '@/components/ui/footer'
import '../pages.css'
import '../system.css'

const title = 'Privacy Policy | Tara'
const description = 'How Tara collects and uses personal information on this website, including when you book a demo.'

export const metadata: Metadata = { title, description }

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="page-hero" data-nav-dark="0.55" aria-labelledby="privacy-title">
          <div className="container page-hero__inner">
            <Pill>Privacy</Pill>
            <h1 id="privacy-title" className="h1">Privacy policy</h1>
            <p className="lead">How we collect and use personal information when you visit this website or book a demo with us.</p>
            <small>Last updated: 8 December 2026</small>
          </div>
        </section>
        <div className="container">
          <article className="prose">
            <h2>Who we are</h2>
            <p>Tara is an AI agent for warranty claims, made by Ingenious Minds. In this policy, &ldquo;we&rdquo;, &ldquo;us&rdquo; and &ldquo;our&rdquo; mean Ingenious Minds, which runs Tara and this website.</p>
            <p>This policy covers this website only. When a brand uses Tara to handle its warranty claims, the brand&rsquo;s customer data is processed under the agreement between that brand and us, and the brand&rsquo;s own privacy policy applies to its customers.</p>

            <h2>What we collect</h2>
            <ul>
              <li><strong>When you book a demo:</strong> the details you enter in the booking form, such as your name, work email, company and any notes you add. Bookings are handled by <a href={DEMO_URL} target="_blank" rel="noopener">Cal.com</a>, which shares these details with us.</li>
              <li><strong>When you visit the website:</strong> basic technical information that web servers record automatically, such as your IP address, browser type and the pages you request.</li>
            </ul>
            <p>We don&rsquo;t use advertising or tracking cookies on this website.</p>

            <h2>How we use it</h2>
            <ul>
              <li>To arrange and run the demo you booked, and to follow up about it.</li>
              <li>To answer questions you send us.</li>
              <li>To keep the website secure and working properly.</li>
            </ul>
            <p>We don&rsquo;t sell your personal information, and we don&rsquo;t use it to train AI models.</p>

            <h2>Who we share it with</h2>
            <p>We share personal information only with the service providers that help us run this website and our demos, such as our hosting provider and Cal.com, and only so they can provide that service. We may also share information if the law requires it.</p>

            <h2>How long we keep it</h2>
            <p>We keep personal information only for as long as we need it for the purposes above, or as long as the law requires.</p>

            <h2>Your rights</h2>
            <p>Depending on where you live, you may have the right to see the personal information we hold about you, to correct it, to ask us to delete it, or to object to how we use it. To make a request, reply to your demo booking confirmation or contact us through the booking page, and we&rsquo;ll respond as the law requires.</p>

            <h2>Changes to this policy</h2>
            <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
