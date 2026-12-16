/* ปุ่มสลับระบบของทีม (แถบบนขวา · 11 ธ.ค. 2569 ผู้ใช้เลือกแบบ subdomain + บัตรผ่านครั้งเดียว · Figma หน้า 89 · หลังบ้าน Apps.js)
 * กดระบบ → ขอบัตรผ่าน 60 วินาที → เปิดระบบของทีมในแท็บใหม่ · HR จัดการรายการได้จากปุ่ม "จัดการระบบ" ท้ายรายการ */
var APPS_IC='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>';
var APPS={list:null,manage:false},APPS_OPEN={auto:'เปิดอัตโนมัติ',embed:'ในหน้า pct',same:'แท็บเดิม',new:'แท็บใหม่'};
/* 13 ธ.ค. 2569 ผู้ใช้: ปุ่มขึ้นทีหลังแล้วดันปุ่มอื่น (กระตุก) → วาดทันทีจากที่จำไว้ (หน่วยความจำ / localStorage ต่อผู้ใช้) แล้วค่อยถามเซิร์ฟเวอร์เงียบ ๆ · เปลี่ยนจริงเท่านั้นจึงวาดใหม่ */
function appsKey(){return 'apx_'+((A.d&&A.d.me&&A.d.me.id)||'')}
function appsInit(){var w=$('#tb-apps-w');if(!w||!A.tok)return;
  if(APPS.uid!==appsKey()){APPS.uid=appsKey();APPS.list=null;APPS.cnt=null;APPS.manage=false;APPS.at=0}   /* เปลี่ยนผู้ใช้ = เริ่มใหม่ */
  if(APPS.list==null){try{var c=JSON.parse(localStorage.getItem(appsKey())||'null');if(c&&Array.isArray(c.l)){APPS.list=c.l;APPS.manage=!!c.m}}catch(e){}}
  /* 14 ธ.ค. 2569: ปุ่มกลับมาขึ้นทีหลัง = รายการที่จำไว้มีรูปไอคอน (≤ 40 KB/ระบบ) บันทึกไม่ลงเมื่อพื้นที่เบราว์เซอร์ใกล้เต็ม → จำจำนวนแยกเป็นก้อนเล็ก วาดปุ่ม + ตัวเลขได้ทันทีเสมอ */
  if(APPS.list==null&&APPS.cnt==null){try{var k=JSON.parse(localStorage.getItem(appsKey()+'_n')||'null');if(k&&typeof k.n==='number'){APPS.cnt=k.n;APPS.manage=!!k.m}}catch(e){}}
  /* 14 ธ.ค. 2569 (2): ระบบจริงยังขึ้นทีหลัง = พื้นที่ localStorage เต็มจนก้อนเล็กก็บันทึกไม่ลง → สำรองจำนวนไว้ในคุกกี้ (คนละพื้นที่กับ localStorage) */
  if(APPS.list==null&&APPS.cnt==null){var ck=appsCk();if(ck){APPS.cnt=ck.n;APPS.manage=ck.m}}
  if(APPS.list!=null||APPS.cnt!=null)appsBtn();
  if(Date.now()-(APPS.at||0)<60000)return;APPS.at=Date.now();
  aCall('appsMine').then(function(r){APPS.list=r.apps||[];APPS.cnt=APPS.list.length;APPS.manage=!!r.manage;appsKeep();appsBtn();
    var p=$('.apx');if(p&&p.dataset.wait){p.remove();appsPop({stopPropagation:function(){}})}}).catch(function(){APPS.at=0})}
function appsCk(n,m){var id=String((A.d&&A.d.me&&A.d.me.id)||'').replace(/[^\w-]/g,'');if(!id)return null;
  if(n==null){var r=new RegExp('(?:^|; )apxn=([\\w-]+)\\.(\\d+)\\.([01])').exec(document.cookie||'');return r&&r[1]===id?{n:+r[2],m:r[3]==='1'}:null}
  try{document.cookie='apxn='+id+'.'+n+'.'+(m?1:0)+'; path=/; max-age=31536000; samesite=lax'+(location.protocol==='https:'?'; secure':'')}catch(e){}return null}
