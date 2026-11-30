(function(root){'use strict';
// CP005 candidate balance; species and form IDs from atlas-v1. No rarity multiplier at maturity.
const D=root.AEVORIA_DATA,MAX_LEVEL=60,STORAGE_MAX=120,MASTERY_LEVEL=20,RENEW_SECONDS=90;
const rarityCosts={common:400,uncommon:340,rare:280,legendary:200};
const formNames={kin_0001:['Moffi','Mofflu','Moffaire'],kin_0002:['Peepi','Brooster','Galladius'],kin_0025:['Padpire','Maxipire']};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const xpNext=level=>level>=MAX_LEVEL?0:50+10*level+2*level*level;
const masteryCost=id=>rarityCosts[D.species[id].rarity];
function budget(id,level=1,mastery=0){const s=D.species[id],start=D.rarityStart[s.rarity],x=level<MASTERY_LEVEL?0:clamp(mastery/masteryCost(id),0,1);return (start+(100-start)*(1-(1-x)**2))*(.25+.75*(level-1)/59);}
function stats(id,level=1,mastery=0){const s=D.species[id],b=budget(id,level,mastery);return Object.fromEntries(D.statKeys.map((k,i)=>[k,Math.round(D.conversion[k].base+D.conversion[k].per_point*b*D.roles[s.role][i]/100)]));}
function forms(id){return (formNames[id]??[D.species[id].label]).map((label,i)=>({id:id+'_f'+(i+1),label,stage:i+1,level:i===0?1:id==='kin_0025'?32:i*20}));}
function label(k){return (k.alpha?'Alpha ':'')+(forms(k.species).find(f=>f.id===k.form)?.label??D.species[k.species].label);}
function gain(k,xp,participation=false){if(!Number.isInteger(xp)||xp<0)throw Error('invalid XP');const before=stats(k.species,k.level,k.mastery).hp,eligible=k.level>=MASTERY_LEVEL;const oldLevel=k.level,oldMastery=k.mastery;k.xp+=xp;while(k.level<MAX_LEVEL&&k.xp>=xpNext(k.level)){k.xp-=xpNext(k.level);k.level++;}if(k.level===MAX_LEVEL)k.xp=0;if(participation&&eligible)k.mastery=Math.min(masteryCost(k.species),k.mastery+1);if(k.hp>0)k.hp=Math.min(stats(k.species,k.level,k.mastery).hp,k.hp+stats(k.species,k.level,k.mastery).hp-before);return {levels:k.level-oldLevel,mastery:k.mastery-oldMastery};}
function validOwned(k){return Number.isInteger(k.mastery)&&k.mastery>=0&&k.mastery<=masteryCost(k.species)&&(k.level>=MASTERY_LEVEL||k.mastery===0)&&forms(k.species).some(f=>f.id===k.form&&f.level<=k.level)&&Number.isInteger(k.xp)&&k.xp>=0&&(k.level===MAX_LEVEL?k.xp===0:k.xp<xpNext(k.level));}
const RARE_ID='kin_0025',RARE_SPAWN='rare-padpire-1',RARE_INTERVAL=90,RARE_CHANCE=.03;
const traits=Object.freeze({super_absorb:'Super Absorb',leak_proof:'Leak Proof',last_protection:'Last Protection'});
const seedNext=s=>(Math.imul(s,1664525)+1013904223)>>>0;
function rareInit(seed=(Math.random()*4294967296)>>>0){return {seed:seed>>>0,remaining:0,found:false};}
function rareValid(r){return !!r&&Number.isInteger(r.seed)&&r.seed>=0&&r.seed<=4294967295&&Number.isFinite(r.remaining)&&r.remaining>=0&&r.remaining<=RARE_INTERVAL&&typeof r.found==='boolean';}
function rareAdvance(g,dt,clock){const r=g.rare,w=g.worlds.riverbank.find(z=>z.id===RARE_SPAWN);if(g.scene!=='riverbank'||clock.phase!=='night'||r.found||w.captured)return false;r.remaining=Math.max(0,r.remaining-dt);if(r.remaining>0)return false;r.seed=seedNext(r.seed);r.remaining=RARE_INTERVAL;r.found=r.seed/4294967296<RARE_CHANCE;return r.found;}
function chooseTrait(seed,id){return Object.keys(traits)[((Math.imul((seed^id)>>>0,2654435761)>>>0)%3)];}
function traitLabel(k){return traits[k.trait]??'';}
root.AevoriaProgression={RARE_ID,RARE_SPAWN,RARE_INTERVAL,RARE_CHANCE,traits,rareInit,rareValid,rareAdvance,chooseTrait,traitLabel,MAX_LEVEL,STORAGE_MAX,MASTERY_LEVEL,RENEW_SECONDS,xpNext,masteryCost,budget,stats,forms,label,gain,validOwned};
})(globalThis);
