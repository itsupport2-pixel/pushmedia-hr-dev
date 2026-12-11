/* รายงาน › การลารายสัปดาห์ + การส่งสรุปการลาเข้ากลุ่ม LINE (8 ธ.ค. 2569 ผู้ใช้เลือก · หลังบ้าน LeaveGroup.js)
 * เลือกสัปดาห์ ‹ › · กรองแผนก / ประเภทลา / รวมรออนุมัติ · ส่งออก Excel (CSV) · กฎการส่ง: วัน เวลา ช่วง แผนก ประเภท รออนุมัติ ไม่มีใครลา กลุ่มปลายทาง · ตัวอย่างการ์ด · ส่งตอนนี้ */
var LW_KIND={week:'สรุปการลารายสัปดาห์',day:'วันนี้ใครลา',close:'ปิดยอดสัปดาห์'},LW_DOW=['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'];
function lwS(){return A.lw||(A.lw={mon:'',dep:'',type:'',wait:true,by:'dept',d:null,busy:0})}
function lwAdd(s,k){var d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+k);return d.toISOString().slice(0,10)}
function lwLoad(){var S=lwS();S.busy=1;return aCall('lgReport',{mon:S.mon,depts:S.dep?[S.dep]:[],types:S.type?[S.type]:[],wait:S.wait}).then(function(d){S.d=d;S.mon=d.mon;S.busy=0;if(A.view==='rep'&&A.rpTab==='lw'||A.view==='lv'&&A.lvTab==='lw'||A.view==='set')render()}).catch(function(e){S.busy=0;S.err=e.message;if(A.view==='rep'&&A.rpTab==='lw')render()})}
function lwRuleTxt(r,d){var g=(r.groups||[]).map(function(id){var x=(d.groups||[]).filter(function(y){return y.id===id})[0];return x?(x.name||'กลุ่มไม่มีชื่อ'):'กลุ่มที่บอทไม่อยู่แล้ว'});
  var dn=function(ids,L){return ids&&ids.length?ids.map(function(id){var x=(L||[]).filter(function(y){return y.id===id})[0];return x?x.name:'?'}).join(', '):''};
  return [r.days.map(function(x){return LW_DOW[x]}).join(' ')+' '+r.time,r.kind==='week'?(r.range==='next'?'สัปดาห์หน้า':'สัปดาห์นี้'):r.kind==='close'?'จันทร์ถึงวันที่ส่ง':'เฉพาะวันนั้น',dn(r.depts,d.depts)||'ทุกแผนก',dn(r.types,d.types)||'ทุกประเภท',r.wait?'รวมรออนุมัติ':'เฉพาะอนุมัติแล้ว',r.empty?'ไม่มีใครลาก็ส่ง':'ไม่มีใครลาไม่ส่ง',r.layout==='day'?'แยกตามวัน':'แยกตามแผนก',r.note?'แสดงหมายเหตุ':'ไม่แสดงหมายเหตุ'].join(' · ')+'<br><span class="'+(g.length?'':'b-warn badge')+'">'+(g.length?'ส่งเข้า: '+esc(g.join(', ')):'ยังไม่ได้เลือกกลุ่ม LINE')+'</span>'}
