import { apropos } from '../../data/apropos.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'

// Présentation personnelle : parcours, façon de travailler, langues.
function APropos() {
  return (
    <Section id="apropos" etiquette="about" titre="À propos de moi">
      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="space-y-4 text-base text-texte-doux sm:text-lg lg:col-span-3">
          {apropos.paragraphes.map((paragraphe) => (
            <p key={paragraphe}>{paragraphe}</p>
          ))}
        </Reveal>

        <Reveal delai={150} className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border border-bordure bg-carte p-6">
            <h3 className="font-mono text-sm text-accent">Ma façon de travailler</h3>
            <ul className="mt-4 space-y-4">
              {apropos.facons.map((facon) => (
                <li key={facon.titre}>
                  <p className="font-semibold text-texte">{facon.titre}</p>
                  <p className="text-sm text-texte-doux">{facon.texte}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-sm text-accent">Langues</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {apropos.langues.map((langue) => (
                <span
                  key={langue}
                  className="rounded-full border border-bordure bg-fond px-3 py-1 font-mono text-xs text-texte-doux"
                >
                  {langue}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

export default APropos
