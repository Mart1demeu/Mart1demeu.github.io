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
    interests: [], // retirés : déjà portés par l'accroche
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
    items: [] // section masquée : tout était déjà dans Expériences / Formation
  },

  about: {
    lead: {
      fr: "Né à Caracas en 2004, j'ai grandi entre la France, Calgary et Moscou.",
      en: "Born in Caracas in 2004, I grew up between France, Calgary and Moscow."
    },
    paragraphs: [
      { fr: "Mon intérêt pour la dette des États ne vient pas d'un cours. Il vient d'abord d'une histoire de famille : au Venezuela, les projets pétroliers de la ceinture de l'Orénoque ont été nationalisés sous Hugo Chávez. J'en ai gardé une idée simple : du jour au lendemain, un État peut réécrire un contrat.",
        en: "My interest in sovereign debt did not come from a course. It started with a family story: in Venezuela, the oil projects of the Orinoco belt were nationalised under Hugo Chávez. I kept one simple idea from it: overnight, a State can rewrite a contract." },
      { fr: "Il y a eu ensuite Calgary, de 2011 à 2014, un pays où personne ne se demande si l'État paiera ses dettes. Puis Moscou, où nous sommes arrivés en septembre 2014. Trois mois plus tard, le rouble s'effondrait et, dans la nuit du 15 au 16 décembre, la banque centrale portait son taux directeur de 10,5 % à 17 %. J'ai appris là que la crédibilité d'un État se paie dans la vie quotidienne. J'y suis resté sept ans, le temps d'apprendre le russe et d'en aimer la littérature.",
        en: "Then came Calgary, from 2011 to 2014, a country where nobody wonders whether the State will pay its debts. Then Moscow, where we arrived in September 2014. Three months later the rouble collapsed and, overnight on 15–16 December, the central bank raised its key rate from 10.5% to 17%. That is where I learned that a State's credibility is paid for in everyday life. I stayed seven years, long enough to learn Russian and to love its literature." },
      { fr: "J'ai été formé deux fois. En prépa B/L à Henri-IV, la philosophie, l'histoire et la sociologie se travaillaient à côté des statistiques et de la théorie des jeux. Puis, en parallèle de ma première année à HEC, j'ai bouclé en un an une licence de mathématiques fondamentales : mesure, topologie, probabilités. Je n'ai jamais voulu choisir. Un tableau de flux ne dit rien sans le récit politique qui l'explique, et un récit ne vaut rien s'il ne résiste pas au tableau.",
        en: "I was trained twice. In the B/L preparatory class at Henri-IV, philosophy, history and sociology sat next to statistics and game theory. Then, alongside my first year at HEC, I completed a degree in fundamental mathematics in one year: measure theory, topology, probability. I never wanted to choose. A cash-flow table says nothing without the political story that explains it, and a story is worth nothing if it does not survive the table." },
      { fr: "Une conviction m'accompagne vers le conseil aux États : derrière chaque restructuration, il y a des coupes dans la santé et l'éducation. L'architecture de la dette souveraine est en train de se redéfinir, et l'enjeu est que ces transitions coûtent le moins possible aux populations.",
        en: "One conviction comes with me into advising States: behind every restructuring there are cuts to health and education. The architecture of sovereign debt is being redrawn, and what matters is that these transitions cost populations as little as possible." }
    ],
    steps: [], // les leçons de chaque étape sont dans Expériences (« Ce que j'en retiens »)
    facts: []
  },

  /* Carnet : le côté littéraire et le côté matheux. Chaque entrée = une idée,
     avec éventuellement une formule (formula) ou une citation (quote: { text, src }). */
  notebook: [
    { kind: { fr: "Chiffres", en: "Numbers" },
      visual: { fr: "assets/carnet/austerite-fr.svg", en: "assets/carnet/austerite-en.svg" },
      short: { fr: "Couper le déficit peut faire monter le ratio de dette : tout dépend du multiplicateur.", en: "Cutting the deficit can raise the debt ratio: it all depends on the multiplier." },
      title: { fr: "Quand l'austérité fait monter la dette", en: "When austerity raises the debt ratio" },
      formula: "Δd ≈ x · (m · d − 1)",
      text: { fr: "Réduire le déficit de x points de PIB fait baisser la dette, mais le PIB recule aussi, de m·x, où m est le multiplicateur budgétaire. Si m·d dépasse 1, le ratio de dette monte à court terme. Pour la France, dont la dette atteint environ 119 % du PIB (INSEE, 2e trimestre 2026), le seuil est un multiplicateur d'environ 0,84. Or Olivier Blanchard et Daniel Leigh ont montré en 2013, au FMI, que les prévisions avaient sous-estimé les multiplicateurs pendant la crise européenne. Le contrepoint existe, l'« austérité expansionniste » de Giavazzi, Pagano puis Alesina, et c'est ce débat qui m'intéresse.",
        en: "Cutting the deficit by x points of GDP lowers the debt, but GDP falls too, by m·x, where m is the fiscal multiplier. If m·d exceeds 1, the debt ratio rises in the short run. For France, with debt at about 119% of GDP (INSEE, Q2 2026), the threshold is a multiplier of about 0.84. Yet Olivier Blanchard and Daniel Leigh showed in 2013, at the IMF, that forecasts had underestimated multipliers during the euro crisis. The counterpoint exists, the 'expansionary austerity' of Giavazzi, Pagano and later Alesina, and that debate is what interests me." } },
    { kind: { fr: "Chiffres", en: "Numbers" },
      visual: { fr: "assets/carnet/credit-depot-fr.svg", en: "assets/carnet/credit-depot-en.svg" },
      short: { fr: "Une banque ne prête pas les dépôts qu'elle reçoit : c'est le crédit qui crée le dépôt.", en: "A bank does not lend out the deposits it receives: the loan creates the deposit." },
      title: { fr: "Les crédits font les dépôts", en: "Loans create deposits" },
      text: { fr: "On apprend souvent qu'une banque prête les dépôts qu'elle reçoit. La Banque d'Angleterre a rappelé en 2014 que c'est l'inverse : accorder un crédit crée un dépôt. Ce qui limite le crédit, c'est le prix de la liquidité, le capital des banques et la demande d'emprunt. C'est pour cela que le quantitative easing n'a pas mécaniquement produit d'inflation.",
        en: "We are often taught that a bank lends out the deposits it receives. The Bank of England reminded us in 2014 that it is the other way round: granting a loan creates a deposit. What limits credit is the price of liquidity, bank capital and the demand for borrowing. That is why quantitative easing did not mechanically produce inflation." } },
    { kind: { fr: "Chiffres", en: "Numbers" },
      visual: { fr: "assets/carnet/dollar-fr.svg", en: "assets/carnet/dollar-en.svg" },
      short: { fr: "En 2026, la hausse des taux américains vient du taux réel, pas de l'inflation.", en: "In 2026, the rise in US yields came from the real rate, not from inflation." },
      title: { fr: "Le dollar ne perd pas sa place, il perd une prime", en: "The dollar is not losing its place, it is losing a premium" },
      text: { fr: "Entre fin janvier et début octobre 2026, le dollar a gagné environ 6 %. Mais la hausse du taux américain à 10 ans, +1,04 point, venait presque entièrement du taux réel (+1,02) et presque pas de l'inflation anticipée (+0,02). Depuis fin septembre, le long de la courbe monte sans que le dollar suive. Ma lecture, à l'automne 2026 : le dollar garde sa place, mais perd une partie de sa prime de valeur refuge. Et si les banques centrales achètent de l'or, c'est que l'or ne dépend d'aucun État.",
        en: "Between late January and early October 2026, the dollar gained about 6%. But the rise in the US 10-year yield, +1.04 points, came almost entirely from the real rate (+1.02) and hardly from expected inflation (+0.02). Since late September, the long end has kept rising without the dollar following. My reading, in autumn 2026: the dollar keeps its place but loses part of its safe-haven premium. And if central banks are buying gold, it is because gold depends on no State." } },
    { kind: { fr: "Lettres", en: "Letters" },
      feature: true,
      short: { fr: "Une crise fiscale précède la Révolution ; une loi de finances a embrasé le Kenya en 2024.", en: "A fiscal crisis came before the Revolution; a finance bill set Kenya alight in 2024." },
      title: { fr: "Tocqueville et la loi de finances kényane", en: "Tocqueville and Kenya's finance bill" },
      quote: { text: { fr: "« Le moment le plus dangereux pour un mauvais gouvernement est d'ordinaire celui où il commence à se réformer. »", en: "“The most dangerous moment for a bad government is usually when it begins to reform.”" }, src: { fr: "Tocqueville, L'Ancien Régime et la Révolution (1856)", en: "Tocqueville, The Old Regime and the Revolution (1856)" } },
      text: { fr: "Tocqueville montre qu'une crise fiscale précède la Révolution. En juin 2024 au Kenya, c'est une loi de finances qui a fait descendre la jeunesse dans la rue. La dette n'est jamais seulement une affaire de ratios : c'est un contrat politique, et il se renégocie parfois dans la rue.",
        en: "Tocqueville shows that a fiscal crisis came before the Revolution. In June 2024 in Kenya, it was a finance bill that brought young people into the streets. Debt is never just a matter of ratios: it is a political contract, and it is sometimes renegotiated in the street." } },
    { kind: { fr: "Lettres", en: "Letters" },
      visual: { fr: "assets/carnet/kolyma-fr.svg", en: "assets/carnet/kolyma-en.svg" },
      short: { fr: "Magadan par la route construite par les détenus du Goulag, en 2020.", en: "To Magadan by the road built by Gulag prisoners, in 2020." },
      title: { fr: "La route de la Kolyma", en: "The Kolyma road" },
      text: { fr: "En 2020, j'ai pris la route de la Kolyma jusqu'à Magadan. On l'appelle la « route des os » : elle a été construite par les détenus du Goulag, ceux dont parlent les Récits de la Kolyma de Varlam Chalamov. Ce voyage a nourri un exposé en russe sur Svetlana Alexievitch, prix Nobel de littérature 2015, qui a fait de la parole des témoins un genre à part entière.",
        en: "In 2020 I took the Kolyma highway to Magadan. It is called the 'road of bones': it was built by Gulag prisoners, the ones Varlam Shalamov wrote about in Kolyma Tales. The trip fed into a talk I gave in Russian on Svetlana Alexievich, Nobel laureate in 2015, who turned the voices of witnesses into a genre of its own." } },
    { kind: { fr: "Lettres", en: "Letters" },
      covers: ["assets/carnet/livres/bernays.jpg", "assets/carnet/livres/tchakhotine.jpg", "assets/carnet/livres/bernanos.jpg"],
      short: { fr: "Mes trois livres préférés : ce que la propagande et la machine font à la liberté de penser.", en: "My three favourite books: what propaganda and machines do to freedom of thought." },
      title: { fr: "Trois livres sur la liberté de penser", en: "Three books on freedom of thought" },
      quote: { text: { fr: "« La manipulation consciente et intelligente des habitudes et des opinions organisées des masses est un élément important de la société démocratique. »", en: "“The conscious and intelligent manipulation of the organized habits and opinions of the masses is an important element in democratic society.”" }, src: { fr: "Edward Bernays, Propaganda (1928), première phrase (traduction personnelle)", en: "Edward Bernays, Propaganda (1928), opening sentence" } },
      text: { fr: "Mes trois livres préférés : Propaganda de Bernays, Le Viol des foules par la propagande politique de Serge Tchakhotine (1939) et La France contre les robots de Georges Bernanos. Les deux premiers démontent la fabrique de l'opinion ; le troisième se demande ce que la civilisation des machines laisse à la liberté. Ils expliquent pourquoi j'ai passé une partie de 2026 à travailler sur la désinformation, jusqu'à un exercice de red team pour la DGA.",
        en: "My three favourite books: Bernays's Propaganda, Serge Tchakhotine's The Rape of the Masses (1939) and Georges Bernanos's La France contre les robots. The first two take apart how opinion is manufactured; the third asks what a civilisation of machines leaves of freedom. They explain why I spent part of 2026 working on disinformation, up to a red-team exercise for the DGA." } }
  ],

  /* Projets : featured: true => grande carte en tête. */
  projects: [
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
      missions: [{ en: "A job split roughly into thirds: debt restructuring, financing and economic policy advice. In other words, the whole financial cycle of a State.", fr: "Un métier partagé à peu près en trois tiers : restructuration, financement et conseil de politique économique. Autrement dit, tout le cycle financier d'un État." }],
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
        { en: "Building the tech and AI function of a newly launched mid-cap PE fund from scratch, directly with the partners. The bottleneck was not finding targets, but the same company being reviewed three times by three people with no memory of the first two. Hence the principle: memory before intelligence.",
          fr: "Construction de zéro de la fonction tech et IA d'un nouveau fonds de PE mid-cap, directement avec les associés. Le goulot d'étranglement n'était pas de trouver des cibles, mais qu'une même société soit examinée trois fois par trois personnes sans mémoire des deux premières. D'où le principe : la mémoire avant l'intelligence." },
        { en: "Azure-hosted internal portal: dealflow, LP fundraising, “Ask Orso” chat, multi-agent orchestration.", fr: "Portail interne hébergé sur Azure : dealflow, levée LP, chat « Ask Orso », orchestration multi-agents." },
        { en: "Teaser pipeline on 500+ teasers and IMs from brokers: LLM extraction (name, sector, revenue, EBITDA, headcount), fuzzy de-duplication, enrichment from company registries. Built in Python, kept deliberately simple to iterate fast with two partners: we build for the stage the fund is in, not the one it would like to be in.",
          fr: "Pipeline sur 500+ teasers et IMs de courtiers : extraction par LLM (nom, secteur, CA, EBITDA, effectifs), dédoublonnage approximatif, enrichissement par les registres d'entreprises. Construit en Python, volontairement simple pour itérer vite à deux associés : on construit pour la phase où est le fonds, pas pour celle où il voudrait être." },
        { en: "A useful mistake: de-duplication only looked at names, so two subsidiaries with the same name but different company IDs were merged. A partner spotted it; I added the legal identifier. It is the best argument I know for putting tools in front of users early.",
          fr: "L'erreur utile : le dédoublonnage ne portait que sur le nom, et deux filiales homonymes aux SIREN différents ont été fusionnées. Un associé l'a vu ; j'ai ajouté l'identifiant légal. C'est le meilleur argument que je connaisse pour mettre les outils entre les mains des utilisateurs tôt." },
        { en: "Migrated 1,500+ historical and 140 live deals to a CRM connected to Claude; drafted the fund's AI governance policy, signed by the partners.", fr: "Migration de 1 500+ deals historiques et 140 deals actifs vers un CRM connecté à Claude ; rédaction de la politique de gouvernance IA du fonds, signée par les associés." }
      ],
      skills: [],
      highlight: { en: "What I refused to build: a target-scoring model. With no portfolio history, “a scoring model without ground truth is a random number generator with a nice interface.”", fr: "Ce que j'ai refusé de construire : un modèle de scoring des cibles. Sans portefeuille historique, « un modèle de scoring sans vérité terrain, c'est un générateur de nombres aléatoires avec une jolie interface »." }
    },
    {
      org: "HEC Junior Conseil × Mistral AI",
      logo: ["assets/logos/mistral-ai.png", "assets/logos/hec-junior-conseil.png"],
      role: "AI Engineer",
      dates: { en: "May 2026 – Aug 2026", fr: "mai 2026 – août 2026" },
      location: "Paris",
      type: { en: "Zephyr and ValsAI missions", fr: "Missions Zephyr et ValsAI" },
      missions: [
        { en: "Zephyr: 50+ investment-banking-grade financial reasoning cases (DCF, LBO, M&A, FP&A) built from real SEC filings and earnings reports, each with a prompt, a golden answer, an Excel model and a JSON rubric (atomic criteria, dealbreakers).",
          fr: "Zephyr : 50+ cas de raisonnement financier au standard banque d'affaires (DCF, LBO, M&A, FP&A) construits à partir de documents SEC et de résultats réels, chacun avec prompt, réponse de référence, modèle Excel et grille d'évaluation JSON (critères atomiques, critères éliminatoires)." },
        { en: "ValsAI: 125 cases (250 prompts) across 9 categories and 3 difficulty levels, and annotation of financial documents.", fr: "ValsAI : 125 cas (250 prompts) en 9 catégories et 3 niveaux de difficulté, et annotation de documents financiers." }
      ],
      skills: [],
      highlight: { en: "One error in a golden answer corrupts every evaluation downstream. Hence a rule I have kept since: give an AI the calculations that can be checked, never the trade-offs that call for judgement.", fr: "Une erreur dans une réponse de référence corrompt toutes les évaluations en aval. D'où une règle que je garde depuis : confier à une IA les calculs vérifiables, jamais les arbitrages qui relèvent du jugement." }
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
        { en: "Contributed to credit papers presented to committee.", fr: "Contribution à des notes de crédit présentées en comité." },
        { en: "Prepared financing discussions with export credit agencies and Japanese banks for a ~1 GW wind project in Central Asia; studied convertibility and transfer risk on the team's reference deal in Egypt.", fr: "Préparation des discussions de financement avec des agences de crédit export et des banques japonaises pour un projet éolien d'environ 1 GW en Asie centrale ; étude des risques de convertibilité et de transfert sur le dossier égyptien qui servait de référence à l'équipe." }
      ],
      skills: [],
      highlight: { en: "A power purchase agreement is bankable only because the State guarantees payment. In an emerging market, the ceiling of a deal is almost always the State.", fr: "Un contrat d'achat d'électricité n'est bancable que parce que l'État en garantit le paiement. Dans un pays émergent, le plafond d'une transaction, c'est presque toujours l'État." }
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
      skills: [],
      highlight: { en: "In the biofuels model, the two decisive variables, price and demand, were not set by the market but by public decisions: blending mandates and subsidies.", fr: "Dans le modèle biocarburants, les deux variables décisives, le prix et la demande, n'étaient pas fixées par le marché mais par des décisions publiques : mandats d'incorporation, subventions." }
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
      note: { fr: "Échange AEFE de six mois au Lycée français de Barcelone. Jeux internationaux de la jeunesse (AEFE-UNSS) au Liban en 2019, dans l'équipe « Russie ».", en: "Six-month AEFE exchange at the Lycée français de Barcelone. International Youth Games (AEFE-UNSS) in Lebanon in 2019, on the 'Russia' team." },
      courses: []
    }
  ],

  /* Uniquement des compétences justifiées. level (facultatif) : 1 à 5 */
  skills: [
    { group: "Finance", items: [{ name: "Project finance (CFADS, DSCR, LLCR)" }, { name: "Valuation (DCF, LBO)" }, { name: { en: "Debt sustainability analysis", fr: "Analyse de soutenabilité de la dette" } }, { name: "Due diligence & disputes" }] },
    { group: { en: "AI & LLMs", fr: "IA et LLM" }, items: [{ name: "Prompt engineering" }, { name: "RAG pipelines" }, { name: "Multi-agent systems" }, { name: "LLM evaluation & fine-tuning" }] },
    { group: { en: "Programming", fr: "Programmation" }, items: [{ name: "Python (pandas, NumPy, scikit-learn)" }, { name: "SQL" }] },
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
    { kind: { en: "Travel", fr: "Voyages" },
      title: { en: "Where State, energy and history meet", fr: "Là où l'État, l'énergie et l'histoire se touchent" },
      short: { en: "Uzbekistan, Russia, Lake Baikal, Dagestan, India.", fr: "Ouzbékistan, Russie, Baïkal, Daghestan, Inde." },
      text: { en: "Two weeks in an Uzbek school near Samarkand, with the flag raised every morning. A month in a Russian school. Lake Baikal, Dagestan, and many roads across India during my months in New Delhi.", fr: "Deux semaines dans une école ouzbèke près de Samarcande, avec le lever du drapeau chaque matin. Un mois dans une école russe. Le lac Baïkal, le Daghestan, et beaucoup de routes en Inde pendant mes mois à New Delhi." },
      image: "assets/beyond/lac-montagnes.jpg" },
    { kind: "Sport", title: "Rugby HEC",
      short: { en: "Flanker, 7s and 15s.", fr: "Troisième ligne aile, à VII et à XV." },
      text: { en: "Flanker in competitive 7s and 15s: Ovalies, Natixis Cup, Top Eight. A good part of my HEC friendships started on the pitch.", fr: "Troisième ligne aile, à VII et à XV en compétition : Ovalies, Natixis Cup, Top Eight. Une bonne partie de mes amitiés à HEC a commencé sur le terrain." },
      image: "assets/beyond/rugby-hec.jpg" },
    { kind: { en: "At home", fr: "Chez moi" },
      title: { en: "A Russian living room", fr: "Un salon russe" },
      text: { en: "Samovars, matryoshkas, a Soviet red star and a street sign from Varsonofyevsky Lane, next to the Lubyanka. Two large bookcases face each other: Russian on one side, French classics, religion and science on the other. We have people over, and we dance rock'n'roll.", fr: "Samovars, matriochkas, une étoile rouge soviétique et une plaque de la ruelle Varsonofievski, voisine de la Loubianka. Deux grandes bibliothèques se font face : le russe d'un côté, les classiques français, la religion et les sciences de l'autre. On y reçoit, et on y danse le rock." },
      image: "" },
    { kind: { en: "Commitment", fr: "Engagement" }, title: "HEC Tech Nexus",
      logo: "assets/logos/hec-tech-nexus.png",
      short: { en: "President of the AI & ML association.", fr: "Président de l'association IA et ML." },
      text: { en: "President, leading 40+ members building AI & ML campus tools. Also a member of HEC Bourse, HESquared and HEC Latin America.", fr: "Président, à la tête de plus de 40 membres qui construisent des outils d'IA et de ML pour le campus. Membre aussi d'HEC Bourse, d'HESquared et d'HEC Latin America." },
      image: "" }
  ],

  /* Galerie « Au-delà » : photos compressées, sans métadonnées, dans assets/beyond/.
     caption : lieu ou légende (les [[...]] sont masqués en ligne). */
  gallery: [
    { src: "assets/beyond/drapeaux-prieres.jpg", alt: { fr: "Drapeaux de prières colorés le long d'un chemin", en: "Colourful prayer flags along a path" }, caption: "[[Lieu]]" },
    { src: "assets/beyond/terrasse-lac.jpg", alt: { fr: "Martin sur une terrasse au bord d'un lac, au coucher du soleil", en: "Martin on a lakeside terrace at sunset" }, caption: "[[Lieu]]" },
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
