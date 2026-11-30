// ---------- mes données ----------

// les rubriques : la clé (films, livres...) doit être la même
// que le champ "categorie" des contenus plus bas
const rubriques = {
  films:   { nom: "Films",   emoji: "🎬" },
  livres:  { nom: "Livres",  emoji: "📚" },
  visites: { nom: "Visites", emoji: "🏛️" },
  jeux:    { nom: "Jeux",    emoji: "🎮" }
};

// pour ajouter un contenu : copier un bloc { ... } et mettre une virgule entre deux blocs
// id : unique, sans espace ni accent ni majuscule (il sert dans l'adresse de la page)
// date : au format "AAAA-MM-JJ"
// note : de 0 à 5, sans guillemets
// infos : les détails de la fiche, on peut mettre ce qu'on veut
const contenus = [

  // ----- films -----
  {
    id: "inception",
    titre: "Inception",
    categorie: "films",
    date: "2024-03-12",
    note: 5,
    infos: {
      "Réalisateur": "Christopher Nolan",
      "Année de sortie": "2010",
      "Genre": "Science-fiction",
      "Vu où": "Au cinéma"
    },
    avis: "Un film qui fait réfléchir, la musique est incroyable."
  },
  {
    id: "prime-time",
    titre: "Prime Time",
    categorie: "films",
    date: "2026-11-01",
    note: 2,
    infos: {
      "Réalisateur": "Lance Oppenheim",
      "Année de sortie": "2026"
    },
    avis: "Je me suis endormie, intéressant les 15 dernières minutes."
  },
  {
    id: "amelie-poulain",
    titre: "Le Fabuleux Destin d'Amélie Poulain",
    categorie: "films",
    date: "2026-10-12",
    note: 5,
    infos: {
      "Réalisateur": "Jean-Pierre Jeunet",
      "Année de sortie": "2001",
      "Genre": "Comédie romantique"
    },
    avis: "Poétique et chaleureux, parfait pour un dimanche pluvieux."
  },
  {
    id: "intouchables",
    titre: "Intouchables",
    categorie: "films",
    date: "2025-12-27",
    note: 4,
    infos: {
      "Réalisateurs": "Olivier Nakache et Éric Toledano",
      "Année de sortie": "2011",
      "Genre": "Comédie dramatique"
    },
    avis: "Drôle et touchant, je l'ai revu avec plaisir."
  },
  {
    id: "titanic",
    titre: "Titanic",
    categorie: "films",
    date: "2025-08-14",
    note: 4,
    infos: {
      "Réalisateur": "James Cameron",
      "Année de sortie": "1997",
      "Genre": "Drame romantique"
    },
    avis: "Long, mais on ne s'ennuie pas. Les décors sont superbes."
  },
  {
    id: "roi-lion",
    titre: "Le Roi Lion",
    categorie: "films",
    date: "2025-05-03",
    note: 5,
    infos: {
      "Réalisateurs": "Roger Allers et Rob Minkoff",
      "Année de sortie": "1994",
      "Genre": "Animation"
    },
    avis: "Un classique de mon enfance, la bande-son me donne des frissons."
  },
  {
    id: "parasite",
    titre: "Parasite",
    categorie: "films",
    date: "2025-02-22",
    note: 5,
    infos: {
      "Réalisateur": "Bong Joon-ho",
      "Année de sortie": "2019",
      "Genre": "Thriller"
    },
    avis: "Une mise en scène brillante et un scénario qui surprend."
  },

  // ----- livres -----
  {
    id: "petit-prince",
    titre: "Le Petit Prince",
    categorie: "livres",
    date: "2024-02-03",
    note: 4,
    infos: {
      "Auteur": "Antoine de Saint-Exupéry",
      "Année de publication": "1943",
      "Pages": "96"
    },
    avis: "Court, simple et profond. À relire à chaque âge."
  },
  {
    id: "l-etranger",
    titre: "L'Étranger",
    categorie: "livres",
    date: "2026-09-18",
    note: 4,
    infos: {
      "Auteur": "Albert Camus",
      "Année de publication": "1942",
      "Genre": "Roman"
    },
    avis: "Un style très sec, qui laisse mal à l'aise. On y repense longtemps après."
  },
  {
    id: "harry-potter-1",
    titre: "Harry Potter à l'école des sorciers",
    categorie: "livres",
    date: "2026-07-05",
    note: 5,
    infos: {
      "Auteur": "J. K. Rowling",
      "Année de publication": "1997",
      "Genre": "Fantasy"
    },
    avis: "Une relecture nostalgique, j'ai tout de suite retrouvé l'ambiance."
  },
  {
    id: "1984",
    titre: "1984",
    categorie: "livres",
    date: "2026-03-29",
    note: 5,
    infos: {
      "Auteur": "George Orwell",
      "Année de publication": "1949",
      "Genre": "Dystopie"
    },
    avis: "Glaçant, et malheureusement encore très actuel."
  },
  {
    id: "les-miserables",
    titre: "Les Misérables",
    categorie: "livres",
    date: "2025-11-10",
    note: 4,
    infos: {
      "Auteur": "Victor Hugo",
      "Année de publication": "1862",
      "Genre": "Roman classique"
    },
    avis: "Énorme, avec beaucoup de digressions, mais les personnages sont inoubliables."
  },
  {
    id: "fahrenheit-451",
    titre: "Fahrenheit 451",
    categorie: "livres",
    date: "2025-06-21",
    note: 4,
    infos: {
      "Auteur": "Ray Bradbury",
      "Année de publication": "1953",
      "Genre": "Science-fiction"
    },
    avis: "Une idée forte et une lecture rapide, j'ai fini en deux soirs."
  },
  {
    id: "le-parfum",
    titre: "Le Parfum",
    categorie: "livres",
    date: "2025-01-18",
    note: 3,
    infos: {
      "Auteur": "Patrick Süskind",
      "Année de publication": "1985",
      "Genre": "Roman historique"
    },
    avis: "Les descriptions d'odeurs sont très réussies, la fin m'a un peu perdue."
  },

  // ----- visites -----
  {
    id: "palais-des-papes",
    titre: "Palais des Papes",
    categorie: "visites",
    date: "2024-04-20",
    note: 5,
    infos: {
      "Lieu": "Avignon",
      "Durée de la visite": "2 h 30",
      "Prix": "13 €"
    },
    avis: "Impressionnant, surtout la vue depuis les toits."
  },
  {
    id: "pont-du-gard",
    titre: "Pont du Gard",
    categorie: "visites",
    date: "2026-08-09",
    note: 5,
    infos: {
      "Lieu": "Vers-Pont-du-Gard (Gard)",
      "Type": "Monument antique",
      "Durée de la visite": "Une demi-journée"
    },
    avis: "On se baigne dans le Gardon juste à côté, c'est un super moment l'été."
  },
  {
    id: "arenes-de-nimes",
    titre: "Arènes de Nîmes",
    categorie: "visites",
    date: "2026-05-16",
    note: 4,
    infos: {
      "Lieu": "Nîmes (Gard)",
      "Type": "Amphithéâtre romain",
      "Durée de la visite": "1 h 30"
    },
    avis: "Très bien conservées, l'audioguide est bien fait."
  },
  {
    id: "gorges-du-verdon",
    titre: "Gorges du Verdon",
    categorie: "visites",
    date: "2025-07-26",
    note: 5,
    infos: {
      "Lieu": "Provence",
      "Type": "Site naturel",
      "Durée de la visite": "Une journée"
    },
    avis: "L'eau est d'un bleu incroyable. On a fait le tour en pédalo."
  },
  {
    id: "mont-saint-michel",
    titre: "Mont-Saint-Michel",
    categorie: "visites",
    date: "2025-04-05",
    note: 4,
    infos: {
      "Lieu": "Manche (Normandie)",
      "Type": "Abbaye",
      "Durée de la visite": "Une demi-journée"
    },
    avis: "Magnifique, mais beaucoup de monde. Y aller tôt le matin."
  },
  {
    id: "louvre",
    titre: "Musée du Louvre",
    categorie: "visites",
    date: "2024-10-12",
    note: 4,
    infos: {
      "Lieu": "Paris",
      "Type": "Musée",
      "Durée de la visite": "4 heures"
    },
    avis: "Trop grand pour tout voir en une fois, il faut choisir ses salles."
  },
  {
    id: "versailles",
    titre: "Château de Versailles",
    categorie: "visites",
    date: "2024-06-08",
    note: 4,
    infos: {
      "Lieu": "Versailles (Yvelines)",
      "Type": "Château et jardins",
      "Durée de la visite": "Une journée"
    },
    avis: "La galerie des Glaces vaut le détour, et les jardins sont immenses."
  },

  // ----- jeux -----
  {
    id: "zelda-botw",
    titre: "Zelda : Breath of the Wild",
    categorie: "jeux",
    date: "2024-01-15",
    note: 5,
    infos: {
      "Studio": "Nintendo",
      "Plateforme": "Switch",
      "Durée": "Environ 80 heures"
    },
    avis: "Une liberté d'exploration rare."
  },
  {
    id: "minecraft",
    titre: "Minecraft",
    categorie: "jeux",
    date: "2026-06-14",
    note: 4,
    infos: {
      "Studio": "Mojang",
      "Année de sortie": "2011",
      "Plateforme": "PC et consoles"
    },
    avis: "On peut y passer des heures sans voir le temps passer."
  },
  {
    id: "mario-kart-8",
    titre: "Mario Kart 8 Deluxe",
    categorie: "jeux",
    date: "2026-04-11",
    note: 5,
    infos: {
      "Studio": "Nintendo",
      "Plateforme": "Switch",
      "Mode": "Multijoueur"
    },
    avis: "Parfait entre amis, les parties finissent toujours en fous rires."
  },
  {
    id: "animal-crossing",
    titre: "Animal Crossing : New Horizons",
    categorie: "jeux",
    date: "2025-10-04",
    note: 4,
    infos: {
      "Studio": "Nintendo",
      "Année de sortie": "2020",
      "Plateforme": "Switch"
    },
    avis: "Très reposant, idéal pour décompresser après une journée chargée."
  },
  {
    id: "stardew-valley",
    titre: "Stardew Valley",
    categorie: "jeux",
    date: "2025-09-07",
    note: 5,
    infos: {
      "Studio": "ConcernedApe",
      "Année de sortie": "2016",
      "Plateforme": "PC et consoles"
    },
    avis: "Je voulais juste planter trois navets, j'y ai passé des semaines."
  },
  {
    id: "les-sims-4",
    titre: "Les Sims 4",
    categorie: "jeux",
    date: "2025-03-16",
    note: 3,
    infos: {
      "Studio": "Maxis",
      "Année de sortie": "2014",
      "Plateforme": "PC"
    },
    avis: "Amusant au début, mais je me suis un peu lassée."
  },
  {
    id: "tetris",
    titre: "Tetris",
    categorie: "jeux",
    date: "2024-08-03",
    note: 4,
    infos: {
      "Créateur": "Alexey Pajitnov",
      "Année de sortie": "1984",
      "Plateforme": "Toutes"
    },
    avis: "Toujours aussi addictif, un classique qui ne vieillit pas."
  }
];