function vLw(){var S=lwS(),d=S.d;if(!d){if(!S.busy)lwLoad();return hostTabs('lw')+'<section class="card"><div class="cb">'+SK('g','กำลังโหลด…')+'</div></section>'}
  var by={},days=[];for(var i=0;i<7;i++){var ds=lwAdd(d.mon,i);days.push(ds);by[ds]=[]}d.rows.forEach(function(r){(by[r.date]=by[r.date]||[]).push(r)});
  var opt=function(L,v,all){return '<option value="">'+all+'</option>'+L.map(function(x){return '<option value="'+esc(x.id)+'"'+(x.id===v?' selected':'')+'>'+esc(x.name)+'</option>'}).join('')};
  var nOk=0,dep={};d.rows.forEach(function(r){if(!r.wait)nOk+=(r.part==='เต็มวัน'?1:0.5);dep[r.deptId||r.dept]=1});var nW=(d.days!=null?d.days:d.rows.length)-nOk;
  /* 8 ธ.ค. 2569 ผู้ใช้: หน้ารายงานแสดงเฉพาะรายงาน (การส่งเข้ากลุ่มย้ายไป ตั้งค่า › Notification) · ไอคอน · รูปพนักงาน */
  var prev=ic('chevR').replace('<svg','<svg style="transform:scaleX(-1)"');
  var head='<div class="lw-hd"><div class="lw-nav"><button class="btn sm ib" data-lwwk="-7" aria-label="สัปดาห์ก่อน">'+prev+'</button><div class="lw-wk"><small>สัปดาห์</small><b>'+thd(d.mon)+' – '+thd(d.sun)+'</b></div><button class="btn sm ib" data-lwwk="7" aria-label="สัปดาห์ถัดไป">'+ic('chevR')+'</button>'+(d.mon!==lwMon(d.today)?'<button class="btn sm" data-lwwk="0">สัปดาห์นี้</button>':'')+'</div><span class="sp"></span>'+exBtn('xls','lw-xls','ส่งออก Excel')+'</div>';
  var kpi=function(t,k,l,v,sub){return '<div class="kpi '+t+'"><div class="kh"><i>'+ic(k)+'</i><span class="l">'+l+'</span></div><div class="v">'+v+'</div><div class="d faint">'+sub+'</div></div>'};
  var kp='<div class="grid g4 lw-kp">'+kpi('t-info','emp','คนลา',d.people,'จาก '+Object.keys(dep).length+' แผนก')+kpi('','cal','วัน-คน',(d.days!=null?d.days:d.rows.length),'ครึ่งวันนับ 0.5')+kpi('t-ok','check','อนุมัติแล้ว',nOk,'วัน-คน')+kpi('t-warn','clock','รออนุมัติ',nW,'วัน-คน')+'</div>';
  var tb='<div class="lw-tools"><label class="lw-sel">'+ic('org')+'<select id="lw-dep" aria-label="แผนก">'+opt(d.depts,S.dep,'ทุกแผนก')+'</select></label><label class="lw-sel">'+ic('leave')+'<select id="lw-type" aria-label="ประเภทลา">'+opt(d.types,S.type,'ทุกประเภท')+'</select></label>'+
    '<div class="lw-by" role="group" aria-label="แยกตาม"><button type="button" data-lwby="dept" aria-pressed="'+(S.by!=='day')+'">'+ic('org')+'แยกตามแผนก</button><button type="button" data-lwby="day" aria-pressed="'+(S.by==='day')+'">'+ic('cal')+'แยกตามวัน</button></div>'+
    '<label class="lw-chk"><input type="checkbox" id="lw-wait"'+(S.wait?' checked':'')+'><span>รวมรออนุมัติ</span></label></div>';
  var st=function(r){return r.wait?'<span class="badge b-warn">รออนุมัติ</span>':'<span class="badge b-ok">อนุมัติแล้ว</span>'},
    nm=function(r){var e={id:r.id,first_name:r.name.split(' ')[0],last_name:r.name.split(' ')[1]||''};return '<div class="lw-p">'+av(e,32)+'<div><b>'+esc(r.name)+'</b>'+(r.nick?'<small class="faint">'+esc(r.nick)+'</small>':'')+'</div></div>'},
    tp=function(r){return '<span class="lw-ty">'+esc(r.type)+'</span>'},
    rs=function(r){return '<td class="lw-rs">'+(r.reason?esc(r.reason):'<span class="faint">—</span>')+'</td>'},dl=function(ds){return LW_DOW[new Date(ds+'T12:00:00').getDay()]+' '+thd(ds)};
  var tbl;
  if(S.by==='day')tbl='<div class="tw"><table class="lw-t"><thead><tr><th>พนักงาน</th><th>แผนก</th><th>ประเภท</th><th>ช่วง</th><th>สถานะ</th><th>หมายเหตุ</th><th>ยื่นเมื่อ</th></tr></thead><tbody>'+days.map(function(ds){var L=by[ds],hol=d.holidays[ds];
      return '<tr class="lw-dh'+(ds===d.today?' td':'')+'"><td colspan="7"><b>'+dl(ds)+'</b>'+(ds===d.today?' <span class="badge b-info">วันนี้</span>':'')+(hol?' <span class="badge b-mute">'+esc(hol)+'</span>':'')+'<span class="faint"> · '+(L.length?L.length+' คน':'ไม่มีใครลา')+'</span></td></tr>'+
        L.map(function(r){return '<tr><td>'+nm(r)+'</td><td>'+esc(r.dept||'—')+'</td><td>'+tp(r)+'</td><td>'+esc(r.part)+'</td><td>'+st(r)+'</td>'+rs(r)+'<td class="faint">'+(r.created?thd(r.created):'—')+'</td></tr>'}).join('')}).join('')+'</tbody></table></div>';
  else{var G={},go=[];d.rows.forEach(function(r){var k=r.dept||'—';if(!G[k]){G[k]={rows:[],P:{},n:0};go.push(k)}G[k].rows.push(r);G[k].P[r.id]=1;G[k].n+=(r.part==='เต็มวัน'?1:0.5)});go.sort(function(a,b){return Object.keys(G[b].P).length-Object.keys(G[a].P).length||(a<b?-1:1)});
    tbl='<div class="tw"><table class="lw-t"><thead><tr><th>พนักงาน</th><th>วันที่ลา</th><th>ประเภท</th><th>ช่วง</th><th>สถานะ</th><th>หมายเหตุ</th><th>ยื่นเมื่อ</th></tr></thead><tbody>'+(go.length?go.map(function(k){var g=G[k];
      return '<tr class="lw-dh"><td colspan="7"><b>'+esc(k)+'</b><span class="faint"> · '+Object.keys(g.P).length+' คน · '+g.n+' วัน-คน</span></td></tr>'+
        g.rows.slice().sort(function(a,b){return a.name<b.name?-1:a.name>b.name?1:a.date<b.date?-1:1}).map(function(r,ix,arr){var same=ix&&arr[ix-1].id===r.id;return '<tr'+(same?' class="lw-cont"':'')+'><td>'+(same?'':nm(r))+'</td><td>'+dl(r.date)+(d.holidays[r.date]?' <span class="badge b-mute">หยุด</span>':'')+'</td><td>'+tp(r)+'</td><td>'+esc(r.part)+'</td><td>'+st(r)+'</td>'+rs(r)+'<td class="faint">'+(r.created?thd(r.created):'—')+'</td></tr>'}).join('')}).join(''):'<tr><td colspan="7" class="lw-empty">สัปดาห์นี้ไม่มีใครลา</td></tr>')+'</tbody></table></div>'}
  return hostTabs('lw')+'<section class="card lw-card"><div class="cb">'+head+kp+tb+tbl+'</div></section>'}
