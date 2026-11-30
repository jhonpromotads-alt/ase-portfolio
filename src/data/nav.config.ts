import { SECTIONS } from './sections.config'
import type { NavLink } from '../types/nav'

// As âncoras abaixo passam a existir conforme as seções forem entregues (Etapas 2 e 3)
export const NAV_LINKS: NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'Team', href: '#team' },
  ...(SECTIONS.clients ? [{ label: 'Clients', href: '#testimonials' }] : []),
  { label: 'Contact', href: '#contact' },
]

export const NAV_CTA: NavLink = { label: 'Get in touch', href: '#contact' }
