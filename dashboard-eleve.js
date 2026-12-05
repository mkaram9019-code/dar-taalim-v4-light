/* ==========================================================================
   Dar Taalim — Tableau de bord Élève / Étudiant (conforme au cours FSSM)
   Données conservées en mémoire dans des tableaux JavaScript.
   ========================================================================== */

/* Profil élève en mémoire */
const eleveActuel = {
  id: "u_demo_eleve",
  prenom: "Amine",
  nom: "Benjelloun",
  email: "eleve@demo.ma",
  niveau: "Lycée — 2e année Bac",
  personnalise: true,
  cours: ["maths-fonctions", "phys-mecanique", "info-web"],
  leconsTerminees: ["maths-fonctions"],
  points: 150,
  serieSemaines: 1,
  minutes: 25,
  bio: "Préparation du Baccalauréat Sciences Maths.",
  classesRejointes: ["cls_demo_1"],
  profsLiesIds: ["u_demo_prof"]
};

/* Classes et professeurs disponibles en mémoire */
const classesDisponiblesEleve = [
  {
    id: "cls_demo_1",
    nom: "2e Bac Sciences Maths A",
    niveau: "Lycée",
    matiere: "Mathématiques",
    code: "DT-7K4M9P",
    profId: "u_demo_prof"
  },
  {
    id: "cls_demo_2",
    nom: "Physique-Chimie Terminale",
    niveau: "Lycée",
    matiere: "Sciences (Physique & Chimie)",
    code: "DT-3M8P2L",
    profId: "u_prof_youssef"
  }
];

const profsDisponiblesEleve = [
  {
    id: "u_demo_prof",
    prenom: "Salma",
    nom: "El Amrani",
    email: "prof@demo.ma",
    ecole: "Lycée Mohammed V — Marrakech"
  },
  {
    id: "u_prof_youssef",
    prenom: "Youssef",
    nom: "Bennani",
    email: "youssef.bennani@demo.ma",
    ecole: "Lycée Hassan II — Casablanca"
  }
];

/* Devoirs assignés par les professeurs */
const devoirsEleveListe = [
  {
    id: "dev_1",
    classeId: "cls_demo_1",
    titre: "Série d'exercices sur les dérivées",
    matiere: "Mathématiques",
    echeance: "2026-05-15",
    termine: false
  },
  {
    id: "dev_2",
    classeId: "cls_demo_1",
    titre: "Fiche de révision — Limites et asymptotes",
    matiere: "Mathématiques",
    echeance: "2026-05-10",
    termine: true
  },
  {
    id: "dev_3",
    classeId: "cls_demo_2",
    titre: "Exercices sur les lois de Newton",
    matiere: "Sciences (Physique & Chimie)",
    echeance: "2026-05-20",
    termine: false
  }
];

/* Conseils reçus des professeurs */
const conseilsRecusEleve = [
  {
    profNom: "Salma El Amrani",
    texte: "Très bon démarrage sur les fonctions ! Pensez à réviser la règle de dérivation des puissances."
  }
];

/* Variables d'état des fenêtres modales */
let etapePers = 1;
let niveauTemp = "";
let coursTemp = [];
const matieresEtendues = {};
let coursEnLecture = null;

/* Échappe les chevrons HTML simples sans expression régulière */
function echapperTexteEleve(texte) {
  if (!texte) {
    return "";
  }
  return ("" + texte).split("<").join("&lt;").split(">").join("&gt;");
}

/* Vérifie si une valeur existe dans un tableau */
function contientValeur(tableau, valeur) {
  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] === valeur) {
      return true;
    }
  }
  return false;
}

/* Copie un tableau avec une boucle for */
function copierTableau(source) {
  const copie = [];
  for (let i = 0; i < source.length; i++) {
    copie[copie.length] = source[i];
  }
  return copie;
}

/* Cherche un professeur disponible par son identifiant */
function trouverProfDispoParId(profId) {
  for (let i = 0; i < profsDisponiblesEleve.length; i++) {
    if (profsDisponiblesEleve[i].id === profId) {
      return profsDisponiblesEleve[i];
    }
  }
  return null;
}

