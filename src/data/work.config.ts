import type { WorkConfig } from '../types/work'

// Controle do Work: layout e velocidade da esteira.
export const WORK_CONFIG: WorkConfig = {
  layout: 'marquee', // troque para 'grid' para voltar à grade estática
  // Short-form por nicho: true = aparece, false = escondido (os vídeos continuam no videos.config.ts)
  showShortForm: {
    'talking-head': true,
    gaming: false, // sem Short-form de Gaming por enquanto. Mude para true quando tiver
  },
  marquee: {
    longFormSpeed: 65, // px/s. Ex.: 25 = bem lento, 45 = suave, 90 = rápido
    shortFormSpeed: 60,
    longFormWidth: 580, // px. Maior = vídeos maiores (e menos cards na tela)
    shortFormWidth: 300,
    longFormDirection: 'left',
    shortFormDirection: 'right',
    pauseOnHover: true,
  },
}
