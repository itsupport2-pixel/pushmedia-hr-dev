'use strict';
/* แอปพนักงาน › อนุมัติเอกสาร › แท็บ "สรุปเดือน" (5 ธ.ค. 2569 ผู้ใช้สั่ง: "รายงานประจำเดือนที่ส่งให้อนุมัติ ตอนนี้มีแค่บน laptop ให้ดูได้ผ่านมือถือและอนุมัติได้")
 * ผู้ใช้เลือก: ดู + อนุมัติส่งอย่างเดียว (ตัดคนออกยังทำบน laptop) · เฉพาะ HR / ผู้ดูแลระบบ (เซิร์ฟเวอร์ตรวจสิทธิ์ซ้ำใน msGet / msSend)
 * ข้อมูล: approvalCenter('pending') kind ms_run = รอบที่รออนุมัติ · รายละเอียด msGet(ym) · อนุมัติ = msSend(runId) ตัวเดียวกับหลังบ้าน
 * แท็บ "เข้าระบบ" แสดงเฉพาะคำขอเชื่อม LINE / อุปกรณ์ (เดิมรอบสรุปเดือนปนเข้ามาพร้อมปุ่มอนุญาตอุปกรณ์ที่กดแล้วใช้ไม่ได้)
 * โหลดหลัง liff-leave.js · ไม่แก้ไฟล์อื่น */
