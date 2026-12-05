/* ==========================================================================
   Dar Taalim — Script JavaScript principal (conforme au cours FSSM)
   Contient la source de vérité des tarifs (TARIFS), les parcours FSSM,
   le catalogue des professeurs et les interactions des pages publiques.
   ========================================================================== */

/* Source de vérité unique des tarifs Dar Taalim */
const TARIFS = {
  semainesParMois: 4,
  dureeEssaiMinutes: 45,
  niveaux: [
    {
      id: "college",
      label: "Collège",
      min: 100,
      max: 130,
      reference: 110,
      detail: "Maths, Français, Anglais"
    },
    {
      id: "lycee",
      label: "Lycée",
      min: 120,
      max: 150,
      reference: 130,
      detail: "Maths, Physique, Langues"
    },
    {
      id: "universite",
      label: "Université (Licence S1–S6)",
      min: 140,
      max: 170,
      reference: 150,
      detail: "Maths, Info, Physique"
    }
  ],
  formules: [
    {
      id: "decouverte",
      nom: "Découverte",
      badge: "",
      recommandee: false,
      seancesParSemaine: 1,
      seancesLabel: "1 séance / semaine",
      prixHoraireRef: 110,
      filtrePrixMax: 130,
      avantages: [
        "1 séance hebdomadaire de 1 h",
        "Bilan initial des acquis inclus",
        "Sans engagement, modifiable librement"
      ]
    },
    {
      id: "standard",
      nom: "Standard",
      badge: "Recommandée",
      recommandee: true,
      seancesParSemaine: 2,
      seancesLabel: "2 séances / semaine",
      prixHoraireRef: 130,
      filtrePrixMax: 150,
      avantages: [
        "2 séances hebdomadaires de 1 h",
        "Plan de révision personnalisé",
        "Bilans mensuels et exercices corrigés"
      ]
    },
    {
      id: "intensif",
      nom: "Intensif",
      badge: "Prépa Examens",
      recommandee: false,
      seancesParSemaine: 3,
      seancesLabel: "3 à 4 séances / semaine",
      prixHoraireRef: 150,
      filtrePrixMax: 170,
      avantages: [
        "3 à 4 séances hebdomadaires",
        "Préparation ciblée Bac et partiels",
        "Annales corrigées et suivi prioritaire"
      ]
    }
  ]
};

/* Formate un montant entier en dirhams avec séparateur de milliers */
function formaterMontantDH(montant) {
  const entier = parseInt(montant, 10);
  if (!(entier >= 0)) {
    return "0";
  }
  const chaine = "" + entier;
  let resultat = "";
  let compteur = 0;
  for (let i = chaine.length - 1; i >= 0; i--) {
    resultat = chaine.charAt(i) + resultat;
    compteur = compteur + 1;
    if (compteur % 3 === 0 && i > 0) {
      resultat = " " + resultat;
    }
  }
  return resultat;
}

/* Calcule un tarif horaire selon le mode choisi ("en-ligne" ou "domicile") */
function calculerTarifMode(prixHoraire, mode) {
  const base = parseInt(prixHoraire, 10);
  if (mode === "domicile") {
    return parseInt((base * 110 + 50) / 100, 10);
  }
  return base;
}

/* Calcule le tarif mensuel de départ d'une formule */
function calculerMensuelFormule(formule, mode) {
  const horaire = calculerTarifMode(formule.prixHoraireRef, mode);
  return formule.seancesParSemaine * TARIFS.semainesParMois * horaire;
}

/* Tableau des 7 filières FSSM et de leurs branches */
const filieresFSSM = [
  {
    nom: "Licence — 1re année",
    groupes: [
      {
        titre: "Tronc commun",
        branches: [
          "Biologie et Géologie (BG)",
          "Informatique (INFO)",
          "Mathématiques et Informatique (MI)",
          "Physique et Chimie (PC)"
        ]
      }
    ]
  },
  {
    nom: "Licence — 2e année",
    groupes: [
      {
        titre: "Parcours de 2e année",
        branches: [
          "BioScience",
          "Chimie",
          "Géosciences",
          "Informatique",
          "Informatique Appliquée",
          "Mathématiques",
          "Physique"
        ]
      }
    ]
  },
  {
    nom: "Licence — 3e année",
    groupes: [
      {
        titre: "Filières de spécialité",
        branches: [
          "Biologie",
          "Chimie",
          "Géologie",
          "Informatique",
          "Mathématiques",
          "Physique"
        ]
      }
    ]
  },
  {
    nom: "Masters",
    groupes: [
      {
        titre: "Masters scientifiques et techniques",
        branches: [
          "Chimie des Matériaux Organiques et Inorganiques (CMOI)",
          "Contrôle Informatique Industrielle Signaux et Systèmes (C2I2S)",
          "Énergétique et Environnement (EE)",
          "Géorisques Géomatique Géomatériaux (4GEO)",
          "Géosciences Appliquées aux Ressources Minérales (GARMINE)",
          "Ingénierie des Produits Alimentaires et Cosmétiques (IPAC)",
          "Ingénierie des Systèmes d'Information (ISI)",
          "Intelligence Artificielle (IA)",
          "Physique des Hautes Énergies et Astronomie (PHEA2S)",
          "Sciences Mathématiques et Applications (SMA)",
          "Cybersécurité et Défense des Infrastructures Numériques"
        ]
      }
    ]
  },
  {
    nom: "Parcours Excellence",
    groupes: [
      {
        titre: "Licence d'excellence",
        branches: [
          "Efficacité énergétique et énergies vertes (3EV)",
          "Analyse, Métrologie et Qualité (AMQ)",
          "Ingénierie et Conduite des BTP (ICBTP)",
          "Sciences et Techniques de Dessalement des Eaux (ST-DESS)",
          "Technologies de Traitement et Valorisation des Déchets (VALDEC)",
          "Optique et Optométrie (OO)"
        ]
      },
      {
        titre: "Masters Excellence",
        branches: [
          "Ingénierie de la Métrologie et de la Qualité (IMQ)",
          "Ingénierie de Traitement des Déchets (INGEVAD)",
          "Ingénierie des Projets de Construction Durable (ICPCD)",
          "Ingénierie du dessalement des eaux (ING-DESS)",
          "Ingénierie d'Efficacité Énergétique (ING-3EVM)"
        ]
      }
    ]
  },
  {
    nom: "Modules transversaux",
    groupes: [
      {
        titre: "Compétences numériques et méthodologie",
        branches: [
          "Excel avancé",
          "Culture entrepreneuriale et communication (Masters S2)",
          "Méthodologie de recherche scientifique (Masters S2)",
          "S6 - M7 Culture entrepreneuriale",
          "S5 - Système de Gestion de Contenu (CMS)",
          "M1 - Intelligence Artificielle et Applications"
        ]
      }
    ]
  },
  {
    nom: "Langues étrangères",
    groupes: [
      {
        titre: "Modules de français et d'anglais",
        branches: [
          "S3 - M7 Langue étrangère (Français)",
          "S4 - M7 Langue étrangère (Français)",
          "S5 - M7 Langue étrangère (Anglais)",
          "S6 - M7 Langue étrangère (Anglais)",
          "Parcours d'Excellence S5 - Anglais",
          "Masters S1 - M7 Langue étrangère (Anglais)"
        ]
      }
    ]
  }
];

