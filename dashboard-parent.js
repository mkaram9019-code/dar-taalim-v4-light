/* ==========================================================================
   Dar Taalim — Tableau de bord Parent (conforme au cours FSSM)
   Données conservées en mémoire dans des tableaux JavaScript.
   ========================================================================== */

/* Profil parent en mémoire */
const parentActuel = {
  id: "u_demo_parent",
  prenom: "Karam",
  nom: "Alaoui",
  email: "parent@demo.ma",
  enfantsIds: ["u_demo_eleve"]
};

/* Comptes élèves disponibles pour le suivi parent */
const comptesElevesParent = [
  {
    id: "u_demo_eleve",
    prenom: "Amine",
    nom: "Benjelloun",
    email: "eleve@demo.ma",
    username: "amine_eleve",
    niveau: "Lycée — 2e année Bac",
    cours: ["maths-fonctions", "phys-mecanique", "info-web"],
    leconsTerminees: ["maths-fonctions"],
    points: 150,
    minutes: 25,
    classesRejointes: ["cls_demo_1"]
  },
  {
    id: "u_enfant_salma",
    prenom: "Salma",
    nom: "Alaoui",
    email: "salma.alaoui@demo.ma",
    username: "salma_alaoui",
    niveau: "Collège — 3e année",
    cours: ["maths-algebre1", "fr-grammaire"],
    leconsTerminees: ["maths-algebre1", "fr-grammaire"],
    points: 220,
    minutes: 45,
    classesRejointes: ["cls_demo_3"]
  }
];

/* Devoirs associés aux classes des enfants */
const devoirsParentListe = [
  {
    id: "dev_1",
    classeId: "cls_demo_1",
    titre: "Série d'exercices sur les dérivées",
    matiere: "Mathématiques",
    echeance: "2026-05-15",
    termineParIds: []
  },
  {
    id: "dev_2",
    classeId: "cls_demo_1",
    titre: "Fiche de révision — Limites et asymptotes",
    matiere: "Mathématiques",
    echeance: "2026-05-10",
    termineParIds: ["u_demo_eleve"]
  },
  {
    id: "dev_3",
    classeId: "cls_demo_3",
    titre: "Rédaction — Argumentation et connecteurs",
    matiere: "Langues (Français & Anglais)",
    echeance: "2026-05-18",
    termineParIds: ["u_enfant_salma"]
  }
];

let etapeModalEnfant = "question";
let modeIdentifiantEnfant = "email";
let compteurNouvelEnfant = 1;

/* Échappe les chevrons HTML sans expression régulière */
function echapperTexteParent(texte) {
  if (!texte) {
    return "";
  }
  return ("" + texte).split("<").join("&lt;").split(">").join("&gt;");
}

/* Vérifie si une valeur existe dans un tableau */
function contientDansTableauParent(tableau, valeur) {
  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] === valeur) {
      return true;
    }
  }
  return false;
}

/* Recherche un élève par identifiant technique */
function trouverEleveParentParId(eleveId) {
  for (let i = 0; i < comptesElevesParent.length; i++) {
    if (comptesElevesParent[i].id === eleveId) {
      return comptesElevesParent[i];
    }
  }
  return null;
}

/* Recherche un élève par email ou nom d'utilisateur */
function trouverEleveParentParIdent(identifiant) {
  const cible = supprimerEspaces(identifiant).toLowerCase();
  if (cible === "") {
    return null;
  }
  for (let i = 0; i < comptesElevesParent.length; i++) {
    const e = comptesElevesParent[i];
    if (e.email.toLowerCase() === cible || e.username.toLowerCase() === cible) {
      return e;
    }
  }
  return null;
}

