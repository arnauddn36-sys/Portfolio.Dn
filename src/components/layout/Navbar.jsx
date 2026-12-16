import { useState } from 'react'
import { FiSun, FiMoon } from 'react-icons/fi'
import { infos } from '../../data/infos.js'
import { navigation } from '../../data/navigation.js'
import { useTheme } from '../../hooks/useTheme.js'

// Barre de navigation fixe en haut : menu, bouton clair/sombre, menu burger sur petit écran.
function Navbar() {
  const [ouvert, setOuvert] = useState(false)
  const [theme, basculerTheme] = useTheme()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-bordure/60 bg-fond/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#accueil" className="min-w-0 truncate font-mono text-sm font-bold text-texte min-[400px]:text-base sm:text-lg">
          {infos.nom}
          <span className="text-accent">.dev</span>
        </a>

        {/* Menu ordinateur (caché sur mobile) */}
        <ul className="hidden gap-6 xl:flex xl:gap-8">
          {navigation.map((lien) => (
            <li key={lien.id}>
              <a
                href={`#${lien.id}`}
                className="whitespace-nowrap font-mono text-sm text-texte-doux transition hover:text-accent"
              >
                // {lien.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          {/* Bouton clair / sombre : l'icône montre le mode vers lequel on bascule */}
          <button
            onClick={basculerTheme}
            aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            className="rounded-full border border-bordure p-2 text-texte-doux transition hover:rotate-12 hover:border-accent hover:text-accent"
          >
            {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          {/* Bouton burger (visible sur mobile uniquement) */}
          <button
            onClick={() => setOuvert(!ouvert)}
            aria-label="Ouvrir le menu"
            aria-expanded={ouvert}
            className="font-mono text-2xl text-texte xl:hidden"
          >
            {ouvert ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Menu mobile : se ferme quand on clique sur un lien */}
      {ouvert && (
        <ul className="max-h-[calc(100svh-4rem)] space-y-4 overflow-y-auto border-t border-bordure px-6 py-5 xl:hidden">
          {navigation.map((lien) => (
            <li key={lien.id}>
              <a
                href={`#${lien.id}`}
                onClick={() => setOuvert(false)}
                className="font-mono text-texte-doux hover:text-accent"
              >
                // {lien.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default Navbar
