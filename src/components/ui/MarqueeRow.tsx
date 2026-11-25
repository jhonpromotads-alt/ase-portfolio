import { useEffect, useMemo, useRef, useState } from 'react'
import VideoCard from './VideoCard'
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

// Quantos cards cabem em cada metade da faixa, para nunca aparecer um vazio na tela
const MIN_ITEMS_PER_HALF = 8

// Abaixo disso a esteira não anda: não vale repetir o mesmo vídeo várias vezes
const MIN_VIDEOS_TO_SCROLL = 4

// Esteira de vídeos: duas metades iguais e a faixa anda -50%, fechando o ciclo sem emenda
export default function MarqueeRow({ videos, speed, direction, pauseOnHover, onSelect }: Props) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [duration, setDuration] = useState(0)

  const isShort = videos[0]?.format === 'short-form'
  const cardWidth = isShort ? 'w-[190px] sm:w-[250px]' : 'w-[300px] sm:w-[380px]'

  // Repete a lista até preencher a metade, e depois duplica a metade
  const items = useMemo(() => {
    const repeats = Math.ceil(MIN_ITEMS_PER_HALF / videos.length)
    const half = Array.from({ length: repeats }, () => videos).flat()
    return [...half, ...half]
  }, [videos])
  const halfLength = items.length / 2

  // Duração = largura de uma metade / velocidade, então px/s fica igual em qualquer tela
  useEffect(() => {
    const track = trackRef.current
    if (!track || speed <= 0) return
    const measure = () => setDuration(track.scrollWidth / 2 / speed)
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    return () => observer.disconnect()
  }, [speed, items.length])

  // Com poucos vídeos (ex.: filtro ativo) a esteira repetiria o mesmo card: mostra a fileira parada
  if (videos.length < MIN_VIDEOS_TO_SCROLL) {
    return (
      <ul className="mx-auto flex max-w-[1200px] list-none gap-5 overflow-x-auto px-6 py-8">
        {videos.map((video) => (
          <li key={video.id} className={`flex-shrink-0 ${cardWidth}`}>
            <VideoCard video={video} onSelect={onSelect} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div
      className="relative w-full overflow-hidden motion-reduce:overflow-x-auto"
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
      }}
    >
      <ul
        ref={trackRef}
        className={`flex w-max list-none gap-5 px-3 py-8 animate-marquee motion-reduce:animate-none ${
          pauseOnHover
            ? 'hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]'
            : ''
        }`}
        style={{
          animationDuration: duration > 0 ? `${duration}s` : undefined,
          animationDirection: direction === 'right' ? 'reverse' : 'normal',
        }}
      >
        {items.map((video, i) => {
          // Só a primeira volta é lida por leitores de tela e entra na ordem de tabulação
          const isCopy = i >= videos.length
          return (
            <li
              key={`${i}-${video.id}`}
              aria-hidden={isCopy || undefined}
              className={`flex-shrink-0 ${cardWidth} ${i >= halfLength ? 'motion-reduce:hidden' : ''}`}
            >
              <VideoCard video={video} onSelect={onSelect} focusable={!isCopy} />
            </li>
          )
        })}
      </ul>
    </div>
  )
}
