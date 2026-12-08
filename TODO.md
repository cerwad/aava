# Tâches d’amélioration restantes — Site A.A.V.A Barjols

Ce document recense les améliorations identifiées lors de l’audit initial qui **restent à implémenter**.
Les corrections de contenu/orthographe (section 2), le nouveau logo détouré (`images/logo-car.webp`, `images/logo-emblem.webp`, `images/logo-emblem-dark.webp`), les favicons (`images/favicon.png`, `images/apple-touch-icon.png`), la palette de couleurs contrastée WCAG AA dans `style.css`, ainsi que le **chantier 1 (Carrousel de la page d’accueil)** ont déjà été réalisés.

---

## ~~1. Carrousel de la page d’accueil (`index.html`, `style.css`, `script.js`)~~ — ✅ Terminé

- [x] **1.1** Panoramas remplacés dans `index.html` par 6 photos de jour au bon ratio (`primaquatre.jpg`, `citroen-c4.jpg`, `renault-bleue.jpg`, `citroen-bleue.jpg`, `traction.jpg`, `rosiere-groupe.jpg`) avec dimensions `width`/`height` explicites et légendes variées.
- [x] **1.2** `fetchpriority="high"` (sans `loading="lazy"`) sur la 1re diapositive (`class="slide on"` dès le chargement initial) et `loading="lazy"` sur les suivantes.
- [x] **1.3** Transition en fondu CSS Grid (`opacity` / `visibility`, désactivée sous `prefers-reduced-motion`), pause au survol et au focus clavier, bouton Pause/Lecture accessible (`aria-pressed`), support du *swipe* tactile, réinitialisation du minuteur sur `ArrowLeft`/`ArrowRight`, cibles tactiles `30×30 px` / `32×32 px` et mise en page mobile sans chevauchement entre légende et points.

---

## ~~2. Visionneuse photo (Lightbox) dans les galeries (`defile-elegance.html`, `mariage-rosiere.html`, `index.html`, `style.css`, `script.js`)~~ — ✅ Terminé

- [x] Inclure `<script src="script.js"></script>` avant `</body>` dans `defile-elegance.html` et `mariage-rosiere.html`.
- [x] Implémenter une lightbox légère en JavaScript vanilla avec un élément `<dialog>` natif pour le piégeage de focus et la fermeture via `Échap`.
- [x] Permettre d’ouvrir n’importe quelle image de `.gallery` (ainsi que la diapositive active du `.carousel` sur `index.html`) en plein écran avec :
  - L’image agrandie (`object-fit: contain`),
  - Sa `<figcaption>` affichée dessous,
  - Les boutons **Précédent**, **Suivant** et **Fermer** (+ navigation clavier `ArrowLeft`, `ArrowRight`, `Escape` et *swipe* tactile),
  - La fermeture au clic sur l’arrière-plan et la restauration du focus sur la vignette d’origine à la fermeture.
- [x] Ajouter un indicateur visuel discret au survol (`cursor: zoom-in`).

---

## ~~3. Navigation globale, pied de page et en-tête mobile~~ — ✅ Terminé

- [x] **3.1** Lien « Contact » (`#contact` sur `index.html`, `index.html#contact` sur les autres pages) ajouté dans `<nav aria-label="Navigation principale">` et `<footer>` enrichi avec les coordonnées cliquables (`aava.barjols@gmail.com`, `04 94 77 21 62`, `06 99 76 53 57`) et un lien vers `mentions-legales.html` (page créée).
- [x] **3.2** Menu mobile repliable accessible (`.nav-toggle` avec `aria-expanded` / `aria-controls` sous `@media (max-width: 640px)`, fermeture au clic sur un lien ou via `Échap`, et repli en `position: static` sans JS).

---

## ~~4. Enrichissement du contenu et de la mise en page~~ — ✅ Terminé

