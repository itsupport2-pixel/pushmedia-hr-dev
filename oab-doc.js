/* ตัวช่วยจัดรูปแบบ บิล LINE OA (OABD.my / b2 / n0 / dt / rng / chg / save) · ใช้ในเมนู admin-oab.js · 17 ธ.ค. 2569 ตัดหน้าลิงก์ใบสรุป oab.html ออก (ผู้ใช้: ส่งใบเสร็จจริงจาก LINE แทน) · ฟังก์ชัน html/pdf/xlsx เดิมไม่ได้ใช้แล้ว
 * 17 ธ.ค. 2569 · Figma หน้า 99 D12 · ข้อมูล = oabDoc() ใน app-cf/src/oab.js · ไม่พึ่ง admin-core.js
 * PDF: html2canvas + jsPDF (ตัวเดียวกับใบเตือน/ใบสรุปโบนัส) · Excel: xlsx-style.min.js (ตัวเดียวกับเงินเดือน · โหลดเมื่อกดเท่านั้น) */
var OABD=(function(){
  var TM=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
  var LIB=['https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
  function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function my(ym,full){var m=/^(\d{4})-(\d{2})/.exec(ym||'');return m?TM[+m[2]-1]+' '+(full?(+m[1]+543):String(+m[1]+543).slice(2)):String(ym||'-')}
  function dt(d){var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(d||'');return m?(+m[3])+' '+TM[+m[2]-1]+' '+(+m[1]+543):'-'}
  function b2(v){return (+v||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
  function n0(v){return Math.round(+v||0).toLocaleString('en-US')}
  function rng(a,b){if(!a)return '-';if(a===b)return dt(a);return a.slice(0,7)===b.slice(0,7)?(+a.slice(8,10))+'–'+dt(b):dt(a)+' – '+dt(b)}
  function chg(c,p){if(!p)return '—';var d=c-p;if(Math.abs(d)<0.01)return 'เท่าเดิม';return (d>0?'+':'−')+b2(Math.abs(d))+' ('+(d>0?'+':'−')+Math.abs(d/p*100).toFixed(1)+'%)'}
  function name(D){return 'สรุปบิล LINE OA '+my(D.cycle,1)}
  var CSS='.oabd{width:794px;min-height:1123px;box-sizing:border-box;padding:48px 50px 40px;background:#fff;color:#111;font:13px/1.5 "IBM Plex Sans Thai","Noto Sans Thai",system-ui,sans-serif;display:flex;flex-direction:column}'+
    '.oabd *{box-sizing:border-box}.oabd .hd{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #111;padding-bottom:16px}.oabd .hd img{height:22px}.oabd .hd div{text-align:right;font-size:11px;color:#52525B;line-height:1.6}'+
    '.oabd h1{font-size:22px;margin:24px 0 4px}.oabd .sub{color:#52525B;font-size:12px}.oabd .tot{display:flex;gap:12px;margin:18px 0 24px}.oabd .tot>div{flex:1;border:1px solid #E4E4E7;border-radius:10px;padding:12px 14px}.oabd .tot small{display:block;font-size:11px;color:#52525B}.oabd .tot b{font-size:18px}'+
    '.oabd .tot .big{flex:1.3;background:#111;color:#fff;border-color:#111}.oabd .tot .big small{color:#D4D4D8}.oabd .tot .big b{font-size:20px;white-space:nowrap}'+
    '.oabd h3{font-size:14px;margin:0 0 8px}.oabd table{width:100%;border-collapse:collapse;margin-bottom:22px;font-size:12px}.oabd th{background:#F4F4F5;text-align:left;font-weight:700;padding:7px 9px;border:1px solid #E4E4E7}.oabd td{padding:7px 9px;border:1px solid #E4E4E7;vertical-align:top}'+
    '.oabd .r{text-align:right}.oabd td small{display:block;color:#71717A;font-size:10.5px}.oabd tr.sum td{font-weight:700;background:#FAFAFA}'+
    '.oabd .ch{display:flex;align-items:flex-end;gap:8px;height:130px;border-bottom:1px solid #D4D4D8;margin:6px 0 4px}.oabd .ch div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:9.5px;color:#52525B}'+
    '.oabd .ch i{display:block;width:100%;background:#CBD3E1;border-radius:3px 3px 0 0;margin-top:3px}.oabd .ch div.cur i{background:#111}.oabd .chl{display:flex;gap:8px;font-size:9.5px;color:#71717A;margin-bottom:22px}.oabd .chl span{flex:1;text-align:center}'+
    '.oabd .note{background:#FEF2F2;border:1px solid #FECACA;color:#B91C1C;border-radius:10px;padding:10px 14px;font-size:12px;margin-bottom:8px}.oabd .ft{margin-top:auto;border-top:1px solid #E4E4E7;padding-top:10px;display:flex;justify-content:space-between;font-size:10.5px;color:#71717A}';
  function css(){if(document.getElementById('oabd-css'))return;var s=document.createElement('style');s.id='oabd-css';s.textContent=CSS;document.head.appendChild(s)}
  function html(D,base){css();var T=D.total,P=D.prev||{},A=D.accs.filter(function(a){return a.n||a.prevN}),mx=Math.max.apply(null,D.months.map(function(m){return m.total}).concat([1]));
    var no='OAB-'+(+D.cycle.slice(0,4)+543)+'-'+D.cycle.slice(5,7);
    var h='<div class="oabd"><div class="hd"><img src="'+(base||'')+'push-media-logo-black.svg" alt="Push Media"><div>ใบสรุปค่าบริการ LINE Official Account<br>เลขที่ '+no+' · ออกเมื่อ '+dt(D.at)+' '+String(D.at||'').slice(11,16)+'</div></div>'+
      '<h1>สรุปบิล LINE OA · รอบบิล '+my(D.cycle,1)+'</h1><div class="sub">ตัดบัตร '+rng(D.first,D.last)+' · '+T.n+' รายการ · '+A.filter(function(a){return a.n}).length+' บัญชี · ยอดจากประวัติการชำระเงินใน LINE OA Manager</div>'+
      '<div class="tot"><div class="big"><small>รวมทั้งสิ้น (รวม VAT)</small><b>'+b2(T.total)+' บาท</b></div><div><small>ค่าแพ็กเกจ</small><b>'+b2(T.plan)+'</b></div><div><small>ค่าข้อความเพิ่ม</small><b>'+b2(T.msg)+'</b></div><div><small>VAT 7%</small><b>'+b2(T.vat)+'</b></div></div>'+
      '<h3>แยกตามบัญชี</h3><table><thead><tr><th>บัญชี LINE OA</th><th class="r">ค่าแพ็กเกจ</th><th class="r">ข้อความเพิ่ม</th>'+(T.other?'<th class="r">อื่น ๆ</th>':'')+'<th class="r">VAT</th><th class="r">รวมทั้งสิ้น</th><th class="r">เทียบ '+my(D.prevCycle)+'</th></tr></thead><tbody>'+
      A.map(function(a){return '<tr><td>'+e(a.name)+'<small>'+e(a.id)+'</small></td><td class="r">'+b2(a.plan)+'</td><td class="r">'+b2(a.msg)+(a.qty?'<small>'+n0(a.qty)+' ข้อความ</small>':'')+'</td>'+(T.other?'<td class="r">'+b2(a.other)+'</td>':'')+'<td class="r">'+b2(a.vat)+'</td><td class="r"><b>'+b2(a.total)+'</b></td><td class="r">'+(a.n?chg(a.total,a.prev):'ไม่มีบิล')+'</td></tr>'}).join('')+
      '<tr class="sum"><td>รวม</td><td class="r">'+b2(T.plan)+'</td><td class="r">'+b2(T.msg)+'</td>'+(T.other?'<td class="r">'+b2(T.other)+'</td>':'')+'<td class="r">'+b2(T.vat)+'</td><td class="r">'+b2(T.total)+'</td><td class="r">'+chg(T.total,P.total)+'</td></tr></tbody></table>'+
      '<h3>รายการตัดบัตร</h3><table><thead><tr><th>วันตัดบัตร</th><th>บัญชี</th><th>รายการ</th><th class="r">ก่อน VAT</th><th class="r">VAT</th><th class="r">รวม VAT</th></tr></thead><tbody>'+
      D.tx.map(function(t){return '<tr><td>'+dt(t.date)+'</td><td>'+e(t.acc)+'<small>'+e(t.id)+'</small></td><td>'+e(t.type)+' · ใช้ '+my(t.used)+(t.qty&&t.itype==='ADDITIONAL_MESSAGE'?' · '+n0(t.qty)+' ข้อความ':'')+'<small>เลขรายการ '+e(t.txid)+(t.invoice?' · ใบกำกับ '+e(t.invoice):'')+'</small></td><td class="r">'+b2(t.pre)+'</td><td class="r">'+b2(t.vat)+'</td><td class="r"><b>'+b2(t.total)+'</b></td></tr>'}).join('')+'</tbody></table>'+
      '<h3>ค่าใช้จ่าย 12 เดือนล่าสุด (รวม VAT)</h3><div class="ch">'+D.months.map(function(m,i){return '<div'+(i===D.months.length-1?' class="cur"':'')+'>'+(m.total?n0(m.total):'')+'<i style="height:'+Math.max(m.total?3:0,Math.round(m.total/mx*100))+'px"></i></div>'}).join('')+'</div>'+
      '<div class="chl">'+D.months.map(function(m){return '<span>'+my(m.m)+'</span>'}).join('')+'</div>'+
      (D.notes||[]).map(function(n){return '<div class="note"><b>ข้อสังเกต</b> · '+e(n.name)+' ส่งข้อความเกินแพ็กเกจติดต่อกัน '+n.months+' เดือน ('+n.seq.map(n0).join(' → ')+' ข้อความ) · ค่าข้อความเพิ่มเดือนนี้ '+b2(n.msg)+' บาท</div>'}).join('')+
      (D.missing||[]).map(function(m){return '<div class="note">'+e(m)+' ยังไม่มีบิลรอบนี้</div>'}).join('')+
      '<div class="ft"><span>Push Media Center · ระบบ HR · เอกสารสรุปภายใน ไม่ใช่ใบกำกับภาษี</span><span>หน้า 1 / 1</span></div></div>';
    return h}
  function load(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=function(){no(new Error('โหลดตัวสร้างไฟล์ไม่ได้ ตรวจสอบอินเทอร์เน็ต'))};document.head.appendChild(s)})}
  /* PDF A4 · หน้าแรกพอดี 1 หน้าในรอบปกติ (รายการเยอะ = หลายหน้า ตัดตามความสูง A4) */
  function pdf(D,base){var lib=window.html2canvas&&window.jspdf?Promise.resolve():LIB.reduce(function(p,u){return p.then(function(){return load(u)})},Promise.resolve());
    return lib.then(function(){var box=document.createElement('div');box.style.cssText='position:fixed;left:-12000px;top:0;z-index:-1';box.innerHTML=html(D,base);document.body.appendChild(box);
      return (document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){return window.html2canvas(box.firstChild,{scale:2,backgroundColor:'#fff',useCORS:true})}).then(function(cv){box.remove();
        var doc=new window.jspdf.jsPDF({orientation:'p',unit:'mm',format:'a4',compress:true}),pw=210,ph=cv.height*pw/cv.width,pages=Math.max(1,Math.ceil(ph/297-0.02));
        for(var i=0;i<pages;i++){if(i)doc.addPage();doc.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,-297*i,pw,ph)}
        return doc.output('blob')},function(x){box.remove();throw x})})}
  function xlib(base){if(window.XLSXS)return Promise.resolve(window.XLSXS);var prev=window.XLSX;return load((base||'')+'xlsx-style.min.js').then(function(){window.XLSXS=window.XLSX;if(prev)window.XLSX=prev;return window.XLSXS})}
  /* Excel 3 แผ่น: สรุป · รายการตัดบัตร · 12 เดือน */
  function xlsx(D,base){return xlib(base).then(function(X){var wb=X.utils.book_new(),H={font:{bold:true},fill:{fgColor:{rgb:'F4F4F5'}}},M='#,##0.00';
    var sh=function(rows,w,money){var ws=X.utils.aoa_to_sheet(rows);ws['!cols']=w.map(function(x){return {wch:x}});Object.keys(ws).forEach(function(k){if(k[0]==='!')return;var c=X.utils.decode_cell(k);if(c.r===0||(rows[c.r]&&rows[c.r].__h))ws[k].s=H;if(money.indexOf(c.c)>=0&&typeof ws[k].v==='number')ws[k].z=M});return ws};
    var A=D.accs.filter(function(a){return a.n||a.prevN}),r1=[['บัญชี LINE OA','ID','ค่าแพ็กเกจ','ข้อความเพิ่ม','จำนวนข้อความ','อื่น ๆ','VAT','รวมทั้งสิ้น','รอบก่อน ('+my(D.prevCycle,1)+')']];
    A.forEach(function(a){r1.push([a.name,a.id,a.plan,a.msg,a.qty||0,a.other,a.vat,a.total,a.prev||0])});var t=['รวม','',D.total.plan,D.total.msg,D.total.qty||0,D.total.other,D.total.vat,D.total.total,(D.prev||{}).total||0];t.__h=1;r1.push(t);
    X.utils.book_append_sheet(wb,sh(r1,[24,12,14,14,14,12,12,14,18],[2,3,5,6,7,8]),'สรุป '+my(D.cycle));
    var r2=[['วันตัดบัตร','บัญชี','ID','ประเภท','เดือนที่ใช้','จำนวน','ก่อน VAT','VAT','รวม VAT','หัก ณ ที่จ่าย','สถานะ','เลขรายการ','เลขใบกำกับภาษี','ช่วงใช้งาน']];
    D.tx.forEach(function(x){r2.push([x.date,x.acc,x.id,x.type,x.used,x.qty==null?'':x.qty,x.pre,x.vat,x.total,x.wht||0,x.status||'',x.txid,x.invoice||'',x.period||''])});
    X.utils.book_append_sheet(wb,sh(r2,[12,22,12,18,10,10,12,10,12,12,10,24,18,24],[6,7,8,9]),'รายการตัดบัตร');
    var r3=[['รอบบิล'].concat(D.accNames).concat(['รวม (รวม VAT)','จำนวนรายการ'])];D.months.forEach(function(m){r3.push([m.m].concat(m.acc).concat([m.total,m.n]))});
    X.utils.book_append_sheet(wb,sh(r3,[10].concat(D.accNames.map(function(){return 20})).concat([16,12]),D.accNames.map(function(_,i){return i+1}).concat([D.accNames.length+1])),'12 เดือน');
    var out=X.write(wb,{bookType:'xlsx',type:'array'});return new Blob([out],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})})}
  function save(blob,fn){var u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u)},4000)}
  return {html:html,pdf:pdf,xlsx:xlsx,save:save,name:name,my:my,dt:dt,b2:b2,n0:n0,rng:rng,chg:chg,css:css}
})();
