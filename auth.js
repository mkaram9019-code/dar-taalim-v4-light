/* ==========================================================================
   Dar Taalim — Module d'authentification et de profil (conforme au cours FSSM)
   Gère l'inscription, la connexion, la complétion du profil et les données
   de démonstration en mémoire.
   ========================================================================== */

/* Liste des mois en français pour la date de naissance */
const MOIS_FR = [
  { valeur: "01", label: "Janvier" },
  { valeur: "02", label: "Février" },
  { valeur: "03", label: "Mars" },
  { valeur: "04", label: "Avril" },
  { valeur: "05", label: "Mai" },
  { valeur: "06", label: "Juin" },
  { valeur: "07", label: "Juillet" },
  { valeur: "08", label: "Août" },
  { valeur: "09", label: "Septembre" },
  { valeur: "10", label: "Octobre" },
  { valeur: "11", label: "Novembre" },
  { valeur: "12", label: "Décembre" }
];

/* Catalogue des niveaux scolaires */
const CATALOGUE_NIVEAUX = [
  {
    categorie: "Primaire",
    options: [
      "Primaire — CP (1re année)",
      "Primaire — CE1 (2e année)",
      "Primaire — CE2 (3e année)",
      "Primaire — CM1 (4e année)",
      "Primaire — CM2 (5e année)",
      "Primaire — 6e année"
    ]
  },
  {
    categorie: "Collège",
    options: [
      "Collège — 1re année",
      "Collège — 2e année",
      "Collège — 3e année"
    ]
  },
  {
    categorie: "Lycée",
    options: [
      "Lycée — Tronc commun",
      "Lycée — 1re année Bac",
      "Lycée — 2e année Bac"
    ]
  },
  {
    categorie: "Université",
    options: [
      "Université — Licence S1–S2",
      "Université — Licence S3–S4",
      "Université — Licence S5–S6",
      "Université — Master / Formation continue"
    ]
  }
];

