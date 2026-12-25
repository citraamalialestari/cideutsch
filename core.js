'use strict';
/* Deutsch Cifocus · mesin inti. Semua penyimpanan memakai awalan dcf_, cache dcf-. */
window.D = {};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PRE = 'dcf_';
const LS = {
  get(k, d) { try { const v = localStorage.getItem(PRE + k); return v == null ? d : JSON.parse(v) } catch (e) { return d } },
  set(k, v) { try { localStorage.setItem(PRE + k, JSON.stringify(v)); return true } catch (e) { toast(T('full')); return false } },
  del(k) { try { localStorage.removeItem(PRE + k) } catch (e) {} },
  keys() { const r = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PRE)) r.push(k) } } catch (e) {} return r }
};
const rawGet = k => { try { return localStorage.getItem(k) } catch (e) { return null } };

/* ---------- migrasi dari aplikasi Jerman lama (kunci dz-*) ---------- */
(function migrate() {
  if (LS.get('mig', 0) >= 1) return;
  const j = k => { const v = rawGet(k); if (v == null) return undefined; try { return JSON.parse(v) } catch (e) { return v } };
  const cfg = LS.get('cfg', {}), st = LS.get('st', {});
  const th = rawGet('dz-theme'); if (th === 'light' || th === 'dark') cfg.theme = th;
  if (rawGet('dz-slow') === '1') cfg.slowDefault = true;
  const r = parseFloat(j('dz-rate')); if (r) cfg.slowRate = r;
  const old = j('dz-stats');
  if (old && typeof old === 'object') {
    st.days = Object.assign({}, old.days || {}, st.days || {});
    st.stat = st.stat || {}; const s = st.stat.alt || [0, 0]; s[0] += old.c || 0; s[1] += old.t || 0; st.stat.alt = s;
    st.xp = (st.xp || 0) + (old.c || 0) * 3 + (old.t || 0);
  }
  const draft = j('dz-draft'); if (typeof draft === 'string' && draft.trim()) LS.set('draft_alt', draft);
  const plan = j('dz-plan'); if (plan && typeof plan === 'object') LS.set('plan_alt', plan);
  LS.set('cfg', cfg); LS.set('st', st); LS.set('mig', 1);
})();

const CFG = Object.assign({ name: '', ava: 'fritzi', photo: '', target: 'A1', exam: '', xpGoal: 50, lang: 'id', theme: 'auto', vf: '', vm: '', accent: 'de-DE', rate: 1, slowRate: .62, slowDefault: false, hilfe: true, sfx: true, wald: false }, LS.get('cfg', {}));
const saveCfg = () => LS.set('cfg', CFG);
const LANGS = { id: 'Bahasa Indonesia', en: 'English', de: 'Deutsch', ms: 'Bahasa Melayu', es: 'Español', fr: 'Français', pt: 'Português', it: 'Italiano', nl: 'Nederlands', tr: 'Türkçe', ru: 'Русский', ar: 'العربية', hi: 'हिन्दी', th: 'ไทย', vi: 'Tiếng Việt', zh: '中文', ja: '日本語', ko: '한국어' };
if (!LANGS[CFG.lang]) CFG.lang = 'id';
/* teks menu: data-ui.js. Materi selalu bahasa Jerman. */
function T(k, ...a) { const U = window.UI || {}; let s = (U[CFG.lang] && U[CFG.lang][k]) ?? (U.en && U.en[k]) ?? (U.id && U.id[k]) ?? k; if (Array.isArray(s)) s = pick(s); return String(s).replace(/\{(\d)\}/g, (_, i) => a[i] ?? '') }
function applyLang() { const h = document.documentElement; h.lang = CFG.lang; h.dir = CFG.lang === 'ar' ? 'rtl' : 'ltr' }