/* Met à jour toutes les zones du tableau de bord élève */
function rafraichirToutEleve() {
  const leconsFaites = eleveActuel.leconsTerminees;
  const totalCours = eleveActuel.cours.length > 0 ? eleveActuel.cours.length : 1;
  const competencesAcquises = leconsFaites.length;
  const niveauJeu = 1 + parseInt(competencesAcquises / 2, 10);
  const denominateur = totalCours > 4 ? totalCours : 4;
  let pourcent = parseInt((competencesAcquises * 100) / denominateur, 10);
  if (pourcent > 100) {
    pourcent = 100;
  }

  const serie = eleveActuel.serieSemaines > 0 ? eleveActuel.serieSemaines : (competencesAcquises > 0 ? 1 : 0);
  document.getElementById("stat-serie").innerHTML = ("" + serie);
  document.getElementById("stat-points").innerHTML = eleveActuel.points + " pts d'énergie";
  document.getElementById("stat-niveau-jeu").innerHTML = "Niveau " + niveauJeu;
  document.getElementById("stat-competences").innerHTML = competencesAcquises + " / " + denominateur;
  document.getElementById("barre-niveau-remplissage").style.width = pourcent + "%";

  if (competencesAcquises > 0) {
    document.getElementById("streak-message").innerHTML =
      "Bravo " + echapperTexteEleve(eleveActuel.prenom) + ", votre série continue !";
  } else {
    document.getElementById("streak-message").innerHTML = "Lancez votre série hebdomadaire !";
  }

  const p0 = eleveActuel.prenom.length > 0 ? eleveActuel.prenom.charAt(0) : "E";
  const n0 = eleveActuel.nom.length > 0 ? eleveActuel.nom.charAt(0) : "";
  document.getElementById("eleve-avatar").innerHTML = (p0 + n0).toUpperCase();
  document.getElementById("eleve-bienvenue").innerHTML =
    "Bienvenue, " + echapperTexteEleve(eleveActuel.prenom) + " " + echapperTexteEleve(eleveActuel.nom);
  document.getElementById("eleve-sous-titre").innerHTML =
    (eleveActuel.niveau ? echapperTexteEleve(eleveActuel.niveau) : "Niveau non défini") +
    " · " + echapperTexteEleve(eleveActuel.email);

  afficherMesCours();
  afficherDevoirsEleve();
  afficherProgression();
  afficherProfilEleve();
  afficherProfesseursEleve();
}

/* Change d'onglet dans la navigation latérale */
function activerOngletEleve(nomOnglet) {
  const onglets = ["cours", "progression", "profil", "professeurs"];
  for (let i = 0; i < onglets.length; i++) {
    const bloc = document.getElementById("onglet-" + onglets[i]);
    if (bloc) {
      bloc.style.display = (onglets[i] === nomOnglet) ? "block" : "none";
    }
  }
  const boutons = document.getElementsByClassName("dash-nav-btn");
  for (let j = 0; j < boutons.length; j++) {
    if (onglets[j] === nomOnglet) {
      boutons[j].className = "dash-nav-btn actif";
    } else {
      boutons[j].className = "dash-nav-btn";
    }
  }
}

function creerEcouteurOngletEleve(nomOnglet) {
  return function() {
    activerOngletEleve(nomOnglet);
  };
}

function initialiserNavigationEleve() {
  const onglets = ["cours", "progression", "profil", "professeurs"];
  const boutons = document.getElementsByClassName("dash-nav-btn");
  for (let i = 0; i < boutons.length; i++) {
    if (i < onglets.length) {
      boutons[i].addEventListener("click", creerEcouteurOngletEleve(onglets[i]));
    }
  }

  document.getElementById("btn-aller-profil").addEventListener("click", function() {
    activerOngletEleve("profil");
  });
  document.getElementById("btn-ouvrir-personnaliser-haut").addEventListener("click", function() {
    ouvrirModalPersonnaliser(1);
  });
  document.getElementById("btn-modifier-cours").addEventListener("click", function() {
    ouvrirModalPersonnaliser(2);
  });
  document.getElementById("btn-ajouter-autre-cours").addEventListener("click", function() {
    ouvrirModalPersonnaliser(2);
  });
}

/* --------------------------------------------------------------------------
   Fenêtre modale « Personnaliser niveau & cours »
   -------------------------------------------------------------------------- */
function initialiserModalPersonnaliser() {
  document.getElementById("btn-fermer-personnaliser").addEventListener("click", function() {
    document.getElementById("modal-personnaliser").className = "modal-fond";
  });

  document.getElementById("btn-pers-retour").addEventListener("click", function() {
    afficherEtapePersonnaliser(1);
  });

  document.getElementById("btn-pers-continuer").addEventListener("click", function() {
    const err = document.getElementById("pers-erreur");
    err.style.display = "none";

    if (etapePers === 1) {
      if (niveauTemp === "") {
        err.innerHTML = "Veuillez choisir votre niveau scolaire pour continuer.";
        err.style.display = "block";
        return;
      }
      afficherEtapePersonnaliser(2);
    } else {
      if (coursTemp.length === 0) {
        err.innerHTML = "Sélectionnez au moins un cours.";
        err.style.display = "block";
        return;
      }
      eleveActuel.niveau = niveauTemp;
      eleveActuel.cours = copierTableau(coursTemp);
      eleveActuel.personnalise = true;
      document.getElementById("modal-personnaliser").className = "modal-fond";
      rafraichirToutEleve();
    }
  });
}

function ouvrirModalPersonnaliser(etapeInitiale) {
  niveauTemp = eleveActuel.niveau || "";
  coursTemp = copierTableau(eleveActuel.cours);
  document.getElementById("pers-erreur").style.display = "none";
  document.getElementById("modal-personnaliser").className = "modal-fond ouvert";
  afficherEtapePersonnaliser((etapeInitiale === 2 && niveauTemp !== "") ? 2 : 1);
}

