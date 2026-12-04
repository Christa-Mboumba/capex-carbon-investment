"use strict";
(() => {
 const root=document.createElement("section");root.className="panel";root.style.marginTop="18px";document.querySelector("#app").after(root);
 const make=(tag,parent,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;parent.append(e);return e};
 const fmt=(n,d=0)=>new Intl.NumberFormat("fr-FR",{maximumFractionDigits:d}).format(n);
 const rows=window.PORTFOLIO.rows, selected=new Set();
 make("h2",root,"Arbitrage du plan d’investissement");
 make("p",root,"Sélectionnez des opérations indépendantes. Les résultats sont indicatifs : vérifier les interactions et le double comptage avant consolidation.");
 const filters=make("div",root);filters.className="filters";
 const field=(label,init,min,max)=>{const l=make("label",filters,label),e=make("input",l);e.type="number";e.min=min;e.max=max;e.step="any";e.value=init;return e};
 const budget=field("Enveloppe totale (€)",1500000,0,1000000000),horizon=field("Horizon (années)",15,1,50),rate=field("Taux d’actualisation (%)",4,0,100);
 const order=make("select",make("label",filters,"Trier par"));
 [["carbon","Carbone évité décroissant"],["payback","Retour simple croissant"],["ratio","CAPEX par tonne annuelle croissant"],["npv","VAN décroissante"]].forEach(([v,t])=>{const o=make("option",order,t);o.value=v});
 const choose=make("button",filters,"Sélection indicative sous budget"),reset=make("button",filters,"Tout désélectionner");
 const note=make("p",root,"Sélection indicative = parcours glouton selon le tri choisi, pas une optimisation globale. Économies d'énergie annuelles à prix constant, supposées dès l'année 1. Aucun coût de maintenance additionnel, fiscalité, subvention, valeur résiduelle ou carbone incorporé inclus.");
 const cards=make("div",root);cards.className="kpis";const wrap=make("div",root);wrap.className="tablewrap";wrap.style.overflowX="auto";const table=make("table",wrap),head=make("tr",make("thead",table));["Choix","Site","Action","CAPEX €","Économies €/an","tCO₂e/an évitées","Retour ans","VAN €","€/ (t/an)"].forEach(x=>make("th",head,x));const body=make("tbody",table);
 const n=(e,lo,hi)=>Math.min(hi,Math.max(lo,Number(e.value)||lo));
 const annuity=()=>{const t=n(rate,0,100)/100,h=Math.floor(n(horizon,1,50));return t===0?h:(1-Math.pow(1+t,-h))/t};
 const pay=r=>r.economie_eur>0?r.capex_eur/r.economie_eur:Infinity,ratio=r=>r.co2_evite_t>0?r.capex_eur/r.co2_evite_t:Infinity,npv=r=>r.economie_eur*annuity()-r.capex_eur;
 const sorted=()=>[...rows].sort((a,b)=>({carbon:()=>b.co2_evite_t-a.co2_evite_t,payback:()=>pay(a)-pay(b),ratio:()=>ratio(a)-ratio(b),npv:()=>npv(b)-npv(a)}[order.value])());
 const num=x=>Number.isFinite(x)?fmt(x,2):"—";
 function summary(){const s=rows.filter(r=>selected.has(r.id)),sum=k=>s.reduce((a,r)=>a+r[k],0),cap=sum("capex_eur"),sav=sum("economie_eur"),carbon=sum("co2_evite_t"),remaining=n(budget,0,1e9)-cap;cards.replaceChildren();for(const [k,v] of [["Opérations",s.length],["CAPEX",fmt(cap)+" €"],["Budget restant",fmt(remaining)+" €"],["Économies/an",fmt(sav)+" €"],["CO₂e évité/an",fmt(carbon,2)+" t"],["Retour simple",sav>0?fmt(cap/sav,2)+" ans":"—"],["VAN",fmt(sav*annuity()-cap)+" €"]]){const card=make("div",cards);card.className="card";make("small",card,k);make("strong",card,v)}note.style.color=remaining<0?"#a92323":"";}
 function render(){body.replaceChildren();for(const r of sorted()){const tr=make("tr",body),check=make("input",make("td",tr));check.type="checkbox";check.checked=selected.has(r.id);check.setAttribute("aria-label","Sélectionner "+r.site+" "+r.action);check.onchange=()=>{check.checked?selected.add(r.id):selected.delete(r.id);summary()};[r.site,r.action,fmt(r.capex_eur),fmt(r.economie_eur),num(r.co2_evite_t),num(pay(r)),fmt(npv(r)),num(ratio(r))].forEach(x=>make("td",tr,x))}summary()}
 choose.onclick=()=>{selected.clear();let left=n(budget,0,1e9);for(const r of sorted())if(r.capex_eur<=left){selected.add(r.id);left-=r.capex_eur}render()};reset.onclick=()=>{selected.clear();render()};[order,horizon,rate].forEach(e=>e.onchange=render);budget.oninput=summary;
 const ex=make("button",root,"Exporter la sélection CSV");ex.onclick=()=>{const f=["id","site","action","capex_eur","economie_eur","co2_evite_t","retour_ans","van_eur"],esc=x=>'"'+String(x??"").replaceAll('"','""')+'"';const lines=rows.filter(r=>selected.has(r.id)).map(r=>[r.id,r.site,r.action,r.capex_eur,r.economie_eur,r.co2_evite_t,Number.isFinite(pay(r))?pay(r):"",npv(r)].map(esc).join(","));const u=URL.createObjectURL(new Blob([f.join(",")+"\n"+lines.join("\n")],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download="plan-investissement.csv";a.click();URL.revokeObjectURL(u)};
 render();
})();