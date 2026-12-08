# Tâches d’amélioration restantes — Site A.A.V.A Barjols

Ce document recense les améliorations identifiées lors de l’audit initial qui **restent à implémenter**.
Les corrections de contenu/orthographe (section 2), le nouveau logo détouré (`images/logo-car.webp`, `images/logo-emblem.webp`, `images/logo-emblem-dark.webp`), les favicons (`images/favicon.png`, `images/apple-touch-icon.png`) et la palette de couleurs contrastée WCAG AA dans `style.css` ont déjà été réalisés.

---

## 1. Carrousel de la page d’accueil (`index.html`, `style.css`, `script.js`)

### 1.1 Remplacer les panoramas par des photos au bon ratio
- **Problème** : Les 3 images `images/panorama-1.jpg`, `images/panorama-2.jpg` et `images/panorama-3.jpg` mesurent `1800×396 px` (ratio `4.55:1`). Dans `.slide img` (`height: clamp(300px, 62vh, 640px); object-fit: cover;` dans `style.css`), elles sont agrandies verticalement (rendu flou) et recadrées de 50 à 70 % en largeur, tout en répétant la même légende 3 fois.
- **Action** :
  - Retirer ces 3 panoramas du carrousel de `index.html` (les conserver uniquement dans `defile-elegance.html` où `.wide` les affiche sans recadrage).
  - Utiliser à la place des photos au ratio `3:2` ou `4:3` déjà présentes dans `images/` : `primaquatre.jpg`, `renault-bleue.jpg`, `traction.jpg`, `citroen-c4.jpg`, `jaguar-nuit.jpg`, `rosiere-groupe.jpg`, chacune avec une `<figcaption>` distincte et descriptive.

### 1.2 Corriger le chargement prioritaire (LCP)
- **Problème** : Dans `index.html`, la 1re diapositive a `loading="lazy"` alors que la 2e (cachée au chargement) ne l’a pas.
- **Action** : Retirer `loading="lazy"` sur la 1re image du carrousel et y ajouter `fetchpriority="high"`. Ajouter `loading="lazy"` sur toutes les diapositives suivantes.

### 1.3 Améliorer l’UX, les transitions et l’accessibilité du carrousel
- **Fichiers** : `style.css`, `script.js`
- **Actions** :
  - Remplacer l’affichage brutal `display: none` / `display: block` sur `.slide` par une transition douce en opacité (ex. `position: relative` / `position: absolute; inset: 0; opacity: 0; transition: opacity .45s ease; pointer-events: none` et `.slide.on { position: relative; opacity: 1; pointer-events: auto }`), désactivée sous `@media (prefers-reduced-motion: reduce)`.
  - Mettre le défilement automatique en pause au survol (`mouseenter` / `mouseleave`) et au focus clavier (`focusin` / `focusout`).
  - Ajouter un bouton Pause / Lecture accessible dans `.carousel` (avec `aria-label` dynamique et icône/texte clair) pour permettre à l’utilisateur d’arrêter le défilement.
  - Ajouter le support du glissement tactile (*swipe* horizontal via `touchstart` / `touchend`) pour mobile.
  - Appeler `reset()` lors de la navigation au clavier (`ArrowLeft` / `ArrowRight`) dans `script.js`.
  - **Mobile & cibles tactiles** : Éviter le chevauchement entre `figcaption` et `.dots` sur petits écrans (décaler `figcaption` ou placer `.dots` au-dessus / sous la légende), et agrandir la zone cliquable des `.dots button` à au moins `24×24 px` (ou `32×32 px` avec un point visuel interne via `::after` ou une bordure transparente).

---

## 2. Visionneuse photo (Lightbox) dans les galeries (`defile-elegance.html`, `mariage-rosiere.html`, `style.css`, `script.js`)

