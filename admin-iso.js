/* เมนู ระบบคุณภาพ ISO · Phase 4 ระบบควบคุมเอกสาร (30 ธ.ค. 2569 · Figma หน้า 118 S02–S05 S03B S19 S20 · ช่วงทดลอง)
 * ข้อมูล: app-cf/src/iso.js (D1 iso_*) · ตรวจสิทธิ์ isoAuth (app/gas/admin/Iso.js) · เห็นเมนู = ผู้ดูแลระบบ + รายชื่อ iso_access + แผงสิทธิ์ iso.v
 * แท็บ: ภาพรวม · ทะเบียนเอกสาร · รอฉันดำเนินการ · ตั้งค่า · คลาสขึ้นต้น iso- · ฟังก์ชันขึ้นต้น iso
 * ไม่มีสถานะ "ผ่าน ISO" ในระบบ (ยังไม่ได้ตรวจรับรองจริง) */
var ISO_ST={draft:['ร่าง','#52525B','#F1F2F4'],review:['รอตรวจสอบ','#9A6700','#FFF4D6'],approve:['รออนุมัติ','#9A6700','#FFF4D6'],returned:['ส่งกลับแก้ไข','#C0392B','#FDECEA'],
  effective:['มีผลใช้งาน','#15803D','#E7F6EC'],superseded:['ถูกแทนที่','#52525B','#F1F2F4'],cancelled:['ยกเลิก','#71717A','#F4F4F5'],obsolete:['ยกเลิกใช้','#71717A','#F4F4F5'],pending:['อยู่ระหว่างแก้ไข/อนุมัติ','#9A6700','#FFF4D6']};
