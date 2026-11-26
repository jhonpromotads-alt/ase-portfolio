import type { NicheMeta } from '../types/niche'

export const SITE = {
  name: 'All-Star Editors',
  shortName: 'ASE',
  descriptor: 'Video Editing Agency',
  // PLACEHOLDER: logo provisória, trocar quando a logo da agência estiver pronta
  logo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795710786/39d4ebf0-4751-47d2-b27f-8e04fbfd9d1d_flcs57.png',
  logoAlt: 'All-Star Editors logo',
  // PLACEHOLDER: logo SEM fundo usada no Hero. Colar aqui o link do Cloudinary da logo transparente.
  heroLogo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795711287/7f0a059f-9017-42e0-9c00-b3b9fa633687.png',
  // Mostra o seletor Talking-Head / Gaming na navbar. Deixe false para isolar cada nicho.
  showNicheSwitch: true,
} as const

export const HUB_META: NicheMeta = {
  title: 'All-Star Editors | Video Editing Agency for Creators',
  description:
    'All-Star Editors (ASE) is a video editing agency for content creators and brands. Talking-head and gaming editors focused on pacing, storytelling and retention.',
}