- **Contexte** : Les galeries contiennent des photos détaillées et de grands panoramas (`panorama-1.jpg`, `panorama-2.jpg`, `panorama-3.jpg`, `rosiere-groupe.jpg`) qu’on ne peut pas agrandir actuellement. De plus, `defile-elegance.html` et `mariage-rosiere.html` ne chargent pas encore `script.js`.
- **Actions** :
  - Inclure `<script src="script.js"></script>` avant `</body>` dans `defile-elegance.html` et `mariage-rosiere.html`.
  - Implémenter une lightbox légère en JavaScript vanilla (de préférence avec un élément `<dialog>` natif pour le piégeage de focus et la fermeture via `Échap`).
  - Permettre d’ouvrir n’importe quelle image de `.gallery` en plein écran avec :
    - L’image agrandie (`object-fit: contain`),
    - Sa `<figcaption>` affichée dessous,
    - Les boutons **Précédent**, **Suivant** et **Fermer** (+ navigation clavier `ArrowLeft`, `ArrowRight`, `Escape`),
    - La fermeture au clic sur l’arrière-plan et la restauration du focus sur la vignette d’origine à la fermeture.
  - Ajouter un indicateur visuel discret au survol (`cursor: zoom-in`).

---

## 3. Navigation globale, pied de page et en-tête mobile

### 3.1 Lien « Contact » dans la navigation et pied de page enrichi
- **Fichiers** : `index.html`, `defile-elegance.html`, `mariage-rosiere.html`, `qui-sommes-nous.html`, `activites-2027.html` (ou `activites.html`), `style.css`
- **Actions** :
  - Ajouter `<li><a href="index.html#contact">Contact</a></li>` (ou `#contact` sur `index.html`) dans `<nav aria-label="Navigation principale">` sur les 5 pages pour que les coordonnées soient accessibles depuis n’importe quelle page.
  - Enrichir le `<footer>` sur toutes les pages pour y inclure les coordonnées cliquables (`aava.barjols@gmail.com`, `04 94 77 21 62`, `06 99 76 53 57`) et un lien vers les mentions légales.

### 3.2 En-tête mobile moins encombrant (`style.css`)
- **Problème** : `<header class="site">` est en `position: sticky; top: 0` avec `flex-wrap: wrap`. Sur petit écran (`< 640px`), le logo + les liens passés sur plusieurs lignes occupent une grande partie de la hauteur visible pendant le défilement.
- **Action** : Sous `@media (max-width: 640px)`, soit repasser `header.site` en `position: static`, soit ajouter un menu repliable (« Menu ») accessible avec `aria-expanded`.

---

## 4. Enrichissement du contenu et de la mise en page

### 4.1 Vignettes sur les cartes « Nos activités » (`index.html`, `style.css`)
- Ajouter une image d’aperçu (`aspect-ratio: 16/10; object-fit: cover; border-radius: 4px`) en haut de chacune des 3 `<article class="card">` dans `index.html` :
  - *Défilé d’élégance* : `images/traction.jpg`
  - *Mariage de la Rosière* : `images/rosiere-voiture.jpg`
  - *Sorties 2027* : `images/primaquatre.jpg`

### 4.2 Page « Qui sommes-nous ? » (`qui-sommes-nous.html`, `style.css`)
- Encapsuler `<img src="images/peugeot-404.jpg" ...>` dans un `<figure>` avec une `<figcaption>` et une marge supérieure suffisante (`margin-top: 2rem`) pour le séparer de la liste `.stats`.
- Ajouter une section **« Nous rejoindre »** expliquant comment adhérer à l’amicale (esprit d’entraide, véhicules éligibles, prise de contact via `index.html#contact`).

### 4.3 Espacement dans `mariage-rosiere.html`
- Ajouter un espacement vertical (`padding-top: 1.5rem` ou classe `.intro`) sur le bloc `<div class="wrap narrow"><p>Cette tradition est maintenue avec des voitures anciennes et des costumes d’époque.</p></div>` situé entre `.pagehead` et `.gallery`.

