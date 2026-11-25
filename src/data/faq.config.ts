import type { FaqItem } from '../types/content'

// PLACEHOLDER: prazos, revisões e preços são exemplos. Ajustar às regras reais da agência.
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'process',
    question: 'How does working with you start?',
    answer:
      'Reach out through any of the contact options below. We will ask about your channel, your goals and the kind of videos you want, then agree on scope and timeline before anything starts.',
  },
  {
    id: 'turnaround',
    question: 'How long does an edit take?',
    answer:
      'Short-form usually takes 1 to 3 days and long-form 3 to 7 days, depending on length and complexity. Tight deadlines are possible, just tell us upfront.',
  },
  {
    id: 'revisions',
    question: 'How many revisions are included?',
    answer:
      'Each project includes a round of revisions so the final result matches your vision. We will confirm the details when we agree on scope.',
  },
  {
    id: 'materials',
    question: 'What do I need to send?',
    answer:
      'Your raw footage, any references you like, and brand assets such as logos, fonts and colors. A short note about the goal of the video helps a lot.',
  },
  {
    id: 'pricing',
    question: 'How does pricing work?',
    answer:
      'We price per project or on a monthly package for recurring content. Send us a message with what you need and we will reply with a quote.',
  },
  {
    id: 'timezone',
    question: 'Do you work with creators in other time zones?',
    answer:
      'Yes. We work with creators and brands around the world and keep communication asynchronous so time zones never slow the project down.',
  },
]
