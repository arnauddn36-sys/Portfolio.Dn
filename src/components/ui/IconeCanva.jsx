// Icône Canva : le logo officiel n'existe pas dans la bibliothèque react-icons,
// donc on dessine ici un rond dégradé turquoise-violet avec un "C", aux couleurs de Canva.
// Elle accepte les mêmes réglages que les autres logos (size, className).
function IconeCanva({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="degrade-canva" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#00C4CC" />
          <stop offset="1" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="12" fill="url(#degrade-canva)" />
      <path
        d="M16.2 8.6a5 5 0 1 0 0 6.8"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default IconeCanva
