export type WorkLayout = 'marquee' | 'grid'
export type MarqueeDirection = 'left' | 'right'

export interface WorkConfig {
  // 'marquee' = esteira em movimento; 'grid' = grade estática
  layout: WorkLayout
  marquee: {
    // Velocidade em pixels por segundo (maior = mais rápido)
    longFormSpeed: number
    shortFormSpeed: number
    // Para onde a esteira anda
    longFormDirection: MarqueeDirection
    shortFormDirection: MarqueeDirection
    // Pausa ao passar o mouse (e ao focar um card com o teclado)
    pauseOnHover: boolean
  }
}
