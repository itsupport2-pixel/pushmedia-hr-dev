/* เมนูโบนัสประจำปี (4 ธ.ค. 2569 · แบบ Figma หน้า 78 · หลังบ้าน Bonus.js)
 * หน้ารายการรอบ → หน้ารอบ: แท็บตามบทบาท (HR: รายชื่อ/ความคืบหน้า · ผู้ประเมิน: ต้องประเมิน · หัวหน้าแผนก: รออนุมัติ · ผู้บริหาร: ภาพรวม/รายชื่อ)
 * ใบให้คะแนนแบบ V5: สรุปด้านบน + การ์ดรายหมวด 5 ข้อ คะแนน 1–5 · โทนสว่าง สีเน้นน้ำเงิน #1B3A6B เฉพาะจุดสำคัญ */
var BX={boot:null,rid:'',r:null,tab:'',q:'',grp:'main',sel:{}};
var BX_ST={wait:['ยังไม่ประเมิน','b-mute'],draft:['ร่าง','b-warn'],sent:['รอหัวหน้าแผนก','b-info'],ok:['ผ่านแล้ว','b-ok'],back:['ส่งกลับแก้','b-bad']};
var BX_RST={draft:['เตรียมรายชื่อ','b-mute'],open:['กำลังประเมิน','b-info'],exec:['รอผู้บริหารอนุมัติ','b-warn'],approved:['อนุมัติแล้ว','b-ok'],announced:['ประกาศผลแล้ว','b-ok']};
var BX_SCALE=['','ต้องปรับปรุง','พอใช้','ดี','ดีมาก','ดีเยี่ยม'];
var BX_LINE={test:'รอบทดสอบ ไม่ส่งจริง',sent:'ส่งแล้ว',no_line:'ไม่ได้เชื่อม LINE',skipped_dev:'dev ไม่ส่งจริง',skipped:'ยังไม่ตั้งค่า LINE',error:'ส่งไม่สำเร็จ'};
if(typeof ICON!=='undefined'&&!ICON.gift)ICON.gift='<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>';
(function(){if(document.getElementById('bx-css'))return;var s=document.createElement('style');s.id='bx-css';s.textContent=
 '.bx-rc{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}.bx-r{background:var(--sf);border:1px solid var(--line);border-radius:var(--r);padding:16px;cursor:pointer;display:grid;gap:8px}.bx-r:hover{border-color:#1B3A6B}'+
 '.bx-r h3{margin:0;font-size:16px}.bx-bar{height:8px;background:#EEF1F5;border-radius:4px;overflow:hidden}.bx-bar i{display:block;height:100%;background:#1B3A6B;border-radius:4px}'+
 '.bx-steps{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 14px}.bx-step{font-size:12.5px;padding:5px 11px;border-radius:99px;background:#F2F4F7;color:#667085}.bx-step.on{background:#1B3A6B;color:#fff}.bx-step.done{background:#F3F6FB;color:#1B3A6B}'+
 '.bx-hl{background:#F3F6FB;border:1px solid #CFDAEB;border-radius:var(--r);padding:14px 16px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:14px}.bx-hl b.big{font-size:30px;color:#1B3A6B}'+
 '.bx-cat{border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin-bottom:10px}.bx-cat h4{margin:0 0 6px;font-size:14px;display:flex;gap:8px;align-items:baseline}.bx-cat h4 .sp{flex:1}'+
 '.bx-it{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #F2F4F7;font-size:13.5px}.bx-sc{display:inline-flex;gap:4px}'+
 '.bx-sc button{width:34px;height:34px;border-radius:8px;border:1px solid var(--line);background:#fff;font:inherit;font-weight:600;cursor:pointer;color:#344054}.bx-sc button[aria-pressed=true]{background:#1B3A6B;border-color:#1B3A6B;color:#fff}.bx-sc button:disabled{cursor:default;opacity:.85}'+
 '.bx-g{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;padding:0 6px;border-radius:7px;background:#F3F6FB;color:#1B3A6B;font-weight:700;font-size:13px}'+
 '.bx-kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.bx-kv>div{border:1px solid var(--line);border-radius:9px;padding:10px 12px}.bx-kv span{display:block;font-size:12px;color:var(--mut)}.bx-kv b{font-size:18px}'+
 '.bx-mini{display:grid;grid-template-columns:52px repeat(3,56px);gap:4px 8px;font-size:12.5px;align-items:center}.bx-mini .h{color:var(--mut)}'+
 '.bx-gd{display:grid;grid-template-columns:34px 1fr 40px;gap:10px;align-items:center;margin:6px 0;font-size:13px}.bx-note{font-size:12.5px;color:var(--mut);margin-top:6px}.bx-warn{background:#FFF8EB;border:1px solid #F5D9A8;color:#8A5A00;border-radius:9px;padding:9px 12px;font-size:13px;margin-bottom:10px}'+
 '.bx-ph{display:flex;gap:14px;align-items:center;padding-bottom:16px;border-bottom:1px solid var(--line);margin-bottom:16px}.bx-ph .bx-pn b{display:block;font-size:17px}.bx-ph .bx-pn>span{display:block;font-size:13px;color:var(--mut);margin-top:2px}'+
 '.bx-sum{display:grid;grid-template-columns:auto auto 1fr;gap:14px 18px;align-items:center;background:#F3F6FB;border:1px solid #CFDAEB;border-radius:12px;padding:16px 18px}.bx-sc2 span{display:block;font-size:12.5px;color:var(--mut)}.bx-sc2 b{font-size:34px;color:#1B3A6B;line-height:1.15}.bx-sc2 b small{font-size:14px;color:var(--mut);font-weight:400}.bx-sc2.g{padding-left:18px;border-left:1px solid #CFDAEB}'+
 '.bx-cb{display:grid;gap:8px;grid-column:1/-1;padding-top:14px;border-top:1px solid #CFDAEB}.bx-cr{display:grid;grid-template-columns:minmax(0,1fr) 160px 70px;gap:10px;align-items:center;font-size:12.5px}.bx-cr span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bx-cr b{text-align:right;font-size:13px}.bx-cr b small{color:var(--mut);font-weight:400}'+
 '.bx-empty{border:1px dashed var(--line);border-radius:12px;padding:18px;text-align:center}.bx-empty b{display:block;font-size:15px}.bx-empty span{font-size:13px;color:var(--mut)}'+
 '.bx-dl{display:grid;grid-template-columns:170px 1fr;gap:8px 14px;margin:16px 0 0;font-size:13.5px}.bx-dl dt{color:var(--mut)}.bx-dl dd{margin:0}'+
 '.bx-sec{border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin-top:14px;background:#fff}.bx-sh{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:12px}.bx-sh h4{margin:0;font-size:15px}.bx-sh span{font-size:12.5px;color:var(--mut)}'+
 '.bx-fm{border:1px solid #EEF1F5;border-radius:10px;padding:12px 14px;margin-bottom:10px}.bx-fmh{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.bx-fm .bx-dt{margin-top:8px}'+
 '.bx-k4{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}.bx-t{background:#F8FAFC;border:1px solid #EEF1F5;border-radius:10px;padding:12px 14px}.bx-t span{display:block;font-size:12.5px;color:var(--mut)}.bx-t b{display:block;font-size:24px;line-height:1.3}.bx-t b small{font-size:13px;font-weight:400;color:var(--mut);margin-left:4px}.bx-t em{display:block;font-style:normal;font-size:11.5px;color:var(--mut);line-height:1.4}.bx-t.warn b{color:#B54708}'+
 '.bx-mt{width:100%;min-width:0;border-collapse:collapse;margin-top:14px;font-size:13px}.bx-mt th{background:#F8FAFC;color:var(--mut);font-weight:500;font-size:12px;padding:8px 10px;text-align:right;border-bottom:1px solid var(--line)}.bx-mt th:first-child,.bx-mt td:first-child{text-align:left}.bx-mt td{padding:7px 10px;text-align:right;border-bottom:1px solid #F2F4F7}.bx-mt td small{color:var(--mut)}.bx-mt th small{display:block;font-size:11px;font-weight:400}.bx-mt .bx-sm{display:block;font-size:11px;color:var(--mut);font-weight:400}.bx-mt .z{color:#D0D5DD}.bx-mt tfoot td{border-top:1px solid var(--line);border-bottom:0;font-weight:600;background:#FCFCFD}'+
 '.bx-dt{margin-top:12px}.bx-dt summary{cursor:pointer;font-weight:600;font-size:13.5px}.bx-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.bx-chips span{font-size:12.5px;background:#F2F4F7;border-radius:99px;padding:3px 10px}'+
 '@media(max-width:640px){.bx-k4{grid-template-columns:1fr 1fr}.bx-sum{grid-template-columns:auto auto}.bx-cr{grid-template-columns:1fr 70px}.bx-cr .bx-bar{display:none}.bx-dl{grid-template-columns:1fr}.bx-it{grid-template-columns:1fr}.bx-sc button{width:40px;height:40px}}';document.head.appendChild(s)})();

function bxNm(e){return e?(e.first_name||'')+' '+(e.last_name||''):''}
function bxBadge(m){var s=BX_ST[m.status]||[m.status,'b-mute'];return '<span class="badge '+s[1]+'">'+s[0]+'</span>'}
function bxRBadge(r){var s=BX_RST[r.status]||[r.status,'b-mute'];return '<span class="badge '+s[1]+'">'+s[0]+'</span>'+(r.test?' <span class="badge b-warn">รอบทดสอบ</span>':'')}
function bxErr(e){var b=$('#bx-body');if(b)b.innerHTML='<div class="er">'+esc(e.message||e)+'</div>'}
function vBonus(){return '<div class="ph"><div><h1>โบนัสประจำปี</h1><div class="sub">ประเมินผลการทำงานประจำปีเพื่อพิจารณาโบนัส · หัวหน้าประเมินลูกทีม → หัวหน้าแผนกอนุมัติ → ผู้บริหารอนุมัติ → แจ้งผลทาง LINE</div></div><span class="sp"></span><div id="bx-act" style="display:flex;gap:8px;flex-wrap:wrap"></div></div><div id="bx-body">'+SK('rows','กำลังโหลด…')+'</div>'}
function bBonus(){aCall('bonusBoot').then(function(d){BX.boot=d;if(A.view!=='bonus')return;if(BX.rid&&d.rounds.some(function(r){return r.id===BX.rid}))bxOpen(BX.rid);else{BX.rid='';bxList()}}).catch(bxErr)}
function bxReload(){aCall('bonusBoot').then(function(d){BX.boot=d;if(BX.rid)bxOpen(BX.rid);else bxList()}).catch(bxErr)}

