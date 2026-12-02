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
    speed: 50, // px/s. Ex.: 20 = bem lento, 35 = suave, 70 = rápido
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
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1792666808/7c92683f-a13f-4dcb-ac10-75e06ac3966e_lp9x8q.png',
    photoAlt: 'TNox',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/ujhoon_', // PLACEHOLDER
      instagram: '', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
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
    roles: ['Video Editor',  'Motion Designer',],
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
    roles: ['Video Editor',],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795731807/eb160120-4e2b-4a65-8937-4080767d1dad.png',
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
    name: 'Kittkat',
    niche: 'talking-head',
    roles: ['Video Editor',],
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
    id: 'th-6',
    name: 'França',
    niche: 'talking-head',
    roles: ['Video Editor',  'Motion Designer',],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1796233588/9f560d41-6b66-4ece-acbe-1b6004bcc2dd.png',
    photoAlt: 'França',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/Francaedit', // PLACEHOLDER
      instagram: '', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: 'https://francaeditor.netlify.app/',
      linktree: '',
    }),
  },
  {
    id: 'th-7',
    name: 'Samuel',
    niche: 'talking-head',
    roles: ['Video Editor',  'Motion Designer',],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1796233641/foto_perfil_jytlun.png',
    photoAlt: 'Samuel',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/SamPortes_', // PLACEHOLDER
      instagram: 'https://www.instagram.com/after_samp', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: '',
      linktree: '',
    }),
  },

              // ── GAMING ────────────────────────────────────────────────────


  {
    id: 'gm-1',
    name: 'Cruzeiro',
    niche: 'gaming',
    roles: ['Video Editor',  'Motion Designer',],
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
    roles: ['Video Editor',],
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
    roles: ['Video Editor',],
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
    roles: ['Video Editor',],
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
    roles: ['Video Editor', 'Motion Designer',],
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
    id: 'gm-6',
    name: 'Eric Alves',
    niche: 'gaming',
    roles: ['Video Editor',],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1795723914/eda4d620-8ace-4ac4-8f13-14bc2f21ce97.png',
    photoAlt: 'Eric Alves',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/ericgabriel27', // PLACEHOLDER
      instagram: '', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: '',
      linktree: '',
    }),
  },
  {
    id: 'gm-7',
    name: 'LZ',
    niche: 'gaming',
    roles: ['Video Editor',],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1796233559/d9ab5799-e942-42c8-8ff4-94fade6054a2.png',
    photoAlt: 'LZ',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://twitter.com/Lz_editor', // PLACEHOLDER
      instagram: '', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: 'https://lzportfolio.base44.app',
      linktree: '',
    }),
  },
  {
    id: 'gm-8',
    name: 'João Paulo',
    niche: 'gaming',
    roles: ['Video Editor',],
    photo: 'https://res.cloudinary.com/dylsjobzi/image/upload/v1796233613/4d03dd13-0337-40ae-80d5-bff7efe4621a.png',
    photoAlt: 'João Paulo',
    // Redes: preencha o link das que a pessoa tem. Deixe '' (vazio) nas que ela não tem.
    // Os ícones aparecem na ordem X, Instagram, YT Jobs, Portfolio, Linktree e o card se ajusta sozinho.
    social: socials({
      x: 'https://x.com/Hgjgyjjj', // PLACEHOLDER
      instagram: 'https://www.instagram.com/cellaeditor', // PLACEHOLDER
      ytjobs: '', // PLACEHOLDER
      portfolio: 'https://www.behance.net/cellaeditor',
      linktree: '',
    }),
  },
]
