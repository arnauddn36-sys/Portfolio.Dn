import { useEffect, useState } from 'react'
import { infos } from '../../data/infos.js'

// Bouton "Télécharger mon CV". Il n'apparaît que si le fichier PDF existe dans public/,
// pour ne jamais afficher un lien cassé.
function BoutonCV({ className = '' }) {
  const [present, setPresent] = useState(false)
  const adresse = `${import.meta.env.BASE_URL}${infos.cv}`

  useEffect(() => {
    // On demande seulement les informations du fichier (HEAD), sans le télécharger.
    // Un fichier absent renvoie une erreur ou une page HTML : dans ce cas on cache le bouton.
    fetch(adresse, { method: 'HEAD' })
      .then((reponse) =>
        setPresent(reponse.ok && (reponse.headers.get('content-type') || '').includes('pdf'))
      )
      .catch(() => setPresent(false))
  }, [adresse])

  if (!present) return null

  return (
    <a href={adresse} download={`CV-${infos.nom}.pdf`} className={className}>
      Télécharger mon CV
    </a>
  )
}

export default BoutonCV
