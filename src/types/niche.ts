export type NicheSlug = 'talking-head' | 'gaming'

export interface NicheMeta {
  title: string
  description: string
}

export interface NicheHero {
  badge: string
  lineOne: string
  prefix: string
  words: string[]
  lines: string[]
  primaryCta: string
  secondaryCta: string
}

export interface NicheConfig {
  slug: NicheSlug
  path: string
  label: string
  index: string
  meta: NicheMeta
  hub: {
    blurb: string
    tags: string[]
  }
  hero: NicheHero
}
