/* อีเมลแจ้ง dtac · คำขอเบิก SIM (18 ธ.ค. 2569 · Figma หน้า 101 จอ B15 · ข้อมูล app-cf/src/simmail.js)
 * ตั้งค่าผู้รับ / สำเนา / ผู้ส่ง เอง · กุญแจเชื่อมสคริปต์ผู้ส่ง (แสดงครั้งเดียว) · ส่งเมลจากหน้ารายละเอียดคำขอ (ผู้รับผิดชอบ SIM) · สถานะ ส่งแล้ว / dtac ตอบแล้ว
 * คลาสใหม่ขึ้นต้น sm- · ฟังก์ชันขึ้นต้น sm */
var SM_ST={queued:['รอส่ง','#9A6700','#FFF4D6'],sending:['กำลังส่ง','#9A6700','#FFF4D6'],sent:['ส่งแล้ว','#0A6C99','#E3F2FB'],failed:['ส่งไม่สำเร็จ','#C0392B','#FDECEA'],cancelled:['ยกเลิก','#52525B','#F1F2F4']};
function smApi(){var a=String(typeof API!=='undefined'?API:'');return /^https?:\/\//.test(a)?a.replace(/\/+$/,''):location.origin}
function smChip(st){var x=SM_ST[st]||[st,'#52525B','#F1F2F4'];return '<span class="badge sq-b" style="color:'+x[1]+';background:'+x[2]+'">'+esc(x[0])+'</span>'}
function smWhen(t){t=String(t||'');return t?sqD(t)+' '+esc(t.slice(11,16)):'—'}
function smFoot(html){var fo=$('.drw .sq-cf');if(!fo){fo=document.createElement('div');fo.className='ch sq-cf';$('.drw').appendChild(fo)}fo.innerHTML=html;fo.style.display=html?'':'none';return fo}

/* ปุ่ม ตั้งค่าอีเมล dtac ข้างปุ่ม ขอเบิก SIM (เฉพาะผู้รับผิดชอบ SIM) → หน้าเต็มแทนรายการ (18 ธ.ค. 2569 ผู้ใช้: ตั้งค่าเต็มหน้า แบบ Figma 101 B15) */
function smBtn(){var nw=$('#sq-new');if(!nw||$('#sq-mcfg'))return;var b=document.createElement('button');b.className='btn';b.id='sq-mcfg';b.type='button';b.innerHTML=ic('mail')+' ตั้งค่าอีเมล dtac';nw.parentNode.insertBefore(b,nw);b.onclick=function(){A.sqSet=1;sqGo()}}
function smSetView(){return '<div id="sm-root">'+SK('rows','กำลังโหลด…')+'</div>'}
function smSetBoot(){A.sqSet=0;aCall('smCfg').then(smCfgDraw).catch(function(e){var r=$('#sm-root');if(r)r.innerHTML='<button class="btn sm" id="sm-back">‹ กลับรายการ</button><div class="alert" style="margin-top:12px">'+esc(e.message)+'</div>';var b=$('#sm-back');if(b)b.onclick=sqGo})}
function smCfgDraw(g){var root=$('#sm-root');if(!root)return;var dis=g.can?'':' disabled',sn=g.seen||{},n=g.n||{};
  var row=function(id,lb,v,ph,hint,req){return '<label class="sm-r"><span>'+esc(lb)+(req?' <i>*</i>':'')+'</span><span><input id="'+id+'" value="'+esc(v||'')+'" placeholder="'+esc(ph||'')+'"'+dis+'>'+(hint?'<small>'+esc(hint)+'</small>':'')+'</span></label>'};
  var pill=function(t,c,bg){return '<span class="sm-pill" style="color:'+c+';background:'+bg+'"><i style="background:'+c+'"></i>'+esc(t)+'</span>'};
  var stt=!sn.at?pill('ยังไม่เคยเชื่อม','#52525B','#F1F2F4')+'<small>ติดตั้งสคริปต์ในกล่องผู้ส่ง แล้วรัน checkSetup</small>':sn.match?pill('เชื่อมแล้ว','#1A7A42','#E3F4E8')+'<small>ติดต่อล่าสุด '+smWhen(sn.at)+(sn.ver?' · สคริปต์รุ่น '+esc(sn.ver):'')+'</small>':pill('กล่องไม่ตรงผู้ส่ง','#B42318','#FCE8E6')+'<small>กล่องที่ติดต่อมา '+esc(sn.box)+' · '+smWhen(sn.at)+'</small>';
  root.innerHTML='<div class="ph"><div><button class="btn sm" id="sm-back">‹ กลับรายการ</button><h1 class="sq-eh">ตั้งค่าอีเมล dtac</h1><div class="sub">ผู้รับผิดชอบ SIM แก้ได้ · ทุกการแก้บันทึกใน Audit Log</div></div></div>'+
   '<div class="sm-set sq-fx">'+
   '<section class="card sm-c sm-wide"><div class="sm-h"><span class="sm-ic">'+ic('mail')+'</span><div><h4>ผู้รับและผู้ส่ง</h4><p>ตั้งได้เองทั้งหมด · เมลส่งจากกล่องที่ตั้งเป็นผู้ส่ง (รันสคริปต์ผู้ส่งเมลในกล่องนั้น) ไม่ใช่เมลส่วนตัวของผู้กด</p></div></div>'+
    '<div class="sm-2"><div><h5>ผู้รับ</h5>'+(g.def_rcpt?'<div class="sm-def">ค่าเริ่มต้นที่ตั้งไว้ให้ · กด บันทึก เพื่อยืนยัน</div>':'')+row('sm-to','ผู้รับ (ถึง)',g.to,'อีเมลทีม dtac','ใส่ได้หลายที่อยู่ คั่นด้วยจุลภาค',1)+row('sm-cc','สำเนา',g.cc,'เช่น Account Manager dtac')+row('sm-rt','ตอบกลับถึง',g.reply_to,'ไม่บังคับ')+row('sm-cust','รหัสลูกค้า dtac',g.cust,'ไม่บังคับ','ใส่ในหัวเรื่องทุกเมล')+'</div>'+
    '<div><h5>ผู้ส่ง</h5>'+row('sm-snd','ที่อยู่ผู้ส่ง',g.sender,'กล่องเมลที่รันสคริปต์ผู้ส่ง','ระบบส่งเมลให้เฉพาะกล่องนี้',1)+row('sm-sn','ชื่อผู้ส่ง',g.sender_name,'เช่น Push Media · SIM')+
     '<div class="sm-r"><span>สถานะผู้ส่ง</span><span class="sm-st">'+stt+'</span></div>'+
     '<div class="sm-r"><span>กุญแจเชื่อม</span><span><span class="sm-kl"><span id="sm-kst">'+(g.key.has?'สร้างเมื่อ '+smWhen(g.key.at)+' · '+esc(g.key.by):'ยังไม่มีกุญแจ')+'</span>'+(g.can?'<button class="btn sm" id="sm-key">'+(g.key.has?'สร้างใหม่':'สร้างกุญแจ')+'</button>':'')+'</span><span id="sm-kbox"></span></span></div></div></div></section>'+
   '<section class="card sm-c"><div class="sm-h"><span class="sm-ic">'+ic('dl')+'</span><div><h4>ติดตั้งสคริปต์ในกล่องผู้ส่ง</h4><p>ทำครั้งเดียว · ล็อกอินด้วยกล่องผู้ส่ง</p></div></div>'+
    '<ol class="sm-steps"><li><b>ดาวน์โหลดสคริปต์</b><small>ที่อยู่ระบบใส่ไว้ให้แล้ว · ปลายทาง '+esc(smApi())+'/api/simmail</small></li><li><b>วางใน script.google.com</b><small>สร้างโปรเจกต์ใหม่ในกล่องผู้ส่ง แล้ววางทั้งไฟล์</small></li><li><b>ใส่ค่าใน Script Properties</b><small>SIM_API_KEY = กุญแจเชื่อม · ALLOWED_DOMAINS = โดเมนผู้รับและสำเนาทั้งหมด เช่น dtac.co.th,truecorp.co.th</small></li><li><b>รัน checkSetup แล้ว installTrigger</b><small>ส่งเมลในคิวทุก 1 นาที · สถานะผู้ส่งจะเป็น เชื่อมแล้ว</small></li></ol>'+
    '<button class="btn" id="sm-dl">'+ic('dl')+' ดาวน์โหลดสคริปต์ผู้ส่ง</button></section>'+
   '<section class="card sm-c"><div class="sm-h"><span class="sm-ic">'+ic('clock')+'</span><div><h4>คิวเมล</h4><p>เมลที่กดส่งจากคำขอ · สคริปต์ผู้ส่งดึงไปส่งทุก 1 นาที</p></div></div>'+
    '<div class="sm-kp"><div><small>รอส่ง</small><b>'+((n.queued||0)+(n.sending||0))+'</b></div><div'+(n.failed?' class="bad"':'')+'><small>ส่งไม่สำเร็จ</small><b>'+(n.failed||0)+'</b></div><div><small>ติดต่อล่าสุด</small><b class="sm-t">'+(sn.at?smWhen(sn.at):'—')+'</b></div></div>'+
    ((g.fails||[]).length?'<div class="sm-fl">'+g.fails.map(function(m){return '<div class="sm-fi"><div><b>'+esc(m.kind==='test'?'เมลทดสอบ':m.subject)+'</b><small>'+smWhen(m.at)+' · ถึง '+esc(m.to)+'</small><em>'+esc(m.error||'ส่งไม่สำเร็จ')+'</em></div>'+(g.can?'<button class="btn sm" data-smrt="'+esc(m.id)+'">ลองใหม่</button><button class="btn sm" data-smcl="'+esc(m.id)+'">ล้าง</button>':'')+'</div>'}).join('')+'</div>':'')+
    '<p class="faint" style="margin:12px 0 0">ส่งเมลทดสอบเพื่อตรวจว่าสคริปต์ทำงาน · ส่งถึงกล่องผู้ส่งเอง ไม่ถึง dtac</p></section>'+
   '<section class="card sm-c sm-wide"><div class="sm-h"><span class="sm-ic">'+ic('edit')+'</span><div><h4>แม่แบบอีเมล</h4><p>ข้อความเริ่มต้นของแต่ละการส่ง · ตอนกดส่งจะได้แบบร่างจากแม่แบบนี้ แก้ไขก่อนส่งได้ทุกครั้ง</p></div></div>'+
    '<div class="sm-tl">'+Object.keys(g.tpls).map(function(k){var t=g.tpls[k];return '<div class="sm-tr"><span class="sm-ic">'+ic('mail')+'</span><div><b>'+esc(t.label)+(t.own?' <span class="sm-own">แก้แล้ว</span>':'')+'</b><small>'+esc(t.note)+'</small><small class="sm-ts">หัวเรื่อง: '+esc(t.s)+'</small></div><button class="btn sm" data-smtp="'+k+'">'+(g.can?'แก้ไข':'ดู')+'</button></div>'}).join('')+'</div>'+
    '<div class="sm-vs"><small>ตัวแปร</small>'+g.vars.map(function(v){return '<code>{'+esc(v)+'}</code>'}).join('')+'</div></section></div>'+
   (g.can?'<div class="sq-foot"><span class="sp"></span><button class="btn" id="sm-test">ส่งเมลทดสอบถึงผู้ส่ง</button><button class="btn pri" id="sm-save">บันทึก</button></div>':'');
  $('#sm-back').onclick=function(){A.sqSet=0;sqGo()};
  $('#sm-dl').onclick=smDl;
  $$('[data-smtp]').forEach(function(b){b.onclick=function(){smTplEdit(g,b.dataset.smtp)}});
  if(!g.can)return;
  $('#sm-save').onclick=function(){var b=this;busy(b,1);aCall('smCfgSave',{to:$('#sm-to').value,cc:$('#sm-cc').value,reply_to:$('#sm-rt').value,cust:$('#sm-cust').value,sender:$('#sm-snd').value,sender_name:$('#sm-sn').value}).then(function(x){toast('บันทึกแล้ว');smCfgDraw(x)}).catch(function(e){busy(b,0);toast(e.message,1)})};
  $$('[data-smrt]').forEach(function(b){b.onclick=function(){busy(b,1);aCall('smRetry',{mid:b.dataset.smrt}).then(function(x){toast('เข้าคิวส่งใหม่แล้ว');smCfgDraw(x)}).catch(function(e){busy(b,0);toast(e.message,1)})}});
  $$('[data-smcl]').forEach(function(b){b.onclick=function(){busy(b,1);aCall('smCancel',{mid:b.dataset.smcl}).then(function(){return aCall('smCfg')}).then(function(x){toast('ล้างแล้ว');smCfgDraw(x)}).catch(function(e){busy(b,0);toast(e.message,1)})}});
  $('#sm-test').onclick=function(){var b=this;busy(b,1);aCall('smTest').then(function(x){busy(b,0);toast('เข้าคิวแล้ว · สคริปต์จะส่งถึง '+x.to+' ภายใน 1 นาที')}).catch(function(e){busy(b,0);toast(e.message,1)})};
  $('#sm-key').onclick=function(){var go=function(){aCall('smKeyNew').then(function(r){$('#sm-kbox').innerHTML='<div class="sm-kb"><b>กุญแจแสดงครั้งเดียว</b><small>คัดลอกไปใส่ Script Properties ชื่อ SIM_API_KEY ในกล่องผู้ส่ง · ห้ามส่งในแชตหรือในเมล</small><div class="sm-kc"><code>'+esc(r.key)+'</code><button class="btn sm" id="sm-kcp">คัดลอก</button></div></div>';
      $('#sm-kcp').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(r.key).then(function(){toast('คัดลอกกุญแจแล้ว')})};$('#sm-key').textContent='สร้างใหม่';$('#sm-kst').textContent='สร้างเมื่อ '+sqD(r.at)+' '+String(r.at).slice(11,16)+' · ใช้ได้ทันที'}).catch(function(e){toast(e.message,1)})};
    if(!g.key.has){go();return}
    ask({title:'สร้างกุญแจใหม่?',desc:'กุญแจเดิมจะใช้ไม่ได้ทันที ต้องใส่กุญแจใหม่ในกล่องผู้ส่ง',tone:'warn',buttons:[{k:'no',label:'ไม่สร้าง'},{k:'yes',label:'สร้างใหม่',cls:'pri'}]}).then(function(k){if(k==='yes')go()})}}
