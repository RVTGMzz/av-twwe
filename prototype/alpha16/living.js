(function(root){'use strict';
const W=root.AevoriaWorld;
// World time is separate from simulation/combat time. No Date.now or offline catch-up.
const MIN_PER_SECOND=.5, START=8*60, MAX=1e9;
const phases={dawn:'Bình minh',day:'Ban ngày',dusk:'Hoàng hôn',night:'Ban đêm'};
const weatherNames={clear:'Trời quang',cloudy:'Nhiều mây',rain:'Mưa'};
function validTime(v){return Number.isFinite(v)&&v>=0&&v<=MAX;}
function weather(day,hour){const slot=Math.floor(hour/6);const r=((Math.imul(day,1103515245)^Math.imul(slot+1,2654435761))>>>0)%100;return r<50?'clear':r<75?'cloudy':'rain';}
function clock(n){if(!validTime(n))throw Error('invalid world clock');const whole=Math.floor(n+1e-7),day=Math.floor(whole/1440)+1,minute=whole%1440,hour=Math.floor(minute/60),phase=hour<6||hour>=20?'night':hour<8?'dawn':hour<18?'day':'dusk',w=weather(day,hour);return {day,minute,hour,phase,phaseLabel:phases[phase],weather:w,weatherLabel:weatherNames[w],text:`${String(hour).padStart(2,'0')}:${String(minute%60).padStart(2,'0')}`};}
function eligible(condition,c){switch(condition??'any'){case 'any':return true;case 'day':return c.phase!=='night';case 'night':return c.phase==='night';case 'rain':return c.weather==='rain';default:return false;}}
function visible(w){return !w.captured&&w.present!==false;}
function refresh(g){const c=clock(g.worldMinutes);for(const [scene,ws] of Object.entries(g.worlds)){for(const z of ws){if(z.elite){const remaining=g.expedition?.timers[z.elite]??0;const ko=z.elite==='alpha'&&z.hp===0&&z.koUntil>g.t&&!z.captured;z.present=g.quest.stage===10&&(!z.captured&&((remaining<=0&&z.hp>0)||ko));if(!z.present&&scene===g.scene&&g.target===z.id){g.target=null;g.repeat=false;}continue;}if(z.story){z.present=!!root.AevoriaChronicle?.storyVisible(g,z);if(!z.present&&scene===g.scene&&g.target===z.id){g.target=null;g.repeat=false;}continue;}const engaged=scene===g.scene&&(z.aggro||z.cast!==null||(g.target===z.id&&g.repeat)||g.cast?.id===z.id);const ko=z.hp===0&&z.koUntil>g.t;z.present=!z.captured&&((eligible(z.condition,c)&&(!z.rare||g.rare?.found))||engaged||ko);if(scene===g.scene&&g.target===z.id&&!visible(z)){g.target=null;g.repeat=false;}}}}
// Locations are walkable candidate waypoints. Services are independent from NPC schedules.
const schedule={
 guide:{dawn:{x:6.5,y:5.5,activity:'Đón bình minh'},day:{x:8.5,y:5.5,activity:'Hướng dẫn tân thủ'},dusk:{x:10.5,y:8.5,activity:'Dạo quanh làng'},night:{x:6.5,y:14.5,activity:'Nghỉ chân'}},
 keeper:{dawn:{x:3.5,y:5.5,activity:'Kiểm tra Kinwell'},day:{x:8.5,y:12.5,activity:'Chăm sóc Kin'},dusk:{x:7.5,y:5.5,activity:'Trở về Kinwell'},night:{x:3.5,y:11.5,activity:'Nghỉ chân'}},
 scout:{dawn:{x:7.5,y:5.5,activity:'Quan sát đồng cỏ'},day:{x:7.5,y:5.5,activity:'Tuần tra đường mòn'},dusk:{x:22.5,y:8.5,activity:'Kiểm tra bờ hồ'},night:{x:5.5,y:10.5,activity:'Canh đường về làng'}}
};
function npcGoal(id,c){return schedule[id]?.[c.phase];}
function initNpcs(g){const c=clock(g.worldMinutes);g.npcWorlds=Object.fromEntries(Object.values(W.maps).map(m=>[m.id,m.npcs.map(n=>({...n,...npcGoal(n.id,c)}))]));}
function npcs(g){return g.npcWorlds[g.scene];}
function context(g){return {...W.map(g.scene),npcs:npcs(g)};}
function enter(g){const c=clock(g.worldMinutes);for(const n of npcs(g)){const q=npcGoal(n.id,c);if(q)Object.assign(n,q);}refresh(g);}
function advance(g,dt){g.worldMinutes=Math.min(MAX,g.worldMinutes+dt*MIN_PER_SECOND);const c=clock(g.worldMinutes),m=W.map(g.scene);for(const n of npcs(g)){const q=npcGoal(n.id,c);if(!q)continue;n.activity=q.activity;if(W.dist(n,q)>.03)W.steer(m,n,q,1.8,dt);}refresh(g);}
function nextTime(n,minute){if(!validTime(n)||!Number.isInteger(minute)||minute<0||minute>=1440)return null;const now=Math.floor(n+1e-7),dayStart=Math.floor(now/1440)*1440;if(minute===now%1440)return n;let next=dayStart+minute;if(next<now)next+=1440;return next<=MAX?next:null;}
function lighting(n){const c=clock(n),h=c.minute/60;let night=0,warm=0;if(h<6||h>=20)night=.28;else if(h<8){night=.28*(8-h)/2;warm=.09*Math.sin(Math.PI*(h-6)/2);}else if(h>=18){night=.28*(h-18)/2;warm=.11*Math.sin(Math.PI*(h-18)/2);}return {night,warm,cloud:c.weather==='clear'?0:c.weather==='rain'?.12:.07};}
root.AevoriaLiving={MIN_PER_SECOND,START,MAX,validTime,clock,weather,eligible,visible,refresh,schedule,npcGoal,initNpcs,npcs,context,enter,advance,nextTime,lighting};
})(globalThis);
