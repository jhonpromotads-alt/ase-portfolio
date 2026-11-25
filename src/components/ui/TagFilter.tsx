interface Props {
  options: string[]
  active: string
  onChange: (option: string) => void
}

export default function TagFilter({ options, active, onChange }: Props) {
  return (
    <ul className="mb-10 flex list-none flex-wrap gap-2" aria-label="Filter by tag">
      {options.map((option) => {
        const isActive = option === active
        return (
          <li key={option}>
            <button
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option)}
              className={`inline-flex min-h-11 items-center rounded-full border px-5 font-syne text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-200 ${
                isActive
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)]'
                  : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
            >
              {option}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