/* ── รายการรอบ ── */
function bxList(){var D=BX.boot,b=$('#bx-body'),act=$('#bx-act');if(!b)return;BX.r=null;
  act.innerHTML=D.me.hr?'<button class="btn" id="bx-frm">แบบฟอร์มประเมิน</button><button class="btn" id="bx-ppd">นำเข้าวันผ่านทดลองงาน</button><button class="btn pri" id="bx-new">+ สร้างรอบประเมิน</button>':'';if($('#bx-new'))$('#bx-new').onclick=function(){bxRoundForm()};if($('#bx-ppd'))$('#bx-ppd').onclick=bxPpdImport;if($('#bx-frm'))$('#bx-frm').onclick=bxFrmPage;
  if(!D.rounds.length){b.innerHTML='<section class="card state"><b>'+(D.me.hr?'ยังไม่มีรอบประเมิน':'ยังไม่มีรายการที่ต้องประเมิน')+'</b><span>'+(D.me.hr?'กด "สร้างรอบประเมิน" แล้วกำหนดวันตัดสิทธิ์ ระบบจะคัดรายชื่อพนักงานที่ผ่านทดลองงานครบ '+D.days+' วันให้':'ถ้าคุณเป็นผู้ประเมิน รายชื่อคนที่ต้องประเมินจะแสดงที่นี่เมื่อ HR เปิดรอบ · ผลการประเมินของคุณจะแสดงที่นี่หลังประกาศผล')+'</span></section>';return}
  b.innerHTML='<div class="bx-rc">'+D.rounds.map(function(r){var pc=r.n?Math.round(r.ok/r.n*100):0;
    return '<div class="bx-r" data-bxr="'+r.id+'" role="button" tabindex="0"><div style="display:flex;gap:8px;align-items:center"><h3>'+esc(r.name)+'</h3><span class="sp" style="flex:1"></span>'+bxRBadge(r)+'</div>'+
     '<div class="faint" style="font-size:12.5px">ตัดสิทธิ์ '+esc(dTxt(r.cutoff))+' · ผลงาน '+esc(dTxt(r.period_from))+' – '+esc(dTxt(r.period_to))+'</div>'+
     (D.me.hr||D.me.exec?'<div style="display:flex;justify-content:space-between;font-size:13px"><span>'+r.n+' คน</span><span class="faint">ผ่านแล้ว '+r.ok+' · '+pc+'%</span></div><div class="bx-bar"><i style="width:'+pc+'%"></i></div>':'<div style="font-size:13px">'+r.n+' คนที่เกี่ยวข้องกับคุณ</div>')+
     (r.todo?'<div><span class="badge b-info">รอคุณทำ '+r.todo+' คน</span></div>':'')+'</div>'}).join('')+'</div>';
  $$('[data-bxr]').forEach(function(x){x.onclick=function(){BX.tab='';BX.q='';bxOpen(x.dataset.bxr)};x.onkeydown=function(e){if(e.key==='Enter')x.click()}})}

/* ── ฟอร์มสร้าง/แก้รอบ ── */
function bxRoundForm(r){r=r||{};var y=new Date().getFullYear(),g=r.grades||BX.boot.grades;
  var body='<label class="f"><span>ชื่อรอบ *</span><input id="bxf-n" value="'+esc(r.name||('ประเมินผลเพื่อพิจารณาโบนัส ปี '+(y+543)))+'"></label><div class="er" id="bxe-name"></div>'+
   '<label class="f"><span>วันตัดสิทธิ์ *</span><input id="bxf-c" type="date" value="'+esc(r.cutoff||y+'-12-31')+'"'+(r.status==='open'?' disabled':'')+'></label><div class="er" id="bxe-cutoff"></div>'+
   '<div class="bx-note">ผู้มีสิทธิ์ = ผ่านทดลองงานมาแล้วอย่างน้อย '+BX.boot.days+' วัน นับถึงวันตัดสิทธิ์ (ขาดวันเดียวก็ไม่ได้ · ไม่คิดตามสัดส่วน)</div>'+
   '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px"><label class="f"><span>ช่วงผลงานตั้งแต่ *</span><input id="bxf-f" type="date" value="'+esc(r.period_from||y+'-01-01')+'"></label><label class="f"><span>ถึง *</span><input id="bxf-t" type="date" value="'+esc(r.period_to||y+'-12-31')+'"></label></div><div class="er" id="bxe-period_to"></div>'+
   '<div class="bx-note">ใช้ดึงข้อมูลขาด ลา มาสาย และขอแก้เวลา ประกอบการประเมิน</div>'+
   '<label style="display:flex;gap:8px;align-items:center;margin-top:14px;font-size:14px"><input type="checkbox" id="bxf-test"'+(r.id?(r.test?' checked':''):' checked')+'><b>รอบทดสอบ</b> · กดประกาศผลแล้วไม่ส่ง LINE ถึงพนักงานจริง</label><div class="bx-note">รอบใช้จริงให้เอาติ๊กออก</div>'+
   '<h4 style="margin:16px 0 6px">ช่วงคะแนนของแต่ละเกรด</h4><div class="bx-note" style="margin:0 0 8px">ค่าเริ่มต้นเป็นตัวอย่าง ยังรอผู้บริหารกำหนด</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">'+
   g.map(function(x,i){return '<label class="f"><span>เกรด '+esc(x.g)+' ตั้งแต่</span><input data-bxg="'+i+'" inputmode="decimal" value="'+x.min+'"></label>'}).join('')+'</div><div class="er" id="bxe-grades"></div>';
  drawer(r.id?'แก้รอบประเมิน':'สร้างรอบประเมิน',body,'<button class="btn" id="bxf-x">ยกเลิก</button><button class="btn pri" id="bxf-ok">'+(r.id?'บันทึก':'สร้างรอบและคัดรายชื่อ')+'</button>');
  $('#bxf-x').onclick=closeD;
  $('#bxf-ok').onclick=function(){var btn=this;busy(btn,1);$$('[id^=bxe-]').forEach(function(x){x.textContent=''});
    var d={id:r.id||'',test:$('#bxf-test').checked,name:$('#bxf-n').value,cutoff:$('#bxf-c').value,period_from:$('#bxf-f').value,period_to:$('#bxf-t').value,grades:g.map(function(x,i){return {g:x.g,min:Number($('[data-bxg="'+i+'"]').value)}})};
    aCall('bonusRoundSave',d).then(function(x){busy(btn,0);if(!x.ok){Object.keys(x.errors||{}).forEach(function(k){var el=$('#bxe-'+(k==='period_from'?'period_to':k));if(el)el.textContent=x.errors[k]});return}
      closeD();toast(r.id?'บันทึกแล้ว':'สร้างรอบแล้ว · เพิ่มรายชื่อ '+(x.build?x.build.added:0)+' คน');BX.rid=x.id;BX.tab='';bxReload()}).catch(function(e){busy(btn,0);toast(e.message,1)})}}

/* ── หน้ารอบ ── */
function bxOpen(id){BX.rid=id;var b=$('#bx-body');if(b&&(!BX.r||BX.r.round.id!==id))b.innerHTML=SK('rows','กำลังโหลด…');
  aCall('bonusRound',id).then(function(d){BX.r=d;if(A.view==='bonus'&&BX.rid===id)bxDraw()}).catch(bxErr)}
/* แท็บตามสิทธิ์ (4 ธ.ค. 2569 ผู้ใช้): พนักงาน = ผลของฉัน (หลังประกาศ) · หัวหน้าทีม = ทีมของฉัน · หัวหน้าแผนก = แผนกของฉัน · ผู้บริหาร/HR/ผู้ดูแลระบบ = ทั้งหมด */
function bxTabs(){var d=BX.r,me=d.me,st=d.round.status,t=[],all=me.hr||me.exec||me.admin;
  var mine=d.members.filter(function(m){return m.can.isEv}),dept=d.members.filter(function(m){return m.can.isDept}),self=d.members.filter(function(m){return m.can.self}),others=d.members.filter(function(m){return !m.can.self});
  if(self.length)t.push(['me','ผลของฉัน']);
  if(all&&st!=='draft'&&d.members.some(function(m){return m.total!=null}))t.push(['ov','ภาพรวม']);
  if(mine.length)t.push(['ev','ต้องประเมิน',mine.filter(function(m){return m.can.score}).length]);
  if(dept.length)t.push(['dp','รออนุมัติ',dept.filter(function(m){return m.can.decide}).length]);
  if(all)t.push(['all','รายชื่อทั้งหมด']);else if(others.length>mine.length)t.push(['all',BX.boot.me.role==='manager'?'แผนกของฉัน':'ทีมของฉัน']);
  if(me.hr&&(st==='draft'||st==='open'))t.push(['evs','กำหนดผู้ประเมิน']);
  if(me.hr&&st==='draft')t.push(['map','จับคู่ตำแหน่ง']);
  if(me.hr)t.push(['frm','แบบฟอร์ม']);
  if(me.admin&&st==='open')t.push(['adm','ทำแทน (ทดสอบ)']);
  return t}
function bxDraw(){var d=BX.r,r=d.round,me=d.me,b=$('#bx-body'),act=$('#bx-act');if(!b)return;
  var tabs=bxTabs();if(!tabs.some(function(t){return t[0]===BX.tab}))BX.tab=tabs.length?tabs[0][0]:'';
  var inc=d.members.filter(function(m){return m.included}),okN=inc.filter(function(m){return m.status==='ok'}).length;
  var a='';if(me.hr){if(r.status==='draft'||r.status==='open')a+='<button class="btn" id="bx-edit">แก้รอบ</button>';if(r.status==='draft')a+='<button class="btn" id="bx-ppd2">นำเข้าวันผ่านทดลองงาน</button><button class="btn" id="bx-reb">คัดรายชื่อใหม่</button><button class="btn pri" id="bx-open">เปิดรอบประเมิน</button>';
    if(r.status==='open')a+='<button class="btn pri" id="bx-exec"'+(okN<inc.length?' disabled title="ยังประเมินไม่ครบ"':'')+'>ส่งผู้บริหาร ('+okN+'/'+inc.length+')</button>';if(r.status!=='announced')a+='<button class="btn" id="bx-del" style="color:var(--bad)">ลบรอบ</button>'}
  if(me.exec&&r.status==='exec')a+='<button class="btn pri" id="bx-apv">อนุมัติผลทั้งรอบ</button>';
  if((me.hr||me.exec)&&r.status==='approved')a+='<button class="btn pri" id="bx-ann">ประกาศผลทาง LINE</button>';
  act.innerHTML='<button class="btn" id="bx-back">‹ รอบทั้งหมด</button>'+a;
  var steps=[['draft','1 เตรียมรายชื่อ'],['open','2 ประเมิน + หัวหน้าแผนกอนุมัติ'],['exec','3 ผู้บริหารอนุมัติ'],['approved','4 พร้อมประกาศ'],['announced','5 แจ้งผลทาง LINE']],ix=steps.map(function(s){return s[0]}).indexOf(r.status);
  var h='<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h2 style="margin:0;font-size:19px">'+esc(r.name)+'</h2>'+bxRBadge(r)+'</div><div class="faint" style="font-size:12.5px;margin-top:4px">ตัดสิทธิ์ '+esc(dTxt(r.cutoff))+' · ช่วงผลงาน '+esc(dTxt(r.period_from))+' – '+esc(dTxt(r.period_to))+' · เกรด '+r.grades.map(function(g){return g.g+' ≥ '+g.min}).join(' · ')+'</div>'+
   '<div class="bx-steps">'+steps.map(function(s,i){return '<span class="bx-step'+(i===ix?' on':i<ix?' done':'')+'">'+s[1]+'</span>'}).join('')+'</div>';
  if(tabs.length>1)h+='<div class="segt" role="tablist" style="margin-bottom:12px">'+tabs.map(function(t){return '<button type="button" data-bxt="'+t[0]+'" aria-pressed="'+(BX.tab===t[0])+'">'+t[1]+(t[2]?'<span class="trc hot">'+t[2]+'</span>':'')+'</button>'}).join('')+'</div>';
  h+=BX.tab==='me'?bxMe():BX.tab==='evs'?bxEvs():BX.tab==='ov'?bxOv():BX.tab==='ev'?bxEvList():BX.tab==='dp'?bxDpList():BX.tab==='all'?bxAll():BX.tab==='map'?bxMap():BX.tab==='frm'?'<div id="bxf-w"></div>':BX.tab==='adm'?bxAdm():'<section class="card state"><b>ไม่มีรายการของคุณในรอบนี้</b></section>';
  b.innerHTML=h;bxBind();if(BX.tab==='frm')bxFrmLoad($('#bxf-w'))}
