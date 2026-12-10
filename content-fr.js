/* ==========================================================================
   Contenu FR du portfolio v4 — Augustin Cochard
   Structure partagée avec content-en.js (mêmes clés, mêmes ids).
   Règle v4 : une expérience = une carte. "learned" est OPTIONNEL :
   s'il est absent, la fiche n'affiche pas la rubrique.
   ========================================================================== */
window.CONTENT = window.CONTENT || {};
window.CONTENT.fr = {
  meta: {
    title: "Augustin Cochard — Tech, management & IA",
    description: "Étudiant NEOMA (TEMA) en immersion à l’Efrei Paris. Gestion de projet tech, IA en entreprise, fondateur du club IA NEOMIA."
  },

  ui: {
    nav: { parcours: "Parcours", neomia: "NEOMIA", projets: "À côté", methode: "Méthode", moi: "Qui je suis" },
    exit: "Revenir au début",
    prev: "Étape précédente",
    next: "Étape suivante",
    hint: "Faites défiler, ou utilisez les flèches →",
    open: "Voir le détail",
    close: "Fermer",
    allProjects: "Voir tous les projets",
    allProjectsTitle: "Tous les projets",
    copy: "Copier l’e-mail",
    copied: "Copié ✓",
    toast: "Adresse copiée dans le presse-papiers",
    modal: { context: "Le contexte", role: "Mon rôle", did: "Ce que j’ai fait", learned: "Ce que j’en retiens", timeline: "Les étapes" },
    replay: "↺ Revoir le parcours",
    lang: "Langue",
    km: "km",
    total: "au compteur"
  },

  hero: {
    kicker: "Augustin Cochard · Tech, management & IA",
    lines: [
      { ink: "La gestion de projet", muted: "pour cadrer." },
      { ink: "La tech", muted: "pour construire." },
      { ink: "L’humain", muted: "pour embarquer." }
    ],
    ai: "+ l’IA, pour tout accélérer.",
    note: "comprendre, construire, fédérer.",
    city: "Paris"
  },

  sections: {

    /* ---------------- MON PARCOURS : 5 cartes sur une seule ligne ---------------- */
    parcours: {
      title: "Mon parcours.",
      start: "Mes débuts.",
      items: [
        {
          id: "neoma",
          date: "2025 – 2030",
          title: "NEOMA",
          subtitle: "Programme TEMA · Tech & Management",
          image: "images/neoma.png",
          note: "Management, tech et créativité, en cinq ans.",
          detail: {
            heading: "NEOMA · Programme TEMA",
            date: "2025 – 2030 · Reims, Rouen, Paris",
            image: "images/neoma.png",
            context: "TEMA est le programme Tech & Management de NEOMA : cinq ans pour construire une triple compétence management, digital et créativité, par les projets. Grade de Master, six mois d’immersion dans une autre école, puis six mois de stage à l’international.",
            role: "Étudiant en 2e année, et porteur d’initiatives : je cherche à relier le programme au terrain.",
            did: [
              "Fondé NEOMIA, le club IA de l’école, dès ma première année.",
              "Proposé à la direction du programme un cadre pour pratiquer l’IA avec de vraies entreprises, avec NEOMIA comme terrain d’expérimentation."
            ],
            tags: ["Management", "Digital", "Innovation"]
          }
        },
        {
          id: "cnoec",
          date: "Avril – juin 2026",
          title: "CNOEC · DSI",
          subtitle: "Stagiaire transformation numérique & IA",
          image: "images/cnoec.jpg",
          note: "D’abord dix entretiens. Ensuite seulement, des propositions.",
          detail: {
            heading: "CNOEC · Transformation numérique et IA",
            date: "Avril – juin 2026 · 10 semaines · Paris",
            image: "images/cnoec.jpg",
            context: "Le Conseil national de l’ordre des experts-comptables représente la profession en France. Sa DSI fait tourner plus de 60 applications pour le siège et seize conseils régionaux, avec de fortes contraintes de sécurité et de RGPD.",
            role: "Stagiaire rattaché directement au DSI, référent transformation numérique et IA : tests, documentation, analyse de code, rationalisation des Web Services.",
            did: [
              "Une dizaine d’entretiens avec l’architecte, la QA, l’infrastructure, la sécurité, tous documentés sur Confluence.",
              "368 endpoints et 35 services cartographiés à partir de 445 pages de documentation, puis le SI modélisé dans ArchiMate.",
              "Des agents IA prototypés avec Claude Code qui génèrent les recettes de tests : 26 minutes, en démonstration devant la DSI.",
              "Project Compass, un prototype de suivi des projets pour remplacer un reporting PowerPoint hebdomadaire."
            ],
            learned: "J’ai d’abord pris certains endpoints pour des doublons, et une analyse IA m’avait conforté dans cette erreur. Les équipes m’ont montré pourquoi ils existaient. Depuis : l’IA accélère, l’humain reste au centre. Et l’adoption se gagne par la démonstration : l’architecte de la DSI utilise toujours l’IA depuis mon départ.",
            tags: ["ArchiMate", "Claude Code", "Web Services", "Cadrage"]
          }
        },
        {
          id: "smolenice",
          date: "Juillet 2026",
          title: "Summer Camp",
          subtitle: "Counselor · Smolenice, Slovaquie",
          image: "",
          flag: "SK",
          note: "Huit jeunes, des journées de 15 heures, tout en anglais.",
          detail: {
            heading: "English Summer Camp · Counselor",
            date: "Juillet 2026 · Smolenice, Slovaquie",
            context: "Un camp associatif au pied des Carpates : plus de 70 enfants, une équipe internationale, l’anglais comme langue de travail.",
            role: "Responsable d’une cabine de huit jeunes de 7 à 17 ans, du lever au coucher.",
            did: [
              "Conçu et animé deux activités par jour pour des groupes de 10 à 20 enfants.",
              "Assisté les professeurs pendant les cours d’anglais et encadré les sorties.",
              "« He managed to build an excellent rapport with them in a relatively short time. » — le directeur du camp"
            ],
            tags: ["Anglais", "Leadership", "International"]
          }
        },
        {
          id: "efrei",
          date: "Août 2026 – janv. 2027",
          title: "Efrei Paris",
          subtitle: "Semestre d’immersion · Marketing digital",
          image: "images/efrei.png",
          note: "Six mois au milieu d’ingénieurs : apprendre leur langue.",
          detail: {
            heading: "Efrei Paris · Semestre d’immersion",
            date: "Août 2026 – janvier 2027 · Marketing digital & communication",
            image: "images/efrei.png",
            context: "Six mois dans une école d’ingénieurs du numérique : stratégie digitale, contenu, data et IA agentique, au milieu de profils techniques.",
            role: "Étudiant en immersion, souvent à l’interface entre le fond technique et la façon de le présenter.",
            did: [
              "AllergyLab : un agent IA sur des données de santé ouvertes, construit en cinq jours en équipe de quatre.",
              "LA BOUCLE : un podcast-média créé à cinq, de la charte au script de l’épisode 1.",
              "Une réponse d’appel d’offres en cabinet de conseil fictif, et une présentation en anglais dont j’ai mené les questions-réponses."
            ],
            learned: "Parler la langue des ingénieurs sans prétendre être l’un d’eux. Ma valeur, c’est de faire le lien.",
            tags: ["IA agentique", "Data", "Stratégie digitale"]
          }
        },
        {
          id: "next",
          date: "Avril 2027",
          title: "Prochaine étape",
          subtitle: "Stage de 6 mois à l’international",
          next: true,
          note: "Et si c’était chez vous ?",
          detail: {
            heading: "Prochaine étape · Stage international",
            date: "À partir d’avril 2027 · 6 mois",
            context: "Ma 3e année TEMA commence par six mois de stage à l’international.",
            role: "Je cherche un poste en gestion de projet ou produit tech, ou en transformation digitale et IA, dans un grand groupe, en anglais. Idéalement en Asie, mais je reste ouvert.",
            did: [
              "Ce que j’apporte : comprendre une organisation vite, cadrer, prototyper avec l’IA, embarquer les équipes.",
              "Ce que je cherche : un vrai périmètre, et des gens dont je peux apprendre."
            ],
            tags: ["Gestion de projet", "Produit", "IA"]
          }
        }
      ]
    },

    /* ---------------- NEOMIA : UNE seule carte, des chiffres, la fusée ---------------- */
    neomia: {
      title: "NEOMIA.",
      launch: "Décollage.",
      image: "images/neomia-ia.png",
      stats: [
        { value: "175+", label: "étudiants intéressés" },
        { value: "~40", label: "membres actifs" },
        { value: "3", label: "collaborations engagées" },
        { value: "195", label: "participants aux Talk Times" }
      ],
      item: {
        id: "neomia",
        date: "2025 – aujourd’hui",
        title: "NEOMIA",
        subtitle: "Fondateur & président · le club IA de NEOMA",
        image: "images/neomia-ia.png",
        note: "Une première année ratée. Puis tout reconstruire.",
        detail: {
          heading: "NEOMIA · Le club IA de NEOMA",
          date: "2025 – aujourd’hui · Fondateur & président · Reims, Rouen, Paris",
          image: "images/neomia-ia.png",
          context: "J’ai fondé NEOMIA pour passer de l’IA dont tout le monde parle à l’IA qu’on pratique : un diagnostic IA, et un prototype si c’est pertinent, offerts à des PME, réalisés par des équipes d’étudiants.",
          role: "Fondateur et président : la vision, la prospection, le cadrage avec les dirigeants. Les responsables de pôle pilotent l’exécution.",
          timeline: [
            "2025 · Lancement, une conférence qui ne marche pas, peu de membres actifs",
            "Été 2026 · Refonte complète : pôles autonomes, charte, offre entreprises",
            "Septembre 2026 · 178 inscrits à la présentation, ~40 membres actifs",
            "Automne 2026 · 3 collaborations engagées, 195 participants aux Talk Times",
            "Aujourd’hui · Une association en création, pour durer"
          ],
          did: [
            "Après une première année décevante, repensé le club pendant l’été : recrutement en entonnoir, pôles dirigés par des responsables autonomes, une règle simple : des livrables et des échéances plutôt que des heures.",
            "Recruté les responsables par des mises en situation, et créé Gastronova, une entreprise fictive avec ~150 mails clients, pour que les équipes s’entraînent avant les vrais projets.",
            "Engagé trois collaborations, dont le cadrage de l’adoption de Microsoft Copilot sur deux chantiers pilotes d’un grand groupe du BTP.",
            "Organisé avec Jobplay des Talk Times avec AWS, Salesforce, TikTok et Revolut Business.",
            "Lancé la création d’une association (statuts, gouvernance, transmission de la présidence), car un club ne peut pas signer d’accord de confidentialité."
          ],
          learned: "Construire quand rien n’existe. Quand le terrain manque, je ne l’attends pas : je le crée. Et je le construis pour qu’il continue sans moi.",
          tags: ["Fondation", "Management", "Partenariats", "Gouvernance"]
        }
      }
    },

    /* ---------------- À CÔTÉ : 3 projets mis en avant + "voir tous" ---------------- */
    projets: {
      title: "À côté.",
      items: [
        {
          id: "compass",
          featured: true,
          kind: "compass",
          color: "#1a5be8",
          title: "Project Compass",
          caption: "Le suivi des projets d’une DSI, sans PowerPoint.",
          detail: {
            heading: "Project Compass · CNOEC",
            date: "2026 · Prototype",
            context: "Chaque semaine, la DSI consolidait l’avancement de ses projets dans un reporting PowerPoint, long à produire et vite dépassé.",
            role: "Recueil des besoins, conception et prototypage, en itérations avec les utilisateurs.",
            did: [
              "Identifié ce que les chefs de projet et le DSI regardaient vraiment chaque semaine.",
              "Prototypé une application web : portefeuille, statuts, avancement, points d’attention.",
              "Fait évoluer l’outil à chaque retour."
            ],
            tags: ["Recueil du besoin", "Prototype"]
          }
        },
        {
          id: "agents",
          featured: true,
          kind: "terminal",
          color: "#1a5be8",
          title: "Agents de recette",
          caption: "Des recettes de tests jamais faites, générées en 26 minutes.",
          detail: {
            heading: "Agents IA de recette · CNOEC",
            date: "2026 · Prototype démontré à la DSI",
            context: "Rédiger les recettes de tests demandait des jours que personne n’avait : la tâche n’était pas faite.",
            role: "Concevoir le workflow, prototyper les agents, les démontrer.",
            did: [
              "Construit avec Claude Code des agents qui lisent le code et la documentation d’une application.",
              "Généré des recettes complètes en 26 minutes, devant la DSI.",
              "Laissé une bibliothèque de prompts aux chefs de projet."
            ],
            learned: "La valeur n’est pas dans l’outil, elle est dans la tâche qu’il rend enfin possible.",
            tags: ["Claude Code", "Tests"]
          }
        },
        {
          id: "allergylab",
          featured: true,
          kind: "chat",
          color: "#1a5be8",
          title: "AllergyLab",
          caption: "Un agent IA qui sait dire « je ne peux pas conclure ».",
          detail: {
            heading: "AllergyLab · Efrei",
            date: "Novembre 2026 · 5 jours · équipe de 4",
            context: "Un assistant qui répond en français sur les données ouvertes de 4 271 patients allergiques.",
            role: "Interface et intégration des fonctionnalités. Le développement principal a été mené par une coéquipière.",
            did: [
              "Chaque chiffre est calculé par le code, jamais inventé par le modèle.",
              "Une politique d’abstention en sept cas, évaluée sur 35 questions.",
              "Temps de réponse ramené de 45 à 12 secondes. Publié sur data.gouv.fr."
            ],
            learned: "Un agent fiable connaît ses limites. C’est ce qui rend l’IA utilisable en entreprise.",
            tags: ["IA agentique", "Open data"]
          }
        },
        {
          id: "map",
          kind: "graph",
          color: "#1a5be8",
          title: "Cartographie du SI",
          caption: "368 endpoints, 35 services, une vue que la DSI n’avait pas.",
          detail: {
            heading: "Cartographie du SI · CNOEC",
            date: "2026 · ArchiMate",
            context: "Plus de 60 applications, des Web Services accumulés au fil des années, et aucune vue d’ensemble à jour.",
            role: "Comprendre, modéliser, et rendre la carte reprenable.",
            did: [
              "Croisé une dizaine d’entretiens et 445 pages de documentation.",
              "Recensé 368 endpoints et 35 services, avec une première liste de services à rationaliser.",
              "Modélisé le SI sur quatre niveaux, avec un script de génération et un guide de reprise."
            ],
            tags: ["ArchiMate", "Rationalisation"]
          }
        },
        {
          id: "crow",
          kind: "pivots",
          color: "#1a5be8",
          title: "CROW",
          caption: "Deux pivots, et une méthode pour travailler avec deux IA.",
          detail: {
            heading: "CROW · Projet personnel",
            date: "Septembre 2026 – en cours",
            context: "Tout part d’une extension Chrome qui mesure l’empreinte de l’IA (énergie, CO₂, eau) sur ChatGPT, Claude et Gemini.",
            role: "Porteur du projet : recherche, conception, prototypage.",
            did: [
              "Premier pivot, Corvaxis : un outil de pilotage du portefeuille IA pour les directions financières, prototypé et mis en ligne.",
              "Second pivot, CROW : un moteur d’enquête sur le travail réel des entreprises, pour savoir où l’IA crée de la valeur.",
              "Une méthode : Claude Code et Codex en parallèle, avec des règles écrites (proposer avant de changer, relecture croisée), et un ordre strict : recherche, design, puis code."
            ],
            learned: "Savoir remettre en cause son propre travail. J’ai codé trop vite une fois ; depuis, la recherche passe avant le code.",
            tags: ["Pivot", "Claude Code + Codex"]
          }
        }
      ]
    },

    /* ---------------- MÉTHODE : 3 phases × 3 étapes ---------------- */
    methode: {
      title: "Comment je travaille.",
      loop: "et on reboucle.",
      phases: [
        {
          num: "01", title: "Comprendre", color: "#1a5be8",
          steps: [
            { label: "Observer avant d’agir", note: "Entretiens et terrain" },
            { label: "Cartographier l’existant", note: "✦ accéléré par l’IA, vérifié avec les équipes", ai: true },
            { label: "Poser le problème", note: "Formulé et priorisé" }
          ]
        },
        {
          num: "02", title: "Construire", color: "#1a5be8",
          steps: [
            { label: "Prototyper vite", note: "✦ avec Claude Code", ai: true },
            { label: "Tester avec les utilisateurs", note: "De vrais retours, souvent" },
            { label: "Itérer ou pivoter", note: "Garder ce qui marche" }
          ]
        },
        {
          num: "03", title: "Embarquer", color: "#1a5be8",
          steps: [
            { label: "Démontrer la valeur", note: "Une démo vaut mieux qu’un slide" },
            { label: "Outiller les équipes", note: "✦ prompts partagés", ai: true },
            { label: "Transmettre", note: "Pour que ça tienne sans moi" }
          ]
        }
      ]
    }
  },

  /* ---------------- PAGE DE FIN · QUI JE SUIS ---------------- */
  end: {
    label: "Qui je suis",
    headline: "Un bâtisseur, qui tient la distance.",
    paragraphs: [
      "Je ne suis pas développeur, et je ne cherche pas à le devenir. Ce qui m’intéresse, c’est le moment où une technologie rencontre une organisation : comprendre comment une entreprise travaille vraiment, voir où l’IA crée de la valeur, et en faire un projet qui tient.",
      "Je pense en parlant, je convaincs en présentant, et je préfère lancer quelque chose d’imparfait que commenter ce que font les autres."
    ],
    values: [
      { title: "Bâtisseur", text: "Un club fondé de zéro, des prototypes montrés à une DSI, des projets qui pivotent quand il le faut." },
      { title: "Vision long terme", text: "Un projet doit survivre au prochain modèle d’IA et au changement de président." },
      { title: "Honnêteté", text: "Un prototype reste un prototype. Une collaboration engagée n’est pas un contrat signé." },
      { title: "Discipline", text: "Course à pied, objectif Ironman. Le même rythme que pour mes projets : régulier, jusqu’au bout." },
      { title: "Ouverture", text: "Six ans en Tunisie, un été en anglais en Slovaquie, et l’envie de travailler en Asie." }
    ],
    outside: {
      title: "En dehors du travail.",
      run: {
        title: "Paris, une course par monument.",
        text: "Au départ de Villejuif, j’ai relié les monuments de Paris en courant, un par un. Choisissez une course pour la rejouer en 3D.",
        start: "Villejuif",
        labels: {
          distance: "Distance", pace: "Allure", time: "Temps",
          total: "km au compteur", all: "Revoir toutes les courses",
          approx: "Pas de capture pour celle-ci : tracé redessiné, distance estimée.",
          source: "Chiffres issus de Strava. Tracés redessinés sur les rues réelles ; le départ exact est masqué.",
          loading: "Chargement de la carte…"
        },
        /* km/pace/time = chiffres Strava réels. Sans km : distance estimée depuis le tracé redessiné. */
        runs: [
          { id: "italie", to: "Place d’Italie", km: 10.03, pace: "5:15 /km", time: "52 min 37 s" },
          { id: "notredame", to: "Notre-Dame", km: 13.55, pace: "5:15 /km", time: "1 h 11 min" },
          { id: "pantheon", to: "Panthéon", km: 13.70, pace: "5:21 /km", time: "1 h 13 min",
            photo: "images/runs/pantheon.jpg", photoAlt: "Augustin devant le Panthéon, de nuit", photoCaption: "Arrivée au Panthéon, de nuit." },
          { id: "louvre", to: "Louvre" },
          { id: "eiffel", to: "Tour Eiffel", km: 23.64, pace: "6:09 /km", time: "2 h 25 min" },
          { id: "sacrecoeur", to: "Sacré-Cœur" },
          { id: "arc", to: "Arc de Triomphe" }
        ]
      },
      chips: [
        "Objectif Ironman",
        "Tennis depuis 2016",
        "Équitation · Galop 3",
        "Scoutisme",
        "Théâtre",
        "Six ans en Tunisie",
        "Brevet d’initiation aéronautique"
      ],
      languages: "Français (langue maternelle) · English (professionnel) · Español (B1) · العربية (notions)"
    },
    contact: {
      title: "Construisons quelque chose.",
      hand: "écrivez-moi",
      email: "augustincochard@yahoo.com",
      linkedin: "https://www.linkedin.com/in/augustin-cochard",
      available: "Disponible pour un stage de 6 mois dès avril 2027"
    },
    footer: "© 2026 Augustin Cochard — Fait avec soin, et un peu d’IA."
  }
};
