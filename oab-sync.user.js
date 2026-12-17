// ==UserScript==
// @name         LINE OA Billing Sync → ระบบ HR + Google Sheets
// @namespace    push-media
// @version      3.0.1
// @description  ดึงประวัติการชำระเงิน LINE OA ทุกบัญชี แล้วส่งเข้าระบบ HR (เมนู บิล LINE OA) และ Google Sheets เดิม · ดาวน์โหลดใบกำกับภาษี/ใบเสร็จ PDF จาก LINE ส่งเข้าระบบ HR เอง (รุ่น 3)
// @match        https://manager.line.biz/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @connect      script.google.com
// @connect      script.googleusercontent.com
// @connect      workers.dev
// @connect      pct.push.co.th
// @connect      manager.line.biz
// @connect      *
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  /* ======================= CONFIG ======================= */
  const CONFIG = {
    PMHR_URL: '__PMHR_URL__',   // ระบบ HR (ใส่ให้แล้วตอนดาวน์โหลดจากเมนู บิล LINE OA › ดึงบิล)
    PMHR_KEY: '__PMHR_KEY__',   // คีย์ส่วนตัว (ยกเลิกได้ในหน้าเดียวกัน)
    GAS_URL: 'https://script.google.com/macros/s/XXXXXXXX/exec', // ← Google Sheets เดิม (คัดลอกจากสคริปต์รุ่น 1 · ไม่ใส่ = ส่งเข้าระบบ HR อย่างเดียว)
    TOKEN: 'ใส่ SYNC_TOKEN จาก setup()',                          // ← SYNC_TOKEN ของ Sheets เดิม
    BOTS: ['@972molxf', '@851vpmxh', '@308wsckx'],               // Push Service Center, Push Media, Push Media Center
    AUTO_INTERVAL_H: 6,   // auto sync ไม่เกิน 1 ครั้ง / 6 ชม.
    AUTO_PAGES: 2,        // auto: ดึง 2 หน้าล่าสุด (20 รายการ) ต่อบัญชี
    FULL_PAGES: 99,       // manual: ดึงทั้งหมด
  };
  const LAST_KEY = 'oaBillingLastSync';
  /* ====================================================== */

  let running = false;

  async function getJSON(path) {
    const r = await fetch(path, { credentials: 'include', headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error(`${path} → HTTP ${r.status}`);
    return r.json();
  }

  async function getBotNames() {
    try {
      const j = await getJSON('/api/bots/recent');
      return Object.fromEntries((j.bots || []).map(b => [b.basicSearchId, b.name]));
    } catch (_) {
      return {};
    }
  }

  async function fetchHistories(botId, maxPages) {
    const out = [];
    for (let page = 1; page <= maxPages; page++) {
      const j = await getJSON(`/api/bots/${encodeURIComponent(botId)}/purchase/paymentHistories?page=${page}`);
      const h = j.histories || {};
      out.push(...(h.list || []));
      const totalPages = Math.ceil((h.totalCount || 0) / (h.rowsPerPage || 10));
      if (page >= totalPages) break;
    }
    return out;
  }

  // ส่งเฉพาะ field ที่ใช้ — ไม่ส่งเลขบัตร
  function slim(r, botId, botName) {
    return {
      botId,
      botName,
      channelTransactionId: r.channelTransactionId,
      billingDate: r.billingDate,
      paymentDateTime: r.paymentDateTime,
      targetMonth: r.targetMonth,
      itemStartDate: r.itemStartDate,
      itemEndDate: r.itemEndDate,
      itemType: r.itemType,
      itemName: r.itemName,
      quantity: r.quantity,
      paidStatus: r.paidStatus,
      taxableAmount: r.taxableAmount,
      taxAmount: r.taxAmount,
      taxIncludedAmount: r.taxIncludedAmount,
      paymentAmount: r.paymentAmount,
      couponUsedAmount: r.couponUsedAmount,
      withholdingTaxDeductAmount: r.withholdingTaxDeductAmount,
      paymentMethodType: r.paymentMethodType,
      brandName: r.brandName,
      invoiceNumber: r.invoiceNumber,
      lineCompanyName: r.lineCompanyName,
      currency: r.currency,
    };
  }

  const gasOn = () => /^https:\/\/script\.google\.com\/macros\/s\/(?!XXXX)/.test(CONFIG.GAS_URL);
  function postToGas(payload, url) {
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: 'POST',
        url: url || CONFIG.GAS_URL,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        data: JSON.stringify(payload),
        timeout: 60000,
        onload: x => {
          try { resolve(JSON.parse(x.responseText)); }
          catch (_) { reject(new Error(`GAS ตอบกลับไม่ใช่ JSON (HTTP ${x.status})`)); }
        },
        onerror: () => reject(new Error('network error')),
        ontimeout: () => reject(new Error('timeout')),
      });
    });
  }

  /* ใบเสร็จ (รุ่น 3 · 17 ธ.ค. 2569): ระบบ HR ตอบรายการบิลที่ยังไม่มีใบเสร็จ (need) → ขอข้อมูลใบเสร็จจาก LINE OA Manager
   * /api/bots/<บัญชี>/purchase/th/withholding/receipt/<เลขรายการ> → receiptUrl (…/download) = ไฟล์ PDF ตัวจริง → ส่งเข้าระบบ HR (/api/oab/rcpt) */
  const b64 = buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
  const isPdf = buf => { const u = new Uint8Array(buf, 0, 5); return String.fromCharCode.apply(null, u) === '%PDF-'; };
  function gmBin(url) {
    return new Promise((resolve, reject) => GM_xmlhttpRequest({ method: 'GET', url: new URL(url, location.origin).href, responseType: 'arraybuffer', anonymous: false,
      onload: r => r.status === 200 ? resolve(r.response) : reject(new Error('HTTP ' + r.status)), onerror: () => reject(new Error('ดาวน์โหลดไม่ได้')) }));
  }
  async function getPdf(url) {
    try { const r = await fetch(url, { credentials: 'include' }); if (r.ok) { const buf = await r.arrayBuffer(); if (isPdf(buf)) return buf; } } catch (e) { /* ข้ามไปวิธีสำรอง */ }
    const buf = await gmBin(url); if (!isPdf(buf)) throw new Error('ไม่ใช่ไฟล์ PDF'); return buf;
  }
  async function pullReceipts(need) {
    const out = { ok: 0, skip: 0, fail: [] }, rcUrl = CONFIG.PMHR_URL.replace(/\/ingest$/, '/rcpt');
    for (const n of (need || []).slice(0, 40)) {
      try {
        const info = await getJSON(`/api/bots/${encodeURIComponent(n.bot)}/purchase/th/withholding/receipt/${encodeURIComponent(n.tx)}`);
        if (!info || !info.receiptUrl || (info.invoiceStatus && info.invoiceStatus !== 'ISSUED')) { out.skip++; continue; }
        const buf = await getPdf(info.receiptUrl);
        const r = await postToGas({ k: CONFIG.PMHR_KEY, v: 3, tx: n.tx, bot: n.bot, b64: b64(buf) }, rcUrl);
        if (r.ok) out.ok++; else out.fail.push(n.tx + ': ' + (r.error || 'ส่งไม่สำเร็จ'));
      } catch (e) { out.fail.push(n.tx + ': ' + e.message); }
    }
    return out;
  }

  async function sync({ force = false } = {}) {
    if (running) return;
    const last = GM_getValue(LAST_KEY, 0);
    if (!force && Date.now() - last < CONFIG.AUTO_INTERVAL_H * 3600e3) return;

    running = true;
    if (force) toast('กำลังดึงบิลทุกบัญชี...');
    try {
      const names = await getBotNames();
      const records = [];
      const errors = [];

      for (const id of CONFIG.BOTS) {
        try {
          const list = await fetchHistories(id, force ? CONFIG.FULL_PAGES : CONFIG.AUTO_PAGES);
          list.forEach(r => records.push(slim(r, id, names[id] || id)));
        } catch (e) {
          errors.push(`${id}: ${e.message}`);
        }
      }
      if (!records.length && errors.length) throw new Error(errors.join(' | '));

      const source = force ? 'manual' : 'auto';
      // 1) ระบบ HR (หลัก · ส่งเข้ากลุ่มผ่าน Workflow)
      const res = await postToGas({ k: CONFIG.PMHR_KEY, v: 3, source, records, errors }, CONFIG.PMHR_URL);
      if (!res.ok) throw new Error('ระบบ HR: ' + (res.error || 'ส่งไม่สำเร็จ'));
      // 2) Google Sheets เดิม (เก็บไว้ก่อน · ปิดการแจ้งกลุ่มฝั่ง Apps Script แล้ว กันข้อความซ้ำ)
      let gasNote = '';
      if (gasOn()) { try { const g = await postToGas({ token: CONFIG.TOKEN, source, records, errors }); if (!g.ok) gasNote = '\nSheets: ' + (g.error || 'ส่งไม่สำเร็จ'); } catch (e) { gasNote = '\nSheets: ' + e.message; } }

      // 3) ใบเสร็จที่ระบบ HR ยังไม่มี
      let rc = { ok: 0, skip: 0, fail: [] }; const nd = Array.isArray(res.need) ? res.need.length : -1;
      if (nd > 0) { if (force) toast(`กำลังดาวน์โหลดใบเสร็จ ${nd} ใบ...`); rc = await pullReceipts(res.need); }
      /* 3.0.1: บอกผลใบเสร็จทุกครั้งที่กดดึงเอง (ผู้ใช้ 17 ธ.ค. 2569 ดึงแล้วไม่รู้ว่าใบเสร็จไปไหน) */
      const rcNote = nd < 0 ? (force ? '\nใบเสร็จ: ระบบ HR ยังไม่รองรับ' : '') : (force || rc.ok || rc.fail.length) ? '\nใบเสร็จ (สคริปต์ 3.0.1): ' + (nd === 0 ? 'ครบทุกบิลแล้ว' :
        `ต้องโหลด ${nd} · ส่งเข้าระบบ ${rc.ok}` + (rc.skip ? ` · LINE ยังไม่ออก ${rc.skip}` : '') + (rc.fail.length ? ` · ไม่สำเร็จ ${rc.fail.length}: ${rc.fail.slice(0, 3).join(' | ')}` : '')) : '';

      GM_setValue(LAST_KEY, Date.now());
      if (force || res.inserted || errors.length || gasNote || rcNote) {
        toast(`ดึงบิลแล้ว: ใหม่ ${res.inserted} · อัปเดต ${res.updated} · ทั้งหมด ${res.received}` + (res.silent && res.inserted ? '\n(นำเข้าครั้งแรก ไม่ส่งเข้ากลุ่ม)' : '') +
          (errors.length ? `\n${errors.join('\n')}` : '') + gasNote + rcNote, !!(errors.length || gasNote || rc.fail.length));
      }
    } catch (e) {
      console.error('[OA Billing Sync]', e);
      toast('ดึงบิลไม่สำเร็จ: ' + e.message, true);
    } finally {
      running = false;
    }
  }

  function toast(msg, warn = false) {
    const el = document.createElement('div');
    el.textContent = msg;
    Object.assign(el.style, {
      position: 'fixed', right: '16px', bottom: '16px', zIndex: 2147483647,
      maxWidth: '360px', padding: '10px 14px', borderRadius: '10px', whiteSpace: 'pre-line',
      font: '13px/1.5 system-ui, sans-serif', color: '#fff',
      background: warn ? '#b45309' : '#15803d', boxShadow: '0 6px 20px rgba(0,0,0,.25)',
    });
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  }

  GM_registerMenuCommand('ดึงบิล LINE OA (ทั้งหมด)', () => sync({ force: true }));
  setTimeout(() => sync(), 4000);
})();
