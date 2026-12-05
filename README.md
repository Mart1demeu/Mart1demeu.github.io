# Portfolio de Martin — V1

Site statique (HTML/CSS/JS, sans build), bilingue FR/EN, prêt pour GitHub Pages.

## Modifier le contenu
Tout est dans **`js/content.js`** :
- Les textes entre `[[ ]]` sont des placeholders (encadrés en rose sur le site). Remplace-les par ton vrai contenu.
- Un texte peut être `"…"` (identique en FR/EN) ou `{ fr: "…", en: "…" }`.
- Photos : dépose-les dans `assets/` puis renseigne `photo: "assets/portrait.jpg"` ou `image: "assets/…"`.
- Thèse : dépose le PDF dans `assets/` et renseigne `paper: "assets/these-xrp.pdf"`.
- La barre « N éléments à compléter » disparaît d'elle-même quand il n'y a plus de placeholder.

## Prévisualiser en local
Ouvre `index.html` dans un navigateur (ou `python3 -m http.server` dans ce dossier).

## Mettre en ligne sur GitHub Pages
1. Crée un repo public nommé **`Mart1demeu.github.io`**.
2. Mets-y le contenu de ce dossier (index.html à la racine) et pousse sur `main`.
3. Settings → Pages → Source : *Deploy from a branch*, branche `main`, dossier `/ (root)`.
4. Le site sera à l'adresse `https://mart1demeu.github.io/` (vérifie l'URL exacte affichée dans Settings → Pages).

## Structure
```
index.html        squelette + SEO
css/style.css     design (couleurs en haut du fichier, variables --cobalt, --pink…)
js/content.js     TON CONTENU
js/main.js        rendu, langues, navigation
assets/           photos, PDF
```

## Mise à jour
Après une modification, augmente le numéro `?v=` des fichiers dans `index.html` pour que les visiteurs voient tout de suite la nouvelle version.
Sur le site en ligne, les éléments `[[...]]` non remplis sont masqués ; ajoute `?edit` à l'adresse pour les voir.

## Publier un article (onglet Blog)
1. Écris ton article en Markdown dans `posts/`, par ex. `posts/dollar-deux-horizons.md`
   (titres `##`, **gras**, listes, liens, citations `>`, tableaux). Version anglaise facultative :
   `posts/dollar-deux-horizons.en.md` (et alors `file: { fr: "posts/….md", en: "posts/….en.md" }`).
2. Ajoute une entrée en haut de la liste dans `js/posts.js` : slug, date, type, titre, résumé, tags, file, pdf.
3. Un PDF (ta thèse par ex.) se dépose dans `assets/docs/` et se renseigne dans `pdf`.
4. `draft: true` = brouillon, invisible en ligne (visible avec `?edit`). Passe à `false` pour publier.
5. Pousse sur GitHub : l'article apparaît sur `blog.html` et dans « Publications » sur l'accueil.