/* Catalogue des 10 professeurs vérifiés affichés dans la recherche */
const professeursDemo = [
  {
    nom: "Pr. Salma El Amrani",
    initiales: "SE",
    matiere: "Maths",
    ville: "Marrakech",
    niveau: "Licence S1–S6",
    mode: "En ligne",
    prix: 140,
    note: "4.9 / 5"
  },
  {
    nom: "Pr. Youssef Benali",
    initiales: "YB",
    matiere: "Informatique",
    ville: "Casablanca",
    niveau: "Licence S1–S6",
    mode: "En ligne",
    prix: 160,
    note: "5.0 / 5"
  },
  {
    nom: "Pr. Nadia Tazi",
    initiales: "NT",
    matiere: "Physique",
    ville: "Rabat",
    niveau: "Lycée",
    mode: "À domicile",
    prix: 150,
    note: "4.8 / 5"
  },
  {
    nom: "Pr. Karim Idrissi",
    initiales: "KI",
    matiere: "Chimie",
    ville: "Marrakech",
    niveau: "Lycée",
    mode: "À domicile",
    prix: 130,
    note: "4.7 / 5"
  },
  {
    nom: "Pr. Hind Chraïbi",
    initiales: "HC",
    matiere: "Français",
    ville: "Casablanca",
    niveau: "Collège",
    mode: "En ligne",
    prix: 110,
    note: "4.9 / 5"
  },
  {
    nom: "Pr. Omar Berrada",
    initiales: "OB",
    matiere: "Anglais",
    ville: "Tanger",
    niveau: "Lycée",
    mode: "En ligne",
    prix: 120,
    note: "4.8 / 5"
  },
  {
    nom: "Pr. Meriem Alaoui",
    initiales: "MA",
    matiere: "Maths",
    ville: "Rabat",
    niveau: "Collège",
    mode: "À domicile",
    prix: 120,
    note: "4.9 / 5"
  },
  {
    nom: "Pr. Rachid Mansouri",
    initiales: "RM",
    matiere: "Informatique",
    ville: "Agadir",
    niveau: "Licence S1–S6",
    mode: "En ligne",
    prix: 150,
    note: "4.8 / 5"
  },
  {
    nom: "Pr. Kenza Fassi",
    initiales: "KF",
    matiere: "Physique",
    ville: "Marrakech",
    niveau: "Licence S1–S6",
    mode: "À domicile",
    prix: 170,
    note: "5.0 / 5"
  },
  {
    nom: "Pr. Tariq Zemmouri",
    initiales: "TZ",
    matiere: "Anglais",
    ville: "Agadir",
    niveau: "Collège",
    mode: "À domicile",
    prix: 100,
    note: "4.6 / 5"
  }
];

/* Tableau en mémoire des réservations de l'élève */
const reservationsEleve = [];

/* Profil de démonstration de l'espace professeur */
const profConnecte = {
  nom: "Pr. Salma El Amrani",
  email: "prof@exemple.ma",
  matiere: "Maths",
  ville: "Marrakech",
  tarif: 150
};

/* Tableau en mémoire des demandes reçues dans l'espace professeur */
const demandesProfDemo = [
  {
    titre: "Demande #1 — Yassine K. (Licence S3)",
    matiere: "Informatique",
    ville: "Marrakech",
    detail: "2 h / semaine pour préparer l'examen de Programmation Web.",
    statut: "En attente"
  },
  {
    titre: "Demande #2 — Lina M. (2e Bac)",
    matiere: "Mathématiques",
    ville: "En ligne",
    detail: "Séance d'essai samedi sur les fonctions exponentielles.",
    statut: "En attente"
  },
  {
    titre: "Demande #3 — Mehdi B. (1re Bac)",
    matiere: "Physique",
    ville: "Rabat",
    detail: "Suivi régulier à domicile le mercredi après-midi.",
    statut: "En attente"
  }
];

