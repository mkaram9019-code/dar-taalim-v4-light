/* ==========================================================================
   Dar Taalim — Tableau de bord Professeur (conforme au cours FSSM)
   Données conservées en mémoire dans des tableaux JavaScript.
   ========================================================================== */

/* Profil professeur en mémoire */
const profActuel = {
  id: "u_demo_prof",
  prenom: "Salma",
  nom: "El Amrani",
  email: "prof@demo.ma",
  typeProf: "ecole",
  ecole: "Lycée Mohammed V — Marrakech"
};

/* Classes du professeur en mémoire */
const classesProfListe = [
  {
    id: "cls_demo_1",
    nom: "2e Bac Sciences Maths A",
    niveau: "Lycée",
    matiere: "Mathématiques",
    code: "DT-7K4M9P",
    elevesIds: ["u_demo_eleve", "u_eleve_2"]
  },
  {
    id: "cls_demo_4",
    nom: "Tronc Commun Sciences",
    niveau: "Lycée",
    matiere: "Sciences (Physique & Chimie)",
    code: "DT-4N9Q2R",
    elevesIds: ["u_eleve_3"]
  }
];

/* Élèves suivis par le professeur */
const elevesProfListe = [
  {
    id: "u_demo_eleve",
    prenom: "Amine",
    nom: "Benjelloun",
    email: "eleve@demo.ma",
    niveau: "Lycée — 2e année Bac",
    cours: ["maths-fonctions", "phys-mecanique", "info-web"],
    leconsTerminees: ["maths-fonctions"],
    points: 150
  },
  {
    id: "u_eleve_2",
    prenom: "Yasmine",
    nom: "Idrissi",
    email: "yasmine@demo.ma",
    niveau: "Lycée — 2e année Bac",
    cours: ["maths-fonctions", "maths-algebre1"],
    leconsTerminees: ["maths-fonctions", "maths-algebre1"],
    points: 240
  },
  {
    id: "u_eleve_3",
    prenom: "Omar",
    nom: "Tazi",
    email: "omar@demo.ma",
    niveau: "Lycée — Tronc commun",
    cours: ["phys-mecanique", "chimie-solutions"],
    leconsTerminees: ["phys-mecanique"],
    points: 110
  }
];

/* Devoirs créés par le professeur */
const devoirsProfListe = [
  {
    id: "dev_1",
    classeId: "cls_demo_1",
    titre: "Série d'exercices sur les dérivées",
    matiere: "Mathématiques",
    echeance: "2026-05-15",
    nbFaits: 1
  },
  {
    id: "dev_2",
    classeId: "cls_demo_1",
    titre: "Fiche de révision — Limites et asymptotes",
    matiere: "Mathématiques",
    echeance: "2026-05-10",
    nbFaits: 2
  }
];

/* Conseils envoyés pendant la session */
const conseilsEnvoyesProf = [];
let eleveConseilCourantId = "";
let compteurClasseProf = 10;
let compteurDevoirProf = 10;

/* Échappe les chevrons HTML sans expression régulière */
function echapperTexteProf(texte) {
  if (!texte) {
    return "";
  }
  return ("" + texte).split("<").join("&lt;").split(">").join("&gt;");
}

/* Vérifie si une valeur existe dans un tableau */
function contientDansTableauProf(tableau, valeur) {
  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] === valeur) {
      return true;
    }
  }
  return false;
}

/* Cherche une classe par son identifiant */
function trouverClasseProfParId(classeId) {
  for (let i = 0; i < classesProfListe.length; i++) {
    if (classesProfListe[i].id === classeId) {
      return classesProfListe[i];
    }
  }
  return null;
}

/* Génère un code de classe court unique */
function genererCodeClasseSimple() {
  compteurClasseProf = compteurClasseProf + 7;
  const suffixe = (1000 + compteurClasseProf * 13) % 9000 + 1000;
  return "DT-" + suffixe + "P";
}