/* Catalogue des matières et cours */
const CATALOGUE_MATIERES = [
  {
    id: "maths",
    nom: "Mathématiques",
    cours: [
      {
        id: "maths-arithmetique",
        titre: "Arithmétique et calcul numérique",
        chapitres: [
          "Nombres entiers, décimaux et fractions",
          "Priorités opératoires et puissances",
          "Proportionnalité et pourcentages",
          "Divisibilité et nombres premiers"
        ],
        quiz: [
          {
            question: "Quelle est la valeur de 3 + 4 x 5 ?",
            choix: ["35", "23", "27", "19"],
            bonneReponse: 1,
            explication: "La multiplication est prioritaire : 4 x 5 = 20, puis 3 + 20 = 23."
          },
          {
            question: "25 % de 200 DH vaut :",
            choix: ["25 DH", "40 DH", "50 DH", "75 DH"],
            bonneReponse: 2,
            explication: "Un quart de 200 DH vaut 50 DH."
          }
        ]
      },
      {
        id: "maths-algebre1",
        titre: "Algèbre 1 — Équations et inéquations",
        chapitres: [
          "Expressions littérales et factorisation",
          "Équations du premier degré",
          "Inéquations et intervalles",
          "Systèmes de deux équations"
        ],
        quiz: [
          {
            question: "Résolvez l'équation : 2x + 6 = 14",
            choix: ["x = 3", "x = 4", "x = 5", "x = 10"],
            bonneReponse: 1,
            explication: "2x = 8 donc x = 4."
          },
          {
            question: "Développez (a + b)² :",
            choix: ["a² + b²", "a² + 2ab + b²", "a² - 2ab + b²", "2a + 2b"],
            bonneReponse: 1,
            explication: "(a + b)² = a² + 2ab + b²."
          }
        ]
      },
      {
        id: "maths-fonctions",
        titre: "Fonctions, limites et dérivation",
        chapitres: [
          "Domaine de définition et parité",
          "Limites et asymptotes",
          "Nombre dérivé et tangente",
          "Tableau de variations et extremums"
        ],
        quiz: [
          {
            question: "Quelle est la dérivée de f(x) = x³ ?",
            choix: ["x²", "3x²", "3x", "x³/3"],
            bonneReponse: 1,
            explication: "La dérivée de x³ est 3x²."
          },
          {
            question: "Si f'(x) > 0 sur un intervalle, alors f est :",
            choix: ["Constante", "Décroissante", "Strictement croissante", "Nulle"],
            bonneReponse: 2,
            explication: "Dérivée positive implique fonction strictement croissante."
          }
        ]
      }
    ]
  },
  {
    id: "sciences",
    nom: "Sciences (Physique & Chimie)",
    cours: [
      {
        id: "phys-mecanique",
        titre: "Mécanique et lois de Newton",
        chapitres: [
          "Référentiels, vitesse et accélération",
          "Forces et principe d'inertie",
          "Deuxième loi de Newton"
        ],
        quiz: [
          {
            question: "Quelle est l'unité de la force dans le SI ?",
            choix: ["Le Joule (J)", "Le Watt (W)", "Le Newton (N)", "Le Pascal (Pa)"],
            bonneReponse: 2,
            explication: "Une force se mesure en Newtons (N)."
          },
          {
            question: "Sur Terre, g vaut environ :",
            choix: ["1,6 N/kg", "9,81 N/kg", "3,14 N/kg", "15 N/kg"],
            bonneReponse: 1,
            explication: "L'intensité de la pesanteur vaut environ 9,81 N/kg."
          }
        ]
      },
      {
        id: "phys-electricite",
        titre: "Électricité et circuits électriques",
        chapitres: [
          "Courant continu, tension et loi d'Ohm",
          "Associations de résistances",
          "Dipôles RC et RL"
        ],
        quiz: [
          {
            question: "La loi d'Ohm s'écrit :",
            choix: ["U = R / I", "U = R x I", "I = R x U", "P = R x I"],
            bonneReponse: 1,
            explication: "La tension U aux bornes d'une résistance vaut R x I."
          }
        ]
      },
      {
        id: "chimie-solutions",
        titre: "Chimie des solutions et réactions",
        chapitres: [
          "Quantité de matière et mole",
          "Concentration molaire et dilution",
          "Réactions acido-basiques et pH"
        ],
        quiz: [
          {
            question: "Une solution de pH = 3 à 25°C est :",
            choix: ["Basique", "Neutre", "Acide", "Saturée"],
            bonneReponse: 2,
            explication: "À 25°C, une solution de pH inférieur à 7 est acide."
          }
        ]
      }
    ]
  },
  {
    id: "informatique",
    nom: "Informatique et Numérique",
    cours: [
      {
        id: "info-web",
        titre: "Développement Web (HTML5, CSS3, JS)",
        chapitres: [
          "Structure sémantique HTML5",
          "Mise en page Flexbox",
          "Manipulation du DOM en JavaScript"
        ],
        quiz: [
          {
            question: "Quelle balise HTML5 désigne la navigation principale ?",
            choix: ["div", "nav", "section", "header"],
            bonneReponse: 1,
            explication: "La balise nav représente les liens de navigation."
          },
          {
            question: "Quelle propriété CSS active Flexbox ?",
            choix: ["position: flex", "display: flex", "float: flex", "align: flex"],
            bonneReponse: 1,
            explication: "display: flex active le modèle Flexbox."
          }
        ]
      },
      {
        id: "info-algo",
        titre: "Algorithmique et langage C",
        chapitres: [
          "Variables, types et conditions",
          "Boucles for et while",
          "Tableaux, chaînes et fonctions"
        ],
        quiz: [
          {
            question: "Quel est l'indice du premier élément d'un tableau ?",
            choix: ["1", "0", "-1", "2"],
            bonneReponse: 1,
            explication: "L'indexation commence à 0."
          }
        ]
      }
    ]
  },
  {
    id: "langues",
    nom: "Langues (Français & Anglais)",
    cours: [
      {
        id: "fr-grammaire",
        titre: "Français — Grammaire et expression écrite",
        chapitres: [
          "Accords du participe passé",
          "Connecteurs logiques et argumentation",
          "Rédaction de synthèse"
        ],
        quiz: [
          {
            question: "Quel connecteur exprime l'opposition ?",
            choix: ["Par conséquent", "Cependant", "De plus", "En effet"],
            bonneReponse: 1,
            explication: "Cependant introduit une opposition."
          }
        ]
      },
      {
        id: "en-fondamentaux",
        titre: "Anglais — Grammaire et compréhension",
        chapitres: [
          "Present Simple vs Present Continuous",
          "Past Simple et Present Perfect",
          "Vocabulaire académique"
        ],
        quiz: [
          {
            question: "Complétez : She ... to school every morning.",
            choix: ["go", "goes", "going", "is go"],
            bonneReponse: 1,
            explication: "Au présent simple avec She, on ajoute -es au verbe go."
          }
        ]
      }
    ]
  }
];

