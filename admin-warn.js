/* ── ใบเตือน (14 ธ.ค. 2569 ผู้ใช้สั่ง · Figma PMHR หน้า 93 `2547:16` + หน้าจอเหมือนระบบจริง `2572:16` · หลังบ้าน app/gas/employee/Warning.js) ──
 * แท็บ: ใบเตือน (รายการ · ปุ่มกรองตามสถานะ) · ใกล้ถึงเกณฑ์ · หัวข้อเตือน (เปิด/ปิด · เกณฑ์ · แม่แบบข้อความ)
 * สร้างใบเตือนเอง (ร่าง / ส่งทันที) · ดูใบเตือน + PDF A4 (ตัวสร้าง PDF เดียวกับใบสรุปโบนัส bxLib) · HR บันทึกรับทราบแทน · ยกเลิก (ต้องมีเหตุผล)
 * ออกใบอัตโนมัติ = Workflow "ใบเตือนขาดงานอัตโนมัติ" ที่ ตั้งค่า › Notification (ค่าเริ่มต้นปิด) */
var WN={tab:'list',st:'all',dept:'',q:'',a:'',b:'',d:null,near:null};
var WN_I={list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  near:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><path d="M7.5 7.5h.01"/></svg>',
  bolt:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
  doc:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>'};
var WN_MO=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
function wnDt(d){return d?dTxt(String(d).slice(0,10)):'-'}
function wnDtL(d){d=String(d||'').slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(d)?(+d.slice(8,10))+' '+WN_MO[+d.slice(5,7)-1]+' '+(+d.slice(0,4)+543):'-'}
function wnDates(ds){ds=(ds||[]).slice().sort();if(!ds.length)return '-';var same=ds.every(function(d){return d.slice(0,7)===ds[0].slice(0,7)});
  if(!same)return ds.map(function(d){return dTxt(d)}).join(', ');var t=dTxt(ds[0]).split(' ');return ds.map(function(d){return +d.slice(8,10)}).join(', ')+' '+t.slice(1).join(' ')}
function wnRound(ym){return ym?WN_MO[+ym.slice(5,7)-1]+' '+(+ym.slice(0,4)+543):'-'}
function wnLate(w){if(w.status!=='sent'||!w.issued_at)return false;return (Date.now()-new Date(w.issued_at).getTime())>3*864e5}
function wnSt(w){if(w.status==='draft')return '<span class="badge b-info">ร่าง · รอ HR ตรวจ</span>';if(w.status==='cancel')return '<span class="badge b-off">ยกเลิกแล้ว</span>';
  if(w.status==='ack')return '<span class="badge b-ok">รับทราบแล้ว</span>';return wnLate(w)?'<span class="badge b-bad">เกิน 3 วัน · ยังไม่รับทราบ</span>':'<span class="badge b-warn">รอรับทราบ</span>'}
function wnEmps(){return (A.d.employees||[]).filter(function(e){return e.status!=='resigned'}).sort(function(a,b){return String(a.emp_code||'').localeCompare(String(b.emp_code||''))})}
function wnDept(id){var d=((A.d.org||{}).departments||[]).filter(function(x){return x.id===id})[0];return d?d.name:''}
function wnNm(e){return e?((e.first_name||'')+' '+(e.last_name||'')).trim():''}
function wnCan(){return !!(WN.d&&WN.d.can&&WN.d.can.edit)}
function vWarn(){
  if(!WN.a){var t=dIso(new Date());WN.a=t.slice(0,8)+'01';WN.b=t}
  return '<div id="wn-ph"></div>'+wnTabs()+'<div id="wn-body">'+SK('t','กำลังโหลดใบเตือน…')+'</div>'}
function bWarn(){wnUiCss();WNH.id='';wnLoad()}
function wnTabs(){var T=[['list','#2F6FED',WN_I.list,'ใบเตือน'],['near','#C77700',WN_I.near,'ใกล้ถึงเกณฑ์'],['topic','#7C3AED',WN_I.tag,'หัวข้อเตือน']];
  return '<div class="rp-tabs" role="group" aria-label="ใบเตือน">'+T.map(function(t){return '<button type="button" class="has-tbi" data-wntab="'+t[0]+'" aria-pressed="'+(WN.tab===t[0])+'"><span class="tbi" style="--tc:'+t[1]+'">'+t[2]+'</span>'+t[3]+'</button>'}).join('')+'</div>'}
function wnLoad(){return aCall('warnBoot',WN.a,WN.b).then(function(d){WN.d=d;if(A.view!=='warn')return;wnDraw();if(WN.tab==='near')wnNearLoad()}).catch(function(e){var b=$('#wn-body');if(b)b.innerHTML='<section class="card state"><b>โหลดใบเตือนไม่ได้</b><span>'+esc(e.message)+'</span></section>'})}
function wnHead(sub,extra){var ph=$('#wn-ph');if(ph)ph.innerHTML='<div class="ph"><div><h1>ใบเตือน</h1><div class="sub">'+sub+'</div></div><span class="sp"></span>'+(extra||'')+'</div>'}
function wnDeptSel(){var ds=((A.d.org||{}).departments||[]).filter(function(d){return d.active!=='FALSE'});return '<span class="ofs"><select class="fsel" id="wn-dept" aria-label="แผนก"><option value="">ทุกแผนก</option>'+ds.map(function(d){return '<option value="'+esc(d.id)+'"'+(WN.dept===d.id?' selected':'')+'>'+esc(d.name)+'</option>'}).join('')+'</select></span>'}
function wnWfNote(){var w=WN.d&&WN.d.wf;if(w&&w.on)return '';return '<div class="bx-note" style="margin:0 0 12px;display:flex;align-items:center;gap:10px"><span style="flex:1">Workflow <b>ใบเตือนขาดงานอัตโนมัติ</b> ปิดอยู่ · ระบบยังไม่ออกใบเตือนเอง (HR สร้างเองได้) · เปิดแล้วนับขาดงานตั้งแต่วันที่เปิด ไม่ย้อนวันเก่า</span><button class="btn sm" id="wn-wf">เปิดที่ ตั้งค่า › Notification</button></div>'}
function wnDraw(){
  var tb=document.querySelector('.rp-tabs');if(tb)tb.outerHTML=wnTabs();
  if(WN.tab==='near')return wnNearDraw();if(WN.tab==='topic')return wnTopicDraw();
  var q=String(WN.q||'').trim().toLowerCase(),L=WN.d.list.filter(function(w){var e=(A.d.employees||[]).filter(function(x){return x.id===w.employee_id})[0];if(WN.dept&&!(e&&e.department_id===WN.dept))return false;if(!q)return true;return [w.no,w.name,w.code,w.dept,w.topic_name,e&&e.nickname].join(' ').toLowerCase().indexOf(q)>=0});
  var C={all:L.length,draft:0,sent:0,ack:0,cancel:0};L.forEach(function(w){C[w.status]=(C[w.status]||0)+1});
  var rows=L.filter(function(w){return WN.st==='all'||w.status===WN.st});
  var fq=document.activeElement&&document.activeElement.id==='wn-q';
  wnHead(L.length+' ใบ · '+esc(rngTxt(WN.a,WN.b)),'<span class="wn-q"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="wn-q" type="search" placeholder="ค้นหาชื่อ รหัส เลขที่" aria-label="ค้นหาพนักงาน" value="'+esc(WN.q||'')+'"></span>'+wnDeptSel()+dpBtn('wn-rg',WN.a,WN.b)+'<button class="btn" id="wn-rf">รีเฟรช</button>'+(wnCan()?'<button class="btn pri" id="wn-new">+ สร้างใบเตือน</button>':''));
  var S=[['all','ทั้งหมด'],['draft','ร่าง · รอ HR ตรวจ'],['sent','รอรับทราบ'],['ack','รับทราบแล้ว'],['cancel','ยกเลิกแล้ว']];
  $('#wn-body').innerHTML=wnWfNote()+'<div class="sum">'+S.map(function(s){return '<button type="button" data-wnst="'+s[0]+'" aria-pressed="'+(WN.st===s[0])+'"><b class="num">'+(C[s[0]]||0)+'</b><span>'+s[1]+'</span></button>'}).join('')+'</div>'+
    '<section class="card"><div class="tw"><table style="min-width:960px"><thead><tr><th>เลขที่</th><th>พนักงาน</th><th>หัวข้อ</th><th>ครั้งที่</th><th>วันที่เกิดเหตุ</th><th>ที่มา</th><th>วันที่ออก</th><th>สถานะ</th><th></th></tr></thead><tbody>'+
    (rows.length?rows.map(function(w){return '<tr class="ck" data-wnopen="'+esc(w.id)+'"><td class="num">'+esc(w.no)+'</td><td><a href="#" class="wn-emp" data-wnemp="'+esc(w.employee_id)+'" title="เปิดประวัติพนักงาน">'+esc(w.name)+'</a><div class="faint" style="font-size:12px">'+esc([w.code,w.dept].filter(Boolean).join(' · '))+'</div></td><td>'+esc(w.topic_name)+'</td><td>'+esc(w.level)+'</td><td>'+esc(wnDates(w.dates))+'</td><td><span class="badge b-mute">'+(w.source==='wf'?'Workflow':'HR สร้าง')+'</span></td><td>'+(w.issued_at?esc(wnDt(w.issued_at)):'<span class="faint">ยังไม่ส่ง</span>')+'</td><td>'+wnSt(w)+'</td><td style="text-align:right"><button class="btn sm'+(w.status==='draft'&&wnCan()?' pri':'')+'" data-wnopen="'+esc(w.id)+'">'+(w.status==='draft'&&wnCan()?'ตรวจแล้วส่ง':'ดูใบเตือน')+'</button></td></tr>'}).join(''):'<tr><td colspan="9" class="faint" style="text-align:center;padding:28px">'+(q?'ไม่พบใบเตือนที่ตรงกับ "'+esc(WN.q)+'"':'ไม่มีใบเตือนในช่วงนี้')+'</td></tr>')+
    '</tbody></table></div></section>';
  if(fq){var qi=$('#wn-q');if(qi){qi.focus();qi.setSelectionRange(qi.value.length,qi.value.length)}}}
function wnNearLoad(){WN.near=null;wnNearDraw();aCall('warnNear').then(function(r){WN.near=r;if(A.view==='warn'&&WN.tab==='near')wnNearDraw()}).catch(function(e){toast(e.message,1)})}
/* 14 ธ.ค. 2569 ผู้ใช้: เลือกได้ว่าจะดูเกณฑ์ไหน แสดงเฉพาะที่เลือก (จำในเครื่อง wn_ntp) + รูปพนักงาน */
function wnNtpGet(){try{var v=JSON.parse(localStorage.getItem('wn_ntp')||'null');return Array.isArray(v)?v:null}catch(e){return null}}
function wnNtpSet(v){try{if(v)localStorage.setItem('wn_ntp',JSON.stringify(v));else localStorage.removeItem('wn_ntp')}catch(e){}}
function wnNearDraw(){var r=WN.near;wnHead(r?'รอบ '+esc(wnRound(r.ym))+' · นับถึง '+esc(wnDt(r.to))+' · ระบบออกใบเตือนเมื่อครบเกณฑ์และพ้นวันที่ครบไปแล้ว 24 ชม.':'กำลังนับ…',wnDeptSel());
  if(!r){$('#wn-body').innerHTML=wnWfNote()+SK('t','กำลังนับขาดงาน / มาสายในรอบนี้…');return}
  var EM={};(A.d.employees||[]).forEach(function(y){EM[y.id]=y});
  var inD=r.rows.filter(function(x){var e=EM[x.employee_id];return !WN.dept||(e&&e.department_id===WN.dept)});
  var TP=[],TN={},CN={};r.rows.forEach(function(x){if(!TN[x.topic]){TN[x.topic]=x.topic_name;TP.push(x.topic)}});
  (WN.d.topics||[]).forEach(function(t){if(t.auto&&t.on&&!TN[t.k]){TN[t.k]=t.name;TP.push(t.k)}});
  inD.forEach(function(x){CN[x.topic]=(CN[x.topic]||0)+1});
  var sel=wnNtpGet(),on=function(k){return !sel||sel.indexOf(k)>=0};
  var rows=inD.filter(function(x){return on(x.topic)});
  var chips=TP.length?'<div class="sum" role="group" aria-label="เกณฑ์ที่แสดง" style="align-items:center"><span class="faint" style="font-size:13px;margin-right:4px">เกณฑ์ที่แสดง</span>'+TP.map(function(k){return '<button type="button" data-wnntp="'+esc(k)+'" aria-pressed="'+on(k)+'"><b class="num">'+(CN[k]||0)+'</b><span>'+esc(TN[k])+'</span></button>'}).join('')+'</div>':'';
  $('#wn-body').innerHTML=wnWfNote()+chips+'<section class="card"><div class="tw"><table style="min-width:860px"><thead><tr><th>พนักงาน</th><th>หัวข้อ</th><th>สะสมในรอบ</th><th>วันที่</th><th>ถึงเกณฑ์</th><th></th></tr></thead><tbody>'+
    (rows.length?rows.map(function(x){var left=x.need-x.n,e=EM[x.employee_id];return '<tr><td><div style="display:flex;align-items:center;gap:10px">'+(e?av(e,36):'')+'<div><b>'+esc(x.name)+'</b><div class="faint" style="font-size:12px">'+esc([x.code,x.dept].filter(Boolean).join(' · '))+'</div></div></div></td><td>'+esc(x.topic_name)+'</td><td><b class="num">'+x.n+'</b> <span class="faint">/ '+x.need+'</span></td><td>'+esc(wnDates(x.dates))+'</td><td>'+(left>0?'<span class="badge b-warn">อีก '+left+' '+esc(x.unit)+'</span>':(x.dates.slice().sort()[x.need-1]>=r.to?'<span class="badge b-bad">ถึงเกณฑ์แล้ว</span> <div class="faint" style="font-size:12px;margin-top:2px">รอพ้น 24 ชม. · ออกใบพรุ่งนี้ '+esc(String(WN.d.nt||'09:00'))+'</div>':'<span class="badge b-bad">ถึงเกณฑ์แล้ว</span>'))+'</td><td style="text-align:right">'+(wnCan()?'<button class="btn sm" data-wnmk="'+esc(x.employee_id)+'|'+esc(x.topic)+'">สร้างใบเตือน</button>':'')+'</td></tr>'}).join(''):'<tr><td colspan="6" class="faint" style="text-align:center;padding:28px">'+(sel&&!TP.some(on)?'ยังไม่ได้เลือกเกณฑ์ · กดเลือกเกณฑ์ด้านบน':'ไม่มีพนักงานที่ใกล้ถึงเกณฑ์ในรอบนี้')+'</td></tr>')+
    '</tbody></table></div></section>'}
function wnTopicDraw(){var T=WN.d.topics,cnt=WN.d.year_count||{};
  wnHead('เลือกได้ว่าจะเตือนเรื่องอะไร · หัวข้อที่ปิดจะไม่แสดงตอนสร้างใบเตือน และไม่เตือนอัตโนมัติ',wnCan()?'<button class="btn pri" id="wn-tadd">+ เพิ่มหัวข้อ</button>':'');
  $('#wn-body').innerHTML=wnWfNote()+coSetBar()+'<section class="card"><div class="ch"><h3>หัวข้อเตือน</h3><span class="faint" style="font-size:12px;margin-left:8px">หัวข้ออัตโนมัติ = ทำงานผ่าน Workflow ที่ ตั้งค่า › Notification</span></div><div class="list">'+T.map(function(t,i){var au=!!t.auto;
    var desc=au?(t.auto==='late'?'มาสาย':'ขาดงาน')+'ครบ '+(t.days||3)+' '+(t.auto==='late'?'ครั้ง':'วัน')+'ใน 1 รอบ (รายเดือน)'+(t.reissue!==false?' · '+(t.auto==='late'?'สาย':'ขาด')+'อีกครบ '+(t.days||3)+' '+(t.auto==='late'?'ครั้ง':'วัน')+'ออกใบใหม่':'')+' · '+(t.send==='draft'?'สร้างเป็นร่างให้ HR ตรวจก่อนส่ง':'ส่งทันที'):'HR สร้างเอง';
    return '<div class="li fl-r"><span class="fl-i" style="background:'+(au?'#FFF1E6;color:#C2410C':'#EEF0F3;color:#5B6472')+'">'+(au?WN_I.bolt:WN_I.doc)+'</span><div style="flex:1;min-width:0"><b>'+esc(t.name)+'</b> '+(t.on?'<span class="badge b-ok">เปิดใช้งาน</span>':'<span class="badge b-warn">ปิดอยู่</span>')+' '+(au?'<span class="badge b-info">อัตโนมัติ · Workflow</span>':'<span class="badge b-mute">HR สร้างเอง</span>')+'<div class="muted" style="font-size:12.5px">'+esc(desc)+'</div></div><div style="text-align:right;font-size:12.5px;margin-right:10px"><b>'+(cnt[t.k]?'ใบเตือน '+cnt[t.k]+' ใบในปีนี้':'—')+'</b></div>'+
      (wnCan()?'<button type="button" class="tg" role="switch" data-wntg="'+i+'" aria-checked="'+(!!t.on)+'" aria-label="เปิดใช้ '+esc(t.name)+'"><i></i></button><button class="btn sm" data-wnted="'+i+'">แก้ไข</button>':'')+'</div>'}).join('')+'</div></section>'}
function wnTopicsSave(T){return aCall('warnTopicsSave',T).then(function(r){WN.d.topics=r.topics;toast('บันทึกหัวข้อแล้ว');if(WN.tab==='topic')wnTopicDraw()})}
function wnTopicEdit(i){var add=i==null,t=add?{name:'',on:true,auto:'',rule:'ข้อบังคับเกี่ยวกับการทำงาน หมวดวินัยและโทษทางวินัย',tpl:'พนักงาน {name} '}:WN.d.topics[i],au=!!t.auto,u=t.auto==='late'?'ครั้ง':'วัน';
  drawer(add?'เพิ่มหัวข้อเตือน':'แก้ไขหัวข้อ · '+t.name,'<div class="dfs">'+
    '<label class="f"><span>ชื่อหัวข้อ <b class="req">*</b></span><input id="wt-n" maxlength="60" value="'+esc(t.name)+'"></label>'+
    '<label class="f apf-chk"><input type="checkbox" id="wt-on"'+(t.on?' checked':'')+'> เปิดใช้งาน</label>'+
    (au?'<div class="f"><span>วิธีออกใบเตือน</span><small class="faint">อัตโนมัติด้วย Workflow "ใบเตือนขาดงานอัตโนมัติ" (ตั้งค่า › Notification) · HR สร้างเองได้ด้วย</small></div>'+
      '<label class="f"><span>เตือนเมื่อ'+(t.auto==='late'?'มาสาย':'ขาดงาน')+'ครบ ('+u+')</span><input type="number" id="wt-d" min="1" max="31" value="'+(t.days||3)+'"><small class="faint">นับสะสมในรอบ ไม่ต้องติดกัน · '+(t.auto==='late'?'นับวันที่ลงเวลาเข้าช้ากว่าเวลาเข้างาน':'วันทำงานที่ไม่ลงเวลาและไม่มีใบลาที่อนุมัติ · วันหยุด วันลา และวันเสาร์ไม่นับ')+'</small></label>'+
      '<label class="f"><span>รอบการนับ</span><select disabled><option>รายเดือน</option></select></label>'+
      '<label class="f apf-chk"><input type="checkbox" id="wt-re"'+(t.reissue!==false?' checked':'')+'> '+(t.auto==='late'?'สาย':'ขาด')+'อีกครบจำนวนในรอบเดียวกัน ออกใบเตือนใหม่ (ตัวนับเริ่มใหม่หลังออกใบ)</label>'+
      '<label class="f"><span>วิธีส่ง</span><select id="wt-s"><option value="now"'+(t.send!=='draft'?' selected':'')+'>ส่งทันที</option><option value="draft"'+(t.send==='draft'?' selected':'')+'>สร้างเป็นร่างให้ HR ตรวจก่อนส่ง</option></select></label>'
      :'<div class="f"><span>วิธีออกใบเตือน</span><small class="faint">HR สร้างเองเท่านั้น</small></div>')+
    '<label class="f"><span>ลำดับขั้นการเตือน (นับในปี)</span><select disabled><option>ครั้งที่ 1 → ครั้งที่ 2 → ฉบับสุดท้าย</option></select><small class="faint">นับจำนวนใบเตือนเรื่องเดียวกันในปีปฏิทิน · ตอนสร้างเปลี่ยนเองได้</small></label>'+
    '<label class="f"><span>แม่แบบข้อความ</span><textarea id="wt-t" rows="4" maxlength="2000" style="font:inherit">'+esc(t.tpl||'')+'</textarea><small class="faint">ตัวแปร: {name} {code} {days} {dates} {no} {rule}</small></label>'+
    '<label class="f"><span>ข้อบังคับที่อ้างอิง</span><input id="wt-r" maxlength="300" value="'+esc(t.rule||'')+'"></label></div>',
    '<button class="btn" id="wt-x">ยกเลิก</button><span class="sp"></span><button class="btn pri" id="wt-ok">บันทึก</button>');
  $('#wt-x').onclick=closeD;
  $('#wt-ok').onclick=function(){var b=this,T=WN.d.topics.map(function(x){return Object.assign({},x)}),o=add?{k:'',auto:''}:T[i];
    o.name=$('#wt-n').value.trim();o.on=$('#wt-on').checked;o.tpl=$('#wt-t').value;o.rule=$('#wt-r').value;
    if(au){o.days=+$('#wt-d').value||3;o.reissue=$('#wt-re').checked;o.send=$('#wt-s').value}
    if(!o.name){toast('ใส่ชื่อหัวข้อ',1);return}if(add)T.push(o);b.disabled=true;wnTopicsSave(T).then(closeD).catch(function(e){b.disabled=false;toast(e.message,1)})}}

/* ── สร้าง / แก้ร่าง ── */
function wnForm(w,pre){var E=wnEmps(),T=WN.d.topics.filter(function(t){return t.on||(w&&w.topic===t.k)}),F={dates:(w&&w.dates||[]).slice()};
  WN.f=F;
  var cur=w||{employee_id:pre&&pre.emp||'',topic:pre&&pre.topic||((T[0]||{}).k)||'',to:{emp:1,lead:1,hr:1},issuer:'ผู้จัดการฝ่ายบุคคล',witness:'หัวหน้าตามสายงาน'};
  drawer(w?'ตรวจร่างใบเตือน · '+w.no:'สร้างใบเตือน','<div class="dfs">'+
    '<label class="f"><span>พนักงาน <b class="req">*</b></span><select id="wf-e"><option value="">เลือกพนักงาน</option>'+E.map(function(e){return '<option value="'+esc(e.id)+'"'+(cur.employee_id===e.id?' selected':'')+'>'+esc([e.emp_code,wnNm(e)].filter(Boolean).join(' ')+(wnDept(e.department_id)?' · '+wnDept(e.department_id):''))+'</option>'}).join('')+'</select></label>'+
    '<label class="f"><span>หัวข้อ <b class="req">*</b></span><select id="wf-t">'+T.map(function(t){return '<option value="'+esc(t.k)+'"'+(cur.topic===t.k?' selected':'')+'>'+esc(t.name)+'</option>'}).join('')+'</select><small class="faint" id="wf-prev"></small></label>'+
    '<label class="f"><span>ระดับการเตือน <b class="req">*</b></span><select id="wf-l">'+['ครั้งที่ 1','ครั้งที่ 2','ฉบับสุดท้าย'].map(function(l){return '<option'+(cur.level===l?' selected':'')+'>'+l+'</option>'}).join('')+'</select><small class="faint">ระบบเลือกให้ตามจำนวนใบเตือนเรื่องเดียวกันในปี · เปลี่ยนได้</small></label>'+
    '<div class="f"><span>วันที่เกิดเหตุ <b class="req">*</b></span><div id="wf-ds" style="display:flex;flex-wrap:wrap;gap:6px"></div><div style="display:flex;gap:8px;margin-top:6px"><input type="date" id="wf-d" max="'+dIso(new Date())+'" style="flex:1"><button type="button" class="btn sm" id="wf-da">เพิ่มวันที่</button></div><small class="faint" id="wf-dn">ขาดงาน / มาสาย: ดึงจากลงเวลาในรอบนี้ให้อัตโนมัติ (วันที่ยังไม่ถูกออกใบ)</small></div>'+
    '<label class="f"><span>รายละเอียด <b class="req">*</b></span><textarea id="wf-x" rows="5" maxlength="2000" style="font:inherit">'+esc(cur.detail||'')+'</textarea><small class="faint">เติมจากแม่แบบของหัวข้อ · แก้ได้</small></label>'+
    '<label class="f"><span>ข้อบังคับที่อ้างอิง</span><input id="wf-r" maxlength="300" value="'+esc(cur.rule||'')+'"></label>'+
    '<label class="f"><span>ผู้ออกใบเตือน</span><input id="wf-i" maxlength="80" value="'+esc(cur.issuer||'')+'"></label>'+
    '<label class="f"><span>พยาน</span><input id="wf-w" maxlength="80" value="'+esc(cur.witness||'')+'"></label>'+
    '<div class="f"><span>ส่งถึง</span><label class="apf-chk"><input type="checkbox" id="wf-to-e"'+(cur.to.emp?' checked':'')+'> พนักงาน (LINE · กดรับทราบในแอป)</label><label class="apf-chk"><input type="checkbox" id="wf-to-l"'+(cur.to.lead?' checked':'')+'> หัวหน้าตามสายงาน</label><label class="apf-chk"><input type="checkbox" id="wf-to-h"'+(cur.to.hr?' checked':'')+'> กลุ่ม HR</label><small class="faint">ส่งตาม Workflow "ใบเตือนขาดงานอัตโนมัติ" · Workflow ปิดอยู่ = บันทึกใบเตือนได้แต่ไม่ส่งแจ้งเตือน</small></div>'+
    '</div>','<button class="btn" id="wf-c">ยกเลิก</button><span class="sp"></span><button class="btn" id="wf-sd">บันทึกร่าง</button><button class="btn" id="wf-pv">'+fileIc('pdf')+' ดูตัวอย่าง PDF</button><button class="btn pri" id="wf-ok">ส่งใบเตือน</button>');
  var dsDraw=function(){F.dates.sort();$('#wf-ds').innerHTML=F.dates.length?F.dates.map(function(d,i){return '<span class="badge b-mute" style="display:inline-flex;align-items:center;gap:6px;padding:4px 8px">'+esc(dTxt(d))+'<button type="button" data-wfdx="'+i+'" aria-label="ลบวันที่" style="border:0;background:none;padding:0;cursor:pointer;color:inherit;font-size:14px;line-height:1">×</button></span>'}).join(''):'<span class="faint" style="font-size:12.5px">ยังไม่มีวันที่</span>'};
  dsDraw();$('#wf-ds').onclick=function(e){var b=e.target.closest('[data-wfdx]');if(b){F.dates.splice(+b.dataset.wfdx,1);dsDraw()}};
  $('#wf-da').onclick=function(){var v=$('#wf-d').value;if(!v)return;if(F.dates.indexOf(v)<0)F.dates.push(v);$('#wf-d').value='';dsDraw()};
  var fill=function(){var eid=$('#wf-e').value,tk=$('#wf-t').value;$('#wf-prev').textContent='';if(!eid||!tk)return;
    aCall('warnPrefill',eid,tk).then(function(p){if($('#wf-e').value!==eid||$('#wf-t').value!==tk)return;var t=WN.d.topics.filter(function(x){return x.k===tk})[0]||{};
      $('#wf-prev').textContent=p.prev.length?'ปีนี้มีใบเตือนเรื่อง'+t.name+'แล้ว '+p.prev.length+' ใบ ('+p.prev.map(function(x){return x.no+' · '+dTxt(x.at)}).join(', ')+')':'ปีนี้ยังไม่มีใบเตือนเรื่อง'+t.name;
      $('#wf-l').value=p.level;if(t.auto){F.dates=p.dates.slice();dsDraw();$('#wf-dn').textContent=p.dates.length?'ดึงจากลงเวลา: '+(t.auto==='late'?'มาสาย ':'ขาดงาน ')+p.dates.length+' '+(t.auto==='late'?'ครั้ง':'วัน')+'ในรอบนี้ที่ยังไม่ถูกออกใบ · ลบหรือเพิ่มได้':'ไม่พบ'+(t.auto==='late'?'การมาสาย':'วันขาดงาน')+'ในรอบนี้ · เพิ่มวันที่เอง'}
      $('#wf-x').value=p.detail;$('#wf-r').value=p.rule}).catch(function(e){toast(e.message,1)})};
  if(!w){$('#wf-e').onchange=fill;$('#wf-t').onchange=fill;if(cur.employee_id)fill()}
  var val=function(send){return {id:w?w.id:'',employee_id:$('#wf-e').value,topic:$('#wf-t').value,level:$('#wf-l').value,dates:F.dates.slice(),detail:$('#wf-x').value,rule:$('#wf-r').value,issuer:$('#wf-i').value,witness:$('#wf-w').value,send:send,
    to:{emp:$('#wf-to-e').checked?1:0,lead:$('#wf-to-l').checked?1:0,hr:$('#wf-to-h').checked?1:0}}};
  var save=function(b,send){var o=val(send);if(!o.employee_id){toast('เลือกพนักงาน',1);return}if(!o.dates.length){toast('ใส่วันที่เกิดเหตุ',1);return}if(!o.detail.trim()){toast('ใส่รายละเอียด',1);return}
    var go=function(){b.disabled=true;aCall('warnSave',o).then(function(r){closeD();toast(send==='now'?'ส่งใบเตือน '+r.no+' แล้ว':'บันทึกร่าง '+r.no+' แล้ว');WN.tab='list';wnLoad()}).catch(function(e){b.disabled=false;toast(e.message,1)})};
    if(send!=='now')return go();var e=wnEmps().filter(function(x){return x.id===o.employee_id})[0];
    ask({title:'ส่งใบเตือนถึง '+wnNm(e)+'?',desc:'พนักงานได้รับการ์ดใน LINE และกดรับทราบในแอป · ส่งแล้วแก้ไม่ได้ (ยกเลิกได้)',tone:'warn',buttons:[{k:'no',label:'ยกเลิก'},{k:'yes',label:'ส่งใบเตือน',cls:'pri'}]}).then(function(k){if(k==='yes')go()})};
  $('#wf-c').onclick=closeD;$('#wf-sd').onclick=function(){save(this,'draft')};$('#wf-ok').onclick=function(){save(this,'now')};
  $('#wf-pv').onclick=function(){var o=val('draft'),e=wnEmps().filter(function(x){return x.id===o.employee_id})[0];if(!e){toast('เลือกพนักงาน',1);return}var t=WN.d.topics.filter(function(x){return x.k===o.topic})[0]||{};
    wnPdf(Object.assign({no:w?w.no:'(ร่าง)',name:wnNm(e),code:e.emp_code,dept:wnDept(e.department_id),topic_name:t.name,status:'draft'},o,{issued_at:''}))}}

/* ── ดูใบเตือน ── */
function wnView(id){var w=WN.d.list.filter(function(x){return x.id===id})[0];if(!w)return;if(w.status==='draft'&&wnCan())return wnForm(w);
  var kv=function(a,b){return '<div style="display:flex;gap:12px;padding:8px 0;border-bottom:1px solid var(--line)"><span class="faint" style="width:130px;flex:none">'+a+'</span><b style="font-weight:600">'+b+'</b></div>'};
  drawer('ใบเตือน '+w.no,'<div class="dfs">'+wnSt(w)+'<div>'+kv('พนักงาน','<a href="#" class="wn-emp" data-wnemp="'+esc(w.employee_id)+'">'+esc(w.name)+'</a><span class="faint" style="display:block;font-weight:400;font-size:13px">'+esc([w.code,w.dept].filter(Boolean).join(' · '))+'</span>')+kv('หัวข้อ',esc(w.topic_name)+' · '+esc(w.level))+kv('วันที่เกิดเหตุ',esc(wnDates(w.dates)))+kv('รอบ',esc(wnRound(w.round)))+kv('ที่มา',w.source==='wf'?'Workflow อัตโนมัติ':'HR สร้าง')+kv('วันที่ออก',esc(wnDt(w.issued_at)))+
    (w.status==='ack'?kv('รับทราบ',esc(wnDt(w.ack_at))+' '+esc(String(w.ack_at||'').slice(11,16))+' น. · '+(w.ack_by==='self'?'พนักงานกดในแอป':'HR บันทึกแทน')):'')+(w.ack_note?kv('ความเห็นพนักงาน',esc(w.ack_note)):'')+(w.status==='cancel'?kv('เหตุผลที่ยกเลิก',esc(w.cancel_note||'-')):'')+'</div>'+
    '<div class="f"><span>รายละเอียด</span><div style="white-space:pre-wrap;line-height:1.6">'+esc(w.detail)+'</div></div>'+
    (w.status==='sent'&&wnCan()?'<label class="f"><span>HR บันทึกรับทราบแทน</span><input id="wv-an" maxlength="500" placeholder="เช่น พนักงานลงชื่อรับทราบในกระดาษ"><small class="faint">ใช้เมื่อพนักงานรับทราบนอกแอป</small></label>':'')+
    (w.status!=='cancel'&&wnCan()?'<label class="f"><span>ยกเลิกใบเตือน</span><input id="wv-cn" maxlength="300" placeholder="เหตุผลที่ยกเลิก (จำเป็น)"></label>':'')+'</div>',
    '<div class="wn-ft"><button class="btn" id="wv-x">ปิด</button><span class="sp"></span>'+(w.status!=='cancel'&&wnCan()?'<button class="btn" id="wv-cc" style="color:#B42318">ยกเลิกใบเตือน</button>':'')+(w.status==='sent'&&wnCan()?'<button class="btn" id="wv-ak">บันทึกรับทราบแทน</button>':'')+'<button class="btn" id="wv-pdf">'+fileIc('pdf')+' ดาวน์โหลด PDF</button></div>');
  $('#wv-x').onclick=closeD;$('#wv-pdf').onclick=function(){wnPdf(w)};
  if($('#wv-ak'))$('#wv-ak').onclick=function(){var b=this;b.disabled=true;aCall('warnAckHr',w.id,$('#wv-an').value).then(function(){closeD();toast('บันทึกรับทราบแล้ว');wnLoad()}).catch(function(e){b.disabled=false;toast(e.message,1)})};
  if($('#wv-cc'))$('#wv-cc').onclick=function(){var b=this,n=$('#wv-cn').value.trim();if(!n){toast('ใส่เหตุผลที่ยกเลิก',1);$('#wv-cn').focus();return}
    ask({title:'ยกเลิกใบเตือน '+w.no+'?',desc:'ใบเตือนนี้จะไม่นับเป็นครั้งที่ของปี · พนักงานไม่เห็นในแอปอีก',tone:'warn',buttons:[{k:'no',label:'ไม่ยกเลิก'},{k:'yes',label:'ยกเลิกใบเตือน',cls:'pri'}]}).then(function(k){if(k!=='yes')return;b.disabled=true;
      aCall('warnCancel',w.id,n).then(function(){closeD();toast('ยกเลิกแล้ว');wnLoad()}).catch(function(e){b.disabled=false;toast(e.message,1)})})}}

/* ── หนังสือตักเตือน A4 (PDF) ── */
function wnCo(){var c=(typeof coBr==='function'&&coBr())||(A.d.companies||[])[0]||{};return {name:c.name_th||c.name||'Push Media',logo:c.logo||''}}
function wnLetterH(w){var co=wnCo(),dt=w.issued_at?wnDtL(w.issued_at):wnDtL(dIso(new Date())),ack=w.status==='ack';
  var sig=function(t,n,s){return '<div class="wnl-sg"><div class="ln"></div><div>('+esc(n||'.................................................')+')</div><div class="t">'+t+'</div>'+(s?'<div class="s">'+s+'</div>':'')+'</div>'};
  return '<div class="wnl"><div class="wnl-hd">'+(co.logo?'<img src="'+esc(co.logo)+'" alt="">':'<b class="co">'+esc(co.name)+'</b>')+'<div class="no">เลขที่ '+esc(w.no||'-')+'<br>วันที่ '+esc(dt)+'</div></div>'+
    '<h2>หนังสือตักเตือน</h2><div class="lv">'+esc(w.level||'')+'</div>'+
    '<table class="wnl-kv"><tr><td>เรื่อง</td><td>ตักเตือนกรณี'+esc(w.topic_name||'')+'</td></tr><tr><td>เรียน</td><td>คุณ'+esc(w.name||'')+(w.code?' รหัสพนักงาน '+esc(w.code):'')+(w.dept?' แผนก '+esc(w.dept):'')+'</td></tr><tr><td>วันที่เกิดเหตุ</td><td>'+esc((w.dates||[]).map(wnDtL).join(', ')||'-')+'</td></tr></table>'+
    '<p>'+esc(w.detail||'')+'</p>'+
    '<p>บริษัทขอให้พนักงานปรับปรุงตนเองและปฏิบัติตาม'+esc(w.rule||'ข้อบังคับเกี่ยวกับการทำงาน')+'อย่างเคร่งครัด หากพนักงานกระทำผิดซ้ำในเรื่องเดียวกันอีกภายใน 1 ปี นับแต่วันที่กระทำผิด บริษัทจะพิจารณาลงโทษตามข้อบังคับเกี่ยวกับการทำงานต่อไป</p>'+
    '<div class="wnl-sgs">'+sig('ผู้ออกหนังสือ',w.issuer?'':'',esc(w.issuer||''))+sig('พยาน','',esc(w.witness||''))+sig('ผู้รับทราบ (พนักงาน)',w.name,ack?'รับทราบทางแอป LINE เมื่อ '+esc(wnDtL(w.ack_at))+' '+esc(String(w.ack_at||'').slice(11,16))+' น.':'')+'</div>'+
    (w.ack_note?'<div class="wnl-nt"><b>ความเห็นของพนักงาน</b><br>'+esc(w.ack_note)+'</div>':'')+
    '<div class="wnl-ft">การลงชื่อรับทราบไม่ได้หมายความว่าพนักงานยอมรับความผิด · หนังสือนี้ออกจากระบบ Push Media Center</div></div>'}
var WN_CSS='.wnl{width:794px;min-height:1123px;box-sizing:border-box;padding:56px 64px;background:#fff;color:#111;font-size:15px;line-height:1.75;position:relative}.wnl-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;border-bottom:2px solid #1B3A6B;padding-bottom:14px}.wnl-hd img{height:44px;width:auto}.wnl-hd .co{font-size:18px;color:#1B3A6B}.wnl-hd .no{text-align:right;font-size:13px;color:#374151}.wnl h2{text-align:center;font-size:24px;margin:28px 0 0;letter-spacing:.5px}.wnl .lv{text-align:center;color:#B42318;font-weight:700;margin-bottom:18px}.wnl-kv{border-collapse:collapse;margin:0 0 14px;min-width:0!important}.wnl-kv td{padding:3px 0;vertical-align:top;border:0}.wnl-kv td:first-child{width:120px;color:#4B5563}.wnl p{margin:0 0 12px;text-indent:40px;white-space:pre-wrap}.wnl-sgs{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:56px;text-align:center;font-size:13.5px}.wnl-sg .ln{border-bottom:1px dotted #6B7280;height:40px;margin:0 8px 6px}.wnl-sg .t{color:#4B5563}.wnl-sg .s{font-size:12px;color:#1B3A6B;margin-top:2px}.wnl-nt{margin-top:24px;padding:10px 14px;border:1px solid #E5E7EB;border-radius:8px;font-size:13.5px}.wnl-ft{position:absolute;left:64px;right:64px;bottom:28px;border-top:1px solid #E5E7EB;padding-top:6px;font-size:11px;color:#6B7280}';
var WN_UI_CSS='.wn-q{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--sf);min-width:220px}.wn-q svg{width:16px;height:16px;color:var(--fnt);flex:none}.wn-q input{border:0;outline:0;background:transparent;font:inherit;width:100%;min-width:0}.wn-q:focus-within{border-color:#111}a.wn-emp{color:inherit;font-weight:700;text-decoration:none}a.wn-emp:hover{text-decoration:underline;color:#1B3A6B}.wn-ft{display:flex;flex-wrap:wrap;align-items:center;gap:8px;width:100%}.wn-ft .sp{flex:1 1 0;min-width:0}@media(max-width:700px){.wn-q{min-width:0;flex:1 1 100%}}';
function wnUiCss(){if($('#wn-ui-css'))return;var s=document.createElement('style');s.id='wn-ui-css';s.textContent=WN_UI_CSS;document.head.appendChild(s)}
function wnCss(){if($('#wn-css'))return;var s=document.createElement('style');s.id='wn-css';s.textContent=WN_CSS;document.head.appendChild(s)}
function wnPdf(w){wnCss();if(typeof bxLib!=='function'){toast('สร้าง PDF ไม่ได้',1);return}toast('กำลังสร้าง PDF…');
  var box=document.createElement('div');box.style.cssText='position:fixed;left:-12000px;top:0;z-index:-1';box.innerHTML=wnLetterH(w);document.body.appendChild(box);var pg=box.firstChild;
  bxLib().then(function(){return Promise.all([].map.call(pg.querySelectorAll('img'),function(im){return im.complete&&im.naturalWidth?0:new Promise(function(ok){im.onload=im.onerror=ok;setTimeout(ok,4000)})}))}).then(function(){return html2canvas(pg,{scale:2,useCORS:true,backgroundColor:'#ffffff',logging:false})}).then(function(cv){
    var doc=new window.jspdf.jsPDF({orientation:'p',unit:'mm',format:'a4',compress:true});doc.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,210,297);box.remove();
    wnPdf.last=1;fvOpen(doc.output('datauristring').replace(/^data:application\/pdf;[^,]*,/,'data:application/pdf;base64,'),'ใบเตือน_'+String(w.no||'ร่าง').replace(/[^\w-]/g,'')+'_'+String(w.name||'').replace(/\s+/g,'_')+'.pdf')}).catch(function(e){box.remove();toast((e&&e.message)||'สร้าง PDF ไม่ได้',1)})}

