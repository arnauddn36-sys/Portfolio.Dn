import LogoTech from './LogoTech.jsx'

// Petite étiquette : logo + nom de la technologie.
function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-bordure bg-fond px-3 py-1 font-mono text-xs text-texte-doux">
      <LogoTech nom={children} taille={13} />
      {children}
    </span>
  )
}

export default Badge
