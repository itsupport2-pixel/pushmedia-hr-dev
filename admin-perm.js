/* ตั้งค่า › บทบาทและสิทธิ์ · แผงสิทธิ์รวม (27 พ.ย. 2569 · Figma หน้า 71 จอ 1B · ผู้ใช้: "ทำแบบนี้ได้เลย ห้ามกระทบการใช้งาน")
 * อ่าน: permOverview (security/Access.js · อ่านอย่างเดียว) · ไม่เปลี่ยนกติกาเดิม
 * แท็บ ตามบทบาท: เช็กลิสต์ ดู + แก้ · ช่องที่มาจากตารางบทบาท (access_scopes) กดได้ → บันทึกด้วย saveAccessMatrix เดิม (ทั้งตาราง · ค่าขอบเขตเดิมคงไว้ถ้าไม่ได้กด)
 *   ติ๊กใหม่ = ขอบเขตตามบทบาท (พนักงาน ตัวเอง · หัวหน้าทีม ทีม · หัวหน้าแผนก แผนก · ผู้บริหาร ทั้งหมด) · ค่าที่ต่างจากนี้แสดงป้ายขอบเขตให้เปลี่ยนได้
 *   ช่องอื่นเป็นกติกาในโค้ด แสดงอย่างเดียว (ล็อก) · ช่องตามรายชื่อ กดแล้วไปแท็บ ตามเมนู
 * แท็บ ตามเมนู: รายชื่อพิเศษ 8 รายการ · บันทึกด้วยฟังก์ชันเดิมของแต่ละเมนู (เซิร์ฟเวอร์ตรวจสิทธิ์เดิม)
 * คลาสใหม่ขึ้นต้น prm- · ฟังก์ชันขึ้นต้น prm */
var PRM_R=[['employee','พนักงาน','ข้อมูลตัวเอง','#64748B'],['lead','หัวหน้าทีม','คนในทีม','#0EA5E9'],['manager','หัวหน้าแผนก','ทุกทีมในแผนก','#6366F1'],['exec','ผู้บริหาร','ทั้งบริษัท · ปรับได้','#A855F7'],['hr','HR','ทั้งบริษัท · ปรับได้','#EC4899'],['admin','ผู้ดูแลระบบ','ทั้งบริษัท','#141414']];
var PRM_OPT={org:['team','dept','all'],emp:['self','team','dept','all'],att:['none','self','team','dept','all'],leave:['none','self','team','dept','all'],approve:['none','team','dept','all'],edit:['none','self','team','dept','all'],sched:['none','team','dept','all'],asset:['none','self','team','dept','all']};
var PRM_SC={none:'—',self:'ตัวเอง',team:'ทีม',dept:'แผนก',all:'ทั้งหมด'};
var PRM_DEF={employee:'self',lead:'team',manager:'dept',exec:'all'};
/* รายชื่อพิเศษ · who = ได้เสมอโดยไม่ต้องอยู่ในรายชื่อ · ed = ใครแก้ได้ (เซิร์ฟเวอร์ตรวจซ้ำ) · by = เก็บเป็นรหัสพนักงาน (c) หรือรหัสภายใน (i) */
var PRM_L={sim:{n:'SIM Monitor',ic:'dtac',d:'เห็นเมนู SIM Monitor · เป็นผู้รับผิดชอบ SIM เปิดใช้งานคำขอเบิก SIM',who:'ผู้ดูแลระบบเสมอ',ed:'admin',by:'c',src:'SIM Monitor › ซิงก์ข้อมูล'},
  sv:{n:'เคสแชทบอท',ic:'codex',d:'เห็นเมนูเคสแชทบอท · ลงตารางงานจากเคส',who:'ผู้ดูแลระบบเสมอ',ed:'hr',by:'c',src:'ตั้งค่า › ตารางงาน › เคสแชทบอท'},
  svrep:{n:'รายงาน Service',ic:'usage',d:'ดูรายงาน Service แบบผู้บริหาร',who:'ผู้ดูแลระบบเสมอ',ed:'hr',by:'c',src:'ตั้งค่า › ตารางงาน › เคสแชทบอท'},
  lm:{n:'ส่งประกาศ',ic:'mega',d:'ส่ง LINE ถึงพนักงาน แผนก และกลุ่ม · ดูประวัติการส่ง',who:'ผู้ดูแลระบบเสมอ',ed:'admin',by:'i',src:'ส่งประกาศ › ผู้มีสิทธิ์',max:30},
  pay:{n:'เงินเดือน',ic:'wallet',d:'งวดเงินเดือน สลิป PEAK · ข้อมูลอ่อนไหว',who:'บัญชีผู้ดูแลระบบ (รหัสผ่าน) เสมอ · บทบาท HR ผู้บริหาร ผู้ดูแลระบบ ไม่ได้อัตโนมัติ',ed:'admin',by:'i',src:'ตั้งค่า › บทบาทและสิทธิ์ › เงินเดือน',max:30},
  map:{n:'แผนที่การลงเวลา',ic:'rep',d:'เห็นแผนที่ลงเวลาทั้งบริษัท',who:'ผู้ดูแลระบบ และผู้บริหารเสมอ',ed:'admin',by:'i',src:'ลงเวลา › แผนที่'},
  msgadm:{n:'ผู้จัดงานเมสเซนเจอร์',ic:'msgr',d:'มอบหมาย แก้ ยกเลิกงานเมสเซนเจอร์',who:'HR ผู้ดูแลระบบ ผู้บริหารเสมอ',ed:'hr',by:'i',src:'งานเมสเซนเจอร์ › ตั้งค่า'},
  msgstaff:{n:'เมสเซนเจอร์ · รับงาน',ic:'msgr',d:'รับงานส่งของ · ขึ้นในรายชื่อมอบหมาย',who:'ทุกคนที่ตำแหน่ง Messenger',ed:'hr',by:'i',src:'งานเมสเซนเจอร์ › ตั้งค่า'}};
