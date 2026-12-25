'use strict';
/* Bank soal + mesin tampilan soal. Soal tetap punya id (tidak berulang sampai habis); soal Hören angka/jam/dll dibuat acak (gen). */
const SKILLS = { aussprache: 'Aussprache', grammatik: 'Grammatik', wortschatz: 'Wortschatz', hoeren: 'Hören', lesen: 'Lesen', schreiben: 'Schreiben', satzbau: 'Satzbau' };
const QTYPES = [['mix', 'Mix'], ['artikel', 'Artikel'], ['plural', 'Plural'], ['verb', 'Verbformen'], ['perfekt', 'Perfekt'], ['wort', 'Wortschatz'], ['gramm', 'Grammatik'], ['satz', 'Satzbau'], ['fehler', 'Fehler finden'], ['hoeren', 'Hören'], ['lesen', 'Lesen'], ['aus', 'Aussprache'], ['diktat', 'Diktat']];
let BANK = null, BYID = {};
/* kata dari Wortschatz */
function words(lv) { const out = []; const W = D.wa1 || {}; for (const k in W) for (const l of W[k].w.split('\n')) { const f = l.split('|'); out.push({ th: k, typ: f[0], art: f[1], w: f[0] === 'n' ? f[2] : f[1], pl: f[3], er: f[0] === 'v' ? f[2] : '', pf: f[0] === 'v' ? f[3] : '', ex: f[4], par: f[5], id_: f[6], lv: 'A1' }) } return out }
const nounFull = x => x.art === 'pl' ? 'die ' + x.w : x.art + ' ' + x.w;
const artHTML = (art, txt) => `<b class="a${ART[art] || 'p'}">${esc(txt)}</b>`;
const nounHTML = x => x.art === 'pl' ? artHTML('pl', 'die ' + x.w) + ' <small class="muted">(Pl.)</small>' : artHTML(x.art, nounFull(x));
const plHTML = x => x.art === 'pl' ? '—' : x.pl === '—' ? '<span class="muted">—</span>' : artHTML('pl', 'die ' + x.pl);
/* jamak palsu yang masuk akal */
function fakePlurals(x) { const w = x.w, U = { a: 'ä', o: 'ö', u: 'ü', A: 'Ä', O: 'Ö', U: 'Ü' }; const uml = w.replace(/(au|a|o|u)(?=[^aouäöüe]*e?[^aouäöüe]*$)/i, m => m === 'au' ? 'äu' : U[m] || m), b = w.replace(/e$/, '');
  const c = /e$/.test(w) ? [w + 'n', w + 's', w, uml + 'n', b + 'er'] : /(er|el|en|chen|lein)$/.test(w) ? [w, w + 'n', w + 's', uml, w + 'e'] : [w + 'e', w + 'en', w + 's', w + 'er', uml + 'e', uml + 'er', w + 'n'];
  return [...new Set(c)].filter(p => p !== x.pl && !/(.)\1\1/.test(p) && !/[aeiouäöü]n$/.test(p) || p === w + 'n' && /e$/.test(w) && p !== x.pl)
}
function buildBank() {
  if (BANK) return BANK; const B = [], add = q => { if (!q.id || BYID[q.id]) return; B.push(q); BYID[q.id] = q };
  const W = words(), nouns = W.filter(x => x.typ === 'n' && x.art !== 'pl'), verbs = W.filter(x => x.typ === 'v'), adjs = W.filter(x => x.typ === 'a');
  const seenN = new Set();
  for (const x of nouns) { if (seenN.has(x.w)) continue; seenN.add(x.w);
    add({ id: 'ar:' + x.w, kind: 'art', type: 'artikel', skill: 'wortschatz', topic: x.th, lv: 'A1', q: `<span class="big">___ ${esc(x.w)}</span>`, o: ['der', 'die', 'das'], a: ['der', 'die', 'das'].indexOf(x.art), ans: nounFull(x), ex: `${nounHTML(x)} · Plural: ${plHTML(x)}`, h: x.id_, hk: ['w', x.w], say: nounFull(x) });
    if (x.pl && x.pl !== '—' && x.pl !== x.w + '') { const f = shuffle(fakePlurals(x)).filter(p => p !== x.pl).slice(0, 2); if (f.length === 2) add({ id: 'pl:' + x.w, kind: 'mc', type: 'plural', skill: 'wortschatz', topic: x.th, lv: 'A1', q: `Plural: ${nounHTML(x)} → die ___`, o: [x.pl, ...f], a: 0, ans: 'die ' + x.pl, ex: `${nounHTML(x)} → ${plHTML(x)}`, h: x.id_, hk: ['w', x.w], say: 'die ' + x.pl }) }
  }
  const seenV = new Set();
  for (const x of verbs) { if (seenV.has(x.w)) continue; seenV.add(x.w); const inf = x.w, stem = inf.replace(/e?n$/, '');
    const sep = x.er.includes(' ') ? x.er.split(' ') : null;
    const wr = sep ? [sep[1] + sep[0], inf, stem.replace(sep[1], '') + 't ' + sep[1]] : [stem + 't', stem + 'et', stem + 'st', inf];
    const opts = [x.er, ...shuffle([...new Set(wr)].filter(o => o !== x.er && !/(.)\1\1/.test(o))).slice(0, 2)];
    if (opts.length === 3) add({ id: 'vb:' + inf, kind: 'mc', type: 'verb', skill: 'grammatik', topic: 'verben', lv: 'A1', q: `er / sie / es ___ <span class="muted">(${esc(inf)})</span>`, o: opts, a: 0, ans: 'er ' + x.er, ex: `${esc(inf)} → er/sie/es **${esc(x.er)}**`, h: x.id_, hk: ['w', x.w], say: 'er ' + x.er });
    const p = x.pf.split(' '), aux = p[0], rest = p.slice(1).join(' '), oth = aux === 'hat' ? 'ist' : 'hat', part = p[p.length - 1], pre = p.slice(1, -1).join(' ');
    let fake = 'ge' + stem.replace(/^(sich )/, '') + (/t$/.test(part) ? 'en' : 't'); if (fake === part) fake = 'ge' + stem + 'et';
    const fr = (pre ? pre + ' ' : '') + fake;
    const po = [...new Set([x.pf, oth + ' ' + rest, aux + ' ' + fr, oth + ' ' + fr])];
    if (po.length === 4) add({ id: 'pf:' + inf, kind: 'mc', type: 'perfekt', skill: 'grammatik', topic: 'verben', lv: 'A1', q: `Perfekt: <b>${esc(inf)}</b> → er ___`, o: po, a: 0, ans: x.pf, ex: `${esc(inf)} → er **${esc(x.pf)}**`, h: x.id_, hk: ['w', x.w], say: 'er ' + x.pf });
  }
  /* lawan kata: hindari pengecoh yang juga lawan kata */
  const anti = {}; for (const x of adjs) if (x.par.startsWith('≠')) { const y = x.par.slice(1); (anti[x.w] = anti[x.w] || new Set()).add(y); (anti[y] = anti[y] || new Set()).add(x.w) }
  for (const x of adjs) { if (!x.par.startsWith('≠')) continue; const y = x.par.slice(1); if (!adjs.find(a => a.w === y)) continue; const bad = anti[x.w] || new Set();
    const d = shuffle(adjs.filter(a => a.w !== x.w && !bad.has(a.w) && a.w !== y && !(anti[a.w] || new Set()).has(x.w))).slice(0, 2).map(a => a.w);
    add({ id: 'gg:' + x.w, kind: 'mc', type: 'wort', skill: 'wortschatz', topic: x.th, lv: 'A1', q: `Das Gegenteil von <b>${esc(x.w)}</b>?`, o: [y, ...d], a: 0, ans: y, ex: `${esc(x.w)} ≠ **${esc(y)}** · ${esc(x.ex)}`, h: x.id_ + ' ≠ ' + y, hk: ['w', x.w, ' ≠ ' + y], say: x.w + ', ' + y });
  }
  /* Hörwort: dengar kata, pilih yang benar */
  const allW = W.filter((x, i, a) => a.findIndex(z => z.w === x.w) === i);
  for (const x of allW) { const lab = x.typ === 'n' ? nounFull(x) : x.w; const sim = shuffle(allW.filter(z => z.w !== x.w && z.typ === x.typ && (z.w[0] === x.w[0] || Math.abs(z.w.length - x.w.length) < 2))).slice(0, 3).map(z => z.typ === 'n' ? nounFull(z) : z.w);
    if (sim.length === 3) add({ id: 'hw:' + x.w, kind: 'mc', type: 'wort', skill: 'hoeren', topic: x.th, lv: 'A1', q: 'Welches Wort hörst du?', o: [lab, ...sim], a: 0, ans: lab, ex: `${x.typ === 'n' ? nounHTML(x) : '<b>' + esc(x.w) + '</b>'} · ${esc(x.ex)}`, h: x.id_, hk: ['w', x.w], say: lab, auto: 1 });
  }
  /* Lückensatz ketik dengan huruf pertama */
  for (const x of allW) { if (x.typ === 'v') continue; const re = new RegExp('(^|[^A-Za-zÄÖÜäöüß])(' + x.w.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&') + ')(?=[^A-Za-zÄÖÜäöüß]|$)'); const m = x.ex.match(re); if (!m || x.w.length < 3) continue;
    const gap = x.ex.replace(re, (_, a) => a + x.w[0] + '_'.repeat(Math.max(2, x.w.length - 1)));
    add({ id: 'lk:' + x.w, kind: 'ty', type: 'wort', skill: 'wortschatz', topic: x.th, lv: 'A1', q: esc(gap), a: [x.w], ans: x.w, ex: esc(x.ex), h: x.id_, hk: ['w', x.w], say: x.ex });
  }
  /* Satzbau & Diktat dari contoh kalimat */
  for (const x of allW) { const t = x.ex.replace(/[.!?]$/, '').split(' '); if (t.length < 3 || t.length > 7 || /[,:;–]/.test(x.ex)) continue;
    add({ id: 'sb:' + x.w, kind: 'ord', type: 'satz', skill: 'satzbau', topic: x.th, lv: 'A1', q: 'Bau den Satz:', words: t, a: x.ex, ans: x.ex, ex: esc(x.ex), h: x.id_, hk: ['w', x.w], say: x.ex });
    add({ id: 'dk:' + x.w, kind: 'dik', type: 'diktat', skill: 'hoeren', topic: x.th, lv: 'A1', q: 'Hör zu und schreib den Satz.', a: [x.ex], ans: x.ex, ex: esc(x.ex), say: x.ex, auto: 1 });
  }
  /* soal dari materi */
  const lessonQs = (L, type, skill) => L.forEach(l => { (l.ueb || []).forEach((u, i) => add(normLessonQ(u, l, i, type, skill)));
    (l.fehler || []).forEach((f, i) => { if (!/→/.test(f[0]) && f[1] !== 'richtig!' && type === 'gramm' && !/[„=]/.test(f[0] + f[1])) add({ id: l.id + '-f' + i, kind: 'mc', type: 'fehler', skill: 'grammatik', topic: l.topic || 'aussprache', lv: l.lv || 'A1', q: 'Welche Form ist richtig?', o: [f[1], f[0]], a: 0, ans: f[1], ex: col(f[2]), trk: [l.id, i], h: l.hilfe, hk: ['l', l.id], say: /[a-z]/.test(f[1]) && !/[=„]/.test(f[1]) ? f[1] : '' }) }) });
  if (D.aus) lessonQs(D.aus.map(l => ({ ...l, lv: 'A1', topic: 'aussprache' })), 'aus', 'aussprache');
  if (D.a1) lessonQs(D.a1.map(l => ({ ...l, lv: 'A1' })), 'gramm', 'grammatik');
  /* teks Lesen & Hören */
  if (D.ta1) { D.ta1.lesen.forEach(t => t.qs.forEach((q, i) => add({ id: t.id + '-' + i, kind: q.k === 'rf' ? 'rf' : 'mc', type: 'lesen', skill: 'lesen', topic: t.typ, lv: 'A1', text: t.x, ttl: t.t, q: esc(q.q), o: q.o, a: q.k === 'rf' ? q.a : q.a, ans: q.k === 'rf' ? (q.a ? 'Richtig' : 'Falsch') : q.o[q.a], ev: q.ev, ex: col(q.ex || '') })));
    D.ta1.hoeren.forEach(t => t.qs.forEach((q, i) => add({ id: t.id + '-' + i, kind: q.k === 'rf' ? 'rf' : 'mc', type: 'hoeren', skill: 'hoeren', topic: t.typ, lv: 'A1', script: t.s, cast: t.cast, ttl: t.t, q: esc(q.q), o: q.o, a: q.a, ans: q.k === 'rf' ? (q.a ? 'Richtig' : 'Falsch') : q.o[q.a], ev: q.ev, ex: col(q.ex || '') }))) }
  BANK = B; return B
}
function normLessonQ(u, l, i, type, skill) {
  const id = l.id + '-' + i, base = { id, type: u.k === 'hw' ? 'aus' : type, skill: u.k === 'hw' && skill !== 'aussprache' ? 'hoeren' : skill, topic: l.topic || 'aussprache', lv: l.lv || 'A1', h: l.hilfe, hk: ['l', l.id], ex: col(u.ex || ''), ttl: l.t };
  if (u.k === 'mc') return { ...base, kind: 'mc', q: col(u.q), o: u.o, a: u.a, ans: u.o[u.a], say: /___/.test(u.q) ? strip(u.q).replace('___', u.o[u.a]).replace(/\(.*?\)/g, '') : '' };
  if (u.k === 'hw') return { ...base, kind: 'mc', q: col(u.q), o: u.o, a: u.a, ans: u.o[u.a], say: u.say, auto: 1 };
  if (u.k === 'ty') return { ...base, kind: 'ty', q: col(u.q), a: u.a, ans: u.a[0] };
  if (u.k === 'ord') return { ...base, kind: 'ord', q: 'Bau den Satz:', words: u.w, a: u.a, ans: u.a, say: u.a };
  return { ...base, kind: 'mc', q: col(u.q), o: u.o || [], a: u.a }
}
/* soal Hören acak tanpa habis */
function genHoeren() {
  const k = pick(['zahl', 'zahl', 'uhr', 'uhr', 'preis', 'tel', 'datum', 'name']), G = { gen: 1, type: 'hoeren', skill: 'hoeren', topic: 'zahlen', lv: 'A1', kind: 'mc', a: 0, auto: 1 };
  if (k === 'zahl') { let n = Math.random() < .65 ? ri(21, 99) : ri(101, 999); if (n % 10 === 0 || n % 11 === 0) n += 1; const s = String(n), sw = n < 100 ? +(s[1] + s[0]) : +(s[0] + s[2] + s[1]); const o = [...new Set([n, sw, n < 100 ? n + 10 : n + 100, n < 100 ? n - 1 : n - 10])].filter(x => x > 0 && x !== n || x === n).slice(0, 4);
    return { ...G, q: 'Welche Zahl hörst du?', o: o.map(String), ans: s, say: zahl(n), ex: `${n} = ${zahl(n)}. Zuerst die Einer!` } }
  if (k === 'uhr') { const h = ri(1, 12), m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), nh = h % 12 + 1; const c = [hhmm(h, m)]; if (m === 30) c.push(hhmm(nh, 30), hhmm(h, 0)); else if (m === 15) c.push(hhmm(h, 45), hhmm(nh, 15)); else if (m === 45) c.push(hhmm(h, 15), hhmm(nh, 45)); else c.push(hhmm(h, (m + 30) % 60), hhmm(nh, m)); c.push(hhmm(nh, (m + 15) % 60));
    return { ...G, topic: 'zeit', q: 'Wie spät ist es?', o: [...new Set(c)].slice(0, 4), ans: c[0], say: 'Es ist ' + uhr(h, m) + '.', ex: `Es ist ${uhr(h, m)} = ${c[0]}` } }
  if (k === 'preis') { const e = ri(1, 39), c = ri(10, 99), f = (a, b) => a + ',' + String(b).padStart(2, '0') + ' €', cs = String(c).padStart(2, '0'), sw = +(cs[1] + cs[0]); const say = (e === 1 ? 'ein' : zahl(e)) + ' Euro ' + zahl(c);
    return { ...G, q: 'Was kostet das?', o: [...new Set([f(e, c), f(e, sw < 10 ? sw + 10 : sw), f(e + 1, c), f(c % 40 || 2, e)])], ans: f(e, c), say: 'Das kostet ' + say + '.', ex: `${say} = ${f(e, c)}` } }
  if (k === 'tel') { const d = [0, 1, ri(5, 7), ri(0, 9), ...Array.from({ length: 7 }, () => ri(0, 9))], mk = a => a.slice(0, 4).join('') + ' ' + a.slice(4).join(''); const a1 = [...d], a2 = [...d], a3 = [...d]; const i = ri(4, 9);[a1[i], a1[i + 1]] = [a1[i + 1], a1[i]]; if (a1[i] === a1[i + 1]) a1[i] = (a1[i] + 1) % 10; a2[ri(4, 10)] = (d[4] + 3) % 10; a3[3] = (a3[3] + 2) % 10;
    return { ...G, q: 'Welche Telefonnummer hörst du?', o: [...new Set([mk(d), mk(a1), mk(a2), mk(a3)])], ans: mk(d), say: 'Meine Nummer ist ' + d.map(x => x === 2 ? 'zwo' : ZU[x]).join(', ') + '.', ex: mk(d) } }
  if (k === 'datum') { const d = ri(1, 28), mo = ri(0, 11), f = (x, y) => x + '. ' + MON[y], alt = d < 10 ? d + 10 : d < 20 ? d - 10 : (d - 20) || 3;
    return { ...G, topic: 'zeit', q: 'Welches Datum hörst du?', o: [...new Set([f(d, mo), f(alt, mo), f(d, (mo + 1) % 12), f(alt, (mo + 11) % 12)])], ans: f(d, mo), say: 'Der Termin ist am ' + ordn(d) + ' ' + MON[mo] + '.', ex: `am ${ordn(d)} ${MON[mo]} = ${f(d, mo)}` } }
  const NM = ['Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Meyer', 'Wagner', 'Becker', 'Hoffmann', 'Koch', 'Richter', 'Klein', 'Wolf', 'Schröder', 'Neumann', 'Schwarz', 'Braun', 'Krüger', 'Hartmann', 'Lange', 'Krause', 'Lehmann', 'Schäfer', 'Fuchs', 'Vogel', 'Jung', 'Keller', 'Günther', 'Berger', 'Kaiser', 'Jäger', 'Ziegler', 'Böhm', 'Voigt'];
  const n = pick(NM), v = [n.replace(/ü/, 'u').replace(/ä/, 'a').replace(/ö/, 'o'), n.replace(/(.)\1/, '$1'), n.replace(/e/, 'a'), n.replace(/i/, 'ie'), n.replace(/sch/, 'sh'), n.replace(/k/, 'ck'), n.replace(/z/, 's'), n + 'e', n.replace(/f/, 'v'), n.replace(/r/, 'rr'), n.replace(/(.)$/, '$1$1'), n.replace(/ei/, 'ai'), n.replace(/a/, 'ah'), n.replace(/[äöü]/, c => c + 'h'), n.replace(/t/, 'd'), n.replace(/ch/, 'g')].filter(x => x !== n);
  return { ...G, topic: 'kommunikation', q: 'Welcher Name wird buchstabiert?', o: [n, ...shuffle([...new Set(v)]).slice(0, 3)], ans: n, say: 'Mein Name ist ' + n + '. Ich buchstabiere: ' + spell(n) + '.', ex: `${n}: ${spell(n)}` }
}
/* pilih soal: yang belum pernah dikerjakan dulu */
function poolFor(type, lv) { const B = buildBank(); return B.filter(q => (type === 'mix' || q.type === type) && (!lv || q.lv === lv)) }
function chooseQs(type, lv, n) {
  let p = poolFor(type, lv), gens = type === 'hoeren' ? Math.ceil(n * .5) : type === 'mix' ? Math.round(n * .1) : 0;
  const need = n - gens; let un = shuffle(p.filter(q => !ST.done[q.id]));
  if (un.length < need) { p.forEach(q => delete ST.done[q.id]); later(); toast('♻'); un = un.concat(shuffle(p.filter(q => !un.includes(q)))) }
  /* campur: sebar jenis */
  if (type === 'mix') { const by = {}; un.forEach(q => (by[q.type] = by[q.type] || []).push(q)); const keys = shuffle(Object.keys(by)); const out = []; let i = 0; while (out.length < need && keys.some(k => by[k].length)) { const k = keys[i++ % keys.length]; if (by[k].length) out.push(by[k].shift()) } un = out }
  const out = un.slice(0, need); for (let i = 0; i < gens; i++) out.push(genHoeren());
  return shuffle(out)
}
/* ---------- tampilan satu soal ---------- */
let qPrev = '';
function renderQ(q, box, { onAnswer, exam = false } = {}) {
  box.innerHTML = ''; window.__last = q; const card = el(`<div class="q-in" dir="ltr" lang="de"></div>`); box.append(card);
  /* acak pilihan (selalu), pertahankan kunci */
  let opts = null, ai = -1;
  if (q.kind === 'mc' || q.kind === 'art') { const idx = q.kind === 'art' ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i)); opts = idx.map(i => q.o[i]); ai = idx.indexOf(q.a) }
  if (q.kind === 'rf') { const o = shuffle(['Richtig', 'Falsch']); opts = o; ai = o.indexOf(q.a ? 'Richtig' : 'Falsch') }
  let html = '';
  if (q.text) html += `<div class="muted small"><b>${esc(q.ttl || '')}</b></div><div class="text" data-ev>${esc(q.text)}</div>`;
  if (q.script) { const parts = script(q.script, q.cast); html += `<div class="row" style="margin-bottom:8px"><button class="btn sm" data-play>${ICO.vol} ${esc(T('play'))}</button><button class="btn alt sm" data-play data-slow="1">${ICO.turtle} ${esc(T('slow'))}</button></div><details class="tr"><summary class="muted small">Transkript</summary><div class="text" data-ev>${parts.filter(p => !p.pause).map(p => `<b>${esc(p.who)}:</b> ${esc(p.text)}`).join('\n')}</div></details>` }
  if (q.say && q.auto) html += `<div class="row" style="margin:4px 0 10px"><button class="sb big" data-say="${esc(q.say)}" aria-label="${esc(T('play'))}">${ICO.vol}</button><button class="sb slow" data-say="${esc(q.say)}" data-slow="1" aria-label="${esc(T('slow'))}">${ICO.turtle}</button></div>`;
  html += `<div class="qq">${q.q}</div>`;
  if (opts && q.kind === 'art') html += `<div class="artbtn">${opts.map((o, i) => `<button class="${ART[o]}" data-o="${i}">${o}</button>`).join('')}</div>`;
  else if (opts) html += `<div class="opts">${opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
  if (q.kind === 'ty' || q.kind === 'dik') html += `<div class="typer">${umlBar()}<div class="row"><input class="ty grow" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T('answer'))}"><button class="btn" data-check>${esc(T('check'))}</button></div></div>`;
  if (q.kind === 'ord') { const first = q.words[0], rest = shuffle(q.words.slice(1)); html += `<div class="tiles" data-ans><span class="tile" style="pointer-events:none;opacity:.9">${esc(first)}</span></div><div class="tiles" data-pool style="border-style:solid">${rest.map((w, i) => `<button class="tile" data-t="${i}">${esc(w)}</button>`).join('')}</div><div class="row"><button class="btn alt sm" data-undo>↶</button><button class="btn" data-check>${esc(T('check'))}</button></div>` }
  if (!exam) html += hilfe(q.hk ? HX(q.hk[0], q.hk[1], q.h) + (q.hk[2] && CFG.lang !== 'id' ? q.hk[2] : '') : q.h);
  html += `<div data-fb></div>`;
  card.innerHTML = html;
  if (q.script) $$('[data-play]', card).forEach(b => b.onclick = () => speak(script(q.script, q.cast), { slow: !!b.dataset.slow }));
  if (q.auto && q.say && !exam) setTimeout(() => speak([{ text: q.say }]), 250);
  let done = false; const chosen = [];
  const finish = (ok, given, note) => { if (done) return; done = true; sfx(ok ? 'ok' : 'no');
    $$('button[data-o]', card).forEach((b, i) => { b.disabled = true; if (i === ai) b.classList.add('good') });
    if (!exam) { const fb = $('[data-fb]', card); fb.innerHTML = `<div class="fb ${ok ? (note ? 'warn' : 'good') : 'bad'}" role="status"><b>${ok ? T('correct') : T('wrong')}</b> ${ok && !note ? '' : `${esc(T('answer'))}: <b>${esc(q.ans || '')}</b>. `}${note ? esc(note) + ' ' : ''}${(q.trk ? col(TRL(q.trk[0], 'f', q.trk[1], '')) : '') || q.ex || ''} ${q.say && !q.auto ? say1(q.say) : ''}${q.ev ? ` <button class="btn alt sm" data-ev-btn>Zeig im Text</button>` : ''}</div>`;
      const evb = $('[data-ev-btn]', fb); if (evb) evb.onclick = () => showEv(card, q.ev);
      fritziPop(ok) }
    onAnswer && onAnswer(ok, given) };
  $$('button[data-o]', card).forEach(b => b.onclick = () => { const i = +b.dataset.o; if (!ok_(i)) b.classList.add('bad'); finish(i === ai, opts[i]) });
  const ok_ = i => i === ai;
  const inp = $('input.ty', card);
  if (inp) { const go = () => { const v = inp.value; if (!v.trim()) return; let r; if (q.kind === 'dik') { const n = s => clean(s).replace(/[.,!?;:„“"'–-]/g, '').replace(/\s+/g, ' ').trim(); r = checkTyped(n(v), q.a.map(n)) } else r = checkTyped(v, q.a); inp.disabled = true; finish(r.ok, v, r.note) }; $('[data-check]', card).onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go() }; if (!exam) setTimeout(() => inp.focus({ preventScroll: true }), 50) }
  if (q.kind === 'ord') { const ansB = $('[data-ans]', card); $$('[data-pool] .tile', card).forEach(t => t.onclick = () => { if (done) return; t.classList.add('used'); chosen.push(t); ansB.append(el(`<span class="tile" style="pointer-events:none">${esc(t.textContent)}</span>`)) });
    $('[data-undo]', card).onclick = () => { if (done || !chosen.length) return; chosen.pop().classList.remove('used'); ansB.lastElementChild.remove() };
    $('[data-check]', card).onclick = () => { if (done) return; const s = [q.words[0], ...chosen.map(t => t.textContent)].join(' '); const tgt = q.a.replace(/[.!?]$/, ''); finish(s === tgt || clean(s) === clean(tgt), s) } }
  return card
}
function showEv(card, ev) { $$('[data-ev]', card).forEach(t => { const d = t.closest('details'); if (d) d.open = true; const raw = t.textContent; const i = raw.indexOf(ev); if (i < 0) return; t.innerHTML = esc(raw.slice(0, i)) + '<mark>' + esc(ev) + '</mark>' + esc(raw.slice(i + ev.length)); const m = $('mark', t); m && m.scrollIntoView({ block: 'center', behavior: 'smooth' }) }) }
/* Fritzi kecil muncul sebentar */
let popT; function fritziPop(ok) { const old = $('.pop'); old && old.remove(); const sc = ok ? pick(['hallo', 'herzen', 'medaille', 'brezel']) : pick(['denken', 'pflaster', 'kakao']); const p = el(`<div class="pop" aria-hidden="true"><div class="say1">${esc(T(ok ? 'popok' : 'popno'))}</div>${scene(sc, 74)}</div>`); document.body.append(p); clearTimeout(popT); popT = setTimeout(() => p.remove(), 1700) }
