export type ContactIconName = 'discord' | 'email' | 'x'

export interface ContactLink {
  id: string
  label: string
  // Texto exibido abaixo do nome (usuário, e-mail etc.)
  handle: string
  href: string
  icon: ContactIconName
  // Se existir, a imagem substitui o ícone (ex.: logo oficial no Cloudinary)
  image?: string
}