/* Cherche un cours dans CATALOGUE_MATIERES par son identifiant */
function trouverCoursParId(coursId) {
  for (let i = 0; i < CATALOGUE_MATIERES.length; i++) {
    const matiere = CATALOGUE_MATIERES[i];
    for (let j = 0; j < matiere.cours.length; j++) {
      if (matiere.cours[j].id === coursId) {
        return {
          matiereId: matiere.id,
          matiereNom: matiere.nom,
          cours: matiere.cours[j]
        };
      }
    }
  }
  return null;
}

/* Comptes de démonstration conservés en mémoire */
const comptesDemoAuth = [
  {
    id: "u_demo_eleve",
    role: "eleve",
    email: "eleve@demo.ma",
    username: "amine_eleve",
    motDePasse: "demo1234",
    prenom: "Amine",
    nom: "Benjelloun",
    profilComplet: true
  },
  {
    id: "u_demo_parent",
    role: "parent",
    email: "parent@demo.ma",
    username: "karam_parent",
    motDePasse: "demo1234",
    prenom: "Karam",
    nom: "Alaoui",
    profilComplet: true
  },
  {
    id: "u_demo_prof",
    role: "professeur",
    email: "prof@demo.ma",
    username: "salma_prof",
    motDePasse: "demo1234",
    prenom: "Salma",
    nom: "El Amrani",
    profilComplet: true
  }
];

/* Supprime les espaces en début et fin de chaîne */
function supprimerEspaces(chaine) {
  if (!chaine) {
    return "";
  }
  let debut = 0;
  let fin = chaine.length - 1;
  while (debut <= fin && chaine.charAt(debut) === " ") {
    debut = debut + 1;
  }
  while (fin >= debut && chaine.charAt(fin) === " ") {
    fin = fin - 1;
  }
  return chaine.substring(debut, fin + 1);
}

/* Extrait la valeur d'un paramètre d'URL (?cle=valeur) */
function extraireParametreUrlAuth(cle) {
  const chaine = window.location.search;
  if (chaine.length < 2) {
    return "";
  }
  const sansPoint = chaine.substring(1);
  const paires = sansPoint.split("&");
  for (let i = 0; i < paires.length; i++) {
    const morceaux = paires[i].split("=");
    if (morceaux[0] === cle && morceaux.length > 1) {
      return morceaux[1].split("%20").join(" ").split("+").join(" ");
    }
  }
  return "";
}

/* Vérifie qu'une adresse email contient @ et un point après l'arobase */
function estEmailValideAuth(email) {
  const propre = supprimerEspaces(email);
  const posArobase = propre.indexOf("@");
  const posPoint = propre.indexOf(".", posArobase);
  if (posArobase < 1) {
    return false;
  }
  if (posPoint <= posArobase + 1) {
    return false;
  }
  if (posPoint >= propre.length - 1) {
    return false;
  }
  return true;
}

/* Vérifie qu'un mot de passe contient au moins 8 caractères */
function estMotDePasseValideAuth(mdp) {
  return mdp.length >= 8;
}

/* Normalise le rôle vers eleve, parent ou professeur */
function normaliserRole(role) {
  if (role === "famille" || role === "parent") {
    return "parent";
  }
  if (role === "eleve" || role === "professeur") {
    return role;
  }
  return "";
}

/* Retourne le libellé lisible d'un rôle */
function libelleRoleAuth(role) {
  const r = normaliserRole(role);
  if (r === "eleve") {
    return "Élève / Étudiant";
  }
  if (r === "parent") {
    return "Parent";
  }
  if (r === "professeur") {
    return "Professeur";
  }
  return "";
}

/* Retourne l'URL du tableau de bord correspondant au rôle */
function urlDashboardRole(role) {
  const r = normaliserRole(role);
  if (r === "eleve") {
    return "dashboard-eleve.html";
  }
  if (r === "parent") {
    return "dashboard-parent.html";
  }
  if (r === "professeur") {
    return "dashboard-prof.html";
  }
  return "index.html";
}