var ISO_ACT={create:'สร้างเอกสาร',file:'แนบไฟล์',file_del:'ลบไฟล์',submit:'ส่งตรวจสอบ',pass:'ตรวจสอบผ่าน',approve:'อนุมัติ',return:'ส่งกลับแก้ไข',effective:'มีผลใช้งาน',new_rev:'เริ่มฉบับแก้ไขใหม่',cancel:'ยกเลิกร่าง',obsolete:'ยกเลิกใช้เอกสาร'};
var ISO_TM=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
/* ไอคอนเส้นของเมนูนี้ (ชุดหลักไม่มี) · iso = โล่ (Figma 118 แถบเมนูซ้าย) */
if(typeof ICON!=='undefined'){ICON.iso='<path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6z"/><path d="m9 12 2 2 4-4"/>';ICON.isodoc='<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>';ICON.isoplus='<path d="M12 5v14M5 12h14"/>'}
if(typeof SVX_TABI!=='undefined'){SVX_TABI.isoh=['dash','#2F6FED'];SVX_TABI.isol=['log','#2F6FED'];SVX_TABI.isot=['check','#B45309'];SVX_TABI.isos=['set','#52525B']}
function isoF(){return A.isoF||(A.isoF={tab:'isoh',q:'',type:'',dept:'',st:'',id:null})}
function isoD(d){d=String(d||'');var m=/^(\d{4})-(\d{2})-(\d{2})(?: (\d{2}:\d{2}))?/.exec(d);return m?(+m[3])+' '+ISO_TM[+m[2]-1]+' '+(+m[1]+543)+(m[4]?' '+m[4]:''):'—'}
function isoB(st){var x=ISO_ST[st]||[st,'#52525B','#F1F2F4'];return '<span class="badge iso-b" style="color:'+x[1]+';background:'+x[2]+'">'+esc(x[0])+'</span>'}
function isoRev(n){return 'Rev '+String(n==null?0:n).padStart(2,'0')}
function isoKb(n){n=+n||0;return n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
var ISO_CSS='.iso-trial svg,.iso-sec h3 svg,.iso-file>svg{width:18px;height:18px;flex:none}.iso-trial svg{margin-top:1px}.iso-act .btn svg,#iso-new .btn svg,.iso-sec label.btn svg{width:16px;height:16px}.iso-trial{display:flex;gap:10px;align-items:flex-start;background:#FFF8E6;border:1px solid #F3DFA8;color:#6B4E00;border-radius:10px;padding:10px 14px;font-size:13px;margin-bottom:14px}'+
 '.iso-kpi{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-bottom:16px}.iso-kpi button{all:unset;cursor:pointer;background:var(--sf);border:1px solid var(--line);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:4px}.iso-kpi button:hover{border-color:#1b3a6b}'+
 '.iso-kpi b,.iso-kpi b .svx-n{font-size:26px;font-weight:700;color:#111;line-height:1.2}.iso-kpi span{font-size:13px;color:var(--mut)}.iso-kpi .hot b{color:#1b3a6b}'+
 '.iso-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0}.iso-bar input,.iso-bar select{height:36px;border:1px solid var(--line);border-radius:8px;padding:0 10px;font:inherit;background:#fff}.iso-bar input{min-width:240px}'+
 '.iso-t{width:100%;border-collapse:collapse;font-size:14px}.iso-t th{text-align:left;font-weight:600;color:var(--mut);font-size:12.5px;padding:9px 12px;border-bottom:1px solid var(--line);background:#FAFAFA;position:sticky;top:0}.iso-t td{padding:10px 12px;border-bottom:1px solid #F0F0F0;vertical-align:top}'+
 '.iso-t tr[data-iso]{cursor:pointer}.iso-t tr[data-iso]:hover td{background:#F6F8FC}.iso-code{font-family:ui-monospace,Menlo,monospace;font-weight:600;color:#1b3a6b;white-space:nowrap}'+
 '.iso-g{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:16px;align-items:start}.iso-sec{background:var(--sf);border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:16px}.iso-sec h3{font-size:15px;margin:0 0 12px;display:flex;align-items:center;gap:8px}'+
 '.iso-kv{display:grid;grid-template-columns:150px 1fr;gap:8px 12px;font-size:14px}.iso-kv dt{color:var(--mut)}.iso-kv dd{margin:0}'+
 '.iso-file{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #F0F0F0;font-size:14px}.iso-file:last-child{border-bottom:0}.iso-file .h{font-family:ui-monospace,Menlo,monospace;font-size:11px;color:var(--mut)}'+
 '.iso-act{display:flex;gap:8px;flex-wrap:wrap}.iso-wait{background:#F6F8FC;border:1px solid #DCE3F0;border-radius:10px;padding:10px 12px;font-size:13.5px;margin-bottom:12px}'+
 '.iso-log{list-style:none;margin:0;padding:0}.iso-log li{position:relative;padding:0 0 14px 20px;font-size:13.5px}.iso-log li::before{content:"";position:absolute;left:4px;top:6px;width:8px;height:8px;border-radius:50%;background:#1b3a6b}.iso-log li::after{content:"";position:absolute;left:7.5px;top:16px;bottom:0;width:1px;background:#DCE3F0}.iso-log li:last-child::after{display:none}'+
 '.iso-log .m{color:var(--mut);font-size:12.5px}.iso-log .n{background:#FAFAFA;border-radius:8px;padding:6px 10px;margin-top:4px}.iso-log .rt li::before{background:#C0392B}'+
 '.iso-fm{display:grid;gap:12px}.iso-fm label{display:grid;gap:5px;font-size:13.5px;font-weight:600}.iso-fm input,.iso-fm select,.iso-fm textarea{font:inherit;font-weight:400;border:1px solid var(--line);border-radius:8px;padding:8px 10px}.iso-fm .hint{font-weight:400;color:var(--mut);font-size:12.5px}'+
 '.iso-chips{display:flex;gap:6px;flex-wrap:wrap}.iso-chip{display:inline-flex;align-items:center;gap:6px;background:#EEF2F8;color:#1b3a6b;border-radius:999px;padding:3px 6px 3px 10px;font-size:13px}.iso-chip button{all:unset;cursor:pointer;width:18px;height:18px;border-radius:50%;text-align:center;line-height:18px}.iso-chip button:hover{background:#D6DFEE}'+
 '.iso-dc{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #F0F0F0;font-size:14px}.iso-dc span{flex:1;min-width:0}.iso-dc input{width:96px;flex:none;height:34px;border:1px solid var(--line);border-radius:8px;padding:0 10px;font:inherit;text-transform:uppercase}'+
 '.iso-empty{text-align:center;color:var(--mut);padding:36px 12px;font-size:14px}@media(max-width:1100px){.iso-kpi{grid-template-columns:repeat(3,minmax(0,1fr))}.iso-g{grid-template-columns:1fr}}@media(max-width:640px){.iso-kpi{grid-template-columns:repeat(2,minmax(0,1fr))}.iso-bar input,.iso-bar select{flex:1 1 100%;min-width:0}.iso-kv{grid-template-columns:1fr}}';
function isoCss(){if(!$('#iso-css')){var s=document.createElement('style');s.id='iso-css';s.textContent=ISO_CSS;document.head.appendChild(s)}}
function isoErr(e){toast((e&&e.message)||String(e||'ระบบขัดข้อง'),true)}

function vIso(){isoCss();return '<div class="ph"><div><h1>ระบบคุณภาพ ISO</h1><div class="sub">ระบบควบคุมเอกสาร ISO 9001 · แต่ละแผนกเป็นเจ้าของเอกสารของตัวเอง · ISO Manager กำกับภาพรวม</div></div><span class="sp"></span><span id="iso-new"></span></div>'+
  '<div class="iso-trial">'+ic('warn')+'<div><b>ช่วงทดลอง · ระบบควบคุมเอกสาร</b> · ระบบนี้ช่วยจัดการเอกสารและหลักฐานเตรียมการตรวจประเมิน ไม่ได้แสดงว่าบริษัทผ่านการรับรอง ISO 9001</div></div>'+
  '<div class="svx-tabs svx-tl" role="tablist" id="iso-tabs"></div><div id="iso-body">'+SK('rows','กำลังโหลด…')+'</div>'}
function bIso(){isoBoot()}
function isoBoot(){return aCall('isoBoot').then(function(b){A.isoB=b;isoTabs();isoShow()}).catch(function(e){$('#iso-body')&&($('#iso-body').innerHTML='<div class="iso-empty">'+esc(e.message||'โหลดไม่ได้')+'</div>')})}
function isoTabs(){var b=A.isoB,f=isoF(),box=$('#iso-tabs');if(!box||!b)return;var T=[['isoh','ภาพรวม',null],['isol','ทะเบียนเอกสาร',b.n.all],['isot','รอฉันดำเนินการ',b.n.todo]];if(b.canCfg)T.push(['isos','ตั้งค่า',null]);
  if(T.every(function(t){return t[0]!==f.tab}))f.tab='isoh';
  box.innerHTML=T.map(function(t){return svxTab('data-isot',t[0],t[1],t[2],f.tab===t[0]&&!f.id)}).join('');svxInd(box,false);
  $$('[data-isot]').forEach(function(x){x.onclick=function(){f.tab=x.dataset.isot;f.id=null;$$('[data-isot]').forEach(function(y){y.classList.toggle('on',y===x);y.setAttribute('aria-selected',y===x)});svxInd(box,true);isoShow()}});
  var nb=$('#iso-new');if(nb)nb.innerHTML=b.canNew?'<button class="btn pri" id="iso-add">'+ic('isoplus')+' สร้างเอกสาร</button>':'';var ad=$('#iso-add');if(ad)ad.onclick=function(){isoForm(null)}}
function isoShow(){var f=isoF();if(f.id)return isoOpen(f.id);if(f.tab==='isol')return isoList();if(f.tab==='isot')return isoTodo();if(f.tab==='isos')return isoCfg();return isoHome()}
function isoGoList(st){var f=isoF();f.tab='isol';f.st=st||'';f.id=null;isoTabs();isoList()}

/* ── ภาพรวม ── */
function isoHome(){var b=A.isoB,n=b.n,el=$('#iso-body');if(!el)return;
  var K=[['','เอกสารทั้งหมด',n.all],['effective','มีผลใช้งาน',n.effective],['pending','อยู่ระหว่างแก้ไข/อนุมัติ',n.pending],['due','ครบรอบทบทวนใน 1 เดือน',n.due],['unread','ยังไม่รับทราบ (ของฉัน)',n.unread]];
  var R=b.me.roles,role=[R.admin?'ผู้ดูแลระบบ':'',R.iso_mgr?'ISO Manager':'',R.dc?'ผู้ควบคุมเอกสาร':'',R.top?'ผู้บริหารสูงสุด':'',R.head.length?'หัวหน้าแผนก':''].filter(Boolean).join(' · ')||'ผู้อ่านเอกสาร';
  el.innerHTML='<div class="iso-kpi">'+K.map(function(k,i){return '<button data-isok="'+k[0]+'" class="'+(i===4&&k[2]?'hot':'')+'"><b>'+svxN(k[2])+'</b><span>'+k[1]+'</span></button>'}).join('')+'</div>'+
   '<div class="iso-g"><div class="iso-sec"><h3>'+ic('check')+' รอฉันดำเนินการ</h3>'+isoTodoTbl(b.todo.slice(0,8))+(b.todo.length>8?'<button class="btn sm" id="iso-more">ดูทั้งหมด '+b.todo.length+' รายการ</button>':'')+'</div>'+
   '<div class="iso-sec"><h3>'+ic('emp')+' บทบาทของฉัน</h3><dl class="iso-kv"><dt>ชื่อ</dt><dd>'+esc(b.me.name)+'</dd><dt>ตำแหน่ง</dt><dd>'+esc(b.me.pos||'—')+'</dd><dt>บทบาทในระบบ ISO</dt><dd>'+esc(role)+'</dd></dl>'+
   (b.tmp&&b.tmp.emps&&b.tmp.emps.length?'<p class="muted" style="font-size:12.5px;margin:12px 0 0">ผู้ดูแลชั่วคราว '+(b.tmpOn?'ใช้ได้ถึง '+isoD(b.tmp.until):'หมดอายุแล้ว')+'</p>':'')+'</div></div>';
  svxCount(el);$$('[data-isok]').forEach(function(x){x.onclick=function(){isoGoList(x.dataset.isok)}});var m=$('#iso-more');if(m)m.onclick=function(){isoF().tab='isot';isoTabs();isoTodo()};isoRowBind(el)}
function isoTodoTbl(L){if(!L.length)return '<div class="iso-empty">ไม่มีเอกสารที่รอคุณ</div>';
  return '<table class="iso-t"><thead><tr><th>เลขเอกสาร</th><th>ชื่อเอกสาร</th><th>ฉบับ</th><th>ขั้นที่รอ</th><th>ส่งเมื่อ</th></tr></thead><tbody>'+L.map(function(t){return '<tr data-iso="'+esc(t.id)+'"><td class="iso-code">'+esc(t.code)+'</td><td>'+esc(t.title)+'</td><td>'+isoRev(t.rev)+'</td><td>'+(t.step?'ขั้น '+t.step+' · ':'')+esc(t.role)+(t.via==='admin'?' <span class="muted">(ทำแทน)</span>':'')+'</td><td>'+isoD(t.at)+'</td></tr>'}).join('')+'</tbody></table>'}
function isoTodo(){var el=$('#iso-body');if(!el)return;el.innerHTML='<div class="iso-sec">'+isoTodoTbl(A.isoB.todo)+'</div>';isoRowBind(el)}
function isoRowBind(el){[].forEach.call(el.querySelectorAll('[data-iso]'),function(r){r.onclick=function(){isoF().id=r.dataset.iso;isoTabs();isoOpen(r.dataset.iso)}})}

/* ── ทะเบียนเอกสาร ── */
function isoList(){var f=isoF(),b=A.isoB,el=$('#iso-body');if(!el)return;
  var opt=function(v,t,cur){return '<option value="'+esc(v)+'"'+(v===cur?' selected':'')+'>'+esc(t)+'</option>'};
  el.innerHTML='<div class="iso-bar"><input id="iso-q" placeholder="ค้นหาเลขเอกสาร หรือชื่อเอกสาร" value="'+esc(f.q)+'">'+
   '<select id="iso-ty">'+opt('','ทุกประเภท',f.type)+Object.keys(b.types).map(function(k){return opt(k,k+' · '+b.types[k],f.type)}).join('')+'</select>'+
   '<select id="iso-dp">'+opt('','ทุกแผนก',f.dept)+opt('GEN','GEN · ส่วนกลาง',f.dept)+b.deps.map(function(d){return opt(d.id,(d.code?d.code+' · ':'')+d.name,f.dept)}).join('')+'</select>'+
   '<select id="iso-st">'+opt('','ใช้งานอยู่ทั้งหมด',f.st)+opt('effective','มีผลใช้งาน',f.st)+opt('pending','อยู่ระหว่างแก้ไข/อนุมัติ',f.st)+opt('draft','ร่าง (ยังไม่เคยมีผล)',f.st)+opt('due','ครบรอบทบทวนใน 1 เดือน',f.st)+opt('unread','ยังไม่รับทราบ (ของฉัน)',f.st)+opt('obsolete','ยกเลิกใช้',f.st)+opt('cancelled','ยกเลิก',f.st)+'</select></div><div class="iso-sec" id="iso-lst" style="padding:0;overflow:auto">'+SK('rows','กำลังโหลด…')+'</div>';
  var tm,load=function(){aCall('isoList',{q:f.q,type:f.type,dept:f.dept,st:f.st}).then(function(r){var L=$('#iso-lst');if(!L)return;
    L.innerHTML=r.rows.length?'<table class="iso-t"><thead><tr><th>เลขเอกสาร</th><th>ชื่อเอกสาร</th><th>แผนก</th><th>ฉบับที่มีผล</th><th>วันที่มีผล</th><th>ทบทวนครั้งถัดไป</th><th>สถานะ</th><th>ฉัน</th></tr></thead><tbody>'+r.rows.map(function(d){
      return '<tr data-iso="'+esc(d.id)+'"><td class="iso-code">'+esc(d.code)+'</td><td>'+esc(d.title)+(d.clauses?'<div class="muted" style="font-size:12px">ข้อกำหนด '+esc(d.clauses)+'</div>':'')+'</td><td>'+esc(d.dept_code)+'</td><td>'+(d.eff_rev==null?'—':isoRev(d.eff_rev))+'</td><td>'+isoD(d.eff_date)+'</td><td>'+isoD(d.next_review)+'</td><td>'+isoB(d.st)+'</td><td>'+(d.read==null?'':d.read?'<span class="muted">รับทราบแล้ว</span>':'<b style="color:#1b3a6b">ยังไม่รับทราบ</b>')+'</td></tr>'}).join('')+'</tbody></table>':'<div class="iso-empty">ไม่พบเอกสาร</div>';
    isoRowBind(L)}).catch(isoErr)};
  $('#iso-q').oninput=function(){f.q=this.value;clearTimeout(tm);tm=setTimeout(load,250)};
  ['ty','dp','st'].forEach(function(k){$('#iso-'+k).onchange=function(){f[{ty:'type',dp:'dept',st:'st'}[k]]=this.value;load()}});load()}

/* ── รายละเอียดเอกสาร ── */
function isoOpen(id){var el=$('#iso-body');if(!el)return;el.innerHTML=SK('rows','กำลังโหลด…');aCall('isoGet',{id:id}).then(function(g){A.isoG=g;isoDraw(g)}).catch(function(e){isoErr(e);isoF().id=null;isoTabs();isoShow()})}
function isoDraw(g){var el=$('#iso-body'),d=g.d,cur=g.revs.filter(function(r){return r.rev===d.cur_rev})[0]||g.revs[0],c=g.can;if(!el)return;
  var btn=function(k,t,cls){return '<button class="btn '+(cls||'')+'" data-isoa="'+k+'">'+t+'</button>'};
  var acts=[c.edit?btn('edit','แก้ไขรายละเอียด'):'',c.submit?btn('submit','ส่งตรวจสอบ','pri'):'',c.decide?btn('ok',cur&&cur.st==='approve'?'อนุมัติ':'ตรวจสอบผ่าน','pri'):'',c.decide?btn('back','ส่งกลับแก้ไข'):'',
    c.newRev?btn('newrev','แก้ไขเป็นฉบับใหม่'):'',c.ack?btn('ack','รับทราบเอกสารนี้','pri'):'',c.cancel?btn('cancel','ยกเลิกร่างนี้'):'',c.obsolete?btn('obs','ยกเลิกใช้เอกสาร'):''].join('');
  var files=function(r,editable){var F=r?r.files:[];return (F.length?F.map(function(f){return '<div class="iso-file">'+ic('isodoc')+'<div style="flex:1;min-width:0"><a href="#" data-isof="'+esc(f.k)+'" data-isor="'+r.rev+'">'+esc(f.name)+'</a><div class="h">'+isoKb(f.size)+' · SHA-256 '+esc((f.h||'').slice(0,16))+'…</div></div>'+(editable?'<button class="btn sm" data-isodel="'+esc(f.k)+'">ลบ</button>':'')+'</div>'}).join(''):'<div class="muted" style="font-size:13.5px">ยังไม่มีไฟล์</div>')+
    (editable?'<label class="btn sm" style="margin-top:10px;display:inline-flex;gap:6px;cursor:pointer">'+ic('isoplus')+' แนบไฟล์<input type="file" id="iso-up" hidden accept=".pdf,.png,.jpg,.jpeg,.webp,.docx,.xlsx,.pptx"></label><div class="muted" style="font-size:12px;margin-top:6px">PDF รูปภาพ Word Excel PowerPoint · ไม่เกิน 10 MB ต่อไฟล์</div>':'')};
  var eff=g.revs.filter(function(r){return r.st==='effective'})[0];
  el.innerHTML='<div class="iso-bar" style="margin-top:0"><button class="btn sm" id="iso-back">‹ กลับ</button><span class="iso-code" style="font-size:18px">'+esc(d.code)+'</span><b style="font-size:18px">'+esc(d.title)+'</b>'+isoB(cur&&cur.st!=='effective'&&d.st!=='obsolete'?cur.st:d.st)+'</div>'+
   (g.wait?'<div class="iso-wait">รอ <b>'+esc(g.wait.role)+'</b> · '+(g.wait.who.length?esc(g.wait.who.join(', ')):'ยังไม่มีผู้ดำรงตำแหน่ง ผู้ดูแลระบบทำแทนได้')+(c.why&&!c.decide?'<div class="muted" style="margin-top:4px">'+esc(c.why)+'</div>':'')+'</div>':'')+
   (acts?'<div class="iso-act" style="margin-bottom:16px">'+acts+'</div>':'')+
   '<div class="iso-g"><div>'+
    '<div class="iso-sec"><h3>'+ic('isodoc')+' ข้อมูลเอกสาร</h3><dl class="iso-kv"><dt>ประเภท</dt><dd>'+esc(d.type+' · '+(A.isoB.types[d.type]||''))+'</dd><dt>แผนกเจ้าของ</dt><dd>'+esc(d.dept_code+' · '+(d.dept||''))+'</dd><dt>ข้อกำหนด ISO 9001</dt><dd>'+esc(d.clauses||'—')+'</dd>'+
     '<dt>ฉบับที่มีผล</dt><dd>'+(d.eff_rev==null?'ยังไม่มี':isoRev(d.eff_rev)+' · มีผล '+isoD(d.eff_date))+'</dd><dt>ทบทวนครั้งถัดไป</dt><dd>'+isoD(d.next_review)+' <span class="muted">(ทุก '+d.review_m+' เดือน)</span></dd><dt>ผู้สร้าง</dt><dd>'+esc(d.by||'—')+'</dd></dl></div>'+
    (eff&&eff!==cur?'<div class="iso-sec"><h3>'+ic('check')+' ฉบับที่มีผลใช้งาน · '+isoRev(eff.rev)+'</h3>'+files(eff,false)+'</div>':'')+
    (cur?'<div class="iso-sec"><h3>'+ic('isodoc')+' '+(cur.st==='effective'?'ไฟล์เอกสาร':'ฉบับที่กำลังทำ')+' · '+isoRev(cur.rev)+' '+isoB(cur.st)+'</h3>'+(cur.note?'<p style="margin:0 0 10px;font-size:14px"><span class="muted">รายละเอียดการเปลี่ยนแปลง:</span> '+esc(cur.note)+'</p>':'')+files(cur,c.edit)+'</div>':'')+
    '<div class="iso-sec"><h3>'+ic('log')+' ประวัติฉบับ (Revision)</h3>'+(g.revs.length?'<table class="iso-t"><thead><tr><th>ฉบับ</th><th>สถานะ</th><th>รายละเอียดการเปลี่ยนแปลง</th><th>ผู้จัดทำ</th><th>มีผลเมื่อ</th></tr></thead><tbody>'+g.revs.map(function(r){return '<tr><td>'+isoRev(r.rev)+'</td><td>'+isoB(r.st)+'</td><td>'+esc(r.note||'—')+'</td><td>'+esc(r.by||'')+(r.by_pos?'<div class="muted" style="font-size:12px">'+esc(r.by_pos)+'</div>':'')+'</td><td>'+isoD(r.eff_at)+'</td></tr>'}).join('')+'</tbody></table>':'<div class="muted">—</div>')+'</div>'+
   '</div><div>'+
    (c.history?'<div class="iso-sec"><h3>'+ic('clock')+' ประวัติการตรวจและอนุมัติ</h3>'+(g.log.length?'<ul class="iso-log">'+g.log.map(function(x){return '<li><b>'+esc(ISO_ACT[x.act]||x.act)+'</b> · '+isoRev(x.rev)+(x.step?' · ขั้น '+x.step:'')+'<div class="m">'+esc(x.by||'')+(x.pos&&x.pos!==x.by?' · '+esc(x.pos):'')+(x.role?' · '+esc(x.role):'')+' · '+isoD(x.at)+'</div>'+(x.note?'<div class="n">'+esc(x.note)+'</div>':'')+(x.hash?'<div class="m" style="font-family:ui-monospace,Menlo,monospace;font-size:11px">ไฟล์ '+esc(x.hash.split(',').map(function(h){return h.slice(0,12)}).join(', '))+'</div>':'')+'</li>'}).join('')+'</ul>':'<div class="muted">—</div>')+'</div>':'')+
    (d.eff_rev!=null?'<div class="iso-sec"><h3>'+ic('emp')+' ผู้รับทราบ '+isoRev(d.eff_rev)+' · '+g.ackN+' คน</h3>'+(g.acked?'<p style="margin:0 0 8px;color:#15803D;font-size:13.5px">คุณรับทราบแล้ว</p>':'')+(g.acks.length?g.acks.map(function(a){return '<div class="iso-file"><div style="flex:1">'+esc(a.n)+'<div class="h">'+esc(a.p||'')+'</div></div><span class="muted" style="font-size:12.5px">'+isoD(a.at)+'</span></div>'}).join(''):'')+'</div>':'')+
   '</div></div>';
  $('#iso-back').onclick=function(){isoF().id=null;isoTabs();isoShow()};isoBindD(g)}
function isoReload(g){A.isoG=g;isoDraw(g);aCall('isoBoot').then(function(b){A.isoB=b;var f=isoF(),id=f.id;isoTabs();f.id=id}).catch(function(){})}
function isoNote(title,need,label){return new Promise(function(res){drawer(title,'<div class="iso-fm"><label>'+esc(label||'หมายเหตุ')+(need?' <span style="color:#C0392B">*</span>':' <span class="hint">(ไม่บังคับ)</span>')+'<textarea id="iso-nt" rows="4"></textarea></label></div>','<button class="btn" id="iso-nx">ยกเลิก</button><button class="btn pri" id="iso-ny">ยืนยัน</button>');
  $('#iso-nx').onclick=function(){closeD();res(null)};$('#iso-ny').onclick=function(){var v=$('#iso-nt').value.trim();if(need&&!v){toast('กรุณาใส่'+(label||'เหตุผล'),true);return}closeD();res(v)}})}
function isoBindD(g){var d=g.d,id=d.id,run=function(fn,a,btn){busy(btn,true);return aCall(fn,Object.assign({id:id},a||{})).then(function(r){isoReload(r);return r}).catch(isoErr).then(function(r){busy(btn,false);return r})};
  $$('[data-isoa]').forEach(function(b){b.onclick=function(){var k=b.dataset.isoa;
    if(k==='edit')return isoForm(g);
    if(k==='submit')return ask({title:'ส่ง '+d.code+' ตรวจสอบ?',desc:'ขั้นที่ 1 หัวหน้าแผนกเจ้าของเอกสาร (เอกสารส่วนกลาง = ผู้ควบคุมเอกสาร) · ขั้นที่ 2 ผู้อนุมัติตามประเภทเอกสาร · ระหว่างรอแก้ไฟล์ไม่ได้'}).then(function(x){if(x==='yes')run('isoSubmit',{},b).then(function(r){r&&toast('ส่งตรวจสอบแล้ว')})});
    if(k==='ok')return isoNote('ยืนยัน'+b.textContent,false,'ความเห็น').then(function(v){if(v!==null)run('isoDecide',{act:'ok',note:v},b).then(function(r){r&&toast(r.d.st==='effective'?'อนุมัติแล้ว · เอกสารมีผลใช้งาน':'ส่งต่อขั้นถัดไปแล้ว')})});
    if(k==='back')return isoNote('ส่งกลับแก้ไข',true,'เหตุผลที่ส่งกลับ').then(function(v){if(v)run('isoDecide',{act:'back',note:v},b).then(function(r){r&&toast('ส่งกลับให้ผู้จัดทำแล้ว')})});
    if(k==='newrev')return isoNote('แก้ไขเป็นฉบับใหม่ · '+isoRev(d.cur_rev+1),true,'รายละเอียดการเปลี่ยนแปลง').then(function(v){if(v)run('isoNewRev',{note:v},b).then(function(r){r&&toast('เริ่ม '+isoRev(r.d.cur_rev)+' แล้ว · ฉบับเดิมยังใช้ได้จนกว่าฉบับใหม่ได้รับอนุมัติ')})});
    if(k==='ack')return run('isoAck',{},b).then(function(r){r&&toast('รับทราบแล้ว')});
    if(k==='cancel')return ask({title:'ยกเลิกร่างนี้?',desc:'ประวัติยังเก็บไว้ · '+(d.cur_rev?'ฉบับที่มีผลเดิมยังใช้งานต่อ':'เลขเอกสารนี้จะไม่ถูกนำกลับมาใช้'),tone:'warn',buttons:[{k:'no',label:'ไม่ยกเลิก'},{k:'yes',label:'ยกเลิกร่าง',cls:'pri'}]}).then(function(x){if(x==='yes')run('isoCancel',{},b)});
    if(k==='obs')return isoNote('ยกเลิกใช้ '+d.code,true,'เหตุผลการยกเลิกใช้').then(function(v){if(v)run('isoObsolete',{note:v},b).then(function(r){r&&toast('ยกเลิกใช้แล้ว')})})}});
  $$('[data-isof]').forEach(function(a){a.onclick=function(e){e.preventDefault();aCall('isoFileGet',{id:id,k:a.dataset.isof,rev:+a.dataset.isor}).then(function(f){var m=/^data:([^;]+);base64,(.*)$/.exec(f.data),b=atob(m[2]),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
    var url=URL.createObjectURL(new Blob([u],{type:m[1]}));if(/pdf|image/.test(m[1]))window.open(url,'_blank');else{var x=document.createElement('a');x.href=url;x.download=f.name;document.body.appendChild(x);x.click();x.remove()}setTimeout(function(){URL.revokeObjectURL(url)},60000)}).catch(isoErr)}});
  $$('[data-isodel]').forEach(function(b){b.onclick=function(){ask({title:'ลบไฟล์นี้ออกจากฉบับนี้?',tone:'warn',icon:'del'}).then(function(x){if(x==='yes')run('isoFileDel',{k:b.dataset.isodel},b)})}});
  var up=$('#iso-up');if(up)up.onchange=function(){var f=up.files[0];if(!f)return;if(f.size>10*1024*1024){toast('ไฟล์ใหญ่เกิน 10 MB',true);return}
    var rd=new FileReader();rd.onload=function(){toast('กำลังอัปโหลด '+f.name+' …');run('isoFileAdd',{name:f.name,data:rd.result}).then(function(r){r&&toast('แนบไฟล์แล้ว')})};rd.readAsDataURL(f)}}

/* ── สร้าง / แก้ไขรายละเอียด ── */
function isoForm(g){var b=A.isoB,d=g&&g.d,cur=g&&g.revs.filter(function(r){return r.rev===d.cur_rev})[0],R=b.me.roles,mgr=R.admin||R.iso_mgr||R.dc;
  var deps=b.deps.filter(function(x){return mgr||R.head.indexOf(x.id)>=0}),lock=!!(d&&d.cur_rev>0)||!!d;
  var opt=function(v,t,c){return '<option value="'+esc(v)+'"'+(v===c?' selected':'')+'>'+esc(t)+'</option>'};
  drawer(d?'แก้ไข '+d.code:'สร้างเอกสารใหม่','<div class="iso-fm">'+
   '<label>ประเภทเอกสาร<select id="isf-ty"'+(lock?' disabled':'')+'>'+Object.keys(b.types).map(function(k){return opt(k,k+' · '+b.types[k],d?d.type:'QP')}).join('')+'</select></label>'+
   '<label>แผนกเจ้าของเอกสาร<select id="isf-dp"'+(lock?' disabled':'')+'>'+(mgr?opt('GEN','GEN · ส่วนกลาง',d?d.dept_id:''):'')+deps.map(function(x){return opt(x.id,(x.code||'(ยังไม่มีรหัส)')+' · '+x.name,d?d.dept_id:'')}).join('')+'</select>'+(lock?'<span class="hint">ได้เลขเอกสารแล้ว เปลี่ยนประเภท/แผนกไม่ได้</span>':'<span class="hint">เลขเอกสารออกให้อัตโนมัติ เช่น QP-HR-001</span>')+'</label>'+
   '<label>ชื่อเอกสาร <input id="isf-t" maxlength="200" value="'+esc(d?d.title:'')+'"></label>'+
   '<label>ข้อกำหนด ISO 9001 ที่เกี่ยวข้อง <span class="hint">เช่น 7.2, 7.5 (ใส่ตามมาตรฐานจริง)</span><input id="isf-c" maxlength="120" value="'+esc(d?d.clauses:'')+'"></label>'+
   '<label>รอบทบทวน (เดือน)<input id="isf-m" type="number" min="1" max="60" value="'+(d?d.review_m:12)+'"></label>'+
   '<label>รายละเอียดการเปลี่ยนแปลงของฉบับนี้<textarea id="isf-n" rows="3">'+esc(cur?cur.note:'ฉบับแรก')+'</textarea></label></div>',
   '<button class="btn" id="isf-x">ยกเลิก</button><button class="btn pri" id="isf-ok">'+(d?'บันทึก':'สร้างเอกสาร')+'</button>');
  $('#isf-x').onclick=closeD;$('#isf-ok').onclick=function(){var btn=this;busy(btn,true);
    aCall('isoSave',{id:d?d.id:null,type:$('#isf-ty').value,dept_id:$('#isf-dp').value,title:$('#isf-t').value,clauses:$('#isf-c').value,review_m:+$('#isf-m').value,note:$('#isf-n').value}).then(function(r){closeD();toast(d?'บันทึกแล้ว':'สร้าง '+r.d.code+' แล้ว · แนบไฟล์แล้วกดส่งตรวจสอบ');isoF().id=r.d.id;isoReload(r)}).catch(isoErr).then(function(){busy(btn,false)})}}

/* ── ตั้งค่า (ผู้ดูแลระบบ / ISO Manager) ── */
function isoCfg(){var el=$('#iso-body');if(!el)return;el.innerHTML=SK('rows','กำลังโหลด…');
  var adm=A.isoB.me.roles.admin;Promise.all([aCall('isoCfgGet'),adm?aCall('isoAccessInfo'):Promise.resolve(null)]).then(function(x){A.isoC=x[0];A.isoAc=x[1];isoCfgDraw()}).catch(isoErr)}
function isoCfgDraw(){var C=A.isoC,cfg=JSON.parse(JSON.stringify(C.cfg)),el=$('#iso-body'),adm=A.isoB.me.roles.admin;A.isoCw=cfg;
  var posN=function(id){var p=C.pos.filter(function(x){return String(x.id)===String(id)})[0];return p?p.name:id},empN=function(id){var e=C.emps.filter(function(x){return x.i===id})[0];return e?e.n+(e.p?' · '+e.p:''):id};
  var chips=function(L,nm,k){return '<div class="iso-chips">'+(L.length?L.map(function(v){return '<span class="iso-chip">'+esc(nm(v))+'<button data-isorm="'+k+'" data-v="'+esc(v)+'" aria-label="เอาออก">✕</button></span>'}).join(''):'<span class="muted" style="font-size:13px">ยังไม่ได้เลือก</span>')+'</div>'};
  var posSel=function(k){return '<select data-isoadd="'+k+'"><option value="">+ เพิ่มตำแหน่ง</option>'+C.pos.map(function(p){return '<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>'}).join('')+'</select>'};
  var empSel=function(k){return '<select data-isoadd="'+k+'"><option value="">+ เพิ่มพนักงาน</option>'+C.emps.map(function(e){return '<option value="'+esc(e.i)+'">'+esc(e.n+' · '+e.c+(e.p?' · '+e.p:''))+'</option>'}).join('')+'</select>'};
  var RN={iso_mgr:'ISO Manager',dc:'ผู้ควบคุมเอกสาร',top:'ผู้บริหารสูงสุด'};
  var role=function(k){var w=C.who[k]||[];return '<div class="iso-sec"><h3>'+esc(RN[k])+'</h3><div class="iso-fm"><label>ตำแหน่งที่ทำหน้าที่นี้ <span class="hint">ผู้ดำรงตำแหน่ง ณ วันที่ถึงคิวเป็นผู้ทำ · ไม่ผูกตัวคน</span></label>'+chips(cfg.roles[k].pos,posN,k+'.pos')+posSel(k+'.pos')+
    '<label>ผู้รักษาการแทน <span class="hint">ทำแทนได้เมื่อผู้ดำรงตำแหน่งไม่อยู่ · ประวัติบันทึกว่า (รักษาการ)</span></label>'+chips(cfg.roles[k].dlg,empN,k+'.dlg')+empSel(k+'.dlg')+
    '<div class="muted" style="font-size:12.5px">ตอนนี้: '+(w.length?esc(w.map(function(x){return x.n+(x.via==='dlg'?' (รักษาการ)':x.via==='tmp'?' (ชั่วคราว)':'')}).join(', ')):'ยังไม่มีผู้ดำรงตำแหน่ง · ผู้ดูแลระบบทำแทนได้')+'</div></div></div>'};
  var AP={QM:'QM คู่มือคุณภาพ',QP_GEN:'QP ส่วนกลาง (GEN)',QP:'QP ของแผนก',WI:'WI วิธีการปฏิบัติงาน',FM:'FM แบบฟอร์ม',SD:'SD เอกสารสนับสนุน'};
  el.innerHTML='<div class="iso-g"><div>'+role('iso_mgr')+role('dc')+role('top')+
   '<div class="iso-sec"><h3>ผู้อนุมัติขั้นที่ 2 ตามประเภทเอกสาร</h3><p class="muted" style="font-size:13px;margin:0 0 10px">ขั้นที่ 1 ตรวจสอบโดยหัวหน้าแผนกเจ้าของเอกสารเสมอ (เอกสารส่วนกลาง = ผู้ควบคุมเอกสาร)</p><table class="iso-t"><tbody>'+Object.keys(AP).map(function(k){return '<tr><td>'+AP[k]+'</td><td><select data-isoap="'+k+'">'+['iso_mgr','top','dc'].map(function(r){return '<option value="'+r+'"'+(cfg.appr[k]===r?' selected':'')+'>'+RN[r]+'</option>'}).join('')+'</select></td></tr>'}).join('')+'</tbody></table>'+
   '<div class="iso-fm" style="margin-top:12px"><label>รอบทบทวนเอกสารเริ่มต้น (เดือน)<input id="isc-rm" type="number" min="1" max="60" value="'+cfg.review_m+'"></label></div></div>'+
   '</div><div><div class="iso-sec"><h3>รหัสแผนกในเลขเอกสาร</h3><p class="muted" style="font-size:13px;margin:0 0 10px">ว่าง = ใช้รหัสแผนกในโครงสร้างองค์กร · A–Z หรือ 0–9 ยาว 2–8 ตัว · แผนกที่มีเอกสารแล้วเปลี่ยนไม่ได้ · GEN = ส่วนกลาง</p>'+
     C.deps.map(function(d){return '<div class="iso-dc"><span>'+esc(d.name)+(d.code?' <span class="muted">('+esc(d.code)+')</span>':'')+'</span><input data-isodc="'+esc(d.id)+'" maxlength="8" aria-label="รหัสแผนก '+esc(d.name)+'" value="'+esc(cfg.depts[d.id]||'')+'" placeholder="'+esc(d.code||'')+'"></div>'}).join('')+'</div>'+
   (adm?'<div class="iso-sec"><h3>ผู้ดูแลชั่วคราว (ระหว่างยังไม่แต่งตั้ง ISO Manager)</h3><div class="iso-fm">'+chips(cfg.tmp.emps,empN,'tmp')+empSel('tmp')+'<label>ใช้ได้ถึง<input id="isc-tu" type="date" value="'+esc(cfg.tmp.until||'')+'"></label><span class="hint">เลยวันนี้สิทธิ์ปิดเอง · '+(C.tmpOn?'ตอนนี้ใช้ได้':'ตอนนี้หมดอายุแล้ว')+'</span></div></div>'+
     '<div class="iso-sec"><h3>ผู้เห็นเมนูช่วงทดลอง</h3><div class="iso-fm"><label>รหัสพนักงาน <span class="hint">คั่นด้วยจุลภาค · ผู้ดูแลระบบเห็นเสมอ · เพิ่มตามตำแหน่งได้ที่ ตั้งค่า › บทบาทและสิทธิ์ (iso.v)</span><textarea id="isc-ac" rows="2">'+esc((A.isoAc&&A.isoAc.codes||[]).join(', '))+'</textarea></label><button class="btn" id="isc-acs">บันทึกรายชื่อ</button></div></div>':'')+
   '</div></div><div class="iso-act" style="position:sticky;bottom:0;background:var(--bg,#fff);padding:12px 0"><span class="sp" style="flex:1"></span><button class="btn pri" id="isc-ok">บันทึกการตั้งค่า</button></div>';
  $$('[data-isoadd]').forEach(function(s){s.onchange=function(){var v=s.value,k=s.dataset.isoadd;if(!v)return;var L=k==='tmp'?cfg.tmp.emps:cfg.roles[k.split('.')[0]][k.split('.')[1]];if(L.indexOf(v)<0)L.push(v);isoCfgRe(cfg)}});
  $$('[data-isorm]').forEach(function(b){b.onclick=function(){var k=b.dataset.isorm,L=k==='tmp'?cfg.tmp.emps:cfg.roles[k.split('.')[0]][k.split('.')[1]],i=L.indexOf(b.dataset.v);if(i>=0)L.splice(i,1);isoCfgRe(cfg)}});
  $('#isc-ok').onclick=function(){var btn=this,dp={};$$('[data-isodc]').forEach(function(i){if(i.value.trim())dp[i.dataset.isodc]=i.value.trim().toUpperCase()});var ap={};$$('[data-isoap]').forEach(function(s){ap[s.dataset.isoap]=s.value});
    var a={roles:cfg.roles,depts:dp,appr:ap,review_m:+$('#isc-rm').value};if(adm)a.tmp={emps:cfg.tmp.emps,until:$('#isc-tu').value};busy(btn,true);
    aCall('isoCfgSave',a).then(function(c){A.isoC=c;toast('บันทึกการตั้งค่าแล้ว');isoCfgDraw();aCall('isoBoot').then(function(b){A.isoB=b;isoTabs()})}).catch(isoErr).then(function(){busy(btn,false)})};
  var acs=$('#isc-acs');if(acs)acs.onclick=function(){var btn=this,L=$('#isc-ac').value.split(/[\s,]+/).filter(Boolean);busy(btn,true);aCall('isoAccessSave',L).then(function(r){A.isoAc=r;toast('บันทึกรายชื่อแล้ว')}).catch(isoErr).then(function(){busy(btn,false)})}}
/* เพิ่ม/เอาออกชิปโดยไม่ทิ้งค่าที่พิมพ์ค้างในช่องอื่น */
function isoCfgRe(cfg){var keep={rm:$('#isc-rm')&&$('#isc-rm').value,tu:$('#isc-tu')&&$('#isc-tu').value,ac:$('#isc-ac')&&$('#isc-ac').value,dc:{},ap:{}};$$('[data-isodc]').forEach(function(i){keep.dc[i.dataset.isodc]=i.value});$$('[data-isoap]').forEach(function(s){keep.ap[s.dataset.isoap]=s.value});
  var C0=A.isoC;A.isoC=Object.assign({},C0,{cfg:cfg});isoCfgDraw();A.isoC=C0;
  if(keep.rm!=null)$('#isc-rm').value=keep.rm;if(keep.tu!=null&&$('#isc-tu'))$('#isc-tu').value=keep.tu;if(keep.ac!=null&&$('#isc-ac'))$('#isc-ac').value=keep.ac;
  $$('[data-isodc]').forEach(function(i){if(keep.dc[i.dataset.isodc]!=null)i.value=keep.dc[i.dataset.isodc]});$$('[data-isoap]').forEach(function(s){if(keep.ap[s.dataset.isoap])s.value=keep.ap[s.dataset.isoap]})}
