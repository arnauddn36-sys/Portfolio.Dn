import { competences } from '../../data/competences.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import TuileTech from '../ui/TuileTech.jsx'

// Quatre cartes présentant les domaines de compétence, avec le logo de chaque technologie.
function Competences() {
  return (
    <Section id="competences" etiquette="expertise" titre="Mes compétences">
      <div className="grid gap-6 md:grid-cols-2">
        {competences.map((competence, index) => (
          <Reveal key={competence.titre} delai={index * 120}>
            <article className="h-full rounded-xl border border-bordure bg-carte p-6 transition hover:-translate-y-1 hover:border-accent/50">
              {/* Numéro 01, 02, 03... */}
              <p className="font-mono text-sm text-accent">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-semibold text-texte">{competence.titre}</h3>
              <p className="mt-2 text-texte-doux">{competence.description}</p>
              <div className="mt-5 grid grid-cols-2 gap-2 min-[480px]:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
                {competence.technologies.map((tech) => (
                  <TuileTech key={tech} nom={tech} />
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export default Competences
