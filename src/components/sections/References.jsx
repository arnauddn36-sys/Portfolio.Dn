// Icône « lien externe » pour le bouton de vérification
import { FiExternalLink } from 'react-icons/fi'
import { temoignages, certificats } from '../../data/references.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'

// Témoignages et certificats. La section est cachée tant que les deux listes sont vides.
function References() {
  if (temoignages.length === 0 && certificats.length === 0) return null

  return (
    <Section id="references" etiquette="references" titre="Références et certificats">
      {temoignages.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          {temoignages.map((temoignage, index) => (
            <Reveal key={temoignage.auteur} delai={index * 120}>
              <figure className="h-full rounded-xl border border-bordure bg-carte p-6">
                <blockquote className="text-texte">« {temoignage.texte} »</blockquote>
                <figcaption className="mt-4 font-mono text-sm text-texte-doux">
                  <span className="text-accent">{temoignage.auteur}</span> · {temoignage.role}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      )}

      {certificats.length > 0 && (
        <ul className="mt-8 space-y-3">
          {certificats.map((certificat) => (
            // Sur mobile : texte puis bouton en dessous. Sur grand écran : côte à côte.
            <li
              key={certificat.titre}
              className="flex flex-col gap-4 rounded-xl border border-bordure bg-carte px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                {/* Nom du certificat */}
                <p className="font-semibold text-texte">{certificat.titre}</p>
                {/* Détail (facultatif) */}
                {certificat.detail && <p className="text-sm text-texte-doux">{certificat.detail}</p>}
                {/* Organisme (cliquable si "site" est renseigné) et année */}
                <p className="mt-1 font-mono text-sm text-texte-doux">
                  {certificat.site ? (
                    <a
                      href={certificat.site}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-accent hover:underline"
                    >
                      {certificat.organisme}
                    </a>
                  ) : (
                    certificat.organisme
                  )}{' '}
                  · {certificat.annee}
                </p>
              </div>

              {/* Bouton de vérification : visible seulement si un lien est renseigné.
                  C'est lui qui prouve que le certificat est authentique. */}
              {certificat.lien && (
                <a
                  href={certificat.lien}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-fond transition hover:brightness-110"
                >
                  Vérifier le certificat <FiExternalLink />
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}

export default References
