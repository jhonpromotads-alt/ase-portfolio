import type { NicheSlug } from '../types/niche'
import type { Video } from '../types/video'

// Cada nicho tem a sua lista, totalmente independente: mexer em uma não afeta a outra.
// PARA ADICIONAR UM VÍDEO: copie um bloco `{ id, title, format, tags, year }` na lista do nicho certo.
//   - id: o que vem depois de v= no link do YouTube (ou de /shorts/)
//   - format: 'long-form' (16:9) ou 'short-form' (9:16)
//   - tags: aparecem no filtro. Use sempre a mesma grafia para a mesma tag.
// A esteira e os filtros se ajustam sozinhos ao número de vídeos.

// ── TALKING-HEAD ──────────────────────────────────────────────
const TALKING_HEAD: Video[] = [
  // LONG-FORM
  {
    id: 'uvPNqRX7Ljs',
    title: 'NY VLOG - by TNox',
    format: 'long-form',
    tags: ['VLOG',],
    year: 2026,
  },
  {
    id: 'lPRwabnO8SQ',
    title: 'Sales Tips - by Augusto',
    format: 'long-form',
    tags: ['EDUCATIONAL', 'MOTION DESIGN'],
    year: 2026,
  },
  {
    id: 'L9BKZBrG09g',
    title: 'Blaze 5 Review - by Jailson',
    format: 'long-form',
    tags: ['TECH', 'HARDWARE', 'EDUCATIONAL'],
    year: 2026,
  },
  {
    id: 'EZ44VDlid64',
    title: 'Key Trading Trait - by TNox',
    format: 'long-form',
    tags: ['TRADING', 'DOCUMENTARY', 'EDUCATIONAL'],
    year: 2026,
  },
  {
    id: 'LbMiwxmEHLo',
    title: 'Hardware Black Friday - by Jailson',
    format: 'long-form',
    tags: ['TECH', 'HARDWARE',],
    year: 2026,
  },
  {
    id: 'niBBafTbBWw',
    title: 'Path of Sucess - by TNox',
    format: 'long-form',
    tags: ['EDUCATIONAL', 'MOTION DESIGN'],
    year: 2026,
  },
  {
    id: '-zacGmGfGqs',
    title: 'Content Creator Tips – by TNox',
    format: 'long-form',
    tags: ['EDUCATIONAL', 'MOTION DESIGN'],
    year: 2026,
  },
  {
    id: 'nJwZyTF3X-s',
    title: 'Small PC vs Steam Machine – by França',
    format: 'long-form',
    tags: ['TECH', 'HARDWARE',],
    year: 2026,
  },
  {
    id: 'DrOXb1zk4Vg',
    title: 'Xbox Series X vs Gaming PC – by França',
    format: 'long-form',
    tags: ['TECH', 'HARDWARE',],
    year: 2026,
  },
  {
    id: 'TnO9RnR82K8',
    title: 'Boring Room to Dream Setup – by França',
    format: 'long-form',
    tags: ['VLOG', 'SETUP',],
    year: 2026,
  },
  {
    id: 'DiMrFZMvkPQ',
    title: '$15,000 Gaming Room – by França',
    format: 'long-form',
    tags: ['VLOG', 'SETUP',],
    year: 2026,
  },



  // SHORT-FORM
  {
    id: 'hOGA3fbQE1k',
    title: 'The Trading Reality - by TNox',
    format: 'short-form',
    tags: ['TRADING', 'EDUCATIONAL'],
    year: 2026,
  },
  {
    id: 'yutvFwJXhy0',
    title: 'Viral Reels Style - by Augusto',
    format: 'short-form',
    tags: ['PODCAST'],
    year: 2026,
  },
  {
    id: 'cUds9wm2vfw',
    title: 'Jesus Christ - by Jailson',
    format: 'short-form',
    tags: ['RELIGION', 'MOTION DESIGN',],
    year: 2026,
  },
  {
    id: 'S6hZ9ewBtoI',
    title: 'It Was Kill or Be Killed - by TNox',
    format: 'short-form',
    tags: ['PODCAST'],
    year: 2026,
  },
  {
    id: 'b6m1R94PxQk',
    title: 'Project Vend - AI CEO - by TNox',
    format: 'short-form',
    tags: ['NEWS'],
    year: 2026,
  },
]

