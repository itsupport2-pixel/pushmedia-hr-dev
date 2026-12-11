'use strict';
/* แอปพนักงาน › อนุมัติเอกสาร › อนุมัติหลายรายการพร้อมกัน (11 ธ.ค. 2569 · Figma หน้า 91 · ไอคอนแบบ 1 รายการติ๊ก)
 * ผู้ใช้ขอ: "ติ๊กทีเดียว อนุมัติทั้งหมดเลยได้ไหม" → หน้าเดิม + ปุ่มไอคอน 1 ปุ่ม · กดแล้วช่องติ๊กจึงขึ้น
 * ใช้คำสั่ง decideLeave(id,'ok') ตัวเดิม ทีละใบเรียงกัน → สิทธิ์ ขั้นอนุมัติ แจ้งเตือน และ Audit Log เหมือนกดทีละใบทุกอย่าง
 * ติ๊กรวมเฉพาะ "อนุมัติ" · ไม่อนุมัติ/ส่งกลับ/อนุมัติบางวัน ทำทีละใบเหมือนเดิม · ใบขอยกเลิกวันลา (chg) ต้องเปิดพิจารณา · "เลือกทั้งหมด" ข้ามใบที่มีป้ายเตือน แต่ติ๊กเพิ่มเองได้
 * ปุ่มอยู่ในเนื้อหา ไม่อยู่หัวจอ เพราะเปิดใน LINE หัวจอ (.band) ถูกซ่อน · โหลดหลัง liff-msrun.js · ไม่แก้ไฟล์อื่น */
