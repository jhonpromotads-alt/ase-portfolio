import { useState } from 'react'
import type { Video } from '../../types/video'

interface Props {
  video: Video
  onSelect: (video: Video) => void
  // false nas cópias repetidas da esteira: saem da ordem de tabulação
  focusable?: boolean
}

export default function VideoCard({ video, onSelect, focusable = true }: Props) {
  // maxresdefault pode não existir: cai para hqdefault
  const [fallback, setFallback] = useState(false)
  const src = `https://i.ytimg.com/vi/${video.id}/${fallback ? 'hqdefault' : 'maxresdefault'}.jpg`
  const isShort = video.format === 'short-form'

  return (
    <button
      type="button"
      onClick={() => onSelect(video)}
      aria-label={`Play video: ${video.title}`}
      tabIndex={focusable ? undefined : -1}
      className="group block w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_var(--accent-glow)]"
    >
      <span
        className={`relative block w-full overflow-hidden bg-[var(--bg-surface)] ${
          isShort ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onLoad={(e) => {
            // O YouTube devolve uma imagem de 120px quando a maxres não existe
            if (!fallback && e.currentTarget.naturalWidth <= 120) setFallback(true)
          }}
          onError={() => setFallback(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/30">
          {/* Play: escondido por padrão, aparece no hover e no foco do teclado */}
          <span className="flex h-14 w-14 scale-75 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--bg)] opacity-0 shadow-[0_0_24px_var(--accent-glow)] transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        <span className="absolute left-3 top-3 rounded bg-[var(--bg-glass)] px-2 py-1 font-syne text-[0.6rem] font-bold uppercase tracking-[0.12em] text-[var(--fg)] backdrop-blur-sm">
          {isShort ? 'Short' : 'Long'}
        </span>
      </span>

      <span className={`block ${isShort ? 'p-3' : 'p-5'}`}>
        <span
          className={`mb-3 block font-syne font-semibold leading-snug text-[var(--fg)] ${
            isShort ? 'text-sm' : 'text-base'
          }`}
        >
          {video.title}
        </span>
        <span className="flex flex-wrap gap-1.5">
          {video.tags.map((tag, i) => (
            <span
              key={tag}
              className={`rounded px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.06em] ${
                i === 0
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent)]'
                  : 'bg-[var(--bg-surface)] text-[var(--fg-muted)]'
              }`}
            >
              {tag}
            </span>
          ))}
        </span>
      </span>
    </button>
  )
}