/* Associe un nom de branche universitaire à une matière du catalogue */
function matiereDepuisNom(nom) {
  const texte = nom.toLowerCase();
  if (texte.indexOf("math") !== -1) {
    return "Maths";
  }
  if (texte.indexOf("physique") !== -1) {
    return "Physique";
  }
  if (texte.indexOf("chimie") !== -1) {
    return "Chimie";
  }
  if (texte.indexOf("informatique") !== -1 || texte.indexOf("(info)") !== -1) {
    return "Informatique";
  }
  if (texte.indexOf("anglais") !== -1) {
    return "Anglais";
  }
  if (texte.indexOf("français") !== -1) {
    return "Francais";
  }
  return "Toutes";
}

/* Vérifie qu'une adresse email contient @ et un point après l'arobase */
function estEmailValide(email) {
  const posArobase = email.indexOf("@");
  const posPoint = email.indexOf(".", posArobase);
  if (posArobase < 1) {
    return false;
  }
  if (posPoint <= posArobase + 1) {
    return false;
  }
  if (posPoint >= email.length - 1) {
    return false;
  }
  return true;
}

/* Extrait la valeur d'un paramètre d'URL (?cle=valeur) avec split et substring */
function extraireParametreUrl(cle) {
  const chaine = window.location.search;
  if (chaine.length < 2) {
    return "";
  }
  const sansPoint = chaine.substring(1);
  const paires = sansPoint.split("&");
  for (let i = 0; i < paires.length; i++) {
    const morceaux = paires[i].split("=");
    if (morceaux[0] === cle && morceaux.length > 1) {
      return morceaux[1];
    }
  }
  return "";
}

/* Affiche un message d'état dans un conteneur avec style succes, erreur ou info */
function afficherMessage(idElement, type, texte) {
  const boite = document.getElementById(idElement);
  if (!boite) {
    return;
  }
  boite.className = "message-retour message-" + type;
  boite.innerHTML = texte;
  boite.style.display = "block";
}

/* Active le menu hamburger sur mobile et synchronise l'affichage de zone-compte */
function initialiserMenuMobile() {
  const bouton = document.getElementById("btn-menu");
  const nav = document.getElementById("nav-principale");
  const zoneCompte = document.getElementById("zone-compte");
  if (!bouton || !nav) {
    return;
  }
  bouton.addEventListener("click", function() {
    if (nav.style.display === "flex") {
      nav.style.display = "none";
      if (zoneCompte) {
        zoneCompte.style.display = "none";
      }
    } else {
      nav.style.display = "flex";
      if (zoneCompte) {
        zoneCompte.style.display = "flex";
      }
    }
  });
  window.addEventListener("resize", function() {
    if (window.innerWidth > 768) {
      nav.style.display = "";
      if (zoneCompte) {
        zoneCompte.style.display = "";
      }
    }
  });
}

/* Affiche le panneau détaillé d'une filière sélectionnée sur l'accueil */
function afficherPanneauFiliere(indiceSelectionne) {
  const pilules = document.getElementsByClassName("pilule-filiere");
  for (let i = 0; i < pilules.length; i++) {
    if (i === indiceSelectionne) {
      pilules[i].className = "pilule-filiere pilule-active";
    } else {
      pilules[i].className = "pilule-filiere";
    }
  }

  const filiere = filieresFSSM[indiceSelectionne];
  const panneau = document.getElementById("panneau-filiere");
  if (!panneau || !filiere) {
    return;
  }

  let html = "<h3>" + filiere.nom + "</h3>";
  for (let g = 0; g < filiere.groupes.length; g++) {
    const groupe = filiere.groupes[g];
    html += "<div class=\"groupe-branches\">";
    html += "<p class=\"groupe-titre\">" + groupe.titre + "</p>";
    html += "<div class=\"grille-branches\">";
    for (let b = 0; b < groupe.branches.length; b++) {
      const nomBranche = groupe.branches[b];
      const matiere = matiereDepuisNom(nomBranche);
      const url = "eleve.html?matiere=" + matiere;
      html += "<a class=\"lien-branche\" href=\"" + url + "\">";
      html += "<span>" + nomBranche + "</span>";
      html += "<span class=\"fleche-glisse\">&rsaquo;</span>";
      html += "</a>";
    }
    html += "</div></div>";
  }

  panneau.innerHTML = html;
  panneau.style.display = "block";
}

/* Retourne une fonction anonyme qui mémorise l'indice de la pilule cliquée */
function creerEcouteurPilule(indice) {
  return function() {
    afficherPanneauFiliere(indice);
  };
}

/* Génère les pastilles de filières sur la page d'accueil */
function initialiserPilulesFilieres() {
  const conteneur = document.getElementById("pilules-filieres");
  if (!conteneur) {
    return;
  }
  let html = "";
  for (let i = 0; i < filieresFSSM.length; i++) {
    const f = filieresFSSM[i];
    html += "<input type=\"button\" class=\"pilule-filiere\" value=\"" + f.nom + "\">";
  }
  conteneur.innerHTML = html;

  const pilules = document.getElementsByClassName("pilule-filiere");
  for (let j = 0; j < pilules.length; j++) {
    pilules[j].addEventListener("click", creerEcouteurPilule(j));
  }
}

