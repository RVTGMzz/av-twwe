(function(root){'use strict';
const W=root.AevoriaWorld,L=root.AevoriaLiving;
const TALK_WAIT=45,GIFT_WAIT=60,DATE_WAIT=120,MAX=100,GIFT_MAX=99,INVITE_POINTS=60,INVITE_TALKS=3;
// Candidate adult profiles; relationship options are independent of player gender.
const profiles={
 guide:{name:'Lio',age:25,scene:'village',favorite:'tea',bio:'Người hướng dẫn thích khám phá và ghi chép về Aevra.',topics:['Cậu có biết không? Mỗi lần đi qua đồng cỏ, tớ lại tìm thấy một thứ mới.','Tớ đang ghi chép về những di tích quanh Frontier. Chỗ nào cũng có chuyện để kể!','Có người chịu nghe tớ kể chuyện dài dòng thế này, vui thật.'],invite:'Lio: Tớ cũng muốn tìm hiểu cậu hơn. Hẹn hò nhé!',date:'Lio: Lần tới mình cùng ngắm mây ở rìa làng nhé. Hôm nay được nói chuyện với cậu là đủ vui rồi.'},
 keeper:{name:'Mira',age:26,scene:'village',favorite:'ribbon',bio:'Người chăm sóc Kin, thích những món quà nhỏ tự tay chuẩn bị.',topics:['Một Kin khỏe mạnh còn cần được nghỉ ngơi, không chỉ luyện tập đâu nhé.','Hôm nay Kinwell yên ắng quá. Cậu kể cho mình nghe chuyến đi vừa rồi được không?','Mình rất vui mỗi khi thấy cậu và các Kin bình an trở về.'],invite:'Mira: Mình cũng có cảm tình với cậu. Mình muốn thử hẹn hò!',date:'Mira: Mình muốn có một buổi dạo quanh làng thật thong thả. Không cần vội, cứ tận hưởng thời gian bên nhau.'},
 scout:{name:'Aren',age:27,scene:'meadow',favorite:'snack',bio:'Người tuần tra đồng cỏ, thích những chuyến đi và đồ ăn nhẹ.',topics:['Đồng cỏ trông yên bình, nhưng quan sát kỹ thì luôn có điều bất ngờ.','Tớ có vài đường mòn yêu thích. Khi rảnh sẽ chỉ cậu nhé.','Có cậu cùng trò chuyện sau buổi tuần tra, ngày hôm nay nhẹ nhàng hẳn.'],invite:'Aren: Tớ cũng thích cậu. Nếu cậu muốn, mình thử hẹn hò nhé!',date:'Aren: Có khi lần tới mình mang đồ ăn nhẹ ra đồng cỏ, chỉ ngồi nghe tiếng gió thôi.'}
};
const gifts={tea:{name:'Trà thảo mộc',price:4},ribbon:{name:'Dải ruy băng',price:6},snack:{name:'Bánh đường mòn',price:5}};
const ids=Object.keys(profiles),giftIds=Object.keys(gifts),own=(o,k)=>Object.hasOwn(o,k);
function init(){return {gifts:Object.fromEntries(giftIds.map(id=>[id,0])),relations:Object.fromEntries(ids.map(id=>[id,{points:0,talks:0,dating:false,dates:0,talkWait:0,giftWait:0,dateWait:0}]))};}
function exact(o,keys){return !!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>own(o,k));}
function integer(n,min,max){return Number.isInteger(n)&&n>=min&&n<=max;}
function timer(n,max){return Number.isFinite(n)&&n>=0&&n<=max;}
function valid(s){if(!exact(s,['gifts','relations'])||!exact(s.gifts,giftIds)||!exact(s.relations,ids)||!giftIds.every(k=>integer(s.gifts[k],0,GIFT_MAX)))return false;let dating=0;for(const id of ids){const r=s.relations[id];if(!exact(r,['points','talks','dating','dates','talkWait','giftWait','dateWait'])||!integer(r.points,0,MAX)||!integer(r.talks,0,10000)||typeof r.dating!=='boolean'||!integer(r.dates,0,10000)||!timer(r.talkWait,TALK_WAIT)||!timer(r.giftWait,GIFT_WAIT)||!timer(r.dateWait,DATE_WAIT))return false;if(r.dating){dating++;if(r.points<INVITE_POINTS||r.talks<INVITE_TALKS)return false;}}return dating<=1;}
function clone(s){return {gifts:{...s.gifts},relations:Object.fromEntries(ids.map(id=>[id,{...s.relations[id]}]))};}
function advance(g,dt){for(const r of Object.values(g.social.relations))for(const key of ['talkWait','giftWait','dateWait'])r[key]=Math.max(0,r[key]-dt);}
function rank(r){return r.dating?'Đang hẹn hò':r.points>=50?'Bạn thân':r.points>=20?'Bạn bè':r.points>0?'Quen biết':'Chưa quen';}
function nearby(g,id){return W.nearby(L.context(g),g.player).find(n=>n.kind==='npc'&&n.id===id);}
function safe(g){return !g.paused&&!root.AevoriaCore.fighting(g);}
function check(g,id,action,gift){if(!own(profiles,id))return 'NPC không hợp lệ.';if(!safe(g))return 'Chỉ tương tác xã hội ngoài giao tranh và khi không tạm dừng.';if(!nearby(g,id))return 'Đến gần '+profiles[id].name+' để tương tác.';const r=g.social.relations[id];if(action==='talk')return null;if(action==='end')return r.dating?null:'Hai người chưa hẹn hò.';
 if(L.clock(g.worldMinutes).phase==='night')return 'NPC đang nghỉ hoặc trực đêm. Hãy gặp lại vào ban ngày; không bị mất điểm.';
 if(action==='gift'){if(!own(gifts,gift)||!g.social.gifts[gift])return 'Chưa có món quà này.';if(r.giftWait>0)return 'NPC vừa nhận quà. Hãy trò chuyện hoặc khám phá thêm.';return null;}
 if(action==='invite'){if(r.dating)return 'Hai người đang hẹn hò.';if(ids.some(k=>g.social.relations[k].dating))return 'Hãy kết thúc mối quan hệ hiện tại trước nếu muốn bắt đầu mối quan hệ mới.';if(r.points<INVITE_POINTS||r.talks<INVITE_TALKS)return 'Cần 60 điểm thân thiết và ít nhất 3 cuộc trò chuyện có điểm.';return null;}
 if(action==='date'){if(!r.dating)return 'Hai người chưa hẹn hò.';if(r.dateWait>0)return 'Hãy gặp lại sau một lúc.';return null;}
 return 'Hành động không hợp lệ.';
}
function fail(g,message){g.message=message;return false;}
function act(g,id,action,gift){const reason=check(g,id,action,gift);if(reason)return fail(g,reason);const r=g.social.relations[id],p=profiles[id];if(action==='talk'){const i=r.talks%p.topics.length;g.message=p.name+': '+p.topics[i];if(r.talkWait===0){const old=r.points;r.points=Math.min(MAX,r.points+4);r.talks=Math.min(10000,r.talks+1);r.talkWait=TALK_WAIT;g.message+=' · Thân thiết +'+(r.points-old)+' (tối đa 100)';}else g.message+=' · Chưa tăng điểm lại.';return true;}
 if(action==='gift'){g.social.gifts[gift]--;const old=r.points;r.points=Math.min(MAX,r.points+(p.favorite===gift?12:6));r.giftWait=GIFT_WAIT;g.message=p.name+': '+(p.favorite===gift?'Ôi, đúng món mình thích! Cảm ơn cậu.':'Cảm ơn cậu, món quà dễ thương quá.')+' · Thân thiết +'+(r.points-old);return true;}
 if(action==='invite'){r.dating=true;g.message=p.invite;return true;}
 if(action==='date'){r.dates=Math.min(10000,r.dates+1);r.dateWait=DATE_WAIT;g.message=p.date;return true;}
 if(action==='end'){r.dating=false;r.dateWait=0;g.message=p.name+': Mình hiểu. Chúng ta vẫn có thể làm bạn.';return true;}
 return false;
}
function buyReason(g,id){if(!own(gifts,id))return 'Món quà không hợp lệ.';if(!safe(g)||g.scene!=='village'||!W.nearby(L.context(g),g.player).some(x=>x.id==='buy'))return 'Đến Aevin Mart ngoài giao tranh để mua quà.';if(g.social.gifts[id]>=GIFT_MAX)return 'Túi quà đã đầy.';if(g.coins<gifts[id].price)return 'Không đủ xu.';return null;}
function buy(g,id){const reason=buyReason(g,id);if(reason)return fail(g,reason);g.coins-=gifts[id].price;g.social.gifts[id]++;g.message='Đã mua '+gifts[id].name+'.';return true;}
root.AevoriaSocial={profiles,gifts,ids,giftIds,TALK_WAIT,GIFT_WAIT,DATE_WAIT,MAX,GIFT_MAX,INVITE_POINTS,INVITE_TALKS,init,valid,clone,advance,rank,nearby,check,act,buyReason,buy};
})(globalThis);
