import { SITE } from './site.config'
import type { NicheSlug } from '../types/niche'
import type { ClientChannel, ClientsConfig } from '../types/content'

// Visual da seção Clients
export const CLIENTS_CONFIG: ClientsConfig = {
  stairStep: 56, // px de desnível entre uma coluna e a próxima. 0 = sem escada
  avatarSize: 112, // px da foto do canal. Maior = mais destaque
}

// Cada nicho tem a sua própria lista de canais: o que está em 'talking-head' não aparece no Gaming e vice-versa.
//
// PARA ADICIONAR UM CANAL: copie um bloco `channel('@Handle', { ... })` na lista do nicho certo.
//   - Só o handle é obrigatório. Foto, nome e inscritos vêm da YouTube API.
//   - quote + role: o depoimento deste canal. Ele aparece logo abaixo do canal. Sem quote, mostra só o canal.
//   - displayName: força o nome exibido (sem ele, vale o nome do canal no YouTube, via API).
//   - name, subscribers, avatar, url: reserva usada se a API estiver sem chave ou fora do ar.
// A fileira se ajusta sozinha: 1, 2, 3, 4... canais, sempre centralizada e sem buracos.

const AVATAR_PLACEHOLDER = SITE.logo

type Options = Partial<Omit<ClientChannel, 'id' | 'handle'>>

function channel(handle: string, options: Options = {}): Omit<ClientChannel, 'id'> {
  return {
    handle,
    name: options.name ?? handle.replace('@', ''),
    subscribers: options.subscribers ?? '',
    url: options.url ?? `https://www.youtube.com/${handle}`,
    avatar: options.avatar ?? AVATAR_PLACEHOLDER,
    displayName: options.displayName,
    quote: options.quote,
    role: options.role,
  }
}

// Gera os ids (usados como key no React), então o mesmo canal pode aparecer mais de uma vez
function withIds(niche: NicheSlug, list: Omit<ClientChannel, 'id'>[]): ClientChannel[] {
  return list.map((item, i) => ({ ...item, id: `${niche}-${i}` }))
}

// ⚠️ PLACEHOLDER FICTÍCIO: canais repetidos e depoimentos INVENTADOS, só para montar o visual.
// NÃO publicar assim: troque por clientes reais, com depoimentos verdadeiros e autorizados.
// Nunca atribua um depoimento inventado a um canal real.
const TALKING_HEAD: Omit<ClientChannel, 'id'>[] = [
  channel('@TauNox_Edits', {
    name: 'TauNox Edits',
    subscribers: 'XXK subscribers', // PENDENTE: número real (reserva)
    quote:
      'The pacing changed everything. Watch time went up and the edits feel effortless, like the video was always meant to look that way.',
    role: 'Educational creator',
  }),
  channel('@TauNox_Edits', {
    name: 'TauNox Edits',
    subscribers: 'XXK subscribers',
    quote:
      'Fast turnaround, clean motion graphics and zero back-and-forth. They just get the style on the first try.',
    role: 'Podcast host',
  }),
  channel('@TauNox_Edits', {
    name: 'TauNox Edits',
    subscribers: 'XXK subscribers',
    quote:
      'We outsourced our whole weekly show. Quality stayed high and our team finally got its time back.',
    role: 'Brand marketing lead',
  }),
]

// ⚠️ PLACEHOLDER: 3 cópias do canal que aparecia no seu teste do Gaming (Foltyn), só para ver o layout.
const GAMING: Omit<ClientChannel, 'id'>[] = [
  channel('@FoltynFamily', {
    name: 'Foltyn',
    subscribers: '14.1M subscribers',
    quote:
      'Every clutch hits harder now. The timing, the sound design, the transitions: my audience noticed right away.',
    role: 'Gaming YouTuber',
  }),
  channel('@FoltynFamily', {
    name: 'Foltyn',
    subscribers: '14.1M subscribers',
    quote:
      'They turned hours of gameplay into a tight edit with real personality. Best upgrade my channel has had.',
    role: 'Roblox creator',
  }),
  channel('@FoltynFamily', {
    name: 'Foltyn',
    subscribers: '14.1M subscribers',
    quote:
      'Shorts and long-form from the same session, both delivered on schedule. Super easy to work with.',
    role: 'Streamer',
  }),
]

export const CLIENT_CHANNELS: Record<NicheSlug, ClientChannel[]> = {
  'talking-head': withIds('talking-head', TALKING_HEAD),
  gaming: withIds('gaming', GAMING),
}
