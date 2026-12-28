'use strict';
/* แอปพนักงาน (liff.html) แยกเป็นไฟล์ตามหน้า (31 ต.ค. 2569) · ลำดับโหลดมีผล: core → home → messenger → auth → nav → leave (leave เรียก start() ท้ายสุด)
 * ทุกไฟล์ใช้ตัวแปรระดับบนสุดร่วมกัน · โค้ดที่รันตอนโหลดเรียกได้เฉพาะของที่ประกาศในไฟล์ก่อนหน้า (ฟังก์ชันไม่ hoist ข้ามไฟล์)
 * ไฟล์นี้: การลา (ฟอร์ม · ตรวจสอบ · รายละเอียด · โควตา · เอกสาร) · อนุมัติ (หัวหน้า/HR) · sheet · เรียก start() ท้ายสุด */
/* ===== โมดูลการลา (Phase 2c) · หน้าตาตาม Figma หน้า 05 section "LIFF · โมดูลการลา" ===== */
const PART={full:"เต็มวัน",am:"ครึ่งวันเช้า",pm:"ครึ่งวันบ่าย"};
const LST={wait:["รอหัวหน้าอนุมัติ","c-orange"],mgr:["รอผู้อนุมัติขั้นที่ 2","c-orange"],hr:["รอ HR อนุมัติ","c-orange"],ok:["อนุมัติแล้ว","c-green"],chg:["รออนุมัติการยกเลิก","c-blue"],back:["ส่งกลับแก้ไข","c-yellow"],no:["ไม่อนุมัติ","c-red"],cancel:["ยกเลิกแล้ว","c-grey"]};
const lchip=(st,ap)=>`<span class="chip ${(LST[st]||["",""])[1]} mini" style="white-space:nowrap">${ap&&st==="wait"?"รออนุมัติ":(LST[st]||[st])[0]}</span>`;
const nt=(c,i,t)=>`<div class="note ${c}">${ic(i)}<span>${t}</span></div>`;
const er=(i,t)=>`<div class="eff">${ic(i)}<span>${t}</span></div>`;
const ISO=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const addD=(s,n)=>{const d=DT(s);d.setDate(d.getDate()+n);return ISO(d)};
const fD=s=>{const d=DT(s);return `${TH_DS[d.getDay()]} ${d.getDate()} ${TH_S[d.getMonth()]}`};
const fDY=s=>{const d=DT(s);return `${d.getDate()} ${TH_S[d.getMonth()]} ${d.getFullYear()+543}`};
const nd=n=>(n%1?n.toFixed(1):n)+" วัน";
const rangeTxt=(a,b)=>!a?"—":a===b||!b?fDY(a):(a.slice(0,7)===b.slice(0,7)?`${DT(a).getDate()}–${fDY(b)}`:`${fDY(a)} – ${fDY(b)}`);
/* โลโก้ LINE (สีทางการ #06C755 · ไม่ใช่อีโมจิ) · 22 พ.ย. 2569 ผู้ใช้ขอใส่ไอคอน LINE */
const LINE_IC='<svg class="lv-lic" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#06C755"/><g transform="translate(8.4 9.6) scale(1.3)"><path fill="#fff" d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></g></svg>';   /* 5 ธ.ค. 2569 ผู้ใช้: ไอคอน LINE จริง (โลโก้ทางการ) */
const tl=steps=>steps.map((s,i,a)=>`<div class="tli"><span class="tlr"><i style="background:${s[3]?s[0]:"#fff"};border-color:${s[0]}"></i>${i<a.length-1?"<em></em>":""}</span><span><span style="display:block">${s[1]}</span><span class="cap">${s[2]}</span></span></div>`).join("");
const ACT={ok:"อนุมัติ",partial:"อนุมัติบางวัน",no:"ไม่อนุมัติ",back:"ส่งกลับแก้ไข",ack:"HR รับทราบ"};
function stepsOf(r){const A=[["var(--green)","ยื่นคำขอ",esc(r.employee||"คุณ")+" · "+fAt(r.created_at),true]];
  (r.history||[]).forEach(h=>A.push([h.action==="no"?"var(--red)":h.action==="back"?"var(--yellow)":"var(--green)",(h.step==="hr"?"HR":h.step==="mgr"?"ขั้นที่ 2":"ขั้นที่ 1")+" · "+(ACT[h.action]||h.action),esc(h.by)+" · "+fAt(h.at)+(h.note?" · "+esc(h.note):""),true]));
  if(r.status==="wait")A.push(["var(--orange)","หัวหน้าทีม"+(L.info&&L.info.lead&&!r.mine_lead?" · "+esc(L.info.lead):""),"รอพิจารณา",false]);
  if(r.status==="mgr")A.push(["var(--orange)","ผู้อนุมัติขั้นที่ 2","รอพิจารณา",false]);
  if(r.status==="hr")A.push(["var(--orange)","ฝ่ายบุคคล (HR)","รออนุมัติ",false]);
  if(r.status==="chg")A.push(["var(--orange)","หัวหน้าทีม","รอพิจารณาการยกเลิก · วันลาเดิมยังมีผล",false]);
  if(r.status==="back")A.push(["var(--yellow)","รอคุณแก้ไขแล้วส่งใหม่","",false]);return A}
const fAt=s=>{if(!s)return "";const d=new Date(s);return isNaN(d)?s:`${d.getDate()} ${TH_S[d.getMonth()]} · ${p2(d.getHours())}:${p2(d.getMinutes())}`};

const L={info:null,f:null,pv:null,pvT:null,det:{},aps:null,apf:"wait",mrf:"all"};
function loadLeave(force){if(L.info&&!force)return Promise.resolve(L.info);return api("leaveInfo").then(i=>{L.info=i;LS.set("leave",i);if(L.qy){L.qy.d={};if(L.qy.sel&&L.qy.sel!==i.year&&typeof qySel==="function")qySel(L.qy.sel)}return i})}
const curV=()=>cur().split(":")[0];
const lvRepaint=()=>{if(["leave","lvsum","lvdetail","approve","apdetail","quota","myreqs","home","req","sched"].includes(curV()))repaint()};

/* ---------- ฟอร์มขอลา ---------- */
/* 24 ธ.ค. 2569 ผู้ใช้ขอ: ยื่นลาใหม่ไม่เลือกประเภทให้ · ต้องกดเลือกเอง (แก้ไขคำขอเดิมยังใช้ประเภทเดิม) */
function newLeaveForm(edit){const i=L.info;
  L.f=edit?{edit_id:edit.id,type_id:edit.type_id,a:edit.days[0].date,b:edit.days[edit.days.length-1].date,parts:Object.fromEntries(edit.days.map(x=>[x.date,x.part])),reason:edit.reason,substitute_id:"",mon:edit.days[0].date.slice(0,7),pick:0,doc_no:edit.doc_no||"",photos:[],ph:false,oldFiles:edit.files||0}
    :{type_id:"",a:null,b:null,parts:{},reason:"",substitute_id:"",mon:i.today.slice(0,7),pick:0,doc_no:"",photos:[],ph:true,oldFiles:0};L.pv=null}
const offDay=s=>{const i=L.info;return !!i.holidays.find(h=>h.date===s)||i.workDays.indexOf(DT(s).getDay())<0};
function fDays(f){if(!f.a)return [];const o=[];for(let s=f.a;s<=(f.b||f.a);s=addD(s,1))if(!offDay(s))o.push({date:s,part:f.parts[s]||"full"});return o}
function reqObj(){const f=L.f;return {type_id:f.type_id,date_from:f.a,date_to:f.b||f.a,parts:f.parts,reason:f.reason,substitute_id:f.substitute_id,edit_id:f.edit_id||"",doc_no:f.doc_no||"",...(f.ph?{photos:f.photos||[]}:{})}}
function runPreview(){clearTimeout(L.pvT);const f=L.f;if(!f||!f.a||!f.type_id){L.pv=null;return}
  L.pvT=setTimeout(()=>{api("previewLeave",reqObj()).then(p=>{L.pv=p;if(curV()==="leave")paintLeaveChecks()}).catch(()=>{})},250)}
function cal(f){const [y,m]=f.mon.split("-").map(Number),first=new Date(y,m-1,1),start=addD(ISO(first),-first.getDay()),dim=new Date(y,m,0).getDate(),cells=Math.ceil((first.getDay()+dim)/7)*7,i=L.info;
  const minMon=i.today.slice(0,7)<=f.mon&&false;
  let h=`<div class="cal"><div class="cal-h"><button type="button" data-lvmon="-1" aria-label="เดือนก่อน">${ic("chevL")}</button><b>${TH_M[m-1]} ${y+543}</b><button type="button" data-lvmon="1" aria-label="เดือนถัดไป">${ic("chevR")}</button></div><div class="cal-g">${TH_DS.map(x=>`<span class="cal-w">${x}</span>`).join("")}`;
  for(let k=0;k<cells;k++){const s=addD(start,k),d=DT(s),inM=d.getMonth()===m-1,sel=f.a&&s>=f.a&&s<=(f.b||f.a),edge=s===f.a||s===(f.b||f.a),hol=i.holidays.find(x=>x.date===s),mine=i.myDays.find(x=>x.date===s),job=i.jobDays.find(x=>x.date===s),wk=i.workDays.indexOf(d.getDay())<0;
    const past=s<addD(i.today,-7);
    h+=`<button type="button" class="cd ${inM?"":"om"} ${wk?"wk off":""} ${hol?"hol off":""} ${sel?"rs":""} ${edge&&!offDay(s)?"edge":""} ${s===i.today?"td":""}" data-lvday="${s}" ${past||!inM?"disabled":""} aria-label="${fDY(s)}${hol?" "+esc(hol.name):""}${job?" มีงาน":""}${mine?" มีคำขอลาแล้ว":""}" aria-pressed="${!!sel}"><b>${d.getDate()}</b><span class="mk">${job?'<i class="mj"></i>':""}${mine?`<i class="ml ${mine.status}"></i>`:""}${hol?'<i class="hl"></i>':""}</span></button>`}
  return h+`</div><div class="cal-l"><span><i class="mj"></i>มีงาน</span><span><i class="ml"></i>วันลาของคุณ</span><span><i class="ml wait"></i>รออนุมัติ</span><span><i class="hl"></i>วันหยุด</span></div></div>`}
