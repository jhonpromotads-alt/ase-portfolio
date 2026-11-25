import { useEffect } from 'react'
import type { NicheMeta } from '../types/niche'

// Atualiza <title> e meta description a cada rota
export function usePageMeta({ title, description }: NicheMeta) {
  useEffect(() => {
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)
  }, [title, description])
}
