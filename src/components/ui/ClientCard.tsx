import type { CSSProperties } from 'react'
import { useLiveChannel } from '../../hooks/useLiveChannel'
import { formatSubscribers } from '../../lib/format'
import { CLIENTS_CONFIG } from '../../data/clients.config'
import type { ClientChannel } from '../../types/content'

interface Props {
  channel: ClientChannel
}

// Um cliente: foto grande do canal + card com nome/@/inscritos e, logo abaixo, o depoimento dele.
// Foto, nome e inscritos vêm da YouTube API; se falhar, usa os valores da config.
export default function ClientCard({ channel }: Props) {
  const live = useLiveChannel(channel.handle)

  const name = channel.displayName ?? live?.name ?? channel.name
  const avatar = live?.avatar ?? channel.avatar
  const subscribers =
    live?.subscribers != null ? formatSubscribers(live.subscribers) : channel.subscribers

  // No celular a foto nunca passa de uma fração da tela
  const size = `min(${CLIENTS_CONFIG.avatarSize}px, 28vw)`

  return (
    <div style={{ '--client-avatar': size } as CSSProperties}>
      <a
        href={channel.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name} on YouTube`}
        className="group flex items-center gap-4"
      >
        <img
          src={avatar}
          alt=""
          decoding="async"
          style={{ width: size, height: size }}
          className="flex-shrink-0 rounded-full border border-[var(--border)] object-cover shadow-[0_0_32px_var(--accent-glow)] ring-2 ring-[var(--accent)] ring-offset-4 ring-offset-[var(--bg)] transition-transform duration-300 group-hover:scale-105"
        />
        <span className="min-w-0 flex-1 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-5 py-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[var(--accent)] group-hover:shadow-[0_12px_32px_var(--accent-glow)]">
          <span className="block break-words font-syne text-lg font-semibold leading-snug text-[var(--fg)]">
            {name}
          </span>
          <span className="mt-1 block break-words font-dm text-xs text-[var(--fg-muted)]">
            {channel.handle}
          </span>
          {subscribers && (
            <span className="mt-1 block font-dm text-xs text-[var(--accent)]">{subscribers}</span>
          )}
        </span>
      </a>

      {channel.quote && (
        <>
          {/* Fio que liga a foto do canal ao depoimento dele */}
          <span
            aria-hidden="true"
            className="ml-[calc(var(--client-avatar)/2)] block h-8 w-px bg-[var(--accent)] opacity-50"
          />
          <figure className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_var(--accent-glow)]">
            <span
              aria-hidden="true"
              className="mb-3 block font-bebas text-6xl leading-none text-[var(--accent)]"
            >
              “
            </span>
            <blockquote className="mb-7 font-dm text-base leading-relaxed text-[var(--fg)]">
              {channel.quote}
            </blockquote>
            <figcaption className="flex items-center gap-3">
              <img
                src={avatar}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-11 w-11 flex-shrink-0 rounded-full border border-[var(--border)] object-cover"
              />
              <span className="min-w-0">
                <span className="block break-words font-syne text-sm font-semibold text-[var(--fg)]">
                  {name}
                </span>
                {channel.role && (
                  <span className="mt-0.5 block font-dm text-xs text-[var(--fg-muted)]">
                    {channel.role}
                  </span>
                )}
              </span>
            </figcaption>
          </figure>
        </>
      )}
    </div>
  )
}
