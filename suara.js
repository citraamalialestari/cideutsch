/* Suara Jerman (Web Speech API) – dipakai index.html & aussprache.html.
   Memilih suara Jerman terbaik (Premium/Erweitert, Anna, Helena, …) dan menyingkirkan suara "novelty" iOS. */
(function(){
  var NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Deranged|Hysterical|Pipe Organ)\b/i;
  var GOOD = [/premium/i,/enhanced|erweitert|verbessert|natural|neural/i];
  var NAMES = ["Anna","Helena","Petra","Markus","Yannick","Martin","Viktor","Katja","Conrad","Amala","Google Deutsch","Microsoft Katja","Microsoft Conrad"];
  var S = {voices:[], voice:null, rate:0.9, slowRate:0.62, ok:("speechSynthesis" in window), keep:null, listeners:[]};
  function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  function score(v){
    var s=0, n=v.name||"";
    if(/^de[-_]DE/i.test(v.lang)) s+=20; else if(/^de/i.test(v.lang)) s+=10;
    if(GOOD[0].test(n)) s+=60; if(GOOD[1].test(n)) s+=45;
    for(var i=0;i<NAMES.length;i++){ if(n.indexOf(NAMES[i])===0){ s+=40-i; break; } }
    if(v.localService) s+=3;
    return s;
  }
  function load(){
    if(!S.ok) return;
    var all=[]; try{all=speechSynthesis.getVoices()||[]}catch(e){}
    S.voices = all.filter(function(v){return /^de/i.test(v.lang) && !NOVELTY.test(v.name)})
                  .sort(function(a,b){return score(b)-score(a)});
    var saved = store("dz-voice");
    S.voice = S.voices.filter(function(v){return v.voiceURI===saved})[0] || S.voices[0] || null;
    S.listeners.forEach(function(f){try{f()}catch(e){}});
  }
  if(S.ok){ load(); try{speechSynthesis.addEventListener("voiceschanged",load)}catch(e){speechSynthesis.onvoiceschanged=load} setTimeout(load,300); setTimeout(load,1500); }
  S.onchange=function(f){S.listeners.push(f)};
  S.setVoice=function(uri){store("dz-voice",uri);load()};
  S.isSlow=function(){return store("dz-slow")==="1"};
  S.setSlow=function(b){store("dz-slow",b?"1":"0")};
  S.speak=function(text,slow,onend){
    if(!S.ok){ if(window.toast) toast("Perangkat ini tidak mendukung suara."); return; }
    if(slow===undefined) slow=S.isSlow();
    var t=String(text).replace(/<[^>]+>/g,"").replace(/…|\.\.\./g,", ").replace(/\s*[\/·]\s*/g,", ").replace(/___/g,"…");
    try{
      speechSynthesis.cancel();
      var u=new SpeechSynthesisUtterance(t);
      u.lang="de-DE"; if(S.voice) u.voice=S.voice;
      u.rate = slow?S.slowRate:S.rate; u.pitch=1;
      if(onend){u.onend=onend;u.onerror=onend}
      S.keep=u; /* iOS: cegah utterance dibuang sebelum selesai */
      setTimeout(function(){ try{ if(speechSynthesis.paused) speechSynthesis.resume(); speechSynthesis.speak(u);}catch(e){} },40);
      if(!S.voices.length) setTimeout(function(){load(); if(!S.voices.length && window.toast) toast("Suara Jerman belum terpasang. iPhone: Pengaturan › Aksesibilitas › Konten Lisan › Suara › Jerman › unduh Anna.")},600);
    }catch(e){ if(window.toast) toast("Suara gagal diputar.") }
  };
  S.stop=function(){try{speechSynthesis.cancel()}catch(e){}};
  window.Suara=S;
})();
