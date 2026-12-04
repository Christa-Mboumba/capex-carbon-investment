# Performance avancée — investissements

Le plan pluriannuel 2026–2028 contient 36 opérations fictives, une par opération du portefeuille initial. Le budget de chaque ligne reprend son CAPEX simulé, tandis que les dépenses, responsables, échéances et avancements sont des hypothèses distinctes de suivi d'exécution. Les économies cibles non positives du portefeuille sont ramenées à zéro dans le plan (aucun gain revendiqué). Les valeurs constatées sont fictives et uniquement renseignées pour certaines actions achevées.

- Taux de réalisation physique : moyenne arithmétique des avancements, non pondérée.
- Consommation du budget : dépenses cumulées / CAPEX prévu.
- Taux de clôture : nombre d’actions achevées / nombre d’actions.
- Retards : actions non terminées dont l'échéance précède la date de suivi. Date de suivi = comparaison des échéances, pas reconstitution historique.
- Calendrier 2026–2028 : enveloppes et dépenses par année d'échéance. Le calendrier n'est pas un échéancier de décaissement.
- Les économies et émissions évitées du plan ne s'ajoutent pas au portefeuille initial et ne représentent pas des gains réellement vérifiés.

Le tableau de bord permet de modifier les actions, filtrer les échéances et exporter le plan CSV. Les modifications restent dans le navigateur. python build.py crée action_plan dans energy.sqlite et exporte data/action_plan.csv. Le PBIP initial n'est pas modifié ; importer le plan séparément dans Power BI.

```dax
Avancement moyen = AVERAGE(Actions[progress])/100
Consommation budget = DIVIDE(SUM(Actions[spent_eur]),SUM(Actions[budget_eur]))
Taux cloture = DIVIDE(CALCULATE(COUNTROWS(Actions),Actions[progress]=100),COUNTROWS(Actions))
```
