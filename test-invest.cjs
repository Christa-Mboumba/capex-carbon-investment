const test=require('node:test'),assert=require('node:assert/strict'),C=require('./invest-core.js'),X=require('./invest-xlsx.js');
const p={id:'p',name:'test',site:'site',family:'CVC',status:'Validé',year:2026,capex:10000,aid:2000,life:5,rate:0,escalation:0,maintenance:0,spent:null,progress:null};
test('blank',()=>assert.deepEqual(C.blank().projects,[]));
test('finances',()=>{let a=C.forecast(p,[{before:10000,after:5000,price:.4,factor:.2}]);assert.equal(a.net,8000);assert.equal(a.annual,2000);assert.equal(a.npv,2000);assert.equal(a.payback,4);assert.equal(a.discounted,4);assert.equal(a.roi,25);assert.equal(a.co2,1);assert.equal(a.costCarbon,1600);assert.ok(a.irr>7&&a.irr<9)});
test('incomplete factors null',()=>assert.equal(C.forecast(p,[{before:100,after:50,price:null,factor:null}]).npv,null));
test('IPMVP adjustment',()=>{let a=C.measured({baseline:100000,actual:70000,routine:-10000,nonroutine:0});assert.equal(a.adjusted,90000);assert.equal(a.saving,20000);assert.equal(a.raw,30000)});
test('negative adjusted rejected',()=>assert.equal(C.measured({baseline:100,actual:0,routine:-200,nonroutine:0}),null));
test('invalid aid rejected',()=>assert.ok(C.validate('projects',{...p,aid:11000},C.blank())));
test('xlsx',()=>assert.deepEqual(Array.from(X.build(['Synthèse'],[[['Titre'],[2]]]).slice(0,4)),[80,75,3,4]));
