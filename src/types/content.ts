export interface ClientChannel {
  id: string
  name: string
  // Handle do canal, ex.: "@TauNox_Edits". É a chave usada para buscar os dados na YouTube API
  handle: string
  // Valores manuais, usados como reserva se a API estiver fora do ar ou sem chave
  subscribers: string
  url: string
  avatar: string
}

export interface Testimonial {
  id: string
  quote: string
  // Nome do canal (ou da pessoa) que deu o depoimento
  name: string
  role: string
  avatar: string
  // Opcional: com o handle do canal, nome e foto vêm da YouTube API
  channelHandle?: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}
