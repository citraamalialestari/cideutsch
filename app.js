/* Deutsch A1–B1 · logika aplikasi */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const S={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const IC='<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const CHEV='<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>';
const say=(t,cls='')=>`<button class="say ${cls}" data-say="${esc(strip(t))}" aria-label="Dengarkan">${IC}</button>`;
const col=s=>String(s).replace(/\{([mfnp])\|([^}]*)\}/g,(_,g,t)=>`<span class="${{m:'der',f:'die',n:'das',p:'pl'}[g]}">${t}</span>`);
const lvb=l=>`<span class="lv ${l}">${l}</span>`;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
window.toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',3800)};
const tbl=(h,rows)=>`<thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows}</tbody>`;
const exRow=e=>`<div class="ex">${say(e[0])}<div class="de">${e[0]}</div><div class="b">${e[1]||''}</div><div class="m">${e[2]||''}</div></div>`;

/* ---------- ikon brand ---------- */
$('#brand-ic').src=document.querySelector('link[rel=apple-touch-icon]').href;

/* ---------- statistik ---------- */
let ST=S.get('dz-stats',{t:0,c:0,days:{}});
function streak(){let n=0,d=new Date();const k=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
 if(!ST.days[k(d)])d.setDate(d.getDate()-1);
 while(ST.days[k(d)]){n++;d.setDate(d.getDate()-1)}return n}
function record(ok){ST.t++;if(ok)ST.c++;ST.days[today()]=(ST.days[today()]||0)+1;S.set('dz-stats',ST)}
function statsHTML(){const acc=ST.t?Math.round(ST.c/ST.t*100):0;
 return `<div class="stat t-peach"><b>${streak()}</b><span>hari beruntun</span></div><div class="stat t-mint"><b>${ST.t}</b><span>soal dikerjakan</span></div><div class="stat t-lav"><b>${acc}%</b><span>akurasi</span></div>`}

/* ---------- sapaan ---------- */
function greet(){const h=new Date().getHours();return h>=5&&h<11?['Guten Morgen!','GUU-ten MOR-gen']:h>=11&&h<18?['Guten Tag!','GUU-ten taak']:['Guten Abend!','GUU-ten AA-bent']}

/* ---------- COVER ---------- */
{const g=greet();$('#cv-greet').textContent=g[0];$('#cv-baca').textContent=g[1];$('#cv-streak').textContent='Hari beruntun: '+streak();
 const close=()=>{$('#cover').classList.add('out');Suara.speak(g[0],false);setTimeout(()=>$('#cover').style.display='none',500)};
 $('#cv-go').onclick=close;$('#cover').addEventListener('click',e=>{if(e.target.id==='cover')close()});
 $('#set-cover').onclick=()=>{$('#set').classList.remove('on');const c=$('#cover');c.style.display='flex';requestAnimationFrame(()=>c.classList.remove('out'))};}

