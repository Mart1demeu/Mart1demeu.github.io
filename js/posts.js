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
    slug: "dsa-egypte-quatre-scenarios-2026",
    date: "2026-12-05", lang: "fr", draft: false,
    type: { fr: "Note souveraine", en: "Sovereign note" },
    title: "Égypte : la dette publique à la sortie du programme FMI",
    summary: "Quatre scénarios recalés sur les données au 5 décembre 2026. La dette ne baisse plus cette année, le refinancement reste le risque principal, et la discipline budgétaire de l'après-FMI décidera de la trajectoire.",
    tags: ["Dette souveraine", "Égypte", "FMI", "Analyse de soutenabilité"],
    flag: "assets/flags/eg.svg",
    file: "posts/dsa-egypte-quatre-scenarios-2026.md"
  },
  {
    slug: "these-xrp-correspondent-banking",
    date: "2026-07", lang: "fr", draft: false,
    type: { fr: "Note d'investissement personnelle", en: "Personal investment note" },
    title: "XRP comme couche de settlement-collateral",
    summary: "Note d'investissement personnelle (2026) — Actif neutre de règlement et de collatéral inter-silos dans la nouvelle plomberie financière tokenisée.",
    tags: ["XRP", "Collatéral", "Tokenisation", "Triffin", "RLUSD"],
    file: "posts/these-xrp-correspondent-banking.md", disclaimer: true,
    home: false, // pas mis en avant sur l'accueil (reste visible sur blog.html)
    pdf: ""
  }
];
