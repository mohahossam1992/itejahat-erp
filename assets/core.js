// ITEJAHAT ONE shared helpers for the Finance and HR modules.
// Data stays in this browser (localStorage). The drivers module's data is read
// (and, for approved HR actions, written) under its own key.
window.CORE = (() => {
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const p2 = n => String(n).padStart(2, '0');
  const ds = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const today = () => ds(new Date());
  const num = v => { const n = parseFloat(String(v ?? '').replace(/,/g, '')); return isFinite(n) ? n : 0; };
  const fm = (n, d = 0) => Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const money = n => fm(n, 2);
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const daysIn = ym => { const [y, m] = ym.split('-').map(Number); return new Date(y, m, 0).getDate(); };
  const addDays = (d, k) => { const [y, m, dd] = d.split('-').map(Number); return ds(new Date(y, m - 1, dd + k)); };
  const addMonth = (ym, k) => { const [y, m] = ym.split('-').map(Number); const d = new Date(y, m - 1 + k, 1); return d.getFullYear() + '-' + p2(d.getMonth() + 1); };
  const monthName = ym => { const [y, m] = ym.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString('ar-AE', { month: 'long', year: 'numeric' }); };
  const daysTo = d => { if (!d) return null; const [y, m, dd] = d.split('-').map(Number); const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((new Date(y, m - 1, dd) - t) / 864e5); };
  const daysBetween = (a, b) => { const [y1, m1, d1] = a.split('-').map(Number), [y2, m2, d2] = b.split('-').map(Number); return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 864e5) + 1; };
  let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2800); };

  // storage
  const load = (key, def) => { try { return Object.assign(structuredClone(def), JSON.parse(localStorage.getItem(key) || 'null') || {}); } catch (e) { return structuredClone(def); } };
  const save = (key, obj) => { try { localStorage.setItem(key, JSON.stringify(obj)); return true; } catch (e) { toast('تعذر الحفظ: مساحة المتصفح ممتلئة؟'); return false; } };
  const DKEY = 'itejahat-drivers-v1';
  const drivers = () => load(DKEY, { drivers: {}, vehicles: {}, fines: {}, att: {}, fuel: {}, cod: {}, closings: {}, invoices: {}, settlements: {}, cfg: {} });
  // read-modify-write on the drivers module's data (it reloads when it sees the change)
  const driversWrite = fn => { const D = drivers(); fn(D); return save(DKEY, D); };

  // files
  const saveFile = (filename, blob) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); };
  const exportX = (name, sheets) => {
    if (!self.XLSX) { toast('مكتبة Excel لم تُحمّل بعد'); return; }
    const wb = XLSX.utils.book_new();
    for (const [sn, aoa] of sheets) { const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = aoa[0].map(() => ({ wch: 16 })); XLSX.utils.book_append_sheet(wb, ws, sn.slice(0, 31)); }
    wb.Workbook = { Views: [{ RTL: true }] };
    saveFile(name + '.xlsx', new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })], { type: 'application/octet-stream' }));
  };
  const printHtml = (name, html) => { saveFile(name + '.html', new Blob([html], { type: 'text/html' })); toast('افتح الملف واطبعه أو احفظه PDF'); };
  const parseDate = v => {
    if (v instanceof Date && !isNaN(v)) return ds(v);
    if (typeof v === 'number' && v > 20000 && v < 80000) { const d = new Date(Math.round((v - 25569) * 864e5)); return d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1) + '-' + p2(d.getUTCDate()); }
    const s = String(v ?? '').trim(); let m;
    if ((m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))) return m[1] + '-' + p2(m[2]) + '-' + p2(m[3]);
    if ((m = s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})/))) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return y + '-' + p2(m[2]) + '-' + p2(m[1]); }
    const d = new Date(s); return isNaN(d) ? '' : ds(d);
  };
  const readSheet = async file => { const wb = XLSX.read(await file.arrayBuffer(), { cellDates: true }); return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: '', raw: true }); };

  // modal
  let mSave = null;
  const openModal = (title, body, onSave, extra = '') => {
    $('#md').innerHTML = `<h3 style="font-size:22px">${title}</h3><form id="mForm">${body}<div class="act">${extra}<button type="button" data-act="mClose">إلغاء</button>${onSave ? '<button class="pri" type="submit">حفظ</button>' : ''}</div></form>`;
    mSave = onSave; $('#ov').classList.add('on'); setTimeout(() => $('#md input,#md select')?.focus(), 30);
  };
  const closeModal = () => { $('#ov').classList.remove('on'); mSave = null; };
  const ask = (msg, yes) => openModal('تأكيد', `<p>${esc(msg)}</p>`, () => { closeModal(); yes(); });
  const F = (name, label, val, type = 'text', attrs = '') => `<label>${label}<input name="${name}" type="${type}" value="${esc(val ?? '')}" ${attrs}></label>`;
  const SEL = (name, label, opts, val) => `<label>${label}<select name="${name}">${opts.map(o => Array.isArray(o) ? `<option value="${esc(o[0])}"${String(val ?? '') === String(o[0]) ? ' selected' : ''}>${esc(o[1])}</option>` : `<option${val === o ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;

  // shell: header, tabs, back/home, routing
  const shell = ({ title, sub, tabs, views, render, onClick, onChange, onSubmit }) => {
    const UI = { tab: tabs[0][0] };
    const stack = []; let goingBack = false;
    const drawNav = () => { $('#nav').innerHTML = tabs.map(([k, t]) => `<a href="#${k}"${UI.tab === k ? ' aria-current="page"' : ''}>${t}</a>`).join(''); $('#back').disabled = stack.length <= 1; };
    const draw = () => { drawNav(); const v = $('#view'); v.innerHTML = views[UI.tab](); v.classList.remove('view'); void v.offsetWidth; v.classList.add('view'); ART.countUp(v); render && render(); };
    const route = () => { const h = location.hash.slice(1); UI.tab = tabs.some(t => t[0] === h) ? h : tabs[0][0]; if (goingBack) goingBack = false; else if (stack[stack.length - 1] !== UI.tab) stack.push(UI.tab); draw(); window.scrollTo(0, 0); };
    addEventListener('hashchange', route);
    $('#title').textContent = title; $('#sub').textContent = sub;
    $('#back').addEventListener('click', () => { if (stack.length > 1) { stack.pop(); goingBack = true; location.hash = stack[stack.length - 1]; } });
    $('#ov').addEventListener('click', e => { if (e.target.id === 'ov') closeModal(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && $('#ov').classList.contains('on')) closeModal(); });
    document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; if (b.dataset.act === 'mClose') return closeModal(); onClick && onClick(b.dataset.act, b, e); });
    document.addEventListener('change', e => onChange && onChange(e.target, e));
    document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'mForm') { mSave && mSave(Object.fromEntries(new FormData(e.target))); return; } onSubmit && onSubmit(e.target, Object.fromEntries(new FormData(e.target))); });
    addEventListener('storage', e => { if (e.key && e.key.startsWith('itejahat-')) draw(); });
    route();
    return { UI, draw };
  };

  const FT = { traffic: ['مخالفة مرورية', -1], admin: ['جزاء إداري', -1], damage: ['تلف / فقد', -1], cash: ['عجز تحصيل نقدي', -1], advance: ['سلفة', -1], other: ['خصم آخر', -1], bonus: ['مكافأة / حافز', 1], allow: ['بدل إضافي', 1] };
  const PLATFORMS = ['طلبات', 'ديليفرو', 'كريم', 'نون', 'كيتا', 'أمازون', 'عام / الشركة', 'أخرى'];
  return { $, esc, p2, ds, today, num, fm, money, uid, daysIn, addDays, addMonth, monthName, daysTo, daysBetween, toast, load, save, drivers, driversWrite, DKEY, saveFile, exportX, printHtml, parseDate, readSheet, openModal, closeModal, ask, F, SEL, shell, FT, PLATFORMS };
})();
