export interface ClientChannel {
  id: string
  // Handle do canal, ex.: "@TauNox_Edits". É a chave usada para buscar os dados na YouTube API
  handle: string
  // Valores manuais, usados como reserva se a API estiver fora do ar ou sem chave
  name: string
  subscribers: string
  url: string
  avatar: string
  // Se definido, este nome é SEMPRE o exibido (sobrepõe o nome vindo da API)
  displayName?: string
  // Depoimento deste canal (opcional). Aparece logo abaixo dele
  quote?: string
  // Cargo/descrição de quem falou, ex.: "Gaming YouTuber"
  role?: string
}

export interface ClientsConfig {
  // Degrau da escada, em px, entre colunas vizinhas (0 desliga a escada)
  stairStep: number
  // Tamanho da foto do canal em px (no celular encolhe sozinha)
  avatarSize: number
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}