/* ตั้งค่า › Notification › ท้ายหน้า Workflow: ส่งสรุปการลาเข้ากลุ่ม LINE (8 ธ.ค. 2569 ผู้ใช้ย้ายจากหน้ารายงาน) */
function lwRulesView(){var S=lwS(),d=S.d;if(!d){if(!S.busy)lwLoad();return '<section class="card" style="margin-top:14px"><div class="cb">'+SK('g','กำลังโหลด…')+'</div></section>'}
  var rules=(d.rules||[]).map(function(r){return '<div class="lw-r'+(r.on?'':' off')+'"><button class="sw'+(r.on?' on':'')+'" data-lwon="'+esc(r.id)+'" role="switch" aria-checked="'+!!r.on+'" aria-label="เปิด/ปิด '+esc(r.name)+'" style="border:0;cursor:pointer"></button><div class="lw-rb"><b>'+esc(r.name)+'</b> <span class="badge b-mute">'+LW_KIND[r.kind]+'</span><div class="faint lw-rt">'+lwRuleTxt(r,d)+'</div></div>'+
      '<div class="lw-ra"><button class="btn sm" data-lwpv="'+esc(r.id)+'">ตัวอย่างการ์ด</button><button class="btn sm" data-lwsend="'+esc(r.id)+'">ส่งตอนนี้</button><button class="btn sm" data-lwed="'+esc(r.id)+'">แก้ไข</button></div></div>'}).join('');
  return '<section class="card" id="lw-rules" style="margin-top:14px"><div class="ch"><h3>ส่งสรุปการลาเข้ากลุ่ม LINE</h3><span class="faint" style="font-size:12px;margin-left:8px">ดูรายงานเต็มที่ รายงาน › การลารายสัปดาห์</span><span class="sp"></span><button class="btn sm pri" id="lw-add">+ เพิ่มการส่ง</button></div><div class="cb"><p class="faint" style="margin:0 0 10px;font-size:13px">ส่งอัตโนมัติตามวันและเวลาที่ตั้ง · ส่งแล้ววันละครั้งต่อรายการ · ตัวอย่างการ์ดใช้ข้อมูลของวันนี้</p>'+(rules||'<div class="faint">ยังไม่มีการส่ง</div>')+'</div></section>'}
