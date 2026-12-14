'use strict';
/* แอปพนักงาน (liff.html) · ใบเตือน (14 ธ.ค. 2569 · Figma PMHR หน้า 93 D1/D2 · หลังบ้าน app/gas/employee/Warning.js warnMine / warnAck)
 * หน้า: warn (ใบเตือนของฉัน) · wnd:<id> (อ่าน + ยืนยันรับทราบ + ดาวน์โหลด PDF) · ลิงก์จากการ์ด LINE ?go=warn&id=<id>
 * ทางเข้า: การ์ดบนหน้าหลักเมื่อมีใบรอรับทราบ + การ์ดบนสุดของ "เอกสารของฉัน" · โทนเดิมของแอป (ดำ ขาว เทา + chip เดิม) · ห่อ V.home / V.myreqs / onEnter / deepGo / boot · โหลดก่อน liff-leave.js (start() ใน liff-leave เรียก boot ทันที) */
(function(){
const W={l:null,at:0,busy:false};
Object.assign(TITLE,{warn:"ใบเตือนของฉัน",wnd:"ใบเตือน"});NOTAB.push("warn","wnd");
const MO=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."],MOL=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];
const dt=d=>{d=String(d||"").slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(d)?`${+d.slice(8,10)} ${MO[+d.slice(5,7)-1]} ${+d.slice(0,4)+543}`:"-"};
const dtL=d=>{d=String(d||"").slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(d)?`${+d.slice(8,10)} ${MOL[+d.slice(5,7)-1]} ${+d.slice(0,4)+543}`:"-"};
const tm=d=>String(d||"").slice(11,16);
const dates=ds=>{ds=(ds||[]).slice().sort();if(!ds.length)return "-";if(ds.every(d=>d.slice(0,7)===ds[0].slice(0,7)))return ds.map(d=>+d.slice(8,10)).join(", ")+" "+MO[+ds[0].slice(5,7)-1]+" "+(+ds[0].slice(0,4)+543);return ds.map(dt).join(", ")};
const round=ym=>ym?MOL[+ym.slice(5,7)-1]+" "+(+ym.slice(0,4)+543):"-";
const due=w=>{const d=new Date(String(w.issued_at||"").slice(0,10)+"T00:00:00");if(isNaN(d))return "";d.setDate(d.getDate()+3);return dt(d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"))};
const wait=()=>(W.l||[]).filter(w=>w.status==="sent");
const fileIc=()=>'<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style="flex:none"><path d="M4 1.5h8l5 5v12H4z" fill="none" stroke="#DC2626" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 1.5v5h5" fill="none" stroke="#DC2626" stroke-width="1.5" stroke-linejoin="round"/><rect x="1" y="10" width="13" height="7" rx="2" fill="#DC2626"/><text x="7.5" y="15.2" text-anchor="middle" font-size="4.8" font-weight="700" fill="#fff" font-family="Arial,sans-serif">PDF</text></svg>';   /* ไอคอน PDF สีแดงแบบเดียวกับทั้งระบบ (สลิป liff-leave.js) */
const CK='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';
function load(force){if(W.l&&!force&&Date.now()-W.at<60000)return Promise.resolve(W.l);return api("warnMine").then(l=>{W.l=Array.isArray(l)?l:[];W.at=Date.now();return W.l})}
const chip=w=>w.status==="ack"?`<span class="chip c-green mini">รับทราบแล้ว ${esc(dt(w.ack_at))} ${esc(tm(w.ack_at))}</span>`:`<span class="chip c-red mini">รอคุณรับทราบ · ภายใน ${esc(due(w))}</span>`;
const kv=(a,b)=>`<div class="kv"><span>${a}</span><b>${b}</b></div>`;
const card=n=>`<button class="card" data-wngo="warn" style="display:flex;align-items:center;gap:12px;padding:14px 16px;width:100%;text-align:left;border:1.5px solid #141414"><span style="flex:none;width:36px;height:36px;border-radius:10px;background:#141414;color:#fff;display:flex;align-items:center;justify-content:center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11v4"/><path d="M12 18h.01"/></svg></span><span style="flex:1;min-width:0"><b style="display:block;font-size:15px">${n?"มีหนังสือตักเตือนรอคุณรับทราบ":"ใบเตือนของฉัน"}</b><span class="cap">${n?n+" ฉบับ · กรุณาเปิดอ่านและกดรับทราบภายใน 3 วัน":"ดูใบเตือนที่ได้รับและดาวน์โหลด PDF"}</span></span>${ic("chevR")}</button>`;
V.home=(f=>()=>{const h=f(),n=wait().length;if(!n)return h;const i=h.indexOf('<div class="card daily');const c=`<div style="padding:0 16px 12px">${card(n)}</div>`;return i<0?h+c:h.slice(0,i)+c+h.slice(i)})(V.home);
const wrapMy=()=>{if(W.my||typeof V.myreqs!=="function")return;W.my=1;V.myreqs=(f=>()=>{const h=f();if(!(W.l&&W.l.length))return h;const i=h.indexOf('<div class="pad">');if(i<0)return h;const k=i+'<div class="pad">'.length;return h.slice(0,k)+`<div style="margin-bottom:12px">${card(wait().length)}</div>`+h.slice(k)})(V.myreqs)};   /* V.myreqs มาจาก liff-leave.js ที่โหลดทีหลัง → ห่อตอน boot */
V.warn=()=>{if(!W.l)return band("ใบเตือนของฉัน")+loadingV();
  return band("ใบเตือนของฉัน")+`<div class="pad">${W.l.length?W.l.map(w=>`<button class="card" data-wngo="wnd:${esc(w.id)}" style="display:flex;flex-direction:column;gap:6px;padding:14px 16px;width:100%;text-align:left"><span style="display:flex;align-items:center;gap:8px;width:100%"><b style="flex:1;font-size:15.5px">หนังสือตักเตือน · ${esc(w.level)}</b>${ic("chevR")}</span>${chip(w)}<span class="cap">${esc(w.topic_name)} · ${esc(dates(w.dates))} · ${esc(w.no)}</span></button>`).join(""):`<div class="empty">ไม่มีใบเตือน</div>`}<div style="height:96px"></div></div>`};
V.wnd=id=>{const w=(W.l||[]).find(x=>x.id===id);if(!w)return band("ใบเตือน")+(W.l?`<div class="pad"><div class="empty">ไม่พบใบเตือนนี้ · อาจถูกยกเลิกแล้ว</div></div>`:loadingV());const ok=w.status==="ack";
  return band("ใบเตือน "+esc(w.no))+`<div class="pad">`+
    `<div class="card" style="padding:16px;display:flex;flex-direction:column;gap:6px"><b style="font-size:17px">หนังสือตักเตือน · ${esc(w.level)}</b><div>${chip(w)}</div>`+
    `<div class="dl" style="margin-top:4px">${kv("หัวข้อ",esc(w.topic_name)+(w.dates&&w.dates.length>1?" "+w.dates.length+(w.topic==="late"?" ครั้ง":" วัน"):""))+kv("วันที่",esc(dates(w.dates)))+kv("รอบ",esc(round(w.round)))+kv("ออกโดย",esc(w.issuer||"ฝ่ายบุคคล"))}</div>`+
    `<div style="font-size:14.5px;line-height:1.6;color:#5f6672;white-space:pre-wrap">${esc(w.detail)}</div>`+
    `<button type="button" data-wnpdf="${esc(w.id)}" style="display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:600;color:#141414;text-decoration:underline;background:none;border:0;padding:4px 0;text-align:left">${fileIc()}เปิดอ่านหนังสือฉบับเต็ม PDF</button></div>`+
    (ok?`<div class="card" style="padding:16px;font-size:14.5px;line-height:1.6"><b>ความเห็นของคุณ</b><div class="cap" style="margin-top:4px;white-space:pre-wrap">${esc(w.ack_note||"ไม่มี")}</div></div><button class="btn" data-wnpdf="${esc(w.id)}" style="height:46px;display:flex;align-items:center;justify-content:center;gap:8px">${fileIc()}ดาวน์โหลด PDF</button>`:
    `<label style="display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border:1.5px solid #D5DAE1;border-radius:14px;background:#fff"><input type="checkbox" id="wn-ck" style="position:absolute;opacity:0;width:1px;height:1px"><span id="wn-box" aria-hidden="true" style="flex:none;width:24px;height:24px;border:2px solid #141414;border-radius:7px;display:flex;align-items:center;justify-content:center;margin-top:1px"></span><span style="font-size:14.5px;line-height:1.55">ข้าพเจ้าได้อ่านหนังสือตักเตือนฉบับนี้และรับทราบแล้ว</span></label>`+
    `<label style="display:flex;flex-direction:column;gap:6px"><b style="font-size:14.5px">ความเห็นของคุณ <span class="cap">(ไม่บังคับ)</span></b><textarea id="wn-note" rows="3" maxlength="500" placeholder="ชี้แจงเพิ่มเติม" style="font:inherit;font-size:15px;border:1px solid #E1E1E1;border-radius:12px;padding:11px 13px;background:#FAFAFA;width:100%"></textarea></label>`+
    `<div class="cap">กดยืนยันแล้ว ระบบบันทึกชื่อและเวลาที่รับทราบลงในหนังสือ · การรับทราบไม่ได้แปลว่ายอมรับความผิด</div>`+
    `<button class="btn pri" id="wn-ack" data-wnack="${esc(w.id)}" disabled style="height:46px">ยืนยันรับทราบ</button>`)+`<div style="height:96px"></div></div>`};

/* ── หนังสือ A4 แนวตั้ง (วาดลง canvas · PDF หน้าเดียวแบบเดียวกับสลิป slPdf แต่แนวตั้ง) ── */
async function draw(w){const Wd=794,H=1123,P=64,SC=2,F=getComputedStyle(document.body).fontFamily||"sans-serif",TX="#111",MU="#4B5563",NV="#1B3A6B";
  const c=document.createElement("canvas");c.width=Wd*SC;c.height=H*SC;const g=c.getContext("2d");g.scale(SC,SC);g.fillStyle="#fff";g.fillRect(0,0,Wd,H);
  const t=(s,x,y,sz,wt,al,col)=>{g.font=(wt||400)+" "+sz+"px "+F;g.fillStyle=col||TX;g.textAlign=al||"left";g.textBaseline="top";g.fillText(String(s==null?"":s),x,y)};
  const wrap=(s,x,y,mw,sz,lh,ind)=>{g.font="400 "+sz+"px "+F;g.fillStyle=TX;g.textAlign="left";g.textBaseline="top";const seg=typeof Intl!=="undefined"&&Intl.Segmenter?new Intl.Segmenter("th",{granularity:"word"}):null;
    String(s||"").split("\n").forEach((para,pi)=>{const words=seg?[...seg.segment(para)].map(z=>z.segment):para.split(/(\s+)/);let line="",first=true;const lim=()=>mw-(first&&ind?ind:0);
      const out=()=>{g.fillText(line,x+(first&&ind?ind:0),y);y+=lh;line="";first=false};words.forEach(wd=>{if(g.measureText(line+wd).width>lim()&&line){out();wd=wd.replace(/^\s+/,"")}line+=wd});if(line||!para)out()});return y};
  const co=(S.pub||{}),lg=await slLoadImg(co.logo||slLogo(null));if(lg){const h=44,ww=Math.min(200,lg.width*h/lg.height);g.drawImage(lg,P,P,ww,h)}else t(co.company||"Push Media",P,P+10,18,700,"left",NV);
  t("เลขที่ "+(w.no||"-"),Wd-P,P,13,400,"right",MU);t("วันที่ "+dtL(w.issued_at),Wd-P,P+20,13,400,"right",MU);g.fillStyle=NV;g.fillRect(P,P+60,Wd-2*P,2);
  let y=P+92;t("หนังสือตักเตือน",Wd/2,y,24,700,"center");y+=36;t(w.level||"",Wd/2,y,15,700,"center","#B42318");y+=40;
  [["เรื่อง","ตักเตือนกรณี"+(w.topic_name||"")],["เรียน","คุณ"+(w.name||"")+(w.code?" รหัสพนักงาน "+w.code:"")+(w.dept?" แผนก "+w.dept:"")],["วันที่เกิดเหตุ",(w.dates||[]).map(dtL).join(", ")||"-"]].forEach(r=>{t(r[0],P,y,15,400,"left",MU);y=wrap(r[1],P+120,y,Wd-2*P-120,15,26)});
  y+=10;y=wrap(w.detail,P,y,Wd-2*P,15,27,40);y+=8;
  y=wrap("บริษัทขอให้พนักงานปรับปรุงตนเองและปฏิบัติตาม"+(w.rule||"ข้อบังคับเกี่ยวกับการทำงาน")+"อย่างเคร่งครัด หากพนักงานกระทำผิดซ้ำในเรื่องเดียวกันอีกภายใน 1 ปี นับแต่วันที่กระทำผิด บริษัทจะพิจารณาลงโทษตามข้อบังคับเกี่ยวกับการทำงานต่อไป",P,y,Wd-2*P,15,27,40);
  y=Math.max(y+56,640);const cw=(Wd-2*P)/3;[["ผู้ออกหนังสือ","",w.issuer||""],["พยาน","",w.witness||""],["ผู้รับทราบ (พนักงาน)",w.name||"",w.status==="ack"?"รับทราบทางแอป LINE เมื่อ "+dtL(w.ack_at)+" "+tm(w.ack_at)+" น.":""]].forEach((s,i)=>{const cx=P+cw*i+cw/2;
    g.setLineDash([2,3]);g.strokeStyle="#6B7280";g.beginPath();g.moveTo(cx-cw/2+14,y+40);g.lineTo(cx+cw/2-14,y+40);g.stroke();g.setLineDash([]);
    t("("+(s[1]||"...............................................")+")",cx,y+48,13.5,400,"center");t(s[0],cx,y+70,13.5,400,"center",MU);if(s[2])wrap2(s[2],cx,y+90)});
  function wrap2(s,cx,yy){g.font="400 12px "+F;g.fillStyle=NV;g.textAlign="center";const L=[];let ln="";String(s).split(" ").forEach(p=>{if(g.measureText(ln+" "+p).width>cw-20&&ln){L.push(ln);ln=p}else ln=ln?ln+" "+p:p});if(ln)L.push(ln);L.forEach((x,i)=>g.fillText(x,cx,yy+i*17))}
  y+=150;if(w.ack_note){g.strokeStyle="#E5E7EB";g.strokeRect(P,y,Wd-2*P,0.1);t("ความเห็นของพนักงาน",P,y+10,13.5,700);wrap(w.ack_note,P,y+34,Wd-2*P,13.5,22)}
  g.fillStyle="#E5E7EB";g.fillRect(P,H-46,Wd-2*P,1);t("การลงชื่อรับทราบไม่ได้หมายความว่าพนักงานยอมรับความผิด · หนังสือนี้ออกจากระบบ Push Media Center",P,H-38,11,400,"left","#6B7280");
  return c}
function pdfA4(canvas){const jpg=atob(canvas.toDataURL("image/jpeg",0.92).split(",")[1]),iw=canvas.width,ih=canvas.height,PW=595,PH=842,cs=`q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
  const enc=new TextEncoder(),parts=[],off=[];let len=0;const push=s=>{const b=typeof s==="string"?enc.encode(s):s;parts.push(b);len+=b.length};
  const img=new Uint8Array(jpg.length);for(let i=0;i<jpg.length;i++)img[i]=jpg.charCodeAt(i);
  push("%PDF-1.4\n");const obj=(n,body)=>{off[n]=len;push(n+" 0 obj\n");body();push("\nendobj\n")};
  obj(1,()=>push("<< /Type /Catalog /Pages 2 0 R >>"));obj(2,()=>push("<< /Type /Pages /Kids [3 0 R] /Count 1 >>"));
  obj(3,()=>push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`));
  obj(4,()=>{push(`<< /Type /XObject /Subtype /Image /Width ${iw} /Height ${ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`);push(img);push("\nendstream")});
  obj(5,()=>push(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
  const xr=len;push("xref\n0 6\n0000000000 65535 f \n"+[1,2,3,4,5].map(n=>String(off[n]).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"+xr+"\n%%EOF");
  return new Blob(parts,{type:"application/pdf"})}
async function givePdf(w){if(W.busy)return;W.busy=true;toast("กำลังสร้าง PDF…");try{const c=await draw(w);await slGive(pdfA4(c),"ใบเตือน-"+String(w.no||"").replace(/[^\w-]/g,"")+".pdf")}catch(e){toast("สร้าง PDF ไม่ได้")}finally{W.busy=false}}

document.addEventListener("change",e=>{if(e.target.id!=="wn-ck")return;const on=e.target.checked,b=$("#wn-box"),a=$("#wn-ack");if(b){b.style.background=on?"#141414":"";b.innerHTML=on?CK:""}if(a)a.disabled=!on});
document.addEventListener("click",e=>{const t=e.target.closest("[data-wngo],[data-wnpdf],[data-wnack]");if(!t)return;const d=t.dataset;
  if(d.wngo){go(d.wngo);return}
  if(d.wnpdf){const w=(W.l||[]).find(x=>x.id===d.wnpdf);if(w)givePdf(w);return}
  if(d.wnack){if(!($("#wn-ck")||{}).checked){toast("ติ๊กรับทราบก่อน");return}t.disabled=true;
    api("warnAck",d.wnack,(($("#wn-note")||{}).value||"").trim()).then(r=>{const w=(W.l||[]).find(x=>x.id===d.wnack);if(w){w.status="ack";w.ack_at=r.ack_at;w.ack_note=(($("#wn-note")||{}).value||"").trim()}toast("รับทราบแล้ว");repaint()}).catch(er=>{t.disabled=false;toast(er.message)})}});
onEnter=(f=>()=>{f();const n=cur().split(":")[0];if(!["warn","wnd","myreqs"].includes(n))return;load(n!=="myreqs").then(()=>{if(cur().split(":")[0]===n)repaint()}).catch(er=>toast(er.message))})(onEnter);
deepGo=(f=>d=>{if(d&&d.g==="warn")return go(d.id?"wnd:"+d.id:"warn");return f(d)})(deepGo);
boot=(f=>function(){wrapMy();const r=f.apply(this,arguments);setTimeout(()=>load().then(()=>{if(cur()==="home"&&wait().length)repaint()}).catch(()=>{}),900);return r})(boot);
})();