(function(){
const M={on:false,sel:new Set(),busy:false,res:null};
const ICO='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="6.5" height="6.5" rx="1.6"/><path d="M3.2 17.2l2.1 2.1 4-4.2"/><path d="M13.5 7.2H21M13.5 17.2H21"/></svg>';
const CK='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="y" d="M5.5 12.5l4.2 4.2L18.5 7.8"/><path class="m" d="M6.5 12h11"/></svg>';
const can=a=>!!a.step&&a.status!=="chg";
const rows=()=>L.aps||[],pick=()=>rows().filter(a=>can(a)&&M.sel.has(a.id)),plain=()=>rows().filter(a=>can(a)&&!a.flags.length);
const here=()=>M.on&&curV()==="approve";
const sumD=a=>nd(a.reduce((s,x)=>s+(+x.days_total||0),0));

/* ---------- แถบเมนูล่าง: ซ่อนระหว่างเลือก ---------- */
const _pc=paintChrome;
paintChrome=function(){_pc();chrome()};
function chrome(){if(curV()!=="approve")return;const v=liveView();$("#tabbar").hidden=M.on;if(v)v.classList.toggle("tabbed",!M.on)}
function enter(){M.on=true;M.sel.clear();M.res=null;try{history.pushState({pm:1},"")}catch(x){}repaint();chrome();const v=liveView();if(v)v.scrollTop=0}
function leave(){const r=M.res;M.on=false;M.sel.clear();M.res=null;if(curV()!=="approve")return;repaint();chrome();const v=liveView();if(v)v.scrollTop=0;if(r)loadAps()}
function popHist(){if(history.state&&history.state.pm){S.skipPop=1;history.back()}}
/* ย้อนกลับ (ปุ่มเครื่อง / หัวจอ) = ออกจากโหมดเลือกก่อน ยังไม่ออกจากหน้า · กำลังอนุมัติหรือเปิดแผ่นยืนยันอยู่ = อยู่ที่เดิม */
const _back=back;
back=function(){if(!here())return _back();
  if(M.busy||document.querySelector("#ov .ma-sh")){if(!M.busy)$("#ov").innerHTML="";try{history.pushState({pm:1},"")}catch(x){}return}
  leave()};
const _go=go;
go=function(s){if(s==="approve"){M.on=false;M.sel.clear();M.res=null}return _go(s)};

/* ---------- หน้าจอ ---------- */
const _ap=V.approve;
V.approve=function(){
  if(L.apf!=="wait"){M.on=false;return _ap()}
  if(M.on&&M.res)return resView();
  if(M.on)return selView();
  const h=_ap(),A=L.aps;if(!A||A.filter(can).length<2)return h;
  const s=apSeg();return h.replace(s,()=>s+`<div class="ma-top"><span>รออนุมัติ ${A.length} รายการ</span><button type="button" class="ma-go" data-ma="on" aria-label="เลือกหลายรายการ" title="เลือกหลายรายการ">${ICO}</button></div>`)};
function barHtml(){const n=pick().length,P=plain(),all=rows().filter(can).length,fl=all-P.length,full=n>0&&n===all,left=rows().filter(a=>can(a)&&a.flags.length&&!M.sel.has(a.id)).length;
  const allPlain=P.length>0&&P.every(a=>M.sel.has(a.id));
  return `<button type="button" class="ma-all" role="checkbox" aria-checked="${full?"true":n?"mixed":"false"}" data-ma="all"><i class="ma-ck">${CK}</i><span><b>${n?`เลือกแล้ว ${n} รายการ`:"เลือกทั้งหมด"}</b><small>${!n?"แตะการ์ดเพื่อเลือกทีละใบ":allPlain&&left?`อีก ${left} รายการมีป้ายเตือน ติ๊กเพิ่มเองได้`:`จากทั้งหมด ${rows().length} รายการ`}</small></span></button><button type="button" class="ma-x" data-ma="off">ยกเลิก</button>`}
const footHtml=()=>{const n=pick().length;return `<button type="button" class="btn pri" data-ma="ask" ${n?"":"disabled"}>${n?`อนุมัติ ${n} รายการ`:"เลือกรายการก่อน"}</button>`};
function selView(){const A=L.aps;setTimeout(loadPav,0);
  if(!A)return band("อนุมัติเอกสาร")+`<div class="pad"><div class="skel" style="height:60px"></div><div class="skel" style="height:120px"></div></div>`;
  return band("อนุมัติเอกสาร")+`<div class="pad"><div class="ma-bar">${barHtml()}</div>${A.map(a=>{const c=can(a),on=c&&M.sel.has(a.id);
    return `<button type="button" class="ap ma-c" ${c?`role="checkbox" aria-checked="${on}" data-mac="${esc(a.id)}"`:`data-apopen="${esc(a.id)}"`}><div class="ma-h"><i class="ma-ck${c?"":" no"}">${c?CK:""}</i><div class="ava av-sm" data-pav="${esc(a.employee_id)}">${AVA}</div><div style="flex:1;min-width:0"><b style="font-weight:600">${esc(a.employee)}</b><div class="cap">${esc(a.team)} · ยื่น ${fAt(a.created_at)}</div></div></div>
     <div class="r"><span>ประเภท</span><span>${esc(a.type)}${c?"":" · ขอยกเลิก"}</span></div><div class="r"><span>วันที่</span><span>${rangeTxt(a.date_from,a.date_to)} · ${nd(a.days_total)}</span></div>
     ${a.edited||a.flags.length?`<div class="ma-f">${a.edited?'<span class="chip c-blue mini">แก้ไขแล้ว</span>':""}${a.flags.map(x=>`<span class="chip c-red mini">${esc(x.split(" ·")[0])}</span>`).join("")}</div>`:""}${c?"":`<span class="ma-o">ต้องเปิดพิจารณาทีละใบ ›</span>`}</button>`}).join("")||`<div class="empty">ไม่มีเอกสารในรายการนี้</div>`}</div><div class="foot ma-foot">${footHtml()}</div>`}
/* ติ๊ก = แก้เฉพาะจุด ไม่วาดหน้าใหม่ (รูปไม่กะพริบ · ตำแหน่งเลื่อนไม่ขยับ) */
function paintSel(){const v=liveView();if(!v)return;v.querySelectorAll("[data-mac]").forEach(b=>b.setAttribute("aria-checked",M.sel.has(b.dataset.mac)));const b=v.querySelector(".ma-bar"),f=v.querySelector(".ma-foot");if(b)b.innerHTML=barHtml();if(f)f.innerHTML=footHtml()}
const line=(a,r)=>`<div class="ma-l"><div><b>${esc(a.employee)}</b><span>${esc(a.type)} · ${rangeTxt(a.date_from,a.date_to)}</span></div>${r}</div>`;
function askSheet(){const A=pick();if(!A.length)return;
  sheet(`<h3 class="ma-sh">ยืนยันการอนุมัติ</h3><div class="ma-tb">${A.map(a=>line(a,`<em>${nd(a.days_total)}</em>`)+(a.flags.length?`<div class="ma-w">${a.flags.map(x=>esc(x.split(" ·")[0])).join(" · ")}</div>`:"")).join("")}</div><div class="ma-sum"><b>รวม ${A.length} รายการ</b><b>${sumD(A)}</b></div><span class="cap" style="text-align:center">ระบบแจ้งผลให้ผู้ขอแต่ละคนทาง LINE</span><button type="button" class="btn pri" data-ma="run">ยืนยันอนุมัติ</button><button type="button" class="btn out" data-dclose>กลับไปแก้ไข</button>`)}
function progress(i,n){$("#ov").innerHTML=`<div class="scrim" style="inset:0"></div><div class="sheetm" role="dialog" aria-modal="true" aria-live="polite"><div class="grab"></div><h3 class="ma-sh">กำลังอนุมัติ ${i} จาก ${n}</h3><div class="ma-pg"><i style="width:${Math.round(i/n*100)}%"></i></div><span class="cap" style="text-align:center">อย่าปิดหน้านี้จนกว่าจะเสร็จ</span></div>`}
async function run(){if(M.busy)return;if(VA){toast("โหมดดูในมุมมอง · ดูได้อย่างเดียว อนุมัติไม่ได้");return}   // มุมมองพนักงานจากหลังบ้าน: เห็นทุกขั้นเหมือนแอปจริง แต่ไม่ส่งคำสั่ง
  const A=pick();if(!A.length)return;M.busy=true;const out=[];let net=false;
  for(let i=0;i<A.length;i++){const a=A[i];
    if(net){out.push({a,err:"ยังไม่ได้ส่ง เพราะอินเทอร์เน็ตสะดุด"});continue}
    progress(i+1,A.length);
    try{const r=await api("decideLeave",a.id,"ok","",[]);out.push({a,st:r.status})}
    catch(e){if(DOWN_RE.test(e.message)){net=true;out.push({a,err:"อินเทอร์เน็ตสะดุด ตรวจผลในรายการอีกครั้ง"})}else out.push({a,err:/ไม่ได้รอคุณพิจารณา/.test(e.message)?"ผู้ขอยกเลิก หรือมีคนพิจารณาไปก่อนแล้ว":e.message})}}
  M.busy=false;$("#ov").innerHTML="";M.sel.clear();M.res=out;loadLeave(true).catch(()=>{});
  if(curV()==="approve"){repaint();chrome();const v=liveView();if(v)v.scrollTop=0}}
const CHIP={ok:["อนุมัติแล้ว","c-green"],hr:["รอ HR","c-orange"],mgr:["รอหัวหน้าแผนก","c-orange"]};
function resView(){const R=M.res,ok=R.filter(x=>!x.err),no=R.filter(x=>x.err);
  return band("อนุมัติเอกสาร")+`<div class="pad"><div class="fcard ma-r"><b>อนุมัติแล้ว ${ok.length}${no.length?` จาก ${R.length}`:""} รายการ</b>${ok.length?`<span class="cap">แจ้งผู้ขอทาง LINE แล้ว</span>`:""}</div>
   ${no.map(x=>`<div class="fcard ma-r"><b class="bad">${esc(x.a.employee)} · ไม่สำเร็จ</b><span class="cap">${esc(x.a.type)} · ${rangeTxt(x.a.date_from,x.a.date_to)}</span><span class="cap">${esc(x.err)}</span></div>`).join("")}
   ${ok.length?`<div class="fcard ma-tb in">${ok.map(x=>{const c=CHIP[x.st]||CHIP.ok;return line(x.a,`<span class="chip ${c[1]} mini">${c[0]}</span>`)}).join("")}</div>`:""}</div><div class="foot ma-foot"><button type="button" class="btn pri" data-ma="off">กลับไปรายการรออนุมัติ</button></div>`}

document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ma],[data-mac]");if(!b||b.disabled)return;const k=b.dataset.ma,id=b.dataset.mac;
  if(id){if(M.sel.has(id))M.sel.delete(id);else M.sel.add(id);paintSel();return}
  if(k==="on")return enter();
  if(k==="off"){leave();popHist();return}
  if(k==="all"){const P=plain();if(!P.length&&!pick().length){toast("ทุกรายการมีป้ายเตือน กรุณาติ๊กทีละใบ");return}if(P.every(a=>M.sel.has(a.id)))M.sel.clear();else P.forEach(a=>M.sel.add(a.id));paintSel();return}
  if(k==="ask")return askSheet();
  if(k==="run")run();
});
const css=document.createElement("style");css.textContent=`.ma-top{display:flex;align-items:center;justify-content:space-between;padding-left:2px;font-size:14px;color:var(--text-2)}
.ma-go{width:44px;height:40px;border-radius:10px;background:#fff;box-shadow:var(--sh-2);display:grid;place-items:center;color:var(--text)}.ma-go svg.i{stroke-width:1.8}.ma-go:active{transform:scale(.95)}
.ma-bar{display:flex;align-items:center;background:#fff;border-radius:10px;box-shadow:var(--sh-2);position:sticky;top:10px;z-index:4}html:not(.in-line) .ma-bar{top:62px}.ma-bar::before{content:"";position:absolute;z-index:-1;left:-16px;right:-16px;top:-18px;height:calc(50% + 18px);background:var(--bg)}.ma-bar::after{content:"";position:absolute;z-index:-1;inset:0;background:#fff;border-radius:10px}
.ma-all{flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:8px 0 8px 16px;text-align:left}.ma-all b{display:block;font-size:15px;font-weight:600}.ma-all small{display:block;font-size:12.5px;color:var(--text-2)}
.ma-x{padding:12px 16px;font-size:14px;font-weight:600}
.ma-ck{width:22px;height:22px;flex:none;border-radius:6px;border:1.5px solid #B4B8BF;background:#fff;display:grid;place-items:center}.ma-ck svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.ma-ck path{display:none}.ma-ck.no{visibility:hidden}
[aria-checked="true"]>.ma-ck,[aria-checked="true"]>.ma-h>.ma-ck,[aria-checked="mixed"]>.ma-ck{background:var(--text);border-color:var(--text)}[aria-checked="true"] .ma-ck .y,[aria-checked="mixed"] .ma-ck .m{display:block}
.ma-c{text-align:left;width:100%}.ma-c[aria-checked="true"]{box-shadow:inset 0 0 0 1.5px var(--text),var(--sh)}.ma-h{display:flex;gap:12px;align-items:center}.ma-c .r,.ma-f,.ma-o{padding-left:34px}.ma-f{display:flex;gap:6px;flex-wrap:wrap}.ma-o{font-weight:600;font-size:14px}
.ma-foot{margin-top:auto}.ma-foot .btn:disabled{opacity:.7;box-shadow:none}
.ma-tb{max-height:46vh;overflow-y:auto;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.ma-tb.in{border:0;max-height:none;gap:0;padding:6px 16px}
.ma-l{display:flex;align-items:center;gap:12px;padding:8px 0}.ma-l+.ma-l,.ma-w+.ma-l{border-top:1px solid #EDEDED}.ma-l>div{flex:1;min-width:0}.ma-l b{display:block;font-size:15px;font-weight:600}.ma-l>div span{display:block;font-size:13px;color:var(--text-2)}.ma-l em{font-style:normal;font-size:14px;white-space:nowrap}
.ma-w{font-size:12.5px;color:var(--red);padding:0 0 8px;margin-top:-4px}.ma-sum{display:flex;justify-content:space-between;font-size:14px}.ma-sum b{font-weight:600}
.ma-pg{height:6px;border-radius:99px;background:#EDEDED;overflow:hidden}.ma-pg i{display:block;height:100%;border-radius:99px;background:var(--text);transition:width .3s}
.ma-r{gap:2px!important;padding:16px}.ma-r b{font-size:18px;font-weight:600}.ma-r b.bad{font-size:15px;color:var(--red)}`;
document.head.appendChild(css);
})();