/* Rafraîchit toutes les vues du tableau de bord professeur */
function rafraichirProf() {
  document.getElementById("prof-bienvenue").innerHTML =
    "Bienvenue, " + echapperTexteProf(profActuel.prenom);

  const labelType = (profActuel.typeProf === "tuteur") ? "Tuteur particulier" : "Professeur en école";
  document.getElementById("prof-sous-titre").innerHTML =
    labelType + " · " + echapperTexteProf(profActuel.email);
  document.getElementById("prof-ecole-affiche").innerHTML =
    profActuel.ecole ? echapperTexteProf(profActuel.ecole) : "Établissement non précisé";

  document.getElementById("param-prof-prenom").value = profActuel.prenom;
  document.getElementById("param-prof-nom").value = profActuel.nom;
  document.getElementById("param-prof-type").value = profActuel.typeProf;
  document.getElementById("param-prof-ecole").value = profActuel.ecole;

  afficherMesClasses();
  afficherDevoirsProf();
  afficherElevesProf();
  afficherRapportsProf();
}

/* Navigation latérale entre les 5 vues */
function activerVueProf(nomVue) {
  const vues = ["accueil", "devoirs", "eleves", "rapports", "parametres"];
  for (let i = 0; i < vues.length; i++) {
    const bloc = document.getElementById("vue-prof-" + vues[i]);
    if (bloc) {
      bloc.style.display = (vues[i] === nomVue) ? "block" : "none";
    }
  }
  const boutons = document.getElementsByClassName("dash-nav-btn");
  for (let j = 0; j < boutons.length; j++) {
    if (vues[j] === nomVue) {
      boutons[j].className = "dash-nav-btn actif";
    } else {
      boutons[j].className = "dash-nav-btn";
    }
  }
}

function creerEcouteurVueProf(nomVue) {
  return function() {
    activerVueProf(nomVue);
  };
}

function initialiserMenuLateralProf() {
  const vues = ["accueil", "devoirs", "eleves", "rapports", "parametres"];
  const boutons = document.getElementsByClassName("dash-nav-btn");
  for (let i = 0; i < boutons.length; i++) {
    if (i < vues.length) {
      boutons[i].addEventListener("click", creerEcouteurVueProf(vues[i]));
    }
  }

  document.getElementById("prof-recherche").addEventListener("input", function() {
    afficherMesClasses();
    afficherElevesProf();
  });
}

/* --------------------------------------------------------------------------
   Vue 1 : Mes classes
   -------------------------------------------------------------------------- */
function creerEcouteurAfficherCode(boutonEl, codeClasse) {
  return function() {
    boutonEl.value = "Code : " + codeClasse;
  };
}

function afficherMesClasses() {
  const conteneur = document.getElementById("conteneur-mes-classes");
  const terme = supprimerEspaces(document.getElementById("prof-recherche").value).toLowerCase();
  const classesFiltrees = [];

  for (let i = 0; i < classesProfListe.length; i++) {
    const c = classesProfListe[i];
    if (terme === "") {
      classesFiltrees[classesFiltrees.length] = c;
    } else {
      const dansNom = c.nom.toLowerCase().indexOf(terme) !== -1;
      const dansMat = c.matiere.toLowerCase().indexOf(terme) !== -1;
      const dansCode = c.code.toLowerCase().indexOf(terme) !== -1;
      if (dansNom || dansMat || dansCode) {
        classesFiltrees[classesFiltrees.length] = c;
      }
    }
  }

  if (classesFiltrees.length === 0) {
    conteneur.innerHTML = "<div class=\"etat-vide\"><p>Aucune classe ne correspond à votre recherche.</p></div>";
    return;
  }

  let html = "<div class=\"grille-cartes\">";
  const boutonsCodeIds = [];
  const codesCibles = [];

  for (let j = 0; j < classesFiltrees.length; j++) {
    const c = classesFiltrees[j];
    const btnId = "btn-code-" + c.id;
    html += "<article class=\"carte\">";
    html += "<div class=\"ligne-devoir-entete\">";
    html += "<div><h3 class=\"sans-marge-bas\">" + echapperTexteProf(c.nom) + "</h3>";
    html += "<span class=\"texte-secondaire texte-petit\">" + echapperTexteProf(c.niveau) + " · " + echapperTexteProf(c.matiere) + "</span></div>";
    html += "<span class=\"badge\">" + c.elevesIds.length + " élève(s)</span>";
    html += "</div>";

    html += "<hr class=\"separateur-doux\">";
    html += "<div class=\"ligne-devoir-entete\">";
    html += "<span class=\"code-classe-badge\">Code : " + echapperTexteProf(c.code) + "</span>";
    html += "<input type=\"button\" id=\"" + btnId + "\" class=\"bouton bouton-secondaire bouton-petit\" value=\"Copier le code\">";
    html += "</div>";
    html += "</article>";

    boutonsCodeIds[boutonsCodeIds.length] = btnId;
    codesCibles[codesCibles.length] = c.code;
  }
  html += "</div>";
  conteneur.innerHTML = html;

  for (let k = 0; k < boutonsCodeIds.length; k++) {
    const btn = document.getElementById(boutonsCodeIds[k]);
    if (btn) {
      btn.addEventListener("click", creerEcouteurAfficherCode(btn, codesCibles[k]));
    }
  }
}