/* Rafraîchit toutes les sections du tableau de bord parent */
function rafraichirParent() {
  document.getElementById("parent-bienvenue").innerHTML =
    "Bienvenue, " + echapperTexteParent(parentActuel.prenom) + " " + echapperTexteParent(parentActuel.nom);

  document.getElementById("param-parent-prenom").value = parentActuel.prenom;
  document.getElementById("param-parent-nom").value = parentActuel.nom;
  document.getElementById("param-parent-email").value = parentActuel.email;

  afficherMesEnfants();
  afficherDevoirsEnfants();
}

/* Navigation entre les 3 onglets (Activité, Devoirs, Paramètres) */
function activerOngletParent(nomOnglet) {
  const onglets = ["activite", "devoirs", "parametres"];
  for (let i = 0; i < onglets.length; i++) {
    const bloc = document.getElementById("tab-parent-" + onglets[i]);
    if (bloc) {
      bloc.style.display = (onglets[i] === nomOnglet) ? "block" : "none";
    }
  }
  const boutons = document.getElementsByClassName("parent-onglet-btn");
  for (let j = 0; j < boutons.length; j++) {
    if (onglets[j] === nomOnglet) {
      boutons[j].className = "parent-onglet-btn actif";
    } else {
      boutons[j].className = "parent-onglet-btn";
    }
  }
}

function creerEcouteurOngletParent(nomOnglet) {
  return function() {
    activerOngletParent(nomOnglet);
  };
}

function initialiserOngletsParent() {
  const onglets = ["activite", "devoirs", "parametres"];
  const boutons = document.getElementsByClassName("parent-onglet-btn");
  for (let i = 0; i < boutons.length; i++) {
    if (i < onglets.length) {
      boutons[i].addEventListener("click", creerEcouteurOngletParent(onglets[i]));
    }
  }
  document.getElementById("btn-ajouter-enfant-haut").addEventListener("click", ouvrirModalEnfant);
}

/* --------------------------------------------------------------------------
   Onglet 1 : Mes enfants
   -------------------------------------------------------------------------- */
function afficherMesEnfants() {
  const conteneur = document.getElementById("conteneur-mes-enfants");
  const enfants = [];

  for (let i = 0; i < parentActuel.enfantsIds.length; i++) {
    const e = trouverEleveParentParId(parentActuel.enfantsIds[i]);
    if (e) {
      enfants[enfants.length] = e;
    }
  }

  if (enfants.length === 0) {
    conteneur.innerHTML =
      "<div class=\"etat-vide\">" +
      "<h3>Aucun enfant lié pour le moment</h3>" +
      "<p class=\"texte-secondaire\">Ajoutez ou créez le compte de votre enfant pour suivre ses cours.</p>" +
      "<input type=\"button\" id=\"btn-ajouter-enfant-vide\" class=\"bouton\" value=\"Ajouter un enfant\">" +
      "</div>";
    document.getElementById("btn-ajouter-enfant-vide").addEventListener("click", ouvrirModalEnfant);
    return;
  }

  let html = "<div class=\"grille-cartes\">";
  for (let idx = 0; idx < enfants.length; idx++) {
    const enf = enfants[idx];
    const coursIds = enf.cours;
    const termines = enf.leconsTerminees;
    const pct = coursIds.length > 0 ? parseInt((termines.length * 100) / coursIds.length, 10) : 0;

    html += "<article class=\"carte\">";
    html += "<div class=\"ligne-devoir-entete\">";
    html += "<div>";
    html += "<h3 class=\"sans-marge-bas\">" + echapperTexteParent(enf.prenom + " " + enf.nom) + "</h3>";
    html += "<span class=\"texte-secondaire texte-petit\">" + echapperTexteParent(enf.email || enf.username) + "</span>";
    html += "</div>";
    html += "<span class=\"badge\">" + enf.points + " pts</span>";
    html += "</div>";

    html += "<p class=\"espace-bas-petit\"><strong>Niveau :</strong> " +
      (enf.niveau ? echapperTexteParent(enf.niveau) : "Non personnalisé") + "</p>";

    html += "<div class=\"espace-bas-moyen\">";
    html += "<div class=\"ligne-devoir-entete\">";
    html += "<span class=\"texte-petit texte-gras\">Progression globale</span>";
    html += "<span class=\"texte-petit\">" + pct + " % (" + termines.length + " / " + coursIds.length + ")</span>";
    html += "</div>";
    html += "<div class=\"barre-progression-fond\"><div class=\"barre-progression-remplie\" style=\"width: " + pct + "%;\"></div></div>";
    html += "</div>";

    html += "<p class=\"texte-petit texte-gras\">Cours choisis :</p>";
    if (coursIds.length === 0) {
      html += "<p class=\"texte-secondaire texte-petit\">Aucun cours sélectionné.</p>";
    } else {
      html += "<div class=\"liste-badges-flex espace-bas-petit\">";
      for (let c = 0; c < coursIds.length; c++) {
        const info = trouverCoursParId(coursIds[c]);
        if (info) {
          const fait = contientDansTableauParent(termines, coursIds[c]);
          html += "<span class=\"badge " + (fait ? "badge-succes" : "") + "\">" +
            (fait ? "OK : " : "") + echapperTexteParent(info.cours.titre) + "</span>";
        }
      }
      html += "</div>";
    }

    html += "<p class=\"texte-secondaire texte-petit sans-marge-bas\">Temps d'exercice : <strong>" + enf.minutes + " min</strong></p>";
    html += "</article>";
  }
  html += "</div>";
  conteneur.innerHTML = html;
}

