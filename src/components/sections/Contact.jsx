import { infos } from '../../data/infos.js'
import { contacts } from '../../data/contacts.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import BoutonCV from '../ui/BoutonCV.jsx'

// Dernière section : invitation à me contacter, avec un bouton par réseau.
function Contact() {
  return (
    <Section id="contact" etiquette="contact" titre="Travaillons ensemble">
      <Reveal>
        <div className="rounded-2xl border border-bordure bg-gradient-to-br from-carte to-fond p-5 text-center sm:p-12">
          <h3 className="text-xl font-semibold text-texte sm:text-2xl">Disponible pour de nouveaux projets</h3>
          <p className="mx-auto mt-3 max-w-lg text-texte-doux">
            Une idée, un projet, une question ? Écris-moi un e-mail ou contacte-moi sur un réseau.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${infos.email}`}
              className="max-w-full break-all rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-fond transition hover:brightness-110 sm:px-8 sm:text-base"
            >
              {infos.email}
            </a>
            <BoutonCV className="rounded-lg border border-bordure px-8 py-3 font-semibold text-texte transition hover:border-accent hover:text-accent" />
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {contacts.map(({ label, icone: Icone, url }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-bordure px-5 py-2.5 text-sm text-texte-doux transition hover:-translate-y-1 hover:border-accent hover:text-accent"
              >
                <Icone size={18} />
                {label}
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

export default Contact