/* Recherche un compte de démonstration par email ou nom d'utilisateur */
function trouverCompteParIdentifiant(identifiant) {
  const cible = supprimerEspaces(identifiant).toLowerCase();
  if (cible === "") {
    return null;
  }
  for (let i = 0; i < comptesDemoAuth.length; i++) {
    const c = comptesDemoAuth[i];
    if (c.email.toLowerCase() === cible || c.username.toLowerCase() === cible) {
      return c;
    }
  }
  return null;
}

/* Remplit les listes déroulantes Mois et Année */
function remplirSelectsDateNaissance(selectMois, selectAnnee) {
  if (selectMois) {
    let htmlMois = "<option value=\"\">Mois</option>";
    for (let i = 0; i < MOIS_FR.length; i++) {
      htmlMois += "<option value=\"" + MOIS_FR[i].valeur + "\">" + MOIS_FR[i].label + "</option>";
    }
    selectMois.innerHTML = htmlMois;
  }
  if (selectAnnee) {
    let htmlAnnee = "<option value=\"\">Année</option>";
    for (let a = 2022; a >= 1945; a--) {
      htmlAnnee += "<option value=\"" + a + "\">" + a + "</option>";
    }
    selectAnnee.innerHTML = htmlAnnee;
  }
}

/* Bascule l'affichage d'un champ mot de passe entre masqué et visible */
function attacherToggleOeilMdp(idInput, idBouton) {
  const champ = document.getElementById(idInput);
  const bouton = document.getElementById(idBouton);
  if (!champ || !bouton) {
    return;
  }
  bouton.addEventListener("click", function() {
    if (champ.getAttribute("type") === "password") {
      champ.setAttribute("type", "text");
      bouton.value = "Masquer";
    } else {
      champ.setAttribute("type", "password");
      bouton.value = "Afficher";
    }
  });
}