/* Génère le bloc compact Nos tarifs sur la page d'accueil */
function initialiserTarifsAccueil() {
  const conteneur = document.getElementById("grille-tarifs-accueil");
  if (!conteneur) {
    return;
  }

  let html = "";
  for (let i = 0; i < TARIFS.formules.length; i++) {
    const f = TARIFS.formules[i];
    const mensuel = calculerMensuelFormule(f, "en-ligne");
    const classeRecommandee = f.recommandee ? " carte-formule-recommandee" : "";

    html += "<article class=\"carte carte-formule" + classeRecommandee + "\">";
    html += "<div>";
    html += "<div class=\"carte-formule-entete\">";
    html += "<h3>" + f.nom + "</h3>";
    if (f.badge !== "") {
      html += "<span class=\"badge " + (f.recommandee ? "badge-accent" : "") + "\">" + f.badge + "</span>";
    }
    html += "</div>";
    html += "<p class=\"tarif-mensuel\"><span class=\"tarif-prefixe\">À partir de </span><strong class=\"tarif-prix-unite\">" + formaterMontantDH(mensuel) + " DH <span>/ mois</span></strong></p>";
    html += "<p class=\"tarif-horaire-ref\">" + f.seancesLabel + " &middot; " + formaterMontantDH(f.prixHoraireRef) + " DH/h</p>";
    html += "<span class=\"tarif-essai-mention\">1<sup>re</sup> séance d'essai " + TARIFS.dureeEssaiMinutes + " min offerte</span>";
    html += "<ul class=\"tarif-avantages\">";
    for (let j = 0; j < 2 && j < f.avantages.length; j++) {
      html += "<li>" + f.avantages[j] + "</li>";
    }
    html += "</ul>";
    html += "</div>";
    html += "<a href=\"eleve.html?prixMax=" + f.filtrePrixMax + "\" class=\"bouton bouton-pleine-largeur" + (f.recommandee ? "" : " bouton-secondaire") + "\">Choisir cette formule</a>";
    html += "</article>";
  }
  conteneur.innerHTML = html;
}

/* Bascule l'affichage d'une réponse FAQ sur tarifs.html */
function creerEcouteurFaq(bouton, blocReponse, question) {
  return function() {
    if (blocReponse.style.display === "block") {
      blocReponse.style.display = "none";
      bouton.value = "+ " + question;
    } else {
      blocReponse.style.display = "block";
      bouton.value = "- " + question;
    }
  };
}

