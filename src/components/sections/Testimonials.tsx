import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import ClientCard from '../ui/ClientCard'
import SectionHeader from '../ui/SectionHeader'
import { CLIENT_CHANNELS, CLIENTS_CONFIG } from '../../data/clients.config'
import { fadeUp, stagger } from '../../lib/motion'
import type { NicheConfig } from '../../types/niche'

interface Props {
  niche: NicheConfig
}

export default function Testimonials({ niche }: Props) {
  const channels = CLIENT_CHANNELS[niche.slug]
  const { stairStep } = CLIENTS_CONFIG

  return (
    <section id="testimonials" className="scroll-mt-20 border-t border-[var(--border)]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-[1200px] px-6 py-24 sm:py-32"
      >
        {/* Textos da seção: label, título e descrição */}
        <SectionHeader
          label="Clients"
          title="Trusted by creators"
          description="Channels and brands that hand us their footage and get back videos worth watching."
        />

        {/* Canais + depoimentos (dados em clients.config.ts).
            flex-wrap + justify-center: qualquer quantidade fica centralizada, sem coluna vazia.
            Cada coluna desce um degrau em relação à anterior (escada) a partir do tablet. */}
        <ul className="flex list-none flex-wrap items-start justify-center gap-x-8 gap-y-16">
          {channels.map((channel, i) => (
            <motion.li
              key={channel.id}
              variants={fadeUp}
              style={
                {
                  '--stair-md': `${(i % 2) * stairStep}px`,
                  '--stair-lg': `${(i % 3) * stairStep}px`,
                } as CSSProperties
              }
              className="w-full md:mt-[var(--stair-md)] md:w-[calc((100%-2rem)/2)] lg:mt-[var(--stair-lg)] lg:w-[calc((100%-4rem)/3)]"
            >
              <ClientCard channel={channel} />
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