/* --------------------------------------------------------------------------
   Onglet 2 : Devoirs des enfants
   -------------------------------------------------------------------------- */
function afficherDevoirsEnfants() {
  const conteneur = document.getElementById("conteneur-devoirs-enfants");
  const enfants = [];

  for (let i = 0; i < parentActuel.enfantsIds.length; i++) {
    const e = trouverEleveParentParId(parentActuel.enfantsIds[i]);
    if (e) {
      enfants[enfants.length] = e;
    }
  }

  if (enfants.length === 0) {
    conteneur.innerHTML = "<div class=\"etat-vide\"><p>Ajoutez d'abord un enfant pour voir ses devoirs.</p></div>";
    return;
  }

  const lignes = [];
  for (let i = 0; i < enfants.length; i++) {
    const enf = enfants[i];
    for (let j = 0; j < devoirsParentListe.length; j++) {
      const d = devoirsParentListe[j];
      if (contientDansTableauParent(enf.classesRejointes, d.classeId)) {
        lignes[lignes.length] = { enfant: enf, devoir: d };
      }
    }
  }

  if (lignes.length === 0) {
    conteneur.innerHTML = "<div class=\"etat-vide\"><p>Aucun devoir assigné pour vos enfants.</p></div>";
    return;
  }

  let html = "<div class=\"conteneur-tableau carte-verre\"><table><thead><tr>" +
    "<th>Enfant</th>" +
    "<th>Devoir</th>" +
    "<th>Matière</th>" +
    "<th>Échéance</th>" +
    "<th>Statut</th>" +
    "</tr></thead><tbody>";

  for (let k = 0; k < lignes.length; k++) {
    const item = lignes[k];
    const fait = contientDansTableauParent(item.devoir.termineParIds, item.enfant.id);
    html += "<tr>";
    html += "<td><strong>" + echapperTexteParent(item.enfant.prenom) + "</strong></td>";
    html += "<td>" + echapperTexteParent(item.devoir.titre) + "</td>";
    html += "<td>" + echapperTexteParent(item.devoir.matiere) + "</td>";
    html += "<td>" + echapperTexteParent(item.devoir.echeance || "Libre") + "</td>";
    html += "<td><span class=\"badge " + (fait ? "badge-succes" : "badge-accent") + "\">" +
      (fait ? "Terminé" : "En cours") + "</span></td>";
    html += "</tr>";
  }
  html += "</tbody></table></div>";
  conteneur.innerHTML = html;
}

