import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ThemeToggle from '../ui/ThemeToggle'
import NicheSwitch from '../ui/NicheSwitch'
import { SITE } from '../../data/site.config'
import { NAV_LINKS, NAV_CTA } from '../../data/nav.config'
import { NICHE_LIST } from '../../data/niches.config'
import type { NicheConfig } from '../../types/niche'

interface Props {
  niche?: NicheConfig
}

export default function Navbar({ niche }: Props) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 12)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  // Fundo da navbar aparece depois de rolar um pouco
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Seção ativa: a que cruza o meio da tela
  useEffect(() => {
    const observers = NAV_LINKS.map((link) => {
      const id = link.href.replace('#', '')
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: '-40% 0px -55% 0px' },
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach((o) => o?.disconnect())
  }, [niche?.slug])

  // Esc fecha o menu mobile
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const solid = scrolled || menuOpen

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid
          ? 'border-[var(--border)] bg-[var(--bg-glass)] backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-6 py-3"
      >
        {/* Links (desktop largo) */}
        <div className="justify-self-start">
        <ul className="hidden list-none items-center gap-8 xl:flex">
          {niche &&
            NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative inline-flex min-h-11 items-center font-dm text-sm font-medium uppercase tracking-widest transition-colors duration-200 hover:text-[var(--fg)] ${
                      isActive ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator-desktop"
                        className="absolute inset-x-0 bottom-1.5 h-[2px] bg-[var(--accent)]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
        </ul>
        </div>

        {/* Logo */}
        <Link
          to={niche?.path ?? '/'}
          onClick={() => window.scrollTo({ top: 0 })}
          className="flex min-h-11 items-center gap-2 justify-self-center font-bebas text-2xl tracking-widest text-[var(--fg)] transition-opacity hover:opacity-80"
        >
          <img
            src={SITE.logo}
            alt={`${SITE.name} logo`}
            width={28}
            height={28}
            className="h-7 w-7 rounded-lg object-contain"
          />
          {SITE.shortName}
        </Link>

        {/* Ações */}
        <div className="flex items-center gap-2 justify-self-end sm:gap-4">
          {niche && SITE.showNicheSwitch && (
            <div className="hidden xl:block">
              <NicheSwitch active={niche.slug} />
            </div>
          )}
          <ThemeToggle />
          {niche && (
            <a
              href={NAV_CTA.href}
              className="hidden items-center rounded-full bg-[var(--accent)] px-5 py-3 font-dm text-[15px] font-semibold tracking-wide text-[var(--bg)] transition-colors duration-200 hover:bg-[var(--accent-2)] xl:inline-flex"
            >
              {NAV_CTA.label}
            </a>
          )}

          {niche && (
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg)] xl:hidden"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          )}
        </div>
      </nav>

      {/* Menu mobile */}
      {niche && menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-4 right-4 top-full rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 shadow-xl xl:hidden"
        >
          <ul className="list-none">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className={`relative block min-h-11 py-3 font-dm text-sm font-medium uppercase tracking-widest transition-colors duration-200 ${
                      isActive ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator-mobile"
                        className="absolute bottom-2 left-0 right-0 h-[2px] bg-[var(--accent)]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          {SITE.showNicheSwitch && (
            <>
              <div className="my-3 h-px bg-[var(--border)]" />
              <p className="mb-1 font-syne text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[var(--fg-dim)]">
                Crew
              </p>
              <ul className="list-none">
                {NICHE_LIST.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={item.path}
                      onClick={closeMenu}
                      aria-current={item.slug === niche.slug ? 'page' : undefined}
                      className={`block min-h-11 py-3 font-syne text-sm font-semibold uppercase tracking-widest transition-colors duration-200 ${
                        item.slug === niche.slug ? 'text-[var(--accent)]' : 'text-[var(--fg-muted)]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <a
            href={NAV_CTA.href}
            onClick={closeMenu}
            className="mt-3 flex min-h-11 items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 font-dm text-[15px] font-semibold tracking-wide text-[var(--bg)] transition-colors duration-200 hover:bg-[var(--accent-2)]"
          >
            {NAV_CTA.label}
          </a>
        </div>
      )}
    </motion.header>
  )
}