function afficherEtapePersonnaliser(numEtape) {
  etapePers = numEtape;
  document.getElementById("pers-erreur").style.display = "none";

  const div1 = document.getElementById("pers-etape-1");
  const div2 = document.getElementById("pers-etape-2");
  const btnRetour = document.getElementById("btn-pers-retour");
  const dot1 = document.getElementById("dot-etape-1");
  const dot2 = document.getElementById("dot-etape-2");
  const txtEtape = document.getElementById("txt-etape-pers");

  if (numEtape === 1) {
    div1.style.display = "block";
    div2.style.display = "none";
    btnRetour.style.display = "none";
    dot1.className = "point-etape actif";
    dot2.className = "point-etape";
    txtEtape.innerHTML = "Étape 1 sur 2";
    document.getElementById("pers-banniere-titre").innerHTML = "Quel est votre niveau ?";
    document.getElementById("pers-banniere-sous").innerHTML = "Nous adaptons les cours à votre parcours.";
    genererNiveauxPersonnaliser();
  } else {
    div1.style.display = "none";
    div2.style.display = "block";
    btnRetour.style.display = "inline-block";
    dot1.className = "point-etape";
    dot2.className = "point-etape actif";
    txtEtape.innerHTML = "Étape 2 sur 2";
    document.getElementById("pers-banniere-titre").innerHTML = "Quels cours souhaitez-vous suivre ?";
    document.getElementById("pers-banniere-sous").innerHTML = "Sélectionnez vos cours favoris.";
    genererCoursPersonnaliser();
  }
  mettreAJourBoutonPersonnaliser();
}

function creerEcouteurRadioNiveau(radioEl, valeurOpt) {
  return function() {
    radioEl.checked = true;
    niveauTemp = valeurOpt;
    document.getElementById("pers-erreur").style.display = "none";
    mettreAJourBoutonPersonnaliser();
  };
}

function genererNiveauxPersonnaliser() {
  const grille = document.getElementById("pers-grille-niveaux");
  let html = "";
  let compteur = 0;

  for (let i = 0; i < CATALOGUE_NIVEAUX.length; i++) {
    const bloc = CATALOGUE_NIVEAUX[i];
    html += "<div class=\"colonne-niveau\">";
    html += "<h4>" + echapperTexteEleve(bloc.categorie) + "</h4>";
    for (let j = 0; j < bloc.options.length; j++) {
      const opt = bloc.options[j];
      const coche = (niveauTemp === opt) ? " checked" : "";
      html += "<div class=\"option-radio-liste pers-niveau-ligne\">";
      html += "<input type=\"radio\" id=\"pers-niv-" + compteur + "\" name=\"pers-niveau\" value=\"" + echapperTexteEleve(opt) + "\"" + coche + ">";
      html += "<span>" + echapperTexteEleve(opt) + "</span>";
      html += "</div>";
      compteur = compteur + 1;
    }
    html += "</div>";
  }
  grille.innerHTML = html;

  const lignes = document.getElementsByClassName("pers-niveau-ligne");
  let idx = 0;
  for (let i = 0; i < CATALOGUE_NIVEAUX.length; i++) {
    for (let j = 0; j < CATALOGUE_NIVEAUX[i].options.length; j++) {
      const optVal = CATALOGUE_NIVEAUX[i].options[j];
      const radioEl = document.getElementById("pers-niv-" + idx);
      if (lignes[idx] && radioEl) {
        lignes[idx].addEventListener("click", creerEcouteurRadioNiveau(radioEl, optVal));
      }
      idx = idx + 1;
    }
  }
}

function creerEcouteurVoirTout(idMatiere) {
  return function() {
    matieresEtendues[idMatiere] = !matieresEtendues[idMatiere];
    genererCoursPersonnaliser();
  };
}

function creerEcouteurCaseCours(chkEl, coursId) {
  return function() {
    if (chkEl.checked) {
      if (!contientValeur(coursTemp, coursId)) {
        coursTemp[coursTemp.length] = coursId;
      }
    } else {
      const nouveau = [];
      for (let i = 0; i < coursTemp.length; i++) {
        if (coursTemp[i] !== coursId) {
          nouveau[nouveau.length] = coursTemp[i];
        }
      }
      coursTemp = nouveau;
    }
    document.getElementById("pers-erreur").style.display = "none";
    mettreAJourBoutonPersonnaliser();
  };
}