/* ── ฟอร์มขอลาแบบใหม่ (5 ธ.ค. 2569 · Figma หน้า 81 ผู้ใช้อนุมัติ "เอาขึ้นระบบได้เลย") ──
 * เปลี่ยนเฉพาะหน้าตา + ลำดับ: 1 ประเภท+โควตา · 2 ปฏิทิน+สรุปวัน · 3 รายละเอียด · 4 ผู้อนุมัติ · ปุ่ม "ตรวจสอบคำขอลา" ติดล่าง
 * ตัวเลขทั้งหมดมาจาก leaveInfo / previewLeave เดิม (ไม่คำนวณใหม่ในหน้าจอ) · id / data-* เดิมคงไว้ทั้งหมด */
const lvAv=(t,hr,id)=>`<span class="lv2-av${hr?" hr":""}"${id?` data-pav="${esc(id)}"`:""}>${hr&&!id?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/></svg>':esc(String(t||"?").replace(/^(ขั้นที่ \d+|หัวหน้าแผนก) · /,"").replace(/^[เแโใไ]/,"").slice(0,1))}</span>`;
/* สายอนุมัติ: ใช้ leaveInfo.appr (สายจริงของระบบ · 5 ธ.ค. 2569) · ไม่มี (ข้อมูลเก่าในเครื่อง) = ป้ายจาก previewLeave แบบเดิม */
function lvApprList(p){const i=L.info,A=i.appr;
  if(A&&A.steps){const nm=x=>x.name+(x.nick?" ("+x.nick+")":""),who=ps=>ps.length?nm(ps[0])+(ps.length>1?` และอีก ${ps.length-1} คน`:""):"";
    const out=A.steps.map((s,k)=>({role:(s.hr?"HR":k?s.role:s.role==="หัวหน้าทีม"?"หัวหน้าทีม":s.role)+" · อนุมัติ",name:who(s.people)||(s.hr?"ฝ่ายบุคคล":s.role),id:(s.people[0]||{}).id||"",hr:!!s.hr,note:s.people.length>1?"ใครกดก่อนก็ได้":""}));
    if(p&&p.need_hr&&!A.steps.some(s=>s.hr))out.push({role:"HR · "+(A.hr_role==="approve"?"อนุมัติ":"รับทราบ"),name:"ฝ่ายบุคคล",id:"",hr:true,note:"ลาเกิน "+A.hr_days+" วัน หรือประเภทการลาที่กำหนด"});
    return out}
  const B=p&&p.approvers?p.approvers:["ขั้นที่ 1 · "+(i.lead||"หัวหน้าทีม")];
  return B.map(a=>{const hr=/HR/.test(a),m=/^(ขั้นที่ \d+|หัวหน้าแผนก) · (.+)$/.exec(a);return {role:hr?"HR · รับทราบ / อนุมัติ":m?(m[1]==="ขั้นที่ 1"?"หัวหน้าทีม · อนุมัติ":m[1]==="ขั้นที่ 2"?"ผู้อนุมัติขั้นที่ 2":"หัวหน้าแผนก · อนุมัติ"):"หัวหน้าทีม · อนุมัติ",name:hr?"ฝ่ายบุคคล":m?m[2]:a,hr,id:""}})}
const LV_LINE_ROW=t=>`<div class="lv2-line">${LINE_IC}<span>${t}</span></div>`;
function lvApprHtml(p){const S=lvApprList(p);let n=1;
  return `<div class="lv2-st"><span class="lv2-dot k">${n++}</span><div><small>ยื่นคำขอ</small><b>คุณ</b><span>ส่งแล้วแก้ไขหรือยกเลิกได้จนกว่าจะอนุมัติ</span></div></div>`+
   S.map(s=>`<div class="lv2-st"><span class="lv2-dot ${s.hr?"g":"n"}">${n++}</span><div><small>${esc(s.role)}</small><span class="lv2-who">${lvAv(s.name,s.hr,s.id)}<b>${esc(s.name)}</b></span><span>${esc(s.note||(s.hr?"ตามเงื่อนไขของประเภทการลา":"อนุมัติ / ส่งกลับแก้ไข / ไม่อนุมัติ"))}</span></div></div>`).join("")+
   `<div class="lv2-st last"><span class="lv2-dot ok">${ic("ok")}</span><div><small class="okt">เมื่ออนุมัติแล้ว</small>${LV_LINE_ROW("แจ้งผลถึงคุณทาง LINE ทันที")}<span>หักโควตา · อัปเดตตารางงานและการลงเวลาให้อัตโนมัติ</span></div></div>`}
function lvQuotaHtml(t,p){if(!t||!t.id)return "";const n=x=>esc(String(+(+x||0).toFixed(1)));
  /* 28 ธ.ค. 2569 ผู้ใช้: ลาล่วงหน้าปีหน้า โควตาคิดของปีนั้น → การ์ดแสดงสิทธิ์ของปีที่ลา (qy จาก previewLeave) · คร่อมปี = การ์ดแยกปี */
  const Y0=L.info&&L.info.year,qy=p&&p.total&&p.qy||[],yT=o=>Object.assign({},t,{quota:o.quota,used:o.used,reserved:o.reserved,left:o.left,_y:o.year});
  if(qy.length>1)return qy.map(o=>lvQuotaHtml(yT(o),{total:o.req,left_after:o.after})).join("");
  if(qy.length===1&&qy[0].year!==Y0)t=yT(qy[0]);
  const yl=t._y?"สิทธิ์ปี "+(t._y+543):"";
  if(t.left==null)return `<div class="lv2-q"><div><small>${yl||"สิทธิ์"}</small><b>ไม่จำกัด</b></div><div><small>ใช้ไปแล้ว</small><b>${n(t.used)}<i>วัน</i></b></div><div><small>รออนุมัติ</small><b class="o">${n(t.reserved)}<i>วัน</i></b></div></div>`;
  const q=+t.quota||0,used=+t.used||0,res=+t.reserved||0,left=+t.left,req=p&&p.left_after!=null&&p.total?Math.max(0,left-p.left_after):0,after=p&&p.left_after!=null&&p.total?p.left_after:null,low=left<=0||(after!=null&&after<0),w=x=>q?Math.max(0,Math.min(100,x/q*100)):0;
  return `<div class="lv2-q"><div><small>${yl||"สิทธิ์ทั้งปี"}</small><b>${n(q)}<i>วัน</i></b></div><div><small>ใช้ไปแล้ว</small><b>${n(used)}<i>วัน</i></b></div><div><small>รออนุมัติ</small><b class="o">${n(res)}<i>วัน</i></b></div><div class="lft${low?" z":""}"><small>คงเหลือ</small><b>${n(left)}<i>วัน</i></b></div></div>
   ${q?`<div class="lv2-bar"><i class="u" style="width:${w(used)}%"></i><i class="r" style="width:${w(res)}%"></i><i class="q" style="width:${w(Math.min(req,Math.max(0,left)))}%"></i></div>
   <div class="lv2-lg"><span><i class="u"></i>ใช้แล้ว ${n(used)}</span>${res?`<span><i class="r"></i>รออนุมัติ ${n(res)}</span>`:""}${req?`<span><i class="q"></i>คำขอนี้ ${n(req)}</span>`:""}<span><i class="e"></i>${after!=null?"เหลือหลังยื่น "+n(Math.max(0,after)):"คงเหลือ "+n(Math.max(0,left))}</span></div>`:""}`}
V.leave=()=>{const i=L.info;if(!i)return band("ขอลางาน")+loadingV();setTimeout(loadPav,0);if(!L.f)newLeaveForm();const f=L.f,ds=fDays(f),t=i.types.find(x=>x.id===f.type_id)||{},jobs=ds.filter(x=>i.jobDays.find(j=>j.date===x.date)),cur=i.types.find(x=>x.id===f.type_id),p=L.pv&&f.a?L.pv:null;
  const q=x=>x.left==null?"ไม่จำกัด":"เหลือ "+x.left+" วัน";
  return band(f.edit_id?"แก้ไขคำขอลา":"ยื่นคำขอลา")+`<form class="pad lv2" id="f" novalidate>
  ${f.edit_id?nt("c-blue","info","คำขอนี้ยังไม่ได้รับอนุมัติ แก้ไขได้ทันที หัวหน้าทีมจะเห็นป้าย “แก้ไขแล้ว”"):""}
  <div class="lv-step"><span class="n">1</span><b>ประเภทการลา</b></div>
  <div class="fcard lv2-c"><div class="lt-sel lv2-sel"><span class="lv2-tic">${ic("cal")}</span><select id="lvsel" class="inp" aria-label="ประเภทการลา">${cur?"":`<option value="" selected disabled>เลือกประเภทการลา</option>`}${i.types.map(x=>`<option value="${esc(x.id)}"${f.type_id===x.id?" selected":""}${x.left!=null&&x.left<=0?" data-z=\"1\"":""}>${esc(x.name)} · ${esc(q(x))}</option>`).join("")}</select></div><div id="lvq">${lvQuotaHtml(cur,p)}</div></div>
  <div class="lv-step"><span class="n">2</span><b>เลือกวันที่ลา</b><span class="cap" style="margin-left:auto">แตะวันแรก แล้วแตะวันสุดท้าย</span></div>
  <div class="fcard lv2-c lv2-calc">${cal(f)}
  ${ds.length?`<div class="sumc lv2-sum"><div class="lv2-s3"><div><small>วันเริ่มต้น</small><b>${fD(ds[0].date)}</b></div><div><small>วันสิ้นสุด</small><b>${fD(ds[ds.length-1].date)}</b></div><div class="tt"><small>รวม</small><span class="big">${p&&p.total!=null?nd(p.total):"…"}</span></div></div>
   <div class="dl">${ds.map(x=>{const j=i.jobDays.find(z=>z.date===x.date);return `<div class="dr"><div class="t"><b>${fD(x.date)}</b>${j?`<span class="chip c-blue mini">${ic("cal","width:13px;height:13px")}งาน ${esc(j.site||j.job)}</span>`:(DT(x.date).getDay()===6?`<span class="chip c-grey mini">วันเสาร์</span>`:"")}</div>${t.half_day?`<div class="seg" role="group" aria-label="ช่วงเวลา ${fD(x.date)}">${Object.keys(PART).map(pp=>`<button type="button" data-lvpart="${x.date}|${pp}" aria-pressed="${x.part===pp}">${pp==="full"?"เต็มวัน":pp==="am"?"เช้า":"บ่าย"}</button>`).join("")}</div>`:""}</div>`}).join("")}</div>
   <span class="lv2-note">ไม่นับวันอาทิตย์และวันหยุดบริษัท · คำนวณตามเงื่อนไขการลาเดิมของระบบ</span></div>`:""}
  <div id="lvchk"></div></div>
  <div class="lv-step"><span class="n">3</span><b>รายละเอียดการลา</b></div>
  <div class="fcard lv-dcard lv2-c">${fl("lr",`เหตุผลการลา <em class="rq">จำเป็น</em>`,`<textarea class="ta" id="lr" maxlength="500" placeholder="เช่น พาครอบครัวไปต่างจังหวัด ติดต่อได้ทาง LINE">${esc(f.reason)}</textarea><span class="lv2-cnt" id="lr-n">${(f.reason||"").length} / 500</span>`)}
  ${lvAttForm(f)}
  ${jobs.length?fl("lsub","เสนอผู้รับงานแทน (หัวหน้าทีมเป็นผู้ตัดสิน)",`<select class="sel" id="lsub"><option value="">ให้หัวหน้าทีมเลือก</option>${i.team.map(x=>`<option value="${x.id}" ${f.substitute_id===x.id?"selected":""}>${esc(x.name)}${x.nickname?" ("+esc(x.nickname)+")":""}</option>`).join("")}</select>`):""}</div>
  <div class="lv-step"><span class="n">4</span><b>ผู้อนุมัติและขั้นตอน</b></div>
  <div class="fcard lv2-c lv2-appr" id="lvappr">${lvApprHtml(p)}</div>
  </form><span class="spacer"></span><div class="foot"><button class="btn pri" data-lvnext>ตรวจสอบคำขอลา</button></div>`};
