import { useState, useEffect, useCallback } from 'react'

/* ═══════════════════════════════════════════════════════════
   useTheme — gerencia o tema global do ARKO
   Aplica via [data-theme] no <html>, persiste em localStorage
   ═══════════════════════════════════════════════════════ */

export const THEMES = [
  { id: 'default', label: 'ARKO Default', sub: 'verde-fósforo CRT',
    accent: '#d0ff41', bg: '#f5f1e6', surface: '#fffcf2' },
  { id: 'y2k',     label: 'Noite dos 90', sub: 'rosa/roxo MSN 2am',
    accent: '#ff44ff', bg: '#f4e8f3', surface: '#fdf4fc' },
  { id: 'amber',   label: 'Âmbar CRT',    sub: 'terminal vintage',
    accent: '#ff9900', bg: '#f1e8d3', surface: '#f9f1de' },
]

const STORAGE_KEY = 'arko_theme'

/* Aplica o tema diretamente no documento (sem React state).
   Útil pra evitar flicker no primeiro render. */
const applyTheme = (themeId) => {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', themeId)
}

/* Lê do localStorage (com fallback default) */
const readTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) || 'default'
  } catch {
    return 'default'
  }
}

/* Aplica imediatamente no load do módulo (evita flash) */
if (typeof document !== 'undefined') {
  applyTheme(readTheme())
}

export const useTheme = () => {
  const [theme, setThemeState] = useState(readTheme)

  const setTheme = useCallback((newTheme) => {
    setThemeState(newTheme)
    applyTheme(newTheme)
    try {
      localStorage.setItem(STORAGE_KEY, newTheme)
    } catch {
      /* ignore */
    }
  }, [])

  // Garante que o atributo no <html> está sincronizado
  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  return { theme, setTheme, themes: THEMES }
}
