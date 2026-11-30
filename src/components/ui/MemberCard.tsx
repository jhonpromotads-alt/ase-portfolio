import SocialIcon from './SocialIcon'
import { SOCIAL_LINKS } from '../../data/social.config'
import type { MemberRole, TeamMember } from '../../types/team'

interface Props {
  member: TeamMember
  // false nas cópias repetidas da esteira: os links saem da ordem de tabulação
  focusable?: boolean
}

// Cor de cada função (tokens em globals.css, com versão day e night)
const ROLE_STYLES: Record<MemberRole, string> = {
  'Video Editor': 'bg-[var(--accent-subtle)] text-[var(--accent)]',
  'Motion Designer': 'bg-[var(--role-motion-subtle)] text-[var(--role-motion)]',
  Thumbmaker: 'bg-[var(--role-thumb-subtle)] text-[var(--role-thumb)]',
}

export default function MemberCard({ member, focusable = true }: Props) {
  const social = member.social ?? SOCIAL_LINKS

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_var(--accent-glow)]">
      <div className="p-4 pb-0">
        <div className="aspect-square overflow-hidden rounded-2xl bg-[var(--bg-surface)]">
          <img
            src={member.photo}
            alt={member.photoAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 text-center">
        <h3 className="mb-3 font-bebas text-4xl uppercase leading-none tracking-wide text-[var(--fg)]">
          {member.name}
        </h3>

        <ul className="mb-5 flex list-none flex-wrap justify-center gap-1.5">
          {member.roles.map((role) => (
            <li
              key={role}
              className={`rounded font-semibold uppercase ${ROLE_STYLES[role]} ${member.roles.length === 1
                  ? 'px-2 py-1 text-[0.82rem] tracking-[0.12em]'
                  : 'px-2 py-1 text-[0.80rem] tracking-[0.06em]'
                }`}
            >
              {role}
            </li>
          ))}
        </ul>

        {social.length > 0 && (
          <ul
            className={`mt-auto flex list-none flex-wrap justify-center ${social.length > 3 ? 'gap-3' : 'gap-5'
              }`}
          >
            {social.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on ${link.label}`}
                  title={link.label}
                  tabIndex={focusable ? undefined : -1}
                  className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <SocialIcon name={link.icon} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