/* ---------- utilitas ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = s => String(s ?? '').replace(/<[^>]+>/g, '').replace(/\{[mfnp]\|([^}]*)\}/g, '$1').replace(/\*\*/g, '');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const pick = a => a[Math.random() * a.length | 0], ri = (a, b) => a + (Math.random() * (b - a + 1) | 0);
const dkey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const mmss = s => { s = Math.max(0, Math.ceil(s)); return String(s / 60 | 0).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') };
const wcount = t => (String(t).trim().match(/\S+/g) || []).length;
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild };
/* warna artikel: {m|der Tisch} {f|die Lampe} {n|das Buch} {p|die Bücher}; **fett** */
const ART = { der: 'm', die: 'f', das: 'n', pl: 'p' };
const col = s => String(s ?? '').replace(/\{([mfnp])\|([^}]*)\}/g, (_, g, t) => `<b class="a${g}">${t}</b>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
let toastT; function toast(m) { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2800) }
async function copyText(t) { try { await navigator.clipboard.writeText(t) } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); try { document.execCommand('copy') } catch (_) {} a.remove() } toast(T('copied')) }
const ICO = {
  vol: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/></svg>',
  turtle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15c0-4 3-7 7-7s7 3 7 7z"/><path d="M19 13h2.5M6 15l-1 3M18 15l1 3M9 9l1.5 3h3L15 9"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
  help: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.2v.3"/></svg>'
};
/* tombol suara normal + pelan */
const say = (t, v = '') => `<span class="says"><button class="sb" data-say="${esc(strip(t))}" data-v="${v}" aria-label="${esc(T('play'))}">${ICO.vol}</button><button class="sb slow" data-say="${esc(strip(t))}" data-v="${v}" data-slow="1" aria-label="${esc(T('slow'))}">${ICO.turtle}</button></span>`;
const say1 = (t, v = '') => `<button class="sb" data-say="${esc(strip(t))}" data-v="${v}" aria-label="${esc(T('play'))}">${ICO.vol}</button>`;
/* Hilfe: tertutup, hanya dibuka bila diketuk */
/* teks bantuan sesuai bahasa menu: id = asli, bahasa lain = file data-hilfe-xx (cadangan English) */
const HX = (kind, key, idText) => { if (CFG.lang === 'id') return idText; const H = D['hilfe-' + CFG.lang] || D['hilfe-en']; return (H && H[kind] && H[kind][key]) || idText };
/* terjemahan sub/catatan/alasan materi (D.tr); menu Deutsch memakai teks asli */
const TRL = (id, k, i, orig) => { if (CFG.lang === 'de' || !D.tr) return orig; const t = (D.tr[CFG.lang] || D.tr.en)[id]; if (!t) return orig; const v = k === 's' ? t[0] : (t[k === 'n' ? 1 : 2] || [])[i]; return v || orig };
const hilfe = txt => (!CFG.hilfe || !txt || document.body.classList.contains('exam')) ? '' : `<details class="hilfe"><summary>${ICO.help}<span>Hilfe</span></summary><div class="hb" dir="ltr">${col(txt)}</div></details>`;

/* ---------- data dimuat saat dibutuhkan ---------- */
const loading = {};
const need1 = n => D[n] ? Promise.resolve() : loading[n] || (loading[n] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'data-' + n + '.js?v=5'; s.onload = () => ok(1); s.onerror = () => { delete loading[n]; s.remove(); no(new Error('data ' + n)) }; document.head.append(s) }));
const need = (...ns) => Promise.all(ns.map(need1));

/* ---------- suara Jerman ---------- */
const synth = window.speechSynthesis; let VO = [], playTok = 0;
const NOVEL = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|\bfred\b|junior|ralph|kathy|deranged|hysterical|pipe|princess|eddy|\bflo\b|grandma|grandpa|\breed\b|rocko|\bsandy\b|shelley/i;
const PREF = { f: ['Anna', 'Petra', 'Helena', 'Katja', 'Marlene', 'Vicki', 'Hedda', 'Amala', 'Google Deutsch'], m: ['Markus', 'Viktor', 'Yannick', 'Martin', 'Conrad', 'Hans', 'Stefan', 'Killian'] };
const vlang = v => v.lang.replace('_', '-');
function loadVoices() { if (!synth) return; try { const v = synth.getVoices().filter(x => /^de/i.test(x.lang) && !NOVEL.test(x.name)); if (v.length) VO = v } catch (e) {} }
if (synth) { loadVoices(); try { synth.addEventListener('voiceschanged', loadVoices) } catch (e) { synth.onvoiceschanged = loadVoices } let n = 0; const iv = setInterval(() => { loadVoices(); if (VO.length || ++n > 20) clearInterval(iv) }, 300) }
const hq = a => a.slice().sort((x, y) => (/premium|enhanced|erweitert|verbessert|natural|neural/i.test(y.name)) - (/premium|enhanced|erweitert|verbessert|natural|neural/i.test(x.name)));
function voiceFor(g) { /* g: 'f' | 'm' */
  if (!VO.length) loadVoices();
  const man = VO.find(v => v.voiceURI === CFG['v' + g]); if (man) return { v: man, exact: 1 };
  const loc = VO.filter(v => vlang(v) === CFG.accent), pool = loc.length ? loc : VO;
  for (const n of PREF[g]) { const h = hq(pool.filter(v => v.name.indexOf(n) === 0 || new RegExp('\\b' + n + '\\b').test(v.name))); if (h[0]) return { v: h[0], exact: 1 } }
  const de = VO.filter(v => vlang(v) === 'de-DE');
  return { v: hq(pool)[0] || hq(de)[0] || VO[0] || null, exact: 0 }
}
function chunkText(t) { const out = []; for (const s of String(t).match(/[^.!?]+[.!?]*\s*/g) || [t]) { if (s.length < 190) out.push(s); else { let c = ''; for (const w of s.split(/\s/)) { if ((c + w).length > 170) { out.push(c); c = '' } c += w + ' ' } out.push(c) } } const m = []; for (const s of out) { if (m.length && m[m.length - 1].length + s.length < 160) m[m.length - 1] += s; else m.push(s) } return m.map(s => s.trim()).filter(Boolean) }
function stopSay() { playTok++; try { synth && synth.cancel() } catch (e) {} }
const wait = ms => new Promise(r => setTimeout(r, ms));
/* parts: [{text, g:'f'|'m', p: tinggi nada}|{pause: detik}] */
async function speak(parts, { slow = false, onpart } = {}) {
  if (!synth) { toast(T('nospeech')); return false }
  if (typeof parts === 'string') parts = [{ text: parts }];
  stopSay(); const tok = playTok; await wait(60);
  const used = {};
  for (const [i, p] of parts.entries()) {
    if (tok !== playTok) return false; onpart && onpart(i, p);
    if (p.pause) { await wait(p.pause * 1000); continue }
    const g = p.g || 'f', r = voiceFor(g);
    let pitch = p.p || 1; if (!r.exact && g === 'm') pitch *= .82;
    const uri = r.v ? r.v.voiceURI : 'x', key = (p.who || g);
    if (used[key]) pitch = used[key]; else { if (Object.entries(used).some(([k, v]) => k !== key && Math.abs(v - pitch) < .05) && p.who) pitch = pitch * (Object.keys(used).length % 2 ? 1.14 : .9); used[key] = pitch }
    for (const c of chunkText(p.text)) {
      if (tok !== playTok) return false;
      await new Promise(res => { const u = new SpeechSynthesisUtterance(c); if (r.v) { u.voice = r.v; u.lang = vlang(r.v) } else u.lang = 'de-DE'; u.rate = (slow ? CFG.slowRate : CFG.rate) * .95; u.pitch = pitch; window._u = u;
        let done = 0; const t0 = Date.now(), fin = () => { if (!done) { done = 1; clearInterval(iv); res() } }; u.onend = fin; u.onerror = fin;
        const iv = setInterval(() => { const e = Date.now() - t0; if (tok !== playTok) fin(); else if (e > 2500 && !synth.speaking && !synth.pending) fin(); else if (e > c.length * 260 / (slow ? .6 : 1) + 9000) fin() }, 250); try { synth.speak(u) } catch (e) { fin() } });
    }
    if (tok === playTok) await wait(p.gap || 180);
  }
  if (!VO.length) setTimeout(() => { loadVoices(); if (!VO.length) toast(T('novoice')) }, 400);
  return tok === playTok
}
let unlocked = false; addEventListener('touchend', () => { if (!unlocked && synth) { unlocked = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u) } catch (e) {} } }, { passive: true });
/* naskah dialog: "Name: Text" per baris, [p3] = jeda. cast: {Name:['f',1.05]} */
function script(txt, cast = {}) { return String(txt).trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => { const p = l.match(/^\[p(\d+)\]$/); if (p) return { pause: +p[1] }; const m = l.match(/^([^:]{1,24}):\s*(.+)$/); const who = m ? m[1] : 'Sprecher', text = m ? m[2] : l, c = cast[who] || ['f', 1]; return { who, text, g: c[0], p: c[1] } }) }
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (!b) return; e.preventDefault(); e.stopPropagation(); sfxUnlock(); speak([{ text: b.dataset.say, g: b.dataset.v || 'f' }], { slow: !!b.dataset.slow }) }, true);

/* ---------- efek suara lembut & suara hutan (Web Audio) ---------- */
let AC = null; const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)() } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume(); return AC };
function sfxUnlock() { if (CFG.sfx || CFG.wald) ac() }
function tone(f, t0, d, type = 'sine', v = .12) { const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(a.destination); const s = a.currentTime + t0; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .02); g.gain.exponentialRampToValueAtTime(.0005, s + d); o.start(s); o.stop(s + d + .05) }
function sfx(k) { if (!CFG.sfx) return; try { ({ ok: () => { tone(660, 0, .18); tone(880, .09, .22) }, no: () => { tone(300, 0, .25, 'triangle', .08); tone(240, .12, .3, 'triangle', .07) }, win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .1, .35)), tap: () => tone(520, 0, .08, 'sine', .06) })[k]() } catch (e) {} }
let waldNode = null, waldT = null;
function wald(on) { CFG.wald = on; saveCfg(); if (waldNode) { try { waldNode.stop() } catch (e) {} waldNode = null } clearInterval(waldT); if (!on) return; const a = ac(); if (!a) return;
  const b = a.createBuffer(1, a.sampleRate * 2, a.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3 }
  const s = a.createBufferSource(); s.buffer = b; s.loop = true; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; const g = a.createGain(); g.gain.value = .05; s.connect(f); f.connect(g); g.connect(a.destination); s.start(); waldNode = s;
  waldT = setInterval(() => { if (Math.random() < .5) { const base = 2200 + Math.random() * 1500; const o = a.createOscillator(), gg = a.createGain(), t = a.currentTime; o.frequency.setValueAtTime(base, t); o.frequency.exponentialRampToValueAtTime(base * 1.4, t + .12); gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(.025, t + .02); gg.gain.exponentialRampToValueAtTime(.0005, t + .2); o.connect(gg); gg.connect(a.destination); o.start(t); o.stop(t + .25) } }, 2600) }
addEventListener('pointerdown', () => { if (CFG.wald && !waldNode) wald(true) }, { once: true });

/* ---------- catatan belajar ---------- */
const ST = Object.assign({ done: {}, wrong: {}, stat: {}, topic: {}, days: {}, log: [], less: {}, xp: 0, badges: {}, srs: {}, sim: [], story: {}, games: {}, mis: {} }, LS.get('st', {}));
for (const k of ['done', 'wrong', 'stat', 'topic', 'days', 'less', 'badges', 'srs', 'story', 'games', 'mis']) if (!ST[k] || typeof ST[k] !== 'object' || Array.isArray(ST[k])) ST[k] = {};
for (const k of ['log', 'sim']) if (!Array.isArray(ST[k])) ST[k] = [];
let flushT; const flush = () => { clearTimeout(flushT); LS.set('st', ST) }, later = () => { clearTimeout(flushT); flushT = setTimeout(flush, 300) };
addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.hidden) flush() });
const today = () => ST.days[dkey()] || 0;
function streak() { let n = 0; const d = new Date(); if (!ST.days[dkey(d)]) d.setDate(d.getDate() - 1); while (ST.days[dkey(d)]) { n++; d.setDate(d.getDate() - 1) } return n }
const xpToday = () => (ST.xpd && ST.xpd[dkey()]) || 0;
function addXP(n) { ST.xp += n; ST.xpd = ST.xpd || {}; ST.xpd[dkey()] = (ST.xpd[dkey()] || 0) + n; later() }
const level = () => { let l = 1, need = 100, x = ST.xp; while (x >= need) { x -= need; l++; need = Math.round(need * 1.18) } return { l, x, need } };
/* rekam satu jawaban. q: {id, skill, topic, q, a, ex, gen} */
function record(q, ok, given = '', why = '') {
  const s = q.skill || 'grammatik', t = ST.stat[s] || (ST.stat[s] = [0, 0]); t[0] += ok ? 1 : 0; t[1]++;
  if (q.topic) { const p = ST.topic[q.topic] || (ST.topic[q.topic] = [0, 0]); p[0] += ok ? 1 : 0; p[1]++ }
  ST.days[dkey()] = (ST.days[dkey()] || 0) + 1;
  if (q.id && !q.gen) { ST.done[q.id] = 1; if (ok) { if (ST.wrong[q.id]) { ST.oaks = (ST.oaks || 0) + 1; delete ST.wrong[q.id] } } else ST.wrong[q.id] = (ST.wrong[q.id] || 0) + 1 }
  if (!ok) { ST.log.unshift({ d: dkey(), id: q.id || '', s, q: strip(q.q).slice(0, 200), m: String(given).slice(0, 100), a: strip(q.ans || '').slice(0, 140), e: strip(q.ex || '').slice(0, 240), n: why }); ST.log.length = Math.min(ST.log.length, 300) }
  addXP(ok ? 3 : 1); mission('q', 1); if (ok) mission('ok', 1); if (q.skill === 'hoeren' && ok) mission('hoer', 1);
  later(); return ok
}
/* misi harian */
const MISSIONS = [['q', 20, 'mis_q'], ['ok', 15, 'mis_ok'], ['hoer', 5, 'mis_hoer'], ['less', 1, 'mis_less'], ['game', 1, 'mis_game'], ['wort', 10, 'mis_wort']];
function todayMissions() { const d = dkey(), seed = [...d].reduce((a, c) => a + c.charCodeAt(0), 0); const idx = [0, 1 + (seed % 2 ? 1 : 2), 3 + (seed % 3)].map(i => Math.min(i, MISSIONS.length - 1)); return [...new Set(idx)].slice(0, 3).map(i => MISSIONS[i]) }
function mission(k, n) { const d = dkey(); if (!ST.mis[d]) { ST.mis = {}; ST.mis[d] = {} } ST.mis[d][k] = (ST.mis[d][k] || 0) + n }
const misVal = k => ((ST.mis[dkey()] || {})[k] || 0);

/* ---------- jawaban ketik ---------- */
const UML = { 'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'Ä': 'Ae', 'Ö': 'Oe', 'Ü': 'Ue', 'ß': 'ss' };
const clean = s => String(s).replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '').trim();
const deUml = s => s.replace(/[äöüÄÖÜß]/g, c => UML[c]);
/* hasil: {ok, note} */
function checkTyped(inp, targets) {
  const a = clean(inp); if (!a) return { ok: false };
  for (const t0 of [].concat(targets)) { const t = clean(t0);
    if (a === t) return { ok: true };
    if (deUml(a) === deUml(t)) return { ok: true, note: T('umlnote', t) };
    if (deUml(a).toLowerCase() === deUml(t).toLowerCase()) return { ok: true, warn: 1, note: T('capnote', t) };
  }
  return { ok: false }
}
/* deretan ä ö ü ß di atas kolom jawaban */
const umlBar = () => `<div class="uml" aria-label="Umlaut">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(c => `<button type="button" class="uk" data-uml="${c}">${c}</button>`).join('')}</div>`;
document.addEventListener('pointerdown', e => { if (e.target.closest('[data-uml]')) e.preventDefault() });
document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('input.ty, textarea.ty')) window._lastTy = e.target });
document.addEventListener('click', e => { const b = e.target.closest('[data-uml]'); if (!b) return; const box = b.closest('.typer, .card') || document, L = window._lastTy; const i = (L && box.contains(L) && !L.disabled) ? L : box.querySelector('input.ty:not(:disabled),textarea.ty'); if (!i || !('value' in i)) return; const s = i.selectionStart ?? i.value.length, en = i.selectionEnd ?? s; i.value = i.value.slice(0, s) + b.dataset.uml + i.value.slice(en); i.focus(); i.setSelectionRange(s + 1, s + 1); i.dispatchEvent(new Event('input', { bubbles: true })) });

/* ---------- bilangan & waktu (untuk soal Hören acak) ---------- */
const ZU = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const ZT = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const z100 = n => n < 20 ? ZU[n] : (n % 10 ? (n % 10 === 1 ? 'ein' : ZU[n % 10]) + 'und' : '') + ZT[n / 10 | 0];
const z1000 = n => { const h = n / 100 | 0, r = n % 100; return (h ? (h === 1 ? 'ein' : ZU[h]) + 'hundert' : '') + (r ? z100(r) : h ? '' : 'null') };
const zahl = n => { n = Math.floor(n); if (n < 1000) return n === 0 ? 'null' : z1000(n); const t = n / 1000 | 0, r = n % 1000; return (t === 1 ? 'ein' : z1000(t)) + 'tausend' + (r ? z1000(r) : '') };
const ordn = n => ({ 1: 'ersten', 3: 'dritten', 7: 'siebten', 8: 'achten' })[n] || (n < 20 ? zahl(n) + 'ten' : zahl(n) + 'sten');
const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const hw = h => { h = ((h - 1) % 12 + 12) % 12 + 1; return h === 1 ? 'eins' : ZU[h] };
function uhr(h, m) { const n = hw(h + 1), c = hw(h); return m === 0 ? (h % 12 === 1 ? 'ein' : hw(h)) + ' Uhr' : m === 15 ? 'Viertel nach ' + c : m === 30 ? 'halb ' + n : m === 45 ? 'Viertel vor ' + n : m < 25 ? zahl(m) + ' nach ' + c : m === 25 ? 'fünf vor halb ' + n : m === 35 ? 'fünf nach halb ' + n : zahl(60 - m) + ' vor ' + n }
const hhmm = (h, m) => h + ':' + String(m).padStart(2, '0');
const LETTER = { A: 'A', B: 'Be', C: 'Ce', D: 'De', E: 'E', F: 'Eff', G: 'Ge', H: 'Ha', I: 'I', J: 'Jott', K: 'Ka', L: 'Ell', M: 'Emm', N: 'Enn', O: 'O', P: 'Pe', Q: 'Ku', R: 'Err', S: 'Ess', T: 'Te', U: 'U', V: 'Vau', W: 'We', X: 'Ix', Y: 'Ypsilon', Z: 'Zett', 'Ä': 'Ä', 'Ö': 'Ö', 'Ü': 'Ü', 'ß': 'Eszett' };
const spell = w => { const o = [], a = [...String(w).toUpperCase().replace(/ẞ/g, 'ß')]; for (let i = 0; i < a.length; i++) { const c = a[i]; if (!LETTER[c]) continue; if (a[i + 1] === c) { o.push('Doppel-' + LETTER[c]); i++ } else o.push(LETTER[c]) } return o.join(', ') };
