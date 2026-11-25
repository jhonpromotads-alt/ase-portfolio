import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import { FAQ_ITEMS } from '../../data/faq.config'
import { fadeUp, stagger } from '../../lib/motion'

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section id="faq" className="scroll-mt-20 border-t border-[var(--border)]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-[900px] px-6 py-24 sm:py-32"
      >
        <SectionHeader
          label="FAQ"
          title="Good to know"
          description="Quick answers to the questions we hear most."
        />

        <ul className="list-none border-t border-[var(--border)]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id
            return (
              <motion.li key={item.id} variants={fadeUp} className="border-b border-[var(--border)]">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${item.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-14 w-full items-center justify-between gap-6 py-5 text-left font-syne text-base font-semibold text-[var(--fg)] transition-colors duration-200 hover:text-[var(--accent)] sm:text-lg"
                  >
                    {item.question}
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      className={`flex-shrink-0 text-[var(--accent)] transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={`faq-a-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-q-${item.id}`}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 font-dm text-base leading-relaxed text-[var(--fg-muted)]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </motion.div>
    </section>
  )
}
