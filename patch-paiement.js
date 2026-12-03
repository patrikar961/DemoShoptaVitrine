/* =========================================================
   MA BOUTIQUE — CORRECTION : CHOIX DU PAIEMENT
   ---------------------------------------------------------
   CE FICHIER NE REMPLACE RIEN.
   Il s'ajoute apres app.js et branche les deux blocs de
   choix du formulaire de commande, sans toucher au reste.

   CE QU'IL FAIT
     1. Les cartes du formulaire deviennent cliquables.
     2. Les especes disparaissent si le client choisit un envoi.
     3. Le choix part avec la commande.
     4. Le choix s'affiche dans le recapitulatif et dans le suivi.

   COMMENT L'INSTALLER
     Dans index.html, une seule ligne, apres app.js :
       <script src="patch-paiement.js"></script>

   POUR LE RETIRER
     Supprimez cette ligne. Le site repart comme avant.
   ========================================================= */
(function () {
  'use strict';

  /* -------------------------------------------------------
     UN PEU D'OUTILS
     ------------------------------------------------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function lire(cle, defaut) {
    try {
      var v = localStorage.getItem('maboutique.' + cle);
      return v === null ? defaut : JSON.parse(v);
    } catch (e) { return defaut; }
  }
  function ecrire(cle, valeur) {
    try { localStorage.setItem('maboutique.' + cle, JSON.stringify(valeur)); } catch (e) {}
  }

  /* -------------------------------------------------------
     REGLAGES — lus dans config.js
     ------------------------------------------------------- */
  function cfg() {
    return (typeof BOUTIQUE !== 'undefined' && BOUTIQUE) ? BOUTIQUE : {};
  }

  /* -------------------------------------------------------
     LES DEUX CHOIX DU CLIENT
     ------------------------------------------------------- */
  var acheminement = lire('acheminement', 'livraison');
  var paiement = lire('paiement', 'ligne');

  /* Un mode de paiement est-il possible avec cet acheminement ?
     Les especes ne valent que pour une livraison. */
  function paiementPossible(clePaiement, cleAcheminement) {
    var reglages = (cfg().paiement || {})[clePaiement];
    if (!reglages || reglages.actif === false) return false;
    if (reglages.livraisonSeulement && cleAcheminement !== 'livraison') return false;
    return true;
  }

  /* Les modes proposes, dans l'ordre. */
  function paiementsProposes() {
    return ['ligne', 'especes'].filter(function (c) {
      return paiementPossible(c, acheminement);
    });
  }

  /* -------------------------------------------------------
     L'AFFICHAGE DES DEUX BLOCS
     ------------------------------------------------------- */
  function majChoix() {
    /* --- Les cartes d'acheminement --- */
    $$('[data-acheminement]').forEach(function (b) {
      var choisi = b.getAttribute('data-acheminement') === acheminement;
      b.setAttribute('aria-checked', choisi ? 'true' : 'false');
    });

    /* --- Les cartes de paiement : visibles ou non --- */
    $$('[data-paiement]').forEach(function (b) {
      var cle = b.getAttribute('data-paiement');
      b.hidden = !paiementPossible(cle, acheminement);
    });

    /* --- Si le mode retenu n'est plus possible, on bascule --- */
    if (!paiementPossible(paiement, acheminement)) {
      var dispo = paiementsProposes();
      paiement = dispo.length ? dispo[0] : 'ligne';
      ecrire('paiement', paiement);
    }

    /* --- On coche la bonne carte de paiement --- */
    $$('[data-paiement]').forEach(function (b) {
      b.setAttribute('aria-checked',
        b.getAttribute('data-paiement') === paiement ? 'true' : 'false');
    });

    /* --- La note sous le bloc paiement --- */
    var note = $('#paiementNote');
    if (note) {
      var P = (cfg().paiement || {})[paiement] || {};
      note.textContent = P.note || '';
      note.hidden = !P.note;
    }

    /* --- Le texte de la carte livraison, selon la zone --- */
    var noteLiv = $('#acheminementLivraisonNote');
    if (noteLiv) {
      var zone = (cfg().zone && cfg().zone.nom) || 'la zone desservie';
      noteLiv.textContent = 'Chez vous, dans ' + zone + '.';
    }
  }

  /* -------------------------------------------------------
     LE CLIC SUR UNE CARTE
     ------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-acheminement]');
    if (b) {
      e.preventDefault();
      acheminement = b.getAttribute('data-acheminement');
      ecrire('acheminement', acheminement);
      majChoix();
      return;
    }

    var p = e.target.closest('[data-paiement]');
    if (p) {
      e.preventDefault();
      if (p.hidden) return;   /* une carte masquee ne repond pas */
      paiement = p.getAttribute('data-paiement');
      ecrire('paiement', paiement);
      majChoix();
    }
  }, true);

  /* -------------------------------------------------------
     CE QUE LE RESTE DU SITE PEUT DEMANDER
     ------------------------------------------------------- */
  window.MB_PAIEMENT = {
    acheminement: function () { return acheminement; },
    paiement: function () { return paiement; },
    libelle: function () {
      var P = (cfg().paiement || {})[paiement] || {};
      return P.recap || P.label || '';
    },
    suivi: function () {
      var P = (cfg().paiement || {})[paiement] || {};
      return P.suivi || '';
    },
    majAffichage: majChoix
  };

  /* -------------------------------------------------------
     AU DEMARRAGE
     ------------------------------------------------------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', majChoix);
  } else {
    majChoix();
  }

})();
