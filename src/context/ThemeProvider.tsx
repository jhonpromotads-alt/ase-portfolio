import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemeContext } from './theme-context'
import type { Theme } from './theme-context'

interface Props {
  children: ReactNode
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'day' || saved === 'night') return saved
  } catch {
    // storage indisponível (modo privado etc.): segue com o padrão
  }
  return 'night'
}

export default function ThemeProvider({ children }: Props) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // ignora
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'night' ? 'day' : 'night'))
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
