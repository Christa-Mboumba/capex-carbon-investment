-- Vue agrégée, utilisable par Power BI ou SQLite.
SELECT site, SUM(capex_eur) AS capex, SUM(opex_eur) AS opex, SUM(opex_eur-budget_opex_eur) AS ecart_budget, SUM(co2_t) AS emissions_t, SUM(co2_evite_t) AS evitees_t FROM reporting GROUP BY site ORDER BY opex DESC;
-- Analyse par action (grain annuel).
SELECT action, SUM(capex_eur) AS capex, SUM(economie_eur) AS economie_annuelle, CASE WHEN SUM(economie_eur)>0 THEN SUM(capex_eur)/SUM(economie_eur) END AS retour_ans FROM reporting GROUP BY action;

SELECT id,site,action,capex_eur,economie_eur,co2_evite_t,CASE WHEN economie_eur>0 THEN capex_eur/economie_eur END AS retour_ans,CASE WHEN co2_evite_t>0 THEN capex_eur/co2_evite_t END AS capex_par_tonne_annuelle FROM reporting ORDER BY retour_ans IS NULL,retour_ans;