function appsKeep(){var k=appsKey(),set=function(n,v){try{localStorage.setItem(n,v);return true}catch(e){return false}};
  set(k+'_n',JSON.stringify({n:APPS.list.length,m:APPS.manage}));appsCk(APPS.list.length,APPS.manage);
  if(!set(k,JSON.stringify({l:APPS.list,m:APPS.manage})))set(k,JSON.stringify({l:APPS.list.map(function(a){var o=Object.assign({},a);o.icon='';return o}),m:APPS.manage}))}   /* ไม่ลง = เก็บแบบไม่มีรูป (ปุ่มสลับใช้สีพื้นจนกว่าจะถามเซิร์ฟเวอร์) */
function appsBtn(){var w=$('#tb-apps-w');if(!w)return;var L=APPS.list||{length:APPS.cnt||0};if(!L.length&&!APPS.manage){if(w.innerHTML)w.innerHTML='';return}
  if(!$('#tb-apps',w)){w.innerHTML='<button class="ib" id="tb-apps" aria-label="สลับระบบ" title="สลับระบบ" aria-haspopup="menu">'+APPS_IC+'</button>'}$('#tb-apps').onclick=appsPop;
  /* 14 ธ.ค. 2569 ผู้ใช้ขอ: ตัวเลขจำนวนระบบที่ใช้ได้บนปุ่ม */
  var b=$('#tb-apps'),n=$('.ib-n',b);if(L.length){if(!n){n=document.createElement('span');n.className='ib-n';b.appendChild(n)}n.textContent=L.length;b.setAttribute('aria-label','สลับระบบ · '+L.length+' ระบบ');b.title='สลับระบบ · '+L.length+' ระบบ'}else if(n)n.remove()}
function appsTile(a){if(a.icon)return '<span class="apx-i apx-img"><img src="'+esc(a.icon)+'" alt=""></span>';return '<span class="apx-i" style="background:'+esc(a.color||'#1B3A6B')+'">'+esc((a.name||'?').replace(/^ระบบ\s*/,'').slice(0,1))+'</span>'}
function appsPop(e){e.stopPropagation();var m=$('.apx');if(m)return m.remove();m=document.createElement('div');m.className='apx';m.setAttribute('role','menu');
  if(APPS.list==null){m.dataset.wait='1';m.innerHTML='<div class="apx-h">สลับระบบ</div><div class="apx-e">กำลังโหลด…</div>';document.body.appendChild(m);m.onclick=function(x){x.stopPropagation()};
    setTimeout(function(){document.addEventListener('click',function h(){var x=$('.apx');if(x)x.remove();document.removeEventListener('click',h)})},0);APPS.at=0;appsInit();return}   /* รู้แค่จำนวน (รายการยังไม่มา) */
  m.innerHTML='<div class="apx-h">สลับระบบ</div>'+((APPS.list||[]).length?'<div class="apx-g">'+APPS.list.map(function(a){return '<button class="apx-a" data-apx="'+esc(a.id)+'" role="menuitem">'+appsTile(a)+'<b>'+esc(a.name)+'</b>'+(a.desc?'<small>'+esc(a.desc)+'</small>':'')+'</button>'}).join('')+'</div>':'<div class="apx-e">ยังไม่มีระบบที่คุณใช้ได้</div>')+
    (APPS.manage?'<button class="apx-m" id="apx-man">จัดการระบบ</button>':'');
  document.body.appendChild(m);m.onclick=function(x){x.stopPropagation()};
  $$('[data-apx]').forEach(function(b){b.onclick=function(){appsGo(b.dataset.apx,b)}});if($('#apx-man'))$('#apx-man').onclick=function(){m.remove();appsManage()};
  setTimeout(function(){document.addEventListener('click',function h(){var x=$('.apx');if(x)x.remove();document.removeEventListener('click',h)})},0)}
/* 11 ธ.ค. 2569 ผู้ใช้ขอ: โหลดระบบของทีมในหน้า pct เอง (เมนูซ้าย + แถบบนยังอยู่) · ระบบของทีมอยู่คนละโดเมน → อ่าน token HR ไม่ได้
 * กดเมนูซ้ายใด ๆ = render() วาดหน้าใหม่ ช่องระบบของทีมหายเอง · ปุ่ม "เปิดในแท็บใหม่" ไว้ใช้เมื่อระบบของทีมไม่ยอมให้ฝัง */