/* Initialise la page tarifs.html */
function initialiserPageTarifs() {
  const grilleFormules = document.getElementById("tarifs-grille-formules");
  if (!grilleFormules) {
    return;
  }

  let modeActif = "en-ligne";

  /* Remplit la liste des niveaux du simulateur public */
  function remplirSelectNiveauxPublic() {
    const selectNivPub = document.getElementById("pub-budget-niveau");
    if (!selectNivPub) {
      return;
    }
    let optHtml = "";
    for (let i = 0; i < TARIFS.niveaux.length; i++) {
      const niv = TARIFS.niveaux[i];
      const sel = niv.id === "lycee" ? " selected" : "";
      optHtml += "<option value=\"" + niv.id + "\"" + sel + ">" +
        niv.label + " (" + niv.min + "–" + niv.max + " DH/h)</option>";
    }
    selectNivPub.innerHTML = optHtml;
  }

  /* Met à jour l'estimation du simulateur public */
  function calculerBudgetPublic() {
    const selectSeances = document.getElementById("pub-budget-seances");
    const selectDuree = document.getElementById("pub-budget-duree");
    const selectNiveau = document.getElementById("pub-budget-niveau");
    const resultat = document.getElementById("pub-resultat-budget");
    if (!selectSeances || !selectDuree || !selectNiveau || !resultat) {
      return;
    }

    const seances = parseInt(selectSeances.value, 10);
    const minutes = parseInt(selectDuree.value, 10);
    const niveauId = selectNiveau.value;

    let niveauChoisi = TARIFS.niveaux[1];
    for (let i = 0; i < TARIFS.niveaux.length; i++) {
      if (TARIFS.niveaux[i].id === niveauId) {
        niveauChoisi = TARIFS.niveaux[i];
        break;
      }
    }

    const prixHoraire = calculerTarifMode(niveauChoisi.reference, modeActif);
    const totalMensuel = parseInt((seances * TARIFS.semainesParMois * prixHoraire * minutes) / 60, 10);
    const libelleMode = modeActif === "domicile" ? "à domicile" : "en ligne";

    resultat.className = "message-retour message-succes";
    resultat.style.display = "block";
    resultat.innerHTML = "Budget estimé : " + formaterMontantDH(totalMensuel) + " DH / mois (tarif de référence " + prixHoraire + " DH/h " + libelleMode + ").";
  }

  /* Met à jour les 3 formules, les tarifs par niveau et le comparatif */
  function rafraichirTarifs() {
    const btnLigne = document.getElementById("btn-mode-en-ligne");
    const btnDomicile = document.getElementById("btn-mode-domicile");
    const noteMode = document.getElementById("note-mode-tarif");

    if (btnLigne && btnDomicile) {
      if (modeActif === "en-ligne") {
        btnLigne.className = "bascule-mode-btn actif";
        btnDomicile.className = "bascule-mode-btn";
      } else {
        btnLigne.className = "bascule-mode-btn";
        btnDomicile.className = "bascule-mode-btn actif";
      }
    }

    if (noteMode) {
      if (modeActif === "domicile") {
        noteMode.innerHTML = "Tarifs à domicile (+10 % pour déplacement, essai 45 min offert).";
      } else {
        noteMode.innerHTML = "Tarifs en ligne (essai 45 min offert).";
      }
    }

    /* 1. Cartes des 3 formules */
    let htmlFormules = "";
    for (let i = 0; i < TARIFS.formules.length; i++) {
      const f = TARIFS.formules[i];
      const mensuel = calculerMensuelFormule(f, modeActif);
      const horaire = calculerTarifMode(f.prixHoraireRef, modeActif);
      const classeRec = f.recommandee ? " carte-formule-recommandee" : "";

      htmlFormules += "<article class=\"carte carte-formule" + classeRec + "\">";
      htmlFormules += "<div>";
      htmlFormules += "<div class=\"carte-formule-entete\">";
      htmlFormules += "<h3>" + f.nom + "</h3>";
      if (f.badge !== "") {
        htmlFormules += "<span class=\"badge " + (f.recommandee ? "badge-accent" : "") + "\">" + f.badge + "</span>";
      }
      htmlFormules += "</div>";
      htmlFormules += "<p class=\"tarif-mensuel\"><span class=\"tarif-prefixe\">À partir de </span><strong class=\"tarif-prix-unite\">" + formaterMontantDH(mensuel) + " DH <span>/ mois</span></strong></p>";
      htmlFormules += "<p class=\"tarif-horaire-ref\">" + f.seancesLabel + " &middot; " + formaterMontantDH(horaire) + " DH/h</p>";
      htmlFormules += "<span class=\"tarif-essai-mention\">1<sup>re</sup> séance d'essai " + TARIFS.dureeEssaiMinutes + " min offerte</span>";
      htmlFormules += "<ul class=\"tarif-avantages\">";
      for (let j = 0; j < f.avantages.length; j++) {
        htmlFormules += "<li>" + f.avantages[j] + "</li>";
      }
      htmlFormules += "</ul>";
      htmlFormules += "</div>";
      htmlFormules += "<a href=\"eleve.html?prixMax=" + calculerTarifMode(f.filtrePrixMax, modeActif) + "\" class=\"bouton bouton-pleine-largeur" + (f.recommandee ? "" : " bouton-secondaire") + "\">Choisir cette formule</a>";
      htmlFormules += "</article>";
    }
    grilleFormules.innerHTML = htmlFormules;

    /* 2. Tableau Tarifs par niveau */
    const tbodyNiveaux = document.getElementById("tbody-tarifs-niveaux");
    if (tbodyNiveaux) {
      let htmlNiv = "";
      for (let n = 0; n < TARIFS.niveaux.length; n++) {
        const niv = TARIFS.niveaux[n];
        const minMode = calculerTarifMode(niv.min, modeActif);
        const maxMode = calculerTarifMode(niv.max, modeActif);
        htmlNiv += "<tr>";
        htmlNiv += "<td><strong>" + niv.label + "</strong></td>";
        htmlNiv += "<td><strong>" + formaterMontantDH(minMode) + " – " + formaterMontantDH(maxMode) + " DH / h</strong></td>";
        htmlNiv += "<td class=\"texte-secondaire\">" + niv.detail + "</td>";
        htmlNiv += "</tr>";
      }
      tbodyNiveaux.innerHTML = htmlNiv;
    }

    /* 3. Lignes dynamiques du comparatif détaillé */
    for (let k = 0; k < TARIFS.formules.length; k++) {
      const f = TARIFS.formules[k];
      const elHoraire = document.getElementById("comp-horaire-" + f.id);
      const elMensuel = document.getElementById("comp-mensuel-" + f.id);
      const horaireFmt = formaterMontantDH(calculerTarifMode(f.prixHoraireRef, modeActif)) + " DH / h";
      const mensuelFmt = "À partir de " + formaterMontantDH(calculerMensuelFormule(f, modeActif)) + " DH / mois";
      if (elHoraire) {
        elHoraire.innerHTML = f.recommandee ? "<strong>" + horaireFmt + "</strong>" : horaireFmt;
      }
      if (elMensuel) {
        elMensuel.innerHTML = f.recommandee ? "<strong>" + mensuelFmt + "</strong>" : mensuelFmt;
      }
    }

    calculerBudgetPublic();
  }

  remplirSelectNiveauxPublic();

  const btnLigne = document.getElementById("btn-mode-en-ligne");
  const btnDomicile = document.getElementById("btn-mode-domicile");
  if (btnLigne) {
    btnLigne.addEventListener("click", function() {
      modeActif = "en-ligne";
      rafraichirTarifs();
    });
  }
  if (btnDomicile) {
    btnDomicile.addEventListener("click", function() {
      modeActif = "domicile";
      rafraichirTarifs();
    });
  }

  const btnToggleComp = document.getElementById("btn-toggle-comparatif");
  const zoneComp = document.getElementById("zone-comparatif-details");
  if (btnToggleComp && zoneComp) {
    btnToggleComp.addEventListener("click", function() {
      if (zoneComp.style.display === "block") {
        zoneComp.style.display = "none";
        btnToggleComp.value = "Afficher le comparatif";
      } else {
        zoneComp.style.display = "block";
        btnToggleComp.value = "Masquer le comparatif";
      }
    });
  }

  const formPub = document.getElementById("form-budget-public");
  if (formPub) {
    formPub.onsubmit = function() {
      calculerBudgetPublic();
      return false;
    };
    const idsChamps = ["pub-budget-seances", "pub-budget-duree", "pub-budget-niveau"];
    for (let i = 0; i < idsChamps.length; i++) {
      const el = document.getElementById(idsChamps[i]);
      if (el) {
        el.addEventListener("change", calculerBudgetPublic);
      }
    }
  }

  /* Gestion des 4 questions FAQ */
  const questionsFaq = [
    "La première séance est-elle offerte ?",
    "Comment est calculé le tarif mensuel ?",
    "Puis-je changer de professeur ?",
    "Comment réserver un cours d'essai ?"
  ];
  for (let q = 1; q <= 4; q++) {
    const btnFaq = document.getElementById("btn-faq-" + q);
    const repFaq = document.getElementById("rep-faq-" + q);
    if (btnFaq && repFaq) {
      if (repFaq.style.display === "block") {
        btnFaq.value = "- " + questionsFaq[q - 1];
      }
      btnFaq.addEventListener("click", creerEcouteurFaq(btnFaq, repFaq, questionsFaq[q - 1]));
    }
  }

  rafraichirTarifs();
}

