# Dar Taalim — Cours particuliers au Maroc

Site web pédagogique réalisé en **HTML5, CSS3 et JavaScript**, en utilisant uniquement les notions vues dans le cours de Programmation Web (FSSM).

## Pages du site

| Fichier | Rôle |
| :--- | :--- |
| `index.html` | Accueil : présentation, filières, aperçu des tarifs |
| `tarifs.html` | Grille des tarifs, simulateur de budget, FAQ |
| `eleve.html` | Recherche de professeurs et réservation d'une séance d'essai |
| `famille.html` | Espace Parent : budget mensuel, demande de conseil |
| `professeur.html` | Espace Professeur : tarif horaire, demandes de cours |
| `contact.html` | Formulaire de contact validé en JavaScript, carte (iframe) |
| `inscription.html` | Inscription (choix du rôle, email, mot de passe) |
| `profil.html` | Finalisation du profil |
| `connexion.html` | Connexion (comptes de démonstration) |
| `dashboard-eleve.html` | Tableau de bord Élève / Étudiant |
| `dashboard-parent.html` | Tableau de bord Parent |
| `dashboard-prof.html` | Tableau de bord Professeur |
| `404.html` | Page d'erreur |

## Fichiers CSS et JavaScript

- `style.css` : feuille de style unique (flexbox, transitions, animation, `@media`).
- `script.js` : scripts des pages publiques (formulaires, filtres, simulateur).
- `auth.js` : inscription, connexion et profil (validation des formulaires).
- `dashboard-eleve.js`, `dashboard-parent.js`, `dashboard-prof.js` : tableaux de bord.

## Remarque importante

Les comptes et les tableaux de bord sont des **démonstrations** : les données sont écrites directement dans des tableaux JavaScript. Il n'y a ni sauvegarde ni back-end, donc les modifications sont perdues au rechargement de la page.

## Lancer le site

Ouvrir `index.html` dans un navigateur.
