'use strict';
/* Router, beranda, belajar, materi, Wortschatz, Landeskunde, cerita, perayaan, lencana */
const R = {}, TABS = ['home', 'learn', 'practice', 'arena', 'sim', 'progress'];
const main = () => $('#main');
let leaveFn = null; const onLeave = f => { leaveFn = f };
function router() {
  stopSay(); if (leaveFn) { try { leaveFn() } catch (e) {} leaveFn = null }
  document.body.classList.remove('exam'); $('.pop') && $('.pop').remove(); $('.cele') && $('.cele').remove();
  const h = decodeURIComponent(location.hash.slice(1) || '/'), [path, qs] = h.split('?'), parts = path.split('/').filter(Boolean), name = parts[0] || 'home';
  const fn = R[name] || R.home, m = main(); m.innerHTML = ''; document.body.classList.toggle('sub', !TABS.includes(name) || (name === 'sim' && parts.length > 1));
  $$('#tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.r === name ? 'page' : 'false'));
  scrollTo(0, 0);
  const pre = Promise.all([CFG.lang === 'id' ? 0 : need(D['hilfe-' + CFG.lang] ? 'hilfe-' + CFG.lang : 'hilfe-en').catch(() => {}), CFG.lang === 'de' ? 0 : need('tr').catch(() => {})]);
  pre.then(() => fn(m, parts.slice(1), new URLSearchParams(qs || ''))).catch(err => { console.error(err); m.innerHTML = topbar('…', '#/') + `<div class="wrap"><div class="card rust"><p>${esc(err.message || err)}</p><button class="btn" onclick="location.reload()">↻</button></div></div>` }); return;
}
const go = h => { if (location.hash === h) router(); else location.hash = h };
function topbar(title, back = '#/', right = '') { return `<div class="topbar"><a class="backb" href="${back}" aria-label="${esc(T('back'))}">${ICO.back}</a><b class="grow">${esc(title)}</b>${right}</div>` }
const HC = { 1: '#a9c99a', 2: '#e9c98a', 3: '#a6c5d4', 4: '#e7b296', 5: '#c4b6e0' }, HCD = { 1: '#3a5a3e', 2: '#5a4a2c', 3: '#2f4e57', 4: '#5c3f31', 5: '#4a3f5e' };
const head2 = (t, p, sc = 'hallo', cls = '') => { const k = (cls.match(/hc(\d)/) || [])[1] || ([...String(t)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 5 + 1), dark = document.documentElement.dataset.theme === 'dark'; return `<div class="hd hc${k}">${wave(dark ? HCD[k] : HC[k])}<div class="hdt"><h1>${esc(t)}</h1>${p ? `<p>${esc(p)}</p>` : ''}</div><div class="hdi">${CR[sc] ? critter(sc, 96) : scene(SCENES[sc] ? sc : 'hallo', 92)}</div></div>` };
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
const bar = (v, max, c = '') => `<div class="bar"><i style="width:${Math.min(100, pct(v, max))}%${c ? ';background:' + c : ''}"></i></div>`;
const allLessons = () => [...(D.aus || []), ...(D.a1 || [])];
const lessonById = id => allLessons().find(l => l.id === id);
function trail(L, cur) {
  const RH = 104, xs = [50, 72, 50, 28], H = L.length * RH + 30, pts = L.map((l, i) => [xs[i % 4], 50 + i * RH]);
  let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; d += ` C${x0} ${y0 + RH / 2} ${x1} ${y1 - RH / 2} ${x1} ${y1}` }
  const deco = [critter('schnecke', 34), THINGSVG('pilz'), THINGSVG('eichel'), `<svg width="40" height="48" viewBox="0 0 40 48"><rect x="17" y="30" width="6" height="16" fill="#6a4a30"/><circle cx="20" cy="22" r="16" fill="#7aa36a"/><circle cx="14" cy="18" r="3" fill="#d6463c"/><circle cx="25" cy="26" r="3" fill="#d6463c"/></svg>`];
  return `<div class="trail" style="height:${H}px"><svg class="tr" viewBox="0 0 100 ${H}" preserveAspectRatio="none"><path d="${d}" stroke="#e7d2a8" stroke-width="30" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round"/><path d="${d}" stroke="#f6e8c8" stroke-width="12" stroke-dasharray="1 26" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>
  ${L.map((l, i) => { const [x, y] = pts[i], st = ST.less[l.id] ? 'done' : cur && cur.id === l.id ? 'next' : '', side = x <= 50 ? 'r' : 'l'; return `<a class="tn ${st} ${side}" href="#/lesson/${l.id}" style="left:${x}%;top:${y}px"><span class="st2">${ST.less[l.id] ? '✓' : i + 1}</span><span class="lb"><span lang="de">${esc(l.t)}</span><small>${esc(TRL(l.id, 's', 0, l.sub || ''))}</small></span>${st === 'next' ? `<span class="mf ${side}">${scene('hallo', 58)}</span>` : ''}</a>` }).join('')}
  ${L.map((_, i) => i % 3 === 1 ? `<span class="deco" style="left:${xs[i % 4] > 50 ? 84 : 4}%;top:${50 + i * RH - 24}px">${deco[i % deco.length]}</span>` : '').join('')}</div>` }
const THINGSVG = k => `<svg width="34" height="34" viewBox="0 0 120 120">${THING[k] || ''}</svg>`;
const nextLesson = () => (D.a1 || []).find(l => !ST.less[l.id]) || (D.aus || []).find(l => !ST.less[l.id]);
const critOr = (k, s = 70) => CR[k] ? critter(k, s) : SCENES[k] ? scene(k, s * .8) : critter('igel', s);
const GREET = { morgen: 'Guten Morgen', tag: 'Guten Tag', abend: 'Guten Abend', nacht: 'Guten Abend' };
const TIPS = [['Lern jeden Tag ein bisschen.', 'Belajar sedikit tiap hari lebih kuat daripada banyak sekali seminggu.'], ['Lern Nomen immer mit Artikel.', 'Hafalkan kata benda selalu bersama der/die/das.'], ['Das Verb steht auf Position 2.', 'Dalam kalimat biasa, kata kerja ada di posisi kedua.'], ['Sprich laut mit!', 'Ucapkan keras-keras, bukan hanya dibaca dalam hati.'], ['Fehler sind Eicheln.', 'Kesalahan itu biji: diulang, lalu tumbuh jadi pohon.'], ['Hör zweimal zu.', 'Dengarkan dua kali: pertama untuk inti, kedua untuk detail.'], ['Zahlen: zuerst die Einer!', '21 = einundzwanzig: satuan dulu, baru puluhan.'], ['Nomen schreibt man groß.', 'Semua kata benda ditulis dengan huruf besar.'], ['Sie ist höflich, du ist locker.', 'Sie untuk sopan, du untuk teman.'], ['Mach heute ein Spiel in der Arena!', 'Permainan di Arena juga melatih kosakata.']];
function avaHTML(sz = 52) { return `<span class="ava" style="width:${sz}px;height:${sz}px">${CFG.photo ? `<img src="${CFG.photo}" alt="">` : avatarSVG(CFG.ava || 'fritzi', sz - 6)}</span>` }

/* ---------- Beranda ---------- */
const MISI = { q: 'igel', ok: 'hase', hoer: 'eule', less: 'dachs', game: 'fuchs', wort: 'maus' };
R.home = async m => {
  await need('a1', 'aus', 'story'); const dp = daypart(), nl = nextLesson(), ti = (new Date().getDate() + new Date().getMonth()) % TIPS.length, tip = TIPS[ti];
  const lv = level(), mis = todayMissions(), ch = (D.story || []).find(c => !ST.story[c.id]) || D.story[0], xg = CFG.xpGoal || 50, xt = xpToday();
  const plan = LS.get('plan', null), wk = plan ? Math.min(plan.w, Math.floor((Date.now() - plan.start) / 6048e5) + 1) : 0;
  const planItems = plan ? planWeek(plan, wk) : [];
  m.innerHTML = `<div class="hero ${dp}">${vista(dp, 400, { branchY: 262, fz: pick(['hallo', 'eichel', 'lesen', 'kakao']), fzW: 124, fzX: 318 })}
   <div class="hi"><h1 lang="de">${GREET[dp]}${CFG.name ? ',<br>' + esc(CFG.name) : ''}!<small>${esc(T('dailygoal', xt, xg))}</small></h1><a href="#/profile" aria-label="${esc(T('profile'))}">${avaHTML(56)}</a></div>
   <button class="bubble" data-say="${esc(tip[0])}" lang="de">${esc(tip[0])} ${ICO.vol.replace('<svg ', '<svg width="16" height="16" style="vertical-align:-3px;fill:none;stroke:currentColor;stroke-width:2" ')}${CFG.hilfe ? `<small dir="auto" lang="${CFG.lang}">${esc(T('tip' + ti))}</small>` : ''}</button></div>
  <div class="wrap">
   <div class="board"><div><b>${streak()}</b><small>${esc(T('streak'))}</small></div><div><b>${today()}</b><small>${esc(T('qtoday'))}</small></div><div><b>${lv.l}</b><small>${esc(T('xplevel', '')).trim()}</small></div></div>
   ${nl ? `<a class="cont" href="#/lesson/${nl.id}"><div class="grow"><small>${esc(T('contlearn'))} · ${nl.id.startsWith('aus') ? 'Aussprache' : 'A1'}</small><h3 lang="de">${esc(nl.t)}</h3><span class="btn sm">${esc(T('open'))}</span></div>${SPROUT}</a>` : ''}
   <div class="card"><h3>${esc(T('missions'))}</h3>${mis.map(([k, n, lab]) => { const v = Math.min(n, misVal(k)); return `<div class="mis">${critter(MISI[k] || 'igel', 46)}<div class="grow"><b>${v >= n ? '✓ ' : ''}${esc(T(lab))}</b>${bar(v, n)}</div><span class="n">${v}/${n}</span></div>` }).join('')}
    <div class="mis">${scene('eichel', 40)}<div class="grow"><b>XP</b>${bar(xt, xg, 'var(--honey)')}</div><span class="n">${xt}/${xg}</span></div></div>
   ${ch ? `<a class="storyc" href="#/story/${ch.id}"><div class="grow"><small>${esc(T('story'))} · ${Object.keys(ST.story).length}/${D.story.length} ${esc(T('chapter'))}</small><h3 lang="de">Fritzis Reise: ${esc(ch.t)}</h3><span class="btn sm">${esc(T('open'))}</span></div>${ENVELOPE}</a>` : ''}
   <div class="card"><h3>${esc(T('plantoday'))}</h3>${plan ? `<p class="muted small">${esc(T('weeks', plan.w))} · ${wk}/${plan.w}</p>${planItems.map(i => `<a class="li" href="${i.href}" style="margin:6px 0;box-shadow:none"><span>${i.done ? '✓' : '○'}</span><span class="grow" lang="de">${esc(i.t)}</span></a>`).join('')}` : `<p class="muted">${esc(T('plansub'))}</p>`}<a class="btn alt sm" href="#/plan">${esc(T('plan'))}</a></div>
   <h2>${esc(T('shortcuts'))}</h2>
   <div class="grid2">${[['#/text/hoeren', 'Hören', 'eule', 't3'], ['#/text/lesen', 'Lesen', 'dachs', 't1'], ['#/words', 'Wortschatz', 'hase', 't2'], ['#/quiz?t=wrong', T('mistakes'), 'schnecke', 't4'], ['#/forest', T('forest'), 'reh', 't1'], ['#/pruef', T('pruef'), 'uhr', 't3']].map(([h, t, c, k]) => `<div class="list"><a class="${k}" href="${h}" style="flex-direction:column;text-align:center;gap:4px">${CR[c] ? critter(c, 52) : scene(c, 46)}<b>${esc(t)}</b></a></div>`).join('')}</div>
  </div>`;
};
/* ---------- Belajar ---------- */
R.learn = async m => {
  await need('a1', 'aus', 'wa1', 'ta1', 'story'); const A = D.a1, nl = nextLesson(), nd = A.filter(l => ST.less[l.id]).length, ad = D.aus.filter(l => ST.less[l.id]).length;
  const nw = Object.values(D.wa1).reduce((s, t) => s + t.w.split('\n').length, 0);
  m.innerHTML = `<div class="wrap" style="padding-top:calc(12px + var(--top))">${head2(T('learn'), `A1 · ${nd}/${A.length} ${T('lessons')}`, 'lesen', 'hc1')}
  <div class="chips" role="group"><button class="chip" aria-pressed="true">A1</button></div>
  <h2>${esc(T('sections'))}</h2>
  <div class="list">
   <a class="t3" href="#/aus">${scene('musik', 46)}<span class="grow"><b>Aussprache</b><small>${ad}/${D.aus.length} ${esc(T('lessons'))}</small></span></a>
   <a class="t2" href="#/words">${critter('hase', 46)}<span class="grow"><b>Wortschatz</b><small>${nw} ${esc(T('words'))}</small></span></a>
   <a class="t1" href="#/text/hoeren">${critter('eule', 46)}<span class="grow"><b>Hören</b><small>${D.ta1.hoeren.length} ${esc(T('texts'))}</small></span></a>
   <a class="t4" href="#/text/lesen">${critter('dachs', 46)}<span class="grow"><b>Lesen</b><small>${D.ta1.lesen.length} ${esc(T('texts'))}</small></span></a>
   <a class="t2" href="#/schreiben">${scene('bleistift', 46)}<span class="grow"><b>Schreiben</b><small>${SCHREIB.length} ${esc(T('task'))}</small></span></a>
   <a class="t3" href="#/sprechen">${critter('fuchs', 46)}<span class="grow"><b>Sprechen</b><small>Teil 1–3</small></span></a>
   <a class="t1" href="#/landes">${critter('reh', 46)}<span class="grow"><b>Landeskunde</b><small>D · A · CH</small></span></a>
   <a class="t4" href="#/story">${scene('koffer', 46)}<span class="grow"><b>Fritzis Reise</b><small>${D.story.length} ${esc(T('chapter'))}</small></span></a>
   <a href="#/placement">${scene('lupe', 46)}<span class="grow"><b>${esc(T('placement'))}</b><small>${ST.place ? esc(T('placeres', (lessonById(ST.place) || {}).t || '')) : '15 ' + esc(T('questions'))}</small></span></a>
  </div>
  <h2>${esc(T('path'))} · A1</h2>
  ${trail(A, nl)}</div>`;
};
R.aus = async m => { await need('aus'); m.innerHTML = topbar('Aussprache', '#/learn') + `<div class="wrap">${head2('Aussprache', { id: 'Bunyi, huruf, intonasi', de: 'Laute, Buchstaben, Melodie' }[CFG.lang] || 'Sounds, letters, melody', 'musik')}${trail(D.aus, D.aus.find(l => !ST.less[l.id]))}</div>` };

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
function ktable(k) { const t = KT[k]; return `<div class="scrollx"><table class="ktab" dir="ltr" lang="de"><tr>${t.h.map(h => `<th>${col(h)}</th>`).join('')}</tr>${t.r.map(r => `<tr><th>${esc(r[0])}</th>${r.slice(1).map((c, i) => { if (c === '—') return '<td class="muted">—</td>'; const g = KTC[i + 1]; let noun = KTN[g]; if (k === 'dat' && g === 'p') { c = 'den'; noun = 'Büchern' } if (r[0] === 'Dat. unbest.') noun = ''; const w = (c + ' ' + noun).trim(); const s = r[0] === 'Dat. unbest.' ? `Ich spreche mit ${c} ${{ m: 'Mann', f: 'Frau', n: 'Kind' }[g]}.` : KTS[r[0]] ? KTS[r[0]](w) : `${w[0].toUpperCase() + w.slice(1)}.`; return `<td><button class="${g}" data-kt="${esc(s)}">${esc(c === 'den' && k === 'dat' && g === 'p' ? 'den …n' : c)}</button></td>` }).join('')}</tr>`).join('')}</table></div><p class="small muted" data-ktout dir="ltr" lang="de" style="min-height:22px"></p>` }
function skmap(sk) { const full = sk.map(x => x[0]).join(' '); return `<div class="sk" dir="ltr" lang="de">${sk.map(([w, r]) => `<span class="${r}" data-say="${esc(w)}" role="button" tabindex="0">${esc(w)}<small>${ROLE[r] || ''}</small></span>`).join('')}</div><div class="row">${say(full)}<small class="muted" lang="de">Verbklammer: <b style="color:var(--rust)">Verb</b> … <b style="color:var(--bark)">Satzende</b></small></div>` }
function lessonBody(l) {
  let h = `<section class="part p1"><h2><span class="no">1</span>Erklärung</h2><div dir="ltr" lang="de"><p style="font-size:17px">${col(l.erk)}</p></div>`;
  if (l.sk) h += skmap(l.sk);
  if (l.kt) h += ktable(l.kt);
  if (l.tab) h += `<div class="scrollx"><table dir="ltr" lang="de"><tr>${l.tab[0].map(c => `<th>${esc(c)}</th>`).join('')}</tr>${l.tab.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td><button class="linkish" data-say="${esc((r[0].split('/')[0].trim() + ' ' + c).trim())}">${col(c)}</button></td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;
  if (l.rules) h += `<div class="scrollx"><table dir="ltr" lang="de">${l.rules.map(r => `<tr>${r.map(c => `<td>${col(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  if (l.alpha) h += `<div class="grid3" dir="ltr" lang="de" style="grid-template-columns:repeat(auto-fill,minmax(64px,1fr));margin-top:10px">${Object.entries(LETTER).map(([k, v]) => `<button class="btn alt" data-say="${esc(v)}" style="flex-direction:column;padding:6px;min-height:64px"><b style="font-size:22px">${k}</b><small>${esc(v)}</small></button>`).join('')}</div>`;
  h += hilfe(HX('l', l.id, l.hilfe)) + `</section>`;
  h += `<section class="part p2"><h2><span class="no">2</span>Schritt für Schritt</h2><div dir="ltr" lang="de">${l.steps.map((s, i) => `<div class="step"><i>${i + 1}</i><div>${col(s)}</div></div>`).join('')}</div></section>`;
  h += `<section class="part p3"><h2><span class="no">3</span>Beispiele</h2><div dir="ltr" lang="de">${l.bsp.map(([d, n], i) => `<div class="ex"><span class="de">${col(d)}</span>${say(d)}${n ? `<span class="n" dir="auto" lang="${CFG.lang}">${col(TRL(l.id, 'n', i, n))}</span>` : ''}</div>`).join('')}</div></section>`;
  h += `<section class="part p4"><h2><span class="no">4</span>Typische Fehler</h2><div dir="ltr" lang="de">${l.fehler.map(([a, b, c], i) => `<div class="fx"><s>${col(a)}</s> → <span class="ok">${col(b)}</span><br><small dir="auto" lang="${CFG.lang}">${col(TRL(l.id, 'f', i, c))}</small></div>`).join('')}</div></section>`;
  return h + `<section class="part p5"><h2><span class="no">5</span>Übung</h2><div data-ueb></div></section>`;
}
R.lesson = async (m, [id]) => {
  await need('a1', 'aus', 'wa1', 'ta1'); const l = lessonById(id); if (!l) return go('#/learn'); buildBank();
  const back = id.startsWith('aus') ? '#/aus' : '#/learn';
  m.innerHTML = topbar(l.t, back) + `<div class="wrap"><div class="head2 ${id.startsWith('aus') ? '' : 'moss'}" style="background:var(--mossL)">${critOr(l.c, 70)}<div><h1 lang="de">${esc(l.t)}</h1><p>${esc(TRL(l.id, 's', 0, l.sub || ''))}</p></div></div>${lessonBody(l)}</div>`;
  $$('[data-kt]', m).forEach(b => b.onclick = () => { $$('[data-kt]', m).forEach(x => x.classList.remove('hit')); b.classList.add('hit'); const o = $('[data-ktout]', b.closest('section')); if (o) o.innerHTML = col('**' + esc(b.dataset.kt) + '**'); speak([{ text: b.dataset.kt }]) });
  const qs = (l.ueb || []).map((_, i) => BYID[l.id + '-' + i]).filter(Boolean);
  runSet($('[data-ueb]', m), qs, { mode: 'lesson', onEnd: (ok, n) => { if (!ST.less[l.id]) { ST.less[l.id] = 1; mission('less', 1); addXP(20) } later(); checkBadges(); cele(ok, n, { xp: ok * 3 + (n - ok) + 20, again: () => go('#/lesson/' + id), next: () => { const nl = nextLesson(); go(nl ? '#/lesson/' + nl.id : back) } }) } });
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
  ['l1', 'Erste Lektion', 'lesen', () => Object.keys(ST.less).length >= 1], ['l10', '10 Lektionen', 'bleistift', () => Object.keys(ST.less).length >= 10], ['a1g', 'A1 Grammatik', 'doktorhut', () => (D.a1 || []).length && D.a1.every(l => ST.less[l.id])], ['aus', 'Gute Aussprache', 'musik', () => (D.aus || []).length && D.aus.every(l => ST.less[l.id])],
  ['g1', 'Erstes Spiel', 'konfetti', () => Object.keys(ST.games).length >= 1], ['g8', 'Arena-Profi', 'pokal', () => Object.keys(ST.games).length >= 8],
  ['st1', 'Der Brief', 'brief', () => !!ST.story[1]], ['st4', 'Fritzi in Freiburg', 'karte', () => [1, 2, 3, 4].every(i => ST.story[i])],
  ['sim1', 'Erste Simulation', 'uhr', () => ST.sim.length >= 1], ['simok', 'Bestanden!', 'pokal', () => ST.sim.some(s => s.p >= 60)],
  ['oak10', '10 Fehler gemeistert', 'sprossling', () => (ST.oaks || 0) >= 10], ['lv5', 'Level 5', 'herzen', () => level().l >= 5], ['w100', '100 Wörter', 'karte', () => Object.keys(ST.wseen || {}).length >= 100]
];
const sumStat = () => Object.values(ST.stat).reduce((a, s) => [a[0] + s[0], a[1] + s[1]], [0, 0]);
function checkBadges() { for (const [id, n, , f] of BADGES) { if (!ST.badges[id] && f()) { ST.badges[id] = dkey(); toast(T('newbadge', n)); addXP(10) } } later() }
R.badges = m => { checkBadges(); m.innerHTML = topbar(T('badges'), '#/progress') + `<div class="wrap">${head2(T('badges'), Object.keys(ST.badges).length + ' / ' + BADGES.length, 'medaille')}<div class="grid3">${BADGES.map(([id, n, sc]) => `<div class="card" style="text-align:center;padding:10px;${ST.badges[id] ? '' : 'opacity:.45;filter:grayscale(1)'}">${scene(sc, 70)}<b lang="de" style="display:block;font-size:14px">${esc(n)}</b><small class="muted">${ST.badges[id] || ''}</small></div>`).join('')}</div></div>` };

/* ---------- Wortschatz ---------- */
const TH = { person: 'Person', familie: 'Familie', essen: 'Essen & Trinken', wohnen: 'Wohnen', einkaufen: 'Einkaufen', kleidung: 'Kleidung', koerper: 'Körper & Gesundheit', arbeit: 'Arbeit & Beruf', schule: 'Schule & Lernen', reisen: 'Reisen & Verkehr', stadt: 'In der Stadt', zeit: 'Zeit & Kalender', wetter: 'Wetter & Natur', freizeit: 'Freizeit', aemter: 'Ämter & Post', medien: 'Medien & Kommunikation', umwelt: 'Tiere & Umwelt', alltag: 'Alltag' };
const THC = ['hase', 'igel', 'dachs', 'biber', 'maus', 'fuchs', 'reh', 'murmel', 'eule', 'frosch', 'maulwurf', 'schnecke'];
R.words = async (m, [th]) => {
  await need('wa1'); ST.wseen = ST.wseen || {};
  if (!th) { m.innerHTML = topbar('Wortschatz', '#/learn') + `<div class="wrap">${head2('Wortschatz A1', Object.values(D.wa1).reduce((s, t) => s + t.w.split('\n').length, 0) + ' ' + T('words'), 'lupe')}<div class="list">${Object.keys(D.wa1).map((k, i) => { const ws = D.wa1[k].w.split('\n'), sn = ws.filter(l => ST.wseen[l.split('|')[l[0] === 'n' ? 2 : 1]]).length; return `<a class="t${i % 4 + 1}" href="#/words/${k}">${critter(THC[i % THC.length], 44)}<span class="grow"><b lang="de">${esc(TH[k] || D.wa1[k].t)}</b><small>${sn}/${ws.length}</small>${bar(sn, ws.length)}</span></a>` }).join('')}</div></div>`; return }
  const W = words().filter(x => x.th === th); if (!W.length) return go('#/words');
  m.innerHTML = topbar(TH[th] || th, '#/words') + `<div class="wrap" dir="ltr" lang="de"><p class="small muted"><b class="am">der</b> · <b class="af">die</b> · <b class="an">das</b> · <b class="ap">die (Plural)</b></p>${W.map(x => { const head = x.typ === 'n' ? nounHTML(x) : `<b>${esc(x.w)}</b>`, sub = x.typ === 'n' ? `Plural: ${plHTML(x)}` : x.typ === 'v' ? `er/sie/es <b>${esc(x.er)}</b> · Perfekt: <b>${esc(x.pf)}</b>` : '', key = x.w;
    return `<div class="card" data-w="${esc(key)}" style="padding:12px 14px;${ST.wseen[key] ? 'border-color:var(--moss)' : ''}"><div class="row" style="align-items:center"><span class="grow" style="font-size:19px">${head}</span>${say(x.typ === 'n' ? nounFull(x) : x.w)}</div>${sub ? `<div class="small">${sub}</div>` : ''}<div class="row" style="margin-top:6px;align-items:center"><span class="grow">${esc(x.ex)}</span>${say1(x.ex)}</div>${x.par ? `<div class="small muted">${x.par.startsWith('≠') ? '≠ ' + esc(x.par.slice(1)) : '+ ' + esc(x.par)}</div>` : ''}${hilfe(HX('w', x.w, x.id_))}<button class="btn alt sm" data-ok style="margin-top:6px">${ST.wseen[key] ? '✓ ' : ''}${esc(T('iknow'))}</button></div>` }).join('')}</div>`;
  $$('[data-ok]', m).forEach(b => b.onclick = () => { const c = b.closest('[data-w]'), k = c.dataset.w; if (!ST.wseen[k]) { ST.wseen[k] = 1; mission('wort', 1); addXP(1); later(); checkBadges() } c.style.borderColor = 'var(--moss)'; b.textContent = '✓ ' + T('iknow'); sfx('ok') });
};
/* ---------- Landeskunde ---------- */
R.landes = async m => { await need('ta1'); m.innerHTML = topbar('Landeskunde', '#/learn') + `<div class="wrap">${head2('Landeskunde', 'Deutschland · Österreich · Schweiz', 'karte')}${D.landes.map((x, i) => `<div class="card ${['moss', 'honey', 'mist', 'rust'][i % 4]}"><h3 lang="de">${critOr(x.c, 54)}<span>${esc(x.t)}</span></h3><p dir="ltr" lang="de">${col(x.x)}</p>${say(x.x)}${hilfe(HX('l', x.id, x.h))}</div>`).join('')}</div>` };

/* ---------- Cerita ---------- */
R.story = async (m, [id]) => {
  await need('story'); if (!id) { m.innerHTML = topbar('Fritzis Reise', '#/learn') + `<div class="wrap">${head2('Fritzis Reise', T('story'), 'koffer')}<div class="list">${D.story.map(c => `<a class="t${c.id % 4 + 1}" href="#/story/${c.id}">${scene(c.steps[0].fz || 'hallo', 48)}<span class="grow"><b lang="de">${esc(T('chapter'))} ${c.id}: ${esc(c.t)}</b><small lang="de">${esc(c.sub)}</small><small style="display:block;color:var(--honeyD,#b07a1e)">${'★'.repeat(ST.story[c.id] || 0)}${'☆'.repeat(3 - (ST.story[c.id] || 0))}</small></span></a>`).join('')}</div><p class="muted small">${esc(T('chapter'))} 5–10: A2/B1.</p></div>`; return }
  const c = D.story.find(x => x.id == id); if (!c) return go('#/story');
  m.innerHTML = topbar(T('chapter') + ' ' + c.id + ': ' + c.t, '#/story') + `<div class="wrap"><div class="banner" style="border-radius:24px;padding:14px;min-height:200px">${forestScene(c.bg, false)}<div class="bt" style="max-width:none"><p lang="de" style="color:var(--ink);font-weight:800">${esc(c.sub)}</p></div><div class="who" data-fz>${scene(c.steps[0].fz || 'hallo', 120)}</div></div>${hilfe(HX('st', c.id, c.h))}<div data-log dir="ltr" lang="de"></div><div data-nx></div></div>`;
  const log = $('[data-log]', m), nx = $('[data-nx]', m), fz = $('[data-fz]', m); let i = 0, ok = 0, nq = 0, lastFz = '';
  const step = () => {
    if (i >= c.steps.length) { const stars = nq ? Math.max(1, Math.round(ok / nq * 3)) : 3; ST.story[c.id] = Math.max(ST.story[c.id] || 0, stars); addXP(15); later(); checkBadges(); nx.innerHTML = ''; return cele(ok, nq, { xp: 15 + ok * 3, label: '★'.repeat(stars) + '☆'.repeat(3 - stars), again: () => go('#/story/' + c.id), next: () => go(D.story.find(x => x.id === c.id + 1) ? '#/story/' + (c.id + 1) : '#/story') }) }
    const s = c.steps[i++]; if (s.fz && s.fz !== lastFz) { lastFz = s.fz; fz.innerHTML = scene(SCENES[s.fz] ? s.fz : 'hallo', 120) }
    if (s.q) { nq++; const q = { id: 'story' + c.id + '-' + i, kind: 'mc', type: 'lesen', skill: 'lesen', topic: 'story', q: esc(s.q), o: s.o, a: s.a, ans: s.o[s.a], ex: esc(s.ex || '') }; const b = el('<div class="card"></div>'); log.append(b); nx.innerHTML = ''; renderQ(q, b, { onAnswer: g => { if (g) ok++; record(q, g); nx.innerHTML = `<button class="btn wide">${esc(T('next'))}</button>`; $('button', nx).onclick = step } }); b.scrollIntoView({ block: 'center', behavior: 'smooth' }); return }
    const who = s.s || 'Erzähler', txt = s.n || s.t, ca = c.cast[who] || ['f', 1];
    const line = el(`<div class="card ${s.n ? 'mist' : who === 'Fritzi' ? 'honey' : ''}" style="padding:12px 14px"><small class="muted"><b>${esc(s.n ? '' : who)}</b></small><div class="row" style="align-items:center"><span class="grow" style="font-size:17px">${esc(txt)}</span>${say1(txt, ca[0])}</div></div>`); log.append(line);
    speak([{ text: txt, g: ca[0], who, p: ca[1] }]);
    nx.innerHTML = `<button class="btn wide">${esc(i < c.steps.length ? T('next') : T('done'))}</button>`; $('button', nx).onclick = () => { stopSay(); step() }; line.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }; step()
};
