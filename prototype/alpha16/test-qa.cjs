'use strict';
const assert=require('node:assert/strict');
for(const f of ['catalog','world','living','progression','chronicle','social','field','core','save-io'])require('./'+f+'.js');
const C=AevoriaCore,W=AevoriaWorld,L=AevoriaLiving,IO=AevoriaSaveIO,R=AEVORIA_DATA.rules;
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++},eq=(a,b,m)=>{assert.deepEqual(a,b,m);checks++};
const tick=(g,n)=>{for(let i=0;i<n;i++)C.step(g,.025,0,0,()=>.99);};
function meadow(){const g=C.create('kin_0001');g.scene='meadow';g.world=g.worlds.meadow;L.enter(g);return g;}
// Regression: direct casts used to ignore the trainer-to-target leash, and
// windups could still deal damage after the trainer retreated.
{
 const g=meadow(),z=g.world.find(w=>w.id==='wild-2');g.player={x:8,y:6.6,dir:'e'};g.kin={x:15,y:6.6};C.lock(g,z.id);const hp=z.hp;
 ok(C.distance(g.player,z)>R.leash_tiles&&C.distance(g.kin,z)<5,'fixture');ok(!!C.attackReason(g));ok(!C.attack(g),'basic order rejected');ok(!C.cast(g,0),'direct skill rejected');eq(g.cast,null);eq(Object.keys(C.active(g).cd).length,0,'no cooldown for rejected cast');tick(g,20);eq(z.hp,hp,'no damage');
 g.player.x=12;g.kin={x:15,y:6.6};ok(C.cast(g,0),'near target accepts skill');const cd=C.active(g).cd.starter_ranged_flare;g.player.x=8;tick(g,20);eq(z.hp,hp,'retreat cancels committed hit');eq(g.cast,null);eq(C.active(g).cd.starter_ranged_flare,cd,'no cooldown refund');
}
// AoE must not spill outside the trainer leash, even with line of sight.
{
 const g=meadow(),z=g.world.find(w=>w.id==='wild-2'),other=g.world.find(w=>w.id==='wild-3');g.player={x:11.5,y:6.6,dir:'e'};g.kin={x:15.5,y:6.6};other.x=20.2;other.y=6.6;const hp=z.hp,otherHP=other.hp;
 ok(C.distance(g.player,z)<=8&&C.distance(g.player,other)>8);ok(C.distance(z,other)<=1.5);ok(C.lock(g,z.id));ok(C.cast(g,0));tick(g,20);ok(z.hp<hp,'primary takes damage');eq(other.hp,otherHP,'AoE excludes out-of-leash neighbor');
}
// A previously issued hold-position command cannot drag Kin beyond the leash.
{
 const g=meadow();g.player={x:8,y:7.5,dir:'e'};g.kin={x:8,y:7.5};ok(C.moveKin(g,{x:14,y:7.5}));g.player.x=4.5;tick(g,1);eq(g.moveTo,null);ok(C.distance(g.kin,g.player)<=8);
}
// A cached failed route is not a sticky failure when endpoints/map change.
{
 const map={id:'qa-disconnected',w:30,h:30,tiles:Array.from({length:30},(_,y)=>Array.from({length:30},(_,x)=>x===15?'rock':'grass'))},p={x:5.5,y:15.5},to={x:25.5,y:15.5};eq(W.route(map,p,to),null);
 for(let i=0;i<200;i++)ok(!W.steer(map,p,to,4.8,.025),'unreachable route');eq(p,{x:5.5,y:15.5});ok(W.steer(map,p,{x:9.5,y:15.5},4.8,.025),'new reachable endpoint');ok(p.x>5.5);
 const open={...map,tiles:map.tiles.map((row,y)=>row.map((v,x)=>x===15&&y===15?'grass':v))};ok(W.steer(open,p,to,4.8,.025),'replacement map rechecks route');
}
let seed=0x62aef021;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
// Sample actual map geometry: every interactable, spawn and 60 reproducible
// random pairs per map must have a collision-safe route.
let routeCases=0;
for(const m of Object.values(W.maps)){
 const candidates=[];for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(W.valid(m,{x:x+.5,y:y+.5}))candidates.push({x:x+.5,y:y+.5});
 const verify=(from,to)=>{const route=W.route(m,from,to);ok(route&&route.length>0,'route '+m.id);let at=from;for(const p of route){ok(W.valid(m,p)&&W.los(m,at,p),'clear segment');at=p;}ok(W.dist(at,to)<1e-8,'route reaches destination');routeCases++;};
 for(const o of [...W.interactables(m),...m.spawns])verify(m.entry,o);
 for(let i=0;i<60;i++)verify(candidates[Math.floor(rng()*candidates.length)],candidates[Math.floor(rng()*candidates.length)]);
}
// Seeded stress session: actual commands, mixed movement/casts/recalls and
// weather updates. Validate all persistent state periodically, not every frame.
let steps=0,roundtrips=0;for(const starter of ['kin_0001','kin_0002']){
 const g=C.create(starter);g.scene='meadow';g.world=g.worlds.meadow;g.player={...W.maps.meadow.entry};g.kin={x:g.player.x,y:g.player.y};L.enter(g);
 let dx=0,dy=0;const st=new Map(),storage={getItem:k=>st.get(k)??null,setItem:(k,v)=>st.set(k,v)};
 for(let i=0;i<12000;i++){
  if(i%40===0){const action=Math.floor(rng()*9);dx=0;dy=0;if(action===0){dx=rng()*2-1;dy=rng()*2-1;}else if(action===1){C.movePlayer(g,{x:.5+Math.floor(rng()*47),y:.5+Math.floor(rng()*29)});}else if(action===2){const z=g.world.filter(C.visible);if(z.length)C.lock(g,z[Math.floor(rng()*z.length)].id);}else if(action===3)C.attack(g);else if(action===4)C.cast(g,Math.floor(rng()*3));else if(action===5)C.recall(g);else if(action===6)C.bond(g,rng);else if(action===7)C.setTime(g,Math.floor(rng()*1440));else C.moveKin(g,{x:g.player.x+(rng()-.5)*5,y:g.player.y+(rng()-.5)*5});}
  C.step(g,.025,dx,dy,rng);steps++;
  if(i%100===0){ok(C.valid(g,g.player),'valid player');ok(C.valid(g,g.kin),'valid active Kin position');const ids=[...g.roster,...g.sanctuary].map(k=>k.id);eq(ids.length,new Set(ids).size,'owned IDs unique');ok(g.roster.some(k=>k.id===g.activeId),'active in party');for(const k of [...g.roster,...g.sanctuary])ok(k.hp>=0&&k.hp<=C.ownedStats(k).hp,'HP bounds');ok(g.aevin>=0&&g.coins>=0,'resource bounds');const snap=C.snapshot(g);C.save(storage,g);eq(C.snapshot(C.load(storage)),snap,'local save roundtrip');eq(C.snapshot(IO.decode(IO.encode(g)).game),snap,'portable roundtrip');roundtrips+=2;}
 }
}
console.log('GAMEPLAY QA PASS',checks,'assertions;',routeCases,'route cases;',steps,'simulation ticks;',roundtrips,'save roundtrips');
