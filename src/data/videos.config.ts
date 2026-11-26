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

// ── GAMING ────────────────────────────────────────────────────
// ⚠️ PLACEHOLDER: os mesmos 8 vídeos do Talking-Head, com tags de jogo, só para organizar o lado Gaming.
// Trocar cada bloco por um vídeo de gaming de verdade (id, title e tags).
const GAMING: Video[] = [
  // LONG-FORM
  { id: 'uvPNqRX7Ljs', title: 'NY VLOG', format: 'long-form', tags: ['ROBLOX'], year: 2026 },
  {
    id: 'EZ44VDlid64',
    title: 'Key Trading Trait - Tori Trades',
    format: 'long-form',
    tags: ['GTA 6'],
    year: 2026,
  },
  {
    id: 'niBBafTbBWw',
    title: 'Russel Brunson - Path of Sucess',
    format: 'long-form',
    tags: ['MINECRAFT', 'MOTION DESIGN'],
    year: 2026,
  },
  {
    id: '-zacGmGfGqs',
    title: 'Ethan Shaw – Content Creator Tips',
    format: 'long-form',
    tags: ['ROBLOX', 'MOTION DESIGN'],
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
