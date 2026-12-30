# StreamVerse — plateforme de streaming complète
**Créée par Sabir MGALLES**

Application web complète (pas une démo) : comptes utilisateurs, vidéos hébergées sur votre serveur,
lecture en streaming, tableau de bord avec statistiques réelles et carte du monde. Interface en **français, anglais et arabe** (RTL).

## Démarrage 
**Windows : double-cliquez sur `StreamVerse.vbs`.** Une icône StreamVerse est créée sur le Bureau. Pour quitter : `Arreter-StreamVerse.vbs`. Aucun terminal ni installation de Node.js.

Autres systèmes (Node.js 22.13 ou plus) :
    npm install
    npm start
Ouvrez http://localhost:3000 puis **créez le premier compte : il devient administrateur**.
L'administrateur peut ajouter des vidéos (mp4, webm, ogg, mov, mkv), les modifier, les supprimer et gérer les utilisateurs.

## Avec Docker
    docker build -t streamverse .
    docker run -d -p 3000:3000 -v streamverse-data:/data -e TRUST_PROXY=true streamverse

## Fonctionnalités
- Comptes (mot de passe haché bcrypt, session JWT en cookie httpOnly), rôles administrateur / utilisateur
- Catalogue par catégories, recherche, ma liste, notes 1–5, reprise de lecture synchronisée sur le compte
- Lecteur HTML5 : lecture progressive (requêtes HTTP Range), vitesse, mini-lecteur, plein écran, raccourcis clavier
- Envoi de vidéos avec barre de progression, miniature et durée générées automatiquement
- Tableau de bord administrateur : vues, temps de visionnage, utilisateurs, note moyenne, activité sur 7 jours,
  vues par catégorie, titres les plus regardés, stockage, gestion du catalogue et des utilisateurs
- Carte du monde réelle (Natural Earth) : catalogue par pays d'origine, audience par pays des spectateurs
  (géolocalisation IP hors ligne via geoip-lite, sans service externe)

## Configuration
Voir `.env.example` (port, dossier de données, secret, taille maximale d'envoi, proxy, HTTPS).
Les données sont dans `data/` (base `streamverse.db` + dossier `uploads/`) : sauvegardez ce dossier.

## Mise en ligne
1. Placez l'application derrière HTTPS (Caddy, nginx, ou une plateforme comme Render / Railway / un VPS).
2. Définissez `TRUST_PROXY=true`, `COOKIE_SECURE=true` et un `JWT_SECRET` long et aléatoire.
3. Montez un volume persistant sur `DATA_DIR`.
Remarque : n'hébergez que des vidéos dont vous détenez les droits.

## Structure
    server.js        API Express + SQLite, authentification, upload, streaming, statistiques
    public/          interface (index.html, app.js, style.css, map.json)