function paintLeaveChecks(){const box=$("#lvchk"),p=L.pv,f=L.f,i=L.info;if(!box)return;const t=i.types.find(x=>x.id===f.type_id)||{};
  const qb=$("#lvq");if(qb)qb.innerHTML=lvQuotaHtml(t,p&&f.a?p:null);
  const tt=$(".lv2-sum .big");if(tt)tt.textContent=p&&f.a&&p.total!=null?nd(p.total):"…";
  if(!p||!f.a){box.innerHTML="";return}
  box.innerHTML=(p.errors||[]).map(x=>nt("c-red","alert",esc(x))).join("")+(p.warns||[]).map(x=>nt("c-orange","alert",esc(x))).join("");
  const ap=$("#lvappr");if(ap&&p.approvers){ap.innerHTML=lvApprHtml(p);loadPav()}}
document.addEventListener("input",e=>{if(e.target.id==="lr"){const n=$("#lr-n");if(n)n.textContent=e.target.value.length+" / 500";if(L.f&&L.f.a){L.f.reason=e.target.value;runPreview()}}});
V.lvsum=()=>{const p=L.pv,f=L.f;setTimeout(loadPav,0);if(!p)return band("ตรวจสอบคำขอลา")+`<div class="pad"><div class="empty">ไม่มีข้อมูล</div></div>`;
  const sub=f.substitute_id&&L.info.team.find(x=>x.id===f.substitute_id),nPh=f.ph?f.photos.length:f.oldFiles,S=lvApprList(p);
  return band("ตรวจสอบคำขอลา")+`<div class="pad lv2">
  <div class="fcard lv2-c"><div class="lv2-hd"><span class="lv2-tic">${ic("cal")}</span><div><b>${esc(p.type)}</b><span>${rangeTxt(p.days[0].date,p.days[p.days.length-1].date)}</span></div><div class="n"><b>${esc(String(p.total))}</b><span>วัน</span></div></div>
   <div>${p.days.map(x=>`<div class="kv"><span>${fD(x.date)}</span><b>${PART[x.part]}</b></div>`).join("")}<div class="kv"><span>ใช้สิทธิ์</span><b class="nv">${nd(p.total)}${p.qy&&p.qy.length>1?" · เหลือหลังอนุมัติ "+p.qy.map(o=>"ปี "+(o.year+543)+" "+(o.after==null?"ไม่จำกัด":nd(o.after))).join(" / "):p.left_after==null?" · ไม่จำกัด":" · เหลือหลังอนุมัติ "+nd(p.left_after)}</b></div></div></div>
  <div class="fcard lv2-c lv2-pairs"><div><small>เหตุผลการลา</small><span>${esc(f.reason)}</span></div><div><small>เลขที่เอกสาร</small><span class="${f.doc_no?"":"mut"}">${f.doc_no?esc(f.doc_no):"ไม่ได้ระบุ"}</span></div>${nPh?`<div><small>เอกสารแนบ ${nPh} รูป</small>${f.ph&&f.photos.length?`<div class="lv-att">${f.photos.map((d,k)=>`<div class="lv-th"><img src="${d}" alt="รูปแนบ ${k+1}"></div>`).join("")}</div>`:`<span>รูปเดิม ${nPh} รูป</span>`}</div>`:""}${p.jobs.length?`<div><small>ผู้รับงานแทนที่เสนอ</small><span>${sub?esc(sub.name):"ให้หัวหน้าทีมเลือก"}</span></div>`:""}</div>
  ${(p.warns||[]).map(x=>nt("c-orange","alert",esc(x))).join("")}
  <div class="fcard lv2-c lv2-to"><small>ส่งถึง</small>${S.map(s=>`<div class="r2">${lvAv(s.name,s.hr,s.id)}<div><small>${esc(s.role)}</small><b>${esc(s.name)}</b></div></div>`).join("")}${LV_LINE_ROW("แจ้งผลทาง LINE เมื่อมีการอนุมัติหรือส่งกลับ")}</div>
  <div class="fcard lv2-c" style="gap:10px"><small class="lv2-sm">เมื่อได้รับอนุมัติ ระบบจะ</small>${[er("cal","ตารางงาน: ทำเครื่องหมาย “ลา” "+rangeTxt(p.days[0].date,p.days[p.days.length-1].date)),...p.jobs.map(j=>er("swap",`งาน${esc(j.job)} ${fD(j.date)} → ${sub?"ย้ายให้ "+esc(sub.name)+" (หัวหน้าทีมยืนยัน)":"หัวหน้าทีมจัดคนแทน"}`)),...p.effects.map(x=>er("finger",esc(x)))].join("")}</div></div>
  <span class="spacer"></span><div class="foot"><button class="btn pri" data-lvsend>${f.edit_id?"บันทึกและส่งใหม่":"ส่งคำขอลา"}</button><button class="btn out lv2-bk" data-back>กลับไปแก้ไข</button></div>`};
V.lvdone=()=>{const d=L.done||{};return `<div class="okv" style="background:#fff"><div class="c">${ic("ok")}</div><h2>${d.edit?"ส่งคำขอที่แก้ไขแล้ว":"ส่งคำขอลาเรียบร้อย"}</h2><span class="muted">${esc(d.req_no||"")}<br>รอหัวหน้าทีมอนุมัติ</span></div>
  <div class="pad" style="background:#fff;flex:1;padding-top:0">${(d.warns||[]).map(x=>nt("c-orange","alert",esc(x))).join("")}${nt("c-blue","info","แจ้งหัวหน้าทีมแล้ว · ผลการอนุมัติจะส่งถึงคุณทาง LINE")}</div>
  <div class="foot"><button class="btn pri" data-lvopen="${esc(d.id||"")}">ดูคำขอลา</button><button class="btn out" data-home>กลับหน้าหลัก</button></div>`};

/* ---------- รายละเอียดคำขอ ---------- */
V.lvdetail=id=>{const r=L.det[id];if(!r)return band("คำขอลา")+loadingV();const back=(r.history||[]).filter(h=>h.action==="back").pop(),no=(r.history||[]).filter(h=>h.action==="no").pop();
  const btns=[];if(r.can.edit)btns.push([r.status==="back"?"แก้ไขแล้วส่งใหม่":"แก้ไขคำขอ",`data-lvedit="${r.id}"`,"pri"]);if(r.can.cancel)btns.push(["ยกเลิกคำขอ",`data-lvcancel="${r.id}"`,"out"]);if(r.can.request_cancel)btns.push([r.date_from<L.info.today?"ขอยกเลิกวันที่เหลือ (กลับมาทำงาน)":"ขอยกเลิกวันลา",`data-lvcancel="${r.id}"`,"out"]);
  return band("คำขอลา")+`<div class="pad">
  <div class="fcard" style="gap:6px"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:19px;flex:1">${esc(r.type)}</b>${lchip(r.status)}</div><span>${rangeTxt(r.date_from,r.date_to)} · <b>${nd(r.days_total)}</b></span><span class="cap">${esc(r.req_no)} · ยื่นเมื่อ ${fAt(r.created_at)}${r.edited?" · แก้ไขแล้ว":""}</span></div>
  ${lvAttView(r)}
  ${r.change?nt("c-blue","info","ขอยกเลิกวันลา · รอหัวหน้าทีมอนุมัติ · เหตุผล: "+esc(r.change.reason)):""}
  ${r.status==="back"&&back?nt("c-orange","alert","หัวหน้าทีมส่งกลับ: "+esc(back.note)):""}${r.status==="no"&&no?nt("c-red","alert","เหตุผลที่ไม่อนุมัติ: "+esc(no.note)):""}
  <h3 class="lvh">วันลา</h3><div class="dl">${r.days.map(x=>`<div class="dr"><div class="t"><b>${fD(x.date)}</b><span class="chip c-grey mini">${PART[x.part]}</span>${x.status==="no"?'<span class="chip c-red mini">ไม่อนุมัติ</span>':x.status==="cancel"?'<span class="chip c-grey mini">ยกเลิก</span>':""}</div></div>`).join("")}</div>
  <div class="fcard" style="gap:0;padding:2px 16px">${[["เหตุผล",esc(r.reason)],["ผู้รับงานแทน",r.substitute?esc(r.substitute):"—"]].map(x=>`<div class="kv"><span>${x[0]}</span><b>${x[1]}</b></div>`).join("")}</div>
  <h3 class="lvh">ประวัติ</h3><div class="fcard" style="gap:0;padding-bottom:4px">${tl(stepsOf(r))}</div></div>
  <div class="foot">${btns.length?btns.map(b=>`<button class="btn ${b[2]}" ${b[1]}>${b[0]}</button>`).join(""):nt("c-blue","info",r.status==="ok"&&r.date_to<L.info.today?"วันลานี้ผ่านไปแล้ว แก้ไขได้โดยฝ่ายบุคคล (HR) เท่านั้น ระบบบันทึกประวัติทุกครั้ง":"ไม่มีการดำเนินการ")}</div>`};
