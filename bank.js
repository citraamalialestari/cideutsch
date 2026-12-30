/*! Deutsch Cifocus © 2026 CAL. Semua hak dilindungi / All rights reserved. Lihat LICENSE. */
'use strict';
/* Bank soal + mesin tampilan soal. Soal tetap punya id (tidak berulang sampai habis); soal Hören angka/jam/dll dibuat acak (gen). */
const SKILLS = { aussprache: 'Aussprache', grammatik: 'Grammatik', wortschatz: 'Wortschatz', hoeren: 'Hören', lesen: 'Lesen', schreiben: 'Schreiben', satzbau: 'Satzbau' };
const QTYPES = [['mix', 'Mix'], ['artikel', 'Artikel'], ['plural', 'Plural'], ['verb', 'Verbformen'], ['perfekt', 'Perfekt'], ['wort', 'Wortschatz'], ['gramm', 'Grammatik'], ['satz', 'Satzbau'], ['fehler', 'Fehler finden'], ['hoeren', 'Hören'], ['lesen', 'Lesen'], ['aus', 'Aussprache'], ['diktat', 'Diktat']];
const BANK = [], BYID = {}, BUILT = {};
/* petunjuk singkat di atas tiap soal, dalam bahasa menu */
const INS = { artikel: ['Pilih artikel yang benar.', 'Choose the right article.'], plural: ['Pilih bentuk jamak yang benar.', 'Choose the right plural.'], verb: ['Pilih bentuk kata kerja yang benar.', 'Choose the right verb form.'], perfekt: ['Pilih bentuk Perfekt yang benar.', 'Choose the right Perfekt form.'],
  gg: ['Pilih lawan katanya.', 'Choose the opposite.'], hw: ['Dengarkan, lalu pilih kata yang kamu dengar.', 'Listen, then choose the word you hear.'], lk: ['Lengkapi kata yang hilang (huruf pertama sudah ada).', 'Complete the missing word (the first letter is given).'],
  gap: ['Lengkapi kalimatnya.', 'Complete the sentence.'], mc: ['Pilih jawaban yang benar.', 'Choose the right answer.'], ty: ['Ketik jawaban yang benar.', 'Type the right answer.'], ord: ['Susun kata-katanya menjadi kalimat.', 'Put the words in order.'], dik: ['Dengarkan, lalu tulis kalimatnya.', 'Listen and write the sentence.'],
  fehler: ['Mana yang benar? Salah satu mengandung kesalahan.', 'Which one is correct? One of them contains a mistake.'], rf: ['Benar atau salah menurut teks?', 'True or false according to the text?'], txt: ['Pilih jawaban yang sesuai dengan teks.', 'Choose the answer that matches the text.'], hx: ['Dengarkan, lalu pilih jawabannya.', 'Listen, then choose the answer.'], bs: ['Dengarkan ejaannya, lalu tulis katanya.', 'Listen to the spelling and write the word.'] };