function lwRulesBind(){var S=lwS();if(!S.d)return;if($('#lw-add'))$('#lw-add').onclick=function(){lwEdit('')};
  var R=function(id){return S.d.rules.filter(function(x){return x.id===id})[0]};
  $$('[data-lwon]').forEach(function(b){b.onclick=function(){var r=R(b.dataset.lwon);if(!r)return;if(!r.on&&!r.groups.length)return toast('เลือกกลุ่ม LINE ก่อนเปิด (กด แก้ไข)',1);var L=S.d.rules.map(function(x){return x===r?Object.assign({},x,{on:!x.on}):x});lwSave(L,r.on?'ปิดการส่งแล้ว':'เปิดการส่งแล้ว').catch(function(e){toast(e.message,1)})}});
  $$('[data-lwpv]').forEach(function(b){b.onclick=function(){var r=R(b.dataset.lwpv);if(r)lwPreview(r)}});
  $$('[data-lwed]').forEach(function(b){b.onclick=function(){lwEdit(b.dataset.lwed)}});
  $$('[data-lwsend]').forEach(function(b){b.onclick=function(){var r=R(b.dataset.lwsend);if(!r)return;if(!r.groups.length)return toast('ยังไม่ได้เลือกกลุ่ม LINE',1);
    ask({title:'ส่ง "'+r.name+'" เข้ากลุ่มตอนนี้?',desc:'ใช้ข้อมูลของวันนี้ · ส่งเข้า '+r.groups.length+' กลุ่ม'}).then(function(k){if(k!=='yes')return;busy(b,1);aCall('lgSendNow',r.id).then(function(x){busy(b,0);toast(x.skip?x.skip:'ส่งแล้ว '+x.sent+' กลุ่ม'+(x.fail?' · ไม่สำเร็จ '+x.fail:''),!!(x.skip||x.fail))}).catch(function(e){busy(b,0);toast(e.message,1)})})}})}
/* ── Workflow › กล่อง "เริ่มเมื่อ" ของสรุปการลา 3 เรื่อง (8 ธ.ค. 2569 ผู้ใช้: ทำเป็น Workflow แบบสรุปประจำเดือน) · ค่าเก็บใน cfg ของกล่องเริ่มเมื่อ · ผู้รับ/ช่องทางอยู่ในกล่องส่งแจ้งเตือน ── */
var LGW_T={leave_week:'week',leave_today:'day',leave_close:'close'};
function wfnLgLoad(){if(A.lgOpt||A.lgOptBusy)return;A.lgOptBusy=1;aCall('lgReport',{}).then(function(d){A.lgOpt={depts:d.depts||[],types:d.types||[]};A.lgOptBusy=0;if(typeof WE!=='undefined'&&WE&&WE.sel&&$('#wfe-i'))wfInsp()}).catch(function(e){A.lgOptBusy=0;toast(e.message,1)})}
function lgwRoundL(r){var d=(r.days||[]).map(Number),wk=[1,2,3,4,5];return (d.length===5&&wk.every(function(x){return d.indexOf(x)>=0})?'จ.–ศ.':[1,2,3,4,5,6,0].filter(function(x){return d.indexOf(x)>=0}).map(function(x){return LW_DOW[x]}).join(' '))+' '+(r.time||'08:00')+(r.range==='next'?' · สัปดาห์หน้า':'')}
function wfnLgTrig(c){var o=A.lgOpt;if(!o){wfnLgLoad();return SK('g','กำลังโหลดแผนกและประเภทลา…')}
  var k=LGW_T[c.event],has=function(L,v){return (L||[]).map(String).indexOf(String(v))>=0};
  if(!(c.rounds||[]).length)c.rounds=[{days:c.days&&c.days.length?c.days:(k==='week'?[1]:k==='close'?[5]:[1,2,3,4,5]),time:c.time||(k==='close'?'17:00':'08:00'),range:c.range||'this'}];
  var cb=function(name,L,sel,ri){return '<div class="lw-cbs">'+L.map(function(x){return '<label><input type="checkbox" data-lgf="'+name+'"'+(ri!=null?' data-ri="'+ri+'"':'')+' value="'+esc(String(x.id))+'"'+(has(sel,x.id)?' checked':'')+'> '+esc(x.name)+'</label>'}).join('')+'</div>'};
  var chk=function(id,on,l){return '<label class="lw-chk"><input type="checkbox" data-lgb="'+id+'"'+(on?' checked':'')+'><span>'+l+'</span></label>'};
  var dows=[1,2,3,4,5,6,0].map(function(x){return {id:x,name:LW_DOW[x]}});
  /* 8 ธ.ค. 2569 ผู้ใช้: แต่ละรอบ = ทางของตัวเองในกล่องเริ่มเมื่อ (จ. 08:00 → กล่องหนึ่ง · ศ. 08:00 → อีกกล่อง) */
  var rounds='<div class="lgw-rs">'+c.rounds.map(function(r,i){return '<div class="lgw-r"><div class="lgw-rh"><b>รอบที่ '+(i+1)+'</b><span class="faint">'+esc(lgwRoundL(r))+'</span><span class="sp"></span>'+(c.rounds.length>1?'<button type="button" class="lnk bad" data-lgrdel="'+i+'">ลบรอบ</button>':'')+'</div>'+
      cb('days',dows,(r.days||[]).map(String),i)+'<div class="lgw-rt"><label class="f"><span>เวลา</span><input type="time" data-lgrv="time" data-ri="'+i+'" value="'+esc(r.time||'08:00')+'"></label>'+
      (k==='week'?'<label class="f"><span>ช่วงที่สรุป</span><select data-lgrv="range" data-ri="'+i+'"><option value="this"'+(r.range!=='next'?' selected':'')+'>สัปดาห์นี้</option><option value="next"'+(r.range==='next'?' selected':'')+'>สัปดาห์หน้า</option></select></label>':'')+'</div></div>'}).join('')+
    (c.rounds.length<7?'<button type="button" class="btn sm" id="lgw-radd">+ เพิ่มรอบ</button>':'')+'</div>';
  var wait=c.wait!==false,empty=c.empty===true,note=c.note!==false,acc=c.acc!==false;
  return '<div class="lgw-t"><div class="f"><span>รอบที่ส่ง <small class="faint">(1 รอบ = 1 ทางออก · ต่อกล่องส่งแจ้งเตือนของรอบนั้น)</small></span>'+rounds+'</div>'+
    '<div class="f"><span>แผนกที่รวม <small class="faint">(ไม่เลือก = ทุกแผนก · ใช้ทุกรอบ)</small></span>'+cb('depts',o.depts,c.depts||[])+'</div>'+
    '<div class="f"><span>ประเภทลาที่รวม <small class="faint">(ไม่เลือก = ทุกประเภท)</small></span>'+cb('types',o.types,c.types||[])+'</div>'+
    '<label class="f"><span>จัดรายชื่อในการ์ด</span><select data-lgv="layout"><option value="dept"'+(c.layout!=='day'?' selected':'')+'>แยกตามแผนก (1 แถวต่อคน)</option><option value="day"'+(c.layout==='day'?' selected':'')+'>แยกตามวัน</option></select></label>'+
    chk('wait',wait,'รวมรายการรออนุมัติ (มีป้าย รออนุมัติ)')+chk('note',note,'แสดงหมายเหตุที่พนักงานเขียนในใบลา')+chk('acc',acc,'แสดงลาสะสมปีนี้ใต้วันที่ (แยกประเภท + รวม · ทุกคนในกลุ่มเห็น)')+chk('empty',empty,'ไม่มีใครลาก็ส่งการ์ด "ไม่มีใครลา"')+
    '<div class="faint" style="font-size:12px">ส่งวันละครั้งต่อรอบเมื่อถึงเวลา · '+(k==='day'?'วันหยุดบริษัทไม่ส่ง · ':'')+'ผู้รับและช่องทาง (กลุ่ม LINE / รายคน / อีเมล) ตั้งที่กล่อง "ส่งแจ้งเตือน" ของแต่ละรอบ</div>'+
    '<div class="f"><span>ตัวอย่างการ์ด <small class="faint">(รอบที่ 1 · ข้อมูลของวันนี้)</small></span><div id="lgw-pv">'+SK('g','กำลังสร้างตัวอย่าง…')+'</div></div></div>'}