/* --------------------------------------------------------------------------
   Vue 2 : Devoirs créés
   -------------------------------------------------------------------------- */
function afficherDevoirsProf() {
  const conteneur = document.getElementById("conteneur-liste-devoirs-prof");
  if (devoirsProfListe.length === 0) {
    conteneur.innerHTML = "<div class=\"etat-vide\"><p>Aucun devoir créé pour le moment.</p></div>";
    return;
  }

  let html = "<div class=\"conteneur-tableau carte-verre\"><table><thead><tr>" +
    "<th>Devoir</th>" +
    "<th>Classe</th>" +
    "<th>Matière</th>" +
    "<th>Échéance</th>" +
    "<th>Terminés</th>" +
    "</tr></thead><tbody>";

  for (let i = 0; i < devoirsProfListe.length; i++) {
    const d = devoirsProfListe[i];
    const cls = trouverClasseProfParId(d.classeId);
    const nbTotal = cls ? cls.elevesIds.length : 0;
    html += "<tr>";
    html += "<td><strong>" + echapperTexteProf(d.titre) + "</strong></td>";
    html += "<td>" + echapperTexteProf(cls ? cls.nom : "Classe supprimée") + "</td>";
    html += "<td>" + echapperTexteProf(d.matiere) + "</td>";
    html += "<td>" + echapperTexteProf(d.echeance || "Libre") + "</td>";
    html += "<td><span class=\"badge badge-succes\">" + d.nbFaits + " / " + nbTotal + "</span></td>";
    html += "</tr>";
  }
  html += "</tbody></table></div>";
  conteneur.innerHTML = html;
}

/* --------------------------------------------------------------------------
   Vue 3 : Élèves & accompagnement
   -------------------------------------------------------------------------- */
function creerEcouteurAccompagner(eleveId, eleveNom) {
  return function() {
    ouvrirModalConseil(eleveId, eleveNom);
  };
}

