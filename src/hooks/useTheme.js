import { useEffect, useState } from 'react'

// Gère le mode clair / sombre et retient le choix de la personne.
// Retourne [theme ('dark' ou 'light'), fonction pour basculer].
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && !document.documentElement.classList.contains('dark')
      ? 'light'
      : 'dark'
  )

  useEffect(() => {
    // La classe "dark" sur <html> active les couleurs sombres (voir index.css)
    document.documentElement.classList.toggle('dark', theme === 'dark')
    // Couleur de la barre du navigateur sur mobile : elle suit le thème choisi
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0e14' : '#f8fafc')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // stockage indisponible : on ignore, le thème marchera juste pour cette visite
    }
  }, [theme])

  const basculer = () => setTheme((actuel) => (actuel === 'dark' ? 'light' : 'dark'))
  return [theme, basculer]
}
