/* =========================================================================
   CONTENU DU SITE — c'est le SEUL fichier à modifier pour mettre à jour le site.
   -------------------------------------------------------------------------
   • Sources : CV « Martin Demeulenaere CV général X-HEC » et dossier
     « Martin_Demeulenaere_Dossier_Site_Perso » (déc. 2026). Les éléments
     marqués [NE PAS PUBLIER] dans le dossier ont été volontairement exclus.
   • Tout texte écrit entre [[ et ]] est un PLACEHOLDER : il s'affiche sur le
     site surligné en jaune. Remplace-le (et enlève les crochets).
   • BILINGUE : un texte peut être une chaîne (identique en FR et EN)
     ou un objet { fr: "…", en: "…" }. Le bouton FR/EN du menu bascule.
   • Pour ajouter un projet / une expérience : copie un bloc { ... } existant.
   • Images : dépose-les dans /assets et indique le chemin, ex. "assets/moi.jpg".
   • Logos : assets/logos/…  — logo: "chemin" ou logo: ["logo1", "logo2"].
   ========================================================================= */

window.SITE = {
  meta: {
    title: "Martin Demeulenaere — Finance, States & AI",
    defaultLang: "fr", // "fr" ou "en" : langue affichée à la première visite
    // = l'accroche (person.tagline) ; reprise telle quelle dans <meta name="description"> et og:description de index.html
    description: {
      fr: "Étudiant X-HEC en data science, futur stagiaire en conseil souverain chez Rothschild & Co, je m'intéresse à ce qui se passe quand un État change les règles du jeu.",
      en: "X-HEC data science student and incoming Sovereign Advisory intern at Rothschild & Co. I am interested in what happens when a State changes the rules of the game."
    },
    url: "https://mart1demeu.github.io/"
  },

  person: {
    firstName: "Martin",
    lastName: "Demeulenaere",
    tagline: {
      fr: "Étudiant X-HEC en data science, futur stagiaire en conseil souverain chez Rothschild & Co, je m'intéresse à ce qui se passe quand un État change les règles du jeu.",
      en: "X-HEC data science student and incoming Sovereign Advisory intern at Rothschild & Co. I am interested in what happens when a State changes the rules of the game."
    },
    location: "Paris, France",
    photo: "assets/portrait.jpg", // format portrait 4:5 conseillé
    interests: [
      { en: "Sovereign debt", fr: "Dette souveraine" },
      { en: "Energy & geopolitics", fr: "Énergie et géopolitique" },
      { en: "AI & data", fr: "IA et data" }
    ],
    links: {
      email: "martin.demeulenaere@hec.edu",
      linkedin: "https://www.linkedin.com/in/martin-demeulenaere-9914b5224/",
      github: "https://github.com/Mart1demeu",
      cv: "assets/docs/cv-martin-demeulenaere.pdf" // version publique : sans adresse, téléphone ni noms de clients
    }
  },

  /* Section "Currently" — à mettre à jour régulièrement */
  currently: {
    updated: { en: "December 2026", fr: "décembre 2026" },
    items: [
      { label: { en: "Working on", fr: "Je travaille sur" },
        text: { en: "The AI & data stack of Orso Partners, a new Paris mid-cap private equity fund.",
                fr: "La pile IA et data d'Orso Partners, un nouveau fonds de private equity mid-cap parisien." } },
      { label: { en: "Studying", fr: "J'étudie" },
        text: { en: "First year of the X-HEC MSc in Data Science & AI.",
                fr: "En M1 du MSc X-HEC Data Science & AI." } },
      { label: { en: "Next", fr: "Prochaine étape" },
        text: { en: "Sovereign Advisory internship at Rothschild & Co, Paris, in 2027.",
                fr: "Stage en Sovereign Advisory chez Rothschild & Co, à Paris, en 2027." } }
    ]
  },

  about: {
    lead: {
      fr: "Né à Caracas, j'ai grandi entre la France, le Canada et la Russie.",
      en: "Born in Caracas, I grew up between France, Canada and Russia."
    },
    paragraphs: [
      {
        fr: "Après une prépa B/L à Henri-IV, HEC et une licence de mathématiques, je suis en MSc Data Science & AI à l'X et à HEC. J'ai travaillé sur le risque d'entreprise chez Accuracy à New Delhi, sur le risque de projet en financement d'énergie chez SG CIB, sur l'évaluation du raisonnement financier des modèles de Mistral AI, et j'ai bâti la pile IA d'un fonds de private equity. En 2027, je rejoins l'équipe Sovereign Advisory de Rothschild & Co.",
        en: "After a B/L preparatory class at Henri-IV, HEC and a degree in mathematics, I am now in the X-HEC MSc in Data Science & AI. I have worked on corporate risk at Accuracy in New Delhi, on project risk in energy finance at SG CIB, on evaluating the financial reasoning of Mistral AI's models, and I built the AI stack of a private equity fund. In 2027, I join the Sovereign Advisory team at Rothschild & Co."
      },
      {
        fr: "Mon intérêt pour la dette des États ne vient pas d'un cours. Il vient d'une nationalisation au Venezuela racontée en famille, d'une nuit de décembre 2014 à Moscou où le taux directeur est passé de 10,5 à 17 %, et de transactions où j'ai vu que, dans un pays émergent, le plafond d'un projet est presque toujours l'État.",
        en: "My interest in sovereign debt did not come from a course. It came from a nationalisation in Venezuela told in my family, from a December 2014 night in Moscow when the key rate jumped from 10.5% to 17%, and from deals where I saw that, in an emerging market, the ceiling of a project is almost always the State."
      }
    ],
    /* Le fil rouge : trois niveaux de risque */
    steps: [
      { when: "Accuracy · 2025", title: { fr: "Risque d'entreprise", en: "Corporate risk" },
        text: { fr: "Dans un modèle d'acquisition sur les biocarburants, le prix et la demande dépendaient de décisions publiques.", en: "In a biofuels acquisition model, price and demand depended on public policy decisions." } },
      { when: "SG CIB · 2026", title: { fr: "Risque de projet", en: "Project risk" },
        text: { fr: "Un contrat d'achat d'électricité n'est bancable que parce que l'État le garantit.", en: "A power purchase agreement is bankable only because the State guarantees it." } },
      { when: "Rothschild & Co · 2027", title: { fr: "Risque souverain", en: "Sovereign risk" },
        text: { fr: "Passer du côté de celui qui conseille l'État : financement, notation, restructuration.", en: "Moving to the side that advises the State: financing, ratings, restructuring." } }
    ],
    facts: [
      { k: { en: "Based in", fr: "Basé à" }, v: "Paris" },
      { k: { en: "Studying", fr: "Études" }, v: "HEC Paris · X-HEC Data Science & AI" },
      { k: { en: "Speaks", fr: "Langues" }, v: { en: "French, English, Russian, Spanish", fr: "Français, anglais, russe, espagnol" } },
      { k: { en: "Graduating", fr: "Diplômé en" }, v: "2028" }
    ]
  },

  /* Projets : featured: true => grande carte en tête. */
  projects: [
    {
      title: { en: "AI stack for a private equity fund", fr: "La pile IA d'un fonds de private equity" },
      year: "2026–27",
      category: { en: "AI engineering", fr: "Ingénierie IA" },
      context: "Orso Partners · Freelance",
      summary: {
        en: "Building, alone and with the partners, the tech and AI function of a newly launched Paris mid-cap fund.",
        fr: "Construire seul, avec les associés, la fonction tech et IA d'un fonds mid-cap parisien tout juste lancé."
      },
      problem: {
        en: "The bottleneck was not finding targets, but the same company being reviewed three times by three people with no memory of the first two. Hence the principle: memory before intelligence.",
        fr: "Le goulot d'étranglement n'était pas de trouver des cibles, mais qu'une même société soit examinée trois fois par trois personnes sans mémoire des deux premières. D'où le principe : la mémoire avant l'intelligence."
      },
      role: { en: "Founding GenAI Engineer", fr: "Founding GenAI Engineer" },
      results: {
        en: "1,500+ historical and 140 live deals moved from Excel to an open-source CRM, synced with Outlook and queryable in natural language through Claude (MCP). Teaser pipeline: LLM extraction, fuzzy de-duplication, company data enrichment. Chose not to build a target-scoring model: without a track record, there is no ground truth.",
        fr: "1 500+ deals historiques et 140 deals actifs passés d'Excel à un CRM open source, synchronisé avec Outlook et interrogeable en langage naturel via Claude (MCP). Pipeline de teasers : extraction par LLM, dédoublonnage approximatif, enrichissement des fiches sociétés. Choix de ne pas construire de scoring des cibles : sans historique, pas de vérité terrain."
      },
      tech: ["Twenty CRM", "MCP", "Claude", "Mistral", "n8n", "rapidfuzz", "Azure"],
      repo: "", demo: "", image: ""
    },
    {
      title: { en: "Financial reasoning cases for Mistral AI", fr: "Cas de raisonnement financier pour Mistral AI" },
      year: "2026",
      category: { en: "AI engineering", fr: "Ingénierie IA" },
      context: "HEC Junior Conseil × Mistral AI",
      summary: {
        en: "Two missions (Zephyr, then ValsAI) building investment-banking-grade cases to train and evaluate Mistral's models.",
        fr: "Deux missions (Zephyr, puis ValsAI) pour construire des cas au standard banque d'affaires afin d'entraîner et d'évaluer les modèles de Mistral."
      },
      problem: {
        en: "Target known LLM failure modes in financial reasoning: DCF, LBO, M&A valuation, FP&A, quality of earnings.",
        fr: "Cibler les points faibles connus des LLM en raisonnement financier : DCF, LBO, valorisation M&A, FP&A, qualité des résultats."
      },
      role: "AI Engineer",
      results: {
        en: "Zephyr: 50+ cases, each with a prompt, a golden answer, an Excel model and a JSON rubric (atomic criteria, dealbreakers). ValsAI: 125 cases (250 prompts) across 9 categories and 3 difficulty levels. Lesson: one error in a golden answer corrupts every evaluation downstream.",
        fr: "Zephyr : 50+ cas, chacun avec prompt, réponse de référence, modèle Excel et grille d'évaluation JSON (critères atomiques, critères éliminatoires). ValsAI : 125 cas (250 prompts), 9 catégories, 3 niveaux de difficulté. Leçon : une erreur dans une réponse de référence corrompt toutes les évaluations en aval."
      },
      tech: ["LLM evaluation", "Python", "openpyxl", "PDF extraction", "DCF", "LBO"],
      repo: "", demo: "", image: ""
    },
    {
      title: { en: "Red team exercise for the DGA", fr: "Exercice de red team pour la DGA" },
      year: "2026",
      category: { en: "Competitions", fr: "Compétitions" },
      context: "HEC Defense & Space Academy × DGA",
      summary: {
        en: "Modelling how a hostile actor could grow a small capital and use it to fund a disinformation campaign against France.",
        fr: "Modéliser comment un acteur hostile pourrait faire fructifier un petit capital pour financer une campagne de désinformation contre la France."
      },
      problem: "",
      role: { en: "Team member", fr: "Membre de l'équipe" },
      results: {
        en: "Simulation with fictitious money: €10,000 grown to €152,000. Ranked 1st of 7 teams and selected to present to the DGA's strategic foresight unit. [[Présentation effectuée ou seulement sélection ?]]",
        fr: "Simulation en argent fictif : 10 000 € portés à 152 000 €. 1re équipe sur 7, sélectionnée pour présenter à la cellule d'anticipation stratégique de la DGA. [[Présentation effectuée ou seulement sélection ?]]"
      },
      tech: ["Options", "Disinformation", "Red teaming"],
      repo: "", demo: "", image: ""
    },
    {
      title: "Hackathon Artefact « Adopt AI »",
      year: "2026",
      category: { en: "Competitions", fr: "Compétitions" },
      context: { en: "With ENSAE and Sciences Po students", fr: "Avec des étudiants de l'ENSAE et de Sciences Po" },
      summary: {
        en: "Disinformation and democratic sovereignty: giving citizens the cognitive tools to resist manipulation (inoculation, prebunking).",
        fr: "Désinformation et souveraineté démocratique : donner aux citoyens les outils cognitifs pour résister à la manipulation (inoculation, prebunking)."
      },
      problem: "", role: "",
      results: "[[Issue du hackathon]]",
      tech: ["AI", "Disinformation"],
      repo: "", demo: "", image: ""
    },
    {
      title: "HEC Tech Nexus",
      year: "[[Années]]",
      category: { en: "Community", fr: "Associatif" },
      context: { en: "President", fr: "Président" },
      summary: {
        en: "Leading 40+ members building AI & ML-driven tools for the HEC campus.",
        fr: "Je dirige plus de 40 membres qui construisent des outils d'IA et de ML pour le campus d'HEC."
      },
      problem: "", role: "",
      results: "[[Un outil livré / un résultat concret]]",
      tech: ["AI", "ML"],
      repo: "", demo: "", image: ""
    },
    {
      // Note d'investissement personnelle (ex-« thèse ») — texte complet sur la page article.html?a=these-xrp-correspondent-banking
      title: "XRP comme couche de settlement-collateral",
      year: "2026",
      category: { en: "Research", fr: "Recherche" },
      context: { en: "Personal investment note (2026)", fr: "Note d'investissement personnelle (2026)" },
      summary: "Note d'investissement personnelle — Actif neutre de règlement et de collatéral inter-silos dans la nouvelle plomberie financière tokenisée.",
      problem: "",
      role: { en: "Author", fr: "Auteur" },
      results: "",
      tech: ["XRP", "Collatéral", "Tokenisation", "Triffin", "RLUSD"],
      post: "these-xrp-correspondent-banking", // => bouton « Lire la thèse »
      paper: "",  // ex. "assets/docs/these-xrp.pdf"
      repo: "", demo: "", image: ""
    }
  ],

  experience: [
    {
      org: "Rothschild & Co",
      logo: "assets/logos/rothschild.png",
      role: { en: "Intern, Sovereign Advisory", fr: "Stagiaire, Sovereign Advisory" },
      dates: "2027",
      location: "Paris",
      type: { en: "Upcoming", fr: "À venir" },
      missions: [{ en: "Advising governments and state-owned entities on financing, restructuring and economic policy.", fr: "Conseil aux États et entreprises publiques : financement, restructuration, conseil de politique économique." }],
      skills: [], highlight: ""
    },
    {
      org: "Orso Partners",
      logo: "assets/logos/orso-partners.png",
      role: "Founding GenAI Engineer",
      dates: { en: "Sep 2026 – Feb 2027", fr: "sept. 2026 – févr. 2027" },
      location: "Paris",
      type: "Freelance",
      missions: [
        { en: "Building the tech and AI function of a newly launched mid-cap PE fund from scratch, directly with the partners.", fr: "Construction de zéro de la fonction tech et IA d'un nouveau fonds de PE mid-cap, directement avec les associés." },
        { en: "Azure-hosted internal portal: dealflow, LP fundraising, “Ask Orso” chat, multi-agent orchestration.", fr: "Portail interne hébergé sur Azure : dealflow, levée LP, chat « Ask Orso », orchestration multi-agents." },
        { en: "LLM pipelines extracting data from 500+ teasers and IMs.", fr: "Pipelines LLM extrayant les données de 500+ teasers et IMs." }
      ],
      skills: ["MCP", "Azure", "n8n", "LLM pipelines"],
      highlight: { en: "Migrated 1,500+ historical and 140 live deals to a CRM connected to Claude; drafted the fund's AI governance policy, signed by the partners.", fr: "Migration de 1 500+ deals historiques et 140 deals actifs vers un CRM connecté à Claude ; rédaction de la politique de gouvernance IA du fonds, signée par les associés." }
    },
    {
      org: "HEC Junior Conseil × Mistral AI",
      logo: ["assets/logos/mistral-ai.png", "assets/logos/hec-junior-conseil.png"],
      role: "AI Engineer",
      dates: { en: "May 2026 – Aug 2026", fr: "mai 2026 – août 2026" },
      location: "Paris",
      type: { en: "Zephyr and ValsAI missions", fr: "Missions Zephyr et ValsAI" },
      missions: [
        { en: "Built 50+ investment-banking-grade financial reasoning cases (DCF, LBO, M&A, FP&A) from real SEC filings and earnings reports, with golden answers and atomic evaluation rubrics.", fr: "Création de 50+ cas de raisonnement financier au standard banque d'affaires (DCF, LBO, M&A, FP&A) à partir de documents SEC et de résultats réels, avec réponses de référence et grilles d'évaluation atomiques." },
        { en: "Then 125 cases (250 prompts) across 9 categories and 3 difficulty levels, and annotation of financial documents.", fr: "Puis 125 cas (250 prompts) en 9 catégories et 3 niveaux de difficulté, et annotation de documents financiers." }
      ],
      skills: ["LLM evaluation", "Financial modelling", "Python"],
      highlight: ""
    },
    {
      org: "Société Générale CIB",
      logo: "assets/logos/societe-generale.png",
      role: { en: "Project Finance Analyst · ECA Financing", fr: "Analyste Project Finance · Financements ECA" },
      dates: { en: "Jan 2026 – Jul 2026", fr: "janv. 2026 – juil. 2026" },
      location: "Paris",
      type: "Development & Structured Export Finance",
      missions: [
        { en: "Built and stress-tested project finance models for €50m–€2bn energy and infrastructure deals (offshore wind, CCPP, interconnectors, SMR) in Europe and emerging markets: DSCR-based debt sizing, sculpting, tariff and availability sensitivities.", fr: "Construction et stress-tests de modèles de project finance pour des deals énergie et infrastructure de 50 M€ à 2 Md€ (éolien offshore, CCPP, interconnexions, SMR) en Europe et marchés émergents : dimensionnement de dette par DSCR, sculpting, sensibilités tarif et disponibilité." },
        { en: "Contributed to credit papers presented to committee.", fr: "Contribution à des notes de crédit présentées en comité." }
      ],
      skills: ["CFADS / DSCR / LLCR", "Export credit (ECA)", "Excel"],
      highlight: { en: "Prepared financing discussions with export credit agencies and Japanese banks for a ~1 GW wind project in Central Asia.", fr: "Préparation des discussions de financement avec des agences de crédit export et des banques japonaises pour un projet éolien d'environ 1 GW en Asie centrale." }
    },
    {
      org: "Accuracy",
      logo: "assets/logos/accuracy.png",
      role: { en: "Financial Advisory Analyst", fr: "Analyste Financial Advisory" },
      dates: { en: "Aug 2025 – Dec 2025", fr: "août 2025 – déc. 2025" },
      location: { en: "New Delhi, India", fr: "New Delhi, Inde" },
      type: { en: "Due diligence, restructuring & disputes", fr: "Due diligence, restructuring et contentieux" },
      missions: [
        { en: "Quantified damages in a post-transaction dispute delayed by about ten years: rebuilt the chronology and cash flows from a fragmented English/Hindi data room, and spotted inconsistent reference dates that directly changed the damages.", fr: "Chiffrage du préjudice dans un litige post-transaction retardé d'environ dix ans : reconstitution de la chronologie et des flux à partir d'une data room fragmentée en anglais et hindi, et repérage de dates de référence incohérentes qui changeaient directement le montant." },
        { en: "Valuation models (DCF, LBO) for cross-border deals above €500m; market study on waste-to-energy and advanced biofuels for an Indian specialty-chemicals leader.", fr: "Modèles de valorisation (DCF, LBO) pour des opérations transfrontalières de plus de 500 M€ ; étude du marché waste-to-energy et biocarburants avancés pour un leader indien de la chimie de spécialité." }
      ],
      skills: ["Valuation", "Damages quantification", "Due diligence"],
      highlight: ""
    },
    {
      hidden: true, // masqué en ligne tant que ville / équipe / missions ne sont pas renseignées (visible avec ?edit)
      org: "Forvis Mazars",
      logo: "assets/logos/forvis-mazars.png",
      role: { en: "Summer intern", fr: "Stagiaire (stage d'été)" },
      dates: { en: "Summer 2024 · 2 months", fr: "été 2024 · 2 mois" },
      location: "[[Ville]]",
      type: "[[Équipe / métier]]",
      missions: ["[[Mission principale]]"],
      skills: [], highlight: ""
    }
  ],

  education: [
    {
      school: "École polytechnique × HEC Paris",
      logo: ["assets/logos/polytechnique.png", "assets/logos/hec-paris.png"],
      degree: { en: "X-HEC MSc", fr: "MSc X-HEC" },
      field: "Data Science & AI",
      dates: "2026 – 2028",
      location: "Palaiseau",
      note: { en: "Ranked #2 worldwide (QS Masters in Business Analytics, 2026)", fr: "Classé n°2 mondial (QS Masters in Business Analytics, 2026)" },
      courses: ["Statistics", "Machine Learning", "Optimization", "Deep Learning", { en: "Kaggle churn prediction (team of 2)", fr: "Kaggle prédiction de churn (binôme)" }]
    },
    {
      school: "HEC Paris",
      logo: "assets/logos/hec-paris.png",
      degree: { en: "Grande École Program (MiM)", fr: "Programme Grande École (MiM)" },
      field: "",
      dates: "2023 – 2028",
      location: "Jouy-en-Josas",
      note: { en: "Ranked #1 Master in Management worldwide (Financial Times, 2023)", fr: "Classé n°1 mondial des Masters in Management (Financial Times, 2023)" },
      courses: ["Corporate finance", "Financial accounting", "Quantitative modelling"]
    },
    {
      school: "Université Paris-Saclay",
      logo: "assets/logos/paris-saclay.png",
      degree: { en: "BSc in Fundamental Mathematics", fr: "Licence de mathématiques fondamentales" },
      field: "",
      dates: "2023 – 2024",
      location: "Versailles",
      note: { en: "Completed in one year alongside HEC", fr: "Validée en un an en parallèle d'HEC" },
      courses: ["Probability", "Measure theory", "Topology", "Differential analysis"]
    },
    {
      school: "Lycée Henri-IV",
      logo: "assets/logos/henri-iv.png",
      degree: { en: "Preparatory class B/L", fr: "Classe préparatoire B/L" },
      field: "",
      dates: "2021 – 2023",
      location: "Paris",
      note: { en: "Admissible to the ENS Ulm entrance exam", fr: "Admissible au concours de l'ENS Ulm" },
      courses: [{ en: "Economics", fr: "Économie" }, { en: "Sociology", fr: "Sociologie" }, { en: "Statistics", fr: "Statistiques" }, { en: "Philosophy", fr: "Philosophie" }, { en: "History", fr: "Histoire" }]
    },
    {
      school: { en: "Lycée français de Moscou", fr: "Lycée français de Moscou" },
      logo: "assets/logos/lycee-francais-moscou.png",
      degree: { en: "Secondary school, from 6e to terminale", fr: "Tout le secondaire, de la 6e à la terminale" },
      field: "",
      dates: "2014 – 2021",
      location: { en: "Moscow", fr: "Moscou" },
      note: "",
      courses: []
    }
  ],

  /* Uniquement des compétences justifiées. level (facultatif) : 1 à 5 */
  skills: [
    { group: "Finance", items: [{ name: "Project finance (CFADS, DSCR, LLCR)" }, { name: "Valuation (DCF, LBO)" }, { name: { en: "Debt sustainability analysis", fr: "Analyse de soutenabilité de la dette" } }, { name: "Due diligence & disputes" }] },
    { group: { en: "AI & LLMs", fr: "IA et LLM" }, items: [{ name: "Prompt engineering" }, { name: "RAG pipelines" }, { name: "Multi-agent systems" }, { name: "LLM evaluation & fine-tuning" }] },
    { group: { en: "Programming", fr: "Programmation" }, items: [{ name: "Python (pandas, NumPy, scikit-learn)" }, { name: "SQL" }, { name: "n8n" }] },
    { group: { en: "Software & tools", fr: "Logiciels et outils" }, items: [{ name: { en: "Excel (advanced modelling)", fr: "Excel (modélisation avancée)" } }, { name: "PowerPoint" }, { name: "Capital IQ" }, { name: "MergerMarket" }] },
    { group: { en: "Languages", fr: "Langues" }, items: [
      { name: { en: "French — native", fr: "Français — langue maternelle" } },
      { name: { en: "English — fluent (TOEFL 106)", fr: "Anglais — courant (TOEFL 106)" } },
      { name: { en: "Russian — B2 (Inalco)", fr: "Russe — B2 (Inalco)" } },
      { name: { en: "Spanish — B1", fr: "Espagnol — B1" } }
    ] }
  ],

  /* Beyond Work : passions, voyages, sport, engagements…  */
  beyond: [
    { kind: { en: "Roots", fr: "Racines" },
      title: { en: "Caracas, Calgary, Moscow", fr: "Caracas, Calgary, Moscou" },
      text: { en: "Born in Venezuela, then France, Canada, seven years in Russia (2014–2021), six months in Barcelona and a semester in New Delhi.", fr: "Né au Venezuela, puis la France, le Canada, sept ans en Russie (2014-2021), six mois à Barcelone et un semestre à New Delhi." },
      image: "" },
    { kind: { en: "Travel", fr: "Voyages" },
      title: { en: "Where State, energy and history meet", fr: "Là où l'État, l'énergie et l'histoire se touchent" },
      text: { en: "The Kolyma road to Magadan (2020), Lake Baikal, Dagestan, two weeks in an Uzbek school near Samarkand.", fr: "La route de la Kolyma jusqu'à Magadan (2020), le lac Baïkal, le Daghestan, deux semaines dans une école ouzbèke près de Samarcande." },
      image: "" },
    { kind: "Sport", title: "Rugby HEC",
      text: { en: "Flanker in competitive 7s and 15s: Ovalies, Natixis Cup, Top Eight.", fr: "Troisième ligne aile, à VII et à XV en compétition : Ovalies, Natixis Cup, Top Eight." },
      image: "" },
    { kind: { en: "Reading", fr: "Lectures" },
      title: { en: "Three favourite books", fr: "Trois livres préférés" },
      text: { en: "Propaganda (Bernays), The Rape of the Masses (Tchakhotine), We (Zamyatin). And Russian literature: Dostoevsky, Shalamov, Solzhenitsyn, Alexievich.", fr: "Propaganda (Bernays), Le Viol des foules (Tchakhotine), Nous (Zamiatine). Et la littérature russe : Dostoïevski, Chalamov, Soljenitsyne, Alexievitch." },
      image: "" },
    { kind: { en: "Ideas", fr: "Sujets de fond" },
      title: { en: "What I keep thinking about", fr: "Ce qui m'occupe l'esprit" },
      text: { en: "Sovereign debt mechanics, the international monetary architecture (dollar, gold, stablecoins), energy shocks and emerging markets, and the effect of AI on tax bases.", fr: "La mécanique de la dette souveraine, l'architecture monétaire internationale (dollar, or, stablecoins), les chocs énergétiques et les émergents, et l'effet de l'IA sur les bases fiscales." },
      image: "" },
    { kind: { en: "Commitment", fr: "Engagement" }, title: "HEC Tech Nexus",
      text: { en: "President, leading 40+ members building AI & ML campus tools. Also a member of HEC Bourse, HESquared and HEC Latin America.", fr: "Président, à la tête de plus de 40 membres qui construisent des outils d'IA et de ML pour le campus. Membre aussi d'HEC Bourse, d'HESquared et d'HEC Latin America." },
      image: "" }
  ],

  /* Galerie « Au-delà » : photos compressées, sans métadonnées, dans assets/beyond/.
     caption : lieu ou légende (les [[...]] sont masqués en ligne). */
  gallery: [
    { src: "assets/beyond/lac-montagnes.jpg", alt: { fr: "Martin assis sur un rocher au-dessus d'un lac entouré de montagnes", en: "Martin sitting on a rock above a lake surrounded by mountains" }, caption: { fr: "Près du lac de Pushkar, Inde", en: "Near Pushkar Lake, India" } },
    { src: "assets/beyond/drapeaux-prieres.jpg", alt: { fr: "Drapeaux de prières colorés le long d'un chemin", en: "Colourful prayer flags along a path" }, caption: "[[Lieu]]" },
    { src: "assets/beyond/terrasse-lac.jpg", alt: { fr: "Martin sur une terrasse au bord d'un lac, au coucher du soleil", en: "Martin on a lakeside terrace at sunset" }, caption: "[[Lieu]]" },
    { src: "assets/beyond/rugby-hec.jpg", alt: { fr: "L'équipe de rugby d'HEC posant sur le terrain", en: "The HEC rugby team posing on the pitch" }, caption: "Rugby HEC" },
    { src: "assets/beyond/plaine-enneigee.jpg", alt: { fr: "Plaine enneigée avec des yourtes au loin", en: "Snowy plain with yurts in the distance" }, caption: "[[Lieu]]" },
    { src: "assets/beyond/ville-montagne.jpg", alt: { fr: "Ville à flanc de montagne, sommets enneigés au fond", en: "Hillside town with snowy peaks behind" }, caption: "[[Lieu]]" },
    { src: "assets/beyond/sculpture-glace.jpg", alt: { fr: "Sculpture de glace sur un lac gelé", en: "Ice sculpture on a frozen lake" }, caption: { fr: "Lac Baïkal, février 2021", en: "Lake Baikal, February 2021" } },
    { src: "assets/beyond/coucher-soleil-eau.jpg", alt: { fr: "Coucher de soleil sur l'eau, une barque au loin", en: "Sunset over water, a boat in the distance" }, caption: "[[Lieu]]" },
    { src: "assets/beyond/coucher-soleil-collines.jpg", alt: { fr: "Coucher de soleil sur des collines boisées", en: "Sunset over wooded hills" }, caption: "[[Lieu]]" }
  ],

  contact: {
    pitch: {
      en: "A project, an opportunity, or a conversation about sovereign debt, energy or AI? Write to me.",
      fr: "Un projet, une opportunité, ou envie d'échanger sur la dette souveraine, l'énergie ou l'IA ? Écris-moi."
    }
  }
};