/* แถว: ic = ไอคอนเมนูจริง (ic() ใน admin-core.js) · v/e = 6 บทบาท · m:เรื่อง = จากตารางบทบาท (กดได้) · L = ได้เสมอ · 0 = ไม่ได้ (ล็อก) · - = ไม่มีสิทธิ์นี้ · l:รายชื่อ */
var PRM_ROWS=[['ภาพรวม'],
  {n:'ภาพรวม Dashboard',ic:'dash',d:'ตัวเลขตามข้อมูลที่เห็น',v:'p:dash.v p:dash.v p:dash.v p:dash.v p:dash.v L',e:'- - - - - -'},
  {n:'ชุมชน',ic:'chat',d:'แก้ = ดูแลโพสต์ ปักหมุด ลบโพสต์คนอื่น',v:'p:cb.v p:cb.v p:cb.v p:cb.v p:cb.v L',e:'p:cb.e p:cb.e p:cb.e p:cb.e p:cb.e L'},
  {n:'ศูนย์อนุมัติ · ใบลา',ic:'check',d:'แก้ = อนุมัติ · ผู้อนุมัติจริงมาจากผังองค์กร',v:'- - - - - -',e:'m:approve m:approve m:approve m:approve m:approve L'},
  ['พนักงาน'],
  {n:'พนักงาน · การอบรม',ic:'emp',d:'ดู = ขอบเขตตามบทบาท · แก้ = ข้อมูลส่วนตัว ตำแหน่ง เวลาทำงาน',v:'m:emp m:emp m:emp m:emp m:emp L',e:'m:edit m:edit m:edit m:edit m:edit L'},
  {n:'จัดการพนักงาน',ic:'emp',d:'เพิ่ม นำเข้า เลขบัตร บัญชี การอบรม เชื่อม LINE',v:'- - - - - -',e:'p:empadm.e p:empadm.e p:empadm.e p:empadm.e p:empadm.e L'},
  {n:'ลงเวลา',ic:'clock',d:'แก้ = แก้เวลา นำเข้า อนุมัติเครื่อง',v:'m:att m:att m:att m:att m:att L',e:'p:att.e p:att.e p:att.e p:att.e p:att.e L'},
  {n:'การลา',ic:'leave',d:'แก้ = แก้โควตา ลบใบลา รับทราบ · ยื่นลาเองได้ทุกคน',v:'m:leave m:leave m:leave m:leave m:leave L',e:'p:lv.e p:lv.e p:lv.e p:lv.e p:lv.e L'},
  {n:'ตารางงาน',ic:'cal',d:'ดู = ทุกคนเห็นทั้งหมด · แก้ = เพิ่ม แก้ ลบงาน',v:'L L L L L L',e:'m:sched m:sched m:sched m:sched m:sched L'},
  {n:'Project Tracklist',ic:'box',d:'เห็นเมนู รายการ บอร์ดทีม · หรือตามรายชื่อ (Project Tracklist › ตั้งค่า) · แก้ข้อมูลตามทีม/แผนกของตัวเอง',v:'p:pt.v p:pt.v p:pt.v p:pt.v p:pt.v L',e:'- - - - - -'},
  {n:'เห็นยอดเงิน',ic:'box',sub:1,d:'กดแสดงยอดเงิน · บันทึกทุกครั้ง · หรือตามรายชื่อ',v:'p:pt.amt p:pt.amt p:pt.amt p:pt.amt p:pt.amt L',e:'- - - - - -'},
  {n:'ลบโปรเจกต์',ic:'box',sub:1,d:'ลบโปรเจกต์ (ย้ายไปถังขยะ) · หรือตามรายชื่อ',v:'p:pt.del p:pt.del p:pt.del p:pt.del p:pt.del L',e:'- - - - - -'},
  {n:'ย้ายทีม (บอร์ดทั้งหมด)',ic:'box',sub:1,d:'ลากการ์ดข้ามทีมในบอร์ดทีม › ทั้งหมด · หัวหน้าแผนกได้เสมอ · หรือตามรายชื่อ',v:'p:pt.mvt p:pt.mvt p:pt.mvt p:pt.mvt p:pt.mvt L',e:'- - - - - -'},
  {n:'Confirmed',ic:'box',d:'ยืนยันงานปิดโปรเจกต์ (ซ่อนเมนูอยู่ · จนกว่าจะย้ายมาใช้ Project Tracklist)',v:'p:conf.v p:conf.v p:conf.v p:conf.v p:conf.v L',e:'- - - - - -'},
  {n:'งานเมสเซนเจอร์',ic:'msgr',d:'ดู = ขอใช้ทุกคน · แก้ = จัดงาน มอบหมาย · หรือตามรายชื่อ',v:'L L L L L L',e:'p:msg.e p:msg.e p:msg.e p:msg.e p:msg.e L'},
  {n:'เคสแชทบอท',ic:'codex',d:'เห็นเมนู · หรือตามรายชื่อ',v:'p:svc.v p:svc.v p:svc.v p:svc.v p:svc.v L',e:'- - - - - -'},
  {n:'รายงาน Service',ic:'usage',d:'รายงานแบบผู้บริหาร · หรือตามรายชื่อ',v:'p:svcr.v p:svcr.v p:svcr.v p:svcr.v p:svcr.v L',e:'- - - - - -'},
  {n:'LINE Photo Archive',ic:'gdrive',d:'แก้ = ตั้งค่าบอทเก็บรูป',v:'p:lpa.v p:lpa.v p:lpa.v p:lpa.v p:lpa.v L',e:'p:lpa.e p:lpa.e p:lpa.e p:lpa.e p:lpa.e L'},
  {n:'ทรัพย์สิน',ic:'box',d:'แก้ = อนุมัติ นำเข้า เครื่องมือ รอบตรวจสอบ',v:'m:asset m:asset m:asset m:asset m:asset L',e:'p:asset.e p:asset.e p:asset.e p:asset.e p:asset.e L'},
  {n:'SIM Monitor',ic:'dtac',d:'เห็นแท็บข้อมูลเบอร์ + เปิดใช้งานคำขอเบิก SIM · หรือตามรายชื่อ · แท็บย่อยตั้งด้านล่าง',v:'p:sim.v p:sim.v p:sim.v p:sim.v p:sim.v L',e:'- - - - - -'},
  {n:'แท็บ ภาพรวม',ic:'dtac',sub:1,d:'สรุปสถานะเบอร์ ค่าบริการ',v:'p:sim.t.ov p:sim.t.ov p:sim.t.ov p:sim.t.ov p:sim.t.ov L',e:'- - - - - -'},
  {n:'แท็บ รายการ SIM',ic:'dtac',sub:1,d:'รายการเบอร์ แก้ข้อมูลไซต์',v:'p:sim.t.ls p:sim.t.ls p:sim.t.ls p:sim.t.ls p:sim.t.ls L',e:'- - - - - -'},
  {n:'แท็บ ใช้ภายในองค์กร',ic:'dtac',sub:1,d:'เบอร์ของพนักงาน กลุ่ม แท็ก',v:'p:sim.t.in p:sim.t.in p:sim.t.in p:sim.t.in p:sim.t.in L',e:'- - - - - -'},
  {n:'แท็บ ค่าใช้จ่าย',ic:'dtac',sub:1,d:'ใบแจ้งหนี้ ค่าบริการรายเดือน',v:'p:sim.t.cs p:sim.t.cs p:sim.t.cs p:sim.t.cs p:sim.t.cs L',e:'- - - - - -'},
  {n:'แท็บ แผนที่',ic:'dtac',sub:1,d:'ตำแหน่งเบอร์',v:'p:sim.t.mp p:sim.t.mp p:sim.t.mp p:sim.t.mp p:sim.t.mp L',e:'- - - - - -'},
  {n:'แท็บ ซิงก์ข้อมูล',ic:'dtac',sub:1,d:'ปุ่มบุ๊กมาร์ก CMP นำเข้า คีย์',v:'p:sim.t.sy p:sim.t.sy p:sim.t.sy p:sim.t.sy p:sim.t.sy L',e:'- - - - - -'},
  {n:'แท็บ คำขอเบิก SIM',ic:'dtac',sub:1,d:'ยื่นคำขอ · ทุกคนเห็นได้แม้ไม่มีสิทธิ์ SIM Monitor',v:'p:simr.v p:simr.v p:simr.v p:simr.v p:simr.v L',e:'- - - - - -'},
  {n:'ใบเตือน',ic:'warn',d:'เห็น = เมนูใบเตือน (รายการ · ใกล้ถึงเกณฑ์) · แก้ = สร้าง ส่ง ยกเลิกใบเตือน บันทึกรับทราบแทน ตั้งหัวข้อ · พนักงานเห็นใบเตือนของตัวเองในแอป LINE',v:'p:warn.v p:warn.v p:warn.v p:warn.v p:warn.v L',e:'p:warn.e p:warn.e p:warn.e p:warn.e p:warn.e L'},
  /* 14 ธ.ค. 2569 ผู้ใช้: หาที่เพิ่มสิทธิ์โบนัสให้ผู้จัดการไม่เจอ · มีสิทธิ์ใน Perm.js (bonus.v/e/x/t) แต่ไม่มีแถวในตารางนี้ */
  {n:'โบนัสประจำปี',ic:'gift',d:'เห็น = เมนูโบนัส (หัวหน้าประเมินลูกทีมตามขั้นในรอบ · พนักงานดูผลตัวเอง) · แก้ = สร้างรอบ คัดรายชื่อ ส่งผู้บริหาร ประกาศผล',v:'p:bonus.v p:bonus.v p:bonus.v p:bonus.v p:bonus.v L',e:'p:bonus.e p:bonus.e p:bonus.e p:bonus.e p:bonus.e L'},
  {n:'ผู้บริหาร · ประเมินหัวหน้าแผนก อนุมัติ',ic:'gift',sub:1,d:'ดูผลทั้งบริษัท · อนุมัติรอบ',v:'p:bonus.x p:bonus.x p:bonus.x p:bonus.x p:bonus.x L',e:'- - - - - -'},
  {n:'ทดสอบประเมินแทน',ic:'gift',sub:1,d:'ให้คะแนน/อนุมัติแทนได้ทุกคน · บันทึก Audit Log · ต้องเห็นเมนูด้วย',v:'p:bonus.t p:bonus.t p:bonus.t p:bonus.t p:bonus.t L',e:'- - - - - -'},
  {n:'เงินเดือน',ic:'wallet',d:'งวดเงินเดือน สลิป PEAK · หรือตามรายชื่อ',v:'p:pay.v p:pay.v p:pay.v p:pay.v p:pay.v L',e:'- - - - - -'},
  ['องค์กรและระบบ'],
  {n:'โครงสร้างองค์กร',ic:'org',d:'แผนก ทีม ตำแหน่ง ลำดับอนุมัติ',v:'p:org.v p:org.v p:org.v p:org.v p:org.v L',e:'p:org.e p:org.e p:org.e p:org.e p:org.e L',sc:'org'},
  {n:'รายงาน',ic:'rep',d:'เห็น = เมนูรายงาน + แท็บ Top 10 / สรุปรายเดือน / การลารายสัปดาห์ (อยู่ในเมนูการลา) · แก้ = สรุปประจำเดือน เตรียม ส่ง ตั้งค่า',v:'p:rep.v p:rep.v p:rep.v p:rep.v p:rep.v L',e:'p:msum.e p:msum.e p:msum.e p:msum.e p:msum.e L'},
  {n:'แผนที่การลงเวลา',ic:'rep',d:'เห็นทั้งบริษัท · หรือตามรายชื่อ',v:'p:map.v p:map.v p:map.v p:map.v p:map.v L',e:'- - - - - -'},
  {n:'ส่งประกาศ',ic:'mega',d:'ส่ง LINE ถึงพนักงานและกลุ่ม · หรือตามรายชื่อ',v:'p:lm.v p:lm.v p:lm.v p:lm.v p:lm.v L',e:'- - - - - -'},
  {n:'กลุ่ม LINE',ic:'linelogo',d:'แก้ = ตามสิทธิ์ตั้งค่าระบบ',v:'p:lgroup.v p:lgroup.v p:lgroup.v p:lgroup.v p:lgroup.v L',e:'- - - - - -'},
  {n:'ตั้งค่าระบบ',ic:'set',d:'แก้ = บันทึกค่า Integration Workflow บทบาทและสิทธิ์ · HR ล็อกไว้กันล็อกตัวเอง',v:'p:set.v p:set.v p:set.v p:set.v p:set.v L',e:'p:set.e p:set.e p:set.e p:set.e p:set.e L'},
  {n:'Audit Log',ic:'log',d:'ประวัติการแก้ไขทั้งระบบ',v:'p:audit.v p:audit.v p:audit.v p:audit.v p:audit.v L',e:'- - - - - -'},
  {n:'การใช้งาน',ic:'usage',d:'Cloudflare LINE ใช้ไปเท่าไหร่',v:'p:usage.v p:usage.v p:usage.v p:usage.v p:usage.v L',e:'- - - - - -'},
  {n:'บันทึก error',ic:'bug',d:'',v:'p:err.v p:err.v p:err.v p:err.v p:err.v L',e:'- - - - - -'}];
