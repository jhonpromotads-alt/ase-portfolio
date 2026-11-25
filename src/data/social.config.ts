import type { SocialLink } from '../types/social'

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