function genererCoursPersonnaliser() {
  const conteneur = document.getElementById("pers-liste-matieres");
  let html = "";
  const boutonsVoirIds = [];
  const boutonsVoirMats = [];
  const casesIds = [];
  const coursIds = [];

  for (let i = 0; i < CATALOGUE_MATIERES.length; i++) {
    const matiere = CATALOGUE_MATIERES[i];
    const toutAfficher = Boolean(matieresEtendues[matiere.id]);
    const limite = toutAfficher ? matiere.cours.length : 2;

    html += "<div class=\"groupe-matiere-modal\">";
    html += "<div class=\"groupe-matiere-entete\">";
    html += "<strong>" + echapperTexteEleve(matiere.nom) + "</strong>";
    if (matiere.cours.length > 2) {
      const btnId = "btn-voir-mat-" + matiere.id;
      const libelleBtn = toutAfficher ? "Réduire" : ("Voir tout (" + matiere.cours.length + ")");
      html += "<input type=\"button\" id=\"" + btnId + "\" class=\"bouton bouton-secondaire bouton-petit\" value=\"" + libelleBtn + "\">";
      boutonsVoirIds[boutonsVoirIds.length] = btnId;
      boutonsVoirMats[boutonsVoirMats.length] = matiere.id;
    }
    html += "</div>";

    html += "<div class=\"grille-cours-cases\">";
    for (let j = 0; j < matiere.cours.length && j < limite; j++) {
      const c = matiere.cours[j];
      const coche = contientValeur(coursTemp, c.id) ? " checked" : "";
      const chkId = "chk-cours-" + c.id;
      html += "<div class=\"case-cours-item\">";
      html += "<input type=\"checkbox\" id=\"" + chkId + "\" value=\"" + c.id + "\"" + coche + ">";
      html += "<span>" + echapperTexteEleve(c.titre) + "</span>";
      html += "</div>";
      casesIds[casesIds.length] = chkId;
      coursIds[coursIds.length] = c.id;
    }
    html += "</div></div>";
  }
  conteneur.innerHTML = html;

  for (let b = 0; b < boutonsVoirIds.length; b++) {
    const btnEl = document.getElementById(boutonsVoirIds[b]);
    if (btnEl) {
      btnEl.addEventListener("click", creerEcouteurVoirTout(boutonsVoirMats[b]));
    }
  }

  for (let k = 0; k < casesIds.length; k++) {
    const chkEl = document.getElementById(casesIds[k]);
    if (chkEl) {
      chkEl.addEventListener("change", creerEcouteurCaseCours(chkEl, coursIds[k]));
    }
  }
}

function mettreAJourBoutonPersonnaliser() {
  const btn = document.getElementById("btn-pers-continuer");
  if (etapePers === 1) {
    btn.value = niveauTemp ? "Continuer" : "Choisissez un niveau";
  } else {
    const nb = coursTemp.length;
    const compteur = document.getElementById("pers-compteur-selection");
    if (compteur) {
      compteur.innerHTML = nb + " cours sélectionné(s)";
    }
    btn.value = nb > 0 ? ("Enregistrer (" + nb + ")") : "Choisissez au moins 1 cours";
  }
}

/* --------------------------------------------------------------------------
   Onglet Mes cours & modale leçon interactive
   -------------------------------------------------------------------------- */
function creerEcouteurOuvrirLecon(coursId) {
  return function() {
    ouvrirLeconInteractive(coursId);
  };
}

function afficherMesCours() {
  const conteneur = document.getElementById("liste-mes-cours");
  const leconsFaites = eleveActuel.leconsTerminees;

  if (eleveActuel.cours.length === 0) {
    conteneur.innerHTML =
      "<div class=\"etat-vide\">" +
      "<h3>Aucun cours sélectionné</h3>" +
      "<p>Cliquez sur « Modifier mes cours » pour composer votre programme.</p>" +
      "</div>";
    return;
  }

  let html = "";
  const boutonsIds = [];
  const coursLies = [];

  for (let i = 0; i < eleveActuel.cours.length; i++) {
    const coursId = eleveActuel.cours[i];
    const info = trouverCoursParId(coursId);
    if (!info) {
      continue;
    }
    const estTermine = contientValeur(leconsFaites, coursId);
    const btnId = "btn-commencer-" + coursId;

    html += "<article class=\"carte-cours-detail\">";
    html += "<div class=\"cours-entete-ligne\">";
    html += "<div>";
    html += "<span class=\"badge\">" + echapperTexteEleve(info.matiereNom) + "</span>";
    html += "<h3 class=\"sans-marge-bas\">" + echapperTexteEleve(info.cours.titre) + "</h3>";
    html += "</div>";
    html += "<input type=\"button\" id=\"" + btnId + "\" class=\"bouton bouton-petit\" value=\"" + (estTermine ? "Revoir" : "Commencer") + "\">";
    html += "</div>";

    html += "<ul class=\"liste-chapitres\">";
    for (let j = 0; j < info.cours.chapitres.length; j++) {
      const chap = info.cours.chapitres[j];
      html += "<li class=\"chapitre-item\">";
      html += "<div class=\"chapitre-ligne-gauche\">";
      html += "<span class=\"chapitre-pastille" + (estTermine ? " termine" : "") + "\">" + (estTermine ? "OK" : (j + 1)) + "</span>";
      html += "<span>" + echapperTexteEleve(chap) + "</span>";
      html += "</div>";
      if (j === 0) {
        html += "<span class=\"texte-secondaire texte-petit\">" + (estTermine ? "Maîtrisé" : "À découvrir") + "</span>";
      }
      html += "</li>";
    }
    html += "</ul></article>";

    boutonsIds[boutonsIds.length] = btnId;
    coursLies[coursLies.length] = coursId;
  }

  conteneur.innerHTML = html;

  for (let b = 0; b < boutonsIds.length; b++) {
    const btn = document.getElementById(boutonsIds[b]);
    if (btn) {
      btn.addEventListener("click", creerEcouteurOuvrirLecon(coursLies[b]));
    }
  }
}

