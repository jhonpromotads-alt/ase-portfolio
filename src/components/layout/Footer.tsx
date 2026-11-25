import { Link } from 'react-router-dom'
import { SITE } from '../../data/site.config'

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-5 transition-colors duration-300">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-3 px-6 sm:grid sm:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          className="flex items-center gap-2 justify-self-start font-dm text-xs text-[var(--fg-muted)] transition-opacity hover:opacity-80"
        >
          <img
            src={SITE.logo}
            alt={`${SITE.name} logo`}
            width={28}
            height={28}
            loading="lazy"
            className="h-7 w-7 rounded-lg object-contain"
          />
          {SITE.name}
        </Link>
        <span className="text-center font-dm text-xs text-[var(--fg-muted)]">
          © {new Date().getFullYear()} {SITE.name}
        </span>
        <span className="justify-self-end font-dm text-xs text-[var(--fg-muted)]">
          {SITE.descriptor}
        </span>
      </div>
    </footer>
  )
}