/* --------------------------------------------------------------------------
   Fenêtre modale « Ajouter un enfant »
   -------------------------------------------------------------------------- */
function obtenirChoixCompteEnfant() {
  if (document.getElementById("enfant-compte-oui").checked) {
    return "oui";
  }
  if (document.getElementById("enfant-compte-non").checked) {
    return "non";
  }
  return "";
}

function ouvrirModalEnfant() {
  document.getElementById("enfant-compte-oui").checked = false;
  document.getElementById("enfant-compte-non").checked = false;
  document.getElementById("enfant-email-existant").value = "";
  document.getElementById("enfant-dob-mois").value = "";
  document.getElementById("enfant-dob-annee").value = "";
  document.getElementById("enfant-prenom").value = "";
  document.getElementById("enfant-nom").value = "";
  document.getElementById("enfant-email-nouveau").value = "";
  document.getElementById("enfant-pseudo-nouveau").value = "";
  document.getElementById("enfant-mdp-nouveau").value = "";

  document.getElementById("retour-enfant-question").style.display = "none";
  document.getElementById("retour-enfant-oui").style.display = "none";
  document.getElementById("retour-enfant-dob").style.display = "none";
  document.getElementById("retour-enfant-creation").style.display = "none";

  modeIdentifiantEnfant = "email";
  document.getElementById("bloc-enfant-email").style.display = "block";
  document.getElementById("bloc-enfant-pseudo").style.display = "none";

  afficherEtapeModalEnfant("question");
  document.getElementById("modal-enfant").className = "modal-fond ouvert";
}

function fermerModalEnfant() {
  document.getElementById("modal-enfant").className = "modal-fond";
}

function afficherEtapeModalEnfant(etape) {
  etapeModalEnfant = etape;
  document.getElementById("enfant-etape-question").style.display = (etape === "question") ? "block" : "none";
  document.getElementById("enfant-etape-oui").style.display = (etape === "oui") ? "block" : "none";
  document.getElementById("enfant-etape-dob").style.display = (etape === "dob") ? "block" : "none";
  document.getElementById("enfant-etape-creation").style.display = (etape === "creation") ? "block" : "none";
  document.getElementById("btn-enfant-retour").style.display = (etape === "question") ? "none" : "inline-block";

  const btnSuiv = document.getElementById("btn-enfant-suivant");
  if (etape === "oui") {
    btnSuiv.value = "Relier ce compte";
  } else if (etape === "creation") {
    btnSuiv.value = "Créer le compte enfant";
  } else {
    btnSuiv.value = "Suivant";
  }
}

function relierEnfantExistant() {
  const email = supprimerEspaces(document.getElementById("enfant-email-existant").value);
  const ret = document.getElementById("retour-enfant-oui");

  if (!estEmailValideAuth(email)) {
    ret.className = "message-retour message-erreur";
    ret.innerHTML = "Adresse email invalide.";
    ret.style.display = "block";
    return;
  }

  const enfant = trouverEleveParentParIdent(email);
  if (!enfant) {
    ret.className = "message-retour message-erreur";
    ret.innerHTML = "Aucun élève trouvé avec l'adresse " + echapperTexteParent(email) + " (essayez salma.alaoui@demo.ma).";
    ret.style.display = "block";
    return;
  }

  if (contientDansTableauParent(parentActuel.enfantsIds, enfant.id)) {
    ret.className = "message-retour message-info";
    ret.innerHTML = "Cet élève est déjà relié à votre compte parent.";
    ret.style.display = "block";
    return;
  }

  parentActuel.enfantsIds[parentActuel.enfantsIds.length] = enfant.id;
  fermerModalEnfant();
  rafraichirParent();
}

