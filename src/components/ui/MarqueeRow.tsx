import Marquee from './Marquee'
import VideoCard from './VideoCard'
import { WORK_CONFIG } from '../../data/work.config'
import type { Video } from '../../types/video'
import type { MarqueeDirection } from '../../types/work'

interface Props {
  videos: Video[]
  // Pixels por segundo
  speed: number
  direction: MarqueeDirection
  pauseOnHover: boolean
  onSelect: (video: Video) => void
}

// Esteira de vídeos (a lógica da faixa está em Marquee.tsx)
export default function MarqueeRow({ videos, speed, direction, pauseOnHover, onSelect }: Props) {
  const isShort = videos[0]?.format === 'short-form'
  // Largura do card vem do work.config.ts. No celular nunca passa de uma fração da tela
  const { shortFormWidth, longFormWidth } = WORK_CONFIG.marquee
  const itemWidth = isShort ? `min(${shortFormWidth}px, 56vw)` : `min(${longFormWidth}px, 82vw)`

  return (
    <Marquee
      items={videos}
      getKey={(video) => video.id}
      itemWidth={itemWidth}
      speed={speed}
      direction={direction}
      pauseOnHover={pauseOnHover}
      minItemsToScroll={4}
      renderItem={(video, focusable) => (
        <VideoCard video={video} onSelect={onSelect} focusable={focusable} />
      )}
    />
  )
}
