'use strict';
/* Arena: 14 permainan, masing-masing dengan teman hewan sendiri */
const GAMES = [
  ['blitz', 'Der-Die-Das-Blitz', 'igel'], ['satz', 'Satzbau', 'biber'], ['diktat', 'Diktat', 'eule'], ['fehler', 'Fehlerjagd', 'fuchs'], ['paare', 'Wortpaare', 'hase'], ['karten', 'Karteikarten', 'dachs'], ['zahlen', 'Zahlen-Ohr', 'frosch'], ['buchst', 'Buchstabieren', 'schnecke'],
  ['aux', 'Haben oder Sein', 'reh'], ['faelle', 'Fälle-Tunnel', 'maulwurf'], ['prep', 'Präpositionen', 'maus'], ['neben', 'Satz-Puzzle', 'murmel'], ['raten', 'Wörter raten', 'baer'], ['sprint', 'Wort-Sprint', 'waschb']
];
R.arena = async m => {
  m.innerHTML = `<div class="wrap" style="padding-top:calc(12px + var(--top))">${head2(T('arena'), GAMES.length + ' ' + T('games') + ' · ' + CFG.lv, 'stirnband', 'hc4')}${lvChips()}<div class="grid2">${GAMES.map(([k, n, c], i) => `<a class="card ${['moss', 'honey', 'mist', 'rust'][i % 4]} lift" href="#/game/${k}" style="text-align:center;text-decoration:none;color:inherit;padding:12px">${critter(c, 76)}<b lang="de" style="display:block">${esc(n)}</b><small class="muted">${esc(T('gs_' + k))}</small>${ST.games[k] != null ? `<br><small>${esc(T('best'))}: <b>${ST.games[k]}</b></small>` : ''}</a>`).join('')}</div></div>`;
};
function gameEnd(k, score, ok, n, xp) { ST.games[k] = Math.max(ST.games[k] || 0, score); mission('game', 1); addXP(xp); later(); checkBadges(); cele(ok, n, { xp, again: () => router(), next: () => go('#/arena') }) }
const FJ = [
  [['Ich', 'habe', 'ein', 'Hund'], 2, 'einen', 'Akkusativ maskulin: einen Hund.'], [['Er', 'kommt', 'aus', 'die', 'Türkei'], 3, 'der', 'aus + Dativ: aus der Türkei.'], [['Morgen', 'ich', 'fahre', 'nach', 'Berlin'], [1, 2], 'Morgen fahre ich', 'Verb auf Position 2.'],
  [['Wir', 'wohnt', 'in', 'Wien'], 1, 'wohnen', 'wir wohnen.'], [['Das', 'ist', 'mein', 'Schwester'], 2, 'meine', 'die Schwester → meine.'], [['Ich', 'kann', 'gut', 'schwimmt'], 3, 'schwimmen', 'Modalverb + Infinitiv am Ende.'],
  [['Sie', 'hat', 'nach', 'Hause', 'gegangen'], 1, 'ist', 'gehen → ist gegangen.'], [['Ich', 'trinke', 'gern', 'kaffee'], 3, 'Kaffee', 'Nomen groß.'], [['Du', 'sprichst', 'sehr', 'gut', 'deutsch'], 4, 'Deutsch', 'Sprachen als Nomen: groß.'],
  [['Ich', 'wohne', 'in', 'ein', 'Haus'], 3, 'einem', 'in + Dativ (wo?): in einem Haus.'], [['Wann', 'du', 'kommst', 'nach', 'Hause?'], [1, 2], 'Wann kommst du', 'W-Frage: Wann kommst du …?'], 
  [['Ich', 'habe', 'keine', 'Bruder'], 2, 'keinen', 'der Bruder → Akk.: keinen Bruder.'],
  [['Hast', 'du', 'einen', 'Auto?'], 2, 'ein', 'das Auto → ein Auto.'], [['Ich', 'stehe', 'um', 'sieben', 'Uhr', 'auf', 'stehen'], 6, '—', 'Trennbar: Ich stehe … auf. Kein zweites Verb.'], [['Wir', 'fahren', 'mit', 'den', 'Bus'], 3, 'dem', 'mit + Dativ: mit dem Bus.'],
  [['Der', 'Kinder', 'spielen', 'im', 'Park'], 0, 'Die', 'Plural: die Kinder.'], [['Können', 'Sie', 'mir', 'helfen', 'bitte', 'mich?'], 5, '—', 'mir oder mich, nicht beide: Können Sie mir bitte helfen?'],
  [['Gestern', 'ich', 'habe', 'Pizza', 'gegessen'], [1, 2], 'Gestern habe ich', 'Position 2: Gestern habe ich …'], [['Meine', 'Vater', 'arbeitet', 'viel'], 0, 'Mein', 'der Vater → mein.']
];
R.game = async (m, [k]) => {
  const g = GAMES.find(x => x[0] === k); if (!g) return go('#/arena'); await needLv(CFG.lv); buildBank();
  m.innerHTML = topbar(g[1], '#/arena') + `<div class="wrap"><div class="head2" style="background:var(--mistL)">${critter(g[2], 70)}<div><h1 lang="de">${esc(g[1])}</h1><p>${esc(T('gs_' + k))}${ST.games[k] != null ? ' · ' + esc(T('best')) + ': ' + ST.games[k] : ''}</p></div></div><div data-g></div></div>`;
  const box = $('[data-g]', m); GAME[k](box, k);
};
const GAME = {
  blitz(box, k) {
    const N = shuffle(words().filter(x => x.typ === 'n' && x.art !== 'pl').filter((x, i, a) => a.findIndex(z => z.w === x.w) === i)); let i = 0, sc = 0, n = 0, left = 60, run = false, iv;
    box.innerHTML = `<div class="card" style="text-align:center"><div class="row" style="justify-content:space-between"><span class="timer" data-t>01:00</span><b data-s>0</b></div><div class="big" data-w dir="ltr" lang="de" style="font-size:34px;margin:22px 0;min-height:48px">…</div><div class="artbtn" dir="ltr">${['der', 'die', 'das'].map(a => `<button class="${ART[a]}" data-a="${a}">${a}</button>`).join('')}</div><div data-fb class="small" style="min-height:24px;margin-top:10px" dir="ltr" lang="de"></div><button class="btn wide" data-go style="margin-top:8px">${esc(T('start'))}</button></div>`;
    const W = $('[data-w]', box), fb = $('[data-fb]', box);
    const show = () => { W.textContent = N[i % N.length].w };
    $('[data-go]', box).onclick = e => { e.target.remove(); run = true; show(); iv = setInterval(() => { left--; $('[data-t]', box).textContent = mmss(left); if (left <= 0) { clearInterval(iv); run = false; gameEnd(k, sc, sc, n, sc * 2 + 5) } }, 1000); onLeave(() => clearInterval(iv)) };
    $$('[data-a]', box).forEach(b => b.onclick = () => { if (!run) return; const x = N[i % N.length]; n++; const ok = b.dataset.a === x.art; if (ok) { sc++; sfx('ok') } else sfx('no'); fb.innerHTML = `${ok ? '✓' : '✗'} <b class="a${ART[x.art]}">${esc(x.art + ' ' + x.w)}</b>`; record({ id: 'ar:' + x.w, skill: 'wortschatz', topic: x.th, q: '___ ' + x.w, ans: x.art + ' ' + x.w }, ok, b.dataset.a); $('[data-s]', box).textContent = sc; i++; show() });
  },
  satz(box, k) { const qs = chooseQs('satz', CFG.lv, 8); runSet(box, qs, { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 3 + 5) }) },
  diktat(box, k) { const qs = chooseQs('diktat', CFG.lv, 6); runSet(box, qs, { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 4 + 5) }) },
  fehler(box, k) {
    const L = shuffle(fjList(CFG.lv)).slice(0, 8); let i = 0, ok = 0;
    const show = () => { if (i >= L.length) return gameEnd(k, ok, ok, L.length, ok * 3 + 5); const { w, bad: bads, fix, id } = L[i], why = L[i].why[LX()]; box.innerHTML = `<div class="qh"><span>${i + 1} / ${L.length}</span><span>✓ ${ok}</span></div><div class="qbar"><i style="width:${pct(i, L.length)}%"></i></div><div class="card"><p class="muted small">${esc(T('fjtap'))}</p><div class="tiles" dir="ltr" lang="de" style="border-style:solid">${w.map((x, j) => `<button class="tile" data-j="${j}">${esc(x)}</button>`).join('')}</div><div data-fb></div><div data-nx style="margin-top:10px"></div></div>`;
      let done = false; $$('[data-j]', box).forEach(b => b.onclick = () => { if (done) return; done = true; const good = bads.includes(+b.dataset.j); if (good) ok++; sfx(good ? 'ok' : 'no'); bads.forEach(x => { $$('[data-j]', box)[x].style.borderColor = 'var(--bad)'; $$('[data-j]', box)[x].style.background = 'var(--badL)' }); if (!good) b.style.opacity = '.5';
        const right = fix === '—' ? '' : `→ <b>${esc(fix)}</b>. `; $('[data-fb]', box).innerHTML = `<div class="fb ${good ? 'good' : 'bad'}" dir="auto"><b>${esc(T(good ? 'correct' : 'wrong'))}</b> „${esc(bads.map(x => w[x]).join(' '))}“ ${right}${esc(why)}</div>`; record({ id: fix === '—' ? '' : id, gen: fix === '—', skill: 'grammatik', topic: 'satzbau', q: w.join(' '), ans: fix + ' — ' + why }, good, b.textContent);
        $('[data-nx]', box).innerHTML = `<button class="btn wide">${esc(T('next'))}</button>`; $('[data-nx] button', box).onclick = () => { i++; show() } }) }; show()
  },
  paare(box, k) {
    const ws = words(), ant = shuffle(ws.filter(x => x.typ === 'a' && x.par.startsWith('≠') && ws.some(z => z.w === x.par.slice(1)))).filter((x, i, a) => a.findIndex(z => z.w === x.par.slice(1)) < 0 || a.findIndex(z => z.w === x.par.slice(1)) > i).slice(0, 3).map(x => [x.w, x.par.slice(1), '≠']);
    const pl = shuffle(ws.filter(x => x.typ === 'n' && x.pl && x.pl !== '—' && x.pl !== x.w && x.art !== 'pl')).slice(0, 6 - ant.length).map(x => [x.art + ' ' + x.w, 'die ' + x.pl, 'Pl.']);
    const pairs = [...ant, ...pl]; let cards = shuffle(pairs.flatMap((p, i) => [[p[0], i], [p[1], i]])), open = [], found = 0, tries = 0, lock = false;
    box.innerHTML = `<p class="muted small">${esc(T('paareh'))}</p><div class="grid3" dir="ltr" lang="de">${cards.map((c, j) => `<button class="btn alt" data-c="${j}" style="min-height:76px;font-size:15px;padding:6px;word-break:break-word;position:relative"><span style="visibility:hidden">${esc(c[0])}</span><i class="q-mark" aria-hidden="true" style="position:absolute;font-style:normal;font-size:26px;opacity:.35">?</i></button>`).join('')}</div><p class="small muted" data-st></p>`;
    $$('[data-c]', box).forEach(b => b.onclick = () => { const j = +b.dataset.c; if (lock || open.includes(j) || b.disabled) return; b.firstChild.style.visibility = 'visible'; b.querySelector('.q-mark').hidden = true; b.style.background = 'var(--honeyL)'; speak([{ text: cards[j][0] }]); open.push(j);
      if (open.length === 2) { tries++; const [a, c] = open; if (cards[a][1] === cards[c][1]) { found++; sfx('ok');[a, c].forEach(x => { const e = $(`[data-c="${x}"]`, box); e.disabled = true; e.style.background = 'var(--goodL)' }); open = []; if (found === pairs.length) setTimeout(() => { const sc = Math.max(1, pairs.length * 2 - (tries - pairs.length)); gameEnd(k, sc, pairs.length, Math.max(tries, pairs.length), 10 + pairs.length * 2) }, 500) }
        else { lock = true; sfx('no'); setTimeout(() => { [a, c].forEach(x => { const e = $(`[data-c="${x}"]`, box); e.firstChild.style.visibility = 'hidden'; e.querySelector('.q-mark').hidden = false; e.style.background = '' }); open = []; lock = false }, 900) } $('[data-st]', box).textContent = `${found}/${pairs.length} · ${tries}×` } });
  },
  karten(box, k) {
    ST.wseen = ST.wseen || {}; const now = Date.now(), all = words().filter((x, i, a) => a.findIndex(z => z.w === x.w) === i), due = all.filter(x => ST.srs[x.w] && ST.srs[x.w].due <= now), fresh = shuffle(all.filter(x => !ST.srs[x.w]));
    const deck = [...shuffle(due), ...fresh].slice(0, 10); let i = 0, good = 0;
    const show = () => { if (i >= deck.length) return gameEnd(k, good, good, deck.length, deck.length * 2 + 5); const x = deck[i], f = x.typ === 'n' ? nounHTML(x) : `<b>${esc(x.w)}</b>`;
      box.innerHTML = `<div class="qh"><span>${i + 1} / ${deck.length}</span><span>Box ${(ST.srs[x.w] || { b: 0 }).b}</span></div><div class="card honey" style="text-align:center;min-height:220px" dir="ltr" lang="de"><div style="font-size:30px;margin:20px 0">${f}</div>${say(x.typ === 'n' ? nounFull(x) : x.w)}<div data-back hidden><p class="small">${x.typ === 'n' ? 'Plural: ' + plHTML(x) : x.typ === 'v' ? 'er ' + esc(x.er) + ' · ' + esc(x.pf) : ''}</p><p>${esc(x.ex)} ${say1(x.ex)}</p><p class="muted" dir="auto" lang="${CFG.lang}">${esc(WM(x))}</p></div><button class="btn wide" data-flip>${esc(T('flip'))}</button><div class="row" data-r hidden style="justify-content:center"><button class="btn rust" data-q="0">${esc(T('srs0'))}</button><button class="btn alt" data-q="1">${esc(T('srs1'))}</button><button class="btn" data-q="2">${esc(T('srs2'))}</button></div></div>`;
      $('[data-flip]', box).onclick = e => { e.target.remove(); $('[data-back]', box).hidden = false; $('[data-r]', box).hidden = false };
      $$('[data-q]', box).forEach(b => b.onclick = () => { const q = +b.dataset.q, s = ST.srs[x.w] || { b: 0 }; s.b = q === 0 ? 0 : Math.min(5, s.b + q); s.due = Date.now() + [6e5, 864e5, 3 * 864e5, 7 * 864e5, 14 * 864e5, 30 * 864e5][s.b]; ST.srs[x.w] = s; if (q) good++; if (!ST.wseen[x.w]) { ST.wseen[x.w] = 1; mission('wort', 1) } later(); i++; show() }) }; show()
  },
  zahlen(box, k) { const qs = Array.from({ length: 10 }, genHoeren); runSet(box, qs, { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 3 + 5) }) },
  buchst(box, k) {
    const ws = shuffle(words().filter(x => x.typ === 'n' && x.w.length >= 3 && x.w.length <= 7 && !/[ -]/.test(x.w))).slice(0, 8);
    const qs = ws.map(bsQ);
    runSet(box, qs, { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 3 + 5) })
  },
  /* Reh: hat atau ist? 60 detik */
  aux(box, k, opt) { const two = AUX2(); const V = shuffle(words().filter(x => x.typ === 'v' && !two.has(x.w.split(' ').pop()) && /^(hat|ist) /.test(x.pf))); const s = V.filter(x => /^ist/.test(x.pf)), h = V.filter(x => /^hat/.test(x.pf)), L = []; while (L.length < 90 && (s.length || h.length)) L.push(Math.random() < .45 && s.length ? s.pop() : h.pop() || s.pop());
    sprint60(box, k, L.filter(Boolean), x => ({ big: x.w, sub: WM(x), o: ['hat', 'ist'], a: x.pf.split(' ')[0], fix: 'er ' + x.pf, rec: { id: 'pf:' + x.w, skill: 'grammatik', topic: 'verben', q: `Perfekt: ${x.w}`, ans: x.pf } }), opt) },
  /* Waschbär: arti -> kata Jerman, 60 detik */
  sprint(box, k, opt) { const W = shuffle(words().filter((x, i, a) => a.findIndex(z => z.w === x.w) === i)), lab = x => x.typ === 'n' ? nounFull(x) : x.w;
    sprint60(box, k, W.slice(0, 90), x => { const m = WM(x), d = shuffle(W.filter(z => z.typ === x.typ && z.w !== x.w && WM(z) !== m && !WM(z).split(/, | \/ /).some(p => m.split(/, | \/ /).includes(p)))).slice(0, 2); return { big: m, small: 1, o: shuffle([x, ...d].map(lab)), a: lab(x), fix: lab(x) + ' = ' + m, col: 1, rec: { id: 'hw:' + x.w, skill: 'wortschatz', topic: x.th, q: m, ans: lab(x) } } }, opt) },
  /* Maulwurf: kasus */
  faelle(box, k) {
    const N = shuffle(words().filter(x => x.typ === 'n' && x.art !== 'pl' && !/[ -]/.test(x.w) && !(x.art === 'der' && /^(.+)(n|en)$/.test(x.pl) && x.pl.startsWith(x.w)) && !/^(Deutsche|Erwachsene|Angestellte|Verwandte|Bekannte|Jugendliche|Kranke|Arbeitslose|Beamte)/.test(x.w)));
    const F = { N: [['Das ist ___ {}.', 'Setelah „Das ist“: Nominativ.', 'After „Das ist“: Nominativ.'], ['Wo ist ___ {}?', 'Subjek kalimat: Nominativ.', 'The subject: Nominativ.']], A: [['Ich sehe ___ {}.', 'sehen + objek langsung: Akkusativ.', 'sehen + direct object: Akkusativ.'], ['Er denkt an ___ {}.', 'denken an + Akkusativ.', 'denken an + Akkusativ.'], ['Wir sprechen über ___ {}.', 'sprechen über + Akkusativ.', 'sprechen über + Akkusativ.']], D: [['Das ist ein Foto von ___ {}.', 'von + Dativ.', 'von + Dativ.'], ['Sie träumt von ___ {}.', 'träumen von + Dativ.', 'träumen von + Dativ.'], ['Was machst du mit ___ {}?', 'mit + Dativ.', 'mit + Dativ.']] };
    const AT = { N: { der: 'der', die: 'die', das: 'das' }, A: { der: 'den', die: 'die', das: 'das' }, D: { der: 'dem', die: 'der', das: 'dem' } };
    const qs = N.slice(0, 10).map((x, i) => { const c = pick(i % 3 === 0 ? ['N'] : ['A', 'D']), f = pick(F[c]), a = AT[c][x.art], dis = shuffle(['der', 'die', 'das', 'den', 'dem'].filter(z => z !== a)).slice(0, 2), s = f[0].replace('{}', x.w); return { gen: 1, id: '', kind: 'mc', type: 'gramm', skill: 'grammatik', topic: 'kasus', lv: x.lv, q: esc(s), o: [a, ...dis], a: 0, ans: a, wx: x, hint: 1, exl: [`${f[1]} ${x.art} ${x.w} → **${a} ${x.w}**`, `${f[2]} ${x.art} ${x.w} → **${a} ${x.w}**`], say: s.replace('___', a) } });
    runSet(box, qs, { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 3 + 5) }) },
  prep(box, k) { const g = LVS.indexOf(CFG.lv) + 1, qs = shuffle(BANK.filter(q => q.id.startsWith('pr' + g + '-'))).sort((a, b) => !!ST.done[a.id] - !!ST.done[b.id]).slice(0, 10); runSet(box, shuffle(qs), { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 3 + 5) }) },
  neben(box, k) { const g = LVS.indexOf(CFG.lv) + 1, qs = shuffle(BANK.filter(q => q.id.startsWith('nb' + g + '-'))).sort((a, b) => !!ST.done[a.id] - !!ST.done[b.id]).slice(0, 7); runSet(box, shuffle(qs), { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 4 + 5) }) },
  /* Bär: tebak kata per huruf, 6 biji */
  raten(box, k) {
    const W = shuffle(words().filter((x, i, a) => /^[A-Za-zÄÖÜäöüß]{4,11}$/.test(x.w) && a.findIndex(z => z.w === x.w) === i)).slice(0, 5); let i = 0, ok = 0;
    const show = () => { if (i >= W.length) return gameEnd(k, ok, ok, W.length, ok * 5 + 5); const x = W[i], U = x.w.toUpperCase().replace(/ß/g, 'ẞ'); let life = 6, end = false; const hit = new Set();
      box.innerHTML = `<div class="qh"><span>${i + 1} / ${W.length}</span><span>✓ ${ok}</span></div><div class="qbar"><i style="width:${pct(i, W.length)}%"></i></div><div class="card" style="text-align:center"><p class="ins">${esc(L2('Tebak kata Jerman dari artinya. Kamu punya 6 biji.', 'Guess the German word from its meaning. You have 6 acorns.'))}</p><p class="qm" style="font-size:20px" dir="auto">${esc(WM(x))}</p>${x.typ === 'n' ? `<p class="small muted" lang="de">${x.art === 'pl' ? 'die (Pl.)' : esc(x.art)} …</p>` : ''}<div class="hang" dir="ltr" lang="de" data-w></div><div data-l class="acs"></div><div class="keys" dir="ltr">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜẞ'].map(c => `<button data-k="${c}">${c}</button>`).join('')}</div><div data-fb></div><div data-nx style="margin-top:10px"></div></div>`;
      const paint = () => { $('[data-w]', box).innerHTML = [...U].map(c => `<i>${hit.has(c) || end ? c : ''}</i>`).join(''); $('[data-l]', box).innerHTML = Array.from({ length: 6 }, (_, j) => `<span style="opacity:${j < life ? 1 : .18}">${THINGSVG('eichel')}</span>`).join('') }; paint();
      const fin = won => { end = true; if (won) ok++; sfx(won ? 'ok' : 'no'); paint(); $$('[data-k]', box).forEach(b => b.disabled = true); record({ gen: 1, skill: 'wortschatz', topic: x.th, q: WM(x), ans: x.w }, won, ''); $('[data-fb]', box).innerHTML = `<div class="fb ${won ? 'good' : 'bad'}"><b>${esc(T(won ? 'correct' : 'wrong'))}</b> <span lang="de">${x.typ === 'n' ? nounHTML(x) : '<b>' + esc(x.w) + '</b>'} · ${esc(x.ex)}</span> ${say1(x.typ === 'n' ? nounFull(x) : x.w)}</div>`; $('[data-nx]', box).innerHTML = `<button class="btn wide">${esc(T(i + 1 < W.length ? 'next' : 'done'))}</button>`; $('[data-nx] button', box).onclick = () => { i++; show() } };
      $$('[data-k]', box).forEach(b => b.onclick = () => { if (end) return; const c = b.dataset.k; b.disabled = true; if (U.includes(c)) { hit.add(c); b.classList.add('y'); sfx('tap'); paint(); if ([...U].every(z => hit.has(z))) fin(true) } else { life--; b.classList.add('n'); paint(); if (life <= 0) fin(false) } }) }; show()
  }
};
/* permainan 60 detik dengan pilihan cepat */
function sprint60(box, k, L, mk, { secs = 60, onEnd } = {}) {
  let i = 0, sc = 0, n = 0, left = secs, run = false, iv, q; if (!L.length) return;
  box.innerHTML = `<div class="card" style="text-align:center"><div class="row" style="justify-content:space-between"><span class="timer" data-t>${mmss(secs)}</span><b data-s>0</b></div><div class="big" data-w style="font-size:30px;margin:18px 0 4px;min-height:44px">…</div><p class="qm" data-m dir="auto"></p><div class="opts" data-o dir="ltr" lang="de"></div><div data-fb class="small" style="min-height:24px;margin-top:10px" dir="auto"></div><button class="btn wide" data-go style="margin-top:8px">${esc(T('start'))}</button></div>`;
  const show = () => { q = mk(L[i % L.length]); const W = $('[data-w]', box); W.textContent = q.big; W.style.fontSize = q.small ? '24px' : '30px'; $('[data-m]', box).textContent = q.sub || ''; $('[data-o]', box).innerHTML = q.o.map(o => `<button class="opt" data-a="${esc(o)}" style="text-align:center;font-weight:800">${esc(o)}</button>`).join(''); $$('[data-a]', box).forEach(b => b.onclick = () => { if (!run) return; const ok = b.dataset.a === q.a; n++; if (ok) { sc++; sfx('ok') } else sfx('no'); $('[data-fb]', box).textContent = (ok ? '✓ ' : '✗ ') + q.fix; $('[data-s]', box).textContent = sc; record(q.rec, ok, b.dataset.a); i++; show() }) };
  $('[data-go]', box).onclick = e => { e.target.remove(); run = true; show(); iv = setInterval(() => { left--; $('[data-t]', box).textContent = mmss(left); if (left <= 0) { clearInterval(iv); run = false; onEnd ? onEnd(sc, n) : gameEnd(k, sc, sc, n, sc * 2 + 5) } }, 1000); onLeave(() => clearInterval(iv)) }
}
