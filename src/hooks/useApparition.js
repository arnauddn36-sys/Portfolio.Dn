import { useEffect, useRef, useState } from 'react'

// Détecte quand un élément entre dans l'écran (pour l'animation d'apparition).
// Retourne [ref à poser sur l'élément, visible (true/false)].
export function useApparition() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setVisible(true)
          observateur.disconnect() // on n'anime qu'une seule fois
        }
      },
      { threshold: 0.15 } // visible dès que 15% de l'élément est à l'écran
    )

    observateur.observe(element)
    return () => observateur.disconnect()
  }, [])

  return [ref, visible]
}
