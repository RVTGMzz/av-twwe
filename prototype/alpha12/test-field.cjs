'use strict';
const assert=require('node:assert/strict');
for(const f of ['catalog','world','living','progression','chronicle','social','field','core','save-io'])require('./'+f+'.js');
const C=AevoriaCore,F=AevoriaField,W=AevoriaWorld,L=AevoriaLiving,IO=AevoriaSaveIO;
let count=0;const ok=(v,m)=>{assert.ok(v,m);count++},eq=(a,b,m)=>{assert.deepEqual(a,b,m);count++},bad=(fn,m)=>{assert.throws(fn,undefined,m);count++};
const tick=(g,s)=>{for(let i=0;i<Math.ceil(s/.05);i++)C.step(g,.05,0,0,()=>.99);};
const go=(g,p)=>{ok(C.movePlayer(g,p),'route');for(let i=0;i<2400&&g.playerRoute.length;i++)C.step(g,.05,0,0,()=>.99);ok(W.dist(g.player,p)<.1,'arrive');};
const board=W.maps.meadow.services.find(x=>x.id==='field_board');
const store=()=>{const data=new Map;return {data,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};};
function enter(g){go(g,W.maps.village.gates[0]);ok(C.interact(g,'east_gate'));}
function defeat(g,id){const w=g.world.find(x=>x.id===id);ok(C.visible(w)&&w.hp>0,'available target '+id);const p={x:w.x-.7,y:w.y};go(g,p);C.recall(g);tick(g,1);ok(C.lock(g,id));ok(C.attack(g));for(let i=0;i<1800&&w.hp&&C.active(g).hp;i++){C.step(g,.05,0,0,()=>.99);if(i%25===0){C.cast(g,0);C.cast(g,2);}}eq(w.hp,0,'defeated '+id);ok(C.active(g).hp>0);C.recall(g);return w;}
function claim(g){go(g,board);const d=F.status(g),coins=g.coins,items=g.aevin,n=g.field.completed;ok(d.ready);ok(F.claim(g));eq(g.coins,Math.min(999999,coins+d.coins));eq(g.aevin,Math.min(99999,items+d.aevin));eq(g.field,{active:null,marks:[],completed:n+1});ok(!F.claim(g));eq(g.coins,Math.min(999999,coins+d.coins));eq(g.aevin,Math.min(99999,items+d.aevin));}
for(const starter of ['kin_0001','kin_0002']){
 let g=C.create(starter);const st=store();ok(!F.accept(g,'hunt'),'remote');ok(!F.claim(g));enter(g);go(g,board);ok(C.interact(g,board.id));ok(!F.accept(g,'constructor'),'invalid mission');g.paused=true;ok(!F.accept(g,'hunt'));g.paused=false;ok(F.accept(g,'hunt'));ok(!F.accept(g,'survey'),'one at a time');eq(F.status(g).count,0);ok(!F.claim(g),'incomplete');eq(g.quest.stage,0,'independent chapter');
 let w=defeat(g,'wild-1');eq(g.field.marks,['wild-1']);ok(!F.defeated(g,w),'same point ignored');ok(!F.claim(g),'away from board');C.save(st,g);g=C.load(st);eq(g.field.marks,['wild-1']);eq(g.field.active,'hunt');defeat(g,'wild-1');eq(g.field.marks,['wild-1'],'same spawn after reload still ignored');
 // Combat fixture replenishes HP to isolate mission counting, not an in-game healing feature.
 C.active(g).hp=C.ownedStats(C.active(g)).hp;
 defeat(g,'wild-2');eq(g.field.marks,['wild-1','wild-2']);eq(F.marker(g).id,'field_board');const pending=C.snapshot(g);eq(C.snapshot(IO.decode(IO.encode(g)).game),pending);claim(g);C.save(st,g);g=C.load(st);eq(g.field.completed,1);ok(!F.claim(g),'no reward after reload');
 ok(F.accept(g,'bond'));ok(F.cancel(g));eq(g.field,{active:null,marks:[],completed:1});ok(F.accept(g,'survey'));ok(!C.interact(g,'survey_ridge'),'remote survey');ok(!F.interact(g,'survey_ridge'),'direct remote survey');const ridge=W.maps.meadow.services.find(x=>x.id==='survey_ridge'),shore=W.maps.meadow.services.find(x=>x.id==='survey_shore');eq(F.marker(g).id,'survey_ridge');go(g,ridge);ok(C.interact(g,ridge.id));eq(F.status(g).count,1);ok(C.interact(g,ridge.id));eq(F.status(g).count,1);ok(C.setTime(g,22*60));eq(F.status(g).count,1);C.save(st,g);g=C.load(st);eq(F.marker(g).id,'survey_shore');go(g,shore);ok(C.interact(g,shore.id));eq(F.status(g).count,2);claim(g);
 // Actual KO / Bond with a new renewable night slot; first recruit guarantee unchanged.
 ok(F.accept(g,'bond'));C.active(g).hp=C.ownedStats(C.active(g)).hp;w=defeat(g,'field-night-1');go(g,{x:w.x-.65,y:w.y});ok(C.lock(g,w.id));ok(C.bond(g,()=>.99));eq(g.field.marks,[w.id]);eq(g.roster[1].species,'kin_0009');const renewal=C.snapshot(g).renewals.find(r=>r.id===w.id);ok(renewal.remaining>89.9);claim(g);C.save(st,g);g=C.load(st);eq(g.field.completed,3);ok(F.accept(g,'bond'));ok(F.cancel(g));
 console.log(starter,'hunt, survey, recruit mission PASS');
}
// New slots remain renewable and obey original clock/KO rules, even when legacy captures are gone.
for(const [id,condition,minutes] of [['field-day-1','day',480],['field-night-1','night',1320],['field-rain-1','rain',1800]]){
 let g=C.create('kin_0001');enter(g);g.worldMinutes=minutes;L.refresh(g);let w=g.world.find(z=>z.id===id);ok(C.visible(w),condition+' visible');go(g,board);ok(F.accept(g,'bond'));w=defeat(g,id);go(g,{x:w.x-.65,y:w.y});ok(C.lock(g,w.id));ok(C.bond(g,()=>0));eq(F.status(g).count,1);const s=C.snapshot(g);ok(s.renewals.some(r=>r.id===id));ok(!s.captured.includes(id));g=C.restore(s);w=g.world.find(z=>z.id===id);ok(!C.visible(w));const remaining=C.snapshot(g).renewals.find(r=>r.id===id).remaining;ok(C.setTime(g,(L.clock(g.worldMinutes).minute+1)%1440));eq(C.snapshot(g).renewals.find(r=>r.id===id).remaining,remaining);g.paused=true;tick(g,100);eq(C.snapshot(g).renewals.find(r=>r.id===id).remaining,remaining);g.paused=false;tick(g,91);ok(!w.captured);eq(w.hp,C.wildHP(w));eq(F.status(g).count,1);
}
// Migration and malformed state; no duplicate reward, no inventory merge.
{
 const g=C.create('kin_0001');const snap=C.snapshot(g);const old={...snap,v:7};delete old.field;old.coins=28;old.aevin=4;old.quest={stage:4};old.social.relations.guide.points=8;const raw=JSON.stringify(old),st=store();st.setItem(C.V7,raw);const a=C.load(st);eq(a.field,F.init());eq(a.coins,28);eq(a.aevin,4);eq(a.quest.stage,4);eq(a.social.relations.guide.points,8);C.save(st,a);eq(st.getItem(C.V7),raw);eq(C.snapshot(C.load(st)),C.snapshot(a));eq(IO.decode(raw).sourceVersion,7);eq(C.snapshot(IO.decode(raw).game),C.snapshot(a));
 for(const field of [null,{}, {active:null,marks:['wild-1'],completed:0},{active:'missing',marks:[],completed:0},{active:'constructor',marks:[],completed:0},{active:'hunt',marks:['wild-1','wild-1'],completed:0},{active:'hunt',marks:['echo_guardian'],completed:0},{active:'hunt',marks:['wild-1','wild-2','wild-3'],completed:0},{active:'survey',marks:['wild-1'],completed:0},{active:'bond',marks:['wild-1','wild-2'],completed:0},{active:null,marks:[],completed:-1},{active:'hunt',marks:[],completed:1000000}])bad(()=>C.restore({...snap,field}),'bad mission');
 bad(()=>C.restore({...old,renewals:[{id:'field-day-1',remaining:30}]}));
}
// Reward caps, wrong event types, failed Bond, and combat gates.
{
 let g=C.create('kin_0002');enter(g);go(g,board);ok(F.accept(g,'bond'));let w=defeat(g,'wild-1');go(g,{x:w.x-.65,y:w.y});ok(C.lock(g,w.id));ok(C.bond(g,()=>0));claim(g);ok(F.accept(g,'bond'));w=defeat(g,'wild-2');go(g,{x:w.x-.65,y:w.y});ok(C.lock(g,w.id));const av=g.aevin;ok(!C.bond(g,()=>.99));eq(g.aevin,av-1);eq(F.status(g).count,0);ok(C.bond(g,()=>0));eq(F.status(g).count,1);go(g,board);g.coins=999998;g.aevin=99999;g.repeat=true;ok(!F.claim(g));ok(!F.cancel(g));g.repeat=false;claim(g);eq(g.coins,999999);eq(g.aevin,99999);
}
console.log('FIELD MISSIONS PASS',count,'assertions');