/* ── การกด ── */
document.addEventListener('click',function(e){if(A.view!=='warn')return;var t=e.target.closest('[data-wnemp],[data-wnntp],[data-wntab],[data-wnst],[data-wnopen],[data-wnmk],[data-wntg],[data-wnted],#wn-new,#wn-rf,#wn-rg,#wn-tadd,#wn-wf');if(!t)return;
  if(t.dataset.wnemp){e.preventDefault();e.stopPropagation();if(typeof closeD==='function')closeD();go('profile',t.dataset.wnemp);return}
  if(t.dataset.wnntp){var k=t.dataset.wnntp,all=[].map.call(document.querySelectorAll('[data-wnntp]'),function(b){return b.dataset.wnntp}),cur=wnNtpGet()||all.slice(),i=cur.indexOf(k);if(i>=0)cur.splice(i,1);else cur.push(k);wnNtpSet(all.every(function(x){return cur.indexOf(x)>=0})?null:cur);wnNearDraw();return}
  if(t.dataset.wntab){WN.tab=t.dataset.wntab;wnDraw();if(WN.tab==='near'&&!WN.near)wnNearLoad();return}
  if(t.dataset.wnst){WN.st=t.dataset.wnst;wnDraw();return}
  if(t.dataset.wnopen){e.stopPropagation();wnView(t.dataset.wnopen);return}
  if(t.dataset.wnmk){var p=t.dataset.wnmk.split('|');wnForm(null,{emp:p[0],topic:p[1]});return}
  if(t.dataset.wntg){var i=+t.dataset.wntg,T=WN.d.topics.map(function(x){return Object.assign({},x)});T[i].on=!T[i].on;t.setAttribute('aria-checked',String(T[i].on));wnTopicsSave(T).catch(function(er){toast(er.message,1);wnTopicDraw()});return}
  if(t.dataset.wnted){wnTopicEdit(+t.dataset.wnted);return}
  if(t.id==='wn-new'){wnForm(null);return}
  if(t.id==='wn-tadd'){wnTopicEdit(null);return}
  if(t.id==='wn-rf'){if(WN.tab==='near')wnNearLoad();else wnLoad();return}
  if(t.id==='wn-wf'){A.stab='notify';go('set');return}
  if(t.id==='wn-rg'){dpRange(t,{a:WN.a,b:WN.b,max:dIso(new Date())},function(a,z){if(!a){var td=dIso(new Date());a=td.slice(0,4)+'-01-01';z=td}WN.a=a;WN.b=z;wnLoad()});return}});
