import { CONTACT_LINKS } from '../../data/contact.config'
import { NICHES } from '../../data/niches.config'
import type { TeamMember } from '../../types/team'

interface Props {
  member: TeamMember
}

export default function MemberCard({ member }: Props) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_32px_var(--accent-glow)]">
      <div className="flex aspect-square items-center justify-center bg-[var(--bg-surface)] p-10">
        <img
          src={member.photo}
          alt={member.photoAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain opacity-80 transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-2 font-syne text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[var(--fg-dim)]">
          {NICHES[member.niche].label} crew
        </p>
        <h3 className="mb-3 font-bebas text-3xl uppercase leading-none tracking-wide text-[var(--fg)]">
          {member.name}
        </h3>

        <ul className="mb-5 flex list-none flex-wrap gap-1.5">
          {member.roles.map((role, i) => (
            <li
              key={role}
              className={`rounded px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.06em] ${
                i === 0
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent)]'
                  : 'bg-[var(--bg-surface)] text-[var(--fg-muted)]'
              }`}
            >
              {role}
            </li>
          ))}
        </ul>

        {CONTACT_LINKS.length > 0 && (
          <ul className="mt-auto flex list-none flex-wrap gap-x-4">
            {CONTACT_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on ${link.label}`}
                  className="inline-flex min-h-11 items-center font-syne text-xs font-semibold uppercase tracking-[0.12em] text-[var(--fg-muted)] transition-colors duration-200 hover:text-[var(--accent)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
