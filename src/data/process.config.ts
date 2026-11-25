import type { ProcessStep } from '../types/content'

// PLACEHOLDER: copy de exemplo, ajustar ao fluxo real da agência
export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'brief',
    title: 'Brief',
    description:
      'Send us your raw footage, references and goals. We learn your style, your audience and what a win looks like.',
  },
  {
    id: 'first-cut',
    title: 'First cut',
    description:
      'We assemble the story, pacing and graphics, then share a first version for you to review.',
  },
  {
    id: 'feedback',
    title: 'Feedback',
    description:
      'You tell us what to tweak. We refine until every beat feels right and the video sounds like you.',
  },
  {
    id: 'delivery',
    title: 'Delivery',
    description:
      'Final files, thumbnail and short-form cuts delivered on time, ready to upload.',
  },
]