var PRM_SECC={'ภาพรวม':'#64748B','พนักงาน':'#0EA5E9','องค์กรและระบบ':'#6366F1'};
function prmS(){return A.prmS||(A.prmS={tab:'role',f:'all',q:''})}
function prmLoad(){var el=$('#prm-root');if(!el)return;el.innerHTML=SK('rows','กำลังโหลด…');
  aCall('permOverview').then(function(d){A.prmX=d;A.prmM=JSON.parse(JSON.stringify(d.matrix));A.prmP={};A.prmRS={};prmDraw()}).catch(function(e){if($('#prm-root'))$('#prm-root').innerHTML='<div class="alert">'+esc(e.message)+'</div>'})}
function prmList(k){return ((A.prmX&&A.prmX.lists)||[]).filter(function(x){return x.k===k})[0]||{people:[]}}
function prmDef(a,r){var o=PRM_OPT[a],d=PRM_DEF[r];if(o.indexOf(d)>=0)return d;return o.filter(function(x){return x!=='none'})[0]}
/* ค่าของช่อง · คืน {t:'m'|'L'|'0'|'-'|'l', on, sc, a, r, chg, k} */
function prmCell(spec,ri){var r=PRM_R[ri][0];if(spec.indexOf('m:')===0&&(r==='exec'||r==='hr')){var a0=spec.slice(2),RS=A.prmRS||{},o0=((A.prmX.roleScope||{})[r]||{})[a0]||'all',v0=RS[r]&&RS[r][a0]?RS[r][a0]:o0;return {t:'m',a:a0,r:r,on:v0!=='none',sc:v0,chg:v0!==o0,def:'all',rs:1}}   /* HR / ผู้บริหาร: ขอบเขตจาก role_scope (ค่าเริ่มต้น ทั้งหมด · 28 พ.ย. 2569) */
  if(spec.indexOf('m:')===0){var a=spec.slice(2),v=A.prmM[a][r],o=A.prmX.matrix[a][r];return {t:'m',a:a,r:r,on:v!=='none',sc:v,chg:v!==o,def:prmDef(a,r)}}
  if(spec.indexOf('p:')===0){var k=spec.slice(2),T=(A.prmX.perm||{})[k];if(!T)return {t:'-'};var c=T.roles[r];if(c.lock)return {t:'L'};var cur=A.prmP&&A.prmP[k]&&typeof A.prmP[k][r]==='boolean'?A.prmP[k][r]:c.on;return {t:'p',k:k,r:r,on:cur,chg:cur!==c.on}}
  if(spec.indexOf('l:')===0){var k=spec.slice(2);return {t:'l',k:k,n:prmList(k).people.length,unset:!!prmList(k).unset}}return {t:spec}}
function prmBox(c,kind){return '<span class="prm-slot">'+prmBox0(c,kind)+'</span>'}   /* ทุกช่องกว้างเท่ากัน ตรงแนวเดียวกัน (27 พ.ย. 2569 ผู้ใช้: ทับซ้อน ไม่เป็นระเบียบ) */
function prmBox0(c,kind){var col=kind==='v'?'prm-v':'prm-e';
  if(c.t==='-')return '<span class="prm-na" aria-label="ไม่มีสิทธิ์นี้"></span>';
  if(c.t==='L')return '<span class="prm-ck prm-lk" title="ได้เสมอ ปรับไม่ได้">'+PRM_CK+'</span>';
  if(c.t==='0')return '<span class="prm-ck prm-off" title="ไม่ได้ · กติกาในระบบ ปรับไม่ได้"></span>';
  if(c.t==='p')return '<button class="prm-ck '+col+(c.on?' on':'')+(c.chg?' chg':'')+'" data-prmp="'+c.k+'|'+c.r+'" role="checkbox" aria-checked="'+c.on+'" aria-label="'+(kind==='v'?'ดู':'แก้')+'">'+(c.on?PRM_CK:'')+'</button>';
  if(c.t==='l')return '<button class="prm-lp" data-prml="'+c.k+'" title="ได้เฉพาะคนในรายชื่อ '+(c.unset?'· ยังใช้กติกาเดิม':c.n+' คน')+' · กดเพื่อแก้รายชื่อ">'+(c.unset?'เดิม':c.n+' คน')+'</button>';
  var tag=c.on&&c.sc!==c.def?'<select class="prm-sc'+(c.chg?' chg':'')+'" data-'+(c.rs?'prmrss':'prmsc')+'="'+c.a+'|'+c.r+'" aria-label="ขอบเขต">'+PRM_OPT[c.a].filter(function(x){return x!=='none'}).map(function(x){return '<option value="'+x+'"'+(x===c.sc?' selected':'')+'>'+PRM_SC[x]+'</option>'}).join('')+'</select>':'';
  return '<span class="prm-cw"><button class="prm-ck '+col+(c.on?' on':'')+(c.chg?' chg':'')+'" data-'+(c.rs?'prmrs':'prmm')+'="'+c.a+'|'+c.r+'" role="checkbox" aria-checked="'+c.on+'" aria-label="'+(kind==='v'?'ดู':'แก้')+'">'+(c.on?PRM_CK:'')+'</button>'+tag+'</span>'}
var PRM_CK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function prmPChanges(){var out=[];Object.keys(A.prmP||{}).forEach(function(k){Object.keys(A.prmP[k]).forEach(function(r){var T=A.prmX.perm[k];if(T&&T.roles[r].on!==A.prmP[k][r])out.push({k:k,r:r,to:A.prmP[k][r]})})});return out}
function prmChanges(){var d=A.prmX,out=[];Object.keys(d.matrix).forEach(function(a){Object.keys(d.matrix[a]).forEach(function(r){if(d.matrix[a][r]!==A.prmM[a][r])out.push({a:a,r:r,from:d.matrix[a][r],to:A.prmM[a][r]})})});return out}
var PRM_AN={emp:'พนักงาน › ดู',edit:'พนักงาน › แก้',att:'ลงเวลา › ดู',leave:'การลา › ดู',approve:'ศูนย์อนุมัติ › อนุมัติ',sched:'ตารางงาน › แก้',asset:'ทรัพย์สิน › ดู'};
function prmRoleN(r){return (A.prmX.roles||{})[r]||0}
function prmDraw(){var el=$('#prm-root');if(!el||!A.prmX)return;var S=prmS(),d=A.prmX;
  var tabs='<div class="prm-tabs" role="tablist">'+[['role','check','ตามบทบาท',''],['pos','org','ตามตำแหน่ง',''],['menu','dash','ตามเมนู',String(d.lists.length)],['user','emp','ตามคน',String((d.users||[]).length||'')]].map(function(t){return '<button role="tab" class="'+(S.tab===t[0]?'on':'')+'" data-prmt="'+t[0]+'" aria-selected="'+(S.tab===t[0])+'">'+ic(t[1])+t[2]+(t[3]?'<span class="prm-tn">'+t[3]+'</span>':'')+'</button>'}).join('')+'</div>';
  el.innerHTML='<div class="prm-top">'+tabs+'<span class="faint">ติ๊กว่าแต่ละบทบาท ดู หรือ แก้ เมนูไหนได้ · ขอบเขตข้อมูลตามบทบาท · เซิร์ฟเวอร์ตรวจซ้ำทุกคำสั่ง</span></div><div id="prm-body"></div>';
  $$('[data-prmt]').forEach(function(b){b.onclick=function(){S.tab=b.dataset.prmt;prmDraw()}});
  if(S.tab==='menu')prmMenu();else if(S.tab==='user')prmUser();else if(S.tab==='pos')prmPos();else prmRole()}
