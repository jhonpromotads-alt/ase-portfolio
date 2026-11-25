import { useLiveChannel } from '../../hooks/useLiveChannel'
import type { Testimonial } from '../../types/content'

interface Props {
  item: Testimonial
}

// Autor do depoimento. Se tiver channelHandle, nome e foto vêm do canal (YouTube API)
export default function TestimonialAuthor({ item }: Props) {
  const live = useLiveChannel(item.channelHandle)

  return (
    <figcaption className="flex items-center gap-3">
      <img
        src={live?.avatar ?? item.avatar}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-11 w-11 flex-shrink-0 rounded-full border border-[var(--border)] object-cover"
      />
      <span className="min-w-0">
        <span className="block truncate font-syne text-sm font-semibold text-[var(--fg)]">
          {live?.name ?? item.name}
        </span>
        <span className="mt-0.5 block font-dm text-xs text-[var(--fg-muted)]">{item.role}</span>
      </span>
    </figcaption>
  )
}
