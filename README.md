## DevScope
Vous travaillez en tant que développeur front-end chez « DevScope », une jeune startup de recrutement tech. Les recruteurs perdent du temps à chercher des développeurs un par un sur GitHub et à noter leurs candidats dans des fichiers dispersés.

Votre mission : développer une application web qui récupère les profils et les dépôts publics depuis l'API GitHub, puis permet de gérer une shortlist de candidats enregistrée sur une API REST (MockAPI).

### Technologies
- HTML5 sémantique
- Tailwind CSS
- JavaScript (DOM, ES6)
- API REST (MockAPI)
- Git et GitHub (branches, Pull Requests)
- Atlassian Jira (planification)

### Liens
- Répositoire GitHub : https://github.com/AIMANE-CHOUKRI/DevScope
- Planification des tâches (Jira) : https://aymanechoukri23.atlassian.net/jira/software/projects/DEVSCOPE/boards/68/backlog?atlOrigin=eyJpIjoiNjIxZDE3OWJmOTFhNGYyMDkyMGQyNTljNTk1NDM1NDAiLCJwIjoiaiJ9
- Site déployé (GitHub Pages) : https://aimane-choukri.github.io/DevScope/
- Présentation Canva : https://canva.link/v3u9d98mzcpce3j

### Liens V2
- Présentation Canva V2 : https://canva.link/ic46ezsld3ytghw

## DevScope V2
La version 2 ajoute le suivi complet des candidats, une recherche dans les dépôts et un cache pour ménager l'API GitHub. Les fonctionnalités de la version 1 sont conservées.

### Nouveautés V2
- **Shortlist : modifier un candidat** : statut (À contacter, Entretien, Retenu, Refusé), note de 1 à 5 et commentaire dans une fenêtre. La carte se met à jour sans recharger la page (requête `PUT`).
- **Shortlist : supprimer un candidat** après confirmation. La carte disparaît de la liste et du compteur (requête `DELETE`).
- **Profil : recherche et filtre des dépôts** : un champ de recherche par nom et des boutons de langage, générés à partir des dépôts du profil. Les deux fonctionnent ensemble, avec un message quand aucun dépôt ne correspond.
- **Cache** : un profil consulté il y a moins de 10 minutes est lu dans `localStorage`, sans nouvelle requête vers GitHub. Au-delà, une nouvelle requête est envoyée.
- **États de l'interface** : les boutons sont désactivés pendant l'envoi pour éviter une double action, et chaque échec affiche un message clair (candidat introuvable, erreur réseau, limite GitHub).

### Organisation du code (`js/`)
| Fichier | Rôle |
| --- | --- |
| `config.js` | adresses des API, statuts, durée du cache (10 minutes) |
| `api.js` | requêtes GitHub et MockAPI (`getProfile` avec `Promise.all`, `modifierCandidat` en PUT, `supprimerCandidat` en DELETE) |
| `cache.js` | écrire (`setCache`), vérifier (`isCacheValid`) et lire (`getCache`) les données en cache |
| `states.js` | messages de chargement, d'erreur et d'état vide |
| `validation.js` | validation du nom d'utilisateur GitHub |
| `page-recherche.js`, `page-profil.js`, `page-shortlist.js` | logique de chaque page |