function wfnLgPv(c){clearTimeout(A.lgPvT);A.lgPvT=setTimeout(function(){if(!$('#lgw-pv'))return;aCall('lgPreview',Object.assign({},c,(c.rounds||[])[0]||{},{kind:LGW_T[c.event]})).then(function(m){var b=$('#lgw-pv');if(b)b.innerHTML=lwCardHtml(m)+(m.rows?'':'<div class="faint" style="font-size:12px;margin-top:6px">วันนี้ไม่มีใครลาตามเงื่อนไข</div>')}).catch(function(e){var b=$('#lgw-pv');if(b)b.innerHTML='<div class="alert">'+esc(e.message)+'</div>'})},250)}
function wfnLgBind(c){if(!A.lgOpt)return;var t=WE.g.nodes.filter(function(n){return n.type==='trigger'})[0];
  var d=function(redraw){WE.dirty=true;if(redraw)wfDraw();else wfnLgPv(c)};
  /* ทางเดิมที่ยังเป็น out (Workflow ที่บันทึกก่อนแยกรอบ) → รอบที่ 1 */
  if(t)WE.g.edges.forEach(function(e){if(e.from===t.id&&(e.out||'out')==='out'){e.out='r0';WE.dirty=true}});
  $$('#wfe-i [data-lgf]').forEach(function(x){x.onchange=function(){var n=x.dataset.lgf,ri=x.dataset.ri,sel='#wfe-i [data-lgf="'+n+'"]'+(ri!=null?'[data-ri="'+ri+'"]':'');
    var v=$$(sel).filter(function(y){return y.checked}).map(function(y){return n==='days'?+y.value:y.value});
    if(n==='days'){if(!v.length){x.checked=true;return toast('เลือกวันที่ส่งอย่างน้อย 1 วัน',1)}c.rounds[+ri].days=v;return d(1)}c[n]=v;d()}});
  $$('#wfe-i [data-lgrv]').forEach(function(x){x.onchange=function(){c.rounds[+x.dataset.ri][x.dataset.lgrv]=x.value;d(1)}});
  $$('#wfe-i [data-lgv]').forEach(function(x){x.onchange=function(){c[x.dataset.lgv]=x.value;d()}});
  $$('#wfe-i [data-lgb]').forEach(function(x){x.onchange=function(){c[x.dataset.lgb]=x.checked;d()}});
  /* เพิ่มรอบ = ทางใหม่ + กล่องส่งแจ้งเตือนชุดเดียวกับรอบที่ 1 (ผู้รับเดิม) · ลบรอบ = เอาทางนั้นและกล่องที่ต่ออยู่ออก */
  var ra=$('#lgw-radd');if(ra)ra.onclick=function(){var i=c.rounds.length,last=c.rounds[i-1]||{};c.rounds.push({days:[5],time:last.time||'08:00',range:last.range||'this'});
    if(t){var src=WE.g.edges.filter(function(e){return e.from===t.id&&e.out==='r0'}).map(function(e){return WE.g.nodes.filter(function(n){return n.id===e.to})[0]}).filter(Boolean)[0];
      if(src){var id='n'+Date.now().toString(36);WE.g.nodes.push({id:id,type:src.type,x:src.x,y:(+src.y||0)+160*i,cfg:JSON.parse(JSON.stringify(src.cfg||{}))});WE.g.edges.push({id:'e'+id,from:t.id,out:'r'+i,to:id})}}
    WE.g.lay='auto';d(1)};
  $$('#wfe-i [data-lgrdel]').forEach(function(b){b.onclick=function(){var i=+b.dataset.lgrdel;if(!t||c.rounds.length<2)return;
    var gone=WE.g.edges.filter(function(e){return e.from===t.id&&e.out==='r'+i}).map(function(e){return e.to});
    WE.g.edges=WE.g.edges.filter(function(e){return !(e.from===t.id&&e.out==='r'+i)});
    gone.forEach(function(id){var other=WE.g.edges.some(function(e){return e.to===id});if(!other){WE.g.nodes=WE.g.nodes.filter(function(n){return n.id!==id});WE.g.edges=WE.g.edges.filter(function(e){return e.from!==id})}});
    WE.g.edges.forEach(function(e){var m=e.from===t.id&&/^r(\d+)$/.exec(e.out||'');if(m&&+m[1]>i)e.out='r'+(+m[1]-1)});
    c.rounds.splice(i,1);WE.g.lay='auto';d(1)}});
  wfnLgPv(c)}
