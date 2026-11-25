import { CHANNEL_AVATAR_PLACEHOLDER } from './clients.config'
import type { NicheSlug } from '../types/niche'
import type { Testimonial } from '../types/content'

// ⚠️ PLACEHOLDER FICTÍCIO: depoimentos inventados para a Fase 1.
// NÃO publicar com link real sem trocar por depoimentos verdadeiros (com autorização) ou remover a seção.
// `name` será o nome do canal e `avatar` a foto do canal.
const AVATAR = CHANNEL_AVATAR_PLACEHOLDER
// PLACEHOLDER: handle do canal de onde vêm nome e foto (YouTube API). Cada depoimento pode ter o seu.
const HANDLE = '@TauNox_Edits'

export const TESTIMONIALS: Record<NicheSlug, Testimonial[]> = {
  'talking-head': [
    {
      id: 'th-t1',
      quote:
        'The pacing changed everything. Watch time went up and the edits feel effortless, like the video was always meant to look that way.',
      name: 'PLACEHOLDER NAME',
      role: 'Educational creator',
      avatar: AVATAR,
      channelHandle: HANDLE,
    },
    {
      id: 'th-t2',
      quote:
        'Fast turnaround, clean motion graphics and zero back-and-forth. They just get the style on the first try.',
      name: 'PLACEHOLDER NAME',
      role: 'Podcast host',
      avatar: AVATAR,
      channelHandle: HANDLE,
    },
    {
      id: 'th-t3',
      quote:
        'We outsourced our whole weekly show. Quality stayed high and our team finally got its time back.',
      name: 'PLACEHOLDER NAME',
      role: 'Brand marketing lead',
      avatar: AVATAR,
      channelHandle: HANDLE,
    },
  ],
  gaming: [
    {
      id: 'gm-t1',
      quote:
        'Every clutch hits harder now. The timing, the sound design, the transitions: my audience noticed right away.',
      name: 'PLACEHOLDER NAME',
      role: 'Gaming YouTuber',
      avatar: AVATAR,
      channelHandle: HANDLE,
    },
    {
      id: 'gm-t2',
      quote:
        'They turned hours of gameplay into a tight edit with real personality. Best upgrade my channel has had.',
      name: 'PLACEHOLDER NAME',
      role: 'Roblox creator',
      avatar: AVATAR,
      channelHandle: HANDLE,
    },
    {
      id: 'gm-t3',
      quote:
        'Shorts and long-form from the same session, both delivered on schedule. Super easy to work with.',
      name: 'PLACEHOLDER NAME',
      role: 'Streamer',
      avatar: AVATAR,
      channelHandle: HANDLE,
    },
  ],
}
