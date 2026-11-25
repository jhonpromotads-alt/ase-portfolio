import type { NicheSlug } from '../types/niche'
import type { Video } from '../types/video'

// Vídeos do portfólio TauNox (todos Talking-Head)
const TALKING_HEAD: Video[] = [
  // LONG-FORM
  { id: 'uvPNqRX7Ljs', title: 'NY VLOG', format: 'long-form', tags: ['VLOG', 'TALKING-HEAD'], year: 2026 },
  {
    id: 'EZ44VDlid64',
    title: 'Key Trading Trait - Tori Trades',
    format: 'long-form',
    tags: ['TALKING-HEAD', 'DOCUMENTARY', 'TRADING', 'EDUCATIONAL'],
    year: 2026,
  },
  {
    id: 'niBBafTbBWw',
    title: 'Russel Brunson - Path of Sucess',
    format: 'long-form',
    tags: ['TALKING-HEAD', 'MOTION DESIGN'],
    year: 2026,
  },
  {
    id: '-zacGmGfGqs',
    title: 'Ethan Shaw – Content Creator Tips',
    format: 'long-form',
    tags: ['TALKING-HEAD', 'MOTION DESIGN'],
    year: 2026,
  },
  // SHORT-FORM
  {
    id: 'hOGA3fbQE1k',
    title: 'The Trading Reality',
    format: 'short-form',
    tags: ['TALKING-HEAD', 'TRADING', 'MOTION DESIGN', 'EDUCATIONAL'],
    year: 2026,
  },
  {
    id: 'S6hZ9ewBtoI',
    title: 'It Was Kill or Be Killed',
    format: 'short-form',
    tags: ['TALKING-HEAD', 'PODCAST'],
    year: 2026,
  },
  {
    id: 'b6m1R94PxQk',
    title: 'Project Vend - AI CEO',
    format: 'short-form',
    tags: ['TALKING-HEAD', 'NEWS'],
    year: 2026,
  },
  {
    id: 'eeN6X9f1r0g',
    title: 'She is a 10, but...',
    format: 'short-form',
    tags: ['VOX POP', 'INTERVIEW'],
    year: 2026,
  },
]

// PLACEHOLDER: os mesmos 8 vídeos com tags de jogo, só para organizar o lado Gaming.
// Cada posição corresponde ao vídeo de mesmo índice em TALKING_HEAD. Trocar pelos vídeos reais de gaming.
const GAMING_TAGS: string[][] = [
  ['ROBLOX'],
  ['GTA 6'],
  ['MINECRAFT', 'MOTION DESIGN'],
  ['ROBLOX', 'MOTION DESIGN'],
  ['GTA 6', 'HIGHLIGHTS'],
  ['MINECRAFT', 'HIGHLIGHTS'],
  ['FORTNITE', 'HIGHLIGHTS'],
  ['FORTNITE'],
]

export const VIDEOS: Record<NicheSlug, Video[]> = {
  'talking-head': TALKING_HEAD,
  gaming: TALKING_HEAD.map((video, i) => ({ ...video, tags: GAMING_TAGS[i] })),
}
