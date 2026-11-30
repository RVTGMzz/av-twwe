// Actual deterministic simulation paths, plus save/edge fixtures. No browser claims.
const assert=require('node:assert/strict');for(const f of ['catalog','world','living','progression','chronicle','social','field','core'])require('./'+f+'.js');
const C=AevoriaCore,W=AevoriaWorld,L=AevoriaLiving,Q=AevoriaChronicle;let n=0;
const ok=(x,m)=>{assert.ok(x,m);n++},eq=(x,y,m)=>{assert.deepEqual(x,y,m);n++},throws=(f,m)=>{assert.throws(f,undefined,m);n++};
const step=(g,t)=>{for(let i=0;i<Math.ceil(t/.05);i++)C.step(g,.05,0,0,()=>.99)};
function go(g,p){ok(C.movePlayer(g,p),'route accepted');for(let i=0;i<1800&&g.playerRoute.length;i++)C.step(g,.05,0,0,()=>.99);ok(C.distance(g.player,p)<.12,'arrived at '+JSON.stringify(p));}
function obj(g,id){return W.interactables(C.context(g)).find(x=>x.id===id);}
function interact(g,id){const p=obj(g,id);ok(p,'object exists '+id);go(g,p);ok(C.interact(g,id),'interact '+id+' '+g.message);}
function fight(g,w){go(g,{x:w.x-1,y:w.y});ok(C.lock(g,w.id),'lock');ok(C.attack(g),'attack');for(let i=0;i<2400&&w.hp&&C.active(g).hp;i++){C.step(g,.025,0,0,()=>.99);if(i%40===0){C.cast(g,0);C.cast(g,1);C.cast(g,2);}}eq(w.hp,0,'defeat '+w.id);ok(C.active(g).hp>0,'survive '+w.id);}
function storage(){const m=new Map;return {m,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};}
for(const starter of ['kin_0001','kin_0002']){
 let g=C.create(starter),st=storage();eq(g.quest.stage,0);eq(Q.marker(g).id,'guide');ok(!C.interact(g,'relic'));ok(!C.visible(g.worlds.ruins[0]));
 // Free exploration before quest, but ruins locked.
 interact(g,'east_gate');eq(g.quest.stage,0);go(g,obj(g,'ruins_gate'));ok(!C.interact(g,'ruins_gate'));eq(g.scene,'meadow');interact(g,'west_gate');interact(g,'guide');eq(g.quest.stage,1);interact(g,'guide');eq(g.quest.stage,1);
 interact(g,'east_gate');eq(g.quest.stage,2);const wild=g.world.find(w=>w.id==='wild-2');fight(g,wild);eq(g.quest.stage,3);go(g,{x:wild.x-.6,y:wild.y});ok(C.bond(g,()=>0));eq(g.quest.stage,4);eq(g.roster.length,2);ok(!C.bond(g,()=>0));
 interact(g,'west_gate');interact(g,'heal');eq(g.quest.stage,5);interact(g,'heal');eq(g.quest.stage,5);interact(g,'east_gate');eq(Q.marker(g).id,'ruins_gate');interact(g,'ruins_gate');eq(g.scene,'ruins');eq(g.quest.stage,6);const w=g.world[0];ok(!C.visible(w));eq(Q.marker(g).id,'relic');interact(g,'relic');eq(g.quest.stage,7);ok(C.visible(w));eq(w.hp,C.wildHP(w));ok(!C.interact(g,'relic'),'no skipping guardian');eq(g.quest.stage,7);
 C.save(st,g);g=C.load(st);eq(g.quest.stage,7);eq(g.scene,'ruins');ok(C.visible(g.world[0]));eq(g.world[0].hp,C.wildHP(g.world[0]));
 const coins=g.coins,aevin=g.aevin,roster=g.roster.length,xp=C.active(g).xp;fight(g,g.world[0]);eq(g.quest.stage,8);ok(!C.visible(g.world[0]));eq(g.coins,coins,'no repeatable guardian coins');eq(C.active(g).xp,xp,'no repeatable guardian XP');ok(!C.bond(g,()=>0));eq(g.roster.length,roster);eq(g.aevin,aevin);C.save(st,g);g=C.load(st);eq(g.quest.stage,8);ok(!C.visible(g.world[0]));interact(g,'relic');eq(g.quest.stage,9);ok(g.message.includes('Đếm ngược'));interact(g,'ruins_exit');interact(g,'west_gate');interact(g,'guide');eq(g.quest.stage,10);eq(g.coins,coins+20);eq(g.aevin,aevin+3);const snap=C.snapshot(g);C.save(st,g);g=C.load(st);eq(C.snapshot(g),snap);interact(g,'guide');eq(g.quest.stage,10);eq(g.coins,snap.coins);eq(g.aevin,snap.aevin);eq(Q.marker(g),null);interact(g,'east_gate');interact(g,'ruins_gate');ok(!C.visible(g.world[0]));eq(Q.marker(g),null);console.log(starter,'full Chronicle 01 PASS');
}
// If a KO expires before the first Bond, the marker still guides toward a living Kin.
{const g=C.create('kin_0001');interact(g,'guide');interact(g,'east_gate');g.quest.stage=3;ok(Q.marker(g)?.hp>0,'expired KO fallback targets living wild');}
// Existing captured Kin can satisfy Bond objective; no new capture cost, full storage safe.
let g=C.create('kin_0001');interact(g,'guide');interact(g,'east_gate');g.quest.stage=3;g.roster.push({id:'owned-2',species:'kin_0004',level:1,xp:0,hp:30,mastery:0,form:'kin_0004_f1',cd:{},guardUntil:0});g.nextId=3;const aevin=g.aevin;interact(g,'scout');eq(g.quest.stage,4);eq(g.aevin,aevin);
// Restore legacy v4 unchanged except quest init; invalid stage/scene rejected, save key preserved.
const v4=C.snapshot(g);v4.v=4;delete v4.quest;const st=storage();st.setItem(C.V4,JSON.stringify(v4));const old=st.getItem(C.V4);g=C.load(st);eq(g.quest.stage,0);eq(g.roster.length,2);eq(g.aevin,aevin);eq(g.scene,'meadow');eq(g.worldMinutes,v4.worldMinutes);C.save(st,g);eq(st.getItem(C.V4),old);const good=C.snapshot(g);for(const quest of [null,{}, {stage:-1},{stage:11},{stage:1.5},{stage:'2'},{stage:9,claimed:false}])throws(()=>C.restore({...good,quest}),'reject malformed quest');throws(()=>C.restore({...good,scene:'ruins',player:{x:3.5,y:8.5,dir:'e'}}));throws(()=>C.restore({...good,captured:['echo_guardian']}));
// Stage and reward are saved together; recovery of a completed backup does not grant again.
g.quest.stage=9;g.scene='village';g.world=g.worlds.village;L.enter(g);interact(g,'guide');C.save(st,g);const final=C.snapshot(g);C.save(st,g);st.setItem(C.SAVE,'bad');g=C.load(st);eq(C.snapshot(g),final);interact(g,'guide');eq(g.coins,final.coins);eq(g.aevin,final.aevin);eq(g.quest.stage,10);
console.log('CHRONICLE PASS',n,'assertions');