// ---------- petites fonctions ----------

const app = document.getElementById("app");
const menu = document.getElementById("menu");

// 4 devient ★★★★☆
function etoiles(note) {
  return "★".repeat(note) + "☆".repeat(5 - note);
}

// "2024-03-12" devient "12/03/2024"
function formaterDate(date) {
  return new Date(date).toLocaleDateString("fr-FR");
}

// note moyenne d'une liste de contenus, avec une virgule (ex : 4,3)
function moyenne(liste) {
  if (liste.length === 0) return "-";
  const somme = liste.reduce((total, c) => total + c.note, 0);
  return (somme / liste.length).toFixed(1).replace(".", ",");
}

// le menu du haut, la page en cours est mise en avant
function afficherMenu(actif) {
  let html = `<a href="#" class="${actif ? "" : "actif"}">Accueil</a>`;

  for (const cle in rubriques) {
    const r = rubriques[cle];
    html += `<a href="#${cle}" class="${cle === actif ? "actif" : ""}">${r.emoji} ${r.nom}</a>`;
  }

  menu.innerHTML = html;
}

// ---------- les pages ----------

// accueil : le grand bloc du haut puis les cartes des rubriques
function afficherAccueil() {
  let html = `
    <section class="accueil-haut">
      <p class="sur-titre">Mon carnet</p>
      <h1>Ce que j'ai vu, lu,<br>visité et joué</h1>
      <p class="accroche">Un petit journal de bord de mes découvertes, avec mes notes et mes avis.</p>
      <div class="chiffres">
        <div><strong>${contenus.length}</strong><span>contenus</span></div>
        <div><strong>${Object.keys(rubriques).length}</strong><span>rubriques</span></div>
        <div><strong>${moyenne(contenus)}</strong><span>note moyenne</span></div>
      </div>
    </section>

    <div class="rubriques">
  `;

  for (const cle in rubriques) {
    const r = rubriques[cle];
    const nombre = contenus.filter(c => c.categorie === cle).length;

    html += `
      <a class="rubrique ${cle}" href="#${cle}">
        <span class="pastille">${r.emoji}</span>
        <h2>${r.nom}</h2>
        <span class="compteur">${nombre} contenu${nombre > 1 ? "s" : ""}</span>
        <span class="fleche">→</span>
      </a>
    `;
  }

  html += "</div>";
  app.innerHTML = html;
}