function initialiserModalLecon() {
  document.getElementById("btn-fermer-lecon").addEventListener("click", function() {
    document.getElementById("modal-lecon").className = "modal-fond";
  });

  document.getElementById("btn-valider-quiz").addEventListener("click", function() {
    if (!coursEnLecture) {
      return;
    }
    const quiz = coursEnLecture.cours.quiz;
    let bonnesReponses = 0;

    for (let i = 0; i < quiz.length; i++) {
      let choix = -1;
      for (let c = 0; c < quiz[i].choix.length; c++) {
        const radio = document.getElementById("quiz-r-" + i + "-" + c);
        if (radio && radio.checked) {
          choix = c;
        }
      }
      const feedback = document.getElementById("quiz-fb-" + i);
      if (choix === quiz[i].bonneReponse) {
        bonnesReponses = bonnesReponses + 1;
        feedback.className = "message-retour message-succes";
        feedback.innerHTML = "Bonne réponse ! " + echapperTexteEleve(quiz[i].explication);
      } else {
        feedback.className = "message-retour message-erreur";
        feedback.innerHTML = "À revoir : " + echapperTexteEleve(quiz[i].explication);
      }
      feedback.style.display = "block";
    }

    if (!contientValeur(eleveActuel.leconsTerminees, coursEnLecture.cours.id)) {
      eleveActuel.leconsTerminees[eleveActuel.leconsTerminees.length] = coursEnLecture.cours.id;
    }
    eleveActuel.points = eleveActuel.points + (bonnesReponses * 25) + 25;
    eleveActuel.minutes = eleveActuel.minutes + 10;
    if (eleveActuel.serieSemaines < 1) {
      eleveActuel.serieSemaines = 1;
    }

    document.getElementById("lecon-score-info").innerHTML =
      "Score obtenu : " + bonnesReponses + " / " + quiz.length;

    rafraichirToutEleve();
  });
}

function ouvrirLeconInteractive(coursId) {
  const info = trouverCoursParId(coursId);
  if (!info) {
    return;
  }
  coursEnLecture = info;

  document.getElementById("titre-modal-lecon").innerHTML = echapperTexteEleve(info.cours.titre);
  document.getElementById("lecon-score-info").innerHTML = "Répondez au quiz pour gagner des points.";

  let html = "<span class=\"badge\">" + echapperTexteEleve(info.matiereNom) + "</span>";
  html += "<h3>Plan du cours</h3><ul class=\"liste-plan-cours\">";
  for (let i = 0; i < info.cours.chapitres.length; i++) {
    html += "<li>" + echapperTexteEleve(info.cours.chapitres[i]) + "</li>";
  }
  html += "</ul><hr class=\"separateur-doux\">";
  html += "<h3>Quiz de validation</h3>";

  for (let qIdx = 0; qIdx < info.cours.quiz.length; qIdx++) {
    const q = info.cours.quiz[qIdx];
    html += "<div class=\"carte espace-bas-moyen\">";
    html += "<p><strong>Question " + (qIdx + 1) + " :</strong> " + echapperTexteEleve(q.question) + "</p>";
    for (let cIdx = 0; cIdx < q.choix.length; cIdx++) {
      html += "<div class=\"option-radio-liste\">";
      html += "<input type=\"radio\" id=\"quiz-r-" + qIdx + "-" + cIdx + "\" name=\"quiz-q-" + qIdx + "\" value=\"" + cIdx + "\">";
      html += "<span>" + echapperTexteEleve(q.choix[cIdx]) + "</span>";
      html += "</div>";
    }
    html += "<div id=\"quiz-fb-" + qIdx + "\" class=\"message-retour\"></div>";
    html += "</div>";
  }

  document.getElementById("corps-modal-lecon").innerHTML = html;
  document.getElementById("modal-lecon").className = "modal-fond ouvert";
}

/* --------------------------------------------------------------------------
   Devoirs assignés
   -------------------------------------------------------------------------- */
function creerEcouteurTerminerDevoir(devoirObj) {
  return function() {
    devoirObj.termine = true;
    eleveActuel.points = eleveActuel.points + 40;
    rafraichirToutEleve();
  };
}

