import { motion } from 'framer-motion'
import ContactIcon from '../ui/ContactIcon'
import SectionHeader from '../ui/SectionHeader'
import { CONTACT_LINKS } from '../../data/contact.config'
import { fadeUp, stagger } from '../../lib/motion'

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--bg-surface)] transition-colors duration-300"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-[1100px] px-6 py-24 sm:py-32"
      >
        <SectionHeader
          label="Contact"
          title="Let's make something great"
          description="Tell us about your channel and what you need. Pick any option below to get in touch."
        />

        <ul className="grid w-full list-none grid-cols-1 gap-4 sm:grid-cols-3">
          {CONTACT_LINKS.map((link) => (
            <motion.li key={link.id} variants={fadeUp}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full min-h-[140px] flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_var(--accent-glow)]"
              >
                <span className="flex h-10 w-10 items-center justify-center text-[var(--accent)]">
                  {link.image ? (
                    <img
                      src={link.image}
                      alt=""
                      loading="lazy"
                      className="h-10 w-10 object-contain"
                    />
                  ) : (
                    <ContactIcon name={link.icon} />
                  )}
                </span>
                <span className="text-center">
                  <span className="block font-syne text-sm font-semibold text-[var(--fg)]">
                    {link.label}
                  </span>
                  <span className="mt-1 block break-words font-dm text-xs text-[var(--fg-muted)]">
                    {link.handle}
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
