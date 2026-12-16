import { FiExternalLink, FiGithub } from 'react-icons/fi'
import Badge from './Badge.jsx'
import LogoTech from './LogoTech.jsx'

// Carte d'un projet : image ou bannière animée, étude de cas (problème / solution),
// halo qui suit la souris et effet de survol. "index" sert au numéro 01, 02...
function CarteProjet({ projet, index }) {
  // Enregistre la position de la souris dans la carte pour placer le halo
  const suivreSouris = (evenement) => {
    const zone = evenement.currentTarget.getBoundingClientRect()
    evenement.currentTarget.style.setProperty('--x', `${evenement.clientX - zone.left}px`)
    evenement.currentTarget.style.setProperty('--y', `${evenement.clientY - zone.top}px`)
  }

  // Sans capture d'écran, on montre les logos des 3 premières technologies dans la bannière
  const logosBanniere = projet.technologies.slice(0, 3)

  return (
    <article
      onMouseMove={suivreSouris}
      className="group relative h-full overflow-hidden rounded-2xl border border-bordure bg-carte transition duration-300 hover:-translate-y-2 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10"
    >
      {/* Halo lumineux qui suit la souris (visible au survol) */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--accent) 14%, transparent), transparent 70%)',
        }}
      />

      {projet.image ? (
        // Vraie capture d'écran (chargée seulement quand elle approche de l'écran)
        <img
          src={`${import.meta.env.BASE_URL}${projet.image}`}
          alt={`Capture d'écran du projet ${projet.titre}`}
          loading="lazy"
          className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        // Bannière : dégradé + bulles animées + logos qui flottent
        <div
          className={`relative flex h-40 items-center justify-center gap-4 overflow-hidden bg-gradient-to-br ${projet.degrade}`}
        >
          <div className="absolute -left-6 -top-6 h-28 w-28 animate-orbe rounded-full bg-white/25 blur-2xl motion-reduce:animate-none" />
          <div className="absolute -bottom-8 -right-6 h-32 w-32 animate-orbe rounded-full bg-accent/30 blur-2xl [animation-delay:-5s] motion-reduce:animate-none" />

          <span className="absolute left-4 top-3 font-mono text-xs text-texte/60">
            {String(index + 1).padStart(2, '0')}
          </span>

          {logosBanniere.map((nom, i) => (
            <div
              key={nom}
              style={{ animationDelay: `${-i * 0.9}s` }}
              className="relative animate-flotter rounded-xl border border-white/20 bg-fond/60 p-3 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 motion-reduce:animate-none"
            >
              <LogoTech nom={nom} taille={30} />
            </div>
          ))}
        </div>
      )}

      <div className="relative p-5">
        <span className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
          {projet.categorie}
        </span>
        <h3 className="mt-3 text-lg font-semibold text-texte">{projet.titre}</h3>
        <p className="mt-1 text-sm text-texte-doux">{projet.description}</p>

        {/* Étude de cas : affichée seulement si les textes sont renseignés */}
        {(projet.probleme || projet.solution) && (
          <dl className="mt-4 space-y-3 text-sm">
            {projet.probleme && (
              <div>
                <dt className="font-mono text-xs text-accent">Le problème</dt>
                <dd className="text-texte-doux">{projet.probleme}</dd>
              </div>
            )}
            {projet.solution && (
              <div>
                <dt className="font-mono text-xs text-accent">Ma solution</dt>
                <dd className="text-texte-doux">{projet.solution}</dd>
              </div>
            )}
          </dl>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {projet.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        {/* Les boutons ne s'affichent que si les liens sont renseignés */}
        {(projet.lienDemo || projet.lienCode) && (
          <div className="mt-5 flex items-center gap-3 text-sm">
            {projet.lienDemo && (
              <a
                href={projet.lienDemo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 font-semibold text-fond transition hover:brightness-110"
              >
                Démo <FiExternalLink />
              </a>
            )}
            {projet.lienCode && (
              <a
                href={projet.lienCode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-bordure px-4 py-2 text-texte-doux transition hover:border-accent hover:text-accent"
              >
                <FiGithub /> Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default CarteProjet
