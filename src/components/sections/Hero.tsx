import { lazy, Suspense } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import HeroBackdrop from '../ui/HeroBackdrop'
import RotatingWord from '../ui/RotatingWord'
import { SITE } from '../../data/site.config'
import { fadeUp, stagger } from '../../lib/motion'
import type { NicheConfig } from '../../types/niche'

// WebGL carrega sob demanda: não pesa no primeiro paint
const LiquidReveal = lazy(() => import('../ui/LiquidReveal'))

interface Props {
  niche: NicheConfig
}

export default function Hero({ niche }: Props) {
  const reduceMotion = useReducedMotion()
  const { hero } = niche

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pb-24 pt-28"
    >
      <HeroBackdrop />

      {!reduceMotion && (
        <Suspense fallback={null}>
          <LiquidReveal />
        </Suspense>
      )}

      <img
        src={SITE.heroLogo}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none absolute right-10 top-1/2 z-0 h-[clamp(14rem,32vw,26rem)] w-auto -translate-y-1/2 rotate-[8deg] object-contain opacity-[0.20]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          <motion.div variants={fadeUp} className="mb-8 flex justify-center">
            <span className="inline-flex items-center gap-2 font-syne text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              <span className="h-[7px] w-[7px] flex-shrink-0 animate-pulse-dot rounded-full bg-[var(--pulse)]" />
              {hero.badge}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            aria-label={`${hero.lineOne} ${hero.prefix} ${hero.words[0]}`}
            className="mb-7 font-bebas uppercase leading-none tracking-wide text-[var(--fg)] [font-size:clamp(2.5rem,12vw,10rem)]"
          >
            <span className="block">{hero.lineOne}</span>
            <span className="block">
              {hero.prefix} <RotatingWord words={hero.words} />
            </span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mb-10 max-w-md space-y-1 font-dm text-base font-light leading-relaxed text-[var(--fg-muted)] sm:text-lg"
          >
            {hero.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-8 py-4 font-syne font-semibold text-[var(--bg)] transition-colors duration-200 hover:bg-[var(--accent-2)]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              {hero.primaryCta}
            </a>

            <a
              href="#work"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--border)] px-8 py-4 font-syne font-semibold text-[var(--fg)] transition-colors duration-200 hover:border-[var(--accent)]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              {hero.secondaryCta}
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[var(--fg-dim)]"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 4v15m-6-6 6 6 6-6" />
        </svg>
      </motion.div>
    </section>
  )
}