function prmCount(ri){var v=0,e=0,n=0;PRM_ROWS.forEach(function(x){if(Array.isArray(x))return;n++;var cv=prmCell(x.v.split(' ')[ri],ri),ce=prmCell(x.e.split(' ')[ri],ri);if(cv.t==='L'||((cv.t==='m'||cv.t==='p')&&cv.on))v++;if(ce.t==='L'||((ce.t==='m'||ce.t==='p')&&ce.on))e++});return {v:v,e:e,n:n}}
function prmRole(){var S=prmS(),b=$('#prm-body'),ch=prmChanges(),pc=prmPChanges();
  var sum='<section class="card prm-sum"><div class="prm-sh"><b>สรุปสิทธิ์ตามบทบาท</b><span class="sp"></span><span class="prm-lg"><i class="prm-bv"></i>ดูได้</span><span class="prm-lg"><i class="prm-be"></i>แก้ได้</span><span class="faint">นับเฉพาะที่ได้ทั้งบทบาท ไม่นับตามรายชื่อ</span></div><div class="prm-sr">'+
    PRM_R.map(function(r,i){var c=prmCount(i);return '<div class="prm-sc0"><span class="prm-rn"><i style="background:'+r[3]+'"></i>'+r[1]+'</span><b>'+prmRoleN(r[0])+'<small>คน</small></b><span class="faint">เห็น'+r[2]+'</span>'+
      '<span class="prm-bar"><span><i class="prm-bv" style="width:'+Math.round(c.v*100/c.n)+'%"></i></span><em>ดู <b class="prm-tv">'+c.v+'</b></em></span><span class="prm-bar"><span><i class="prm-be" style="width:'+Math.max(3,Math.round(c.e*100/c.n))+'%"></i></span><em>แก้ <b class="prm-te">'+c.e+'</b></em></span></div>'}).join('')+'</div></section>';
  var isOv=function(x){return x.n==='การลา'||x.n==='รายงาน'},rows=PRM_ROWS.filter(function(x){if(Array.isArray(x))return true;var q=S.q.trim();if(q&&x.n.indexOf(q)<0&&(x.d||'').indexOf(q)<0)return false;
    var cs=(x.v+' '+x.e).split(' ');if(S.f==='edit')return cs.some(function(c){return c.indexOf('m:')===0});if(S.f==='list')return /ตามรายชื่อ/.test(x.d||'');
    if(S.f==='chg')return cs.some(function(c,i){if(c.indexOf('m:')!==0)return false;var a=c.slice(2),r=PRM_R[i%6][0],df=(A.prmX.defaults[a]||{})[r];return A.prmX.matrix[a][r]!==A.prmM[a][r]||(df&&A.prmM[a][r]!==df)});return true});
  var nAll=PRM_ROWS.filter(function(x){return !Array.isArray(x)}).length,nEd=PRM_ROWS.filter(function(x){return !Array.isArray(x)&&/m:|p:/.test(x.v+' '+x.e)}).length,nL=PRM_ROWS.filter(function(x){return !Array.isArray(x)&&/ตามรายชื่อ/.test(x.d||'')}).length;
  var tool='<div class="prm-tool"><label class="prm-q">'+ic('search')+'<input id="prm-q" placeholder="ค้นหาเมนู หรือเรื่อง…" value="'+esc(S.q)+'"></label>'+[['all','ทั้งหมด',nAll],['edit','ปรับได้',nEd],['list','ตามรายชื่อ',nL],['chg','ต่างจากค่าเริ่มต้น','']].map(function(f){return '<button class="prm-fc'+(S.f===f[0]?' on':'')+'" data-prmf="'+f[0]+'">'+(f[0]==='list'?'<i class="prm-dl"></i>':f[0]==='chg'?'<i class="prm-da"></i>':'')+f[1]+(f[2]!==''?'<span>'+f[2]+'</span>':'')+'</button>'}).join('')+'</div>';
  var head='<thead><tr><th class="prm-mc">เมนู<small>ติ๊ก = ได้ · ช่องสีเทา = ได้เสมอ ปรับไม่ได้ · ขอบเขตข้อมูลตามบทบาท · รายชื่อพิเศษดูแท็บ ตามเมนู</small></th>'+PRM_R.map(function(r){return '<th class="prm-rc"><span class="prm-rn"><i style="background:'+r[3]+'"></i>'+r[1]+'</span><span class="prm-ve"><em class="prm-tv">ดู</em><em class="prm-te">แก้</em></span></th>'}).join('')+'</tr></thead>';
  var body='<tbody>'+rows.map(function(x){if(Array.isArray(x)){var n=PRM_ROWS.slice(PRM_ROWS.indexOf(x)+1).findIndex(function(y){return Array.isArray(y)});n=n<0?PRM_ROWS.length-PRM_ROWS.indexOf(x)-1:n;return '<tr class="prm-sec"><td colspan="7"><i style="background:'+PRM_SECC[x[0]]+'"></i>'+x[0]+'<span>'+n+' เมนู</span></td></tr>'}
    var vs=x.v.split(' '),es=x.e.split(' '),anyChg=false,cells=PRM_R.map(function(r,i){var cv=prmCell(vs[i],i),ce=prmCell(es[i],i);if(cv.chg||ce.chg)anyChg=true;return '<td class="prm-rc"><span class="prm-pair">'+prmBox(cv,'v')+prmBox(ce,'e')+'</span></td>'}).join('');
    return '<tr class="'+(anyChg?'prm-chg':'')+(x.sub?' prm-subr':'')+'"><td class="prm-mc"><span class="prm-m"><span class="prm-ic">'+ic(x.ic)+'</span><span><b>'+esc(x.n)+(isOv(x)&&A.prmX.overrides.length?'<em class="prm-bo">ข้อยกเว้นรายคน · ดูด้านล่าง</em>':'')+'</b>'+(x.d?'<small>'+esc(x.d)+'</small>':'')+'</span></span></td>'+cells+'</tr>'}).join('')+'</tbody>';
  var all=prmAllChanges(),bar=all.length?'<div class="prm-save"><i></i><span><b>ยังไม่บันทึก '+all.length+' ช่อง</b><small>'+all.slice(0,3).map(function(c){return c[0]+': '+c[1]+' → '+c[2]}).join(' · ')+(all.length>3?' · …':'')+'</small></span><button class="btn" id="prm-rs">ยกเลิก</button><button class="btn pri" id="prm-sv">ตรวจก่อนบันทึก ›</button></div>':'';
  b.innerHTML=sum+tool+'<section class="card prm-card"><div class="prm-tw"><table class="prm-t">'+head+body+'</table></div></section>'+bar;
  $('#prm-q').oninput=function(){var p=this.selectionStart;S.q=this.value;prmRole();var q=$('#prm-q');q.focus();try{q.setSelectionRange(p,p)}catch(e){}};
  $$('[data-prmf]').forEach(function(x){x.onclick=function(){S.f=x.dataset.prmf;prmRole()}});
  $$('[data-prmm]').forEach(function(x){x.onclick=function(){var p=x.dataset.prmm.split('|'),a=p[0],r=p[1],v=A.prmM[a][r];
    if(v!=='none'){if(PRM_OPT[a].indexOf('none')<0){toast('ดูข้อมูลพนักงานปิดไม่ได้ · อย่างน้อยเห็นข้อมูลตัวเอง',1);return}A.prmM[a][r]='none'}else{var o=A.prmX.matrix[a][r];A.prmM[a][r]=o!=='none'?o:prmDef(a,r)}prmRole()}});
  $$('[data-prmsc]').forEach(function(x){x.onclick=function(e){e.stopPropagation()};x.onchange=function(){var p=x.dataset.prmsc.split('|');A.prmM[p[0]][p[1]]=x.value;prmRole()}});
  $$('[data-prml]').forEach(function(x){x.onclick=function(){prmEdit(x.dataset.prml)}});
  var rsSet=function(a,r,v){var o=((A.prmX.roleScope||{})[r]||{})[a]||'all';A.prmRS=A.prmRS||{};A.prmRS[r]=A.prmRS[r]||{};if(v===o)delete A.prmRS[r][a];else A.prmRS[r][a]=v;prmRole()};
  $$('[data-prmrs]').forEach(function(x){x.onclick=function(){var p=x.dataset.prmrs.split('|'),a=p[0],r=p[1],o=((A.prmX.roleScope||{})[r]||{})[a]||'all',v=A.prmRS&&A.prmRS[r]&&A.prmRS[r][a]?A.prmRS[r][a]:o;
    if(v!=='none'){if(a==='emp'){toast('ดูข้อมูลพนักงานปิดไม่ได้ · อย่างน้อยเห็นข้อมูลตัวเอง',1);return}rsSet(a,r,'none')}else rsSet(a,r,o!=='none'?o:'all')}});
  $$('[data-prmrss]').forEach(function(x){x.onclick=function(e){e.stopPropagation()};x.onchange=function(){var p=x.dataset.prmrss.split('|');rsSet(p[0],p[1],x.value)}});
  $$('[data-prmp]').forEach(function(x){x.onclick=function(){var p=x.dataset.prmp.split('|'),k=p[0],r=p[1],T=A.prmX.perm[k].roles[r],cur=A.prmP[k]&&typeof A.prmP[k][r]==='boolean'?A.prmP[k][r]:T.on;A.prmP[k]=A.prmP[k]||{};A.prmP[k][r]=!cur;if(A.prmP[k][r]===T.on)delete A.prmP[k][r];prmRole()}});
  if($('#prm-rs'))$('#prm-rs').onclick=function(){A.prmM=JSON.parse(JSON.stringify(A.prmX.matrix));A.prmP={};A.prmRS={};prmRole()};
  if($('#prm-sv'))$('#prm-sv').onclick=prmConfirm}