function afficherElevesProf() {
  const conteneur = document.getElementById("conteneur-liste-eleves-prof");
  const terme = supprimerEspaces(document.getElementById("prof-recherche").value).toLowerCase();
  const elevesFiltres = [];

  for (let i = 0; i < elevesProfListe.length; i++) {
    const el = elevesProfListe[i];
    if (terme === "") {
      elevesFiltres[elevesFiltres.length] = el;
    } else {
      const nomComplet = (el.prenom + " " + el.nom).toLowerCase();
      const dansNom = nomComplet.indexOf(terme) !== -1;
      const dansEmail = el.email.toLowerCase().indexOf(terme) !== -1;
      const dansNiveau = el.niveau.toLowerCase().indexOf(terme) !== -1;
      if (dansNom || dansEmail || dansNiveau) {
        elevesFiltres[elevesFiltres.length] = el;
      }
    }
  }

  if (elevesFiltres.length === 0) {
    conteneur.innerHTML =
      "<div class=\"etat-vide\">" +
      "<h3>Aucun élève trouvé</h3>" +
      "<p>Partagez un code de classe pour accueillir de nouveaux élèves.</p>" +
      "</div>";
    return;
  }

  let html = "<div class=\"grille-cartes\">";
  const boutonsIds = [];
  const idsEleves = [];
  const nomsEleves = [];

  for (let j = 0; j < elevesFiltres.length; j++) {
    const el = elevesFiltres[j];
    const pct = el.cours.length > 0 ? parseInt((el.leconsTerminees.length * 100) / el.cours.length, 10) : 0;
    const btnId = "btn-accompagner-" + el.id;

    html += "<article class=\"carte\">";
    html += "<div class=\"ligne-devoir-entete\">";
    html += "<div><h3 class=\"sans-marge-bas\">" + echapperTexteProf(el.prenom + " " + el.nom) + "</h3>";
    html += "<span class=\"texte-secondaire texte-petit\">" + echapperTexteProf(el.email) + "</span></div>";
    html += "<span class=\"badge\">" + el.points + " pts</span>";
    html += "</div>";

    html += "<p class=\"espace-bas-petit\"><strong>Niveau :</strong> " + echapperTexteProf(el.niveau) + "</p>";

    html += "<div class=\"espace-bas-moyen\">";
    html += "<div class=\"ligne-devoir-entete\">";
    html += "<span class=\"texte-petit texte-gras\">Progression</span>";
    html += "<span class=\"texte-petit\">" + pct + " % (" + el.leconsTerminees.length + " / " + el.cours.length + ")</span>";
    html += "</div>";
    html += "<div class=\"barre-progression-fond\"><div class=\"barre-progression-remplie\" style=\"width: " + pct + "%;\"></div></div>";
    html += "</div>";

    html += "<p class=\"texte-petit texte-gras\">Cours suivis :</p>";
    html += "<div class=\"liste-badges-flex espace-bas-petit\">";
    for (let c = 0; c < el.cours.length; c++) {
      const info = trouverCoursParId(el.cours[c]);
      if (info) {
        const fait = contientDansTableauProf(el.leconsTerminees, el.cours[c]);
        html += "<span class=\"badge " + (fait ? "badge-succes" : "") + "\">" +
          (fait ? "OK : " : "") + echapperTexteProf(info.cours.titre) + "</span>";
      }
    }
    html += "</div>";

    html += "<input type=\"button\" id=\"" + btnId + "\" class=\"bouton bouton-petit\" value=\"Accompagner / Envoyer un conseil\">";
    html += "</article>";

    boutonsIds[boutonsIds.length] = btnId;
    idsEleves[idsEleves.length] = el.id;
    nomsEleves[nomsEleves.length] = el.prenom + " " + el.nom;
  }
  html += "</div>";
  conteneur.innerHTML = html;

  for (let k = 0; k < boutonsIds.length; k++) {
    const btn = document.getElementById(boutonsIds[k]);
    if (btn) {
      btn.addEventListener("click", creerEcouteurAccompagner(idsEleves[k], nomsEleves[k]));
    }
  }
}

/* --------------------------------------------------------------------------
   Vue 4 : Rapports d'activité
   -------------------------------------------------------------------------- */
function afficherRapportsProf() {
  let sommePoints = 0;
  let sommeCours = 0;

  for (let i = 0; i < elevesProfListe.length; i++) {
    sommePoints = sommePoints + elevesProfListe[i].points;
    sommeCours = sommeCours + elevesProfListe[i].leconsTerminees.length;
  }

  document.getElementById("conteneur-rapports-prof").innerHTML =
    "<div class=\"grille-cartes\">" +
    "<div class=\"carte\"><span class=\"texte-secondaire\">Classes actives</span><div class=\"stat-valeur-grande\">" + classesProfListe.length + "</div></div>" +
    "<div class=\"carte\"><span class=\"texte-secondaire\">Élèves suivis</span><div class=\"stat-valeur-grande\">" + elevesProfListe.length + "</div></div>" +
    "<div class=\"carte\"><span class=\"texte-secondaire\">Devoirs assignés</span><div class=\"stat-valeur-grande\">" + devoirsProfListe.length + "</div></div>" +
    "<div class=\"carte\"><span class=\"texte-secondaire\">Cours validés (total points)</span><div class=\"stat-valeur-grande\">" + sommeCours + " (" + sommePoints + " pts)</div></div>" +
    "</div>";
}

/* --------------------------------------------------------------------------
   Modales Professeur
   -------------------------------------------------------------------------- */
function ouvrirModalClasse() {
  document.getElementById("classe-nom").value = "";
  document.getElementById("retour-creer-classe").style.display = "none";
  document.getElementById("modal-classe").className = "modal-fond ouvert";
}

