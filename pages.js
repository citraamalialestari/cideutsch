/*! Deutsch Cifocus © 2026 CAL. Semua hak dilindungi / All rights reserved. Lihat LICENSE. */
'use strict';
/* Router, beranda, belajar, materi, Wortschatz, Landeskunde, cerita, perayaan, lencana */
const R = {}, TABS = ['home', 'learn', 'practice', 'arena', 'sim', 'progress'];
const main = () => $('#main');
let leaveFn = null; const onLeave = f => { leaveFn = f };
function router() {
  stopSay(); if (typeof CMB !== 'undefined') CMB = 0; $$('.cmb').forEach(e => e.remove()); if (leaveFn) { try { leaveFn() } catch (e) {} leaveFn = null }
  document.body.classList.remove('exam'); $('.pop') && $('.pop').remove(); $('.cele') && $('.cele').remove();
  const h = decodeURIComponent(location.hash.slice(1) || '/'), [path, qs] = h.split('?'), parts = path.split('/').filter(Boolean), name = parts[0] || 'home';
  const fn = R[name] || R.home, m = main(); m.innerHTML = ''; document.body.classList.toggle('sub', !TABS.includes(name) || (name === 'sim' && parts.length > 1));
  $$('#tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.r === name ? 'page' : 'false'));
  scrollTo(0, 0);
  const pre = Promise.all([CFG.lang === 'id' ? 0 : need(D['hilfe-' + CFG.lang] ? 'hilfe-' + CFG.lang : 'hilfe-en').catch(() => {}), CFG.lang === 'de' ? 0 : need('tr', 'x').catch(() => {})]);
  pre.then(() => fn(m, parts.slice(1), new URLSearchParams(qs || ''))).catch(err => { console.error(err); m.innerHTML = topbar('…', '#/') + `<div class="wrap"><div class="card rust"><p>${esc(err.message || err)}</p><button class="btn" onclick="location.reload()">↻</button></div></div>` }); return;
}
const go = h => { if (location.hash === h) router(); else location.hash = h };
function topbar(title, back = '#/', right = '') { return `<div class="topbar"><a class="backb" href="${back}" aria-label="${esc(T('back'))}">${ICO.back}</a><b class="grow">${esc(title)}</b>${right}</div>` }
const HC = { 1: '#a9c99a', 2: '#e9c98a', 3: '#a6c5d4', 4: '#e7b296', 5: '#c4b6e0' }, HCD = { 1: '#3a5a3e', 2: '#5a4a2c', 3: '#2f4e57', 4: '#5c3f31', 5: '#4a3f5e' };
const head2 = (t, p, sc = 'hallo', cls = '') => { const k = (cls.match(/hc(\d)/) || [])[1] || ([...String(t)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 5 + 1), dark = document.documentElement.dataset.theme === 'dark'; return `<div class="hd hc${k}">${wave(dark ? HCD[k] : HC[k])}<div class="hdt"><h1>${esc(t)}</h1>${p ? `<p>${esc(p)}</p>` : ''}</div><div class="hdi">${CR[sc] ? critter(sc, 96) : scene(SCENES[sc] ? sc : 'hallo', 92)}</div></div>` };
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
const bar = (v, max, c = '') => `<div class="bar"><i style="width:${Math.min(100, pct(v, max))}%${c ? ';background:' + c : ''}"></i></div>`;
const lvLessons = lv => D[lv.toLowerCase()] || [];
const allLessons = () => [...(D.aus || []), ...LVS.flatMap(lvLessons)];
const lvOf = id => { const l = id.slice(0, 2).toUpperCase(); return LVS.includes(l) ? l : 'A1' };
const lessonById = id => allLessons().find(l => l.id === id);
function trail(L, cur) {
  const RH = 116, xs = [50, 72, 50, 28], H = L.length * RH + 30, pts = L.map((l, i) => [xs[i % 4], 50 + i * RH]);
  let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; d += ` C${x0} ${y0 + RH / 2} ${x1} ${y1 - RH / 2} ${x1} ${y1}` }
  const deco = [critter('schnecke', 34), THINGSVG('pilz'), THINGSVG('eichel'), `<svg width="40" height="48" viewBox="0 0 40 48"><rect x="17" y="30" width="6" height="16" fill="#6a4a30"/><circle cx="20" cy="22" r="16" fill="#7aa36a"/><circle cx="14" cy="18" r="3" fill="#d6463c"/><circle cx="25" cy="26" r="3" fill="#d6463c"/></svg>`];
  return `<div class="trail" style="height:${H}px"><svg class="tr" viewBox="0 0 100 ${H}" preserveAspectRatio="none"><path d="${d}" stroke="#e7d2a8" stroke-width="30" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round"/><path d="${d}" stroke="#f6e8c8" stroke-width="12" stroke-dasharray="1 26" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>
  ${L.map((l, i) => { const [x, y] = pts[i]; if (l.boss) { const s = l.boss, w = ST.boss[s.id], op = secDone(s); return `<a class="tn boss ${w ? 'done' : op ? 'next' : 'shut'} ${x <= 50 ? 'r' : 'l'}" href="#/boss/${s.id}" style="left:${x}%;top:${y}px"><span class="st2">${bossSVG(s.k, 52)}</span><span class="lb"><span lang="de">${esc(s.n)}</span><small>${w ? '♥'.repeat(w) : esc(op ? L2('Siap dilawan!', 'Ready to fight!') : L2('Bos bagian ini', 'Boss of this section'))}</small></span></a>` } const st = ST.less[l.id] ? 'done' : cur && cur.id === l.id ? 'next' : '', side = x <= 50 ? 'r' : 'l'; return `<a class="tn ${st} ${side}" href="#/lesson/${l.id}" style="left:${x}%;top:${y}px"><span class="st2">${ST.less[l.id] ? '✓' : l.no || i + 1}</span><span class="lb"><span lang="de">${esc(l.t)}</span><small>${esc(LT(l).sub || '')}</small></span>${st === 'next' ? `<span class="mf ${side}">${scene('hallo', 58)}</span>` : ''}</a>` }).join('')}
  ${L.map((_, i) => i % 3 === 1 ? `<span class="deco" style="left:${xs[i % 4] > 50 ? 84 : 4}%;top:${50 + i * RH - 24}px">${deco[i % deco.length]}</span>` : '').join('')}</div>` }
const THINGSVG = k => `<svg class="critter" style="${CDLY()}" width="34" height="34" viewBox="0 0 120 120"><g class="cbody c-ding">${THING[k] || ''}</g></svg>`;
/* materi berikutnya: mulai dari level yang dipilih, lalu level di atasnya */
const nextLesson = () => { for (const lv of LVS.slice(LVS.indexOf(CFG.lv))) { const l = lvLessons(lv).find(l => !ST.less[l.id]); if (l) return l } return (D.aus || []).find(l => !ST.less[l.id]) || LVS.flatMap(lvLessons).find(l => !ST.less[l.id]) };
const critOr = (k, s = 70) => CR[k] ? critter(k, s) : SCENES[k] ? scene(k, s * .8) : critter('igel', s);
const GREET = { morgen: 'Guten Morgen', tag: 'Guten Tag', abend: 'Guten Abend', nacht: 'Guten Abend' };
const TIPS = [['Lern jeden Tag ein bisschen.', 'Belajar sedikit tiap hari lebih kuat daripada banyak sekali seminggu.'], ['Lern Nomen immer mit Artikel.', 'Hafalkan kata benda selalu bersama der/die/das.'], ['Das Verb steht auf Position 2.', 'Dalam kalimat biasa, kata kerja ada di posisi kedua.'], ['Sprich laut mit!', 'Ucapkan keras-keras, bukan hanya dibaca dalam hati.'], ['Fehler sind Eicheln.', 'Kesalahan itu biji: diulang, lalu tumbuh jadi pohon.'], ['Hör zweimal zu.', 'Dengarkan dua kali: pertama untuk inti, kedua untuk detail.'], ['Zahlen: zuerst die Einer!', '21 = einundzwanzig: satuan dulu, baru puluhan.'], ['Nomen schreibt man groß.', 'Semua kata benda ditulis dengan huruf besar.'], ['Sie ist höflich, du ist locker.', 'Sie untuk sopan, du untuk teman.'], ['Mach heute ein Spiel in der Arena!', 'Permainan di Arena juga melatih kosakata.']];
function avaHTML(sz = 52) { return `<span class="ava" style="width:${sz}px;height:${sz}px">${CFG.photo ? `<img src="${CFG.photo}" alt="">` : avatarSVG(CFG.ava || 'fritzi', sz - 6)}</span>` }

/* ---------- Beranda ---------- */
const MISI = { q: 'igel', ok: 'hase', hoer: 'eule', less: 'dachs', game: 'fuchs', wort: 'maus' };
R.home = async m => {
  guardStreak(); await need('a1', 'a2', 'b1', 'b2', 'c1', 'aus', 'story', 'story2'); storyAll(); const dp = daypart(), nl = nextLesson(), ti = (new Date().getDate() + new Date().getMonth()) % TIPS.length, tip = TIPS[ti];
  const lv = level(), mis = todayMissions(), ch = (D.story || []).find(c => !ST.story[c.id]) || D.story[0], xg = CFG.xpGoal || 50, xt = xpToday();
  const plan = LS.get('plan', null), wk = plan ? Math.min(plan.w, Math.floor((Date.now() - plan.start) / 6048e5) + 1) : 0;
  const planItems = plan ? planWeek(plan, wk) : [];
  m.innerHTML = `<div class="hero ${dp}">${vista(dp, 400, { branchY: 262, fz: pick(MOODS[mood()]), fzW: 124, fzX: 318 })}
   <div class="hi"><h1 lang="de">${GREET[dp]}${CFG.name ? ',<br>' + esc(CFG.name) : ''}!<small>${esc(T('dailygoal', xt, xg))}</small></h1><a href="#/profile" aria-label="${esc(T('profile'))}">${avaHTML(56)}</a></div>
   <button class="bubble" data-say="${esc(tip[0])}" lang="de">${esc(tip[0])} ${ICO.vol.replace('<svg ', '<svg width="16" height="16" style="vertical-align:-3px;fill:none;stroke:currentColor;stroke-width:2" ')}${CFG.hilfe ? `<small dir="auto" lang="${CFG.lang}">${esc(T('tip' + ti))}</small>` : ''}</button><button class="pokeh" data-pokeh aria-label="Fritzi"></button></div>
  <div class="wrap">
   <div class="board"><div><b>${streak()}</b><small>${esc(T('streak'))}</small></div><div><b>${today()}</b><small>${esc(T('qtoday'))}</small></div><div><b>${lv.l}</b><small>${esc(T('xplevel', '')).trim()}</small></div></div>
   ${homePlay()}
   ${nl ? `<a class="cont" href="#/lesson/${nl.id}"><div class="grow"><small>${esc(T('contlearn'))} · ${nl.id.startsWith('aus') ? 'Aussprache' : lvOf(nl.id)}</small><h3 lang="de">${esc(nl.t)}</h3><small style="display:block;margin:-4px 0 8px">${esc(LT(nl).sub || '')}</small><span class="btn sm">${esc(T('open'))}</span></div>${SPROUT}</a>` : ''}
   <div class="card"><h3>${esc(T('missions'))}</h3>${mis.map(([k, n, lab]) => { const v = Math.min(n, misVal(k)); return `<div class="mis">${critter(MISI[k] || 'igel', 46)}<div class="grow"><b>${v >= n ? '✓ ' : ''}${esc(T(lab))}</b>${bar(v, n)}</div><span class="n">${v}/${n}</span></div>` }).join('')}
    <div class="mis">${scene('eichel', 46)}<div class="grow"><b>XP</b>${bar(xt, xg, 'var(--honey)')}</div><span class="n">${xt}/${xg}</span></div>${chestHTML()}</div>
   ${ch ? `<a class="storyc" href="#/story/${ch.id}"><div class="grow"><small>${esc(T('story'))} · ${Object.keys(ST.story).length}/${D.story.length} ${esc(T('chapter'))}</small><h3 lang="de">Fritzis Reise: ${esc(ch.t)}</h3>${X(ch.t) ? `<small style="display:block;margin:-4px 0 8px">${esc(X(ch.t))}</small>` : ''}<span class="btn sm">${esc(T('open'))}</span></div>${ENVELOPE}</a>` : ''}
   <div class="card"><h3>${esc(T('plantoday'))}</h3>${plan ? `<p class="muted small">${esc(T('weeks', plan.w))} · ${wk}/${plan.w}</p>${planItems.map(i => `<a class="li" href="${i.href}" style="margin:6px 0;box-shadow:none"><span>${i.done ? '✓' : '○'}</span><span class="grow"><span lang="de">${esc(i.t)}</span>${i.s ? `<small class="tx">${esc(i.s)}</small>` : ''}</span></a>`).join('')}` : `<p class="muted">${esc(T('plansub'))}</p>`}<a class="btn alt sm" href="#/plan">${esc(T('plan'))}</a></div>
   <h2>${esc(T('shortcuts'))}</h2>
   <div class="stiles">${[['#/artikel', 'der, die, das', 'igel', 't1', L2('cara membedakannya', 'how to tell them apart')], ['#/saetze', 'Sätze im Alltag', 'maus', 't3', L2('kalimat & percakapan', 'phrases & dialogues')], ['#/abc', 'Das Alphabet', 'baer', 't2', L2('alfabet & cara baca', 'letters & reading')], ['#/words', 'Wortschatz', 'hase', 't1'], ['#/text/hoeren', 'Hören', 'eule', 't3'], ['#/text/lesen', 'Lesen', 'dachs', 't4'], ['#/schreiben', 'Schreiben', 'bleistift', 't1'], ['#/pruef', T('pruef'), 'uhr', 't3', L2('daftar periksa & tips', 'checklist & tips')], ['#/quiz?t=wrong', T('mistakes'), 'schnecke', 't4', nQ(Object.keys(ST.wrong).length)], ['#/forest', T('forest'), 'reh', 't2', L2('pohon & progresmu', 'your trees & progress')], ['#/chat', 'Chat', 'hallo', 't3', L2('ngobrol dengan Fritzi', 'talk to Fritzi')], ['#/sprechen', 'Sprechen', 'fuchs', 't1']].map(([h, t, c, k, u]) => `<a class="${k}" href="${h}"><i>${CR[c] ? critter(c, 54) : scene(c, 54)}</i><b>${esc(t)}</b><small class="tx">${esc(u || X(t) || '')}</small></a>`).join('')}</div>
  <p class="byl"><span dir="auto">${byCAL()} <b>${CAL.n}</b> · © ${CAL.y}</span></p>
  </div>`;
  $('[data-pokeh]', m).onclick = () => pokeHome($('.hero', m));
};
/* ---------- Belajar ---------- */
const wcountLv = lv => new Set(words(lv).map(x => x.w)).size;
R.learn = async m => {
  const lv = CFG.lv; await need('a1', 'a2', 'b1', 'b2', 'c1', 'aus', 'story', 'story2', 'wr', 'wr2'); await needLv(lv); storyAll(); const A = lvLessons(lv), nl = nextLesson(), nd = A.filter(l => ST.less[l.id]).length, ad = D.aus.filter(l => ST.less[l.id]).length;
  const row = (t, h, ic, de, sub) => `<a class="${t}" href="${h}">${ic}<span class="grow"><b lang="de">${de}</b>${XS(de)}<small>${sub}</small></span></a>`;
  const nS = lv === 'A1' ? SCHREIB.length : [...D.wr.W, ...D.wr2.W].filter(w => w.lv === lv).length;
  m.innerHTML = `<div class="wrap" style="padding-top:calc(12px + var(--top))">${head2(T('learn'), `${lv} · ${nd}/${A.length} ${T('lessons')}`, 'lesen', 'hc1')}
  ${lvChips()}
  ${abcCard()}
  <h2>${esc(T('sections'))}</h2>
  <div class="list">
   ${row('t3', '#/aus', scene('musik', 46), 'Aussprache', `${ad}/${D.aus.length} ${esc(T('lessons'))}`)}
   ${row('t1', '#/artikel', critter('igel', 46), 'der, die oder das?', esc(L2('Aturan, latihan, dan cek kata', 'Rules, practice and look-up')))}
   ${row('t4', '#/saetze', scene('kakao', 46), 'Sätze für den Alltag', esc(L2('161 kalimat pendek · 57 panjang', '161 short · 57 long phrases')))}
   ${row('t3', '#/saetze/gespraeche', critter('frosch', 46), 'Gespräche', esc(L2('14 percakapan 2–4 orang', '14 dialogues, 2–4 people')))}
   ${row('t2', '#/words', critter('hase', 46), 'Wortschatz', `${lv} · ${wcountLv(lv)} ${esc(T('words'))}`)}
   ${row('t1', '#/text/hoeren', critter('eule', 46), 'Hören', `${lv} · ${textsOf('hoeren', lv).length} ${esc(T('texts'))}`)}
   ${row('t4', '#/text/lesen', critter('dachs', 46), 'Lesen', `${lv} · ${textsOf('lesen', lv).length} ${esc(T('texts'))}`)}
   ${row('t2', '#/schreiben', scene('bleistift', 46), 'Schreiben', `${lv} · ${nS} ${esc(T('task'))}`)}
   ${row('t3', '#/sprechen', critter('fuchs', 46), 'Sprechen', `${lv} · Teil 1–${lv > 'B1' ? 2 : 3}`)}
   ${row('t2', '#/chat', scene('hallo', 46), 'Chat mit Fritzi', `${lv} · ${lv > 'B1' ? 2 : 4} ${esc(L2('obrolan', 'chats'))}`)}
   ${row('t1', '#/landes', critter('reh', 46), 'Landeskunde', 'D · A · CH')}
   ${row('t4', '#/story', scene('koffer', 46), 'Fritzis Reise', `${D.story.length} ${esc(T('chapter'))}`)}
   <a href="#/placement">${scene('lupe', 46)}<span class="grow"><b>${esc(T('placement'))}</b><small>${ST.place && lessonById(ST.place) ? esc(T('placeres', lessonById(ST.place).t)) : '30 ' + esc(T('questions')) + ' · A1–C1'}</small></span></a>
  </div>
  <h2>${esc(T('path'))} · ${lv}</h2>
  ${trail(SECT.filter(s => s.lv === lv).flatMap(s => [...A.slice(s.a - 1, s.b).map((l, j) => ({ ...l, no: s.a + j })), { id: s.id, boss: s }]), nl)}</div>`;
};
R.aus = async m => { await need('a1', 'aus', 'm1'); m.innerHTML = topbar('Aussprache', '#/learn') + `<div class="wrap">${head2('Aussprache', L2('Bunyi, huruf, intonasi', 'Sounds, letters, melody'), 'musik')}${abcCard()}<h2>${esc(T('lessons'))}</h2>${trail(D.aus, D.aus.find(l => !ST.less[l.id]))}</div>` };
/* ---------- Alfabet & cara baca ---------- */
const nQ = n => CFG.lang === 'en' && n === 1 ? '1 question' : `${n} ${T('questions')}`;
const abcCard = () => `<a class="card honey lift abcc" href="#/abc"><span class="abcl" lang="de"><i>A</i><i>ä</i><i>ß</i></span><span class="grow"><b lang="de">Das Alphabet</b><small class="tx">${esc(L2('Alfabet & cara baca lengkap: huruf, ä ö ü ß, sch, ei, ch …', 'Alphabet & full reading guide: letters, ä ö ü ß, sch, ei, ch …'))}</small></span></a>`;
const abcSay = w => w.replace(/ \(Pl\.\)/, '');
/* bacaan keliru yang masuk akal: tukar satu bunyi (mis. sy→s, ts→z, ai→i) */
const MISR = [[['syt', 'st'], ['syp', 'sp'], ['syt', 'syet'], ['syp', 'syep'], ['sy', 's'], ['sy', 'sk'], ['ts', 'z'], ['ts', 's'], ['ai', 'ii'], ['ai', 'ei'], ['oi', 'eu'], ['oi', 'ai'], ['au', 'oo'], ['au', 'eu'], ['ii', 'ai'], ['ii', 'i-e'], ['kh', 'k'], ['kh', 'h'], ['ç', 'k'], ['ç', 's'], ['kv', 'kw'], ['kv', 'ku'], ['v', 'w'], ['v', 'f'], ['z', 's'], ['üü', 'uu'], ['üü', 'ii'], ['ö', 'o'], ['ö', 'e'], ['pf', 'p'], ['^c', 'ts'], ['ng', 'ngg'], ['ng', 'n'], ['k$', 'g'], ['t$', 'd'], ['p$', 'b'], ['ra$', 'rer'], ['ta$', 'tèr'], ['ee', 'ii'], ['oo', 'uu'], ['uu', 'oo'], ['è', 'ii'], ['me$', 'm'], ['men$', 'min'], ['f', 'p']],
  [['sht', 'st'], ['shp', 'sp'], ['sht', 'shet'], ['shp', 'shep'], ['sh', 's'], ['sh', 'sk'], ['ts', 'z'], ['ts', 's'], ['ry$', 'ree'], ['ry$', 'ray'], ['oy', 'ew'], ['oy', 'eye'], ['ow', 'aw'], ['ow', 'oh'], ['lee', 'lie'], ['khkht', 'kt'], ['kh', 'k'], ['kh', 'ch'], ['ç', 'k'], ['ç', 'tch'], ['kv', 'kw'], ['kv', 'k'], ['v', 'w'], ['z', 's'], ['ue', 'oo'], ['ue', 'ee'], ['er', 'oh'], ['er', 'on'], ['pf', 'p'], ['^ch', 'ts'], ['ng', 'ngg'], ['ng', 'n'], ['k$', 'g'], ['t$', 'd'], ['p$', 'b'], ['ruh$', 'rer'], ['tuh$', 'ter'], ['ay', 'ee'], ['ay', 'eye'], ['oh', 'oo'], ['oo', 'oh'], ['oo', 'uh'], ['ess', 'ez'], ['ess', 'ees'], ['muh$', 'm'], ['k', 'ch'], ['f', 'p']]];
function misread(r, k) { const out = new Set(); for (const [a, b] of MISR[k]) { const v = r.replace(new RegExp(a, 'i'), m => m === m.toUpperCase() && m !== m.toLowerCase() ? b.toUpperCase() : b); if (v !== r && !/(.)\1\1/i.test(v)) out.add(v); if (out.size >= 4) break } return [...out] }
R.abc = async (m, [tab]) => {
  await need('abc'); const k = LX(), A = D.abc, ALL = [...A.L, ...A.U], ml = `dir="auto" lang="${CFG.lang}"`, t = ['kombi', 'uebung'].includes(tab) ? tab : 'abc';
  const nm = c => LETTER[c] || c, TB = [['abc', L2('Huruf', 'Letters')], ['kombi', L2('Gabungan', 'Combos')], ['uebung', L2('Latihan', 'Practice')]];
  const word = x => `<div class="aw"><span class="grow"><b lang="de">${esc(x.w)}</b> <em>[${esc(x.r[k])}]</em><small class="tx" ${ml}>${esc(x.m[k])}</small></span>${say1(abcSay(x.w))}</div>`;
  const row = (x, let1) => `<div class="card abcr" ${let1 ? `id="L${x.l}"` : ''}><div class="al" lang="de">${let1 ? `<b>${x.l}${x.l === 'ß' ? '' : ' ' + x.l.toLowerCase()}</b>` : `<b class="s">${esc(x.l.replace(/ \((awal kata) \/ (at the start)\)/, (_, a, b) => k ? ' …' : ' …'))}</b>`}${let1 ? `<button class="btn alt sm" data-say="${esc(nm(x.l))}">${ICO.vol}<span>${esc(x.n[k])}</span></button>` : ''}</div><div class="ar"><p ${ml}>${esc(x.s[k])}</p>${word(x)}</div></div>`;
  const G = L => `<div class="abcg" dir="ltr" lang="de">${L.map(x => `<button data-jump="${x.l}" data-say="${esc(nm(x.l))}"><b>${x.l}</b><small${x.n[k].length > 8 && !/\(/.test(x.n[k]) ? ' class="xs"' : ''}>${esc(x.n[k].replace(/ \(.*/, ''))}</small></button>`).join('')}</div>`;
  let h = topbar('Das Alphabet', '#/learn') + `<div class="wrap">${head2('Das Alphabet', L2('Alfabet & cara baca', 'Alphabet & reading guide'), 'lesen')}<div class="chips seg" style="--n:3">${TB.map(([id, n]) => `<a class="chip" href="#/abc${id === 'abc' ? '' : '/' + id}" ${id === t ? 'aria-current="true"' : ''}>${esc(n)}</a>`).join('')}</div>`;
  if (t === 'abc') h += `<p class="ins">${esc(L2('Ketuk huruf untuk mendengar namanya. Tulisan kecil = cara baca nama huruf.', 'Tap a letter to hear its name. The small text shows how to say it.'))}</p>${G(ALL)}<div class="card"><h3>${esc(L2('Eja namamu', 'Spell your name'))}</h3><input data-nm maxlength="30" value="${esc(CFG.name || 'Fritzi')}" aria-label="${esc(T('name'))}"><div class="spl" data-sp dir="ltr"></div><button class="btn wide" data-spb>${ICO.vol} ${esc(T('play'))}</button></div><h2>${esc(L2('Semua huruf', 'All letters'))}</h2>${A.L.map(x => row(x, 1)).join('')}<h2>Ä, Ö, Ü, ß</h2>${A.U.map(x => row(x, 1)).join('')}`;
  else if (t === 'kombi') h += `<p class="ins">${esc(L2('Dua atau tiga huruf ini dibaca jadi satu bunyi. Huruf besar di [ ] = suku kata yang ditekan.', 'These letters together make one sound. CAPITALS in [ ] show the stressed syllable.'))}</p><h2>${esc(L2('Gabungan huruf', 'Letter combinations'))}</h2>${A.K.map(x => row(x)).join('')}<h2>${esc(L2('Akhir kata', 'Word endings'))}</h2>${A.E.map(x => row(x)).join('')}<div class="card moss"><h3>${esc(L2('Panjang atau pendek?', 'Long or short?'))}</h3><p ${ml}>${esc(L2('Vokal panjang: diikuti satu konsonan (Tag), huruf h (zehn), atau vokal ganda (Tee). Vokal pendek: diikuti dua konsonan atau lebih (Bett, Katze).', 'Long vowel: before one consonant (Tag), before h (zehn) or doubled (Tee). Short vowel: before two or more consonants (Bett, Katze).'))}</p></div>`;
  else h += `<div data-pick class="stiles">${[['b', 'eule', L2('Dengar huruf', 'Hear the letter'), L2('pilih huruf yang kamu dengar', 'choose the letter you hear')], ['r', 'fuchs', L2('Cara baca', 'Reading'), L2('huruf ini dibaca apa?', 'how is this said?')]].map(([v, c, a, b], i) => `<button class="t${i + 1}" data-q="${v}"><i>${critter(c, 54)}</i><b>${esc(a)}</b><small class="tx">${esc(b)}</small></button>`).join('')}<a class="t3" href="#/game/buchst"><i>${critter('schnecke', 54)}</i><b>${esc(L2('Tulis ejaan', 'Write it down'))}</b><small class="tx">${esc(L2('tulis kata yang dieja', 'write the spelled word'))}</small></a><a class="t4" href="#/aus"><i>${scene('musik', 54)}</i><b lang="de">Aussprache</b><small class="tx">${esc(L2('13 materi pengucapan', '13 pronunciation lessons'))}</small></a></div><div data-box></div>`;
  m.innerHTML = h + '</div>';
  $$('[data-jump]', m).forEach(b => b.addEventListener('click', () => $$('[data-jump]', m).forEach(x => x.classList.toggle('on', x === b))));
  const inp = $('[data-nm]', m); if (inp) { const cs = () => [...inp.value.toUpperCase().replace(/ẞ/g, 'ß')].filter(c => LETTER[c]), dr = () => { $('[data-sp]', m).innerHTML = cs().map(c => { const x = ALL.find(a => a.l === c); return `<span><b>${c}</b><small>${esc(x ? x.n[k].replace(/ \(.*/, '') : '')}</small></span>` }).join('') }; dr(); inp.oninput = dr; $('[data-spb]', m).onclick = () => speak(cs().map(c => LETTER[c]).join(', ')) }
  $$('[data-q]', m).forEach(b => b.onclick = () => { const near = ['BDEPTGWC', 'AHK', 'IEJYÜ', 'FSXLMNR', 'VWF', 'UOQÖÜ', 'ÄEA', 'ZCSß'], isB = b.dataset.q === 'b';
    const qs = isB ? shuffle(ALL).slice(0, 12).map(x => { const c = x.l, o = shuffle([...new Set(near.filter(g => g.includes(c)).join(''))].filter(z => z !== c)), all = shuffle(ALL.map(a => a.l).filter(z => z !== c && !o.includes(z))); return { gen: 1, id: '', kind: 'mc', type: 'aus', skill: 'aussprache', topic: 'aussprache', lv: 'A1', q: 'Welchen Buchstaben hörst du?', o: [c, ...[...o, ...all].slice(0, 2)], a: 0, ans: c, exl: x.n.map(n => `${c} = „${n}“`), say: LETTER[c], auto: 1 } })
      : shuffle([...A.K, ...A.E, ...A.U].filter(x => misread(x.r[k], k).length > 1)).slice(0, 12).map(x => { const W = abcSay(x.w), sp = x.r[k], o = shuffle(misread(sp, k)).slice(0, 2); return { gen: 1, id: '', kind: 'mc', type: 'aus', skill: 'aussprache', topic: 'aussprache', lv: 'A1', q: `Wie spricht man „${esc(W)}“?`, o: [sp, ...o], a: 0, ans: sp, exl: x.s.map((s, i) => `${esc(x.l.replace(/ \(.*/, ''))}: ${esc(s)} · ${esc(W)} = ${esc(x.m[i])}`), say: W, insk: 'mc' } });
    $('[data-pick]', m).hidden = true; runSet($('[data-box]', m), qs, { onEnd: (ok, n) => { if (ok >= n - 2) LS.set('abcok', 1); checkBadges(); cele(ok, n, { xp: ok * 3 + n - ok, again: () => router(), next: () => go('#/abc') }) } }); scrollTo(0, 0) });
};

/* ---------- Materi ---------- */
const ROLE = { p1: 'Position 1', v: 'Verb (Pos. 2)', s: 'Subjekt', m: 'Mittelfeld', v2: 'Satzende', ns: 'Nebensatz' };
const KT = {
  art: { h: ['', '{m|maskulin}', '{f|feminin}', '{n|neutral}', '{p|Plural}'], r: [['bestimmt', 'der', 'die', 'das', 'die'], ['unbestimmt', 'ein', 'eine', 'ein', '—'], ['negativ', 'kein', 'keine', 'kein', 'keine']] },
  akk: { h: ['', '{m|maskulin}', '{f|feminin}', '{n|neutral}', '{p|Plural}'], r: [['Nominativ', 'der', 'die', 'das', 'die'], ['Akkusativ', 'den', 'die', 'das', 'die'], ['Akk. unbest.', 'einen', 'eine', 'ein', '—'], ['Akk. negativ', 'keinen', 'keine', 'kein', 'keine']] },
  dat: { h: ['', '{m|maskulin}', '{f|feminin}', '{n|neutral}', '{p|Plural}'], r: [['Nominativ', 'der', 'die', 'das', 'die'], ['Dativ', 'dem', 'der', 'dem', 'den …n'], ['Dat. unbest.', 'einem', 'einer', 'einem', '—']] },
  poss: { h: ['', '{m|maskulin}', '{f|feminin}', '{n|neutral}', '{p|Plural}'], r: [['ich', 'mein', 'meine', 'mein', 'meine'], ['du', 'dein', 'deine', 'dein', 'deine'], ['er / es', 'sein', 'seine', 'sein', 'seine'], ['sie', 'ihr', 'ihre', 'ihr', 'ihre'], ['wir', 'unser', 'unsere', 'unser', 'unsere'], ['ihr', 'euer', 'eure', 'euer', 'eure'], ['Sie', 'Ihr', 'Ihre', 'Ihr', 'Ihre']] }
};
const KTN = { m: 'Tisch', f: 'Lampe', n: 'Buch', p: 'Bücher' }, KTC = ['', 'm', 'f', 'n', 'p'];
const KTS = { Nominativ: w => `Das ist ${w}.`, Akkusativ: w => `Ich sehe ${w}.`, 'Akk. unbest.': w => `Ich habe ${w}.`, 'Akk. negativ': w => `Ich habe ${w}.`, Dativ: w => `Das Buch liegt auf ${w}.`, 'Dat. unbest.': w => `Ich wohne bei ${w} Freundin.` };
function ktable(k) { const t = KT[k]; return `<div class="scrollx"><table class="ktab" dir="ltr" lang="de"><tr>${t.h.map(h => `<th>${col(h)}${XS(h)}</th>`).join('')}</tr>${t.r.map(r => `<tr><th>${esc(r[0])}${XS(r[0])}</th>${r.slice(1).map((c, i) => { if (c === '—') return '<td class="muted">—</td>'; const g = KTC[i + 1]; let noun = KTN[g]; if (k === 'dat' && g === 'p') { c = 'den'; noun = 'Büchern' } if (r[0] === 'Dat. unbest.') noun = ''; const w = (c + ' ' + noun).trim(); const s = r[0] === 'Dat. unbest.' ? `Ich spreche mit ${c} ${{ m: 'Mann', f: 'Frau', n: 'Kind' }[g]}.` : KTS[r[0]] ? KTS[r[0]](w) : `${w[0].toUpperCase() + w.slice(1)}.`; return `<td><button class="${g}" data-kt="${esc(s)}">${esc(c === 'den' && k === 'dat' && g === 'p' ? 'den …n' : c)}</button></td>` }).join('')}</tr>`).join('')}</table></div><p class="small muted" data-ktout dir="ltr" lang="de" style="min-height:22px"></p>` }
function skmap(sk) { const full = sk.map(x => x[0]).join(' '); return `<div class="sk" dir="ltr" lang="de">${sk.map(([w, r]) => `<span class="${r}" data-say="${esc(w)}" role="button" tabindex="0">${esc(w)}<small>${esc(CFG.lang === 'de' ? ROLE[r] : X(ROLE[r]) || ROLE[r] || '')}</small></span>`).join('')}</div><div class="row">${say(full)}${/v2|ns/.test(sk.map(x => x[1]).join()) ? `<small class="muted">${L2('Dua bagian kata kerja mengapit kalimat:', 'The two verb parts frame the sentence:')} <b style="color:var(--rust)">${esc(sk.filter(x => x[1] === 'v').map(x => x[0]).join(' ')) || 'Verb'}</b> … <b style="color:var(--bark)">${esc(sk.filter(x => /v2|ns/.test(x[1])).map(x => x[0]).join(' '))}</b></small>` : ''}</div>` }
const secH = (n, de) => `<h2><span class="no">${n}</span><span><span lang="de">${de}</span>${XS(de)}</span></h2>`;
function lessonBody(l) {
  const t = LT(l), ML = `dir="auto" lang="${CFG.lang}"`, th = c => `<th>${esc(c)}${XS(c)}</th>`, PRO = /^(ich|du|er|sie|es|wir|ihr|Sie)\b/;
  let h = `<section class="part p1">${secH(1, 'Erklärung')}<p class="erk" ${ML}>${col(t.e)}</p>`;
  if (l.sk) h += skmap(l.sk);
  if (l.kt) h += ktable(l.kt);
  if (l.tab) h += `<div class="scrollx"><table dir="ltr" lang="de"><tr>${l.tab[0].map(th).join('')}</tr>${l.tab.slice(1).map(r => `<tr>${r.map((c, i) => i ? X(c) ? `<td>${esc(c)}${XS(c)}</td>` : `<td><button class="linkish" data-say="${esc(((PRO.test(r[0]) ? r[0].split('/')[0].trim() + ' ' : '') + c).trim())}">${col(c)}</button></td>` : l.lv && l.lv !== 'A1' && c && !X(c) ? `<th><button class="linkish" data-say="${esc(c)}">${esc(c)}</button></th>` : th(c)).join('')}</tr>`).join('')}</table></div>`;
  if (l.rules) h += `<div class="scrollx"><table dir="ltr" lang="de">${l.rules.map(r => `<tr>${r.map(c => `<td>${col(c)}${XS(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  if (l.alpha) h += `<div class="grid3" dir="ltr" lang="de" style="grid-template-columns:repeat(auto-fill,minmax(64px,1fr));margin-top:10px">${Object.entries(LETTER).map(([k, v]) => `<button class="btn alt" data-say="${esc(v)}" style="flex-direction:column;padding:6px;min-height:64px"><b style="font-size:22px">${k}</b><small>${esc(v)}</small></button>`).join('')}</div>`;
  h += `</section><section class="part p2">${secH(2, 'Schritt für Schritt')}<div ${ML}>${(t.s || []).map((s, i) => `<div class="step"><i>${i + 1}</i><div>${col(s)}</div></div>`).join('')}</div></section>`;
  h += `<section class="part p3">${secH(3, 'Beispiele')}<div dir="ltr" lang="de">${l.bsp.map(([d], i) => { const b = (t.b || [])[i], n = (t.n || [])[i]; return `<div class="ex"><span class="de">${col(d)}</span>${say(d)}${b ? `<span class="n" ${ML}>${col(b)}</span>` : ''}${n ? `<span class="n nt" ${ML}>${col(n)}</span>` : ''}</div>` }).join('')}</div></section>`;
  h += `<section class="part p4">${secH(4, 'Typische Fehler')}<div dir="ltr" lang="de">${l.fehler.map(([a, b], i) => `<div class="fx"><s>${col(a)}</s> → <span class="ok">${col(b)}</span><br><small ${ML}>${col((t.f || [])[i] || '')}</small></div>`).join('')}</div></section>`;
  return h + `<section class="part p5">${secH(5, 'Übung')}<div data-ueb></div></section>`;
}
R.lesson = async (m, [id]) => {
  await needLv(lvOf(id)); const l = lessonById(id); if (!l) return go('#/learn'); buildBank();
  const back = id.startsWith('aus') ? '#/aus' : '#/learn';
  m.innerHTML = topbar(l.t, back) + `<div class="wrap"><div class="head2 ${id.startsWith('aus') ? '' : 'moss'}" style="background:var(--mossL)">${critOr(l.c, 70)}<div><h1 lang="de">${esc(l.t)}</h1><p>${esc(LT(l).sub || '')}</p></div></div>${lessonBody(l)}</div>`;
  $$('[data-kt]', m).forEach(b => b.onclick = () => { $$('[data-kt]', m).forEach(x => x.classList.remove('hit')); b.classList.add('hit'); const o = $('[data-ktout]', b.closest('section')); if (o) o.innerHTML = col('**' + esc(b.dataset.kt) + '**'); speak([{ text: b.dataset.kt }]) });
  const qs = (l.ueb || []).map((_, i) => BYID[l.id + '-' + i]).filter(Boolean);
  runSet($('[data-ueb]', m), qs, { mode: 'lesson', onEnd: (ok, n) => { if (!ST.less[l.id]) { ST.less[l.id] = 1; mission('less', 1); addXP(20) } later(); checkBadges(); cele(ok, n, { xp: ok * 3 + (n - ok) + 20, again: () => go('#/lesson/' + id), next: () => { const S = id.startsWith('aus') ? D.aus : lvLessons(lvOf(id)), k = S.findIndex(x => x.id === id), nl = S.slice(k + 1).find(x => !ST.less[x.id]) || S.find(x => !ST.less[x.id]) || (id.startsWith('aus') ? null : nextLesson()); go(nl ? '#/lesson/' + nl.id : back) } }) } });
};
/* jalankan serangkaian soal di dalam box */
function runSet(box, qs, { mode = 'quiz', onEnd, exam = false, head = true } = {}) {
  let i = 0, ok = 0; const res = [];
  const show = () => {
    if (i >= qs.length) return onEnd && onEnd(ok, qs.length, res);
    box.innerHTML = (head ? `<div class="qh"><span>${i + 1} / ${qs.length}</span><span>✓ ${ok}</span></div><div class="qbar"><i style="width:${pct(i, qs.length)}%"></i></div>` : '') + `<div class="q"></div><div data-nx style="margin-top:12px"></div>`;
    const q = qs[i];
    renderQ(q, $('.q', box), { exam, onAnswer: (good, given) => { if (good) ok++; res.push([q, good, given]); if (!exam) record(q, good, given); const nx = $('[data-nx]', box); nx.innerHTML = `<button class="btn wide">${esc(i + 1 < qs.length ? T('next') : T('done'))}</button>`; $('button', nx).onclick = () => { stopSay(); i++; show(); box.scrollIntoView({ block: 'start', behavior: 'smooth' }) } } });
  }; show()
}

/* ---------- Perayaan (5 tingkat) ---------- */
const CEL = [['pokal', 'konfetti', 'doktorhut', 'medaille'], ['medaille', 'musik', 'herzen', 'stirnband'], ['brezel', 'lesen', 'sprossling', 'laterne'], ['kakao', 'sprossling', 'schirm', 'winter'], ['pflaster', 'kakao', 'schlafen', 'eichel']];
function cele(ok, n, { xp = 0, again, next, label } = {}) {
  const r = n ? ok / n : 0, k = ok === n && n > 0 ? 0 : r >= .85 ? 1 : r >= .65 ? 2 : r >= .4 ? 3 : 4;
  const last = LS.get('celLast', {}), pool = CEL[k].filter(s => s !== last[k]), sc = pick(pool.length ? pool : CEL[k]); last[k] = sc; LS.set('celLast', last);
  sfx(k <= 1 ? 'win' : 'tap');
  const c = el(`<div class="cele k${k}" role="dialog" aria-modal="true">${k <= 1 && MOTION ? Array.from({ length: 22 }, (_, i) => `<i class="conf" style="left:${(i * 37) % 100}%;animation-delay:${(i % 7) * .15}s;background:${['#e9a23b', '#7aa35c', '#d9714e', '#7fa6c9', '#c89bd0'][i % 5]}"></i>`).join('') : ''}<svg class="hillw" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70Q90 10 190 60T400 40V200H0z" fill="#9cbc86"/><path d="M0 120Q120 70 230 110T400 100V200H0z" fill="#86a972"/></svg><div class="cw">${scene(sc, 200, k === 0 && MOTION ? 'bounce' : '')}<span class="cm">${esc(label || T('cel' + k))}</span>
   <div class="board"><div><b data-cnt="${xp}">0</b><small>XP</small></div><div><b>${pct(ok, n)}%</b><small>${esc(T('accuracy'))}</small></div><div><b>${streak()}</b><small>${esc(T('streak'))}</small></div></div>
   <div class="row" style="justify-content:center">${again ? `<button class="btn alt" data-a>${esc(T('again'))}</button>` : ''}<button class="btn" data-n>${esc(T('cont'))}</button></div></div></div>`);
  document.body.append(c); const b = $('[data-cnt]', c); let v = 0; const st = Math.max(1, Math.ceil(xp / 30)); const t = setInterval(() => { v = Math.min(xp, v + st); b.textContent = '+' + v; if (v >= xp) clearInterval(t) }, MOTION ? 30 : 1);
  const close = f => { clearInterval(t); c.classList.add('off'); setTimeout(() => { c.remove(); f && f() }, 220) };
  $('[data-n]', c).onclick = () => close(next); const a = $('[data-a]', c); if (a) a.onclick = () => close(again); setTimeout(() => $('[data-n]', c).focus(), 50);
}

/* ---------- Lencana & level ---------- */
const BADGES = [
  ['q1', 'Erste Eichel', 'eichel', () => sumStat()[1] >= 1], ['q100', '100 Fragen', 'medaille', () => sumStat()[1] >= 100], ['q500', '500 Fragen', 'pokal', () => sumStat()[1] >= 500], ['q1000', '1000 Fragen', 'doktorhut', () => sumStat()[1] >= 1000],
  ['s3', '3 Tage am Stück', 'laterne', () => streak() >= 3], ['s7', 'Eine Woche', 'stirnband', () => streak() >= 7], ['s30', 'Ein Monat', 'winter', () => streak() >= 30],
  ['l1', 'Erste Lektion', 'lesen', () => Object.keys(ST.less).length >= 1], ['l10', '10 Lektionen', 'bleistift', () => Object.keys(ST.less).length >= 10], ['a1g', 'A1 Grammatik', 'doktorhut', () => (D.a1 || []).length && D.a1.every(l => ST.less[l.id])], ['a2g', 'A2 Grammatik', 'doktorhut', () => (D.a2 || []).length && D.a2.every(l => ST.less[l.id])], ['b1g', 'B1 Grammatik', 'doktorhut', () => (D.b1 || []).length && D.b1.every(l => ST.less[l.id])], ['b2g', 'B2 Grammatik', 'doktorhut', () => (D.b2 || []).length && D.b2.every(l => ST.less[l.id])], ['c1g', 'C1 Grammatik', 'doktorhut', () => (D.c1 || []).length && D.c1.every(l => ST.less[l.id])], ['aus', 'Gute Aussprache', 'musik', () => (D.aus || []).length && D.aus.every(l => ST.less[l.id])],
  ['g1', 'Erstes Spiel', 'konfetti', () => Object.keys(ST.games).length >= 1], ['g8', 'Arena-Profi', 'pokal', () => Object.keys(ST.games).length >= 8], ['g14', 'Alle 14 Spiele', 'pokal', () => Object.keys(ST.games).length >= 14],
  ['st1', 'Der Brief', 'brief', () => !!ST.story[1]], ['st4', 'Fritzi in Freiburg', 'karte', () => [1, 2, 3, 4].every(i => ST.story[i])], ['st10', 'Ende gut, alles gut', 'koffer', () => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every(i => ST.story[i])],
  ['st12', 'Fritzis Weg nach Wien', 'karte', () => [11, 12].every(i => ST.story[i])], ['sim1', 'Erste Simulation', 'uhr', () => ST.sim.length >= 1], ['simok', 'Bestanden!', 'pokal', () => ST.sim.some(s => s.p >= 60)],
  ['oak10', '10 Fehler gemeistert', 'sprossling', () => (ST.oaks || 0) >= 10], ['lv5', 'Level 5', 'herzen', () => level().l >= 5], ['w100', '100 Wörter', 'karte', () => Object.keys(ST.wseen || {}).length >= 100], ['w500', '500 Wörter', 'lesen', () => Object.keys(ST.wseen || {}).length >= 500], ['w1000', '1000 Wörter', 'pokal', () => Object.keys(ST.wseen || {}).length >= 1000], ['boss1', 'Erster Boss', 'stirnband', () => Object.keys(ST.boss).length >= 1], ['bossx', 'Ganz Deutschland', 'karte', () => Object.keys(ST.boss).length >= 15], ['chat4', 'Plaudertasche', 'hallo', () => Object.keys(ST.chat).length >= 4], ['gsp7', '7 Gespräche', 'hallo', () => Object.keys(ST.gsp || {}).length >= 7], ['art10', 'Artikel-Detektiv', 'lupe', () => Object.keys(ST.art || {}).length >= 10], ['sat50', '50 Alltagssätze', 'kakao', () => Object.keys(ST.sat || {}).length >= 50], ['chn7', '7 Schatztruhen', 'eichel', () => (ST.chn || 0) >= 7], ['abc', 'Alphabet-Profi', 'musik', () => LS.get('abcok', 0) > 0]
];
const sumStat = () => Object.values(ST.stat).reduce((a, s) => [a[0] + s[0], a[1] + s[1]], [0, 0]);
function checkBadges() { for (const [id, n, , f] of BADGES) { if (!ST.badges[id] && f()) { ST.badges[id] = dkey(); toast(T('newbadge', XO(n))); addXP(10) } } later() }
R.badges = m => { checkBadges(); m.innerHTML = topbar(T('badges'), '#/progress') + `<div class="wrap">${head2(T('badges'), Object.keys(ST.badges).length + ' / ' + BADGES.length, 'medaille')}<div class="grid3 bdgs">${BADGES.map(([id, n, sc]) => `<div class="card bdg${ST.badges[id] ? '' : ' lock'}">${scene(sc, 70)}<b lang="de" style="display:block;font-size:14px">${esc(n)}</b>${XS(n)}<small class="muted">${ST.badges[id] || ''}</small></div>`).join('')}</div></div>` };

/* ---------- Wortschatz ---------- */
const TH = { person: 'Person', familie: 'Familie', essen: 'Essen & Trinken', wohnen: 'Wohnen', einkaufen: 'Einkaufen', kleidung: 'Kleidung', koerper: 'Körper & Gesundheit', arbeit: 'Arbeit & Beruf', schule: 'Schule & Lernen', reisen: 'Reisen & Verkehr', stadt: 'In der Stadt', zeit: 'Zeit & Kalender', wetter: 'Wetter & Natur', freizeit: 'Freizeit', aemter: 'Ämter & Post', medien: 'Medien & Kommunikation', umwelt: 'Tiere & Umwelt', alltag: 'Alltag', gefuehle: 'Gefühle', gesellschaft: 'Gesellschaft & Politik', wirtschaft: 'Wirtschaft', technik: 'Technik & Wissenschaft', sprache: 'Sprache & Gespräch', allgemein: 'Allgemeine Wörter',
  kommunikation: 'Kommunikation', zahlen: 'Zahlen', verben: 'Verben', satzbau: 'Satzbau', artikel: 'Artikel', kasus: 'Kasus', praepositionen: 'Präpositionen', adjektive: 'Adjektive', nebensatz: 'Nebensatz', meinung: 'Meinung', aussprache: 'Aussprache', lesen: 'Lesen', hoeren: 'Hören', story: 'Geschichte' };
const THC = ['hase', 'igel', 'dachs', 'biber', 'maus', 'fuchs', 'reh', 'murmel', 'eule', 'frosch', 'maulwurf', 'schnecke'];
R.words = async (m, [th]) => {
  const lv = CFG.lv; await needLv(lv); ST.wseen = ST.wseen || {}; const A = words(lv);
  if (!th) { m.innerHTML = topbar('Wortschatz', '#/learn') + `<div class="wrap">${head2('Wortschatz ' + lv, wcountLv(lv) + ' ' + T('words'), 'lupe')}${lvChips()}<div class="list">${themes(lv).map((k, i) => { const ws = A.filter(x => x.th === k), sn = ws.filter(x => ST.wseen[x.w]).length, n = TH[k] || k; return `<a class="t${i % 4 + 1}" href="#/words/${k}">${critter(THC[i % THC.length], 44)}<span class="grow"><b lang="de">${esc(n)}</b>${XS(n)}<small>${sn}/${ws.length}</small>${bar(sn, ws.length)}</span></a>` }).join('')}</div></div>`; return }
  const W = A.filter(x => x.th === th); if (!W.length) return go('#/words'); let shown = 0;
  const cardW = x => { const head = x.typ === 'n' ? nounHTML(x) : `<b>${esc(x.w)}</b>`, sub = x.typ === 'n' ? `Plural: ${plHTML(x)}` : x.typ === 'v' ? `er/sie/es <b>${esc(x.er)}</b> · Perfekt: <b>${esc(x.pf)}</b>` : '', key = x.w;
    return `<div class="card" data-w="${esc(key)}" style="padding:12px 14px;${ST.wseen[key] ? 'border-color:var(--moss)' : ''}"><div class="row" style="align-items:center"><span class="grow" style="font-size:19px">${head}</span>${say(x.typ === 'n' ? nounFull(x) : x.w)}</div><div class="mean" dir="auto" lang="${CFG.lang}">${esc(WM(x))}</div>${sub ? `<div class="small">${sub}</div>` : ''}<div class="row" style="margin-top:6px;align-items:center"><span class="grow">${esc(x.ex)}</span>${say1(x.ex)}</div>${x.par ? `<div class="small muted">${x.par.startsWith('≠') ? '≠ ' + esc(x.par.slice(1)) : '+ ' + esc(x.par)}</div>` : ''}<button class="btn alt sm" data-ok style="margin-top:6px">${ST.wseen[key] ? '✓ ' : ''}${esc(T('iknow'))}</button></div>` };
  m.innerHTML = topbar(TH[th] || th, '#/words') + `<div class="wrap" dir="ltr" lang="de"><p class="small muted"><b class="am">der</b> · <b class="af">die</b> · <b class="an">das</b> · <b class="ap">die (Plural)</b></p><div data-l></div><button class="btn wide" data-more></button></div>`;
  const more = () => { const p = W.slice(shown, shown + 40); shown += p.length; $('[data-l]', m).insertAdjacentHTML('beforeend', p.map(cardW).join('')); const b = $('[data-more]', m); b.hidden = shown >= W.length; b.textContent = `${T('next')} (${W.length - shown})` }; more(); $('[data-more]', m).onclick = more;
  $('[data-l]', m).onclick = e => { const b = e.target.closest('[data-ok]'); if (!b) return; const c = b.closest('[data-w]'), k = c.dataset.w; if (!ST.wseen[k]) { ST.wseen[k] = 1; mission('wort', 1); addXP(1); later(); checkBadges() } c.style.borderColor = 'var(--moss)'; b.textContent = '✓ ' + T('iknow'); sfx('ok') };
};
/* ---------- Landeskunde ---------- */
R.landes = async m => { await need('ta1', 'ta2'); const L = [...D.landes.map(x => ({ t: x.t, c: x.c, x: x.x, h: HX('l', x.id, x.h) })), ...D.landes2.map(a => ({ t: a[1], c: a[2], x: a[3], h: a[4 + LX()] }))];
  m.innerHTML = topbar('Landeskunde', '#/learn') + `<div class="wrap">${head2('Landeskunde', 'Deutschland · Österreich · Schweiz', 'karte')}${L.map((x, i) => `<div class="card ${['moss', 'honey', 'mist', 'rust'][i % 4]}"><h3 lang="de">${critOr(x.c, 54)}<span>${esc(x.t)}</span></h3><p dir="ltr" lang="de">${col(x.x)}</p>${say(x.x)}<p class="n" dir="auto" lang="${CFG.lang}">${col(x.h)}</p></div>`).join('')}</div>` };
/* ---------- Cerita ---------- */
const storyAll = () => { if (D.story && D.story2 && !D.story.some(c => c.id === 5)) { D.story = [...D.story, ...D.story2] } };
R.story = async (m, [id]) => {
  await need('story', 'story2', 'wa1'); storyAll(); if (!id) { m.innerHTML = topbar('Fritzis Reise', '#/learn') + `<div class="wrap">${head2('Fritzis Reise', T('story'), 'koffer')}<div class="list">${D.story.map(c => `<a class="t${c.id % 4 + 1}" href="#/story/${c.id}">${scene(c.steps[0].fz || 'hallo', 48)}<span class="grow"><b lang="de">${esc(T('chapter'))} ${c.id}: ${esc(c.t)}</b>${XS(c.t)}<small>${esc(c.lv || 'A1')} · ${esc(XO(c.sub))}</small><small style="display:block;color:var(--honeyD,#b07a1e)">${'★'.repeat(ST.story[c.id] || 0)}${'☆'.repeat(3 - (ST.story[c.id] || 0))}</small></span></a>`).join('')}</div></div>`; return }
  const c = D.story.find(x => x.id == id); if (!c) return go('#/story');
  if (c.lv && c.lv !== 'A1') await needLv(...LVS.slice(0, LVS.indexOf(c.lv) + 1));
  m.innerHTML = topbar(T('chapter') + ' ' + c.id + ': ' + c.t, '#/story') + `<div class="wrap"><div class="banner" style="border-radius:24px;padding:14px;min-height:200px">${forestScene(c.bg, false)}<div class="bt" style="max-width:none"><p lang="de" style="color:var(--ink);font-weight:800">${esc(c.sub)}</p>${XS(c.sub)}</div><div class="who" data-fz>${scene(c.steps[0].fz || 'hallo', 120)}</div></div>${hilfe(c.id > 4 ? D.story2h[CFG.lang === 'id' ? 'id' : 'en'][c.id] : HX('st', c.id, c.h))}<details class="plain"><summary class="btn alt sm">${esc(XO('Wörter zum Text'))}</summary>${glossHTML(c.steps.map(s => s.n || s.t || '').join(' '), c.lv || 'A1', 40)}</details><div data-log dir="ltr" lang="de"></div><div data-nx></div></div>`;
  const log = $('[data-log]', m), nx = $('[data-nx]', m), fz = $('[data-fz]', m); let i = 0, ok = 0, nq = 0, lastFz = '';
  const step = () => {
    if (i >= c.steps.length) { const stars = nq ? Math.max(1, Math.round(ok / nq * 3)) : 3; ST.story[c.id] = Math.max(ST.story[c.id] || 0, stars); addXP(15); later(); checkBadges(); nx.innerHTML = ''; return cele(ok, nq, { xp: 15 + ok * 3, label: '★'.repeat(stars) + '☆'.repeat(3 - stars), again: () => go('#/story/' + c.id), next: () => go(D.story.find(x => x.id === c.id + 1) ? '#/story/' + (c.id + 1) : '#/story') }) }
    const s = c.steps[i++]; if (s.fz && s.fz !== lastFz) { lastFz = s.fz; fz.innerHTML = scene(SCENES[s.fz] ? s.fz : 'hallo', 120) }
    if (s.q) { nq++; const q = { id: 'story' + c.id + '-' + i, kind: 'mc', type: 'lesen', skill: 'lesen', topic: 'story', q: esc(s.q), o: s.o, a: s.a, ans: s.o[s.a], ex: '' }; const b = el('<div class="card"></div>'); log.append(b); nx.innerHTML = ''; renderQ(q, b, { onAnswer: g => { if (g) ok++; record(q, g); nx.innerHTML = `<button class="btn wide">${esc(T('next'))}</button>`; $('button', nx).onclick = step } }); b.scrollIntoView({ block: 'center', behavior: 'smooth' }); return }
    const who = s.s || 'Erzähler', txt = s.n || s.t, ca = c.cast[who] || ['f', 1];
    const line = el(`<div class="card ${s.n ? 'mist' : who === 'Fritzi' ? 'honey' : ''}" style="padding:12px 14px"><small class="muted"><b>${esc(s.n ? '' : who)}</b></small><div class="row" style="align-items:center"><span class="grow" style="font-size:17px">${esc(txt)}</span>${say1(txt, ca[0])}</div></div>`); log.append(line);
    speak([{ text: txt, g: ca[0], who, p: ca[1] }]);
    nx.innerHTML = `<button class="btn wide">${esc(i < c.steps.length ? T('next') : T('done'))}</button>`; $('button', nx).onclick = () => { stopSay(); step() }; line.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }; step()
};
