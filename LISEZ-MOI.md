# Portfolio d'Arnaud (React + Tailwind CSS + Vite)

## Lancer le projet
```
npm install      # télécharge les outils (une seule fois)
npm run dev      # lance le site en local (http://localhost:5173)
```

## Modifier le contenu : dossier `src/data/`
Tu n'as PAS besoin de toucher aux composants pour changer ton contenu.

| Fichier           | Ce qu'il contient                                              |
|-------------------|----------------------------------------------------------------|
| `infos.js`        | nom, titre, présentation, disponibilité, e-mail, photo, CV     |
| `projets.js`      | tes projets en études de cas (problème, solution, liens, image)|
| `competences.js`  | les cartes de compétences                                      |
| `technologies.js` | logo et couleur de chaque technologie                          |
| `apropos.js`      | la section À propos (parcours, façon de travailler, langues)   |
| `experiences.js`  | ton parcours                                                   |
| `references.js`   | témoignages et certificats (section cachée tant que vide)      |
| `contacts.js`     | liens GitHub, LinkedIn, Gmail, Facebook, WhatsApp              |
| `navigation.js`   | liens du menu                                                  |

Les textes actuels sont des EXEMPLES : remplace-les par les tiens.

## Ce que cherche un recruteur : à compléter
1. **Projets** (`projets.js`) : pour chaque projet, ajoute une vraie capture d'écran (`image`, fichier dans `public/projets/`),
   le lien de la démo en ligne (`lienDemo`) et le dépôt GitHub (`lienCode`). Garde 3 à 6 projets, le meilleur en premier.
2. **CV** : remplace le fichier `public/cv.pdf` (un modèle « CV À REMPLACER ») par ton vrai CV en PDF, avec le même nom.
   Le bouton « Télécharger mon CV » le propose. Supprime le fichier et le bouton disparaît.
3. **Disponibilité** (`infos.js`) : précise ce que tu cherches (mission, emploi...). `''` pour masquer la pastille.
4. **À propos** (`apropos.js`) : remplace par ton vrai parcours et tes langues.
5. **Références** (`references.js`) : ton certificat est déjà là, complète l'organisme et l'année. Remplace le modèle de témoignage
   par un vrai, ou supprime-le. Cherche `[` avec Ctrl+F dans `src/data/` pour retrouver tout ce qui reste à remplir.
6. **E-mail et réseaux** : remplace `arnaud@exemple.com` (`infos.js`) et les adresses de `contacts.js`.

## Aperçu au partage (WhatsApp, LinkedIn...)
L'image est `public/og-image.png`. Après la mise en ligne, ouvre `index.html` et remplace `VOTRE-DOMAINE`
par l'adresse réelle de ton site (dans la ligne `og:image`).

## Ajouter ta photo
Place-la dans `public/` sous le nom `photo.jpg`. Réglages dans `src/components/ui/PhotoHero.jsx` :
zoom `md:h-[154%]`, transparence `md:opacity-85`. Les bords sont réglés dans `.photo-fondue` (`src/index.css`).

## Modifier les couleurs : `src/index.css`
Mode clair dans `:root`, mode sombre dans `.dark`. Change `--accent` et tout le site change de couleur.

## Structure
```
src/
├── App.jsx                  assemble les sections (l'ordre ici = l'ordre à l'écran)
├── main.jsx                 démarre React
├── index.css                thème, animations
├── data/                    ton contenu
├── hooks/                   useApparition (animation au défilement), useTheme (clair/sombre)
└── components/
    ├── layout/              Navbar, Footer
    ├── sections/            Hero, Projets, Competences, APropos, Experiences, References, Contact
    └── ui/                  Badge, BoutonCV, CarteProjet, IconeCanva, LogoTech, ModalTechnologies,
                             PhotoHero, Reveal, Section, TuileTech
```

## Mettre en ligne
```
npm run build    # crée le dossier dist/
```
Dépose le contenu de `dist/` sur Netlify, Vercel ou GitHub Pages.
