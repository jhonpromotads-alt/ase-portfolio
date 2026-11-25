import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Volta ao topo ao trocar de página (sem animação)
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
