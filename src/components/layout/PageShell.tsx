import type { ReactNode } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import type { NicheConfig } from '../../types/niche'

interface Props {
  niche?: NicheConfig
  children: ReactNode
}

// Casca comum às páginas: skip link, navbar, conteúdo e footer
export default function PageShell({ niche, children }: Props) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)]">
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-[var(--accent)] px-5 py-3 font-syne text-sm font-semibold text-[var(--bg)] focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar niche={niche} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
