/* =========================================================================
   ARTICLES DU BLOG — liste de tes publications.
   -------------------------------------------------------------------------
   Pour publier un article :
   1. Écris-le en Markdown dans le dossier /posts (ex. posts/mon-article.md).
      Tu peux faire une version par langue : posts/mon-article.fr.md et
      posts/mon-article.en.md.
   2. Ajoute un bloc { ... } ci-dessous (le plus récent en premier).
   3. draft: true => visible seulement en aperçu (ou avec ?edit), pas en ligne.
   Champs :
     slug    identifiant dans l'adresse : article.html?a=slug
     date    "AAAA-MM-JJ"
     title / summary : texte ou { fr: "…", en: "…" }
     type    ex. { fr: "Thèse", en: "Thesis" }, "Article", "Note"…
     file    "posts/x.md"  ou  { fr: "posts/x.fr.md", en: "posts/x.en.md" }
     pdf     (facultatif) "assets/docs/x.pdf" => bouton « Télécharger le PDF »
     tags    liste de mots-clés
   ========================================================================= */

window.POSTS = [
  {
    slug: "these-xrp-correspondent-banking",
    date: "2026-12-05",
    draft: true, // passe à false quand la thèse est prête à être publiée
    type: { fr: "Thèse", en: "Thesis" },
    title: { fr: "[[Titre exact de la thèse]]", en: "[[Exact thesis title]]" },
    summary: {
      fr: "Thèse sur le XRP et le correspondent banking. [[Résumé en deux phrases]]",
      en: "Thesis on XRP and correspondent banking. [[Two-sentence summary]]"
    },
    tags: ["XRP", "Correspondent banking"],
    file: "posts/these-xrp-correspondent-banking.md",
    pdf: "" // ex. "assets/docs/these-xrp.pdf"
  }
];
