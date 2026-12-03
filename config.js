/* =========================================================
   MA BOUTIQUE — configuration centrale
   Catalogue, themes, reglages. Tout se regle ici,
   jamais dans le HTML.

   ---------------------------------------------------------
   CE FICHIER N'EST PAS UN COFFRE-FORT
   Il est public (servi par GitHub Pages). Tout ce qu'on y
   ecrit est lisible par n'importe qui. Aucun jeton, aucun
   mot de passe, aucune cle privee ne doit y figurer.
   ---------------------------------------------------------
   ========================================================= */

/* Adresse du projet et cle publique. Ces deux lignes doivent
   rester AVANT var BOUTIQUE : le reste du site les utilise. */
var SUPABASE_URL = "https://REMPLACER.supabase.co";
var SUPABASE_CLE = "REMPLACER_PAR_LA_CLE_PUBLIQUE";

var BOUTIQUE = {

  /* -------------------------------------------------------
     MODE DEMO

     Regle sur true pour la demo publique : la page de gestion
     ouvre avec le mot de passe "demo", les donnees affichees
     sont fictives, et AUCUNE modification ne part vers la base.
     Tout ce que le visiteur change reste dans son navigateur.

     Sur la boutique d'un vrai client : false.
     ------------------------------------------------------- */
  simulation: true,
  simulationMotDePasse: "demo",

  nom: "MA BOUTIQUE",

  /* Deposez votre logo sous le nom logo.png a la racine du depot.
     Tant qu'il est absent, le nom de la boutique s'affiche. */
  logo: "logo.png",
  slogan: "",   /* ce qui s'affiche sous le nom */
  baseline: "",   /* vos horaires, en une ligne */

  /* -------------------------------------------------------
     ZONE DE LIVRAISON
     La zone desservie par le commerce.
     Mettre toutes: false et departements: ["69"] pour
     restreindre a un departement.
     ------------------------------------------------------- */
  zone: {
    nom: "votre zone",
    toutes: true,
    departements: ["69"],
    villes: []
  },

  /* -------------------------------------------------------
     PRODUITS DE DEPART
     Ils servent d'exemple a l'installation. Le commercant
     les remplace depuis sa page de gestion.
     ------------------------------------------------------- */
  rayons: ["Boissons", "Patisseries", "Formules"],

  produits: [
    { id: "p1", nom: "Produit exemple 1", rayon: "Boissons", prix: 10, stock: 20, emoji: "\u2615" },
    { id: "p2", nom: "Produit exemple 2", rayon: "Boissons", prix: 14, stock: 12, emoji: "\u2615" },
    { id: "p3", nom: "Produit exemple 3", rayon: "Patisseries", prix: 5, stock: 8, emoji: "\uD83C\uDF6A" }
  ],

  /* -------------------------------------------------------
     LIVRAISON ET PAIEMENT
     ------------------------------------------------------- */
  frais: 10,
  seuilGratuit: 100,
  minimum: 50,
  paiement: "Espece a la livraison",

  /* -------------------------------------------------------
     ETAPES DE LA COMMANDE
     Ce que le client voit avancer dans le suivi.
     ------------------------------------------------------- */
  etapes: [
    "Recue",
    "En preparation",
    "En livraison",
    "Livree",
    "Terminee"
  ],

  /* -------------------------------------------------------
     THEMES
     ------------------------------------------------------- */
  theme: "nuit-acide",

  palettes: {
    "nuit-acide": { nom: "Nuit acide", fond: "#0a0a0f", carte: "#141419", texte: "#ffffff", doux: "#a9b0bd", accent: "#d4f24a", accentTexte: "#14170a", bordure: "rgba(255,255,255,.10)" },
    "vert-fluo": { nom: "Vert fluo", fond: "#06120a", carte: "#0f1d14", texte: "#ffffff", doux: "#9dc4ab", accent: "#39ff88", accentTexte: "#04170b", bordure: "rgba(255,255,255,.10)" },
    "rose-neon": { nom: "Rose neon", fond: "#12060f", carte: "#200d1a", texte: "#ffffff", doux: "#c9a2bd", accent: "#ff4fb8", accentTexte: "#1c0413", bordure: "rgba(255,255,255,.10)" }
  }

  /* -------------------------------------------------------
     Il n'y a volontairement PLUS ici :
       - adminMotDePasse  (controle cote client = aucun controle)
       - telegram.jeton   (un secret dans un fichier public)

     Voir le README pour la mise en place.
  ------------------------------------------------------- */
};