function ouvrirModalDevoir() {
  const select = document.getElementById("devoir-classe");
  const ret = document.getElementById("retour-creer-devoir");
  ret.style.display = "none";

  if (classesProfListe.length === 0) {
    select.innerHTML = "<option value=\"\">Aucune classe disponible</option>";
    ret.className = "message-retour message-info";
    ret.innerHTML = "Créez d'abord une classe avant d'assigner un devoir.";
    ret.style.display = "block";
  } else {
    let html = "";
    for (let i = 0; i < classesProfListe.length; i++) {
      const c = classesProfListe[i];
      html += "<option value=\"" + c.id + "\">" + echapperTexteProf(c.nom) + " (" + echapperTexteProf(c.code) + ")</option>";
    }
    select.innerHTML = html;
  }

  document.getElementById("devoir-titre").value = "";
  document.getElementById("devoir-matiere").value = "";
  document.getElementById("devoir-echeance").value = "";
  document.getElementById("modal-devoir").className = "modal-fond ouvert";
}

function ouvrirModalMatieres() {
  let html = "";
  for (let i = 0; i < CATALOGUE_MATIERES.length; i++) {
    const m = CATALOGUE_MATIERES[i];
    html += "<div class=\"carte espace-bas-moyen\">";
    html += "<h3>" + echapperTexteProf(m.nom) + "</h3>";
    html += "<div class=\"liste-badges-flex\">";
    for (let j = 0; j < m.cours.length; j++) {
      html += "<span class=\"badge\">" + echapperTexteProf(m.cours[j].titre) + "</span>";
    }
    html += "</div></div>";
  }
  document.getElementById("corps-modal-matieres").innerHTML = html;
  document.getElementById("modal-matieres").className = "modal-fond ouvert";
}

function ouvrirModalConseil(eleveId, eleveNom) {
  eleveConseilCourantId = eleveId;
  document.getElementById("conseil-eleve-nom").innerHTML = "Destinataire : " + echapperTexteProf(eleveNom);
  document.getElementById("conseil-prof-texte").value = "";
  document.getElementById("retour-envoyer-conseil").style.display = "none";
  document.getElementById("modal-conseil-prof").className = "modal-fond ouvert";
}

function initialiserModalesProf() {
  document.getElementById("btn-ajouter-classe-haut").addEventListener("click", ouvrirModalClasse);
  document.getElementById("btn-fermer-modal-classe").addEventListener("click", function() {
    document.getElementById("modal-classe").className = "modal-fond";
  });

  document.getElementById("btn-prof-creer-devoir").addEventListener("click", ouvrirModalDevoir);
  document.getElementById("btn-prof-creer-devoir-2").addEventListener("click", ouvrirModalDevoir);
  document.getElementById("btn-fermer-modal-devoir").addEventListener("click", function() {
    document.getElementById("modal-devoir").className = "modal-fond";
  });

  document.getElementById("btn-prof-parcourir").addEventListener("click", ouvrirModalMatieres);
  document.getElementById("btn-fermer-modal-matieres").addEventListener("click", function() {
    document.getElementById("modal-matieres").className = "modal-fond";
  });

  document.getElementById("btn-fermer-modal-conseil").addEventListener("click", function() {
    document.getElementById("modal-conseil-prof").className = "modal-fond";
  });
}

/* --------------------------------------------------------------------------
   Formulaires Professeur (onsubmit = return false)
   -------------------------------------------------------------------------- */
