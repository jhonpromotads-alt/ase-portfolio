import { useEffect, useState } from 'react'

export interface LiveChannel {
  name: string
  avatar: string | null
  subscribers: number | null
}

// Uma consulta por canal por visita, mesmo que vários componentes peçam o mesmo handle
const cache = new Map<string, Promise<LiveChannel | null>>()

function isLiveChannel(value: unknown): value is LiveChannel {
  return typeof value === 'object' && value !== null && typeof (value as LiveChannel).name === 'string'
}

function load(handle: string): Promise<LiveChannel | null> {
  let request = cache.get(handle)
  if (!request) {
    request = fetch(`/api/channel?handle=${encodeURIComponent(handle)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: unknown) => (isLiveChannel(data) ? data : null))
      .catch(() => null)
    cache.set(handle, request)
  }
  return request
}

// Dados ao vivo do canal. Devolve null enquanto carrega ou se a API falhar:
// quem usa o hook mantém os valores manuais da config como reserva.
export function useLiveChannel(handle?: string): LiveChannel | null {
  const [data, setData] = useState<LiveChannel | null>(null)

  useEffect(() => {
    if (!handle) return
    let active = true
    load(handle).then((result) => {
      if (active) setData(result)
    })
    return () => {
      active = false
    }
  }, [handle])

  return data
}
