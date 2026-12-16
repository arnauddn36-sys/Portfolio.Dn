import { useApparition } from '../../hooks/useApparition.js'

// Enveloppe un contenu pour le faire apparaître en douceur au défilement.
// "delai" (en ms) permet de décaler l'apparition de plusieurs éléments.
function Reveal({ children, delai = 0, className = '' }) {
  const [ref, visible] = useApparition()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delai}ms` }}
      className={`transition duration-700 motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Reveal