function lwMon(s){var d=new Date(s+'T12:00:00Z'),w=d.getUTCDay();return lwAdd(s,w===0?-6:1-w)}
function lwSave(L,msg){return aCall('lgRulesSave',L).then(function(r){lwS().d.rules=r.rules;render();if(msg)toast(msg)})}
function lwCardHtml(m){return '<div class="lw-pv"><div class="lw-pvh">Push Media Center</div><div class="lw-pvb"><b class="lw-pvt">'+esc(m.title)+'</b>'+(m.people&&m.range?'<div class="lw-pvd">'+esc(m.range)+'</div><div class="lw-pvk"><span><b>'+m.people+'</b>คนลา</span>'+(m.kind!=='day'?'<span><b>'+(m.dayN!=null?m.dayN:m.rows)+'</b>วัน-คน</span>':'')+(m.waitN?'<span class="w"><b>'+m.waitN+'</b>รออนุมัติ</span>':'')+'</div>':'<div class="faint">'+esc(m.sub)+'</div>')+
    (m.strip?'<div class="lw-pvst">'+m.strip.map(function(x){return '<span class="'+(x.on?'on':'')+'"><small>'+esc(x.d)+'</small><b>'+esc(x.v)+'</b></span>'}).join('')+'</div>':'')+(m.note?'<div class="lw-pvn">'+esc(m.note)+'</div>':'')+
    m.sections.map(function(s){return '<div class="lw-pvs">'+(s.head?'<div class="lw-pvsh"><b>'+esc(s.head)+'</b><span class="faint">'+esc(s.count||'')+'</span></div>':'')+s.rows.map(function(x){return '<div class="lw-pvr"><div><span>'+esc(x.name)+'</span><small class="faint">'+esc(x.sub!=null?x.sub:(x.date?x.date+' · ':'')+(x.dept||'—'))+'</small>'+(x.acc?'<small class="lw-acc">'+lwAccH(x.acc)+'</small>':'')+'</div><div style="text-align:right"><span>'+esc(x.type)+'</span><small class="'+(x.wait?'lw-w':'faint')+'">'+esc(x.r2!=null?x.r2:x.part+(x.wait?' · รออนุมัติ':''))+'</small></div></div>'+(x.note?'<div class="lw-pvnt">หมายเหตุ: '+esc(x.note)+'</div>':'')}).join('')+'</div>'}).join('')+
    (m.changed?'<div class="lw-pvn w">'+esc(m.changed)+'</div>':'')+'</div></div>'}