function smDl(){fetch('sim-mailer.gs.txt?v='+Date.now()).then(function(x){if(!x.ok)throw 0;return x.text()}).then(function(t){t=t.replace('__PMHR_URL__',smApi()+'/api/simmail');var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download='sim-dtac-mailer.gs';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}).catch(function(){toast('ดาวน์โหลดไม่สำเร็จ',1)})}

/* ── ในหน้ารายละเอียดคำขอ: สถานะเมล + ปุ่มส่ง ── */
function smDet(d){var r=d.r,cb=$('.drw .cb');if(!cb||!A.sqB)return;var sim=!!A.sqB.me.sim;
  var box=document.createElement('div');box.id='sm-sec';var hs=$$('.drw .cb .sq-h4'),hist=hs[hs.length-1];
  if(hist&&/ประวัติ/.test(hist.textContent))cb.insertBefore(box,hist);else cb.appendChild(box);
  aCall('smList',{id:r.id}).then(function(x){if(!document.body.contains(box))return;var L=x.rows||[];if(!L.length&&!sim)return;
    box.innerHTML='<h4 class="sq-h4">อีเมลแจ้ง dtac</h4>'+(L.length?'<div class="sm-ls">'+L.map(function(m){
      var sub=m.st==='sent'?(m.reply_n?'<span style="color:#2E7D32">dtac ตอบแล้ว '+smWhen(m.replied_at)+'</span>':'ส่ง '+smWhen(m.sent_at)+' · รอ dtac ตอบ'):m.st==='failed'?'<span style="color:#C0392B">'+esc(m.error||'ส่งไม่สำเร็จ')+'</span>':'กด '+smWhen(m.at)+' โดย '+esc(m.by);
      return '<div class="sm-li"><div>'+smChip(m.st)+'<b>'+esc(m.subject)+'</b><small>ถึง '+esc(m.to)+(m.cc?' · สำเนา '+esc(m.cc):'')+'</small><small>'+sub+'</small></div>'+(sim&&/^(queued|failed)$/.test(m.st)&&!A.sqB.me.ro?'<button class="btn sm" data-smx="'+esc(m.id)+'">ยกเลิก</button>':'')+'</div>'}).join('')+'</div>':'<p class="faint">ยังไม่ได้ส่งเมลแจ้ง dtac</p>');
    $$('[data-smx]').forEach(function(b){b.onclick=function(){busy(b,1);aCall('smCancel',{mid:b.dataset.smx}).then(function(){toast('ยกเลิกแล้ว');sqOpen(r.id)}).catch(function(e){busy(b,0);toast(e.message,1)})}})}).catch(function(){});
  var mb=$('#sq-mail');if(mb)mb.onclick=function(){smCompose(d)}}
