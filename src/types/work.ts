import type { NicheSlug } from './niche'

export type WorkLayout = 'marquee' | 'grid'
export type MarqueeDirection = 'left' | 'right'

export interface WorkConfig {
  // 'marquee' = esteira em movimento; 'grid' = grade estática
  layout: WorkLayout
  // Liga/desliga o Short-form em cada nicho. false = some a fileira, as tags e o filtro de formato
  showShortForm: Record<NicheSlug, boolean>
  marquee: {
    // Velocidade em pixels por segundo (maior = mais rápido)
    longFormSpeed: number
    shortFormSpeed: number
    // Para onde a esteira anda
    longFormDirection: MarqueeDirection
    shortFormDirection: MarqueeDirection
    // Largura dos cards em pixels (no celular é limitada a uma fração da tela)
    longFormWidth: number
    shortFormWidth: number
    // Pausa ao passar o mouse (e ao focar um card com o teclado)
    pauseOnHover: boolean
  }
}