/* ตรวจก่อนบันทึก (Figma จอ 4) · บอกว่าใครได้/เสียอะไร · จำนวนคน = คนในบทบาทนั้น (ไม่รวมข้อยกเว้นรายคน) */
/* รายการเปลี่ยนทั้ง 2 แบบ (ตารางบทบาท + แผงสิทธิ์) · [ชื่อ › บทบาท · คน, จาก, เป็น] */
function prmRSChanges(){var out=[],RS=A.prmRS||{};Object.keys(RS).forEach(function(r){Object.keys(RS[r]).forEach(function(a){var o=((A.prmX.roleScope||{})[r]||{})[a]||'all';if(RS[r][a]!==o)out.push({a:a,r:r,from:o,to:RS[r][a]})})});return out}
function prmAllChanges(){var rn=function(r){var x=PRM_R.filter(function(y){return y[0]===r})[0];return x?x[1]:r};
  return prmChanges().concat(prmRSChanges()).map(function(c){return [PRM_AN[c.a]+' › '+rn(c.r)+' · '+prmRoleN(c.r)+' คน',PRM_SC[c.from],PRM_SC[c.to]]}).concat(prmPChanges().map(function(c){return [A.prmX.perm[c.k].n+' › '+rn(c.r)+' · '+prmRoleN(c.r)+' คน',c.to?'ไม่ได้':'ได้',c.to?'ได้':'ไม่ได้']}))}
function prmConfirm(){var L=prmAllChanges();if(!L.length)return;
  ask({tone:'warn',title:'บันทึกการเปลี่ยนสิทธิ์ '+L.length+' รายการ?',desc:'มีผลทันทีเมื่อคนนั้นโหลดหน้าใหม่ · บันทึกใน Audit Log · การลงเวลาไม่เกี่ยว',list:L,
    buttons:[{k:'no',label:'กลับไปแก้'},{k:'ok',label:'บันทึก '+L.length+' รายการ',cls:'pri'}]}).then(function(k){if(k!=='ok')return;var btn=$('#prm-sv');busy(btn,1);
    var jobs=[];if(prmChanges().length)jobs.push(aCall('saveAccessMatrix',A.prmM).then(function(r){A.prmX.matrix=r.matrix;A.prmM=JSON.parse(JSON.stringify(r.matrix));if(A.acx){A.acx.matrix=r.matrix;A.acm=JSON.parse(JSON.stringify(r.matrix))}}));
    if(prmPChanges().length)jobs.push(aCall('permSave',A.prmP).then(function(r){A.prmX.perm=r.table;A.prmP={}}));
    if(prmRSChanges().length)jobs.push(aCall('roleScopeSave',A.prmRS).then(function(r){A.prmX.roleScope=r.roleScope;A.prmRS={}}));
    Promise.all(jobs).then(function(){toast('บันทึกสิทธิ์แล้ว · มีผลเมื่อผู้ใช้โหลดหน้าใหม่');prmRole()}).catch(function(e){busy(btn,0);toast(e.message,1)})})}
/* แท็บ ตามเมนู · รายชื่อพิเศษ */
function prmCan(k){var L=PRM_L[k];return L.ed==='admin'?!!A.prmX.admin:true}
function prmAv(p,s){var n=String(p.n||'?').split(' ');return av({id:p.i,first_name:n[0]||'?',last_name:n.slice(1).join(' ')},s||28)}
function prmMenu(){var b=$('#prm-body'),d=A.prmX;
  b.innerHTML='<div class="prm-note">'+ic('help')+'<span>สิทธิ์ที่ให้เป็นรายคน ไม่ได้ให้ตามบทบาท · แก้ที่นี่หรือที่หน้าเดิมของเมนูก็ได้ ค่าเป็นชุดเดียวกัน · ทุกการเปลี่ยนบันทึกใน Audit Log</span></div><div class="prm-grid">'+
   d.lists.map(function(x){var L=PRM_L[x.k];if(!L)return '';var P=x.people,can=prmCan(x.k);
    return '<section class="card prm-lc"><div class="prm-lh"><span class="prm-ic">'+ic(L.ic)+'</span><b>'+esc(L.n)+'</b><span class="prm-cnt">'+(x.unset?'กติกาเดิม':P.length+' คน')+'</span></div><p>'+esc(L.d)+'</p>'+
     (P.length?'<div class="prm-avs">'+P.slice(0,6).map(function(p){return prmAv(p,28)}).join('')+(P.length>6?'<span class="prm-more">+'+(P.length-6)+'</span>':'')+'</div><div class="prm-nm">'+esc(P.slice(0,3).map(function(p){return p.n}).join(' · '))+(P.length>3?' · และอีก '+(P.length-3)+' คน':'')+'</div>':'<div class="prm-nm faint">'+(x.unset?'ยังไม่ได้เลือก · ใช้กติกาเดิม: HR และคนที่จัดตารางงานได้':'ยังไม่มีใครในรายชื่อ')+'</div>')+
     '<div class="prm-who">'+esc(L.who)+'</div><div class="prm-lf"><small>ตั้งได้ที่ '+esc(L.src)+' ด้วย</small>'+(can?'<button class="btn sm'+(x.k==='sim'?' pri':'')+'" data-prme="'+x.k+'">แก้รายชื่อ</button>':'<span class="faint prm-ro">'+ic('set')+'แก้ได้เฉพาะผู้ดูแลระบบ</span>')+'</div></section>'}).join('')+'</div>';
  $$('[data-prme]').forEach(function(x){x.onclick=function(){prmEdit(x.dataset.prme)}})}
function prmEdit(k){var L=PRM_L[k],x=prmList(k);if(!prmCan(k)){toast('รายชื่อนี้แก้ได้เฉพาะผู้ดูแลระบบ',1);return}
  var sel=x.people.map(function(p){return p.i}),E={};A.prmX.emps.forEach(function(e){E[e.i]=e});
  var txt=function(e){return e.n+' · '+e.c+(e.p?' · '+e.p:'')};
  drawer('รายชื่อ '+L.n,'<p class="faint prm-dd">'+esc(L.d)+'</p><label class="prm-pick">'+ic('search')+'<input id="prm-in" list="prm-emps" placeholder="ค้นชื่อ ชื่อเล่น รหัส หรือตำแหน่ง แล้วกด Enter"></label><datalist id="prm-emps">'+A.prmX.emps.map(function(e){return '<option value="'+esc(txt(e))+'">'}).join('')+'</datalist><div id="prm-sel"></div>'+
    '<div class="prm-tip"><b>'+esc(L.who)+'</b><span>ไม่ต้องใส่ในรายชื่อ · เอาคนออก = เมนูหรือปุ่มนั้นหายเมื่อคนนั้นโหลดหน้าใหม่</span></div>'+(k==='sv'?'<div class="prm-tip prm-warn"><b>รายชื่อว่าง = เฉพาะผู้ดูแลระบบ</b><span>ถ้าบันทึกโดยไม่มีใครในรายชื่อ คนอื่นจะไม่เห็นเมนูเคสแชทบอท</span></div>':'')+'<div id="prm-chg"></div>',
    '<button class="btn" id="prm-x">ยกเลิก</button><button class="btn pri" id="prm-ok">บันทึกรายชื่อ</button>');
  var orig=sel.slice(),draw=function(){$('#prm-sel').innerHTML='<div class="prm-sh2">ที่เลือกไว้ '+sel.length+' คน</div>'+(sel.length?sel.map(function(id){var e=E[id]||{i:id,n:'(ไม่พบ)',c:''};return '<div class="prm-pr">'+prmAv(e,34)+'<span><b>'+esc(e.n)+'</b><small>'+esc([e.c,e.p,e.d].filter(Boolean).join(' · '))+'</small></span><button class="prm-rm" data-prmrm="'+esc(id)+'">เอาออก</button></div>'}).join(''):'<div class="faint">ยังไม่มีใคร</div>');
    var add=sel.filter(function(i){return orig.indexOf(i)<0}),rm=orig.filter(function(i){return sel.indexOf(i)<0});
    $('#prm-chg').innerHTML=add.length||rm.length?'<div class="prm-tip prm-warn"><b>ยังไม่บันทึก</b><span>'+add.map(function(i){return 'เพิ่ม '+esc((E[i]||{}).n||i)}).concat(rm.map(function(i){return 'เอาออก '+esc((E[i]||{}).n||i)})).join(' · ')+'</span></div>':'';
    $$('[data-prmrm]').forEach(function(b){b.onclick=function(){sel=sel.filter(function(i){return i!==b.dataset.prmrm});draw()}})};
  draw();
  var inp=$('#prm-in'),pick=function(){var v=inp.value.trim(),e=A.prmX.emps.filter(function(y){return txt(y)===v})[0];if(!e)return;if(k==='map'&&(e.r==='admin'||e.r==='exec')){toast('ผู้ดูแลระบบและผู้บริหารเห็นแผนที่อยู่แล้ว',1);inp.value='';return}
    if(sel.indexOf(e.i)<0)sel.push(e.i);if(L.max&&sel.length>L.max){sel.pop();toast('ใส่ได้ไม่เกิน '+L.max+' คน',1)}inp.value='';draw()};
  inp.onchange=pick;inp.onkeydown=function(ev){if(ev.key==='Enter'){ev.preventDefault();pick()}};
  $('#prm-x').onclick=closeD;
  $('#prm-ok').onclick=function(){var btn=this,codes=sel.map(function(i){return (E[i]||{}).c}).filter(Boolean),call;
    if(k==='sim')call=aCall('simAccessSave',codes);else if(k==='sv')call=aCall('svAccessSave',codes);else if(k==='svrep')call=aCall('saveSettings',{sv_rep_access:codes.join(',')});
    else if(k==='lm')call=aCall('lmAccessSave',sel);else if(k==='pay')call=aCall('payAccessSave',sel);else if(k==='map')call=aCall('saveMapAccess',sel);
    else if(k==='msgadm')call=aCall('saveSettings',{msg_admins:sel.join(',')});else if(k==='msgstaff')call=aCall('saveSettings',{msg_staff:sel.join(',')});
    busy(btn,1);call.then(function(){closeD();toast('บันทึกรายชื่อ '+L.n+' แล้ว');return aCall('permOverview')}).then(function(d){if(d){A.prmX.lists=d.lists;prmDraw()}}).catch(function(e){busy(btn,0);toast(e.message,1)})}}

