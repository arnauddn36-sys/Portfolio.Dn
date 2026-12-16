import LogoTech from './LogoTech.jsx'

// Tuile verticale : le logo au-dessus, le nom en dessous.
// "grand" = version large (fenêtre des technologies), "flotte" = flotte doucement.
function TuileTech({ nom, grand = false, flotte = false, index = 0 }) {
  // Chaque tuile flotte à son propre rythme pour un effet naturel
  const styleFlotte = flotte
    ? { animationDuration: `${3 + (index % 4) * 0.6}s`, animationDelay: `${-index * 0.4}s` }
    : undefined

  return (
    <div
      style={styleFlotte}
      className={`group flex flex-col items-center gap-2 rounded-xl border border-bordure bg-fond/60 transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg hover:shadow-accent/10 ${
        grand ? 'p-5' : 'p-3'
      } ${flotte ? 'animate-flotter motion-reduce:animate-none' : ''}`}
    >
      <LogoTech
        nom={nom}
        taille={grand ? 44 : 28}
        className="transition duration-300 group-hover:scale-125"
      />
      <span className="break-words text-center font-mono text-xs text-texte-doux">{nom}</span>
    </div>
  )
}

export default TuileTech