function afficherDevoirsEleve() {
  const conteneur = document.getElementById("liste-devoirs-eleve");
  const mesDevoirs = [];

  for (let i = 0; i < devoirsEleveListe.length; i++) {
    if (contientValeur(eleveActuel.classesRejointes, devoirsEleveListe[i].classeId)) {
      mesDevoirs[mesDevoirs.length] = devoirsEleveListe[i];
    }
  }

  if (mesDevoirs.length === 0) {
    conteneur.innerHTML = "<p class=\"texte-secondaire sans-marge-bas\">Aucun devoir assigné.</p>";
    return;
  }

  let html = "";
  const boutonsIds = [];
  const devoirsCibles = [];

  for (let j = 0; j < mesDevoirs.length; j++) {
    const d = mesDevoirs[j];
    html += "<div class=\"bloc-element-liste\">";
    html += "<div class=\"ligne-devoir-entete\">";
    html += "<strong>" + echapperTexteEleve(d.titre) + "</strong>";
    html += "<span class=\"badge " + (d.termine ? "badge-succes" : "badge-accent") + "\">" + (d.termine ? "Terminé" : "À faire") + "</span>";
    html += "</div>";
    html += "<p class=\"texte-secondaire texte-petit espace-bas-petit\">" + echapperTexteEleve(d.matiere);
    if (d.echeance) {
      html += " · Pour le " + echapperTexteEleve(d.echeance);
    }
    html += "</p>";
    if (!d.termine) {
      const btnId = "btn-dev-" + d.id;
      html += "<input type=\"button\" id=\"" + btnId + "\" class=\"bouton bouton-petit\" value=\"Marquer comme fait\">";
      boutonsIds[boutonsIds.length] = btnId;
      devoirsCibles[devoirsCibles.length] = d;
    }
    html += "</div>";
  }

  conteneur.innerHTML = html;

  for (let k = 0; k < boutonsIds.length; k++) {
    const btn = document.getElementById(boutonsIds[k]);
    if (btn) {
      btn.addEventListener("click", creerEcouteurTerminerDevoir(devoirsCibles[k]));
    }
  }
}

/* --------------------------------------------------------------------------
   Onglet Progression
   -------------------------------------------------------------------------- */
function afficherProgression() {
  const termines = eleveActuel.leconsTerminees;
  const selectPeriode = document.getElementById("filtre-prog-periode");
  const periode = selectPeriode ? selectPeriode.value : "semaine";
  let facteur = 1;
  if (periode === "mois") {
    facteur = 3;
  } else if (periode === "tout") {
    facteur = 5;
  }

  document.getElementById("prog-minutes").innerHTML = (eleveActuel.minutes * facteur) + " min";
  document.getElementById("prog-termines").innerHTML = termines.length + " / " + eleveActuel.cours.length;
  document.getElementById("prog-points").innerHTML = ("" + eleveActuel.points);

  const selectMatiere = document.getElementById("filtre-prog-matiere");
  const valActuelle = selectMatiere.value;
  let optHtml = "<option value=\"tout\">Tous mes cours</option>";
  for (let i = 0; i < eleveActuel.cours.length; i++) {
    const cId = eleveActuel.cours[i];
    const info = trouverCoursParId(cId);
    if (info) {
      optHtml += "<option value=\"" + cId + "\">" + echapperTexteEleve(info.cours.titre) + "</option>";
    }
  }
  selectMatiere.innerHTML = optHtml;
  if (valActuelle && (valActuelle === "tout" || contientValeur(eleveActuel.cours, valActuelle))) {
    selectMatiere.value = valActuelle;
  }

  const details = document.getElementById("details-progression-cours");
  const filtreCours = selectMatiere.value;
  const listeAffichee = [];

  for (let j = 0; j < eleveActuel.cours.length; j++) {
    if (filtreCours === "tout" || filtreCours === "" || eleveActuel.cours[j] === filtreCours) {
      listeAffichee[listeAffichee.length] = eleveActuel.cours[j];
    }
  }

  if (listeAffichee.length === 0) {
    details.innerHTML = "<div class=\"etat-vide\"><p>Aucune donnée de progression pour le moment.</p></div>";
    return;
  }

  let html = "";
  for (let k = 0; k < listeAffichee.length; k++) {
    const cId = listeAffichee[k];
    const info = trouverCoursParId(cId);
    if (!info) {
      continue;
    }
    const fait = contientValeur(termines, cId);
    const pct = fait ? 100 : 15;
    html += "<div class=\"carte espace-bas-petit\">";
    html += "<div class=\"ligne-devoir-entete\">";
    html += "<strong>" + echapperTexteEleve(info.cours.titre) + "</strong>";
    html += "<span>" + (fait ? "100 % — Maîtrisé" : "En cours") + "</span>";
    html += "</div>";
    html += "<div class=\"barre-progression-fond\"><div class=\"barre-progression-remplie\" style=\"width: " + pct + "%;\"></div></div>";
    html += "</div>";
  }
  details.innerHTML = html;
}

/* --------------------------------------------------------------------------
   Onglet Profil
   -------------------------------------------------------------------------- */