/* ---------- BERANDA ---------- */
function renderHome(){$('#hm-greet').textContent=greet()[0];$('#hm-stats').innerHTML=statsHTML();}
$('#hm-levels').innerHTML=LEVELS.map(l=>`<div class="box tint t-${{A1:'sky',A2:'butter',B1:'lav'}[l.lv]}" style="margin:0"><h3>${lvb(l.lv)} ${l.n}</h3><p>${l.d}</p><ul class="can">${l.c.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
$('#hm-exam').innerHTML=EXAM.map(e=>`<div class="box"><h3>${lvb(e.lv)} ${e.n}</h3><div class="scroll"><table class="stack">${tbl(['Bagian','Durasi','Isi'],e.p.map(p=>`<tr><td><b>${p[0]}</b></td><td>${p[1]}</td><td>${p[2]}</td></tr>`).join(''))}</table></div></div>`).join('')+`<p class="m">Sumber: halaman informasi ujian Goethe-Institut (goethe.de). Contoh soal resmi (Übungssatz) bisa diunduh gratis di sana.</p>`;

/* ---------- PELAFALAN ---------- */
$('#lf-alpha').innerHTML=ALFABET.map(a=>`<button class="letter" data-say="${esc(LETTER_SAY[a[0]])}"><b>${a[0]}</b><span>${a[1]}</span></button>`).join('');
$('#lf-sounds').innerHTML=SOUNDS.map(s=>`<div class="box"><h3>${s.t}</h3><p>${s.x}</p><div class="words">${s.w.map(w=>`<div class="word">${say(w[0])}<div><b>${w[0]}</b> <span class="b">${w[1]}</span><small>${w[2]}</small></div></div>`).join('')}</div></div>`).join('');
$('#lf-zahl').innerHTML=ZAHLREGELN.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('');

/* angka → kata */
const U=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'];
const T=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
const u100=n=>n<20?U[n]:(n%10?(n%10===1?'ein':U[n%10])+'und':'')+T[Math.floor(n/10)];
const u1000=n=>{const h=Math.floor(n/100),r=n%100;return (h?(h===1?'ein':U[h])+'hundert':'')+(r?u100(r):(h?'':'null'))};
const numDe=n=>{n=Math.floor(n);if(n<1000)return n===0?'null':u1000(n);const th=Math.floor(n/1000),r=n%1000;return (th===1?'ein':u1000(th))+'tausend'+(r?u1000(r):'')};
const ORD={1:'ersten',3:'dritten',7:'siebten',8:'achten'};
const ordDe=n=>ORD[n]||(n<20?numDe(n)+'ten':numDe(n)+'sten');
const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const hourW=h=>{h=((h-1)%12+12)%12+1;return h===1?'eins':U[h]};
function uhrDe(h,m){const n=hourW(h+1),c=hourW(h);
 return m===0?(h===1?'ein':hourW(h))+' Uhr':m===15?'Viertel nach '+c:m===30?'halb '+n:m===45?'Viertel vor '+n:m<25?numDe(m)+' nach '+c:m===25?'fünf vor halb '+n:m===35?'fünf nach halb '+n:numDe(60-m)+' vor '+n}
const hhmm=(h,m)=>h+':'+String(m).padStart(2,'0');
const preisDe=(e,c)=>(e===1?'ein':numDe(e))+' Euro'+(c?' '+numDe(c):'');
$('#nz-go').onclick=()=>{const v=parseInt($('#nz-in').value,10);if(isNaN(v)||v<0||v>999999){toast('Masukkan angka 0 sampai 999999');return}const w=numDe(v);$('#nz-out').innerHTML=`${say(w)} ${w}`;Suara.speak(w)};
/* generator dengar */
function gen(kind){
 if(kind==='zahl'){let n=Math.random()<.6?rnd(21,99):rnd(100,999);if(n%10===0)n++;return{say:numDe(n),ans:String(n),n}}
 if(kind==='uhr'){const h=rnd(1,12),m=pick([0,5,10,15,20,25,30,35,40,45,50,55]);return{say:'Es ist '+uhrDe(h,m)+'.',ans:hhmm(h,m),h,m}}
 if(kind==='datum'){const d=rnd(1,28),mo=rnd(0,11);return{say:'am '+ordDe(d)+' '+MON[mo],ans:d+'. '+MON[mo],d,mo}}
 if(kind==='preis'){const e=rnd(1,49),c=rnd(10,99);return{say:preisDe(e,c),ans:e+','+String(c).padStart(2,'0')+' €',e,c}}
 if(kind==='tel'){const ds=[0,1,rnd(5,7),rnd(0,9)].concat(Array.from({length:7},()=>rnd(0,9)));return{say:ds.map(d=>d===2?'zwo':U[d]).join(', '),ans:ds.slice(0,4).join('')+' '+ds.slice(4).join(''),ds}}
}
let HZ=null;
$$('[data-hz]').forEach(b=>b.onclick=()=>{HZ=gen(b.dataset.hz);$('#hz-box').style.display='block';$('#hz-ans').textContent='';Suara.speak(HZ.say)});
$('#hz-again').onclick=()=>HZ&&Suara.speak(HZ.say);
$('#hz-show').onclick=()=>{if(HZ)$('#hz-ans').innerHTML=`${esc(HZ.ans)}<br><small class="m" style="font-size:16px">${esc(HZ.say)}</small>`};
/* buchstabieren */
const spellSay=w=>{let out=[],a=[...w.toUpperCase()];for(let i=0;i<a.length;i++){const c=a[i];if(c===' ')continue;if(a[i+1]===c){out.push('Doppel-'+(LETTER_SAY[c]||c));i++}else out.push(LETTER_SAY[c]||c)}return out.join(', ')};
let BS='';
const bsPlay=slow=>{if(!BS){toast('Tekan "Nama baru" dulu');return}Suara.speak(spellSay(BS),slow)};
$('#bs-new').onclick=()=>{BS=pick(NAMEN);$('#bs-in').value='';$('#bs-fb').textContent='Dengarkan…';bsPlay(true)};
$('#bs-play').onclick=()=>bsPlay(false);$('#bs-slow').onclick=()=>bsPlay(true);
$('#bs-check').onclick=()=>{if(!BS)return;const ok=$('#bs-in').value.trim().toLowerCase()===BS.toLowerCase();$('#bs-fb').innerHTML=ok?`<span style="color:var(--ok)">Richtig! ${esc(BS)}</span>`:`<span style="color:var(--bad)">Belum tepat. Jawaban: ${esc(BS)}</span> · ${esc(spellSay(BS))}`};
$('#bs-own-go').onclick=()=>{const w=$('#bs-own').value.trim();if(!w)return;const s=spellSay(w);$('#bs-own-out').textContent=s;Suara.speak(s,true)};

/* ---------- GRAMMAR ---------- */
let grLv=S.get('dz-grlv','');
function chips(el,cur,set){const L=['','A1','A2','B1'];$(el).innerHTML=L.map(l=>`<button class="chip" data-v="${l}" aria-pressed="${l===cur}">${l||'Semua'}</button>`).join('');$(el).onclick=e=>{const b=e.target.closest('.chip');if(b)set(b.dataset.v)}}
function renderGrammar(){chips('#gr-lv',grLv,v=>{grLv=v;S.set('dz-grlv',v);renderGrammar()});
 $('#gr-list').innerHTML=GRAMMAR.filter(g=>!grLv||g.lv===grLv).map(g=>`<details class="card" id="${g.id}"><summary>${lvb(g.lv)}<span class="tt"><b>${g.t}</b><span>${g.st}</span></span>${CHEV}</summary><div class="cbody">
  <div class="rumus"><b>Rumus:</b> ${col(g.r)}</div>
  <div class="scroll"><table class="stack">${tbl(g.tb.h,g.tb.r.map(r=>`<tr>${r.map(c=>`<td>${col(c)}</td>`).join('')}</tr>`).join(''))}</table></div>
  <div class="lbl"><i class="t-mint">Santai (du)</i></div>${g.s.map(exRow).join('')}
  <div class="lbl"><i class="t-sky">Formal (Sie)</i></div>${g.f.map(exRow).join('')}
  <div class="lbl"><i class="t-pink">Kesalahan umum penutur Indonesia</i></div>${g.e.map(e=>`<div class="err"><s>✗ ${e[0]}</s><span class="ok">✓ ${e[1]} ${say(e[1])}</span><span class="m">${col(e[2])}</span></div>`).join('')}
  ${g.tip?`<div class="tip"><b>Tips:</b> ${col(g.tip)}</div>`:''}</div></details>`).join('')}

/* ---------- KOSAKATA ---------- */
const ART={der:'déér',die:'dii',das:'das'};
const plural=(w)=>{const p=w[3];if(p==='Sg.')return'<span class="m">tanpa jamak</span>';if(p==='Pl.')return'<span class="m">hanya jamak</span>';return p};
const nounHTML=w=>w[3]==='Pl.'?`<span class="pl">die ${w[2]}</span>`:`<span class="${w[1]}">${w[1]} ${w[2]}</span>`;
const nounSay=w=>(w[3]==='Pl.'?'die ':w[1]+' ')+w[2];
let vkTop=S.get('dz-vktop',VOCAB[0].id),vkLv='',vkQ='';
function renderVocab(){
 $('#vk-top').innerHTML=VOCAB.map(t=>`<button class="chip" data-v="${t.id}" aria-pressed="${t.id===vkTop&&!vkQ}">${t.t}</button>`).join('');
 chips('#vk-lv',vkLv,v=>{vkLv=v;renderVocab()});
 const q=vkQ.toLowerCase();
 let rows=[];const topics=q?VOCAB:VOCAB.filter(t=>t.id===vkTop);
 topics.forEach(t=>t.w.forEach(w=>{if(vkLv&&w[w.length-1]!==vkLv)return;const de=w[0]==='n'?nounSay(w):w[1];
  if(q&&!(de.toLowerCase().includes(q)||w[w[0]==='n'?5:4].toLowerCase().includes(q)))return;rows.push([t,w])}));
 const tp=topics.length===1?topics[0]:null;
 $('#vk-ex').innerHTML=tp?`<div class="grid2"><div class="box t-mint tint"><div class="lbl" style="margin-top:0">Santai</div>${tp.s.map(exRow).join('')}</div><div class="box t-sky tint"><div class="lbl" style="margin-top:0">Formal</div>${tp.f.map(exRow).join('')}</div></div>`:'';
 $('#vk-tab').innerHTML=tbl(['Kata','Jamak / Perfekt','Cara baca','Arti','Level'],rows.map(([t,w])=>{
  if(w[0]==='n')return`<tr><td>${say(nounSay(w))} ${nounHTML(w)}</td><td>${plural(w)}</td><td class="b">${w[3]==='Pl.'?'dii':ART[w[1]]} ${esc(w[4])}</td><td>${esc(w[5])}</td><td>${lvb(w[6])}</td></tr>`;
  if(w[0]==='v')return`<tr><td>${say(w[1]+'. '+w[2])} <b>${esc(w[1])}</b></td><td>${esc(w[2])}</td><td class="b">${esc(w[3])}</td><td>${esc(w[4])}</td><td>${lvb(w[5])}</td></tr>`;
  return`<tr><td>${say(w[1])} <b>${esc(w[1])}</b></td><td></td><td class="b">${esc(w[3])}</td><td>${esc(w[4])}</td><td>${lvb(w[5])}</td></tr>`}).join('')||'<tr><td colspan="5">Tidak ada kata yang cocok.</td></tr>');
 $('#vk-n').textContent=rows.length+' kata'+(q?' (pencarian di semua topik)':'');
}
$('#vk-top').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;vkTop=b.dataset.v;vkQ='';$('#vk-q').value='';S.set('dz-vktop',vkTop);renderVocab()};
$('#vk-q').oninput=e=>{vkQ=e.target.value.trim();renderVocab()};

/* ---------- SANTAI VS FORMAL ---------- */
$('#fm-dusie').innerHTML=tbl(['','Santai (du)','Formal (Sie)'],DUSIE.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join(''));
$('#fm-brief').innerHTML=tbl(['','Santai (teman)','Semi-formal (kenal)','Formal (resmi)'],BRIEF.map(r=>`<tr><td><b>${r[0]}</b></td><td>${say(r[1])} ${r[1]}</td><td>${say(r[2])} ${r[2]}</td><td>${say(r[3])} ${r[3]}</td></tr>`).join(''));
$('#fm-paare').innerHTML=tbl(['Santai','Sopan','Arti'],PAARE.map(r=>`<tr><td>${say(r[0])} ${r[0]}</td><td>${say(r[1])} <b>${r[1]}</b></td><td>${r[2]}</td></tr>`).join(''));

/* ---------- SPRECHEN ---------- */
$('#sp-list').innerHTML=SPRECHEN.map((s,i)=>`<details class="card"><summary>${lvb(s.lv)}<span class="tt"><b>${s.t}</b></span>${CHEV}</summary><div class="cbody"><p style="margin-top:12px">${s.x}</p>${s.cards?`<div class="kcard" id="kc"><small>Tekan tombol untuk kartu</small><div class="big" id="kc-w">–</div></div><div class="row"><button class="btn soft" id="kc-new">Kartu baru</button><button class="btn" id="kc-tm">Timer 1 menit</button></div>`:''}${s.ex.map(exRow).join('')}</div></details>`).join('');
$('#sp-rm').innerHTML=REDEMITTEL.map(exRow).join('');
document.addEventListener('click',e=>{if(e.target.id==='kc-new'){const k=pick(KARTEN);const w=pick(k.w);$('#kc').querySelector('small').textContent='Thema: '+k.t;$('#kc-w').innerHTML=`${say(w)} ${w}`}if(e.target.id==='kc-tm'){setTimer(60);startTimer();window.scrollTo({top:0,behavior:'smooth'})}});
/* timer */
let tmTotal=60,tmLeft=60,tmInt=null;
const PRE=[[60,'1 menit'],[90,'1,5 menit'],[120,'2 menit'],[180,'3 menit'],[240,'4 menit'],[900,'15 menit']];
$('#tm-pre').innerHTML=PRE.map(p=>`<button class="chip" data-t="${p[0]}">${p[1]}</button>`).join('');
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function drawT(){$('#tm-clock').textContent=fmt(tmLeft);$('#tm-bar').style.width=((tmTotal-tmLeft)/tmTotal*100)+'%';$('#tm-go').textContent=tmInt?'Jeda':'Mulai'}
function setTimer(s){clearInterval(tmInt);tmInt=null;tmTotal=tmLeft=s;drawT()}
function beep(){try{const A=window.AudioContext||window.webkitAudioContext;const a=new A();[0,.25,.5].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.2,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.2);o.start(a.currentTime+t);o.stop(a.currentTime+t+.2)})}catch(e){}if(navigator.vibrate)navigator.vibrate(300)}
function startTimer(){if(tmInt){clearInterval(tmInt);tmInt=null;drawT();return}if(tmLeft<=0)tmLeft=tmTotal;tmInt=setInterval(()=>{tmLeft--;if(tmLeft<=0){clearInterval(tmInt);tmInt=null;tmLeft=0;beep();toast('Waktu habis!')}drawT()},1000);drawT()}
$('#tm-pre').onclick=e=>{const b=e.target.closest('[data-t]');if(b)setTimer(+b.dataset.t)};
$('#tm-go').onclick=startTimer;$('#tm-reset').onclick=()=>setTimer(tmTotal);drawT();

/* ---------- SCHREIBEN ---------- */
$('#sc-form').innerHTML=FORMULAR.map(f=>`<div><small>${say(f[0],'sm')} ${f[0]} · ${f[1]}</small>${say(f[2])} <b>${f[2]}</b></div>`).join('');
$('#sc-list').innerHTML=SCHREIBEN.map((s,i)=>`<div class="box"><h3>${lvb(s.lv)} ${s.t}</h3><p>${s.x}</p><p><b>Tugas:</b> ${s.task}</p><div class="row"><button class="btn soft" data-model="${i}">Lihat contoh jawaban</button></div><div class="model" id="model-${i}" hidden></div></div>`).join('');
$('#sc-list').onclick=e=>{const b=e.target.closest('[data-model]');if(!b)return;const i=b.dataset.model,m=$('#model-'+i);if(m.hidden){m.innerHTML=`<div class="row" style="margin-bottom:8px">${say(SCHREIBEN[i].model)} <span class="m">${SCHREIBEN[i].model.split(/\s+/).length} kata</span></div>${esc(SCHREIBEN[i].model)}`;m.hidden=false;b.textContent='Sembunyikan contoh'}else{m.hidden=true;b.textContent='Lihat contoh jawaban'}};
$('#sc-konn').innerHTML=tbl(['Kata','Arti','Susunan kata','Level'],KONNEKTOREN.map(k=>`<tr><td><b>${k[0]}</b></td><td>${k[1]}</td><td>${k[2]}</td><td>${k[3]}</td></tr>`).join(''));
{const pad=$('#sc-pad'),cnt=()=>{const n=pad.value.trim()?pad.value.trim().split(/\s+/).length:0,t=+$('#sc-target').value;$('#sc-count').innerHTML=`${n} / ${t} kata ${n>=t?'<span style="color:var(--ok)">✓</span>':''}`};
 pad.value=S.get('dz-draft','');pad.oninput=()=>{S.set('dz-draft',pad.value);cnt()};$('#sc-target').onchange=cnt;cnt();}

/* ---------- LESEN & HÖREN ---------- */
$('#lh-str').innerHTML=STRATEGI.map(s=>`<p><b>${s[0]}.</b> ${s[1]}</p>`).join('');
$('#lh-sig').innerHTML=tbl(['Kata','Arti'],SIGNAL.map(s=>`<tr><td>${say(s[0])} <b>${s[0]}</b></td><td>${s[1]}</td></tr>`).join(''));
$('#lh-ans').innerHTML=ANSAGEN.map((a,i)=>`<div class="box"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${lvb(a.lv)} ${a.p}</h3><div class="row"><button class="btn main" data-an="${i}">Putar</button><button class="btn" data-an="${i}" data-slow="1">Pelan</button></div></div>
 <p style="margin-top:10px"><b>${a.q}</b></p><div class="opts">${shuffle(a.o.map((o,k)=>[o,k])).map(([o,k])=>`<button class="opt" data-ai="${i}" data-k="${k}">${o}</button>`).join('')}</div>
 <div class="fbk t-butter" id="an-fb-${i}" hidden></div></div>`).join('');
$('#lh-ans').onclick=e=>{const p=e.target.closest('[data-an]');if(p){Suara.speak(ANSAGEN[p.dataset.an].x,!!p.dataset.slow);return}
 const o=e.target.closest('[data-ai]');if(!o)return;const i=o.dataset.ai,a=ANSAGEN[i],box=o.parentElement;if(box.dataset.done)return;box.dataset.done=1;
 box.querySelectorAll('.opt').forEach(b=>{if(+b.dataset.k===a.a)b.classList.add('ok')});if(+o.dataset.k!==a.a)o.classList.add('no');
 const f=$('#an-fb-'+i);f.hidden=false;f.innerHTML=`<b>${+o.dataset.k===a.a?'Richtig!':'Belum tepat.'}</b> Jebakan: ${a.j}<details style="margin-top:6px"><summary>Teks pengumuman</summary><p>${esc(a.x)}</p></details>`};
$('#lh-rf').innerHTML=RF.map((r,i)=>`<div class="box"><h3>${lvb(r.lv)} ${r.t} ${say(r.x)}</h3><div class="rf-text">${esc(r.x)}</div>${r.st.map((s,k)=>`<div class="st" data-rf="${i}-${k}"><span>${say(s[0])} ${s[0]}</span><span class="row"><button class="rfb" data-v="1">Richtig</button><button class="rfb" data-v="0">Falsch</button></span><div class="fb"></div></div>`).join('')}</div>`).join('');
$('#lh-rf').onclick=e=>{const b=e.target.closest('.rfb');if(!b)return;const st=b.closest('.st');if(st.dataset.done)return;st.dataset.done=1;const [i,k]=st.dataset.rf.split('-').map(Number),s=RF[i].st[k],ok=(b.dataset.v==='1')===s[1];
 b.classList.add(ok?'ok':'no');st.querySelector('.fb').innerHTML=`<b style="color:var(--${ok?'ok':'bad'})">${ok?'Benar':'Salah'}</b>: ${s[1]?'Richtig':'Falsch'}. ${s[2]}`};

/* ================= LATIHAN ================= */
const TYPES=[['mix','Campuran semua jenis'],['artikel','Artikel der/die/das'],['konj','Konjugasi'],['kasus','Kasus (Nom./Akk./Dat./Gen.)'],['order','Urutan kata'],['perfekt','Perfekt'],['praep','Preposisi'],['vokab','Kosakata'],['koreksi','Koreksi kalimat'],['rf','Richtig/Falsch'],['lafal','Pelafalan'],['hoeren','Hören (audio)']];
$('#lt-type').innerHTML=TYPES.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join('');
const PERS=['ich','du','er/sie/es','wir','ihr','sie/Sie'];
let BANK=null,BYID={};
function buildBank(){if(BANK)return BANK;const B=[];const add=q=>{B.push(q);BYID[q.id]=q};
 const nouns=[],verbs=[],all=[];VOCAB.forEach(t=>t.w.forEach(w=>{all.push(w);if(w[0]==='n'&&w[3]!=='Pl.')nouns.push(w);if(w[0]==='v')verbs.push(w)}));
 nouns.forEach(w=>add({id:'ar:'+w[2],type:'artikel',lv:w[6],q:`___ ${esc(w[2])}`,sub:`${esc(w[5])} · jamak: ${strip(plural(w))}`,o:['der','die','das'],a:['der','die','das'].indexOf(w[1]),ex:`${nounHTML(w)}, ${strip(plural(w))}`,say:nounSay(w)}));
 KONJ.forEach(k=>k[1].forEach((f,p)=>{const others=[...new Set(k[1].filter(x=>x!==f))];
  while(others.length<3){const fake=k[0].replace(/en$/,'')+['e','st','t','en','t','en'][(p+others.length+1)%6];if(fake!==f&&!others.includes(fake))others.push(fake);else others.push(f+'e')}
  add({id:`kj:${k[0]}:${p}`,type:'konj',lv:k[2],q:`${PERS[p]} ___ <span class="m">(${k[0]})</span>`,sub:k[3],o:[f,...shuffle(others).slice(0,3)],a:0,ex:`${PERS[p]} <b>${f}</b>`,say:PERS[p].split('/')[0]+' '+f.replace(' … ',' ')})}));
 KASUS.forEach((k,i)=>add({id:'ks:'+i,type:'kasus',lv:k[3],q:k[0],sub:'Pilih bentuk yang benar',o:k[1],a:k[2],ex:col(k[4]),say:k[0].replace(/\s*\(.*?\)/,'').replace('___',k[1][k[2]])}));
 PRAEP.forEach((k,i)=>add({id:'pr:'+i,type:'praep',lv:k[3],q:k[0],sub:'Pilih preposisi yang benar',o:k[1],a:k[2],ex:col(k[4]),say:k[0].replace(/\s*\(.*?\)/,'').replace('___',k[1][k[2]])}));
 ORDER.forEach((k,i)=>add({id:'or:'+i,type:'order',lv:k[4],q:`<span class="m" style="font-size:.8em">${esc(k[0])}</span>`,sub:'Susunan mana yang benar?',o:[k[1],k[2],k[3]],a:0,ex:k[5],say:k[1]}));
 KOREKSI.forEach((k,i)=>add({id:'kr:'+i,type:'koreksi',lv:k[3],q:'Kalimat mana yang benar?',sub:'',o:[k[0],k[1],k[2]],a:0,ex:col(k[4]),say:k[0]}));
 RF.forEach((r,i)=>r.st.forEach((s,k)=>add({id:`rf:${i}:${k}`,type:'rf',lv:r.lv,q:esc(s[0]),sub:`<div class="rf-text">${esc(r.x)}</div>`,o:['Richtig','Falsch'],a:s[1]?0:1,ex:s[2],say:s[0]})));
 LAUT.forEach((k,i)=>add({id:'la:'+i,type:'lafal',lv:'A1',q:k[0],sub:'',o:k[1],a:k[2],ex:k[3]}));
 ANSAGEN.forEach((a,i)=>add({id:'an:'+i,type:'hoeren',lv:a.lv,q:a.q,sub:'Dengarkan pengumuman',o:a.o,a:a.a,ex:'Jebakan: '+a.j,audio:a.x}));
 verbs.forEach(w=>{const inf=w[1].replace(/^sich /,'').split(' ')[0];if(w[1].includes(' ')&&!/^sich \S+$/.test(w[1]))return;
  const parts=w[2].split(' '),aux=parts[0],rest=parts.slice(1).join(' '),oth=aux==='hat'?'ist':'hat',part=parts[parts.length-1],stem=inf.replace(/e?n$/,'');
  let fake='ge'+stem+(/t$/.test(part)?'en':'t');if(fake===part)fake='ge'+stem+'et';
  const pre=parts.slice(1,-1).join(' ');const fr=(pre?pre+' ':'')+fake;
  add({id:'pf:'+w[1],type:'perfekt',lv:w[5],q:`Perfekt dari <b>${esc(w[1])}</b>?`,sub:esc(w[4]),o:[w[2],oth+' '+rest,aux+' '+fr,oth+' '+fr],a:0,ex:`${esc(w[1])} → <b>${esc(w[2])}</b>`,say:w[2]})});
 const tr=w=>w[0]==='n'?w[5]:w[4],de=w=>w[0]==='n'?nounSay(w):w[1],lv=w=>w[w.length-1];
 all.forEach(w=>{const same=all.filter(x=>x!==w&&x[0]===w[0]&&tr(x)!==tr(w));const d=shuffle(same).slice(0,3);
  add({id:'vd:'+de(w),type:'vokab',lv:lv(w),q:esc(de(w)),sub:'Apa artinya?',o:[tr(w),...d.map(tr)],a:0,ex:`${esc(de(w))} = ${esc(tr(w))}`,say:de(w)});
  const d2=shuffle(same).slice(0,3);
  add({id:'vi:'+de(w),type:'vokab',lv:lv(w),q:esc(tr(w)),sub:'Bahasa Jermannya?',o:[de(w),...d2.map(de)],a:0,ex:`${esc(tr(w))} = ${esc(de(w))}`,say:de(w)})});
 BANK=B;return B}
/* Hören acak */
function genHoeren(){const k=pick(['zahl','zahl','uhr','uhr','preis','tel','datum','name']);
 if(k==='zahl'){const g=gen('zahl'),n=g.n,s=String(n),sw=n<100?+(s[1]+s[0]):+(s[0]+s[2]+s[1]);const o=[...new Set([n,sw,n+10>999?n-10:n+10,n<100?n+1:n+100>999?n-100:n+100])].filter(x=>x>0).slice(0,4);
  return{id:null,type:'hoeren',lv:'A1',q:'Angka berapa yang kamu dengar?',sub:'Hören · angka',o:o.map(String),a:0,ex:`${n} = ${g.say}. Ingat: satuan disebut dulu!`,audio:g.say}}
 if(k==='uhr'){const g=gen('uhr'),{h,m}=g,nh=h%12+1;const c=[hhmm(h,m)];
  if(m===30)c.push(hhmm(nh,30),hhmm(h,0));else if(m===15)c.push(hhmm(h,45),hhmm(nh,15));else if(m===45)c.push(hhmm(h,15),hhmm(nh,45));else c.push(hhmm(h,(m+30)%60),hhmm(nh,m));c.push(hhmm(h===12?1:h+1,(m+15)%60));
  return{id:null,type:'hoeren',lv:'A1',q:'Jam berapa?',sub:'Hören · jam',o:[...new Set(c)].slice(0,4),a:0,ex:`${g.say} = ${g.ans}`,audio:g.say}}
 if(k==='preis'){const g=gen('preis'),{e,c}=g,f=(a,b)=>a+','+String(b).padStart(2,'0')+' €',cs=String(c).padStart(2,'0'),sw=+(cs[1]+cs[0]);
  return{id:null,type:'hoeren',lv:'A1',q:'Berapa harganya?',sub:'Hören · harga',o:[...new Set([f(e,c),f(e,sw<10?sw+10:sw),f(e+1,c),f(c%50||1,e)])],a:0,ex:`${g.say} = ${g.ans}`,audio:g.say}}
 if(k==='tel'){const g=gen('tel'),ds=g.ds,mk=a=>a.slice(0,4).join('')+' '+a.slice(4).join('');const a1=[...ds],a2=[...ds],a3=[...ds];const i=rnd(4,9);[a1[i],a1[i+1]]=[a1[i+1],a1[i]];a2[rnd(4,10)]=(a2[4]+3)%10;a3[3]=(a3[3]+2)%10;
  return{id:null,type:'hoeren',lv:'A1',q:'Nomor telepon yang benar?',sub:'Hören · nomor telepon',o:[...new Set([mk(ds),mk(a1),mk(a2),mk(a3)])],a:0,ex:`${g.ans}`,audio:'Meine Nummer ist: '+g.say}}
 if(k==='datum'){const g=gen('datum'),{d,mo}=g,f=(x,y)=>x+'. '+MON[y];const alt=d<10?d+10:d<20?d-10:d-20||3;
  return{id:null,type:'hoeren',lv:'A2',q:'Tanggal berapa?',sub:'Hören · tanggal',o:[...new Set([f(d,mo),f(alt,mo),f(d,(mo+1)%12),f(alt,(mo+11)%12)])],a:0,ex:`${g.say} = ${g.ans}`,audio:'Der Termin ist '+g.say+'.'}}
 const n=pick(NAMEN),v=[n.replace(/ü/,'u').replace(/ä/,'a').replace(/ö/,'o'),n.replace(/(.)\1/,'$1'),n.replace(/e/,'a'),n.replace(/i/,'ie'),n.replace(/sch/,'sh'),n.replace(/k/,'ck'),n+'e'].filter(x=>x!==n);
 return{id:null,type:'hoeren',lv:'A1',q:'Nama siapa yang dieja?',sub:'Hören · buchstabieren',o:[n,...shuffle([...new Set(v)]).slice(0,3)],a:0,ex:`${n}: ${spellSay(n)}`,audio:'Mein Name ist '+n+'. Ich buchstabiere: '+spellSay(n)}}
/* sesi */
let seen=new Set(S.get('dz-seen',[])),wrong=S.get('dz-wrong',[]),Q=[],qi=0,qs=0,mode='';
const saveSeen=()=>S.set('dz-seen',[...seen]),saveWrong=()=>S.set('dz-wrong',wrong);
function poolFor(type,lv){const B=buildBank();return B.filter(q=>(type==='mix'||q.type===type)&&(!lv||q.lv===lv))}
function info(){const t=$('#lt-type').value,lv=$('#lt-lv').value,p=poolFor(t,lv),u=p.filter(q=>!seen.has(q.id)).length;
 $('#lt-info').innerHTML=`Bank soal: <b>${buildBank().length}</b> soal tetap + soal Hören acak tanpa batas. Jenis ini: <b>${u}</b> soal baru dari ${p.length}${t==='hoeren'||t==='mix'?' (+ Hören acak)':''}. Salah tersimpan: <b>${wrong.length}</b>.`;
 $('#lt-wrong').textContent=`Ulangi yang salah (${wrong.length})`;$('#lt-stats').innerHTML=statsHTML()}
function choose(type,lv,n){let p=poolFor(type,lv);let gens=0;
 if(type==='hoeren'){gens=Math.ceil(n*.7)}else if(type==='mix'&&(!lv||lv==='A1'||lv==='A2'))gens=Math.round(n*.12);
 const need=n-gens;let un=shuffle(p.filter(q=>!seen.has(q.id)));
 if(un.length<need){const ids=new Set(p.map(q=>q.id));ids.forEach(id=>seen.delete(id));saveSeen();toast('Semua soal jenis ini sudah dikerjakan. Mulai putaran baru!');un=un.concat(shuffle(p.filter(q=>!un.includes(q))))}
 let out=un.slice(0,Math.max(0,need));for(let i=0;i<gens;i++)out.push(genHoeren());
 if(type==='hoeren'&&out.length<n)while(out.length<n)out.push(genHoeren());
 return shuffle(out)}
function present(q){const idx=shuffle(q.o.map((_,i)=>i));return{...q,o:idx.map(i=>q.o[i]),a:idx.indexOf(q.a)}}
function startQuiz(list,m){if(!list.length){toast('Belum ada soal untuk kombinasi level dan jenis ini. Pilih level lain.');return}Q=list.map(present);qi=0;qs=0;mode=m;$('#lt-cfg').style.display='none';drawQ();$('#lt-play').scrollIntoView({behavior:'smooth',block:'start'})}
function drawQ(){const p=$('#lt-play');
 if(qi>=Q.length){const pct=Q.length?Math.round(qs/Q.length*100):0;p.innerHTML=`<div class="qz"><h2>Hasil: ${qs}/${Q.length} (${pct}%)</h2><p>${pct>=90?'Ausgezeichnet! Luar biasa.':pct>=60?'Gut gemacht! Sudah di atas batas lulus 60%.':'Weiter üben! Ulangi yang salah lalu coba lagi.'}</p><div class="row"><button class="btn main" id="q-again">Latihan lagi</button><button class="btn" id="q-back">Kembali</button></div></div>`;
  $('#lt-cfg').style.display='';$('#q-again').onclick=()=>{$('#lt-start').click()};$('#q-back').onclick=()=>{p.innerHTML='';$('#lt-cfg').style.display='';info()};info();return}
 const q=Q[qi],tl=TYPES.find(t=>t[0]===q.type);
 p.innerHTML=`<div class="qz"><div class="qhead"><span>${tl?tl[1]:''} ${lvb(q.lv)}${mode==='wrong'?' · ulangi yang salah':''}</span><span>${qi+1}/${Q.length} · benar ${qs}</span></div><div class="qprog"><i style="width:${qi/Q.length*100}%"></i></div>
  ${q.audio?`<div class="row" style="margin-bottom:10px"><button class="say lg" data-say="${esc(q.audio)}" aria-label="Putar audio">${IC}</button><button class="btn" data-say="${esc(q.audio)}" data-slow="1">Pelan</button></div>`:''}
  <div class="qq">${q.q}</div><div class="qsub">${q.sub||''}</div>
  <div class="opts">${q.o.map((o,i)=>`<button class="opt" data-qo="${i}">${q.type==='artikel'?`<span class="${o}">${o}</span>`:esc(o)}</button>`).join('')}</div><div id="q-fb"></div>
  <div class="row" style="margin-top:14px"><button class="btn" id="q-stop">Selesai</button></div></div>`;
 $('#q-stop').onclick=()=>{qi=Q.length;drawQ()};
 if(q.audio)setTimeout(()=>Suara.speak(q.audio),350)}
$('#lt-play').addEventListener('click',e=>{const b=e.target.closest('[data-qo]');if(!b||b.disabled)return;const q=Q[qi],m=+b.dataset.qo,ok=m===q.a;
 $$('#lt-play .opt').forEach((o,i)=>{o.disabled=true;if(i===q.a)o.classList.add('ok')});if(!ok)b.classList.add('no');
 record(ok);if(ok)qs++;if(q.id){seen.add(q.id);saveSeen()}
 const key=q.id||('g:'+q.audio);
 if(ok&&mode==='wrong')wrong=wrong.filter(w=>(w.id||('g:'+w.q.audio))!==key);
 if(!ok&&!wrong.some(w=>(w.id||('g:'+w.q.audio))===key))wrong.push(q.id?{id:q.id}:{q:{...q}});saveWrong();
 $('#q-fb').innerHTML=`<div class="fbk ${ok?'t-mint':'t-pink'}"><b>${ok?'Richtig!':'Leider falsch.'}</b> ${q.ex||''} ${q.say?say(q.say):''}</div><div class="row" style="margin-top:12px"><button class="btn main" id="q-next">${qi+1<Q.length?'Lanjut':'Lihat hasil'}</button></div>`;
 if(q.say&&!q.audio)Suara.speak(q.say);
 $('#q-next').onclick=()=>{qi++;drawQ();window.scrollTo({top:$('#lt-play').offsetTop-120,behavior:'smooth'})};$('#q-next').focus({preventScroll:true})});
$('#lt-start').onclick=()=>{const t=$('#lt-type').value,lv=$('#lt-lv').value,n=+$('#lt-n').value;startQuiz(choose(t,lv,n),'')};
$('#lt-wrong').onclick=()=>{if(!wrong.length){toast('Belum ada soal yang salah. Bagus!');return}buildBank();const n=+$('#lt-n').value;
 const list=shuffle(wrong).slice(0,n).map(w=>w.id?BYID[w.id]:w.q).filter(Boolean);startQuiz(list,'wrong')};
['lt-type','lt-lv'].forEach(i=>$('#'+i).onchange=info);
/* Tebak artikel cepat */
let artOn=false,AQ=[],ai=0,aok=0,aall=0,acombo=0,abest=0,alock=false;
function startArt(){const lv=$('#lt-lv').value;let p=poolFor('artikel',lv);let un=shuffle(p.filter(q=>!seen.has(q.id)));if(un.length<10){p.forEach(q=>seen.delete(q.id));saveSeen();un=shuffle(p)}
 artOn=true;AQ=un;ai=0;aok=0;aall=0;acombo=0;$('#lt-cfg').style.display='none';drawArt()}
function drawArt(){const p=$('#lt-play');if(ai>=AQ.length){ai=0;AQ=shuffle(AQ)}const q=AQ[ai],w=q.q.replace('___ ','');
 p.innerHTML=`<div class="qz art"><div class="qhead"><span>Tebak artikel ${lvb(q.lv)}</span><span>${aok}/${aall} benar · kombo ${acombo}</span></div><div class="w" id="art-w">${w}</div><div class="m">${q.sub}</div><div class="row" style="justify-content:center;margin-top:8px">${say(q.say)}</div>
  <div class="abtn"><button class="der" data-ar="der">der</button><button class="die" data-ar="die">die</button><button class="das" data-ar="das">das</button></div><p id="art-fb" style="min-height:1.6em;font-weight:800;margin-top:12px"></p><button class="btn" id="art-stop">Selesai</button></div>`;
 $('#art-stop').onclick=()=>{artOn=false;$('#lt-cfg').style.display='';p.innerHTML=`<div class="qz"><h2>Tebak artikel: ${aok}/${aall}</h2><p>Kombo terbaik: <b>${abest}</b>. Kata yang salah tersimpan di "Ulangi yang salah".</p><button class="btn main" id="q-back2">Kembali</button></div>`;$('#q-back2').onclick=()=>{p.innerHTML='';$('#lt-cfg').style.display='';info()};info()};alock=false}
$('#lt-play').addEventListener('click',e=>{const b=e.target.closest('[data-ar]');if(!b||alock)return;alock=true;const q=AQ[ai],ok=b.dataset.ar===q.o[q.a];aall++;record(ok);seen.add(q.id);saveSeen();
 const card=b.closest('.qz');card.classList.remove('flash-ok','flash-no');void card.offsetWidth;card.classList.add(ok?'flash-ok':'flash-no');
 if(ok){aok++;acombo++;abest=Math.max(abest,acombo)}else{acombo=0;if(!wrong.some(w=>w.id===q.id)){wrong.push({id:q.id});saveWrong()}}
 $('#art-fb').innerHTML=ok?`<span style="color:var(--ok)">Richtig!</span> ${q.ex}`:`<span style="color:var(--bad)">Falsch:</span> ${q.ex}`;$('#art-w').innerHTML=q.ex.split(',')[0];
 Suara.speak(q.say);setTimeout(()=>{ai++;drawArt()},ok?900:1800)});
$('#lt-art').onclick=startArt;

/* ---------- RENCANA ---------- */
let PL=S.get('dz-plan',{});
function renderPlan(){$('#pl-list').innerHTML=PLAN.map((ph,pi)=>{const done=ph.items.filter((_,i)=>PL[pi+'-'+i]).length;
 return `<div class="box plan"><h2>${lvb(ph.lv)} Level ${ph.lv} · ${ph.w}</h2><div class="pbar"><i style="width:${done/ph.items.length*100}%"></i></div><p class="m">${done} dari ${ph.items.length} selesai</p>${ph.items.map((it,i)=>`<label><input type="checkbox" data-pl="${pi}-${i}" ${PL[pi+'-'+i]?'checked':''}><span>${it}</span></label>`).join('')}</div>`}).join('')}
$('#pl-list').onchange=e=>{const c=e.target.closest('[data-pl]');if(!c)return;PL[c.dataset.pl]=c.checked;S.set('dz-plan',PL);renderPlan()};

/* ---------- suara global ---------- */
document.addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(!s)return;e.preventDefault();e.stopPropagation();Suara.speak(s.dataset.say,s.dataset.slow?true:undefined)},true);
const sl=$('#slow');const drawSlow=()=>{const v=Suara.isSlow();sl.setAttribute('aria-pressed',v);sl.textContent=v?'Pelan':'Normal'};drawSlow();
sl.onclick=()=>{Suara.setSlow(!Suara.isSlow());drawSlow();toast(Suara.isSlow()?'Suara: pelan':'Suara: normal')};

/* ---------- pengaturan ---------- */
function fillVoices(){const v=Suara.voices,sel=$('#set-voice');
 sel.innerHTML=v.length?v.map(x=>`<option value="${esc(x.voiceURI)}" ${Suara.voice&&x.voiceURI===Suara.voice.voiceURI?'selected':''}>${esc(x.name)} (${esc(x.lang)})</option>`).join(''):'<option>Tidak ada suara Jerman</option>';
 $('#set-vinfo').textContent=v.length?v.length+' suara Jerman':'Unduh suara Jerman di pengaturan perangkat'}
Suara.onchange(fillVoices);
$('#open-set').onclick=()=>{fillVoices();$('#set-theme').value=getTheme();$('#set-rate').value=String(Suara.slowRate);$('#set-confirm').textContent='';$('#set').classList.add('on')};
$('#set-close').onclick=()=>$('#set').classList.remove('on');
$('#set').onclick=e=>{if(e.target.id==='set')$('#set').classList.remove('on')};
$('#set-voice').onchange=e=>Suara.setVoice(e.target.value);
$('#set-test').onclick=()=>Suara.speak('Hallo! Ich heiße Anna. Wie geht es dir?',false);
$('#set-rate').onchange=e=>{Suara.slowRate=+e.target.value;S.set('dz-rate',Suara.slowRate)};
Suara.slowRate=S.get('dz-rate',0.62);
function applyTheme(t){const r=document.documentElement;if(t==='light'||t==='dark')r.dataset.theme=t;else delete r.dataset.theme;
 const dark=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);$('meta[name=theme-color]').content=dark?'#1b1726':'#ffe3ec'}
const getTheme=()=>{try{return localStorage.getItem('dz-theme')||'auto'}catch(e){return'auto'}};
$('#set-theme').onchange=e=>{try{localStorage.setItem('dz-theme',e.target.value)}catch(_){}applyTheme(e.target.value)};
applyTheme(getTheme());
let confirmStep='';
$('#set-reset-seen').onclick=()=>{seen=new Set();saveSeen();toast('Riwayat soal direset');info()};
$('#set-reset-all').onclick=()=>{if(confirmStep!=='all'){confirmStep='all';$('#set-confirm').textContent='Tekan sekali lagi untuk menghapus semua progres (statistik, soal, rencana, draf).';return}
 ['dz-stats','dz-seen','dz-wrong','dz-plan','dz-draft'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});ST={t:0,c:0,days:{}};seen=new Set();wrong=[];PL={};confirmStep='';$('#set-confirm').textContent='Semua progres dihapus.';renderPlan();info();renderHome()};

/* ---------- routing ---------- */
const VIEWS=['beranda','lafal','grammar','kosakata','formal','sprechen','schreiben','lesen','latihan','rencana'];
const once={};
function route(){$('#set').classList.remove('on');const h=location.hash.slice(1);let v=VIEWS.includes(h)?h:'beranda';
 const g=GRAMMAR.find(x=>x.id===h);if(g){v='grammar'}
 VIEWS.forEach(x=>$('#v-'+x).classList.toggle('on',x===v));
 $$('nav.tabs a').forEach(a=>{if(a.getAttribute('href')==='#'+v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const cur=$('nav.tabs a[aria-current]');if(cur)cur.scrollIntoView({block:'nearest',inline:'center'});
 if(v==='beranda')renderHome();
 if(v==='grammar'&&!once.g){once.g=1;renderGrammar()}
 if(v==='kosakata'&&!once.k){once.k=1;renderVocab()}
 if(v==='latihan'){if(!artOn&&qi>=Q.length){$('#lt-cfg').style.display='';if(!$('#lt-play h2'))$('#lt-play').innerHTML=''}info()}
 if(v==='rencana'&&!once.r){once.r=1;renderPlan()}
 if(g){if(grLv&&grLv!==g.lv){grLv='';renderGrammar()}const d=document.getElementById(g.id);d.open=true;setTimeout(()=>d.scrollIntoView({behavior:'smooth'}),50)}else window.scrollTo(0,0)}
window.addEventListener('hashchange',route);route();

/* ---------- offline ---------- */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