function openDetail(id){L.det[id]=null;go("lvdetail:"+id);api("leaveDetail",id).then(r=>{L.det[id]=r;if(cur()==="lvdetail:"+id)repaint()}).catch(e=>toast(e.message))}

/* ---------- เอกสาร / โควตา / เอกสารของฉัน ---------- */
V.req=()=>{const R=(l,k,a)=>`<button class="mrow" data-act="${a}">${ic(k)}<span>${l}</span><span class="chev">${ic("chevR")}</span></button>`;
  return band("เอกสาร")+`<div class="pad" style="gap:10px">${R("ขอลางาน","doc","lv:leave")}${R("เอกสารของฉัน","docOk","go:myreqs")}${R("ขอใช้เมสเซนเจอร์","pin","go:mreq")}${R("งานเมสเซนเจอร์ที่ฉันขอ","board","go:mmine")}${R("ทรัพย์สินของฉัน","docOk","go:assets")}${R("ลงทะเบียนทรัพย์สิน","doc","go:areg")}</div>`};   // 10 พ.ย. 2569 ผู้ใช้ขอ: ตัดเมนูที่ยังไม่เปิด (ขอเพิ่ม/แก้ไขเวลา · ขอโอที · ขอเปลี่ยนกะ) ออก ไม่ให้พนักงานเห็น · เปิดใช้เมื่อไรค่อยใส่ R(...) กลับ
V.quota=()=>{const i=L.info;if(!i)return band("โควตาการลา")+loadingV();return band("โควตาการลา")+`<div class="pad"><span class="muted" style="font-size:16px;margin-top:4px">โควตาปี ${i.year+543} · รออนุมัติถูกจองไว้</span>
  ${i.types.map(q=>`<div class="qcard"><div class="r"><span>${esc(q.name)}</span><span class="tn">${q.quota==null?"ไม่จำกัด":`คงเหลือ <b>${nd(q.left)}</b> / ${q.quota}`}</span></div>${q.quota?`<div class="track" style="display:flex"><i style="width:${q.used/q.quota*100}%;border-radius:99px 0 0 99px"></i><i style="width:${q.reserved/q.quota*100}%;background:var(--orange);opacity:.6;border-radius:0"></i></div>`:""}<div class="cap" style="margin-top:8px;display:flex;gap:14px"><span>ใช้แล้ว ${nd(q.used)}</span>${q.reserved?`<span style="color:var(--orange)">รออนุมัติ ${nd(q.reserved)}</span>`:""}</div></div>`).join("")}
  <div class="qcard"><div class="r"><span>ลาวันเสาร์</span><span class="tn">ใช้แล้ว <b>${nd((i.sat||{}).used||0)}</b></span></div><div class="faint" style="font-size:12px">วันลาที่ตรงวันเสาร์${(i.sat||{}).wait?" · รออนุมัติ "+nd(i.sat.wait):""}</div></div>
  <button class="btn out" data-act="go:myreqs">ดูคำขอลาของฉัน</button></div>`};
V.myreqs=()=>{const i=L.info;if(!i)return band("เอกสารของฉัน")+loadingV();const F={all:()=>1,wait:l=>["wait","mgr","hr","chg","back"].includes(l.status),ok:l=>l.status==="ok"},rows=i.requests.filter(F[L.mrf]);
  return band("เอกสารของฉัน")+`<div class="pad"><div class="seg" style="background:#fff;box-shadow:var(--sh-2)">${[["all","ทั้งหมด"],["wait","รอดำเนินการ"],["ok","อนุมัติแล้ว"]].map(x=>`<button type="button" data-mrf="${x[0]}" aria-pressed="${L.mrf===x[0]}">${x[1]}</button>`).join("")}</div>
  ${rows.length?rows.map(l=>`<button class="card" data-lvopen="${l.id}" style="padding:14px 14px 14px 16px;display:flex;align-items:center;gap:12px;text-align:left;width:100%"><span style="color:${["wait","mgr","hr","chg","back"].includes(l.status)?"var(--orange)":"var(--blue)"};display:flex">${ic("doc")}</span><span style="flex:1;min-width:0"><span style="display:block">${esc(l.type)} ${rangeTxt(l.date_from,l.date_to)}</span><span class="cap">ยื่นเมื่อ ${fAt(l.created_at).split(" ·")[0]}${l.edited?" · แก้ไขแล้ว":""}</span></span>${lchip(l.status)}<span style="color:var(--text-3);display:flex">${ic("chevR","width:18px;height:18px")}</span></button>`).join(""):`<div class="empty">ยังไม่มีเอกสาร</div>`}
  <button class="btn pri" data-act="lv:leave">ยื่นคำขอลา</button></div>`};

/* ---------- หัวหน้าทีม / HR: อนุมัติ ---------- */
/* รูปพนักงาน (โหลดทีหลัง ทีละชุด) · ใส่ data-pav="<id>" ที่กรอบรูป */
const PAV={};function loadPav(){const all=[...document.querySelectorAll("[data-pav]")],paint=()=>all.forEach(el=>{const p=PAV[el.dataset.pav];if(p&&!el.querySelector("img"))el.innerHTML=`<img src="${esc(p)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`});paint();
  const u=[...new Set(all.map(e=>e.dataset.pav).filter(i=>i&&!(i in PAV)))].slice(0,60);if(!u.length)return;u.forEach(i=>PAV[i]="");api("photosFor",u).then(m=>{Object.assign(PAV,m||{});paint()}).catch(()=>{})}
const isHRme=()=>S.me&&["hr","admin"].includes(S.me.role);
/* 11 ธ.ค. 2569 (ผู้ใช้แจ้ง: แท็บรออนุมัติขึ้นใบที่อนุมัติแล้ว): สลับแท็บเร็ว คำตอบของแท็บก่อนหน้ามาทีหลังแล้วทับ → รับเฉพาะคำตอบของคำขอล่าสุดและแท็บที่เปิดอยู่ */
function loadAps(){L.aps=null;const q=L.apf,n=L.apn=(L.apn||0)+1,mine=()=>L.apf===q&&L.apn===n;if(L.apf==="acc")return api("approvalCenter","pending").then(d=>{L.aps=d.items.filter(x=>x.kind!=="leave");if(curV()==="approve")repaint()}).catch(e=>toast(e.message));return api("approvalsList",q).then(a=>{if(!mine())return;L.aps=a;if(["approve","apdetail"].includes(curV()))repaint()}).catch(e=>{if(mine())toast(e.message)})}
V.approve=()=>{const A=L.aps;setTimeout(loadPav,0);if(L.apf==="acc")return band("อนุมัติเอกสาร")+`<div class="pad">${apSeg()}${accList(A)}</div>`;return band("อนุมัติเอกสาร")+`<div class="pad">${apSeg()}
  ${!A?`<div class="skel" style="height:120px"></div>`:A.length?A.map(a=>`<button class="ap" data-apopen="${a.id}" style="text-align:left;width:100%"><div style="display:flex;gap:12px;align-items:center"><div class="ava av-sm" data-pav="${a.employee_id}">${AVA}</div><div style="flex:1;min-width:0"><b style="font-weight:600">${esc(a.employee)}</b><div class="cap">${esc(a.team)} · ยื่น ${fAt(a.created_at)}</div></div>${lchip(a.status,1)}</div>
   <div class="r"><span>ประเภท</span><span>${esc(a.type)}${a.status==="chg"?" · ขอยกเลิก":""}</span></div><div class="r"><span>วันที่</span><span>${rangeTxt(a.date_from,a.date_to)} · ${nd(a.days_total)}</span></div>
   ${(a.edited||a.flags.length)?`<div style="display:flex;gap:6px;flex-wrap:wrap">${a.edited?'<span class="chip c-blue mini">แก้ไขแล้ว</span>':""}${a.flags.map(x=>`<span class="chip c-red mini">${esc(x.split(" ·")[0])}</span>`).join("")}</div>`:""}
   <span style="color:var(--blue);font-weight:600;font-size:14px">${a.step?"พิจารณา":"ดูรายละเอียด"} ›</span></button>`).join(""):`<div class="empty">ไม่มีเอกสารในรายการนี้</div>`}</div>`};
/* แท็บรายการอนุมัติ · "เข้าระบบ" (เชื่อม LINE / อุปกรณ์ใหม่) เฉพาะ HR / ผู้ดูแลระบบ */
function apSeg(){const T=[["wait","รออนุมัติ"],["ok","อนุมัติแล้ว"],["no","ไม่อนุมัติ"],["all","ทั้งหมด"]].concat(isHRme()?[["acc","เข้าระบบ"]]:[]);
  return `<div class="seg" style="background:#fff;box-shadow:var(--sh-2);overflow-x:auto">${T.map(x=>`<button type="button" data-apf="${x[0]}" aria-pressed="${L.apf===x[0]}" style="font-size:${T.length>4?13:14}px;white-space:nowrap">${x[1]}</button>`).join("")}</div>`}