/* แท็บ ตามคน (28 พ.ย. 2569 ผู้ใช้: "ตั้งค่าการเข้าถึงของแต่ละคน ในแต่ละเมนูได้") · permUserGet / permUserSave (Perm.js)
 * ทุกข้อเลือก ตามบทบาท / ได้ / ไม่ได้ · ทับค่าของบทบาทเฉพาะคนนี้ · ต้องใส่เหตุผล · Audit Log */
function prmUser(){var b=$('#prm-body'),d=A.prmX,S=prmS(),ps={};d.emps.forEach(function(e){if(e.p)ps[e.p]=(ps[e.p]||0)+1});
  b.innerHTML='<div class="prm-note">'+ic('help')+'<span>ตั้งสิทธิ์เฉพาะคน ทับค่าของตำแหน่งและบทบาท · เช่น ให้คนหนึ่งลงตารางงานทั้งแผนก · ผู้ดูแลระบบได้ทุกข้อเสมอ</span></div>'+
   '<section class="card prm-upk"><div class="prm-tool"><label class="prm-q prm-uq">'+ic('search')+'<input id="prm-uin" autocomplete="off" placeholder="พิมพ์ชื่อ ชื่อเล่น รหัส หรือตำแหน่ง" value="'+esc(S.uq||'')+'"></label>'+
   '<select id="prm-upos" class="prm-sc2" aria-label="ตำแหน่ง"><option value="">ทุกตำแหน่ง</option>'+Object.keys(ps).sort().map(function(p){return '<option value="'+esc(p)+'"'+(S.upos===p?' selected':'')+'>'+esc(p)+' ('+ps[p]+')</option>'}).join('')+'</select>'+
   ((d.users||[]).length?'<span class="faint">มีสิทธิ์รายคน:</span>'+d.users.map(function(u){return '<button class="prm-fc'+(S.uid===u.i?' on':'')+'" data-prmu="'+esc(u.i)+'">'+esc(u.n)+'<span>'+u.keys.length+'</span></button>'}).join(''):'')+'</div><div id="prm-ures"></div></section><div id="prm-ub"></div>';
  var pick=function(id){S.uid=id;S.uq='';$('#prm-uin').value='';res();$('#prm-ub').innerHTML=SK('rows','กำลังโหลด…');aCall('permUserLayers',id).then(function(X){prmTOpen(X,'own')}).catch(function(e){if($('#prm-ub'))$('#prm-ub').innerHTML='<div class="alert">'+esc(e.message)+'</div>'})};
  var go=function(id){if(A.prmT&&A.prmT.ly==='own'&&prmQCh(A.prmT).n){ask({tone:'warn',title:'ยังไม่บันทึกสิทธิ์ของคนเดิม',desc:'เปลี่ยนคนแล้วค่าที่แก้ไว้จะหายไป',buttons:[{k:'no',label:'กลับไปบันทึก'},{k:'ok',label:'เปลี่ยนคน',cls:'pri'}]}).then(function(k){if(k==='ok')pick(id)});return}pick(id)};
  var res=function(){var el=$('#prm-ures');if(!el)return;var q=String(S.uq||'').trim().toLowerCase(),L=d.emps.filter(function(e){if(S.upos&&e.p!==S.upos)return false;if(!q)return !!S.upos;return [e.n,e.k,e.c,e.p,e.d].join(' ').toLowerCase().indexOf(q)>=0});
    if(!q&&!S.upos){el.innerHTML='';return}
    el.innerHTML='<div class="prm-ures"><small class="faint">'+(L.length?'ผลค้นหา '+L.length+' คน'+(L.length>30?' · แสดงไม่เกิน 30 คน':'')+' · กดชื่อเพื่อเลือก':'ไม่พบ')+'</small>'+L.slice(0,30).map(function(e){return '<button class="prm-ur'+(S.uid===e.i?' on':'')+'" data-prmu="'+esc(e.i)+'">'+prmAv(e,30)+'<span><b>'+esc(e.n)+(e.k?' <i>'+esc(e.k)+'</i>':'')+'</b><small>'+esc([e.c,e.p,e.d].filter(Boolean).join(' · '))+'</small></span></button>'}).join('')+'</div>';
    el.querySelectorAll('[data-prmu]').forEach(function(x){x.onclick=function(){go(x.dataset.prmu)}})};
  $('#prm-uin').oninput=function(){S.uq=this.value;res()};
  $('#prm-uin').onkeydown=function(ev){if(ev.key==='Enter'){var f=$('#prm-ures [data-prmu]');if(f){ev.preventDefault();go(f.dataset.prmu)}}};
  $('#prm-upos').onchange=function(){S.upos=this.value;res()};
  $$('.prm-tool [data-prmu]').forEach(function(x){x.onclick=function(){go(x.dataset.prmu)}});
  res();if(S.uid)pick(S.uid)}
var PRM_RN={employee:'พนักงาน',lead:'หัวหน้าทีม',manager:'หัวหน้าแผนก',exec:'ผู้บริหาร',hr:'HR',admin:'ผู้ดูแลระบบ'};
function prmUDraw(x){var el=$('#prm-ub');if(!el)return;A.prmU={x:x,ch:{}};var e=x.emp,P=x.perm,keys=Object.keys(P);
  var grp=function(n){return String(n).split(/ · | › /)[0]},last='';
  el.innerHTML='<section class="card prm-up"><div class="prm-uh">'+prmAv({i:e.id,n:e.name},44)+'<span><b>'+esc(e.name)+'</b><small>รหัส '+esc(e.code||'')+' · บทบาท '+esc(PRM_RN[e.role]||e.role)+'</small></span><span class="sp"></span><span class="prm-lg"><i class="prm-bv"></i>ตามบทบาท</span><span class="prm-lg"><i class="prm-da"></i>ตั้งเฉพาะคนนี้</span></div>'+
    (e.role==='admin'?'<div class="prm-tip"><b>ผู้ดูแลระบบได้ทุกข้อเสมอ</b><span>ตั้งสิทธิ์รายคนไม่มีผล</span></div>':'')+
    '<table class="prm-ut"><thead><tr><th>สิทธิ์</th><th>ตามบทบาท</th><th>ตั้งเฉพาะคนนี้</th><th>ผลจริง</th></tr></thead><tbody>'+keys.map(function(k){var p=P[k],g=grp(p.n),h='';if(g!==last){last=g;h='<tr class="prm-sec"><td colspan="4">'+esc(g)+'</td></tr>'}
      var sel=p.lock?'<span class="faint">ล็อก</span>':'<span class="prm-seg3" data-prmuk="'+k+'">'+[['','ตามบทบาท'],['1','ได้'],['0','ไม่ได้']].map(function(o){var on=(p.own===null&&o[0]==='')||(p.own===true&&o[0]==='1')||(p.own===false&&o[0]==='0');return '<button data-v="'+o[0]+'" class="'+(on?'on':'')+'">'+o[1]+'</button>'}).join('')+'</span>';
      return h+'<tr class="'+(p.own!==null?'prm-own':'')+'"><td>'+esc(String(p.n).split(/ · | › /).slice(1).join(' · ')||p.n)+'</td><td>'+(p.role?'<span class="prm-yes">ได้</span>':'<span class="prm-no">ไม่ได้</span>')+'</td><td>'+sel+'</td><td data-prmeff="'+k+'">'+(p.eff?'<span class="prm-yes">ได้</span>':'<span class="prm-no">ไม่ได้</span>')+'</td></tr>'}).join('')+'</tbody></table>'+
    '<div class="prm-usv"><input id="prm-ur" placeholder="เหตุผล (ไม่บังคับ) · เช่น ช่วยจัดผังแผนกชั่วคราว"><button class="btn pri" id="prm-uok" disabled>บันทึกสิทธิ์ของคนนี้</button></div></section>';
  $$('[data-prmuk]').forEach(function(w){var k=w.dataset.prmuk;w.querySelectorAll('button').forEach(function(bt){bt.onclick=function(){w.querySelectorAll('button').forEach(function(z){z.classList.toggle('on',z===bt)});var v=bt.dataset.v,nv=v===''?null:v==='1';
    if(nv===P[k].own)delete A.prmU.ch[k];else A.prmU.ch[k]=nv;var eff=nv===null?P[k].role:nv;$('[data-prmeff="'+k+'"]').innerHTML=eff?'<span class="prm-yes">ได้</span>':'<span class="prm-no">ไม่ได้</span>';
    w.closest('tr').classList.toggle('prm-chg',k in A.prmU.ch);$('#prm-uok').disabled=!Object.keys(A.prmU.ch).length}})});
  $('#prm-uok').onclick=function(){var btn=this,r=$('#prm-ur').value.trim(),ch=A.prmU.ch;
    busy(btn,1);aCall('permUserSave',e.id,ch,r).then(function(y){toast('บันทึกสิทธิ์ของ '+e.name+' แล้ว · มีผลเมื่อคนนั้นโหลดหน้าใหม่');return aCall('permOverview').then(function(d){A.prmX.users=d.users;prmDraw()})}).catch(function(er){busy(btn,0);toast(er.message,1)})}}

