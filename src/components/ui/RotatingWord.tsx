import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

interface Props {
  words: string[]
}

// Palavra rotativa do hero. Com movimento reduzido, fica parada na primeira palavra.
export default function RotatingWord({ words }: Props) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduceMotion || words.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2400)
    return () => clearInterval(id)
  }, [reduceMotion, words.length])

  const longest = Math.max(...words.map((w) => w.length))

  return (
    <span
      aria-hidden="true"
      className="inline-block text-left align-bottom"
      style={{ minWidth: `${longest}ch` }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          className="inline-block text-[var(--accent)]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