// ── GAMING ────────────────────────────────────────────────────
// ⚠️ PLACEHOLDER: os mesmos 8 vídeos do Talking-Head, com tags de jogo, só para organizar o lado Gaming.
// Trocar cada bloco por um vídeo de gaming de verdade (id, title e tags).
const GAMING: Video[] = [
  // LONG-FORM
  {
    id: 'K1N5B7pcmQw',
    title: 'Blox Fruits Intro - by Kittkat',
    format: 'long-form',
    tags: ['ROBLOX', '2D ANIMATION'],
    year: 2026
  },
  {
    id: 'wkxOuvWOpm4',
    title: 'Troll My Friends in Minecraft - by Cruzeiro',
    format: 'long-form',
    tags: ['MINECRAFT', 'MOTION DESIGN'],
    year: 2026,
  },
  {
    id: 'pPO9OZ0ClII',
    title: 'Roblox The Hollow - by Doug',
    format: 'long-form',
    tags: ['ROBLOX'],
    year: 2026,
  },
  {
    id: 'GWRDLpEkuNE',
    title: 'Minecraft, but I teleport EVERY MINUTE – by Augusto',
    format: 'long-form',
    tags: ['MINECRAFT', 'MOTION DESIGN'],
    year: 2026,
  },
  {
    id: 'UlpodGR1Fm4',
    title: 'CHEATING in Minecraft HIDE AND SEEK! – by Cruzeiro',
    format: 'long-form',
    tags: ['MINECRAFT',],
    year: 2026,
  },
  {
    id: 'nIY3ofrzqEg',
    title: 'Skyblock with the Huzz – by Doug',
    format: 'long-form',
    tags: ['MINECRAFT',],
    year: 2026,
  },
  {
    id: 'ZdteBqVjiMk',
    title: 'Minecraft, but Every Blocks = Guns – by Cruzeiro',
    format: 'long-form',
    tags: ['MINECRAFT',],
    year: 2026,
  },
  {
    id: 'fXM4U82zH3Q',
    title: 'Rivals in Minecraft... – by Doug',
    format: 'long-form',
    tags: ['MINECRAFT',],
    year: 2026,
  },
  {
    id: 'gJbR-zomtFE',
    title: 'GTA 6 Video – by LZ',
    format: 'long-form',
    tags: ['GTA 6',],
    year: 2026,
  },
  {
    id: 'LlMIHseW79o',
    title: 'GTA Intro – by LZ',
    format: 'long-form',
    tags: ['GTA 6',],
    year: 2026,
  },
  {
    id: '70RoWdXeyvE',
    title: 'Ultimate Survival Base – by LZ',
    format: 'long-form',
    tags: ['MINECRAFT',],
    year: 2026,
  },
  {
    id: 'oCZTYcQVx3E',
    title: 'Minecraft Intro – by Samuel',
    format: 'long-form',
    tags: ['MINECRAFT',],
    year: 2026,
  },



  // SHORT-FORM
  {
    id: 'hOGA3fbQE1k',
    title: 'The Trading Reality',
    format: 'short-form',
    tags: ['GTA 6', 'HIGHLIGHTS'],
    year: 2026,
  },
  {
    id: 'S6hZ9ewBtoI',
    title: 'It Was Kill or Be Killed',
    format: 'short-form',
    tags: ['MINECRAFT', 'HIGHLIGHTS'],
    year: 2026,
  },
  {
    id: 'b6m1R94PxQk',
    title: 'Project Vend - AI CEO',
    format: 'short-form',
    tags: ['FORTNITE', 'HIGHLIGHTS'],
    year: 2026,
  },
  {
    id: 'eeN6X9f1r0g',
    title: 'She is a 10, but...',
    format: 'short-form',
    tags: ['FORTNITE'],
    year: 2026,
  },
]

export const VIDEOS: Record<NicheSlug, Video[]> = {
  'talking-head': TALKING_HEAD,
  gaming: GAMING,
}
