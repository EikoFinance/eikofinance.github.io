/* EIKO FINANCE - Animation des figures SVG (voir css/animations-figures.css)
   Chaque figure déclare data-anim="nom" ; le plan ci-dessous dit quoi animer, comment et quand.
   Une entrée = { s: sélecteur, fx: effet, d: délais (s) élément par élément, v: variables CSS optionnelles }. */
(function () {
  'use strict';
  var figs = document.querySelectorAll('svg.anim-fig');
  if (!figs.length) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  var G = ':scope > g:nth-child(';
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

  function prepare(svg, plan) {
    plan.forEach(function (e) {
      svg.querySelectorAll(e.s).forEach(function (el, i) {
        if (e.fx === 'fx-draw') el.setAttribute('pathLength', '1');
        el.classList.add('fx', e.fx);
        el.style.setProperty('--d', (e.d[i] !== undefined ? e.d[i] : e.d[e.d.length - 1]) + 's');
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
        if (svg.dataset.anim !== 'reseau') io.unobserve(svg);   /* une seule fois, sauf la boucle */
      } else if (svg.dataset.anim === 'reseau') {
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
