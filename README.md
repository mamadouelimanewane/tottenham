# Tottenham Living - Site Web & Backoffice

Ce projet est une application complète Next.js incluant le site vitrine et une interface d'administration.

## 🚀 Installation & Lancement Local

1.  **Ouvrir le terminal** dans ce dossier.
2.  **Installer les dépendances** (si ce n'est pas fait) :
    ```bash
    npm install
    ```
3.  **Lancer le serveur de développement** :
    ```bash
    npm run dev
    ```
4.  Ouvrez [http://localhost:3000](http://localhost:3000) pour voir le site.
5.  Ouvrez [http://localhost:3000/admin](http://localhost:3000/admin) pour le Backoffice.
    *   **Mot de passe** : `admin123`

## 🌍 Déploiement sur Vercel

Pour mettre ce site en ligne sur votre compte Vercel :

### Option 1 : Via Terminal (Recommandé)
1.  Installez Vercel CLI si vous ne l'avez pas :
    ```bash
    npm i -g vercel
    ```
2.  Connectez-vous à votre compte :
    ```bash
    vercel login
    ```
3.  Déployez le site :
    ```bash
    vercel --prod
    ```
    (Répondez 'Y' à toutes les questions).

### Option 2 : Via GitHub
1.  Poussez ce code sur un nouveau dépôt GitHub.
2.  Allez sur [vercel.com/new](https://vercel.com/new).
3.  Importez votre dépôt GitHub.
4.  Cliquez sur **Deploy**.

## 🛠 Fonctionnalités

*   **Site Vitrine** : Design Premium, Responsive, SEO optimisé.
*   **Backoffice** : Interface simple pour gérer la location (Simulé pour le moment).
*   **Technologies** : Next.js 14, React, CSS Modules.

## ⚠️ Note Importante
Le Backoffice actuel est en "mode démo" (les changements ne sont pas sauvegardés en base de données). Pour une persistance réelle, il faudrait connecter une base de données (comme Vercel Postgres).
