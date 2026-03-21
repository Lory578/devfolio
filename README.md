# DevFolio

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-deployed-black?style=flat-square&logo=vercel)
![License](https://img.shields.io/badge/licence-MIT-green?style=flat-square)

![DevFolio](public/devfolio-logo@2x.png)

> Génère un portfolio professionnel à partir de ton username GitHub en un clic.

**[devfolio.vercel.app](https://devfolio.vercel.app)**

---

## Aperçu

![Screenshot DevFolio](public/Screenshot.png)
![Screenshot DevFolio](public/Screenshot1.png)

---

## Fonctionnalités

- **Profil complet** — nom, bio, localisation, site web, Twitter
- **Stats automatiques** — repos publics, stars reçues, followers, ancienneté
- **Stack détectée** — langages analysés depuis tous tes repos
- **Projets mis en avant** — triés par nombre de stars, avec description et topics
- **Lien partageable** — une URL propre à mettre dans ton CV, LinkedIn ou ta signature email
- **Open Graph** — aperçu visuel quand tu partages le lien sur WhatsApp ou LinkedIn
- **Rapide** — rendu côté serveur avec Next.js App Router, cache 1h sur les données GitHub

---

## Stack

| Technologie | Usage |
|---|---|
| Next.js 14 | App Router, Server Components, SSR |
| TypeScript | Typage complet end-to-end |
| Tailwind CSS | Styles utilitaires |
| GitHub REST API | Données profil, repos, langages |
| Vercel | Déploiement et hébergement |

---

## Démarrage rapide

### 1. Cloner le projet

```bash
git clone https://github.com/ton-username/devfolio
cd devfolio
npm install
```

### 2. Configurer les variables d'environnement

Crée un fichier `.env.local` à la racine :

```bash
GITHUB_TOKEN=ton_token_github
```

Génère ton token gratuitement sur [github.com/settings/tokens](https://github.com/settings/tokens) avec les scopes `public_repo` et `read:user`. Sans token tu es limité à 60 requêtes/heure, avec token tu montes à 5000/heure.

### 3. Lancer en local

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000), entre un username GitHub et ton portfolio est généré.

---

## Déploiement sur Vercel

```bash
npm i -g vercel
vercel
```

Dans le dashboard Vercel, ajoute la variable d'environnement `GITHUB_TOKEN` dans **Settings → Environment Variables**.

Ton portfolio sera accessible sur `https://ton-projet.vercel.app/ton-username`.

---

## Structure du projet

```
devfolio/
├── app/
│   ├── page.tsx                  # Page d'accueil avec formulaire
│   ├── [username]/
│   │   └── page.tsx              # Portfolio généré dynamiquement
│   ├── not-found.tsx             # Page 404 username introuvable
│   ├── layout.tsx                # Layout global + métadonnées
│   └── globals.css               # Styles globaux Tailwind
│
├── components/
│   ├── ProfileCard.tsx           # Avatar, nom, bio, localisation
│   ├── StatsGrid.tsx             # Repos, stars, followers, ancienneté
│   ├── TechStack.tsx             # Langages détectés automatiquement
│   ├── ProjectCard.tsx           # Carte repo avec stars et langage
│   └── ShareBox.tsx              # Lien copiable (client component)
│
├── lib/
│   └── github.ts                 # Appels GitHub API avec cache
│
├── types/
│   └── github.ts                 # Types TypeScript GitHubUser, GitHubRepo
│
└── public/
    ├── devfolio-logo.svg
    ├── devfolio-icon-512.png
    └── devfolio-icon-192.png
```

---

## Utilisation

Entre l'URL suivante dans ton navigateur en remplaçant `username` par n'importe quel nom d'utilisateur GitHub :

```
https://devfolio.vercel.app/username
```

Exemple : `https://devfolio.vercel.app/torvalds`

---

## Contribution

Les contributions sont les bienvenues. Pour proposer une amélioration :

1. Fork le repo
2. Crée une branche — `git checkout -b feature/ma-feature`
3. Commit tes changements — `git commit -m 'feat: ma feature'`
4. Push la branche — `git push origin feature/ma-feature`
5. Ouvre une Pull Request

---

## Licence

MIT — libre d'utilisation, de modification et de distribution.

---
 [DOAMBA Lory Hesdrie](https://github.com/lory578)