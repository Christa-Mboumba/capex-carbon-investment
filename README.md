# Capex Carbon Investment | Christa

**[▶ Ouvrir l’application interactive en ligne](https://christa-mboumba.github.io/capex-carbon-investment/)**

Projet de portfolio assisté par IA : 36 opérations fictives de rénovation énergétique, six familles de travaux. Aucun fichier employeur.

## Application
Ouvrir index.html dans un navigateur moderne. Filtres site, action, énergie ; indicateurs financiers et carbone ; sélection d'opérations sous enveloppe CAPEX, tri par retour simple, VAN, émissions évitées ou CAPEX par tonne annuelle. Export CSV. Application publiée sur GitHub Pages.

## Pipeline
Python 3.10+ : `python build.py` crée energy.sqlite, reporting.csv, query.pq, measures.dax et régénère powerbi/Portfolio.pbip. SQL : schema.sql, analyse.sql. Instantané de reporting fourni dans data/reporting.csv. Voir POWERBI.md et IA.md.

## Résultats de démonstration
CAPEX 2 996 444 EUR ; OPEX annuel après 1 055 828,455 EUR ; économies énergétiques valorisées 384 727,92 EUR/an ; émissions de référence 827,489867 tCO2e/an, après 547,279344 et écart 280,210523 ; retour simple 7,7885 ans.

## Hypothèses et limites
Économie = (kWh référence - kWh projet) × prix constant ; CO2e = kWh × facteur / 1000. Facteurs gaz 0,227, électricité 0,055 kgCO2e/kWh illustratifs, non certifiés. Voir https://base-empreinte.ademe.fr/. Pas de correction climatique ni carbone des travaux. VAN = somme des économies énergétiques annuelles actualisées moins CAPEX initial ; pas de fiscalité, subventions, variation des charges de maintenance, inflation ou valeur résiduelle. Les opérations sont supposées indépendantes. Le tri sous budget est une heuristique et non une optimisation globale. Le module de suivi ajoute un calendrier d'échéances fictif 2026–2028 ; l'horizon du simulateur reste financier. Les montants ne sont pas des recommandations d'investissement réelles.

## Vérification
Les 36 lignes et les formules OPEX, économie et carbone ont été comparées à l'instantané web sans écart. Tests Python, rendu navigateur et Power BI Desktop non exécutés ici. Collecte publique API facultative non testée.

## Performance avancée et plan d'action
Voir [PERFORMANCE.md](PERFORMANCE.md) : suivi pluriannuel CAPEX, avancement, retards et réalisation budgétaire.
