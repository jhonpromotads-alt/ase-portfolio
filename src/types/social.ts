// Redes disponíveis nos cards da equipe. Para criar uma nova: adicione aqui, em SOCIAL_NETWORKS
// (social.config.ts) e, se precisar de um ícone novo, em SocialIcon.tsx.
export type SocialNetwork = 'x' | 'instagram' | 'ytjobs' | 'portfolio' | 'linktree'

export type SocialIconName = 'x' | 'instagram' | 'youtube' | 'globe' | 'link'

// Links de uma pessoa: só preencha as redes que ela tem (as vazias não aparecem)
export type SocialLinks = Partial<Record<SocialNetwork, string>>

export interface SocialLink {
  id: string
  label: string
  href: string
  icon: SocialIconName
}
