import PageShell from '../components/layout/PageShell'
import Hero from '../components/sections/Hero'
import Work from '../components/sections/Work'
import Services from '../components/sections/Services'
import Team from '../components/sections/Team'
import Testimonials from '../components/sections/Testimonials'
import Contact from '../components/sections/Contact'
import Faq from '../components/sections/Faq'
import { NICHES } from '../data/niches.config'
import { usePageMeta } from '../hooks/usePageMeta'
import type { NicheSlug } from '../types/niche'

interface Props {
  slug: NicheSlug
}

// Mesma estrutura para os dois nichos: o que muda vem dos *.config.ts
export default function NichePage({ slug }: Props) {
  const niche = NICHES[slug]
  usePageMeta(niche.meta)

  return (
    <PageShell niche={niche}>
      <Hero niche={niche} />
      <Work niche={niche} />
      <Services niche={niche} />
      <Team niche={niche} />
      <Testimonials niche={niche} />
      <Contact />
      <Faq />
    </PageShell>
  )
}