function bxBind(){var d=BX.r,r=d.round;
  $('#bx-back').onclick=function(){BX.rid='';BX.r=null;bxReload()};
  $$('[data-bxt]').forEach(function(x){x.onclick=function(){BX.tab=x.dataset.bxt;BX.q='';BX.sel={};bxDraw()}});
  $$('[data-bxm]').forEach(function(x){x.onclick=function(e){if(e.target.closest('input,button,select,label.bx-ck'))return;bxPerson(x.dataset.bxm)}});
  $$('[data-bxg2]').forEach(function(x){x.onclick=function(){BX.grp=x.dataset.bxg2;bxDraw()}});
  if($('#bx-q')){var q=$('#bx-q');q.oninput=function(){BX.q=q.value;var p=q.selectionStart;bxDraw();var n=$('#bx-q');if(n){n.focus();n.setSelectionRange(p,p)}}}
  var go=function(id,fn,o){var el=$('#'+id);if(el)el.onclick=function(){var btn=this;ask(o).then(function(k){if(k!=='yes')return;busy(btn,1);aCall(fn,r.id).then(function(x){busy(btn,0);if(x&&x.ok===false){toast(x.error||'ทำรายการไม่สำเร็จ',1);return}toast(o.done(x));bxReload()}).catch(function(e){busy(btn,0);toast(e.message,1)})})}};
  if($('#bx-edit'))$('#bx-edit').onclick=function(){bxRoundForm(r)};
  if($('#bx-ppd2'))$('#bx-ppd2').onclick=bxPpdImport;
  go('bx-reb','bonusRebuild',{title:'คัดรายชื่อใหม่?',desc:'ระบบตรวจเกณฑ์ '+BX.boot.days+' วันใหม่ตามข้อมูลล่าสุด · ค่าที่ HR แก้เองไม่ถูกทับ',done:function(x){return 'คัดใหม่แล้ว · เพิ่ม '+x.build.added+' · อัปเดต '+x.build.updated+' คน'}});
  go('bx-open','bonusOpen',{title:'เปิดรอบประเมิน?',desc:'ผู้ประเมินเริ่มให้คะแนนได้ทันที · หลังเปิดรอบ เพิ่ม/ตัดรายชื่อไม่ได้',done:function(x){return 'เปิดรอบแล้ว · '+x.n+' คน'}});
  go('bx-exec','bonusToExec',{title:'ส่งผลให้ผู้บริหาร?',desc:'ผู้บริหารจะเห็นผลทุกคน พร้อมข้อมูลการทำงาน และอนุมัติหรือส่งกลับรายคนได้',done:function(x){return 'ส่งผู้บริหารแล้ว · '+x.n+' คน'}});
  go('bx-apv','bonusApprove',{title:'อนุมัติผลทั้งรอบ?',desc:'หลังอนุมัติ HR ประกาศผลทาง LINE ได้ · แก้คะแนนไม่ได้อีก',done:function(){return 'อนุมัติแล้ว'}});
  go('bx-ann','bonusAnnounce',{title:r.test?'ประกาศผล (รอบทดสอบ)?':'ประกาศผลทาง LINE?',desc:r.test?'รอบทดสอบ: ไม่ส่ง LINE ถึงพนักงานจริง · บันทึกว่าประกาศแล้ว':'ส่งการ์ดผลประเมินถึงพนักงานรายคนทันที · ดึงกลับไม่ได้',tone:r.test?'':'warn',done:function(x){return 'ประกาศผลแล้ว · '+Object.keys(x.by||{}).map(function(k){return (BX_LINE[k]||k)+' '+x.by[k]}).join(' · ')}});
  go('bx-del','bonusRoundDelete',{title:'ลบรอบนี้?',desc:'รายชื่อและคะแนนทั้งหมดในรอบนี้จะถูกลบ (บันทึกใน Audit Log)',tone:'bad',icon:'del',done:function(){BX.rid='';return 'ลบรอบแล้ว'}});
  $$('[data-bxsc]').forEach(function(x){x.onclick=function(){bxScore(x.dataset.bxsc)}});
  $$('[data-bxsel]').forEach(function(x){x.onchange=function(){if(x.checked)BX.sel[x.dataset.bxsel]=1;else delete BX.sel[x.dataset.bxsel];var n=Object.keys(BX.sel).length,el=$('#bx-dok');if(el){el.disabled=!n;el.textContent='อนุมัติที่เลือก ('+n+')'}}});
  if($('#bx-selall'))$('#bx-selall').onclick=function(){$$('[data-bxsel]').forEach(function(x){x.checked=true;BX.sel[x.dataset.bxsel]=1});var el=$('#bx-dok');el.disabled=false;el.textContent='อนุมัติที่เลือก ('+Object.keys(BX.sel).length+')'};
  if($('#bx-dok'))$('#bx-dok').onclick=function(){var ids=Object.keys(BX.sel),btn=this;ask({title:'อนุมัติผลประเมิน '+ids.length+' คน?',desc:'ผลที่อนุมัติแล้วจะรอ HR ส่งให้ผู้บริหาร'}).then(function(k){if(k!=='yes')return;busy(btn,1);aCall('bonusDecide',ids,true,'').then(function(x){toast('อนุมัติแล้ว '+x.n+' คน');BX.sel={};bxOpen(BX.rid)}).catch(function(e){busy(btn,0);toast(e.message,1)})})};
  $$('[data-bxinc]').forEach(function(x){x.onchange=function(){bxSetInc(x.dataset.bxinc,x.checked,x)}});
  $$('[data-bxgrp]').forEach(function(x){x.onchange=function(){bxSet(x.dataset.bxgrp,{grp:x.checked?'contract':'main'})}});
  $$('[data-bxform]').forEach(function(x){x.onchange=function(){bxSet(x.dataset.bxform,{form_key:x.value})}});
  $$('[data-bxev]').forEach(function(x){x.onchange=function(){bxSet(x.dataset.bxev,{evaluator_id:x.value})}});
  $$('[data-bxevgo]').forEach(function(b){b.onclick=function(){var k=b.dataset.bxevgo,ev=$('[data-bxevd="'+k+'"]').value,ids=$$('[data-bxevm][data-d="'+k+'"]').filter(function(x){return x.checked}).map(function(x){return x.dataset.bxevm});
    if(!ev){toast('เลือกผู้ประเมินก่อน',1);return}if(!ids.length){toast('ติ๊กเลือกพนักงานก่อน',1);return}busy(b,1);
    aCall('bonusEvalSet',r.id,ids,ev).then(function(x){busy(b,0);toast('กำหนดผู้ประเมินแล้ว '+x.n+' คน'+(x.skipped.length?' · ข้าม '+x.skipped.join(', '):''),x.skipped.length?1:0);bxOpen(BX.rid)}).catch(function(e){busy(b,0);toast(e.message,1)})}});
  if($('#bx-md'))$('#bx-md').onchange=function(){BX.md=this.value;bxDraw()};
  if($('#bx-mapsave'))$('#bx-mapsave').onclick=function(){var btn=this,o={};$$('[data-bxpm]').forEach(function(x){if(x.value)o[x.dataset.bxpm]=x.value});busy(btn,1);
    aCall('bonusPosMap',o,BX.md).then(function(x){return aCall('bonusRebuild',r.id).then(function(y){busy(btn,0);toast('บันทึกการจับคู่ '+x.n+' แถว · ปรับรายชื่อ '+y.build.updated+' คน');bxReload()})}).catch(function(e){busy(btn,0);toast(e.message,1)})}}
function bxSet(id,p){return aCall('bonusMemberSet',id,p).then(function(x){if(!x.ok){toast(Object.keys(x.errors).map(function(k){return x.errors[k]}).join(' · '),1);bxOpen(BX.rid);return}toast('บันทึกแล้ว');bxOpen(BX.rid)}).catch(function(e){toast(e.message,1)})}
function bxSetInc(id,on,el){var m=BX.r.members.filter(function(x){return x.id===id})[0];if(!m)return;
  if(on===m.auto_ok){bxSet(id,{included:on});return}
  drawer(on?'เพิ่มคนที่ไม่เข้าเกณฑ์':'ตัดคนที่เข้าเกณฑ์ออก','<p style="margin:0 0 8px"><b>'+esc(bxNm(m.e))+'</b> · '+esc(m.reason||'เข้าเกณฑ์')+'</p><label class="f"><span>เหตุผล'+(on?' *':'')+'</span><input id="bxi-n" placeholder="'+(on?'เช่น ผู้บริหารอนุมัติเป็นกรณีพิเศษ':'เช่น อยู่ระหว่างสอบสวนวินัย')+'"></label><div class="er" id="bxi-e"></div>',
    '<button class="btn" id="bxi-x">ยกเลิก</button><button class="btn pri" id="bxi-ok">บันทึก</button>');
  $('#bxi-x').onclick=function(){closeD();el.checked=!on};
  $('#bxi-ok').onclick=function(){aCall('bonusMemberSet',id,{included:on,note:$('#bxi-n').value}).then(function(x){if(!x.ok){$('#bxi-e').textContent=Object.keys(x.errors).map(function(k){return x.errors[k]}).join(' · ');return}closeD();toast('บันทึกแล้ว');bxOpen(BX.rid)}).catch(function(e){toast(e.message,1)})}}

/* ── รายการแบบตาราง ── */
function bxRow(m,cols){var e=m.e;return '<tr class="ck" data-bxm="'+m.id+'"><td><div style="display:flex;align-items:center;gap:10px">'+av(e,32)+'<div><b>'+esc(bxNm(e))+'</b>'+(m.grp==='contract'?' <span class="badge b-warn">สัญญาจ้าง</span>':'')+'<div class="faint" style="font-size:12px">'+esc(e.emp_code)+(e.nickname?' · '+esc(e.nickname):'')+' · '+esc(e.dept||'—')+(e.position?' · '+esc(e.position):'')+'</div></div></div></td>'+cols(m)+'</tr>'}
function bxTable(L,head,cols,empty){return '<section class="card">'+(L.length?'<div class="tw"><table class="xd-t" style="min-width:760px"><thead><tr><th>พนักงาน</th>'+head+'</tr></thead><tbody>'+L.map(function(m){return bxRow(m,cols)}).join('')+'</tbody></table></div>':'<div class="cb faint">'+(empty||'ไม่พบรายการ')+'</div>')+'</section>'}
function bxScoreCell(m){return m.total!=null?'<b>'+m.total+'</b> <span class="bx-g">'+esc(m.grade)+'</span>':'<span class="faint">—</span>'}
function bxFilter(L){var q=BX.q.trim().toLowerCase();return L.filter(function(m){var e=m.e;return !q||(e.emp_code+' '+bxNm(e)+' '+e.nickname+' '+e.dept+' '+e.position).toLowerCase().indexOf(q)>=0})}
function bxGrpSeg(L){var c=L.filter(function(m){return m.grp==='contract'}).length;return '<div class="segt" role="group" aria-label="กลุ่ม"><button type="button" data-bxg2="main" aria-pressed="'+(BX.grp==='main')+'">พนักงานประจำ<span class="trc">'+(L.length-c)+'</span></button><button type="button" data-bxg2="contract" aria-pressed="'+(BX.grp==='contract')+'">สัญญาจ้าง (ประเมินแยก)<span class="trc">'+c+'</span></button></div>'}
function bxEvList(){var L=BX.r.members.filter(function(m){return m.can.isEv}),todo=L.filter(function(m){return m.can.score}).length;
  return '<div class="bx-hl"><div><span class="faint" style="font-size:12.5px">ต้องประเมิน</span><br><b class="big">'+todo+'</b> <span class="faint">/ '+L.length+' คน</span></div><div class="bx-note" style="flex:1;min-width:220px;margin:0">กดชื่อเพื่อเปิดใบให้คะแนน · 25 ข้อ ข้อละ 1–5 · บันทึกร่างไว้ก่อนได้ · ส่งแล้วไปที่หัวหน้าแผนก</div></div>'+
   bxTable(L,'<th>แบบฟอร์ม</th><th>สถานะ</th><th class="num">คะแนน</th><th></th>',function(m){return '<td>'+esc(m.form_key?bxFN(m.form_key):'')+'</td><td>'+bxBadge(m)+(m.status==='back'&&(m.dept_note||m.exec_note)?'<div class="faint" style="font-size:12px">'+esc(m.exec_note||m.dept_note)+'</div>':'')+'</td><td class="num">'+bxScoreCell(m)+'</td><td class="num">'+(m.can.score?'<button class="btn sm pri" data-bxsc="'+m.id+'">'+(m.status==='wait'?'ประเมิน':'แก้ไข')+'</button>':'')+'</td>'})}
