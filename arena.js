'use strict';
/* Arena: 8 permainan, masing-masing dengan teman hewan sendiri */
const GAMES = [
  ['blitz', 'Der-Die-Das-Blitz', 'igel', '60 s · Artikel'], ['satz', 'Satzbau', 'biber', 'Wörter ordnen'], ['diktat', 'Diktat', 'eule', 'Hören + Schreiben'], ['fehler', 'Fehlerjagd', 'fuchs', 'Finde den Fehler'],
  ['paare', 'Wortpaare', 'hase', 'Memory'], ['karten', 'Karteikarten', 'dachs', 'Wiederholen'], ['zahlen', 'Zahlen-Ohr', 'frosch', 'Zahlen, Uhrzeit, Preise'], ['buchst', 'Buchstabieren', 'schnecke', 'A, Be, Ce …']
];
R.arena = async m => {
  m.innerHTML = `<div class="wrap" style="padding-top:calc(12px + var(--top))">${head2(T('arena'), GAMES.length + ' ' + T('games'), 'fuchs', 'hc4')}<div class="grid2">${GAMES.map(([k, n, c, s], i) => `<a class="card ${['moss', 'honey', 'mist', 'rust'][i % 4]} lift" href="#/game/${k}" style="text-align:center;text-decoration:none;color:inherit;padding:12px">${critter(c, 76)}<b lang="de" style="display:block">${esc(n)}</b><small class="muted" lang="de">${esc(s)}</small>${ST.games[k] != null ? `<br><small>${esc(T('best'))}: <b>${ST.games[k]}</b></small>` : ''}</a>`).join('')}</div></div>`;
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
  const g = GAMES.find(x => x[0] === k); if (!g) return go('#/arena'); await need(...DATA_ALL); buildBank();
  m.innerHTML = topbar(g[1], '#/arena') + `<div class="wrap"><div class="head2" style="background:var(--mistL)">${critter(g[2], 70)}<div><h1 lang="de">${esc(g[1])}</h1><p lang="de">${esc(g[3])}${ST.games[k] != null ? ' · ' + esc(T('best')) + ': ' + ST.games[k] : ''}</p></div></div><div data-g></div></div>`;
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
  satz(box, k) { const qs = chooseQs('satz', 'A1', 8); runSet(box, qs, { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 3 + 5) }) },
  diktat(box, k) { const qs = chooseQs('diktat', 'A1', 6); runSet(box, qs, { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 4 + 5) }) },
  fehler(box, k) {
    const L = shuffle(FJ).slice(0, 8); let i = 0, ok = 0;
    const show = () => { if (i >= L.length) return gameEnd(k, ok, ok, L.length, ok * 3 + 5); const [w, bad0, fix, why] = L[i], bads = [].concat(bad0), bad = bads[0]; box.innerHTML = `<div class="qh"><span>${i + 1} / ${L.length}</span><span>✓ ${ok}</span></div><div class="qbar"><i style="width:${pct(i, L.length)}%"></i></div><div class="card"><p class="muted small">${esc(T('fjtap'))}</p><div class="tiles" dir="ltr" lang="de" style="border-style:solid">${w.map((x, j) => `<button class="tile" data-j="${j}">${esc(x)}</button>`).join('')}</div><div data-fb></div><div data-nx style="margin-top:10px"></div></div>`;
      let done = false; $$('[data-j]', box).forEach(b => b.onclick = () => { if (done) return; done = true; const good = bads.includes(+b.dataset.j); if (good) ok++; sfx(good ? 'ok' : 'no'); bads.forEach(x => { $$('[data-j]', box)[x].style.borderColor = 'var(--bad)'; $$('[data-j]', box)[x].style.background = 'var(--badL)' }); if (!good) b.style.opacity = '.5';
        const right = fix === '—' ? '' : `→ <b>${esc(fix)}</b>. `; $('[data-fb]', box).innerHTML = `<div class="fb ${good ? 'good' : 'bad'}" dir="ltr" lang="de"><b>${esc(T(good ? 'correct' : 'wrong'))}</b> „${esc(bads.map(x => w[x]).join(' '))}“ ${right}${esc(why)}</div>`; record({ id: 'fj' + FJ.indexOf(L[i]), skill: 'grammatik', topic: 'satzbau', q: w.join(' '), ans: fix + ' — ' + why }, good, b.textContent);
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
      box.innerHTML = `<div class="qh"><span>${i + 1} / ${deck.length}</span><span>Box ${(ST.srs[x.w] || { b: 0 }).b}</span></div><div class="card honey" style="text-align:center;min-height:220px" dir="ltr" lang="de"><div style="font-size:30px;margin:20px 0">${f}</div>${say(x.typ === 'n' ? nounFull(x) : x.w)}<div data-back hidden><p class="small">${x.typ === 'n' ? 'Plural: ' + plHTML(x) : x.typ === 'v' ? 'er ' + esc(x.er) + ' · ' + esc(x.pf) : ''}</p><p>${esc(x.ex)} ${say1(x.ex)}</p><p class="muted" dir="auto" lang="${CFG.lang}">${esc(HX('w', x.w, x.id_))}</p></div><button class="btn wide" data-flip>${esc(T('flip'))}</button><div class="row" data-r hidden style="justify-content:center"><button class="btn rust" data-q="0">${esc(T('srs0'))}</button><button class="btn alt" data-q="1">${esc(T('srs1'))}</button><button class="btn" data-q="2">${esc(T('srs2'))}</button></div></div>`;
      $('[data-flip]', box).onclick = e => { e.target.remove(); $('[data-back]', box).hidden = false; $('[data-r]', box).hidden = false };
      $$('[data-q]', box).forEach(b => b.onclick = () => { const q = +b.dataset.q, s = ST.srs[x.w] || { b: 0 }; s.b = q === 0 ? 0 : Math.min(5, s.b + q); s.due = Date.now() + [6e5, 864e5, 3 * 864e5, 7 * 864e5, 14 * 864e5, 30 * 864e5][s.b]; ST.srs[x.w] = s; if (q) good++; if (!ST.wseen[x.w]) { ST.wseen[x.w] = 1; mission('wort', 1) } later(); i++; show() }) }; show()
  },
  zahlen(box, k) { const qs = Array.from({ length: 10 }, genHoeren); runSet(box, qs, { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 3 + 5) }) },
  buchst(box, k) {
    const ws = shuffle(words().filter(x => x.typ === 'n' && x.w.length >= 3 && x.w.length <= 7 && !/[ -]/.test(x.w))).slice(0, 8);
    const qs = ws.map(x => ({ id: 'bs:' + x.w, kind: 'ty', type: 'buchst', skill: 'hoeren', topic: x.th, lv: 'A1', q: 'Hör zu: Welches Wort wird buchstabiert?', a: [x.w], ans: x.w, ex: `${esc(x.w)}: ${esc(spell(x.w))}`, say: spell(x.w), auto: 1, h: x.id_, hk: ['w', x.w] }));
    runSet(box, qs, { onEnd: (ok, n) => gameEnd(k, ok, ok, n, ok * 3 + 5) })
  }
};
