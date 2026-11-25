import { Link } from 'react-router-dom'
import { NICHE_LIST } from '../../data/niches.config'
import type { NicheSlug } from '../../types/niche'

interface Props {
  active: NicheSlug
}

// Seletor em pílula: nicho atual destacado, o outro vira link
export default function NicheSwitch({ active }: Props) {
  return (
    <div
      className="inline-flex items-center rounded-full border border-[var(--border)] p-1"
      role="group"
      aria-label="Switch crew"
    >
      {NICHE_LIST.map((niche) => {
        const isActive = niche.slug === active
        return (
          <Link
            key={niche.slug}
            to={niche.path}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex min-h-9 items-center rounded-full px-3.5 font-syne text-[0.7rem] font-bold uppercase tracking-[0.12em] transition-colors duration-200 ${
              isActive
                ? 'bg-[var(--accent)] text-[var(--bg)]'
                : 'text-[var(--fg-muted)] hover:text-[var(--accent)]'
            }`}
          >
            {niche.label}
          </Link>
        )
      })}
    </div>
  )
}
