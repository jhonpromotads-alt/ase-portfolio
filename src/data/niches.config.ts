import type { NicheConfig, NicheSlug } from '../types/niche'

export const NICHES: Record<NicheSlug, NicheConfig> = {
  'talking-head': {
    slug: 'talking-head',
    path: '/talking-head',
    label: 'Talking-Head',
    index: '01',
    meta: {
      title: 'All-Star Editors | Talking-Head Video Editing Agency',
      description:
        'Talking-head video editing for vlogs, educational channels, podcasts and interviews. Pacing, storytelling and flow built to hold attention from the first cut.',
    },
    hub: {
      blurb:
        'Vlogs, educational videos, podcasts and interviews, edited for pacing, clarity and retention.',
      tags: ['Vlogs', 'Educational', 'Podcasts', 'Interviews'],
    },
    hero: {
      badge: 'Booking new projects',
      lineOne: 'Edits that make',
      prefix: 'People',
      words: ['lock in.', 'subscribe.', 'engage.', 'come back.'],
      lines: ['Pacing • Storytelling • Flow.', 'Built to hold attention from the first cut.'],
      primaryCta: "Let's work together",
      secondaryCta: 'See our work',
    },
  },
  gaming: {
    slug: 'gaming',
    path: '/gaming',
    label: 'Gaming',
    index: '02',
    meta: {
      title: 'All-Star Editors | Gaming Video Editing Agency',
      description:
        'Gaming video editing for YouTubers and streamers. Montages, highlights and long-form edits with the timing and impact that turn every clutch into a clip.',
    },
    hub: {
      blurb:
        'Montages, highlights and long-form gaming edits, cut with the timing and impact your audience came for.',
      tags: ['Roblox', 'Minecraft', 'GTA 6', 'Highlights'],
    },
    hero: {
      badge: 'Booking new projects',
      lineOne: 'Edits that make',
      prefix: 'Gamers',
      words: ['hit play.', 'share it.', 'binge it.', 'come back.'],
      lines: ['Hype • Timing • Impact.', 'Built to turn every clutch into a clip.'],
      primaryCta: "Let's work together",
      secondaryCta: 'See our work',
    },
  },
}

// Ordem de exibição no hub e no seletor
export const NICHE_LIST: NicheConfig[] = [NICHES['talking-head'], NICHES.gaming]
