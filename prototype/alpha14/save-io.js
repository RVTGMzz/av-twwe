(function(root){'use strict';
const C=root.AevoriaCore,MAX_TEXT=262144,FORMAT='aevoria-portable-save',BEFORE=C.SAVE+'.before-import';
function encode(g){const state=C.snapshot(g);C.restore(state);return JSON.stringify({format:FORMAT,formatVersion:1,state},null,2);}
function decode(raw){if(typeof raw!=='string'||raw.length>MAX_TEXT||!raw.trim())throw Error('Save rỗng hoặc quá lớn (tối đa 256K ký tự).');let parsed;try{parsed=JSON.parse(raw.replace(/^\uFEFF/,''));}catch{throw Error('Không đọc được JSON.');}if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw Error('Save không hợp lệ.');if(Object.hasOwn(parsed,'format')){if(parsed.format!==FORMAT||parsed.formatVersion!==1)throw Error('Định dạng save không được hỗ trợ.');parsed=parsed.state;}try{const g=C.restore(parsed);return {game:g,sourceVersion:parsed.v};}catch{throw Error('Dữ liệu save không hợp lệ hoặc phiên bản chưa hỗ trợ.');}}
function preview(result){const g=result.game;return {version:result.sourceVersion,location:C.map(g).name,starter:[...g.roster,...g.sanctuary].find(k=>k.id==='owned-1').species,party:g.roster.length,storage:g.sanctuary.length,coins:g.coins,aevin:g.aevin,chapter:g.quest.stage,day:root.AevoriaLiving.clock(g.worldMinutes).day};}
// Parse first. Preserve the current validated game before replacing its primary save.
// A storage error never swaps the caller's in-memory game. Previous version keys stay untouched.
function replace(storage,current,raw){const result=decode(raw);if(current){const previous=encode(current);storage.setItem(BEFORE,previous);}C.save(storage,result.game);return result.game;}
function previous(storage){const raw=storage.getItem(BEFORE);if(!raw)throw Error('Chưa có bản sao trước khi nhập.');decode(raw);return raw;}
root.AevoriaSaveIO={encode,decode,preview,replace,previous,MAX_TEXT,FORMAT,BEFORE};
})(globalThis);
