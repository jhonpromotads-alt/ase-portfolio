import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useClickOutside } from '../../hooks/useClickOutside'
import type { FormatFilter } from '../../types/video'

interface Props {
  tags: string[]
  active: string
  counts: Record<string, number>
  total: number
  onChange: (tag: string) => void
  format: FormatFilter
  onFormatChange: (format: FormatFilter) => void
  // false = esconde o botão FORMAT (quando só existe um formato)
  showFormat: boolean
}

interface RadioOptionProps {
  label: string
  checked: boolean
  onClick: () => void
  count?: number
}

const FORMAT_LABELS: Record<FormatFilter, string> = {
  all: 'FORMAT',
  'long-form': 'LONG-FORM',
  'short-form': 'SHORT-FORM',
}

const TRIGGER_BASE =
  'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 font-syne text-[0.78rem] font-semibold uppercase tracking-[0.08em] transition-all duration-[180ms]'
const TRIGGER_IDLE =
  'border-[var(--border)] bg-transparent text-[var(--fg-muted)] hover:border-[var(--accent)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent)]'
const TRIGGER_ACTIVE = 'border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)]'
const PANEL =
  'absolute left-0 top-[calc(100%+8px)] z-50 max-h-[60vh] overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-2 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'

// Opção estilo "bolinha de rádio"
function RadioOption({ label, checked, onClick, count }: RadioOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={onClick}
      className="group flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors duration-150 hover:bg-[var(--accent-subtle)]"
    >
      <span
        aria-hidden="true"
        className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-150 ${
          checked
            ? 'border-[var(--accent)] bg-[var(--accent)]'
            : 'border-[var(--border)] group-hover:border-[var(--accent)]'
        }`}
      >
        {checked && <span className="h-1.5 w-1.5 rounded-full bg-[var(--bg)]" />}
      </span>

      <span
        className={`flex-1 text-[0.82rem] font-medium tracking-wide ${
          checked ? 'text-[var(--accent)]' : 'text-[var(--fg-muted)] group-hover:text-[var(--fg)]'
        }`}
      >
        {label}
      </span>

      {count !== undefined && (
        <span className="rounded-full bg-[var(--bg-surface)] px-1.5 py-0.5 text-[0.68rem] font-semibold text-[var(--fg-dim)]">
          {count}
        </span>
      )}
    </button>
  )
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <polyline points="1.5 3.5 5 7 8.5 3.5" />
    </svg>
  )
}

export default function TagFilter({
  tags,
  active,
  counts,
  total,
  onChange,
  format,
  onFormatChange,
  showFormat,
}: Props) {
  const [filterOpen, setFilterOpen] = useState(false)
  const [formatOpen, setFormatOpen] = useState(false)

  const filterRef = useRef<HTMLDivElement>(null)
  const formatRef = useRef<HTMLDivElement>(null)

  useClickOutside(filterRef, () => setFilterOpen(false))
  useClickOutside(formatRef, () => setFormatOpen(false))

  const filterActive = active !== 'all'
  const formatActive = format !== 'all'

  return (
    <div className="mb-10 flex flex-wrap items-center gap-3">
      {/* FILTER */}
      <div ref={filterRef} className="relative">
        <button
          type="button"
          aria-expanded={filterOpen}
          onClick={() => {
            setFilterOpen((o) => !o)
            setFormatOpen(false)
          }}
          className={`${TRIGGER_BASE} ${filterActive ? TRIGGER_ACTIVE : TRIGGER_IDLE}`}
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <rect x="1" y="2" width="14" height="1.5" rx="0.75" />
            <rect x="1" y="7.25" width="14" height="1.5" rx="0.75" />
            <rect x="1" y="12.5" width="14" height="1.5" rx="0.75" />
            <rect x="4" y="0.5" width="2" height="4.5" rx="1" />
            <rect x="9.5" y="5.75" width="2" height="4.5" rx="1" />
            <rect x="6" y="11" width="2" height="4.5" rx="1" />
          </svg>
          {filterActive ? active.toUpperCase() : 'FILTER'}
          {filterActive && (
            <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--bg-glass)] text-[0.68rem] font-bold">
              {counts[active] ?? 0}
            </span>
          )}
          <Chevron open={filterOpen} />
        </button>

        {filterOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15 }}
            className={`${PANEL} min-w-[220px]`}
          >
            <RadioOption
              label="All"
              checked={active === 'all'}
              count={total}
              onClick={() => {
                onChange('all')
                setFilterOpen(false)
              }}
            />
            <div className="mx-2 my-1.5 h-px bg-[var(--border)]" />
            {tags.map((tag) => (
              <RadioOption
                key={tag}
                label={tag}
                checked={active === tag}
                count={counts[tag] ?? 0}
                onClick={() => {
                  onChange(tag)
                  setFilterOpen(false)
                }}
              />
            ))}
          </motion.div>
        )}
      </div>

      {/* FORMAT */}
      {showFormat && (
        <div ref={formatRef} className="relative">
          <button
            type="button"
            aria-expanded={formatOpen}
            onClick={() => {
              setFormatOpen((o) => !o)
              setFilterOpen(false)
            }}
            className={`${TRIGGER_BASE} ${formatActive ? TRIGGER_ACTIVE : TRIGGER_IDLE}`}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <rect x="1" y="3" width="14" height="10" rx="1.5" />
              <line x1="5.5" y1="3" x2="5.5" y2="13" />
            </svg>
            {FORMAT_LABELS[format]}
            <Chevron open={formatOpen} />
          </button>

          {formatOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className={`${PANEL} min-w-[200px]`}
            >
              <RadioOption
                label="All formats"
                checked={format === 'all'}
                onClick={() => {
                  onFormatChange('all')
                  setFormatOpen(false)
                }}
              />
              <div className="mx-2 my-1.5 h-px bg-[var(--border)]" />
              <RadioOption
                label="Long-form · 16:9"
                checked={format === 'long-form'}
                onClick={() => {
                  onFormatChange('long-form')
                  setFormatOpen(false)
                }}
              />
              <RadioOption
                label="Short-form · 9:16"
                checked={format === 'short-form'}
                onClick={() => {
                  onFormatChange('short-form')
                  setFormatOpen(false)
                }}
              />
            </motion.div>
          )}
        </div>
      )}

      {/* Limpar: aparece se houver qualquer filtro ativo */}
      {(filterActive || formatActive) && (
        <button
          type="button"
          onClick={() => {
            onChange('all')
            onFormatChange('all')
          }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 py-2 text-[0.72rem] font-medium text-[var(--fg-dim)] transition-colors duration-150 hover:text-[var(--fg)]"
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <line x1="1.5" y1="1.5" x2="8.5" y2="8.5" />
            <line x1="8.5" y1="1.5" x2="1.5" y2="8.5" />
          </svg>
          Clear
        </button>
      )}
    </div>
  )
}
