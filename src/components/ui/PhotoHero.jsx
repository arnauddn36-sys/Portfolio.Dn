// On importe useState : il permet de mémoriser une information dans le composant (ici : "la photo a-t-elle échoué ?")
import { useState } from 'react'
// On importe nos informations personnelles (nom, nom du fichier photo...)
import { infos } from '../../data/infos.js'

// Grande photo en arrière-plan de l'accueil, légèrement transparente, fondue dans la page
// (voir .photo-fondue dans index.css).
// ÉTAPE 1 : la photo est maintenant FIXE. Elle ne zoome plus, ne bouge plus,
// et sa taille ne dépend plus de la hauteur du contenu de la section.
// Si la photo est introuvable, une grande initiale discrète s'affiche à la place.
function PhotoHero() {
  // erreur = true si l'image n'a pas pu se charger ; au départ, tout va bien (false)
  const [erreur, setErreur] = useState(false)

  return (
    // Cadre qui recouvre toute la section d'accueil (absolute inset-0) ;
    // aria-hidden : les lecteurs d'écran l'ignorent (image purement décorative) ;
    // pointer-events-none : la photo ne bloque jamais les clics sur le texte et les boutons ;
    // animate-fondu : simple apparition en douceur (0,25 s) au chargement, sans mouvement ensuite.
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 animate-fondu">
      {/* Si la photo a échoué, on affiche l'initiale ; sinon, on affiche la photo */}
      {erreur ? (
        // Grande lettre décorative (première lettre du nom), centrée verticalement à gauche
        <span className="absolute left-[12%] top-1/2 -translate-y-1/2 font-mono text-[22rem] font-bold leading-none text-accent/10">
          {/* infos.nom[0] = la première lettre du nom */}
          {infos.nom[0]}
        </span>
      ) : (
        <img
          // Adresse de la photo : dossier de base du site + nom du fichier (voir src/data/infos.js)
          src={`${import.meta.env.BASE_URL}${infos.photo}`}
          // Pas de texte alternatif : l'image est décorative
          alt=""
          // Si l'image ne se charge pas, on passe erreur à true (affiche l'initiale)
          onError={() => setErreur(true)}
          // Les classes ci-dessous, expliquées une par une :
          // photo-fondue    : applique le fondu sur les bords (défini dans index.css)
          // absolute        : la photo se positionne par rapport au cadre de la section
          // bottom-0 left-0 : la photo est collée en bas à gauche, toujours au même endroit
          // select-none     : on ne peut pas sélectionner / faire glisser la photo par accident
          // MOBILE ET TABLETTE (moins de 1024 px) :
          // w-[min(100%,34rem)] : la photo prend la largeur de l'écran, sans dépasser 34 rem (≈ 544 px)
          // h-auto              : hauteur proportionnelle
          // left-1/2 -translate-x-1/2 : photo centrée horizontalement (position fixe, elle ne bouge pas)
          // opacity-80          : photo bien visible (avant : 40 %)
          // Le visage est dans la moitié basse de la photo : la section d'accueil garde un espace libre
          // en bas (pb-[min(70vw,24rem)] dans Hero.jsx) pour que le texte ne passe jamais dessus.
          // ORDINATEUR (1024 px et plus) : on revient à la position en bas à gauche
          // lg:left-0 lg:translate-x-0 : photo collée à gauche
          // lg:h-[min(154vh,96vw)] : hauteur FIXE = la plus petite valeur entre 154 % de la hauteur de l'écran
          //                   et 96 % de sa largeur. Sur grand écran c'est le 154vh qui s'applique ;
          //                   sur petit écran, le 96vw empêche la photo de recouvrir le texte.
          //                   Augmente 154 pour zoomer, diminue-le pour voir plus de mur au-dessus.
          // lg:w-auto           : la largeur s'adapte à la hauteur pour garder les bonnes proportions
          // lg:max-w-none       : la photo n'est pas limitée en largeur (le surplus est simplement coupé)
          // lg:opacity-85       : photo un peu plus présente sur ordinateur
          // dark:brightness-75 : assombrit un peu la photo en mode sombre pour qu'elle s'intègre
          // (SUPPRIMÉ : animate-respirer et origin-bottom-left, qui faisaient zoomer la photo en boucle)
          className="photo-fondue absolute bottom-0 left-1/2 h-auto w-[min(100%,34rem)] -translate-x-1/2 select-none opacity-80 lg:left-0 lg:h-[min(154vh,96vw)] lg:w-auto lg:max-w-none lg:translate-x-0 lg:opacity-85 dark:brightness-75"
          // draggable=false : empêche de tirer la photo avec la souris
          draggable={false}
        />
      )}
    </div>
  )
}

// On exporte le composant pour l'utiliser dans Hero.jsx
export default PhotoHero
