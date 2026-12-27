'use strict';
/* Fritzi, tupai merah Eropa (das Eichhörnchen). Semua gambar orisinal, SVG datar. */
const FZ = { fur: '#c8662f', furD: '#9c4a1f', furL: '#e08a4f', belly: '#f6e6c8', ink: '#2b2118', pink: '#f2a08c', scarf: '#5f8a4a', scarfD: '#476d37' };
const MOTION = !matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- bagian wajah ---------- */
const EYES = {
  open: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="10.5" fill="${FZ.ink}"/><circle cx="${x + 3}" cy="${y - 4}" r="3.2" fill="#fff"/><circle cx="${x - 2.5}" cy="${y + 4}" r="1.4" fill="#fff" opacity=".8"/>`,
  happy: (x, y) => `<path d="M${x - 9} ${y + 3}q9 -12 18 0" fill="none" stroke="${FZ.ink}" stroke-width="4.5" stroke-linecap="round"/>`,
  closed: (x, y) => `<path d="M${x - 9} ${y - 1}q9 9 18 0" fill="none" stroke="${FZ.ink}" stroke-width="4.5" stroke-linecap="round"/>`,
  blink: (x, y) => `<path d="M${x - 9} ${y + 1}h18" stroke="${FZ.ink}" stroke-width="4.5" stroke-linecap="round"/>`,
  star: (x, y) => `<path d="M${x} ${y - 11}l3.4 7 7.6 1-5.5 5.3 1.4 7.6L${x} ${y + 7.2}l-6.9 3.7 1.4-7.6-5.5-5.3 7.6-1z" fill="#f2b632" stroke="${FZ.ink}" stroke-width="1.6" stroke-linejoin="round"/>`,
  teary: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="11" fill="${FZ.ink}"/><circle cx="${x + 3}" cy="${y - 4}" r="4" fill="#fff"/><circle cx="${x - 3}" cy="${y + 3}" r="2.4" fill="#fff"/><path d="M${x + 6} ${y + 9}q4 7 0 10q-4 -3 0 -10z" fill="#8cc6e8"/>`,
  down: (x, y) => `<ellipse cx="${x}" cy="${y + 3}" rx="8" ry="8.5" fill="${FZ.ink}"/><circle cx="${x + 2.5}" cy="${y + 1}" r="2.6" fill="#fff"/><path d="M${x - 10} ${y - 4}q10 -4 20 0" stroke="${FZ.furD}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  side: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="10.5" fill="#fff" stroke="${FZ.ink}" stroke-width="2"/><circle cx="${x + 3.5}" cy="${y + 1}" r="5" fill="${FZ.ink}"/><circle cx="${x + 5}" cy="${y - 1}" r="1.5" fill="#fff"/>`
};
const BROW = {
  none: () => '',
  up: () => `<path d="M88 66q11 -9 22 -2M130 64q11 -7 22 2" fill="none" stroke="${FZ.furD}" stroke-width="4.5" stroke-linecap="round"/>`,
  angry: () => `<path d="M88 66l22 8M152 66l-22 8" fill="none" stroke="${FZ.furD}" stroke-width="5" stroke-linecap="round"/>`,
  sad: () => `<path d="M89 74l20 -7M151 74l-20 -7" fill="none" stroke="${FZ.furD}" stroke-width="4.5" stroke-linecap="round"/>`,
  one: () => `<path d="M88 72q11 -4 22 0M130 62q11 -8 22 0" fill="none" stroke="${FZ.furD}" stroke-width="4.5" stroke-linecap="round"/>`
};
const MOUTH = {
  laugh: `<path d="M104 112q16 26 32 0z" fill="#7a2c22" stroke="${FZ.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M111 121q9 7 18 0q-9 -5 -18 0z" fill="#ef8f8a"/><rect x="114" y="111" width="5.5" height="6" rx="1.2" fill="#fff"/><rect x="120.5" y="111" width="5.5" height="6" rx="1.2" fill="#fff"/>`,
  smile: `<path d="M106 112q14 13 28 0" fill="none" stroke="${FZ.ink}" stroke-width="3.6" stroke-linecap="round"/><rect x="115" y="113.5" width="4.6" height="5" rx="1" fill="#fff" stroke="${FZ.ink}" stroke-width="1.2"/><rect x="120.4" y="113.5" width="4.6" height="5" rx="1" fill="#fff" stroke="${FZ.ink}" stroke-width="1.2"/>`,
  smirk: `<path d="M108 116q12 4 24 -6" fill="none" stroke="${FZ.ink}" stroke-width="3.6" stroke-linecap="round"/>`,
  wow: `<ellipse cx="120" cy="117" rx="7" ry="8.5" fill="#7a2c22" stroke="${FZ.ink}" stroke-width="3"/>`,
  unsure: `<path d="M106 117q5 -5 10 0t10 0t10 0" fill="none" stroke="${FZ.ink}" stroke-width="3.4" stroke-linecap="round"/>`,
  calm: `<path d="M111 113q9 6 18 0" fill="none" stroke="${FZ.ink}" stroke-width="3.4" stroke-linecap="round"/>`
};
/* ---------- benda ---------- */
const PROP = {
  trophy: (x, y) => `<g transform="translate(${x - 22} ${y - 46})"><path d="M8 6h28v14a14 14 0 0 1-28 0z" fill="#f2b632" stroke="#9a6a12" stroke-width="2.5"/><path d="M8 9H2q0 12 9 13M36 9h6q0 12-9 13" fill="none" stroke="#9a6a12" stroke-width="2.5"/><rect x="18" y="33" width="8" height="8" fill="#d99a20"/><rect x="11" y="41" width="22" height="7" rx="2" fill="#7a5232"/><path d="M15 10v8" stroke="#fff6cf" stroke-width="3" stroke-linecap="round"/></g>`,
  medal: () => `<path d="M108 136l12 22 12-22" fill="none" stroke="#c8443c" stroke-width="6"/><circle cx="120" cy="166" r="12" fill="#f2b632" stroke="#9a6a12" stroke-width="2.5"/><path d="M120 159l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#fff6cf"/>`,
  cap: () => `<g transform="rotate(-8 120 40)"><path d="M92 40h56v14q-28 10-56 0z" fill="#2b2b33"/><path d="M120 14l52 18-52 18-52-18z" fill="#3a3a44"/><path d="M120 32h44v22" stroke="#f2b632" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M159 52h10l-2 12h-6z" fill="#f2b632"/></g>`,
  books: () => `<g><rect x="70" y="236" width="100" height="14" rx="3" fill="#5f8a4a"/><rect x="62" y="250" width="116" height="14" rx="3" fill="#c8443c"/><rect x="74" y="222" width="92" height="14" rx="3" fill="#2f6fb3"/><path d="M78 229h84M74 243h92M70 257h104" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></g>`,
  acorn: () => `<g transform="translate(120 178)"><ellipse cx="0" cy="8" rx="30" ry="34" fill="#c48a3e" stroke="#7a5232" stroke-width="3"/><path d="M-12 -6q-4 14 2 34" stroke="#e0b06a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-34 -10q34 -26 68 0q0 10-6 12h-56q-6-2-6-12z" fill="#7a5232"/><path d="M-26 -10l6 6M-14 -16l6 7M0 -18l5 8M14 -16l4 8M26 -11l2 7" stroke="#5a3a20" stroke-width="2.5" stroke-linecap="round"/><path d="M0 -24q2 -12 10 -14" stroke="#5a3a20" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
  phones: () => `<path d="M64 74q0-56 56-56t56 56" fill="none" stroke="#2f6fb3" stroke-width="8" stroke-linecap="round"/><rect x="52" y="68" width="18" height="30" rx="8" fill="#2f6fb3"/><rect x="170" y="68" width="18" height="30" rx="8" fill="#2f6fb3"/>`,
  notes: () => `<g fill="${FZ.ink}"><path d="M196 40v22a6 5 0 1 1-3-4V36l14-4v20a6 5 0 1 1-3-4V38z"/><path d="M34 64v16a5 4 0 1 1-3-3V60l3 1z"/></g>`,
  book: () => `<g transform="translate(120 172)"><path d="M-40 -16q20-8 40 0v34q-20-8-40 0z" fill="#fffaf0" stroke="#7a5232" stroke-width="3"/><path d="M40 -16q-20-8-40 0v34q20-8 40 0z" fill="#fffaf0" stroke="#7a5232" stroke-width="3"/><path d="M-32 -8h22M-32 0h22M-32 8h16M8 -8h24M8 0h24M8 8h18" stroke="#c9b896" stroke-width="2.4" stroke-linecap="round"/></g>`,
  pencil: (x, y) => `<g transform="translate(${x} ${y}) rotate(25)"><rect x="-5" y="-46" width="10" height="42" rx="1.5" fill="#f2b632" stroke="#9a6a12" stroke-width="2"/><path d="M-5 -4h10l-5 12z" fill="#f6e2b8"/><path d="M-1.8 4h3.6l-1.8 4z" fill="${FZ.ink}"/><rect x="-5" y="-52" width="10" height="7" rx="2" fill="#ef8f8a"/></g>`,
  lantern: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 -6v-10" stroke="${FZ.ink}" stroke-width="3"/><circle cx="0" cy="22" r="30" fill="#f8d377" opacity=".28"/><path d="M-12 0h24l4 10v24l-4 6h-24l-4-6V10z" fill="#f8d377" stroke="#7a5232" stroke-width="3"/><path d="M-10 -2h20l-4-6h-12z" fill="#7a5232"/><path d="M0 14q5 6 0 12q-5-6 0-12z" fill="#e0803a"/></g>`,
  mug: () => `<g transform="translate(120 170)"><rect x="-20" y="-14" width="40" height="34" rx="6" fill="#fffaf0" stroke="#7a5232" stroke-width="3"/><path d="M20 -6q14 0 14 10t-14 10" fill="none" stroke="#7a5232" stroke-width="3"/><rect x="-20" y="-2" width="40" height="7" fill="#c8443c" opacity=".85"/><path d="M-8 -22q-6 -8 0 -16M4 -22q-6 -8 0 -16" fill="none" stroke="#c9b896" stroke-width="3" stroke-linecap="round"/></g>`,
  snow: () => `<g fill="#fff" stroke="#9fc0d6" stroke-width="1.2"><circle cx="30" cy="40" r="4"/><circle cx="210" cy="28" r="5"/><circle cx="200" cy="110" r="3.5"/><circle cx="40" cy="130" r="3"/><circle cx="170" cy="6" r="3"/></g>`,
  band: () => `<path d="M66 64q54-22 108 0v12q-54-22-108 0z" fill="#c8443c"/><path d="M172 66l20 -6-6 14 14 6-20 2z" fill="#c8443c"/><circle cx="120" cy="56" r="6" fill="#fff"/>`,
  umbrella: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 4v-74" stroke="${FZ.ink}" stroke-width="3.5"/><path d="M0 4q0 8 7 8" fill="none" stroke="${FZ.ink}" stroke-width="3.5" stroke-linecap="round"/><path d="M-50 -66q50-46 100 0q-12-8-25 0q-12-8-25 0q-12-8-25 0q-13-8-25 0z" fill="#2f6fb3" stroke="#1f4f86" stroke-width="2.5"/><path d="M-25 -66q25-40 25-40q0 0 25 40" fill="none" stroke="#1f4f86" stroke-width="2"/></g>`,
  rain: () => `<g stroke="#7fb2d6" stroke-width="3" stroke-linecap="round"><path d="M20 30l-4 10M40 90l-4 10M210 40l-4 10M200 130l-4 10M30 180l-4 10M222 200l-4 10"/></g>`,
  plaster: () => `<g transform="rotate(-20 140 62)"><rect x="124" y="56" width="34" height="12" rx="6" fill="#f3c9a3" stroke="#c99a74" stroke-width="1.6"/><rect x="136" y="56" width="10" height="12" fill="#e6b48a"/></g>`,
  sprout: () => `<path d="M120 42v-22" stroke="#4f7d3a" stroke-width="4" stroke-linecap="round"/><path d="M120 26q-20-4-22-18q18 0 22 18zM120 22q18-10 26-2q-12 12-26 2z" fill="#7fae5a" stroke="#4f7d3a" stroke-width="2"/>`,
  brezel: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-20 10q-10 -24 10 -24q14 0 10 16q-4-16 10-16q20 0 10 24q-8 12-20 0q-12 12-20 0z" fill="none" stroke="#a8622a" stroke-width="9" stroke-linejoin="round"/><g fill="#fff"><circle cx="-14" cy="-8" r="1.4"/><circle cx="12" cy="-10" r="1.4"/><circle cx="2" cy="8" r="1.4"/><circle cx="-18" cy="6" r="1.4"/></g></g>`,
  case: (x, y) => `<g transform="translate(${x - 22} ${y - 6})"><rect x="0" y="8" width="44" height="34" rx="6" fill="#c8443c" stroke="#7a2c22" stroke-width="2.5"/><path d="M14 8V2h16v6" fill="none" stroke="#7a2c22" stroke-width="3"/><path d="M0 22h44" stroke="#f2b632" stroke-width="3"/><circle cx="12" cy="30" r="3" fill="#fff"/></g>`,
  lupe: (x, y) => `<g transform="translate(${x} ${y}) rotate(-30)"><circle cx="0" cy="-26" r="16" fill="#cfe6f2" fill-opacity=".6" stroke="#7a5232" stroke-width="5"/><path d="M0 -10v20" stroke="#7a5232" stroke-width="7" stroke-linecap="round"/></g>`,
  letter: () => `<g transform="translate(120 170) rotate(-6)"><rect x="-30" y="-20" width="60" height="40" rx="4" fill="#fffaf0" stroke="#7a5232" stroke-width="3"/><path d="M-30 -20l30 22 30-22" fill="none" stroke="#7a5232" stroke-width="3"/><circle cx="0" cy="4" r="6" fill="#c8443c"/></g>`,
  hearts: () => `<g fill="#e5625a"><path d="M200 40c-6-10-20-4-14 6l14 12 14-12c6-10-8-16-14-6z"/><path d="M38 66c-4-7-14-3-10 4l10 8 10-8c4-7-6-11-10-4z"/></g>`,
  clock: (x, y) => `<g transform="translate(${x} ${y - 12})"><circle r="20" fill="#fffaf0" stroke="#7a5232" stroke-width="4"/><path d="M0 -12v12l8 6" stroke="${FZ.ink}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-14 -22l-6 -6M14 -22l6 -6" stroke="#7a5232" stroke-width="4" stroke-linecap="round"/></g>`,
  nightcap: () => `<path d="M70 58q30-50 90-34q20 10 26 40q-8-24-26-22q-40-6-90 16z" fill="#5a6fb0"/><circle cx="188" cy="66" r="8" fill="#fff"/><path d="M68 58q52-22 104-4" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`,
  zzz: () => `<g fill="${FZ.ink}" font-family="ui-rounded,system-ui" font-weight="800"><text x="182" y="40" font-size="20">Z</text><text x="200" y="22" font-size="15">z</text><text x="212" y="8" font-size="11">z</text></g>`,
  confetti: () => `<g><rect x="20" y="30" width="8" height="12" fill="#e5625a" transform="rotate(20 24 36)"/><rect x="200" y="20" width="8" height="12" fill="#5f8a4a" transform="rotate(-25 204 26)"/><rect x="60" y="0" width="7" height="11" fill="#2f6fb3" transform="rotate(40 64 6)"/><rect x="176" y="70" width="7" height="11" fill="#f2b632" transform="rotate(-10 180 76)"/><circle cx="36" cy="100" r="4" fill="#f2b632"/><circle cx="214" cy="120" r="4" fill="#e5625a"/><circle cx="150" cy="4" r="3.5" fill="#5f8a4a"/></g>`,
  sparkle: () => `<g fill="#f2b632"><path d="M30 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M206 60l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>`,
  map: () => `<g transform="translate(120 172)"><path d="M-40 -18l26 -6 28 6 26 -6v38l-26 6-28-6-26 6z" fill="#f3e3c3" stroke="#7a5232" stroke-width="3"/><path d="M-14 -24v38M14 -18v38" stroke="#7a5232" stroke-width="2"/><path d="M-30 6q14 -16 26 -4t26 -8" stroke="#c8443c" stroke-width="3" fill="none" stroke-dasharray="4 4"/></g>`,
  bubble: () => `<g><path d="M168 14h52a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10h-30l-12 10 2-10h-12a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10z" fill="#fffaf0" stroke="${FZ.ink}" stroke-width="2.5"/><text x="194" y="41" font-size="14" font-weight="800" text-anchor="middle" font-family="ui-rounded,system-ui" fill="${FZ.ink}">Hallo!</text></g>`
};
/* ---------- lemari Fritzi: yang dipakai disimpan di dcf_fzout ---------- */
let FZOUT = {}; try { FZOUT = JSON.parse(localStorage.getItem('dcf_fzout')) || {} } catch (e) {}
const WEAR = {
  hut: {
    muetze: `<path d="M84 44q4-34 36-34t36 34q-36-12-72 0z" fill="#c8443c"/><path d="M80 42q40-16 80 0v10q-40-15-80 0z" fill="#fffaf0"/><circle cx="120" cy="8" r="9" fill="#fffaf0"/>`,
    strohhut: `<path d="M66 44q54-26 108 0q-54 14-108 0z" fill="#e2b85a"/><path d="M92 37q2-28 28-28t28 28q-28 9-56 0z" fill="#edcb78"/><path d="M92 33q28 9 56 0v6q-28 9-56 0z" fill="#c8443c"/>`,
    trachtenhut: `<path d="M74 44q46-18 92 0q-46 12-92 0z" fill="#3f5f3a"/><path d="M92 38q2-24 14-28q14 7 28 0q12 6 14 28q-28 8-56 0z" fill="#4f7748"/><path d="M92 34q28 8 56 0v5q-28 8-56 0z" fill="#e2b85a"/><path d="M144 34q12-12 8-32q-14 10-8 32z" fill="#f6ead0"/>`,
    barett: `<path d="M80 40q-2-28 44-28q42 2 38 22q-40-8-82 6z" fill="#2f6fb3"/><path d="M122 13q0-8 5-10" stroke="#2f6fb3" stroke-width="5" stroke-linecap="round" fill="none"/>`,
    kranz: `<path d="M78 48q42-28 84 0" fill="none" stroke="#5f8a4a" stroke-width="8" stroke-linecap="round"/><g fill="#f2a6b8"><circle cx="86" cy="42" r="7"/><circle cx="120" cy="33" r="8"/><circle cx="154" cy="42" r="7"/></g><g fill="#fffaf0"><circle cx="103" cy="36" r="6"/><circle cx="137" cy="36" r="6"/></g><g fill="#e9b949"><circle cx="86" cy="42" r="2.6"/><circle cx="103" cy="36" r="2.4"/><circle cx="120" cy="33" r="3"/><circle cx="137" cy="36" r="2.4"/><circle cx="154" cy="42" r="2.6"/></g>`,
    krone: `<path d="M92 42V12l14 13 14-19 14 19 14-13v30q-28-9-56 0z" fill="#f2b632" stroke="#9a6a12" stroke-width="2.5" stroke-linejoin="round"/><circle cx="120" cy="28" r="4.5" fill="#c8443c"/><circle cx="103" cy="32" r="3.2" fill="#2f6fb3"/><circle cx="137" cy="32" r="3.2" fill="#2f6fb3"/>`
  },
  brille: {
    rund: `<g fill="#fff" fill-opacity=".18" stroke="#2b2118" stroke-width="3.6"><circle cx="98" cy="88" r="16"/><circle cx="142" cy="88" r="16"/></g><path d="M114 86q6-5 12 0M82 86l-14-4M158 86l14-4" stroke="#2b2118" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
    sonne: `<path d="M80 78h36q2 24-17 24t-19-24zM124 78h36q0 24-19 24t-17-24z" fill="#26282e"/><path d="M114 81h12M80 80l-13-3M160 80l13-3" stroke="#26282e" stroke-width="4" stroke-linecap="round"/><path d="M87 84l8-1M131 84l8-1" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`
  },
  hals: { rot: ['#c8443c', '#9a2f2a', '#f2b0a8'], blau: ['#2f6fb3', '#1f4f86', '#bcd6f0'], gelb: ['#e2a63a', '#b57d1c', '#fbe7b8'], fliege: 1 },
  ruecken: {
    umhang: `<path d="M84 132q-34 60-28 112q64 14 128 0q6-52-28-112z" fill="#8a3a6a"/><path d="M84 132q-34 60-28 112l20 4q0-60 24-112zM156 132q34 60 28 112l-20 4q0-60-24-112z" fill="#6f2c54"/>`,
    rucksack: `<rect x="66" y="138" width="108" height="92" rx="24" fill="#2f7d7a"/><rect x="56" y="172" width="20" height="44" rx="9" fill="#256462"/><rect x="164" y="172" width="20" height="44" rx="9" fill="#256462"/>`
  }
};
/* ---------- boneka ----------
 s: {e: mata, m: mulut, b: alis, l: sudut lengan kiri, r: sudut lengan kanan, t: miring, j: lompat, tail: 'wag',
     hand: {l:'prop', r:'prop'}, front:[props di depan badan], head:[props di kepala], back:[props latar], under:[props di bawah kaki]} */
function fritzi(s = {}, size = 220, cls = '') {
  const e = EYES[s.e || 'open'], b = BROW[s.b || 'none'], m = MOUTH[s.m || 'smile'];
  const L = s.l ?? 8, R = s.r ?? 8, j = s.j || 0, t = s.t || 0;
  const AL = 46, sh = (side, a) => { const sx = side < 0 ? 86 : 154, sy = 150, rad = a * Math.PI / 180; return [sx + side * AL * Math.sin(rad), sy + AL * Math.cos(rad)] };
  const arm = (side, a) => { const sx = side < 0 ? 86 : 154; return `<g transform="rotate(${side < 0 ? a : -a} ${sx} 150)"><path d="M${sx} 146v44" stroke="${FZ.fur}" stroke-width="19" stroke-linecap="round"/><path d="M${sx} 146v44" stroke="${FZ.furD}" stroke-width="19" stroke-linecap="round" stroke-opacity=".18"/><circle cx="${sx}" cy="196" r="10.5" fill="${FZ.furL}" stroke="${FZ.furD}" stroke-width="2"/></g>` };
  const [lx, ly] = sh(-1, L), [rx, ry] = sh(1, R);
  const hand = (k, x, y) => k && PROP[k] ? PROP[k](x, y) : '';
  const lift = s.under ? 28 : 0, W = s.out || FZOUT, hat = !(s.head && s.head.length) && WEAR.hut[W.hut] || '', gls = WEAR.brille[W.brille] || '', bck = WEAR.ruecken[W.ruecken] || '', HC3 = Array.isArray(WEAR.hals[W.hals]) ? WEAR.hals[W.hals] : [FZ.scarf, FZ.scarfD, '#9cc07f'], strap = W.ruecken === 'rucksack' ? '<path d="M88 142q-6 26 0 52M152 142q6 26 0 52" stroke="#256462" stroke-width="8" fill="none" stroke-linecap="round"/>' : '';
  const tail = `<g class="${MOTION ? s.tail === 'wag' ? 'ftail' : 'ftail slow' : ''}" style="transform-origin:150px 220px"><path d="M146 226c40 4 74-30 70-80c-3-36-30-62-58-60c-30 2-40 34-20 48c10 7 26 2 28-10" fill="none" stroke="${FZ.furD}" stroke-width="40" stroke-linecap="round"/><path d="M146 226c40 4 74-30 70-80c-3-36-30-62-58-60c-30 2-40 34-20 48c10 7 26 2 28-10" fill="none" stroke="${FZ.fur}" stroke-width="32" stroke-linecap="round"/><path d="M192 120c4 14 2 30-8 44M170 98c12 2 22 10 26 20" fill="none" stroke="${FZ.furL}" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>`;
  const body = `
   <path d="M120 128c-36 0-56 34-56 68c0 30 22 44 56 44s56-14 56-44c0-34-20-68-56-68z" fill="${FZ.fur}"/>
   <path d="M120 150c-20 0-30 22-30 44c0 22 13 34 30 34s30-12 30-34c0-22-10-44-30-44z" fill="${FZ.belly}"/>
   <ellipse cx="98" cy="242" rx="17" ry="9" fill="${FZ.furD}"/><ellipse cx="142" cy="242" rx="17" ry="9" fill="${FZ.furD}"/>`;
  const scarf = strap + (W.hals === 'fliege' ? `<path d="M120 146l-26-13v26zM120 146l26-13v26z" fill="#c8443c" stroke="#8a2620" stroke-width="2" stroke-linejoin="round"/><circle cx="120" cy="146" r="6.5" fill="#9a2f2a"/>` : `<path d="M78 134q42 22 84 0l4 14q-46 22-92 0z" fill="${HC3[0]}"/><path d="M146 142l10 30-14 2-6-28z" fill="${HC3[1]}"/><path d="M84 140l2 6M98 146l1 6M112 150v6M128 150v6M142 146l-1 6" stroke="${HC3[2]}" stroke-width="2.4" stroke-linecap="round"/>`);
  const head = `
   <path d="M70 46l-6-34 30 22z" fill="${FZ.fur}"/><path d="M73 40l-3-18 14 12z" fill="${FZ.pink}"/><path d="M64 14q-6-12 0-20q4 10 10 14q-2-12 4-18q2 14 0 24z" fill="${FZ.furD}"/>
   <path d="M170 46l6-34-30 22z" fill="${FZ.fur}"/><path d="M167 40l3-18-14 12z" fill="${FZ.pink}"/><path d="M176 14q6-12 0-20q-4 10-10 14q2-12-4-18q-2 14 0 24z" fill="${FZ.furD}"/>
   <path d="M120 34c-38 0-64 22-64 56c0 32 26 50 64 50s64-18 64-50c0-34-26-56-64-56z" fill="${FZ.fur}"/>
   <path d="M60 96q-10 6-4 16q8-2 12-8M180 96q10 6 4 16q-8-2-12-8" fill="${FZ.furL}"/>
   <path d="M120 92c-22 0-34 12-34 24c0 14 14 22 34 22s34-8 34-22c0-12-12-24-34-24z" fill="${FZ.belly}"/>
   <ellipse cx="86" cy="110" rx="10" ry="6" fill="#f08a80" opacity=".55"/><ellipse cx="154" cy="110" rx="10" ry="6" fill="#f08a80" opacity=".55"/>
   <g class="${MOTION && !['happy', 'closed', 'blink'].includes(s.e || 'open') ? 'fblink' : ''}" style="transform-origin:120px 88px">${e(98, 88)}${(s.e2 ? EYES[s.e2] : e)(142, 88)}</g>${b()}
   <path d="M113 101q7 -5 14 0q-2 7-7 8q-5-1-7-8z" fill="${FZ.ink}"/>${m}`;
  const P = a => (a || []).map(k => PROP[k] ? PROP[k](120, 170) : '').join('');
  const g = `${P(s.back)}<ellipse cx="120" cy="${250 + lift}" rx="${j ? 44 : 64}" ry="7" fill="#2b2118" opacity=".14"/>
   <g transform="translate(0 ${-j - lift})"><g transform="rotate(${t} 120 240)">${tail}${bck}${body}${scarf}${P(s.front)}${L <= 95 ? arm(-1, L) + hand(s.hand && s.hand.l, lx, ly) : ''}${R <= 95 ? arm(1, R) + hand(s.hand && s.hand.r, rx, ry) : ''}${head}${gls}${hat}${P(s.head)}${L > 95 ? arm(-1, L) + hand(s.hand && s.hand.l, lx, ly) : ''}${R > 95 ? arm(1, R) + hand(s.hand && s.hand.r, rx, ry) : ''}</g></g>${P(s.under)}`;
  return `<svg class="fritzi ${cls}" viewBox="0 -24 240 300" width="${size}" height="${size * 1.25}" aria-hidden="true">${g}</svg>`
}
/* 24 adegan dengan benda */
const SCENES = {
  pokal: { e: 'star', m: 'laugh', b: 'up', l: 128, r: 30, j: 14, tail: 'wag', hand: { l: 'trophy' }, back: ['sparkle'] },
  medaille: { e: 'happy', m: 'laugh', l: 40, r: 40, front: ['medal'], back: ['sparkle'] },
  doktorhut: { e: 'happy', m: 'laugh', b: 'up', l: 125, r: 125, head: ['cap'], under: ['books'], back: ['sparkle'] },
  eichel: { e: 'closed', m: 'smile', l: -20, r: -20, front: ['acorn'], tail: 'wag' },
  musik: { e: 'happy', m: 'laugh', l: 125, r: 110, t: -8, head: ['phones'], back: ['notes'], tail: 'wag' },
  lesen: { e: 'down', m: 'calm', l: -24, r: -24, front: ['book'] },
  bleistift: { e: 'open', e2: 'happy', m: 'smirk', b: 'one', l: 10, r: 110, hand: { r: 'pencil' } },
  laterne: { e: 'open', m: 'smile', l: 10, r: 70, hand: { r: 'lantern' } },
  kakao: { e: 'closed', m: 'calm', l: -22, r: -22, front: ['mug'] },
  winter: { e: 'happy', m: 'smile', l: 30, r: 30, back: ['snow'], tail: 'wag' },
  stirnband: { e: 'open', m: 'laugh', b: 'angry', l: 125, r: 125, head: ['band'] },
  schirm: { e: 'open', m: 'smile', l: 10, r: 60, hand: { r: 'umbrella' }, back: ['rain'] },
  pflaster: { e: 'teary', m: 'unsure', b: 'sad', l: 12, r: 12, head: ['plaster'] },
  sprossling: { e: 'happy', m: 'smile', b: 'up', l: 40, r: 40, head: ['sprout'] },
  brezel: { e: 'happy', m: 'laugh', l: 10, r: 100, hand: { r: 'brezel' } },
  koffer: { e: 'open', m: 'smile', l: 14, r: 4, hand: { r: 'case' }, t: 4 },
  lupe: { e: 'side', m: 'smirk', b: 'one', l: 10, r: 100, hand: { r: 'lupe' } },
  brief: { e: 'open', m: 'wow', b: 'up', l: -24, r: -24, front: ['letter'] },
  herzen: { e: 'happy', m: 'smile', l: 30, r: 30, back: ['hearts'], tail: 'wag' },
  uhr: { e: 'open', m: 'wow', b: 'up', l: 10, r: 100, hand: { r: 'clock' } },
  schlafen: { e: 'closed', m: 'calm', l: -10, r: -10, head: ['nightcap'], back: ['zzz'] },
  denken: { e: 'side', m: 'unsure', b: 'one', l: 8, r: 160 },
  hallo: { e: 'open', m: 'laugh', l: 8, r: 130, back: ['bubble'], tail: 'wag' },
  konfetti: { e: 'star', m: 'laugh', b: 'up', l: 130, r: 130, j: 18, back: ['confetti'], tail: 'wag' },
  karte: { e: 'down', m: 'smile', l: -24, r: -24, front: ['map'] }
};
const scene = (k, size, cls) => fritzi(SCENES[k] || SCENES.hallo, size, cls);
/* ---------- teman-teman hutan (setiap hewan berbeda) ---------- */
const E2 = (x, y, r = 5) => `<g class="cb"><circle cx="${x}" cy="${y}" r="${r}" fill="#2b2118"/><circle cx="${x + r * .4}" cy="${y - r * .4}" r="${r * .35}" fill="#fff"/></g>`;
/* bagian yang bergerak: kelas + titik poros */
const MV = (c, x, y, g) => `<g class="cp ${c}" style="transform-origin:${x}px ${y}px">${g}</g>`;
const CR = {
  baer: `${MV('eL', 36, 44, `<circle cx="28" cy="32" r="15" fill="#6d4630"/><circle cx="28" cy="33" r="8" fill="#c08f68"/>`)}${MV('eR', 84, 44, `<circle cx="92" cy="32" r="15" fill="#6d4630"/><circle cx="92" cy="33" r="8" fill="#c08f68"/>`)}<path d="M60 20c28 0 44 18 44 44s-18 46-44 46S16 90 16 64s16-44 44-44z" fill="#7d5238"/><ellipse cx="60" cy="80" rx="24" ry="19" fill="#dcb489"/>${E2(42, 58, 5.5)}${E2(78, 58, 5.5)}<path d="M52 71q8-5 16 0q0 9-8 10q-8-1-8-10z" fill="#2b2118"/><path d="M60 81v6M50 90q10 7 20 0" stroke="#5a3a28" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="32" cy="76" r="5.5" fill="#e79a7c" opacity=".55"/><circle cx="88" cy="76" r="5.5" fill="#e79a7c" opacity=".55"/>`,
  waschb: `${MV('eL', 34, 38, `<path d="M22 44L18 14l26 14z" fill="#6f747a"/><path d="M26 36l-2-13 12 7z" fill="#e8dccb"/>`)}${MV('eR', 86, 38, `<path d="M98 44l4-30-26 14z" fill="#6f747a"/><path d="M94 36l2-13-12 7z" fill="#e8dccb"/>`)}<path d="M60 24c26 0 46 18 46 42c0 22-24 44-46 44S14 88 14 66c0-24 20-42 46-42z" fill="#8f959b"/><path d="M60 40c-4 12-8 18-6 40h12c2-22-2-28-6-40z" fill="#f3ece2"/><path d="M18 62c6-12 26-14 36-2c2 10-6 20-18 20c-10 0-18-6-18-18zM102 62c-6-12-26-14-36-2c-2 10 6 20 18 20c10 0 18-6 18-18z" fill="#34383d"/><circle cx="40" cy="65" r="8" fill="#fff"/><circle cx="80" cy="65" r="8" fill="#fff"/>${E2(41, 66)}${E2(79, 66)}<path d="M38 86q22-14 44 0q-6 18-22 20q-16-2-22-20z" fill="#f3ece2"/><ellipse cx="60" cy="86" rx="7" ry="5.4" fill="#2b2118"/><path d="M52 96q8 6 16 0" stroke="#5b5f64" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  igel: `${MV('pu', 60, 96, `<path d="M14 96L6 82l12-3-8-14 13-2-4-15 14 3 1-15 13 6 6-14 10 10 10-10 6 14 13-6 1 15 14-3-4 15 13 2-8 14 12 3-8 14z" fill="#6b4e3a"/>`)}<path d="M28 98c0-26 14-42 32-42s32 16 32 42c0 12-14 16-32 16s-32-4-32-16z" fill="#efd8b4"/>${E2(48, 82)}${E2(72, 82)}${MV('nz', 60, 92, `<ellipse cx="60" cy="92" rx="6" ry="4.6" fill="#2b2118"/>`)}<path d="M52 100q8 6 16 0" stroke="#6d4a35" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  biber: `${MV('tl', 80, 104, `<ellipse cx="96" cy="100" rx="20" ry="10" fill="#5a3a24" transform="rotate(-30 96 100)"/><path d="M90 92l16 10M86 100l16 8" stroke="#3e2818" stroke-width="2"/>`)}<circle cx="60" cy="72" r="36" fill="#8a5a34"/>${MV('eL', 38, 50, `<circle cx="32" cy="44" r="9" fill="#8a5a34"/>`)}${MV('eR', 82, 50, `<circle cx="88" cy="44" r="9" fill="#8a5a34"/>`)}<ellipse cx="60" cy="86" rx="20" ry="15" fill="#c99a6c"/>${E2(46, 66)}${E2(74, 66)}<ellipse cx="60" cy="78" rx="7" ry="5" fill="#2b2118"/><rect x="53" y="88" width="7" height="10" rx="1.5" fill="#fff" stroke="#2b2118" stroke-width="1.5"/><rect x="60" y="88" width="7" height="10" rx="1.5" fill="#fff" stroke="#2b2118" stroke-width="1.5"/>`,
  eule: `<path d="M22 72c0-30 16-52 38-52s38 22 38 52c0 28-16 44-38 44S22 100 22 72z" fill="#8a6a4e"/><path d="M28 30l10 12M92 30L82 42" stroke="#8a6a4e" stroke-width="10" stroke-linecap="round"/><path d="M40 86c0-12 8-16 20-16s20 4 20 16c0 18-8 24-20 24s-20-6-20-24z" fill="#efdcb8"/><circle cx="46" cy="56" r="15" fill="#f6ead0"/><circle cx="74" cy="56" r="15" fill="#f6ead0"/>${E2(47, 57, 7)}${E2(73, 57, 7)}<path d="M55 68l5 10 5-10z" fill="#e0803a"/><path d="M48 90q4 4 8 0M64 90q4 4 8 0M56 98q4 4 8 0" stroke="#b8946c" stroke-width="2" fill="none"/>`,
  fuchs: `${MV('eL', 40, 40, `<path d="M24 40l10-30 22 24z" fill="#d9692a"/><path d="M30 34l5-14 10 10z" fill="#2b2118"/>`)}${MV('eR', 80, 40, `<path d="M96 40L86 10 64 34z" fill="#d9692a"/><path d="M90 34l-5-14-10 10z" fill="#2b2118"/>`)}<path d="M20 50c4-14 20-22 40-22s36 8 40 22c4 20-6 40-40 60c-34-20-44-40-40-60z" fill="#e47a35"/><path d="M60 112c-14-8-26-18-30-30c10 6 20 8 30 8s20-2 30-8c-4 12-16 22-30 30z" fill="#fff6ea"/>${E2(44, 62)}${E2(76, 62)}<ellipse cx="60" cy="96" rx="6" ry="4.6" fill="#2b2118"/>`,
  hase: `${MV('eL lg', 45, 56, `<path d="M40 56C26 36 24 8 34 4c12-2 18 26 18 48z" fill="#c9b6a0"/><path d="M41 46c-8-12-9-28-5-30c5 0 9 16 10 30z" fill="#efc2b4"/>`)}${MV('eR lg', 75, 56, `<path d="M80 56c14-20 16-48 6-52c-12-2-18 26-18 48z" fill="#bca78f"/><path d="M79 46c8-12 9-28 5-30c-5 0-9 16-10 30z" fill="#efc2b4"/>`)}<circle cx="60" cy="80" r="32" fill="#d6c4ae"/><ellipse cx="60" cy="92" rx="16" ry="12" fill="#f6ece0"/>${E2(46, 74)}${E2(74, 74)}<path d="M55 86q5-4 10 0q-2 6-5 6t-5-6z" fill="#d9848a"/><path d="M60 92v5M60 97q-5 4-9 1M60 97q5 4 9 1" stroke="#6d4a35" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  dachs: `<ellipse cx="60" cy="78" rx="40" ry="34" fill="#8a8a8e"/>${MV('eL', 34, 58, `<circle cx="28" cy="50" r="9" fill="#6a6a70"/>`)}${MV('eR', 86, 58, `<circle cx="92" cy="50" r="9" fill="#6a6a70"/>`)}<path d="M60 44c-8 0-12 6-12 16v50h24V60c0-10-4-16-12-16z" fill="#fff"/><path d="M38 52c6 6 8 20 6 40M82 52c-6 6-8 20-6 40" stroke="#2b2118" stroke-width="12" stroke-linecap="round"/>${E2(42, 74, 4.6)}${E2(78, 74, 4.6)}<ellipse cx="60" cy="100" rx="7" ry="5" fill="#2b2118"/>`,
  frosch: `<ellipse cx="60" cy="84" rx="44" ry="30" fill="#6fae58"/><circle cx="38" cy="50" r="16" fill="#6fae58"/><circle cx="82" cy="50" r="16" fill="#6fae58"/><circle cx="38" cy="50" r="10" fill="#fff"/><circle cx="82" cy="50" r="10" fill="#fff"/>${E2(40, 51, 6)}${E2(80, 51, 6)}<path d="M30 84q30 26 60 0" stroke="#2f5a26" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="80" rx="7" ry="4" fill="#f2a08c" opacity=".7"/><ellipse cx="90" cy="80" rx="7" ry="4" fill="#f2a08c" opacity=".7"/>${MV('pu big', 60, 102, `<ellipse cx="60" cy="102" rx="24" ry="8" fill="#a9d28c"/>`)}`,
  schnecke: `<path d="M10 104h80c10 0 16-6 16-16V60" fill="none" stroke="#c9b48e" stroke-width="16" stroke-linecap="round"/>${MV('ant', 104, 56, `<path d="M100 54l-6-20M108 52l6-20" stroke="#8a6a4e" stroke-width="3" stroke-linecap="round"/><circle cx="94" cy="32" r="4" fill="#2b2118"/><circle cx="114" cy="30" r="4" fill="#2b2118"/>`)}${E2(98, 66, 4)}<path d="M96 76q6 4 10 0" stroke="#6d4a35" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="48" cy="70" r="34" fill="#d98a4a" stroke="#9c5a2a" stroke-width="4"/><path d="M48 70m-6 0a6 6 0 1 1 12 0a14 14 0 1 1-26 0a22 22 0 1 1 44 0" fill="none" stroke="#9c5a2a" stroke-width="4" stroke-linecap="round"/>`,
  reh: `<path d="M40 30l-6-20M36 22l-10-6M80 30l6-20M84 22l10-6" stroke="#7a5232" stroke-width="5" stroke-linecap="round"/>${MV('eL lg', 28, 54, `<path d="M31 50l-19-8 10 18z" fill="#c48a5a"/>`)}${MV('eR lg', 92, 54, `<path d="M89 50l19-8-10 18z" fill="#c48a5a"/>`)}<path d="M30 56c0-18 14-28 30-28s30 10 30 28c0 24-10 54-30 54S30 80 30 56z" fill="#c9915e"/><ellipse cx="60" cy="96" rx="14" ry="12" fill="#f3e0c6"/>${E2(46, 64)}${E2(74, 64)}<ellipse cx="60" cy="90" rx="6" ry="4.6" fill="#2b2118"/><circle cx="40" cy="44" r="3" fill="#f3e0c6"/><circle cx="82" cy="46" r="3" fill="#f3e0c6"/>`,
  murmel: `<ellipse cx="60" cy="82" rx="38" ry="34" fill="#b98a4e"/>${MV('eL', 37, 56, `<circle cx="32" cy="50" r="7" fill="#9a6e3a"/>`)}${MV('eR', 83, 56, `<circle cx="88" cy="50" r="7" fill="#9a6e3a"/>`)}<ellipse cx="60" cy="90" rx="22" ry="18" fill="#e9cf9c"/>${E2(46, 70)}${E2(74, 70)}<ellipse cx="60" cy="82" rx="6" ry="4.4" fill="#2b2118"/><rect x="55" y="88" width="5" height="8" rx="1" fill="#fff" stroke="#2b2118" stroke-width="1.3"/><rect x="60" y="88" width="5" height="8" rx="1" fill="#fff" stroke="#2b2118" stroke-width="1.3"/><path d="M28 104q-6 6 0 10M92 104q6 6 0 10" stroke="#9a6e3a" stroke-width="6" stroke-linecap="round"/>`,
  maulwurf: `<ellipse cx="60" cy="80" rx="40" ry="36" fill="#4a4652"/>${MV('nz', 60, 90, `<ellipse cx="60" cy="90" rx="10" ry="8" fill="#f2a0b0"/>`)}<circle cx="44" cy="70" r="10" fill="none" stroke="#c99a20" stroke-width="3"/><circle cx="76" cy="70" r="10" fill="none" stroke="#c99a20" stroke-width="3"/><path d="M54 70h12" stroke="#c99a20" stroke-width="3"/>${E2(44, 70, 3.4)}${E2(76, 70, 3.4)}${MV('eL lg', 26, 104, `<path d="M22 104q-10 0-12 8" stroke="#f2a0b0" stroke-width="8" stroke-linecap="round" fill="none"/>`)}${MV('eR lg', 94, 104, `<path d="M98 104q10 0 12 8" stroke="#f2a0b0" stroke-width="8" stroke-linecap="round" fill="none"/>`)}`,
  maus: `${MV('eL', 40, 56, `<circle cx="30" cy="44" r="18" fill="#a9a2a8"/><circle cx="30" cy="44" r="10" fill="#f2b6c0"/>`)}${MV('eR', 80, 56, `<circle cx="90" cy="44" r="18" fill="#a9a2a8"/><circle cx="90" cy="44" r="10" fill="#f2b6c0"/>`)}<path d="M60 40c-22 0-32 18-32 36c0 20 14 34 32 34s32-14 32-34c0-18-10-36-32-36z" fill="#bdb6bc"/>${E2(48, 72)}${E2(72, 72)}${MV('nz', 60, 88, `<circle cx="60" cy="88" r="5" fill="#e07a8a"/>`)}<path d="M40 90l-16-2M40 94l-14 4M80 90l16-2M80 94l14 4" stroke="#6d6470" stroke-width="1.6"/>`
};
/* tiap gambar mulai di waktu berbeda supaya tidak bergerak serempak */
const CDLY = () => `--d:-${(Math.random() * 6).toFixed(2)}s`;
const crBody = k => `<g class="cbody c-${CR[k] ? k : 'igel'}">${CR[k] || CR.igel}</g>`;
const critter = (k, size = 88, cls = '') => `<svg class="critter ${cls}" viewBox="0 0 120 120" width="${size}" height="${size}" style="${CDLY()}" aria-hidden="true">${crBody(k)}</svg>`;
/* ---------- benda kartun kecil (avatar) ---------- */
const THING = {
  eichel: `<ellipse cx="60" cy="72" rx="30" ry="34" fill="#c48a3e" stroke="#7a5232" stroke-width="3"/><path d="M26 54q34-28 68 0q0 10-6 12H32q-6-2-6-12z" fill="#7a5232"/><path d="M60 30q2-12 10-14" stroke="#5a3a20" stroke-width="4" fill="none" stroke-linecap="round"/>${E2(50, 76, 4)}${E2(70, 76, 4)}<path d="M52 88q8 6 16 0" stroke="#5a3a20" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  pilz: `<path d="M14 64q0-44 46-44t46 44z" fill="#d6463c"/><circle cx="40" cy="42" r="7" fill="#fff"/><circle cx="74" cy="34" r="6" fill="#fff"/><circle cx="88" cy="54" r="5" fill="#fff"/><path d="M42 64h36v30q0 12-18 12t-18-12z" fill="#f6ead0"/>${E2(52, 80, 4)}${E2(68, 80, 4)}`,
  brezel: `<path d="M30 72q-16-36 14-36q22 0 16 24q-6-24 16-24q30 0 14 36q-12 18-30 0q-18 18-30 0z" fill="none" stroke="#a8622a" stroke-width="12" stroke-linejoin="round"/><g fill="#fff"><circle cx="40" cy="48" r="2"/><circle cx="78" cy="46" r="2"/><circle cx="60" cy="76" r="2"/></g>`
};
const avatarSVG = (k, size = 44) => k === 'fritzi' ? `<svg viewBox="40 0 160 150" width="${size}" height="${size}" aria-hidden="true">${fritzi({ e: 'open', m: 'smile' }, 220).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>` : CR[k] ? critter(k, size) : `<svg class="critter" style="${CDLY()}" viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true"><g class="cbody c-ding">${THING[k] || THING.eichel}</g></svg>`;
const AVATARS = ['fritzi', 'igel', 'fuchs', 'eule', 'hase', 'dachs', 'reh', 'frosch', 'biber', 'murmel', 'schnecke', 'maulwurf', 'maus', 'eichel', 'pilz', 'brezel'];
/* ---------- pemandangan Schwarzwald menurut jam ---------- */
function daypart(h = new Date().getHours()) { return h < 5 ? 'nacht' : h < 11 ? 'morgen' : h < 17 ? 'tag' : h < 20 ? 'abend' : 'nacht' }
const SKY = { morgen: ['#f6dcc8', '#f0c9b4', '#cfd9d2', '#9fb79a', '#6f8f5e', '#4f6f43'], tag: ['#d6e8ec', '#c4dcd8', '#b8cfb4', '#8fae7c', '#6a8e55', '#4a6c3c'], abend: ['#f3c98d', '#e9a878', '#c9a67c', '#8a8a5c', '#5f6e44', '#3f5532'], nacht: ['#25304e', '#2f3c5c', '#3b4a5e', '#2e4636', '#22372a', '#182a20'] };
function pine(x, y, s, c) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-6" width="8" height="14" fill="#5a3f2a"/><path d="M0 -70L22 -30H12L28 -6H-28L-12 -30H-22z" fill="${c}"/></g>` }
function oak(x, y, s, c) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-30" width="12" height="34" rx="3" fill="#6a4a30"/><circle cx="0" cy="-44" r="28" fill="${c}"/><circle cx="-20" cy="-34" r="18" fill="${c}"/><circle cx="20" cy="-34" r="18" fill="${c}"/></g>` }
function haus(x, y, s, night) { const w = night ? '#f8d377' : '#cfe0e3'; return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-50" width="80" height="50" fill="#f6ecd8"/><path d="M-48 -48L0 -88L48 -48z" fill="#b5523a"/><path d="M-40 -50h80M-40 -25h80M-40 -50v50M40 -50v50M0 -50v50M-40 -50l20 25M40 -50l-20 25M-20 -25l-20 25M20 -25l20 25" stroke="#6a4a30" stroke-width="4"/><rect x="-32" y="-44" width="12" height="12" fill="${w}"/><rect x="20" y="-44" width="12" height="12" fill="${w}"/><rect x="-7" y="-22" width="14" height="22" fill="#6a4a30"/></g>` }
function forestScene(p = daypart(), withFritzi = true) {
  const c = SKY[p], n = p === 'nacht';
  const stars = n ? Array.from({ length: 18 }, (_, i) => `<circle cx="${(i * 97) % 800}" cy="${(i * 53) % 150 + 10}" r="${i % 3 ? 1.5 : 2.4}" fill="#fff" opacity=".8"/>`).join('') : '';
  const sun = n ? `<circle cx="660" cy="70" r="30" fill="#f4ecd0"/><circle cx="674" cy="62" r="26" fill="${c[0]}"/>` : `<circle cx="${p === 'abend' ? 620 : p === 'morgen' ? 150 : 660}" cy="${p === 'abend' ? 150 : 80}" r="38" fill="${p === 'abend' ? '#f6a85a' : '#fbe6a6'}"/>`;
  const mist = p === 'morgen' ? `<path d="M0 210q200-20 400 0t400 0v20H0z" fill="#fff" opacity=".45"/><path d="M0 250q200-14 400 0t400 0v14H0z" fill="#fff" opacity=".35"/>` : '';
  const far = Array.from({ length: 12 }, (_, i) => pine(30 + i * 70, 236 + (i % 2) * 6, .9 + (i % 3) * .12, c[2])).join('');
  const mid = Array.from({ length: 8 }, (_, i) => i === 3 ? '' : pine(40 + i * 110, 290 + (i % 2) * 8, 1.25, c[4])).join('') + oak(380, 300, 1.2, c[3]);
  const lantern = (p === 'abend' || n) ? `<g transform="translate(560 300)"><path d="M0 0v-46" stroke="#4a3626" stroke-width="5"/><circle cx="0" cy="-54" r="22" fill="#f8d377" opacity=".3"/><rect x="-9" y="-64" width="18" height="20" rx="3" fill="#f8d377" stroke="#4a3626" stroke-width="3"/></g>` : '';
  const leaves = p !== 'nacht' ? `<g fill="#d98a3a" opacity=".85"><path d="M120 120q8-6 14 0q-6 8-14 0z"/><path d="M520 90q8-6 14 0q-6 8-14 0z" fill="#c8662f"/><path d="M300 160q8-6 14 0q-6 8-14 0z" fill="#e0b04a"/></g>` : '';
  const shroom = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-4" y="-10" width="8" height="12" rx="3" fill="#f6ead0"/><path d="M-12 -8q12-18 24 0z" fill="#d6463c"/><circle cx="-3" cy="-12" r="2" fill="#fff"/><circle cx="5" cy="-11" r="1.6" fill="#fff"/></g>`;
  return `<svg class="scene" viewBox="0 0 800 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="800" height="360" fill="${c[0]}"/><rect y="110" width="800" height="250" fill="${c[1]}"/>${stars}${sun}
  <path d="M0 230q120-70 240-30t260-40t300 30v200H0z" fill="${c[2]}"/>${far}${mist}
  <path d="M0 290q160-40 320-10t480-20v100H0z" fill="${c[3]}"/>${haus(640, 296, .9, n || p === 'abend')}${mid}
  <path d="M0 360V320q140-26 300-6q60 8 120 0q120-16 380 10v36z" fill="${c[5]}"/>
  <path d="M260 360q30-30 90-34q70-4 120-30" fill="none" stroke="${n ? '#4b6a8c' : '#8fc0d4'}" stroke-width="14" stroke-linecap="round" opacity=".85"/>
  ${lantern}${shroom(470, 340)}${shroom(492, 344)}${shroom(110, 336)}${leaves}</svg>`
}
