(function(root,factory){const x=factory();if(typeof module==='object'&&module.exports)module.exports=x;else root.Invest=x})(globalThis,()=>{
"use strict";
const num=v=>typeof v==='number'&&Number.isFinite(v), sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const blank=()=>({version:1,projects:[],energy:[],mv:[],budgets:[]});
function forecast(p,lines){
const net=p.capex-p.aid, n=p.life,r=p.rate/100,g=p.escalation/100;
const available=lines.length>0&&lines.every(x=>[x.before,x.after,x.price].every(num));
const carbon=lines.length>0&&lines.every(x=>[x.before,x.after,x.factor].every(num));
const saving=available?sum(lines,x=>(x.before-x.after)*x.price):null;
const kwh=lines.length&&lines.every(x=>num(x.before)&&num(x.after))?sum(lines,x=>x.before-x.after):null;
const co2=carbon?sum(lines,x=>(x.before-x.after)*x.factor/1000):null;
if(!available)return {net,saving,kwh,co2,annual:null,npv:null,irr:null,payback:null,discounted:null,roi:null,costCarbon:null};
const flows=Array.from({length:n},(_,i)=>saving*(1+g)**i+p.maintenance);
const pv=rate=>-net+flows.reduce((s,f,i)=>s+f/(1+rate)**(i+1),0);
function crossing(discount){let s=0;for(let i=0;i<flows.length;i++){const f=flows[i]/(1+discount)**(i+1);if(f>0&&s+f>=net)return i+(net-s)/f;s+=f}return null}
let irr=null;if(net>0&&flows.every(f=>f>=0)&&flows.some(f=>f>0)){let lo=-.999,hi=100;if(pv(lo)>0&&pv(hi)<0){for(let i=0;i<100;i++){const mid=(lo+hi)/2;if(pv(mid)>0)lo=mid;else hi=mid}irr=(lo+hi)*50}}
const annual=flows[0],npv=pv(r);
return {net,saving,kwh,co2,annual,npv,irr,payback:net===0?0:annual>0?net/annual:null,discounted:net===0?0:crossing(r),roi:net>0?(sum(flows,x=>x)-net)/net*100:null,costCarbon:co2>0?net/(co2*n):null};
}
function measured(x){if(![x.baseline,x.actual,x.routine,x.nonroutine].every(num))return null;const adjusted=x.baseline+x.routine+x.nonroutine;if(adjusted<0)return null;return {adjusted,saving:adjusted-x.actual,raw:x.baseline-x.actual,pct:adjusted>0?(adjusted-x.actual)/adjusted*100:null}}
function validate(kind,x,m){
const req=s=>typeof s==='string'&&s.trim(), nonneg=v=>num(v)&&v>=0;
if(kind==='projects'){if(!req(x.name)||!req(x.site)||!req(x.family)||!req(x.status))return 'Renseignez le projet, le site, la famille et le statut.';if(!Number.isInteger(x.year)||x.year<1900||x.year>2200||!nonneg(x.capex)||!nonneg(x.aid)||x.aid>x.capex||!Number.isInteger(x.life)||x.life<1||x.life>50||!num(x.rate)||x.rate<0||x.rate>100||!num(x.escalation)||x.escalation<=-100||x.escalation>100||!num(x.maintenance))return 'Vérifiez les coûts, l’année, la durée de vie et les hypothèses financières.';if(x.spent!==null&&!nonneg(x.spent)||x.progress!==null&&(!nonneg(x.progress)||x.progress>100))return 'Dépenses ou avancement incorrects.';return ''}
if(kind==='budgets'){if(!Number.isInteger(x.year)||x.year<1900||x.year>2200||!nonneg(x.amount)||m.budgets.some(b=>b.year===x.year&&b.id!==x.id))return 'Année unique et enveloppe positive ou nulle requises.';return ''}
if(!m.projects.some(p=>p.id===x.projectId)||!req(x.fluid))return 'Sélectionnez un projet et un vecteur énergétique.';
if(kind==='energy'){if(![x.before,x.after,x.price,x.factor].every(v=>v===null||nonneg(v)))return 'Les valeurs doivent être positives ou nulles.';if(m.energy.some(a=>a.projectId===x.projectId&&a.fluid===x.fluid&&a.id!==x.id))return 'Ce vecteur est déjà renseigné pour ce projet.';if((x.before!==null||x.after!==null||x.price!==null||x.factor!==null)&&!req(x.source))return 'Renseignez les sources des hypothèses.';return ''}
if(kind==='mv'){if(!['A','B','C','D'].includes(x.option)||!req(x.boundary)||!req(x.source)||!req(x.method)||!req(x.conditions)||!req(x.responsible))return 'Périmètre, option, sources, méthode, conditions et responsable sont requis.';if(!x.from||!x.to||!x.refFrom||!x.refTo||x.from>x.to||x.refFrom>x.refTo||x.refTo>=x.from)return 'Périodes de référence et de suivi ordonnées et non chevauchantes requises.';if(m.mv.some(a=>a.id!==x.id&&a.projectId===x.projectId&&a.fluid===x.fluid&&a.from<=x.to&&a.to>=x.from))return 'Une période de suivi chevauche déjà celle-ci.';if(![x.baseline,x.actual].every(nonneg)||![x.routine,x.nonroutine].every(num)||!measured(x))return 'Consommations, ajustements signés et référence ajustée non négative requis.';return ''}
return 'Type inconnu';
}
return {blank,forecast,measured,validate};
});