/* Active le menu hamburger sur mobile */
function initialiserMenuMobileAuth() {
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

/* Affiche les liens de connexion ou la session courante dans l'en-tête */
function mettreAJourEnteteAuth() {
  const zone = document.getElementById("zone-compte");
  if (!zone) {
    return;
  }
  const roleUrl = normaliserRole(extraireParametreUrlAuth("role"));
  const prenomUrl = extraireParametreUrlAuth("prenom");
  if (roleUrl !== "" && prenomUrl !== "") {
    zone.innerHTML =
      "<span class=\"lien-compte\">Bonjour, " + prenomUrl + "</span>" +
      "<a href=\"" + urlDashboardRole(roleUrl) + "\" class=\"bouton bouton-petit\">Mon espace</a>";
  } else {
    zone.innerHTML =
      "<a href=\"connexion.html\" class=\"lien-compte\">Se connecter</a>" +
      "<a href=\"inscription.html\" class=\"bouton bouton-petit\">S'inscrire</a>";
  }
}

/* Initialise la page inscription.html (choix du rôle + Étape A) */
function initialiserPageInscription() {
  const vueRoles = document.getElementById("vue-choix-role");
  const vueEtapeA = document.getElementById("vue-etape-a");
  const formEtapeA = document.getElementById("form-etape-a");
  if (!vueRoles || !vueEtapeA || !formEtapeA) {
    return;
  }

  let roleActif = "";
  const titreEtapeA = document.getElementById("titre-etape-a");
  const texteSaviezVous = document.getElementById("texte-saviez-vous");

  function texteConseilRole(role) {
    if (role === "eleve") {
      return "Un suivi hebdomadaire permet de combler vos lacunes rapidement.";
    }
    if (role === "parent") {
      return "Suivez les séances, les devoirs et le budget mensuel de votre enfant.";
    }
    return "Organisez vos cours particuliers et gérez vos demandes d'élèves.";
  }

  function afficherChoixRole() {
    roleActif = "";
    vueEtapeA.style.display = "none";
    vueRoles.style.display = "block";
  }

  function afficherEtapeA(role) {
    const r = normaliserRole(role);
    if (r === "") {
      afficherChoixRole();
      return;
    }
    roleActif = r;
    titreEtapeA.innerHTML = "Créer votre compte " + libelleRoleAuth(r);
    texteSaviezVous.innerHTML = texteConseilRole(r);
    vueRoles.style.display = "none";
    vueEtapeA.style.display = "block";
  }

  const cartesRoles = ["carte-role-eleve", "carte-role-parent", "carte-role-professeur"];
  const rolesAssocies = ["eleve", "parent", "professeur"];

  function creerEcouteurRole(roleCible) {
    return function() {
      afficherEtapeA(roleCible);
    };
  }

  for (let i = 0; i < cartesRoles.length; i++) {
    const carte = document.getElementById(cartesRoles[i]);
    if (carte) {
      carte.addEventListener("click", creerEcouteurRole(rolesAssocies[i]));
    }
  }

  const btnChanger = document.getElementById("btn-changer-role");
  if (btnChanger) {
    btnChanger.addEventListener("click", afficherChoixRole);
  }

  attacherToggleOeilMdp("etape-a-mdp", "btn-oeil-etape-a");

  const roleUrl = normaliserRole(extraireParametreUrlAuth("role"));
  if (roleUrl !== "") {
    afficherEtapeA(roleUrl);
  }

  formEtapeA.onsubmit = function() {
    const cgu = document.getElementById("etape-a-cgu").checked;
    const email = supprimerEspaces(document.getElementById("etape-a-email").value);
    const mdp = document.getElementById("etape-a-mdp").value;

    const errCgu = document.getElementById("err-etape-a-cgu");
    const errEmail = document.getElementById("err-etape-a-email");
    const errMdp = document.getElementById("err-etape-a-mdp");
    const retour = document.getElementById("retour-etape-a");

    errCgu.innerHTML = "";
    errEmail.innerHTML = "";
    errMdp.innerHTML = "";
    retour.style.display = "none";

    let valide = true;

    if (!cgu) {
      errCgu.innerHTML = "Veuillez accepter les CGU pour continuer.";
      valide = false;
    }

    if (!estEmailValideAuth(email)) {
      errEmail.innerHTML = "Adresse email invalide (ex : nom@exemple.ma).";
      valide = false;
    } else if (trouverCompteParIdentifiant(email) !== null) {
      errEmail.innerHTML = "Cet email correspond déjà à un compte existant.";
      valide = false;
    }

    if (!estMotDePasseValideAuth(mdp)) {
      errMdp.innerHTML = "Le mot de passe doit contenir au moins 8 caractères.";
      valide = false;
    }

    if (roleActif === "") {
      afficherChoixRole();
      return false;
    }

    if (!valide) {
      retour.className = "message-retour message-erreur";
      retour.innerHTML = "Vérifiez les champs indiqués ci-dessus.";
      retour.style.display = "block";
      return false;
    }

    window.location.href = "profil.html?role=" + roleActif + "&email=" + email;
    return false;
  };
}

/* Initialise la page connexion.html */
function initialiserPageConnexion() {
  const formConnexion = document.getElementById("form-connexion-auth");
  if (!formConnexion) {
    return;
  }

  attacherToggleOeilMdp("cnx-mdp", "btn-oeil-cnx");

  formConnexion.onsubmit = function() {
    const identifiant = supprimerEspaces(document.getElementById("cnx-identifiant").value);
    const mdp = document.getElementById("cnx-mdp").value;
    const retour = document.getElementById("retour-connexion-auth");

    if (identifiant === "") {
      retour.className = "message-retour message-erreur";
      retour.innerHTML = "Entrez votre email ou votre nom d'utilisateur.";
      retour.style.display = "block";
      return false;
    }

    if (mdp === "") {
      retour.className = "message-retour message-erreur";
      retour.innerHTML = "Entrez votre mot de passe.";
      retour.style.display = "block";
      return false;
    }

    const compte = trouverCompteParIdentifiant(identifiant);
    if (!compte) {
      retour.className = "message-retour message-erreur";
      retour.innerHTML = "Email inconnu. Vérifiez votre adresse ou créez un compte.";
      retour.style.display = "block";
      return false;
    }

    if (mdp !== compte.motDePasse) {
      retour.className = "message-retour message-erreur";
      retour.innerHTML = "Mot de passe incorrect.";
      retour.style.display = "block";
      return false;
    }

    window.location.href = urlDashboardRole(compte.role) +
      "?role=" + compte.role +
      "&prenom=" + compte.prenom +
      "&nom=" + compte.nom;
    return false;
  };
}

/* Initialise la page profil.html (Étape B : Terminer votre profil) */
function initialiserPageProfil() {
  const formProfil = document.getElementById("form-etape-b");
  if (!formProfil) {
    return;
  }

  let role = normaliserRole(extraireParametreUrlAuth("role"));
  if (role === "") {
    role = "eleve";
  }
  const emailUrl = extraireParametreUrlAuth("email");

  const selectMois = document.getElementById("profil-mois");
  const selectAnnee = document.getElementById("profil-annee");
  const inputPrenom = document.getElementById("profil-prenom");
  const inputNom = document.getElementById("profil-nom");
  const badgeRole = document.getElementById("badge-role-profil");
  const titreProfil = document.getElementById("titre-profil-etape-b");
  const radioEcole = document.getElementById("prof-type-ecole");
  const radioTuteur = document.getElementById("prof-type-tuteur");
  const labelEcole = document.getElementById("label-type-ecole");
  const labelTuteur = document.getElementById("label-type-tuteur");
  const retour = document.getElementById("retour-etape-b");

  remplirSelectsDateNaissance(selectMois, selectAnnee);

  if (badgeRole) {
    badgeRole.innerHTML = libelleRoleAuth(role);
  }
  if (role === "eleve") {
    titreProfil.innerHTML = "Terminer votre profil Élève / Étudiant";
    document.getElementById("bloc-eleve-code").style.display = "block";
  } else if (role === "parent") {
    titreProfil.innerHTML = "Terminer votre profil Parent";
  } else if (role === "professeur") {
    titreProfil.innerHTML = "Terminer votre profil Professeur";
    document.getElementById("bloc-prof-etape-b").style.display = "block";
    document.getElementById("bloc-prof-ecole").style.display = "block";
  }

  function actualiserCartesProf() {
    if (!labelEcole || !labelTuteur || !radioEcole || !radioTuteur) {
      return;
    }
    if (radioEcole.checked) {
      labelEcole.className = "carte-radio-prof selectionnee";
    } else {
      labelEcole.className = "carte-radio-prof";
    }
    if (radioTuteur.checked) {
      labelTuteur.className = "carte-radio-prof selectionnee";
    } else {
      labelTuteur.className = "carte-radio-prof";
    }
  }

  if (labelEcole && radioEcole) {
    labelEcole.addEventListener("click", function() {
      radioEcole.checked = true;
      actualiserCartesProf();
    });
  }
  if (labelTuteur && radioTuteur) {
    labelTuteur.addEventListener("click", function() {
      radioTuteur.checked = true;
      actualiserCartesProf();
    });
  }

  formProfil.onsubmit = function() {
    const prenom = supprimerEspaces(inputPrenom.value);
    const nom = supprimerEspaces(inputNom.value);
    const mois = selectMois.value;
    const annee = selectAnnee.value;

    if (role === "professeur") {
      const statutOk = (radioEcole && radioEcole.checked) || (radioTuteur && radioTuteur.checked);
      if (!statutOk) {
        retour.className = "message-retour message-erreur";
        retour.innerHTML = "Choisissez votre statut (Professeur en école ou Tuteur particulier).";
        retour.style.display = "block";
        return false;
      }
    }

    if (prenom.length < 2 || nom.length < 2) {
      retour.className = "message-retour message-erreur";
      retour.innerHTML = "Entrez votre prénom et votre nom (2 caractères minimum).";
      retour.style.display = "block";
      return false;
    }

    if (mois === "" || annee === "") {
      retour.className = "message-retour message-erreur";
      retour.innerHTML = "Sélectionnez votre mois et votre année de naissance.";
      retour.style.display = "block";
      return false;
    }

    let urlCible = urlDashboardRole(role) + "?role=" + role + "&prenom=" + prenom + "&nom=" + nom;
    if (emailUrl !== "") {
      urlCible += "&email=" + emailUrl;
    }
    window.location.href = urlCible;
    return false;
  };
}

/* Lancement automatique au chargement des pages d'authentification */
window.addEventListener("DOMContentLoaded", function() {
  mettreAJourEnteteAuth();
  initialiserMenuMobileAuth();
  initialiserPageInscription();
  initialiserPageConnexion();
  initialiserPageProfil();
});