/* Met à jour le tableau Mes réservations sur eleve.html */
function afficherReservationsEleve() {
  const tbody = document.getElementById("tbody-reservations-eleve");
  if (!tbody) {
    return;
  }
  if (reservationsEleve.length === 0) {
    tbody.innerHTML = "<tr><td colspan=\"6\" class=\"texte-secondaire\">Aucune réservation pour le moment. Choisissez un professeur ci-dessus.</td></tr>";
    return;
  }
  let html = "";
  for (let i = 0; i < reservationsEleve.length; i++) {
    const r = reservationsEleve[i];
    html += "<tr>";
    html += "<td><strong>" + r.reference + "</strong></td>";
    html += "<td>" + r.professeur + "</td>";
    html += "<td>" + r.date + "</td>";
    html += "<td>" + r.creneau + "</td>";
    html += "<td>" + r.mode + "</td>";
    html += "<td><span class=\"badge badge-succes\">Confirmée</span></td>";
    html += "</tr>";
  }
  tbody.innerHTML = html;
}

/* Retourne une fonction qui préremplit le formulaire de réservation avec le professeur choisi */
function creerEcouteurReserverProf(professeur) {
  return function() {
    const champProf = document.getElementById("resa-prof");
    const champMode = document.getElementById("resa-mode");
    if (champProf) {
      champProf.value = professeur.nom;
    }
    if (champMode) {
      champMode.value = professeur.mode;
    }
    afficherMessage(
      "retour-reservation",
      "info",
      professeur.nom + " sélectionné. Choisissez votre créneau ci-dessus puis validez."
    );
    const zoneResa = document.getElementById("zone-reservation");
    if (zoneResa) {
      window.location = "#zone-reservation";
    }
  };
}

/* Affiche les cartes des professeurs filtrés sur eleve.html */
function afficherProfesseurs(liste) {
  const conteneur = document.getElementById("liste-profs");
  const compteur = document.getElementById("compteur-profs");
  if (!conteneur || !compteur) {
    return;
  }

  if (liste.length <= 1) {
    compteur.innerHTML = liste.length + " professeur trouvé";
  } else {
    compteur.innerHTML = liste.length + " professeurs trouvés";
  }

  if (liste.length === 0) {
    conteneur.innerHTML =
      "<div class=\"etat-vide\">" +
      "<h3>Aucun professeur trouvé</h3>" +
      "<p>Élargissez vos critères ou réinitialisez les filtres.</p>" +
      "</div>";
    return;
  }

  let html = "";
  for (let i = 0; i < liste.length; i++) {
    const p = liste[i];
    const variante = i % 3 === 1 ? " prof-avatar-variante-2" : (i % 3 === 2 ? " prof-avatar-variante-3" : "");

    html += "<article class=\"carte-prof\">";
    html += "<div class=\"prof-entete\">";
    html += "<div class=\"prof-identite\">";
    html += "<span class=\"prof-avatar-initiales" + variante + "\">" + p.initiales + "</span>";
    html += "<h3 class=\"prof-nom\">" + p.nom + "</h3>";
    html += "</div>";
    html += "<span class=\"prof-note\">" + p.note + "</span>";
    html += "</div>";
    html += "<div class=\"prof-infos\">";
    html += "<p class=\"prof-meta-matiere\"><strong>" + p.matiere + "</strong> &middot; " + p.niveau + "</p>";
    html += "<p class=\"prof-meta-lieu texte-petit\">" + p.ville + " &middot; " + p.mode + "</p>";
    html += "</div>";
    html += "<div class=\"prof-pied\">";
    html += "<p class=\"prof-prix\">" + formaterMontantDH(p.prix) + " DH / h</p>";
    html += "<input type=\"button\" class=\"bouton bouton-pleine-largeur btn-reserver-prof\" value=\"Réserver un essai\">";
    html += "<a href=\"tarifs.html\" class=\"prof-lien-tarifs\">Voir les formules</a>";
    html += "</div>";
    html += "</article>";
  }
  conteneur.innerHTML = html;

  const boutonsResa = document.getElementsByClassName("btn-reserver-prof");
  for (let j = 0; j < boutonsResa.length; j++) {
    boutonsResa[j].addEventListener("click", creerEcouteurReserverProf(liste[j]));
  }
}

/* Lit le mode sélectionné dans les boutons radio de recherche */
function obtenirModeRadioSelectionne() {
  const radioLigne = document.getElementById("mode-en-ligne");
  const radioDomicile = document.getElementById("mode-domicile");
  if (radioLigne && radioLigne.checked) {
    return "En ligne";
  }
  if (radioDomicile && radioDomicile.checked) {
    return "À domicile";
  }
  return "Tous";
}

/* Filtre les 10 professeurs selon les critères choisis */
function filtrerProfesseurs() {
  const matiere = document.getElementById("filtre-matiere").value;
  const ville = document.getElementById("filtre-ville").value;
  const niveau = document.getElementById("filtre-niveau").value;
  const mode = obtenirModeRadioSelectionne();
  const prixTexte = document.getElementById("filtre-prix").value;
  const prixSaisi = parseInt(prixTexte, 10);
  const prixMax = (prixTexte !== "" && prixSaisi > 0) ? prixSaisi : 9999;

  const resultats = [];
  for (let i = 0; i < professeursDemo.length; i++) {
    const p = professeursDemo[i];
    let valide = true;

    if (matiere !== "Toutes" && p.matiere !== matiere) {
      valide = false;
    }
    if (ville !== "Toutes" && p.ville !== ville) {
      valide = false;
    }
    if (niveau !== "Tous" && p.niveau !== niveau) {
      valide = false;
    }
    if (mode !== "Tous" && p.mode !== mode) {
      valide = false;
    }
    if (p.prix > prixMax) {
      valide = false;
    }

    if (valide) {
      resultats[resultats.length] = p;
    }
  }

  afficherProfesseurs(resultats);
}

