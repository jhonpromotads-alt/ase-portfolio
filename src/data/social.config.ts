import type { SocialIconName, SocialLink, SocialLinks, SocialNetwork } from '../types/social'

// PLACEHOLDER: redes padrão usadas por todos os membros enquanto não há as reais.
// Para um membro ter as próprias, defina `social` no item dele em team.config.ts.
export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'x', label: 'X', href: 'https://x.com/ujhoon_', icon: 'x' },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/jaiilsoncastro',
    icon: 'instagram',
  },
  {
    id: 'ytjobs',
    label: 'YT Jobs',
    href: 'https://ytjobs.co/talent/profile/655973?r=387',
    icon: 'youtube',
  },
]

// Nome e ícone de cada rede. A ORDEM daqui é a ordem em que os ícones aparecem no card.
const SOCIAL_NETWORKS: { id: SocialNetwork; label: string; icon: SocialIconName }[] = [
  { id: 'x', label: 'X', icon: 'x' },
  { id: 'instagram', label: 'Instagram', icon: 'instagram' },
  { id: 'ytjobs', label: 'YT Jobs', icon: 'youtube' },
  { id: 'portfolio', label: 'Portfolio', icon: 'globe' },
  { id: 'linktree', label: 'Linktree', icon: 'link' },
]

// Converte os links de uma pessoa na lista que o card usa.
// Rede com link vazio ('') ou ausente não aparece, então o card se ajusta sozinho (2, 3, 4 ícones...).
export function socials(links: SocialLinks): SocialLink[] {
  return SOCIAL_NETWORKS.flatMap(({ id, label, icon }) => {
    const href = links[id]?.trim()
    return href ? [{ id, label, href, icon }] : []
  })
}
