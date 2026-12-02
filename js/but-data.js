/* =========================================================================
   PORTFOLIO DE COMPÉTENCES BUT — contenu de la page but.html
   -------------------------------------------------------------------------
   Une entrée par année. Chaque année contient ses compétences, et chaque
   compétence ses traces (même structure que sur Compfolio).

   Pour une trace :
     titre, contexte (groupe, matière…), ac (compétence / AC visé),
     fichiers : [{ nom: "rapport.pdf", url: "assets/traces/but3/rapport.pdf" }]
                (url vide = le nom s'affiche sans lien, en attendant le fichier)
     methode, appris, amelioration : les 3 textes de réflexion.
   Un texte qui commence par "TODO" s'affiche comme "à rédiger".
   Une trace avec prevu: "..." s'affiche en carte compacte « prévue ».
   ========================================================================= */

const BUT = [
  {
    id: "but3",
    annee: "BUT 3",
    periode: "2026 — 2027",
    statut: "en cours",
    presentation: [
      "Troisième et dernière année du BUT Science des données, parcours VCOD (Visualisation et conception d'outils décisionnels), avec l'option cybersécurité propre à l'IUT d'Aurillac. Cette année est centrée sur la conception complète d'outils décisionnels, les données complexes (NoSQL, data mining) et la préparation à l'insertion professionnelle.",
      "Cette année se termine par un stage de 13 semaines à partir d'avril 2027, que je recherche dans le développement web, la gestion de bases de données ou l'analyse de données."
    ],
    competences: [
      {
        num: 1,
        nom: "Traiter des données à des fins décisionnelles",
        niveau: "Niveau 3 — Intégrer le traitement de données complexes",
        attendus: [
          "AC31.01 — Identifier les solutions technologiques permettant la collecte et la diffusion de données",
          "AC31.02 — Comprendre les spécificités des données complexes et de leur exploitation",
          "AC31.03 — Savoir mener une veille technologique"
        ],
        traces: [
          {
            titre: "Bases de données NoSQL : MongoDB et Neo4j",
            contexte: "TP individuels — ressource NoSQL",
            ac: "AC31.02 — Comprendre les spécificités des données complexes et de leur exploitation",
            fichiers: [
              {
                nom: "TP2 MongoDB",
                url: "assets/traces/but3/TP2_MongoDB_LAVAL_Elie.pdf"
              },
              {
                nom: "TP4 Neo4j",
                url: "assets/traces/but3/TP4_Neo4j_LAVAL_Elie.pdf"
              }
            ],
            methode: "Pendant les TP de NoSQL, j'ai travaillé sur deux types de bases non relationnelles : MongoDB, une base orientée documents (requêtes sur un jeu de données de restaurants au format JSON), puis Neo4j, une base orientée graphe, interrogée avec le langage Cypher. J'ai comparé ces modèles avec les bases relationnelles utilisées les années précédentes.",
            appris: "J'ai compris que toutes les données ne rentrent pas bien dans des tables : un document JSON ou un réseau de relations se stocke et s'interroge plus naturellement avec une base adaptée. J'ai appris à utiliser le shell mongosh (requêtes find, opérateurs de filtrage, pipelines d'agrégation) et le langage Cypher pour parcourir un graphe.",
            amelioration: "Au début, je réfléchissais encore « en SQL », ce qui rendait certaines requêtes plus compliquées que nécessaire. Si c'était à refaire, je commencerais par dessiner la structure des documents ou du graphe avant d'écrire les requêtes."
          },
          {
            titre: "Dashboard GameScope (API SteamSpy)",
            contexte: "TP — ressource Programmation web",
            ac: "AC31.01 — Identifier les solutions technologiques permettant la collecte et la diffusion de données",
            fichiers: [
              {
                nom: "Code source (2 versions)",
                url: "assets/traces/but3/GameScope_code.zip"
              }
            ],
            methode: "J'ai développé un tableau de bord web sur les jeux Steam en récupérant les données de l'API SteamSpy. Comme l'API n'autorise pas l'accès direct depuis une page web, j'ai ajouté un petit serveur Flask en Python qui sert d'intermédiaire : il gère l'accès (CORS), garde les réponses en cache 24 h et limite le nombre de requêtes pour respecter les règles de l'API. Une seconde version du dashboard se concentre sur les prix et les promotions.",
            appris: "J'ai appris qu'une API ne s'utilise pas toujours directement depuis une page web : il faut tenir compte de ses règles (CORS, limite de requêtes, fréquence de mise à jour). Mettre un serveur intermédiaire avec un cache m'a montré comment choisir une solution technique adaptée pour collecter puis diffuser des données.",
            amelioration: "Le dashboard dépend du serveur Python lancé en local. Si c'était à refaire, je chercherais une solution d'hébergement pour qu'il soit consultable sans rien installer, et je documenterais mieux le lancement du projet."
          }
        ]
      },
      {
        num: 2,
        nom: "Analyser statistiquement les données",
        niveau: "Niveau 3 — Mettre en œuvre l'analyse exploratoire de données complexes",
        attendus: [
          "AC32.01 — Prendre conscience des différences entre outils statistiques pour choisir le plus adapté",
          "AC32.02 — Saisir l'importance de la mise en œuvre de méthodes adaptées à des domaines et des données spécifiques (marketing, biostatistique, statistique spatiale, gestion…)",
          "AC32.03 — Prendre conscience des limites des méthodes classiques pour l'analyse des données complexes (données massives, données mal structurées…)",
          "AC32.04 — Comprendre les mécanismes de base de l'intelligence artificielle (apprentissage statistique supervisé, échantillons d'apprentissage et de test…)"
        ],
        traces: [
          {
            titre: "SAE 5-03 : croissance des enfants et club de basket",
            contexte: "SAE — Data mining (R)",
            ac: "AC32.04 — Comprendre les mécanismes de base de l'intelligence artificielle",
            fichiers: [
              {
                nom: "Rapport : croissance des enfants",
                url: "assets/traces/but3/SAE503_rapport_croissance_enfants.pdf"
              },
              {
                nom: "Rapport : club de basket",
                url: "assets/traces/but3/SAE503_rapport_club_basket.pdf"
              }
            ],
            methode: "Dans cette SAE, j'ai d'abord nettoyé une base INSEE de plus de 9 000 enfants et modélisé leurs courbes de croissance. Ensuite, pour un club de basket, j'ai construit un modèle de classification supervisée : il apprend sur la base INSEE le lien entre la croissance jusqu'à 10 ans et le gabarit à 18 ans, puis il est appliqué aux 112 enfants du club pour savoir lesquels atteindront le gabarit d'un joueur professionnel. Le modèle a été validé sur des échantillons d'apprentissage et de test.",
            appris: "J'ai compris le principe de l'apprentissage supervisé : entraîner un modèle sur des données où l'on connaît la réponse (la base INSEE), le valider sur un échantillon de test, puis l'appliquer à de nouvelles données (les enfants du club). J'ai aussi vu l'importance du nettoyage des données avant toute modélisation.",
            amelioration: "Le gabarit recherché est rare, surtout chez les filles, ce qui rend les classes déséquilibrées. Si c'était à refaire, je testerais des méthodes qui tiennent mieux compte de ce déséquilibre et je présenterais plus clairement l'incertitude des prédictions au club."
          },
          {
            titre: "TP de data mining",
            contexte: "TP individuels — ressource Data mining (R)",
            ac: "AC32.01 — Prendre conscience des différences entre outils statistiques pour choisir le plus adapté",
            fichiers: [
              {
                nom: "Scripts R (3 exercices)",
                url: "assets/traces/but3/TP_data_mining_R.zip"
              }
            ],
            methode: "Pendant les TP de data mining en R, j'ai suivi une procédure complète sur plusieurs jeux de données (traitement d'un patient, satisfaction de passagers d'avion, impayés de carte de crédit) : prétraitement (standardisation ou ACP), séparation entre échantillon d'apprentissage et de test, comparaison de plusieurs méthodes par validation croisée (k plus proches voisins, analyse discriminante linéaire et quadratique, classifieur bayésien naïf, arbre de décision, régression logistique), puis évaluation de la méthode retenue.",
            appris: "J'ai appris qu'il n'existe pas de méthode meilleure dans tous les cas : il faut les comparer sur les mêmes données avec un critère commun pour choisir la plus adaptée. J'ai aussi compris pourquoi l'échantillon de test ne doit servir qu'à la fin.",
            amelioration: "Certaines méthodes ont des hypothèses (normalité, variables indépendantes…) que je n'ai pas toujours vérifiées en détail. Si c'était à refaire, je prendrais plus de temps sur ce diagnostic avant de comparer les modèles."
          }
        ]
      },
      {
        num: 3,
        nom: "Valoriser une production dans un contexte professionnel",
        niveau: "Niveau 3 — Intégrer et valoriser sa production dans l'écosystème de l'entreprise",
        attendus: [
          "AC33.01 — Savoir transformer la donnée pour la mettre en conformité avec des normes (anonymisation, normalisation)",
          "AC33.02 — Mesurer l'impact d'un respect de la législation en termes de droit des données",
          "AC33.03 — Identifier les clés d'une bonne communication (procédures et techniques utilisées)",
          "AC33.04 — Mesurer l'importance de comprendre et de répondre à l'ensemble des problématiques posées",
          "AC33.05 — Être force de proposition",
          "AC33.06 — Prendre conscience de la nécessité d'intégrer la vision de l'interlocuteur (transversalité, international, multiculture, niveau d'expertise…)"
        ],
        traces: [
          {
            titre: "Diagnostic RSE de Biose Industrie",
            contexte: "TD en groupe de 4 — Éthique",
            ac: "AC33.04 — Mesurer l'importance de comprendre et de répondre à l'ensemble des problématiques posées",
            fichiers: [
              {
                nom: "Diagnostic RSE",
                url: "assets/traces/but3/Diagnostic_RSE_Biose_Industrie.pdf"
              }
            ],
            methode: "En groupe, nous avons réalisé le diagnostic RSE (responsabilité sociétale des entreprises) de l'entreprise Biose Industrie, implantée à Aurillac. Nous nous sommes appuyés sur son rapport RSE et sa charte pour analyser ses engagements sociaux, environnementaux et économiques.",
            appris: "J'ai appris à analyser une entreprise sous plusieurs angles à la fois (environnement, économie, social) et à identifier ses impacts positifs et négatifs pour chaque partie prenante. Cela m'a montré qu'une problématique d'entreprise ne se limite jamais à un seul aspect.",
            amelioration: "Notre diagnostic s'appuie surtout sur les documents publiés par l'entreprise. Si c'était à refaire, je croiserais davantage ces informations avec des sources extérieures pour garder un regard plus critique."
          },
          {
            titre: "Affiche de stage en anglais",
            contexte: "Individuel — Anglais",
            ac: "AC33.06 — Prendre conscience de la nécessité d'intégrer la vision de l'interlocuteur",
            fichiers: [
              {
                nom: "Affiche de stage",
                url: "assets/traces/but3/Affiche_stage_anglais.pdf"
              }
            ],
            methode: "J'ai réalisé une affiche en anglais intitulée « Automating the hospital pharmacy's activity report », pour présenter mon stage de 2e année au service informatique du centre hospitalier d'Aurillac. Elle présente le contexte, la problématique (automatiser le rapport d'activité de la pharmacie avec Qlik Sense à partir de quatre bases Oracle), ma démarche en cinq étapes et les résultats, et je l'ai présentée à l'oral en anglais.",
            appris: "J'ai appris à expliquer un sujet technique et très lié au contexte français (la PUI, les bases de l'hôpital) à un public qui ne le connaît pas, dans une autre langue. Il fallait simplifier sans perdre l'essentiel.",
            amelioration: "Certains termes techniques restaient difficiles à traduire simplement. Si c'était à refaire, je ferais relire l'affiche par quelqu'un qui ne connaît pas le sujet et je m'entraînerais davantage à l'oral."
          },
          {
            titre: "Pitch « Mon stage en 180 secondes »",
            contexte: "SAE Valorisation des acquis — à venir (mi-février)",
            ac: "AC33.03 — Identifier les clés d'une bonne communication",
            fichiers: [],
            methode: "Pitch de 3 minutes devant les 1re et 2e années pour vulgariser la mission la plus technique de mon stage : la migration des données de la pharmacie du centre hospitalier avant l'arrivée d'un nouveau logiciel.",
            prevu: "Mi-février 2027"
          }
        ]
      },
      {
        num: 4,
        nom: "Développer un outil décisionnel",
        niveau: "Niveau 2 — Participer au déploiement d'une solution décisionnelle",
        attendus: [
          "AC34.01 — Prendre conscience de la nécessité d'utiliser des moyens spécifiques pour exploiter les Big Data ou les flux de données",
          "AC34.02 — Défendre ses choix de solution par un argumentaire éclairé",
          "AC34.03 — Réaliser l'intérêt d'appliquer les méthodes de développement dans la réalisation d'un projet informatique",
          "AC34.04 — Apprécier l'intérêt de l'utilisation d'un gestionnaire de versions de code"
        ],
        traces: [
          {
            titre: "SAE 5.VCOD.01 : cahier des charges d'un outil décisionnel",
            contexte: "SAE — Conception d'outils décisionnels",
            ac: "AC34.02 — Défendre ses choix de solution par un argumentaire éclairé",
            fichiers: [
              {
                nom: "Cahier des charges",
                url: "assets/traces/but3/SAE_VCOD_cahier_des_charges.pdf"
              }
            ],
            methode: "Dans cette SAE, j'ai rédigé le cahier des charges d'un outil décisionnel. J'ai analysé la base existante (modèle conceptuel de données), conçu un entrepôt de données en étoile, puis écrit les scripts SQL sous PostgreSQL pour créer l'entrepôt et l'alimenter à partir de vues sur la base source. Le document présente aussi le planning du projet.",
            appris: "J'ai appris à justifier chaque choix technique (modèle en étoile, alimentation par des vues SQL, outils retenus) au lieu de simplement le décrire, et à organiser un projet décisionnel de l'analyse de l'existant jusqu'au planning.",
            amelioration: "Le cahier des charges est long et certaines parties sont très techniques. Si c'était à refaire, je ferais un résumé plus court pour un lecteur non technique et je ferais valider les besoins plus tôt."
          },
          {
            titre: "Modélisation UML",
            contexte: "TD/TP — Développement logiciel",
            ac: "AC34.03 — Réaliser l'intérêt d'appliquer les méthodes de développement dans la réalisation d'un projet informatique",
            fichiers: [
              {
                nom: "27 diagrammes (SVG)",
                url: "assets/traces/but3/UML_diagrammes.zip"
              }
            ],
            methode: "En développement logiciel, j'ai modélisé plusieurs systèmes (distributeur de billets, bibliothèque, démineur…) avec les diagrammes UML : cas d'utilisation, activité, séquence, composants, déploiement et classes, réalisés sur draw.io.",
            appris: "J'ai compris l'intérêt de modéliser un système avant de le programmer : chaque diagramme répond à une question différente (qui fait quoi, dans quel ordre, avec quels composants), ce qui évite des erreurs de conception plus tard.",
            amelioration: "J'ai parfois confondu certains éléments de notation, comme les types de relations entre classes. Si c'était à refaire, je relirais plus souvent les règles de notation et je comparerais mes diagrammes avec ceux d'autres étudiants."
          },
          {
            titre: "Ce portfolio, versionné sur GitHub",
            contexte: "Projet personnel",
            ac: "AC34.04 — Apprécier l'intérêt de l'utilisation d'un gestionnaire de versions de code",
            fichiers: [
              {
                nom: "Dépôt GitHub du site",
                url: "https://github.com/team-Laval15/team-Laval15.github.io"
              }
            ],
            methode: "Plutôt que la plateforme de l'IUT, j'ai réalisé mon portfolio sous forme de site web en HTML, CSS et JavaScript, hébergé avec GitHub Pages. Le contenu est séparé de la mise en page (fichiers de données en JavaScript), et chaque modification est enregistrée dans l'historique du dépôt Git.",
            appris: "J'ai appris à utiliser Git et GitHub sur un vrai projet : chaque modification est enregistrée avec un message, on peut revenir en arrière et le site se met à jour automatiquement avec GitHub Pages. J'ai aussi vu l'intérêt de séparer le contenu de la mise en page pour faire évoluer le site facilement.",
            amelioration: "Au début, j'envoyais les fichiers à la main sur GitHub. Si c'était à refaire, j'utiliserais Git dès le départ, avec des commits plus réguliers et mieux décrits."
          }
        ]
      }
    ]
  },
  {
    id: "but2",
    annee: "BUT 2",
    periode: "2025 — 2026",
    presentation: [
      "Deuxième année : j'ai choisi le parcours VCOD (visualisation et conception d'outils décisionnels) pour faire davantage de programmation.",
      "L'année a été marquée par le développement web (site de cartes du projet tutoré, site de camping, applications reliées à des API), par l'analyse de séries chronologiques et par un projet croisé avec le parcours EMS. Elle s'est terminée par mon stage de 9 semaines au service informatique du centre hospitalier d'Aurillac, où j'ai automatisé le rapport d'activité de la pharmacie, prolongé par un CDD de deux mois l'été."
    ],
    competences: [
      {
        num: 1,
        nom: "Traiter des données à des fins décisionnelles",
        attendus: [
          "AC21.01 — Comprendre l'organisation des données de l'entreprise",
          "AC21.02 — Réaliser le rôle central et spécifique de l'entrepôt de données dans la chaîne décisionnelle",
          "AC21.03 — Identifier et résoudre les problèmes d'intégration des sources complémentaires et hétérogènes",
          "AC21.04 — Comprendre la nécessité de tester, corriger et documenter un programme",
          "AC21.05 — Apprécier l'intérêt de briques logicielles existantes et savoir les utiliser"
        ],
        traces: [
          {
            titre: "PTUT S3 : site de cartes à collectionner",
            contexte: "Projet tutoré en groupe de 5",
            ac: "AC21.04 — Comprendre la nécessité de tester, corriger et documenter un programme",
            fichiers: [
              {
                nom: "Rapport PTut.pdf",
                url: "assets/traces/but2/Rapport_PTut.pdf"
              }
            ],
            methode: "Dans ce projet tutoré réalisé en groupe de 5, nous devions créer un site de cartes à collectionner en ligne. Le site permettait d'ouvrir des boosters et de constituer une collection de cartes. Nous avons imaginé plus de 50 cartes originales et développé les différentes fonctionnalités du site en nous répartissant les tâches.",
            appris: "J'ai appris à réfléchir aux besoins d'un utilisateur pour créer un site fonctionnel et agréable à utiliser. Ce projet m'a aussi permis de comprendre l'importance de bien définir les fonctionnalités avant de commencer le développement.",
            amelioration: "Le projet s'est bien passé, mais certaines fonctionnalités ont demandé plus de temps que prévu. Si c'était à refaire, nous préparerions davantage le fonctionnement du site avant le développement."
          },
          {
            titre: "Technologies web : site de gestion de camping",
            contexte: "Devoir individuel",
            ac: "AC21.04 — Comprendre la nécessité de tester, corriger et documenter un programme",
            fichiers: [
              {
                nom: "camping.zip",
                url: "assets/traces/but2/camping.zip"
              }
            ],
            methode: "Dans ce devoir de technologie web, j'ai créé un site de gestion de camping comprenant une page d'accueil, un plan du camping, une page de réservation et un espace d'inscription. J'ai utilisé les langages web (HTML, CSS, JavaScript, PHP) pour construire les différentes pages et relier les fonctionnalités entre elles.",
            appris: "J'ai appris à mieux utiliser la syntaxe des langages web et à structurer un site complet avec plusieurs pages. Ce travail m'a aussi permis de mieux comprendre l'organisation d'un projet web.",
            amelioration: "Certaines fonctionnalités étaient compliquées à mettre en place. Si c'était à refaire, je testerais davantage chaque page au fur et à mesure pour éviter les erreurs."
          },
          {
            titre: "Collecte automatisée de données web",
            contexte: "SAE individuelle",
            ac: "AC21.03 — Identifier et résoudre les problèmes d'intégration des sources complémentaires et hétérogènes",
            fichiers: [
              {
                nom: "dashboard_polar_simple.html",
                url: "assets/traces/but2/dashboard_polar_simple.html"
              }
            ],
            methode: "Pour ce projet, j'ai utilisé un script Python pour récupérer des données grâce au web scraping. Une fois les données extraites, je les ai exploitées pour créer un dashboard permettant de visualiser les informations de manière claire.",
            appris: "J'ai appris à utiliser des structures algorithmiques pour automatiser la récupération et le traitement de données. Cela m'a aussi permis de comprendre le lien entre collecte de données et visualisation.",
            amelioration: "Le scraping pouvait parfois rencontrer des erreurs selon les données récupérées. Si c'était à refaire, je mettrais en place plus de vérifications pour gérer les cas où certaines informations sont manquantes."
          }
        ],
        niveau: "Niveau 2 — Automatiser le traitement de données multidimensionnelles"
      },
      {
        num: 2,
        nom: "Analyser statistiquement les données",
        attendus: [
          "AC22.01 — Prendre conscience de la différence entre modélisation statistique et analyse exploratoire",
          "AC22.02 — Saisir la spécificité de l'analyse des données temporelles",
          "AC22.03 — Comprendre l'intérêt des analyses multivariées pour synthétiser et résumer l'information portée par plusieurs variables",
          "AC22.04 — Appréhender l'idée de confronter une hypothèse avec la réalité pour prendre une décision",
          "AC22.05 — Apprécier les limites de validité et les conditions d'application d'une analyse"
        ],
        traces: [
          {
            titre: "SAE Série chronologique",
            contexte: "SAE",
            ac: "AC22.02 — Saisir la spécificité de l'analyse des données temporelles",
            fichiers: [
              {
                nom: "SAE_Serie_Chronologique.pdf",
                url: "assets/traces/but2/SAE_Serie_Chronologique.pdf"
              }
            ],
            methode: "Dans cette SAE, nous devions étudier l'évolution du poids d'une personne sur plusieurs jours à partir d'un jeu de données. Nous avons analysé les valeurs dans le temps afin d'identifier une tendance et réaliser des prédictions. Pour cela, nous avons utilisé des méthodes statistiques adaptées aux séries chronologiques.",
            appris: "J'ai appris à manipuler des données temporelles, à repérer des évolutions dans le temps et à utiliser ces informations pour faire des prévisions. Cela m'a permis de mieux comprendre comment exploiter des données pour produire une analyse claire.",
            amelioration: "L'analyse était intéressante, mais certaines étapes demandaient beaucoup de rigueur dans le traitement des données. Si c'était à refaire, je vérifierais davantage les données avant l'analyse pour éviter les erreurs de prédiction."
          },
          {
            titre: "Projet croisé VCOD et EMS : VIH et cancer du sein",
            contexte: "Projet en groupe de 4, entre parcours",
            ac: "AC22.04 — Appréhender l'idée de confronter une hypothèse avec la réalité pour prendre une décision",
            fichiers: [
              {
                nom: "VIH et Cancer du Sein_LAVAL_FICAT_PIMONT_ESTEVE.pdf",
                url: "assets/traces/but2/VIH_et_Cancer_du_Sein_LAVAL_FICAT_PIMONT_ESTEVE.pdf"
              }
            ],
            methode: "Dans ce projet croisé réunissant des étudiants de différentes options, nous avons étudié un possible lien entre le cancer du sein et le VIH. Nous avons créé un pipeline permettant d'extraire les données depuis un serveur, de les nettoyer puis de les analyser. Le travail a nécessité une bonne organisation entre les membres du groupe et le respect des étapes de traitement des données.",
            appris: "J'ai appris à travailler sur un projet utilisant des données de santé, ce qui demande de respecter certaines contraintes liées à la qualité, à l'organisation et à la gestion des données. J'ai aussi découvert l'importance d'un pipeline pour automatiser le traitement.",
            amelioration: "Le projet était complexe à cause du volume et de la diversité des données. Si c'était à refaire, je préparerais davantage la structure du pipeline avant le développement pour éviter certaines difficultés techniques."
          }
        ],
        niveau: "Niveau 2 — Mettre en œuvre une analyse exploratoire"
      },
      {
        num: 3,
        nom: "Valoriser une production dans un contexte professionnel",
        attendus: [
          "AC23.01 — Saisir l'intérêt de mobiliser de manière proactive des ressources métiers liées à l'environnement (y compris économique, international…)",
          "AC23.02 — Savoir défendre ses choix d'analyses",
          "AC23.03 — Saisir la nécessité de choisir des indicateurs pertinents pour communiquer sur les résultats",
          "AC23.04 — Prendre conscience de la rigueur requise dans ses productions et dans la communication à leur propos",
          "AC23.05 — Comprendre les enjeux des relations en milieu professionnel adaptées à l'interlocuteur et à sa culture"
        ],
        traces: [
          {
            titre: "PPP : CV et lettre de motivation",
            contexte: "Projet personnel et professionnel",
            ac: "AC23.04 — Prendre conscience de la rigueur requise dans ses productions et dans la communication à leur propos",
            fichiers: [
              {
                nom: "CV_V2.pdf",
                url: "assets/traces/but2/CV_V2.pdf"
              },
              {
                nom: "LM_Airbus_signed.pdf",
                url: "assets/traces/but2/LM_Airbus_signed.pdf"
              }
            ],
            methode: "Lors des séances de PPP, nous avons travaillé sur la réalisation d'un CV et la rédaction de lettres de motivation. Nous avons suivi des consignes précises et utilisé des exemples pour adapter nos documents à un contexte professionnel. Les productions ont été relues et améliorées afin de correspondre aux attentes du monde du travail.",
            appris: "J'ai appris à me présenter de manière professionnelle, à mettre en valeur mes compétences et mon parcours, et à adapter mon discours selon le poste visé. Cela m'a aidé à mieux comprendre les attentes des recruteurs.",
            amelioration: "Le travail s'est bien déroulé, mais j'ai parfois eu des difficultés à synthétiser mes expériences. Si c'était à refaire, je retravaillerais davantage la formulation pour rendre mes documents encore plus clairs et percutants."
          },
          {
            titre: "SAE Vulgarisation : atelier sur le BUT SD",
            contexte: "SAE en groupe de 4",
            ac: "AC23.05 — Comprendre les enjeux des relations en milieu professionnel adaptées à l'interlocuteur et à sa culture",
            fichiers: [
              {
                nom: "SAE_Vulgarisation.pdf",
                url: "assets/traces/but2/SAE_Vulgarisation.pdf"
              }
            ],
            methode: "Dans cette SAE réalisée en groupe de 4, nous devions concevoir un atelier pour vulgariser le BUT Science des Données. Nous avons choisi de créer un site web comprenant des informations sur la formation, un questionnaire permettant aux visiteurs de découvrir leurs qualités, ainsi qu'un plan interactif des salles de l'IUT. Le travail a été réparti entre les membres du groupe afin d'avancer efficacement.",
            appris: "J'ai appris à travailler en équipe de manière organisée, à me coordonner avec les autres membres du groupe et à contribuer à un projet commun. Ce travail m'a aussi permis de mieux comprendre comment rendre des informations accessibles à un public non spécialiste.",
            amelioration: "Le travail de groupe s'est bien passé, mais la coordination aurait pu être améliorée. Si c'était à refaire, nous utiliserions davantage d'outils collaboratifs pour mieux suivre l'avancement du projet."
          },
          {
            titre: "SAE Conformité réglementaire",
            contexte: "SAE en binôme",
            ac: "AC23.02 — Savoir défendre ses choix d'analyses",
            fichiers: [
              {
                nom: "Rapport_SAE_Conformite_reglementaire_Chapuis_Laval.pdf",
                url: "assets/traces/but2/Rapport_SAE_Conformite_reglementaire_Chapuis_Laval.pdf"
              }
            ],
            methode: "Dans cette SAE réalisée en binôme, nous devions répondre à des questions à partir d'un cas pratique portant sur la réglementation des données. Nous avons analysé la situation proposée, identifié les enjeux liés à la protection des données, puis formulé des réponses argumentées en nous appuyant sur la réglementation en vigueur.",
            appris: "J'ai appris à comprendre les responsabilités des différents acteurs d'une organisation en matière de gestion des données. Ce travail m'a permis de mieux appréhender les règles à respecter et l'importance de la conformité dans un contexte professionnel.",
            amelioration: "Le travail en binôme s'est bien déroulé, mais certaines notions juridiques étaient complexes. Si c'était à refaire, je prendrais plus de temps pour approfondir la réglementation afin d'être plus à l'aise dans l'analyse du cas."
          }
        ],
        niveau: "Niveau 2 — Restituer et argumenter ses résultats"
      },
      {
        num: 4,
        nom: "Développer un outil décisionnel",
        attendus: [
          "AC24.01 — Comprendre le rôle fondamental de l'analyse des besoins et de l'existant dans un projet décisionnel (architecture, visualisation…)",
          "AC24.02 — Percevoir les enjeux de l'automatisation et de l'interopérabilité d'un ensemble de tâches",
          "AC24.03 — Prendre conscience des différences entre outils (logiciels, langages) pour choisir le plus adapté",
          "AC24.04 — Comprendre le cycle de vie d'un projet informatique"
        ],
        traces: [
          {
            titre: "Programmation objet",
            contexte: "Devoir maison",
            ac: "AC24.01 — Comprendre le rôle fondamental de l'analyse des besoins et de l'existant dans un projet décisionnel",
            fichiers: [
              {
                nom: "Rapport_DM_Prog_objet.pdf",
                url: "assets/traces/but2/Rapport_DM_Prog_objet.pdf"
              }
            ],
            methode: "Dans ce projet de programmation web, nous avons créé deux applications. La première était un Pokédex utilisant une API existante pour récupérer des données. La seconde consistait à créer notre propre API avec une application appelée « La guerre des chats ». Nous avons organisé les données et relié les informations aux pages web pour assurer un bon fonctionnement.",
            appris: "J'ai appris à structurer les données pour qu'elles puissent être utilisées facilement dans une application web. J'ai aussi compris le rôle des API dans l'échange et l'organisation des informations.",
            amelioration: "Certaines parties liées à la gestion des données étaient difficiles à mettre en place. Si c'était à refaire, je passerais plus de temps à préparer la structure des données avant de commencer le développement."
          },
          {
            titre: "Programmation web : Pokédex et « La guerre des chats »",
            contexte: "Devoir maison",
            ac: "AC24.02 — Percevoir les enjeux de l'automatisation et de l'interopérabilité d'un ensemble de tâches",
            fichiers: [
              {
                nom: "DEVOIR_MAISON_PROG_WEB.pdf",
                url: "assets/traces/but2/DEVOIR_MAISON_PROG_WEB.pdf"
              }
            ],
            methode: "Dans ce projet de programmation web, nous avons réalisé deux applications. La première consistait à créer une version d'un Pokédex en utilisant une API existante. La seconde demandait de créer notre propre API à travers une application appelée « La guerre des chats ». Nous avons développé les fonctionnalités en reliant les données aux interfaces web.",
            appris: "J'ai appris à communiquer entre le front-end et le back-end grâce aux API. Ce projet m'a permis de mieux comprendre comment échanger des données entre différentes parties d'une application web.",
            amelioration: "Certaines parties liées aux API étaient complexes à mettre en place. Si c'était à refaire, je testerais plus régulièrement les échanges de données pour repérer les erreurs plus rapidement."
          }
        ],
        niveau: "Niveau 1 — Développer un composant d'une solution décisionnelle"
      }
    ],
    statut: "validée"
  },
  {
    id: "but1",
    annee: "BUT 1",
    periode: "2024 — 2025",
    presentation: [
      "Étudiant en BUT Science des données. J'aime les jeux vidéo, les mangas et animes, la musique et le sport automobile, et je pratique le tir sportif en club depuis quelques années.",
      "J'ai fait une seconde générale, puis je suis allé en STI2D car je voulais développer mes compétences en informatique. Après avoir obtenu mon bac, j'ai décidé de faire un BUT SD pour acquérir de nouvelles compétences."
    ],
    competences: [
      {
        num: 1,
        nom: "Traiter des données à des fins décisionnelles",
        attendus: [
          "AC11.01 — Correctement interpréter et prendre en compte le besoin du commanditaire ou du client",
          "AC11.02 — Respecter les formalismes de notation",
          "AC11.03 — Connaître la syntaxe des langages et savoir l'utiliser",
          "AC11.04 — Mesurer l'importance de maîtriser la structure des données à exploiter",
          "AC11.05 — Comprendre les structures algorithmiques de base et leur contexte d'usage",
          "AC11.06 — Prendre conscience de l'intérêt de la programmation"
        ],
        traces: [
          {
            titre: "Projet tutoré : popularité des animes",
            contexte: "Projet tutoré en groupe",
            ac: "AC11.06 — Prendre conscience de l'intérêt de la programmation",
            fichiers: [
              {
                nom: "Extrait du code HTML du site (image)",
                url: "assets/traces/but1/ptut_code_html.png"
              }
            ],
            methode: "Dans le cadre du projet PTUT, nous devions créer un site pour proposer des choix sur la popularité des animes. Pour cela, nous nous sommes renseignés sur les langages de programmation adaptés. Après quelques recherches, nous avons choisi d'utiliser le HTML, car il répondait bien à nos besoins. Cette étape m'a permis de découvrir comment faire les bons choix techniques dans un projet.",
            appris: "J'ai compris l'importance de la programmation pour donner forme à un projet. J'ai aussi découvert les bases du HTML et son rôle dans la création de pages web.",
            amelioration: "Le projet s'est bien passé dans l'ensemble, mais nous avons perdu un peu de temps au début à cause de notre manque de connaissances. Si c'était à refaire, je me formerais un peu plus en amont sur le HTML et les outils web."
          },
          {
            titre: "TP de base de la programmation (Python)",
            contexte: "TP individuels",
            ac: "AC11.03 — Connaître la syntaxe des langages et savoir l'utiliser",
            fichiers: [
              {
                nom: "LavalElieTP3.py",
                url: "assets/traces/but1/LavalElieTP3.py"
              },
              {
                nom: "LavalElieTP4.py",
                url: "assets/traces/but1/LavalElieTP4.py"
              }
            ],
            methode: "Lors des TP individuels en base de programmation, j'ai suivi plusieurs exercices pratiques pour apprendre les bases du langage Python. On a notamment travaillé sur le respect des conventions de nommage et sur l'écriture correcte du code, en suivant la syntaxe propre à Python.",
            appris: "J'ai appris à écrire du code plus propre et plus lisible en respectant les conventions. J'ai aussi découvert différentes fonctions et possibilités offertes par Python pour résoudre des problèmes simples.",
            amelioration: "J'ai bien compris les bases, mais j'ai parfois eu du mal avec certaines règles de syntaxe. Si c'était à refaire, je pratiquerais plus souvent en dehors des TP pour mieux mémoriser les bonnes pratiques."
          },
          {
            titre: "TP de bases de données relationnelles (SQL)",
            contexte: "TP individuels",
            ac: "AC11.04 — Mesurer l'importance de maîtriser la structure des données à exploiter",
            fichiers: [
              {
                nom: "Extrait des requêtes SQL (image)",
                url: "assets/traces/but1/TP_BDR_requetes_sql.png"
              }
            ],
            methode: "Pendant les TP individuels de base de données relationnelles, j'ai utilisé le langage SQL pour interroger des bases de données. J'ai appris à écrire des requêtes simples afin d'extraire les informations demandées à partir des tables existantes.",
            appris: "J'ai compris comment les données sont organisées dans une base, et comment utiliser SQL pour y accéder. Cela m'a aussi montré l'importance de bien comprendre la structure des tables pour faire les bonnes requêtes.",
            amelioration: "J'ai réussi à faire les exercices, mais j'ai parfois eu du mal à savoir quelle commande utiliser. Si c'était à refaire, je prendrais plus de temps pour bien analyser la structure de la base avant d'écrire mes requêtes."
          }
        ],
        niveau: "Niveau 1 — Traiter des données structurées"
      },
      {
        num: 2,
        nom: "Analyser statistiquement les données",
        attendus: [
          "AC12.01 — Réaliser que les sources de données ont des caractéristiques propres à considérer (variation, précision, mise à jour…)",
          "AC12.02 — Comprendre qu'une analyse correcte ne peut émaner que de données propres et préparées",
          "AC12.03 — Comprendre l'intérêt des synthèses numériques et graphiques pour décrire une variable statistique",
          "AC12.04 — Comprendre l'intérêt des synthèses numériques et graphiques pour mettre en évidence des liaisons entre variables",
          "AC12.05 — Comprendre l'intérêt de l'utilisation d'un modèle probabiliste",
          "AC12.06 — Appréhender la notion de fluctuation d'échantillonnage, notamment à l'aide de simulations probabilistes"
        ],
        traces: [
          {
            titre: "SAE Datavisualisation : accidents de la route",
            contexte: "SAE en groupe de 4 — Power BI",
            ac: "AC12.04 — Comprendre l'intérêt des synthèses numériques et graphiques pour mettre en évidence des liaisons entre variables",
            fichiers: [
              {
                nom: "Projet Data-Visualisation rapport.docx",
                url: "assets/traces/but1/Projet_Data-Visualisation_rapport.docx"
              }
            ],
            methode: "Dans cette SAE réalisée en groupe de 4, nous devions analyser des données d'accidents. À l'aide du logiciel Power BI, nous avons créé des graphiques pour mieux visualiser les résultats. Nous avons appliqué les compétences vues en TP, notamment pour importer les données, les trier et les représenter visuellement afin de produire un rapport répondant à la problématique que nous avions choisie.",
            appris: "J'ai appris à analyser des données réelles en tenant compte du contexte des accidents (lieu, gravité, fréquence…). Cela m'a permis de mieux comprendre l'utilité de Power BI pour explorer des données nombreuses avant de les analyser.",
            amelioration: "Le travail s'est bien passé, mais nous aurions pu aller plus loin dans l'analyse en croisant plus de variables. Si c'était à refaire, je proposerais d'ajouter des filtres dynamiques pour rendre les résultats encore plus clairs."
          },
          {
            titre: "SAE Statistique descriptive",
            contexte: "SAE en groupe de 6",
            ac: "AC12.03 — Comprendre l'intérêt des synthèses numériques et graphiques pour décrire une variable statistique",
            fichiers: [
              {
                nom: "rapport-final.pdf",
                url: "assets/traces/but1/SAE_stat_descriptive_rapport-final.pdf"
              }
            ],
            methode: "Dans cette SAE en groupe de 6, nous avons analysé des données provenant d'anciens étudiants qui donnaient leur avis sur la formation BUT Science des Données. À partir de ces réponses, nous avons réalisé des représentations graphiques claires pour résumer les opinions recueillies.",
            appris: "J'ai appris à organiser les données pour faire ressortir les avis les plus fréquents et les tendances générales. Cela m'a permis de mieux comprendre comment transmettre efficacement des informations à partir de données brutes.",
            amelioration: "Notre travail de groupe s'est bien déroulé, mais certaines représentations auraient pu être plus lisibles. Si c'était à refaire, je choisirais des graphiques plus simples pour mettre encore mieux en valeur les résultats principaux."
          },
          {
            titre: "TD de statistique inférentielle",
            contexte: "TD",
            ac: "AC12.06 — Appréhender la notion de fluctuation d'échantillonnage",
            fichiers: [
              {
                nom: "photo1.jpg",
                url: "assets/traces/but1/TD_stat_inferentielle_photo1.jpg"
              },
              {
                nom: "photo2.jpg",
                url: "assets/traces/but1/TD_stat_inferentielle_photo2.jpg"
              },
              {
                nom: "photo3.jpg",
                url: "assets/traces/but1/TD_stat_inferentielle_photo3.jpg"
              }
            ],
            methode: "Pendant les TD de statistique inférentielle, nous avons appris à construire des intervalles de fluctuation et de confiance. Ces outils nous ont permis d'interpréter des données selon différentes situations, en utilisant les bonnes formules selon le contexte.",
            appris: "J'ai compris comment résumer un ensemble de données à l'aide d'un intervalle, et comment cela permet de faire des prévisions ou de comparer des résultats. Cela m'a aussi aidé à mieux comprendre les notions d'incertitude et de fiabilité dans l'analyse.",
            amelioration: "Certains exercices étaient complexes au début. Si c'était à refaire, je m'entraînerais plus sur des cas concrets pour mieux choisir le bon type d'intervalle selon la situation."
          }
        ],
        niveau: "Niveau 1 — Mettre en œuvre une analyse descriptive"
      },
      {
        num: 3,
        nom: "Valoriser une production dans un contexte professionnel",
        attendus: [
          "AC13.01 — Prendre connaissance des biais rencontrés dans la mise en place d'une enquête",
          "AC13.02 — Identifier l'importance de contextualiser ses données",
          "AC13.03 — Mesurer l'importance de mettre en évidence des résultats clés par l'utilisation d'indicateurs pertinents",
          "AC13.04 — Lors de la restitution des résultats, mesurer l'importance d'expliciter également la démarche suivie",
          "AC13.05 — Comprendre les intérêts de la data visualisation et de l'infographie",
          "AC13.06 — Mesurer l'importance d'une expression précise et nuancée dans la communication en français et dans une langue étrangère des résultats"
        ],
        traces: [
          {
            titre: "Présentation d'un territoire économique en anglais",
            contexte: "SAE en groupe — Anglais",
            ac: "AC13.06 — Mesurer l'importance d'une expression précise et nuancée dans la communication en français et dans une langue étrangère",
            fichiers: [
              {
                nom: "Affiche Territoire Eco Anglais - Industry.pdf",
                url: "assets/traces/but1/Affiche_Territoire_Eco_Anglais_Industry.pdf"
              }
            ],
            methode: "Dans cette SAE en groupe, nous devions réaliser une affiche sur le secteur industriel du Cantal et la présenter en anglais. Pour cela, nous avons commencé par faire des recherches sur les industries présentes dans le département, puis nous avons préparé le contenu et travaillé sur la traduction et la présentation orale en anglais.",
            appris: "J'ai appris à m'exprimer en anglais à l'écrit pour la réalisation de l'affiche, mais aussi à l'oral pour la présentation. Cela m'a aidé à améliorer mon vocabulaire et ma prononciation sur un sujet technique.",
            amelioration: "Le travail s'est bien passé, mais j'ai parfois eu des hésitations à l'oral. Si c'était à refaire, je m'entraînerais davantage à parler à voix haute pour être plus à l'aise lors de la présentation."
          },
          {
            titre: "Affiche portes ouvertes : le métier de data scientist",
            contexte: "PPP en groupe",
            ac: "AC13.05 — Comprendre les intérêts de la data visualisation et de l'infographie",
            fichiers: [
              {
                nom: "affiche PPP.pdf",
                url: "assets/traces/but1/affiche_PPP.pdf"
              }
            ],
            methode: "En groupe, nous devions créer une affiche pour les portes ouvertes de l'IUT. Le but était de présenter un métier accessible après le BUT Science des Données. Nous avons choisi de parler du métier de data scientist. Nous avons fait des recherches, sélectionné les informations importantes, puis conçu une affiche claire et accessible à un public non expert.",
            appris: "J'ai appris à adapter mon langage et le contenu pour un public large, comme des lycéens ou des parents, afin de leur donner une idée simple mais précise du métier de data scientist.",
            amelioration: "Le travail s'est bien passé, mais on aurait pu encore simplifier certains termes techniques. Si c'était à refaire, je demanderais l'avis d'une personne non experte du sujet pour vérifier que tout est bien compréhensible."
          },
          {
            titre: "SAE d'économie : la plasturgie dans le Cantal",
            contexte: "SAE en binôme",
            ac: "AC13.02 — Identifier l'importance de contextualiser ses données",
            fichiers: [
              {
                nom: "Rapport_SAE_Laval_Dupont-Fauvel.odt",
                url: "assets/traces/but1/Rapport_SAE_Laval_Dupont-Fauvel.odt"
              }
            ],
            methode: "Dans cette SAE en binôme, nous devions étudier un secteur de l'économie du Cantal. Nous avons travaillé sur la plasturgie, en nous concentrant sur l'entreprise Qualipac. En plus de l'échelle locale, nous devions aussi présenter ce secteur au niveau régional et national. Nous avons rassemblé des informations fiables, puis préparé un rapport clair et structuré pour expliquer tout ce que nous avions trouvé.",
            appris: "J'ai appris à adapter mes explications selon le public visé. Il fallait rendre des données économiques compréhensibles, tout en restant précis et informatif.",
            amelioration: "Le travail de recherche s'est bien passé, mais la mise en forme de certaines informations aurait pu être plus visuelle. Si c'était à refaire, je penserais à mieux équilibrer le texte et les supports visuels pour capter davantage l'attention."
          }
        ],
        niveau: "Niveau 1 — Contextualiser et présenter les données"
      }
    ],
    statut: "validée"
  }
];
