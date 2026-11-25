import { motion } from 'framer-motion'
import MemberCard from '../ui/MemberCard'
import SectionHeader from '../ui/SectionHeader'
import { TEAM } from '../../data/team.config'
import { fadeUp, stagger } from '../../lib/motion'
import type { NicheConfig } from '../../types/niche'

interface Props {
  niche: NicheConfig
}

export default function Team({ niche }: Props) {
  // A agência é uma só: mostra os 9, com a equipe do nicho atual primeiro
  const members = [...TEAM].sort(
    (a, b) => Number(b.niche === niche.slug) - Number(a.niche === niche.slug),
  )

  return (
    <section id="team" className="scroll-mt-20 border-t border-[var(--border)]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-[1200px] px-6 py-24 sm:py-32"
      >
        <SectionHeader
          label="The crew"
          title="Meet the team"
          description="Editors, motion designers and thumbnail artists who live and breathe their format."
        />

        <ul className="grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <motion.li key={member.id} variants={fadeUp}>
              <MemberCard member={member} />
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
