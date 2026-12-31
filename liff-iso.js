'use strict';
/* แอปพนักงาน (liff.html) · เอกสารคุณภาพ ISO (30 ธ.ค. 2569 · Figma PMHR หน้า 118 M00 M01 M02 M04 · หลังบ้าน app-cf/src/iso.js · ตรวจสิทธิ์ isoAuth)
 * หน้า: isol (รายการ · ต้องอ่าน / ทั้งหมด / รอฉันอนุมัติ) · isod:<id> (อ่าน + รับทราบ) · isoap:<id> (ตรวจ/อนุมัติ)
 * ทางเข้า: แถว "เอกสารคุณภาพ ISO" ในหน้าเอกสาร (เฉพาะคนที่เห็นเมนู ISO · ช่วงทดลอง) · ไม่แตะหน้าลงเวลา/todayInfo
 * สิทธิ์เช็กด้วย isoBoot (ไม่มีสิทธิ์ = จำไว้ 1 ชั่วโมงใน LS "iso" ไม่ถามซ้ำ) · ไม่มีสิทธิ์ = ไม่มีแถว · โทนเดิมของแอป (ดำ ขาว เทา) · M03 แจ้งปัญหา = Phase 6 */
(function(){
const I={b:null,l:{},at:0,g:{},tab:"read",busy:false};
Object.assign(TITLE,{isol:"เอกสาร ISO",isod:"เอกสาร ISO",isoap:"อนุมัติเอกสาร ISO",isonc:"แจ้งปัญหาคุณภาพ",isonl:"เรื่องที่ฉันแจ้ง"});NOTAB.push("isod","isoap","isonc","isonl");
P.isoShield='<path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
P.isoFile='<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v5h5M9 13h6M9 17h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
const MO=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
const dt=d=>{d=String(d||"").slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(d)?`${+d.slice(8,10)} ${MO[+d.slice(5,7)-1]} ${+d.slice(0,4)+543}`:"-"};
const rev=n=>"Rev "+String(n==null?0:n).padStart(2,"0");

const CK='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';
const kv=(a,b)=>`<div class="kv"><span style="flex:none;width:96px;color:var(--text-2)">${a}</span><b style="font-weight:500">${b}</b></div>`;
const blk=`<span class="chip mini" style="background:#141414;color:#fff">`;
/* สิทธิ์ + ตัวเลข: isoBoot · ไม่มีสิทธิ์ (error) = ซ่อนแถว แล้วจำไว้ทั้งวันไม่ถามซ้ำ */
function boot0(force){const c=LS.get("iso");if(!force&&c&&!c.on&&Date.now()-(c.t||0)<3600e3){I.b=null;return Promise.resolve(null)}
  return api("isoBoot").then(b=>{b.nc=(b.todo||[]).filter(t=>t.nc);b.todo=(b.todo||[]).filter(t=>!t.nc&&!t.kind);b.n.todo=b.todo.length;I.b=b;LS.set("iso",{t:Date.now(),on:1});return b}).catch(()=>{I.b=null;LS.set("iso",{t:Date.now(),on:0});return null})}
function load(force){const k=I.tab==="read"?"unread":"";if(I.l[k]&&!force&&Date.now()-I.at<60000)return Promise.resolve(I.l[k]);
  return api("isoList",{st:k}).then(r=>{I.l[k]=(r.rows||[]).filter(d=>d.eff_rev!=null&&d.st!=="obsolete");I.at=Date.now();return I.l[k]})}
const getDoc=id=>api("isoGet",{id}).then(g=>{I.g[id]=g;return g});
/* ปุ่มย้อนกลับไม่เรียก onEnter → หน้าที่ยังไม่มีข้อมูลสั่งโหลดเอง (ครั้งเดียวต่อเรื่อง) แล้ววาดใหม่ถ้ายังอยู่หน้าเดิม */
const pend={};const need=(k,p)=>{if(pend[k])return;pend[k]=1;const at=cur();setTimeout(()=>p().then(()=>{pend[k]=0;if(cur()===at)repaint()}).catch(er=>{pend[k]=0;toast(er.message)}),0)};
const wrapReq=()=>{if(I.wr||typeof V.req!=="function")return;I.wr=1;V.req=(f=>()=>{const h=f();if(!I.b)return h;const n=I.b.n.unread+I.b.n.todo;
  const row=`<button class="mrow" data-isogo="isol">${ic("isoShield")}<span>เอกสารคุณภาพ ISO</span>${n?`${blk}${I.b.n.todo?"รอคุณ "+I.b.n.todo:"ต้องอ่าน "+I.b.n.unread}</span>`:""}<span class="chev">${ic("chevR")}</span></button>`;
  const i=h.indexOf('data-act="go:mreq"');if(i<0)return h;const j=h.lastIndexOf("<button",i);return h.slice(0,j)+row+h.slice(j)})(V.req)};   /* V.req มาจาก liff-leave.js ที่โหลดทีหลัง → ห่อตอน boot · วางต่อจาก "เอกสารของฉัน" (Figma M00) */

/* M01 รายการ */
V.isol=()=>{const b=I.b;if(!b){need("b",()=>boot0(true));return band("เอกสาร ISO")+loadingV()}if(I.tab==="todo"&&!b.todo.length)I.tab="read";
  const T=[["read","ต้องอ่าน"+(b.n.unread?" "+b.n.unread:"")],["all","ทั้งหมด"]];if(b.todo.length)T.push(["todo","รอฉันอนุมัติ "+b.todo.length]);
  const seg=`<div class="seg" style="background:#EDEDED">${T.map(x=>`<button type="button" data-isot="${x[0]}" aria-pressed="${I.tab===x[0]}">${x[1]}</button>`).join("")}</div>`;
  let body;
  if(I.tab==="todo")body=b.todo.map(t=>`<button class="card" data-isogo="isoap:${esc(t.id)}" style="display:flex;align-items:center;gap:12px;padding:14px 16px;width:100%;text-align:left"><span style="flex:none;width:36px;height:36px;border-radius:10px;background:#F1F1F1;display:flex;align-items:center;justify-content:center">${ic("isoFile")}</span><span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px"><span class="cap" style="font-weight:600">${esc(t.code)} · ${rev(t.rev)}</span><b style="font-size:15.5px">${esc(t.title)}</b><span class="cap">${t.step?"ขั้น "+t.step+" · ":""}${esc(t.role)} · ส่งเมื่อ ${dt(t.at)}</span></span>${ic("chevR")}</button>`).join("")||`<div class="empty">ไม่มีเอกสารที่รอคุณ</div>`;
  else{const L=I.l[I.tab==="read"?"unread":""];if(!L)need("l"+I.tab,()=>load());if(!L)return band("เอกสาร ISO")+`<div class="pad">${seg}</div>`+loadingV();
    body=L.length?L.map(d=>`<button class="card" data-isogo="isod:${esc(d.id)}" style="display:flex;align-items:center;gap:12px;padding:14px 16px;width:100%;text-align:left"><span style="flex:none;width:36px;height:36px;border-radius:10px;background:#F1F1F1;display:flex;align-items:center;justify-content:center">${ic("isoFile")}</span><span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px"><span class="cap" style="font-weight:600">${esc(d.code)}</span><b style="font-size:15.5px">${esc(d.title)}</b><span class="cap">${d.eff_rev==null?"ยังไม่มีผล":rev(d.eff_rev)+" · มีผล "+dt(d.eff_date)}</span></span>${d.read===false?`${blk}ต้องอ่าน</span>`:d.read?ic("check","color:#141414"):""}</button>`).join(""):`<div class="empty">${I.tab==="read"?"อ่านครบทุกเอกสารแล้ว":"ยังไม่มีเอกสารที่มีผลใช้งาน"}</div>`}
  const ncb=`<div style="display:flex;gap:10px"><button class="btn out" data-isogo="isonc" style="flex:1;height:44px">แจ้งปัญหาคุณภาพ</button><button class="btn out" data-isogo="isonl" style="flex:1;height:44px">เรื่องที่ฉันแจ้ง${b.nc&&b.nc.length?" · รอคุณ "+b.nc.length:""}</button></div>`;
  return band("เอกสาร ISO")+`<div class="pad">${ncb}${seg}${body}<div class="cap" style="text-align:center">เห็นเฉพาะฉบับที่มีผลใช้งาน · ช่วงทดลอง</div><div style="height:96px"></div></div>`};

/* M02 อ่าน + รับทราบ */
V.isod=id=>{const g=I.g[id];if(!g){need("g"+id,()=>getDoc(id));return band("เอกสาร ISO")+loadingV()}const d=g.d,eff=g.revs.filter(r=>r.st==="effective")[0];
  const files=eff?eff.files:[];
  return band(esc(d.code))+`<div class="pad">`+
   `<div class="card" style="padding:16px;display:flex;flex-direction:column;gap:6px"><b style="font-size:17px">${esc(d.title)}</b><span class="cap">${d.eff_rev==null?"ยังไม่มีผล":rev(d.eff_rev)+" · มีผล "+dt(d.eff_date)} · ${esc(d.dept_code==="GEN"?"ส่วนกลาง":"แผนก "+(d.dept||d.dept_code))}</span>`+
   `<div style="display:flex;gap:6px;flex-wrap:wrap">${d.st==="obsolete"?`<span class="chip mini">ยกเลิกใช้</span>`:`${blk}มีผล</span>`}${g.acked?`<span class="chip c-green mini">รับทราบแล้ว</span>`:""}</div></div>`+
   `<div class="dl">${kv("ประเภท",esc(d.type))+kv("ข้อกำหนด",esc(d.clauses||"-"))+kv("ทบทวนถัดไป",esc(dt(d.next_review)))}</div>`+
   (eff&&eff.note?`<div class="card" style="padding:14px 16px;font-size:14.5px;line-height:1.6"><b>การเปลี่ยนแปลงฉบับนี้</b><div class="cap" style="margin-top:4px;white-space:pre-wrap">${esc(eff.note)}</div></div>`:"")+
   `<div class="card" style="padding:6px 16px">${files.length?files.map(f=>`<button type="button" data-isof="${esc(id)}|${esc(f.k)}|${eff.rev}" style="display:flex;align-items:center;gap:10px;width:100%;padding:12px 0;background:none;border:0;border-bottom:1px solid var(--line);text-align:left;font-size:15px">${ic("isoFile")}<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-decoration:underline">${esc(f.name)}</span>${ic("chevR")}</button>`).join(""):`<div class="cap" style="padding:10px 0">ไม่มีไฟล์</div>`}</div>`+
   (g.can.ack?`<label style="display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border:1.5px solid #D5DAE1;border-radius:14px;background:#fff"><input type="checkbox" id="iso-ck" style="position:absolute;opacity:0;width:1px;height:1px"><span id="iso-box" aria-hidden="true" style="flex:none;width:24px;height:24px;border:2px solid #141414;border-radius:7px;display:flex;align-items:center;justify-content:center;margin-top:1px"></span><span style="font-size:14.5px;line-height:1.55">ฉันอ่านและเข้าใจเอกสารนี้แล้ว</span></label>`+
     `<div class="cap">กดรับทราบแล้ว ระบบบันทึกชื่อ ตำแหน่ง และเวลาที่รับทราบ</div>`:"")+
   `<div style="display:flex;gap:10px">${files.length?`<button class="btn out" data-isof="${esc(id)}|${esc(files[0].k)}|${eff.rev}" style="flex:1;height:46px">เปิดไฟล์เต็ม</button>`:""}${g.can.ack?`<button class="btn pri" id="iso-ack" data-isoack="${esc(id)}" disabled style="flex:1;height:46px">รับทราบ</button>`:""}</div>`+
   `<div style="height:96px"></div></div>`};

/* M04 ตรวจ/อนุมัติ */
V.isoap=id=>{const g=I.g[id];if(!g){need("g"+id,()=>getDoc(id));return band("อนุมัติเอกสาร ISO")+loadingV()}const d=g.d,cur=g.revs.filter(r=>r.rev===d.cur_rev)[0]||{},st=(cur.steps||[])[cur.cur||0],c=g.can;
  const files=cur.files||[],RN=(I.b&&I.b.roleNames)||{};
  return band("อนุมัติเอกสาร ISO")+`<div class="pad">`+
   `<div class="card" style="padding:0;overflow:hidden"><div style="background:#141414;color:#fff;padding:10px 16px;display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600">${ic("isoShield","width:18px;height:18px")}ระบบคุณภาพ ISO · ${cur.st==="approve"?"รออนุมัติ":"รอตรวจสอบ"}</div>`+
   `<div style="padding:14px 16px;display:flex;flex-direction:column;gap:4px"><b style="font-size:16.5px">${esc(d.code)} ${rev(cur.rev)}</b><span class="cap">${esc(d.title)}</span></div>`+
   `<div style="padding:0 16px 8px">${kv("ขั้น",st?`ขั้น ${(cur.cur||0)+1} จาก ${(cur.steps||[]).length} · ${esc(RN[st.k]||st.k)}`:"-")+kv("ผู้ส่ง",esc(cur.by||"-")+(cur.by_pos&&cur.by_pos!==cur.by?" · "+esc(cur.by_pos):""))+kv("ส่งเมื่อ",esc(dt(cur.submitted)))+kv("เปลี่ยน",esc(cur.note||"-"))}</div></div>`+
   `<div class="card" style="padding:6px 16px">${files.length?files.map(f=>`<button type="button" data-isof="${esc(id)}|${esc(f.k)}|${cur.rev}" style="display:flex;align-items:center;gap:10px;width:100%;padding:12px 0;background:none;border:0;border-bottom:1px solid var(--line);text-align:left;font-size:15px">${ic("isoFile")}<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-decoration:underline">${esc(f.name)}</span>${ic("chevR")}</button>`).join(""):`<div class="cap" style="padding:10px 0">ไม่มีไฟล์</div>`}</div>`+
   (c.decide?`<label style="display:flex;flex-direction:column;gap:6px"><b style="font-size:14.5px">ความเห็น <span class="cap">(ไม่บังคับเมื่ออนุมัติ · บังคับเมื่อส่งกลับ)</span></b><textarea id="iso-note" rows="3" maxlength="1000" placeholder="พิมพ์ความเห็น" style="font:inherit;font-size:15px;border:1px solid #E1E1E1;border-radius:12px;padding:11px 13px;background:#FAFAFA;width:100%"></textarea></label>`+
     `<div style="display:flex;gap:10px"><button class="btn out" data-isodec="back|${esc(id)}" style="flex:1;height:46px">ส่งกลับแก้ไข</button><button class="btn pri" data-isodec="ok|${esc(id)}" style="flex:1;height:46px">${cur.st==="approve"?"อนุมัติ":"ตรวจสอบผ่าน"}</button></div>`
    :`<div class="empty">${esc(c.why||(cur.st==="effective"?"เอกสารนี้มีผลใช้งานแล้ว":"ไม่มีขั้นที่รอคุณ"))}</div>`)+
   `<div style="height:96px"></div></div>`};

/* M03 แจ้งปัญหาคุณภาพ (Phase 6 · isoNcOpen) · รูปย่อเหลือด้านยาว 1600 px ก่อนส่ง · ตำแหน่งไม่บังคับ */
const NCT=["ไม่ทำตามขั้นตอน/เอกสาร","งานผิดพลาด/ส่งมอบไม่ครบ","ข้อร้องเรียนลูกค้า","อุปกรณ์/เครื่องมือ","อื่น ๆ"];
const N={ph:[],loc:null,busy:false};
const fld=(t,h)=>`<label style="display:flex;flex-direction:column;gap:6px"><b style="font-size:14.5px">${t}</b>${h}</label>`;
const inSt='font:inherit;font-size:15px;border:1px solid #E1E1E1;border-radius:12px;padding:11px 13px;background:#FAFAFA;width:100%;box-sizing:border-box';
V.isonc=()=>{const b=I.b;if(!b){need("b",()=>boot0(true));return band("แจ้งปัญหาคุณภาพ")+loadingV()}
  const deps=[["GEN","ไม่แน่ใจ (ให้ ISO Manager คัดแยก)"]].concat((b.deps||[]).map(d=>[String(d.id),(d.code?d.code+" · ":"")+d.name])),my=b.me&&b.me.dept_id?String(b.me.dept_id):"GEN";
  return band("แจ้งปัญหาคุณภาพ")+`<div class="pad"><div class="card" style="padding:16px;display:flex;flex-direction:column;gap:14px">`+
   fld("เรื่อง",`<select id="nc-t" style="${inSt}"><option value="">เลือกประเภทปัญหา</option>${NCT.map(t=>`<option>${t}</option>`).join("")}</select>`)+
   fld("แผนกที่เกี่ยวข้อง",`<select id="nc-d" style="${inSt}">${deps.map(d=>`<option value="${esc(d[0])}"${d[0]===my?" selected":""}>${esc(d[1])}</option>`).join("")}</select>`)+
   fld("รายละเอียด",`<textarea id="nc-x" rows="4" maxlength="2000" placeholder="พบอะไร ที่ไหน เมื่อไร" style="${inSt}"></textarea>`)+
   `<div style="display:flex;flex-direction:column;gap:6px"><b style="font-size:14.5px">รูปหลักฐาน <span class="cap">(ไม่เกิน 3 รูป)</span></b><div id="nc-ph" style="display:flex;gap:8px;flex-wrap:wrap">${N.ph.map((p,i)=>`<button type="button" data-ncrm="${i}" aria-label="ลบรูป" style="width:72px;height:72px;border-radius:10px;border:0;padding:0;background:#EEE url(${p.data}) center/cover"></button>`).join("")}${N.ph.length<3?`<label style="width:72px;height:72px;border-radius:10px;border:1.5px solid #D5DAE1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:12px;color:var(--text-2);cursor:pointer">${ic("cam")}เพิ่มรูป<input type="file" id="nc-f" accept="image/*" hidden></label>`:""}</div></div>`+
   `<label style="display:flex;gap:10px;align-items:center;font-size:14px;color:var(--text-2)"><input type="checkbox" id="nc-loc"${N.loc?" checked":""} style="width:18px;height:18px">แนบตำแหน่งที่แจ้ง (ไม่บังคับ)</label></div>`+
   `<div class="cap" style="text-align:center">เรื่องนี้จะส่งถึง ISO Manager และหัวหน้าแผนก · ติดตามสถานะได้ที่ "เรื่องที่ฉันแจ้ง"</div>`+
   `<button class="btn pri" id="nc-ok" style="height:50px">ส่งเรื่อง</button><div style="height:96px"></div></div>`};
const NST=s=>s==="closed"?`<span class="chip c-green mini">ปิดแล้ว</span>`:s==="cancelled"?`<span class="chip mini">ยกเลิก</span>`:`${blk}กำลังดำเนินการ</span>`;
V.isonl=()=>{const L=I.ncl;if(!L){need("ncl",()=>api("isoNcList",{tab:"reported"}).then(r=>{I.ncl=r.rows}));return band("เรื่องที่ฉันแจ้ง")+loadingV()}
  return band("เรื่องที่ฉันแจ้ง")+`<div class="pad">`+(L.length?L.map(x=>`<div class="card" style="padding:14px 16px;display:flex;flex-direction:column;gap:4px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span class="cap" style="font-weight:600">${esc(x.no)}</span>${NST(x.status)}</div><b style="font-size:15.5px">${esc(x.title)}</b><span class="cap">ขั้น ${x.step} · ${esc(x.stepName)} · แผนก ${esc(x.dept_code)} · แจ้ง ${dt(x.created)}</span></div>`).join(""):`<div class="empty">ยังไม่มีเรื่องที่แจ้ง</div>`)+`<div style="height:96px"></div></div>`};
function shrink(file){return new Promise((ok,no)=>{const r=new FileReader();r.onerror=()=>no(new Error("อ่านรูปไม่ได้"));r.onload=()=>{const im=new Image();im.onerror=()=>no(new Error("อ่านรูปไม่ได้"));im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",0.82))};im.src=r.result};r.readAsDataURL(file)})}
async function ncSend(btn){const t=$("#nc-t").value,x=$("#nc-x").value.trim(),d=$("#nc-d").value;if(!t){toast("เลือกประเภทปัญหา");return}if(!x){toast("ใส่รายละเอียด");return}
  if(N.busy)return;N.busy=true;btn.disabled=true;btn.textContent="กำลังส่ง…";
  try{const r=await api("isoNcOpen",{title:t+": "+x.replace(/\s+/g," ").slice(0,80),detail:x,dept_id:d,source:t==="ข้อร้องเรียนลูกค้า"?"complaint":"emp",loc:N.loc||undefined});
    let bad=0;for(let i=0;i<N.ph.length;i++){try{await api("isoNcFileAdd",{id:r.id,name:"รูปหลักฐาน-"+(i+1)+".jpg",data:N.ph[i].data})}catch(e){bad++}}
    N.ph=[];N.loc=null;I.ncl=null;toast("ส่งเรื่อง "+r.no+" แล้ว"+(bad?" · แนบรูปไม่ได้ "+bad+" รูป":""));go("isonl")}
  catch(e){toast(e.message||"ส่งไม่ได้")}finally{N.busy=false;btn.disabled=false;btn.textContent="ส่งเรื่อง"}}
document.addEventListener("change",e=>{const id=e.target.id;
  if(id==="nc-f"){const f=e.target.files[0];if(!f)return;shrink(f).then(data=>{N.ph.push({data});repaint()}).catch(er=>toast(er.message))}
  if(id==="nc-loc"){if(!e.target.checked){N.loc=null;return}if(!navigator.geolocation){toast("เครื่องนี้ไม่รองรับตำแหน่ง");e.target.checked=false;return}
    navigator.geolocation.getCurrentPosition(p=>{N.loc={lat:p.coords.latitude,lng:p.coords.longitude};toast("แนบตำแหน่งแล้ว")},()=>{N.loc=null;e.target.checked=false;toast("ไม่ได้รับอนุญาตตำแหน่ง")},{timeout:10000})}});
document.addEventListener("click",e=>{const t=e.target.closest("[data-ncrm],#nc-ok");if(!t)return;if(t.id==="nc-ok"){ncSend(t);return}N.ph.splice(+t.dataset.ncrm,1);repaint()});
async function openFile(id,k,r){if(I.busy)return;I.busy=true;toast("กำลังเปิดไฟล์…");try{const f=await api("isoFileGet",{id,k,rev:+r});const m=/^data:([^;]+);base64,(.*)$/.exec(f.data),b=atob(m[2]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
  await slGive(new Blob([u],{type:m[1]}),f.name)}catch(e){toast(e.message||"เปิดไฟล์ไม่ได้")}finally{I.busy=false}}
const after=()=>{I.l={};boot0(true).then(()=>{if(["isol","isod","isoap","req"].includes(cur().split(":")[0]))repaint()})};
document.addEventListener("change",e=>{if(e.target.id!=="iso-ck")return;const on=e.target.checked,b=$("#iso-box"),a=$("#iso-ack");if(b){b.style.background=on?"#141414":"";b.innerHTML=on?CK:""}if(a)a.disabled=!on});
document.addEventListener("click",e=>{const t=e.target.closest("[data-isogo],[data-isot],[data-isof],[data-isoack],[data-isodec]");if(!t)return;const d=t.dataset;
  if(d.isogo){go(d.isogo);return}
  if(d.isot){I.tab=d.isot;repaint();if(d.isot!=="todo")load().then(()=>{if(cur()==="isol")repaint()}).catch(er=>toast(er.message));return}
  if(d.isof){const p=d.isof.split("|");openFile(p[0],p[1],p[2]);return}
  if(d.isoack){if(!($("#iso-ck")||{}).checked){toast("ติ๊กว่าอ่านแล้วก่อน");return}t.disabled=true;api("isoAck",{id:d.isoack}).then(g=>{I.g[d.isoack]=g;toast("รับทราบแล้ว");repaint();after()}).catch(er=>{t.disabled=false;toast(er.message)});return}
  if(d.isodec){const p=d.isodec.split("|"),note=(($("#iso-note")||{}).value||"").trim();if(p[0]==="back"&&!note){toast("ส่งกลับต้องใส่เหตุผล");return}
    t.disabled=true;api("isoDecide",{id:p[1],act:p[0],note}).then(g=>{I.g[p[1]]=g;toast(p[0]==="back"?"ส่งกลับให้ผู้จัดทำแล้ว":g.d.st==="effective"?"อนุมัติแล้ว · เอกสารมีผลใช้งาน":"ส่งต่อขั้นถัดไปแล้ว");repaint();after()}).catch(er=>{t.disabled=false;toast(er.message)})}});
onEnter=(f=>()=>{f();const [n,id]=cur().split(":");
  if(n==="req")boot0().then(()=>{if(cur()==="req")repaint()});
  if(n==="isonl")api("isoNcList",{tab:"reported"}).then(r=>{I.ncl=r.rows;if(cur()==="isonl")repaint()}).catch(er=>toast(er.message));
  if(n==="isol")(I.b?Promise.resolve():boot0(true)).then(()=>load()).then(()=>{if(cur()==="isol")repaint()}).catch(er=>toast(er.message));
  if((n==="isod"||n==="isoap")&&id)getDoc(id).then(()=>{if(cur().split(":")[1]===id)repaint()}).catch(er=>toast(er.message))})(onEnter);
boot=(f=>function(){wrapReq();const r=f.apply(this,arguments);setTimeout(()=>boot0().catch(()=>{}),1500);return r})(boot);
})();