(function(){
const MSR={list:null,run:{}},TH=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
const CAT=[["lv","ลา","#7C3AED","#F5F3FF"],["ab","ขาดงาน","#DC2626","#FEF2F2"],["ta","แก้ไขเวลา","#EA580C","#FFF7ED"]];
const ymTh=ym=>TH[+ym.slice(5,7)-1]+" "+(+ym.slice(0,4)+543);
const isMs=()=>typeof isHRme==="function"&&isHRme();
/* แท็บ: เพิ่ม "สรุปเดือน" ให้ HR · แท็บเข้าระบบเหลือเฉพาะเชื่อม LINE / อุปกรณ์ */
const _seg=apSeg;
apSeg=function(){const h=_seg();if(!isMs())return h;const on=L.apf==="ms";
  return h.replace(/<\/div>$/,`<button type="button" data-apf="ms" aria-pressed="${on}" style="font-size:13px;white-space:nowrap">สรุปเดือน</button></div>`)};
const _load=loadAps;
loadAps=function(){
  if(L.apf==="ms"){L.aps=[];MSR.list=null;return api("approvalCenter","pending").then(d=>{MSR.list=(d.items||[]).filter(x=>x.kind==="ms_run");if(curV()==="approve")repaint()}).catch(e=>{MSR.list=[];toast(e.message);if(curV()==="approve")repaint()})}
  if(L.apf==="acc"){L.aps=null;return api("approvalCenter","pending").then(d=>{if(L.apf!=="acc")return;L.aps=d.items.filter(x=>x.kind==="line"||x.kind==="device");if(curV()==="approve")repaint()}).catch(e=>toast(e.message))}
  return _load()};
const _ap=V.approve;
V.approve=function(){if(L.apf!=="ms")return _ap();const A=MSR.list;
  return band("อนุมัติเอกสาร")+`<div class="pad">${apSeg()}${!A?`<div class="skel" style="height:120px"></div>`:A.length?A.map(x=>`<button class="ap" data-act="go:msrun:${esc(x.ym)}" style="text-align:left;width:100%"><div style="display:flex;gap:12px;align-items:center"><div class="msr-ic">${MSR_IC}</div><div style="flex:1;min-width:0"><b style="font-weight:600">${esc("สรุปเดือน "+ymTh(String(x.ym).slice(0,7))+(x.test?" · ทดสอบ":""))}</b><div class="cap">${esc(String(x.title).replace(/^.*?สรุปเดือน [^·]+· /,""))}</div><div class="cap">เตรียมเมื่อ ${esc(String(x.created_at||"").slice(0,16).replace("T"," "))}</div></div><span class="chip c-orange mini">${esc(x.statusText)}</span></div><span style="color:var(--blue);font-weight:600;font-size:14px">ตรวจและอนุมัติส่ง ›</span></button>`).join(""):`<div class="empty">ไม่มีสรุปประจำเดือนที่รออนุมัติ</div>`}</div>`};
const MSR_IC='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>';
/* รายละเอียดรอบ: ตัวเลขบริษัท + Top 10 ทุกหมวด + ผู้รับ + ปุ่มอนุมัติส่ง */
function msrLoad(ym,force){if(MSR.run[ym]&&!force)return;MSR.run[ym]={loading:1};api("msGet",ym).then(d=>{MSR.run[ym]=d;if(curV()==="msrun")repaint()}).catch(e=>{MSR.run[ym]={err:e.message};if(curV()==="msrun")repaint()})}
V.msrun=ym=>{const D=MSR.run[ym];if(!D||D.loading){msrLoad(ym);return band("สรุปประจำเดือน")+`<div class="pad"><div class="skel" style="height:240px;border-radius:18px"></div></div>`}
  if(D.err)return band("สรุปประจำเดือน")+`<div class="pad"><div class="empty">${esc(D.err)}</div></div>`;
  const run=D.run;if(!run)return band("สรุปประจำเดือน")+`<div class="pad"><div class="empty">ยังไม่ได้เตรียมข้อมูลเดือนนี้</div></div>`;
  const dd=run.data||{},co=dd.company||{},it=run.items||[],cats=dd.cats||[],sent=run.status==="sent",go2=it.filter(x=>!x.excluded&&x.line).length,noL=it.filter(x=>!x.line).length,exN=it.filter(x=>x.excluded).length,mt=(run.mail_to||[]).length;
  const kv=(l,v,s)=>`<div class="msr-k"><small>${l}</small><b>${v}</b>${s?`<span>${s}</span>`:""}</div>`;
  let h=`<div class="pad" style="gap:14px;padding-bottom:120px"><div class="fcard" style="gap:10px"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:17px">สรุปเดือน ${esc(ymTh(run.ym.slice(0,7)))}${run.test?" · ทดสอบ":""}</b><span class="sp" style="flex:1"></span><span class="chip ${sent?"c-green":"c-orange"} mini">${sent?"ส่งแล้ว":run.status==="skipped"?"ไม่ส่งรอบนี้":"รอ HR อนุมัติส่ง"}</span></div>
   <div class="msr-g">${kv("อัตรามาทำงาน",co.rate==null?"—":co.rate+"%",co.ratePrev==null?"":"เดือนก่อน "+co.ratePrev+"%")}${kv("ขาดงานรวม",(co.abs||0)+" วัน","เดือนก่อน "+(co.absPrev||0))}${kv("ลารวม",(co.lv||0)+" วัน","เดือนก่อน "+(co.lvPrev||0))}${co.ta!=null&&cats.indexOf("ta")>=0?kv("แก้ไขเวลารวม",co.ta+" วัน","เดือนก่อน "+(co.taPrev||0)):""}</div>
   <div class="cap">${co.n||0} คนที่ต้องลงเวลา · ข้อมูล ${esc(dd.from||"")} ถึง ${esc(dd.to||"")} · เตรียมเมื่อ ${esc(String(run.prepared_at||"").slice(0,16).replace("T"," "))}</div></div>`;
  CAT.forEach(c=>{if(cats.indexOf(c[0])<0||!dd[c[0]])return;const L2=it.filter(x=>x[c[0]+"_rank"]).sort((a,b)=>a[c[0]+"_rank"]-b[c[0]+"_rank"]);
    h+=`<div class="fcard" style="gap:6px"><div class="msr-h"><span class="msr-dot" style="background:${c[2]}"></span>Top ${dd.topn||10} ${c[1]} <span class="cap">${L2.length} คน</span></div>${L2.length?L2.map(x=>{const st=(x.st||{})[c[0]];return `<div class="msr-row${x.excluded?" off":""}"><span class="msr-n" style="color:${c[2]}">${x[c[0]+"_rank"]}</span><div style="flex:1;min-width:0"><b>${esc(x.name)}</b><div class="cap">${esc(x.code)} · ${esc(x.team||x.dept||"")}${x.excluded?" · ไม่ส่ง: "+esc(x.ex_reason||""):!x.line?" · ยังไม่เชื่อม LINE":""}</div>${st>1?`<div class="msr-st">ต่อเนื่อง ${st} เดือน</div>`:""}</div><div class="msr-v" style="color:${c[2]};background:${c[3]}">${x[c[0]+"_v"]}<small> วัน</small><span>สะสม ${x[c[0]+"_tot"]}</span></div></div>`}).join(""):`<div class="cap">ไม่มีคนติดอันดับ</div>`}</div>`});
  h+=`<div class="fcard" style="gap:8px"><div class="msr-h">เมื่อกดอนุมัติ ระบบจะส่ง</div><div class="msr-r"><span>อีเมลผู้บริหาร</span><span>${mt} ฉบับ${mt?"":" · ยังไม่มีผู้รับ"}</span></div><div class="msr-r"><span>LINE รายคน</span><span>${go2} คน</span></div>${noL?`<div class="msr-r"><span>ยังไม่เชื่อม LINE</span><span>${noL} คน · HR แจ้งเอง</span></div>`:""}${exN?`<div class="msr-r"><span>HR ตัดออก (ไม่ส่ง)</span><span>${exN} คน</span></div>`:""}<div class="cap">ตัดคนออกหรือดูตัวอย่างการ์ด ทำได้ที่หลังบ้าน (รายงาน › สรุปรายเดือน)</div></div></div>`;
  const foot=!sent&&run.status==="prepared"?`<div class="foot"><button class="btn pri" data-msrsend="${esc(run.id)}|${esc(run.ym)}">อนุมัติและส่ง</button></div>`:"";
  return band("สรุปเดือน "+esc(ymTh(run.ym.slice(0,7))))+h+foot};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-msrsend],[data-msrok]");if(!b)return;const d=b.dataset;
  if(d.msrsend){const [id,ym]=d.msrsend.split("|"),D=MSR.run[ym],it=((D||{}).run||{}).items||[],n=it.filter(x=>!x.excluded&&x.line).length,mt=(((D||{}).run||{}).mail_to||[]).length;
    sheet(`<h3>อนุมัติและส่งสรุปเดือน ${esc(ymTh(ym.slice(0,7)))}?</h3><span class="cap" style="text-align:center">ส่งอีเมลผู้บริหาร ${mt} ฉบับ + LINE ถึงพนักงาน ${n} คน ทันที · ส่งแล้วแก้ไขหรือคำนวณใหม่ไม่ได้</span><button class="btn pri" data-msrok="${esc(id)}|${esc(ym)}">ยืนยันส่ง</button><button class="btn out" data-dclose>ยังไม่ส่ง</button>`);return}
  if(d.msrok){const [id,ym]=d.msrok.split("|");b.disabled=true;api("msSend",id).then(r=>{const ov=document.getElementById("ov");if(ov)ov.innerHTML="";const s=(r&&r.sent)||{};toast(r&&r.flow?"ส่งตาม Workflow แล้ว":"ส่งแล้ว · LINE "+(s.line||0)+" คน · อีเมล "+(s.mail||0)+" ฉบับ");MSR.list=null;msrLoad(ym,true);repaint()}).catch(er=>{b.disabled=false;toast(er.message)});return}
});
const css=document.createElement("style");css.textContent=`.msr-ic{width:40px;height:40px;border-radius:12px;background:#EEF2F8;color:#1B3A6B;display:grid;place-items:center;flex:0 0 40px}
.msr-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.msr-k{background:#F6F7F9;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}.msr-k small{font-size:12px;color:#6B7280}.msr-k b{font-size:19px}.msr-k span{font-size:11.5px;color:#9CA3AF}
.msr-h{display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px}.msr-h .cap{font-weight:400;margin-left:auto}.msr-dot{width:10px;height:10px;border-radius:3px;flex:0 0 10px}
.msr-row{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid #F0F0F2}.msr-row.off{opacity:.5}.msr-row b{font-weight:600;font-size:14.5px}.msr-n{width:22px;text-align:center;font-weight:700;font-size:15px}
.msr-st{display:inline-block;margin-top:3px;font-size:11.5px;font-weight:700;color:#B45309;background:#FFFBEB;border-radius:6px;padding:1px 6px}
.msr-r{display:flex;justify-content:space-between;gap:12px;font-size:14.5px;padding:4px 0}.msr-r span:first-child{color:#6B7280}.msr-r span:last-child{font-weight:600;text-align:right}
.msr-v{min-width:64px;text-align:center;border-radius:10px;padding:6px 8px;font-weight:700;font-size:17px;line-height:1.1}.msr-v small{font-size:11px;font-weight:600}.msr-v span{display:block;font-size:10.5px;font-weight:500;opacity:.8;margin-top:2px}`;
document.head.appendChild(css);
})();