/* แก้แม่แบบ (แผงข้าง) · ตัวอย่างด้วยข้อมูลสมมติ (18 ธ.ค. 2569 ผู้ใช้: แม่แบบข้อความแต่ละการส่ง) */
function smTplEdit(g,k){var t=g.tpls[k],dis=g.can?'':' disabled',tm=0;
  drawer('แม่แบบอีเมล · '+t.label,'<p class="faint" style="margin:0 0 6px">'+esc(t.note)+' · กดตัวแปรเพื่อแทรก · {รายละเอียด} {ตารางเบอร์} = ระบบใส่ตารางให้</p>'+
   '<label class="sq-l">หัวเรื่อง<input id="sm-ts" maxlength="200" value="'+esc(t.s)+'"'+dis+'></label>'+
   '<label class="sq-l">เนื้อหา<textarea id="sm-tb" rows="14" maxlength="5000"'+dis+'>'+esc(t.b)+'</textarea></label>'+
   '<div class="sm-vs">'+g.vars.map(function(v){return '<button type="button" class="sm-vb" data-smv="'+esc(v)+'"'+dis+'>{'+esc(v)+'}</button>'}).join('')+'</div>'+
   '<h4 class="sq-h4">ตัวอย่าง · ข้อมูลสมมติ</h4><div class="sm-pvs" id="sm-tps"></div><iframe class="sm-pv" sandbox="" title="ตัวอย่างแม่แบบ"></iframe>',
   g.can?'<button class="btn" id="sm-trs">คืนค่าเริ่มต้น</button><span class="sp"></span><button class="btn" data-x>ยกเลิก</button><button class="btn pri" id="sm-tsv">บันทึกแม่แบบ</button>':'<span class="sp"></span><button class="btn" data-x>ปิด</button>');
  var last=null,pv=function(){aCall('smTplPreview',{kind:k,subject:$('#sm-ts').value,body:$('#sm-tb').value}).then(function(x){var f=$('.drw .sm-pv');if(!f)return;f.srcdoc=x.html;$('#sm-tps').textContent='หัวเรื่อง: '+x.subject}).catch(function(){})};pv();
  ['#sm-ts','#sm-tb'].forEach(function(id){$(id).oninput=function(){clearTimeout(tm);tm=setTimeout(pv,500)};$(id).onfocus=function(){last=this}});
  $$('[data-smv]').forEach(function(b){b.onmousedown=function(e){e.preventDefault()};b.onclick=function(){var el=last||$('#sm-tb'),v='{'+b.dataset.smv+'}',p=el.selectionStart==null?el.value.length:el.selectionStart;el.value=el.value.slice(0,p)+v+el.value.slice(el.selectionEnd==null?p:el.selectionEnd);el.focus();el.selectionStart=el.selectionEnd=p+v.length;pv()}});
  $$('.drw [data-x]').forEach(function(b){b.onclick=closeD});
  if(!g.can)return;
  var done=function(x){closeD();smCfgDraw(x)};
  $('#sm-tsv').onclick=function(){var b=this;busy(b,1);aCall('smTplSave',{kind:k,subject:$('#sm-ts').value,body:$('#sm-tb').value}).then(function(x){toast('บันทึกแม่แบบแล้ว');done(x)}).catch(function(e){busy(b,0);toast(e.message,1)})};
  $('#sm-trs').onclick=function(){ask({title:'คืนค่าเริ่มต้น?',desc:'แม่แบบ '+t.label+' จะกลับเป็นข้อความเริ่มต้นของระบบ',tone:'warn',buttons:[{k:'no',label:'ไม่คืน'},{k:'yes',label:'คืนค่าเริ่มต้น',cls:'pri'}]}).then(function(a){if(a!=='yes')return;aCall('smTplSave',{kind:k,reset:1}).then(function(x){toast('คืนค่าเริ่มต้นแล้ว');done(x)}).catch(function(e){toast(e.message,1)})})}}
