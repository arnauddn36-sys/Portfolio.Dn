import Reveal from './Reveal.jsx'

// Cadre commun à toutes les sections : titre + contenu centré.
// "id" permet au menu de faire défiler jusqu'à la section.
function Section({ id, etiquette, titre, children }) {
  return (
    <section id={id} className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-sm text-accent">// {etiquette}</p>
          <h2 className="mt-2 text-3xl font-bold text-texte sm:text-4xl">{titre}</h2>
        </Reveal>
        <div className="mt-8 sm:mt-12">{children}</div>
      </div>
    </section>
  )
}

export default Section