function creerNouveauCompteEnfant() {
  const prenom = supprimerEspaces(document.getElementById("enfant-prenom").value);
  const nom = supprimerEspaces(document.getElementById("enfant-nom").value);
  const mdp = document.getElementById("enfant-mdp-nouveau").value;
  const ret = document.getElementById("retour-enfant-creation");

  if (prenom.length < 2 || nom.length < 2) {
    ret.className = "message-retour message-erreur";
    ret.innerHTML = "Entrez le prénom et le nom de l'enfant.";
    ret.style.display = "block";
    return;
  }

  let email = "";
  let username = "";
  if (modeIdentifiantEnfant === "email") {
    email = supprimerEspaces(document.getElementById("enfant-email-nouveau").value);
    if (!estEmailValideAuth(email)) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Adresse email invalide.";
      ret.style.display = "block";
      return;
    }
    if (trouverEleveParentParIdent(email) !== null) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Cet email est déjà utilisé.";
      ret.style.display = "block";
      return;
    }
  } else {
    username = supprimerEspaces(document.getElementById("enfant-pseudo-nouveau").value);
    if (username.length < 3) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Le nom d'utilisateur doit contenir au moins 3 caractères.";
      ret.style.display = "block";
      return;
    }
    if (trouverEleveParentParIdent(username) !== null) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Ce nom d'utilisateur est déjà pris.";
      ret.style.display = "block";
      return;
    }
  }

  if (!estMotDePasseValideAuth(mdp)) {
    ret.className = "message-retour message-erreur";
    ret.innerHTML = "Le mot de passe doit contenir au moins 8 caractères.";
    ret.style.display = "block";
    return;
  }

  compteurNouvelEnfant = compteurNouvelEnfant + 1;
  const nouvelId = "u_enfant_" + compteurNouvelEnfant;
  const nouvelEnfant = {
    id: nouvelId,
    prenom: prenom,
    nom: nom,
    email: email,
    username: username,
    niveau: "Collège — 1re année",
    cours: ["maths-arithmetique"],
    leconsTerminees: [],
    points: 0,
    minutes: 0,
    classesRejointes: []
  };

  comptesElevesParent[comptesElevesParent.length] = nouvelEnfant;
  parentActuel.enfantsIds[parentActuel.enfantsIds.length] = nouvelId;
  fermerModalEnfant();
  rafraichirParent();
}

function initialiserModalEnfant() {
  remplirSelectsDateNaissance(
    document.getElementById("enfant-dob-mois"),
    document.getElementById("enfant-dob-annee")
  );
  attacherToggleOeilMdp("enfant-mdp-nouveau", "btn-oeil-enfant");

  document.getElementById("btn-fermer-modal-enfant").addEventListener("click", fermerModalEnfant);

  document.getElementById("bloc-radio-oui").addEventListener("click", function() {
    document.getElementById("enfant-compte-oui").checked = true;
    document.getElementById("retour-enfant-question").style.display = "none";
  });
  document.getElementById("bloc-radio-non").addEventListener("click", function() {
    document.getElementById("enfant-compte-non").checked = true;
    document.getElementById("retour-enfant-question").style.display = "none";
  });

  document.getElementById("btn-basculer-pseudo").addEventListener("click", function() {
    modeIdentifiantEnfant = "pseudo";
    document.getElementById("bloc-enfant-email").style.display = "none";
    document.getElementById("bloc-enfant-pseudo").style.display = "block";
  });

  document.getElementById("btn-basculer-email").addEventListener("click", function() {
    modeIdentifiantEnfant = "email";
    document.getElementById("bloc-enfant-pseudo").style.display = "none";
    document.getElementById("bloc-enfant-email").style.display = "block";
  });

  document.getElementById("btn-enfant-retour").addEventListener("click", function() {
    if (etapeModalEnfant === "oui" || etapeModalEnfant === "dob") {
      afficherEtapeModalEnfant("question");
    } else if (etapeModalEnfant === "creation") {
      afficherEtapeModalEnfant("dob");
    }
  });

  document.getElementById("btn-enfant-suivant").addEventListener("click", function() {
    if (etapeModalEnfant === "question") {
      const choix = obtenirChoixCompteEnfant();
      const retQ = document.getElementById("retour-enfant-question");
      if (choix === "oui") {
        retQ.style.display = "none";
        afficherEtapeModalEnfant("oui");
      } else if (choix === "non") {
        retQ.style.display = "none";
        afficherEtapeModalEnfant("dob");
      } else {
        retQ.className = "message-retour message-erreur";
        retQ.innerHTML = "Choisissez une option pour continuer.";
        retQ.style.display = "block";
      }
    } else if (etapeModalEnfant === "oui") {
      relierEnfantExistant();
    } else if (etapeModalEnfant === "dob") {
      const m = document.getElementById("enfant-dob-mois").value;
      const a = document.getElementById("enfant-dob-annee").value;
      const retDob = document.getElementById("retour-enfant-dob");
      if (m === "" || a === "") {
        retDob.className = "message-retour message-erreur";
        retDob.innerHTML = "Sélectionnez le mois et l'année de naissance.";
        retDob.style.display = "block";
        return;
      }
      retDob.style.display = "none";
      afficherEtapeModalEnfant("creation");
    } else if (etapeModalEnfant === "creation") {
      creerNouveauCompteEnfant();
    }
  });
}