function afficherProfilEleve() {
  document.getElementById("profil-nom-complet").innerHTML =
    echapperTexteEleve(eleveActuel.prenom + " " + eleveActuel.nom);
  document.getElementById("profil-identifiant").innerHTML = echapperTexteEleve(eleveActuel.email);
  document.getElementById("profil-niveau-txt").innerHTML =
    eleveActuel.niveau ? echapperTexteEleve(eleveActuel.niveau) : "Niveau non défini";
  document.getElementById("profil-pts-txt").innerHTML = eleveActuel.points + " pts";
  document.getElementById("profil-lecons-txt").innerHTML = ("" + eleveActuel.leconsTerminees.length);

  document.getElementById("maj-eleve-prenom").value = eleveActuel.prenom;
  document.getElementById("maj-eleve-nom").value = eleveActuel.nom;
  document.getElementById("maj-eleve-bio").value = eleveActuel.bio;

  const badges = [
    { titre: "Compte activé", actif: true },
    { titre: "Premier cours terminé", actif: eleveActuel.leconsTerminees.length >= 1 },
    { titre: "100 points d'énergie", actif: eleveActuel.points >= 100 },
    { titre: "Série hebdomadaire active", actif: eleveActuel.serieSemaines >= 1 }
  ];

  let bHtml = "";
  for (let i = 0; i < badges.length; i++) {
    const b = badges[i];
    const classeBadge = b.actif ? "badge badge-succes" : "badge badge-inactif";
    bHtml += "<span class=\"" + classeBadge + "\">" + (b.actif ? "Obtenu : " : "Verrouillé : ") + echapperTexteEleve(b.titre) + "</span>";
  }
  document.getElementById("profil-badges").innerHTML = bHtml;
}

/* --------------------------------------------------------------------------
   Onglet Professeurs (Classes rejointes, ajout par email et conseils)
   -------------------------------------------------------------------------- */
function afficherProfesseursEleve() {
  document.getElementById("eleve-id-public").innerHTML = echapperTexteEleve(eleveActuel.id);

  const mesClasses = [];
  for (let i = 0; i < classesDisponiblesEleve.length; i++) {
    if (contientValeur(eleveActuel.classesRejointes, classesDisponiblesEleve[i].id)) {
      mesClasses[mesClasses.length] = classesDisponiblesEleve[i];
    }
  }

  const profsDirects = [];
  for (let j = 0; j < eleveActuel.profsLiesIds.length; j++) {
    const prof = trouverProfDispoParId(eleveActuel.profsLiesIds[j]);
    if (prof) {
      profsDirects[profsDirects.length] = prof;
    }
  }

  const conteneur = document.getElementById("liste-profs-classes");
  if (mesClasses.length === 0 && profsDirects.length === 0) {
    conteneur.innerHTML = "<p class=\"texte-secondaire\">Aucune classe ou professeur lié pour le moment.</p>";
  } else {
    let html = "";
    for (let cIdx = 0; cIdx < mesClasses.length; cIdx++) {
      const c = mesClasses[cIdx];
      const prof = trouverProfDispoParId(c.profId);
      const nomProf = prof ? (prof.prenom + " " + prof.nom) : "Professeur";
      html += "<div class=\"bloc-element-liste\">";
      html += "<div class=\"ligne-devoir-entete\">";
      html += "<div><strong>Classe : " + echapperTexteEleve(c.nom) + "</strong> <span class=\"badge\">" + echapperTexteEleve(c.code) + "</span></div>";
      html += "<span class=\"badge badge-succes\">Inscrit</span>";
      html += "</div>";
      html += "<p class=\"texte-secondaire texte-petit sans-marge-bas\">Professeur : " + echapperTexteEleve(nomProf) + " · " + echapperTexteEleve(c.matiere) + "</p>";
      html += "</div>";
    }
    for (let pIdx = 0; pIdx < profsDirects.length; pIdx++) {
      const p = profsDirects[pIdx];
      html += "<div class=\"bloc-element-liste\">";
      html += "<div class=\"ligne-devoir-entete\">";
      html += "<strong>" + echapperTexteEleve(p.prenom + " " + p.nom) + "</strong>";
      html += "<span class=\"badge badge-succes\">Suivi actif</span>";
      html += "</div>";
      html += "<p class=\"texte-secondaire texte-petit sans-marge-bas\">" + echapperTexteEleve(p.email) + " · " + echapperTexteEleve(p.ecole) + "</p>";
      html += "</div>";
    }
    conteneur.innerHTML = html;
  }

  const contMsg = document.getElementById("liste-conseils-profs");
  if (conseilsRecusEleve.length === 0) {
    contMsg.innerHTML = "<p class=\"texte-secondaire\">Aucun conseil reçu pour le moment.</p>";
  } else {
    let mHtml = "";
    for (let m = 0; m < conseilsRecusEleve.length; m++) {
      mHtml += "<div class=\"bloc-element-liste\">";
      mHtml += "<strong>" + echapperTexteEleve(conseilsRecusEleve[m].profNom) + "</strong>";
      mHtml += "<p class=\"sans-marge-bas\">" + echapperTexteEleve(conseilsRecusEleve[m].texte) + "</p>";
      mHtml += "</div>";
    }
    contMsg.innerHTML = mHtml;
  }
}

/* --------------------------------------------------------------------------
   Formulaires et filtres
   -------------------------------------------------------------------------- */