### 4.4 Développer et lier la F.F.V.E
- Développer le sigle **F.F.V.E** (*Fédération Française des Véhicules d’Époque*) au moins dans `qui-sommes-nous.html` et/ou dans le pied de page, avec `<abbr title="Fédération Française des Véhicules d’Époque">F.F.V.E</abbr>` et un lien externe vers `https://www.ffve.org` (`target="_blank" rel="noopener"`).

---

## 5. Accessibilité : Lien d’évitement (*Skip link*)

- **Fichiers** : toutes les pages HTML + `style.css`
- **Action** :
  - Ajouter `<a class="skip-link" href="#main">Aller au contenu principal</a>` immédiatement après `<body>` sur chaque page, et ajouter `id="main"` sur `<main>`.
  - Styliser `.skip-link` dans `style.css` pour qu’il soit masqué visuellement hors focus (`position: absolute; left: -9999px`) et affiché proprement en haut à gauche au `:focus` (`left: 1rem; top: 1rem; z-index: 50; background: var(--ink); color: var(--paper); padding: .5rem .9rem; border-radius: 4px`).

---

## 6. Performance et optimisation des images (`images/`, HTML)

- **Poids actuel** : Le dossier `images/` pèse ~6,4 Mo (plusieurs JPEG entre 350 Ko et 560 Ko).
- **Actions** :
  - Compresser et/ou convertir les photos en **WebP** (qualité ~80–82, largeur max `1600 px` pour les photos standards et `1800 px` pour les panoramas) — en conservant si besoin un fallback ou en passant directement en `.webp` (supporté par tous les navigateurs modernes).
  - Ajouter les attributs explicites `width` et `height` sur **toutes** les balises `<img>` du site (carrousel, cartes, galeries, Peugeot 404) pour éliminer les décalages de mise en page (*Cumulative Layout Shift / CLS*).
  - **Fichiers image inutilisés** : `images/primaquatre-nuit.jpg` et `images/primaquatre-equipage.jpg` ont été renommés mais ne sont liés nulle part pour l’instant. Confirmer avec le propriétaire s’il faut les intégrer dans `defile-elegance.html` ou les supprimer du dépôt.

---

## 7. SEO, Open Graph & Mentions légales

### 7.1 Balises Open Graph et URL canonique
- **Fichiers** : toutes les pages HTML
- **Action** : Ajouter dans le `<head>` de chaque page :
  - `<meta property="og:type" content="website">`
  - `<meta property="og:locale" content="fr_FR">`
  - `<meta property="og:title" content="...">`
  - `<meta property="og:description" content="...">`
  - `<meta property="og:image" content="https://aava.github.io/images/primaquatre.jpg">` (à ajuster selon le domaine réel)
  - `<link rel="canonical" href="...">`

### 7.2 Mentions légales & crédits photo
- En France, le site d’une association loi 1901 doit afficher des **mentions légales** (nom de l’association, commune du siège, nom du directeur de publication / président Alain Tornato, coordonnées de l’hébergeur — ex. GitHub Pages). Créer soit une page dédiée `mentions-legales.html`, soit une section dédiée reliée depuis le footer.
- Créditer le photographe **Pierre Vieuille** (dont la signature apparaît sur plusieurs photos de la galerie, ex. `citroen-c4.jpg`, `panorama-1.jpg`) dans les légendes ou les mentions légales.

---

## 8. Pérennité des URLs & propreté du code

- **Renommer `activites-2027.html` en `activites.html`** : Évite de casser les liens et le référencement à chaque changement d’année (garder « Activités 2027 » dans le `<h1>` et le `<title>`). Mettre à jour tous les liens de navigation et le lien de la carte dans `index.html` (et laisser éventuellement une redirection `<meta http-equiv="refresh">` si `activites-2027.html` est déjà partagé).
- **Formatage HTML** : Indenter proprement `mariage-rosiere.html` et `activites-2027.html` (actuellement sur 11 lignes minifiées) pour homogénéiser la maintenance avec `index.html`, `defile-elegance.html` et `qui-sommes-nous.html`.
- **Nettoyage CSS** (`style.css`) : Supprimer les règles inutilisées `.team` (lignes 47 et 51).
