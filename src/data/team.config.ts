import { SITE } from './site.config'
import type { TeamMember } from '../types/team'

// PLACEHOLDER: nomes fictícios e foto provisória (logo). Trocar pelos reais se a equipe aprovar.
// Distribuição de funções: 4 Editor + Motion, 2 Editor + Thumb, 3 Editor + Motion + Thumb (9 no total).
// Distribuição por nicho: Talking-Head 5, Gaming 4.
const PHOTO = SITE.logo
const PHOTO_ALT = 'Placeholder portrait'

export const TEAM: TeamMember[] = [
  {
    id: 'th-1',
    name: 'Alex Rivera',
    niche: 'talking-head',
    roles: ['Video Editor', 'Motion Designer'],
    photo: PHOTO,
    photoAlt: PHOTO_ALT,
  },
  {
    id: 'th-2',
    name: 'Jordan Blake',
    niche: 'talking-head',
    roles: ['Video Editor', 'Motion Designer'],
    photo: PHOTO,
    photoAlt: PHOTO_ALT,
  },
  {
    id: 'th-3',
    name: 'Sam Okafor',
    niche: 'talking-head',
    roles: ['Video Editor', 'Motion Designer', 'Thumbmaker'],
    photo: PHOTO,
    photoAlt: PHOTO_ALT,
  },
  {
    id: 'th-4',
    name: 'Chris Navarro',
    niche: 'talking-head',
    roles: ['Video Editor', 'Thumbmaker'],
    photo: PHOTO,
    photoAlt: PHOTO_ALT,
  },
  {
    id: 'th-5',
    name: 'Morgan Reyes',
    niche: 'talking-head',
    roles: ['Video Editor', 'Motion Designer', 'Thumbmaker'],
    photo: PHOTO,
    photoAlt: PHOTO_ALT,
  },
  {
    id: 'gm-1',
    name: 'Riley Chen',
    niche: 'gaming',
    roles: ['Video Editor', 'Motion Designer'],
    photo: PHOTO,
    photoAlt: PHOTO_ALT,
  },
  {
    id: 'gm-2',
    name: 'Taylor Brooks',
    niche: 'gaming',
    roles: ['Video Editor', 'Motion Designer'],
    photo: PHOTO,
    photoAlt: PHOTO_ALT,
  },
  {
    id: 'gm-3',
    name: 'Devon Park',
    niche: 'gaming',
    roles: ['Video Editor', 'Thumbmaker'],
    photo: PHOTO,
    photoAlt: PHOTO_ALT,
  },
  {
    id: 'gm-4',
    name: 'Casey Moreno',
    niche: 'gaming',
    roles: ['Video Editor', 'Motion Designer', 'Thumbmaker'],
    photo: PHOTO,
    photoAlt: PHOTO_ALT,
  },
]
