import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import { CLIENTS, TESTIMONIALS } from '../../data/testimonials.config'
import { fadeUp, stagger } from '../../lib/motion'
import type { NicheConfig } from '../../types/niche'

interface Props {
  niche: NicheConfig
}

export default function Testimonials({ niche }: Props) {
  const testimonials = TESTIMONIALS[niche.slug]

  return (
    <section id="testimonials" className="scroll-mt-20 border-t border-[var(--border)]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-[1200px] px-6 py-24 sm:py-32"
      >
        <SectionHeader
          label="Clients"
          title="Trusted by creators"
          description="Channels and brands that hand us their footage and get back videos worth watching."
        />

        <motion.ul
          variants={fadeUp}
          className="mb-14 flex list-none flex-wrap gap-x-10 gap-y-4"
          aria-label="Clients"
        >
          {CLIENTS.map((client) => (
            <li
              key={client}
              className="font-bebas text-3xl uppercase tracking-wide text-[var(--fg-dim)]"
            >
              {client}
            </li>
          ))}
        </motion.ul>

        <ul className="grid list-none grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <motion.li key={item.id} variants={fadeUp}>
              <figure className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_var(--accent-glow)]">
                <span
                  aria-hidden="true"
                  className="mb-4 block font-bebas text-6xl leading-none text-[var(--accent)]"
                >
                  “
                </span>
                <blockquote className="mb-8 flex-1 font-dm text-base leading-relaxed text-[var(--fg)]">
                  {item.quote}
                </blockquote>
                <figcaption>
                  <p className="font-syne text-sm font-semibold text-[var(--fg)]">{item.name}</p>
                  <p className="mt-1 font-dm text-xs text-[var(--fg-muted)]">{item.role}</p>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