document.addEventListener('change',function(e){if(A.view!=='warn'||e.target.id!=='wn-dept')return;WN.dept=e.target.value;wnDraw()});
document.addEventListener('input',function(e){if(A.view!=='warn'||e.target.id!=='wn-q')return;WN.q=e.target.value;wnDraw()});

/* ── ประวัติใบเตือนในหน้าประวัติพนักงาน (1 ม.ค. 2570 ผู้ใช้) · เฉพาะคนที่เห็นเมนูใบเตือน · ทุกปี ทุกสถานะ ทั้งรับทราบและยังไม่รับทราบ ── */
var WNH={id:'',rows:null,err:''};
function wnHistOk(){try{return navFor(A.d.me).indexOf('warn')>=0}catch(e){return false}}
function wnHistCard(e){if(!e||!wnHistOk())return '';var h=WNH.id===e.id?WNH:null,R=h&&h.rows;
  var body=!R?SK('mini'):h.err?'<span class="muted">โหลดประวัติใบเตือนไม่ได้ · '+esc(h.err)+'</span>':!R.length?'<span class="muted">ไม่เคยได้รับใบเตือน</span>':
    R.map(function(w,k){   /* 1 ม.ค. 2570 ผู้ใช้: การ์ดขนาดเท่าการ์ดอื่น → รายการแทนตาราง */
      var ack=w.status==='ack'?'รับทราบ '+esc(wnDt(w.ack_at))+' · '+(w.ack_by==='self'?'พนักงานกดในแอป':'HR บันทึกแทน'):w.status==='sent'?'<span style="color:#B45309">ยังไม่รับทราบ'+(w.issued_at?(function(n){return n<1?' · ส่งวันนี้':' · รอ '+n+' วัน'})(Math.floor((Date.now()-new Date(w.issued_at).getTime())/864e5)):'')+'</span>':w.status==='cancel'?'<span class="faint">ยกเลิก · '+esc(w.cancel_note||'-')+'</span>':'<span class="faint">ยังไม่ส่ง</span>';
      return '<div class="wnh-it ck" data-wnh="'+esc(w.id)+'" style="cursor:pointer'+(k?';border-top:1px solid var(--line);padding-top:10px;margin-top:10px':'')+'"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><div><b>'+esc(w.no)+' '+esc(w.topic_name)+'</b> <span class="muted">· '+esc(/^\d+$/.test(String(w.level))?'ครั้งที่ '+w.level:w.level)+'</span></div>'+wnSt(w)+'</div>'+
        '<div class="muted" style="font-size:13px">เกิดเหตุ '+esc(wnDates(w.dates))+(w.issued_at?' · ออก '+esc(wnDt(w.issued_at)):'')+'</div><div style="font-size:13px">'+ack+'</div></div>'}).join('');
  var n=R?R.filter(function(w){return w.status==='sent'||w.status==='ack'}).length:0,un=R?R.filter(function(w){return w.status==='sent'}).length:0;
  return '<section class="card" id="pf-warn"><div class="ch"><h3>ประวัติใบเตือน</h3>'+(R&&R.length?'<span class="faint" style="margin-left:8px;font-size:13px">ได้รับ '+n+' ใบ'+(un?' · ยังไม่รับทราบ '+un+' ใบ':'')+'</span>':'')+'</div><div class="cb">'+body+'</div></section>'}
function wnHistLoad(id){if(!wnHistOk()||WNH.id===id)return;WNH={id:id,rows:null,err:''};
  aCall('warnEmp',id).then(function(r){if(WNH.id!==id)return;WNH.rows=r;wnHistPaint()}).catch(function(x){if(WNH.id!==id)return;WNH.rows=[];WNH.err=x.message;wnHistPaint()})}
function wnHistPaint(){var c=$('#pf-warn');if(!c||A.id!==WNH.id)return;c.outerHTML=wnHistCard(emp(A.id))}
document.addEventListener('click',function(e){var t=e.target.closest('[data-wnh]');if(!t||!WNH.rows)return;var w=WNH.rows.filter(function(x){return x.id===t.dataset.wnh})[0];if(!w)return;wnUiCss();
  if(!WN.d)WN.d={list:[],can:{edit:false},topics:[]};if(!WN.d.list.some(function(x){return x.id===w.id}))WN.d.list=WN.d.list.concat([w]);wnView(w.id)});
