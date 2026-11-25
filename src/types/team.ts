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
