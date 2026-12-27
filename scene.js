'use strict';
/* Pemandangan besar Schwarzwald musim gugur (layar pembuka, beranda, Hutanku). Warna berubah pagi/siang/sore/malam. */
const VPAL = {
  morgen: { sky: '#f8e3cf', sky2: '#f3d3bd', sun: '#fbe3a2', far: '#cfdcc6', far2: '#b9cdb0', mid: '#9dbb8c', near: '#7aa36a', ground: '#5f8a4f', deep: '#3f6236', river: '#dff0ee', tree: ['#6f9a5e', '#5c8a4e', '#e2a24a', '#d27a3a'], trunk: '#6a4a30', ink: '#2e2a22' },
  tag: { sky: '#e6efd8', sky2: '#dbe8cc', sun: '#f7ecc0', far: '#c9dcbc', far2: '#b3cda4', mid: '#94b985', near: '#78a568', ground: '#5d8c4f', deep: '#3e6634', river: '#e3f1ec', tree: ['#6c9b5c', '#578a4b', '#e5a849', '#d47c38'], trunk: '#6a4a30', ink: '#2e2a22' },
  abend: { sky: '#f6d2a2', sky2: '#f1bf8c', sun: '#f39b57', far: '#d9b98c', far2: '#c3a77c', mid: '#9aa877', near: '#7a925c', ground: '#5c7847', deep: '#3d5532', river: '#f6dfc4', tree: ['#6e8f56', '#566f42', '#e39140', '#c2602f'], trunk: '#5a3f2a', ink: '#2e2a22' },
  nacht: { sky: '#1b3a3a', sky2: '#1f4342', sun: '#f2ead0', far: '#24504b', far2: '#20463f', mid: '#1d3f37', near: '#18362f', ground: '#132c26', deep: '#0e211c', river: '#3f6f6c', tree: ['#245247', '#1c443b', '#6b5a36', '#5e4a32'], trunk: '#2c2620', ink: '#eef3e8' }
};
const vrnd = s => () => (s = s * 16807 % 2147483647) / 2147483647;
function vPine(x, y, s, c) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-4" width="6" height="12" fill="#5a3f2a"/><path d="M0-78L16-52H8L22-30H11L28-6H-28L-11-30H-22L-8-52H-16z" fill="${c}"/></g>` }
function vRound(x, y, s, c, t) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-34" width="8" height="38" rx="3" fill="${t}"/><ellipse cx="0" cy="-58" rx="30" ry="36" fill="${c}"/><path d="M-14-62q6-6 12 0M2-48q6-6 12 0M-10-40q6-6 12 0" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none" stroke-linecap="round"/></g>` }
function vFern(x, y, s, c) { let p = ''; for (let i = 0; i < 7; i++) { const a = -70 + i * 22; p += `<path d="M0 0q${Math.sin(a * Math.PI / 180) * 18} -30 ${Math.sin(a * Math.PI / 180) * 34} ${-Math.cos(a * Math.PI / 180) * 44}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>` } return `<g transform="translate(${x} ${y}) scale(${s})">${p}</g>` }
function vFlowers(x, y, c = '#fff8ea') { return `<g transform="translate(${x} ${y})" fill="${c}"><circle r="3.4"/><circle cx="7" cy="-3" r="3.4"/><circle cx="3" cy="5" r="3.4"/><circle cx="-6" cy="4" r="2.6"/><circle cx="1" cy="0" r="1.4" fill="#e9b949"/></g>` }
function vShroom(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-11" width="8" height="12" rx="3" fill="#f6ead0"/><path d="M-13-9q13-19 26 0z" fill="#d6463c"/><circle cx="-4" cy="-13" r="2" fill="#fff"/><circle cx="5" cy="-12" r="1.6" fill="#fff"/></g>` }
function vLeaf(x, y, r, c) { return `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0q7-8 14 0q-7 8-14 0z" fill="${c}"/>` }
/* Fritzi di posisi tertentu (kaki di y) */
function vFritzi(cx, footY, w, key = 'hallo', cls = '') { const s = scene(SCENES[key] ? key : 'hallo', w, cls); const h = w * 1.25; return s.replace('<svg ', `<svg x="${cx - w / 2}" y="${footY - h * .955}" `) }
/* W=400; H = tinggi viewBox. opsi: fz (adegan Fritzi atau false), branch (Fritzi di dahan), seed */
function vista(p = daypart(), H = 360, o = {}) {
  const c = VPAL[p], n = p === 'nacht', r = vrnd(o.seed || 11), W = 400, g = [];
  const hz = H * .5;           /* garis cakrawala */
  g.push(`<rect width="${W}" height="${H}" fill="${c.sky}"/><rect y="${hz * .55}" width="${W}" height="${H}" fill="${c.sky2}"/>`);
  if (n) for (let i = 0; i < 26; i++) g.push(`<circle cx="${(r() * W).toFixed(1)}" cy="${(r() * hz * .8).toFixed(1)}" r="${(r() * 1.4 + .6).toFixed(1)}" fill="#fff" opacity="${(.4 + r() * .5).toFixed(2)}"/>`);
  const sx = o.sunX ?? 300, sy = o.sunY ?? hz * .42, sr = Math.min(64, H * .09 + 18);
  g.push(n ? `<circle cx="${sx}" cy="${sy}" r="${sr * 1.5}" fill="#f2ead0" opacity=".08"/><circle cx="${sx}" cy="${sy}" r="${sr}" fill="${c.sun}"/>` : `<circle cx="${sx}" cy="${sy}" r="${sr * 1.35}" fill="${c.sun}" opacity=".35"/><circle cx="${sx}" cy="${sy}" r="${sr}" fill="${c.sun}"/>`);
  if (!n) g.push(`<g fill="#fff" opacity=".7"><ellipse cx="${70}" cy="${hz * .35}" rx="34" ry="9"/><ellipse cx="${92}" cy="${hz * .32}" rx="22" ry="10"/></g>`);
  /* bukit jauh + deretan cemara */
  g.push(`<path d="M0 ${hz}Q60 ${hz - 40} 130 ${hz - 18}T260 ${hz - 30}T400 ${hz - 14}V${H}H0z" fill="${c.far}"/>`);
  for (let i = 0; i < 16; i++) g.push(vPine(i * 27 + r() * 10, hz + 8 + r() * 8, .5 + r() * .25, c.far2));
  g.push(`<path d="M0 ${hz + 34}Q100 ${hz + 6} 200 ${hz + 26}T400 ${hz + 20}V${H}H0z" fill="${c.mid}"/>`);
  for (let i = 0; i < 9; i++) { const x = i * 48 + r() * 14, y = hz + 48 + r() * 10; g.push(i % 3 === 1 ? vRound(x, y, .62, c.tree[2 + (i % 2)], c.trunk) : vPine(x, y, .85 + r() * .2, c.tree[i % 2])) }
  if (o.haus !== false) g.push(`<g transform="translate(330 ${hz + 52}) scale(.42)"><rect x="-40" y="-50" width="80" height="50" fill="#f6ecd8"/><path d="M-48-48L0-88L48-48z" fill="#b5523a"/><path d="M-40-50h80M-40-25h80M0-50v50" stroke="#6a4a30" stroke-width="4"/><rect x="-32" y="-44" width="12" height="12" fill="${n ? '#f8d377' : '#cfe0e3'}"/><rect x="20" y="-44" width="12" height="12" fill="${n ? '#f8d377' : '#cfe0e3'}"/></g>`);
  if (p === 'morgen') g.push(`<path d="M0 ${hz + 40}q100-10 200 0t200 0v10H0z" fill="#fff" opacity=".45"/>`);
  /* lembah dekat dengan sungai berliku */
  const gy = hz + 70;
  g.push(`<path d="M0 ${gy}Q120 ${gy - 18} 220 ${gy}T400 ${gy - 6}V${H}H0z" fill="${c.near}"/>`);
  const rv = `M196 ${gy + 4}C232 ${gy + 40} 150 ${gy + (H - gy) * .35} 168 ${gy + (H - gy) * .55}S250 ${gy + (H - gy) * .8} 222 ${H + 4}`;
  g.push(`<path d="${rv}" stroke="${c.river}" stroke-width="${Math.min(30, (H - gy) * .1 + 8)}" fill="none" stroke-linecap="round"/><path d="${rv}" stroke="${c.river}" stroke-width="${Math.min(56, (H - gy) * .2 + 14)}" fill="none" stroke-linecap="round" opacity=".55"/>`);
  g.push(`<g stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75" fill="none"><path d="M180 ${gy + (H - gy) * .5}q8-4 16 0"/><path d="M204 ${gy + (H - gy) * .78}q9-4 18 0"/></g>`);
  /* tepi kiri & kanan: pohon besar */
  g.push(`<path d="M0 ${gy + 20}Q70 ${gy + 6} 130 ${gy + 40}Q150 ${H * .8} 120 ${H}H0z" fill="${c.ground}"/><path d="M400 ${gy + 10}Q320 ${gy + 18} 280 ${gy + 60}Q262 ${H * .82} 296 ${H}H400z" fill="${c.ground}"/>`);
  g.push(vPine(26, gy + 70, 1.5, c.tree[0]), vRound(88, gy + 64, 1.05, c.tree[3], c.trunk), vPine(372, gy + 60, 1.35, c.tree[1]), vRound(318, gy + 74, 1.15, c.tree[2], c.trunk));
  if (H > 500) g.push(vPine(52, gy + 170, 1.9, c.tree[1]), vRound(350, gy + 190, 1.4, c.tree[3], c.trunk), vRound(-6, gy + 230, 1.3, c.tree[2], c.trunk));
  g.push(`<path d="M0 ${H - 34}Q110 ${H - 58} 200 ${H - 30}T400 ${H - 40}V${H}H0z" fill="${c.deep}"/>`);
  g.push(vFern(30, H - 22, 1, n ? '#2f5a46' : '#4f7a44'), vFern(372, H - 18, 1.1, n ? '#2f5a46' : '#4f7a44'));
  for (let i = 0; i < 6; i++) g.push(vFlowers(20 + r() * 110, gy + 60 + r() * (H - gy - 90), n ? '#dfe8c9' : '#fff8ea'), vFlowers(280 + r() * 110, gy + 70 + r() * (H - gy - 100), n ? '#dfe8c9' : '#fff8ea'));
  g.push(vShroom(140, H - 44, 1.1), vShroom(156, H - 40, .8), vShroom(262, H - 46, 1));
  if (!n) for (let i = 0; i < 9; i++) g.push(vLeaf(r() * W, 20 + r() * (H - 60), r() * 360, ['#e2a24a', '#d27a3a', '#c8662f', '#e9c36a'][i % 4]));
  if (n) for (let i = 0; i < 12; i++) g.push(`<circle cx="${(r() * W).toFixed(0)}" cy="${(gy + r() * (H - gy - 30)).toFixed(0)}" r="2.2" fill="#f6e27a" opacity="${(.5 + r() * .5).toFixed(2)}"/>`);
  if (n || p === 'abend') g.push(`<g transform="translate(262 ${gy + 28})"><path d="M0 0v-40" stroke="#4a3626" stroke-width="4"/><circle cx="0" cy="-46" r="20" fill="#f8d377" opacity=".25"/><rect x="-8" y="-56" width="16" height="18" rx="3" fill="#f8d377" stroke="#4a3626" stroke-width="3"/></g>`);
  /* dahan + Fritzi */
  if (o.fz !== false) {
    const by = o.branchY ?? H * .62, bx = o.branchX ?? 150;
    g.push(`<path d="M${W + 10} ${by - 26}C${W - 80} ${by - 8} ${bx + 80} ${by + 2} ${bx - 30} ${by + 6}" stroke="#6a4a30" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M${bx + 90} ${by - 2}q20 14 40 22" stroke="#6a4a30" stroke-width="7" fill="none" stroke-linecap="round"/>`);
    [[bx - 14, by - 4, -30, '#5f8a4f'], [bx + 20, by + 10, 40, '#7aa36a'], [bx + 120, by + 16, 70, '#e2a24a'], [bx + 160, by - 30, -40, '#5f8a4f'], [bx + 60, by - 14, -60, '#d27a3a'], [W - 20, by - 44, -10, '#7aa36a']].forEach(([x, y, a, col]) => g.push(`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0q11-12 22 0q-11 12-22 0z" fill="${col}" stroke="#3f6236" stroke-width="1.2"/>`));
    g.push(vFritzi(o.fzX ?? bx + 110, by + 2, o.fzW ?? Math.min(150, H * .34), o.fz || 'hallo', 'vfz'));
  }
  return `<svg class="vista" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" style="position:absolute;top:0;left:0;width:100%;height:100%;display:block;z-index:0" aria-hidden="true">${g.join('')}</svg>`
}
/* gelombang bawah untuk header berwarna */
const wave = (c, op = 1) => `<svg class="wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22Q70 0 150 16T300 14T400 8V40H0z" fill="${c}" opacity="${op}"/></svg>`;
/* ilustrasi kecil */
const SPROUT = `<svg viewBox="0 0 120 110" width="96" height="88" aria-hidden="true"><ellipse cx="60" cy="96" rx="44" ry="12" fill="#6a4a30"/><g class="swy"><path d="M60 92V52" stroke="#4f7a44" stroke-width="5" stroke-linecap="round"/><path d="M60 62C40 62 26 50 26 30c20 0 34 12 34 32z" fill="#7aa36a"/><path d="M60 54c4-22 20-34 40-34c0 22-16 34-40 34z" fill="#5f8a4f"/><path d="M60 62C46 56 38 46 34 36M62 52c10-12 20-20 30-26" stroke="#3f6236" stroke-width="2" fill="none" opacity=".5"/></g></svg>`;
const ENVELOPE = `<svg class="envl" viewBox="0 0 120 90" width="100" height="76" aria-hidden="true"><rect x="8" y="14" width="104" height="66" rx="6" fill="#fbf3e2" stroke="#d9c6a4" stroke-width="2"/><path d="M8 18l52 36 52-36" fill="none" stroke="#d9c6a4" stroke-width="2"/><circle cx="60" cy="54" r="9" fill="#c8483a"/><path d="M56 54h8M60 50v8" stroke="#fbe0c8" stroke-width="2"/></svg>`;
