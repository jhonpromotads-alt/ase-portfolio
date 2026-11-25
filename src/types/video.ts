// Mesmos valores de formato do portfólio TauNox, para colar vídeos sem converter
export type VideoFormat = 'long-form' | 'short-form'

export interface Video {
  // ID do vídeo no YouTube (a parte depois de v=)
  id: string
  title: string
  format: VideoFormat
  tags: string[]
  year?: number
}