/* ── ตารางเดียว ไม่เห็น / ดูได้ / แก้ไขได้ + ขอบเขต (3 ธ.ค. 2569 ผู้ใช้: "อยากเลือกตำแหน่ง แล้วปรับสิทธิ์ตำแหน่งนั้น · ดูได้ แก้ไขได้" · Figma หน้า 77)
 * ใช้ทั้งแท็บ ตามตำแหน่ง (ly='pos' · permPosGet/permPosSave) และ ตามคน (ly='own' · permUserLayers/permUserLayersSave) · Perm.js
 * แถว = PRM_ROWS ช่องของบทบาทพนักงาน · p:key = สิทธิ์ · m:area = ขอบเขต · L = ได้เสมอ · - = ไม่มีข้อนี้
 * X = {perm:{k:{role,pos,own,lock}}, scope:{a:{role,pos,own,lock}}} · Q = ค่าที่แก้ยังไม่บันทึก {perm:{}, scope:{}} (null = ไม่ตั้ง ใช้ชั้นก่อนหน้า) */
var PRM_MN={none:'ไม่เห็น',view:'ดูได้',edit:'แก้ไขได้'};
/* sc = ขอบเขตเสริมของแถว (16 ธ.ค. 2569 · โครงสร้างองค์กร ทั้งหมด/แผนก/ทีม · Access.js ACCESS_XAREAS) · ไม่มีในตารางบทบาท */
function prmUrows(){return PRM_ROWS.map(function(x){return Array.isArray(x)?x:{x:x,v:x.v.split(' ')[0],e:x.e.split(' ')[0],sc:x.sc||''}})}
function prmLv(T,k,id,upto){var P=T.X[k][id];if(!P)return k==='perm'?false:'none';if(k==='perm'&&P.lock)return true;
  var has=T.Q[k]&&Object.prototype.hasOwnProperty.call(T.Q[k],id),q=has?T.Q[k][id]:undefined,nn=function(v){return v!==null&&v!==undefined};
  var pos=T.ly==='pos'?(has?q:P.pos):P.pos,own=T.ly==='own'?(has?q:P.own):null;
  if(upto==='role')return P.role;if(upto==='pos')return nn(pos)?pos:P.role;return nn(own)?own:nn(pos)?pos:P.role}
function prmSOn(T,s,upto){if(s==='L')return true;if(s==='-')return false;var id=s.slice(2);return s.indexOf('p:')===0?!!prmLv(T,'perm',id,upto):prmLv(T,'scope',id,upto)!=='none'}
function prmMode(T,r,upto){return prmSOn(T,r.e,upto)?'edit':prmSOn(T,r.v,upto)?'view':'none'}
function prmRSc(T,r,upto){var m=prmMode(T,r,upto),a='';if(m==='none')return '';if(m==='edit'&&r.e.indexOf('m:')===0)a=r.e.slice(2);else if(r.v.indexOf('m:')===0)a=r.v.slice(2);else if(r.e.indexOf('m:')===0)a=r.e.slice(2);if(!a&&r.sc&&T.X.scope[r.sc])a=r.sc;return a?prmLv(T,'scope',a,upto):''}
function prmIds(r,ve){var o=[];[r.v,r.e].forEach(function(s){if(s.indexOf('p:')===0)o.push(['perm',s.slice(2)]);else if(s.indexOf('m:')===0)o.push(['scope',s.slice(2)])});if(r.sc&&!ve&&A.prmT&&A.prmT.X.scope[r.sc])o.push(['scope',r.sc]);return o}
function prmIsSet(T,r){return prmIds(r).some(function(t){var P=T.X[t[0]][t[1]];if(!P)return false;var q=T.Q[t[0]]&&Object.prototype.hasOwnProperty.call(T.Q[t[0]],t[1])?T.Q[t[0]][t[1]]:(T.ly==='pos'?P.pos:P.own);return q!==null&&q!==undefined})}
function prmIsLk(T,r){var ids=prmIds(r,1);return !ids.length||ids.some(function(t){var P=T.X[t[0]][t[1]];return !P||P.lock})}
function prmOpts(r){var o=['inh'];if(r.v!=='L'&&r.v!=='m:emp')o.push('none');if(r.v!=='-')o.push('view');if(r.e!=='-')o.push('edit');return o}
function prmFit(a,s){var o=PRM_OPT[a]||['self','team','dept','all'],ord=['self','team','dept','all'],i=Math.max(ord.indexOf(s),0);if(o.indexOf(s)>=0&&s!=='none')return s;for(var j=i;j<ord.length;j++)if(o.indexOf(ord[j])>=0)return ord[j];return 'all'}
function prmSetMode(T,r,m){var ids=prmIds(r);if(m==='inh'){ids.forEach(function(t){T.Q[t[0]][t[1]]=null});return}
  var cur=prmRSc(T,r,'all')||PRM_DEF[T.role]||'dept',put=function(s,on){if(s.indexOf('p:')===0)T.Q.perm[s.slice(2)]=on;else if(s.indexOf('m:')===0){var a=s.slice(2);T.Q.scope[a]=on?prmFit(a,cur):'none'}};
  put(r.v,m!=='none');put(r.e,m==='edit')}
function prmSetSc(T,r,s){prmIds(r).forEach(function(t){if(t[0]!=='scope')return;if(prmLv(T,'scope',t[1],'all')!=='none')T.Q.scope[t[1]]=prmFit(t[1],s)})}
function prmQCh(T){var out={perm:{},scope:{}},n=0;['perm','scope'].forEach(function(k){Object.keys(T.Q[k]).forEach(function(id){var P=T.X[k][id];if(!P)return;var o=T.ly==='pos'?P.pos:P.own;o=o===undefined?null:o;if(o!==T.Q[k][id]){out[k][id]=T.Q[k][id];n++}})});out.n=n;return out}
function prmEf(m,s){return '<span class="prm-ef m-'+m+'"><i></i>'+PRM_MN[m]+(s&&m!=='none'?' · '+PRM_SC[s]:'')+'</span>'}
function prmMini(T,r,upto){var m=prmMode(T,r,upto),s=prmRSc(T,r,upto);return '<span class="prm-mini m-'+m+'">'+PRM_MN[m]+(s&&m!=='none'?' · '+PRM_SC[s]:'')+'</span>'}
/* วาดตาราง · el = กล่องที่ใส่ · T = A.prmT */
function prmUT(el){var T=A.prmT;if(!el||!T)return;var rows=prmUrows(),own=T.ly==='own',inhL=own?(T.usePos?'ตามตำแหน่ง':'ตามบทบาท'):'ตามบทบาท',cols=own?6:4,ch=prmQCh(T);
  var head='<thead><tr><th>เมนู</th>'+(own?'<th>บทบาท<small>'+esc(PRM_RN[T.role]||T.role)+'</small></th><th>ตำแหน่ง<small>'+esc(T.posName||'—')+'</small></th><th>ตั้งเฉพาะคนนี้</th>':'<th>สิทธิ์ของตำแหน่งนี้</th>')+'<th>ขอบเขตข้อมูล</th><th>ผลจริง</th></tr></thead>';
  var body=rows.map(function(r,i){if(Array.isArray(r))return '<tr class="prm-sec"><td colspan="'+cols+'">'+esc(r[0])+'</td></tr>';
    var x=r.x,set=prmIsSet(T,r),lk=prmIsLk(T,r),m=set?prmMode(T,r,'all'):'inh',em=prmMode(T,r,'all'),es=prmRSc(T,r,'all'),areas=prmIds(r).filter(function(t){return t[0]==='scope'});
    var chg=prmIds(r).some(function(t){return Object.prototype.hasOwnProperty.call(ch[t[0]],t[1])});
    var seg=lk?'<span class="faint">ปรับไม่ได้</span>':'<span class="prm-seg3 prm-seg4" data-pum="'+i+'">'+prmOpts(r).map(function(o){return '<button data-v="'+o+'" class="'+(o===m?'on m-'+o:'')+'">'+(o==='inh'?inhL:PRM_MN[o])+'</button>'}).join('')+'</span>';
    var sc=!areas.length||em==='none'||!es?'<span class="faint">—</span>':lk||areas.some(function(t){return (T.X.scope[t[1]]||{}).lock})?esc(PRM_SC[es]):'<select class="prm-sc2'+(set?' own':'')+'" data-pus="'+i+'" aria-label="ขอบเขต">'+(PRM_OPT[areas[0][1]]||[]).filter(function(o){return o!=='none'}).map(function(o){return '<option value="'+o+'"'+(o===es?' selected':'')+'>'+PRM_SC[o]+'</option>'}).join('')+'</select>';
    return '<tr class="'+(chg?'prm-chg':set?'prm-own':'')+(x.sub?' prm-subr':'')+'"><td><span class="prm-m"><span class="prm-ic">'+ic(x.ic)+'</span><span><b>'+esc(x.n)+(set?' <em class="prm-set">ตั้งเอง</em>':'')+'</b>'+(x.d?'<small>'+esc(x.d)+'</small>':'')+'</span></span></td>'+
      (own?'<td>'+prmMini(T,r,'role')+'</td><td>'+(T.usePos?prmMini(T,r,'pos'):'<span class="faint">—</span>')+'</td>':'')+'<td>'+seg+'</td><td>'+sc+'</td><td>'+prmEf(em,es)+'</td></tr>'}).join('');
  el.innerHTML='<div class="prm-tw"><table class="prm-ut prm-u2">'+head+'<tbody>'+body+'</tbody></table></div>'+
    '<div class="prm-u2lg"><span>'+prmEf('view','')+' เห็นเมนูและดูข้อมูลตามขอบเขต</span><span>'+prmEf('edit','')+' ดู + เพิ่ม แก้ อนุมัติ ลบ ตามคำอธิบายใต้ชื่อเมนู</span><span><em class="prm-set">ตั้งเอง</em> ต่างจาก'+inhL+'</span></div>'+
    '<div class="prm-usv"><input id="prm-ur" placeholder="เหตุผล (ไม่บังคับ) · เช่น ให้ช่วยจัดตารางงานทั้งแผนก"><button class="btn" id="prm-ux"'+(ch.n?'':' disabled')+'>ยกเลิก</button><button class="btn pri" id="prm-uok"'+(ch.n?'':' disabled')+'>'+(ch.n?'บันทึก ('+ch.n+')':'ยังไม่มีการเปลี่ยน')+'</button></div>';
  el.querySelectorAll('[data-pum]').forEach(function(w){var r=rows[+w.dataset.pum];w.querySelectorAll('button').forEach(function(b){b.onclick=function(){prmSetMode(T,r,b.dataset.v);prmUT(el)}})});
  el.querySelectorAll('[data-pus]').forEach(function(s){s.onchange=function(){prmSetSc(T,rows[+s.dataset.pus],s.value);prmUT(el)}});
  $('#prm-ux').onclick=function(){T.Q={perm:{},scope:{}};prmUT(el)};
  $('#prm-uok').onclick=function(){var btn=this,why=$('#prm-ur').value.trim(),c=prmQCh(T);if(!c.n)return;
    busy(btn,1);var call=T.ly==='pos'?aCall('permPosSave',T.id,c.perm,c.scope,why):aCall('permUserLayersSave',T.id,c.perm,c.scope,why);
    call.then(function(X){toast('บันทึกสิทธิ์แล้ว · มีผลเมื่อคนนั้นโหลดหน้าใหม่');if(T.ly==='pos'){prmTOpen(X,'pos');aCall('permPosList').then(function(L){A.prmPL=L;prmPLDraw()})}else{prmTOpen(X,'own');aCall('permOverview').then(function(d){A.prmX.users=d.users})}}).catch(function(e){busy(btn,0);toast(e.message,1)})}}
