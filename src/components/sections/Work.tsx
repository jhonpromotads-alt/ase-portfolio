import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import MarqueeRow from '../ui/MarqueeRow'
import SectionHeader from '../ui/SectionHeader'
import TagFilter from '../ui/TagFilter'
import VideoCard from '../ui/VideoCard'
import VideoModal from '../ui/VideoModal'
import { VIDEOS } from '../../data/videos.config'
import { WORK_CONFIG } from '../../data/work.config'
import { stagger } from '../../lib/motion'
import type { NicheConfig } from '../../types/niche'
import type { FormatFilter, Video } from '../../types/video'
import type { MarqueeDirection } from '../../types/work'

interface Props {
  niche: NicheConfig
}

interface GroupProps {
  title: string
  videos: Video[]
  // Só usados no layout em grade
  gridClass: string
  // Só usados na esteira
  speed: number
  direction: MarqueeDirection
  // Muda quando o filtro muda, para a esteira reiniciar do começo
  resetKey: string
  onSelect: (video: Video) => void
}

const CONTAINER = 'mx-auto max-w-[1200px] px-6'

// Bloco de um formato (Long-form ou Short-form), com título, contagem e vídeos
function VideoGroup({
  title,
  videos,
  gridClass,
  speed,
  direction,
  resetKey,
  onSelect,
}: GroupProps) {
  return (
    <motion.div
      className="mb-12 last:mb-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`${CONTAINER} mb-2 flex items-center gap-4`}>
        <span className="font-syne text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
          {title}
        </span>
        <div className="h-px flex-1 bg-[var(--border)]" />
        <span className="text-xs text-[var(--fg-dim)]">
          {videos.length} video{videos.length !== 1 ? 's' : ''}
        </span>
      </div>

      {WORK_CONFIG.layout === 'marquee' ? (
        <MarqueeRow
          key={resetKey}
          videos={videos}
          speed={speed}
          direction={direction}
          pauseOnHover={WORK_CONFIG.marquee.pauseOnHover}
          onSelect={onSelect}
        />
      ) : (
        <ul className={`${CONTAINER} mt-6 grid list-none items-start ${gridClass}`}>
          <AnimatePresence>
            {videos.map((video) => (
              <motion.li
                key={video.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.3 }}
              >
                <VideoCard video={video} onSelect={onSelect} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </motion.div>
  )
}

export default function Work({ niche }: Props) {
  // Short-form escondido? Sai da lista inteira (fileira, tags, contagens e filtro de formato)
  const showShortForm = WORK_CONFIG.showShortForm[niche.slug]
  const videos = useMemo(
    () => VIDEOS[niche.slug].filter((v) => showShortForm || v.format !== 'short-form'),
    [niche.slug, showShortForm],
  )
  // Com um formato só, o filtro de formato não faz sentido
  const hasBothFormats = useMemo(() => new Set(videos.map((v) => v.format)).size > 1, [videos])
  const [activeTag, setActiveTag] = useState('all')
  const [activeFormat, setActiveFormat] = useState<FormatFilter>('all')
  const [selected, setSelected] = useState<Video | null>(null)

  // Contagem de tags no conjunto completo (sem filtros)
  const counts = useMemo(() => {
    const map: Record<string, number> = {}
    videos.forEach((v) => v.tags.forEach((t) => (map[t] = (map[t] ?? 0) + 1)))
    return map
  }, [videos])
  const tags = useMemo(() => Object.keys(counts), [counts])

  // Filtro combinado: tag + formato
  const filtered = useMemo(
    () =>
      videos.filter(
        (v) =>
          (activeTag === 'all' || v.tags.includes(activeTag)) &&
          (activeFormat === 'all' || v.format === activeFormat),
      ),
    [videos, activeTag, activeFormat],
  )
  const longForm = useMemo(() => filtered.filter((v) => v.format === 'long-form'), [filtered])
  const shortForm = useMemo(() => filtered.filter((v) => v.format === 'short-form'), [filtered])

  const hasFilters = activeTag !== 'all' || activeFormat !== 'all'
  const resetKey = `${activeTag}|${activeFormat}`
  const { marquee } = WORK_CONFIG

  const clearFilters = () => {
    setActiveTag('all')
    setActiveFormat('all')
  }

  return (
    <section id="work" className="scroll-mt-20 border-t border-[var(--border)]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className={`${CONTAINER} pb-12 pt-24 sm:pt-32`}
      >
        <SectionHeader
          label="Selected work"
          title={`${niche.label} edits that perform`}
          description={`A look at what we cut for creators. Filter by tag${hasBothFormats ? ' or format' : ''}, press play to watch.`}
        />

        {videos.length > 0 && (
          <TagFilter
            tags={tags}
            active={activeTag}
            counts={counts}
            total={videos.length}
            onChange={setActiveTag}
            format={activeFormat}
            onFormatChange={setActiveFormat}
            showFormat={hasBothFormats}
          />
        )}

        {/* Resumo quando há filtro ativo */}
        <AnimatePresence>
          {hasFilters && (
            <motion.p
              key="filter-label"
              className="-mt-6 text-xs text-[var(--fg-dim)]"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              Showing <span className="font-medium text-[var(--accent)]">{filtered.length}</span>{' '}
              video{filtered.length !== 1 ? 's' : ''}
              {activeTag !== 'all' && (
                <>
                  {' '}
                  · tag <span className="font-medium text-[var(--accent)]">{activeTag}</span>
                </>
              )}
              {activeFormat !== 'all' && (
                <>
                  {' '}
                  · <span className="font-medium text-[var(--accent)]">{activeFormat}</span>
                </>
              )}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="pb-24 sm:pb-32">
        <AnimatePresence>
          {longForm.length > 0 && (
            <VideoGroup
              key="long-form"
              title="Long-form"
              videos={longForm}
              gridClass="grid-cols-1 gap-6 md:grid-cols-2"
              speed={marquee.longFormSpeed}
              direction={marquee.longFormDirection}
              resetKey={resetKey}
              onSelect={setSelected}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {shortForm.length > 0 && (
            <VideoGroup
              key="short-form"
              title="Short-form"
              videos={shortForm}
              gridClass="grid-cols-2 gap-4 md:grid-cols-4"
              speed={marquee.shortFormSpeed}
              direction={marquee.shortFormDirection}
              resetKey={resetKey}
              onSelect={setSelected}
            />
          )}
        </AnimatePresence>

        {videos.length === 0 && (
          <p className={`${CONTAINER} font-dm text-[var(--fg-muted)]`}>New cases are on the way.</p>
        )}

        {videos.length > 0 && filtered.length === 0 && (
          <div className={`${CONTAINER} py-24 text-center`}>
            <p className="text-sm text-[var(--fg-dim)]">No videos matching the selected filters.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-3 min-h-11 text-xs text-[var(--accent)] underline underline-offset-2 transition-colors hover:text-[var(--fg)]"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      <VideoModal video={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
