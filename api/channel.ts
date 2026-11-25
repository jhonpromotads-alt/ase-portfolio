// Função serverless da Vercel: GET /api/channel?handle=@NomeDoCanal
// Busca foto, nome e inscritos na YouTube Data API v3. A chave fica só no servidor (YOUTUBE_API_KEY).

interface YouTubeChannelsResponse {
  items?: {
    snippet?: {
      title?: string
      customUrl?: string
      thumbnails?: Record<string, { url?: string }>
    }
    statistics?: {
      subscriberCount?: string
      hiddenSubscriberCount?: boolean
    }
  }[]
}

const API_URL = 'https://www.googleapis.com/youtube/v3/channels'

// 1 dia no CDN da Vercel e mais 7 dias servindo o antigo enquanto atualiza.
// Com isso a cota da API (1 unidade por consulta) fica praticamente intocada.
const CACHE_OK = 'public, s-maxage=86400, stale-while-revalidate=604800'

function json(body: unknown, status = 200, cache = 'no-store'): Response {
  return Response.json(body, { status, headers: { 'Cache-Control': cache } })
}

export async function GET(request: Request): Promise<Response> {
  const key = process.env.YOUTUBE_API_KEY
  if (!key) return json({ error: 'YOUTUBE_API_KEY is not configured' }, 500)

  const raw = new URL(request.url).searchParams.get('handle')?.trim() ?? ''
  if (!/^@?[A-Za-z0-9._-]{3,50}$/.test(raw)) return json({ error: 'Invalid handle' }, 400)
  const handle = raw.startsWith('@') ? raw : `@${raw}`

  let upstream: Response
  try {
    const params = new URLSearchParams({ part: 'snippet,statistics', forHandle: handle, key })
    upstream = await fetch(`${API_URL}?${params}`)
  } catch {
    return json({ error: 'YouTube API unreachable' }, 502)
  }

  // Não repassa o corpo do erro: ele pode citar a chave ou detalhes do projeto
  if (!upstream.ok) return json({ error: 'YouTube API error', status: upstream.status }, 502)

  const data = (await upstream.json()) as YouTubeChannelsResponse
  const item = data.items?.[0]
  if (!item?.snippet?.title) return json({ error: 'Channel not found' }, 404)

  const thumbs = item.snippet.thumbnails ?? {}
  const avatar = thumbs.high?.url ?? thumbs.medium?.url ?? thumbs.default?.url ?? null
  const hidden = item.statistics?.hiddenSubscriberCount === true
  const count = Number(item.statistics?.subscriberCount)

  return json(
    {
      name: item.snippet.title,
      avatar,
      subscribers: hidden || !Number.isFinite(count) ? null : count,
    },
    200,
    CACHE_OK,
  )
}