function lwPreview(rule){drawer('ตัวอย่างการ์ด · '+rule.name,SK('g','กำลังสร้างตัวอย่าง…'));aCall('lgPreview',rule).then(function(m){var b=$('#ov .drw .cb');if(!b)return;
  b.innerHTML=lwCardHtml(m)+'<p class="faint" style="font-size:12.5px">หน้าตาจริงในกลุ่ม LINE ใกล้เคียงแบบนี้ · ข้อมูลของวันนี้'+(m.rows?'':' · ไม่มีใครลา')+'</p>'}).catch(function(e){toast(e.message,1);closeD()})}
function lwEdit(id){var d=lwS().d,L=d.rules.slice(),r=L.filter(function(x){return x.id===id})[0]||{id:'',name:'',on:false,kind:'week',days:[1],time:'08:00',range:'this',depts:[],types:[],wait:true,empty:true,groups:[],layout:'dept',note:false};
  var cb=function(name,L2,sel){return '<div class="lw-cbs">'+L2.map(function(x){return '<label><input type="checkbox" data-lwf="'+name+'" value="'+esc(String(x.id))+'"'+(sel.indexOf(String(x.id))>=0?' checked':'')+'> '+esc(x.name||'กลุ่มไม่มีชื่อ')+'</label>'}).join('')+'</div>'};
  var dows=[1,2,3,4,5,6,0].map(function(x){return {id:x,name:LW_DOW[x]}});
  drawer(r.id?'แก้ไขการส่ง':'เพิ่มการส่ง','<div class="dfg lw-f"><label class="f"><span>ชื่อ</span><input id="lw-n" maxlength="60" value="'+esc(r.name)+'" placeholder="เช่น สรุปการลาทีม LED"></label>'+
    '<label class="f"><span>แบบ</span><select id="lw-k">'+Object.keys(LW_KIND).map(function(k){return '<option value="'+k+'"'+(r.kind===k?' selected':'')+'>'+LW_KIND[k]+'</option>'}).join('')+'</select></label>'+
    '<div class="f"><span>วันที่ส่ง</span>'+cb('days',dows,r.days.map(String))+'</div><label class="f"><span>เวลา</span><input id="lw-t" type="time" value="'+esc(r.time)+'"></label>'+
    '<label class="f" id="lw-rgw"><span>ช่วงที่สรุป (แบบรายสัปดาห์)</span><select id="lw-rg"><option value="this"'+(r.range!=='next'?' selected':'')+'>สัปดาห์นี้</option><option value="next"'+(r.range==='next'?' selected':'')+'>สัปดาห์หน้า</option></select></label>'+
    '<div class="f"><span>แผนกที่รวม <small class="faint">(ไม่เลือก = ทุกแผนก)</small></span>'+cb('depts',d.depts,r.depts)+'</div>'+
    '<div class="f"><span>ประเภทลาที่รวม <small class="faint">(ไม่เลือก = ทุกประเภท)</small></span>'+cb('types',d.types,r.types)+'</div>'+
    '<label class="f"><span>จัดรายชื่อในการ์ด</span><select id="lw-lay"><option value="dept"'+(r.layout!=='day'?' selected':'')+'>แยกตามแผนก (1 แถวต่อคน · รวมวันที่ลา)</option><option value="day"'+(r.layout==='day'?' selected':'')+'>แยกตามวัน (แบบเดิม)</option></select></label>'+
    '<label class="lw-chk"><input type="checkbox" id="lw-nt"'+(r.note?' checked':'')+'> แสดงหมายเหตุที่พนักงานเขียนในใบลา</label><div class="faint lw-hint">ทุกคนในกลุ่ม LINE จะเห็นหมายเหตุ · เปิดเฉพาะกลุ่มที่เหมาะสม</div>'+
    '<label class="lw-chk"><input type="checkbox" id="lw-w"'+(r.wait?' checked':'')+'> รวมรายการรออนุมัติ (มีป้าย รออนุมัติ)</label><label class="lw-chk"><input type="checkbox" id="lw-e"'+(r.empty?' checked':'')+'> ไม่มีใครลาก็ส่งการ์ด "ไม่มีใครลา"</label>'+
    '<div class="f"><span>ส่งเข้ากลุ่ม LINE</span>'+(d.groups.length?cb('groups',d.groups,r.groups):'<div class="faint">ยังไม่มีกลุ่มที่บอทอยู่ · เชิญบอทเข้ากลุ่มก่อน (ตั้งค่า › กลุ่ม LINE)</div>')+'</div></div>',
    (r.id?'<button class="btn bad" id="lw-del">ลบ</button>':'')+'<span class="sp"></span><button class="btn pri" id="lw-ok">บันทึก</button>');
  var sync=function(){$('#lw-rgw').style.display=$('#lw-k').value==='week'?'':'none'};$('#lw-k').onchange=sync;sync();
  $('#lw-ok').onclick=function(){var b=this,v=function(n){return $$('#ov [data-lwf="'+n+'"]').filter(function(x){return x.checked}).map(function(x){return x.value})};
    var nr={id:r.id||'',name:$('#lw-n').value.trim()||LW_KIND[$('#lw-k').value],on:r.id?r.on:true,kind:$('#lw-k').value,days:v('days').map(Number),time:$('#lw-t').value||'08:00',range:$('#lw-rg').value,depts:v('depts'),types:v('types'),wait:$('#lw-w').checked,empty:$('#lw-e').checked,groups:v('groups'),layout:$('#lw-lay').value,note:$('#lw-nt').checked};
    if(!nr.days.length)return toast('เลือกวันที่ส่งอย่างน้อย 1 วัน',1);
    var i=L.indexOf(r);if(i>=0)L[i]=nr;else L.push(nr);busy(b,1);lwSave(L,'บันทึกแล้ว').then(closeD).catch(function(e){busy(b,0);toast(e.message,1)})};
  if($('#lw-del'))$('#lw-del').onclick=function(){ask({title:'ลบการส่งนี้?',desc:esc(r.name)+' · ลบแล้วจะไม่ส่งเข้ากลุ่มอีก',kind:'bad',buttons:[{k:'no',label:'ยกเลิก'},{k:'yes',label:'ลบ',cls:'bad'}]}).then(function(k){if(k!=='yes')return;lwSave(L.filter(function(x){return x!==r}),'ลบแล้ว').then(closeD).catch(function(e){toast(e.message,1)})})}}
