# MaBoutique — boutique clé en main

MaBoutique est un site de vente complet, prêt à livrer à un commerçant.
Vous l'installez une fois par client ; ensuite le commerçant règle tout
lui-même depuis la page de gestion, **sans jamais ouvrir un fichier**.

---

## 1. Ce que vous faites, une seule fois, avant de livrer

Le produit est déjà neutre : aucun nom, aucun texte, aucun visuel d'une
autre boutique. Il reste **deux valeurs** à renseigner avec les
identifiants du client, et elles vont **au même endroit dans deux
fichiers** :

### `config.js`

```js
var SUPABASE_URL = "https://REMPLACER.supabase.co";
var SUPABASE_CLE = "REMPLACER_PAR_LA_CLE_PUBLIQUE";
```

Et plus bas, les notifications :

```js
notifications: { url: "https://REMPLACER.supabase.co/functions/v1/notifier-commande", active: true },
notifEtape:    { url: "https://REMPLACER.supabase.co/functions/v1/notifier-etape",    active: true },
```

### `api.js`

Les **deux mêmes valeurs** figurent en haut du fichier. Un oubli ici, et le
site lit la base de quelqu'un d'autre sans le dire : c'est le seul piège
du produit, vérifiez-le à chaque installation.

Vous installez aussi la base de données (voir plus bas). Le commerçant, lui,
n'a rien à coller nulle part.

---

## 2. Ce que le commerçant règle — depuis la gestion

Il ouvre son site, va sur `#/gestion`, entre le mot de passe, et remplit :

| Où | Ce qu'il met |
|---|---|
| Réglages → Nom | **le nom de la boutique** : il s'affiche seul sur l'accueil, l'onglet du navigateur, le nom de l'app, les surtitres de page et la phrase d'accueil |
| Réglages → Slogan / Sous-titre / Accroche | ses phrases d'accueil |
| Réglages → Thème | sa palette : **30 au choix**, toutes prêtes |
| Réglages → Logo / Fond | ses visuels, avec le voile sombre réglable |
| Réglages → Livraison | frais, seuil de gratuité, panier minimum |
| Réglages → Contacts / Réseaux | Telegram, WhatsApp, e-mail, Instagram… |
| Réglages → **Textes de la page Infos** | ses cinq textes : Livraison, Paiement, Qualité, Vérification, Nous trouver |
| Réglages → Sections | afficher ou retirer les onglets Avis, Suivi, Rayons |
| Réglages → Mot de passe | le sien, à changer quand il veut |
| Produits | son catalogue, ses formats, ses variantes, photos et vidéos |
| Catégories | ses rayons |

---

## 3. Les textes de la page Infos

Cinq zones de texte sous **« Textes de la page Infos »**. Le commerçant
écrit son texte tel quel : **une ligne = un paragraphe**, les lignes vides
sont sautées, et le HTML collé est neutralisé — donc aucun risque de casser
la page. La case **Afficher** de chaque bloc affiche ou retire le bloc.

Si une zone reste vide, la page garde son texte d'origine : **rien ne casse**
le jour de la livraison.

---

## 4. La base de données

Installée **par vous**, pas par le commerçant. Le script crée les tables,
les fonctions, les déclencheurs, la sécurité, le compte administrateur, et
**les types de fichiers autorisés pour les vidéos**. Le commerçant n'a
jamais à le voir.

La fonction `prevenir_telegram` (document séparé) contient le jeton du bot :
elle est **propre à chaque boutique**, donc à installer à chaque fois que le
client veut les notifications.

---

## 5. Les fichiers du produit

| Fichier | À toucher ? | Rôle |
|---|---|---|
| `config.js` | **oui** — obligatoire | identifiants Supabase, notifications, thème par défaut |
| `api.js` | **oui** — obligatoire | les mêmes identifiants |
| `index.html` | non | la structure de la page |
| `app.js` | non | le moteur : catalogue, panier, commande, suivi, avis, gestion |
| `carrousel.js` | non | photos et vidéos de la fiche produit |
| `adresse.js` | non | suggestions d'adresse officielles |
| `son.js` | non | ambiance sonore |
| `style.css` | non | tout le style ; les couleurs viennent du thème |
| `logo.png`, `bg.PNG` | oui | à remplacer par ceux du client, ou à retirer |

**Les fichiers non touchés ne se modifient jamais.** C'est ce qui rend le
produit réutilisable : une installation = deux fichiers, et rien d'autre.

---

## 6. Après avoir modifié un fichier

Changez le numéro de version dans `index.html` :

```html
<script src="app.js?v=1"></script>   →   <script src="app.js?v=2"></script>
```

Sans cela, le téléphone du client garde l'ancienne version en mémoire,
parfois pendant des heures — et vous cherchez une panne qui n'existe pas.
