import type { NicheSlug } from './niche'

export type MemberRole = 'Video Editor' | 'Motion Designer' | 'Thumbmaker'

export interface TeamMember {
  id: string
  name: string
  niche: NicheSlug
  roles: MemberRole[]
  photo: string
  photoAlt: string
}