function accList(A){if(!A)return `<div class="skel" style="height:120px"></div>`;if(!A.length)return `<div class="empty">ไม่มีคำขอเข้าระบบรออนุมัติ</div>`;
  return A.map(x=>`<div class="ap"><div style="display:flex;gap:12px;align-items:center"><div class="ava av-sm" data-pav="${esc(x.employee_id)}">${AVA}</div><div style="flex:1;min-width:0"><b style="font-weight:600">${esc(x.employee)}</b><div class="cap">${esc(x.code||"")} · ${esc(x.dept||"")} · ${fAt(x.created_at)}</div></div><span class="chip ${x.kind==="line"?"c-green":"c-orange"} mini">${esc(x.type)}</span></div>
   <div class="r"><span>รายการ</span><span>${esc(x.title)}</span></div><div class="r"><span>รายละเอียด</span><span>${esc(x.detail)}</span></div>
   <div class="g2"><button class="btn out sm" style="color:var(--red);border-color:var(--red)" data-acno="${x.kind}|${x.id}">${x.kind==="line"?"ไม่ใช่คนนี้":"ไม่อนุญาต"}</button><button class="btn pri sm" data-acok="${x.kind}|${x.id}">${x.kind==="line"?"ยืนยันเป็นพนักงาน":"อนุญาตเครื่องนี้"}</button></div></div>`).join("")}
V.apdetail=id=>{const a=(L.aps||[]).find(x=>x.id===id);if(!a)return band("พิจารณาคำขอลา")+loadingV();
  setTimeout(loadPav,0);return band(a.status==="chg"?"พิจารณาการยกเลิก":"พิจารณาคำขอลา")+`<div class="pad">
  <div class="fcard" style="gap:10px"><div style="display:flex;gap:12px;align-items:center"><div class="ava av-sm" data-pav="${a.employee_id}">${AVA}</div><div style="flex:1;min-width:0"><b>${esc(a.employee)}</b><div class="cap">${esc(a.team)} · ${esc(a.req_no)}</div></div>${lchip(a.status,1)}</div>
  <div class="ap" style="box-shadow:none;padding:0;gap:8px">${[["ประเภท",esc(a.type)],["วันที่",a.days.map(x=>fD(x.date)+(x.part!=="full"?` (${PART[x.part]})`:"")).join(", ")],["จำนวน",nd(a.days_total)],["เหตุผล",esc(a.reason)],["ผู้รับงานแทนที่เสนอ",a.substitute?esc(a.substitute):"—"]].map(r=>`<div class="r"><span>${r[0]}</span><span>${r[1]}</span></div>`).join("")}</div></div>
  ${lvAttView(a)}${a.change?nt("c-blue","info","ขอยกเลิกวันลา: "+esc(a.change.reason)):""}${a.edited?nt("c-blue","info","พนักงานแก้ไขคำขอนี้แล้ว"):""}
  ${a.flags.map(x=>nt("c-orange","alert",esc(x))).join("")}
  <h3 class="lvh">ขั้นตอนอนุมัติ</h3><div class="fcard" style="gap:0;padding-bottom:4px">${tl(stepsOf(Object.assign({mine_lead:1},a)))}</div></div>
  ${a.step?`<div class="foot"><button class="btn pri" data-apok="${a.id}">${a.status==="chg"?"อนุมัติการยกเลิก":"อนุมัติ"}</button><div class="g2"><button class="btn out sm" data-apno="${a.id}|${a.status==="chg"?"no":"back"}">${a.status==="chg"?"ไม่อนุมัติการยกเลิก":"ส่งกลับแก้ไข"}</button>${a.status==="chg"?"":`<button class="btn out sm" style="color:var(--red);border-color:var(--red)" data-apno="${a.id}|no">ไม่อนุมัติ</button>`}</div>${a.days.length>1&&a.status!=="chg"?`<button class="sim" style="align-self:center;margin:0" data-appart="${a.id}">อนุมัติบางวัน</button>`:""}</div>`:""}`};
function apNoSheet(id,a){sheet(`<h3>${a==="back"?"ส่งกลับแก้ไข":"ไม่อนุมัติ"}</h3>${fl("apn","เหตุผล * (ผู้ขอจะเห็นข้อความนี้)",`<textarea class="ta" id="apn" placeholder="${a==="back"?"เช่น ขอให้เลื่อนเป็นสัปดาห์หน้า":"ระบุเหตุผล"}"></textarea>`)}<button class="btn pri" data-apnok="${id}|${a}">ยืนยัน</button><button class="btn out" data-dclose>ยกเลิก</button>`);const ta=$("#apn"),b=$("[data-apnok]");if(ta&&b){b.disabled=true;ta.oninput=()=>{b.disabled=!ta.value.trim()};setTimeout(()=>ta.focus(),60)}}   // ไม่อนุมัติ/ส่งกลับ: ต้องพิมพ์เหตุผลก่อน ปุ่มยืนยันจึงกดได้
function sheet(h){$("#ov").innerHTML=`<div class="scrim" data-dclose style="inset:0"></div><div class="sheetm" role="dialog" aria-modal="true"><div class="grab"></div>${h}</div>`}
function decide(id,action,note,days){return api("decideLeave",id,action,note||"",days||[]).then(r=>{$("#ov").innerHTML="";loadLeave(true).catch(()=>{});loadLeave(true).catch(()=>{});toast({ok:"อนุมัติแล้ว",partial:"อนุมัติบางวันแล้ว",no:"ไม่อนุมัติแล้ว",back:"ส่งกลับแก้ไขแล้ว"}[action]+(r.status==="hr"?" · ส่งต่อ HR":"")+" · แจ้งผู้ขอทาง LINE");S.stack.pop();show("back");loadAps()}).catch(e=>toast(e.message))}

/* ---------- actions ---------- */
function openLeave(edit){L.f=null;if(L.info)newLeaveForm(edit);go("leave");loadLeave(true).then(()=>{if(!L.f)newLeaveForm(edit);if(curV()==="leave"){repaint();runPreview()}}).catch(e=>toast(e.message))}
document.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset||{},f=L.f;
  if(d.lvtype){f.type_id=d.lvtype;repaint();runPreview();return}
  if(d.lvmon){const [y,m]=f.mon.split("-").map(Number),n=new Date(y,m-1+Number(d.lvmon),1);f.mon=`${n.getFullYear()}-${p2(n.getMonth()+1)}`;repaint();paintLeaveChecks();return}
  if(d.lvday){const s=d.lvday;if(!f.a||f.pick===0||s<f.a){f.a=s;f.b=s;f.pick=1}else{f.b=s;f.pick=0}f.reason=($("#lr")||{}).value||f.reason;repaint();runPreview();return}
  if(d.lvpart){const [s,p]=d.lvpart.split("|");f.parts[s]=p;t.parentNode.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===t));runPreview();return}
  if(d.lvnext!==undefined){f.reason=$("#lr").value.trim();const sb=$("#lsub");f.substitute_id=sb?sb.value:"";
    if(!f.type_id){toast("เลือกประเภทการลา");const se=$("#lvsel");if(se){se.scrollIntoView({behavior:"smooth",block:"center"});se.focus()}return}if(!f.a){toast("เลือกวันลาในปฏิทิน");return}if(!f.reason){const el=$("#lr");el.classList.add("err");const m=$("#lr-e");m.hidden=false;m.textContent="กรุณาระบุเหตุผล";el.focus();return}
    t.disabled=true;t.innerHTML='<span class="spin"></span>กำลังตรวจสอบ…';
    api("previewLeave",reqObj()).then(p=>{L.pv=p;t.disabled=false;t.textContent="ตรวจสอบก่อนส่ง";if(p.errors.length){paintLeaveChecks();toast(p.errors[0]);$("#lvchk").scrollIntoView({behavior:"smooth",block:"center"});return}go("lvsum")}).catch(er2=>{t.disabled=false;t.textContent="ตรวจสอบก่อนส่ง";toast(er2.message)});return}
  if(d.lvsend!==undefined){t.disabled=true;t.innerHTML='<span class="spin"></span>กำลังส่ง…';
    api("submitLeave",reqObj()).then(r=>{if(!r.ok){t.disabled=false;t.textContent="ยืนยันส่งคำขอลา";toast(r.errors[0]);return}L.done={id:r.id,req_no:r.req_no,warns:r.warns,edit:!!f.edit_id};L.f=null;L.info=null;S.stack=["lvdone"];S.tab="req";show("fade");loadLeave(true)}).catch(er2=>{t.disabled=false;t.textContent="ยืนยันส่งคำขอลา";toast(er2.message)});return}
  if(d.lvopen!==undefined){if(d.lvopen)openDetail(d.lvopen);return}
  if(d.lvedit){const r=L.det[d.lvedit];openLeave(r);return}
  if(d.lvcancel){const r=L.det[d.lvcancel],imm=["wait","back"].includes(r.status);
    sheet(`<h3>${imm?"ยกเลิกคำขอลา?":"ขอยกเลิกวันลา"}</h3><span class="cap" style="text-align:center">${esc(r.type)} ${rangeTxt(r.date_from,r.date_to)}${imm?" · ยกเลิกได้ทันที คืนโควตาที่จองไว้":" · หัวหน้าทีมต้องอนุมัติ ระหว่างรอ วันลาเดิมยังมีผล"}</span>${fl("cr",imm?"เหตุผล (ไม่บังคับ)":"เหตุผล *",`<textarea class="ta" id="cr" placeholder="เช่น กลับมาทำงานได้แล้ว"></textarea>`)}<button class="btn pri" data-lvcok="${r.id}">${imm?"ยืนยันยกเลิก":"ส่งคำขอยกเลิก"}</button><button class="btn out" data-dclose>ไม่ใช่ตอนนี้</button>`);return}
  if(d.lvcok){const why=$("#cr").value.trim();t.disabled=true;api("cancelLeave",d.lvcok,why).then(r=>{$("#ov").innerHTML="";toast(r.status==="cancel"?"ยกเลิกคำขอแล้ว":"ส่งคำขอยกเลิกแล้ว · รอหัวหน้าทีม");L.info=null;loadLeave(true);openDetailReplace(d.lvcok)}).catch(er2=>{t.disabled=false;toast(er2.message)});return}
  if(d.mrf){L.mrf=d.mrf;repaint();return}
  if(d.apf){L.apf=d.apf;repaint();loadAps();return}
  if(d.acok||d.acno){const [k,id]=(d.acok||d.acno).split("|"),ok=!!d.acok;t.disabled=true;api(k==="line"?"decideLink":"decideDevice",id,ok).then(()=>{toast(k==="line"?(ok?"ยืนยันการเชื่อม LINE แล้ว":"ปฏิเสธคำขอแล้ว"):(ok?"อนุญาตอุปกรณ์แล้ว":"ไม่อนุญาตอุปกรณ์"));loadAps()}).catch(e2=>{t.disabled=false;toast(e2.message)});return}
  if(d.apopen){go("apdetail:"+d.apopen);return}
  if(d.apok){decide(d.apok,"ok");return}
  if(d.apno){const [id,a]=d.apno.split("|");apNoSheet(id,a);return}
  if(d.apokc){t.disabled=true;decide(d.apokc,"ok");return}
  if(d.apnok){const [id,a]=d.apnok.split("|"),n=$("#apn").value.trim();if(!n){$("#apn").classList.add("err");toast("กรุณาระบุเหตุผล");return}t.disabled=true;decide(id,a,n);return}
  if(d.appart){const a=L.aps.find(x=>x.id===d.appart);sheet(`<h3>อนุมัติบางวัน</h3><span class="cap" style="text-align:center">ติ๊กวันที่อนุมัติ · วันที่เหลือแจ้งว่าไม่อนุมัติ</span><div class="fcard" style="box-shadow:none;border:1px solid var(--line)">${a.days.map(x=>`<label style="display:flex;gap:10px;align-items:center"><input type="checkbox" class="apck" value="${x.date}" checked style="width:20px;height:20px">${fD(x.date)} · ${PART[x.part]}</label>`).join("")}</div>${fl("apn","หมายเหตุ",`<textarea class="ta" id="apn"></textarea>`)}<button class="btn pri" data-appok="${a.id}">อนุมัติวันที่เลือก</button><button class="btn out" data-dclose>ยกเลิก</button>`);return}
  if(d.appok){const ks=[...document.querySelectorAll(".apck:checked")].map(x=>x.value);t.disabled=true;decide(d.appok,"partial",$("#apn").value.trim(),ks).catch(()=>{t.disabled=false});return}
},true);
function openDetailReplace(id){api("leaveDetail",id).then(r=>{L.det[id]=r;if(cur()==="lvdetail:"+id)repaint()})}
document.addEventListener("change",e=>{if(e.target.id==="lsub"&&L.f){L.f.substitute_id=e.target.value;runPreview()}});
document.addEventListener("change",e=>{if(e.target.id==="lvsel"&&L.f){L.f.type_id=e.target.value;repaint();runPreview()}});
document.addEventListener("input",e=>{if(e.target.id==="lr"&&L.f)L.f.reason=e.target.value;if(e.target.id==="ldoc"&&L.f)L.f.doc_no=e.target.value});