function bxDpList(){var L=BX.r.members.filter(function(m){return m.can.isDept}),todo=L.filter(function(m){return m.can.decide});
  return '<div class="bx-hl"><div><span class="faint" style="font-size:12.5px">รออนุมัติ</span><br><b class="big">'+todo.length+'</b> <span class="faint">/ '+L.length+' คน</span></div><span style="flex:1"></span>'+(todo.length?'<button class="btn" id="bx-selall">เลือกทุกคนที่รอ</button><button class="btn pri" id="bx-dok" disabled>อนุมัติที่เลือก (0)</button>':'')+'</div>'+
   bxTable(L,'<th>ผู้ประเมิน</th><th>สถานะ</th><th class="num">คะแนน</th>',function(m){return '<td>'+(m.can.decide?'<label class="bx-ck" style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" data-bxsel="'+m.id+'"'+(BX.sel[m.id]?' checked':'')+'>':'<label class="bx-ck">')+esc(m.evaluator)+'</label></td><td>'+bxBadge(m)+'</td><td class="num">'+bxScoreCell(m)+'</td>'})+'<div class="bx-note">กดชื่อเพื่อดูคะแนนรายข้อและข้อมูลการทำงาน แล้วอนุมัติหรือส่งกลับรายคน</div>'}
function bxAll(){var d=BX.r,me=d.me,st=d.round.status,edit=me.hr&&st==='draft',L=d.members.filter(function(m){return m.grp===BX.grp}),forms=BX.boot.forms;
  var inc=L.filter(function(m){return m.included}),exc=L.filter(function(m){return !m.included});
  var h='<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px">'+bxGrpSeg(d.members)+pySearch('bx-q',BX.q,'ค้นหาชื่อ รหัส แผนก ตำแหน่ง')+'</div>';
  if(edit){var noF=inc.filter(function(m){return !m.form_key}).length;if(noF)h+='<div class="bx-warn">ยังไม่มีแบบฟอร์ม '+noF+' คน · เลือกรายคนในตาราง หรือใช้แท็บ "จับคู่ตำแหน่ง"</div>'}
  var fsel=function(m){return '<select class="fsel" data-bxform="'+m.id+'" style="max-width:220px;height:34px"><option value="">— เลือกแบบฟอร์ม —</option>'+forms.map(function(f){return '<option value="'+esc(f.k)+'"'+(f.k===m.form_key?' selected':'')+'>'+esc(bxFN(f.k))+'</option>'}).join('')+'</select>'};
  var esel=function(m){return '<select class="fsel" data-bxev="'+m.id+'" style="max-width:200px;height:34px"><option value="exec"'+(m.evaluator_id==='exec'?' selected':'')+'>ผู้บริหาร</option>'+d.evaluators.filter(function(x){return x.id!==m.e.id&&x.department_id===m.e.department_id}).map(function(x){return '<option value="'+x.id+'"'+(x.id===m.evaluator_id?' selected':'')+'>'+esc(x.name)+' · '+esc(ROLE[x.role]||x.role)+'</option>'}).join('')+'</select>'};
  var canEv=me.hr&&(st==='draft'||st==='open');
  h+='<h3 style="font-size:15px;margin:6px 0 8px">อยู่ในรอบ '+inc.length+' คน</h3>'+bxTable(bxFilter(inc),(edit?'<th>อยู่ในรอบ</th>':'')+'<th>ผ่านทดลองงาน</th><th>แบบฟอร์ม</th><th>ผู้ประเมิน</th><th>สถานะ</th><th class="num">คะแนน</th>'+(st==='announced'?'<th>LINE</th>':''),function(m){
    var fresh=(m.status==='wait'||m.status==='draft')&&!m.scored_at;
    return (edit?'<td><label class="bx-ck"><input type="checkbox" data-bxinc="'+m.id+'" checked></label>'+(edit?' <label class="bx-ck faint" style="font-size:12px;display:inline-flex;gap:4px;align-items:center"><input type="checkbox" data-bxgrp="'+m.id+'"'+(m.grp==='contract'?' checked':'')+'>สัญญาจ้าง</label>':'')+(m.hr_note?'<div class="faint" style="font-size:11.5px">'+esc(m.hr_note)+'</div>':'')+'</td>':'')+
     '<td>'+(m.ppd?esc(dTxt(m.ppd))+'<div class="faint" style="font-size:12px">'+m.days+' วัน</div>':'<span class="faint">—</span>')+(!m.auto_ok?'<div><span class="badge b-warn">HR เพิ่มเอง</span></div>':'')+'</td>'+
     '<td>'+(me.hr&&(edit||(st==='open'&&fresh))?fsel(m):esc(m.form_key?bxFN(m.form_key):'—'))+'</td><td>'+(canEv&&fresh?esel(m):esc(m.evaluator||'—'))+'</td><td>'+bxBadge(m)+'</td><td class="num">'+bxScoreCell(m)+'</td>'+(st==='announced'?'<td>'+esc(BX_LINE[m.line_status]||m.line_status||'—')+'</td>':'')},'ไม่มีพนักงานในกลุ่มนี้');
  if(me.hr&&exc.length)h+='<h3 style="font-size:15px;margin:18px 0 8px">ไม่อยู่ในรอบ '+exc.length+' คน</h3>'+bxTable(bxFilter(exc),(edit?'<th>เพิ่มเข้ารอบ</th>':'')+'<th>วันผ่านทดลองงาน</th><th>เหตุผล</th>',function(m){
    return (edit?'<td><label class="bx-ck"><input type="checkbox" data-bxinc="'+m.id+'"></label></td>':'')+'<td>'+(m.ppd?esc(dTxt(m.ppd)):'<span class="faint">ยังไม่กรอก</span>')+'</td><td>'+esc(m.reason||m.hr_note||'HR ตัดออก')+'</td>'});
  return h}
function bxMap(){var B=BX.boot,d=BX.r,D=B.depts||[],T={},P={},rows={},dc={};(B.teams||[]).forEach(function(t){T[t.id]=t.name});B.positions.forEach(function(p){P[p.id]=p.name});
  d.members.forEach(function(m){if(m.included&&m.e.position_id){var dep=m.e.department_id||'';dc[dep]=(dc[dep]||0)+1}});
  if(!BX.md||!dc[BX.md])BX.md=(D.filter(function(x){return dc[x.id]}).sort(function(a,b){return dc[b.id]-dc[a.id]})[0]||{id:''}).id;
  d.members.forEach(function(m){if(!m.included||!m.e.position_id)return;var dep=m.e.department_id||'';if(dep!==BX.md)return;var k='dtp:'+dep+'|'+(m.e.team_id||'')+'|'+m.e.position_id,r=rows[k]=rows[k]||{k:k,team:T[m.e.team_id]||'',pos:P[m.e.position_id]||m.e.position||'',n:0,auto:''};r.n++;if(m.form_key&&!r.auto)r.auto=m.form_key});
  var R=Object.keys(rows).map(function(k){return rows[k]}).sort(function(a,b){return a.team.localeCompare(b.team,'th')||a.pos.localeCompare(b.pos)}),mine=B.forms.filter(function(f){return f.d===BX.md}),oth=B.forms.filter(function(f){return f.d!==BX.md});
  var opt=function(f,cur){return '<option value="'+esc(f.k)+'"'+(f.k===cur?' selected':'')+'>'+esc(bxFN(f.k))+'</option>'};
  return '<section class="card"><div class="ch" style="flex-wrap:wrap;gap:10px"><h3>จับคู่ แผนก · ทีม · ตำแหน่ง กับแบบฟอร์มประเมิน</h3><span class="sp" style="flex:1"></span><label class="faint" style="display:flex;gap:8px;align-items:center">แผนก <select id="bx-md" class="fsel" style="height:36px;min-width:220px">'+
    D.filter(function(x){return dc[x.id]}).map(function(x){return '<option value="'+esc(x.id)+'"'+(x.id===BX.md?' selected':'')+'>'+esc(x.name)+' ('+dc[x.id]+' คน)</option>'}).join('')+'</select></label></div><div class="cb">'+
    '<div class="bx-note" style="margin:0 0 10px">แต่ละทีมเลือกแบบฟอร์มของตำแหน่งได้ต่างกัน · ตั้งครั้งเดียวใช้ได้ทุกรอบ · ตัวเลือกด้านบนคือแบบฟอร์มของแผนกนี้ (ตั้งแผนกของแบบฟอร์มที่แท็บ "แบบฟอร์ม") · ยังเปลี่ยนรายคนได้ที่แท็บ "รายชื่อทั้งหมด"</div>'+
    (R.length?'<div class="tw"><table class="xd-t" style="min-width:640px"><thead><tr><th>ทีม</th><th>ตำแหน่ง</th><th class="num">คนในรอบ</th><th>แบบฟอร์ม</th></tr></thead><tbody>'+R.map(function(r){var cur=B.posmap[r.k]||'';
      return '<tr><td>'+esc(r.team||'ไม่มีทีม')+'</td><td>'+esc(r.pos)+'</td><td class="num">'+r.n+'</td><td><select class="fsel" data-bxpm="'+esc(r.k)+'" style="height:34px;max-width:320px"><option value="">'+(r.auto&&!cur?'อัตโนมัติ: '+esc(bxFN(r.auto)):'— ไม่ได้เลือก —')+'</option>'+
       (mine.length?'<optgroup label="แบบฟอร์มของแผนกนี้">'+mine.map(function(f){return opt(f,cur)}).join('')+'</optgroup>':'')+'<optgroup label="'+(mine.length?'แบบฟอร์มอื่น':'แบบฟอร์มทั้งหมด')+'">'+oth.map(function(f){return opt(f,cur)}).join('')+'</optgroup></select></td></tr>'}).join('')+'</tbody></table></div>'
     :'<div class="faint" style="padding:18px;text-align:center">แผนกนี้ไม่มีพนักงานในรอบ</div>')+
    '<div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn pri" id="bx-mapsave">บันทึกแผนกนี้และปรับรายชื่อ</button></div></div></section>'}
