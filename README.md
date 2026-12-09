# Energy Investment — Pilotage des investissements énergétiques

**Christa Mboumba Kondo · Performance énergétique et décarbonation des bâtiments**

[Ouvrir l'application](https://christa-mboumba.github.io/capex-carbon-investment/)

Outil indépendant d'aide à la décision pour élaborer un plan pluriannuel d'investissement (PPI), comparer des projets de travaux et documenter les économies observées après réalisation.

## Parcours

1. Créer un projet (site, année, CAPEX, aides, statut, horizon et hypothèses).
2. Saisir les consommations prévisionnelles par vecteur, tarifs, facteurs d'émission et sources.
3. Définir les enveloppes annuelles ; classer les projets par VAN, retour simple, énergie ou carbone.
4. Suivre les dépenses et l'avancement.
5. Documenter les résultats de mesure et vérification après travaux : option IPMVP, périmètre, périodes, sources, ajustements signés, méthodes, incertitude et responsable.
6. Exporter le rapport PDF via impression, un fichier Excel à six feuilles ou une sauvegarde JSON.

## Calculs et limites

- CAPEX net = CAPEX brut − aides. Flux annuel = économie énergétique à tarif de référence (avec évolution annuelle déclarée) + économie nette de maintenance.
- VAN = flux nets actualisés moins investissement net. TRI uniquement pour un investissement initial positif et des flux annuels non négatifs, dans les limites numériques de recherche. Retour simple = investissement net / gain année 1 ; retour actualisé = première récupération dans l'horizon. ROI cumulé non actualisé.
- Carbone prévisionnel = différence annuelle par vecteur multipliée par le facteur renseigné. Coût par tonne = CAPEX net / tonnes évitées sur l'horizon, hypothèse de gains constants. Hors émissions incorporées des travaux.
- Sélection sous budget indicative, gloutonne et non optimisée. Éviter les doubles comptes entre projets dépendants et vérifier les périmètres.
- Pour M&V, la référence ajustée est la référence plus les ajustements courants et non courants signés. Les économies ajustées sont la référence ajustée moins la consommation mesurée en période de suivi. L'application documente les options A–D mais n'établit pas de modèle de régression et ne certifie pas la conformité IPMVP. Les corrections doivent être justifiées avec un plan de M&V et une validation indépendante adaptée.
- Données vierges, pas de paramètres tarifaires ou facteurs d'émission fictifs. Hypothèses financières modifiables ; hors fiscalité, financement, valeur résiduelle et risque. Aucun conseil d'investissement.
- Stockage local uniquement, pas de comptes ou synchronisation. Sauvegarder régulièrement les données JSON.

Sources de méthode : [EVO – IPMVP Core Concepts](https://www.evo-world.org/en/products-services-mainmenu-en/protocols/ipmvp) ; [ADEME – Base Empreinte](https://base-empreinte.ademe.fr/) pour sélectionner les facteurs d'émission documentés. Les mesures et hypothèses proviennent des factures, audits, compteurs, devis et sources saisies par l'utilisateur.

## Tests

`node --test test-invest.cjs` (calcul financier, références ajustées, validation et format Excel).

Le prototype précédent et son pipeline Python/SQL/Power BI restent archivés à titre d'historique ; les données fictives ne sont pas intégrées dans le nouvel outil.