function lwXls(){var d=lwS().d;if(!d)return;var q=function(v){v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v},out=[['วันที่','พนักงาน','ชื่อเล่น','แผนก','ประเภท','ช่วง','สถานะ','หมายเหตุ','ยื่นเมื่อ']];
  d.rows.forEach(function(r){out.push([r.date,r.name,r.nick,r.dept,r.type,r.part,r.wait?'รออนุมัติ':'อนุมัติแล้ว',r.reason||'',r.created])});
  var blob=new Blob(['﻿'+out.map(function(r){return r.map(q).join(',')}).join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='การลา_'+d.mon+'_'+d.sun+'.csv';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
function bLw(){var S=lwS();if(!S.d)return;var re=function(){S.d=null;render();lwLoad()};
  $$('[data-lwwk]').forEach(function(b){b.onclick=function(){var k=+b.dataset.lwwk;S.mon=k?lwAdd(S.d.mon,k):lwMon(S.d.today);re()}});
  if($('#lw-dep'))$('#lw-dep').onchange=function(){S.dep=this.value;re()};if($('#lw-type'))$('#lw-type').onchange=function(){S.type=this.value;re()};if($('#lw-wait'))$('#lw-wait').onchange=function(){S.wait=this.checked;re()};
  $$('[data-lwby]').forEach(function(b){b.onclick=function(){if(S.by===b.dataset.lwby)return;S.by=b.dataset.lwby;render()}});if($('#lw-xls'))$('#lw-xls').onclick=lwXls;
  /* 9 ธ.ค. 2569 ผู้ใช้: กดเข้าแท็บแล้วไม่มีเอฟเฟ็กต์เหมือนภาพรวมผู้บริหาร · สาเหตุ: แท็บอื่นเรียก pgFx หลังวาดข้อมูล (drawXd ฯลฯ) แต่แท็บนี้ไม่เรียก · เล่นเมื่อกดเข้าแท็บเท่านั้น (เปลี่ยนตัวกรองไม่เล่น) */
  if(window.pgFx)setTimeout(pgFx,0)}
/* ลาสะสมในตัวอย่าง: หัวเทา + รวม N วัน ตัวหนา (11 ธ.ค. 2569 · ตรงกับการ์ด LINE) */
function lwAccH(t){var m=/^ลาสะสมปีนี้: (.*?)( · )?(รวม .*)?$/.exec(String(t||''));if(!m)return esc(t);return '<i>ลาสะสมปีนี้</i>  '+esc(m[1]||'')+(m[3]?' · <b>'+esc(m[3])+'</b>':'');}
