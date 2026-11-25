// Lê os tokens CSS e devolve RGB, para quem desenha fora do CSS (WebGL / canvas)

export interface Rgb {
  r: number
  g: number
  b: number
}

export interface ThemeColors {
  accent: Rgb
  accent2: Rgb
  fg: Rgb
  fgMuted: Rgb
}

const FALLBACK: Rgb = { r: 128, g: 128, b: 128 }

export function parseColor(value: string): Rgb {
  const v = value.trim()

  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v)
  if (hex) {
    let h = hex[1]
    if (h.length === 3) h = h.split('').map((c) => c + c).join('')
    const n = parseInt(h, 16)
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
  }

  const rgb = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(v)
  if (rgb) return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) }

  return FALLBACK
}

function readToken(name: string): Rgb {
  return parseColor(getComputedStyle(document.documentElement).getPropertyValue(name))
}

export function readThemeColors(): ThemeColors {
  return {
    accent: readToken('--accent'),
    accent2: readToken('--accent-2'),
    fg: readToken('--fg'),
    fgMuted: readToken('--fg-muted'),
  }
}

export function rgba(c: Rgb, alpha: number): string {
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`
}
