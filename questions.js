const QUESTIONS = [
    // ==================================================================================
    // 1. PURPOSE, VISION & STRATEGY
    // ==================================================================================
    {
        id: "strat_1",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Alignement Stratégique",
        question: "La stratégie Data & AI est formellement définie et directement dérivée des priorités stratégiques de l'entreprise.",
        levels: {
            1: "Inexistant : Aucune stratégie Data ou IA n’est formalisée ni reliée aux priorités stratégiques de l’entreprise.",
            2: "Ad hoc : Des initiatives Data & IA existent, mais de manière opportuniste, sans lien clair avec la stratégie globale de l’entreprise.",
            3: "Définie mais partielle : Une vision Data & IA existe, mais elle reste silotée et insuffisamment connectée aux enjeux business majeurs.",
            4: "Aligné : La stratégie Data soutient explicitement les objectifs de croissance et d'efficacité.",
            5: "Intégrée : La Data et l’IA sont des piliers centraux du business model et un levier clé de différenciation concurrentielle."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "strat_2",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Sponsorship Exécutif",
        question: "L'organisation bénéficie d'un sponsorship fort au niveau du ComEx pour les initiatives Data & AI.",
        levels: {
            1: "Absent : Les sujets Data & IA ne sont jamais abordés ou portés au niveau du ComEx.",
            2: "Faible : Un intérêt est exprimé, mais sans budget dédié ni soutien politique réel du ComEx.",
            3: "Partielle : Un sponsor identifié (ex. CIO ou CDO) porte le sujet, mais peine à mobiliser l’ensemble du ComEx.",
            4: "Fort : Le ComEx suit régulièrement les avancées et arbitre les priorités.",
            5: "Motrice : Le CEO et le ComEx incarnent et portent activement la transformation Data & IA."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "strat_3",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Purpose & Strategy",
        question: "Les initiatives Data & AI sont mis en avant au sein de l'organisation.",
        levels: {
            1: "Inexistant : Aucune incitation, communication ou moyen n’est dédié aux initiatives Data & IA.",
            2: "Centrée Data : Le sujet est porté uniquement par les équipes Data & IA, avec peu d’implication des métiers.",
            3: "Initiatives limitées : Quelques actions existent, principalement des licences ou outils IA, sans cas d’usage métier structurants.",
            4: "La plupart des équipes portent des initiatives. les budgets sont limités",
            5: "Généralisée : La Data et l’IA sont promues à tous les niveaux, avec des budgets alloués directement aux équipes."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "strat_4",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Purpose & Strategy",
        question: "Les décisions stratégiques et opérationnelles sont toujours éclairées par de la donnée fiable et en quantité suffisante.",
        levels: {
            1: "Non data-driven : Les décisions sont majoritairement prises sans appui sur la donnée, faute de données fiables ou exploitables.",
            2: "Peu data-driven : La majorité des décisions restent prises sans réel appui sur la donnée.",
            3: "A posteriori : La donnée est utilisée pour analyser ou ajuster après coup, mais rarement pour orienter les décisions en amont.",
            4: "Oui, la donnée est un élément central de la majorité des décisions importantes.",
            5: "Systématique : Les décisions sont en permanence augmentées par des insights data fiables et actionnables."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "strat_5",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Purpose & Strategy",
        question: "Les initiatives Data & AI sont priorisées en fonction de leur impact business attendu.",
        levels: {
            1: "Aucune initiative : L’entreprise ne lance pas d’initiatives Data ou IA, ou sans logique de priorisation.",
            2: "Non structurée : Des initiatives sont lancées, mais sans cadre clair de priorisation.",
            3: "Technique : Une priorisation existe, mais elle repose majoritairement sur des critères techniques plutôt que business.",
            4: "Les enjeux business sont pris en compte, mais sans méthode structurée.",
            5: "Pilotée par la valeur : Les initiatives sont priorisées de façon rigoureuse selon leur impact business mesuré."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "strat_6",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Feuille de Route & Financement",
        question: "Une roadmap pluriannuelle est budgetisée et pilotée avec des jalons de valeur clairs.",
        levels: {
            1: "Absente : Aucun plan structuré ; les budgets sont alloués au fil de l’eau, sans vision pluriannuelle.",
            2: "Fragmentée : Les projets sont financés individuellement, sans vision globale ni cohérence d’ensemble.",
            3: "IT-centric : Une roadmap budgétée existe, centrée sur la technologie, avec un volet métier encore insuffisant.",
            4: "Roadmap Value-based : Budget alloué par domaines de valeur avec ROI attendu.",
            5: "Dynamique : Les financements sont alloués de manière agile et réajustés selon la valeur réellement produite."
        },
        weights: { "CDO": 1.3, "CFO": 1.5, "default": 1.0 }
    },
    {
        id: "strat_7",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Culture de la Mesure de Valeur",
        question: "La création de valeur (ROI, impact) des cas d'usage est systématiquement modélisée et suivie.",
        levels: {
            1: "Inconnue : L’entreprise ne mesure ni ne suit la valeur ou le ROI généré par la Data.",
            2: "Qualitative : Les bénéfices sont évoqués de manière générale, sans indicateurs chiffrés ni suivi.",
            3: "Estimée : Des business cases sont construits a priori, sans suivi systématique de la valeur réelle générée.",
            4: "Mesurée : KPI financiers suivis pour les projets majeurs.",
            5: "Pilotée financièrement : La valeur Data est suivie via des tableaux de bord audités par le contrôle de gestion."
        },
        weights: { "CFO": 1.5, "default": 1.0 }
    },
    {
        id: "strat_8",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Innovation & Veille",
        question: "L'entreprise dispose de mécanismes pour capter les opportunités émergentes (GenAI, Edge, etc.).",
        levels: {
            1: "Strictement réactif : L’entreprise subit les tendances technologiques sans démarche de veille ni d’expérimentation.",
            2: "Individuelle : La veille technologique repose sur l’initiative personnelle de quelques collaborateurs.",
            3: "Structurée : Une équipe ou un lab d’innovation est identifié pour explorer de nouveaux usages.",
            4: "Proactif : POCs rapides pour qualifier les technologies émergentes.",
            5: "Leader : L’entreprise est un early adopter capable de transformer rapidement l’innovation en avantage compétitif."
        },
        weights: { "CTO": 1.2, "default": 1.0 }
    },
    {
        id: "strat_9",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Éthique & Responsabilité (AI Act)",
        question: "Une politique d'IA responsable (éthique, conformité, impact carbone) est en place.",
        levels: {
            1: "Non traitée : Aucun cadre éthique, réglementaire ou environnemental n’est défini pour l’IA.",
            2: "Sensibilisation : Une prise de conscience existe, mais elle ne se traduit pas encore par des actions concrètes.",
            3: "Peu contraignante : Une charte éthique ou IA responsable existe, mais son application reste limitée.",
            4: "Opérationnel : Comités d'éthique et conformité (AI Act) actifs.",
            5: "Systémique : Les principes d’IA responsable sont intégrés by design dans tous les développements."
        },
        weights: { "Legal": 1.5, "default": 1.0 }
    },
    {
        id: "strat_10",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Écosystème & Partenariats",
        question: "L'entreprise collabore activement avec un écosystème externe (Universités, Startups, Tech Partners).",
        levels: {
            1: "Fermée : L’entreprise ne collabore pas avec des partenaires externes (startups, universités, écosystème tech).",
            2: "Transactionnelle : Les relations avec l’écosystème externe se limitent à un modèle client-fournisseur classique.",
            3: "Ciblée : Quelques partenariats stratégiques sont en place, sans animation d’écosystème structuré.",
            4: "Ouvert : Co-développement avec des partenaires tech.",
            5: "Écosystème actif : L’entreprise contribue à l’écosystème (open source, recherche, chaires, communautés)."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "strat_11",
        dimension: "PURPOSE, VISION & STRATEGY",
        label: "Gestion du Changement",
        question: "L'accompagnement au changement est dimensionné à la hauteur des ambitions de transformation.",
        levels: {
            1: "Inexistant : Les outils sont déployés sans accompagnement, formation ou pilotage de l’adoption.",
            2: "Ponctuelle : Des formations sont proposées à l’outil, sans démarche globale d’adoption ou de transformation.",
            3: "Organisée : Des actions de communication et de formation utilisateurs sont déployées.",
            4: "Adoption : Équipes dédiées (Business Partners) pour driver l'adoption.",
            5: "Transformation culturelle : Le changement est continu et profondément ancré dans les rituels et modes de travail."
        },
        weights: { "HR": 1.5, "default": 1.0 }
    },

    // ==================================================================================
    // 2. DATA ARCHITECTURE & CLOUD
    // ==================================================================================
    {
        id: "arch_1",
        dimension: "DATA ARCHITECTURE & CLOUD",
        label: "Cloud Native & Scalabilité",
        question: "L'infrastructure Data est hébergée sur une stack Cloud moderne permettant élasticité et scalabilité.",
        levels: {
            1: "Legacy on-premise : Infrastructure monolithique historique, rigide et difficile à faire évoluer.",
            2: "Lift & Shift : Des infrastructures ont été migrées vers le cloud, sans exploitation des services managés.",
            3: "Hybride : Un mix on-premise / cloud est en place, avec un début d’usage de services managés.",
            4: "Cloud Native : Architecture moderne (Databricks, Lakehouse, Snowflake,BigQuery).",
            5: "Serverless : L’architecture est totalement découplée, élastique par nature, avec des coûts strictement à l’usage."
        },
        weights: { "CTO": 1.5, "CIO": 1.4, "default": 1.0 }
    },
    {
        id: "arch_2",
        dimension: "DATA ARCHITECTURE & CLOUD",
        label: "Découplage Compute / Storage",
        question: "L'architecture sépare le stockage du calcul pour optimiser les coûts et les performances.",
        levels: {
            1: "Monolithique : Bases de données traditionnelles sans séparation entre stockage et calcul.",
            2: "Legacy complexe : Des clusters Hadoop historiques sont en place, coûteux et difficiles à maintenir.",
            3: "Modern Data Warehouse : La séparation stockage / calcul est assurée par la solution, sans contrôle fin interne.",
            4: "Lakehouse : Architecture Lakehouse mature (Delta/Iceberg).",
            5: "Finement optimisée : Le stockage et le calcul sont gérés dynamiquement via des ressources éphémères."
        },
        weights: { "CTO": 1.3, "default": 1.0 }
    },
    {
        id: "arch_3",
        dimension: "DATA ARCHITECTURE & CLOUD",
        label: "Interopérabilité & APIs",
        question: "Les données sont exposées et consommables via des standards d'API robustes.",
        levels: {
            1: "Très basique : Les échanges de données se font via des fichiers plats (CSV, FTP), sans API standardisée.",
            2: "Point-à-point : Les intégrations se font directement de base à base, sans architecture d’ensemble.",
            3: "Basique : Des APIs REST existent, mais restent peu documentées et peu industrialisées.",
            4: "API-First : Catalogue d'APIs Data documenté et sécurisé.",
            5: "Data Mesh : Les produits de données sont exposés via des ports standardisés et autonomes."
        },
        weights: { "CTO": 1.2, "default": 1.0 }
    },
    {
        id: "arch_4",
        dimension: "DATA ARCHITECTURE & CLOUD",
        label: "Gestion Multi-structure",
        question: "La plateforme gère nativement le structuré, semi-structuré (JSON) et non-structuré (Images, Docs).",
        levels: {
            1: "Limitée : La plateforme ne gère que des données relationnelles structurées.",
            2: "Contournée : Des données semi-structurées sont stockées de manière non optimale (JSON en champs texte).",
            3: "Data Lake brut : Le stockage de données non structurées est possible, mais leur exploitation reste complexe.",
            4: "Multimodal : Capacité à requêter efficacement tous types de données.",
            5: "Vector-ready : L’architecture est nativement prête pour le vector search et les usages RAG avancés."
        },
        weights: { "CTO": 1.2, "default": 1.0 }
    },
    {
        id: "arch_5",
        dimension: "DATA ARCHITECTURE & CLOUD",
        label: "Sécurité & IAM",
        question: "La sécurité des accès est centralisée et gérée par rôles (RBAC/ABAC).",
        levels: {
            1: "Très faible : Comptes partagés et privilèges excessifs, sans gestion fine des droits d’accès.",
            2: "En silos : La gestion des accès et de la sécurité est propre à chaque outil, sans cohérence globale.",
            3: "Centralisée partiellement : Authentification unique en place, mais gestion des droits encore fragmentée.",
            4: "RBAC unifié : Politique de sécurité cohérente sur toute la plateforme.",
            5: "Très granulaire : Les accès sont gérés dynamiquement au niveau ligne, colonne et attribut (RBAC/ABAC)."
        },
        weights: { "CISO": 1.5, "default": 1.0 }
    },
    {
        id: "arch_6",
        dimension: "DATA ARCHITECTURE & CLOUD",
        label: "FinOps",
        question: "Les coûts cloud sont suivis, attribués et optimisés en continu.",
        levels: {
            1: "Opaque : Les coûts cloud sont subis, sans compréhension ni pilotage financier.",
            2: "Basique : Les coûts sont suivis de manière globale, sans analyse fine ni responsabilisation.",
            3: "Structurée : Les coûts sont tagués et attribués par projet ou équipe.",
            4: "Optimisation : Alerting et recommandations d'économies.",
            5: "FinOps ancrée : Les équipes sont pleinement responsables de leurs coûts cloud et de leur optimisation."
        },
        weights: { "CFO": 1.2, "CTO": 1.2, "default": 1.0 }
    },
    {
        id: "arch_7",
        dimension: "DATA ARCHITECTURE & CLOUD",
        label: "Réversibilité & Vendor Lock-in",
        question: "L'architecture préserve une certaine indépendance vis-à-vis des fournisseurs cloud.",
        levels: {
            1: "Dépendance forte : Dépendance totale à des solutions propriétaires, sans stratégie de réversibilité.",
            2: "Accepté : Le verrouillage fournisseur est assumé, sans réflexion structurée sur la réversibilité.",
            3: "Formats ouverts : Les données sont stockées dans des formats standards facilitant l’interopérabilité.",
            4: "Conteneurisation : Traitements portables (Docker/K8s).",
            5: "Agnostique : L’architecture est conçue pour être portable, multi-cloud ou migrable sans dépendance forte."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "arch_8",
        dimension: "DATA ARCHITECTURE & CLOUD",
        label: "Architecture Temps Réel",
        question: "La plateforme supporte nativement les cas d'usage nécessitant une faible latence.",
        levels: {
            1: "Batch uniquement : Les données sont mises à jour en différé, sans capacité temps réel ou faible latence.",
            2: "Micro-batch : Les données sont mises à jour régulièrement, mais sans véritable temps réel.",
            3: "Partiel : Certains flux temps réel existent, mais l’architecture reste majoritairement batch.",
            4: "Lambda/Kappa : Architecture mixte batch/speed.",
            5: "Event-driven : L’architecture est réactive et pilotée par les événements en temps réel."
        },
        weights: { "default": 1.0 }
    },

    // ==================================================================================
    // 3. DATA ENGINEERING & INDUSTRIALIZATION
    // ==================================================================================
    {
        id: "eng_1",
        dimension: "DATA ENGINEERING & INDUSTRIALIZATION",
        label: "Pipelines CI/CD",
        question: "Le code est versionné (Git) et déployé automatiquement via des pipelines CI/CD.",
        levels: {
            1: "Manuel : Déploiements réalisés à la main via copier-coller de scripts ou de fichiers.",
            2: "Partiellement outillé : Le code est versionné, mais les déploiements restent manuels.",
            3: "Scripté : Les déploiements sont automatisés sur certains environnements (Dev/Test).",
            4: "CI/CD Mature : Tests unitaires auto, déploiement Prod automatisé.",
            5: "GitOps : L’infrastructure, la configuration et les déploiements sont entièrement gérés comme du code."
        },
        weights: { "CTO": 1.2, "default": 1.0 }
    },
    {
        id: "eng_2",
        dimension: "DATA ENGINEERING & INDUSTRIALIZATION",
        label: "Qualité du Code & Standards",
        question: "Les développements respectent des normes de qualité strictes (Linting, Tests, Review).",
        levels: {
            1: "Faible qualité : Code peu lisible, peu documenté et sans standards de qualité.",
            2: "Inégale : Les bonnes pratiques de qualité dépendent des individus, sans standards partagés.",
            3: "Définie : Des conventions existent et des revues sont réalisées de manière occasionnelle.",
            4: "Standardisée : Linter obligatoire, Code Review systématique.",
            5: "Excellence logicielle : La Data Engineering respecte les mêmes standards que le Software Engineering."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "eng_3",
        dimension: "DATA ENGINEERING & INDUSTRIALIZATION",
        label: "Orchestration",
        question: "Les flux de données sont orchestrés par un outil robuste gérant les dépendances et reprises.",
        levels: {
            1: "Basique : Ordonnancement manuel ou via cron, sans gestion avancée des dépendances.",
            2: "Propriétaire : L’orchestration repose sur un outil ETL avec des capacités limitées.",
            3: "Moderne : Une solution d’orchestration type Airflow ou Prefect est en place.",
            4: "Géré : Orchestration managée, DAGs dynamiques.",
            5: "Événementielle : L’orchestration est intelligente et déclenchée par la donnée elle-même."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "eng_4",
        dimension: "DATA ENGINEERING & INDUSTRIALIZATION",
        label: "Data Observability",
        question: "L'état de santé des pipelines et des données est monitoré proactivement.",
        levels: {
            1: "Aveugle : Les incidents sont détectés uniquement lorsque les utilisateurs se plaignent.",
            2: "Technique : Des logs existent, mais sans supervision orientée métier.",
            3: "Basique : Des alertes existent sur les échecs de jobs, sans supervision avancée.",
            4: "Data Observability : Monitoring volumétrie, fraîcheur, distribution.",
            5: "Prédictive : Les anomalies sont détectées avant impact métier, avec lineage et observabilité avancés."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "eng_5",
        dimension: "DATA ENGINEERING & INDUSTRIALIZATION",
        label: "Environnements",
        question: "La gestion des environnements (Dev, Staging, Prod) est stricte et isolée.",
        levels: {
            1: "Risque élevé : Les modifications sont effectuées directement en production.",
            2: "Minimaliste : Deux environnements existent, avec des pratiques manuelles de copie de données.",
            3: "Structuré : Un environnement de recette représentatif de la production est disponible.",
            4: "Éphémère : Environnements à la demande pour tests.",
            5: "Blue/Green : Les déploiements sont sans interruption, avec rollback instantané."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "eng_6",
        dimension: "DATA ENGINEERING & INDUSTRIALIZATION",
        label: "Infrastructure as Code (IaC)",
        question: "L'infrastructure cloud est provisionnée par du code (Terraform, CloudFormation).",
        levels: {
            1: "Manuel : L’infrastructure est configurée à la main via les consoles cloud.",
            2: "Partielle : Quelques scripts automatisent certaines tâches, sans approche Infrastructure as Code.",
            3: "Partielle : Le cœur de la plateforme est géré en Infrastructure as Code.",
            4: "IaC complet : Toute la plateforme est codifiée et reproductible.",
            5: "Auto-réparatrice : L’infrastructure se corrige ou s’adapte automatiquement selon les règles définies."
        },
        weights: { "CTO": 1.2, "default": 1.0 }
    },
    {
        id: "eng_7",
        dimension: "DATA ENGINEERING & INDUSTRIALIZATION",
        label: "Gestion de la Dette Technique",
        question: "La refactorisation et la maintenance sont intégrées aux cycles de développement.",
        levels: {
            1: "Accumulation : La dette technique s’accumule sans refactorisation ni maintenance planifiée.",
            2: "Réactive : La refonte et la maintenance sont effectuées uniquement en cas de problème.",
            3: "Occasionnelle : Des sprints dédiés au nettoyage et à la dette technique sont réalisés ponctuellement.",
            4: "Gérée : Pourcentage du temps alloué à la dette.",
            5: "Continue : Le refactoring est permanent et intégré au quotidien des équipes."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "eng_8",
        dimension: "DATA ENGINEERING & INDUSTRIALIZATION",
        label: "Réutilisabilité",
        question: "Les composants d'ingénierie sont modulaires et réutilisables.",
        levels: {
            1: "Non réutilisable : Chaque pipeline est développé spécifiquement, sans mutualisation.",
            2: "Par duplication : La réutilisation se fait par copier-coller, sans composants partagés.",
            3: "Mutualisée : Des librairies communes permettent une réutilisation partielle des composants.",
            4: "Framework interne : Générateurs de pipelines standardisés.",
            5: "Abstraite : Des plateformes low-code internes accélèrent fortement le delivery tout en restant gouvernées."
        },
        weights: { "default": 1.0 }
    },

    // ==================================================================================
    // 4. GOVERNANCE, QUALITY & SECURITY
    // ==================================================================================
    {
        id: "gov_1",
        dimension: "GOVERNANCE, QUALITY & SECURITY",
        label: "Organisation de la Gouvernance",
        question: "Des rôles clairs (Data Owners, Stewards) sont définis et actifs.",
        levels: {
            1: "Inexistants : Aucun rôle Data Owner ou Data Steward n’est défini ; la responsabilité est uniquement IT.",
            2: "Théorique : Des rôles de gouvernance sont définis sur le papier, mais peu ou pas exercés.",
            3: "Partielle : Quelques Data Stewards sont actifs sur des domaines critiques.",
            4: "",
            5: "Fédérée : La gouvernance est distribuée, autonome et alignée sur les domaines métiers (Data Mesh)."
        },
        weights: { "CDO": 1.5, "default": 1.0 }
    },
    {
        id: "gov_2",
        dimension: "GOVERNANCE, QUALITY & SECURITY",
        label: "Dictionnaire & Cataloguing",
        question: "Les données sont documentées, cataloguées et recherchables.",
        levels: {
            1: "Non documentée : La connaissance des données repose sur quelques experts clés.",
            2: "Dispersée : La documentation existe, mais elle est incomplète, obsolète ou difficile à maintenir.",
            3: "Technique : Un catalogue automatique recense les tables et assets techniques.",
            4: "Opérationnelle : Réseau de gouvernance animé régulièrement.",
            5: "Marketplace : La donnée est découverte, demandée et consommée via une expérience type e-commerce."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "gov_3",
        dimension: "GOVERNANCE, QUALITY & SECURITY",
        label: "Qualité des Données (DQM)",
        question: "La qualité est mesurée via des DQ Rules (Complétude, Unicité, Validité).",
        levels: {
            1: "Non mesurée : La qualité des données n’est ni mesurée ni contrôlée.",
            2: "Réactive : Les problèmes de qualité sont traités lorsqu’ils impactent le reporting.",
            3: "Ciblée : Des contrôles de qualité sont appliqués sur les champs critiques.",
            4: "Data Catalog métier : Glossaire métier lié aux données techniques.",
            5: "Contractualisée : Des SLA explicites de qualité lient producteurs et consommateurs de données."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "gov_4",
        dimension: "GOVERNANCE, QUALITY & SECURITY",
        label: "Master Data Management (MDM)",
        question: "Les données de référence (Clients, Produits) sont unifiées et fiables.",
        levels: {
            1: "Silos : Multiples versions des données de référence, sans source de vérité unique.",
            2: "Manuelle : Les données de référence sont réconciliées ponctuellement par des traitements manuels.",
            3: "Analytique : Un Golden Record existe pour les usages BI, sans impact opérationnel.",
            4: "Monitoring Qualité : Dashboards DQ visibles des métiers.",
            5: "Source unique : L’unicité des données de référence est garantie nativement par l’architecture."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "gov_5",
        dimension: "GOVERNANCE, QUALITY & SECURITY",
        label: "Conformité & Privacy (RGPD)",
        question: "La protection des données personnelles est intégrée et automatisée.",
        levels: {
            1: "À risque : Données personnelles peu protégées, avec des fichiers sensibles qui circulent librement.",
            2: "Manuelle : La conformité est suivie via des registres et actions ponctuelles, sans automatisation.",
            3: "Encadrée : Des processus de purge et de gestion des consentements sont définis.",
            4: "MDM Opérationnel : Données maîtres redescendues dans les outils.",
            5: "Privacy Tech : Des technologies avancées (PETs, differential privacy) protègent les données sensibles."
        },
        weights: { "DPO": 1.5, "default": 1.0 }
    },
    {
        id: "gov_6",
        dimension: "GOVERNANCE, QUALITY & SECURITY",
        label: "Cycle de Vie (Retention)",
        question: "Les politiques de rétention et d'archivage sont appliquées.",
        levels: {
            1: "Illimitée : Aucune politique de rétention ; toutes les données sont conservées indéfiniment.",
            2: "Ad hoc : Les suppressions de données sont faites manuellement, sans règles systématiques.",
            3: "Définie : Les règles de rétention sont formalisées mais appliquées manuellement.",
            4: "Privacy by Design : Masquage/Anonymisation automatique.",
            5: "Optimisée : Les données sont automatiquement archivées selon leur valeur et les contraintes réglementaires."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "gov_7",
        dimension: "GOVERNANCE, QUALITY & SECURITY",
        label: "Accès & Partage",
        question: "Le processus de demande et d'octroi d'accès est fluide et sécurisé.",
        levels: {
            1: "Lent et manuel : Les demandes d’accès passent par des tickets ou emails avec des délais importants.",
            2: "Basique : Un workflow simple d’approbation des accès est en place.",
            3: "Partiel : Des profils d’accès standardisés existent pour certains usages.",
            4: "Automatisée : Lifecycle policies sur le stockage cloud.",
            5: "Just-in-Time : Les accès sont accordés dynamiquement, temporairement et de manière contextuelle."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "gov_8",
        dimension: "GOVERNANCE, QUALITY & SECURITY",
        label: "Lineage (Traçabilité)",
        question: "On peut visualiser le parcours de la donnée de la source au dashboard.",
        levels: {
            1: "Opaque : Impossible d’identifier l’origine ou les transformations d’un chiffre.",
            2: "Manuelle : Le lineage est documenté via des schémas ou documents non automatisés.",
            3: "Technique : Le lineage est généré au niveau des outils de transformation.",
            4: "Automatisé : Provisioning automatique après validation owner.",
            5: "Impact Analysis : Les impacts des changements sont anticipés avant toute mise en production."
        },
        weights: { "default": 1.0 }
    },

    // ==================================================================================
    // 5. ADVANCED ANALYTICS & BI
    // ==================================================================================
    {
        id: "ana_1",
        dimension: "ADVANCED ANALYTICS & BI",
        label: "Maturité BI",
        question: "L'organisation a dépassé le stade du reporting statique pour aller vers l'analyse exploratoire.",
        levels: {
            1: "Excel-centric : Forte dépendance aux fichiers Excel manuels pour l’analyse et le reporting.",
            2: "Statique : Les rapports sont figés (PDF, exports) et diffusés par email.",
            3: "Interactifs : Les dashboards permettent filtres et analyses exploratoires simples.",
            4: "End-to-End : Lineage complet Source -> Transformation -> BI.",
            5: "Augmentée : Les outils BI suggèrent automatiquement des insights grâce à l’IA."
        },
        weights: { "CDO": 1.2, "default": 1.0 }
    },
    {
        id: "ana_2",
        dimension: "ADVANCED ANALYTICS & BI",
        label: "Adoption & Usage",
        question: "Les outils d'analytics sont effectivement utilisés pour piloter l'activité au quotidien.",
        levels: {
            1: "Sous-utilisés : Les outils d’analytics sont achetés mais très peu utilisés.",
            2: "Consultative : Les chiffres sont consultés par certains managers, sans pilotage structuré.",
            3: "Structuré : Les indicateurs clés sont revus régulièrement en comité de pilotage.",
            4: "Self-Service BI : Les métiers créent leurs propres analyses sur données certifiées.",
            5: "Culture data totale : Aucune décision ou réunion n’a lieu sans appui sur la donnée."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ana_3",
        dimension: "ADVANCED ANALYTICS & BI",
        label: "Confiance & Certification",
        question: "Les utilisateurs ont confiance dans les chiffres présentés dans les dashboards.",
        levels: {
            1: "Méfiance généralisée : Les utilisateurs ne font pas confiance aux chiffres et conservent leurs propres fichiers.",
            2: "Débattue : Les réunions portent souvent sur la fiabilité des chiffres plutôt que sur les décisions.",
            3: "Contrôlée : Les rapports sont validés, mais via des processus lourds et peu fluides.",
            4: "Opérationnel : Les équipes terrain utilisent la data quotidiennement.",
            5: "Confiance absolue : La donnée est reconnue comme l’unique source de vérité (SSOT)."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ana_4",
        dimension: "ADVANCED ANALYTICS & BI",
        label: "Sémantique Métier",
        question: "Les définitions des KPIs (ex: 'Churn', 'Marge') sont partagées et unifiées.",
        levels: {
            1: "Non unifiées : Chaque département définit ses indicateurs différemment.",
            2: "Partiellement alignées : Les écarts de définitions sont connus mais persistent dans le temps.",
            3: "En convergence : Des efforts sont en cours pour harmoniser les définitions des KPIs.",
            4: "Certification : Label 'Certifié' clair sur les datasets officiels.",
            5: "Langage commun : Un vocabulaire data partagé est compris et utilisé par toute l’entreprise."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ana_5",
        dimension: "ADVANCED ANALYTICS & BI",
        label: "Performance & UX",
        question: "L'expérience utilisateur des dashboards est fluide et rapide.",
        levels: {
            1: "Peu performante : Les tableaux de bord sont lents et dégradent l’expérience utilisateur.",
            2: "Peu ergonomique : Les tableaux de bord existent mais offrent une expérience utilisateur limitée.",
            3: "Satisfaisante : Les standards sont respectés sans optimisation poussée de l’expérience.",
            4: "Layer Sémantique : Couche sémantique unifiée (LookML, dbt metrics).",
            5: "Expert UX : Les dashboards offrent un storytelling visuel digne d’applications grand public."
        },
        weights: { "Product": 1.2, "default": 1.0 }
    },
    {
        id: "ana_6",
        dimension: "ADVANCED ANALYTICS & BI",
        label: "Analytique Embarquée",
        question: "Les insights sont disponibles directement dans les outils métiers (CRM, ERP).",
        levels: {
            1: "Décorrélée : Les insights sont accessibles uniquement via des outils BI séparés.",
            2: "Indirecte : L’accès aux insights se fait via des liens vers des outils BI externes.",
            3: "Intégrée : Des dashboards sont intégrés dans les portails métiers via iframe.",
            4: "Optimisé : Temps de réponse sub-seconde, design soigné.",
            5: "Actionnable : Les utilisateurs peuvent agir directement depuis les insights."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ana_7",
        dimension: "ADVANCED ANALYTICS & BI",
        label: "Gouvernance des Rapports",
        question: "Le cycle de vie des rapports est géré pour éviter la prolifération.",
        levels: {
            1: "Non maîtrisée : Accumulation de rapports obsolètes sans gestion du cycle de vie.",
            2: "Ponctuelle : Un nettoyage des rapports est réalisé occasionnellement, sans suivi d’usage.",
            3: "Encadrée : Un processus de validation des rapports existe avant publication.",
            4: "Contextuel : Chiffres pertinents affichés dans le workflow (Reverse ETL).",
            5: "Gouvernée : Les espaces certifiés et exploratoires sont strictement séparés."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ana_8",
        dimension: "ADVANCED ANALYTICS & BI",
        label: "Mobile & Accessibilité",
        question: "La donnée est accessible en mobilité et sur différents supports.",
        levels: {
            1: "Limitée au poste de travail : Accès possible uniquement depuis un ordinateur de bureau.",
            2: "Contraignante : L’accès à distance est possible mais complexe (VPN, limitations techniques).",
            3: "Multi-support : Les tableaux de bord sont consultables sur tablette.",
            4: "Monitoring : Suivi de l'usage et décommissionnement auto.",
            5: "Proactive : Les utilisateurs reçoivent alertes et notifications intelligentes sur mobile."
        },
        weights: { "default": 1.0 }
    },

    // ==================================================================================
    // 6. MACHINE LEARNING & MLOPS
    // ==================================================================================
    {
        id: "ml_1",
        dimension: "MACHINE LEARNING & MLOPS",
        label: "Déploiement & Industrialisation",
        question: "Le passage des modèles du laboratoire (POC) à la production est fluide.",
        levels: {
            1: "POC uniquement : Les modèles restent au stade expérimental et ne sont pas industrialisés.",
            2: "Artisanale : Les modèles sont déployés manuellement via des scripts fragiles.",
            3: "Semi-automatisé : Les pipelines de déploiement ML sont partiellement scriptés.",
            4: "Mobile App : App BI native déployée.",
            5: "Automatisée : Les modèles sont réentraînés et redéployés en continu (CT/CD)."
        },
        weights: { "CTO": 1.2, "default": 1.0 }
    },
    {
        id: "ml_2",
        dimension: "MACHINE LEARNING & MLOPS",
        label: "Tracking des Expérimentations",
        question: "Les expériences (paramètres, métriques, versions de code) sont tracées.",
        levels: {
            1: "Non tracées : Aucun suivi structuré des expériences, paramètres ou versions de modèles.",
            2: "Manuel : Les performances et paramètres des modèles sont suivis via des fichiers Excel.",
            3: "Outillée : Un outil de tracking des expériences est utilisé localement par les équipes.",
            4: "MLOps : CI/CD appliqué au ML, déploiement standardisé.",
            5: "Reproductible : Toute expérience passée peut être rejouée à l’identique."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ml_3",
        dimension: "MACHINE LEARNING & MLOPS",
        label: "Monitoring des Modèles",
        question: "La performance des modèles en production est surveillée (Drift).",
        levels: {
            1: "Non surveillée : Les performances des modèles ne sont pas monitorées en production.",
            2: "Technique : La supervision vérifie uniquement la disponibilité du service.",
            3: "Ponctuelle : Des audits de performance des modèles sont réalisés occasionnellement.",
            4: "Centralisé : Serveur de tracking partagé par l'équipe.",
            5: "Boucle fermée : La dérive déclenche automatiquement le réentraînement des modèles."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ml_4",
        dimension: "MACHINE LEARNING & MLOPS",
        label: "Feature Store",
        question: "Les variables (features) sont gérées pour être réutilisables et cohérentes.",
        levels: {
            1: "Redondante : Les mêmes variables sont recalculées indépendamment dans chaque projet.",
            2: "Ad hoc : Les features sont partagées via du code SQL copié-collé.",
            3: "Partagée : Des tables de features communes sont utilisées par plusieurs projets.",
            4: "Drift Monitoring : Alertes automatiques sur la dérive des données/modèles.",
            5: "Point-in-time native : La gestion temporelle évite tout risque de data leakage."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ml_5",
        dimension: "MACHINE LEARNING & MLOPS",
        label: "Infrastructure ML",
        question: "Les Data Scientists ont accès facilement à la puissance de calcul nécessaire (GPU, Spark).",
        levels: {
            1: "Limitée : Les Data Scientists sont contraints par la puissance de calcul de leur poste local.",
            2: "Limitée : Une machine partagée est utilisée, générant des conflits de ressources.",
            3: "Cloud : Les ressources de calcul sont provisionnées manuellement via des VMs cloud.",
            4: "Feature Store : Outil dédié assurant la consistance Training/Serving.",
            5: "Optimisée : Les ressources de calcul sont ajustées dynamiquement selon les besoins et les coûts."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ml_6",
        dimension: "MACHINE LEARNING & MLOPS",
        label: "Gouvernance des Modèles",
        question: "Un registre des modèles centralise la documentation et la validation.",
        levels: {
            1: "Inexistant : Aucun inventaire centralisé des modèles en production.",
            2: "Statique : Un inventaire manuel des modèles est tenu sans automatisation.",
            3: "Technique : Un outil de registry des modèles est utilisé sans workflow métier associé.",
            4: "Scalable : Clusters on-demand (Databricks, SageMaker).",
            5: "Compliance-ready : La documentation des modèles est complète et auditable."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ml_7",
        dimension: "MACHINE LEARNING & MLOPS",
        label: "Complexité des Cas d'Usage",
        question: "L'organisation déploie des modèles au-delà de la simple régression.",
        levels: {
            1: "Aucun ML : L’entreprise n’utilise pas de modèles de machine learning.",
            2: "Basique : Les usages ML se limitent à des analyses descriptives ou scorings simples.",
            3: "Prédictif : Des modèles de prévision ou de scoring sont déployés.",
            4: "Validation : Workflow d'approbation avant mise en prod.",
            5: "Cognitive : L’entreprise déploie des modèles avancés (CV, NLP, Deep Learning)."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "ml_8",
        dimension: "MACHINE LEARNING & MLOPS",
        label: "Explicabilité interne & Biais",
        question: "Les modèles sont conçus pour être explicables et justes.",
        levels: {
            1: "Opaque : Les résultats des modèles sont utilisés sans compréhension ni explicabilité.",
            2: "Globale : Une explicabilité simple existe, limitée à l’importance globale des variables.",
            3: "Locale : L’explicabilité est assurée au cas par cas via SHAP ou LIME.",
            4: "Prescriptif : Optimisation, Recommandation temps réel.",
            5: "Transparente : Les utilisateurs finaux comprennent et peuvent expliquer les décisions algorithmiques."
        },
        weights: { "default": 1.0 }
    },

    // ==================================================================================
    // 7. GENERATIVE AI (GenAI)
    // ==================================================================================
    {
        id: "gen_1",
        dimension: "GENERATIVE AI (GenAI)",
        label: "Stratégie GenAI",
        question: "L'entreprise a une approche claire pour l'adoption de l'IA Générative.",
        levels: {
            1: "Bloquée : L’usage d’outils d’IA générative est interdit sans alternative encadrée.",
            2: "Non encadrée : Des usages d’IA générative existent de manière informelle et non déclarée.",
            3: "Exploratoire : Quelques POCs GenAI sont menés sans vision globale.",
            4: "Audit de Biais : Tests de fairness avant déploiement.",
            5: "Transformatrice : La GenAI redéfinit en profondeur les processus métiers."
        },
        weights: { "CEO": 1.5, "default": 1.0 }
    },
    {
        id: "gen_2",
        dimension: "GENERATIVE AI (GenAI)",
        label: "Architecture LLM & RAG",
        question: "L'architecture technique permet d'utiliser les LLMs sur nos propres données (RAG).",
        levels: {
            1: "Inexistante : Aucune capacité technique pour exploiter les LLMs sur les données internes.",
            2: "Basique : Les LLMs sont utilisés via des interfaces publiques, sans intégration aux données internes.",
            3: "API-driven : Les LLMs sont appelés via API sur des données peu préparées.",
            4: "Structurée : Cas d'usage identifiés, plateforme sécurisée disponible.",
            5: "RAG avancé : Recherche hybride, re-ranking et agents autonomes exploitent les données internes."
        },
        weights: { "CTO": 1.3, "default": 1.0 }
    },
    {
        id: "gen_3",
        dimension: "GENERATIVE AI (GenAI)",
        label: "Sécurité & Confidentialité GenAI",
        question: "Les données de l'entreprise ne fuient pas vers les modèles publics.",
        levels: {
            1: "Risque critique : Des données sensibles sont exposées via des outils publics non sécurisés.",
            2: "Sensibilisation : Des règles d’usage sont communiquées, sans contrôle technique effectif.",
            3: "Encadrée : Une instance privée d’IA générative est mise à disposition.",
            4: "RAG Basique : Vector Database et indexation de documents.",
            5: "Souveraine : Les modèles sont hébergés dans des environnements contrôlés et sécurisés."
        },
        weights: { "CISO": 1.5, "default": 1.0 }
    },
    {
        id: "gen_4",
        dimension: "GENERATIVE AI (GenAI)",
        label: "Acculturation GenAI",
        question: "Les collaborateurs sont formés au Prompt Engineering et aux limites des LLMs.",
        levels: {
            1: "Aucune formation : Les collaborateurs ne sont pas formés aux usages ou limites des LLMs.",
            2: "Générale : Une présentation introductive a été faite, sans formation opérationnelle.",
            3: "Documentée : Des guides et bibliothèques de prompts sont partagés.",
            4: "DLP : Détection de données sensibles dans les prompts.",
            5: "Augmentée : L’IA est un copilote maîtrisé par l’ensemble des collaborateurs."
        },
        weights: { "HR": 1.2, "default": 1.0 }
    },
    {
        id: "gen_5",
        dimension: "GENERATIVE AI (GenAI)",
        label: "Cas d'Usage : Productivité",
        question: "La GenAI est utilisée pour accélérer les tâches individuelles (écriture, synthèse, code).",
        levels: {
            1: "Non utilisée : L’IA générative n’est pas utilisée pour les tâches individuelles.",
            2: "Anecdotique : L’IA générative est utilisée ponctuellement, sans impact mesurable.",
            3: "Déployés : Des copilotes sont disponibles pour certains usages bureautiques ou techniques.",
            4: "Formation pratique : Ateliers par métier (RH, Dev, Marketing).",
            5: "Standardisée : Des gains de productivité significatifs (20 %+) sont mesurés et suivis."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "gen_6",
        dimension: "GENERATIVE AI (GenAI)",
        label: "Cas d'Usage : Service Client/Externe",
        question: "La GenAI améliore l'expérience client (Chatbots, Support).",
        levels: {
            1: "Aucun usage : La GenAI n’est pas exploitée pour améliorer l’expérience client.",
            2: "Limitée : Un chatbot simple existe, basé sur des scénarios prédéfinis.",
            3: "Assistée : L’IA soutient les agents via des suggestions, sans autonomie complète.",
            4: "Intégré : Assistants connectés aux connaissances internes.",
            5: "Hyper-personnalisée : L’expérience client est générée dynamiquement par l’IA."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "gen_7",
        dimension: "GENERATIVE AI (GenAI)",
        label: "Gouvernance & Coûts GenAI",
        question: "L'usage des tokens et les coûts associés sont maîtrisés.",
        levels: {
            1: "Non maîtrisés : Les coûts liés aux usages GenAI ne sont pas suivis ni contrôlés.",
            2: "Centralisée : Les coûts sont regroupés sur une facture unique, sans analyse détaillée.",
            3: "Suivie : Les coûts GenAI font l’objet d’un reporting régulier.",
            4: "Chatbot GenAI : Bot conversationnel fluide sur base de connaissances.",
            5: "Optimisée : Le choix des modèles est ajusté dynamiquement selon la complexité des usages."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "gen_8",
        dimension: "GENERATIVE AI (GenAI)",
        label: "Qualité & Hallucinations",
        question: "Des mécanismes sont en place pour vérifier la véracité des réponses générées.",
        levels: {
            1: "Confiance aveugle : Aucun mécanisme de vérification de la fiabilité des réponses générées.",
            2: "Manuelle : La validation des réponses repose exclusivement sur une relecture humaine.",
            3: "Contraint : Les réponses sont limitées à des sources connues pour réduire les hallucinations.",
            4: "Quotas : Limites par utilisation/équipe.",
            5: "Fiable : Des mécanismes avancés garantissent la véracité et la traçabilité des réponses générées."
        },
        weights: { "default": 1.0 }
    },

    // ==================================================================================
    // 8. CULTURE, SKILLS & ORGANIZATION
    // ==================================================================================
    {
        id: "cult_1",
        dimension: "CULTURE, SKILLS & ORGANIZATION",
        label: "Organisation Data",
        question: "L'organisation des équipes Data est claire et adaptée à la taille de l'entreprise.",
        levels: {
            1: "Inadaptée : L’organisation des équipes Data est floue ou inexistante.",
            2: "Centralisée IT : Les équipes Data sont regroupées dans l’IT, éloignées des métiers.",
            3: "Hub & Spoke : Une équipe centrale coordonne des relais data côté métiers.",
            4: "Évaluation : Framework de test automatique des réponses (LLM-as-a-judge).",
            5: "Distribuée : La compétence Data est intégrée nativement dans chaque équipe business."
        },
        weights: { "HR": 1.2, "default": 1.0 }
    },
    {
        id: "cult_2",
        dimension: "CULTURE, SKILLS & ORGANIZATION",
        label: "Data Literacy (Culture)",
        question: "L'ensemble des collaborateurs sait lire, travailler, analyser et communiquer avec la donnée.",
        levels: {
            1: "Très faible : La majorité des collaborateurs ne savent pas lire ni exploiter la donnée.",
            2: "Élitiste : Seule une minorité d’experts maîtrise réellement la donnée.",
            3: "Ponctuelle : Des actions d’acculturation sont menées sans programme structuré.",
            4: "Produit : Squads pluridisciplinaires (PM, Dev, Data) autonomes.",
            5: "Langue courante : La Data est une compétence fondamentale, au même titre que l’anglais."
        },
        weights: { "HR": 1.5, "default": 1.0 }
    },
    {
        id: "cult_3",
        dimension: "CULTURE, SKILLS & ORGANIZATION",
        label: "Recrutement & Rétention",
        question: "L'entreprise arrive à attirer et fidéliser les talents Data & IA.",
        levels: {
            1: "En tension : Difficultés importantes à recruter et fidéliser les talents Data & IA.",
            2: "Instable : Le turnover est élevé et la fidélisation difficile.",
            3: "Dépendante : L’entreprise repose fortement sur des prestataires externes.",
            4: "Programme : Parcours de formation structurés pour tous.",
            5: "Magnétique : Les meilleurs talents sont attirés par la qualité des projets et de la stack technologique."
        },
        weights: { "HR": 1.5, "default": 1.0 }
    },
    {
        id: "cult_4",
        dimension: "CULTURE, SKILLS & ORGANIZATION",
        label: "Carrières & Évolution",
        question: "Des parcours de carrière spécifiques existent pour les experts techniques (Individual Contributors).",
        levels: {
            1: "Limités : Les experts techniques doivent devenir managers pour évoluer.",
            2: "Peu structuré : Les parcours de carrière techniques sont flous ou inexistants.",
            3: "Reconnu : Le rôle d’expert technique commence à être identifié.",
            4: "Marque Employeur : Capacité correcte à recruter.",
            5: "Prestigieuse : Les experts techniques sont reconnus au plus haut niveau de l’organisation."
        },
        weights: { "HR": 1.2, "default": 1.0 }
    },
    {
        id: "cult_5",
        dimension: "CULTURE, SKILLS & ORGANIZATION",
        label: "Agilité & Product Management",
        question: "Les projets Data sont gérés en mode produit Agile, pas en cycle en V tunnel.",
        levels: {
            1: "Mode guichet : Les projets Data sont traités comme de simples demandes d’extraction.",
            2: "Cycle en V : Les projets Data sont menés en mode projet long, avec peu d’itérations.",
            3: "Agile IT : Les équipes travaillent en sprints techniques, sans logique produit claire.",
            4: "Dual Ladder : Voies Managériale et Expertise parallèles.",
            5: "Continue : La valeur est livrée en continu via des cycles courts et itératifs."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "cult_6",
        dimension: "CULTURE, SKILLS & ORGANIZATION",
        label: "Communautés de Pratique",
        question: "L'échange de connaissances transversal est encouragé (Guildes, Community of Practice).",
        levels: {
            1: "Silos forts : Peu ou pas d’échange de connaissances entre équipes.",
            2: "Informel : Les échanges de connaissances se font de manière non structurée.",
            3: "Émergente : Quelques initiatives de partage de connaissances existent.",
            4: "Data Product : PM Data dédié, backlog orienté valeur.",
            5: "Rayonnante : L’entreprise partage activement son expertise en interne et à l’externe."
        },
        weights: { "default": 1.0 }
    },
    {
        id: "cult_7",
        dimension: "CULTURE, SKILLS & ORGANIZATION",
        label: "Collaboration Métier / Tech",
        question: "La relation entre les équipes métier et les équipes data est fluide et partenariale.",
        levels: {
            1: "Relation conflictuelle : Métiers et équipes Data fonctionnent en opposition plutôt qu’en partenariat.",
            2: "Client-fournisseur : Les métiers formulent des demandes traitées comme des tickets.",
            3: "Structuré : Des échanges réguliers ont lieu entre équipes métiers et data.",
            4: "Actif : Guildes (Data Eng, DS) avec rituels et budget.",
            5: "Fusionnée : Métiers et Data fonctionnent comme une seule équipe orientée valeur."
        },
        weights: { "default": 1.0 }
    },

];
