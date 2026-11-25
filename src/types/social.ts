export type SocialIconName = 'x' | 'instagram' | 'youtube'

export interface SocialLink {
  id: string
  label: string
  href: string
  icon: SocialIconName
}