- [x] **4.1** Cartes « Nos activités » transformées en vignettes entièrement cliquables avec bandeaux de couleur distincts (rouge carmin, orange ambré, bleu azur), aperçus 16/10 (`images/traction.jpg`, `images/rosiere-voiture.jpg`, `images/primaquatre.jpg`) et effet au survol/focus dans `index.html` et `style.css`.
- [x] **4.2** Photo `images/peugeot-404.jpg` encapsulée dans un `<figure class="photo">` avec `<figcaption>` et `margin-top: 2rem`, et section **« Nous rejoindre »** ajoutée dans `qui-sommes-nous.html` avec lien vers `index.html#contact`.
- [x] **4.3** Espacement vertical (`.intro`, `padding-top: 1.5rem`) ajouté sur le texte d’introduction entre `.pagehead` et `.gallery` dans `mariage-rosiere.html`.
- [x] **4.4** Sigle **F.F.V.E** développé (*Fédération Française des Véhicules d’Époque*) dans `qui-sommes-nous.html` et `mentions-legales.html`, et balisé avec `<abbr>` + lien externe vers `https://www.ffve.org` (`target="_blank" rel="noopener"`) dans le pied de page de toutes les pages.

---

## 5. Accessibilité : Lien d’évitement (*Skip link*)

- **Fichiers** : toutes les pages HTML + `style.css`
- **Action** :
  - Ajouter `<a class="skip-link" href="#main">Aller au contenu principal</a>` immédiatement après `<body>` sur chaque page, et ajouter `id="main"` sur `<main>`.
  - Styliser `.skip-link` dans `style.css` pour qu’il soit masqué visuellement hors focus (`position: absolute; left: -9999px`) et affiché proprement en haut à gauche au `:focus` (`left: 1rem; top: 1rem; z-index: 50; background: var(--ink); color: var(--paper); padding: .5rem .9rem; border-radius: 4px`).

---

## ~~6. Performance et optimisation des images (`images/`, HTML)~~ — ✅ Terminé

- [x] Toutes les photos converties en **WebP** (qualité 81, largeur max `1600 px` pour les photos standards et `1800 px` pour les panoramas) et anciens `.jpg` supprimés (dossier `images/` réduit de ~6,5 Mo à ~4,7 Mo malgré l’ajout de deux nouvelles photos).
- [x] Attributs explicites `width` et `height` ajoutés sur **toutes** les balises `<img>` du site (`index.html`, `defile-elegance.html`, `mariage-rosiere.html`, `qui-sommes-nous.html`) pour éliminer les décalages de mise en page (*CLS*).
- [x] **Photos manquantes intégrées** : `images/primaquatre-nuit.webp` et `images/primaquatre-equipage.webp` ajoutées dans `defile-elegance.html` avec légendes et attributs `alt` descriptifs.

---

## ~~7. SEO, Open Graph & Mentions légales~~ — ✅ Terminé

- [x] **7.1 Balises Open Graph et URL canonique** : Ajoutées dans le `<head>` de toutes les pages (`og:type`, `og:locale`, `og:title`, `og:description`, `og:url`, `og:image`, `rel="canonical"`). **Note** : le domaine provisoire `https://aava.github.io/` (et `images/primaquatre.webp`) devra être ajusté une fois le nom de domaine définitif choisi.
- [x] **7.2 Mentions légales & crédits photo** : Page `mentions-legales.html` reliée depuis le pied de page de toutes les pages (association loi 1901, siège à Barjols, directeur de publication Alain Tornato, hébergement GitHub Pages, crédits photo A.A.V.A Barjols et **Pierre Vieuille**).

---

## ~~8. Pérennité des URLs & propreté du code~~ — ✅ Terminé

- [x] **`activites-2027.html` renommé en `activites.html`** : Titre « Activités 2027 » conservé dans `<title>`, `<h1>` et la navigation ; tous les liens de navigation et la carte dans `index.html` mis à jour.
- [x] **Formatage HTML** : `mariage-rosiere.html` et `activites.html` indentés proprement sur le modèle des autres pages.
- [x] **Nettoyage CSS** (`style.css`) : Règles inutilisées `.team` supprimées.
