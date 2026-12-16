import { useState } from 'react'
import { infos } from '../../data/infos.js'
import { projets } from '../../data/projets.js'
import { listeTechnologies } from '../../data/technologies.js'
import Reveal from '../ui/Reveal.jsx'
import PhotoHero from '../ui/PhotoHero.jsx'
import ModalTechnologies from '../ui/ModalTechnologies.jsx'
import BoutonCV from '../ui/BoutonCV.jsx'

// Section d'accueil : grande photo fondue à gauche, présentation à droite.
function Hero() {
  const [modalOuvert, setModalOuvert] = useState(false)

  return (
    <section id="accueil" className="relative flex min-h-svh items-center overflow-hidden pb-[min(70vw,24rem)] pt-16 lg:pb-0">
      {/* Halo lumineux décoratif */}
      <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />

      <PhotoHero />

      {/* Le contenu passe devant la photo (z-10) */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-12">
        <Reveal className="text-center lg:ml-auto lg:w-1/2 lg:text-left">
          {/* Pastille de disponibilité (masquée si infos.disponibilite est vide) */}
          {infos.disponibilite && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-bordure bg-fond/60 px-4 py-1.5 font-mono text-xs text-texte-doux backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {infos.disponibilite}
            </p>
          )}
          <p className="font-mono text-accent">Bonjour, je suis</p>
          <h1 className="mt-3 bg-gradient-to-r from-texte to-accent bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            {infos.nom}
          </h1>
          <h2 className="mt-4 text-xl font-semibold text-texte-doux sm:text-3xl">{infos.titre}</h2>
          <p className="mt-6 text-base text-texte-doux sm:text-lg">{infos.presentation}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a
              href="#projets"
              className="rounded-lg bg-accent px-6 py-3 font-semibold text-fond transition hover:brightness-110"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-bordure bg-fond/60 px-6 py-3 font-semibold text-texte backdrop-blur transition hover:border-accent hover:text-accent"
            >
              Me contacter
            </a>
            {/* Apparaît seulement si le fichier PDF existe dans public/ */}
            <BoutonCV className="rounded-lg border border-bordure bg-fond/60 px-6 py-3 font-semibold text-texte backdrop-blur transition hover:border-accent hover:text-accent" />
          </div>

          {/* Chiffres clés : le bloc "Technologies" est cliquable et ouvre les logos */}
          <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
            <div className="rounded-xl border border-bordure bg-fond/60 px-5 py-3 text-left backdrop-blur">
              <p className="font-mono text-xs text-texte-doux">Projets réalisés</p>
              <p className="mt-1 text-3xl font-bold text-texte">{projets.length}</p>
            </div>

            <button
              onClick={() => setModalOuvert(true)}
              aria-label="Voir les logos des technologies"
              className="group rounded-xl border border-bordure bg-fond/60 px-5 py-3 text-left backdrop-blur transition hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-accent/10"
            >
              <p className="font-mono text-xs text-texte-doux">Technologies</p>
              <p className="mt-1 text-3xl font-bold text-texte">{listeTechnologies.length}</p>
              <p className="font-mono text-xs text-accent group-hover:underline">voir les logos →</p>
            </button>
          </div>
        </Reveal>
      </div>

      <ModalTechnologies ouvert={modalOuvert} onFermer={() => setModalOuvert(false)} />
    </section>
  )
}

export default Hero
