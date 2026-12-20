// Icône « lien externe » (petite flèche) utilisée sur le lien « Voir le projet »
import { FiArrowUpRight } from 'react-icons/fi'

// Mets true si tu veux réafficher les textes « Le problème » et « Ma solution » dans les cartes
// (ils sont écrits dans src/data/projets.js). Avec false, la carte reste très sobre.
const AFFICHER_ETUDE_DE_CAS = false

// STYLE 1 – MINIMAL : une carte plate, avec une fine bordure.
// On y voit le numéro, le titre, une phrase de description, les technologies en texte
// et, si tu les as renseignés dans projets.js, les liens vers la démo et le code.
// "projet" = les informations d'un projet ; "index" = sa position (0, 1, 2...) pour le numéro 01, 02...
function CarteProjet({ projet, index }) {
  // Numéro sur 2 chiffres : 0 devient « 01 », 1 devient « 02 », etc.
  const numero = String(index + 1).padStart(2, '0')

  return (
    // La carte : bordure fine (border-bordure), coins arrondis (rounded-xl), fond de carte (bg-carte).
    // flex flex-col h-full : le contenu s'empile et toutes les cartes d'une ligne ont la même hauteur.
    // Au survol, la bordure devient verte (hover:border-accent/60) : effet discret, sans mouvement.
    <article className="flex h-full flex-col rounded-xl border border-bordure bg-carte p-6 transition-colors duration-300 hover:border-accent/60">
      {/* Si tu as mis une vraie capture d'écran (champ "image" dans projets.js), on l'affiche en haut */}
      {projet.image && (
        <img
          // Adresse de l'image : dossier de base du site + chemin donné dans projets.js
          src={`${import.meta.env.BASE_URL}${projet.image}`}
          // Texte alternatif pour les lecteurs d'écran
          alt={`Capture d'écran du projet ${projet.titre}`}
          // Chargement différé : l'image se charge seulement quand elle approche de l'écran
          loading="lazy"
          // Hauteur fixe (h-36), image recadrée proprement (object-cover), coins arrondis, marge sous l'image
          className="mb-6 h-36 w-full rounded-lg object-cover"
        />
      )}

      {/* Numéro du projet, en vert et en police « code » */}
      <span className="font-mono text-sm text-accent">{numero}</span>

      {/* Titre du projet */}
      <h3 className="mt-7 text-xl font-semibold text-texte">{projet.titre}</h3>

      {/* Courte description */}
      <p className="mt-2 text-sm leading-relaxed text-texte-doux">{projet.description}</p>

      {/* Étude de cas : affichée seulement si AFFICHER_ETUDE_DE_CAS vaut true ET si les textes existent */}
      {AFFICHER_ETUDE_DE_CAS && (projet.probleme || projet.solution) && (
        <dl className="mt-4 space-y-3 text-sm">
          {projet.probleme && (
            <div>
              {/* dt = le petit titre, dd = le texte qui va avec */}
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

      {/* Technologies en texte, séparées par « · ».
          mt-auto : ce bloc est poussé tout en bas de la carte, pour aligner les cartes entre elles. */}
      <p className="mt-auto pt-6 font-mono text-xs text-texte-doux">
        {projet.technologies.join(' · ')}
      </p>

      {/* Liens : affichés seulement si lienDemo ou lienCode est renseigné dans projets.js */}
      {(projet.lienDemo || projet.lienCode) && (
        // Ligne de séparation au-dessus (border-t) puis les liens côte à côte
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-bordure pt-4 text-sm font-semibold">
          {/* Lien vers la démo en ligne */}
          {projet.lienDemo && (
            <a
              href={projet.lienDemo}
              // Ouvre dans un nouvel onglet ; noreferrer protège la page d'origine
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-accent hover:underline"
            >
              Voir le projet <FiArrowUpRight />
            </a>
          )}
          {/* Lien vers le code sur GitHub */}
          {projet.lienCode && (
            <a
              href={projet.lienCode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-texte-doux hover:text-accent hover:underline"
            >
              Code source <FiArrowUpRight />
            </a>
          )}
        </div>
      )}
    </article>
  )
}

// On exporte le composant pour l'utiliser dans Projets.jsx
export default CarteProjet