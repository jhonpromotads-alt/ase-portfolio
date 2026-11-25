import { useLiveChannel } from '../../hooks/useLiveChannel'
import { formatSubscribers } from '../../lib/format'
import type { ClientChannel } from '../../types/content'

interface Props {
  channel: ClientChannel
}

// Card de canal. Foto, nome e inscritos vêm da YouTube API; se falhar, usa os valores da config
export default function ChannelCard({ channel }: Props) {
  const live = useLiveChannel(channel.handle)

  const name = live?.name ?? channel.name
  const avatar = live?.avatar ?? channel.avatar
  const subscribers =
    live?.subscribers != null ? formatSubscribers(live.subscribers) : channel.subscribers

  return (
    <a
      href={channel.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on YouTube`}
      className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_var(--accent-glow)]"
    >
      <img
        src={avatar}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-16 w-16 flex-shrink-0 rounded-full border border-[var(--border)] object-cover"
      />
      <span className="min-w-0">
        <span className="block truncate font-syne text-base font-semibold text-[var(--fg)]">
          {name}
        </span>
        <span className="mt-0.5 block truncate font-dm text-xs text-[var(--fg-muted)]">
          {channel.handle}
        </span>
        <span className="mt-0.5 block font-dm text-xs text-[var(--accent)]">{subscribers}</span>
      </span>
    </a>
  )
}
