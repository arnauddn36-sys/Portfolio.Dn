// On importe la liste des expériences (fichier src/data/experiences.js)
import { experiences } from '../../data/experiences.js'
// Section : cadre commun (titre + contenu) utilisé par toutes les sections du site
import Section from '../ui/Section.jsx'
// Reveal : fait apparaître le contenu en douceur quand on arrive dessus en défilant
import Reveal from '../ui/Reveal.jsx'
// Badge : petite étiquette avec le logo et le nom d'une technologie
import Badge from '../ui/Badge.jsx'

// Frise verticale : une ligne à gauche, un point par expérience.
function Experiences() {
  return (
    <Section id="experiences" etiquette="experience" titre="Mon parcours">
      {/* Liste ordonnée : la ligne verticale (border-l) est à gauche */}
      <ol className="ml-3 space-y-12 border-l border-bordure">
        {experiences.map((exp) => {
          // On découpe la description ligne par ligne, on retire les espaces autour
          // et on ignore les lignes vides : chaque ligne devient un point de liste
          const lignes = (exp.description || '')
            .split('\n')
            .map((ligne) => ligne.trim())
            .filter(Boolean)

          return (
            <li key={exp.poste} className="relative pl-8">
              {/* Point vert posé sur la ligne verticale */}
              <span className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-accent" />

              <Reveal>
                {/* Période, par exemple « 2022 - 2023 » */}
                <p className="font-mono text-sm text-accent">{exp.periode}</p>
                {/* Intitulé du poste ou de la formation */}
                <h3 className="mt-1 text-xl font-semibold text-texte">{exp.poste}</h3>

                {/* Structure et lieu : on n'affiche que ce qui existe, donc plus de « · » tout seul */}
                <p className="text-texte-doux">
                  {/* Si "site" est renseigné, le nom de la structure devient un lien */}
                  {exp.structure &&
                    (exp.site ? (
                      <a
                        href={exp.site}
                        target="_blank"
                        rel="noreferrer"
                        className="text-texte underline-offset-4 transition hover:text-accent hover:underline"
                      >
                        {exp.structure}
                      </a>
                    ) : (
                      exp.structure
                    ))}
                  {/* Le séparateur « · » n'apparaît que s'il y a une structure ET un lieu */}
                  {exp.structure && exp.lieu && ' · '}
                  {exp.lieu}
                </p>

                {/* Plusieurs lignes : liste à puces. Une seule ligne : simple paragraphe. */}
                {lignes.length > 1 ? (
                  <ul className="mt-3 max-w-2xl space-y-2 text-texte-doux">
                    {lignes.map((ligne) => {
                      // « Titre : texte » : le début avant « : » est mis en gras
                      const [titre, ...suite] = ligne.split(' : ')
                      return (
                        <li key={ligne} className="flex gap-3">
                          {/* Petite puce verte */}
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>
                            {suite.length > 0 ? (
                              <>
                                <span className="font-medium text-texte">{titre}</span> : {suite.join(' : ')}
                              </>
                            ) : (
                              ligne
                            )}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className="mt-3 max-w-2xl text-texte-doux">{lignes[0]}</p>
                )}

                {/* Technologies / outils utilisés, avec leur logo */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

export default Experiences
