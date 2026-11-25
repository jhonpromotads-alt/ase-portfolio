import { motion } from 'framer-motion'
import { fadeUp } from '../../lib/motion'

interface Props {
  label: string
  title: string
  description?: string
}

// Cabeçalho padrão de seção: label com traço + título grande + texto de apoio.
// Deve ficar dentro de um container com variants "hidden"/"show".
export default function SectionHeader({ label, title, description }: Props) {
  return (
    <motion.div variants={fadeUp} className="mb-12 max-w-2xl">
      <p className="mb-4 flex items-center gap-3 font-syne text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] before:inline-block before:h-px before:w-8 before:bg-[var(--accent)]">
        {label}
      </p>
      <h2 className="font-bebas text-[clamp(2.5rem,7vw,5rem)] uppercase leading-none tracking-wide text-[var(--fg)]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 font-dm text-base font-light leading-relaxed text-[var(--fg-muted)] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}