const insKey = q => { const pre = (q.id || '').slice(0, 3); return q.insk || (q.gen && q.auto) ? q.insk || 'hx' : pre === 'gg:' ? 'gg' : pre === 'hw:' ? 'hw' : pre === 'lk:' ? 'lk' : pre === 'bs:' ? 'bs' : q.type === 'artikel' ? 'artikel' : q.type === 'plural' ? 'plural' : q.type === 'perfekt' ? 'perfekt' : q.type === 'verb' && pre === 'vb:' ? 'verb' : q.kind === 'dik' ? 'dik' : q.kind === 'ord' ? 'ord' : q.kind === 'rf' ? 'rf' : q.type === 'fehler' ? 'fehler' : q.type === 'lesen' || q.type === 'hoeren' && q.ev ? 'txt' : q.auto ? 'hx' : /___/.test(strip(q.q)) ? (q.kind === 'ty' ? 'gap' : 'gap') : q.kind === 'ty' ? 'ty' : 'mc' };
/* kata dari Wortschatz per level */
const WC = {};
function words(lv = CFG.lv) {
  if (WC[lv]) return WC[lv]; const out = [], add = (k, f, en) => out.push({ th: k, typ: f[0], art: f[1], w: f[0] === 'n' ? f[2] : f[1], pl: f[3], er: f[0] === 'v' ? f[2] : '', pf: f[0] === 'v' ? f[3] : '', ex: f[4], par: f[5] || '', id_: f[6], en, lv });
  if (lv === 'A1') { const W = D.wa1 || {}; for (const k in W) for (const l of W[k].w.split('\n')) add(k, l.split('|')) }
  else for (const W of { A2: [D.wa2], B1: [D.wb1, D.wb1b], B2: [D.wb2], C1: [D.wc1] }[lv].map(x => x || {})) for (const k in W) for (const f of W[k].w) add(k, f, f[7]);
  if (out.length) WC[lv] = out; return out
}
/* arti kata dalam bahasa menu */
const WM = x => CFG.lang === 'id' ? x.id_ : x.en || HX('w', x.w, x.id_);
const themes = lv => [...new Set(words(lv).map(x => x.th))];
const nounFull = x => x.art === 'pl' ? 'die ' + x.w : x.art + ' ' + x.w;
const artHTML = (art, txt) => `<b class="a${ART[art] || 'p'}">${esc(txt)}</b>`;
const nounHTML = x => x.art === 'pl' ? artHTML('pl', 'die ' + x.w) + ' <small class="muted">(Pl.)</small>' : artHTML(x.art, nounFull(x));
const plHTML = x => x.art === 'pl' ? '—' : x.pl === '—' ? '<span class="muted">—</span>' : artHTML('pl', 'die ' + x.pl);
/* bentuk jamak lain yang juga dipakai: jangan jadi pengecoh */
const ALTPL = new Set('Balkone Balkons Ballone Ballons Kartone Kartons Parke Parks Blocks Blöcke Wägen Bögen Bogen Kräne Mägen Magen Generale Generäle Worte Wörter Bänke Banken Kästen Kasten Pizzas Pizzen Kontos Konten Kommas Kommata Onkels Jungs Denkmale Denkmäler Lande Tuche Teste Tests Streike Streiks Schale Schals Tunnels Schecke Admirale Themata Salons Kaffees Tees Säfte Kaufleute Lager Läger Niederschlage Pullovers Joghurte Joghurts Schnitzels Mädels Büros Kumpels Kumpel Etats Balken Krägen Kragen Herzoge Zwiebacke Reste Resten Gewölbe Drucke Drücke Strände Stränge'.split(' '));
/* jamak palsu yang masuk akal */
function fakePlurals(x) { const w = x.w, U = { a: 'ä', o: 'ö', u: 'ü', A: 'Ä', O: 'Ö', U: 'Ü' }; const uml = w.replace(/(au|a|o|u)(?=[^aouäöüe]*e?[^aouäöüe]*$)/i, m => m === 'au' ? 'äu' : U[m] || m), b = w.replace(/e$/, '');
  const c = /e$/.test(w) ? [w + 'n', w + 's', w, uml + 'n', b + 'er'] : /(er|el|en|chen|lein)$/.test(w) ? [w, w + 'n', w + 's', uml, w + 'e'] : [w + 'e', w + 'en', w + 's', w + 'er', uml + 'e', uml + 'er', w + 'n'];
  return [...new Set(c)].filter(p => !ALTPL.has(p) || p === x.pl).filter(p => p !== x.pl && !/(.)\1\1/.test(p) && !/[aeiouäöü]n$/.test(p) || p === w + 'n' && /e$/.test(w) && p !== x.pl)
}
const AUX2 = () => new Set((D.g && D.g.aux2) || ['reiten', 'fahren', 'schwimmen', 'fliegen', 'stehen', 'sitzen', 'liegen', 'tanzen', 'joggen']);
function buildBank() { for (const lv of LVS) if (!BUILT[lv] && lvReady(lv)) { BUILT[lv] = 1; build1(lv) } return BANK }
function build1(LV) {
  const B = BANK, aux2 = AUX2(), add = q => { if (!q.id || BYID[q.id]) return; B.push(q); BYID[q.id] = q };
  const W = words(LV), nouns = W.filter(x => x.typ === 'n' && x.art !== 'pl'), verbs = W.filter(x => x.typ === 'v'), adjs = W.filter(x => x.typ === 'a');
  const seenN = new Set();
  for (const x of nouns) { if (seenN.has(x.w)) continue; seenN.add(x.w);
    add({ id: 'ar:' + x.w, kind: 'art', type: 'artikel', skill: 'wortschatz', topic: x.th, lv: LV, q: `<span class="big${x.w.length > 13 ? ' lw' : ''}">___ ${esc(x.w)}</span>`, o: ['der', 'die', 'das'], a: ['der', 'die', 'das'].indexOf(x.art), ans: nounFull(x), ex: `${nounHTML(x)} · Plural: ${plHTML(x)}`, wx: x, hint: 1, say: nounFull(x) });
    if (x.pl && x.pl !== '—' && x.pl !== x.w + '') { const f = shuffle(fakePlurals(x)).filter(p => p !== x.pl).slice(0, 2); if (f.length === 2) add({ id: 'pl:' + x.w, kind: 'mc', type: 'plural', skill: 'wortschatz', topic: x.th, lv: LV, q: `Plural: ${nounHTML(x)} → die ___`, o: [x.pl, ...f], a: 0, ans: 'die ' + x.pl, ex: `${nounHTML(x)} → ${plHTML(x)}`, wx: x, hint: 1, say: 'die ' + x.pl }) }
  }
  const seenV = new Set();
  for (const x of verbs) { if (seenV.has(x.w)) continue; seenV.add(x.w); const inf = x.w, stem = inf.replace(/e?n$/, '');
    const sep = x.er.includes(' ') ? x.er.split(' ') : null;
    const wr = sep ? [sep[1] + sep[0], inf, stem.replace(sep[1], '') + 't ' + sep[1]] : [stem + 't', stem + 'et', stem + 'st', inf];
    if (LV !== 'A1') { const [v, ...rs] = x.er.split(' '), tail = rs.length ? ' ' + rs.join(' ') : '', base = inf.split(' ').pop(), px = rs.length && base.startsWith(rs[rs.length - 1]) ? rs[rs.length - 1] : ''; wr.length = 0; wr.push((/[sßzx]t$/.test(v) ? v.replace(/t$/, 'e') : /t$/.test(v) ? v.replace(/t$/, 'st') : v + 'st') + tail, base.slice(px.length) + tail) }
    const opts = [x.er, ...shuffle([...new Set(wr)].filter(o => o !== x.er && !/(.)\1\1/.test(o))).slice(0, 2)];
    if (opts.length === 3) add({ id: 'vb:' + inf, kind: 'mc', type: 'verb', skill: 'grammatik', topic: 'verben', lv: LV, q: `er / sie / es ___ <span class="muted">(${esc(inf)})</span>`, o: opts, a: 0, ans: 'er ' + x.er, ex: `${esc(inf)} → er/sie/es **${esc(x.er)}**`, wx: x, hint: 1, say: 'er ' + x.er });
    const p = x.pf.split(' '), aux = p[0], rest = p.slice(1).join(' '), oth = aux === 'hat' ? 'ist' : 'hat', part = p[p.length - 1], pre = p.slice(1, -1).join(' ');
    let fake = 'ge' + stem.replace(/^(sich )/, '') + (/t$/.test(part) ? 'en' : 't'); if (fake === part) fake = 'ge' + stem + 'et';
    if (LV !== 'A1') { fake = /en$/.test(part) ? part.replace(/en$/, /[td]en$/.test(part) ? 'et' : 't') : part.replace(/e?t$/, 'en'); if (fake === part || fake === x.er) fake = part + 'en' }
    const fr = (pre ? pre + ' ' : '') + fake, two = aux2.has(inf.split(' ').pop());
    const po = two ? [...new Set([x.pf, aux + ' ' + fr, aux + ' ' + (pre ? pre + ' ' : '') + inf.split(' ').pop()])] : [...new Set([x.pf, oth + ' ' + rest, aux + ' ' + fr, oth + ' ' + fr])];
    if (po.length === (two ? 3 : 4)) add({ id: 'pf:' + inf, kind: 'mc', type: 'perfekt', skill: 'grammatik', topic: 'verben', lv: LV, q: `Perfekt: <b>${esc(inf)}</b> → er ___`, o: po, a: 0, ans: x.pf, ex: `${esc(inf)} → er **${esc(x.pf)}**`, wx: x, hint: 1, say: 'er ' + x.pf });
  }
  /* lawan kata: hindari pengecoh yang juga lawan kata */
  const anti = {}; for (const x of adjs) if (x.par.startsWith('≠')) { const y = x.par.slice(1); (anti[x.w] = anti[x.w] || new Set()).add(y); (anti[y] = anti[y] || new Set()).add(x.w) }
  for (const x of adjs) { if (!x.par.startsWith('≠')) continue; const y = x.par.slice(1); if (!adjs.find(a => a.w === y)) continue; const bad = anti[x.w] || new Set();
    const d = shuffle(adjs.filter(a => a.w !== x.w && !bad.has(a.w) && a.w !== y && !(anti[a.w] || new Set()).has(x.w))).slice(0, 2).map(a => a.w);
    add({ id: 'gg:' + x.w, kind: 'mc', type: 'wort', skill: 'wortschatz', topic: x.th, lv: LV, q: `Das Gegenteil von <b>${esc(x.w)}</b>?`, o: [y, ...d], a: 0, ans: y, ex: `${esc(x.w)} ≠ **${esc(y)}** · ${esc(x.ex)}`, wx: x, wy: adjs.find(a => a.w === y), say: x.w + ', ' + y });
  }
  /* Hörwort: dengar kata, pilih yang benar */
  const allW = W.filter((x, i, a) => a.findIndex(z => z.w === x.w) === i);
  for (const x of allW) { const lab = x.typ === 'n' ? nounFull(x) : x.w; const sim = shuffle(allW.filter(z => z.w !== x.w && z.typ === x.typ && (z.w[0] === x.w[0] || Math.abs(z.w.length - x.w.length) < 2))).slice(0, 3).map(z => z.typ === 'n' ? nounFull(z) : z.w);
    if (sim.length === 3) add({ id: 'hw:' + x.w, kind: 'mc', type: 'wort', skill: 'hoeren', topic: x.th, lv: LV, q: 'Welches Wort hörst du?', o: [lab, ...sim], a: 0, ans: lab, ex: `${x.typ === 'n' ? nounHTML(x) : '<b>' + esc(x.w) + '</b>'} · ${esc(x.ex)}`, wx: x, say: lab, auto: 1 });
  }
  /* Lückensatz ketik dengan huruf pertama */
  for (const x of allW) { if (x.typ === 'v') continue; const re = new RegExp('(^|[^A-Za-zÄÖÜäöüß])(' + x.w.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&') + ')(?=[^A-Za-zÄÖÜäöüß]|$)'); const m = x.ex.match(re); if (!m || x.w.length < 3) continue;
    const gap = x.ex.replace(re, (_, a) => a + x.w[0] + '_'.repeat(Math.max(2, x.w.length - 1)));
    add({ id: 'lk:' + x.w, kind: 'ty', type: 'wort', skill: 'wortschatz', topic: x.th, lv: LV, q: esc(gap), a: [x.w], ans: x.w, ex: esc(x.ex), wx: x, hint: 1, say: x.ex });
  }
  /* Satzbau & Diktat dari contoh kalimat */
  for (const x of allW) { const t = x.ex.replace(/[.!?]$/, '').split(' '); if (t.length < 3 || t.length > 7 || /[,:;–]/.test(x.ex) || (LV !== 'A1' && t.slice(1).some(z => /^(heute|gestern|morgen|immer|oft|leider|bitte|hier|dort|noch|schon|gern|jetzt|wieder|manchmal|gerade|auch|nur|sehr|bald|abends|morgens|jeden|jede|jedes|nie|selten|meistens|endlich|plötzlich)$/.test(z)))) continue;
    add({ id: 'sb:' + x.w, kind: 'ord', type: 'satz', skill: 'satzbau', topic: x.th, lv: LV, q: 'Bau den Satz:', words: t, a: x.ex, ans: x.ex, ex: esc(x.ex), wx: x, say: x.ex });
    add({ id: 'dk:' + x.w, kind: 'dik', type: 'diktat', skill: 'hoeren', topic: x.th, lv: LV, q: 'Hör zu und schreib den Satz.', a: [x.ex], ans: x.ex, ex: esc(x.ex), wx: x, say: x.ex, auto: 1 });
  }
  /* soal dari materi */
  const lessonQs = (L, type, skill) => L.forEach(l => { (l.ueb || []).forEach((u, i) => add(normLessonQ(u, l, i, type, skill)));
    (l.fehler || []).forEach((f, i) => { if (!/→/.test(f[0]) && f[1] !== 'richtig!' && type === 'gramm' && !/[„=]/.test(f[0] + f[1])) add({ id: l.id + '-f' + i, kind: 'mc', type: 'fehler', skill: 'grammatik', topic: l.topic || 'aussprache', lv: l.lv || LV, q: 'Welcher Satz ist richtig?', o: [strip(f[1]), strip(f[0])], a: 0, ans: strip(f[1]), ls: l, fi: i, say: /[a-z]/.test(f[1]) && !/[=„]/.test(f[1]) ? strip(f[1]) : '' }) }) });
  if (LV === 'A1') { lessonQs(D.aus.map(l => ({ ...l, lv: 'A1', topic: 'aussprache' })), 'aus', 'aussprache'); lessonQs(D.a1.map(l => ({ ...l, lv: 'A1' })), 'gramm', 'grammatik') } else lessonQs(D[LV.toLowerCase()], 'gramm', 'grammatik');
  /* dari permainan: Fehlerjagd, Präpositionen, Satz-Puzzle */
  const gn = LVS.indexOf(LV) + 1, G = gn > 3 ? D.g2 : D.g;
  fjList(LV).forEach(f => { if (f.fix !== '—') { const w = f.w.slice(), bad = f.bad.map(i => w[i]).join(' ').replace(/[.,!?]+$/, ''), tail = (w[f.bad[f.bad.length - 1]].match(/[.,!?]+$/) || [''])[0]; w.splice(f.bad[0], f.bad.length, '___' + tail); add({ id: f.id, kind: 'mc', type: 'fehler', skill: 'grammatik', topic: 'satzbau', lv: LV, q: esc(w.join(' ')), o: [f.fix, bad], a: 0, ans: f.fix, exl: f.why, say: w.join(' ').replace('___', f.fix) }) } });
  G['pr' + gn].forEach((p, i) => { const o = p[1].split(' / '); add({ id: 'pr' + gn + '-' + i, kind: 'mc', type: 'gramm', skill: 'grammatik', topic: 'praepositionen', lv: LV, q: esc(p[0]), o, a: 0, ans: o[0], exl: [p[2], p[3]], say: p[0].replace('___', o[0]) }) });
  G['nb' + gn].forEach((p, i) => add({ id: 'nb' + gn + '-' + i, kind: 'ord', type: 'satz', skill: 'satzbau', topic: gn > 1 ? 'nebensatz' : 'satzbau', lv: LV, q: 'Bau den Satz:', words: p[0].replace(/[.!?]$/, '').split(' '), a: p[0], ans: p[0], mean: [p[1], p[2]], ex: '', say: p[0] }));
  /* teks Lesen & Hören */
  for (const kind of ['lesen', 'hoeren']) textsOf(kind, LV).forEach(t => t.qs.forEach((q, i) => add({ id: t.id + '-' + i, kind: q.k === 'rf' ? 'rf' : 'mc', type: kind, skill: kind, topic: kind, lv: LV, ...(kind === 'lesen' ? { text: t.x } : { script: t.s, cast: t.cast }), ttl: t.t, q: esc(q.q), o: q.o, a: q.a, ans: q.k === 'rf' ? (q.a ? 'Richtig' : 'Falsch') : q.o[q.a], ev: q.ev })));
}
const textsOf = (kind, lv) => lv === 'A1' ? (D.ta1 ? D.ta1[kind] : []) : ((lv[0] === 'C' || lv === 'B2' ? D.ta3 : D.ta2) || { [kind]: [] })[kind].filter(t => t.lv === lv);
/* isi materi dalam bahasa menu. A1: data-m1 + data-tr + hilfe-en; A2/B1: l.tr. Menu lain memakai English. */
function LT(l) {
  const k = CFG.lang === 'id' ? 'id' : 'en'; if (l.tr) return l.tr[k];
  const M = ((D.m1 || {})[l.id] || {})[k] || {};
  if (CFG.lang === 'de') return { sub: l.sub, e: l.erk, s: l.steps, b: M.b || [], n: l.bsp.map(x => x[1]), f: l.fehler.map(x => x[2]), u: Object.fromEntries((l.ueb || []).map((u, i) => [i, u.ex || ''])) };
  return { sub: TRL(l.id, 's', 0, l.sub || ''), e: HX('l', l.id, l.hilfe), s: M.s || l.steps, b: M.b || [], n: l.bsp.map((x, i) => x[1] ? TRL(l.id, 'n', i, x[1]) : ''), f: l.fehler.map((x, i) => TRL(l.id, 'f', i, x[2])), u: M.u || {} }
}
/* pembahasan setelah menjawab, dalam bahasa menu */
function exOf(q) {
  if (q.ls) { const t = LT(q.ls); return col((q.fi != null ? (t.f || [])[q.fi] : (t.u || {})[q.ui]) || '') }
  if (q.exl) return col(q.exl[LX()]);
  if (q.wx && q.type === 'artikel' && window.artWhy) return `${q.ex} · <i class="mean">${esc(WM(q.wx))}</i><span class="why">${col(artWhy(q.wx))}</span>`;
  if (q.wx) return `${q.ex} · <i class="mean">${esc(WM(q.wx))}${q.wy ? ' ≠ ' + esc(WM(q.wy)) : ''}</i>`;
  return q.ex || ''
}
/* daftar Fehlerjagd per level: {id, w:[kata], bad:[indeks], fix, why:[id,en]} */
function fjList(lv) { if (lv === 'A1') return FJ.map((f, i) => ({ id: 'fj' + i, w: f[0], bad: [].concat(f[1]), fix: f[2], why: D.g.fj1[i] })); const n = LVS.indexOf(lv) + 1, k = 'fj' + n; return (n > 3 ? D.g2 : D.g)[k].map((r, i) => ({ id: k + '-' + i, w: r[0].split(' '), bad: r[1].split(',').map(Number), fix: r[2], why: [r[3], r[4]] })) }
/* soal salah dari permainan ejaan dan cerita: bangun ulang supaya tetap bisa diulang; id yang tidak dikenal dibuang */
function gameQs() { const W = LVS.flatMap(l => words(l)); Object.keys(ST.wrong).forEach(id => { if (BYID[id]) return; const x = id.startsWith('bs:') && W.find(w => w.w === id.slice(3)); if (x) BYID[id] = bsQ(x); else if (LVS.every(lvReady)) delete ST.wrong[id] }) }
const bsQ = x => ({ id: 'bs:' + x.w, kind: 'ty', type: 'buchst', skill: 'hoeren', topic: x.th, lv: x.lv, q: 'Welches Wort wird buchstabiert?', a: [x.w], ans: x.w, ex: `${esc(x.w)}: ${esc(spell(x.w))}`, say: spell(x.w), auto: 1, wx: x });
function normLessonQ(u, l, i, type, skill) {
const id = l.id + '-' + i, base = { id, type: u.k === 'hw' ? 'aus' : type, skill: u.k === 'hw' && skill !== 'aussprache' ? 'hoeren' : skill, topic: l.topic || 'aussprache', lv: l.lv || 'A1', ls: l, ui: i, ex: '', ttl: l.t };
  if (u.k === 'mc') return { ...base, kind: 'mc', q: col(u.q), o: u.o, a: u.a, ans: u.o[u.a], say: /___/.test(u.q) ? strip(u.q).replace('___', u.o[u.a]).replace(/\(.*?\)/g, '') : '' };
  if (u.k === 'hw') return { ...base, kind: 'mc', q: col(u.q), o: u.o, a: u.a, ans: u.o[u.a], say: u.say, auto: 1 };
  if (u.k === 'ty') return { ...base, kind: 'ty', q: col(u.q), a: u.a, ans: u.a[0] };
  if (u.k === 'ord') return { ...base, kind: 'ord', q: 'Bau den Satz:', words: u.w, a: u.a, ans: u.a, say: u.a };
  return { ...base, kind: 'mc', q: col(u.q), o: u.o || [], a: u.a }
}
/* soal Hören acak tanpa habis */
function genHoeren() {
  const k = pick(['zahl', 'zahl', 'uhr', 'uhr', 'preis', 'tel', 'datum', 'name']), G = { gen: 1, type: 'hoeren', skill: 'hoeren', topic: 'zahlen', lv: CFG.lv, kind: 'mc', a: 0, auto: 1 };
  if (k === 'zahl') { let n = Math.random() < .65 ? ri(21, 99) : ri(101, 999); if (n % 10 === 0 || n % 11 === 0) n += 1; const s = String(n), sw = n < 100 ? +(s[1] + s[0]) : +(s[0] + s[2] + s[1]); const o = [...new Set([n, sw, n < 100 ? n + 10 : n + 100, n < 100 ? n - 1 : n - 10])].filter(x => x > 0 && x !== n || x === n).slice(0, 4);
    return { ...G, q: 'Welche Zahl hörst du?', o: o.map(String), ans: s, say: zahl(n), ex: `${n} = ${zahl(n)}`, exl: [`${n} = ${zahl(n)}. ${n % 100 > 20 && n % 10 ? 'Satuan disebut dulu!' : ''}`, `${n} = ${zahl(n)}. ${n % 100 > 20 && n % 10 ? 'Units come first!' : ''}`] } }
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
function renderQ(q, box, { onAnswer, exam = false } = {}) {
  box.innerHTML = ''; window.__last = q; const card = el(`<div class="q-in" dir="ltr" lang="de"></div>`); box.append(card);
  /* acak pilihan (selalu), pertahankan kunci */
  let opts = null, ai = -1;
  if (q.kind === 'mc' || q.kind === 'art') { const idx = q.kind === 'art' ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i)); opts = idx.map(i => q.o[i]); ai = idx.indexOf(q.a) }
  if (q.kind === 'rf') { const o = shuffle(['Richtig', 'Falsch']); opts = o; ai = o.indexOf(q.a ? 'Richtig' : 'Falsch') }
  let html = '';
  if (q.text) html += `<div class="muted small"><b>${esc(q.ttl || '')}</b></div><div class="text" data-ev>${esc(q.text)}</div>`;
  if (q.script) { const parts = script(q.script, q.cast); html += `<div class="row" style="margin-bottom:8px"><button class="btn sm" data-play>${ICO.vol} ${esc(T('play'))}</button><button class="btn alt sm" data-play data-slow="1">${ICO.turtle} ${esc(T('slow'))}</button></div><details class="tr"><summary class="muted small">${esc(T('transcript'))}</summary><div class="text" data-ev>${parts.filter(p => !p.pause).map(p => `<b>${esc(p.who)}:</b> ${esc(p.text)}`).join('\n')}</div></details>` }
  if (q.say && q.auto) html += `<div class="row" style="margin:4px 0 10px"><button class="sb big" data-say="${esc(q.say)}" aria-label="${esc(T('play'))}">${ICO.vol}</button><button class="sb slow" data-say="${esc(q.say)}" data-slow="1" aria-label="${esc(T('slow'))}">${ICO.turtle}</button></div>`;
  const insT = CFG.lang === 'de' ? '' : INS[insKey(q)][LX()], isL = q.ls && q.fi == null, xq = q.kind !== 'ord' && isL ? X(q.q) : '';
  html = (insT ? `<p class="ins" dir="auto" lang="${CFG.lang}">${esc(xq || insT)}</p>` : '') + html;
  html += `<div class="qq">${q.q}</div>`;
  if (!exam && q.hint && q.wx) html += `<p class="qm" dir="auto" lang="${CFG.lang}">${esc(WM(q.wx))}</p>`; if (q.mean) html += `<p class="qm" dir="auto" lang="${CFG.lang}">${esc(q.mean[LX()])}</p>`;
  if (opts && q.kind === 'art') html += `<div class="artbtn">${opts.map((o, i) => `<button class="${ART[o]}" data-o="${i}">${o}</button>`).join('')}</div>`;
  else if (opts) html += `<div class="opts">${opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}${xq || q.kind === 'rf' ? XS(o) : ''}</button>`).join('')}</div>`;
  if (q.kind === 'ty' || q.kind === 'dik') html += `<div class="typer">${umlBar()}<div class="row"><input class="ty grow" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T('answer'))}"><button class="btn" data-check>${esc(T('check'))}</button></div></div>`;
  if (q.kind === 'ord') { const first = q.words[0], rest = shuffle(q.words.slice(1)); html += `<div class="tiles" data-ans><span class="tile" style="pointer-events:none;opacity:.9">${esc(first)}</span></div><div class="tiles" data-pool style="border-style:solid">${rest.map((w, i) => `<button class="tile" data-t="${i}">${esc(w)}</button>`).join('')}</div><div class="row"><button class="btn alt sm" data-undo>↶</button><button class="btn" data-check>${esc(T('check'))}</button></div>` }
  html += `<div data-fb></div>`;
  card.innerHTML = html;
  if (q.script) $$('[data-play]', card).forEach(b => b.onclick = () => speak(script(q.script, q.cast), { slow: !!b.dataset.slow }));
  if (q.auto && q.say && !exam) setTimeout(() => speak([{ text: q.say }]), 250);
  let done = false; const chosen = [];
  const finish = (ok, given, note) => { if (done) return; done = true; sfx(ok ? 'ok' : 'no');
    $$('button[data-o]', card).forEach((b, i) => { b.disabled = true; if (i === ai) b.classList.add('good') });
    if (!exam) { const fb = $('[data-fb]', card); fb.innerHTML = `<div class="fb ${ok ? (note ? 'warn' : 'good') : 'bad'}" role="status" dir="auto" lang="${CFG.lang}"><b>${ok ? T('correct') : T('wrong')}</b> ${ok && !note ? '' : `${esc(T('answer'))}: <b>${esc(q.ans || '')}</b>${q.kind === 'rf' && X(q.ans) ? ' (' + esc(X(q.ans)) + ')' : ''}. `}${note ? esc(note) + ' ' : ''}${exOf(q)}${!ok && q.kind === 'ord' ? ' ' + esc(L2('(Kadang urutan lain juga mungkin; ini versi contohnya.)', '(Another order is sometimes possible; this is the model version.)')) : ''}${q.ev ? '<span class="evq" dir="ltr" lang="de">„' + esc(q.ev) + '“</span>' : ''} ${q.say && !q.auto ? say1(q.say) : ''}${q.ev ? ` <button class="btn alt sm" data-ev-btn>${esc(XO('Zeig im Text'))}</button>` : ''}</div>`;
      const evb = $('[data-ev-btn]', fb); if (evb) evb.onclick = () => showEv(card, q.ev);
      (ok || q.type !== 'artikel') && fritziPop(ok) }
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
/* daftar arti kata yang muncul di sebuah teks (dari kosakata level itu dan level di bawahnya yang sudah dimuat) */
const GIDX = {};
function glossHTML(txt, lv, max = 24) {
  const lvs = LVS.slice(0, LVS.indexOf(lv) + 1).filter(l => words(l).length), key = lvs.join();
  if (!GIDX[key]) { const M = new Map(); lvs.forEach(l => words(l).forEach(x => { const put = f => { if (f && f.length > 2 && f !== '—' && !/ /.test(f) && !M.has(f)) M.set(f, x) }; put(x.w); if (x.typ === 'n') put(x.pl); if (x.typ === 'v') { put(x.er.split(' ')[0]); if (!x.er.includes(' ')) put(x.pf.split(' ').pop()) } })); GIDX[key] = M }
  const M = GIDX[key], seen = new Map(); for (const w of String(txt).match(/[A-Za-zÄÖÜäöüß]+/g) || []) { const x = M.get(w) || M.get(w[0].toLowerCase() + w.slice(1)); if (x && !seen.has(x.w)) seen.set(x.w, x) }
  const L = [...seen.values()].map((x, i) => [x, LVS.indexOf(x.lv) * -100 + i + (x.typ === 'n' ? 0 : 20)]).sort((a, b) => a[1] - b[1]).slice(0, max).map(a => a[0]); if (!L.length) return '';
  return `<div class="card gloss"><h3><span lang="de">Wörter zum Text</span>${XS('Wörter zum Text')}</h3>${L.map(x => `<div class="gl"><span dir="ltr" lang="de">${x.typ === 'n' ? nounHTML(x) : '<b>' + esc(x.w) + '</b>'}</span><span dir="auto" lang="${CFG.lang}">${esc(WM(x))}</span></div>`).join('')}</div>`
}
