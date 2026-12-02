/* =========================================================================
   CONTENU DU PORTFOLIO
   -------------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour changer le texte du site.
   Un texte qui commence par "TODO" n'est PAS affiché sur le site
   (une section entièrement en TODO est masquée), pareil pour un lien vide.
   ========================================================================= */

const PORTFOLIO = {

  /* ---------- Identité ---------- */
  profil: {
    nom: "Elie Laval",
    tagline: "Étudiant en 3e année de BUT Science des données à Aurillac. Je développe des applications web et les bases de données qui les font tourner, du SQL jusqu'à l'interface.",
    dispo: "Recherche un stage de 13 semaines à partir d'avril 2027 · dev web & bases de données",
    cv: "" // ex. "assets/cv/CV_Elie_Laval.pdf" : le bouton n'apparaît que si ce chemin est rempli
  },

  /* ---------- À propos ---------- */
  apropos: {
    paragraphes: [
      "Après un bac STI2D, choisi pour me rapprocher de l'informatique, je suis entré en BUT Science des données à l'IUT d'Aurillac. En 2e année, j'ai pris le parcours VCOD (visualisation et conception d'outils décisionnels) pour faire davantage de programmation. Je suis aussi l'option cybersécurité, propre à l'IUT d'Aurillac.",
      "Ce qui me plaît, c'est construire des outils qui servent vraiment : un site, une API, une requête SQL qui remplace un travail fait à la main. Pendant mon stage au centre hospitalier d'Aurillac, j'ai automatisé le rapport d'activité de la pharmacie à partir de quatre bases Oracle."
    ],
    faits: [
      { label: "Formation", valeur: "BUT Science des données, 3e année, parcours VCOD, option cybersécurité — IUT d'Aurillac" },
      { label: "Recherche", valeur: "Stage de 13 semaines à partir d'avril 2027" },
      { label: "Domaines", valeur: "Développement web, bases de données" },
      { label: "Localisation", valeur: "Aurillac, Cantal" }
    ]
  },

  /* ---------- Compétences ---------- */
  competences: [
    { categorie: "Développement web",  items: ["HTML", "CSS", "JavaScript", "PHP", "FastAPI", "Flask"] },
    { categorie: "Langages",           items: ["Python", "SQL", "Java", "R"] },
    { categorie: "Bases de données",   items: ["PostgreSQL", "Oracle", "SQLite", "MongoDB", "Neo4j"] },
    { categorie: "Outils",             items: ["Git / GitHub", "Qlik Sense", "Power BI", "Talend", "UML (draw.io)"] }
  ],

  /* ---------- Projets ----------
     id       : identifiant unique (sert pour l'URL projet.html?id=...)
     tags     : technos ; des filtres apparaissent automatiquement à partir de 6 projets
     image    : chemin vers une image dans assets/img/ (optionnel)
     liens    : { github: "...", demo: "..." } (optionnels)
     details  : sections affichées sur la page du projet
  */
  projets: [
    {
      id: "stage-ch-aurillac",
      titre: "Rapport d'activité automatisé pour une pharmacie hospitalière",
      contexte: "Stage — Centre hospitalier d'Aurillac",
      resume: "Le rapport annuel de la pharmacie (une cinquantaine d'indicateurs) était fait à la main. Je l'ai automatisé avec des requêtes SQL sur quatre bases Oracle et des tableaux de bord Qlik Sense.",
      tags: ["SQL", "Oracle", "Qlik Sense", "Python"],
      image: "",
      liens: {},
      details: [
        { titre: "Contexte", texte: "Pendant mon stage de 2e année au service informatique du centre hospitalier Henri Mondor d'Aurillac, j'ai travaillé pour la pharmacie de l'hôpital (PUI). Chaque année, elle doit produire un rapport d'activité standard d'une cinquantaine d'indicateurs, jusque-là construit à la main à partir de plusieurs logiciels." },
        { titre: "Ce que j'ai fait", texte: "J'ai exploré quatre bases Oracle volumineuses et peu documentées pour retrouver où se trouvait chaque information, listé les indicateurs à partir du fichier de référence de la pharmacie, écrit et testé les requêtes SQL dans Oracle SQL Developer, puis chargé les données dans Qlik Sense pour construire les tableaux de bord. J'ai aussi préparé la migration des données produits vers un nouveau logiciel, avec une grosse requête SQL de correspondance et un script Python qui alimente automatiquement le fichier Excel attendu." },
        { titre: "Résultat", texte: "Les indicateurs se calculent automatiquement à partir des bases, au lieu d'être recomptés chaque année. Le travail a continué pendant un CDD de deux mois à l'été 2026 au même service." }
      ]
    },
    {
      id: "gamescope",
      titre: "GameScope, tableau de bord des jeux Steam",
      contexte: "Projet de cours — Programmation web",
      resume: "Une application web qui interroge l'API SteamSpy et affiche les jeux, leurs joueurs, leurs prix et leurs promotions, avec un petit serveur Python qui gère le cache et les limites de l'API.",
      tags: ["JavaScript", "Python", "Flask", "API"],
      image: "",
      liens: {},
      details: [
        { titre: "Contexte", texte: "Projet de programmation web de 3e année : construire un tableau de bord à partir d'une vraie API publique." },
        { titre: "Ce que j'ai fait", texte: "L'interface est en HTML, CSS et JavaScript. Comme l'API SteamSpy n'autorise pas les appels directs depuis un navigateur, j'ai écrit un serveur intermédiaire en Python (Flask) : il gère l'accès (CORS), garde chaque réponse en cache 24 h et limite les appels à une requête par seconde pour respecter les règles de l'API. Une seconde version du tableau de bord se concentre sur les prix et les promotions." },
        { titre: "Ce que j'en retiens", texte: "Une API ne s'utilise pas toujours directement depuis une page web : il faut lire sa documentation et concevoir l'architecture autour de ses contraintes." }
      ]
    },
    {
      id: "site-cartes",
      titre: "Site de cartes à collectionner",
      contexte: "Projet tutoré — groupe de 5",
      resume: "Un site où l'on ouvre des boosters et où l'on construit sa collection, avec plus de 50 cartes originales et une base de données SQL derrière.",
      tags: ["HTML", "CSS", "JavaScript", "SQL"],
      image: "",
      liens: {},
      details: [
        { titre: "Contexte", texte: "Projet tutoré de 2e année réalisé en groupe de 5 : imaginer et développer un site de cartes à collectionner en ligne." },
        { titre: "Ce que nous avons fait", texte: "Nous avons créé plus de 50 cartes originales, conçu la base de données SQL et développé le site en HTML, CSS et JavaScript : ouverture de boosters, constitution d'une collection. Les fonctionnalités ont été réparties entre les membres du groupe." },
        { titre: "Ce que j'en retiens", texte: "Bien définir les fonctionnalités et le fonctionnement du site avant de coder fait gagner beaucoup de temps quand on travaille à cinq." }
      ]
    },
    {
      id: "guerre-des-chats",
      titre: "« La guerre des chats », une API et son interface",
      contexte: "Projet de cours — Programmation web",
      resume: "Ma propre API REST en Python (FastAPI, SQLite, authentification JWT) et l'interface web qui l'utilise, après un premier Pokédex construit sur une API existante.",
      tags: ["Python", "FastAPI", "SQLite", "JavaScript"],
      image: "",
      liens: {},
      details: [
        { titre: "Contexte", texte: "Devoir de programmation web de 2e année en deux parties : consommer une API existante, puis créer la sienne." },
        { titre: "Ce que j'ai fait", texte: "D'abord un Pokédex en JavaScript qui interroge la PokéAPI (Fetch, manipulation du DOM). Ensuite « La guerre des chats » : une API REST écrite avec FastAPI, une base SQLite et une authentification par jeton JWT, reliée à une interface web." },
        { titre: "Ce que j'en retiens", texte: "Comment le front-end et le back-end échangent des données, et l'intérêt de tester les échanges régulièrement pour repérer les erreurs tôt." }
      ]
    }
  ],

  /* ---------- Parcours (du plus récent au plus ancien) ---------- */
  parcours: [
    { periode: "Juillet — août 2026", titre: "CDD, service informatique", lieu: "Centre hospitalier Henri Mondor, Aurillac", texte: "Deux mois sur les applications Qlik Sense et les projets de données liés au système d'information de l'hôpital." },
    { periode: "2026 · 9 semaines", titre: "Stage de 2e année, service informatique", lieu: "Centre hospitalier Henri Mondor, Aurillac", texte: "Automatisation du rapport d'activité de la pharmacie (SQL Oracle, Qlik Sense) et préparation de la migration de ses données vers un nouveau logiciel." },
    { periode: "2024 — 2027", titre: "BUT Science des données, parcours VCOD, option cybersécurité", lieu: "IUT d'Aurillac", texte: "Programmation, bases de données, développement web, statistiques, conception d'outils décisionnels et cybersécurité." },
    { periode: "2024", titre: "Bac STI2D, option SIN, mention très bien", lieu: "", texte: "Sciences et technologies de l'industrie et du développement durable, option systèmes d'information et numérique, choisie pour me rapprocher de l'informatique." }
  ],

  /* ---------- Passions ----------
     icone : nom d'une icône définie dans main.js (ICONES)
  */
  passions: [
    { icone: "etoile",   titre: "Ciel de nuit",     texte: "Perséides depuis le col de Néronne, éclipses : le Cantal a de très bons ciels, d'où le fond de ce site." },
    { icone: "montagne", titre: "Montagne",         texte: "Sorties dans les monts du Cantal, et de plus en plus avec l'appareil photo." },
    { icone: "manette",  titre: "Jeux vidéo",       texte: "Joueur depuis toujours ; j'ai co-organisé une game jam d'une quinzaine de participants et monté son serveur Discord." },
    { icone: "anime",    titre: "Anime",            texte: "My Hero Academia en tête. Ça m'a même donné l'idée d'un petit jeu de combat au tour par tour en Python." },
    { icone: "voiture",  titre: "Sport automobile", texte: "Je suis les courses et je m'intéresse de près aux voitures sportives." }
  ],

  /* ---------- Contact ----------
     Un lien vide ou contenant "TODO" n'est pas affiché.
  */
  contact: {
    texte: "Je cherche un stage de 13 semaines à partir d'avril 2027, en développement web ou en bases de données. Une question, une offre ? Écrivez-moi.",
    email: "elie.laval15@gmail.com", // affiché en clair et en bouton principal
    liens: [
      { label: "GitHub",   url: "https://github.com/team-Laval15" }
    ]
  }
};