function appsApp(id){return (APPS.list||[]).filter(function(x){return x.id===id})[0]}
function appsUrl(a){return a.tk===false?Promise.resolve({url:a.url}):aCall('appTicket',a.id)}
function appsMode(a){var m=a.open||'auto';if(m==='auto')m=appsEmb(a.url)?'embed':'same';if(m==='embed'&&!appsEmb(a.url))m='same';return m}
function appsGo(id,b){var a=appsApp(id),ct=$('.content');if(!a)return;var m=appsMode(a);if(m==='same'||!ct)return appsSame(id,b);if(m==='new')return appsTab(id,b);busy(b,1);
  appsUrl(a).then(function(r){busy(b,0);var p=$('.apx');if(p)p.remove();closeD();
    ct.innerHTML='<div class="apxv"><div class="apxv-h">'+appsTile(a)+'<b>'+esc(a.name)+'</b><span class="sp"></span><button class="btn sm" id="apv-r">โหลดใหม่</button><button class="btn sm" id="apv-t">เปิดในแท็บใหม่</button></div>'+
      '<iframe class="apxv-f" id="apv-f" title="'+esc(a.name)+'" src="'+esc(r.url)+'" referrerpolicy="no-referrer" allow="clipboard-write" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads allow-modals"></iframe></div>';
    var tt=$('.tb .tt');if(tt)tt.innerHTML='<small>สลับระบบ</small><b>'+esc(a.name)+'</b>';$$('.side a.on').forEach(function(x){x.classList.remove('on')});scrollTo(0,0);
    $('#apv-r').onclick=function(){appsGo(id,this)};$('#apv-t').onclick=function(){appsTab(id,this)}}).catch(function(x){busy(b,0);toast(x.message,1)})}
