import { motion } from 'framer-motion'
import Marquee from '../ui/Marquee'
import MemberCard from '../ui/MemberCard'
import SectionHeader from '../ui/SectionHeader'
import { TEAM, TEAM_CONFIG } from '../../data/team.config'
import { fadeUp, stagger } from '../../lib/motion'
import type { NicheConfig } from '../../types/niche'

interface Props {
  niche: NicheConfig
}

export default function Team({ niche }: Props) {
  // Cada página mostra só a equipe do próprio nicho
  const members = TEAM.filter((member) => member.niche === niche.slug)
  const { layout, marquee, minMembersToScroll } = TEAM_CONFIG
  // Poucos membros: esteira repetiria os mesmos cards, então vira fileira parada
  const scrolls = layout === 'marquee' && members.length >= minMembersToScroll

  return (
    <section id="team" className="scroll-mt-20 border-t border-[var(--border)]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-[1200px] px-6 pb-4 pt-24 sm:pt-32"
      >
        <SectionHeader
          label="The crew"
          title={`Meet the ${niche.label} crew`}
          description="Editors, motion designers and thumbnail artists who live and breathe this format."
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="pb-24 sm:pb-32"
      >
        {scrolls ? (
          <Marquee
            items={members}
            getKey={(member) => member.id}
            itemWidth={`min(${marquee.cardWidth}px, 78vw)`}
            speed={marquee.speed}
            direction={marquee.direction}
            pauseOnHover={marquee.pauseOnHover}
            minItemsPerHalf={10}
            minItemsToScroll={1}
            renderItem={(member, focusable) => <MemberCard member={member} focusable={focusable} />}
          />
        ) : layout === 'marquee' ? (
          // Fileira parada e centralizada: 1 coluna no celular, 2 no tablet, 4 no desktop (cabe em uma linha)
          <ul className="mx-auto flex max-w-[1200px] list-none flex-wrap justify-center gap-5 px-6 py-8">
            {members.map((member) => (
              <li
                key={member.id}
                className="w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)]"
              >
                <MemberCard member={member} />
              </li>
            ))}
          </ul>
        ) : (
          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mx-auto grid max-w-[1200px] list-none grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {members.map((member) => (
              <motion.li key={member.id} variants={fadeUp}>
                <MemberCard member={member} />
              </motion.li>
            ))}
          </motion.ul>
        )}
      </motion.div>
    </section>
  )
}