/* ── เอกสารแนบใบลา (3 พ.ย. 2569 ผู้ใช้ขอ: ทุกประเภทแนบเลขเอกสาร / รูปได้ · ไม่บังคับ) ── */
function lvAttForm(f){const P=f.photos||[];return `${fl("ldoc",`เลขที่เอกสาร <em class="op">ไม่บังคับ</em>`,`<input class="inp" id="ldoc" maxlength="100" placeholder="เช่น เลขใบรับรองแพทย์ หรือเลขหนังสือ" value="${esc(f.doc_no||"")}">`)}
  <div class="fl"><span class="lv2-ah">เอกสารแนบ <em class="op">ไม่บังคับ</em><b>แนบแล้ว ${P.length} / 3 รูป</b></span><div class="lv-att">${P.map((d,k)=>`<div class="lv-th"><img src="${d}" alt="รูปแนบ ${k+1}"><button type="button" data-lvphx="${k}" aria-label="เอารูปออก">${ic("x","width:14px;height:14px")}</button></div>`).join("")}${P.length<3?`<label class="lv-add"><i class="up-ic">${ic("cam")}</i><span class="up-t"><b>ถ่ายรูป หรือเลือกรูปเอกสาร</b><span>เหลืออีก ${3-P.length} รูป</span></span><input type="file" id="lvfile" accept="image/*" hidden></label>`:""}</div><span class="cap">รูปภาพเท่านั้น · สูงสุด 3 รูป · ระบบย่อขนาดให้อัตโนมัติ · แตะ × เพื่อลบก่อนส่ง</span>${!f.ph&&f.oldFiles?`<span class="cap">มีรูปเดิม ${f.oldFiles} รูป · เพิ่มรูปใหม่จะแทนที่รูปเดิม</span>`:""}</div>`}
const LVF={};
function lvAttView(r){if(!r.doc_no&&!r.files)return "";if(r.files&&!LVF[r.id]){LVF[r.id]="…";api("leaveFiles",r.id).then(a=>{LVF[r.id]=a;repaint()}).catch(()=>{LVF[r.id]=[]})}
  const F=Array.isArray(LVF[r.id])?LVF[r.id]:[];return `<div class="fcard" style="gap:8px"><b>เอกสารแนบ</b>${r.doc_no?`<div class="r" style="display:flex;justify-content:space-between;gap:12px"><span class="cap">เลขที่เอกสาร</span><span>${esc(r.doc_no)}</span></div>`:""}${r.files?`<div class="lv-att">${F.length?F.map(x=>`<button type="button" class="lv-th" data-lvview="${x.id}"><img src="${x.data}" alt="รูปแนบ"></button>`).join(""):`<span aria-busy="true" aria-label="กำลังโหลดรูป ${r.files} รูป" style="display:contents">${Array.from({length:Math.min(+r.files||1,6)},()=>`<span class="skel" style="display:block;width:72px;height:72px;border-radius:10px"></span>`).join("")}</span>`}</div>`:""}</div>`}
document.addEventListener("click",e=>{const t=e.target.closest("[data-lvphx],[data-lvview]");if(!t)return;
  if(t.dataset.lvphx!==undefined){L.f.photos.splice(+t.dataset.lvphx,1);L.f.ph=true;repaint();return}
  const id=t.dataset.lvview;let d="";Object.values(LVF).forEach(a=>{if(Array.isArray(a))a.forEach(x=>{if(x.id===id)d=x.data})});if(d)sheet(`<img src="${d}" alt="รูปแนบ" style="width:100%;border-radius:12px"><button class="btn out" data-dclose>ปิด</button>`)});
document.addEventListener("change",e=>{const t=e.target;if(!t||t.id!=="lvfile"||!L.f)return;const fl0=t.files&&t.files[0];t.value="";if(!fl0)return;
  const u=URL.createObjectURL(fl0),im=new Image();im.onload=()=>{let mx=1600,q=.82,d="";for(let k=0;k<7;k++){const sc=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext("2d").drawImage(im,0,0,c.width,c.height);d=c.toDataURL("image/jpeg",q);if(d.length<=380000)break;mx=Math.round(mx*.8);q=Math.max(.55,q-.05)}
    URL.revokeObjectURL(u);if(d.length>380000)return toast("รูปใหญ่เกินไป");const f=L.f;f.reason=($("#lr")||{}).value||f.reason;f.doc_no=($("#ldoc")||{}).value||f.doc_no;if(!f.ph){f.photos=[];f.ph=true}if(f.photos.length>=3)return;f.photos.push(d);repaint()};im.onerror=()=>{URL.revokeObjectURL(u);toast("เปิดรูปนี้ไม่ได้")};im.src=u});

