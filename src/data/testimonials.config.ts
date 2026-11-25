import type { NicheSlug } from '../types/niche'
import type { Testimonial } from '../types/content'

// ⚠️ PLACEHOLDER FICTÍCIO: clientes e depoimentos inventados para a Fase 1.
// NÃO publicar com link real sem trocar por depoimentos verdadeiros (com autorização) ou remover a seção.
export const CLIENTS: string[] = [
  'Brightline Media',
  'Cobalt Creator Co.',
  'Harbor & Pine',
  'Nova Studio',
  'Atlas Academy',
]

export const TESTIMONIALS: Record<NicheSlug, Testimonial[]> = {
  'talking-head': [
    {
      id: 'th-t1',
      quote:
        'The pacing changed everything. Watch time went up and the edits feel effortless, like the video was always meant to look that way.',
      name: 'Placeholder Name',
      role: 'Educational creator',
    },
    {
      id: 'th-t2',
      quote:
        'Fast turnaround, clean motion graphics and zero back-and-forth. They just get the style on the first try.',
      name: 'Placeholder Name',
      role: 'Podcast host',
    },
    {
      id: 'th-t3',
      quote:
        'We outsourced our whole weekly show. Quality stayed high and our team finally got its time back.',
      name: 'Placeholder Name',
      role: 'Brand marketing lead',
    },
  ],
  gaming: [
    {
      id: 'gm-t1',
      quote:
        'Every clutch hits harder now. The timing, the sound design, the transitions: my audience noticed right away.',
      name: 'Placeholder Name',
      role: 'Gaming YouTuber',
    },
    {
      id: 'gm-t2',
      quote:
        'They turned hours of gameplay into a tight edit with real personality. Best upgrade my channel has had.',
      name: 'Placeholder Name',
      role: 'Roblox creator',
    },
    {
      id: 'gm-t3',
      quote:
        'Shorts and long-form from the same session, both delivered on schedule. Super easy to work with.',
      name: 'Placeholder Name',
      role: 'Streamer',
    },
  ],
}
