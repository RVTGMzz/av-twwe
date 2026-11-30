(function(root){'use strict';
// CP005 candidate balance; species and form IDs from atlas-v1. No rarity multiplier at maturity.
const D=root.AEVORIA_DATA,MAX_LEVEL=60,STORAGE_MAX=120,MASTERY_LEVEL=20,RENEW_SECONDS=90;
const rarityCosts={common:400,uncommon:340,rare:280,legendary:200};
const formNames={kin_0001:['Moffi','Mofflu','Moffaire'],kin_0002:['Peepi','Brooster','Galladius']};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const xpNext=level=>level>=MAX_LEVEL?0:50+10*level+2*level*level;
const masteryCost=id=>rarityCosts[D.species[id].rarity];
function budget(id,level=1,mastery=0){const s=D.species[id],start=D.rarityStart[s.rarity],x=level<MASTERY_LEVEL?0:clamp(mastery/masteryCost(id),0,1);return (start+(100-start)*(1-(1-x)**2))*(.25+.75*(level-1)/59);}
function stats(id,level=1,mastery=0){const s=D.species[id],b=budget(id,level,mastery);return Object.fromEntries(D.statKeys.map((k,i)=>[k,Math.round(D.conversion[k].base+D.conversion[k].per_point*b*D.roles[s.role][i]/100)]));}
function forms(id){return (formNames[id]??[D.species[id].label]).map((label,i)=>({id:id+'_f'+(i+1),label,stage:i+1,level:i===0?1:i*20}));}
function label(k){return forms(k.species).find(f=>f.id===k.form)?.label??D.species[k.species].label;}
function gain(k,xp,participation=false){if(!Number.isInteger(xp)||xp<0)throw Error('invalid XP');const before=stats(k.species,k.level,k.mastery).hp,eligible=k.level>=MASTERY_LEVEL;const oldLevel=k.level,oldMastery=k.mastery;k.xp+=xp;while(k.level<MAX_LEVEL&&k.xp>=xpNext(k.level)){k.xp-=xpNext(k.level);k.level++;}if(k.level===MAX_LEVEL)k.xp=0;if(participation&&eligible)k.mastery=Math.min(masteryCost(k.species),k.mastery+1);if(k.hp>0)k.hp=Math.min(stats(k.species,k.level,k.mastery).hp,k.hp+stats(k.species,k.level,k.mastery).hp-before);return {levels:k.level-oldLevel,mastery:k.mastery-oldMastery};}
function validOwned(k){return Number.isInteger(k.mastery)&&k.mastery>=0&&k.mastery<=masteryCost(k.species)&&(k.level>=MASTERY_LEVEL||k.mastery===0)&&forms(k.species).some(f=>f.id===k.form&&f.level<=k.level)&&Number.isInteger(k.xp)&&k.xp>=0&&(k.level===MAX_LEVEL?k.xp===0:k.xp<xpNext(k.level));}
root.AevoriaProgression={MAX_LEVEL,STORAGE_MAX,MASTERY_LEVEL,RENEW_SECONDS,xpNext,masteryCost,budget,stats,forms,label,gain,validOwned};
})(globalThis);
