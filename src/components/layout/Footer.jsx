import { infos } from '../../data/infos.js'

// Pied de page : l'année se met à jour automatiquement.
function Footer() {
  return (
    <footer className="border-t border-bordure px-6 py-8 text-center font-mono text-xs text-texte-doux sm:text-sm">
      © {new Date().getFullYear()} {infos.nom}. Fait avec React et Tailwind CSS.
    </footer>
  )
}

export default Footer