/* --------------------------------------------------------------------------
   Onglet 3 : Paramètres Parent
   -------------------------------------------------------------------------- */
function initialiserParametresParent() {
  document.getElementById("form-params-parent").onsubmit = function() {
    const prenom = supprimerEspaces(document.getElementById("param-parent-prenom").value);
    const nom = supprimerEspaces(document.getElementById("param-parent-nom").value);
    const email = supprimerEspaces(document.getElementById("param-parent-email").value);
    const ret = document.getElementById("retour-params-parent");

    if (prenom === "" || nom === "") {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Le prénom et le nom sont obligatoires.";
      ret.style.display = "block";
      return false;
    }

    if (!estEmailValideAuth(email)) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Adresse email invalide.";
      ret.style.display = "block";
      return false;
    }

    parentActuel.prenom = prenom;
    parentActuel.nom = nom;
    parentActuel.email = email;
    rafraichirParent();

    ret.className = "message-retour message-succes";
    ret.innerHTML = "Modifications enregistrées.";
    ret.style.display = "block";
    return false;
  };
}

/* --------------------------------------------------------------------------
   Démarrage de la page Tableau de bord Parent
   -------------------------------------------------------------------------- */
window.addEventListener("DOMContentLoaded", function() {
  const roleUrl = normaliserRole(extraireParametreUrlAuth("role"));
  const prenomUrl = extraireParametreUrlAuth("prenom");
  const nomUrl = extraireParametreUrlAuth("nom");
  const emailUrl = extraireParametreUrlAuth("email");

  if (roleUrl !== "" && roleUrl !== "parent") {
    const blocProt = document.getElementById("bloc-protection-parent");
    blocProt.style.display = "block";
    blocProt.innerHTML =
      "<div class=\"carte-formulaire\">" +
      "<div class=\"message-retour message-erreur\" style=\"display: block;\">" +
      "Cet espace est réservé aux comptes Parent." +
      "</div>" +
      "<a href=\"" + urlDashboardRole(roleUrl) + "\" class=\"bouton\">Aller vers mon tableau de bord</a>" +
      "</div>";
    return;
  }

  if (prenomUrl !== "") {
    parentActuel.prenom = prenomUrl;
  }
  if (nomUrl !== "") {
    parentActuel.nom = nomUrl;
  }
  if (emailUrl !== "") {
    parentActuel.email = emailUrl;
  }

  document.getElementById("contenu-dashboard-parent").style.display = "block";
  initialiserOngletsParent();
  initialiserModalEnfant();
  initialiserParametresParent();
  rafraichirParent();
});
