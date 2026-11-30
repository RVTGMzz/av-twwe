(function(root){'use strict';
// Single authoritative stage; completed stages and rewards are derived, never independently claimed.
const TITLE='Chronicle 01 — Tiếng vọng dưới tầng mây';
const tasks=[
 ['Gặp Lio','village','guide','Tìm Lio ở làng Frontier và nghe lời giới thiệu.'],
 ['Bước ra thế giới','village','east_gate','Qua cổng phía đông đến đồng cỏ Frontier.'],
 ['Thử sức cùng Kin','meadow',null,'Ra lệnh cho Kin đánh bại một Kin hoang dã.'],
 ['Kết nối đầu tiên','meadow','scout','Bond một Kin đã KO, hoặc cho Aren xem Kin đã thu phục trước đó.'],
 ['Trở về Kinwell','village','heal','Trở về làng và dùng dịch vụ hồi phục Kinwell.'],
 ['Tìm nguồn tiếng vọng','meadow','ruins_gate','Đến cổng di tích phía đông đồng cỏ.'],
 ['Di tích thức tỉnh','ruins','relic','Đến gần và kiểm tra trụ Aevra.'],
 ['Thử thách cộng hưởng','ruins','echo_guardian','Đánh bại hình chiếu Aevra đang bảo vệ trụ.'],
 ['Thông điệp bị lãng quên','ruins','relic','Kiểm tra lại trụ sau khi hình chiếu tan biến.'],
 ['Mang tin về Frontier','village','guide','Trở về gặp Lio để báo cáo.'],
 ['Hết chương 01','village',null,'Tiếp tục khám phá tự do. Bí ẩn Aevra sẽ còn được mở rộng.']
];
const reward={coins:20,aevin:3};
function valid(s){return !!s&&Number.isInteger(s.stage)&&s.stage>=0&&s.stage<tasks.length&&Object.keys(s).length===1;}
function init(){return {stage:0};}
function task(g){const [name,scene,id,description]=tasks[g.quest.stage];return {name,scene,id,description,stage:g.quest.stage,total:tasks.length-1,complete:g.quest.stage===tasks.length-1};}
function advance(g,expected,message){if(g.quest.stage!==expected)return false;g.quest.stage++;g.message=message;return true;}
function npc(g,id){if(id==='guide'&&g.quest.stage===0)return advance(g,0,'Lio: Có một luồng Aevra lạ từ đồng cỏ. Hãy làm quen với Kin của cậu trước khi chúng ta điều tra.');if(id==='scout'&&g.quest.stage===3&&g.roster.length+g.sanctuary.length>1)return advance(g,3,'Aren: Cậu đã biết kết nối với Kin rồi! Về Kinwell nghỉ ngơi nhé.');if(id==='guide'&&g.quest.stage===9){g.coins=Math.min(999999,g.coins+reward.coins);g.aevin=Math.min(99999,g.aevin+reward.aevin);return advance(g,9,'Lio: Trụ biết tên cậu sao? Chuyện này không đơn giản… Hoàn thành Chronicle 01! +20 xu, +3 Aevin (tối đa theo giới hạn túi).');}return false;}
function entered(g){if(g.scene==='meadow')advance(g,1,'Đồng cỏ Frontier. Hãy thử sức cùng Kin của bạn.');if(g.scene==='ruins')advance(g,5,'Di tích cổ: một tiếng ngân phát ra từ trụ đá.');}
function defeated(g,w){if(w.story)return advance(g,7,'Hình chiếu Aevra đã tan biến. Hãy kiểm tra lại trụ đá.');return advance(g,2,'Kin đã KO! Hãy thực hiện Bond, hoặc gặp Aren nếu đã có Kin khác.');}
function bonded(g){return advance(g,3,'Đã kết nối với Kin! Trở về Kinwell hồi phục đội.');}
function healed(g){return advance(g,4,'Mira: Cảm biến Kinwell vừa bắt được tín hiệu từ di tích phía đông đồng cỏ. Hãy đến kiểm tra.');}
function inspect(g){if(g.quest.stage===6)return advance(g,6,'Trụ Aevra: Nhận dạng… lỗi dữ liệu. Một hình chiếu mang hình Kettli xuất hiện!');if(g.quest.stage===7){g.message='Hình chiếu vẫn đang bảo vệ trụ. Hãy đánh bại nó trước.';return false;}if(g.quest.stage===8)return advance(g,8,'Trụ Aevra: Đã nhận dạng Wayfarer. Đếm ngược đã bắt đầu… [Tín hiệu gián đoạn]. Hãy báo cho Lio.');g.message='Trụ Aevra im lặng. Tín hiệu chưa thể giải mã.';return true;}
function gateAllowed(g,o){return o.id!=='ruins_gate'||g.quest.stage>=5;}
function storyVisible(g,w){return w.story&&g.quest.stage===7;}
function marker(g){const t=task(g);if(t.complete)return null;if(g.scene!==t.scene){const gateId=g.scene==='village'?'east_gate':g.scene==='ruins'?'ruins_exit':g.scene==='riverbank'?'river_exit':t.scene==='ruins'?'ruins_gate':'west_gate';return root.AevoriaWorld.map(g.scene).gates.find(x=>x.id===gateId)||null;}if(t.id==='echo_guardian')return g.world.find(w=>w.story&&w.present);if(t.stage===2||t.stage===3){const w=g.world.filter(w=>!w.story&&!w.captured&&w.present&&(t.stage===2?w.hp>0:w.hp===0&&w.koUntil>g.t)).sort((a,b)=>root.AevoriaWorld.dist(a,g.player)-root.AevoriaWorld.dist(b,g.player))[0];if(w)return w;if(t.stage===3&&g.roster.length+g.sanctuary.length===1)return g.world.filter(z=>!z.story&&!z.captured&&z.present&&z.hp>0).sort((a,b)=>root.AevoriaWorld.dist(a,g.player)-root.AevoriaWorld.dist(b,g.player))[0]??null;}return root.AevoriaWorld.interactables(root.AevoriaLiving.context(g)).find(o=>o.id===t.id)||null;}
root.AevoriaChronicle={TITLE,tasks,reward,valid,init,task,npc,entered,defeated,bonded,healed,inspect,gateAllowed,storyVisible,marker};
})(globalThis);