/* ── สลิปเงินเดือน (3 พ.ย. 2569 · 17 พ.ย. 2569 ตามแบบ Figma หน้า 42: โทนสว่าง · โลโก้บริษัท · สรุปทั้งปี · บันทึกเป็นรูป / ดาวน์โหลด PDF · ไม่มี PIN) · เห็นเฉพาะของตัวเอง + งวดที่ HR เผยแพร่แล้ว ── */
const SL={info:null,home:null,det:{}};
const slM=n=>(+n||0).toLocaleString("th-TH",{minimumFractionDigits:2,maximumFractionDigits:2});
const slYm=ym=>TH_M[+ym.slice(5,7)-1]+" "+(+ym.slice(0,4)+543);
const slPinOk=()=>true;
const SL_GREEN="#16A34A",SL_RED="#DC2626";
const slD=v=>{if(!v)return "—";const d=DT(v);return d.getDate()+" "+TH_S[d.getMonth()]+" "+(d.getFullYear()+543)};   // วันที่บนสลิป: 26 ก.ย. 2569 (ไม่มีชื่อวัน)
const SLI={pdf:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 12v6"/><path d="M9 15l3 3 3-3"/>',img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',bank:'<path d="M3 10l9-6 9 6"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'};
const slI=(k,s,c)=>`<svg viewBox="0 0 24 24" width="${s||18}" height="${s||18}" fill="none" stroke="${c||"currentColor"}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SLI[k]}</svg>`;
/* โลโก้: บริษัทอัปโหลดเอง (ตั้งค่า › ข้อมูลบริษัท) ก่อน · ไม่มี = ไฟล์โลโก้จริงของแต่ละบริษัทในระบบ */
const slLogo=co=>co&&co.logo?co.logo:({pl:"push-logix-logo.svg",pc:"push-codex-logo.png"}[co&&co.id]||"push-media-logo-black.svg");
const slCard=(h,st)=>`<div style="background:#fff;border:1px solid #E8EAED;border-radius:14px;padding:14px 16px;${st||""}">${h}</div>`;
const slRow=(l,r,b)=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;${b?"border-top:1px solid #EEF0F2;margin-top:4px;padding-top:10px":""}"><span style="color:${b?"#111827":"#6B7280"};${b?"font-weight:600":""}">${l}</span><span style="color:#111827;font-weight:${b?700:500};text-align:right;font-variant-numeric:tabular-nums">${r}</span></div>`;
const slCoHead=co=>`<div style="display:flex;align-items:center;gap:10px"><img src="${esc(slLogo(co))}" alt="" style="height:26px;max-width:104px;object-fit:contain;flex:none"><div style="min-width:0;overflow:hidden"><b style="display:block;font-size:14px;color:#111827;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(co.name_th)}</b><span class="cap" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(co.branch||co.short||"")}</span></div></div>`;
function slErr(e){toast(e.message||String(e));repaint()}
function slLoad(){if(!SL.info){api("mySlipInfo").then(i=>{SL.info=i;repaint()}).catch(slErr);return}if(SL.info.enabled&&!SL.home)api("mySlipHome").then(h=>{SL.home=h;repaint()}).catch(slErr)}
V.slip=()=>{setTimeout(slLoad,0);const i=SL.info;if(!i)return band("สลิปเงินเดือน")+loadingV();
  if(!i.enabled)return band("สลิปเงินเดือน")+`<div class="pad">${nt("c-blue","info","สลิปเงินเดือนยังไม่เปิดใช้งาน")}</div>`;
  const H0=SL.home;if(!H0)return band("สลิปเงินเดือน")+loadingV();
  const y=H0.ytd,L0=H0.list,by={};L0.forEach(x=>{const k=String(x.pay_date||x.ym).slice(0,4);(by[k]=by[k]||[]).push(x)});
  const recent=x=>x.pay_date&&(Date.now()-new Date(x.pay_date+"T12:00:00"))<35*864e5;
  const sum=slCard(slCoHead(H0.co)+`<div class="cap" style="margin:10px 0 0">สรุปปี ${+y.year+543}</div><div style="display:flex;justify-content:space-between;border-top:1px solid #EEF0F2;margin-top:8px;padding-top:10px">${[["เงินได้สะสม",y.inc],["ภาษีสะสม",y.tax],["ประกันสังคม",y.sso]].map(k=>`<div><span class="cap" style="display:block">${k[0]}</span><b style="font-size:15px;color:#111827;font-variant-numeric:tabular-nums">${slM(k[1])}</b></div>`).join("")}</div>`);
  const list=Object.keys(by).sort().reverse().map(k=>`<div class="cap" style="margin:14px 2px 6px;font-weight:500">ปี ${+k+543}</div>`+slCard(by[k].map((x,j)=>`<button class="sl-r2" data-slipd="${esc(x.id)}" style="width:100%;display:flex;align-items:center;gap:10px;padding:12px 0;background:none;border:0;${j?"border-top:1px solid #EEF0F2;":""}text-align:left"><span style="flex:1;min-width:0"><b style="display:block;font-size:15px;color:#111827;font-weight:500">${x.kind==="bonus"?"โบนัส ":""}${slYm(x.ym)}</b><span class="cap">จ่าย ${x.pay_date?slD(x.pay_date):"—"}</span></span>${j===0&&k===Object.keys(by).sort().reverse()[0]&&recent(x)?'<span style="background:#EEF2FF;color:#3730A3;font-size:10px;padding:1px 7px;border-radius:6px">ใหม่</span>':""}<b style="font-size:15px;color:#111827;font-variant-numeric:tabular-nums">${slM(x.net)}</b>${ic("chevR","width:18px;height:18px;color:#9CA3AF")}</button>`).join(""),"padding:2px 16px")).join("");
  return band("สลิปเงินเดือน")+`<div class="pad" style="background:#F5F6F8">${sum}${L0.length?list:`<div style="margin-top:12px">${nt("c-blue","info","ยังไม่มีสลิป · รายการเดือนจะขึ้นที่นี่เมื่อ HR เผยแพร่สลิปเดือนนั้นแล้ว")}</div>`}<div class="cap" style="display:flex;gap:6px;align-items:center;margin-top:12px">${slI("lock",14,"#9CA3AF")}เห็นเฉพาะสลิปของตัวเอง · เดือนที่ HR เผยแพร่แล้วเท่านั้น</div></div>`};
V.slipd=id=>{const x=SL.det[id];
  if(!x){api("mySlip","",id).then(d=>{SL.det[id]=d;repaint()}).catch(slErr);return band("สลิปเงินเดือน")+loadingV()}
  const inc=x.lines.filter(l=>l.kind==="inc"),ded=x.lines.filter(l=>l.kind==="ded"),li=a=>a.map(l=>slRow(esc(l.name),slM(l.amount))).join("");
  const hd=(t)=>`<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:2px"><b style="font-size:14px;color:#111827">${t}</b><span class="cap">บาท</span></div>`;
  const top=slCard(slCoHead(x.co)+`<div style="border-top:1px solid #EEF0F2;margin-top:10px;padding-top:10px"><b style="display:block;font-size:16px;color:#111827">${x.run.kind==="bonus"?"ใบแจ้งโบนัส":"ใบแจ้งเงินเดือน"} · ${slYm(x.run.ym)}</b><span class="cap">รอบ ${slD(x.run.from)} – ${slD(x.run.to)} · วันที่จ่าย ${x.run.pay_date?slD(x.run.pay_date):"—"}</span></div>
    <div style="background:#F5F6F8;border:1px solid #E5E7EB;border-radius:12px;padding:12px 14px;margin-top:10px"><span class="cap">เงินได้สุทธิ (Net Pay)</span><b style="display:block;font-size:26px;color:#111827;font-variant-numeric:tabular-nums">${slM(x.net)} บาท</b>${x.bank?`<span class="cap" style="display:flex;gap:6px;align-items:center;margin-top:4px;color:#374151">${slI("bank",14,"#6B7280")}โอนเข้า ${esc(x.bank)}</span>`:""}</div>`);
  const who=slCard([["รหัสพนักงาน",x.code],["ชื่อ-นามสกุล",x.name],["แผนก / ตำแหน่ง",[x.dept,x.position].filter(Boolean).join(" · ")||"—"],["วันทำงาน",x.days+" วัน"]].map(k=>slRow(k[0],esc(k[1]))).join(""),"padding:6px 16px");
  const sI=slCard(hd("รายได้ (Earnings)")+li(inc)+slRow("รวมรายได้",slM(x.inc),1)),sD=slCard(hd("รายการหัก (Deductions)")+(ded.length?li(ded):'<span class="cap">ไม่มี</span>')+slRow("รวมรายการหัก",slM(x.ded),1));
  const btn=(k,l,a,col)=>`<button class="btn" data-${a}="${esc(id)}" style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:12px;background:#fff;color:#1F2937;border:1px solid #D1D5DB">${slI(k,20,col)}<b style="font-weight:600">${l}</b></button>`;   // 17 พ.ย. 2569 ผู้ใช้: ไอคอนรูปสีเขียว · PDF สีแดง
  return band("สลิปเงินเดือน")+`<div class="pad" style="background:#F5F6F8;display:flex;flex-direction:column;gap:12px">${top}${who}${sI}${sD}<div style="display:flex;gap:10px">${btn("img","บันทึกเป็นรูป","slipimg",SL_GREEN)}${btn("pdf","ดาวน์โหลด PDF","slippdf",SL_RED)}</div><div class="cap" style="display:flex;gap:6px;align-items:center">${slI("lock",14,"#9CA3AF")}เอกสารนี้เป็นความลับเฉพาะผู้รับ</div></div>`};
/* สลิปแบบเอกสาร (A4 แนวนอนครึ่งหน้า · Figma หน้า 42 D) วาดบน canvas ในเครื่อง ไม่ส่งไปที่ไหน · ใช้ทั้ง "บันทึกเป็นรูป" และ "ดาวน์โหลด PDF" */
function slLoadImg(src){return new Promise(ok=>{if(!src)return ok(null);const im=new Image();im.onload=()=>ok(im);im.onerror=()=>ok(null);im.src=src})}
async function slDraw(x){const W=1123,H=600,P=40,S=2,F=getComputedStyle(document.body).fontFamily||"sans-serif",TX="#1F2937",MU="#6B7280",HD="#EEF0F3";
  const c=document.createElement("canvas");c.width=W*S;c.height=H*S;const g=c.getContext("2d");g.scale(S,S);g.fillStyle="#fff";g.fillRect(0,0,W,H);
  const t=(s,xx,yy,sz,w,al,col,mw)=>{g.font=(w||400)+" "+sz+"px "+F;g.fillStyle=col||TX;g.textAlign=al||"left";g.textBaseline="top";let v=String(s==null?"":s);if(mw)while(v.length>1&&g.measureText(v).width>mw)v=v.slice(0,-2)+"…";g.fillText(v,xx,yy)};
  const bx=(xx,yy,w,h,bg,lw)=>{if(bg){g.fillStyle=bg;g.fillRect(xx,yy,w,h)}g.strokeStyle=TX;g.lineWidth=lw||0.75;g.strokeRect(xx,yy,w,h)};
  const co=x.co||{},lg=await slLoadImg(slLogo(co));if(lg){const h=40,w=Math.min(140,lg.width*h/lg.height);g.drawImage(lg,P,P,w,h)}
  const cx=P+160;t(co.name_th+(co.branch?" ("+co.branch+")":""),cx,P,15,700,"left",TX,520);t([co.address,co.phone?"โทร "+co.phone:""].filter(Boolean).join(" · "),cx,P+24,10,400,"left",MU,560);
  t(x.run.kind==="bonus"?"ใบแจ้งโบนัส · BONUS SLIP":"ใบแจ้งเงินเดือน · PAY SLIP",W-P,P,16,700,"right");t((x.run.kind==="bonus"?"โบนัส ":"")+slYm(x.run.ym)+" · จ่าย "+(x.run.pay_date?slD(x.run.pay_date):"—"),W-P,P+24,11,400,"right",MU);
  g.fillStyle=TX;g.fillRect(P,P+52,W-2*P,1.5);
  let y=P+64;const gw=(W-2*P)/4,gh=38,grid=[[["รหัสพนักงาน",x.code],["ชื่อ-นามสกุล",x.name],["แผนก",x.dept||"—"],["ตำแหน่ง",x.position||"—"]],[["รอบตัดยอด",slD(x.run.from)+" – "+slD(x.run.to)],["วันทำงาน",x.days+" วัน"],["โอนเข้าบัญชี",x.bank||"—"],["",""]]];
  grid.forEach((r,ri)=>r.forEach((k,ci)=>{const xx=P+ci*gw,yy=y+ri*gh;bx(xx,yy,gw,gh);if(k[0]){t(k[0],xx+8,yy+5,9,400,"left",MU);t(k[1],xx+8,yy+18,12,600,"left",TX,gw-16)}}));
  y+=gh*2+12;const tw=W-2*P-230,cl=[[P,tw*.38,"รายได้","left"],[P+tw*.38,tw*.12,"จำนวน","right"],[P+tw*.5,tw*.15,"จำนวนเงิน","right"],[P+tw*.65,tw*.2,"รายการหัก","left"],[P+tw*.85,tw*.15,"จำนวนเงิน","right"]];
  const inc=x.lines.filter(l=>l.kind==="inc"),ded=x.lines.filter(l=>l.kind==="ded"),rows=Math.max(5,inc.length,ded.length),th=30,tb=Math.min(rows,9)*22+16,tf=30;
  cl.forEach(k=>{bx(k[0],y,k[1],th,HD);t(k[2],k[3]==="right"?k[0]+k[1]-8:k[0]+8,y+8,11,600,k[3])});cl.forEach(k=>bx(k[0],y+th,k[1],tb));
  inc.slice(0,9).forEach((l,i)=>{const yy=y+th+10+i*22;t(l.name,cl[0][0]+8,yy,11,400,"left",TX,cl[0][1]-16);if(l.code==="salary"&&x.days)t(x.days+" วัน",cl[1][0]+cl[1][1]-6,yy,11,400,"right");t(slM(l.amount),cl[2][0]+cl[2][1]-6,yy,11,500,"right")});
  ded.slice(0,9).forEach((l,i)=>{const yy=y+th+10+i*22;t(l.name,cl[3][0]+8,yy,11,400,"left",TX,cl[3][1]-16);t(slM(l.amount),cl[4][0]+cl[4][1]-6,yy,11,500,"right")});
  const yf=y+th+tb;bx(P,yf,cl[2][0]-P,tf,HD);t("รวมรายได้",P+8,yf+8,11,600);bx(cl[2][0],yf,cl[2][1],tf,HD);t(slM(x.inc),cl[2][0]+cl[2][1]-6,yf+8,12,700,"right");
  bx(cl[3][0],yf,cl[3][1],tf,HD);t("รวมรายการหัก",cl[3][0]+8,yf+8,11,600);bx(cl[4][0],yf,cl[4][1],tf,HD);t(slM(x.ded),cl[4][0]+cl[4][1]-6,yf+8,12,700,"right");
  const nx=W-P-218,nh=th+tb+tf;bx(nx,y,218,nh,"#F8F9FA",1.5);t("เงินได้สุทธิ",nx+109,y+nh/2-56,13,600,"center");t(slM(x.net),nx+109,y+nh/2-24,28,700,"center");t("บาท",nx+109,y+nh/2+14,11,400,"center",MU);
  y=yf+tf+16;const yt=x.ytd||{},yw=(W-2*P-230)/3;[["เงินได้สะสมทั้งปี",yt.inc],["ภาษีสะสมทั้งปี",yt.tax],["ประกันสังคมสะสม",yt.sso]].forEach((k,i)=>{const xx=P+i*yw;bx(xx,y,yw,22,HD);t(k[0],xx+yw/2,y+5,10,600,"center");bx(xx,y+22,yw,28);t(slM(k[1]),xx+yw-8,y+29,12,500,"right")});
  [["ลงชื่อผู้รับเงิน",y+10],["ลงชื่อผู้จ่ายเงิน",y+40]].forEach(k=>{t(k[0],nx,k[1],10,400,"left",MU);g.fillStyle=TX;g.fillRect(nx+88,k[1]+13,130,0.75)});
  const fy=H-P-8;g.fillStyle="#D1D5DB";g.fillRect(P,fy-10,W-2*P,1);const now=new Date();
  t("เอกสารออกจากระบบ Push Media Center · เอกสารนี้เป็นความลับเฉพาะผู้รับ",P,fy,9,400,"left",MU);t("ออกเอกสาร "+now.getDate()+"/"+(now.getMonth()+1)+"/"+(now.getFullYear()+543)+" "+String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0")+" น.",W-P,fy,9,400,"right",MU);
  return c}
const slName=(x,ext)=>"สลิป-"+x.run.ym+(x.run.kind==="bonus"?"-โบนัส":"")+"."+ext;
/* PDF หน้าเดียว (A4 แนวนอน) ฝังรูป JPEG ของสลิป · เขียนไฟล์เอง ไม่ใช้ไลบรารี */
function slPdf(canvas){const jpg=atob(canvas.toDataURL("image/jpeg",0.92).split(",")[1]),iw=canvas.width,ih=canvas.height,PW=842,PH=595,m=24,w=PW-2*m,h=w*ih/iw,yy=PH-m-h;
  const enc=new TextEncoder(),parts=[],off=[];let len=0;const push=s=>{const b=typeof s==="string"?enc.encode(s):s;parts.push(b);len+=b.length};
  const img=new Uint8Array(jpg.length);for(let i=0;i<jpg.length;i++)img[i]=jpg.charCodeAt(i);const cs=`q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${m} ${yy.toFixed(2)} cm /Im0 Do Q`;
  push("%PDF-1.4\n");const obj=(n,body)=>{off[n]=len;push(n+" 0 obj\n");body();push("\nendobj\n")};
  obj(1,()=>push("<< /Type /Catalog /Pages 2 0 R >>"));obj(2,()=>push("<< /Type /Pages /Kids [3 0 R] /Count 1 >>"));
  obj(3,()=>push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`));
  obj(4,()=>{push(`<< /Type /XObject /Subtype /Image /Width ${iw} /Height ${ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`);push(img);push("\nendstream")});
  obj(5,()=>push(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
  const xr=len;push("xref\n0 6\n0000000000 65535 f \n"+[1,2,3,4,5].map(n=>String(off[n]).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"+xr+"\n%%EOF");
  return new Blob(parts,{type:"application/pdf"})}
/* ส่งไฟล์ให้ผู้ใช้: มือถือที่แชร์ไฟล์ได้ = เมนูแชร์ (บันทึกลงไฟล์/รูปได้) · ไม่ได้ = ดาวน์โหลดตรง */
async function slGive(blob,name){try{const f=new File([blob],name,{type:blob.type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return}}catch(e){if(e&&e.name==="AbortError")return}
  const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
/* หน้าตัวอย่างก่อนบันทึก (17 พ.ย. 2569 ผู้ใช้: กด PDF ให้ขึ้นหน้าเอกสารก่อน) · pdf = true → ปุ่มดาวน์โหลด PDF · false → บันทึกเป็นรูป */
async function slPreview(x,pdf){const c=await slDraw(x),url=c.toDataURL("image/png"),ov=document.createElement("div");
  ov.style.cssText="position:fixed;inset:0;z-index:9999;background:#F5F6F8;display:flex;flex-direction:column;overflow:auto";
  const act=pdf?`<button class="btn" data-slpv="pdf" style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:12px;background:#fff;border:1px solid #D1D5DB;color:#1F2937"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style="flex:none"><path d="M4 1.5h8l5 5v12H4z" fill="none" stroke="#DC2626" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 1.5v5h5" fill="none" stroke="#DC2626" stroke-width="1.5" stroke-linejoin="round"/><rect x="1" y="10" width="13" height="7" rx="2" fill="#DC2626"/><text x="7.5" y="15.2" text-anchor="middle" font-size="4.8" font-weight="700" fill="#fff" font-family="Arial,sans-serif">PDF</text></svg><b style="font-weight:600">Export PDF</b></button>`
    :`<a class="btn" href="${url}" download="${esc(slName(x,"png"))}" style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:12px;background:#fff;border:1px solid #D1D5DB;color:#1F2937;text-decoration:none">${slI("img",20,SL_GREEN)}<b style="font-weight:600">ดาวน์โหลดรูป</b></a>`;
  ov.innerHTML=`<div style="position:sticky;top:0;height:52px;background:#fff;border-bottom:1px solid #EEF0F2;display:flex;align-items:center;justify-content:center"><button data-slimgx aria-label="ย้อนกลับ" style="position:absolute;left:8px;top:8px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:none;border:0;padding:0;color:#111827">${ic("chevL","width:22px;height:22px")}</button><b style="font-size:16px;white-space:nowrap">${pdf?"ตัวอย่างเอกสาร PDF":"ตัวอย่างรูปสลิป"}</b></div>
    <div style="padding:16px;display:flex;flex-direction:column;gap:12px;align-items:center"><img src="${url}" alt="สลิปเงินเดือน" style="width:100%;max-width:760px;border:1px solid #E5E7EB;border-radius:8px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.06)">
    <span class="cap" style="text-align:center">${pdf?"ตรวจเอกสารแล้วกดดาวน์โหลด · iPhone เลือก \"บันทึกไปยังไฟล์\"":"กดค้างที่รูปแล้วเลือก \"บันทึกรูป\" หรือกดดาวน์โหลดรูป"}</span>
    <div style="display:flex;gap:10px;width:100%;max-width:760px">${act}<button class="btn" data-slimgx style="flex:1;padding:12px;border-radius:12px;background:#fff;border:1px solid #D1D5DB;color:#1F2937">ปิด</button></div></div>`;
  ov.addEventListener("click",e=>{if(e.target.closest("[data-slimgx]")){ov.remove();return}const b=e.target.closest("[data-slpv]");if(b){b.disabled=true;slGive(slPdf(c),slName(x,"pdf")).catch(()=>toast("ดาวน์โหลดไม่ได้ · ลองบันทึกเป็นรูป")).finally(()=>{b.disabled=false})}});document.body.appendChild(ov)}
document.addEventListener("click",e=>{const t=e.target.closest("[data-slipd],[data-slipimg],[data-slippdf]");if(!t)return;
  if(t.dataset.slipimg!==undefined){const d=SL.det[t.dataset.slipimg];if(d)slPreview(d,false).catch(()=>toast("สร้างรูปไม่ได้ · ลองใหม่"));return}
  if(t.dataset.slippdf!==undefined){const d=SL.det[t.dataset.slippdf];if(d)slPreview(d,true).catch(()=>toast("สร้างเอกสารไม่ได้ · ลองใหม่"));return}
  if(t.dataset.slipd){go("slipd:"+t.dataset.slipd);return}});

start();