function bxMe(){var m=BX.r.members.filter(function(x){return x.can.self})[0];if(!m)return '';var f=BX.r.forms[m.form_key],S=m.scores||[];
  var cats=f&&S.length===25?f.c.map(function(c,ci){var v=S.slice(ci*5,ci*5+5);return Math.round(v.reduce(function(a,b){return a+b},0)/5/5*c.w*10)/10}):[];
  return '<div class="bx-hl"><div><span class="faint" style="font-size:12.5px">คะแนนรวมของคุณ</span><br><b class="big">'+(m.total!=null?m.total:'—')+'</b> <span class="faint">/ 100</span></div><div><span class="faint" style="font-size:12.5px">เกรด</span><br><b class="big">'+esc(m.grade||'—')+'</b></div>'+
   '<div style="flex:1;min-width:220px;grid-template-columns:1fr auto" class="bx-mini">'+(f?f.c.map(function(c,i){return '<span>'+(i+1)+'. '+esc(c.n)+'</span><b class="num">'+(cats[i]!=null?cats[i]:'—')+' / '+c.w+'</b>'}).join(''):'')+'</div></div>'+
   (m.comment?'<div class="bx-cat"><h4>ความเห็นจากผู้ประเมิน</h4><div style="font-size:13.5px">'+esc(m.comment)+'</div></div>':'')+
   '<button class="btn" data-bxm="'+m.id+'" style="margin-top:4px">ดูคะแนนรายข้อและข้อมูลการทำงาน</button><div class="bx-note">ผลนี้เห็นเฉพาะคุณ · สอบถามได้ที่ HR</div>'}
/* ── กำหนดผู้ประเมิน (HR · รายแผนก · เลือกหลายคนแล้วกำหนดครั้งเดียว · จำไว้ใช้รอบถัดไป) ── */
function bxEvs(){var d=BX.r,L=d.members.filter(function(m){return m.included}),dep={};
  L.forEach(function(m){var k=m.e.department_id||'-';(dep[k]=dep[k]||{name:m.e.dept||'ไม่ระบุแผนก',L:[]}).L.push(m)});
  return '<div class="bx-note" style="margin:0 0 10px">บางคนไม่มีหัวหน้าทีม · เลือกคนในแผนกแล้วกำหนดผู้ประเมิน (ต้องอยู่แผนกเดียวกัน หรือผู้บริหาร) · ระบบจำไว้ใช้รอบถัดไป · เปลี่ยนได้เฉพาะคนที่ยังไม่ถูกให้คะแนน</div>'+
   Object.keys(dep).sort(function(a,b){return dep[a].name<dep[b].name?-1:1}).map(function(k){var g=dep[k],ev=d.evaluators.filter(function(x){return x.department_id===k});
    return '<section class="card" style="margin-bottom:12px"><div class="ch" style="flex-wrap:wrap;gap:8px"><h3>'+esc(g.name)+' <span class="faint" style="font-weight:400">'+g.L.length+' คน</span></h3><span class="sp"></span>'+
     '<select class="fsel" data-bxevd="'+esc(k)+'" style="height:34px;max-width:240px"><option value="">— เลือกผู้ประเมิน —</option><option value="exec">ผู้บริหาร</option>'+ev.map(function(x){return '<option value="'+x.id+'">'+esc(x.name)+' · '+esc(ROLE[x.role]||x.role)+'</option>'}).join('')+'</select>'+
     '<button class="btn sm pri" data-bxevgo="'+esc(k)+'">กำหนดให้คนที่เลือก</button></div><div class="cb" style="display:grid;gap:2px">'+
     g.L.map(function(m){var fresh=(m.status==='wait'||m.status==='draft')&&!m.scored_at;return '<label style="display:flex;gap:10px;align-items:center;padding:5px 0'+(fresh?'':';opacity:.55')+'"><input type="checkbox" data-bxevm="'+m.id+'" data-d="'+esc(k)+'"'+(fresh?'':' disabled')+'>'+av(m.e,28)+'<span style="flex:1"><b style="font-size:13.5px">'+esc(bxNm(m.e))+'</b> <span class="faint" style="font-size:12px">'+esc(m.e.position||'')+(m.e.team?' · '+esc(m.e.team):'')+'</span></span><span style="font-size:13px">ผู้ประเมิน: <b>'+esc(m.evaluator||'—')+'</b>'+(m.ov&&m.ov.ev?' <span class="badge b-info">กำหนดเอง</span>':'')+'</span></label>'}).join('')+'</div></section>'}).join('')}
