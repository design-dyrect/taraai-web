import type { Metadata } from 'next'
import Link from 'next/link'
import { Pill } from '@/components/ui/bits'
import { Nav } from '@/components/ui/client'
import { SiteFooter } from '@/components/ui/footer'
import '../pages.css'
import '../system.css'

const title = 'Terms of Use | Tara'
const description = 'The terms that apply when you use the Tara website.'

export const metadata: Metadata = { title, description }

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="page-hero" data-nav-dark="0.55" aria-labelledby="terms-title">
          <div className="container page-hero__inner">
            <Pill>Terms</Pill>
            <h1 id="terms-title" className="h1">Terms of use</h1>
            <p className="lead">The terms that apply when you use this website.</p>
            <small>Last updated: 8 December 2026</small>
          </div>
        </section>
        <div className="container">
          <article className="prose">
            <h2>About these terms</h2>
            <p>This website is run by Ingenious Minds, the company behind Tara, an AI agent for warranty claims. By using the website, you agree to these terms. If you don&rsquo;t agree, please don&rsquo;t use the website.</p>
            <p>These terms cover the website only. Use of the Tara product is covered by a separate agreement between your company and us.</p>

            <h2>Information on this website</h2>
            <p>We work to keep the information on this website accurate and up to date, but it is provided for general information only. It doesn&rsquo;t form an offer or a contract, and product features may change over time. Examples, figures and conversations shown on the website are illustrations of how Tara works.</p>

            <h2>Using the website</h2>
            <ul>
              <li>Use the website only for lawful purposes.</li>
              <li>Don&rsquo;t try to break, overload or gain unauthorised access to the website or the systems behind it.</li>
              <li>Don&rsquo;t copy large parts of the website, or use automated tools to collect its content, without our permission.</li>
            </ul>

            <h2>Our content</h2>
            <p>The text, design, images, logos and other content on this website belong to us or the people who license them to us. You may view and share links to the website, but you may not reuse its content for commercial purposes without our written permission.</p>

            <h2>Links to other websites</h2>
            <p>The website links to other websites, such as Cal.com for booking demos. We don&rsquo;t control those websites and aren&rsquo;t responsible for their content or how they handle your information.</p>

            <h2>Liability</h2>
            <p>The website is provided &ldquo;as is&rdquo;. As far as the law allows, we aren&rsquo;t liable for any loss that comes from using it or relying on its content. Nothing in these terms limits any liability that can&rsquo;t be limited by law.</p>

            <h2>Your privacy</h2>
            <p>Our <Link href="/privacy">privacy policy</Link> explains how we handle personal information collected through this website.</p>

            <h2>Changes to these terms</h2>
            <p>We may update these terms from time to time. The date at the top shows when they last changed.</p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