// liste d'une rubrique, du plus récent au plus ancien
function afficherListe(cle) {
  const r = rubriques[cle];
  const elements = contenus
    .filter(c => c.categorie === cle)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  let html = `
    <a class="retour" href="#">← Retour à l'accueil</a>
    <section class="bandeau ${cle}">
      <span class="grand-emoji">${r.emoji}</span>
      <div>
        <h1>${r.nom}</h1>
        <p>${elements.length} contenu${elements.length > 1 ? "s" : ""} · note moyenne ${moyenne(elements)}</p>
      </div>
    </section>
  `;

  if (elements.length === 0) {
    html += '<p class="vide">Rien ici pour le moment.</p>';
  } else {
    html += `<ul class="liste ${cle}">`;

    elements.forEach(c => {
      html += `
        <li>
          <a href="#${cle}/${c.id}">
            <span class="gauche">
              ${c.titre}
              <small>${formaterDate(c.date)}</small>
            </span>
            <span class="etoiles">${etoiles(c.note)}</span>
          </a>
        </li>
      `;
    });

    html += "</ul>";
  }

  app.innerHTML = html;
}

// fiche d'un contenu
function afficherDetail(cle, id) {
  const c = contenus.find(x => x.id === id && x.categorie === cle);

  // si l'id ne correspond à rien (faute de frappe, mauvais id...)
  if (!c) {
    app.innerHTML = `
      <a class="retour" href="#">← Retour à l'accueil</a>
      <p class="vide">Contenu introuvable.</p>
    `;
    return;
  }

  const r = rubriques[cle];

  // on transforme les "infos" en lignes nom / valeur
  let infosHtml = "";
  for (const libelle in c.infos) {
    infosHtml += `<dt>${libelle}</dt><dd>${c.infos[libelle]}</dd>`;
  }

  app.innerHTML = `
    <a class="retour" href="#${cle}">← Retour à ${r.nom}</a>
    <article class="detail ${cle}">
      <div class="detail-haut">
        <span class="grand-emoji">${r.emoji}</span>
        <p class="etiquette">${r.nom}</p>
        <h1>${c.titre}</h1>
        <p class="etoiles">${etoiles(c.note)}</p>
      </div>
      <div class="detail-corps">
        <p class="date">Consommé le ${formaterDate(c.date)}</p>
        <dl>${infosHtml}</dl>
        <h3>Mon avis</h3>
        <blockquote>${c.avis}</blockquote>
      </div>
    </article>
  `;
}

// ---------- navigation ----------

// on regarde ce qu'il y a après le # dans l'adresse :
//   rien              -> accueil
//   #films            -> liste des films
//   #films/prime-time -> fiche de Prime Time
function naviguer() {
  const adresse = location.hash.slice(1);
  const [cle, id] = adresse.split("/");
  const rubriqueValide = cle && rubriques[cle];

  afficherMenu(rubriqueValide ? cle : null);

  if (!rubriqueValide) {
    afficherAccueil();
  } else if (!id) {
    afficherListe(cle);
  } else {
    afficherDetail(cle, id);
  }

  window.scrollTo(0, 0);
}

// on relance à chaque changement d'adresse, et une fois au chargement
window.addEventListener("hashchange", naviguer);
naviguer();