function initialiserFormulairesProf() {
  document.getElementById("form-creer-classe").onsubmit = function() {
    const nom = supprimerEspaces(document.getElementById("classe-nom").value);
    const niveau = document.getElementById("classe-niveau").value;
    const matiere = document.getElementById("classe-matiere").value;
    const ret = document.getElementById("retour-creer-classe");

    if (nom.length < 2) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Veuillez entrer un nom de classe (2 caractères minimum).";
      ret.style.display = "block";
      return false;
    }

    compteurClasseProf = compteurClasseProf + 1;
    classesProfListe[classesProfListe.length] = {
      id: "cls_" + compteurClasseProf,
      nom: nom,
      niveau: niveau,
      matiere: matiere,
      code: genererCodeClasseSimple(),
      elevesIds: []
    };

    document.getElementById("modal-classe").className = "modal-fond";
    rafraichirProf();
    return false;
  };

  document.getElementById("form-creer-devoir").onsubmit = function() {
    const classeId = document.getElementById("devoir-classe").value;
    const titre = supprimerEspaces(document.getElementById("devoir-titre").value);
    const matiere = supprimerEspaces(document.getElementById("devoir-matiere").value);
    const echeance = supprimerEspaces(document.getElementById("devoir-echeance").value);
    const ret = document.getElementById("retour-creer-devoir");

    if (classeId === "" || titre.length < 3) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Sélectionnez une classe et indiquez un titre de devoir.";
      ret.style.display = "block";
      return false;
    }

    compteurDevoirProf = compteurDevoirProf + 1;
    devoirsProfListe[devoirsProfListe.length] = {
      id: "dev_" + compteurDevoirProf,
      classeId: classeId,
      titre: titre,
      matiere: matiere !== "" ? matiere : "Général",
      echeance: echeance,
      nbFaits: 0
    };

    document.getElementById("modal-devoir").className = "modal-fond";
    rafraichirProf();
    return false;
  };

  document.getElementById("form-envoyer-conseil").onsubmit = function() {
    const texte = supprimerEspaces(document.getElementById("conseil-prof-texte").value);
    const ret = document.getElementById("retour-envoyer-conseil");

    if (texte.length < 4) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Écrivez un message d'au moins 4 caractères.";
      ret.style.display = "block";
      return false;
    }

    conseilsEnvoyesProf[conseilsEnvoyesProf.length] = {
      eleveId: eleveConseilCourantId,
      texte: texte
    };

    document.getElementById("conseil-prof-texte").value = "";
    ret.className = "message-retour message-succes";
    ret.innerHTML = "Conseil envoyé à l'élève.";
    ret.style.display = "block";
    return false;
  };

  document.getElementById("form-params-prof").onsubmit = function() {
    const prenom = supprimerEspaces(document.getElementById("param-prof-prenom").value);
    const nom = supprimerEspaces(document.getElementById("param-prof-nom").value);
    const typeProf = document.getElementById("param-prof-type").value;
    const ecole = supprimerEspaces(document.getElementById("param-prof-ecole").value);
    const ret = document.getElementById("retour-params-prof");

    if (prenom === "" || nom === "") {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Le prénom et le nom sont obligatoires.";
      ret.style.display = "block";
      return false;
    }

    profActuel.prenom = prenom;
    profActuel.nom = nom;
    profActuel.typeProf = typeProf;
    profActuel.ecole = ecole;
    rafraichirProf();

    ret.className = "message-retour message-succes";
    ret.innerHTML = "Paramètres enregistrés.";
    ret.style.display = "block";
    return false;
  };
}

/* --------------------------------------------------------------------------
   Démarrage de la page Tableau de bord Professeur
   -------------------------------------------------------------------------- */
window.addEventListener("DOMContentLoaded", function() {
  const roleUrl = normaliserRole(extraireParametreUrlAuth("role"));
  const prenomUrl = extraireParametreUrlAuth("prenom");
  const nomUrl = extraireParametreUrlAuth("nom");
  const emailUrl = extraireParametreUrlAuth("email");

  if (roleUrl !== "" && roleUrl !== "professeur") {
    const blocProt = document.getElementById("bloc-protection-prof");
    blocProt.style.display = "block";
    blocProt.innerHTML =
      "<div class=\"carte-formulaire\">" +
      "<div class=\"message-retour message-erreur\" style=\"display: block;\">" +
      "Cet espace est réservé aux comptes Professeur." +
      "</div>" +
      "<a href=\"" + urlDashboardRole(roleUrl) + "\" class=\"bouton\">Aller vers mon tableau de bord</a>" +
      "</div>";
    return;
  }

  if (prenomUrl !== "") {
    profActuel.prenom = prenomUrl;
  }
  if (nomUrl !== "") {
    profActuel.nom = nomUrl;
  }
  if (emailUrl !== "") {
    profActuel.email = emailUrl;
  }

  document.getElementById("contenu-dashboard-prof").style.display = "block";
  initialiserMenuLateralProf();
  initialiserModalesProf();
  initialiserFormulairesProf();
  rafraichirProf();
});
