import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import { PROCESS_STEPS } from '../../data/process.config'
import { fadeUp, stagger } from '../../lib/motion'

export default function Process() {
  return (
    <section id="process" className="scroll-mt-20 border-t border-[var(--border)]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-[1200px] px-6 py-24 sm:py-32"
      >
        <SectionHeader
          label="Process"
          title="From raw footage to final cut"
          description="A simple, predictable workflow so you always know what happens next."
        />

        <ol className="grid list-none grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <motion.li
              key={step.id}
              variants={fadeUp}
              className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_var(--accent-glow)]"
            >
              <span
                aria-hidden="true"
                className="mb-6 block font-bebas text-6xl leading-none text-[var(--accent)]"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-3 font-bebas text-3xl uppercase leading-none tracking-wide text-[var(--fg)]">
                {step.title}
              </h3>
              <p className="font-dm text-sm leading-relaxed text-[var(--fg-muted)]">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </section>
  )
}
