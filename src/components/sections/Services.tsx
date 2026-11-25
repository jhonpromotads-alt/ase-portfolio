import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import ServiceIcon from '../ui/ServiceIcon'
import { SERVICES } from '../../data/services.config'
import { fadeUp, stagger } from '../../lib/motion'
import type { NicheConfig } from '../../types/niche'

interface Props {
  niche: NicheConfig
}

export default function Services({ niche }: Props) {
  const services = SERVICES[niche.slug]

  return (
    <section id="services" className="scroll-mt-20 border-t border-[var(--border)]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-[1200px] px-6 py-24 sm:py-32"
      >
        <SectionHeader
          label="Services"
          title="What we do"
          description="Everything your videos need between the raw footage and the upload button."
        />

        {/* 4 serviços ficam em 2x2; os demais em 3 colunas */}
        <ul
          className={`grid list-none grid-cols-1 gap-6 md:grid-cols-2 ${
            services.length === 4 ? '' : 'lg:grid-cols-3'
          }`}
        >
          {services.map((service, i) => (
            <motion.li key={service.id} variants={fadeUp}>
              <article className="group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_var(--accent-glow)]">
                <div className="mb-8 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-subtle)] text-[var(--accent)]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="font-syne text-xs font-bold tracking-[0.2em] text-[var(--fg-dim)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mb-3 font-bebas text-3xl uppercase leading-none tracking-wide text-[var(--fg)]">
                  {service.title}
                </h3>
                <p className="font-dm text-sm leading-relaxed text-[var(--fg-muted)]">
                  {service.description}
                </p>
              </article>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
