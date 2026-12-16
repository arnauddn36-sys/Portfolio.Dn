import { useEffect } from 'react'
import { FiX } from 'react-icons/fi'
import { listeTechnologies } from '../../data/technologies.js'
import TuileTech from './TuileTech.jsx'

// Fenêtre qui affiche les logos de toutes les technologies, animés.
// Se ferme avec la croix, la touche Échap ou un clic à l'extérieur.
function ModalTechnologies({ ouvert, onFermer }) {
  useEffect(() => {
    if (!ouvert) return

    const surTouche = (evenement) => {
      if (evenement.key === 'Escape') onFermer()
    }
    window.addEventListener('keydown', surTouche)
    document.body.style.overflow = 'hidden' // bloque le défilement de la page derrière

    return () => {
      window.removeEventListener('keydown', surTouche)
      document.body.style.overflow = ''
    }
  }, [ouvert, onFermer])

  if (!ouvert) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mes technologies"
      onClick={onFermer}
      className="fixed inset-0 z-[60] flex animate-fondu items-center justify-center p-4"
    >
      {/* Fond assombri et flouté */}
      <div className="absolute inset-0 bg-fond/80 backdrop-blur-md" />

      {/* stopPropagation : un clic dans la fenêtre ne la ferme pas */}
      <div
        onClick={(evenement) => evenement.stopPropagation()}
        className="relative max-h-[85vh] w-full max-w-3xl animate-pop overflow-y-auto rounded-2xl border border-bordure bg-carte p-5 shadow-2xl sm:p-8"
      >
        <button
          onClick={onFermer}
          aria-label="Fermer"
          className="absolute right-4 top-4 rounded-full p-2 text-texte-doux transition hover:bg-bordure hover:text-texte"
        >
          <FiX size={20} />
        </button>

        <p className="font-mono text-sm text-accent">// stack</p>
        <h3 className="mt-1 text-2xl font-bold text-texte">Mes technologies</h3>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
          {listeTechnologies.map((nom, index) => (
            // Apparition en cascade : chaque tuile arrive un peu après la précédente
            <div key={nom} className="animate-pop" style={{ animationDelay: `${index * 70}ms` }}>
              <TuileTech nom={nom} grand flotte index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ModalTechnologies
