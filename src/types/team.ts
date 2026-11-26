import type { MarqueeDirection } from './work'
import type { NicheSlug } from './niche'
import type { SocialLink } from './social'

export type MemberRole = 'Video Editor' | 'Motion Designer' | 'Thumbmaker'

export interface TeamMember {
  id: string
  name: string
  niche: NicheSlug
  roles: MemberRole[]
  photo: string
  photoAlt: string
  // Redes do membro. Se omitido, usa SOCIAL_LINKS (social.config.ts)
  social?: SocialLink[]
}

export interface TeamConfig {
  // 'marquee' = uma fileira em esteira; 'grid' = grade estática
  layout: 'marquee' | 'grid'
  // Só anda em esteira se a equipe do nicho tiver pelo menos esse número de membros.
  // Abaixo disso, mostra uma fileira parada (evita repetir os mesmos rostos)
  minMembersToScroll: number
  marquee: {
    // Velocidade em pixels por segundo (maior = mais rápido)
    speed: number
    direction: MarqueeDirection
    // Largura do card em pixels (no celular é limitada a uma fração da tela)
    cardWidth: number
    pauseOnHover: boolean
  }
}
