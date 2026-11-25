import { useEffect, useRef } from 'react'
import type { Video } from '../../types/video'

interface Props {
  video: Video | null
  onClose: () => void
}

// Usa <dialog> nativo: foco preso, Esc fecha e o foco volta ao card ao fechar
export default function VideoModal({ video, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !video) return
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      dialog.close()
    }
  }, [video])

  const isShort = video?.format === 'short-form'

  return (
    <dialog
      ref={ref}
      aria-label={video ? `Video: ${video.title}` : undefined}
      onClose={onClose}
      onClick={(e) => {
        // Clique no fundo escurecido fecha
        if (e.target === e.currentTarget) onClose()
      }}
      className="m-auto max-h-[94vh] overflow-visible bg-transparent p-0 text-[var(--fg)] backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      style={{ width: isShort ? 'min(92vw, calc(80vh * 9 / 16))' : 'min(92vw, 1100px)' }}
    >
      {video && (
        <div className="w-full">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="font-syne text-sm font-semibold text-[var(--fg)]">{video.title}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div
            className={`w-full overflow-hidden rounded-xl bg-black ${
              isShort ? 'aspect-[9/16]' : 'aspect-video'
            }`}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      )}
    </dialog>
  )
}
