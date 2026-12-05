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
    title: "Égypte : la guerre n'a pas coulé la dette, l'après-FMI pourrait s'en charger",
    summary: "Le Caire a mieux absorbé le choc de la mer Rouge que prévu. Le vrai test commence le 15 décembre, quand le FMI s'en va et que la discipline budgétaire ne dépend plus que de lui.",
    tags: ["Dette souveraine", "Égypte", "FMI", "Analyse de soutenabilité"],
    flag: "assets/flags/eg.svg",
    file: "posts/dsa-egypte-quatre-scenarios-2026.md"
  },
  {
    slug: "these-xrp-correspondent-banking",
    date: "2026-12-05", lang: "fr", draft: false,
    type: { fr: "Note d'investissement personnelle", en: "Personal investment note" },
    title: "XRP, ou le pari d'un collatéral qui n'est la dette de personne",
    summary: "La tokenisation accélère la finance mais supprime ses amortisseurs, et les rails numériques se multiplient sans se parler. Un actif neutre pourrait les relier. XRP a le profil du poste ; il n'a pas encore le contrat.",
    tags: ["XRP", "Collatéral", "Tokenisation", "Triffin", "RLUSD"],
    file: "posts/these-xrp-correspondent-banking.md", disclaimer: true,
    home: false, // pas mis en avant sur l'accueil (reste visible sur blog.html)
    pdf: ""
  }
];