/* เขียนเมล (แบบ Gmail) · แบบร่างจากแม่แบบของชนิดที่เลือก แก้ได้ทุกช่องก่อนส่ง */
function smCompose(d,kind){var r=d.r,cb=$('.drw .cb');cb.innerHTML=SK('rows','กำลังเตรียมเมล…');smFoot('');
  aCall('smDraft',{id:r.id,kind:kind||'open'}).then(function(x){var KL={open:'แจ้งเปิด SIM',follow:'ติดตาม dtac'},tm=0;
    cb.innerHTML='<div class="sq-dh">'+sqB(r.st)+'<b>'+esc(r.proj_no)+' · '+esc(r.project)+'</b></div>'+
     (x.ready?'':'<div class="alert">ยังไม่ได้ตั้งผู้ส่ง หรือกุญแจเชื่อม · ไปที่ ตั้งค่าอีเมล dtac ก่อน</div>')+
     '<div class="sm-kd">'+['open','follow'].map(function(k){var on=x.kinds.indexOf(k)>=0;return '<button class="sm-kt'+(x.kind===k?' on':'')+'" data-smk="'+k+'"'+(on?'':' disabled title="ส่งแจ้งเปิดก่อน แล้วจึงติดตามได้"')+'>'+KL[k]+'</button>'}).join('')+'</div>'+
     '<p class="faint sq-ah">ส่งจาก <b>'+esc(x.sender||'—')+'</b> · '+x.n+' จุดที่ยังไม่เปิดใช้งาน'+(x.kind==='follow'&&x.prev?' · ตอบในเธรดเมลเดิม ส่งเมื่อ '+smWhen(x.prev.at):'')+' · เข้าคิวแล้วส่งภายใน 1 นาที</p>'+
     '<div class="sm-gm"><label><span>ถึง</span><input id="sm-cto" value="'+esc(x.to)+'"></label><label><span>สำเนา</span><input id="sm-ccc" value="'+esc(x.cc)+'"></label>'+
     (x.kind==='open'?'<label><span>แพ็กเกจ'+(x.need_pkg?' <i>*</i>':'')+'</span><input id="sm-cpkg" list="sm-pkgs" maxlength="120" value="'+esc(x.pkg)+'" placeholder="แพ็กเกจที่จะเปิดกับ dtac เช่น M2M DataSim 399"><datalist id="sm-pkgs">'+((A.sqB&&A.sqB.pkgs)||[]).map(function(p){return '<option value="'+esc(p)+'">'}).join('')+'</datalist></label>':'')+
     '<label><span>เรื่อง</span><input id="sm-csub" maxlength="200" value="'+esc(x.subject)+'"></label>'+
     '<textarea id="sm-cbody" rows="13" maxlength="5000" aria-label="เนื้อหาเมล">'+esc(x.body)+'</textarea></div>'+
     '<p class="faint" style="margin:6px 0 0;font-size:12px">{รายละเอียด} {ตารางเบอร์} = ระบบใส่ตารางให้ตอนส่ง · แก้ข้อความเริ่มต้นได้ที่ ตั้งค่าอีเมล dtac › แม่แบบอีเมล</p>'+
     '<h4 class="sq-h4">ตัวอย่างเมล</h4><iframe class="sm-pv" sandbox="" title="ตัวอย่างเมล"></iframe>';
    $('.sm-pv').srcdoc=x.html;
    var pk=function(){return $('#sm-cpkg')?$('#sm-cpkg').value:''},pv=function(){aCall('smDraft',{id:r.id,kind:x.kind,pkg:pk(),body:$('#sm-cbody').value}).then(function(y){var f=$('.drw .sm-pv');if(f)f.srcdoc=y.html}).catch(function(){})};
    $('#sm-cbody').oninput=function(){clearTimeout(tm);tm=setTimeout(pv,500)};if($('#sm-cpkg'))$('#sm-cpkg').onchange=pv;
    $$('[data-smk]').forEach(function(b){b.onclick=function(){if(b.dataset.smk!==x.kind)smCompose(d,b.dataset.smk)}});
    smFoot('<button class="btn" id="sm-cb">ย้อนกลับ</button><span class="sp"></span><button class="btn pri" id="sm-cs"'+(x.ready?'':' disabled')+'>ส่ง'+(x.kind==='follow'?'เมลติดตาม dtac':'เมลแจ้ง dtac')+'</button>');
    $('#sm-cb').onclick=function(){sqOpen(r.id)};
    $('#sm-cs').onclick=function(){var b=this;busy(b,1);aCall('smQueue',{id:r.id,kind:x.kind,pkg:pk(),to:$('#sm-cto').value,cc:$('#sm-ccc').value,subject:$('#sm-csub').value,body:$('#sm-cbody').value}).then(function(){toast('เข้าคิวส่งแล้ว · ส่งภายใน 1 นาที');sqOpen(r.id)}).catch(function(e){busy(b,0);toast(e.message,1)})}
  }).catch(function(e){cb.innerHTML='<div class="alert">'+esc(e.message)+'</div>';smFoot('<button class="btn" id="sm-cb">ย้อนกลับ</button>');$('#sm-cb').onclick=function(){sqOpen(r.id)}})}
