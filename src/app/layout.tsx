import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import '@/components/motion/motion.css'
import '@/components/motion/media.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: 'AI Agent for Warranty Claims Processing for OEMs | Tara',
  description:
    'Tara is an AI agent for warranty claims processing. It troubleshoots issues, checks coverage, decides routine claims and routes exceptions to your team.',
  openGraph: {
    title: 'AI Agent for Warranty Claims Processing for OEMs | Tara',
    description:
      'Tara is an AI agent for warranty claims processing. It troubleshoots issues, checks coverage, decides routine claims and routes exceptions to your team.',
    type: 'website',
  },
}

export const viewport: Viewport = { themeColor: '#0A0A0A' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('js')},2500)" }} />
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  )
}