function initialiserFormulairesEleve() {
  document.getElementById("filtre-prog-matiere").addEventListener("change", afficherProgression);
  document.getElementById("filtre-prog-periode").addEventListener("change", afficherProgression);

  document.getElementById("form-maj-profil-eleve").onsubmit = function() {
    const prenom = supprimerEspaces(document.getElementById("maj-eleve-prenom").value);
    const nom = supprimerEspaces(document.getElementById("maj-eleve-nom").value);
    const bio = supprimerEspaces(document.getElementById("maj-eleve-bio").value);
    const ret = document.getElementById("retour-maj-profil-eleve");

    if (prenom === "" || nom === "") {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Le prénom et le nom sont obligatoires.";
      ret.style.display = "block";
      return false;
    }

    eleveActuel.prenom = prenom;
    eleveActuel.nom = nom;
    eleveActuel.bio = bio;
    rafraichirToutEleve();

    ret.className = "message-retour message-succes";
    ret.innerHTML = "Profil mis à jour avec succès.";
    ret.style.display = "block";
    return false;
  };

  document.getElementById("form-rejoindre-classe").onsubmit = function() {
    const code = supprimerEspaces(document.getElementById("input-code-classe").value).toUpperCase();
    const ret = document.getElementById("retour-code-classe");
    let classeTrouvee = null;

    for (let i = 0; i < classesDisponiblesEleve.length; i++) {
      if (classesDisponiblesEleve[i].code.toUpperCase() === code) {
        classeTrouvee = classesDisponiblesEleve[i];
        break;
      }
    }

    if (!classeTrouvee) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Code de classe introuvable (" + echapperTexteEleve(code) + "). Essayez DT-3M8P2L.";
      ret.style.display = "block";
      return false;
    }

    if (!contientValeur(eleveActuel.classesRejointes, classeTrouvee.id)) {
      eleveActuel.classesRejointes[eleveActuel.classesRejointes.length] = classeTrouvee.id;
    }
    if (!contientValeur(eleveActuel.profsLiesIds, classeTrouvee.profId)) {
      eleveActuel.profsLiesIds[eleveActuel.profsLiesIds.length] = classeTrouvee.profId;
    }

    document.getElementById("input-code-classe").value = "";
    ret.className = "message-retour message-succes";
    ret.innerHTML = "Vous avez rejoint la classe « " + echapperTexteEleve(classeTrouvee.nom) + " ».";
    ret.style.display = "block";
    rafraichirToutEleve();
    return false;
  };

  document.getElementById("form-ajouter-prof-email").onsubmit = function() {
    const email = supprimerEspaces(document.getElementById("input-email-prof").value);
    const ret = document.getElementById("retour-email-prof");

    if (!estEmailValideAuth(email)) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Adresse email invalide.";
      ret.style.display = "block";
      return false;
    }

    let profTrouve = null;
    for (let i = 0; i < profsDisponiblesEleve.length; i++) {
      if (profsDisponiblesEleve[i].email.toLowerCase() === email.toLowerCase()) {
        profTrouve = profsDisponiblesEleve[i];
        break;
      }
    }

    if (!profTrouve) {
      ret.className = "message-retour message-erreur";
      ret.innerHTML = "Aucun professeur trouvé pour l'adresse " + echapperTexteEleve(email) + ".";
      ret.style.display = "block";
      return false;
    }

    if (!contientValeur(eleveActuel.profsLiesIds, profTrouve.id)) {
      eleveActuel.profsLiesIds[eleveActuel.profsLiesIds.length] = profTrouve.id;
    }

    document.getElementById("input-email-prof").value = "";
    ret.className = "message-retour message-succes";
    ret.innerHTML = "Professeur ajouté : " + echapperTexteEleve(profTrouve.prenom + " " + profTrouve.nom) + ".";
    ret.style.display = "block";
    rafraichirToutEleve();
    return false;
  };
}

/* --------------------------------------------------------------------------
   Démarrage de la page Tableau de bord Élève
   -------------------------------------------------------------------------- */
window.addEventListener("DOMContentLoaded", function() {
  const roleUrl = normaliserRole(extraireParametreUrlAuth("role"));
  const prenomUrl = extraireParametreUrlAuth("prenom");
  const nomUrl = extraireParametreUrlAuth("nom");
  const emailUrl = extraireParametreUrlAuth("email");

  if (roleUrl !== "" && roleUrl !== "eleve") {
    const blocProt = document.getElementById("bloc-protection-eleve");
    blocProt.style.display = "block";
    blocProt.innerHTML =
      "<div class=\"carte-formulaire\">" +
      "<div class=\"message-retour message-erreur\" style=\"display: block;\">" +
      "Cet espace est réservé aux comptes Élève / Étudiant." +
      "</div>" +
      "<a href=\"" + urlDashboardRole(roleUrl) + "\" class=\"bouton\">Aller vers mon tableau de bord</a>" +
      "</div>";
    return;
  }

  if (prenomUrl !== "") {
    eleveActuel.prenom = prenomUrl;
  }
  if (nomUrl !== "") {
    eleveActuel.nom = nomUrl;
  }
  if (emailUrl !== "") {
    eleveActuel.email = emailUrl;
  }

  document.getElementById("contenu-dashboard-eleve").style.display = "block";
  initialiserNavigationEleve();
  initialiserModalPersonnaliser();
  initialiserModalLecon();
  initialiserFormulairesEleve();
  rafraichirToutEleve();
});
