'use strict';
const assert=require('node:assert/strict');for(const f of ['catalog','world','living','progression','chronicle','social','field','core'])require('./'+f+'.js');
const C=AevoriaCore,L=AevoriaLiving;let n=0;
const ok=(v,m)=>{assert.ok(v,m);n++},eq=(a,b,m)=>{assert.deepEqual(a,b,m);n++};
function tick(g,s){for(let i=0;i<Math.ceil(s/.025);i++)C.step(g,.025,0,0,()=>.99);}
function setup(boss=false){const g=C.create('kin_0001');g.scene=boss?'ruins':'meadow';g.world=g.worlds[g.scene];g.quest.stage=boss?7:2;const w=g.world[boss?0:1];g.player={x:w.x-2,y:w.y,dir:'e'};g.kin={x:w.x-1,y:w.y};L.refresh(g);w.aggro=true;return {g,w,a:C.active(g)};}
{const {g,w,a}=setup();tick(g,.05);const q=C.wildCombat(g,w).intent;ok(q&&q.label==='Arc Shot');const hp=a.hp;g.paused=true;tick(g,2);eq(w.intent,q);eq(a.hp,hp);g.paused=false;g.kin.x=q.x-1.6;g.player.x=g.kin.x;tick(g,1);eq(a.hp,hp,'fixed telegraph dodge');ok(!C.wildCombat(g,w).intent);}
{const {g,w,a}=setup();tick(g,.05);const hp=a.hp;tick(g,1);ok(a.hp<hp,'remaining inside takes damage');}
{const {g,w,a}=setup(true);tick(g,.05);eq(C.wildCombat(g,w).phase,1);eq(w.intent.label,'Echo Burst');w.cast=null;w.intent=null;w.hp=Math.floor(C.wildHP(w)*.5);w.ready=0;tick(g,.05);eq(C.wildCombat(g,w).phase,2);eq(w.intent.label,'Aevra Pulse II');eq(w.intent.x,w.x);eq(w.intent.radius,2.5);ok(!C.bondInfo(g).eligible);}
{const {g,w,a}=setup(true);w.stagger=90;w.hp=C.wildHP(w);C.lock(g,w.id);ok(C.cast(g,0));tick(g,.5);ok(C.wildCombat(g,w).broken,'active hit breaks stagger');eq(w.cast,null);const until=w.staggerUntil;g.ready=0;a.cd={};ok(C.cast(g,0));tick(g,.5);eq(w.staggerUntil,until,'immunity prevents chain');eq(w.stagger,0);tick(g,1.7);ok(!C.wildCombat(g,w).broken);ok(C.wildCombat(g,w).immune);}
{const {g,w}=setup();tick(g,.05);g.player.x=2;tick(g,.05);eq(w.cast,null,'out of leash cancels intent');eq(w.intent,null);}
{const g=C.create('kin_0002'),s=C.snapshot(g),old={...s,v:11};delete old.expedition;const store=new Map([[C.A13,JSON.stringify(old)]]),st={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};const loaded=C.load(st);eq(C.snapshot(loaded),{...s,chroma:C.chromaInit(),family:loaded.family});C.save(st,loaded);ok(store.has(C.SAVE));eq(store.get(C.A13),JSON.stringify(old));}
console.log('Wild combat: '+n+' checks PASS');