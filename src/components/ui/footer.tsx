import Link from 'next/link'
import { Icon } from './Icon'
import { DEMO_URL, Logo } from './bits'
import { nav } from '@/content/home'

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <p>AI agent for warranty claims processing and product support, built for OEMs.</p>
          </div>
          <div className="footer__cta">
            <p>See Tara handle a warranty claim for one of your products.</p>
            <a href={DEMO_URL} target="_blank" rel="noopener" className="btn btn--light">Book a demo <Icon name="arrowRight" size={16} /></a>
          </div>
        </div>

        <div className="footer__grid">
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
          <div className="footer__about">
            <h4>Built by</h4>
            <p>The team behind <a href="https://www.dyrect.co" target="_blank" rel="noopener">Dyrect</a>, warranty management software for 500+ brands.</p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; 2026 Tara</span>
          <span>Customers are always told when they are talking to an AI agent.</span>
        </div>
      </div>
    </footer>
  )
}