/* Initialise la recherche et la réservation sur eleve.html */
function initialiserPageEleve() {
  const formRecherche = document.getElementById("form-recherche");
  if (!formRecherche) {
    return;
  }

  let matiereUrl = extraireParametreUrl("matiere");
  if (matiereUrl === "Francais") {
    matiereUrl = "Français";
  }
  const selectMatiere = document.getElementById("filtre-matiere");
  if (matiereUrl !== "" && selectMatiere) {
    const options = selectMatiere.getElementsByTagName("option");
    for (let i = 0; i < options.length; i++) {
      if (options[i].value === matiereUrl) {
        selectMatiere.value = matiereUrl;
      }
    }
  }

  const prixMaxUrl = extraireParametreUrl("prixMax");
  const inputPrixMax = document.getElementById("filtre-prix");
  const prixParam = parseInt(prixMaxUrl, 10);
  if (prixMaxUrl !== "" && inputPrixMax && prixParam > 0) {
    inputPrixMax.value = "" + prixParam;
  }

  filtrerProfesseurs();
  afficherReservationsEleve();

  formRecherche.onsubmit = function() {
    filtrerProfesseurs();
    return false;
  };

  const btnReset = document.getElementById("btn-reinitialiser");
  if (btnReset) {
    btnReset.addEventListener("click", function() {
      document.getElementById("filtre-matiere").value = "Toutes";
      document.getElementById("filtre-ville").value = "Toutes";
      document.getElementById("filtre-niveau").value = "Tous";
      document.getElementById("filtre-prix").value = "";
      const radioTous = document.getElementById("mode-tous");
      if (radioTous) {
        radioTous.checked = true;
      }
      filtrerProfesseurs();
    });
  }

  const formResa = document.getElementById("form-reservation");
  if (formResa) {
    formResa.onsubmit = function() {
      const prof = document.getElementById("resa-prof").value;
      const eleve = document.getElementById("resa-eleve").value;
      const date = document.getElementById("resa-date").value;
      const creneau = document.getElementById("resa-creneau").value;
      const mode = document.getElementById("resa-mode").value;

      if (prof === "" || eleve.length < 2 || date.length < 6 || creneau === "") {
        afficherMessage(
          "retour-reservation",
          "erreur",
          "Sélectionnez un professeur, une date et un créneau horaire."
        );
        return false;
      }

      const numero = 101 + reservationsEleve.length;
      const reference = "DT-2026-" + numero;

      reservationsEleve[reservationsEleve.length] = {
        reference: reference,
        professeur: prof,
        date: date,
        creneau: creneau,
        mode: mode
      };
      afficherReservationsEleve();

      afficherMessage(
        "retour-reservation",
        "succes",
        "Séance d'essai confirmée avec " + prof + " (référence : " + reference + ")."
      );
      return false;
    };
  }
}

/* Initialise le calculateur de budget et le formulaire conseil sur famille.html */
function initialiserPageFamille() {
  const formBudget = document.getElementById("form-budget");
  if (formBudget) {
    formBudget.onsubmit = function() {
      const seances = parseInt(document.getElementById("budget-seances").value, 10);
      const prix = parseInt(document.getElementById("budget-prix").value, 10);
      const minutes = parseInt(document.getElementById("budget-duree").value, 10);

      if (!(seances > 0) || !(prix > 0) || !(minutes > 0)) {
        afficherMessage(
          "resultat-budget",
          "erreur",
          "Entrez des valeurs numériques positives pour calculer le budget."
        );
      } else {
        const totalMensuel = parseInt((seances * 4 * prix * minutes) / 60, 10);
        afficherMessage(
          "resultat-budget",
          "succes",
          "Budget mensuel estimé : " + formaterMontantDH(totalMensuel) + " DH / mois."
        );
      }
      return false;
    };
  }

  const formConseil = document.getElementById("form-conseil");
  if (formConseil) {
    formConseil.onsubmit = function() {
      const parent = document.getElementById("conseil-parent").value;
      const email = document.getElementById("conseil-email").value;
      const classe = document.getElementById("conseil-classe").value;
      const besoin = document.getElementById("conseil-besoin").value;

      if (parent.length < 2) {
        afficherMessage("retour-conseil", "erreur", "Indiquez votre nom (minimum 2 caractères).");
        return false;
      }
      if (!estEmailValide(email)) {
        afficherMessage("retour-conseil", "erreur", "Indiquez une adresse email valide.");
        return false;
      }
      if (classe === "" || besoin.length < 10) {
        afficherMessage("retour-conseil", "erreur", "Choisissez une classe et décrivez le besoin (10 caractères min.).");
        return false;
      }

      afficherMessage(
        "retour-conseil",
        "succes",
        "Demande envoyée. Un conseiller vous répondra à l'adresse " + email + "."
      );
      document.getElementById("conseil-besoin").value = "";
      return false;
    };
  }
}

/* Affiche la carte de profil du professeur sur professeur.html */
function afficherProfilProfesseur() {
  const carteProfil = document.getElementById("profil-prof-carte");
  if (!carteProfil) {
    return;
  }
  carteProfil.innerHTML =
    "<span class=\"badge badge-succes\">Profil actif</span>" +
    "<h2>" + profConnecte.nom + "</h2>" +
    "<p><strong>Email :</strong> " + profConnecte.email + "</p>" +
    "<p><strong>Matière :</strong> " + profConnecte.matiere + " &mdash; <strong>Ville :</strong> " + profConnecte.ville + " &mdash; <strong>Tarif :</strong> " + formaterMontantDH(profConnecte.tarif) + " DH/h</p>";
}