/* ── ภาพรวมผู้บริหาร ── */
function bxOv(){var d=BX.r,L=d.members.filter(function(m){return m.included&&m.total!=null}),G=d.round.grades,gc={},dep={};
  G.forEach(function(g){gc[g.g]=0});L.forEach(function(m){gc[m.grade]=(gc[m.grade]||0)+1;var k=m.e.dept||'ไม่ระบุแผนก',x=dep[k]||(dep[k]={n:0,s:0,g:{}});x.n++;x.s+=m.total;x.g[m.grade]=(x.g[m.grade]||0)+1});
  var avg=L.length?Math.round(L.reduce(function(s,m){return s+m.total},0)/L.length*10)/10:0,mx=Math.max.apply(null,Object.keys(gc).map(function(k){return gc[k]}).concat([1]));
  var top=L.slice().sort(function(a,b){return b.total-a.total}).slice(0,5),low=L.slice().sort(function(a,b){return a.total-b.total}).slice(0,5);
  var li=function(m){return '<div class="ck" data-bxm="'+m.id+'" style="display:flex;gap:10px;align-items:center;padding:6px 0;cursor:pointer">'+av(m.e,28)+'<span style="flex:1"><b style="font-size:13.5px">'+esc(bxNm(m.e))+'</b><div class="faint" style="font-size:12px">'+esc(m.e.dept||'')+' · '+esc(m.e.position||'')+'</div></span><b>'+m.total+'</b><span class="bx-g">'+esc(m.grade)+'</span></div>'};
  return '<div class="py-ks"><div class="py-k"><span>พนักงานในรอบ</span><b class="num">'+L.length+'</b><small>สัญญาจ้าง '+L.filter(function(m){return m.grp==='contract'}).length+' คน (ประเมินแยก)</small></div><div class="py-k"><span>คะแนนเฉลี่ย</span><b class="num" style="color:#1B3A6B">'+avg+'</b><small>เต็ม 100</small></div>'+
   '<div class="py-k"><span>เกรด '+esc(G[0].g)+'</span><b class="num">'+(gc[G[0].g]||0)+'</b><small>'+(L.length?Math.round((gc[G[0].g]||0)/L.length*100):0)+'% ของทั้งหมด</small></div><div class="py-k"><span>เกรด '+esc(G[G.length-1].g)+' (ต่ำสุด)</span><b class="num">'+(gc[G[G.length-1].g]||0)+'</b><small>ควรพิจารณาเป็นรายคน</small></div></div>'+
   '<div class="g2"><section class="card"><div class="ch"><h3>การกระจายเกรด</h3></div><div class="cb">'+G.map(function(g){var v=gc[g.g]||0;return '<div class="bx-gd"><span class="bx-g">'+esc(g.g)+'</span><div class="bx-bar"><i style="width:'+Math.round(v/mx*100)+'%"></i></div><b class="num">'+v+'</b></div>'}).join('')+'</div></section>'+
   '<section class="card"><div class="ch"><h3>รายแผนก</h3></div><div class="cb"><div class="tw"><table class="xd-t" style="min-width:0"><thead><tr><th>แผนก</th><th class="num">คน</th><th class="num">เฉลี่ย</th>'+G.map(function(g){return '<th class="num">'+esc(g.g)+'</th>'}).join('')+'</tr></thead><tbody>'+
     Object.keys(dep).sort().map(function(k){var x=dep[k];return '<tr><td>'+esc(k)+'</td><td class="num">'+x.n+'</td><td class="num"><b>'+Math.round(x.s/x.n*10)/10+'</b></td>'+G.map(function(g){return '<td class="num">'+(x.g[g.g]||'<span class="faint">·</span>')+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div></div></section></div>'+
   '<div class="g2" style="margin-top:14px"><section class="card"><div class="ch"><h3>คะแนนสูงสุด</h3></div><div class="cb">'+top.map(li).join('')+'</div></section><section class="card"><div class="ch"><h3>คะแนนต่ำสุด</h3></div><div class="cb">'+low.map(li).join('')+'</div></section></div>'}

/* ── ใบให้คะแนน (V5) ── */
function bxScore(id){var m=BX.r.members.filter(function(x){return x.id===id})[0];if(!m)return;var f=BX.r.forms[m.form_key];if(!f){toast('ยังไม่ได้เลือกแบบฟอร์ม · แจ้ง HR',1);return}
  var S=(m.scores&&m.scores.length===25?m.scores:Array(25).fill(0)).slice();
  var calc=function(){var cats=f.c.map(function(c,ci){var v=S.slice(ci*5,ci*5+5),done=v.every(Boolean),sum=v.reduce(function(a,b){return a+b},0);return {done:done,sc:done?Math.round(sum/5/5*c.w*10)/10:null}}),all=cats.every(function(c){return c.done}),tot=all?Math.round(cats.reduce(function(a,c){return a+c.sc},0)*10)/10:null;
    var g='';if(tot!=null){var L=BX.r.round.grades.slice().sort(function(a,b){return b.min-a.min});for(var i=0;i<L.length;i++)if(tot>=L[i].min){g=L[i].g;break}}return {cats:cats,tot:tot,g:g,left:S.filter(function(x){return !x}).length}};
  var sum=function(){var c=calc();return '<div><span class="faint" style="font-size:12.5px">คะแนนรวม</span><br><b class="big">'+(c.tot!=null?c.tot:'—')+'</b> <span class="faint">/ 100</span></div><div><span class="faint" style="font-size:12.5px">เกรด</span><br><b class="big">'+(c.g||'—')+'</b></div><div style="flex:1;min-width:180px"><div class="bx-mini" style="grid-template-columns:1fr auto">'+f.c.map(function(cat,i){return '<span>'+(i+1)+'. '+esc(cat.n)+'</span><b class="num">'+(c.cats[i].sc!=null?c.cats[i].sc:'—')+' / '+cat.w+'</b>'}).join('')+'</div></div><div style="width:100%" class="bx-note">'+(c.left?'เหลืออีก '+c.left+' ข้อ':'ครบทุกข้อแล้ว')+'</div>'};
  var body='<div style="display:flex;gap:10px;align-items:center;margin-bottom:10px">'+av(m.e,40)+'<div><b>'+esc(bxNm(m.e))+'</b><div class="faint" style="font-size:12.5px">'+esc(m.e.emp_code)+' · '+esc(m.e.dept||'')+' · แบบฟอร์ม '+esc(bxFN(m.form_key))+'</div></div></div>'+
   (m.status==='back'?'<div class="bx-warn">ส่งกลับให้แก้: '+esc(m.exec_note||m.dept_note)+'</div>':'')+(m.e.id&&!m.can.isEv?'<div class="bx-warn">คุณกำลังประเมินแทน '+esc(m.evaluator)+' (บันทึกใน Audit Log)</div>':'')+
   '<div class="bx-hl" id="bxs-sum">'+sum()+'</div><div class="bx-note" style="margin:-6px 0 10px">1 '+BX_SCALE[1]+' · 2 '+BX_SCALE[2]+' · 3 '+BX_SCALE[3]+' · 4 '+BX_SCALE[4]+' · 5 '+BX_SCALE[5]+'</div>'+
   f.c.map(function(c,ci){return '<div class="bx-cat"><h4><span>'+(ci+1)+'. '+esc(c.n)+'</span><span class="sp"></span><span class="faint" style="font-weight:400;font-size:12.5px">น้ำหนัก '+c.w+'%</span></h4>'+c.i.map(function(t,ii){var k=ci*5+ii;return '<div class="bx-it"><span>'+(ci+1)+'.'+(ii+1)+' '+esc(t)+'</span><span class="bx-sc" role="radiogroup" aria-label="คะแนนข้อ '+(ci+1)+'.'+(ii+1)+'">'+[1,2,3,4,5].map(function(v){return '<button type="button" data-k="'+k+'" data-v="'+v+'" aria-pressed="'+(S[k]===v)+'" title="'+BX_SCALE[v]+'">'+v+'</button>'}).join('')+'</span></div>'}).join('')+'</div>'}).join('')+
   '<label class="f"><span>ความเห็นถึงพนักงาน (แสดงในการ์ดผลทาง LINE)</span><textarea id="bxs-c" rows="3" maxlength="1000">'+esc(m.comment)+'</textarea></label>'+
   '<details id="bxs-w" style="margin-top:10px"><summary style="cursor:pointer;font-weight:600">ข้อมูลการทำงานประกอบ (ขาด ลา มาสาย ขอแก้เวลา)</summary><div id="bxs-wb" class="bx-note">กำลังโหลด…</div></details><div class="er" id="bxs-e" style="margin-top:8px"></div>';
  drawer('ประเมินผลประจำปี',body,'<button class="btn" id="bxs-x">ปิด</button><span class="sp" style="flex:1"></span><button class="btn" id="bxs-d">บันทึกร่าง</button><button class="btn pri" id="bxs-s">ส่งผลประเมิน</button>');
  $('.drw').classList.add('wide');
  $$('.bx-sc button').forEach(function(b){b.onclick=function(){var k=+b.dataset.k;S[k]=+b.dataset.v;$$('.bx-sc button[data-k="'+k+'"]').forEach(function(x){x.setAttribute('aria-pressed',String(+x.dataset.v===S[k]))});$('#bxs-sum').innerHTML=sum()}});
  $('#bxs-w').ontoggle=function(){if(this.open&&!this.dataset.l){this.dataset.l=1;bxWork(m.id,$('#bxs-wb'))}};
  $('#bxs-x').onclick=closeD;
  var save=function(sub,btn){var c=calc();if(sub&&c.left){$('#bxs-e').textContent='ยังไม่ได้ให้คะแนนอีก '+c.left+' ข้อ';return}
    var go=function(){busy(btn,1);aCall('bonusScore',m.id,S,$('#bxs-c').value,sub).then(function(x){busy(btn,0);if(!x.ok){$('#bxs-e').textContent=x.error;return}closeD();toast(sub?(x.status==='ok'?'ส่งแล้ว · ผ่านขั้นหัวหน้าแผนก':'ส่งแล้ว · รอหัวหน้าแผนกอนุมัติ'):'บันทึกร่างแล้ว');bxOpen(BX.rid)}).catch(function(e){busy(btn,0);$('#bxs-e').textContent=e.message})};
    if(!sub)return go();ask({title:'ส่งผลประเมิน '+bxNm(m.e)+'?',desc:'คะแนนรวม '+c.tot+' · เกรด '+c.g+' · ส่งแล้วแก้ไม่ได้ จนกว่าจะถูกส่งกลับ'}).then(function(k){if(k==='yes')go()})};
  $('#bxs-d').onclick=function(){save(false,this)};$('#bxs-s').onclick=function(){save(true,this)}}

/* ── ข้อมูลการทำงาน ── */
/* ข้อมูลการทำงาน (4 ธ.ค. 2569 ผู้ใช้: ปรับให้ดูง่ายและเป็นทางการ) · การ์ด 4 ตัวเลข + ตารางรายเดือนมีหัว/ผลรวม + รายการวันที่เป็นป้าย
 * สายเฉลี่ยต่อครั้งเกิน 120 นาที = เตือนให้ตรวจเวลาทำงานที่ตั้งไว้ (สูตรสายเป็นของระบบลงเวลา ไม่แก้ที่นี่) */
var BX_MO=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
function bxNum(n){return (+n||0).toLocaleString('en-US')}
function bxMin(n){n=+n||0;var h=Math.floor(n/60),m=n%60;return h?h+' ชม.'+(m?' '+m+' นาที':''):m+' นาที'}
function bxWork(id,el){aCall('bonusWork',id).then(function(w){
  var avg=w.late?Math.round(w.lateMin/w.late):0,tile=function(l,v,u,sub,tone){return '<div class="bx-t'+(tone?' '+tone:'')+'"><span>'+l+'</span><b>'+v+'<small>'+u+'</small></b><em>'+(sub||'&nbsp;')+'</em></div>'};
  var h='<div class="bx-sh"><h4>ข้อมูลการทำงาน</h4><span>'+esc(dTxt(w.from))+' – '+esc(dTxt(w.to))+(w.workStart?' · เวลาทำงาน '+esc(w.workStart)+'–'+esc(w.workEnd):'')+'</span></div>';
  if(!w.checkin)h+='<div class="bx-note" style="margin:0 0 10px">พนักงานคนนี้ไม่ต้องลงเวลา · ไม่มีข้อมูลขาดงานและมาสาย</div>';
  var sw=!!(w.satWork||w.absSat);   /* ขาดวันเสาร์ (4 ธ.ค. 2569): แสดงเมื่อวันทำงานมีเสาร์ หรือมีขาดวันเสาร์ */
  h+='<div class="bx-k4"'+(sw?' style="grid-template-columns:repeat(6,1fr)"':'')+'>'+tile('ขาดงาน',bxNum(w.abs),'วัน','',w.abs?'warn':'')+(sw?tile('ขาดวันเสาร์',bxNum(w.absSat),'วัน','',w.absSat?'warn':''):'')+tile('ลา',(+w.lv).toLocaleString('en-US'),'วัน',w.types.length?w.types.map(function(t){return esc(t.name)+' '+t.days}).join(' · '):'')+
   tile('มาสาย',bxNum(w.late),'ครั้ง',w.late?'รวม '+bxMin(w.lateMin)+' · เฉลี่ย '+bxMin(avg)+'/ครั้ง':'',w.late?'warn':'')+tile('นอกพื้นที่',bxNum(w.off),'วัน','ลงเวลาเข้านอกพื้นที่',w.off?'warn':'')+tile('ขอแก้เวลา',bxNum(w.ta),'วัน','คำขอแก้เวลาที่ผ่านแล้ว')+'</div>';
  if(avg>120)h+='<div class="bx-warn" style="margin-top:10px">สายเฉลี่ยครั้งละ '+bxMin(avg)+' สูงผิดปกติ · ควรตรวจเวลาทำงานที่ตั้งไว้ของพนักงานคนนี้ (เช่น ทำงานเป็นกะ) ก่อนใช้ประกอบการประเมิน</div>';
  if(w.monthly.length){var T={abs:0,absSat:0,lv:0,late:0,lateMin:0,off:0,ta:0},z=function(v,u){return v?'<b>'+(+v).toLocaleString('en-US')+'</b>'+(u?' <small>'+u+'</small>':''):'<span class="z">–</span>'};
    w.monthly.forEach(function(x){T.abs+=x.abs;T.absSat+=x.absSat||0;T.lv+=x.lv;T.late+=x.late;T.lateMin+=x.lateMin||0;T.off+=x.off||0;T.ta+=x.ta||0});
    var lt=function(n,m){return n?'<b>'+bxNum(n)+'</b><small class="bx-sm">'+bxNum(m)+' นาที</small>':'<span class="z">–</span>'};
    h+='<table class="bx-mt"><thead><tr><th>เดือน</th><th>ขาดงาน<small>วัน</small></th>'+(sw?'<th>ขาดวันเสาร์<small>วัน</small></th>':'')+'<th>ลา<small>วัน</small></th><th>มาสาย<small>ครั้ง</small></th><th>นอกพื้นที่<small>วัน</small></th><th>ขอแก้เวลา<small>วัน</small></th></tr></thead><tbody>'+
     w.monthly.map(function(x){return '<tr><td>'+BX_MO[+x.ym.slice(5,7)-1]+' '+(+x.ym.slice(0,4)+543)+'</td><td>'+z(x.abs)+'</td>'+(sw?'<td>'+z(x.absSat)+'</td>':'')+'<td>'+z(x.lv)+'</td><td>'+lt(x.late,x.lateMin)+'</td><td>'+z(x.off)+'</td><td>'+z(x.ta)+'</td></tr>'}).join('')+
     '</tbody><tfoot><tr><td>รวม</td><td>'+z(T.abs)+'</td>'+(sw?'<td>'+z(T.absSat)+'</td>':'')+'<td>'+z(T.lv)+'</td><td>'+lt(T.late,T.lateMin)+'</td><td>'+z(T.off)+'</td><td>'+z(T.ta)+'</td></tr></tfoot></table>'}
  var chips=function(t,L){return L.length?'<details class="bx-dt"><summary>'+t+' <span class="trc">'+L.length+'</span></summary><div class="bx-chips">'+L.join('')+'</div></details>':''};
  h+=chips('วันที่ขาดงาน',w.absDays.map(function(d){return '<span>'+esc(dTxt(d))+'</span>'}))+chips('วันที่ขาดวันเสาร์',(w.absSatDays||[]).map(function(d){return '<span>'+esc(dTxt(d))+'</span>'}))+chips('วันที่ลงเวลานอกพื้นที่',(w.offDays||[]).map(function(d){return '<span>'+esc(dTxt(d))+'</span>'}))+chips('วันที่ขอแก้เวลา',w.taDays.map(function(x){return '<span>'+esc(dTxt(x[0]))+(x[1]?' · '+esc(x[1]):'')+'</span>'}));
  el.classList.remove('bx-note');el.classList.add('bx-wk');el.innerHTML=h}).catch(function(e){el.innerHTML='<span class="er">'+esc(e.message)+'</span>'})}
/* ── รายละเอียดรายคน (หัวหน้าแผนก · HR · ผู้บริหาร) ── */
function bxPerson(id){var m=BX.r.members.filter(function(x){return x.id===id})[0];if(!m)return;var f=BX.r.forms[m.form_key],S=m.scores||[];
  if(m.can.score&&m.can.isEv){bxScore(id);return}
  var cats=f&&S.length===25&&m.total!=null?f.c.map(function(c,ci){var v=S.slice(ci*5,ci*5+5);return Math.round(v.reduce(function(a,b){return a+b},0)/5/5*c.w*10)/10}):null;
  var row=function(l,v){return v?'<dt>'+l+'</dt><dd>'+v+'</dd>':''};
  var body='<div class="bx-ph">'+av(m.e,52)+'<div class="bx-pn" style="flex:1;min-width:0"><b>'+esc(bxNm(m.e))+(m.e.nickname?' <span class="faint" style="font-weight:400">('+esc(m.e.nickname)+')</span>':'')+'</b><span>'+esc(m.e.emp_code)+' · '+esc(m.e.position||'—')+' · '+esc(m.e.dept||'—')+(m.e.team?' / '+esc(m.e.team):'')+'</span></div>'+bxBadge(m)+(m.grp==='contract'?' <span class="badge b-warn">สัญญาจ้าง</span>':'')+'</div>'+
   (m.total!=null?'<div class="bx-sum"><div class="bx-sc2"><span>คะแนนรวม</span><b>'+m.total+'<small> / 100</small></b></div><div class="bx-sc2 g"><span>เกรด</span><b>'+esc(m.grade)+'</b></div><div class="bx-cb">'+(cats?f.c.map(function(c,i){return '<div class="bx-cr"><span>'+(i+1)+'. '+esc(c.n)+'</span><div class="bx-bar"><i style="width:'+Math.round(cats[i]/c.w*100)+'%"></i></div><b>'+cats[i]+'<small> / '+c.w+'</small></b></div>'}).join(''):'')+'</div></div>'
     :'<div class="bx-empty"><b>'+(m.status==='draft'?'อยู่ระหว่างประเมิน (บันทึกร่าง)':'ยังไม่ได้ประเมิน')+'</b><span>ผลคะแนนจะแสดงที่นี่เมื่อผู้ประเมินส่งผลครบ 25 ข้อ</span></div>')+
   '<dl class="bx-dl">'+row('ผู้ประเมิน',esc(m.evaluator||'—')+(m.by?' <span class="faint">(ทำแทนโดย '+esc(m.by)+')</span>':''))+row('ส่งผลเมื่อ',m.scored_at&&m.status!=='draft'?esc(dTxt(m.scored_at.slice(0,10))):'')+row('หัวหน้าแผนกอนุมัติ',m.dept_by?esc(m.dept_by)+(m.dept_at?' · '+esc(dTxt(m.dept_at.slice(0,10))):''):'')+
     row('แบบฟอร์ม',esc(m.form_key?bxFN(m.form_key):''))+row('วันผ่านทดลองงาน',m.ppd?esc(dTxt(m.ppd))+(m.days!=null?' · '+bxNum(m.days)+' วัน ณ วันตัดสิทธิ์':''):'')+'</dl>'+
   (m.comment?'<div class="bx-sec"><div class="bx-sh"><h4>ความเห็นผู้ประเมิน</h4></div><div style="font-size:14px;line-height:1.6">'+esc(m.comment)+'</div></div>':'')+
   (m.dept_note||m.exec_note?'<div class="bx-warn" style="margin-top:12px">'+esc(m.exec_note?'ผู้บริหารส่งกลับ: '+m.exec_note:'หัวหน้าแผนกส่งกลับ: '+m.dept_note)+'</div>':'')+
   (f&&S.length===25?'<details class="bx-dt bx-sec"><summary>คะแนนรายข้อ (25 ข้อ)</summary>'+f.c.map(function(c,ci){return '<div class="bx-cat" style="margin-top:10px"><h4>'+(ci+1)+'. '+esc(c.n)+'<span class="sp"></span><span class="faint" style="font-weight:400;font-size:12.5px">น้ำหนัก '+c.w+'%</span></h4>'+c.i.map(function(t,ii){var v=S[ci*5+ii];return '<div class="bx-it"><span>'+(ci+1)+'.'+(ii+1)+' '+esc(t)+'</span><span class="bx-g" title="'+(BX_SCALE[v]||'')+'">'+(v||'–')+'</span></div>'}).join('')+'</div>'}).join('')+'</details>':'')+
   '<div class="bx-sec" id="bxp-w"><div class="bx-note">กำลังโหลดข้อมูลการทำงาน…</div></div>'+
   (m.can.decide||m.can.back?'<label class="f" style="margin-top:14px"><span>เหตุผล (เมื่อส่งกลับ)</span><input id="bxp-n" placeholder="เช่น ขอทบทวนหมวด 2"></label><div class="er" id="bxp-e"></div>':'');
  var foot='<button class="btn" id="bxp-x">ปิด</button>'+(m.total!=null&&(BX.r.me.hr||BX.r.me.exec)?'<button class="btn" id="bxp-pv">ตัวอย่างการ์ด LINE</button>':'')+'<span class="sp" style="flex:1"></span>'+(m.can.decide?'<button class="btn" id="bxp-b" style="color:var(--bad)">ส่งกลับให้แก้</button><button class="btn pri" id="bxp-ok">อนุมัติ</button>':'')+(m.can.back?'<button class="btn" id="bxp-xb" style="color:var(--bad)">ส่งกลับให้ประเมินใหม่</button>':'');
  drawer('ผลประเมินรายคน',body,foot);$('.drw').classList.add('wide');bxWork(m.id,$('#bxp-w'));$('#bxp-x').onclick=closeD;
  var dec=function(ok,btn){var nt=$('#bxp-n')?$('#bxp-n').value:'';if(!ok&&!nt.trim()){$('#bxp-e').textContent='ใส่เหตุผลที่ส่งกลับ';return}busy(btn,1);aCall('bonusDecide',[m.id],ok,nt).then(function(x){busy(btn,0);if(x.ok===false){$('#bxp-e').textContent=x.error;return}closeD();toast(ok?'อนุมัติแล้ว':'ส่งกลับแล้ว');bxOpen(BX.rid)}).catch(function(e){busy(btn,0);toast(e.message,1)})};
  if($('#bxp-ok'))$('#bxp-ok').onclick=function(){dec(true,this)};if($('#bxp-b'))$('#bxp-b').onclick=function(){dec(false,this)};
  if($('#bxp-xb'))$('#bxp-xb').onclick=function(){var btn=this,nt=$('#bxp-n').value;if(!nt.trim()){$('#bxp-e').textContent='ใส่เหตุผลที่ส่งกลับ';return}busy(btn,1);aCall('bonusExecBack',m.id,nt).then(function(x){busy(btn,0);if(x.ok===false){$('#bxp-e').textContent=x.error;return}closeD();toast('ส่งกลับแล้ว · รอบกลับไปขั้นประเมิน');bxReload()}).catch(function(e){busy(btn,0);toast(e.message,1)})};
  if($('#bxp-pv'))$('#bxp-pv').onclick=function(){aCall('bonusPreviewCard',m.id).then(function(x){bxCardPreview(x.flex,x.alt)}).catch(function(e){toast(e.message,1)})}}
/* ตัวอย่างการ์ด LINE (แสดงจาก JSON ของการ์ดจริง แบบย่อ) */
function bxCardPreview(fx,alt){var tx=function(n){if(!n)return '';if(n.type==='text')return '<div style="font-size:'+({xxs:10,xs:11,sm:13,md:15,xxl:26}[n.size]||13)+'px;font-weight:'+(n.weight==='bold'?700:400)+';color:'+(n.color||'#101828')+';text-align:'+(n.align==='end'?'right':n.align||'left')+(n.flex?';flex:'+n.flex:'')+';margin-top:'+(n.margin?6:0)+'px">'+esc(n.text)+'</div>';
    if(n.type==='separator')return '<hr style="border:0;border-top:1px solid #EAECF0;margin:10px 0">';if(n.type==='box')return '<div style="display:flex;flex-direction:'+(n.layout==='horizontal'?'row':'column')+';gap:6px'+(n.flex?';flex:'+n.flex:'')+';margin-top:'+(n.margin?6:0)+'px">'+(n.contents||[]).map(tx).join('')+'</div>';return ''};
  var sec=function(s){return s?'<div style="padding:'+(s.paddingAll||'12px')+';background:'+(s.backgroundColor||'#fff')+'">'+(s.contents||[]).map(tx).join('')+'</div>':''};
  drawer('ตัวอย่างการ์ด LINE','<div class="bx-note" style="margin:0 0 10px">ข้อความแจ้งเตือนบนหน้าจอล็อก: "'+esc('Push Media Center · '+alt)+'" (ไม่มีคะแนน)</div><div style="background:#8CABD9;padding:18px;border-radius:12px"><div style="max-width:320px;margin:auto;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.15)">'+sec(fx.header)+sec(fx.body)+sec(fx.footer)+'</div></div>','<button class="btn" id="bxc-x">ปิด</button>');$('#bxc-x').onclick=closeD}

/* ── นำเข้าวันผ่านทดลองงาน (HR · 4 ธ.ค. 2569) · ไฟล์ CSV/Excel · หาแถวหัวตาราง "รหัสพนักงาน" + คอลัมน์ "วันที่ผ่านทดลองงาน" ให้เอง · ตรวจก่อนบันทึก ── */
function bxColL(i){var s='';i++;while(i>0){var m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s}
function bxPpdImport(){var A2=null,hr=-1,cc=-1,dc=-1,res=null;
  var body='<div class="bx-note" style="margin:0 0 10px">ใช้ไฟล์ CSV หรือ Excel ที่มีรหัสพนักงานกับวันที่ผ่านทดลองงาน (เช่น ไฟล์ Export พนักงาน + คอลัมน์ "วันผ่านทดลองงาน" หรือ Employee Master คอลัมน์ W) · วันที่แบบ วัน/เดือน/ปี (ค.ศ. หรือ พ.ศ.) · ระบบแสดงผลตรวจก่อน ยังไม่บันทึกจนกว่าจะกดยืนยัน</div>'+
   '<label class="f"><span>เลือกไฟล์</span><input type="file" id="bxp-f" accept=".csv,.xlsx,.xls"></label><div id="bxp-cols"></div><div id="bxp-res"></div><div class="er" id="bxp-e"></div>';
  drawer('นำเข้าวันผ่านทดลองงาน',body,'<button class="btn" id="bxp-x2">ปิด</button><button class="btn pri" id="bxp-go" disabled>บันทึก</button>');$('.drw').classList.add('wide');
  $('#bxp-x2').onclick=closeD;
  var dv=function(v){if(typeof v==='number'&&v>20000&&v<80000){var d=new Date(Math.round((v-25569)*864e5));return d.toISOString().slice(0,10)}if(v instanceof Date)return v.toISOString().slice(0,10);return String(v==null?'':v).trim()};   /* เลขวันที่ของ Excel → yyyy-mm-dd (ไม่อ่านตามรูปแบบแสดงผล กันสลับวัน/เดือน) */
  var rows=function(){return A2.slice(hr+1).map(function(r,i){return {row:hr+2+i,code:String(r[cc]==null?'':r[cc]).trim(),date:dv(r[dc])}}).filter(function(x){return x.code})};
  var check=function(){$('#bxp-e').textContent='';$('#bxp-res').innerHTML=SKi('200px','กำลังตรวจ…');$('#bxp-go').disabled=true;
    aCall('bonusPpdImport',rows(),false,false).then(function(r){res=r;var b=r.by,L=[['new','เพิ่มใหม่','b-ok'],['same','ตรงกับในระบบแล้ว','b-mute'],['conflict','มีค่าเดิมไม่ตรง','b-warn'],['empty','ในไฟล์ว่าง','b-mute'],['unmatched','ไม่พบรหัสในระบบ','b-bad'],['invalid','วันที่อ่านไม่ได้','b-bad'],['resigned','ลาออกแล้ว (ข้าม)','b-mute'],['dup','รหัสซ้ำในไฟล์','b-bad']];
      var att=r.items.filter(function(x){return /conflict|unmatched|invalid|dup/.test(x.st)||x.warn});
      $('#bxp-res').innerHTML='<div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">'+L.filter(function(x){return b[x[0]]}).map(function(x){return '<span class="badge '+x[2]+'">'+x[1]+' '+b[x[0]]+'</span>'}).join('')+'</div>'+
       (b.conflict?'<label style="display:flex;gap:8px;align-items:center;font-size:14px;margin:6px 0"><input type="checkbox" id="bxp-ow"> ทับค่าเดิม '+b.conflict+' คน ด้วยวันที่ในไฟล์</label>':'')+
       (r.missingInFile?'<div class="bx-warn">พนักงานที่ยังทำงาน '+r.missingInFile+' คน ไม่มีในไฟล์และยังไม่มีวันผ่านทดลองงาน · กรอกเองที่หน้าพนักงาน › ข้อมูลการจ้าง</div>':'')+
       (r.leaveTypes.length?'<div class="bx-note">วันนี้ใช้คิดสิทธิ์ลาด้วย: '+r.leaveTypes.map(esc).join(', ')+' (ลาได้หลังผ่านทดลองงาน)</div>':'')+
       (att.length?'<div class="tw" style="margin-top:10px;max-height:320px;overflow:auto"><table class="xd-t" style="min-width:560px"><thead><tr><th>แถว</th><th>รหัส</th><th>ชื่อ</th><th>ในไฟล์</th><th>ในระบบ</th><th>หมายเหตุ</th></tr></thead><tbody>'+att.slice(0,200).map(function(x){return '<tr><td>'+x.row+'</td><td>'+esc(x.code)+'</td><td>'+esc(x.name||'—')+'</td><td>'+esc(x.date?dTxt(x.date):x.raw)+'</td><td>'+esc(x.cur?dTxt(x.cur):'—')+'</td><td>'+esc({conflict:'ค่าเดิมไม่ตรง',unmatched:'ไม่พบรหัส',invalid:'วันที่ผิด / เป็นวันอนาคต',dup:'รหัสซ้ำ'}[x.st]||'')+(x.warn?' '+esc(x.warn):'')+'</td></tr>'}).join('')+'</tbody></table></div>':'');
      var n=function(){return (b.new||0)+($('#bxp-ow')&&$('#bxp-ow').checked?b.conflict||0:0)};
      var upd=function(){var k=n();$('#bxp-go').disabled=!k;$('#bxp-go').textContent='บันทึก '+k+' คน'};upd();if($('#bxp-ow'))$('#bxp-ow').onchange=upd;
    }).catch(function(e){$('#bxp-res').innerHTML='';$('#bxp-e').textContent=e.message})};
  var cols=function(){var H=A2[hr]||[],opt=function(sel){return H.map(function(h,i){return '<option value="'+i+'"'+(i===sel?' selected':'')+'>'+bxColL(i)+' · '+esc(String(h||'').slice(0,30))+'</option>'}).join('')};
    $('#bxp-cols').innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px"><label class="f"><span>คอลัมน์รหัสพนักงาน</span><select class="fsel" id="bxp-cc">'+opt(cc)+'</select></label><label class="f"><span>คอลัมน์วันที่ผ่านทดลองงาน</span><select class="fsel" id="bxp-dc">'+opt(dc)+'</select></label></div><div class="bx-note">หัวตารางแถวที่ '+(hr+1)+' · ข้อมูล '+(A2.length-hr-1)+' แถว</div>';
    $('#bxp-cc').onchange=function(){cc=+this.value;check()};$('#bxp-dc').onchange=function(){dc=+this.value;check()}};
  $('#bxp-f').onchange=function(){var f=this.files[0];if(!f)return;var fr=new FileReader();fr.onload=function(){pyXlsx().then(function(X){
    var wb=X.read(new Uint8Array(fr.result),{type:'array',raw:true,codepage:65001});A2=X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:'',raw:true});
    hr=-1;for(var i=0;i<Math.min(15,A2.length);i++){var r=A2[i].map(function(x){return String(x||'').trim()});var c=r.indexOf('รหัสพนักงาน');if(c<0)c=r.indexOf('รหัส');if(c<0)c=r.findIndex(function(x){return /รหัสพนักงาน|emp.?code/i.test(x)});if(c>=0){hr=i;cc=c;dc=r.findIndex(function(x){return /^วัน(ที่)?ผ่านทดลองงาน$/.test(x)});if(dc<0)dc=r.findIndex(function(x){return /ผ่าน.*ทดลองงาน/.test(x)&&!/อายุงาน/.test(x)});break}}
    if(hr<0){hr=0;cc=1;dc=22}if(dc<0)dc=22;cols();check()}).catch(function(e){$('#bxp-e').textContent=e.message})};fr.readAsArrayBuffer(f);this.value=''};
  $('#bxp-go').onclick=function(){var btn=this,ow=!!($('#bxp-ow')&&$('#bxp-ow').checked);ask({title:'บันทึกวันผ่านทดลองงาน?',desc:btn.textContent.replace('บันทึก ','')+' · บันทึกใน Audit Log รายคน · ใช้คิดสิทธิ์ลาประเภทผ่านทดลองงานด้วย'}).then(function(k){if(k!=='yes')return;busy(btn,1);
    aCall('bonusPpdImport',rows(),true,ow).then(function(x){busy(btn,0);closeD();toast('บันทึกวันผ่านทดลองงานแล้ว '+x.written+' คน');if(BX.rid&&BX.r&&BX.r.round.status==='draft')aCall('bonusRebuild',BX.rid).then(function(){bxOpen(BX.rid)});}).catch(function(e){busy(btn,0);$('#bxp-e').textContent=e.message})})}}

/* ── แบบฟอร์มประเมินรายแผนก (4 ธ.ค. 2569 ผู้ใช้ขอ): เลือกแผนก → แบบฟอร์มทุกตำแหน่งของแผนก · HR เปลี่ยนชื่อ/ย้ายแผนกได้ · หัวข้อ 25 ข้อแก้ไม่ได้ ── */
function bxFN(k){var f=((BX.boot&&BX.boot.forms)||[]).filter(function(x){return x.k===k})[0];return f?(f.n||f.g+' · '+f.t):String(k||'').replace('|',' · ')}
function bxFrmLoad(el){if(!el)return;if(BX.fx){bxFrmDraw(el);return}el.innerHTML='<section class="card state"><b>กำลังโหลดแบบฟอร์ม…</b></section>';
  aCall('bonusForms').then(function(d){BX.fx=d.forms;bxFrmDraw(el)}).catch(function(e){el.innerHTML='<div class="er">'+esc(e.message)+'</div>'})}
function bxFrmDraw(el){var B=BX.boot,F=BX.fx,hr=B.me.hr,D=B.depts||[],cnt={};F.forEach(function(f){cnt[f.d||'']=(cnt[f.d||'']||0)+1});
  if(BX.fd===undefined||(BX.fd&&!D.some(function(d){return d.id===BX.fd})))BX.fd=(D.filter(function(d){return cnt[d.id]})[0]||{id:''}).id;
  var L=F.filter(function(f){return (f.d||'')===BX.fd}),dn=(D.filter(function(x){return x.id===BX.fd})[0]||{}).name||'';
  var h='<section class="card"><div class="ch" style="flex-wrap:wrap;gap:10px"><h3>แบบฟอร์มประเมินรายแผนก</h3><span class="sp" style="flex:1"></span><label class="faint" style="display:flex;gap:8px;align-items:center">แผนก <select id="bxf-dep" class="fsel" style="height:36px;min-width:220px">'+
    D.map(function(d){return '<option value="'+esc(d.id)+'"'+(d.id===BX.fd?' selected':'')+'>'+esc(d.name)+' ('+(cnt[d.id]||0)+')</option>'}).join('')+'<option value=""'+(BX.fd===''?' selected':'')+'>ยังไม่กำหนดแผนก ('+(cnt['']||0)+')</option></select></label></div><div class="cb">'+
    '<div class="bx-note" style="margin:0 0 12px">'+(BX.fd===''?'แบบฟอร์มที่ยังไม่ได้กำหนดแผนก · เลือกแผนกให้แต่ละแบบฟอร์มแล้วกดบันทึก แบบฟอร์มจะย้ายไปอยู่ในแผนกนั้น':'แบบฟอร์มทุกตำแหน่งของแผนก '+esc(dn)+' · '+L.length+' แบบ')+' · หัวข้อประเมิน 25 ข้อแก้ไม่ได้ · เปลี่ยนชื่อไม่กระทบผลที่ให้คะแนนแล้ว</div>'+
    (L.length?L.map(function(f){return '<div class="bx-fm" data-bxfk="'+esc(f.k)+'"><div class="bx-fmh"><div style="flex:1;min-width:200px"><b>'+esc(f.n)+'</b><div class="faint" style="font-size:12px">ต้นฉบับ: '+esc(f.g+' · '+f.t)+(f.renamed?' · เปลี่ยนชื่อแล้ว':'')+'</div></div>'+
      (hr?'<input class="bx-fn" value="'+esc(f.n)+'" maxlength="80" aria-label="ชื่อแบบฟอร์ม" style="height:34px;width:240px"><select class="bx-fd fsel" style="height:34px;max-width:220px" aria-label="แผนกของแบบฟอร์ม"><option value="">— ยังไม่กำหนดแผนก —</option>'+D.map(function(d){return '<option value="'+esc(d.id)+'"'+(d.id===f.d?' selected':'')+'>'+esc(d.name)+'</option>'}).join('')+'</select><button type="button" class="btn sm pri bx-fs">บันทึก</button>':'')+'</div>'+
      '<details class="bx-dt"><summary>หัวข้อประเมิน 5 หมวด 25 ข้อ</summary>'+f.c.map(function(c,ci){return '<div class="bx-cat" style="margin-top:10px"><h4>'+(ci+1)+'. '+esc(c.n)+'<span class="sp"></span><span class="faint" style="font-weight:400;font-size:12.5px">น้ำหนัก '+c.w+'%</span></h4>'+c.i.map(function(t,ii){return '<div class="bx-it"><span>'+(ci+1)+'.'+(ii+1)+' '+esc(t)+'</span></div>'}).join('')+'</div>'}).join('')+'</details></div>'}).join('')
     :'<div class="faint" style="padding:18px;text-align:center">'+(BX.fd===''?'ทุกแบบฟอร์มกำหนดแผนกแล้ว':'แผนกนี้ยังไม่มีแบบฟอร์ม · เลือก "ยังไม่กำหนดแผนก" แล้วย้ายแบบฟอร์มมาที่แผนกนี้')+'</div>')+'</div></section>';
  el.innerHTML=h;
  $('#bxf-dep').onchange=function(){BX.fd=this.value;bxFrmDraw(el)};
  $$('.bx-fm').forEach(function(x){var b=x.querySelector('.bx-fs');if(!b)return;b.onclick=function(){var k=x.dataset.bxfk,f=F.filter(function(z){return z.k===k})[0],n=x.querySelector('.bx-fn').value.trim(),d=x.querySelector('.bx-fd').value;
    if(n===f.g+' · '+f.t)n='';busy(b,1);
    aCall('bonusFormMeta',k,{n:n,d:d}).then(function(r){busy(b,0);if(r.ok===false){toast(r.error,1);return}
      f.n=r.n;f.d=r.d;f.renamed=!!n;B.forms.forEach(function(z){if(z.k===k){z.n=r.n;z.d=r.d}});toast(d!==BX.fd?'บันทึกแล้ว · ย้ายไปแผนกที่เลือก':'บันทึกแล้ว');bxFrmDraw(el)}).catch(function(e){busy(b,0);toast(e.message,1)})}})}
function bxFrmPage(){var b=$('#bx-body'),act=$('#bx-act');if(!b)return;BX.r=null;act.innerHTML='<button class="btn" id="bx-back">‹ รอบทั้งหมด</button>';$('#bx-back').onclick=function(){BX.rid='';bxReload()};
  b.innerHTML='<div id="bxf-w"></div>';bxFrmLoad($('#bxf-w'))}
