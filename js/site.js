/* =========================================================
   EIKO FINANCE - ARBORESCENCE DU SITE (source unique)
   Cinq chemins : Comprendre, Investir, Trading, Planifier, Optimiser.
   Le menu, l'arbre de l'accueil et le jeu lisent cet objet :
   pour ajouter une leçon, on l'ajoute ici, dans le bon chemin.
   ========================================================= */
(function () {
  var SITE = {
    branches: [
      {
        id: 'comprendre',
        title: 'Comprendre',
        tagline: "L'argent, l'économie et le monde",
        items: [
          { title: "L'histoire de la monnaie", file: 'monnaie.html',
            desc: "Du troc aux monnaies d'aujourd'hui : étalon-or, Bretton Woods, économie de la dette, QE et QT." },
          { title: 'Les idées clés pour comprendre la monnaie', file: 'idees-monnaie.html', maj: 'décembre 2026',
            desc: "Point focal, effet de réseau, lois de Gresham et de Thiers, effet Cantillon, dilemme de Triffin : pourquoi une monnaie naît, tient et devient mondiale." },
          { title: 'Liquidité et marchés', file: 'liquidite-marches.html',
            desc: "M1, M2, M3, quête de rendement, appels de marge : pourquoi même les actifs « opposés » peuvent baisser ensemble." },
          { title: 'La vitesse de circulation de la monnaie', file: 'vitesse-monnaie.html',
            desc: "L'équation des échanges, les théories de Fisher, Keynes et Friedman, ce que les données ont vérifié, et le test de 2020-2022." },
          { title: "L'économie et les cycles", file: 'economie-cycles.html',
            desc: 'Un parcours en quatre étapes de 5 minutes, du quotidien aux grands mécanismes.' },
          { title: 'Géopolitique & rapports de force', file: 'geopolitique.html', maj: 'novembre 2026', sources: [
              { title: 'Al Jazeera : trafic pétrolier dans le détroit d\'Ormuz et prix du Brent (24 novembre 2026)', url: 'https://www.aljazeera.com/news/2026/11/24/hormuz-oil-traffic-is-down-40-percent-are-irans-tanker-attacks-working' },
              { title: 'NBC News : suivi du trafic dans le détroit d\'Ormuz', url: 'https://www.nbcnews.com/data-graphics/strait-of-hormuz-ports-traffic-trump-us-iran-war-rcna331507' },
              { title: 'Axios : prix du pétrole, du gaz, des plastiques et des engrais (mars 2026)', url: 'https://www.axios.com/2026/03/09/oil-prices-iran-war-strait-hormuz' },
              { title: 'AIE : libération record de 400 millions de barils (11 mars 2026)', url: 'https://www.iea.org/news/iea-member-countries-to-carry-out-largest-ever-oil-stock-release-amid-market-disruptions-from-middle-east-conflict' },
              { title: 'AIE : World Energy Outlook 2026', url: 'https://www.iea.org/files/1027b259-ce5a-4f0d-8d03-3ba0338eaa18/WorldEnergyOutlook2026.pdf' },
              { title: 'AIE : suivi des mesures prises face à la crise énergétique de 2026', url: 'https://www.iea.org/data-and-statistics/data-tools/2026-energy-crisis-policy-response-tracker' },
              { title: 'CNBC : le directeur de l\'AIE face à la crise énergétique (avril 2026)', url: 'https://www.cnbc.com/2026/04/23/oil-markets-prices-fuel-shortages-iran-war-iea-chief.html' },
              { title: 'S&P Global : la guerre en Ukraine, les sanctions et le plafonnement du prix du pétrole russe', url: 'https://www.spglobal.com/energy/en/news-research/special-reports/crude-oil/energy-security-sentinel/ukraine-war' },
              { title: 'Commission européenne : sortie du gaz et du pétrole russes (REPowerEU)', url: 'https://energy.ec.europa.eu/news/eu-takes-next-step-towards-energy-independence-russia-2026-02-02_en' },
              { title: 'Al Jazeera : sanctions américaines assouplies et achats européens de gaz russe (17 octobre 2026)', url: 'https://www.aljazeera.com/news/2026/10/17/trump-eases-russia-oil-sanctions-but-is-europe-still-buying-moscows-gas' },
              { title: 'Tax Foundation : suivi des droits de douane américains', url: 'https://taxfoundation.org/research/all/federal/trump-tariffs-trade-war/' },
              { title: 'Brookings : la décision de la Cour suprême sur les droits de douane', url: 'https://www.brookings.edu/articles/brookings-experts-on-the-supreme-courts-tariff-decision/' },
              { title: 'ING, via IndexBox : le mur tarifaire américain malgré la décision de la Cour suprême', url: 'https://www.indexbox.io/blog/us-tariff-wall-set-to-expand-despite-supreme-court-ruling/' },
              { title: 'China Briefing : chronologie des relations États-Unis – Chine', url: 'https://www.china-briefing.com/news/us-china-relations-in-the-trump-2-0-implications/' },
              { title: 'Quartz : la Chine prolonge la trêve commerciale jusqu\'en janvier', url: 'https://qz.com/china-extends-trade-truce-january-tariffs-110926' },
              { title: 'Reuters, via Business Standard : la Chine autorise des livraisons limitées de puces H200 (août 2026)', url: 'https://www.business-standard.com/world-news/china-allows-limited-nvidia-h200-shipments-why-is-beijing-easing-curbs-126081900438_1.html' },
              { title: 'AP : les ventes de puces d\'IA de Nvidia en Chine au point mort (juin 2026)', url: 'https://www.wral.com/news/ap/1ae62-nvidias-ai-chip-sales-in-china-stall-as-local-chipmakers-like-huawei-take-the-lead/' },
              { title: 'Lowy Institute : la Chine, les États-Unis et la course à l\'IA', url: 'https://www.lowyinstitute.org/publications/asia-power-snapshot-china-the-united-states-and-the-race-for-ai-dominance' },
              { title: 'BCG : comment les États-Unis et la Chine divisent le monde de l\'IA', url: 'https://www.bcg.com/publications/2026/us-and-china-ai-strategy-causing-global-ai-divide' },
              { title: 'RBC Wealth Management : la course à l\'IA entre la Chine et les États-Unis', url: 'https://www.rbcwealthmanagement.com/en-ca/insights/the-china-us-ai-race-who-is-leading' },
              { title: 'The Wire China : le bilan de la course à l\'IA un an après DeepSeek', url: 'https://www.thewirechina.com/2026/03/22/scoring-the-ai-race-a-year-after-the-deepseek-shock/' },
              { title: 'Reuters, via Business Standard : prolongation de la suspension des contrôles sur les terres rares (9 novembre 2026)', url: 'https://www.business-standard.com/world-news/china-extends-suspension-of-new-rare-earth-controls-until-january-10-126110900599_1.html' },
              { title: 'Columbia, Center on Global Energy Policy : dépendance américaine aux terres rares chinoises', url: 'https://www.energypolicy.columbia.edu/chinese-customs-data-reveal-deeper-us-dependence-on-chinese-rare-earths/' },
              { title: 'Al Jazeera : Project Vault et le sommet sur les minerais critiques (février 2026)', url: 'https://www.aljazeera.com/economy/2026/2/4/trumps-critical-minerals-meet-whos-attending-whats-at-stake' },
              { title: 'Council on Foreign Relations : « The Stockpile Gap »', url: 'https://www.cfr.org/articles/the-stockpile-gap-how-america-can-secure-the-strategic-materials-it-needs-to-win' },
              { title: 'Euronews : Bruxelles durcit les règles pour les services de cloud américains (juin 2026)', url: 'https://fr.euronews.com/2026/06/25/souverainete-numerique-bruxelles-durcit-les-regles-pour-les-services-de-cloud-americains' },
              { title: 'Banque des Territoires : souveraineté numérique, un paquet aux contraintes limitées', url: 'https://www.banquedesterritoires.fr/souverainete-numerique-bruxelles-renacle-imposer-des-contraintes-trop-fortes' },
              { title: 'Gulf International Forum : la guerre des drones ukrainienne et la défense du Golfe', url: 'https://gulfif.org/ukraines-drone-war-is-reshaping-gulf-defense/' },
              { title: 'National Defense Magazine : les intercepteurs ukrainiens à bas coût (avril 2026)', url: 'https://www.nationaldefensemagazine.org/articles/2026/4/15/ukraine-flips-cost-imbalance-script-with-lowcost-interceptors' },
              { title: 'Britannica : la guerre des drones', url: 'https://www.britannica.com/technology/drone-warfare' },
              { title: 'FMI : composition des réserves de change officielles (COFER)', url: 'https://data.imf.org/en/news/imf-data-brief-july%201' },
              { title: 'Council on Foreign Relations : « De-reservification, not de-dollarization »', url: 'https://www.cfr.org/articles/de-reservification-not-de-dollarization' },
              { title: 'NPR : sommet des BRICS à New Delhi (septembre 2026)', url: 'https://npr.org/2026/09/12/g-s1-143054/brics-leaders-meet-in-india' },
              { title: 'Al Jazeera : « BRICS Pay » peut-il concurrencer SWIFT ?', url: 'https://www.aljazeera.com/news/2026/9/16/what-is-brics-pay-and-can-it-rival-the-wests-swift-payments-system' }
            ],
            desc: 'Une grille de lecture pour relier énergie (Ukraine, Ormuz), droits de douane, puces et course à l\'IA, métaux critiques et réserves, souveraineté, drones, dédollarisation et BRICS.' },
          { title: 'La macroéconomie', file: 'macro.html', maj: 'novembre 2026', sources: [
              { title: 'Insee : le PIB recule légèrement au troisième trimestre 2026 (30 octobre 2026)', url: 'https://insee.fr/fr/statistiques/9111036' },
              { title: 'Boursorama : la BCE laisse ses taux inchangés (29 octobre 2026)', url: 'https://www.boursorama.com/bourse/actualites-amp/la-bce-laisse-ses-taux-inchanges-l-inflation-pourrait-peser-sur-la-croissance-9ff96a59ee53fb73018e56ccc8595e20' },
              { title: 'OFCE : coût pour les finances publiques de l\'écart de taux entre la France et l\'Allemagne (5 novembre 2026)', url: 'https://www.ofce.fr/blog2024/fr/2026/20261105_RS/' },
              { title: 'Banque de France : taux de change, parités quotidiennes (18 novembre 2026)', url: 'https://www.banque-france.fr/fr/statistiques/taux-et-cours/taux-de-change-parites-quotidiennes-2026-11-18' },
              { title: 'Test-Achats : la baisse de l\'euro face au dollar (12 novembre 2026)', url: 'https://www.test-achats.be/invest/investir/marches-et-devises/articles/euro-dollar-baisse-taux-interet' },
              { title: 'BEA : transactions internationales et position extérieure des États-Unis, 2e trimestre 2026', url: 'https://bea.gov/news/2026/us-international-transactions-and-investment-position-2nd-quarter-2026' },
              { title: 'Brookings : le retour des déséquilibres mondiaux, le cas américain', url: 'https://www.brookings.edu/articles/the-return-of-global-imbalances-the-us-case/' },
              { title: 'Réserve fédérale : flux financiers américains et déséquilibres mondiaux (9 octobre 2026)', url: 'https://www.federalreserve.gov/econres/notes/feds-notes/beyond-the-current-account-u-s-financial-flows-and-global-imbalances-20261009.html' },
              { title: 'PIIE : déséquilibres américains et chinois, causes et perspectives', url: 'https://www.piie.com/sites/default/files/2026-04/2026-04-16-gagnon-ppt.pdf' }
            ],
            desc: "PIB et croissance, inflation, taux de change et balance commerciale, parité de pouvoir d'achat, dette publique, dette ou productivité : le tableau de bord d'un pays." },
          { title: 'Les courants de pensée économique', file: 'courants.html',
            desc: 'Capitalisme, socialisme, Smith, Marx, Keynes, Friedman, Hayek, Schumpeter : pourquoi les experts divergent.' },
          { title: "Les biais de l'investisseur", file: 'biais-investisseur.html',
            desc: "Aversion à la perte, excès de confiance, effet de troupeau : pourquoi on se trompe, et comment s'en protéger." }
        ]
      },
      {
        id: 'investir',
        title: 'Investir',
        tagline: 'Actions, immobilier, crypto et autres actifs',
        items: [
          { title: "L'histoire des marchés", file: 'histoire-marches.html',
            desc: "De l'OTC médiéval aux marchés électroniques : mille ans de Bourse, de bulles et de krachs." },
          { title: 'Actions', file: 'actions.html',
            desc: "Posséder un morceau d'entreprise." },
          { title: 'Obligations', file: 'obligations.html',
            desc: 'Prêter de l\'argent, contre intérêts.' },
          { title: 'ETF', file: 'etf.html',
            desc: 'Un panier diversifié en un seul achat.' },
          { title: 'Or & argent', file: 'or-argent.html',
            desc: 'Des valeurs refuges, sans revenu.' },
          { title: 'Matières premières', file: 'matieres-premieres.html',
            desc: 'Hard et soft commodities : pétrole, métaux, céréales, café, et comment y investir.' },
          { title: 'Valeurs cycliques', file: 'valeurs-cycliques.html',
            desc: 'Ces entreprises qui suivent la conjoncture.' },
          { title: 'Cryptomonnaies', file: 'crypto.html', sources: [
              { title: 'AMF : site officiel de l\'Autorité des marchés financiers', url: 'https://www.amf-france.org' },
              { title: 'impots.gouv.fr : textes et barèmes officiels', url: 'https://www.impots.gouv.fr' }
            ],
            desc: 'Bitcoin, Ethereum, stablecoins : fonctionnement, risques et fiscalité.' },
          { title: "L'immobilier", file: 'immobilier.html',
            desc: "Résidence principale, logement locatif, crédit, rentabilité nette et risques : raisonner en investisseur." },
          { title: 'SCPI', file: 'scpi.html', sources: [
              { title: 'AMF : site officiel de l\'Autorité des marchés financiers', url: 'https://www.amf-france.org' }
            ],
            desc: "L'immobilier en pierre-papier : frais, avantages et limites." },
          { title: 'Vin', file: 'vin.html',
            desc: 'Du primeur à la cave.' },
          { title: 'Montres', file: 'montres.html',
            desc: 'Marché secondaire et authenticité.' },
          { title: 'Art', file: 'art.html',
            desc: 'Un marché opaque.' },
          { title: 'Autos de collection', file: 'autos-collection.html',
            desc: 'Passion et coûts.' },
          { title: 'Private equity', file: 'private-equity.html',
            desc: 'Financer des entreprises non cotées.' }
        ]
      },
      {
        id: 'trading',
        title: 'Trading',
        tagline: 'Lire les marchés, maîtriser le risque',
        items: [
          { title: 'Le trading', file: 'trading.html', sources: [
              { title: 'AMF : site officiel de l\'Autorité des marchés financiers', url: 'https://www.amf-france.org' }
            ],
            desc: 'Day trading, CFD, levier : ce que disent les chiffres et comment limiter les risques.' },
          { title: 'Analyse graphique', file: 'analyse-graphique.html',
            desc: 'Bougies japonaises, théorie de Dow, figures, supports et résistances, gaps, moyennes mobiles, RSI, MACD.' },
          { title: 'Didacticiel Trading View', file: 'didacticiel-tradingview.html', maj: 'novembre 2026', sources: [
              { title: 'TradingView : offres et limites à jour', url: 'https://www.tradingview.com/pricing/' }
            ],
            desc: 'Partie 1, pas à pas : afficher un actif, les bougies, les moyennes mobiles, le RSI, le volume et le MACD sur TradingView.' },
          { title: 'Didacticiel Trading View : aller plus loin', file: 'didacticiel-tradingview-avance.html', maj: 'novembre 2026', sources: [
              { title: 'TradingView : offres et limites à jour', url: 'https://www.tradingview.com/pricing/' },
              { title: 'AMF : site officiel de l\'Autorité des marchés financiers', url: 'https://www.amf-france.org' }
            ],
            desc: 'Partie 2 : liste de surveillance, lignes de support et de tendance, alertes de prix, Fibonacci, bandes de Bollinger et ATR, screener et trading papier.' },
          { title: 'Gérer son risque', file: 'gestion-risque.html', maj: 'novembre 2026',
            sources: [
              { title: 'AMF : site officiel de l\'Autorité des marchés financiers', url: 'https://www.amf-france.org' }
            ],
            desc: "Taille de position, stop-loss, ratio gain/risque, levier et journal de trading : décider combien on peut perdre avant d'entrer." }
        ]
      },
      {
        id: 'planifier',
        title: 'Planifier',
        tagline: 'Construire sa stratégie et décider',
        items: [
          { title: 'Budget et épargne de précaution', file: 'budget-epargne.html',
            desc: "Établir son budget, rembourser les dettes chères, constituer une réserve avant d'investir." },
          { title: 'La pyramide financière', file: 'pyramide-finance.html',
            desc: "La pyramide de Maslow appliquée à l'argent : quatre étages pour savoir par où commencer, et un test pour situer votre prochain pas." },
          { title: 'Les frais', file: 'frais.html',
            desc: "Frais d'entrée, de gestion, de transaction, cachés : les repérer, les comparer et en mesurer l'effet." },
          { title: 'Construire son portefeuille', file: 'portefeuille.html',
            desc: "Diversification, allocation, rééquilibrage, horizon, passif ou actif, en une fois ou progressivement : une méthode." },
          { title: 'Les portefeuilles historiques', file: 'portefeuilles-historiques.html',
            desc: "60/40, Permanent Portfolio de Browne, All Weather de Dalio, Golden Butterfly, trois fonds : composition, logique et limites." },
          { title: "L'antifragilité d'un portefeuille", file: 'antifragilite.html',
            desc: "Fragile, robuste ou antifragile ? Comment un portefeuille réagit aux chocs, et pourquoi garder des munitions compte autant que diversifier." }
        ]
      },
      {
        id: 'optimiser',
        title: 'Optimiser',
        tagline: 'Fiscalité, enveloppes et transmission',
        items: [
          { title: 'Placements et enveloppes fiscales', file: 'fiscalite.html', sources: [
              { title: 'impots.gouv.fr : textes et barèmes officiels', url: 'https://www.impots.gouv.fr' },
              { title: 'service-public.gouv.fr : fiches officielles', url: 'https://www.service-public.gouv.fr' }
            ],
            desc: 'PEA, compte-titres, assurance-vie, PER : où placer, et avec quelle fiscalité.' },
          { title: 'Transmission et dons', file: 'transmission.html', sources: [
              { title: 'impots.gouv.fr : textes et barèmes officiels', url: 'https://www.impots.gouv.fr' },
              { title: 'service-public.gouv.fr : fiches officielles', url: 'https://www.service-public.gouv.fr' }
            ],
            desc: 'Donations et succession : préparer et organiser la transmission.' },
          { title: 'Immobilier : impôts et transmission', file: 'immobilier-fiscalite.html', sources: [
              { title: 'impots.gouv.fr : textes et barèmes officiels', url: 'https://www.impots.gouv.fr' },
              { title: 'service-public.gouv.fr : fiches officielles', url: 'https://www.service-public.gouv.fr' }
            ],
            desc: "Revenus locatifs, plus-value, démembrement, SCI : limiter l'impôt et transmettre un bien locatif." },
          { title: 'Préparer sa retraite', file: 'retraite.html', sources: [
              { title: 'info-retraite.fr : le portail officiel de la retraite', url: 'https://www.info-retraite.fr' },
              { title: 'service-public.gouv.fr : fiches officielles', url: 'https://www.service-public.gouv.fr' }
            ],
            desc: "Système français, estimation de la pension, écart à combler, PER et autres outils : un projet chiffré." },
          { title: 'Études de cas', file: 'etudes.html',
            desc: "Neuf profils d'épargnants comparés : livrets, ETF, stock picking, SCPI, matières premières, crypto, actifs corrélés, objets de collection et multi-devises." }
        ]
      }
    ],
    extras: [
      { title: 'Contact', file: 'contact.html' }
    ],
    /* Boîte à outils : séparée des leçons (menu « Outils », bande sur l'accueil, page outils.html) */
    tools: {
      title: 'Boîte à outils',
      groups: [
        { title: 'Je mesure ma situation', items: [
          { title: 'Suivi de budget', file: 'suivi-budget.html', short: 'Où part ton argent chaque mois', lesson: 'budget-epargne.html',
            desc: "Revenus, logement, charges fixes et variables, reste à vivre : un camembert pour voir où part votre argent." },
          { title: 'Suivi de patrimoine', file: 'suivi-patrimoine.html', maj: 'novembre 2026', short: 'Tout ce que tu possèdes, au même endroit', lesson: 'portefeuille.html',
            desc: "Immobilier, épargne, bourse, métaux, crypto et revenus de staking : un tableau de bord pour suivre sa répartition face à une allocation cible." }
        ] },
        { title: 'Je teste un projet', items: [
          { title: 'Intérêts composés', file: 'interets-composes.html', short: 'Ce que le temps fait à ton épargne',
            desc: 'Voir comment le temps et la régularité font grandir un capital.' },
          { title: 'Simulateur de prêt immobilier', file: 'simulateur-pret-immo.html', maj: 'novembre 2026', short: 'Combien coûte vraiment ton crédit', lesson: 'immobilier.html',
            desc: "Mensualité, coût total du crédit, TAEG, amortissement, effet de la durée et du taux, capacité d'emprunt : tester son projet avant de voir la banque." },
          { title: 'Simulation Monte Carlo', file: 'monte-carlo.html', short: 'Tester des milliers d\'avenirs possibles', lesson: 'portefeuille.html',
            desc: "Le simulateur en ligne et l'application Android qui testent des milliers d'évolutions possibles d'un portefeuille." }
        ] }
      ]
    }
  };
  window.EIKO_SITE = SITE;

  /* ---------- Outils ---------- */
  function h(tag, props, kids) {
    var e = document.createElement(tag);
    for (var k in props || {}) {
      if (k === 'text') e.textContent = props[k];
      else e.setAttribute(k, props[k]);
    }
    (kids || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }
  function link(file, title, isActive) {
    return h('a', isActive ? { href: file, text: title, class: 'active' } : { href: file, text: title });
  }

  function injectStyles() {
    if (document.getElementById('eiko-extra-style')) return;
    document.head.appendChild(h('style', { id: 'eiko-extra-style', text:
      '.avertissement{background:#f6f1e4;border-left:5px solid #c9a24b;border-radius:6px;padding:.8rem 1rem;margin:2rem 0 1rem;font-size:.92rem;line-height:1.6;color:#1c2433}' +
      '.avertissement p{margin:0}.avertissement strong{color:#0b1f3a}.avertissement a{color:#13305a;font-weight:600}' +
      '.avertissement .avertissement-meta{margin-top:.4rem;font-size:.85rem;color:#4a5568}' +
      '.maj-page{margin:2rem 0 1rem;font-size:.85rem;color:var(--text-muted,#4B5563)}' +
      '.sources{margin-top:2rem}.sources ul{line-height:1.8}' +
      '.eiko-table-btn{display:none;align-items:center;gap:.4rem;margin:0 0 .5rem;padding:.4rem .8rem;border:1px solid var(--gold-accent,#C5A059);border-radius:6px;background:#fff;color:var(--primary-blue,#102A56);font:600 .85rem var(--font-body,inherit);cursor:pointer}' +
      '.eiko-table-btn:hover{background:var(--primary-blue,#102A56);color:#fff}' +
      '@media (max-width:820px) and (orientation:portrait){.eiko-table-btn{display:inline-flex}}' +
      'html.eiko-land-open,html.eiko-land-open body{overflow:hidden}' +
      '.eiko-land{position:fixed;inset:0;z-index:10000;background:#fff;overflow:hidden}' +
      '.eiko-land-box{position:absolute;top:0;left:0;width:100vh;height:100vw;transform-origin:0 0;transform:rotate(90deg) translateY(-100%);display:flex;flex-direction:column;background:#fff}' +
      '@supports (width:100dvh){.eiko-land-box{width:100dvh;height:100dvw}}' +
      '@media (orientation:landscape){.eiko-land-box{width:100%;height:100%;transform:none}.eiko-land-hint{display:none}}' +
      '.eiko-land-bar{display:flex;align-items:center;justify-content:space-between;gap:.8rem;padding:.5rem .8rem;background:var(--primary-blue,#102A56);color:#fff;font-size:.85rem}' +
      '.eiko-land-close{border:1px solid var(--gold-accent,#C5A059);background:transparent;color:#fff;border-radius:6px;padding:.35rem .7rem;font:600 .85rem var(--font-body,inherit);cursor:pointer;white-space:nowrap}' +
      '.eiko-land-scroll{flex:1;overflow:auto;padding:.8rem;-webkit-overflow-scrolling:touch}' +
      '.eiko-land table{border-collapse:collapse;width:100%}' +
      '.eiko-land th,.eiko-land td{border:1px solid #d9dee5;padding:.55rem .7rem;text-align:left;vertical-align:top}' +
      '.eiko-land thead th{background:var(--primary-blue,#102A56);color:#fff}.eiko-land tbody th{background:var(--bg-subtle,#F4F6F9);color:var(--primary-blue,#102A56)}' +
      '.outils-band{background:var(--bg-subtle,#F4F6F9);padding:2.5rem 5%}' +
      '.outils-band h2{font-family:var(--font-title);color:var(--primary-blue);font-size:1.5rem;margin:0 0 .4rem}' +
      '.outils-intro{color:var(--text-muted);margin:0 0 .5rem}' +
      '.outils-groupe{font-family:var(--font-body);font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--text-muted);margin:1.4rem 0 .7rem}' +
      '.outils-grille{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.2rem}' +
      '.outil-card h3 a{color:inherit;text-decoration:none}.outil-card h3 a:hover{color:var(--gold-accent)}' +
      '.outil-lecon{margin-top:.6rem;font-size:.85rem;color:var(--text-muted)}.outil-lecon a{color:var(--primary-blue);font-weight:600}' +
      '.outils-tous{display:inline-block;margin-top:1.4rem;color:var(--primary-blue);font-weight:700;text-decoration:none}.outils-tous:hover{color:var(--gold-accent)}' }));
  }

  var page = location.pathname.split('/').pop() || 'index.html';
  var isHome = page === 'index.html';
  var current = SITE.branches.filter(function (b) {
    return b.items.some(function (i) { return i.file === page; });
  })[0];
  var item = null, inTools = false;
  SITE.branches.forEach(function (b) {
    b.items.forEach(function (i) { if (i.file === page) item = i; });
  });
  SITE.tools.groups.forEach(function (g) {
    g.items.forEach(function (i) { if (i.file === page) { item = i; inTools = true; } });
  });
  var isOutils = inTools || page === 'outils.html';
  function findLesson(file) {
    var r = null;
    SITE.branches.forEach(function (b) { b.items.forEach(function (i) { if (i.file === file) r = i; }); });
    return r;
  }

  /* ---------- Menu ---------- */
  function buildNav() {
    var nav = document.querySelector('header nav');
    if (!nav) return;
    var ul = h('ul');

    function subItem(text, href, active, list) {
      var li = h('li', { class: 'has-sub' });
      li.appendChild(h('a', Object.assign({ href: href, text: text }, active ? { class: 'active' } : {})));
      var btn = h('button', {
        type: 'button', class: 'sub-toggle', text: '▾',
        'aria-expanded': 'false', 'aria-label': 'Afficher : ' + text
      });
      btn.addEventListener('click', function () {
        var open = li.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      var sub = h('ul', { class: 'sub' });
      list.forEach(function (it) {
        sub.appendChild(h('li', {}, [link(it.file, it.title, it.file === page)]));
      });
      li.appendChild(btn);
      li.appendChild(sub);
      return li;
    }
    /* Sur l'accueil, l'arbre remplace le menu : seul le contact reste en haut.
       Les outils sont le sixième bloc de l'arbre (index.html#outils), pas une entrée du menu. */
    if (!isHome) {
      SITE.branches.forEach(function (b) {
        ul.appendChild(subItem(b.title, 'index.html#' + b.id, current === b, b.items));
      });
    }
    SITE.extras.forEach(function (x) {
      ul.appendChild(h('li', {}, [link(x.file, x.title, x.file === page)]));
    });
    nav.replaceChildren(ul);

    /* Le logo ramène à l'accueil */
    var logo = document.querySelector('header .logo-container');
    if (logo && !isHome) {
      logo.setAttribute('role', 'link');
      logo.setAttribute('tabindex', '0');
      logo.setAttribute('aria-label', "Retour à l'accueil");
      logo.addEventListener('click', function () { location.href = 'index.html'; });
      logo.addEventListener('keydown', function (e) { if (e.key === 'Enter') location.href = 'index.html'; });
    }
  }

  /* Nombre de colonnes selon le nombre de blocs : 8 blocs = deux lignes de quatre */
  function colsFor(n) {
    if (n <= 4) return Math.max(n, 1);
    if (n % 4 === 0) return 4;
    if (n % 3 === 0 || n === 5) return 3;
    return 4;
  }

  /* Les outils forment un sixième bloc de l'arbre : un clic ouvre les cinq outils */
  function treeBranches() {
    var list = [];
    SITE.tools.groups.forEach(function (g) {
      g.items.forEach(function (t) { list.push({ title: t.title, file: t.file, desc: t.short }); });
    });
    return SITE.branches.concat([{ id: 'outils', title: 'Outils', tagline: 'Mesurer, simuler, tester', items: list }]);
  }

  /* ---------- Animations de l'arbre : évaporation en particules, recentrage, bouton retour ---------- */
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* Repli sans WebGL : même effet dessiné par le processeur (plus lourd, donc moins de particules). */
  /* Les blocs écartés se dissolvent en fines particules rondes, dessinées sur un canvas.
     Réglages : STEP (finesse de la grille : plus petit = plus de particules), MAX (plafond de particules),
     RADIUS (taille de départ, en part de STEP), et « d » / « dur » (départ en vague, durée de vie).
     Pour rester fluide : le canvas ne couvre que la zone utile, les particules mortes sont retirées,
     et si l'écran peine, le nombre de particules est réduit automatiquement en cours d'animation. */
  function evaporate2d(els) {
    if (REDUCED || !els.length || !document.body.animate) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var W = window.innerWidth, H = window.innerHeight;
    var rects = els.map(function (el) {
      var r = el.getBoundingClientRect();
      r.rim = el.classList.contains('leaf') ? [201, 122, 68] : [197, 160, 89]; /* cuivre (sous-blocs) ou or (six blocs) */
      return r;
    }).filter(function (r) { return r.width > 0 && r.bottom > 0 && r.top < H; });
    if (!rects.length) return;

    /* Zone utile : les blocs, plus la hauteur sur laquelle les particules s'envolent */
    var bx = Math.max(0, Math.min.apply(null, rects.map(function (r) { return r.left; })) - 50);
    var by = Math.max(0, Math.min.apply(null, rects.map(function (r) { return r.top; })) - 450);
    var bx1 = Math.min(W, Math.max.apply(null, rects.map(function (r) { return r.right; })) + 50);
    var by1 = Math.min(H, Math.max.apply(null, rects.map(function (r) { return r.bottom; })) + 30);
    var bw = bx1 - bx, bh = by1 - by;
    if (bw <= 0 || bh <= 0) return;

    var cv = document.createElement('canvas');
    cv.className = 'evap-canvas';
    cv.width = Math.round(bw * dpr);
    cv.height = Math.round(bh * dpr);
    cv.style.inset = 'auto';
    cv.style.left = bx + 'px';
    cv.style.top = by + 'px';
    cv.style.width = bw + 'px';
    cv.style.height = bh + 'px';
    var ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, -bx * dpr, -by * dpr);

    var MAX = 12000;
    var area = rects.reduce(function (s, r) { return s + r.width * r.height; }, 0);
    var STEP = Math.max(W < 760 ? 4 : 3.5, Math.sqrt(area / MAX));
    var RADIUS = 0.85;

    /* Une pastille ronde pré-dessinée par teinte : bien plus rapide que de tracer chaque cercle */
    var sprites = {};
    function sprite(c) {
      var key = Math.round(c[0] / 5) + ',' + Math.round(c[1] / 5) + ',' + Math.round(c[2] / 5);
      if (!sprites[key]) {
        var s = document.createElement('canvas');
        s.width = s.height = 24;
        var g = s.getContext('2d');
        g.fillStyle = 'rgb(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ')';
        g.beginPath();
        g.arc(12, 12, 11.5, 0, Math.PI * 2);
        g.fill();
        sprites[key] = s;
      }
      return sprites[key];
    }

    var parts = [];
    rects.forEach(function (r) {
      for (var y = r.top; y < r.bottom; y += STEP) {
        for (var x = r.left; x < r.right; x += STEP) {
          var u = (x - r.left) / r.width, v = (y - r.top) / r.height;
          var k = Math.min(1, Math.max(0, 0.45 * u + 0.55 * v + (Math.random() - 0.5) * 0.25));
          var c = (y - r.top < 4) ? r.rim                                 /* liseré du haut */
                                  : [228 - 37 * k, 232 - 34 * k, 237 - 29 * k]; /* dégradé gris du bloc */
          parts.push({
            x: x + STEP / 2 + (Math.random() - 0.5) * STEP * 0.6,
            y: y + STEP / 2 + (Math.random() - 0.5) * STEP * 0.6,
            img: sprite(c),
            r: STEP * RADIUS * (0.7 + Math.random() * 0.6),
            vx: (Math.random() - 0.35) * 0.035,
            vy: -(0.035 + Math.random() * 0.10),
            ph: Math.random() * 6.28,
            d: u * 260 + Math.random() * 170,      /* départ en vague, de gauche à droite */
            dur: 800 + Math.random() * 700
          });
        }
      }
    });
    document.body.appendChild(cv);

    var t0 = performance.now(), last = t0, slow = 0, n = 0;
    (function frame(now) {
      var t = now - t0, alive = false, dt = now - last;
      last = now;
      n++;
      /* Écran qui peine (images trop longues) : on retire une particule sur deux et on grossit les autres */
      if (n > 3 && dt > 26) {
        if (++slow >= 3 && parts.length > 1500) {
          parts = parts.filter(function (p, i) { return i % 2 === 0; });
          parts.forEach(function (p) { p.r *= 1.3; });
          slow = 0;
        }
      } else slow = 0;
      /* Les particules éteintes sont retirées de temps en temps */
      if (n % 12 === 0) parts = parts.filter(function (p) { return t - p.d < p.dur; });

      ctx.clearRect(bx, by, bw, bh);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i], e = t - p.d, x = p.x, y = p.y, r = p.r, a = 1;
        if (e > 0) {
          if (e >= p.dur) continue;
          var q = e / p.dur;
          x += p.vx * e + Math.sin(p.ph + e * 0.006) * 4 * q;
          y += p.vy * e * (1 + q);
          a = Math.pow(1 - q, 1.4);
          r *= 1 - 0.75 * q;
          if (a < 0.04) continue;
        }
        alive = true;
        ctx.globalAlpha = a;
        ctx.drawImage(p.img, x - r, y - r, r * 2, r * 2);
      }
      if (alive) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }

  /* ---------- Évaporation sur la carte graphique (WebGL) ----------
     Toutes les particules sont animées par le GPU : le navigateur ne calcule plus rien image par image,
     ce qui reste fluide même avec des dizaines de milliers de particules fines et rondes.
     Réglages : MAX (plafond de particules), STEP (finesse de la grille), RADIUS (taille de départ, en part de STEP),
     « d » et « dur » (départ en vague, durée de vie). Si WebGL n'est pas disponible, on retombe sur evaporate2d. */
  var EVAP_VS =
    'attribute vec2 aPos; attribute vec2 aVel; attribute vec4 aMisc; attribute vec3 aCol;' +
    'uniform float uT; uniform vec2 uRes; uniform float uDpr;' +
    'varying float vA; varying vec3 vCol;' +
    'void main() {' +
    '  float e = uT - aMisc.y; vec2 p = aPos; float a = 1.0; float r = aMisc.w;' +
    '  if (e > 0.0) {' +
    '    float q = e / aMisc.z;' +
    '    if (q >= 1.0) { gl_Position = vec4(2.0, 2.0, 0.0, 1.0); gl_PointSize = 0.0; vA = 0.0; vCol = aCol; return; }' +
    '    p.x += aVel.x * e + sin(aMisc.x + e * 0.006) * 4.0 * q;' +
    '    p.y += aVel.y * e * (1.0 + q);' +
    '    a = pow(1.0 - q, 1.4);' +
    '    r *= 1.0 - 0.75 * q;' +
    '  }' +
    '  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);' +
    '  gl_PointSize = max(r * 2.0 * uDpr, 1.0);' +
    '  vA = a; vCol = aCol;' +
    '}';
  var EVAP_FS =
    'precision mediump float;' +
    'varying float vA; varying vec3 vCol;' +
    'void main() {' +
    '  float d = length(gl_PointCoord - 0.5);' +
    '  float m = 1.0 - smoothstep(0.40, 0.50, d);' +
    '  if (m <= 0.0) discard;' +
    '  float al = vA * m;' +
    '  gl_FragColor = vec4(vCol * al, al);' +
    '}';

  function evaporateGL(els) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    var rects = els.map(function (el) {
      var r = el.getBoundingClientRect();
      r.rim = el.classList.contains('leaf') ? [201, 122, 68] : [197, 160, 89]; /* cuivre (sous-blocs) ou or (six blocs) */
      return r;
    }).filter(function (r) { return r.width > 0 && r.bottom > 0 && r.top < H; });
    if (!rects.length) return true;

    /* Zone utile : les blocs, plus la hauteur sur laquelle les particules s'envolent */
    var bx = Math.max(0, Math.min.apply(null, rects.map(function (r) { return r.left; })) - 50);
    var by = Math.max(0, Math.min.apply(null, rects.map(function (r) { return r.top; })) - 450);
    var bx1 = Math.min(W, Math.max.apply(null, rects.map(function (r) { return r.right; })) + 50);
    var by1 = Math.min(H, Math.max.apply(null, rects.map(function (r) { return r.bottom; })) + 30);
    var bw = bx1 - bx, bh = by1 - by;
    if (bw <= 0 || bh <= 0) return true;

    var cv = document.createElement('canvas');
    cv.className = 'evap-canvas';
    cv.width = Math.round(bw * dpr);
    cv.height = Math.round(bh * dpr);
    cv.style.inset = 'auto';
    cv.style.left = bx + 'px';
    cv.style.top = by + 'px';
    cv.style.width = bw + 'px';
    cv.style.height = bh + 'px';
    var gl = null;
    try {
      gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false }) ||
           cv.getContext('experimental-webgl');
    } catch (err) { gl = null; }
    if (!gl) return false;

    function shader(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var vs = shader(gl.VERTEX_SHADER, EVAP_VS), fs = shader(gl.FRAGMENT_SHADER, EVAP_FS);
    if (!vs || !fs) return false;
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;

    var small = W < 760;
    var MAX = small ? 16000 : 24000;
    var area = rects.reduce(function (s, r) { return s + r.width * r.height; }, 0);
    var STEP = Math.max(small ? 3.5 : 3, Math.sqrt(area / MAX));
    var RADIUS = 0.85;
    var FLOATS = 11;
    var data = [];
    var maxEnd = 0;
    rects.forEach(function (r) {
      for (var y = r.top; y < r.bottom; y += STEP) {
        for (var x = r.left; x < r.right; x += STEP) {
          var u = (x - r.left) / r.width, v = (y - r.top) / r.height;
          var k = Math.min(1, Math.max(0, 0.45 * u + 0.55 * v + (Math.random() - 0.5) * 0.25));
          var c = (y - r.top < 4) ? r.rim                                 /* liseré du haut */
                                  : [228 - 37 * k, 232 - 34 * k, 237 - 29 * k]; /* dégradé gris du bloc */
          var d = u * 260 + Math.random() * 170;      /* départ en vague, de gauche à droite */
          var dur = 800 + Math.random() * 700;
          if (d + dur > maxEnd) maxEnd = d + dur;
          data.push(
            x + STEP / 2 + (Math.random() - 0.5) * STEP * 0.6 - bx,
            y + STEP / 2 + (Math.random() - 0.5) * STEP * 0.6 - by,
            (Math.random() - 0.35) * 0.035,
            -(0.035 + Math.random() * 0.10),
            Math.random() * 6.28, d, dur, STEP * RADIUS * (0.7 + Math.random() * 0.6),
            c[0] / 255, c[1] / 255, c[2] / 255
          );
        }
      }
    });
    var count = data.length / FLOATS;

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    gl.useProgram(prog);
    var stride = FLOATS * 4;
    [['aPos', 2, 0], ['aVel', 2, 8], ['aMisc', 4, 16], ['aCol', 3, 32]].forEach(function (a) {
      var loc = gl.getAttribLocation(prog, a[0]);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, a[1], gl.FLOAT, false, stride, a[2]);
    });
    var uT = gl.getUniformLocation(prog, 'uT');
    gl.uniform2f(gl.getUniformLocation(prog, 'uRes'), bw, bh);
    gl.uniform1f(gl.getUniformLocation(prog, 'uDpr'), dpr);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    document.body.appendChild(cv);
    var t0 = performance.now();
    (function frame(now) {
      var t = now - t0;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uT, t);
      gl.drawArrays(gl.POINTS, 0, count);
      if (t < maxEnd + 50) requestAnimationFrame(frame);
      else {
        var lose = gl.getExtension('WEBGL_lose_context');
        if (lose) lose.loseContext();
        cv.remove();
      }
    })(t0);
    return true;
  }

  function evaporate(els) {
    if (REDUCED || !els.length || !document.body.animate) return;
    /* Pendant l'effet, les animations de fond des bandeaux sont figées pour libérer la carte graphique */
    document.body.classList.add('evaporating');
    setTimeout(function () { document.body.classList.remove('evaporating'); }, 2100);
    if (!evaporateGL(els)) evaporate2d(els);
  }

  /* Les bandeaux animés (classe .scene) ne tournent que lorsqu'ils sont visibles à l'écran */
  function pauseScenesOffscreen() {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('scene-off', !en.isIntersecting); });
    }, { rootMargin: '80px' });
    document.querySelectorAll('.scene').forEach(function (el) { io.observe(el); });
  }

  /* Fait glisser un élément depuis son ancienne position jusqu'à la nouvelle (technique « FLIP ») */
  function flip(el, first, ms) {
    if (REDUCED || !el.animate) return;
    var last = el.getBoundingClientRect();
    if (!last.width) return;
    var dx = (first.left + first.width / 2) - (last.left + last.width / 2);
    var dy = (first.top + first.height / 2) - (last.top + last.height / 2);
    var s = first.width / last.width;
    el.animate(
      [{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }, { transform: 'none' }],
      { duration: ms || 650, easing: 'cubic-bezier(.22,1,.36,1)' }
    );
  }

  function backButton(label) {
    return h('button', { type: 'button', class: 'back-btn', 'aria-label': label, hidden: '' }, [
      h('span', { class: 'back-arrow', 'aria-hidden': 'true', text: '←' }),
      h('span', { text: 'Retour' })
    ]);
  }
  function later(ms, fn) { if (ms <= 0) fn(); else setTimeout(fn, ms); }

  /* ---------- Départ vers une leçon : les autres blocs s'évaporent, le bloc choisi se recentre,
     puis le contenu s'estompe et la page s'ouvre (le fondu d'arrivée est dans style.css). ---------- */

  /* ---------- Accueil : six boutons (cinq chemins et les outils), chacun donne accès à son contenu ---------- */
  /* Niveau 1 : les six blocs. Niveau 2 : les leçons du bloc choisi. Niveau 3 : le contenu d'une leçon qui a des
     sous-éléments (propriété « sub » dans l'arborescence). À chaque niveau, un clic fait s'évaporer les autres blocs,
     recentre le bloc choisi avec un bouton « Retour » à sa gauche, puis fait apparaître le niveau suivant. */
  function buildTree() {
    var box = document.querySelector('[data-eiko="tree"]');
    if (!box) return;

    var roots = h('div', { class: 'roots', role: 'group', 'aria-label': 'Choisissez un chemin' });
    var branches = h('div', { class: 'branches' });
    var rootBack = backButton('Retour aux six chemins');
    var views = {};
    var ids = [];
    var state = { root: null, leaf: null, busy: false };
    var leaving = null; /* bloc en cours de départ vers une page (pour le restaurer au retour) */

    treeBranches().forEach(function (b) {
      ids.push(b.id);
      var btn = h('button', {
        type: 'button', class: 'root', 'data-id': b.id,
        'aria-expanded': 'false', 'aria-controls': 'branch-' + b.id
      }, [h('span', { class: 'root-title', text: b.title }), h('small', { text: b.tagline })]);
      roots.appendChild(btn);

      var list = h('ol', { class: 'leaves' });
      list.style.setProperty('--n', b.items.length);
      list.style.setProperty('--cols', colsFor(b.items.length));
      var leaves = {};
      var subs = [];
      b.items.forEach(function (it, j) {
        var a = h('a', { href: it.file, text: it.title });
        var li = h('li', { class: 'leaf' }, [h('h3', {}, [a])]);
        li.style.setProperty('--i', j);
        if (it.sub) {
          var chips = h('div', { class: 'leaf-sub' });
          it.sub.forEach(function (s) { chips.appendChild(h('a', { href: s.file, text: s.title })); });
          li.appendChild(chips);

          /* Niveau 3 : la leçon elle-même, puis ses sous-éléments */
          var entries = [{ title: 'Ouvrir : ' + it.title, file: it.file, main: true }].concat(it.sub);
          var subList = h('ol', { class: 'leaves sub-leaves' });
          subList.style.setProperty('--cols', colsFor(entries.length));
          entries.forEach(function (s, k) {
            var sa = h('a', { href: s.file, text: s.title });
            var sli = h('li', { class: 'leaf' + (s.main ? ' leaf-main' : '') }, [h('h3', {}, [sa])]);
            sli.style.setProperty('--i', k);
            sa.addEventListener('click', function (e) { goToPage(e, sa, sli, subList); });
            subList.appendChild(sli);
          });
          var sub = h('div', { class: 'sub-branch', hidden: '', role: 'region', 'aria-label': it.title + ' : contenu' }, [subList]);
          a.setAttribute('aria-expanded', 'false');
          leaves[j] = { li: li, a: a, sub: sub };
          subs.push(sub);
        }
        else a.addEventListener('click', function (e) { goToPage(e, a, li, list); });
        list.appendChild(li);
      });
      var leafBack = backButton('Retour à ' + b.title);
      var backLi = h('li', { class: 'back-li', hidden: '' }, [leafBack]);
      list.appendChild(backLi);

      var br = h('div', { class: 'branch', id: 'branch-' + b.id, role: 'region', 'aria-label': b.title + ' : leçons', hidden: '' }, [list]);
      subs.forEach(function (s) { br.appendChild(s); });
      branches.appendChild(br);
      views[b.id] = { btn: btn, br: br, list: list, leaves: leaves, backLi: backLi, leafBack: leafBack };
    });

    roots.appendChild(rootBack);
    box.appendChild(roots);
    box.appendChild(branches);

    function allBtns() { return ids.map(function (id) { return views[id].btn; }); }

    /* ----- Niveau 1 ----- */
    function enterRoot(id, animate) {
      if (state.busy || state.root === id) return;
      if (state.root) resetAll();
      var v = views[id];
      var others = allBtns().filter(function (x) { return x !== v.btn; });
      animate = animate && !REDUCED;
      state.root = id;
      state.busy = animate;
      var go = function () {
        var first = v.btn.getBoundingClientRect();
        roots.classList.add('is-focus');
        v.btn.classList.add('is-picked');
        v.btn.setAttribute('aria-expanded', 'true');
        rootBack.hidden = false;
        box.classList.add('has-open');
        if (animate) { flip(v.btn, first); rootBack.classList.add('back-in'); }
        later(animate ? 420 : 0, function () {
          v.br.hidden = false;
          v.br.classList.add('reveal');
          state.busy = false;
        });
      };
      if (animate) evaporate(others);
      others.forEach(function (o) { o.classList.add('is-gone'); });
      later(animate ? 450 : 0, go);
    }

    function leaveRoot(animate) {
      var id = state.root;
      if (!id) return;
      var v = views[id];
      animate = animate && !REDUCED;
      if (state.leaf) leaveLeaf(false);
      var finish = function () {
        v.br.classList.remove('reveal', 'is-leaving');
        v.br.hidden = true;
        roots.classList.remove('is-focus');
        v.btn.classList.remove('is-picked');
        v.btn.setAttribute('aria-expanded', 'false');
        rootBack.hidden = true;
        rootBack.classList.remove('back-in');
        box.classList.remove('has-open');
        allBtns().forEach(function (b, i) {
          b.classList.remove('is-gone');
          if (animate) { b.style.setProperty('--i', i); b.classList.add('pop-in'); }
        });
        if (animate) later(1000, function () { allBtns().forEach(function (b) { b.classList.remove('pop-in'); }); });
        state.root = null;
        state.busy = false;
      };
      if (animate) { state.busy = true; v.br.classList.add('is-leaving'); later(220, finish); }
      else finish();
    }

    /* ----- Niveau 2 : une leçon qui a des sous-éléments ----- */
    function enterLeaf(id, idx, animate) {
      var v = views[id], lv = v.leaves[idx];
      if (!lv || state.busy || state.leaf) return;
      animate = animate && !REDUCED;
      var others = Array.prototype.filter.call(v.list.children, function (n) {
        return n.classList.contains('leaf') && n !== lv.li;
      });
      state.leaf = { id: id, idx: idx };
      state.busy = animate;
      var go = function () {
        var first = lv.li.getBoundingClientRect();
        v.list.classList.add('is-focus');
        lv.li.classList.add('is-picked');
        lv.a.setAttribute('aria-expanded', 'true');
        v.backLi.hidden = false;
        if (animate) { flip(lv.li, first); v.leafBack.classList.add('back-in'); }
        later(animate ? 420 : 0, function () {
          lv.sub.hidden = false;
          lv.sub.classList.add('reveal');
          state.busy = false;
        });
      };
      if (animate) evaporate(others);
      others.forEach(function (o) { o.classList.add('is-gone'); });
      later(animate ? 450 : 0, go);
    }

    function leaveLeaf(animate) {
      var s = state.leaf;
      if (!s) return;
      var v = views[s.id], lv = v.leaves[s.idx];
      animate = animate && !REDUCED;
      var finish = function () {
        lv.sub.classList.remove('reveal', 'is-leaving');
        lv.sub.hidden = true;
        v.list.classList.remove('is-focus');
        lv.li.classList.remove('is-picked');
        lv.a.setAttribute('aria-expanded', 'false');
        v.backLi.hidden = true;
        v.leafBack.classList.remove('back-in');
        Array.prototype.forEach.call(v.list.children, function (n) { n.classList.remove('is-gone'); });
        state.leaf = null;
        state.busy = false;
      };
      if (animate) { state.busy = true; lv.sub.classList.add('is-leaving'); later(220, finish); }
      else finish();
    }

    function resetAll() {
      if (state.leaf) leaveLeaf(false);
      if (state.root) leaveRoot(false);
    }

    /* ----- Départ vers une page ----- */
    function goToPage(e, a, li, list) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0 || a.target === '_blank') return; /* nouvel onglet */
      e.preventDefault();
      if (state.busy) return;
      var href = a.href;
      if (REDUCED || !document.body.animate) { window.location.href = href; return; }
      state.busy = true;
      var siblings = Array.prototype.filter.call(list.children, function (n) {
        return n.classList.contains('leaf') && n !== li;
      });
      leaving = {
        list: list, li: li, siblings: siblings,
        wasFocus: list.classList.contains('is-focus'), wasPicked: li.classList.contains('is-picked')
      };
      var first = li.getBoundingClientRect();
      evaporate(siblings);                       /* les particules partent des positions actuelles */
      siblings.forEach(function (n) { n.classList.add('is-gone'); });
      list.classList.add('is-focus');
      li.classList.add('is-picked');
      flip(li, first, 520);                      /* le bloc glisse au centre pendant l'évaporation */
      later(560, function () {
        var main = document.querySelector('main');
        if (main) main.classList.add('eiko-leaving');
        setTimeout(function () { window.location.href = href; }, 230);
      });
    }

    /* Retour par le bouton « précédent » du navigateur : la page revient telle qu'elle était partie, on la remet en ordre */
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      var main = document.querySelector('main');
      if (main) main.classList.remove('eiko-leaving');
      var cv = document.querySelector('.evap-canvas');
      if (cv) cv.remove();
      if (leaving) {
        leaving.siblings.forEach(function (n) { n.classList.remove('is-gone'); });
        if (!leaving.wasFocus) leaving.list.classList.remove('is-focus');
        if (!leaving.wasPicked) leaving.li.classList.remove('is-picked');
        leaving = null;
      }
      state.busy = false;
    });

    /* ----- Clics ----- */
    ids.forEach(function (id) {
      var v = views[id];
      v.btn.addEventListener('click', function () {
        if (state.busy) return;
        if (state.root === id) { leaveRoot(true); history.replaceState(null, '', location.pathname); }
        else { enterRoot(id, true); history.replaceState(null, '', '#' + id); }
      });
      v.leafBack.addEventListener('click', function () { if (!state.busy) leaveLeaf(true); });
      Object.keys(v.leaves).forEach(function (j) {
        var lv = v.leaves[j];
        lv.a.addEventListener('click', function (e) {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return; /* ouverture dans un nouvel onglet */
          e.preventDefault();
          if (state.busy) return;
          if (state.leaf && state.leaf.id === id && state.leaf.idx === +j) leaveLeaf(true);
          else enterLeaf(id, +j, true);
        });
      });
    });
    rootBack.addEventListener('click', function () {
      if (state.busy) return;
      leaveRoot(true);
      history.replaceState(null, '', location.pathname);
    });

    /* Un lien du type index.html#investir ouvre directement le bon chemin (sans animation) */
    function fromHash() {
      var id = location.hash.replace('#', '');
      if (id === 'mesurer') id = 'planifier'; /* anciens liens */
      if (views[id] && id !== state.root) {
        enterRoot(id, false);
        box.scrollIntoView({ block: 'start' });
      }
    }
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  /* ---------- Avertissement : texte unique, affiché tout en bas de chaque leçon ---------- */
  var NOTICE = {
    lead: 'Ces contenus servent à comprendre, pas à décider.',
    text: " Ils expliquent comment fonctionnent l'économie, les marchés et les produits financiers ; ils ne constituent ni un conseil en investissement, ni une recommandation personnalisée. L'auteur est titulaire de la certification professionnelle AMF, qui atteste d'un niveau de connaissances réglementaires et financières ; il n'est pas conseiller en investissements financiers. Tout investissement comporte un risque de perte en capital. ",
    more: 'Avertissement et mentions légales',
    file: 'avertissement.html'
  };
  var NO_NOTICE = ['index.html', 'avertissement.html']; /* pages sans bandeau */
  var NO_NOTICE_BRANCHES = ['comprendre'];             /* leçons purement pédagogiques : pas de bandeau (le lien en pied de page reste) */

  /* ---------- Boîte à outils : bande de l'accueil et page outils.html ---------- */
  function buildTools() {
    var boxes = document.querySelectorAll('[data-eiko="tools"]');
    if (!boxes.length) return;
    injectStyles();
    Array.prototype.forEach.call(boxes, function (box) {
      var full = box.getAttribute('data-mode') === 'full';
      if (!full) {
        box.classList.add('outils-band');
        box.id = box.id || 'outils';
        box.appendChild(h('h2', { text: SITE.tools.title }));
        box.appendChild(h('p', { class: 'outils-intro', text: 'Des outils gratuits pour passer de la théorie à la pratique. Tes données restent dans ton navigateur.' }));
      }
      SITE.tools.groups.forEach(function (g) {
        box.appendChild(h('h3', { class: 'outils-groupe', text: g.title }));
        var grid = h('div', { class: 'outils-grille' });
        g.items.forEach(function (t) {
          if (!full) {
            grid.appendChild(h('a', { class: 'card', href: t.file }, [h('h3', { text: t.title }), h('p', { text: t.short })]));
            return;
          }
          var card = h('div', { class: 'card outil-card' }, [
            h('h3', {}, [h('a', { href: t.file, text: t.title })]),
            h('p', { text: t.desc })
          ]);
          var l = t.lesson && findLesson(t.lesson);
          if (l) card.appendChild(h('p', { class: 'outil-lecon' }, [document.createTextNode('Leçon associée : '), h('a', { href: l.file, text: l.title })]));
          grid.appendChild(card);
        });
        box.appendChild(grid);
      });
      if (!full) box.appendChild(h('a', { class: 'outils-tous', href: 'outils.html', text: 'Voir tous les outils \u2192' }));
    });
  }

  /* Dernier chapitre de la leçon (pour les leçons à plusieurs chapitres : le bas de page est à la fin) */
  function lastChapter(root) {
    var arts = root.querySelectorAll('article.chapitre');
    return arts.length ? arts[arts.length - 1] : null;
  }

  function addNotice() {
    if (NO_NOTICE.indexOf(page) !== -1) return;
    var main = document.querySelector('main');
    if (!main || main.querySelector('.avertissement') || main.querySelector('.maj-page')) return;
    injectStyles();
    if (current && NO_NOTICE_BRANCHES.indexOf(current.id) !== -1) {
      if (item && item.maj) {
        var maj = h('p', { class: 'maj-page', text: 'Mis à jour : ' + item.maj });
        var art0 = lastChapter(main);
        if (art0) art0.appendChild(maj); else main.appendChild(maj);
      }
      return;
    }
    var box = h('aside', { class: 'avertissement', role: 'note', 'aria-label': 'Avertissement' }, [
      h('p', {}, [
        h('strong', { text: NOTICE.lead }),
        document.createTextNode(NOTICE.text),
        h('a', { href: NOTICE.file, text: NOTICE.more + ' \u2192' })
      ])
    ]);
    if (item && item.maj) {
      box.appendChild(h('p', { class: 'avertissement-meta', text: 'Mis à jour : ' + item.maj }));
    }
    /* Tout en bas de la leçon, après le pager : même largeur que le texte de l'article */
    var art = lastChapter(main);
    if (art) art.appendChild(box);
    else main.appendChild(box);
  }

  function addSources() {
    if (!item || !item.sources || !item.sources.length) return;
    var art = lastChapter(document);
    if (!art || art.querySelector('.sources')) return;
    injectStyles();
    var ul = h('ul');
    item.sources.forEach(function (src) {
      ul.appendChild(h('li', {}, [h('a', { href: src.url, target: '_blank', rel: 'noopener', text: src.title })]));
    });
    var box = h('section', { class: 'sources' }, [h('h2', { text: 'Sources et pour aller plus loin' }), ul]);
    var pager = art.querySelector('.pager');
    if (pager) art.insertBefore(box, pager); else art.appendChild(box);
  }

  /* ---------- Tableaux : bouton « Afficher en paysage » (téléphone tenu en portrait) ----------
     Le tableau s'ouvre en plein écran. Si l'écran reste en portrait, il est tourné d'un quart de tour :
     il suffit de tourner le téléphone vers la gauche pour le lire. Dès que l'écran passe en paysage
     (rotation automatique, ou verrouillage obtenu sur Android), il se redresse tout seul. */
  function addTableLandscape() {
    var tables = Array.prototype.filter.call(document.querySelectorAll('main table'), function (t) {
      var r = t.rows && t.rows[0];
      return r && r.cells.length >= 3 && !t.closest('.eiko-land') && !t.classList.contains('no-land') &&
             !t.querySelector('button, input, select, textarea');
    });
    if (!tables.length) return;
    injectStyles();
    var overlay = null, lastFocus = null, usedFs = false;

    function onKey(e) { if (e.key === 'Escape') closeOverlay(); }
    function cleanup() {
      if (!overlay) return;
      overlay.remove();
      overlay = null;
      document.documentElement.classList.remove('eiko-land-open');
      document.removeEventListener('keydown', onKey);
      try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (err) {}
      if (usedFs && document.fullscreenElement && document.exitFullscreen) {
        try { var p = document.exitFullscreen(); if (p && p.catch) p.catch(function () {}); } catch (err) {}
      }
      usedFs = false;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function closeOverlay() {
      if (!overlay) return;
      if (history.state && history.state.eikoTable) history.back();   /* le bouton « retour » du téléphone ferme aussi */
      else cleanup();
    }
    window.addEventListener('popstate', function () { if (overlay) cleanup(); });
    document.addEventListener('fullscreenchange', function () {
      if (overlay && usedFs && !document.fullscreenElement) closeOverlay();
    });

    function openOverlay(table, trigger) {
      if (overlay) return;
      lastFocus = trigger;
      var copy = table.cloneNode(true);
      copy.removeAttribute('id');
      Array.prototype.forEach.call(copy.querySelectorAll('[id]'), function (n) { n.removeAttribute('id'); });
      var closeBtn = h('button', { type: 'button', class: 'eiko-land-close', 'aria-label': 'Fermer le tableau', text: '\u2715 Fermer' });
      closeBtn.addEventListener('click', closeOverlay);
      var scroller = h('div', { class: 'eiko-land-scroll', tabindex: '0' }, [copy]);
      var box = h('div', { class: 'eiko-land-box' }, [
        h('div', { class: 'eiko-land-bar' }, [
          h('span', { class: 'eiko-land-hint', text: 'Tournez le téléphone d\u2019un quart de tour vers la gauche' }),
          closeBtn
        ]),
        scroller
      ]);
      overlay = h('div', { class: 'eiko-land', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Tableau en plein écran' }, [box]);
      document.body.appendChild(overlay);
      document.documentElement.classList.add('eiko-land-open');
      document.addEventListener('keydown', onKey);
      try { history.pushState({ eikoTable: true }, ''); } catch (err) {}
      closeBtn.focus();
      /* Android (Chrome) : plein écran puis verrouillage en paysage ; ailleurs, le quart de tour prend le relais */
      if (overlay.requestFullscreen) {
        try {
          var req = overlay.requestFullscreen();
          if (req && req.then) {
            req.then(function () {
              usedFs = true;
              if (screen.orientation && screen.orientation.lock) return screen.orientation.lock('landscape');
            }).catch(function () {});
          }
        } catch (err) {}
      }
    }

    tables.forEach(function (t) {
      var btn = h('button', { type: 'button', class: 'eiko-table-btn', 'aria-haspopup': 'dialog', text: '\u21BB Afficher en paysage' });
      btn.addEventListener('click', function () { openOverlay(t, btn); });
      var wrap = (t.closest && t.closest('.tablewrap')) || t;
      wrap.parentNode.insertBefore(btn, wrap);
    });
  }

  function addFooterLink() {
    var f = document.querySelector('footer');
    if (!f || f.querySelector('a[href="avertissement.html"]')) return;
    f.appendChild(h('p', {}, [link('avertissement.html', 'Avertissement et mentions légales', page === 'avertissement.html')]));
  }

  function init() {
    buildNav();
    buildTree();
    pauseScenesOffscreen();
    buildTools();
    injectStyles();
    addSources();   /* d'abord les sources, puis l'avertissement tout en bas */
    addNotice();
    addTableLandscape();
    addFooterLink();
    document.querySelectorAll('.subnav').forEach(function (n) { n.remove(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
