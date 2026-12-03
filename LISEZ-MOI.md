# MA BOUTIQUE — DEMO

> **Ceci est une demonstration.** Le commerce presente ici est **fictif** :
> « Ma Boutique » n'existe pas. Ce site sert a montrer a quoi ressemble
> une boutique en ligne livree par ShopTavitrine.
>
> Les produits, les prix, les avis et les commandes qui s'y trouvent sont
> des exemples. Rien n'est reel.

---

# MaBoutique — boutique clé en main

MaBoutique est un site de vente complet, prêt à livrer à un commerçant.
Vous l'installez une fois par client ; ensuite le commerçant règle tout
lui-même depuis la page de gestion, **sans jamais ouvrir un fichier**.

---

## 1. Ce que vous faites, une seule fois, avant de livrer

**a. Renseigner `config.js`** — le fichier de réglages. C'est le seul
fichier que vous ouvrez. Vous y mettez :

- le nom de la boutique, son slogan, sa baseline ;
- le logo (déposez `logo.png` à la racine) ;
- la zone de livraison, les frais, le seuil de gratuité, le minimum ;
- les rayons et les produits de départ ;
- les thèmes et la couleur par défaut ;
- le mot de passe de la page de gestion.

**b. Renseigner `api.js`** — l'adresse du projet Supabase et la clé
publique. Deux valeurs, à recopier depuis votre tableau de bord Supabase.

**c. Déployer les fonctions Supabase** — celles qui reçoivent les
commandes et envoient les notifications Telegram. Le jeton du bot reste
dans les secrets Supabase, jamais dans le dépôt.

**d. Activer GitHub Pages** sur le dépôt, branche `main`, dossier racine.

---

## 2. Ce que le commerçant fait ensuite, tout seul

Il ouvre son lien de gestion, entre son mot de passe, et gère :

- **ses commandes** — voir, changer l'étape, encaisser ;
- **son chiffre d'affaires** — jour, mois, historique ;
- **ses produits** — ajouter, modifier, retirer, changer les photos ;
- **ses catégories** — les rayons du catalogue ;
- **ses avis** — modérer avant publication ;
- **ses réglages** — thème, couleurs, fond.

Aucune ligne de code, aucun fichier à ouvrir.

---

## 3. Les fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La page du site. |
| `config.js` | Tous les réglages de la boutique. |
| `api.js` | Adresse Supabase et clé publique. |
| `app.js` | Le fonctionnement du site. |
| `style.css` | L'apparence. |
| `carrousel.js` | Les visuels des fiches produit. |
| `adresse.js` | L'autocomplétion d'adresse. |
| `son.js` | Les retours sonores. |

---

## 4. À ne jamais mettre dans le dépôt

Ce dossier est **public** (il est servi par GitHub Pages). N'y mettez
jamais : le jeton du bot Telegram, la clé `service_role` de Supabase,
un mot de passe, une clé d'API privée.

---

## 5. Deux précautions avant de livrer

**Vérifiez `config.js` ET `api.js`.** Un oubli dans le second, et le site
lit la base d'un autre commerçant sans le dire.

**Vérifiez le mot de passe de gestion.** C'est la seule protection de la
page d'administration.

---

*Démo — « Ma Boutique » est un commerce fictif. ShopTavitrine.*
