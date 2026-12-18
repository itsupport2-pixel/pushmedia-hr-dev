/* อีเมลแจ้ง dtac · คำขอเบิก SIM (18 ธ.ค. 2569 · Figma หน้า 101 จอ B15 · ข้อมูล app-cf/src/simmail.js)
 * ตั้งค่าผู้รับ / สำเนา / ผู้ส่ง เอง · กุญแจเชื่อมสคริปต์ผู้ส่ง (แสดงครั้งเดียว) · ส่งเมลจากหน้ารายละเอียดคำขอ (ผู้รับผิดชอบ SIM) · สถานะ ส่งแล้ว / dtac ตอบแล้ว
 * คลาสใหม่ขึ้นต้น sm- · ฟังก์ชันขึ้นต้น sm */
var SM_ST={queued:['รอส่ง','#9A6700','#FFF4D6'],sending:['กำลังส่ง','#9A6700','#FFF4D6'],sent:['ส่งแล้ว','#0A6C99','#E3F2FB'],failed:['ส่งไม่สำเร็จ','#C0392B','#FDECEA'],cancelled:['ยกเลิก','#52525B','#F1F2F4']};
function smApi(){var a=String(typeof API!=='undefined'?API:'');return /^https?:\/\//.test(a)?a.replace(/\/+$/,''):location.origin}
function smChip(st){var x=SM_ST[st]||[st,'#52525B','#F1F2F4'];return '<span class="badge sq-b" style="color:'+x[1]+';background:'+x[2]+'">'+esc(x[0])+'</span>'}
function smWhen(t){t=String(t||'');return t?sqD(t)+' '+esc(t.slice(11,16)):'—'}
function smFoot(html){var fo=$('.drw .sq-cf');if(!fo){fo=document.createElement('div');fo.className='ch sq-cf';$('.drw').appendChild(fo)}fo.innerHTML=html;fo.style.display=html?'':'none';return fo}

/* ปุ่ม ตั้งค่าอีเมล dtac ข้างปุ่ม ขอเบิก SIM (เฉพาะผู้รับผิดชอบ SIM) */
function smBtn(){var nw=$('#sq-new');if(!nw||$('#sq-mcfg'))return;var b=document.createElement('button');b.className='btn';b.id='sq-mcfg';b.type='button';b.innerHTML=ic('mail')+' ตั้งค่าอีเมล dtac';nw.parentNode.insertBefore(b,nw);b.onclick=smCfgOpen}

/* ── ตั้งค่า ── */
function smCfgOpen(){drawer('ตั้งค่าอีเมล dtac',SK('rows','กำลังโหลด…'));aCall('smCfg').then(smCfgDraw).catch(function(e){var cb=$('.drw .cb');if(cb)cb.innerHTML='<div class="alert">'+esc(e.message)+'</div>'})}
function smCfgDraw(g){var cb=$('.drw .cb');if(!cb)return;var dis=g.can?'':' disabled',sn=g.seen||{},n=g.n||{};
  var inp=function(id,lb,v,ph,hint){return '<label class="sq-l">'+esc(lb)+'<input id="'+id+'" value="'+esc(v||'')+'" placeholder="'+esc(ph||'')+'"'+dis+'>'+(hint?'<small>'+esc(hint)+'</small>':'')+'</label>'};
  var stt=!sn.at?'<span class="badge sq-b" style="color:#52525B;background:#F1F2F4">ยังไม่เคยเชื่อม</span>':sn.match?'<span class="badge sq-b" style="color:#2E7D32;background:#E8F5E9">เชื่อมแล้ว</span> <small class="faint">ติดต่อล่าสุด '+smWhen(sn.at)+(sn.ver?' · สคริปต์รุ่น '+esc(sn.ver):'')+'</small>':'<span class="badge sq-b" style="color:#C0392B;background:#FDECEA">กล่องไม่ตรงผู้ส่ง</span> <small class="faint">กล่องที่ติดต่อมา '+esc(sn.box)+' · '+smWhen(sn.at)+'</small>';
  cb.innerHTML='<p class="faint" style="margin:0 0 4px">ตั้งได้เองทั้งหมด · เมลส่งจากกล่องที่ตั้งเป็นผู้ส่ง (รันสคริปต์ผู้ส่งเมลในกล่องนั้น) ไม่ใช่เมลส่วนตัวของผู้กด · ทุกการแก้บันทึกใน Audit Log</p>'+
   '<h4 class="sq-h4">ผู้รับ</h4>'+inp('sm-to','ผู้รับ (ถึง) *',g.to,'อีเมลทีม dtac','ใส่ได้หลายที่อยู่ คั่นด้วยจุลภาค')+inp('sm-cc','สำเนา',g.cc,'เช่น Account Manager dtac')+inp('sm-rt','ตอบกลับถึง',g.reply_to,'ไม่บังคับ')+inp('sm-cust','รหัสลูกค้า dtac',g.cust,'ใส่ในหัวเรื่องทุกเมล (ไม่บังคับ)')+
   '<h4 class="sq-h4">ผู้ส่ง</h4>'+inp('sm-snd','ที่อยู่ผู้ส่ง *',g.sender,'กล่องเมลที่รันสคริปต์ผู้ส่ง','ระบบส่งเมลให้เฉพาะกล่องนี้')+inp('sm-sn','ชื่อผู้ส่ง',g.sender_name,'เช่น Push Media · SIM')+
   '<div class="sm-row"><span>สถานะผู้ส่ง</span><span>'+stt+'</span></div>'+
   '<div class="sm-row"><span>กุญแจเชื่อม</span><span><span id="sm-kst">'+(g.key.has?'สร้างเมื่อ '+smWhen(g.key.at)+' · '+esc(g.key.by):'ยังไม่มีกุญแจ')+'</span>'+(g.can?' <button class="btn sm" id="sm-key">'+(g.key.has?'สร้างใหม่':'สร้างกุญแจ')+'</button>':'')+'</span></div><div id="sm-kbox"></div>'+
   '<div class="sm-row"><span>คิวเมล</span><span>รอส่ง '+((n.queued||0)+(n.sending||0))+' · ส่งไม่สำเร็จ '+(n.failed||0)+'</span></div>'+
   '<h4 class="sq-h4">ติดตั้งในกล่องผู้ส่ง</h4><ol class="sm-ol"><li>ล็อกอินกล่องผู้ส่ง เปิด script.google.com สร้างโปรเจกต์ใหม่ วางสคริปต์ที่ดาวน์โหลด</li><li>Project Settings › Script Properties ใส่ <b>SIM_API_KEY</b> (กุญแจเชื่อม) และ <b>ALLOWED_DOMAINS</b> (โดเมนผู้รับ เช่น dtac.co.th)</li><li>รัน checkSetup (อนุญาตสิทธิ์) แล้วรัน installTrigger · ทำงานทุก 5 นาที</li></ol>'+
   '<div class="sq-tools"><button class="btn sm" id="sm-dl">ดาวน์โหลดสคริปต์ผู้ส่ง</button><span class="faint">ปลายทาง '+esc(smApi())+'/api/simmail</span></div>';
  var fo=smFoot(g.can?'<button class="btn" id="sm-test">ส่งเมลทดสอบถึงผู้ส่ง</button><span class="sp"></span><button class="btn pri" id="sm-save">บันทึก</button>':'');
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
     '<label class="sq-l">หัวเรื่อง<input id="sm-csub" maxlength="200" value="'+esc(x.subject)+'"></label><label class="sq-l">ข้อความเพิ่มเติม<textarea id="sm-cnote" rows="3" maxlength="1000" placeholder="ไม่บังคับ · ต่อท้ายตาราง"></textarea></label>'+
     '<h4 class="sq-h4">ตัวอย่างเมล</h4><iframe class="sm-pv" sandbox="" title="ตัวอย่างเมล"></iframe>';
    $('.sm-pv').srcdoc=x.html;
    smFoot('<button class="btn" id="sm-cb">ย้อนกลับ</button><span class="sp"></span><button class="btn pri" id="sm-cs"'+(x.ready?'':' disabled')+'>ส่งเมลแจ้ง dtac</button>');
    $('#sm-cb').onclick=function(){sqOpen(r.id)};
    $('#sm-cs').onclick=function(){var b=this;busy(b,1);aCall('smQueue',{id:r.id,to:$('#sm-cto').value,cc:$('#sm-ccc').value,subject:$('#sm-csub').value,note:$('#sm-cnote').value}).then(function(){toast('เข้าคิวส่งแล้ว · ส่งภายใน 5 นาที');sqOpen(r.id)}).catch(function(e){busy(b,0);toast(e.message,1)})}
  }).catch(function(e){cb.innerHTML='<div class="alert">'+esc(e.message)+'</div>';smFoot('<button class="btn" id="sm-cb">ย้อนกลับ</button>');$('#sm-cb').onclick=function(){sqOpen(r.id)}})}
