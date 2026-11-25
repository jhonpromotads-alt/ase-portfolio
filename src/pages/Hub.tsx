import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageShell from '../components/layout/PageShell'
import HeroBackdrop from '../components/ui/HeroBackdrop'
import { HUB_META, SITE } from '../data/site.config'
import { NICHE_LIST } from '../data/niches.config'
import { usePageMeta } from '../hooks/usePageMeta'
import { fadeUp, stagger } from '../lib/motion'

// Página inicial: o visitante escolhe o nicho
export default function Hub() {
  usePageMeta(HUB_META)

  return (
    <PageShell>
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28">
        <HeroBackdrop />

        <div className="relative z-10 mx-auto w-full max-w-5xl px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center text-center"
          >
            <motion.p
              variants={fadeUp}
              className="mb-6 font-syne text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]"
            >
              {SITE.name} · {SITE.shortName}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mb-6 font-bebas uppercase leading-none tracking-wide text-[var(--fg)] [font-size:clamp(2.75rem,11vw,8.5rem)]"
            >
              <span className="block">Two crews.</span>
              <span className="block text-[var(--accent)]">One standard.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mb-12 max-w-lg font-dm text-base font-light leading-relaxed text-[var(--fg-muted)] sm:text-lg"
            >
              A video editing agency built around the formats that hold attention. Choose the crew
              that fits your channel.
            </motion.p>

            <motion.ul
              variants={stagger}
              className="grid w-full list-none grid-cols-1 gap-5 md:grid-cols-2"
            >
              {NICHE_LIST.map((niche) => (
                <motion.li key={niche.slug} variants={fadeUp}>
                  <Link
                    to={niche.path}
                    className="group flex h-full min-h-[300px] flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_var(--accent-glow)]"
                  >
                    <span className="font-syne text-xs font-bold tracking-[0.2em] text-[var(--accent)]">
                      {niche.index}
                    </span>

                    <div>
                      <h2 className="mb-3 font-bebas text-[clamp(2.75rem,6vw,4.5rem)] leading-none uppercase text-[var(--fg)]">
                        {niche.label}
                      </h2>
                      <p className="mb-5 max-w-sm font-dm text-sm leading-relaxed text-[var(--fg-muted)]">
                        {niche.hub.blurb}
                      </p>

                      <ul className="mb-6 flex list-none flex-wrap gap-1.5">
                        {niche.hub.tags.map((tag, i) => (
                          <li
                            key={tag}
                            className={`rounded px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.06em] ${
                              i === 0
                                ? 'bg-[var(--accent-subtle)] text-[var(--accent)]'
                                : 'bg-[var(--bg-surface)] text-[var(--fg-muted)]'
                            }`}
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>

                      <span className="inline-flex items-center gap-2 font-syne text-sm font-semibold text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                        Enter
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        >
                          <path d="M5 12h14m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </section>
    </PageShell>
  )
}
