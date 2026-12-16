import { FiCode } from 'react-icons/fi'
import { logos } from '../../data/technologies.js'

// Affiche le logo d'une technologie à partir de son nom.
// Si le logo n'existe pas dans data/technologies.js, une icône "code" neutre s'affiche.
function LogoTech({ nom, taille = 16, className = '' }) {
  const logo = logos[nom]
  const Icone = logo ? logo.icone : FiCode

  return (
    <Icone
      size={taille}
      aria-hidden="true"
      className={`text-texte ${className}`}
      style={logo?.couleur ? { color: logo.couleur } : undefined}
    />
  )
}

export default LogoTech
