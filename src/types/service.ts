export type ServiceIconName = 'talking-head' | 'motion' | 'thumbnail' | 'short-form' | 'gaming'

export interface Service {
  id: string
  title: string
  description: string
  icon: ServiceIconName
}
