import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { MarqueeDirection } from '../../types/work'

interface Props<T> {
  items: T[]
  getKey: (item: T) => string
  // focusable = false nas cópias repetidas: saem da ordem de tabulação
  renderItem: (item: T, focusable: boolean) => ReactNode
  // Largura de cada item (qualquer valor CSS, ex.: "min(380px, 82vw)")
  itemWidth: string
  // Pixels por segundo
  speed: number
  direction: MarqueeDirection
  pauseOnHover: boolean
  // Quantos itens em cada metade da faixa, para nunca aparecer um vazio em telas largas
  minItemsPerHalf?: number
  // Abaixo disso a esteira não anda: mostra a fileira parada
  minItemsToScroll?: number
  // Fileira parada centralizada (ex.: equipe) em vez de alinhada à esquerda (ex.: vídeos)
  centerStatic?: boolean
}

// Esteira genérica: duas metades iguais e a faixa anda -50%, fechando o ciclo sem emenda.
// Usada pelos vídeos (MarqueeRow) e pela equipe (Team).
export default function Marquee<T>({
  items,
  getKey,
  renderItem,
  itemWidth,
  speed,
  direction,
  pauseOnHover,
  minItemsPerHalf = 8,
  minItemsToScroll = 4,
  centerStatic = false,
}: Props<T>) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [duration, setDuration] = useState(0)

  // Repete a lista até preencher a metade, e depois duplica a metade
  const track = useMemo(() => {
    const repeats = Math.ceil(minItemsPerHalf / Math.max(items.length, 1))
    const half = Array.from({ length: repeats }, () => items).flat()
    return [...half, ...half]
  }, [items, minItemsPerHalf])
  const halfLength = track.length / 2

  // Duração = largura de uma metade / velocidade, então px/s fica igual em qualquer tela
  useEffect(() => {
    const el = trackRef.current
    if (!el || speed <= 0) return
    const measure = () => setDuration(el.scrollWidth / 2 / speed)
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [speed, track.length])

  // Poucos itens: a esteira repetiria o mesmo card, então mostra a fileira parada
  if (items.length < minItemsToScroll) {
    return (
      <ul
        className={`mx-auto flex max-w-[1200px] list-none gap-5 px-6 py-8 ${
          centerStatic ? 'flex-wrap justify-center' : 'overflow-x-auto'
        }`}
      >
        {items.map((item) => (
          <li key={getKey(item)} className="flex-shrink-0" style={{ width: itemWidth }}>
            {renderItem(item, true)}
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
      {/* pr-5 = mesmo valor do gap-5: cada item tem o seu espaço e a metade fecha exata em -50% */}
      <ul
        ref={trackRef}
        className={`flex w-max list-none gap-5 py-8 pr-5 animate-marquee motion-reduce:animate-none ${
          pauseOnHover
            ? 'hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]'
            : ''
        }`}
        style={{
          animationDuration: duration > 0 ? `${duration}s` : undefined,
          animationDirection: direction === 'right' ? 'reverse' : 'normal',
        }}
      >
        {track.map((item, i) => {
          // Só a primeira volta é lida por leitores de tela e entra na ordem de tabulação
          const isCopy = i >= items.length
          return (
            <li
              key={`${i}-${getKey(item)}`}
              aria-hidden={isCopy || undefined}
              style={{ width: itemWidth }}
              className={`flex-shrink-0 ${i >= halfLength ? 'motion-reduce:hidden' : ''}`}
            >
              {renderItem(item, !isCopy)}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
