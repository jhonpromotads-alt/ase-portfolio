import type { NicheSlug } from '../types/niche'
import type { Service } from '../types/service'

// PLACEHOLDER: copy de exemplo, ajustar quando os serviços reais forem fechados
export const SERVICES: Record<NicheSlug, Service[]> = {
  'talking-head': [
    {
      id: 'th-editing',
      title: 'Talking-Head Editing',
      description:
        'Tight cuts, clean audio and a rhythm that keeps viewers watching. Vlogs, educational videos, podcasts and interviews.',
      icon: 'talking-head',
    },
    {
      id: 'th-motion',
      title: 'Motion Design',
      description:
        'Animated captions, lower thirds, callouts and graphics that explain your points without stealing the spotlight.',
      icon: 'motion',
    },
    {
      id: 'th-thumbs',
      title: 'Thumbnails',
      description:
        'Click-worthy thumbnails designed to match the video and your channel look, built to lift click-through rate.',
      icon: 'thumbnail',
    },
    {
      id: 'th-short',
      title: 'Short-Form Repurposing',
      description:
        'Your best moments reframed into vertical clips for Shorts, Reels and TikTok, with captions and hooks.',
      icon: 'short-form',
    },
  ],
  gaming: [
    {
      id: 'gm-editing',
      title: 'Gaming Edits',
      description:
        'Montages, highlights and long-form gameplay videos cut with the timing, sound design and impact your audience came for.',
      icon: 'gaming',
    },
    {
      id: 'gm-motion',
      title: 'Motion Design',
      description:
        'Intros, transitions, overlays and animated effects that give your channel a recognizable look.',
      icon: 'motion',
    },
    {
      id: 'gm-short',
      title: 'Short-Form Highlights',
      description:
        'Clutches and funny moments turned into vertical clips ready for Shorts, Reels and TikTok.',
      icon: 'short-form',
    },
  ],
}
