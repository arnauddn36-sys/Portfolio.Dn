import { useState } from 'react'
import { projets } from '../../data/projets.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import CarteProjet from '../ui/CarteProjet.jsx'

// Les boutons de filtre sont créés automatiquement depuis les catégories des projets.
const categories = ['Tous', ...new Set(projets.map((p) => p.categorie))]

// Grille de projets avec filtre par catégorie.
function Projets() {
  const [filtre, setFiltre] = useState('Tous')

  // On garde seulement les projets de la catégorie choisie
  const projetsVisibles =
    filtre === 'Tous' ? projets : projets.filter((p) => p.categorie === filtre)

  return (
    <Section id="projets" etiquette="work" titre="Mes projets">
      {/* Boutons de filtre avec le nombre de projets par catégorie */}
      <div className="mb-10 flex flex-wrap gap-3">
        {categories.map((categorie) => {
          const nombre =
            categorie === 'Tous'
              ? projets.length
              : projets.filter((p) => p.categorie === categorie).length
          const actif = filtre === categorie

          return (
            <button
              key={categorie}
              onClick={() => setFiltre(categorie)}
              className={`rounded-full border px-4 py-1.5 font-mono text-sm transition ${
                actif
                  ? 'border-accent bg-accent text-fond'
                  : 'border-bordure text-texte-doux hover:border-accent hover:text-accent'
              }`}
            >
              {categorie} {nombre}
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projetsVisibles.map((projet, index) => (
          // Les cartes apparaissent en cascade (décalage selon la colonne)
          <Reveal key={projet.titre} delai={(index % 3) * 120}>
            <CarteProjet projet={projet} index={projets.indexOf(projet)} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export default Projets
