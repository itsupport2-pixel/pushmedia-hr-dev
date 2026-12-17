/* หน้าลิงก์ไฟล์ สรุปบิล LINE OA (oab.html · 17 ธ.ค. 2569 · Figma หน้า 99 M2/M3) · ไม่ต้องเข้าสู่ระบบ
 * ลิงก์ = ?t=<40 ตัวอักษร> · หมดอายุตามที่ตั้ง (ค่าเริ่มต้น 30 วัน) · ทุกครั้งที่เปิดระบบนับไว้ · &f=xlsx = ดาวน์โหลด Excel ทันที
 * ในแอป LINE ดาวน์โหลดไฟล์บางเครื่องไม่ได้ → ปุ่ม "เปิดในเบราว์เซอร์" (openExternalBrowser=1 ของ LINE) */
(function(){
  var CFG=window.HR_CONFIG||{},API=String(CFG.api||'').replace(/\/+$/,''),Q=new URLSearchParams(location.search),T=Q.get('t')||'',F=Q.get('f')==='xlsx'?'xlsx':'pdf',app=document.getElementById('app');
  var inLine=/\bLine\//i.test(navigator.userAgent),ext=location.href.replace(/[?&]openExternalBrowser=1/,'')+(location.search?'&':'?')+'openExternalBrowser=1';
  function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function msg(t){var m=document.createElement('div');m.className='msg';m.textContent=t;document.body.appendChild(m);setTimeout(function(){m.remove()},3500)}
  var fileIc=function(c,t){return '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h9l5 5v15H6z" fill="'+c+'"/><path d="M15 2v5h5" fill="#fff" opacity=".5"/><text x="13" y="18" text-anchor="middle" font-size="6.5" font-weight="700" fill="#fff" font-family="system-ui">'+t+'</text></svg>'};
  var CLK='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  function stop(h,p,extra){app.innerHTML='<div class="st"><div class="ic">'+CLK+'</div><h2>'+h+'</h2><p>'+p+'</p>'+(extra||'')+'</div>'}
  if(!/^[0-9a-f]{40}$/.test(T)){stop('ลิงก์ไม่ถูกต้อง','เปิดลิงก์จากการ์ด สรุปบิล LINE OA ในกลุ่มอีกครั้ง');return}
  fetch(API+'/api/oab/file',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({t:T,f:F})}).then(function(r){return r.json()}).then(function(R){
    if(!R.ok){if(R.expired)stop('ลิงก์ไฟล์หมดอายุแล้ว','ลิงก์สรุปบิล LINE OA รอบ '+OABD.my(R.cycle,1)+' ใช้ได้ถึง '+OABD.dt(R.exp)+'<br>ผู้มีสิทธิ์ดาวน์โหลดไฟล์ได้ที่เมนู บิล LINE OA ในระบบ','<a class="btn pri" href="admin.html#oab">เข้าสู่ระบบ</a><div style="color:#71717A;font-size:12.5px;margin-top:12px">หรือขอลิงก์ใหม่จากผู้ดูแลระบบ</div>');else stop('เปิดไฟล์ไม่ได้',e(R.error||'ลองใหม่อีกครั้ง'));return}
    var D=R.doc,nm=OABD.name(D);document.title=nm+' · Push Media Center';
    app.innerHTML='<div class="bar"><div class="t"><b>'+e(nm)+'</b><small>ใบสรุป A4 · 1 หน้า · ลิงก์ใช้ได้ถึง '+OABD.dt(R.exp)+'</small></div><button class="btn pri" id="pdf">'+fileIc('#DC2626','PDF')+'บันทึก PDF</button><button class="btn" id="xls">'+fileIc('#1E7A3E','XLS')+'Excel</button>'+(inLine?'<a class="btn" href="'+e(ext)+'">เปิดในเบราว์เซอร์</a>':'')+'</div>'+
      '<div class="wrap"><div class="pg" id="pg">'+OABD.html(D,'')+'</div></div><div class="ft">ไม่ต้องเข้าสู่ระบบ · ระบบบันทึกการเปิดไฟล์ · เอกสารสรุปภายใน ไม่ใช่ใบกำกับภาษี'+(inLine?'<br>ในแอป LINE ถ้ากดบันทึกแล้วไม่มีไฟล์ ให้กด “เปิดในเบราว์เซอร์”':'')+'</div>';
    var pg=document.getElementById('pg'),fit=function(){var w=Math.min(794,document.documentElement.clientWidth-32),k=w/794,d=pg.firstChild;d.style.transform='scale('+k+')';d.style.transformOrigin='top left';pg.style.width=w+'px';pg.style.height=Math.ceil(d.offsetHeight*k)+'px'};fit();addEventListener('resize',fit);
    var go=function(k,b){b.disabled=true;msg(k==='pdf'?'กำลังสร้าง PDF…':'กำลังสร้าง Excel…');(k==='pdf'?OABD.pdf(D,''):OABD.xlsx(D,'')).then(function(bl){b.disabled=false;OABD.save(bl,nm+(k==='pdf'?'.pdf':'.xlsx'))}).catch(function(x){b.disabled=false;msg((x&&x.message)||'สร้างไฟล์ไม่สำเร็จ')})};
    var bp=document.getElementById('pdf'),bx=document.getElementById('xls');bp.onclick=function(){go('pdf',bp)};bx.onclick=function(){go('xlsx',bx)};
    if(F==='xlsx')go('xlsx',bx);
  }).catch(function(){stop('เปิดไฟล์ไม่ได้','ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่')});
})();