/* โดเมนที่ฝังได้ต้องตรงกับ frame-src ใน admin.html · นอกนั้นเปิดแท็บใหม่ */
function appsEmb(u){var m=/^https:\/\/([^\/:?#]+)/i.exec(u||'');return !!m&&/(\.push\.co\.th|\.pages\.dev|\.workers\.dev)$/i.test(m[1])}
/* ฝังไม่ได้ (เช่น Apps Script script.google.com) → เปิดในแท็บเดิม (ผู้ใช้ขอ 11 ธ.ค. 2569 ไม่ให้เด้งแท็บใหม่) */
function appsSame(id,b){var a=appsApp(id);if(!a)return;busy(b,1);appsUrl(a).then(function(r){location.assign(r.url)}).catch(function(x){busy(b,0);toast(x.message,1)})}
/* เปิดแท็บเปล่าก่อน (กันเบราว์เซอร์บล็อกป๊อปอัป) แล้วค่อยใส่ลิงก์พร้อมบัตร · ตัด opener ไม่ให้ระบบของทีมเข้าถึงหน้านี้ */
function appsTab(id,b){var w=window.open('about:blank','_blank');if(w)try{w.opener=null}catch(x){}busy(b,1);
  var a=appsApp(id)||{id:id};appsUrl(a).then(function(r){busy(b,0);var p=$('.apx');if(p)p.remove();if(w)w.location.replace(r.url);else location.href=r.url}).catch(function(x){busy(b,0);if(w)w.close();toast(x.message,1)})}

/* ── จัดการระบบ (HR) ── */
function appsManage(){drawer('จัดการระบบของทีม',SK('g','กำลังโหลด…'));aCall('appsAdmin').then(function(r){APPS.adm=r.apps||[];appsMList()}).catch(function(x){toast(x.message,1)})}
function appsMList(){var L=APPS.adm||[];
  drawer('จัดการระบบของทีม','<p class="faint" style="font-size:13px;margin:0 0 12px">ระบบของทีมต้องอยู่คนละโดเมนกับ pct (เช่น https://acc.push.co.th) · ผู้ใช้กดจากปุ่มสลับระบบแล้วเข้าได้โดยไม่ต้องล็อกอินใหม่ · ทีมได้แค่ รหัสพนักงาน ชื่อ อีเมล แผนก ตำแหน่ง บริษัท และกำหนดสิทธิ์ในระบบของทีมเอง</p>'+
    (L.length?L.map(function(a,i){return '<div class="apx-r'+(a.on?'':' off')+'">'+appsTile(a)+'<div class="apx-rb"><b>'+esc(a.name)+'</b>'+(a.on?'':' <span class="badge b-mute">ปิดอยู่</span>')+'<small>'+esc(a.url)+'</small><small>'+appsAudTxt(a.aud)+' · '+APPS_OPEN[a.open||'auto']+' · '+(a.tk===false?'ลิงก์ธรรมดา':a.hasSecret?'มีรหัสลับแล้ว':'<span class="lw-w">ยังไม่มีรหัสลับ</span>')+'</small></div><span class="apx-mv"><button class="ib-s" data-apu="'+i+'" aria-label="เลื่อนขึ้น" title="เลื่อนขึ้น"'+(i?'':' disabled')+'><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button><button class="ib-s" data-apu="'+i+'" data-dn="1" aria-label="เลื่อนลง" title="เลื่อนลง"'+(i<L.length-1?'':' disabled')+'><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button></span><button class="btn sm" data-ape="'+i+'">แก้ไข</button></div>'}).join(''):'<div class="faint" style="padding:18px 0">ยังไม่มีระบบ</div>'),
    '<button class="btn pri" id="apx-add">เพิ่มระบบ</button>');
  $('#apx-add').onclick=function(){appsEdit(-1)};$$('[data-ape]').forEach(function(b){b.onclick=function(){appsEdit(+b.dataset.ape)}});
  /* 14 ธ.ค. 2569 ผู้ใช้ขอ: จัดลำดับ (บนสุด = แสดงก่อนในปุ่มสลับระบบ) · บันทึกทันที */
  $$('[data-apu]').forEach(function(b){b.onclick=function(){var i=+b.dataset.apu,j=b.dataset.dn?i+1:i-1,L=(APPS.adm||[]).slice();if(j<0||j>=L.length)return;
    var t=L[i];L[i]=L[j];L[j]=t;$$('[data-apu]').forEach(function(x){x.disabled=true});
    aCall('appsSave',L).then(function(r){APPS.adm=r.apps;appsMList();APPS.at=0;appsInit();toast('จัดลำดับแล้ว')}).catch(function(x){toast(x.message,1);appsMList()})}})}
function appsEdit(i){var a=i>=0?APPS.adm[i]:{name:'',url:'https://',desc:'',color:'#1B3A6B',on:true,aud:{all:true,depts:[],emps:[]},icon:'',open:'auto',tk:true},D=((A.d.org||{}).departments||[]).filter(function(d){return d.active!=='FALSE'}),md=a.aud.all?'all':a.aud.depts.length?'dep':'hide',sel=(a.aud.emps||[]).slice();
  drawer(i>=0?'แก้ไข · '+a.name:'เพิ่มระบบ','<div class="dfs">'+
    '<label class="f"><span>ชื่อระบบ <b class="req">*</b></span><input id="apf-n" maxlength="40" value="'+esc(a.name)+'" placeholder="เช่น ระบบบัญชี"></label>'+
    '<label class="f"><span>ลิงก์ระบบ <b class="req">*</b></span><input id="apf-u" maxlength="300" value="'+esc(a.url)+'" placeholder="https://acc.push.co.th"><small class="faint">ต้องขึ้นต้นด้วย https:// และอยู่นอก pct.push.co.th · แสดงในหน้า pct ได้เมื่ออยู่ใต้ push.co.th, pages.dev หรือ workers.dev (นอกนั้นเปิดในแท็บเดิม)</small></label>'+
    '<label class="f"><span>คำอธิบายสั้น</span><input id="apf-d" maxlength="80" value="'+esc(a.desc)+'" placeholder="เช่น เบิกเงิน · เคลียร์ค่าใช้จ่าย"></label>'+
    '<div class="f"><span>ไอคอน</span><div class="apf-ic"><span id="apf-pv">'+appsTile(a)+'</span><label class="btn sm">อัปโหลดรูป<input type="file" id="apf-if" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden></label><button type="button" class="btn sm" id="apf-ix"'+(a.icon?'':' hidden')+'>ลบรูป</button><label class="apf-chk" title="สีพื้นเมื่อไม่มีรูป">สีพื้น <input id="apf-c" type="color" value="'+esc(a.color)+'"></label></div><small class="faint">รูปสี่เหลี่ยมจัตุรัส เช่น โลโก้ของระบบ · ระบบย่อให้อัตโนมัติ</small></div>'+
    '<label class="f"><span>วิธีเปิด</span><select id="apf-o">'+['auto','embed','same','new'].map(function(k){return '<option value="'+k+'"'+((a.open||'auto')===k?' selected':'')+'>'+{auto:'อัตโนมัติ (ในหน้า pct ถ้าได้ · ไม่ได้ = แท็บเดิม)',embed:'ในหน้า pct',same:'แท็บเดิม',new:'แท็บใหม่'}[k]+'</option>'}).join('')+'</select><small class="faint">ระบบที่ห้ามฝัง (เช่น Odoo ขึ้น refused to connect) ให้เลือกแท็บเดิมหรือแท็บใหม่</small></label>'+
    '<label class="f apf-chk"><input type="checkbox" id="apf-tk"'+(a.tk===false?'':' checked')+'> ส่งบัตรผ่าน (เข้าระบบของทีมโดยไม่ต้องล็อกอินใหม่ · ปิดสำหรับระบบที่มีล็อกอินของตัวเอง เช่น Odoo)</label>'+
    '<label class="f apf-chk"><input type="checkbox" id="apf-on"'+(a.on?' checked':'')+'> เปิดใช้งาน (ปิด = ไม่แสดงในปุ่มสลับ และตรวจบัตรไม่ผ่าน)</label>'+
    /* 16 ธ.ค. 2569 ผู้ใช้ขอ: ซ่อนจากพนักงานทุกคน (ระบบยังไม่เสร็จ) + เพิ่มให้เห็นรายคน ค้นหาชื่อ มีรูป · หลังบ้านใช้ aud.emps เดิม (ซ่อน = all false + ไม่มีแผนก) */
    '<div class="f"><span>ใครเห็นระบบนี้</span><label class="apf-chk"><input type="radio" name="apf-a" value="all"'+(md==='all'?' checked':'')+'> ทุกคน</label><label class="apf-chk"><input type="radio" name="apf-a" value="dep"'+(md==='dep'?' checked':'')+'> เฉพาะแผนกที่เลือก</label><label class="apf-chk"><input type="radio" name="apf-a" value="hide"'+(md==='hide'?' checked':'')+'> ซ่อนจากพนักงานทุกคน <small class="faint">(เช่น ระบบยังไม่เสร็จ)</small></label>'+
      '<div id="apf-dl" class="apf-dl"'+(md==='dep'?'':' hidden')+'>'+D.map(function(d){return '<label class="apf-chk"><input type="checkbox" data-apd="'+esc(d.id)+'"'+(a.aud.depts.indexOf(d.id)>=0?' checked':'')+'> '+esc(d.name)+'</label>'}).join('')+'</div>'+
      '<div id="apf-pp" class="apf-pp"'+(md==='all'?' hidden':'')+'><span class="apf-pl" id="apf-pl"></span><div class="apf-ps"><input id="apf-q" type="search" autocomplete="off" placeholder="ค้นหาชื่อ ชื่อเล่น หรือรหัสพนักงาน เพื่อเพิ่ม"><div class="apf-pr" id="apf-pr" hidden></div></div><div class="apf-pc" id="apf-pc"></div><small class="faint">บัญชีผู้ดูแลระบบเห็นทุกระบบที่เปิดใช้งานเสมอ (ไว้ทดสอบ)</small></div></div>'+
    (a.tk===false?'':i>=0?'<div class="f apf-sec"><span>สำหรับทีมผู้พัฒนา</span><small>รหัสระบบ: <code>'+esc(a.id)+'</code></small><small id="apf-st">รหัสลับ: '+(a.hasSecret?'ออกแล้ว '+esc(fdt?fdt(a.secretAt):a.secretAt)+' (ดูซ้ำไม่ได้)':'ยังไม่มี')+'</small><button class="btn sm" id="apf-s">'+(a.hasSecret?'ออกรหัสลับใหม่':'ออกรหัสลับ')+'</button><div id="apf-so"></div></div>':'<p class="faint" style="font-size:13px">บันทึกแล้วจึงจะออกรหัสลับให้ทีมได้</p>')+
    '</div>','<button class="btn" id="apf-x">ยกเลิก</button>'+(i>=0?'<button class="btn" id="apf-del">ลบ</button>':'')+'<button class="btn pri" id="apf-ok">บันทึก</button>');
  var pm=function(){var v=$('[name="apf-a"]:checked').value;$('#apf-dl').hidden=v!=='dep';$('#apf-pp').hidden=v==='all';$('#apf-pl').textContent=v==='hide'?'คนที่เห็นได้ (เพิ่มรายคน)':'เพิ่มให้เห็นรายคน (นอกจากแผนกที่เลือก)'};
  $$('[name="apf-a"]').forEach(function(r){r.onchange=pm});pm();appsPeople(sel);
  var pv=function(){$('#apf-pv').innerHTML=appsTile({name:$('#apf-n').value||a.name,color:$('#apf-c').value,icon:a.icon});$('#apf-ix').hidden=!a.icon};
  $('#apf-c').oninput=pv;$('#apf-ix').onclick=function(){a.icon='';pv()};
  $('#apf-if').onchange=function(){var f=this.files[0];this.value='';if(!f)return;if(f.size>5e6)return toast('รูปใหญ่เกิน 5 MB',1);appsIcon(f).then(function(d){a.icon=d;pv()}).catch(function(){toast('อ่านรูปไม่ได้ · ลองไฟล์ PNG หรือ JPG',1)})};
  $('#apf-x').onclick=appsMList;
  var save=function(L,msg){var b=$('#apf-ok');busy(b,1);return aCall('appsSave',L).then(function(r){APPS.adm=r.apps;toast(msg||'บันทึกแล้ว');appsMList();APPS.at=0;appsInit()}).catch(function(x){busy(b,0);toast(x.message,1)})};
  $('#apf-ok').onclick=function(){var n={id:a.id||'',name:$('#apf-n').value.trim(),url:$('#apf-u').value.trim(),desc:$('#apf-d').value.trim(),color:$('#apf-c').value,on:$('#apf-on').checked,icon:a.icon||'',open:$('#apf-o').value,tk:$('#apf-tk').checked,
      aud:(function(v){return {all:v==='all',depts:v==='dep'?$$('[data-apd]').filter(function(x){return x.checked}).map(function(x){return x.dataset.apd}):[],emps:v==='all'?[]:sel.slice()}})($('[name="apf-a"]:checked').value)};
    if(!n.name)return toast('กรุณาใส่ชื่อระบบ',1);if($('[name="apf-a"]:checked').value==='dep'&&!n.aud.depts.length)return toast('เลือกแผนกอย่างน้อย 1 แผนก',1);
    var L=(APPS.adm||[]).slice();if(i>=0)L[i]=n;else L.push(n);save(L)};
  if($('#apf-del'))$('#apf-del').onclick=function(){ask({title:'ลบระบบ “'+a.name+'”?',desc:'ปุ่มสลับจะไม่แสดงระบบนี้ และหลังบ้านของทีมตรวจบัตรไม่ผ่านทันที',tone:'warn',buttons:[{k:'no',label:'ยกเลิก'},{k:'yes',label:'ลบ',cls:'pri'}]}).then(function(k){if(k!=='yes')return;var L=(APPS.adm||[]).slice();L.splice(i,1);save(L,'ลบแล้ว')})};
  if($('#apf-s'))$('#apf-s').onclick=function(){var go=function(){var b=$('#apf-s');busy(b,1);aCall('appSecret',a.id).then(function(r){busy(b,0);a.hasSecret=true;a.secretAt=r.at;$('#apf-st').textContent='รหัสลับ: ออกใหม่แล้ว (รหัสเดิมใช้ไม่ได้)';b.textContent='ออกรหัสลับใหม่';
      $('#apf-so').innerHTML='<div class="apf-key"><small>คัดลอกส่งให้ทีมผู้พัฒนาทางช่องทางส่วนตัว · ปิดหน้านี้แล้วดูซ้ำไม่ได้</small><code id="apf-kv">'+esc(r.secret)+'</code><button class="btn sm" id="apf-cp">คัดลอก</button></div>';
      $('#apf-cp').onclick=function(){try{navigator.clipboard.writeText(r.secret).then(function(){toast('คัดลอกแล้ว')})}catch(x){toast('คัดลอกไม่ได้ · เลือกข้อความเอง',1)}}}).catch(function(x){busy(b,0);toast(x.message,1)})};
    if(!a.hasSecret)return go();ask({title:'ออกรหัสลับใหม่?',desc:'รหัสเดิมใช้ไม่ได้ทันที · ระบบของทีมต้องเปลี่ยนเป็นรหัสใหม่ก่อน ผู้ใช้จึงจะเข้าได้อีก',tone:'warn',buttons:[{k:'no',label:'ยกเลิก'},{k:'yes',label:'ออกรหัสใหม่',cls:'pri'}]}).then(function(k){if(k==='yes')go()})}}
/* ย่อรูปไอคอนเป็นจัตุรัส (ไม่ตัด · พื้นโปร่งใส) ให้ไม่เกิน 40,000 ตัวอักษร ตามที่หลังบ้านรับ */
function appsIcon(f){return new Promise(function(ok,no){var u=URL.createObjectURL(f),im=new Image();im.onerror=function(){URL.revokeObjectURL(u);no()};
  im.onload=function(){URL.revokeObjectURL(u);var out='';[128,96,64].some(function(S){var c=document.createElement('canvas');c.width=c.height=S;var x=c.getContext('2d'),w=im.naturalWidth||S,h=im.naturalHeight||S,k=Math.min(S/w,S/h);
      x.imageSmoothingQuality='high';x.drawImage(im,(S-w*k)/2,(S-h*k)/2,w*k,h*k);out=c.toDataURL('image/png');if(out.length>40000)out=c.toDataURL('image/webp',.85);return out.length<=40000&&/^data:image\/(png|webp)/.test(out)});
    out.length<=40000?ok(out):no()};im.src=u})}


/* สรุปใครเห็น (รายการจัดการระบบ) */
function appsAudTxt(u){if(u.all)return 'ทุกคนเห็น';var p=u.emps.length?u.emps.length+' คน':'';return u.depts.length?'เห็น '+u.depts.length+' แผนก'+(p?' + '+p:''):'ซ่อนจากพนักงาน'+(p?' · เห็น '+p:'')}
/* เลือกพนักงานรายคน: ค้นหาชื่อ / ชื่อเล่น / รหัส → กดเพิ่ม · แสดงเป็นแถวพร้อมรูป กดลบได้ · sel = รายการ id ที่แก้ตรงตัว */
function appsPeople(sel){var E=((A.d&&A.d.employees)||[]),by={};E.forEach(function(e){by[e.id]=e});
  var dn=function(e){var d=((A.d.org||{}).departments||[]).filter(function(x){return x.id===e.department_id})[0];return d?d.name:''};
  var nm=function(e){return full(e)+(e.nickname?' ('+e.nickname+')':'')};
  var X='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var draw=function(){$('#apf-pc').innerHTML=sel.length?sel.map(function(id){var e=by[id];return '<span class="apf-pe">'+(e?av(e,28):'<span class="av" style="width:28px;height:28px">?</span>')+'<span class="apf-pn"><b>'+esc(e?nm(e):'(ไม่พบพนักงาน)')+'</b><small>'+esc(e?(e.emp_code?e.emp_code+' · ':'')+dn(e):id)+'</small></span><button type="button" class="ib-s" data-apr="'+esc(id)+'" aria-label="เอาออก" title="เอาออก">'+X+'</button></span>'}).join(''):'<small class="faint">ยังไม่ได้เพิ่มใคร</small>';
    $$('[data-apr]').forEach(function(b){b.onclick=function(){var k=sel.indexOf(b.dataset.apr);if(k>=0)sel.splice(k,1);draw()}});if(typeof applyPhotos==='function')applyPhotos()};
  var q=$('#apf-q'),r=$('#apf-pr');
  var find=function(){var t=q.value.trim().toLowerCase();if(!t){r.hidden=true;r.innerHTML='';return}
    var L=E.filter(function(e){return e.status!=='resigned'&&sel.indexOf(e.id)<0&&[e.first_name,e.last_name,e.nickname,e.emp_code,full(e)].join(' ').toLowerCase().indexOf(t)>=0}).slice(0,8);
    r.innerHTML=L.length?L.map(function(e){return '<button type="button" class="apf-po" data-apa="'+esc(e.id)+'">'+av(e,28)+'<span class="apf-pn"><b>'+esc(nm(e))+'</b><small>'+esc((e.emp_code?e.emp_code+' · ':'')+dn(e))+'</small></span><span class="apf-pa">เพิ่ม</span></button>'}).join(''):'<div class="apf-pz">ไม่พบพนักงาน</div>';r.hidden=false;
    $$('[data-apa]',r).forEach(function(b){b.onclick=function(){sel.push(b.dataset.apa);q.value='';r.hidden=true;draw();q.focus()}});if(typeof applyPhotos==='function')applyPhotos()};
  q.oninput=find;q.onkeydown=function(ev){if(ev.key==='Enter'){ev.preventDefault();var f=$('[data-apa]',r);if(f)f.click()}else if(ev.key==='Escape'){q.value='';find()}};
  draw()}