/* Retourne une fonction pour changer le statut d'une demande professeur */
function creerEcouteurDecisionDemande(indiceDemande, nouveauStatut) {
  return function() {
    demandesProfDemo[indiceDemande].statut = nouveauStatut;
    const badges = document.getElementsByClassName("statut-demande");
    const badge = badges[indiceDemande];
    if (!badge) {
      return;
    }
    if (nouveauStatut === "Acceptée") {
      badge.className = "badge badge-succes statut-demande";
      badge.innerHTML = "Acceptée";
      afficherMessage("retour-demandes", "succes", "La demande #" + (indiceDemande + 1) + " a été acceptée.");
    } else {
      badge.className = "badge badge-erreur statut-demande";
      badge.innerHTML = "Refusée";
      afficherMessage("retour-demandes", "info", "La demande #" + (indiceDemande + 1) + " a été refusée.");
    }
  };
}

/* Génère les cartes des demandes reçues dans professeur.html */
function afficherDemandesProfesseur() {
  const conteneur = document.getElementById("liste-demandes");
  if (!conteneur) {
    return;
  }
  let html = "";
  for (let i = 0; i < demandesProfDemo.length; i++) {
    const d = demandesProfDemo[i];
    let classeBadge = "badge badge-accent statut-demande";
    if (d.statut === "Acceptée") {
      classeBadge = "badge badge-succes statut-demande";
    } else if (d.statut === "Refusée") {
      classeBadge = "badge badge-erreur statut-demande";
    }

    html += "<article class=\"carte\">";
    html += "<span class=\"" + classeBadge + "\">" + d.statut + "</span>";
    html += "<h3>" + d.titre + "</h3>";
    html += "<p><strong>" + d.matiere + "</strong> &middot; " + d.ville + "</p>";
    html += "<p class=\"texte-secondaire\">" + d.detail + "</p>";
    html += "<div class=\"groupe-options\">";
    html += "<input type=\"button\" class=\"bouton bouton-petit btn-accepter\" value=\"Accepter\">";
    html += "<input type=\"button\" class=\"bouton bouton-secondaire bouton-petit btn-refuser\" value=\"Refuser\">";
    html += "</div></article>";
  }
  conteneur.innerHTML = html;

  const boutonsAccepter = document.getElementsByClassName("btn-accepter");
  const boutonsRefuser = document.getElementsByClassName("btn-refuser");
  for (let j = 0; j < boutonsAccepter.length; j++) {
    boutonsAccepter[j].addEventListener("click", creerEcouteurDecisionDemande(j, "Acceptée"));
  }
  for (let k = 0; k < boutonsRefuser.length; k++) {
    boutonsRefuser[k].addEventListener("click", creerEcouteurDecisionDemande(k, "Refusée"));
  }
}

/* Initialise la mise à jour du tarif et les demandes sur professeur.html */
function initialiserPageProfesseur() {
  const carteProfil = document.getElementById("profil-prof-carte");
  if (!carteProfil) {
    return;
  }

  afficherProfilProfesseur();
  afficherDemandesProfesseur();

  const formTarif = document.getElementById("form-modif-tarif");
  if (formTarif) {
    formTarif.onsubmit = function() {
      const nouveau = parseInt(document.getElementById("prof-nouveau-tarif").value, 10);
      if (!(nouveau > 0)) {
        afficherMessage("retour-tarif-prof", "erreur", "Indiquez un tarif horaire positif en DH.");
        return false;
      }
      profConnecte.tarif = nouveau;
      afficherProfilProfesseur();
      afficherMessage(
        "retour-tarif-prof",
        "succes",
        "Tarif mis à jour : " + formaterMontantDH(nouveau) + " DH / h."
      );
      return false;
    };
  }
}

/* Initialise la validation du formulaire sur contact.html */
function initialiserPageContact() {
  const formContact = document.getElementById("form-contact");
  if (!formContact) {
    return;
  }

  formContact.onsubmit = function() {
    const nom = document.getElementById("contact-nom").value;
    const email = document.getElementById("contact-email").value;
    const sujet = document.getElementById("contact-sujet").value;
    const message = document.getElementById("contact-message").value;

    if (nom.length < 2) {
      afficherMessage("retour-contact", "erreur", "Indiquez votre nom (2 caractères minimum).");
      return false;
    }
    if (!estEmailValide(email)) {
      afficherMessage("retour-contact", "erreur", "Adresse email invalide.");
      return false;
    }
    if (sujet === "") {
      afficherMessage("retour-contact", "erreur", "Choisissez un sujet.");
      return false;
    }
    if (message.length < 10) {
      afficherMessage("retour-contact", "erreur", "Votre message doit contenir au moins 10 caractères.");
      return false;
    }

    afficherMessage(
      "retour-contact",
      "succes",
      "Merci pour votre message. L'équipe Dar Taalim vous répondra rapidement."
    );
    document.getElementById("contact-nom").value = "";
    document.getElementById("contact-email").value = "";
    document.getElementById("contact-message").value = "";
    return false;
  };
}

/* Lancement automatique au chargement de la page */
window.addEventListener("DOMContentLoaded", function() {
  initialiserMenuMobile();
  initialiserPilulesFilieres();
  initialiserTarifsAccueil();
  initialiserPageTarifs();
  initialiserPageEleve();
  initialiserPageFamille();
  initialiserPageProfesseur();
  initialiserPageContact();
});
