// ===== 1. TES RUBRIQUES =====
const rubriques = {
  films:   { nom: "Films",   emoji: "🎬" },
  livres:  { nom: "Livres",  emoji: "📚" },
  visites: { nom: "Visites", emoji: "🏛️" },
  jeux:    { nom: "Jeux",    emoji: "🎮" }
};

// ===== 2. TES CONTENUS =====
// Pour en ajouter un : copie un bloc { ... }, change l'id (unique, sans espace) et les valeurs.
// "infos" contient les détails complémentaires : tu peux y mettre ce que tu veux !
const contenus = [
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
    id: "prime-time",
    titre: "Prime Time",
    categorie: "films",
    date: "2026-11-01",
    note: 2,
    infos: {
      "Réalisateur": "Lance Oppenheim ",
      "Année de sortie": "2026"
    },
    avis: "Je me suis endormie, interssant les 15 dernières minutes"
  },
    {
    id: "tant-que-fleuriront-les-citronniers",
    titre: "Tant que fleuriront les citronniers",
    categorie: "livres",
    date: "2026-11-01",
    note: 5,
    infos: {
      "Réalisateur": " Zoulfa Katouh",
      "Année de sortie": "2023"
    },
    avis: "Exellent"
  },
];

// ===== 3. OUTILS =====
const app = document.getElementById("app");

function etoiles(note) {
  return "★".repeat(note) + "☆".repeat(5 - note);
}

function formaterDate(date) {
  return new Date(date).toLocaleDateString("fr-FR");
}

// ===== 4. LES TROIS ÉCRANS =====

// Écran 1 : accueil avec uniquement les rubriques
function afficherAccueil() {
  let html = `
    <p class="intro">Choisis une rubrique pour parcourir ce que j'ai vu, lu, visité et joué.</p>
    <div class="rubriques">
  `;

  for (const cle in rubriques) {
    const r = rubriques[cle];
    const nombre = contenus.filter(c => c.categorie === cle).length;
    html += `
      <a class="rubrique ${cle}" href="#${cle}">
        <span class="emoji">${r.emoji}</span>
        <h2>${r.nom}</h2>
        <span class="compteur">${nombre} contenu${nombre > 1 ? "s" : ""}</span>
      </a>
    `;
  }

  html += "</div>";
  app.innerHTML = html;
}

// Écran 2 : liste des contenus d'une rubrique
function afficherListe(cle) {
  const r = rubriques[cle];
  const elements = contenus
    .filter(c => c.categorie === cle)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  let html = `
    <a class="retour" href="#">← Retour aux rubriques</a>
    <h2 class="titre-rubrique">${r.emoji} ${r.nom}</h2>
  `;

  if (elements.length === 0) {
    html += '<p class="vide">Rien ici pour le moment.</p>';
  } else {
    html += '<ul class="liste">';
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

// Écran 3 : détail d'un contenu
function afficherDetail(cle, id) {
  const c = contenus.find(x => x.id === id && x.categorie === cle);

  if (!c) {
    app.innerHTML = `
      <a class="retour" href="#">← Retour aux rubriques</a>
      <p class="vide">Contenu introuvable.</p>
    `;
    return;
  }

  const r = rubriques[cle];

  // On transforme l'objet "infos" en liste de détails
  let infosHtml = "";
  for (const label in c.infos) {
    infosHtml += `<dt>${label}</dt><dd>${c.infos[label]}</dd>`;
  }

  app.innerHTML = `
    <a class="retour" href="#${cle}">← Retour à ${r.nom}</a>
    <article class="detail ${cle}">
      <h2>${r.emoji} ${c.titre}</h2>
      <p>Consommé le ${formaterDate(c.date)}</p>
      <p class="etoiles">${etoiles(c.note)}</p>
      <dl>${infosHtml}</dl>
      <h3>Mon avis</h3>
      <p>${c.avis}</p>
    </article>
  `;
}

// ===== 5. NAVIGATION =====
// L'adresse après le # décide de l'écran : "" = accueil, "films" = liste, "films/inception" = détail
function naviguer() {
  const adresse = location.hash.slice(1);
  const [cle, id] = adresse.split("/");

  if (!cle || !rubriques[cle]) {
    afficherAccueil();
  } else if (!id) {
    afficherListe(cle);
  } else {
    afficherDetail(cle, id);
  }

  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", naviguer);
naviguer();