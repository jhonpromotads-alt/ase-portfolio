import { socials } from './social.config'
import type { TeamConfig, TeamMember } from '../types/team'

// PLACEHOLDER: nomes fictícios e foto provisória (logo). Trocar pelos reais se a equipe aprovar.
// Distribuição de funções: 4 Editor + Motion, 2 Editor + Thumb, 3 Editor + Motion + Thumb (9 no total).
// Distribuição por nicho: Talking-Head 5, Gaming 4.

// Controle do Team: layout e velocidade da esteira.
export const TEAM_CONFIG: TeamConfig = {
  layout: 'marquee', // troque para 'grid' para voltar à grade estática
  minMembersToScroll: 5, // equipe com menos membros que isso fica parada (ex.: Gaming com 4). Use 4 para esteira no Gaming também
  marquee: {
    speed: 35, // px/s. Ex.: 20 = bem lento, 35 = suave, 70 = rápido
    direction: 'left',
    cardWidth: 380, // px. Maior = cards maiores (e menos membros na tela)
    pauseOnHover: true,
  },
}

export const TEAM: TeamMember[] = [
  {
    id: 'th-1',
    name: 'TNox',
    niche: 'talking-head',
    roles: ['Video Editor', 'Motion Designer'],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795260994/tnx_xzmtjb.png',
    photoAlt: 'TNox',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/ujhoon_', // PLACEHOLDER
      instagram: '', // PLACEHOLDER
      ytjobs: 'https://ytjobs.co/talent/profile/655973?r=387', // PLACEHOLDER
      portfolio: 'https://taunox-portfolio.vercel.app',
      linktree: '',
    }),
  },
  {
    id: 'th-2',
    name: 'Jailson',
    niche: 'talking-head',
    roles: ['Video Editor', 'Motion Designer'],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795704868/PERFIL_twil9l.png',
    photoAlt: 'Jailson',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: '', // PLACEHOLDER
      instagram: 'https://www.instagram.com/jaiilsoncastro', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: '',
      linktree: 'https://linktr.ee/jaiilsoncastroo',
    }),
  },
  {
    id: 'th-3',
    name: 'Augusto',
    niche: 'talking-head',
    roles: ['Video Editor', 'Motion Designer', 'Thumbmaker'],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795699483/33414c88-f4f4-486d-80f4-07b24e1b53fd.png',
    photoAlt: 'Augusto',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/augustoik', // PLACEHOLDER
      instagram: 'https://www.instagram.com/oaugustoikeda', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: 'https://editbyaugusto.carrd.co/',
      linktree: '',
    }),
  },
  {
    id: 'th-4',
    name: 'Santana',
    niche: 'talking-head',
    roles: ['Video Editor', 'Thumbmaker'],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795699488/21d30f06-7b93-4204-90aa-347832b80987.png',
    photoAlt: 'Santana',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: '', // PLACEHOLDER
      instagram: 'https://www.instagram.com/santana__editor', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: 'https://santanaeditor.vercel.app/',
      linktree: '',
    }),
  },
  {
    id: 'th-5',
    name: 'Eric',
    niche: 'talking-head',
    roles: ['Video Editor', 'Motion Designer', 'Thumbmaker'],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795260994/tnx_xzmtjb.png',
    photoAlt: 'Eric',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/ujhoon_', // PLACEHOLDER
      instagram: 'https://www.instagram.com/jaiilsoncastro', // PLACEHOLDER
      ytjobs: 'https://ytjobs.co/talent/profile/655973?r=387', // PLACEHOLDER
      portfolio: '',
      linktree: '',
    }),
  },
  {
    id: 'gm-1',
    name: 'Cruzeiro',
    niche: 'gaming',
    roles: ['Video Editor', 'Motion Designer'],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795698179/f1930a63-d2bf-4138-8e9f-cb60f29d3bd2.png',
    photoAlt: 'Cruzeiro',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/oneditcruzeiro', // PLACEHOLDER
      instagram: '', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: 'https://oneditcruzeiro.carrd.co/',
      linktree: '',
    }),
  },
  {
    id: 'gm-2',
    name: 'Kittkat',
    niche: 'gaming',
    roles: ['Video Editor', 'Motion Designer'],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795698212/c626a3ec-1bd9-4f7b-9484-f2488be68c0f.png',
    photoAlt: 'Kittkat',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: '', // PLACEHOLDER
      instagram: '', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: 'https://portkittkat.carrd.co/',
      linktree: '',
    }),
  },
  {
    id: 'gm-3',
    name: 'RJ Metzke',
    niche: 'gaming',
    roles: ['Video Editor', 'Thumbmaker'],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795698250/6760a514-1175-4fd4-b7eb-8c47b5db087e.png',
    photoAlt: 'RJ Metzke',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/RJMetzke', // PLACEHOLDER
      instagram: '', // PLACEHOLDER
      ytjobs: 'https://ytjobs.co/talent/profile/644194', // PLACEHOLDER
      portfolio: '',
      linktree: '',
    }),
  },
  {
    id: 'gm-4',
    name: 'Doug',
    niche: 'gaming',
    roles: ['Video Editor', 'Motion Designer', 'Thumbmaker'],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795698196/50c24b56-0574-4380-9d36-1d0092cdc3af.png',
    photoAlt: 'Doug',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/doug_lavish', // PLACEHOLDER
      instagram: '', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: 'https://doug-lavish.carrd.co/',
      linktree: '',
    }),
  },
  {
    id: 'gm-5',
    name: 'Augusto',
    niche: 'gaming',
    roles: ['Video Editor', 'Motion Designer', 'Thumbmaker'],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795699483/33414c88-f4f4-486d-80f4-07b24e1b53fd.png',
    photoAlt: 'Augusto',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/augustoik', // PLACEHOLDER
      instagram: 'https://www.instagram.com/oaugustoikeda', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: 'https://editbyaugusto.carrd.co/',
      linktree: '',
    }),
  },
]
