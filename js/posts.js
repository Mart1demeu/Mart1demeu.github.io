/* =========================================================================
   ARTICLES DU BLOG — liste de tes publications.
   -------------------------------------------------------------------------
   Pour publier un article :
   1. Écris-le en Markdown dans le dossier /posts (ex. posts/mon-article.md).
      Version par langue possible : posts/x.fr.md et posts/x.en.md.
   2. Ajoute un bloc { ... } ci-dessous.
   3. draft: true => brouillon : visible seulement en aperçu (ou avec ?edit),
      PAS sur le site en ligne. Passe à false pour publier.
   Champs :
     slug    identifiant dans l'adresse : article.html?a=slug
     date    "AAAA-MM-JJ" ou "AAAA-MM" (mois seulement)
     lang    langue du texte ("fr" / "en") — un badge s'affiche dans l'autre langue
     title / summary : texte ou { fr: "…", en: "…" }
     type    ex. { fr: "Thèse", en: "Thesis" }
     file    "posts/x.md"  ou  { fr: "posts/x.fr.md", en: "posts/x.en.md" }
     pdf     (facultatif) "assets/docs/x.pdf" => bouton « Télécharger le PDF »
     tags    liste de mots-clés
   ========================================================================= */

const NOTE = { fr: "Note d'analyse", en: "Analysis note" };

window.POSTS = [
  {
    slug: "logique-generale-du-systeme-automne-2026",
    date: "2026-12-05", lang: "fr", draft: false,
    type: { fr: "Analyse (brouillon)", en: "Analysis (draft)" },
    title: "Un système sous contrainte : la logique commune à une vingtaine de fiches d'analyse",
    summary: "Premier brouillon d'analyse générale du système : dominance fiscale, choc énergétique, crédit privé et IA, maillon français, tokenisation. Toutes les sources citées.",
    tags: ["Dette souveraine", "Dominance fiscale", "Énergie", "IA"],
    file: "posts/logique-generale-du-systeme-automne-2026.md"
  },
  {
    slug: "these-xrp-correspondent-banking",
    date: "2026-07", lang: "fr", draft: false,
    type: { fr: "Thèse", en: "Thesis" },
    title: "XRP comme couche de settlement-collateral",
    summary: "Thèse d'investissement — Actif neutre de règlement et de collatéral inter-silos dans la nouvelle plomberie financière tokenisée.",
    tags: ["XRP", "Collatéral", "Tokenisation", "Triffin", "RLUSD"],
    file: "posts/these-xrp-correspondent-banking.md",
    pdf: ""
  }
];
