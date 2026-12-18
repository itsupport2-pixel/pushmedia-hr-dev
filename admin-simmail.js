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
    '<div class="sm-2"><div><h5>ผู้รับ</h5>'+row('sm-to','ผู้รับ (ถึง)',g.to,'อีเมลทีม dtac','ใส่ได้หลายที่อยู่ คั่นด้วยจุลภาค',1)+row('sm-cc','สำเนา',g.cc,'เช่น Account Manager dtac')+row('sm-rt','ตอบกลับถึง',g.reply_to,'ไม่บังคับ')+row('sm-cust','รหัสลูกค้า dtac',g.cust,'ไม่บังคับ','ใส่ในหัวเรื่องทุกเมล')+'</div>'+
    '<div><h5>ผู้ส่ง</h5>'+row('sm-snd','ที่อยู่ผู้ส่ง',g.sender,'กล่องเมลที่รันสคริปต์ผู้ส่ง','ระบบส่งเมลให้เฉพาะกล่องนี้',1)+row('sm-sn','ชื่อผู้ส่ง',g.sender_name,'เช่น Push Media · SIM')+
     '<div class="sm-r"><span>สถานะผู้ส่ง</span><span class="sm-st">'+stt+'</span></div>'+
     '<div class="sm-r"><span>กุญแจเชื่อม</span><span><span class="sm-kl"><span id="sm-kst">'+(g.key.has?'สร้างเมื่อ '+smWhen(g.key.at)+' · '+esc(g.key.by):'ยังไม่มีกุญแจ')+'</span>'+(g.can?'<button class="btn sm" id="sm-key">'+(g.key.has?'สร้างใหม่':'สร้างกุญแจ')+'</button>':'')+'</span><span id="sm-kbox"></span></span></div></div></div></section>'+
   '<section class="card sm-c"><div class="sm-h"><span class="sm-ic">'+ic('dl')+'</span><div><h4>ติดตั้งสคริปต์ในกล่องผู้ส่ง</h4><p>ทำครั้งเดียว · ล็อกอินด้วยกล่องผู้ส่ง</p></div></div>'+
    '<ol class="sm-steps"><li><b>ดาวน์โหลดสคริปต์</b><small>ที่อยู่ระบบใส่ไว้ให้แล้ว · ปลายทาง '+esc(smApi())+'/api/simmail</small></li><li><b>วางใน script.google.com</b><small>สร้างโปรเจกต์ใหม่ในกล่องผู้ส่ง แล้ววางทั้งไฟล์</small></li><li><b>ใส่ค่าใน Script Properties</b><small>SIM_API_KEY = กุญแจเชื่อม · ALLOWED_DOMAINS = โดเมนผู้รับ เช่น dtac.co.th</small></li><li><b>รัน checkSetup แล้ว installTrigger</b><small>ส่งเมลในคิวทุก 5 นาที · สถานะผู้ส่งจะเป็น เชื่อมแล้ว</small></li></ol>'+
    '<button class="btn" id="sm-dl">'+ic('dl')+' ดาวน์โหลดสคริปต์ผู้ส่ง</button></section>'+
   '<section class="card sm-c"><div class="sm-h"><span class="sm-ic">'+ic('clock')+'</span><div><h4>คิวเมล</h4><p>เมลที่กดส่งจากคำขอ · สคริปต์ผู้ส่งดึงไปส่งทุก 5 นาที</p></div></div>'+
    '<div class="sm-kp"><div><small>รอส่ง</small><b>'+((n.queued||0)+(n.sending||0))+'</b></div><div'+(n.failed?' class="bad"':'')+'><small>ส่งไม่สำเร็จ</small><b>'+(n.failed||0)+'</b></div><div><small>ติดต่อล่าสุด</small><b class="sm-t">'+(sn.at?smWhen(sn.at):'—')+'</b></div></div>'+
    '<p class="faint" style="margin:12px 0 0">ส่งเมลทดสอบเพื่อตรวจว่าสคริปต์ทำงาน · ส่งถึงกล่องผู้ส่งเอง ไม่ถึง dtac</p></section></div>'+
   (g.can?'<div class="sq-foot"><span class="sp"></span><button class="btn" id="sm-test">ส่งเมลทดสอบถึงผู้ส่ง</button><button class="btn pri" id="sm-save">บันทึก</button></div>':'');
  $('#sm-back').onclick=function(){A.sqSet=0;sqGo()};
  $('#sm-dl').onclick=smDl;
  if(!g.can)return;
  $('#sm-save').onclick=function(){var b=this;busy(b,1);aCall('smCfgSave',{to:$('#sm-to').value,cc:$('#sm-cc').value,reply_to:$('#sm-rt').value,cust:$('#sm-cust').value,sender:$('#sm-snd').value,sender_name:$('#sm-sn').value}).then(function(x){toast('บันทึกแล้ว');smCfgDraw(x)}).catch(function(e){busy(b,0);toast(e.message,1)})};
  $('#sm-test').onclick=function(){var b=this;busy(b,1);aCall('smTest').then(function(x){busy(b,0);toast('เข้าคิวแล้ว · สคริปต์จะส่งถึง '+x.to+' ภายใน 5 นาที')}).catch(function(e){busy(b,0);toast(e.message,1)})};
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
function smCompose(d){var r=d.r,cb=$('.drw .cb');cb.innerHTML=SK('rows','กำลังเตรียมเมล…');smFoot('');
  aCall('smDraft',{id:r.id}).then(function(x){
    cb.innerHTML='<div class="sq-dh">'+sqB(r.st)+'<b>'+esc(r.proj_no)+' · '+esc(r.project)+'</b></div>'+
     (x.ready?'':'<div class="alert">ยังไม่ได้ตั้งผู้รับ ผู้ส่ง หรือกุญแจเชื่อม · ไปที่ ตั้งค่าอีเมล dtac ก่อน</div>')+
     '<p class="faint sq-ah">ส่งจาก <b>'+esc(x.sender||'—')+'</b> · แจ้งเปิด '+x.n+' จุดที่ยังไม่เปิดใช้งาน · เมลเข้าคิวแล้วสคริปต์ผู้ส่งจะส่งภายใน 5 นาที</p>'+
     '<label class="sq-l">ถึง<input id="sm-cto" value="'+esc(x.to)+'"></label><label class="sq-l">สำเนา<input id="sm-ccc" value="'+esc(x.cc)+'"></label>'+
     '<label class="sq-l"><span>แพ็กเกจที่จะเปิดกับ dtac'+(x.need_pkg?' <i>*</i>':'')+'</span><input id="sm-cpkg" list="sm-pkgs" maxlength="120" value="'+esc(x.pkg)+'" placeholder="เช่น M2M DataSim 399"><datalist id="sm-pkgs">'+((A.sqB&&A.sqB.pkgs)||[]).map(function(p){return '<option value="'+esc(p)+'">'}).join('')+'</datalist><small>ผู้ขอไม่ได้เลือกแพ็กเกจ · ใส่ให้ทุกจุดในเมลนี้</small></label>'+
     '<label class="sq-l">หัวเรื่อง<input id="sm-csub" maxlength="200" value="'+esc(x.subject)+'"></label><label class="sq-l">ข้อความเพิ่มเติม<textarea id="sm-cnote" rows="3" maxlength="1000" placeholder="ไม่บังคับ · ต่อท้ายตาราง"></textarea></label>'+
     '<h4 class="sq-h4">ตัวอย่างเมล</h4><iframe class="sm-pv" sandbox="" title="ตัวอย่างเมล"></iframe>';
    $('.sm-pv').srcdoc=x.html;
    $('#sm-cpkg').onchange=function(){aCall('smDraft',{id:r.id,pkg:this.value}).then(function(y){var f=$('.sm-pv');if(f)f.srcdoc=y.html}).catch(function(){})};
    smFoot('<button class="btn" id="sm-cb">ย้อนกลับ</button><span class="sp"></span><button class="btn pri" id="sm-cs"'+(x.ready?'':' disabled')+'>ส่งเมลแจ้ง dtac</button>');
    $('#sm-cb').onclick=function(){sqOpen(r.id)};
    $('#sm-cs').onclick=function(){var b=this;busy(b,1);aCall('smQueue',{id:r.id,pkg:$('#sm-cpkg').value,to:$('#sm-cto').value,cc:$('#sm-ccc').value,subject:$('#sm-csub').value,note:$('#sm-cnote').value}).then(function(){toast('เข้าคิวส่งแล้ว · ส่งภายใน 5 นาที');sqOpen(r.id)}).catch(function(e){busy(b,0);toast(e.message,1)})}
  }).catch(function(e){cb.innerHTML='<div class="alert">'+esc(e.message)+'</div>';smFoot('<button class="btn" id="sm-cb">ย้อนกลับ</button>');$('#sm-cb').onclick=function(){sqOpen(r.id)}})}
