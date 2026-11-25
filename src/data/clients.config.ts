import { SITE } from './site.config'
import type { ClientChannel } from '../types/content'

// ⚠️ PLACEHOLDER: por enquanto 3 cópias do canal TauNox. Trocar por canais de clientes reais (com autorização).
// Para cada canal: url, name, handle, subscribers e avatar (link da foto do canal, de preferência no Cloudinary).
// Foto, nome e inscritos são puxados da YouTube API pelo `handle` (ver api/channel.ts).
// Os valores manuais abaixo só aparecem se a API estiver sem chave ou fora do ar.
export const CHANNEL_AVATAR_PLACEHOLDER = SITE.logo

const TAUNOX: Omit<ClientChannel, 'id'> = {
  name: 'TauNox Edits',
  handle: '@TauNox_Edits',
  subscribers: 'XXK subscribers', // PENDENTE: colocar o número real
  url: 'https://www.youtube.com/@TauNox_Edits',
  avatar: CHANNEL_AVATAR_PLACEHOLDER, // PENDENTE: colocar o link da foto do canal
}

export const CLIENT_CHANNELS: ClientChannel[] = [
  { id: 'client-1', ...TAUNOX },
  { id: 'client-2', ...TAUNOX },
  { id: 'client-3', ...TAUNOX },
]