function prmTOpen(X,ly){var own=ly==='own',el=$(own?'#prm-ub':'#prm-pb');if(!el)return;
  A.prmT={X:X,ly:ly,Q:{perm:{},scope:{}},id:own?X.emp.id:X.pos.id,role:own?X.emp.role:X.pos.base,usePos:own&&X.emp.use_pos&&!!X.emp.pos_id,posName:own?X.emp.pos:X.pos.name};
  var hd;if(own){var e=X.emp;hd='<div class="prm-uh">'+prmAv({i:e.id,n:e.name},44)+'<span><b>'+esc(e.name)+(e.nick?' ('+esc(e.nick)+')':'')+'</b><small>รหัส '+esc(e.code||'')+(e.pos?' · '+esc(e.pos):'')+'</small></span><span class="sp"></span><span class="prm-chain"><em>บทบาท '+esc(PRM_RN[e.role]||e.role)+'</em>›<em class="p">'+(A.prmT.usePos?'ตำแหน่ง '+esc(e.pos):'ไม่ใช้ตำแหน่ง')+'</em>›<em class="o">ตั้งรายคน</em>=<em class="r">ผลจริง</em></span></div>'+
    (e.role==='admin'?'<div class="prm-tip"><b>ผู้ดูแลระบบได้ทุกข้อเสมอ</b><span>ตั้งรายคนไม่มีผล</span></div>':(e.role==='hr'||e.role==='exec')?'<div class="prm-tip"><b>'+esc(PRM_RN[e.role])+' ใช้ขอบเขตตามบทบาท</b><span>เมนูที่มีขอบเขตข้อมูลปรับรายคนไม่ได้ · ตำแหน่งไม่มีผล</span></div>':'')}
  else{var p=X.pos,pe=X.people||[];hd='<div class="prm-uh"><span><b>'+esc(p.name)+'</b><small>'+p.n+' คน · ค่าเริ่มต้นมาจากบทบาท '+esc(PRM_RN[p.base]||p.base)+'</small></span><span class="sp"></span><span class="prm-avs">'+pe.slice(0,8).map(function(q){return prmAv(q,28)}).join('')+(pe.length>8?'<span class="prm-more">+'+(pe.length-8)+'</span>':'')+'</span></div>'+
    '<div class="prm-tip"><b>มีผลกับทุกคนในตำแหน่งนี้ที่เป็น พนักงาน หัวหน้าทีม หัวหน้าแผนก</b><span>'+(pe.filter(function(q){return !q.on}).length?'HR และผู้บริหารในตำแหน่งนี้ใช้ค่าบทบาท ('+pe.filter(function(q){return !q.on}).length+' คน) · ':'')+(pe.filter(function(q){return q.own}).length?'คนที่ตั้งรายคนไว้ใช้ค่ารายคนก่อน ('+pe.filter(function(q){return q.own}).length+' คน)':'ตั้งรายคนได้ที่แท็บ ตามคน')+'</span></div>'}
  el.innerHTML='<section class="card prm-up">'+hd+'<div id="prm-ut"></div></section>';prmUT($('#prm-ut'))}
/* แท็บ ตามตำแหน่ง */
function prmPos(){var b=$('#prm-body'),S=prmS();
  b.innerHTML='<div class="prm-note">'+ic('help')+'<span>ตั้งสิทธิ์ให้ทุกคนในตำแหน่งเดียวกัน · ลำดับที่ระบบใช้ ตามคน › ตามตำแหน่ง › ตามบทบาท · ตำแหน่งที่ไม่ตั้ง ใช้ค่าตามบทบาทเหมือนเดิม</span></div>'+
    '<div class="prm-pg"><aside class="card prm-pl"><label class="prm-q">'+ic('search')+'<input id="prm-pq" placeholder="ค้นตำแหน่ง เช่น manager" value="'+esc(S.pq||'')+'"></label><div id="prm-pls">'+SK('rows','กำลังโหลด…')+'</div></aside><div id="prm-pb"><section class="card prm-pe faint">เลือกตำแหน่งทางซ้าย</section></div></div>';
  $('#prm-pq').oninput=function(){S.pq=this.value;prmPLDraw()};
  aCall('permPosList').then(function(L){A.prmPL=L;prmPLDraw();if(S.pid)prmPosPick(S.pid)}).catch(function(e){if($('#prm-pls'))$('#prm-pls').innerHTML='<div class="alert">'+esc(e.message)+'</div>'})}
function prmPLDraw(){var el=$('#prm-pls');if(!el)return;var S=prmS(),q=String(S.pq||'').trim().toLowerCase(),L=(A.prmPL||[]).filter(function(p){return !q||String(p.name).toLowerCase().indexOf(q)>=0});
  el.innerHTML=L.length?L.map(function(p){return '<button class="prm-pi'+(S.pid===p.id?' on':'')+'" data-prmpi="'+esc(p.id)+'"><span><b>'+esc(p.name)+'</b><small>'+p.n+' คน · ค่าเริ่มต้น '+esc(PRM_RN[p.base]||p.base)+'</small></span>'+(p.set?'<em>ตั้งเอง '+p.set+'</em>':'')+'</button>'}).join(''):'<div class="faint prm-pe">ไม่พบตำแหน่ง</div>';
  el.querySelectorAll('[data-prmpi]').forEach(function(x){x.onclick=function(){var id=x.dataset.prmpi;if(A.prmT&&A.prmT.ly==='pos'&&prmQCh(A.prmT).n){ask({tone:'warn',title:'ยังไม่บันทึกสิทธิ์ของตำแหน่งเดิม',desc:'เปลี่ยนตำแหน่งแล้วค่าที่แก้ไว้จะหายไป',buttons:[{k:'no',label:'กลับไปบันทึก'},{k:'ok',label:'เปลี่ยนตำแหน่ง',cls:'pri'}]}).then(function(k){if(k==='ok')prmPosPick(id)});return}prmPosPick(id)}})}
function prmPosPick(id){var S=prmS();S.pid=id;prmPLDraw();var el=$('#prm-pb');if(!el)return;el.innerHTML=SK('rows','กำลังโหลด…');
  aCall('permPosGet',id).then(function(X){prmTOpen(X,'pos')}).catch(function(e){if($('#prm-pb'))$('#prm-pb').innerHTML='<div class="alert">'+esc(e.message)+'</div>'})}
