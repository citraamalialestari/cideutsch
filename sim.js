'use strict';
/* Simulasi A1 (struktur Goethe-Zertifikat A1: Start Deutsch 1). Soal orisinal, bukan soal resmi. */
const SIMSEC = [['Hören', 20 * 60], ['Lesen', 25 * 60], ['Schreiben', 20 * 60], ['Sprechen', 15 * 60]];
const EXI = {
  de: [['Teil', 'Zeit', 'Aufgaben'], ['ca. 20 Min.', 'ca. 25 Min.', 'ca. 20 Min.', 'ca. 15 Min. (Gruppe)'], 'Formular + Nachricht', 'Goethe: max. 100 Punkte, bestanden ab 60. telc Deutsch A1 = Start Deutsch 1 (gemeinsam mit telc entwickelt; telc zählt 60 Punkte, bestanden ab 36). ÖSD Zertifikat A1: schriftliches Modul (Lesen, Hören, Schreiben) und mündliches Modul (Einzelprüfung, ca. 10 Min.); Module einzeln möglich.'],
  id: [['Bagian', 'Waktu', 'Tugas'], ['± 20 menit', '± 25 menit', '± 20 menit', '± 15 menit (kelompok)'], 'Formulir + pesan', 'Goethe: maksimal 100 poin, lulus mulai 60. telc Deutsch A1 = Start Deutsch 1 (dikembangkan bersama telc; telc memakai 60 poin, lulus mulai 36). ÖSD Zertifikat A1: modul tertulis (Lesen, Hören, Schreiben) dan modul lisan (sendiri, ± 10 menit); modul bisa diambil terpisah.'],
  en: [['Part', 'Time', 'Tasks'], ['about 20 min', 'about 25 min', 'about 20 min', 'about 15 min (group)'], 'Form + message', 'Goethe: max. 100 points, pass from 60. telc Deutsch A1 = Start Deutsch 1 (developed together with telc; telc uses 60 points, pass from 36). ÖSD Zertifikat A1: a written module (Lesen, Hören, Schreiben) and an oral module (individual, about 10 min); modules can be taken separately.']
};
function examInfo() { const x = EXI[CFG.lang] || EXI.en; return `<div class="scrollx"><table><tr>${x[0].map(h => `<th>${h}</th>`).join('')}</tr>${['Hören', 'Lesen', 'Schreiben', 'Sprechen'].map((n, i) => `<tr><td><span lang="de">${n}</span>${XS(n)}</td><td>${x[1][i]}</td><td>${i === 2 ? x[2] : 'Teil 1–3'}</td></tr>`).join('')}</table></div><p class="small">${x[3]}</p>` }
const PLAYS = { H1: 2, H2: 1, H3: 2 };
const simState = () => LS.get('simrun', null), simSave = s => LS.set('simrun', s);
R.sim = async (m, [id]) => {
  if (id) { if (/^(a2|b1)/.test(id)) return sim2Run(m, id); await need('sima1'); return simRun(m, id) }
  const lv = CFG.lv; await need(lv === 'A1' ? 'sima1' : lv === 'A2' ? 'sima2' : 'simb1'); const run = simState();
  m.innerHTML = `<div class="wrap" style="padding-top:calc(12px + var(--top))">${head2(T('simtitle'), EXB[lv].n, 'uhr', 'hc3')}${lvChips()}
  ${lv !== 'A1' ? sim2List(lv) : `${run ? `<a class="card honey lift" href="#/sim/${run.id}" style="display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit">${scene('uhr', 56)}<div class="grow"><b>${esc(T('resume'))}</b><br><small lang="de">${esc((D.sima1.find(p => p.id === run.id) || {}).t || '')} · ${SIMSEC[run.sec][0]}</small></div></a>` : ''}
  <div class="list">${D.sima1.map((p, i) => { const h = ST.sim.filter(s => s.id === p.id); return `<a class="t${i % 4 + 1}" href="#/sim/${p.id}">${critter(['eule', 'dachs', 'fuchs'][i], 48)}<span class="grow"><b lang="de">A1 · ${esc(p.t)}</b><small lang="de">Hören · Lesen · Schreiben · Sprechen</small>${h.length ? `<small>${esc(T('best'))}: ${Math.max(...h.map(s => s.p))}/100</small>` : ''}</span></a>` }).join('')}</div>`}
  <div class="card mist"><h3>${esc(T('examinfo'))}</h3>${examBox(lv)}</div>
  <a class="btn alt wide" href="#/pruef">${esc(T('pruef'))}</a></div>`;
};
function simRun(m, id) {
  const P = D.sima1.find(p => p.id === id); if (!P) return go('#/sim');
  let S = simState(); if (!S || S.id !== id) { S = { id, sec: 0, ans: {}, plays: {}, t: SIMSEC.map(s => s[1]), w2: '', sp: {}, st: Date.now() }; simSave(S) }
  document.body.classList.add('exam'); let iv;
  const save = () => simSave(S);
  const draw = () => {
    clearInterval(iv); stopSay(); const [nm] = SIMSEC[S.sec];
    m.innerHTML = topbar(`${P.t} · ${nm}`, '#/sim', `<span class="timer" data-tm>${mmss(S.t[S.sec])}</span>`) + `<div class="wrap" dir="ltr" lang="de"><div class="qh"><span>${S.sec + 1} / 4 · ${nm}</span><span></span></div><div class="qbar"><i style="width:${pct(S.sec, 4)}%"></i></div><div data-sec></div><button class="btn wide" data-nx style="margin:16px 0">${S.sec < 3 ? esc(T('next')) + ' →' : esc(T('done'))}</button></div>`;
    const box = $('[data-sec]', m); SECR[S.sec](box, P, S, save);
    iv = setInterval(() => { S.t[S.sec] = Math.max(0, S.t[S.sec] - 1); const e = $('[data-tm]', m); if (e) e.textContent = mmss(S.t[S.sec]); if (S.t[S.sec] % 5 === 0) save(); if (S.t[S.sec] === 0) { clearInterval(iv); toast('⏰'); next() } }, 1000);
    $('[data-nx]', m).onclick = next;
  };
  const next = () => { save(); if (S.sec < 3) { S.sec++; save(); draw(); scrollTo(0, 0) } else finish() };
  const finish = () => { clearInterval(iv); stopSay(); const r = simScore(P, S); ST.sim.push({ id, n: P.t, d: dkey(), p: r.total, s: r.sec }); LS.del('simrun'); addXP(40); later(); checkBadges(); document.body.classList.remove('exam'); simResult(m, P, S, r) };
  onLeave(() => { clearInterval(iv); save() }); draw();
}
const radio = (name, opts, val, perm) => `<div class="opts">${(perm || opts.map((_, i) => i)).map(i => [opts[i], i]).map(([o, i]) => `<label class="opt ${String(val) === String(i) ? 'on' : ''}"><input type="radio" name="${name}" value="${i}" ${String(val) === String(i) ? 'checked' : ''} style="width:auto;min-height:0;margin-inline-end:8px">${esc(o)}</label>`).join('')}</div>`;
function bindRadios(box, S, save) { $$('input[type=radio]', box).forEach(r => r.onchange = () => { S.ans[r.name] = +r.value; save(); $$(`input[name="${r.name}"]`, box).forEach(x => x.closest('.opt').classList.toggle('on', x.checked)) }) }
const SECR = [
  (box, P, S, save) => { /* Hören */
    S.ord = S.ord || {}; const item = (tk, it, i, isRF) => { const key = tk + '-' + i, left = PLAYS[tk] - (S.plays[key] || 0); return `<div class="card"><div class="row" style="align-items:center"><b class="grow">${i + 1}. ${esc(isRF ? it[1] : it[1])}</b><button class="btn sm" data-pl="${key}" ${left <= 0 ? 'disabled' : ''}>${ICO.vol} ${left}×</button></div>${isRF ? radio(key, ['Richtig', 'Falsch'], S.ans[key]) : radio(key, it[2], S.ans[key], S.ord[key] || (S.ord[key] = shuffle(it[2].map((_, j) => j))))}</div>` };
    box.innerHTML = `<h2>Teil 1</h2><p class="small"><b>Sie hören sechs kurze Gespräche. Sie hören jeden Text zweimal. Kreuzen Sie an.</b>${XS('Sie hören sechs kurze Gespräche. Sie hören jeden Text zweimal. Kreuzen Sie an.')}</p>${P.H1.map((it, i) => item('H1', it, i)).join('')}
     <h2>Teil 2</h2><p class="small"><b>Sie hören vier Durchsagen. Sie hören jeden Text einmal. Richtig oder falsch?</b>${XS('Sie hören vier Durchsagen. Sie hören jeden Text einmal. Richtig oder falsch?')}</p>${P.H2.map((it, i) => item('H2', it, i, 1)).join('')}
     <h2>Teil 3</h2><p class="small"><b>Sie hören fünf Nachrichten. Sie hören jeden Text zweimal.</b>${XS('Sie hören fünf Nachrichten. Sie hören jeden Text zweimal.')}</p>${P.H3.map((it, i) => item('H3', it, i)).join('')}`;
    save(); bindRadios(box, S, save);
    $$('[data-pl]', box).forEach(b => b.onclick = async () => { const key = b.dataset.pl, [tk, i] = key.split('-'), it = P[tk][+i]; if ((S.plays[key] || 0) >= PLAYS[tk]) return; S.plays[key] = (S.plays[key] || 0) + 1; save(); const left = PLAYS[tk] - S.plays[key]; b.innerHTML = `${ICO.vol} ${left}×`; $$('[data-pl]', box).forEach(x => x.disabled = true); await speak(script(it[0], P.cast)); $$('[data-pl]', box).forEach(x => { const k = x.dataset.pl, t = k.split('-')[0]; x.disabled = (S.plays[k] || 0) >= PLAYS[t] }) });
  },
  (box, P, S, save) => { /* Lesen */
    let h = `<h2>Teil 1</h2><p class="small"><b>Lesen Sie die Texte. Richtig oder falsch?</b>${XS('Lesen Sie die Texte. Richtig oder falsch?')}</p>`; let n = 0;
    P.L1.forEach((t, j) => { h += `<div class="text">${esc(t.x)}</div>`; t.st.forEach((st, i) => { const key = `L1-${j}-${i}`; h += `<div class="card"><b>${++n}. ${esc(st[0])}</b>${radio(key, ['Richtig', 'Falsch'], S.ans[key])}</div>` }) });
    h += `<h2>Teil 2</h2><p class="small"><b>Wo finden Sie Informationen? Wählen Sie a oder b.</b>${XS('Wo finden Sie Informationen? Wählen Sie a oder b.')}</p>` + P.L2.map((it, i) => { const key = 'L2-' + i; return `<div class="card"><b>${i + 6}. ${esc(it[0])}</b>${radio(key, ['a) ' + it[1], 'b) ' + it[2]], S.ans[key])}</div>` }).join('');
    h += `<h2>Teil 3</h2><p class="small"><b>Lesen Sie die Schilder. Richtig oder falsch?</b>${XS('Lesen Sie die Schilder. Richtig oder falsch?')}</p>` + P.L3.map((it, i) => { const key = 'L3-' + i; return `<div class="card"><div class="text" style="text-align:center;font-weight:900;border-inline-start:0;border:3px solid var(--bark)">${esc(it[0])}</div><b>${i + 11}. ${esc(it[1])}</b>${radio(key, ['Richtig', 'Falsch'], S.ans[key])}</div>` }).join('');
    box.innerHTML = h; bindRadios(box, S, save);
  },
  (box, P, S, save) => { /* Schreiben */
    S.f = S.f || {};
    box.innerHTML = `<h2>Teil 1</h2><p class="small"><b>Lesen Sie den Text und füllen Sie das Formular aus.</b>${XS('Lesen Sie den Text und füllen Sie das Formular aus.')}</p><div class="text">${esc(P.S1.x)}</div><div class="card">${P.S1.f.map(([l], i) => `<label style="display:block;margin:8px 0"><b>${esc(l)}</b><div class="typer"><input class="ty" data-f="${i}" value="${esc(S.f[i] || '')}" autocomplete="off" autocorrect="off" spellcheck="false" style="width:100%"></div></label>`).join('')}${umlBar()}</div>
     <h2>Teil 2</h2><div class="card honey"><b>${esc(P.S2.task)}</b><ul>${P.S2.pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul><small>ca. 30 Wörter · Anrede und Gruß nicht vergessen.</small>${XS('ca. 30 Wörter · Anrede und Gruß nicht vergessen.')}</div><div class="typer">${umlBar()}<textarea class="ty" rows="8" data-w2 spellcheck="false">${esc(S.w2)}</textarea></div><p class="small muted" data-wc></p>`;
    $$('[data-f]', box).forEach(i => i.oninput = () => { S.f[i.dataset.f] = i.value; save() }); const ta = $('[data-w2]', box), wc = () => $('[data-wc]', box).textContent = T('wfrom', wcount(ta.value), '30'); wc(); ta.oninput = () => { S.w2 = ta.value; wc(); save() };
  },
  (box, P, S, save) => { /* Sprechen */
    const r = (k, max) => `<div class="row" style="align-items:center;margin-top:8px"><small class="grow">${esc(T('selfrate'))}</small>${Array.from({ length: max + 1 }, (_, i) => `<button class="chip" data-sr="${k}" data-v="${i}" aria-pressed="${S.sp[k] === i}">${i}</button>`).join('')}</div>`;
    box.innerHTML = `<p class="small muted" dir="auto" lang="${CFG.lang}">${esc(T('simself'))}</p>
     <h2>Teil 1</h2><div class="card"><b>Stellen Sie sich vor.</b>${XS('Stellen Sie sich vor.')}<div class="chips" style="flex-wrap:wrap">${['Name?', 'Alter?', 'Land?', 'Wohnort?', 'Sprachen?', 'Beruf?', 'Hobby?'].map(x => `<span class="chip">${x}</span>`).join('')}</div><p class="small">+ Buchstabieren · Telefonnummer</p><div data-rc="1"></div>${r('t1', 3)}</div>
     <h2>Teil 2</h2><div class="card"><b>Thema: ${esc(P.P.t2.theme)}</b><p class="small">Fragen Sie und antworten Sie. Wörter:${XS('Fragen Sie und antworten Sie. Wörter:')}</p><div class="chips" style="flex-wrap:wrap">${P.P.t2.words.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div><div data-rc="2"></div>${r('t2', 6)}</div>
     <h2>Teil 3</h2><div class="card"><b>Bitten formulieren:</b>${XS('Bitten formulieren:')}<div class="chips" style="flex-wrap:wrap">${P.P.t3.map(x => `<span class="chip">${esc(x[0])}</span>`).join('')}</div><div data-rc="3"></div>${r('t3', 6)}</div>`;
    const lv0 = leaveFn; let stops = []; $$('[data-rc]', box).forEach(b => stops.push(recorder(b, { secs: 120 }))); onLeave(() => { stops.forEach(f => f()); lv0 && lv0() });
    $$('[data-sr]', box).forEach(b => b.onclick = () => { S.sp[b.dataset.sr] = +b.dataset.v; save(); $$(`[data-sr="${b.dataset.sr}"]`, box).forEach(x => x.setAttribute('aria-pressed', x === b)) });
  }
];
function simScore(P, S) {
  const det = []; let h = 0, l = 0;
  ['H1', 'H3'].forEach(tk => P[tk].forEach((it, i) => { const ok = S.ans[tk + '-' + i] === it[3]; if (ok) h++; det.push({ s: 'Hören ' + tk.replace('H', 'Teil '), q: it[1], a: it[2][it[3]], ok, ev: it[4], src: it[0] }) }));
  P.H2.forEach((it, i) => { const ok = S.ans['H2-' + i] === (it[2] ? 0 : 1); if (ok) h++; det.push({ s: 'Hören Teil 2', q: it[1], a: it[2] ? 'Richtig' : 'Falsch', ok, ev: it[3], src: it[0] }) });
  P.L1.forEach((t, j) => t.st.forEach((st, i) => { const ok = S.ans[`L1-${j}-${i}`] === (st[1] ? 0 : 1); if (ok) l++; det.push({ s: 'Lesen Teil 1', q: st[0], a: st[1] ? 'Richtig' : 'Falsch', ok, ev: st[2], src: t.x }) }));
  P.L2.forEach((it, i) => { const ok = S.ans['L2-' + i] === it[3]; if (ok) l++; det.push({ s: 'Lesen Teil 2', q: it[0], a: (it[3] ? 'b) ' : 'a) ') + it[1 + it[3]], ok }) });
  P.L3.forEach((it, i) => { const ok = S.ans['L3-' + i] === (it[2] ? 0 : 1); if (ok) l++; det.push({ s: 'Lesen Teil 3', q: it[1], a: it[2] ? 'Richtig' : 'Falsch', ok, ev: it[3], src: it[0] }) });
  let f = 0; P.S1.f.forEach(([lab, acc], i) => { const r = checkTyped(S.f && S.f[i] || '', acc); if (r.ok) f++; det.push({ s: 'Schreiben Teil 1', q: lab, a: acc[0], ok: r.ok }) });
  const w = writeChecks(S.w2 || '', { f: /Frau|Herr|Lehrerin/.test(P.S2.task) ? 1 : 0, pts: P.S2.pts.map(p => [p, []]) }), wc = wcount(S.w2 || ''), w2 = Math.min(10, (wc >= 20 ? 4 : wc >= 10 ? 2 : 0) + (w[1][0] ? 2 : 0) + (w[2][0] ? 2 : 0) + (w[w.length - 1][0] && wc ? 2 : 0));
  const sp = (S.sp.t1 || 0) + (S.sp.t2 || 0) + (S.sp.t3 || 0);
  const sec = { 'Hören': Math.round(h / 15 * 25), 'Lesen': Math.round(l / 15 * 25), 'Schreiben': Math.round((f + w2) / 15 * 25), 'Sprechen': Math.round(sp / 15 * 25) };
  ST.stat.hoeren = ST.stat.hoeren || [0, 0]; ST.stat.hoeren[0] += h; ST.stat.hoeren[1] += 15; ST.stat.lesen = ST.stat.lesen || [0, 0]; ST.stat.lesen[0] += l; ST.stat.lesen[1] += 15;
  return { sec, total: Object.values(sec).reduce((a, b) => a + b, 0), det, raw: { h, l, f, w2, sp } }
}
function simResult(m, P, S, r) {
  const pass = r.total >= 60;
  m.innerHTML = topbar(P.t, '#/sim') + `<div class="wrap" dir="ltr"><div class="head2" style="background:var(${pass ? '--mossL' : '--honeyL'})">${scene(pass ? 'pokal' : 'sprossling', 80)}<div><h1>${r.total}/100</h1><p>${esc(T('estimate'))} · ${esc(pass ? T('likely') : T('notyet'))}</p></div></div>
   <div class="card">${Object.entries(r.sec).map(([k, v]) => `<div style="margin:8px 0"><div class="row" style="justify-content:space-between"><span lang="de">${k}</span><b>${v}/25</b></div>${bar(v, 25, v >= 15 ? '' : 'var(--rust)')}</div>`).join('')}<p class="small muted" dir="auto" lang="${CFG.lang}">${esc(T('simnote'))} ${esc(T('notofficial'))}</p></div>
   ${S.w2 && S.w2.trim() ? `<button class="btn honey wide" data-cp>${esc(T('copyprompt'))}</button>` : ''}
   <h2>${esc(T('torepeat'))}</h2><div lang="de">${r.det.filter(d => !d.ok).map(d => `<div class="card" style="padding:12px"><small class="muted">${esc(d.s)}</small><div><b>${esc(d.q)}</b></div><div class="small">✓ ${esc(T('answer'))}: <b>${esc(d.a)}</b>${X(d.a) ? ' (' + esc(X(d.a)) + ')' : ''}</div>${d.ev ? `<div class="text small" style="margin-top:6px">${d.src ? esc(d.src).replace(esc(d.ev), '<mark>' + esc(d.ev) + '</mark>') : '<mark>' + esc(d.ev) + '</mark>'}</div>` : ''}</div>`).join('') || `<p>✓</p>`}</div>
   <div class="row"><a class="btn alt" href="#/sim">${esc(T('sim'))}</a><a class="btn" href="#/pruef">${esc(T('pruef'))}</a></div></div>`;
  const cp = $('[data-cp]', m); if (cp) cp.onclick = () => copyText(corrPrompt(S.w2, { task: P.S2.task, pts: P.S2.pts.map(p => [p]) }));
  sfx(pass ? 'win' : 'tap');
}
