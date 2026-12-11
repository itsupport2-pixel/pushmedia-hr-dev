/* ปุ่มสลับระบบของทีม (แถบบนขวา · 11 ธ.ค. 2569 ผู้ใช้เลือกแบบ subdomain + บัตรผ่านครั้งเดียว · Figma หน้า 89 · หลังบ้าน Apps.js)
 * กดระบบ → ขอบัตรผ่าน 60 วินาที → เปิดระบบของทีมในแท็บใหม่ · HR จัดการรายการได้จากปุ่ม "จัดการระบบ" ท้ายรายการ */
var APPS_IC='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>';
var APPS={list:null,manage:false};
function appsInit(){var w=$('#tb-apps-w');if(!w||!A.tok)return;aCall('appsMine').then(function(r){APPS.list=r.apps||[];APPS.manage=!!r.manage;appsBtn()}).catch(function(){})}
function appsBtn(){var w=$('#tb-apps-w');if(!w)return;if(!APPS.list.length&&!APPS.manage){w.innerHTML='';return}
  w.innerHTML='<button class="ib" id="tb-apps" aria-label="สลับระบบ" title="สลับระบบ" aria-haspopup="menu">'+APPS_IC+'</button>';$('#tb-apps').onclick=appsPop}
function appsTile(a){return '<span class="apx-i" style="background:'+esc(a.color||'#1B3A6B')+'">'+esc((a.name||'?').replace(/^ระบบ\s*/,'').slice(0,1))+'</span>'}
function appsPop(e){e.stopPropagation();var m=$('.apx');if(m)return m.remove();m=document.createElement('div');m.className='apx';m.setAttribute('role','menu');
  m.innerHTML='<div class="apx-h">สลับระบบ</div>'+(APPS.list.length?'<div class="apx-g">'+APPS.list.map(function(a){return '<button class="apx-a" data-apx="'+esc(a.id)+'" role="menuitem">'+appsTile(a)+'<b>'+esc(a.name)+'</b>'+(a.desc?'<small>'+esc(a.desc)+'</small>':'')+'</button>'}).join('')+'</div>':'<div class="apx-e">ยังไม่มีระบบที่คุณใช้ได้</div>')+
    (APPS.manage?'<button class="apx-m" id="apx-man">จัดการระบบ</button>':'');
  document.body.appendChild(m);m.onclick=function(x){x.stopPropagation()};
  $$('[data-apx]').forEach(function(b){b.onclick=function(){appsGo(b.dataset.apx,b)}});if($('#apx-man'))$('#apx-man').onclick=function(){m.remove();appsManage()};
  setTimeout(function(){document.addEventListener('click',function h(){var x=$('.apx');if(x)x.remove();document.removeEventListener('click',h)})},0)}
/* 11 ธ.ค. 2569 ผู้ใช้ขอ: โหลดระบบของทีมในหน้า pct เอง (เมนูซ้าย + แถบบนยังอยู่) · ระบบของทีมอยู่คนละโดเมน → อ่าน token HR ไม่ได้
 * กดเมนูซ้ายใด ๆ = render() วาดหน้าใหม่ ช่องระบบของทีมหายเอง · ปุ่ม "เปิดในแท็บใหม่" ไว้ใช้เมื่อระบบของทีมไม่ยอมให้ฝัง */
function appsGo(id,b){var a=(APPS.list||[]).filter(function(x){return x.id===id})[0],ct=$('.content');if(!a||!ct||!appsEmb(a.url))return appsSame(id,b);busy(b,1);
  aCall('appTicket',id).then(function(r){busy(b,0);var p=$('.apx');if(p)p.remove();closeD();
    ct.innerHTML='<div class="apxv"><div class="apxv-h">'+appsTile(a)+'<b>'+esc(a.name)+'</b><span class="sp"></span><button class="btn sm" id="apv-r">โหลดใหม่</button><button class="btn sm" id="apv-t">เปิดในแท็บใหม่</button></div>'+
      '<iframe class="apxv-f" id="apv-f" title="'+esc(a.name)+'" src="'+esc(r.url)+'" referrerpolicy="no-referrer" allow="clipboard-write" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads allow-modals"></iframe></div>';
    var tt=$('.tb .tt');if(tt)tt.innerHTML='<small>สลับระบบ</small><b>'+esc(a.name)+'</b>';$$('.side a.on').forEach(function(x){x.classList.remove('on')});scrollTo(0,0);
    $('#apv-r').onclick=function(){appsGo(id,this)};$('#apv-t').onclick=function(){appsTab(id,this)}}).catch(function(x){busy(b,0);toast(x.message,1)})}
