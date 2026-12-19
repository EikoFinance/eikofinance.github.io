/* EIKO FINANCE - Animation des figures SVG (voir css/animations-figures.css)
   Chaque figure déclare data-anim="nom" ; le plan ci-dessous dit quoi animer, comment et quand.
   Une entrée = { s: sélecteur, fx: effet, d: délais (s) élément par élément, v: variables CSS optionnelles }. */
(function () {
  'use strict';
  var figs = document.querySelectorAll('.anim-fig');   /* svg ou bloc HTML */
  if (!figs.length) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  var G = ':scope > g:nth-child(';
  /* Raccourci : N('rect', [2, 5]) -> « :scope > rect:nth-child(2), :scope > rect:nth-child(5) » */
  function N(tag, list) {
    return list.map(function (n) { return ':scope > ' + tag + ':nth-child(' + n + ')'; }).join(', ');
  }
  var PLANS = {
    /* 1. Le troc : trois personnes, la boucle se dessine puis s'illumine */
    troc: [
      { s: G + '2) > rect', fx: 'fx-pop', d: [0, 1.2, 2.3] },
      { s: G + '3) > text', fx: 'fx-pop', d: [0.05, 0.12, 1.25, 1.32, 2.35, 2.42] },
      { s: G + '4) > path', fx: 'fx-draw', d: [0.45, 1.65, 2.75] },
      { s: G + '5) > text', fx: 'fx-fade', d: [1.0, 2.2, 3.3] },
      { s: G + '2)', fx: 'fx-flash', d: [4.0] }
    ],
    /* 2. Marchandises -> pièces -> billets -> comptes : de gauche à droite */
    evolution: [
      { s: G + '2) > rect', fx: 'fx-pop', d: [0, 0.6, 1.2, 1.8] },
      { s: G + '4) > g:nth-child(1) > text', fx: 'fx-pop', d: [0.1, 0.7, 1.3, 1.9] },
      { s: G + '4) > g:nth-child(2) > text', fx: 'fx-pop', d: [0.2, 0.8, 1.4, 2.0] },
      { s: G + '3) > path', fx: 'fx-draw', d: [0.35, 0.95, 1.55] },
      { s: G + '2)', fx: 'fx-flash', d: [2.9] }
    ],
    /* 3. Frise : la ligne se trace, les jalons s'allument au passage ; « aujourd'hui » pulse */
    frise: [
      { s: ':scope > line', fx: 'fx-line', d: [0] },
      { s: G + '2) > circle:nth-child(-n+3)', fx: 'fx-pop', d: [0.2, 0.6, 1.0] },
      { s: G + '2) > circle:nth-child(4)', fx: 'fx-pop-pulse', d: [1.4], v: { r: ['2.4s'] } },
      { s: G + '3) > g:nth-child(1) > text', fx: 'fx-pop', d: [0.3, 0.7, 1.1, 1.5] },
      { s: G + '3) > g:nth-child(2) > text', fx: 'fx-pop', d: [0.4, 0.8, 1.2, 1.6] }
    ],
    /* 4. QE puis QT : mêmes barres de départ, qui grandissent (QE) puis se réduisent (QT) */
    qeqt: [
      { s: G + '1) > text', fx: 'fx-fade', d: [0, 2.8] },
      { s: ':scope > line', fx: 'fx-fade', d: [0] },
      { s: G + '2) > rect', fx: 'fx-bar', d: [0.3, 0.3, 0.3], v: { s0: [1, 0.5, 0.3333] } },
      { s: G + '5) > text:nth-child(-n+2)', fx: 'fx-fade', d: [0.5, 2.0] },
      { s: G + '3) > rect', fx: 'fx-bar', d: [3.0, 3.0, 3.0], v: { s0: [1, 1.5, 3] } },
      { s: G + '5) > text:nth-child(n+3)', fx: 'fx-fade', d: [3.2, 4.7] }
    ],
    /* >>> pyramide */
    /* 43. Pyramide financière : les étages se construisent de la base vers le sommet (page « La pyramide financière ») */
    pyramide: [
      { s: ':scope > button:nth-child(4)', fx: 'fx-rise', d: [0.1] },
      { s: ':scope > button:nth-child(3)', fx: 'fx-rise', d: [0.5] },
      { s: ':scope > button:nth-child(2)', fx: 'fx-rise', d: [0.9] },
      { s: ':scope > button:nth-child(1)', fx: 'fx-rise', d: [1.3] }
    ],
    /* Budget : réserve de précaution, de 3 à 12 mois de dépenses essentielles (étage 1) */
    reserve: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > text:nth-child(2)', fx: 'fx-fade', d: [0.1] },
      { s: ':scope > text:nth-child(3), :scope > text:nth-child(4)', fx: 'fx-pop', d: [0.3, 0.35] },
      { s: ':scope > rect:nth-child(5)', fx: 'fx-grow', d: [0.4], v: { du: ['0.7s'] } },
      { s: ':scope > text:nth-child(6)', fx: 'fx-pop', d: [0.9] },
      { s: ':scope > text:nth-child(7), :scope > text:nth-child(8)', fx: 'fx-pop', d: [1.1, 1.15] },
      { s: ':scope > rect:nth-child(9)', fx: 'fx-grow', d: [1.2], v: { du: ['0.7s'] } },
      { s: ':scope > text:nth-child(10)', fx: 'fx-pop', d: [1.7] },
      { s: ':scope > text:nth-child(11), :scope > text:nth-child(12)', fx: 'fx-pop', d: [1.9, 1.95] },
      { s: ':scope > rect:nth-child(13)', fx: 'fx-grow', d: [2.0], v: { du: ['1.0s'] } },
      { s: ':scope > text:nth-child(14)', fx: 'fx-pop', d: [2.8] },
      { s: ':scope > text:nth-child(15)', fx: 'fx-fade', d: [3.4] }
    ],
    /* Budget : ce que coûte une dette chère et ce que rapporte un livret, pour 1 000 € (étage 1) */
    dette: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > text:nth-child(2), :scope > text:nth-child(3)', fx: 'fx-pop', d: [0.3, 0.35] },
      { s: ':scope > rect:nth-child(4)', fx: 'fx-grow', d: [0.5], v: { du: ['1.0s'] } },
      { s: ':scope > text:nth-child(5)', fx: 'fx-pop', d: [1.4] },
      { s: ':scope > text:nth-child(6), :scope > text:nth-child(7)', fx: 'fx-pop', d: [1.9, 1.95] },
      { s: ':scope > rect:nth-child(8)', fx: 'fx-grow', d: [2.1], v: { du: ['0.3s'] } },
      { s: ':scope > text:nth-child(9)', fx: 'fx-pop', d: [2.5] },
      { s: ':scope > text:nth-child(10), :scope > text:nth-child(11)', fx: 'fx-fade', d: [3.1, 3.2] }
    ],
    /* Budget : un projet daté et chiffré, 12 000 € en 24 mois (étage 2) */
    projet: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > line:nth-child(28)', fx: 'fx-fade', d: [0.1] },
      { s: ':scope > line:nth-child(2)', fx: 'fx-fade', d: [0.2] },
      { s: ':scope > text:nth-child(3)', fx: 'fx-fade', d: [0.3] },
      { s: ':scope > text:nth-child(29), :scope > text:nth-child(30), :scope > text:nth-child(31)', fx: 'fx-fade', d: [0.4, 0.5, 0.6] },
      { s: ':scope > rect:nth-child(4), :scope > rect:nth-child(5), :scope > rect:nth-child(6), :scope > rect:nth-child(7), :scope > rect:nth-child(8), :scope > rect:nth-child(9), :scope > rect:nth-child(10), :scope > rect:nth-child(11), :scope > rect:nth-child(12), :scope > rect:nth-child(13), :scope > rect:nth-child(14), :scope > rect:nth-child(15), :scope > rect:nth-child(16), :scope > rect:nth-child(17), :scope > rect:nth-child(18), :scope > rect:nth-child(19), :scope > rect:nth-child(20), :scope > rect:nth-child(21), :scope > rect:nth-child(22), :scope > rect:nth-child(23), :scope > rect:nth-child(24), :scope > rect:nth-child(25), :scope > rect:nth-child(26), :scope > rect:nth-child(27)', fx: 'fx-rise', d: { from: 0.6, step: 0.08 } },
      { s: ':scope > text:nth-child(32)', fx: 'fx-pop', d: [3.5] }
    ],
    /* Frais : 10 000 € placés 30 ans, l'effet d'un point de frais par an (étage 3) */
    frais: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > line:nth-child(2), :scope > line:nth-child(3)', fx: 'fx-fade', d: [0.1, 0.15] },
      { s: ':scope > text:nth-child(4), :scope > text:nth-child(5), :scope > text:nth-child(6), :scope > text:nth-child(7), :scope > text:nth-child(8), :scope > text:nth-child(9), :scope > text:nth-child(10)', fx: 'fx-fade', d: [0.2, 0.22, 0.24, 0.26, 0.28, 0.3, 0.32] },
      { s: ':scope > line:nth-child(17), :scope > text:nth-child(18), :scope > line:nth-child(19), :scope > text:nth-child(20)', fx: 'fx-fade', d: [0.35, 0.4, 0.45, 0.5] },
      { s: ':scope > polyline:nth-child(11), :scope > polyline:nth-child(12)', fx: 'fx-trace', d: [0.7, 1.0], v: { du: ['2.4s'] } },
      { s: ':scope > text:nth-child(15), :scope > text:nth-child(16)', fx: 'fx-pop', d: [3.3, 3.4] },
      { s: ':scope > line:nth-child(13)', fx: 'fx-draw', d: [3.7] },
      { s: ':scope > text:nth-child(14)', fx: 'fx-pop', d: [4.0] }
    ],
    /* Retraite : de l'écart mensuel au capital visé, règle des 4 % (étage 4) */
    ecart: [
      { s: ':scope > text:nth-child(2)', fx: 'fx-fade', d: [0] },
      { s: ':scope > rect:nth-child(3), :scope > text:nth-child(4), :scope > text:nth-child(5)', fx: 'fx-pop', d: [0.2, 0.25, 0.3] },
      { s: ':scope > line:nth-child(6)', fx: 'fx-draw', d: [0.8] },
      { s: ':scope > text:nth-child(7)', fx: 'fx-fade', d: [0.95] },
      { s: ':scope > rect:nth-child(8), :scope > text:nth-child(9), :scope > text:nth-child(10)', fx: 'fx-pop', d: [1.2, 1.25, 1.3] },
      { s: ':scope > line:nth-child(11)', fx: 'fx-draw', d: [1.8] },
      { s: ':scope > text:nth-child(12)', fx: 'fx-fade', d: [1.95] },
      { s: ':scope > rect:nth-child(13), :scope > text:nth-child(14), :scope > text:nth-child(15)', fx: 'fx-pop', d: [2.2, 2.25, 2.3] },
      { s: ':scope > line:nth-child(16)', fx: 'fx-draw', d: [2.8] },
      { s: ':scope > text:nth-child(17)', fx: 'fx-fade', d: [2.95] },
      { s: ':scope > rect:nth-child(18), :scope > text:nth-child(19), :scope > text:nth-child(20)', fx: 'fx-pop', d: [3.2, 3.25, 3.3] },
      { s: ':scope > text:nth-child(21), :scope > text:nth-child(22)', fx: 'fx-fade', d: [3.9, 4.0] }
    ],
    /* Transmission : une donation qui se renouvelle tous les 15 ans (étage 4) */
    donation: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > line:nth-child(2)', fx: 'fx-line', d: [0.2] },
      { s: ':scope > circle:nth-child(3), :scope > circle:nth-child(4), :scope > circle:nth-child(5)', fx: 'fx-pop', d: [0.5, 1.1, 1.7] },
      { s: ':scope > text:nth-child(6), :scope > text:nth-child(7), :scope > text:nth-child(8)', fx: 'fx-pop', d: [0.55, 1.15, 1.75] },
      { s: ':scope > text:nth-child(9), :scope > text:nth-child(10), :scope > text:nth-child(11), :scope > text:nth-child(12), :scope > text:nth-child(13), :scope > text:nth-child(14)', fx: 'fx-pop', d: [0.7, 0.75, 1.3, 1.35, 1.9, 1.95] },
      { s: ':scope > text:nth-child(15), :scope > text:nth-child(16)', fx: 'fx-fade', d: [0.9, 1.5] },
      { s: ':scope > text:nth-child(17), :scope > text:nth-child(18)', fx: 'fx-fade', d: [2.6, 2.7] }
    ],
    /* <<< pyramide */
    /* 41. Budget : l'escalier en quatre marches (budget, dettes chères, réserve, investir) */
    etapes: [
      { s: N('rect', [1, 4, 7, 10]), fx: 'fx-rise', d: [0.2, 1.0, 1.8, 2.6] },
      { s: N('text', [2, 3, 5, 6, 8, 9, 11, 12]), fx: 'fx-pop', d: [0.6, 0.7, 1.4, 1.5, 2.2, 2.3, 3.0, 3.1] },
      { s: N('text', [13]), fx: 'fx-fade', d: [3.7] }
    ],
    /* 42. Budget : deux répartitions d'un revenu, segment après segment */
    repartition: [
      { s: N('text', [1]), fx: 'fx-fade', d: [0] },
      { s: N('text', [2]), fx: 'fx-fade', d: [0.1] },
      { s: N('text', [12]), fx: 'fx-fade', d: [1.9] },
      { s: N('rect', [3, 6, 9, 13, 16, 19]), fx: 'fx-grow', d: [0.3, 0.7, 1.1, 2.0, 2.4, 2.8], v: { du: ['0.6s'] } },
      { s: N('text', [4, 5, 7, 8, 10, 11, 14, 15, 17, 18, 20, 21]), fx: 'fx-pop',
        d: [0.7, 0.75, 1.1, 1.15, 1.5, 1.55, 2.4, 2.45, 2.8, 2.85, 3.2, 3.25] },
      { s: ':scope > rect:nth-child(n+22), :scope > text:nth-child(n+22)', fx: 'fx-fade', d: [3.5, 3.55, 3.6, 3.65, 3.7, 3.75] }
    ],
    /* 44. Frais : la valeur finale de 10 000 € selon les frais, une barre après l'autre (page « Les frais ») */
    fraisbarres: [
      { s: N('text', [1]), fx: 'fx-fade', d: [0] },
      { s: N('text', [2, 5, 9, 13, 17]), fx: 'fx-pop', d: [0.3, 1.2, 2.1, 3.0, 3.9] },
      { s: N('rect', [3, 6, 10, 14, 18]), fx: 'fx-grow', d: [0.4, 1.3, 2.2, 3.1, 4.0], v: { du: ['0.8s'] } },
      { s: N('text', [4, 7, 11, 15, 19]), fx: 'fx-pop', d: [1.15, 2.05, 2.95, 3.85, 4.75] },
      { s: N('text', [8, 12, 16, 20]), fx: 'fx-pop', d: [2.15, 3.05, 3.95, 4.85] },
      { s: N('text', [21]), fx: 'fx-fade', d: [5.4] }
    ],
    /* 45. Frais : 221 € par mois, deux contrats ; les courbes partent du même point et s'écartent */
    fraiscas: [
      { s: N('text', [20]), fx: 'fx-fade', d: [0] },
      { s: ':scope > line:nth-child(-n+8), :scope > text:nth-child(-n+8)', fx: 'fx-fade', d: [0.1, 0.1, 0.15, 0.15, 0.2, 0.2, 0.25, 0.25] },
      { s: ':scope > text:nth-child(n+9):nth-child(-n+13)', fx: 'fx-fade', d: [0.3, 0.32, 0.34, 0.36, 0.4] },
      { s: ':scope > line:nth-child(16), :scope > text:nth-child(17), :scope > line:nth-child(18), :scope > text:nth-child(19)', fx: 'fx-fade', d: [0.45, 0.5, 0.55, 0.6] },
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.7, 0.7], v: { du: ['3s'] } }
    ],
    /* 32. Analyse graphique : anatomie des deux bougies */
    bougies: [
      { s: N('line', [1]), fx: 'fx-draw', d: [0.2] },
      { s: N('rect', [2]), fx: 'fx-rise', d: [0.5] },
      { s: N('line', [3, 5, 7, 9]), fx: 'fx-draw', d: [0.9, 1.1, 1.3, 1.5] },
      { s: N('text', [4, 6, 8, 10]), fx: 'fx-pop', d: [0.95, 1.15, 1.35, 1.55] },
      { s: N('text', [11]), fx: 'fx-pop', d: [1.7] },
      { s: N('line', [12]), fx: 'fx-draw', d: [2.2] },
      { s: N('rect', [13]), fx: 'fx-drop', d: [2.5] },
      { s: N('line', [14, 16, 18, 20]), fx: 'fx-draw', d: [3.0, 3.2, 3.4, 3.6] },
      { s: N('text', [15, 17, 19, 21]), fx: 'fx-pop', d: [3.05, 3.25, 3.45, 3.65] },
      { s: N('text', [22]), fx: 'fx-pop', d: [3.8] },
      { s: N('text', [23, 24, 25]), fx: 'fx-pop', d: [4.2, 4.25, 4.3] },
      { s: N('text', [26, 27]), fx: 'fx-pop', d: [4.5, 4.55] }
    ],
    /* 33. Théorie de Dow : hausse, baisse, range, l'un après l'autre */
    dow: [
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.2, 1.9, 3.8], v: { du: ['1.4s'] } },
      { s: ':scope > circle', fx: 'fx-pop',
        d: [0.3, 0.6, 0.8, 1.1, 1.25, 1.55, 2.0, 2.3, 2.5, 2.8, 2.95, 3.25, 3.9, 4.1, 4.35, 4.6, 4.9, 5.2] },
      { s: ':scope > text', fx: 'fx-pop', d: [1.65, 1.75, 3.35, 3.45, 5.3, 5.4] },
      { s: ':scope > line', fx: 'fx-fade', d: [3.6, 3.65] }
    ],
    /* 34. Figures chartistes (une petite figure : ligne de cou, tracé, flèche de cassure) */
    figure: [
      { s: N('line', [1]), fx: 'fx-fade', d: [0] },
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.2], v: { du: ['1.6s'] } },
      { s: N('line', [3]), fx: 'fx-draw', d: [1.9] },
      { s: ':scope > polygon', fx: 'fx-pop', d: [2.5] }
    ],
    range: [
      { s: ':scope > line', fx: 'fx-fade', d: [0, 0.05] },
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.2], v: { du: ['1.6s'] } }
    ],
    /* 35. Supports et résistances : les touches s'allument, puis l'inversion des rôles */
    supports: [
      { s: N('line', [1, 2]), fx: 'fx-fade', d: [0.1, 0.2] },
      { s: N('text', [4, 5]), fx: 'fx-fade', d: [0.3, 0.4] },
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.6], v: { du: ['2.4s'] } },
      { s: ':scope > circle', fx: 'fx-pop', d: [1.0, 1.6, 2.2, 0.7, 1.3, 1.9] },
      { s: N('line', [6]), fx: 'fx-draw', d: [3.0] },
      { s: N('text', [7, 8]), fx: 'fx-pop', d: [3.2, 3.3] }
    ],
    /* 36. Gap haussier : trois bougies, l'écart, trois bougies au-dessus */
    gap: [
      { s: N('line', [1, 3, 5]), fx: 'fx-draw', d: [0.2, 0.5, 0.8] },
      { s: N('rect', [2, 4, 6]), fx: 'fx-pop', d: [0.3, 0.6, 0.9] },
      { s: N('rect', [13]), fx: 'fx-pop', d: [1.5] },
      { s: N('line', [14, 15]), fx: 'fx-draw', d: [1.6, 1.7] },
      { s: N('text', [16, 17]), fx: 'fx-pop', d: [1.8, 2.0] },
      { s: N('line', [7, 9, 11]), fx: 'fx-draw', d: [2.6, 2.9, 3.2] },
      { s: N('rect', [8, 10, 12]), fx: 'fx-pop', d: [2.7, 3.0, 3.3] },
      { s: N('text', [18]), fx: 'fx-fade', d: [3.9] }
    ],
    /* 37. Moyennes mobiles : prix, moyenne courte, moyenne longue, puis les deux croisements */
    moyennes: [
      { s: ':scope > line:nth-child(-n+5)', fx: 'fx-fade', d: [0, 0.05, 0.1, 0.15, 0.2] },
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.3, 1.2, 0.8], v: { du: ['2.2s'] } },
      { s: ':scope > circle', fx: 'fx-pop', d: [2.4, 3.5] },
      { s: N('text', [10, 12]), fx: 'fx-pop', d: [2.5, 3.6] },
      { s: ':scope > line:nth-child(n+13), :scope > text:nth-child(n+13)', fx: 'fx-fade', d: [0.2, 0.25, 0.3, 0.35, 0.4, 0.45] }
    ],
    /* 38. Volume : les barres de volume montent au rythme du prix, la cassure s'affiche à la fin */
    volume: [
      { s: N('line', [1, 2, 55]), fx: 'fx-fade', d: [0, 0.1, 0.2] },
      { s: N('text', [3]), fx: 'fx-fade', d: [0.2] },
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.3], v: { du: ['3s'] } },
      { s: ':scope > rect', fx: 'fx-rise', d: { from: 0.4, step: 0.05 } },
      { s: N('text', [56]), fx: 'fx-pop', d: [3.4] },
      { s: N('text', [57]), fx: 'fx-fade', d: [3.8] }
    ],
    /* 39. RSI : prix, zones de surachat et de survente, puis la courbe RSI */
    rsi: [
      { s: ':scope > polyline:nth-child(1)', fx: 'fx-trace', d: [0.2], v: { du: ['2.6s'] } },
      { s: N('rect', [2, 3]), fx: 'fx-fade', d: [0.4, 0.5] },
      { s: N('line', [4, 5, 6]), fx: 'fx-fade', d: [0.5, 0.55, 0.6] },
      { s: N('text', [7, 8, 10]), fx: 'fx-fade', d: [0.5, 0.55, 0.6] },
      { s: ':scope > polyline:nth-child(9)', fx: 'fx-trace', d: [0.8], v: { du: ['2.6s'] } },
      { s: N('text', [11]), fx: 'fx-fade', d: [3.6] }
    ],
    /* 40. MACD : prix, histogramme, ligne MACD, ligne de signal, puis la légende */
    macd: [
      { s: ':scope > polyline:nth-child(1)', fx: 'fx-trace', d: [0.2], v: { du: ['2.8s'] } },
      { s: N('line', [2]), fx: 'fx-fade', d: [0.3] },
      { s: N('text', [145]), fx: 'fx-fade', d: [0.4] },
      { s: ':scope > rect:nth-child(n+3):nth-child(-n+142)', fx: 'fx-fade', d: { from: 0.4, step: 0.02 } },
      { s: ':scope > polyline:nth-child(143)', fx: 'fx-trace', d: [0.9], v: { du: ['2.6s'] } },
      { s: ':scope > polyline:nth-child(144)', fx: 'fx-trace', d: [1.3], v: { du: ['2.6s'] } },
      { s: ':scope > line:nth-child(n+146), :scope > text:nth-child(n+146), :scope > rect:nth-child(150)', fx: 'fx-fade', d: [3.2, 3.25, 3.3, 3.35, 3.4, 3.45] }
    ],
    /* 30. Trading : 9 clients sur 10 perdent de l'argent (neuf points rouges, puis un seul vert qui pulse) */
    clients: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > g:nth-child(2) > circle:nth-child(-n+9)', fx: 'fx-pop', d: [0.3, 0.48, 0.66, 0.84, 1.02, 1.2, 1.38, 1.56, 1.74] },
      { s: ':scope > g:nth-child(2) > circle:nth-child(10)', fx: 'fx-pop-pulse', d: [2.3], v: { r: ['2.9s'] } },
      { s: ':scope > text:nth-child(3)', fx: 'fx-fade', d: [2.8] }
    ],
    /* 31. Trading : l'effet de levier ×10 (capital, position, perte de tout le capital) */
    levier: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > line', fx: 'fx-fade', d: [0.1] },
      { s: ':scope > rect:nth-child(3), :scope > rect:nth-child(4), :scope > rect:nth-child(5)', fx: 'fx-rise', d: [0.3, 1.2, 2.6] },
      { s: ':scope > g:nth-child(6) > text', fx: 'fx-pop', d: [0.7, 1.8, 3.1] },
      { s: ':scope > g:nth-child(7) > text', fx: 'fx-pop', d: [0.4, 1.3, 2.7, 2.75] }
    ],
    /* 29. Courbe en J (private equity) : la valeur baisse, atteint un creux, puis remonte */
    courbej: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > line:nth-child(2), :scope > line:nth-child(3)', fx: 'fx-fade', d: [0.1, 0.15] },
      { s: ':scope > line:nth-child(4)', fx: 'fx-fade', d: [0.3] },
      { s: ':scope > text:nth-child(5)', fx: 'fx-fade', d: [0.4] },
      { s: ':scope > g:nth-child(8) > text:nth-child(-n+5)', fx: 'fx-fade', d: [0.5, 0.6, 0.7, 0.8, 0.9] },
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.8], v: { du: ['3.2s'] } },
      { s: ':scope > g:nth-child(7) > circle:nth-child(1)', fx: 'fx-pop', d: [1.9] },
      { s: ':scope > g:nth-child(8) > text:nth-child(6)', fx: 'fx-pop', d: [2.0] },
      { s: ':scope > g:nth-child(7) > circle:nth-child(2)', fx: 'fx-pop', d: [3.9] },
      { s: ':scope > g:nth-child(8) > text:nth-child(7)', fx: 'fx-pop', d: [4.0] }
    ],
    /* 28. SCPI : distribution (+), variation du prix de part (−), performance globale (=) */
    performance: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > line', fx: 'fx-fade', d: [0.1] },
      { s: ':scope > rect:nth-child(3)', fx: 'fx-rise', d: [0.3] },
      { s: ':scope > rect:nth-child(4)', fx: 'fx-drop', d: [1.7] },
      { s: ':scope > rect:nth-child(5)', fx: 'fx-rise', d: [3.1] },
      { s: ':scope > g:nth-child(6) > text', fx: 'fx-pop', d: [0.9, 2.3, 3.7] },
      { s: ':scope > g:nth-child(7) > text', fx: 'fx-pop', d: [0.4, 0.45, 1.8, 1.85, 3.2, 3.25] },
      { s: ':scope > text:nth-child(8)', fx: 'fx-pop', d: [1.3] },
      { s: ':scope > text:nth-child(9)', fx: 'fx-pop', d: [2.8] }
    ],
    /* 27. Cascade des loyers bruts vers les loyers nets : la barre de départ monte, chaque charge « tombe », le net clôt la cascade */
    cascade: [
      { s: ':scope > line', fx: 'fx-fade', d: [0] },
      { s: ':scope > rect:nth-child(2), :scope > rect:nth-child(23)', fx: 'fx-rise', d: [0.2, 3.6] },
      { s: ':scope > rect:nth-child(5), :scope > rect:nth-child(8), :scope > rect:nth-child(11), :scope > rect:nth-child(14), :scope > rect:nth-child(17), :scope > rect:nth-child(20)', fx: 'fx-drop', d: [1.0, 1.4, 1.8, 2.2, 2.6, 3.0] },
      { s: ':scope > text:nth-child(3), :scope > text:nth-child(6), :scope > text:nth-child(9), :scope > text:nth-child(12), :scope > text:nth-child(15), :scope > text:nth-child(18), :scope > text:nth-child(21), :scope > text:nth-child(24)', fx: 'fx-pop', d: [0.7, 1.35, 1.75, 2.15, 2.55, 2.95, 3.35, 4.1] },
      { s: ':scope > text:nth-child(4), :scope > text:nth-child(7), :scope > text:nth-child(10), :scope > text:nth-child(13), :scope > text:nth-child(16), :scope > text:nth-child(19), :scope > text:nth-child(22), :scope > text:nth-child(25)', fx: 'fx-pop', d: [0.3, 1.05, 1.45, 1.85, 2.25, 2.65, 3.05, 3.7] },
      { s: ':scope > text:nth-child(26)', fx: 'fx-fade', d: [4.5] }
    ],
    /* 26. Remonter après une perte : le capital de départ, puis il tombe à 50, puis à 20 (page « Cryptomonnaies ») */
    rebond: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > line', fx: 'fx-fade', d: [0.1] },
      { s: ':scope > rect', fx: 'fx-bar', d: [0.3, 1.2, 3.0], v: { s0: [1, 2, 5] } },
      { s: ':scope > g:nth-child(6) > text', fx: 'fx-pop', d: [0.8, 2.7, 4.5] },
      { s: ':scope > g:nth-child(7) > text', fx: 'fx-pop', d: [0.5, 2.7, 2.75, 4.5, 4.55] }
    ],
    /* 25. Courbe des prix à terme : même point de départ, deux pentes opposées (contango / backwardation) */
    terme: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > line', fx: 'fx-fade', d: [0.1, 0.15] },
      { s: ':scope > g:nth-child(8) > text:nth-child(3)', fx: 'fx-fade', d: [0.3] },
      { s: ':scope > circle', fx: 'fx-pop', d: [0.4, 0.45] },
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.7, 0.7], v: { du: ['2s'] } },
      { s: ':scope > g:nth-child(8) > text:nth-child(-n+2)', fx: 'fx-pop', d: [2.7, 3.0] }
    ],
    /* 24. Échelle risque / rendement : la barre se remplit, les quatre actifs apparaissent, le plus volatil pulse (page « Actions ») */
    echelle: [
      { s: ':scope > text:nth-child(2)', fx: 'fx-fade', d: [0.1] },
      { s: ':scope > text:nth-child(3)', fx: 'fx-fade', d: [1.6] },
      { s: ':scope > rect', fx: 'fx-grow', d: [0.2], v: { du: ['1.4s'] } },
      { s: ':scope > g:nth-child(5) > circle:nth-child(-n+3)', fx: 'fx-pop', d: [0.5, 0.8, 1.1] },
      { s: ':scope > g:nth-child(5) > circle:nth-child(4)', fx: 'fx-pop-pulse', d: [1.4], v: { r: ['2.2s'] } },
      { s: ':scope > g:nth-child(6) > text', fx: 'fx-pop', d: [0.55, 0.6, 0.85, 0.9, 1.15, 1.2, 1.45, 1.5] }
    ],
    /* 22. Théorie des perspectives : la courbe se trace, puis un gain et une perte de 60 € se comparent */
    perspectives: [
      { s: ':scope > line:nth-child(1), :scope > line:nth-child(2)', fx: 'fx-fade', d: [0, 0.05] },
      { s: ':scope > text:nth-child(4), :scope > text:nth-child(5), :scope > text:nth-child(6), :scope > text:nth-child(7)', fx: 'fx-fade', d: [0.2, 0.25, 0.3, 0.35] },
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.4], v: { du: ['2.2s'] } },
      { s: ':scope > line:nth-child(8)', fx: 'fx-draw', d: [2.0] },
      { s: ':scope > circle:nth-child(10)', fx: 'fx-pop', d: [2.4] },
      { s: ':scope > text:nth-child(12)', fx: 'fx-pop', d: [2.45] },
      { s: ':scope > line:nth-child(9)', fx: 'fx-draw', d: [2.9] },
      { s: ':scope > circle:nth-child(11)', fx: 'fx-pop', d: [3.3] },
      { s: ':scope > text:nth-child(13)', fx: 'fx-pop', d: [3.35] },
      { s: ':scope > text:nth-child(14)', fx: 'fx-fade', d: [4.0] }
    ],
    /* 23. Cycle des émotions : la courbe se trace, chaque émotion s'allume au passage */
    emotions: [
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.2], v: { du: ['3.2s'] } },
      { s: ':scope > circle', fx: 'fx-pop', d: [0.9, 1.25, 1.6, 1.9, 2.15, 2.4, 2.65, 3.0] },
      { s: ':scope > text:nth-child(-n+17)', fx: 'fx-pop', d: [0.95, 1.3, 1.65, 1.95, 2.2, 2.45, 2.7, 3.05] },
      { s: ':scope > text:nth-child(18)', fx: 'fx-fade', d: [3.7] }
    ],
    /* 20. Courants de pensée : frise de huit dates, avec auteurs et œuvres (page « Courants de pensée ») */
    courants: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > line', fx: 'fx-line', d: [0.2] },
      { s: ':scope > g:nth-child(3) > circle', fx: 'fx-pop', d: [0.35, 0.65, 0.9, 1.15, 1.4, 1.65, 1.9, 2.15] },
      { s: ':scope > g:nth-child(4) > text', fx: 'fx-pop', d: [0.4, 0.7, 0.95, 1.2, 1.45, 1.7, 1.95, 2.2] },
      { s: ':scope > g:nth-child(5) > text', fx: 'fx-pop',
        d: [0.45, 0.5, 0.55, 0.75, 0.8, 1.0, 1.05, 1.1, 1.25, 1.3, 1.35, 1.5, 1.55, 1.6, 1.75, 1.8, 1.85, 2.0, 2.05, 2.1, 2.25, 2.3] },
      { s: ':scope > text:nth-child(6)', fx: 'fx-fade', d: [2.9] }
    ],
    /* 21. Spirale keynésienne : quatre maillons, puis la spirale tourne en continu (« on recommence ») */
    spirale: [
      { s: ':scope > text:nth-child(2)', fx: 'fx-fade', d: [0] },
      { s: ':scope > g:nth-child(3) > rect', fx: 'fx-pop-relay', d: [0.2, 0.9, 1.6, 2.3],
        v: { r: ['3.6s', '4.6s', '5.6s', '6.6s'], cy: ['4s'], bs: ['#102A56', '#102A56', '#102A56', '#C5A059'], bw: [1, 1, 1, 2] } },
      { s: ':scope > g:nth-child(3) > text', fx: 'fx-pop', d: [0.25, 0.3, 0.95, 1.0, 1.05, 1.65, 1.7, 2.35, 2.4, 2.45] },
      { s: ':scope > g:nth-child(4) > line', fx: 'fx-draw', d: [0.55, 1.25, 1.95] },
      { s: ':scope > text:nth-child(5)', fx: 'fx-fade', d: [3.0] }
    ],
    /* 18. Macro : transmission d'une hausse des taux (page « Macroéconomie ») */
    transmission: [
      { s: ':scope > text:nth-child(2)', fx: 'fx-fade', d: [0] },
      { s: ':scope > g:nth-child(3) > rect', fx: 'fx-pop', d: [0.2, 0.9, 1.6, 2.3] },
      { s: ':scope > g:nth-child(3) > text', fx: 'fx-pop', d: [0.25, 0.3, 0.95, 1.0, 1.65, 1.7, 1.75, 2.35, 2.4] },
      { s: ':scope > g:nth-child(4) > line', fx: 'fx-draw', d: [0.55, 1.25, 1.95] },
      { s: ':scope > text:nth-child(5)', fx: 'fx-fade', d: [3.0] }
    ],
    /* 19. Macro : chaîne de causes possible en 2026 (énergie, inflation, taux, dette) */
    chaine: [
      { s: ':scope > text:nth-child(2)', fx: 'fx-fade', d: [0] },
      { s: ':scope > g:nth-child(3) > rect', fx: 'fx-pop', d: [0.2, 0.9, 1.6, 2.3] },
      { s: ':scope > g:nth-child(3) > text', fx: 'fx-pop', d: [0.25, 0.3, 0.95, 1.0, 1.65, 1.7, 2.35, 2.4, 2.45] },
      { s: ':scope > g:nth-child(4) > line', fx: 'fx-draw', d: [0.55, 1.25, 1.95] },
      { s: ':scope > text:nth-child(5)', fx: 'fx-fade', d: [3.0] }
    ],
    /* 15. Grille de lecture géopolitique : quatre questions qui s'enchaînent (page « Géopolitique ») */
    grille: [
      { s: ':scope > g:nth-child(2) > rect', fx: 'fx-pop', d: [0, 0.7, 1.4, 2.1] },
      { s: ':scope > g:nth-child(2) > text', fx: 'fx-pop', d: [0.05, 0.12, 0.75, 0.82, 1.45, 1.52, 2.15, 2.22] },
      { s: ':scope > g:nth-child(3) > line', fx: 'fx-draw', d: [0.45, 1.15, 1.85] }
    ],
    /* 16. Détroit d'Ormuz : le blocage se propage aux marchandises, puis à l'économie */
    ormuz: [
      { s: ':scope > g:nth-child(2) > rect:nth-child(1)', fx: 'fx-pop', d: [0] },
      { s: ':scope > g:nth-child(2) > text:nth-child(2)', fx: 'fx-pop', d: [0.05] },
      { s: ':scope > g:nth-child(3) > line:nth-child(-n+5)', fx: 'fx-draw', d: [0.5, 0.6, 0.7, 0.8, 0.9] },
      { s: ':scope > g:nth-child(2) > rect:nth-child(3), :scope > g:nth-child(2) > rect:nth-child(5), :scope > g:nth-child(2) > rect:nth-child(7), :scope > g:nth-child(2) > rect:nth-child(9), :scope > g:nth-child(2) > rect:nth-child(11)', fx: 'fx-pop', d: [1.2, 1.3, 1.4, 1.5, 1.6] },
      { s: ':scope > g:nth-child(2) > text:nth-child(4), :scope > g:nth-child(2) > text:nth-child(6), :scope > g:nth-child(2) > text:nth-child(8), :scope > g:nth-child(2) > text:nth-child(10), :scope > g:nth-child(2) > text:nth-child(12), :scope > g:nth-child(2) > text:nth-child(13)', fx: 'fx-pop', d: [1.25, 1.35, 1.45, 1.55, 1.65, 1.7] },
      { s: ':scope > g:nth-child(3) > line:nth-child(n+6)', fx: 'fx-draw', d: [2.0, 2.1, 2.2, 2.3, 2.4] },
      { s: ':scope > g:nth-child(2) > rect:nth-child(14)', fx: 'fx-pop', d: [2.8] },
      { s: ':scope > g:nth-child(2) > text:nth-child(15)', fx: 'fx-pop', d: [2.85] }
    ],
    /* 17. Boucle de synthèse : quatre étapes, puis la boucle tourne en continu */
    synthese: [
      { s: ':scope > g:nth-child(2) > rect', fx: 'fx-pop-relay', d: [0, 1.0, 2.0, 3.0],
        v: { r: ['4.6s', '6.4s', '8.2s', '10s'], cy: ['7.2s'], bs: ['#102A56', '#102A56', '#102A56', '#C5A059'], bw: [1, 1, 1, 2],
             bf: ['#102A56', '#FFFFFF'], hf: ['#102A56', '#FFF6DC'] } },
      { s: ':scope > g:nth-child(2) > text', fx: 'fx-pop', d: [0.05, 0.12, 1.05, 1.12, 2.05, 2.12, 3.05, 3.12] },
      { s: ':scope > g:nth-child(3) > line', fx: 'fx-draw', d: [0.5, 1.5, 2.5, 3.5] }
    ],
    /* 11. Prix : une baguette à 1,00 € puis à 1,10 € (page « Économie et cycles ») */
    prix: [
      { s: ':scope > rect:nth-child(1)', fx: 'fx-pop', d: [0] },
      { s: ':scope > text:nth-child(2), :scope > text:nth-child(3), :scope > text:nth-child(4)', fx: 'fx-pop', d: [0.05, 0.25, 0.5] },
      { s: ':scope > path:nth-child(5)', fx: 'fx-draw', d: [1.0] },
      { s: ':scope > path:nth-child(6)', fx: 'fx-pop', d: [1.6] },
      { s: ':scope > rect:nth-child(7)', fx: 'fx-pop', d: [1.8] },
      { s: ':scope > text:nth-child(8), :scope > text:nth-child(9), :scope > text:nth-child(10)', fx: 'fx-pop', d: [1.85, 2.05, 2.5] }
    ],
    /* 12. Circuit économique : les flèches se tracent, puis ménages et entreprises s'allument à tour de rôle */
    circuit: [
      { s: ':scope > rect:nth-child(2), :scope > rect:nth-child(5)', fx: 'fx-pop-relay', d: [0, 0.5],
        v: { r: ['3.6s', '5.6s'], cy: ['4s'], bs: ['#102A56'], bw: [2] } },
      { s: ':scope > text:nth-child(3), :scope > text:nth-child(4), :scope > text:nth-child(6), :scope > text:nth-child(7)', fx: 'fx-pop', d: [0.05, 0.15, 0.55, 0.65] },
      { s: ':scope > g:nth-child(8) > line', fx: 'fx-draw', d: [1.1, 1.9] },
      { s: ':scope > text:nth-child(9)', fx: 'fx-fade', d: [1.4] },
      { s: ':scope > text:nth-child(10)', fx: 'fx-fade', d: [2.2] },
      { s: ':scope > rect:nth-child(11), :scope > text:nth-child(12)', fx: 'fx-pop', d: [2.9, 2.95] },
      { s: ':scope > rect:nth-child(13), :scope > text:nth-child(14)', fx: 'fx-pop', d: [3.2, 3.25] }
    ],
    /* 13. Cycle économique : la courbe se trace, les quatre phases s'allument au passage */
    cycle: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > path:nth-child(2)', fx: 'fx-trace', d: [0.3], v: { du: ['3s'] } },
      { s: ':scope > g:nth-child(3) > circle', fx: 'fx-pop', d: [1.3, 1.7, 2.1, 2.6] },
      { s: ':scope > g:nth-child(3) > text', fx: 'fx-pop', d: [1.35, 1.75, 2.15, 2.65] },
      { s: ':scope > g:nth-child(4) > text', fx: 'fx-fade', d: [1.4, 1.5, 1.8, 1.9, 2.2, 2.3, 2.7, 2.8] }
    ],
    /* 14. Taux bas / taux hauts : le premier panneau, puis le second */
    taux: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > rect:nth-child(2)', fx: 'fx-pop', d: [0.3] },
      { s: ':scope > g:nth-child(4) > text:nth-child(-n+5)', fx: 'fx-pop', d: [0.4, 0.8, 1.1, 1.4, 1.7] },
      { s: ':scope > rect:nth-child(3)', fx: 'fx-pop', d: [2.4] },
      { s: ':scope > g:nth-child(4) > text:nth-child(n+6)', fx: 'fx-pop', d: [2.5, 2.9, 3.2, 3.5, 3.8] }
    ],
    /* 10. Gresham / Thiers : le panneau de gauche se joue d'abord, celui de droite ensuite */
    gresham: [
      { s: ':scope > rect:nth-child(2), :scope > rect:nth-child(18)', fx: 'fx-fade', d: [0, 3.2] },
      { s: ':scope > text:nth-child(3), :scope > text:nth-child(4), :scope > text:nth-child(19), :scope > text:nth-child(20)', fx: 'fx-fade', d: [0.1, 0.15, 3.3, 3.35] },
      { s: ':scope > rect:nth-child(5), :scope > rect:nth-child(7), :scope > rect:nth-child(21), :scope > rect:nth-child(23)', fx: 'fx-pop', d: [0.3, 0.6, 3.5, 3.8] },
      { s: ':scope > text:nth-child(6), :scope > text:nth-child(8), :scope > text:nth-child(22), :scope > text:nth-child(24)', fx: 'fx-pop', d: [0.35, 0.65, 3.55, 3.85] },
      { s: ':scope > line', fx: 'fx-draw', d: [0.9, 1.2, 4.1, 4.4] },
      { s: ':scope > rect:nth-child(11), :scope > rect:nth-child(14), :scope > rect:nth-child(27), :scope > rect:nth-child(30)', fx: 'fx-pop', d: [1.5, 1.8, 4.7, 5.0] },
      { s: ':scope > text:nth-child(12), :scope > text:nth-child(13), :scope > text:nth-child(15), :scope > text:nth-child(16), :scope > text:nth-child(28), :scope > text:nth-child(29), :scope > text:nth-child(31), :scope > text:nth-child(32)', fx: 'fx-pop', d: [1.55, 1.6, 1.85, 1.9, 4.75, 4.8, 5.05, 5.1] },
      { s: ':scope > text:nth-child(17), :scope > text:nth-child(33)', fx: 'fx-fade', d: [2.3, 5.5] }
    ],
    /* 9. Vitesse de la monnaie (bloc HTML de barres) : sommet, creux, dernier point */
    vitesse: [
      { s: ':scope > .vb > span', fx: 'fx-fade', d: [0, 0.35, 0.7] },
      { s: ':scope > .vb > .track > span', fx: 'fx-grow', d: [0.15, 0.5, 0.85], v: { du: ['1.1s'] } },
      { s: ':scope > .vb > b', fx: 'fx-fade', d: [1.2, 1.55, 1.9] }
    ],
    /* 6. M1 / M2 / M3 : les barres s'emboîtent, de M1 à M3 (page « Liquidité et marchés ») */
    agregats: [
      { s: ':scope > text:nth-child(1)', fx: 'fx-fade', d: [0] },
      { s: ':scope > text:nth-child(2), :scope > text:nth-child(5), :scope > text:nth-child(9)', fx: 'fx-fade', d: [0.2, 1.1, 2.3] },
      { s: ':scope > rect:nth-child(3)', fx: 'fx-grow', d: [0.3], v: { du: ['0.7s'] } },
      { s: ':scope > rect:nth-child(6), :scope > rect:nth-child(10)', fx: 'fx-fade', d: [1.2, 2.4] },
      { s: ':scope > rect:nth-child(7)', fx: 'fx-grow', d: [1.5], v: { du: ['0.7s'] } },
      { s: ':scope > rect:nth-child(11)', fx: 'fx-fade', d: [2.6] },
      { s: ':scope > rect:nth-child(12)', fx: 'fx-grow', d: [3.0], v: { du: ['0.6s'] } },
      { s: ':scope > text:nth-child(4), :scope > text:nth-child(8), :scope > text:nth-child(13)', fx: 'fx-fade', d: [1.0, 2.3, 3.7] },
      { s: ':scope > text:nth-child(14), :scope > text:nth-child(15), :scope > text:nth-child(16)', fx: 'fx-fade', d: [2.2, 2.9, 3.5] },
      { s: ':scope > rect:nth-child(n+17), :scope > text:nth-child(n+17)', fx: 'fx-fade', d: [4.0, 4.05, 4.2, 4.25, 4.4, 4.45] }
    ],
    /* 7. Corrélations : temps calme (courbes opposées), puis panique (elles baissent ensemble) */
    correlations: [
      { s: ':scope > rect:nth-child(1), :scope > rect:nth-child(6)', fx: 'fx-fade', d: [0, 2.4] },
      { s: ':scope > polyline', fx: 'fx-trace', d: [0.3, 0.45, 2.7, 2.85], v: { du: ['1.6s'] } },
      { s: ':scope > text:nth-child(4), :scope > text:nth-child(9)', fx: 'fx-fade', d: [0.1, 2.5] },
      { s: ':scope > text:nth-child(5), :scope > text:nth-child(10)', fx: 'fx-fade', d: [2.0, 4.5] },
      { s: ':scope > rect:nth-child(n+11), :scope > text:nth-child(12), :scope > text:nth-child(14)', fx: 'fx-fade', d: [0.2, 0.25, 0.3, 0.35] },
      { s: ':scope > text:nth-child(15)', fx: 'fx-fade', d: [4.8] }
    ],
    /* 8. Cercle vicieux des appels de marge : quatre étapes, puis la boucle tourne en continu */
    marge: [
      { s: ':scope > rect', fx: 'fx-pop-relay', d: [0, 1.0, 2.0, 3.0],
        v: { r: ['4.6s', '6.4s', '8.2s', '10s'], cy: ['7.2s'], bs: ['#D9DEE5'], bw: [1], bf: ['#F4F6F9'] } },
      { s: ':scope > text:nth-child(-n+13)', fx: 'fx-pop', d: [0.05, 0.12, 1.05, 1.12, 2.05, 2.12, 3.05, 3.12] },
      { s: ':scope > line', fx: 'fx-draw', d: [0.5, 1.5, 2.5, 3.5] },
      { s: ':scope > text:last-child', fx: 'fx-fade', d: [4.2] }
    ],
    /* 5. Effet de réseau : les trois boîtes apparaissent, puis la boucle tourne en continu */
    reseau: [
      { s: ':scope > text:nth-child(2)', fx: 'fx-fade', d: [0] },
      { s: G + '3) > rect', fx: 'fx-pop-relay', d: [0.3, 1.1, 1.9],
        v: { r: ['2.6s', '4.6s', '6.6s'], bs: ['#102A56', '#102A56', '#C5A059'], bw: [1, 1, 2] } },
      { s: G + '3) > text', fx: 'fx-pop', d: [0.4, 0.46, 1.2, 1.26, 2.0, 2.06] },
      { s: G + '4) > line', fx: 'fx-slide', d: [0.8, 1.6] },
      { s: ':scope > text:last-child', fx: 'fx-fade', d: [2.7] }
    ]
  };

  var LOOPS = { reseau: 1, marge: 1, circuit: 1, synthese: 1, spirale: 1 };   /* figures qui tournent en continu : en pause hors écran */

  function prepare(svg, plan) {
    var base = parseFloat(svg.getAttribute('data-delay')) || 0;   /* décalage propre à la figure (s) */
    plan.forEach(function (e) {
      svg.querySelectorAll(e.s).forEach(function (el, i) {
        if (e.fx === 'fx-draw' || e.fx === 'fx-trace') {          /* longueur réelle du tracé (path, line, polyline) */
          var len = 0;
          try { len = el.getTotalLength(); } catch (err) {}
          el.style.setProperty('--len', String(len ? Math.ceil(len * 100) / 100 : 1));
        }
        el.classList.add('fx', e.fx);
        var dly = Array.isArray(e.d)
          ? (e.d[i] !== undefined ? e.d[i] : e.d[e.d.length - 1])    /* liste de délais */
          : e.d.from + i * e.d.step;                                  /* suite régulière : { from, step } */
        el.style.setProperty('--d', (base + dly) + 's');
        var op = el.getAttribute('opacity');                          /* garde la transparence d'origine */
        if (op !== null && op !== '') el.style.setProperty('--o', op);
        if (e.v) Object.keys(e.v).forEach(function (k) {
          var a = e.v[k];
          el.style.setProperty('--' + k, a[i] !== undefined ? a[i] : a[a.length - 1]);
        });
      });
    });
    svg.classList.add('anim-ready');
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var svg = en.target;
      if (en.isIntersecting) {
        svg.classList.add('anim-play');
        svg.classList.remove('anim-off');
        if (!LOOPS[svg.dataset.anim]) io.unobserve(svg);        /* une seule fois, sauf les boucles */
      } else if (LOOPS[svg.dataset.anim]) {
        svg.classList.add('anim-off');                          /* boucle en pause hors écran */
      }
    });
  }, { threshold: 0.4 });

  figs.forEach(function (svg) {
    var plan = PLANS[svg.dataset.anim];
    if (!plan) return;
    prepare(svg, plan);
    io.observe(svg);
  });
})();
