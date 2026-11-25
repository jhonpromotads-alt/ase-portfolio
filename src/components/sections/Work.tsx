import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import TagFilter from '../ui/TagFilter'
import VideoCard from '../ui/VideoCard'
import VideoModal from '../ui/VideoModal'
import { VIDEOS } from '../../data/videos.config'
import { fadeUp, stagger } from '../../lib/motion'
import type { NicheConfig } from '../../types/niche'
import type { Video } from '../../types/video'

interface Props {
  niche: NicheConfig
}

const ALL = 'All'

export default function Work({ niche }: Props) {
  const videos = VIDEOS[niche.slug]
  const [activeTag, setActiveTag] = useState(ALL)
  const [selected, setSelected] = useState<Video | null>(null)

  const options = useMemo(
    () => [ALL, ...Array.from(new Set(videos.flatMap((v) => v.tags)))],
    [videos],
  )

  const visible = activeTag === ALL ? videos : videos.filter((v) => v.tags.includes(activeTag))

  return (
    <section id="work" className="scroll-mt-20 border-t border-[var(--border)]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-[1200px] px-6 py-24 sm:py-32"
      >
        <SectionHeader
          label="Selected work"
          title={`${niche.label} edits that perform`}
          description="A look at what we cut for creators. Pick a tag to filter, press play to watch."
        />

        {videos.length === 0 ? (
          <motion.p variants={fadeUp} className="font-dm text-[var(--fg-muted)]">
            New cases are on the way.
          </motion.p>
        ) : (
          <>
            <motion.div variants={fadeUp}>
              <TagFilter options={options} active={activeTag} onChange={setActiveTag} />
            </motion.div>

            <motion.ul
              key={activeTag}
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid list-none grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visible.map((video) => (
                <motion.li key={video.id} variants={fadeUp}>
                  <VideoCard video={video} onSelect={setSelected} />
                </motion.li>
              ))}
            </motion.ul>
          </>
        )}
      </motion.div>

      <VideoModal video={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