/* โดเมนที่ฝังได้ต้องตรงกับ frame-src ใน admin.html · นอกนั้นเปิดแท็บใหม่ */
function appsEmb(u){var m=/^https:\/\/([^\/:?#]+)/i.exec(u||'');return !!m&&/(\.push\.co\.th|\.pages\.dev|\.workers\.dev)$/i.test(m[1])}
/* ฝังไม่ได้ (เช่น Apps Script script.google.com) → เปิดในแท็บเดิม (ผู้ใช้ขอ 11 ธ.ค. 2569 ไม่ให้เด้งแท็บใหม่) */
function appsSame(id,b){busy(b,1);aCall('appTicket',id).then(function(r){location.assign(r.url)}).catch(function(x){busy(b,0);toast(x.message,1)})}
/* เปิดแท็บเปล่าก่อน (กันเบราว์เซอร์บล็อกป๊อปอัป) แล้วค่อยใส่ลิงก์พร้อมบัตร · ตัด opener ไม่ให้ระบบของทีมเข้าถึงหน้านี้ */
function appsTab(id,b){var w=window.open('about:blank','_blank');if(w)try{w.opener=null}catch(x){}busy(b,1);
  aCall('appTicket',id).then(function(r){busy(b,0);var p=$('.apx');if(p)p.remove();if(w)w.location.replace(r.url);else location.href=r.url}).catch(function(x){busy(b,0);if(w)w.close();toast(x.message,1)})}

/* ── จัดการระบบ (HR) ── */
function appsManage(){drawer('จัดการระบบของทีม',SK('g','กำลังโหลด…'));aCall('appsAdmin').then(function(r){APPS.adm=r.apps||[];appsMList()}).catch(function(x){toast(x.message,1)})}
function appsMList(){var L=APPS.adm||[];
  drawer('จัดการระบบของทีม','<p class="faint" style="font-size:13px;margin:0 0 12px">ระบบของทีมต้องอยู่คนละโดเมนกับ pct (เช่น https://acc.push.co.th) · ผู้ใช้กดจากปุ่มสลับระบบแล้วเข้าได้โดยไม่ต้องล็อกอินใหม่ · ทีมได้แค่ รหัสพนักงาน ชื่อ แผนก ตำแหน่ง บริษัท</p>'+
    (L.length?L.map(function(a,i){return '<div class="apx-r'+(a.on?'':' off')+'">'+appsTile(a)+'<div class="apx-rb"><b>'+esc(a.name)+'</b>'+(a.on?'':' <span class="badge b-mute">ปิดอยู่</span>')+'<small>'+esc(a.url)+'</small><small>'+(a.aud.all?'ทุกคนเห็น':'เห็น '+a.aud.depts.length+' แผนก'+(a.aud.emps.length?' + '+a.aud.emps.length+' คน':''))+' · '+(a.hasSecret?'มีรหัสลับแล้ว':'<span class="lw-w">ยังไม่มีรหัสลับ</span>')+'</small></div><button class="btn sm" data-ape="'+i+'">แก้ไข</button></div>'}).join(''):'<div class="faint" style="padding:18px 0">ยังไม่มีระบบ</div>'),
    '<button class="btn pri" id="apx-add">เพิ่มระบบ</button>');
  $('#apx-add').onclick=function(){appsEdit(-1)};$$('[data-ape]').forEach(function(b){b.onclick=function(){appsEdit(+b.dataset.ape)}})}
function appsEdit(i){var a=i>=0?APPS.adm[i]:{name:'',url:'https://',desc:'',color:'#1B3A6B',on:true,aud:{all:true,depts:[],emps:[]}},D=((A.d.org||{}).departments||[]).filter(function(d){return d.active!=='FALSE'});
  drawer(i>=0?'แก้ไข · '+a.name:'เพิ่มระบบ','<div class="dfs">'+
    '<label class="f"><span>ชื่อระบบ <b class="req">*</b></span><input id="apf-n" maxlength="40" value="'+esc(a.name)+'" placeholder="เช่น ระบบบัญชี"></label>'+
    '<label class="f"><span>ลิงก์ระบบ <b class="req">*</b></span><input id="apf-u" maxlength="300" value="'+esc(a.url)+'" placeholder="https://acc.push.co.th"><small class="faint">ต้องขึ้นต้นด้วย https:// และอยู่นอก pct.push.co.th · แสดงในหน้า pct ได้เมื่ออยู่ใต้ push.co.th, pages.dev หรือ workers.dev (นอกนั้นเปิดในแท็บเดิม)</small></label>'+
    '<label class="f"><span>คำอธิบายสั้น</span><input id="apf-d" maxlength="80" value="'+esc(a.desc)+'" placeholder="เช่น เบิกเงิน · เคลียร์ค่าใช้จ่าย"></label>'+
    '<label class="f"><span>สีไอคอน</span><input id="apf-c" type="color" value="'+esc(a.color)+'"></label>'+
    '<label class="f apf-chk"><input type="checkbox" id="apf-on"'+(a.on?' checked':'')+'> เปิดใช้งาน (ปิด = ไม่แสดงในปุ่มสลับ และตรวจบัตรไม่ผ่าน)</label>'+
    '<div class="f"><span>ใครเห็นระบบนี้</span><label class="apf-chk"><input type="radio" name="apf-a" value="all"'+(a.aud.all?' checked':'')+'> ทุกคน</label><label class="apf-chk"><input type="radio" name="apf-a" value="dep"'+(a.aud.all?'':' checked')+'> เฉพาะแผนกที่เลือก</label>'+
      '<div id="apf-dl" class="apf-dl"'+(a.aud.all?' hidden':'')+'>'+D.map(function(d){return '<label class="apf-chk"><input type="checkbox" data-apd="'+esc(d.id)+'"'+(a.aud.depts.indexOf(d.id)>=0?' checked':'')+'> '+esc(d.name)+'</label>'}).join('')+'</div></div>'+
    (i>=0?'<div class="f apf-sec"><span>สำหรับทีมผู้พัฒนา</span><small>รหัสระบบ: <code>'+esc(a.id)+'</code></small><small id="apf-st">รหัสลับ: '+(a.hasSecret?'ออกแล้ว '+esc(fdt?fdt(a.secretAt):a.secretAt)+' (ดูซ้ำไม่ได้)':'ยังไม่มี')+'</small><button class="btn sm" id="apf-s">'+(a.hasSecret?'ออกรหัสลับใหม่':'ออกรหัสลับ')+'</button><div id="apf-so"></div></div>':'<p class="faint" style="font-size:13px">บันทึกแล้วจึงจะออกรหัสลับให้ทีมได้</p>')+
    '</div>','<button class="btn" id="apf-x">ยกเลิก</button>'+(i>=0?'<button class="btn" id="apf-del">ลบ</button>':'')+'<button class="btn pri" id="apf-ok">บันทึก</button>');
  $$('[name="apf-a"]').forEach(function(r){r.onchange=function(){$('#apf-dl').hidden=$('[name="apf-a"]:checked').value==='all'}});
  $('#apf-x').onclick=appsMList;
  var save=function(L,msg){var b=$('#apf-ok');busy(b,1);return aCall('appsSave',L).then(function(r){APPS.adm=r.apps;toast(msg||'บันทึกแล้ว');appsMList();appsInit()}).catch(function(x){busy(b,0);toast(x.message,1)})};
  $('#apf-ok').onclick=function(){var n={id:a.id||'',name:$('#apf-n').value.trim(),url:$('#apf-u').value.trim(),desc:$('#apf-d').value.trim(),color:$('#apf-c').value,on:$('#apf-on').checked,
      aud:{all:$('[name="apf-a"]:checked').value==='all',depts:$$('[data-apd]').filter(function(x){return x.checked}).map(function(x){return x.dataset.apd}),emps:a.aud.emps||[]}};
    if(!n.name)return toast('กรุณาใส่ชื่อระบบ',1);if(!n.aud.all&&!n.aud.depts.length)return toast('เลือกแผนกอย่างน้อย 1 แผนก',1);
    var L=(APPS.adm||[]).slice();if(i>=0)L[i]=n;else L.push(n);save(L)};
  if($('#apf-del'))$('#apf-del').onclick=function(){ask({title:'ลบระบบ “'+a.name+'”?',desc:'ปุ่มสลับจะไม่แสดงระบบนี้ และหลังบ้านของทีมตรวจบัตรไม่ผ่านทันที',tone:'warn',buttons:[{k:'no',label:'ยกเลิก'},{k:'yes',label:'ลบ',cls:'pri'}]}).then(function(k){if(k!=='yes')return;var L=(APPS.adm||[]).slice();L.splice(i,1);save(L,'ลบแล้ว')})};
  if($('#apf-s'))$('#apf-s').onclick=function(){var go=function(){var b=$('#apf-s');busy(b,1);aCall('appSecret',a.id).then(function(r){busy(b,0);a.hasSecret=true;a.secretAt=r.at;$('#apf-st').textContent='รหัสลับ: ออกใหม่แล้ว (รหัสเดิมใช้ไม่ได้)';b.textContent='ออกรหัสลับใหม่';
      $('#apf-so').innerHTML='<div class="apf-key"><small>คัดลอกส่งให้ทีมผู้พัฒนาทางช่องทางส่วนตัว · ปิดหน้านี้แล้วดูซ้ำไม่ได้</small><code id="apf-kv">'+esc(r.secret)+'</code><button class="btn sm" id="apf-cp">คัดลอก</button></div>';
      $('#apf-cp').onclick=function(){try{navigator.clipboard.writeText(r.secret).then(function(){toast('คัดลอกแล้ว')})}catch(x){toast('คัดลอกไม่ได้ · เลือกข้อความเอง',1)}}}).catch(function(x){busy(b,0);toast(x.message,1)})};
    if(!a.hasSecret)return go();ask({title:'ออกรหัสลับใหม่?',desc:'รหัสเดิมใช้ไม่ได้ทันที · ระบบของทีมต้องเปลี่ยนเป็นรหัสใหม่ก่อน ผู้ใช้จึงจะเข้าได้อีก',tone:'warn',buttons:[{k:'no',label:'ยกเลิก'},{k:'yes',label:'ออกรหัสใหม่',cls:'pri'}]}).then(function(k){if(k==='yes')go()})}}
