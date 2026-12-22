/* BandUp IELTS — bilingual (bn/en) free IELTS practice app. Progress in localStorage only. */
(function(){
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let LANG=localStorage.getItem("bandup_lang")||"bn";
const L=(bn,en)=>LANG==="bn"?bn:en;
const bnNum=n=>LANG==="bn"?String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]):String(n);

/* ---------- i18n for static chrome ---------- */
const CHROME={
 bn:{nav:["রোডম্যাপ","লেসন","শব্দভান্ডার","ব্যাকরণ","প্র্যাকটিস","পূর্ণ Mock","আরও ▾"],
  drop:["আগের প্রশ্নপত্র সমাধান (Solved Papers)","শ্রবণ (Listening) প্র্যাকটিস","পঠন (Reading) প্র্যাকটিস","লিখন (Writing) প্র্যাকটিস","কথন (Speaking) প্র্যাকটিস","Band হিসাবযন্ত্র","তথ্যসূত্র ও দাবিত্যাগ"],
  drawer:["হোম","রোডম্যাপ","লেসন","শব্দভান্ডার","ব্যাকরণ","প্র্যাকটিস লাইব্রেরি","পূর্ণ Mock Exam","আগের প্রশ্নপত্র সমাধান","শ্রবণ (Listening)","পঠন (Reading)","লিখন (Writing)","কথন (Speaking)","Band হিসাবযন্ত্র","তথ্যসূত্র ও দাবিত্যাগ"],
  foot1:"<strong>BandUp IELTS</strong> — বাংলায় IELTS শেখার ফ্রি সাইট। লগইন নেই, সীমাহীন প্র্যাকটিস। আপনার অগ্রগতি শুধু এই ব্রাউজারেই সংরক্ষিত থাকে (localStorage)।",
  foot2:'BandUp IELTS একটি স্বতন্ত্র পড়াশোনার মাধ্যম। এটি <strong>IELTS, British Council, IDP বা Cambridge-এর সঙ্গে যুক্ত নয়</strong>। এখানকার সব প্র্যাকটিস উপাদান মৌলিকভাবে তৈরি। <a href="#/references">তথ্যসূত্র ও দাবিত্যাগ</a>'},
 en:{nav:["Roadmap","Lessons","Vocabulary","Grammar","Practice","Full Mocks","More ▾"],
  drop:["Solved question papers","Listening practice","Reading practice","Writing practice","Speaking practice","Band calculator","References & disclaimer"],
  drawer:["Home","Roadmap","Lessons","Vocabulary","Grammar","Practice library","Full mock exams","Solved question papers","Listening","Reading","Writing","Speaking","Band calculator","References & disclaimer"],
  foot1:"<strong>BandUp IELTS</strong> — learn IELTS in Bangla and English, completely free. No login, unlimited practice. Your progress is saved only in this browser (localStorage).",
  foot2:'BandUp IELTS is an independent study tool. It is <strong>not affiliated with IELTS, the British Council, IDP or Cambridge</strong>. All practice material here is original. <a href="#/references">References & disclaimer</a>'}
};
function applyChrome(){
  const c=CHROME[LANG];
  $$("#mainnav > a").forEach((a,i)=>{if(c.nav[i])a.textContent=c.nav[i];});
  const mb=$("#moreBtn"); if(mb)mb.textContent=c.nav[6];
  $$("#moreMenu a").forEach((a,i)=>{if(c.drop[i])a.textContent=c.drop[i];});
  $$("#drawer a").forEach((a,i)=>{if(c.drawer[i])a.textContent=c.drawer[i];});
  const f=$$(".footer p"); if(f[0])f[0].innerHTML=c.foot1; if(f[1])f[1].innerHTML=c.foot2;
  document.documentElement.lang=LANG;
  const tg=$("#langToggle");
  if(tg)tg.innerHTML=LANG==="bn"?'<strong>বাংলা</strong> | English':'বাংলা | <strong>English</strong>';
}

/* ---------- store ---------- */
const KEY="bandup_progress_v1";
let store;
try{store=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){store={};}
store.history=store.history||[]; store.vocab=store.vocab||{}; store.days=store.days||[];
store.drafts=store.drafts||{}; store.done=store.done||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}
function todayStr(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function touchDay(){const t=todayStr();if(!store.days.includes(t)){store.days.push(t);save();}}
function streak(){let s=0;const d=new Date();if(!store.days.includes(todayStr()))d.setDate(d.getDate()-1);
  while(true){const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  if(store.days.includes(k)){s++;d.setDate(d.getDate()-1);}else break;}return s;}
function addHistory(type,title,score,total,band){
  store.history.unshift({date:todayStr(),type,title,score,total,band:band??null});
  store.history=store.history.slice(0,200);touchDay();save();
}

/* ---------- band conversion (commonly published approximate tables) ---------- */
function rawToBand(raw,module){
  const t=module==="listening"
    ?[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[6,3.5],[4,3],[2,2.5],[0,2]]
    :[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[6,3.5],[4,3],[2,2.5],[0,2]];
  for(const[min,b]of t)if(raw>=min)return b;return 2;
}
function overallBand(a,b,c,d){const avg=(a+b+c+d)/4;return Math.round(avg*2)/2;}
const fmtBand=b=>b==null?"—":(Number.isInteger(b)?b.toFixed(1):String(b));

/* ---------- timers / audio cleanup ---------- */
let timers=[];
function every(ms,fn){const id=setInterval(fn,ms);timers.push(id);return id;}
function cleanup(){timers.forEach(clearInterval);timers=[];if(window.speechSynthesis)speechSynthesis.cancel();}
function fmtTime(s){s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");}
function startCountdown(el,seconds,onEnd){
  let left=seconds;el.textContent=fmtTime(left);
  const id=every(1000,()=>{left--;el.textContent=fmtTime(left);el.classList.toggle("low",left<=60);
    if(left<=0){clearInterval(id);if(onEnd)onEnd();}});
  return()=>left;
}

/* ---------- data helpers ---------- */
const READING=window.DATA_READING||[], LISTENING=window.DATA_LISTENING||[];
const VOCAB=window.DATA_VOCAB||[], GRAMMAR=window.DATA_GRAMMAR||[];
const WRITING=window.DATA_WRITING||[], SPEAKING=window.DATA_SPEAKING||[];
const MOCK_COUNT=6,PAPER_COUNT=4;
const isMockId=id=>/^[LR]M\d/.test(id);
const isPaperId=id=>/^[LR]SP\d/.test(id);
const mockListening=n=>[1,2,3,4].map(s=>LISTENING.find(x=>x.id===`LM${n}S${s}`)).filter(Boolean);
const mockReading=n=>[1,2,3].map(s=>READING.find(x=>x.id===`RM${n}P${s}`)).filter(Boolean);
function mockWriting(n){const t1=WRITING.filter(w=>w.kind==="task1-academic"),t2=WRITING.filter(w=>w.kind==="task2");
  return[t1[(n-1)%t1.length],t2[(n-1)%t2.length]].filter(Boolean);}
function mockSpeaking(n){return[1,2,3].map(p=>{const arr=SPEAKING.filter(s=>s.part===p);return arr[(n-1)%arr.length];}).filter(Boolean);}
const paperListening=n=>[1,2,3,4].map(s=>LISTENING.find(x=>x.id===`LSP${n}S${s}`)).filter(Boolean);
const paperReading=n=>[1,2,3].map(s=>READING.find(x=>x.id===`RSP${n}P${s}`)).filter(Boolean);
function paperWriting(n){const t1=WRITING.filter(w=>w.kind==="task1-academic"),t2=WRITING.filter(w=>w.kind==="task2");
  return[t1[(n+5)%t1.length],t2[(n+5)%t2.length]].filter(Boolean);}
function paperSpeaking(n){return[1,2,3].map(p=>{const arr=SPEAKING.filter(s=>s.part===p);return arr[(n+5)%arr.length];}).filter(Boolean);}

/* ---------- question rendering / scoring ---------- */
function norm(s){return String(s||"").trim().toLowerCase().replace(/\s+/g," ").replace(/[.,]$/,"");}
function isCorrect(q,val){
  if(val==null||String(val).trim()==="")return false;
  if(q.type==="fill"){const v=norm(val);return[v===norm(q.answer),...(q.accept||[]).map(a=>v===norm(a))].some(Boolean);}
  return norm(val)===norm(q.answer);
}
function questionHTML(q,i,prefix){
  const name=`${prefix}-${q.id}`;
  let input="";
  if(q.type==="fill"){
    input=`<div style="margin-top:10px"><input type="text" name="${name}" placeholder="${L("উত্তর লিখুন","Type your answer")}" autocomplete="off" style="width:min(340px,100%)"></div>`;
  }else if(["match","heading","map"].includes(q.type)){
    input=`<div style="margin-top:10px"><select name="${name}" style="width:min(520px,100%)"><option value="">${L("— বেছে নিন —","— Choose —")}</option>${(q.options||[]).map(o=>`<option value="${esc(o)}">${esc(o)}</option>`).join("")}</select></div>`;
  }else{
    input=`<div class="opts">${(q.options||[]).map(o=>`<label><input type="radio" name="${name}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join("")}</div>`;
  }
  return `<div class="qcard" id="qc-${name}"><div class="qtext"><span class="qno">${bnNum(i+1)}.</span> ${esc(q.q)}</div>${input}<div class="result-slot"></div></div>`;
}
function collectAnswers(sets,prefix){
  const ans={};
  sets.forEach(set=>set.questions.forEach(q=>{
    const els=document.getElementsByName(`${prefix}-${q.id}`);
    let v="";
    els.forEach(el=>{if(el.type==="radio"){if(el.checked)v=el.value;}else v=el.value;});
    ans[q.id]=v;
  }));
  return ans;
}
function scoreSets(sets,answers){
  let score=0,total=0;
  sets.forEach(set=>set.questions.forEach(q=>{total++;if(isCorrect(q,answers[q.id]))score++;}));
  return{score,total};
}
function revealAnswers(sets,answers,prefix){
  sets.forEach(set=>set.questions.forEach(q=>{
    const card=document.getElementById(`qc-${prefix}-${q.id}`);if(!card)return;
    const ok=isCorrect(q,answers[q.id]);
    card.classList.add(ok?"correct":"wrong");
    const slot=card.querySelector(".result-slot");
    const explain=LANG==="bn"?(q.explain_bn||q.explain||""):(q.explain_en||q.explain||"");
    slot.innerHTML=`<div class="explain"><span class="verdict ${ok?"ok":"bad"}">${ok?L("✓ সঠিক","✓ Correct"):L("✗ ভুল","✗ Incorrect")}</span>
      ${ok?"":` · ${L("আপনার উত্তর","Your answer")}: <strong>${esc(answers[q.id]||L("(খালি)","(blank)"))}</strong> · ${L("সঠিক উত্তর","Correct answer")}: <strong>${esc(q.answer)}</strong>`}
      <div style="margin-top:6px">${esc(explain)}</div>
      ${q.keyword?`<div class="small" style="margin-top:6px">🔑 ${L("মূল শব্দ ও paraphrase","Keyword & paraphrase")}: <span class="en">${esc(q.keyword)}</span></div>`:""}
      ${(LANG==="bn"?q.trap_bn:q.trap_en)?`<div class="small" style="margin-top:4px">⚠️ ${L("ফাঁদ","Trap")}: ${esc(LANG==="bn"?q.trap_bn:q.trap_en)}</div>`:""}</div>`;
    card.querySelectorAll("input,select").forEach(el=>el.disabled=true);
  }));
}

/* ---------- TTS ---------- */
function audioBarHTML(id){
  return `<div class="audiobar"><div class="row">
    <button class="btn small" id="tts-play-${id}">▶ ${L("অডিও চালান","Play audio")}</button>
    <button class="btn small ghost" id="tts-pause-${id}">⏸ ${L("থামান / আবার চালান","Pause / Resume")}</button>
    <button class="btn small ghost" id="tts-stop-${id}">⏹ ${L("বন্ধ করুন","Stop")}</button>
    <label class="small muted">${L("গতি","Speed")} <select id="tts-rate-${id}">
      <option value="0.8">0.8×</option><option value="0.9">0.9×</option>
      <option value="1" selected>1×</option><option value="1.1">1.1×</option></select></label>
    <span class="small muted" id="tts-status-${id}"></span></div>
    <p class="small muted" style="margin:8px 0 0">${L("সৎ কথা: এটি ব্রাউজারের text-to-speech (TTS) কণ্ঠ, আসল পরীক্ষার recording নয়। আসল পরীক্ষায় মানুষের কণ্ঠ ও বিভিন্ন accent থাকে। একবার শুনেই উত্তর দেওয়ার অভ্যাস করুন।","Honest note: this is your browser's text-to-speech voice, not a real exam recording. The real test uses human voices and varied accents. Practise answering after one listen.")}</p>
  </div>`;
}
function wireTTS(id,transcript){
  const status=$("#tts-status-"+id);
  if(!window.speechSynthesis){if(status)status.textContent=L("এই ব্রাউজারে TTS নেই — transcript পড়ে অনুশীলন করুন।","No TTS in this browser — practise with the transcript.");return;}
  let lines=transcript.split(/\n+/).map(s=>s.replace(/^[A-Za-z][A-Za-z ]{0,25}:\s*/,"")).filter(Boolean);
  $("#tts-play-"+id).onclick=()=>{
    speechSynthesis.cancel();
    const rate=parseFloat($("#tts-rate-"+id).value||"1");
    const voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
    lines.forEach((line,i)=>{
      const u=new SpeechSynthesisUtterance(line);
      u.lang="en-GB";u.rate=rate;
      if(voices.length)u.voice=voices[i%Math.min(voices.length,2)];
      u.onstart=()=>{if(status)status.textContent=L(`চলছে… লাইন ${bnNum(i+1)}/${bnNum(lines.length)}`,`Playing… line ${i+1}/${lines.length}`);};
      u.onend=()=>{if(i===lines.length-1&&status)status.textContent=L("শেষ। এখন উত্তর জমা দিন।","Finished. Now submit your answers.");};
      speechSynthesis.speak(u);
    });
    touchDay();
  };
  $("#tts-pause-"+id).onclick=()=>{if(speechSynthesis.paused)speechSynthesis.resume();else speechSynthesis.pause();};
  $("#tts-stop-"+id).onclick=()=>{speechSynthesis.cancel();if(status)status.textContent="";};
}

/* ---------- pages: home / roadmap / lessons ---------- */
function counts(){
  return{vocab:VOCAB.length,grammar:GRAMMAR.length,
    listening:LISTENING.length,reading:READING.length,
    writing:WRITING.length,speaking:SPEAKING.length,
    lq:LISTENING.reduce((a,s)=>a+s.questions.length,0),
    rq:READING.reduce((a,s)=>a+s.questions.length,0),
    mocks:MOCK_COUNT,papers:PAPER_COUNT,
    lessons:Object.values(window.DATA_LESSONS||{}).reduce((a,m)=>a+((m.bn&&m.bn.types.length)||0),0)};
}
function pageHome(){
  const c=counts(), known=Object.values(store.vocab).filter(v=>v.known).length;
  const mocksDone=store.history.filter(h=>h.type==="mock").length;
  const lastBand=[...store.history].find(h=>h.band!=null);
  const dayIdx=Math.floor(Date.now()/86400000);
  const tasks=[
    [L("শব্দভান্ডার: ২০টি flashcard ঝালাই করুন","Vocabulary: review 20 flashcards"),"#/vocab"],
    [L("একটি Listening section সময় ধরে করুন","Do one timed Listening section"),"#/listening"],
    [L("একটি Reading passage ২০ মিনিটে শেষ করুন","Finish one Reading passage in 20 minutes"),"#/reading"],
    [L("একটি Writing task লিখে model-এর সঙ্গে মেলান","Write one Writing task and compare with the model"),"#/writing"],
    [L("একটি Speaking cue card record করে বলুন","Record yourself on one Speaking cue card"),"#/speaking"],
    [L("একটি ব্যাকরণ lesson ও তার exercise শেষ করুন","Finish one grammar lesson and its exercise"),"#/grammar"]
  ];
  const todays=[tasks[dayIdx%tasks.length],tasks[(dayIdx+2)%tasks.length],tasks[(dayIdx+4)%tasks.length]];
  const hist=store.history.slice(0,8);
  return `<section class="hero">
    <p class="kicker">${L("বাংলা ও English — দুই ভাষাতেই শিখুন · ১০০% ফ্রি · লগইন নেই · সীমাহীন","Learn in Bangla and English · 100% free · No login · Unlimited")}</p>
    <h1>${L("Beginner থেকে IELTS Band 8","From beginner to IELTS Band 8")}</h1>
    <p class="lead">${L(`অন্য সাইটে বেশিরভাগ জিনিস paid, নয়তো ফ্রিতে মাত্র একটি lesson বা exam। এখানে সবকিছু ফ্রি ও সীমাহীন: ধাপভিত্তিক roadmap, চার module-এর lesson, শব্দভান্ডার ও ব্যাকরণ, সব দক্ষতার প্র্যাকটিস, আর ${bnNum(c.mocks)}টি পূর্ণ timed mock exam ও ${bnNum(c.papers)}টি সমাধানসহ প্রশ্নপত্র — প্রতিটি উত্তরের ব্যাখ্যাসহ।`,`Most sites charge money or give only one free lesson or exam. Here everything is free and unlimited: a step-by-step roadmap, lessons for all four modules, vocabulary and grammar, practice for every skill, and ${c.mocks} full timed mock exams plus ${c.papers} solved question papers — with explanations for every answer.`)}</p>
    <p><a class="btn" href="#/roadmap">${L("রোডম্যাপ দিয়ে শুরু করুন","Start with the roadmap")}</a>
       <a class="btn ghost" href="#/mocks">${L("পূর্ণ Mock Exam দিন","Take a full mock exam")}</a></p>
  </section>
  <div class="stat-row">
    <div class="stat"><div class="num">${bnNum(c.mocks)}+${bnNum(c.papers)}</div><div class="lbl">${L("পূর্ণ Mock Exam ও সমাধানসহ প্রশ্নপত্র (প্রতিটিতে Listening ৪০ + Reading ৪০)","Full mocks & solved papers (Listening 40 + Reading 40 each)")}</div></div>
    <div class="stat"><div class="num">${bnNum(c.lq+c.rq)}</div><div class="lbl">${L("Listening + Reading প্রশ্ন, ব্যাখ্যাসহ","Listening + Reading questions with explanations")}</div></div>
    <div class="stat"><div class="num">${bnNum(c.vocab)}</div><div class="lbl">${L("শব্দের flashcard, বাংলা অর্থসহ","Vocabulary flashcards with Bangla meanings")}</div></div>
    <div class="stat"><div class="num">${bnNum(c.writing)}+${bnNum(c.speaking)}</div><div class="lbl">${L("Writing prompt ও Speaking topic, model উত্তরসহ","Writing prompts & Speaking topics with models")}</div></div>
  </div>
  <div class="grid2">
    <div class="card"><h3>📌 ${L("আজকের কাজ","Today's tasks")}</h3>
      <ul class="tight">${todays.map(t=>`<li><a href="${t[1]}">${esc(t[0])}</a></li>`).join("")}</ul>
      <p class="small muted">${L("প্রতিদিনের routine roadmap পেজে আছে।","The daily routine is on the roadmap page.")}</p></div>
    <div class="card"><h3>📈 ${L("আপনার অগ্রগতি","Your progress")}</h3>
      <p>${L("ধারাবাহিক দিন (streak)","Day streak")}: <strong>${bnNum(streak())}</strong> ·
         ${L("শেখা শব্দ","Words learned")}: <strong>${bnNum(known)}/${bnNum(c.vocab)}</strong> ·
         ${L("সম্পন্ন mock","Mocks completed")}: <strong>${bnNum(mocksDone)}</strong>
         ${lastBand?`· ${L("সর্বশেষ band","Latest band")}: <strong>${fmtBand(lastBand.band)}</strong>`:""}</p>
      <div class="progressbar"><div style="width:${c.vocab?Math.round(known/c.vocab*100):0}%"></div></div>
      <p class="small muted">${L("অগ্রগতি শুধু এই ব্রাউজারেই থাকে (localStorage) — অন্য ফোন/ব্রাউজারে যাবে না, ব্রাউজারের data মুছলে হারিয়ে যাবে।","Progress lives only in this browser (localStorage) — it will not move to another device and is lost if you clear browser data.")}</p></div>
  </div>
  <h2>${L("কোথা থেকে শুরু করবেন?","Where to start")}</h2>
  <div class="grid">
    <a class="card" href="#/roadmap"><h3>🗺️ ${L("রোডম্যাপ ও ১২ সপ্তাহের পরিকল্পনা","Roadmap & 12-week plan")}</h3><p class="muted">${L("Foundation থেকে Band 8 — ধাপে ধাপে, বাস্তবসম্মত প্রত্যাশাসহ।","Foundation to Band 8, step by step, with honest expectations.")}</p></a>
    <a class="card" href="#/lessons"><h3>🎓 ${L("চার module-এর lesson","Lessons for all four modules")}</h3><p class="muted">${L("প্রতিটি question type-এর কৌশল, সাধারণ ভুল, band ব্যাখ্যা।","Strategy for every question type, common mistakes, band explanations.")}</p></a>
    <a class="card" href="#/library"><h3>📚 ${L("প্র্যাকটিস লাইব্রেরি","Practice library")}</h3><p class="muted">${L("সব practice এক জায়গায়, খোঁজা ও filterসহ।","All practice in one place, with search and filters.")}</p></a>
    <a class="card" href="#/papers"><h3>📝 ${L("আগের প্রশ্নপত্র সমাধান","Solved question papers")}</h3><p class="muted">${L("Past-paper ধাঁচের পূর্ণ প্রশ্নপত্র — নিজে solve করুন বা ধাপে ধাপে solution দেখুন, ফাঁদ ও paraphraseসহ।","Past-paper style full papers — solve them yourself or study the step-by-step solutions, with traps and paraphrases.")}</p></a>
    <a class="card" href="#/calculator"><h3>🧮 ${L("Band হিসাবযন্ত্র","Band calculator")}</h3><p class="muted">${L("চার module-এর band থেকে overall band, আসল rounding নিয়মে।","Overall band from four module bands, with the real rounding rule.")}</p></a>
  </div>
  ${hist.length?`<h2>${L("সাম্প্রতিক ফলাফল","Recent results")}</h2><div class="card">${hist.map(h=>`
    <div class="history-item"><span>${esc(h.title)}</span><span class="muted small">${esc(h.date)}${h.total?` · ${bnNum(h.score)}/${bnNum(h.total)}`:""}${h.band!=null?` · Band <strong>${fmtBand(h.band)}</strong>`:""}</span></div>`).join("")}</div>`:""}
  <div class="notice plain"><strong>${L("সৎ প্রত্যাশা:","Honest expectations:")}</strong>
  ${L("Band 8 মানে C1 স্তরের ইংরেজি। Beginner থেকে সেখানে পৌঁছাতে সাধারণত অনেক মাসের নিয়মিত পড়াশোনা লাগে — এই সাইট পথ ও উপাদান দেবে, কিন্তু কোনো সাইটই ফলাফলের গ্যারান্টি দিতে পারে না। প্রতিদিনের ধারাবাহিকতাই আসল চাবিকাঠি।","Band 8 means C1-level English. Getting there from beginner level usually takes many months of regular study — this site gives you the path and materials, but no site can guarantee a result. Daily consistency is the real key.")}</div>`;
}

function pageRoadmap(){
  const R=window.DATA_ROADMAP;
  return `<h1>🗺️ ${L("রোডম্যাপ: Beginner থেকে Band 8","Roadmap: beginner to Band 8")}</h1>
  <p class="muted">${L("আসল পরীক্ষার কাঠামো: Listening ৪ section / ৪০ প্রশ্ন (~৩০ মিনিট), Reading ৩ passage / ৪০ প্রশ্ন (৬০ মিনিট), Writing ২ task (Task 1 কমপক্ষে ১৫০ শব্দ, Task 2 কমপক্ষে ২৫০ শব্দ, মোট ৬০ মিনিট), Speaking ৩ part (১১–১৪ মিনিট)। Overall band = চার module-এর গড়, নিকটতম অর্ধ-band-এ rounding (.25 ও .75 উপরে ওঠে)।","The real test: Listening 4 sections / 40 questions (~30 min), Reading 3 passages / 40 questions (60 min), Writing 2 tasks (Task 1 at least 150 words, Task 2 at least 250 words, 60 min total), Speaking 3 parts (11–14 min). Overall band = average of the four modules, rounded to the nearest half band (.25 and .75 round up).")}</p>
  ${R.stages.map(s=>{const d=s[LANG];return `<div class="card" style="margin:14px 0"><span class="tag">${esc(s.band)}</span><h3>${esc(d.title)}</h3><ul class="tight">${d.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></div>`;}).join("")}
  <h2>${L("১২ সপ্তাহের study plan","12-week study plan")}</h2>
  <div class="table-wrap"><table><tr><th>${L("সপ্তাহ","Week")}</th><th>${L("কাজ","Focus")}</th></tr>
  ${R.weeks.map(w=>`<tr><td>${bnNum(w.w)}</td><td>${esc(w[LANG])}</td></tr>`).join("")}</table></div>
  <h2>${L("প্রতিদিনের routine (প্রায় ২ ঘণ্টা)","Daily routine (about 2 hours)")}</h2>
  <div class="table-wrap"><table><tr><th>${L("সময়","Time")}</th><th>${L("কাজ","Activity")}</th></tr>
  ${R.routine.map(r=>`<tr><td>${esc(r.time)}</td><td>${esc(r[LANG])}</td></tr>`).join("")}</table></div>
  <p class="muted">${L("সময় কম থাকলে প্রতিদিন অন্তত শব্দভান্ডার + একটি দক্ষতা করুন — একদিন পুরো বাদ দেওয়ার চেয়ে অল্প করে প্রতিদিন ভালো।","If time is short, do at least vocabulary plus one skill daily — a little every day beats skipping days.")}</p>
  <h2>${L("Band মানে কী?","What do the bands mean?")}</h2>
  <div class="table-wrap"><table><tr><th>Band</th><th>${L("অর্থ","Meaning")}</th></tr>
  ${window.DATA_BANDS.map(b=>`<tr><td><strong>${esc(b.band)}</strong></td><td>${esc(b[LANG])}</td></tr>`).join("")}</table></div>`;
}

function pageLessons(){
  const mods=["listening","reading","writing","speaking"];
  return `<h1>🎓 ${L("Lesson: চার module-এর কৌশল","Lessons: strategy for all four modules")}</h1>
  <div class="grid2">${mods.map(m=>{const d=window.DATA_LESSONS[m][LANG];
    return `<a class="card" href="#/lessons/${m}"><h3>${window.DATA_LESSONS[m].icon} ${esc(d.title)}</h3><p class="muted">${esc(d.overview.slice(0,180))}…</p><span class="tag">${L(bnNum(d.types.length)+"টি lesson",d.types.length+" lessons")}</span></a>`;}).join("")}</div>
  <div class="card"><h3>${L("Band descriptor সহজ ভাষায়","Band descriptors in plain language")}</h3>
  <div class="table-wrap"><table><tr><th>Band</th><th>${L("অর্থ","Meaning")}</th></tr>
  ${window.DATA_BANDS.map(b=>`<tr><td><strong>${esc(b.band)}</strong></td><td>${esc(b[LANG])}</td></tr>`).join("")}</table></div></div>`;
}
function pageLessonModule(m){
  const mod=window.DATA_LESSONS[m]; if(!mod)return pageLessons();
  const d=mod[LANG];
  const practiceLink={listening:"#/listening",reading:"#/reading",writing:"#/writing",speaking:"#/speaking"}[m];
  return `<p><a href="#/lessons">← ${L("সব lesson","All lessons")}</a></p>
  <h1>${mod.icon} ${esc(d.title)}</h1><p>${esc(d.overview)}</p>
  <h2>${L("Question type ধরে কৌশল","Strategy by question type")} (${L(bnNum(d.types.length)+"টি lesson",d.types.length+" lessons")})</h2>
  ${d.types.map(t=>`<div class="card" style="margin:12px 0"><h3>${esc(t[0])}</h3><p>${esc(t[1])}</p></div>`).join("")}
  <h2>${L("সাধারণ ভুল","Common mistakes")}</h2>
  <div class="card"><ul class="tight">${d.mistakes.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
  <h2>${L("টিপস","Tips")}</h2>
  <div class="card"><ul class="tight">${d.tips.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
  <p style="margin-top:20px"><a class="btn" href="${practiceLink}">${L("এখন প্র্যাকটিস করুন","Practise now")}</a></p>`;
}

/* ---------- vocabulary ---------- */
let vocabState={topic:"All",query:"",mode:"list",queue:[],idx:0,revealed:false};
function vocabTopics(){return["All",...new Set(VOCAB.map(v=>v.topic))];}
function pageVocab(){
  const known=Object.values(store.vocab).filter(v=>v.known).length;
  return `<h1>🃏 ${L("শব্দভান্ডার","Vocabulary")} <span class="muted" style="font-size:18px">(${bnNum(VOCAB.length)} ${L("শব্দ","words")})</span></h1>
  <p class="muted">${L("Topic অনুযায়ী শব্দ, বাংলা ও ইংরেজি অর্থ, উদাহরণ বাক্য ও collocation। Flashcard-এ \"জানি / জানি না\" দিলে spaced repetition-ধাঁচে শব্দ আবার ফিরে আসবে।","Words by topic with Bangla and English meanings, example sentences and collocations. Marking flashcards known/unknown brings words back in spaced-repetition style.")}
  ${L("শেখা হয়েছে","Learned")}: <strong>${bnNum(known)}/${bnNum(VOCAB.length)}</strong></p>
  <div class="toolbar">
    <input type="search" id="vocab-q" placeholder="${L("শব্দ খুঁজুন…","Search words…")}" value="${esc(vocabState.query)}">
    <button class="btn small ${vocabState.mode==="flash"?"":"ghost"}" id="vocab-flash-btn">🃏 Flashcard</button>
    <button class="btn small ${vocabState.mode==="list"?"":"ghost"}" id="vocab-list-btn">${L("তালিকা","List")}</button>
  </div>
  <div class="toolbar" id="vocab-topics">${vocabTopics().map(t=>`<button class="chip ${vocabState.topic===t?"on":""}" data-topic="${esc(t)}">${esc(t==="All"?L("সব topic","All topics"):t)}</button>`).join("")}</div>
  <div id="vocab-body"></div>`;
}
function filteredVocab(){
  const q=vocabState.query.trim().toLowerCase();
  return VOCAB.filter(v=>(vocabState.topic==="All"||v.topic===vocabState.topic)&&
    (!q||v.w.toLowerCase().includes(q)||(v.bn||"").includes(q)||(v.meaning||"").toLowerCase().includes(q)));
}
function renderVocabBody(){
  const body=$("#vocab-body");if(!body)return;
  const list=filteredVocab();
  if(vocabState.mode==="flash"){
    if(!vocabState.queue.length||vocabState.idx>=vocabState.queue.length){
      const now=Date.now();
      vocabState.queue=[...list].sort((a,b)=>{
        const da=store.vocab[a.w]?.due||0, db=store.vocab[b.w]?.due||0;
        return (da<=now?0:1)-(db<=now?0:1)||da-db;});
      vocabState.idx=0;vocabState.revealed=false;
    }
    const v=vocabState.queue[vocabState.idx];
    if(!v){body.innerHTML=`<p class="muted">${L("কোনো শব্দ পাওয়া যায়নি।","No words found.")}</p>`;return;}
    body.innerHTML=`<p class="muted small">${bnNum(vocabState.idx+1)} / ${bnNum(vocabState.queue.length)} · ${esc(v.topic)}</p>
    <div class="flash"><div class="word">${esc(v.w)}</div><div class="pos">${esc(v.pos||"")}</div>
    ${vocabState.revealed?`<p style="font-size:20px"><strong>${esc(v.bn||"")}</strong></p><p>${esc(v.meaning||"")}</p>
      <p class="en muted">"${esc(v.example||"")}"</p><p><span class="tag">${esc(v.collocation||"")}</span></p>`
      :`<p class="muted">${L("অর্থ মনে করার চেষ্টা করুন, তারপর দেখুন।","Try to recall the meaning, then reveal it.")}</p>`}
    </div>
    <div style="text-align:center">
    ${vocabState.revealed
      ?`<button class="btn" id="flash-known">✓ ${L("জানি","I know it")}</button>
        <button class="btn ghost" id="flash-unknown">✗ ${L("জানি না","Don't know")}</button>`
      :`<button class="btn" id="flash-reveal">${L("অর্থ দেখুন","Reveal meaning")}</button>`}
    </div>`;
    const reveal=$("#flash-reveal");if(reveal)reveal.onclick=()=>{vocabState.revealed=true;renderVocabBody();};
    const mark=known=>{
      const prev=store.vocab[v.w]||{box:0};
      const box=known?Math.min((prev.box||0)+1,5):0;
      const days=[0,1,2,4,7,14][box];
      store.vocab[v.w]={known:known||prev.known&&box>0,box,due:Date.now()+days*86400000};
      if(!known)store.vocab[v.w].known=false;
      touchDay();save();vocabState.idx++;vocabState.revealed=false;renderVocabBody();
    };
    const k=$("#flash-known"),u=$("#flash-unknown");
    if(k)k.onclick=()=>mark(true); if(u)u.onclick=()=>mark(false);
  }else{
    body.innerHTML=list.length?`<div class="vocab-grid">${list.map(v=>`
      <div class="vocab-card"><span class="w">${esc(v.w)}</span> <span class="muted small"><em>${esc(v.pos||"")}</em> · ${esc(v.topic)}</span>
      ${store.vocab[v.w]?.known?` <span class="known-dot">✓ ${L("শেখা","learned")}</span>`:""}
      <p style="margin:6px 0"><strong>${esc(v.bn||"")}</strong> — ${esc(v.meaning||"")}</p>
      <p class="en muted small">"${esc(v.example||"")}"</p>
      <span class="tag">${esc(v.collocation||"")}</span></div>`).join("")}</div>`
      :`<p class="muted">${L("কোনো শব্দ পাওয়া যায়নি।","No words found.")}</p>`;
  }
}
function wireVocab(){
  const q=$("#vocab-q");
  if(q)q.oninput=()=>{vocabState.query=q.value;vocabState.queue=[];renderVocabBody();};
  $$("#vocab-topics .chip").forEach(ch=>ch.onclick=()=>{
    vocabState.topic=ch.dataset.topic;vocabState.queue=[];
    $$("#vocab-topics .chip").forEach(x=>x.classList.toggle("on",x===ch));renderVocabBody();});
  const fb=$("#vocab-flash-btn"),lb=$("#vocab-list-btn");
  if(fb)fb.onclick=()=>{vocabState.mode="flash";vocabState.queue=[];route();};
  if(lb)lb.onclick=()=>{vocabState.mode="list";route();};
  renderVocabBody();
}

/* ---------- grammar ---------- */
function pageGrammar(){
  return `<h1>📐 ${L("ব্যাকরণ","Grammar")} <span class="muted" style="font-size:18px">(${bnNum(GRAMMAR.length)} lesson)</span></h1>
  <p class="muted">${L("প্রতিটি lesson-এ ব্যাখ্যা, উদাহরণ ও উত্তরসহ ছোট exercise। Band 7–8-এর জন্য জটিল বাক্যের নিয়ন্ত্রণ অপরিহার্য।","Each lesson has an explanation, examples and a short exercise with answers. Control of complex sentences is essential for Band 7–8.")}</p>
  <div class="grid2">${GRAMMAR.map(g=>`<a class="card" href="#/grammar/${g.id}"><h3>${esc(g.title)}</h3>
    <p class="muted">${esc(LANG==="bn"?(g.bn||""):(g.summary_en||g.bn||""))}</p>
    ${store.done["grammar-"+g.id]?`<span class="tag">✓ ${L("সম্পন্ন","done")}</span>`:""}</a>`).join("")}</div>`;
}
function pageGrammarDetail(id){
  const g=GRAMMAR.find(x=>x.id===id);if(!g)return pageGrammar();
  const explain=LANG==="bn"?(g.explain_bn||g.explain||""):(g.explain_en||g.explain||"");
  return `<p><a href="#/grammar">← ${L("সব ব্যাকরণ lesson","All grammar lessons")}</a></p>
  <h1>${esc(g.title)}</h1>
  <p class="muted">${esc(LANG==="bn"?(g.bn||""):(g.summary_en||""))}</p>
  <div class="card">${explain.split(/\n+/).map(p=>`<p>${esc(p)}</p>`).join("")}
  <h3>${L("উদাহরণ","Examples")}</h3><ul class="tight en">${(g.examples||[]).map(e=>`<li>${esc(e)}</li>`).join("")}</ul></div>
  <h2>${L("অনুশীলনী","Exercise")}</h2>
  <form id="grammar-form">${(g.exercise||[]).map((q,i)=>questionHTML(
    {id:g.id+"-"+i,q:q.q,type:"mcq",options:q.options,answer:q.answer,explain_bn:q.explain_bn,explain_en:q.explain_en},i,"gr")).join("")}
  <button type="submit" class="btn">${L("উত্তর যাচাই করুন","Check answers")}</button>
  <span id="grammar-score" style="margin-left:10px"></span></form>`;
}
function wireGrammarDetail(id){
  const g=GRAMMAR.find(x=>x.id===id);if(!g)return;
  const form=$("#grammar-form");if(!form)return;
  form.onsubmit=e=>{e.preventDefault();
    const set={questions:(g.exercise||[]).map((q,i)=>({id:g.id+"-"+i,...q,type:"mcq"}))};
    const ans=collectAnswers([set],"gr");
    const{score,total}=scoreSets([set],ans);
    revealAnswers([set],ans,"gr");
    $("#grammar-score").innerHTML=`<strong>${bnNum(score)}/${bnNum(total)}</strong>`;
    store.done["grammar-"+g.id]=true;touchDay();save();
  };
}

/* ---------- listening / reading practice ---------- */
function setCard(kind,set){
  const mock=isMockId(set.id),paper=isPaperId(set.id);
  const label=kind==="listening"
    ?`${L("Section","Section")} ${bnNum(set.part)} · ${bnNum(set.questions.length)} ${L("প্রশ্ন","questions")}`
    :`${esc(set.topic||"")} · ${bnNum(set.questions.length)} ${L("প্রশ্ন","questions")} · ${esc(set.level||"")}`;
  return `<a class="card" href="#/${kind}/${set.id}"><h3>${esc(set.title)}</h3>
    <p class="muted small">${label}</p>
    <span class="tag ${mock||paper?"":"grey"}">${paper?L("Solved Paper-এর অংশ — solutionসহ","Part of a solved paper — with solutions"):mock?L("Mock-এর অংশ — আলাদাভাবেও করা যাবে","Part of a mock — also playable alone"):L("Practice","Practice")}</span>
    ${store.done[kind+"-"+set.id]?`<span class="tag">✓ ${L("সম্পন্ন","done")}</span>`:""}</a>`;
}
function pageListeningList(){
  return `<h1>🎧 ${L("শ্রবণ (Listening) প্র্যাকটিস","Listening practice")}</h1>
  <p class="muted">${L("প্রতিটি section-এ ১০টি প্রশ্ন। অডিও ব্রাউজারের TTS কণ্ঠে চলবে; জমা দিলে score, প্রতিটি উত্তরের ব্যাখ্যা ও transcript পাবেন।","10 questions per section. Audio plays in your browser's TTS voice; submit for your score, explanations and the transcript.")}</p>
  <div class="grid2">${LISTENING.map(s=>setCard("listening",s)).join("")}</div>`;
}
function pageReadingList(){
  return `<h1>📖 ${L("পঠন (Reading) প্র্যাকটিস","Reading practice")}</h1>
  <p class="muted">${L("Academic ধাঁচের passage, timerসহ। জমা দিলে score ও প্রতিটি উত্তরের ব্যাখ্যা — কোন লাইন থেকে উত্তর এসেছে তাসহ।","Academic-style passages with a timer. Submit for your score and an explanation of every answer, including which lines it comes from.")}</p>
  <div class="grid2">${READING.map(s=>setCard("reading",s)).join("")}</div>`;
}
function passageHTML(set){
  return `<div class="passage"><h3 class="en">${esc(set.title)}</h3>
  ${set.paragraphs.map((p,i)=>`<p><span class="pnum">${String.fromCharCode(65+i)}</span>${esc(p)}</p>`).join("")}</div>`;
}
function pageListeningSet(id){
  const set=LISTENING.find(s=>s.id===id);if(!set)return pageListeningList();
  const ctx=LANG==="bn"?(set.context_bn||set.context||""):(set.context_en||set.context||"");
  return `<p><a href="#/listening">← ${L("সব Listening section","All Listening sections")}</a></p>
  <div class="exam-head"><strong>${esc(set.title)}</strong><span class="muted small">${L("Section","Section")} ${bnNum(set.part)} · ${bnNum(set.questions.length)} ${L("প্রশ্ন","questions")}</span></div>
  <p class="muted">${esc(ctx)}</p>
  ${audioBarHTML("set")}
  <form id="exam-form">${set.questions.map((q,i)=>questionHTML(q,i,"ex")).join("")}
  <button type="submit" class="btn">${L("জমা দিন ও score দেখুন","Submit and see score")}</button></form>
  <div id="exam-result"></div>
  <details style="margin-top:18px"><summary style="cursor:pointer">${L("Transcript দেখুন (জমা দেওয়ার পর দেখাই ভালো)","Show transcript (best after submitting)")}</summary>
  <div class="transcript">${esc(set.transcript)}</div></details>`;
}
function pageReadingSet(id){
  const set=READING.find(s=>s.id===id);if(!set)return pageReadingList();
  return `<p><a href="#/reading">← ${L("সব Reading passage","All Reading passages")}</a></p>
  <div class="exam-head"><strong>${esc(set.title)}</strong>
  <span>${L("সময়","Time")}: <span class="timer" id="exam-timer">${fmtTime((set.minutes||20)*60)}</span></span></div>
  ${passageHTML(set)}
  <form id="exam-form">${set.questions.map((q,i)=>questionHTML(q,i,"ex")).join("")}
  <button type="submit" class="btn">${L("জমা দিন ও score দেখুন","Submit and see score")}</button></form>
  <div id="exam-result"></div>`;
}
function wireExamSet(kind,set){
  if(kind==="listening")wireTTS("set",set.transcript);
  if(kind==="reading"){const el=$("#exam-timer");if(el)startCountdown(el,(set.minutes||20)*60,
    ()=>{const r=$("#exam-result");if(r&&!r.innerHTML)r.innerHTML=`<div class="notice">${L("সময় শেষ! এখন জমা দিন।","Time is up! Submit now.")}</div>`;});}
  const form=$("#exam-form");if(!form)return;
  form.onsubmit=e=>{e.preventDefault();
    const ans=collectAnswers([set],"ex");
    const{score,total}=scoreSets([set],ans);
    revealAnswers([set],ans,"ex");
    const scaled=Math.round(score/total*40);
    const band=rawToBand(scaled,kind);
    $("#exam-result").innerHTML=`<div class="score-banner"><div class="big">${bnNum(score)}/${bnNum(total)}</div>
      <p>${L("৪০-এ রূপান্তর করলে প্রায়","Scaled to 40, about")} <strong>${bnNum(scaled)}/40</strong> · ${L("আনুমানিক Band","Approximate Band")} <strong>${fmtBand(band)}</strong></p>
      <p class="small muted">${L("এটি একটি মাত্র section/passage থেকে আনুমানিক হিসাব; আসল band পুরো ৪০ প্রশ্নের ওপর নির্ভর করে।","This is an estimate from one section/passage; your real band depends on all 40 questions.")}</p></div>`;
    $("#exam-result").scrollIntoView({behavior:"smooth"});
    store.done[kind+"-"+set.id]=true;
    addHistory(kind,set.title,score,total,band);
  };
}

/* ---------- writing ---------- */
function chartHTML(chart){
  if(!chart)return"";
  const colors=["#c8556b","#7fa3b8","#c9a86a","#8a9a7b","#9a86b8"];
  if(chart.type==="table"){
    return `<div class="chart-wrap"><h3 class="en" style="text-align:center">${esc(chart.title||"")}</h3>
    <div class="table-wrap"><table><tr>${(chart.columns||[]).map(c=>`<th>${esc(c)}</th>`).join("")}</tr>
    ${(chart.rows||[]).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div></div>`;
  }
  if(chart.type==="process"){
    return `<div class="chart-wrap"><h3 class="en" style="text-align:center">${esc(chart.title||"")}</h3>
    <div class="process-steps">${(chart.steps||[]).map((s,i)=>`${i?'<span class="arr">→</span>':""}<span class="step">${esc(s)}</span>`).join("")}</div></div>`;
  }
  const labels=chart.labels||[],datasets=chart.datasets||[];
  const W=640,H=320,padL=48,padB=44,padT=34;
  const maxV=Math.max(10,...datasets.flatMap(d=>d.values))*1.15;
  const iw=W-padL-16,ih=H-padT-padB;
  let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(chart.title||"chart")}">`;
  svg+=`<text x="${W/2}" y="20" fill="#f2f0ec" font-size="16" font-weight="600" text-anchor="middle" font-family="Inter,sans-serif">${esc(chart.title||"")}</text>`;
  for(let g=0;g<=4;g++){const y=padT+ih-(ih*g/4),v=Math.round(maxV*g/4);
    svg+=`<line x1="${padL}" y1="${y}" x2="${W-16}" y2="${y}" stroke="#33343e"/><text x="${padL-8}" y="${y+4}" fill="#8b887f" font-size="12" text-anchor="end" font-family="Inter,sans-serif">${v}</text>`;}
  if(chart.type==="line"){
    datasets.forEach((d,di)=>{
      const pts=d.values.map((v,i)=>`${padL+iw*(labels.length===1?0.5:i/(labels.length-1))},${padT+ih-(v/maxV)*ih}`).join(" ");
      svg+=`<polyline points="${pts}" fill="none" stroke="${colors[di%colors.length]}" stroke-width="3"/>`;
      d.values.forEach((v,i)=>{svg+=`<circle cx="${padL+iw*(labels.length===1?0.5:i/(labels.length-1))}" cy="${padT+ih-(v/maxV)*ih}" r="4" fill="${colors[di%colors.length]}"/>`;});
    });
  }else if(chart.type==="pie"){
    const vals=datasets[0]?.values||[],total=vals.reduce((a,b)=>a+b,0)||1;
    let ang=-Math.PI/2;const cx=W/2,cy=padT+ih/2+6,r=Math.min(iw,ih)/2-8;
    vals.forEach((v,i)=>{const a2=ang+(v/total)*Math.PI*2;
      const x1=cx+r*Math.cos(ang),y1=cy+r*Math.sin(ang),x2=cx+r*Math.cos(a2),y2=cy+r*Math.sin(a2);
      svg+=`<path d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${a2-ang>Math.PI?1:0} 1 ${x2},${y2} Z" fill="${colors[i%colors.length]}" stroke="#141519" stroke-width="2"/>`;
      ang=a2;});
    svg+=labels.map((lb,i)=>`<text x="${cx}" y="${H-8}" fill="none"></text>`).join("");
    return `<div class="chart-wrap">${svg}</svg><div class="legend">${labels.map((lb,i)=>`<span><i style="background:${colors[i%colors.length]}"></i>${esc(lb)} (${esc(datasets[0].values[i])})</span>`).join("")}</div></div>`;
  }else{ /* bar */
    const groupW=iw/Math.max(labels.length,1),barW=Math.min(34,groupW/(datasets.length+0.6));
    labels.forEach((lb,li)=>{datasets.forEach((d,di)=>{const v=d.values[li]||0,h=(v/maxV)*ih;
      const x=padL+groupW*li+(groupW-barW*datasets.length)/2+barW*di;
      svg+=`<rect x="${x}" y="${padT+ih-h}" width="${barW-3}" height="${h}" rx="3" fill="${colors[di%colors.length]}"/>`;});});
  }
  labels.forEach((lb,i)=>{const x=chart.type==="line"?padL+iw*(labels.length===1?0.5:i/(labels.length-1)):padL+(iw/Math.max(labels.length,1))*(i+0.5);
    svg+=`<text x="${x}" y="${H-padB+20}" fill="#b3afa6" font-size="12.5" text-anchor="middle" font-family="Inter,sans-serif">${esc(lb)}</text>`;});
  svg+="</svg>";
  const legend=datasets.length>1||chart.type!=="bar"
    ?`<div class="legend">${datasets.map((d,i)=>`<span><i style="background:${colors[i%colors.length]}"></i>${esc(d.name||"")}</span>`).join("")}</div>`:"";
  return `<div class="chart-wrap">${svg}${legend}</div>`;
}
function writingKindLabel(w){
  return w.kind==="task1-academic"?L("Task 1 · Academic","Task 1 · Academic")
    :w.kind==="task1-letter"?L("Task 1 · General (চিঠি)","Task 1 · General (letter)")
    :L("Task 2 · Essay","Task 2 · Essay");
}
function pageWritingList(){
  return `<h1>✍️ ${L("লিখন (Writing) প্র্যাকটিস","Writing practice")}</h1>
  <p class="muted">${L("Task 1 (chart/table/process ও চিঠি) এবং Task 2-এর সব ধরন — timer, word count, কাঠামো গাইড, checklist, Band 8 model answer ও বিশ্লেষণসহ।","Task 1 (charts/tables/processes and letters) and every Task 2 type — with timer, word count, structure guide, checklist, Band 8 model answers and analysis.")}</p>
  <div class="grid2">${WRITING.map(w=>`<a class="card" href="#/writing/${w.id}"><span class="tag">${writingKindLabel(w)}</span><span class="tag grey">${esc(w.type||"")}</span>
    <p class="en" style="margin-top:10px">${esc(w.prompt.slice(0,170))}…</p>
    <p class="muted small">${L("কমপক্ষে","At least")} ${bnNum(w.minWords)} ${L("শব্দ","words")} · ${bnNum(w.minutes)} ${L("মিনিট","minutes")}</p></a>`).join("")}</div>`;
}
function heuristicFeedback(text,minWords){
  const words=text.trim()?text.trim().split(/\s+/):[];
  const paras=text.split(/\n\s*\n/).filter(p=>p.trim()).length;
  const sentences=text.split(/[.!?]+/).filter(s=>s.trim().length>2);
  const linkers=["however","moreover","furthermore","in addition","on the other hand","in contrast","therefore","consequently","for example","for instance","in conclusion","overall","firstly","secondly","finally","although","whereas","while","because","as a result","in my opinion","it is clear that"];
  const low=" "+text.toLowerCase()+" ";
  const found=linkers.filter(x=>low.includes(x));
  const avgSent=sentences.length?Math.round(words.length/sentences.length):0;
  const complex=(text.match(/\b(which|who|that|although|because|while|whereas|if|when|since|unless)\b/gi)||[]).length;
  const items=[];
  items.push([words.length>=minWords,
    L(`শব্দসংখ্যা ${bnNum(words.length)} (কমপক্ষে ${bnNum(minWords)} দরকার)`,`Word count ${words.length} (at least ${minWords} needed)`)]);
  items.push([paras>=3,L(`Paragraph ${bnNum(paras)}টি (৩–৫টি ভালো)`,`${paras} paragraphs (3–5 is good)`)]);
  items.push([found.length>=4,L(`Linking word পেয়েছি ${bnNum(found.length)} ধরনের: ${found.slice(0,6).join(", ")||"—"}`,`Found ${found.length} types of linking words: ${found.slice(0,6).join(", ")||"—"}`)]);
  items.push([avgSent>=12&&avgSent<=26,L(`বাক্যের গড় দৈর্ঘ্য ${bnNum(avgSent)} শব্দ`,`Average sentence length ${avgSent} words`)]);
  items.push([complex>=5,L(`জটিল বাক্যের চিহ্ন (which/although/because…) ${bnNum(complex)}টি`,`Complex-sentence markers (which/although/because…) ${complex}`)]);
  return items;
}
function writingEditorHTML(w,prefix){
  const structure=LANG==="bn"?(w.structure_bn||w.structure||[]):(w.structure_en||w.structure||[]);
  const checklist=LANG==="bn"?(w.checklist_bn||w.checklist||[]):(w.checklist_en||w.checklist||[]);
  const analysis=LANG==="bn"?(w.analysis_bn||w.analysis||""):(w.analysis_en||w.analysis||"");
  return `<div class="card"><span class="tag">${writingKindLabel(w)}</span><span class="tag grey">${esc(w.type||"")}</span>
    <p class="en" style="font-size:17.5px;white-space:pre-wrap">${esc(w.prompt)}</p>${chartHTML(w.chart)}</div>
  <div class="grid2">
    <div class="card"><h3>${L("কাঠামো গাইড","Structure guide")}</h3><ol class="tight">${structure.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
      <h3>${L("দরকারি phrase","Useful phrases")}</h3><p>${(w.useful||[]).map(u=>`<span class="tag grey en">${esc(u)}</span>`).join("")}</p></div>
    <div class="card"><h3>${L("জমা দেওয়ার আগে checklist","Checklist before you finish")}</h3>
      <ul class="checklist">${checklist.map((c,i)=>`<li><label><input type="checkbox" id="${prefix}-chk-${i}"><span>${esc(c)}</span></label></li>`).join("")}</ul></div>
  </div>
  <div class="exam-head"><span>${L("শব্দ","Words")}: <strong id="${prefix}-wc">0</strong> / ${bnNum(w.minWords)}+</span>
    <span>${L("সময়","Time")}: <span class="timer" id="${prefix}-timer">${fmtTime(w.minutes*60)}</span>
    <button class="btn small ghost" id="${prefix}-timer-btn" type="button">▶ ${L("Timer চালান","Start timer")}</button></span></div>
  <textarea id="${prefix}-text" rows="14" class="en" placeholder="${L("এখানে লিখুন… (খসড়া এই ব্রাউজারে সংরক্ষিত থাকবে)","Write here… (your draft is saved in this browser)")}">${esc(store.drafts[w.id]||"")}</textarea>
  <p><button class="btn" id="${prefix}-feedback-btn" type="button">${L("Feedback দেখুন","Get feedback")}</button>
     <button class="btn ghost" id="${prefix}-model-btn" type="button">${L("Band 8 model answer দেখুন","Show Band 8 model answer")}</button></p>
  <div id="${prefix}-feedback"></div>
  <div id="${prefix}-model" style="display:none">
    <h3>${L("Model answer (Band 8 মানের)","Model answer (Band 8 standard)")}</h3>
    <div class="model-answer">${esc(w.model)}</div>
    <div class="explain" style="margin-top:14px"><strong>${L("বিশ্লেষণ: কেন এটি Band 8 মানের","Analysis: why this is Band 8 standard")}</strong><div style="margin-top:6px">${esc(analysis)}</div></div>
  </div>
  <div class="card" style="margin-top:18px"><h3>${L("নিজে মূল্যায়ন (rubric)","Self-assessment rubric")}</h3>
    <p class="muted small">${L("প্রতিটি মাপকাঠিতে নিজেকে সৎভাবে band দিন। এটি অনুশীলনের জন্য — অফিসিয়াল examiner-এর নম্বর নয়।","Give yourself an honest band for each criterion. This is for practice — not an official examiner's score.")}</p>
    <div class="rubric">${[L("Task Achievement / Response","Task Achievement / Response"),L("Coherence & Cohesion (গঠন ও সংযোগ)","Coherence & Cohesion"),L("Lexical Resource (শব্দভান্ডার)","Lexical Resource"),L("Grammar (পরিসর ও নির্ভুলতা)","Grammar (range & accuracy)")].map((c,i)=>`
      <div><label class="small muted">${c}</label><select id="${prefix}-rub-${i}" style="width:100%">
      <option value="">—</option>${[5,5.5,6,6.5,7,7.5,8,8.5,9].map(b=>`<option value="${b}">${fmtBand(b)}</option>`).join("")}</select></div>`).join("")}
    </div><p id="${prefix}-rub-result"></p></div>`;
}
function wireWritingEditor(w,prefix,onSelfBand){
  const ta=$("#"+prefix+"-text");if(!ta)return;
  const wc=$("#"+prefix+"-wc");
  const upd=()=>{const n=ta.value.trim()?ta.value.trim().split(/\s+/).length:0;
    wc.textContent=bnNum(n);wc.style.color=n>=w.minWords?"var(--ok)":"var(--bad)";
    store.drafts[w.id]=ta.value;save();};
  ta.oninput=upd;upd();
  let started=false;
  $("#"+prefix+"-timer-btn").onclick=e=>{if(started)return;started=true;e.target.disabled=true;
    startCountdown($("#"+prefix+"-timer"),w.minutes*60,()=>{
      const f=$("#"+prefix+"-feedback");if(f)f.innerHTML=`<div class="notice">${L("সময় শেষ! checklist মিলিয়ে দেখুন।","Time is up! Go through the checklist.")}</div>`;});};
  $("#"+prefix+"-feedback-btn").onclick=()=>{
    const items=heuristicFeedback(ta.value,w.minWords);
    $("#"+prefix+"-feedback").innerHTML=`<div class="card"><h3>${L("স্বয়ংক্রিয় feedback","Automatic feedback")}</h3>
    <ul class="tight">${items.map(i=>`<li>${i[0]?"✅":"⚠️"} ${esc(i[1])}</li>`).join("")}</ul>
    <p class="small muted">${L("স্পষ্ট করে বলছি: এটি শব্দসংখ্যা, paragraph, linking word ও বাক্যের বৈচিত্র্য দেখে দেওয়া heuristic feedback — অফিসিয়াল examiner-এর নম্বর নয়, ধারণার মান বা ব্যাকরণের নির্ভুলতা এটি যাচাই করতে পারে না।","To be clear: this is heuristic feedback based on word count, paragraphs, linking words and sentence variety — not an official examiner's score. It cannot judge your ideas or grammar accuracy.")}</p></div>`;
    touchDay();
  };
  $("#"+prefix+"-model-btn").onclick=()=>{const m=$("#"+prefix+"-model");
    m.style.display=m.style.display==="none"?"block":"none";};
  [0,1,2,3].forEach(i=>{const sel=$("#"+prefix+"-rub-"+i);if(!sel)return;
    sel.onchange=()=>{const vals=[0,1,2,3].map(j=>parseFloat($("#"+prefix+"-rub-"+j).value)).filter(v=>!isNaN(v));
      if(vals.length===4){const avg=Math.round(vals.reduce((a,b)=>a+b,0)/4*2)/2;
        $("#"+prefix+"-rub-result").innerHTML=`${L("আপনার নিজের দেওয়া গড় band","Your self-assessed average band")}: <strong>${fmtBand(avg)}</strong>`;
        if(onSelfBand)onSelfBand(avg);}};});
}
function pageWritingDetail(id){
  const w=WRITING.find(x=>x.id===id);if(!w)return pageWritingList();
  return `<p><a href="#/writing">← ${L("সব Writing prompt","All Writing prompts")}</a></p>
  <h1>✍️ ${writingKindLabel(w)}</h1>${writingEditorHTML(w,"wr")}`;
}

/* ---------- speaking ---------- */
function pageSpeakingList(){
  return `<h1>🗣️ ${L("কথন (Speaking) প্র্যাকটিস","Speaking practice")}</h1>
  <p class="muted">${L("Part 1, 2 ও 3 — timer, নিজের উত্তর record করে শোনা, নমুনা উত্তর ও বিশ্লেষণসহ।","Parts 1, 2 and 3 — with timers, recording your own answers, sample answers and analysis.")}</p>
  ${[1,2,3].map(p=>`<h2>Part ${bnNum(p)}</h2><div class="grid2">
    ${SPEAKING.filter(s=>s.part===p).map(s=>`<a class="card" href="#/speaking/${s.id}"><h3>${esc(s.topic)}</h3>
    <p class="muted small en">${esc((s.cue||(s.questions||[])[0]||"").slice(0,120))}…</p></a>`).join("")}</div>`).join("")}`;
}
function speakingHTML(s,prefix){
  const analysis=LANG==="bn"?(s.analysis_bn||s.analysis||""):(s.analysis_en||s.analysis||"");
  return `<div class="card"><span class="tag">Part ${bnNum(s.part)}</span><h3>${esc(s.topic)}</h3>
  ${s.part===2?`<p class="en" style="font-size:17.5px">${esc(s.cue||"")}</p>
    <ul class="tight en">${(s.bullets||[]).map(b=>`<li>${esc(b)}</li>`).join("")}</ul>`
   :`<ol class="tight en">${(s.questions||[]).map(q=>`<li>${esc(q)}</li>`).join("")}</ol>`}
  <p>${(s.phrases||[]).map(p=>`<span class="tag grey en">${esc(p)}</span>`).join("")}</p></div>
  <div class="card"><h3>⏱️ ${L("Timer ও recording","Timer & recording")}</h3>
    <p>${s.part===2?L("প্রস্তুতি ১ মিনিট, তারপর ১–২ মিনিট বলুন।","Prepare for 1 minute, then speak for 1–2 minutes.")
      :L("প্রতিটি উত্তরে ৩০–৬০ সেকেন্ড (Part 1) / ১ মিনিটের বেশি (Part 3) বলার চেষ্টা করুন।","Aim for 30–60 seconds per answer in Part 1, over a minute in Part 3.")}</p>
    <p><span class="timer" id="${prefix}-timer">00:00</span></p>
    <p>${s.part===2?`<button class="btn small" id="${prefix}-prep" type="button">${L("১ মিনিট প্রস্তুতি","1-minute preparation")}</button>`:""}
    <button class="btn small" id="${prefix}-speak" type="button">${s.part===2?L("২ মিনিট বলুন","Speak for 2 minutes"):L("৬০ সেকেন্ড বলুন","Speak for 60 seconds")}</button>
    <button class="btn small ghost" id="${prefix}-rec" type="button">⏺ ${L("Record করুন","Record")}</button>
    <button class="btn small ghost" id="${prefix}-rec-stop" type="button" disabled>⏹ ${L("Record বন্ধ","Stop recording")}</button></p>
    <div id="${prefix}-rec-out"></div>
    <p class="small muted">${L("Recording শুধু আপনার ব্রাউজারেই থাকে, কোথাও পাঠানো হয় না। মাইক্রোফোনের অনুমতি না দিলে শুধু timer দিয়ে অনুশীলন করুন। উচ্চারণের টিপস: শব্দের stress ঠিক রাখুন, বাক্যের শেষে সুর নামান, তাড়াহুড়ো না করে স্পষ্ট বলুন — accent বদলানোর দরকার নেই।","Recordings stay in your browser and are never uploaded. If you decline microphone access, just practise with the timer. Pronunciation tips: keep word stress accurate, let your voice fall at the end of sentences, and speak clearly rather than fast — you do not need to change your accent.")}</p></div>
  <p><button class="btn ghost" id="${prefix}-sample-btn" type="button">${L("নমুনা উত্তর দেখুন","Show sample answer")}</button></p>
  <div id="${prefix}-sample" style="display:none"><h3>${L("নমুনা উত্তর","Sample answer")}</h3>
    <div class="model-answer">${esc(s.sample||"")}</div>
    <div class="explain" style="margin-top:14px"><strong>${L("বিশ্লেষণ","Analysis")}</strong><div style="margin-top:6px">${esc(analysis)}</div></div></div>`;
}
function wireSpeaking(s,prefix){
  const timerEl=$("#"+prefix+"-timer");
  const prep=$("#"+prefix+"-prep");
  if(prep)prep.onclick=()=>startCountdown(timerEl,60,()=>{timerEl.textContent=L("বলুন!","Speak!");});
  const speak=$("#"+prefix+"-speak");
  if(speak)speak.onclick=()=>{touchDay();startCountdown(timerEl,s.part===2?120:60,()=>{timerEl.textContent=L("সময় শেষ","Time up");});};
  $("#"+prefix+"-sample-btn").onclick=()=>{const m=$("#"+prefix+"-sample");
    m.style.display=m.style.display==="none"?"block":"none";};
  let recorder=null,chunks=[];
  const recBtn=$("#"+prefix+"-rec"),stopBtn=$("#"+prefix+"-rec-stop"),out=$("#"+prefix+"-rec-out");
  if(recBtn)recBtn.onclick=async()=>{
    if(!navigator.mediaDevices||!window.MediaRecorder){
      out.innerHTML=`<div class="notice">${L("এই ব্রাউজারে recording সমর্থিত নয় — timer দিয়ে অনুশীলন করুন।","Recording is not supported in this browser — practise with the timer.")}</div>`;return;}
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      recorder=new MediaRecorder(stream);chunks=[];
      recorder.ondataavailable=e=>chunks.push(e.data);
      recorder.onstop=()=>{stream.getTracks().forEach(t=>t.stop());
        const url=URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType||"audio/webm"}));
        out.innerHTML=`<p>${L("আপনার recording শুনুন:","Listen to your recording:")}</p><audio controls src="${url}" style="width:100%"></audio>`;
        recBtn.disabled=false;stopBtn.disabled=true;touchDay();};
      recorder.start();recBtn.disabled=true;stopBtn.disabled=false;
      out.innerHTML=`<p class="muted">⏺ ${L("Recording চলছে…","Recording…")}</p>`;
    }catch(e){
      out.innerHTML=`<div class="notice">${L("মাইক্রোফোনের অনুমতি পাওয়া যায়নি। অনুমতি দিলে record করা যাবে; না দিলেও timer দিয়ে অনুশীলন চলবে।","Microphone permission was not granted. Allow it to record, or just practise with the timer.")}</div>`;
    }
  };
  if(stopBtn)stopBtn.onclick=()=>{if(recorder&&recorder.state!=="inactive")recorder.stop();};
}
function pageSpeakingDetail(id){
  const s=SPEAKING.find(x=>x.id===id);if(!s)return pageSpeakingList();
  return `<p><a href="#/speaking">← ${L("সব Speaking topic","All Speaking topics")}</a></p>
  <h1>🗣️ Speaking Part ${bnNum(s.part)}</h1>${speakingHTML(s,"sp")}`;
}

/* ---------- full mock exams ---------- */
function pageMocks(){
  return `<h1>🏆 ${L("পূর্ণ Mock Exam","Full mock exams")}</h1>
  <p class="muted">${L("আসল ফরম্যাটে: Listening ৪ section / ৪০ প্রশ্ন → Reading ৩ passage / ৪০ প্রশ্ন (৬০ মিনিট) → Writing ২ task (৬০ মিনিট) → Speaking ৩ part। শেষে Listening/Reading-এর আনুমানিক band এবং Writing/Speaking-এ নিজের দেওয়া band থেকে overall band হিসাব হবে।","In the real format: Listening 4 sections / 40 questions → Reading 3 passages / 40 questions (60 min) → Writing 2 tasks (60 min) → Speaking 3 parts. At the end you get estimated Listening/Reading bands and an overall band using your self-assessed Writing/Speaking bands.")}</p>
  <div class="grid">${Array.from({length:MOCK_COUNT},(_,i)=>i+1).map(n=>{
    const done=store.history.filter(h=>h.type==="mock"&&h.title.includes("Mock "+n)).length;
    return `<div class="card"><h3>Mock ${bnNum(n)}</h3>
    <p class="muted small">${L("Listening ৪০ + Reading ৪০ প্রশ্ন, Writing ২ task, Speaking ৩ part","Listening 40 + Reading 40 questions, Writing 2 tasks, Speaking 3 parts")}
    ${done?`<br>✓ ${L("আগে দিয়েছেন","Taken before")} ${bnNum(done)} ${L("বার","time(s)")}`:""}</p>
    <a class="btn" href="#/mock/${n}">${L("Mock শুরু করুন","Start mock")}</a></div>`;}).join("")}</div>
  <div class="notice plain">${L("পরামর্শ: এক বসায়, বিরতি ছাড়া, ফোন দূরে রেখে দিন — আসল পরীক্ষার মতো। Mock-এর প্রতিটি section আলাদা practice হিসেবেও করা যায়।","Tip: sit it in one go, without breaks, phone away — like the real test. Every mock section is also available as separate practice.")}</div>`;
}
let M=null;
function loadMock(n){
  try{const saved=JSON.parse(localStorage.getItem("bandup_mock_draft")||"null");
    if(saved&&saved.n===n&&saved.stage!=="result")return saved;}catch(e){}
  return{n,stage:"intro",idx:0,answers:{},results:{},selfBands:{},readingEnd:null,writingEnd:null};
}
function saveMock(){try{localStorage.setItem("bandup_mock_draft",JSON.stringify(M));}catch(e){}}
function mockStepsHTML(){
  const stages=[["listening",L("শ্রবণ","Listening")],["reading",L("পঠন","Reading")],
    ["writing",L("লিখন","Writing")],["speaking",L("কথন","Speaking")],["result",L("ফলাফল","Result")]];
  const order=stages.map(s=>s[0]);const cur=order.indexOf(M.stage);
  return `<div class="steps-nav">${stages.map((s,i)=>`<span class="step-pill ${i===cur?"now":i<cur?"done":""}">${i<cur?"✓ ":""}${s[1]}</span>`).join("")}</div>`;
}
function pageMock(n){
  if(!M||M.n!==n)M=loadMock(n);
  if(M.stage==="intro"){
    return `<h1>🏆 Mock ${bnNum(n)}</h1>${mockStepsHTML()}
    <div class="card"><h3>${L("শুরুর আগে","Before you start")}</h3>
    <ul class="tight">
      <li>${L("Listening: ৪টি section, প্রতিটিতে ১০ প্রশ্ন। অডিও TTS কণ্ঠে চলবে — একবার শুনেই উত্তর দিন।","Listening: 4 sections, 10 questions each. Audio is TTS — answer after one listen.")}</li>
      <li>${L("Reading: ৩টি passage, ৪০ প্রশ্ন, মোট ৬০ মিনিটের timer।","Reading: 3 passages, 40 questions, 60-minute timer.")}</li>
      <li>${L("Writing: Task 1 + Task 2, মোট ৬০ মিনিটের timer।","Writing: Task 1 + Task 2, 60-minute timer.")}</li>
      <li>${L("Speaking: Part 1, 2, 3 — timer ও recordingসহ।","Speaking: Parts 1, 2, 3 — with timers and recording.")}</li>
      <li>${L("মাঝপথে পেজ ছেড়ে গেলে অগ্রগতি এই ব্রাউজারে সংরক্ষিত থাকবে।","If you leave midway, your progress is saved in this browser.")}</li>
    </ul>
    <button class="btn" id="mock-start">${L("Listening দিয়ে শুরু করুন","Start with Listening")}</button>
    <button class="btn ghost" id="mock-reset">${L("নতুন করে শুরু (আগের খসড়া মুছুন)","Restart (clear saved draft)")}</button></div>`;
  }
  if(M.stage==="listening"){
    const sets=mockListening(n),set=sets[M.idx];
    const ctx=LANG==="bn"?(set.context_bn||set.context||""):(set.context_en||set.context||"");
    return `<h1>🎧 Mock ${bnNum(n)} — Listening</h1>${mockStepsHTML()}
    <div class="exam-head"><strong>${L("Section","Section")} ${bnNum(M.idx+1)}/4 · ${esc(set.title)}</strong>
    <span class="muted small">${L("উত্তর দেওয়া হয়েছে","Answered")}: <span id="mock-answered">0</span>/40</span></div>
    <p class="muted">${esc(ctx)}</p>${audioBarHTML("mock")}
    <form id="mock-form">${set.questions.map((q,i)=>questionHTML(q,i+M.idx*10,"mk")).join("")}</form>
    <p>${M.idx>0?`<button class="btn ghost" id="mock-prev">← ${L("আগের section","Previous section")}</button>`:""}
    ${M.idx<3?`<button class="btn" id="mock-next">${L("পরের section","Next section")} →</button>`
      :`<button class="btn" id="mock-finish">${L("Listening জমা দিয়ে Reading-এ যান","Submit Listening, go to Reading")} →</button>`}</p>
    <details style="margin-top:14px"><summary style="cursor:pointer">${L("Transcript (mock শেষে দেখাই ভালো)","Transcript (best after the mock)")}</summary>
    <div class="transcript">${esc(set.transcript)}</div></details>`;
  }
  if(M.stage==="reading"){
    const sets=mockReading(n),set=sets[M.idx];
    const startQ=sets.slice(0,M.idx).reduce((a,s)=>a+s.questions.length,0);
    return `<h1>📖 Mock ${bnNum(n)} — Reading</h1>${mockStepsHTML()}
    <div class="exam-head"><strong>${L("Passage","Passage")} ${bnNum(M.idx+1)}/3</strong>
    <span>${L("বাকি সময়","Time left")}: <span class="timer" id="mock-timer">60:00</span></span></div>
    ${passageHTML(set)}
    <form id="mock-form">${set.questions.map((q,i)=>questionHTML(q,startQ+i,"mk")).join("")}</form>
    <p>${M.idx>0?`<button class="btn ghost" id="mock-prev">← ${L("আগের passage","Previous passage")}</button>`:""}
    ${M.idx<2?`<button class="btn" id="mock-next">${L("পরের passage","Next passage")} →</button>`
      :`<button class="btn" id="mock-finish">${L("Reading জমা দিয়ে Writing-এ যান","Submit Reading, go to Writing")} →</button>`}</p>`;
  }
  if(M.stage==="writing"){
    const tasks=mockWriting(n),w=tasks[M.idx];
    return `<h1>✍️ Mock ${bnNum(n)} — Writing</h1>${mockStepsHTML()}
    <div class="exam-head"><strong>Task ${bnNum(M.idx+1)}/2 · ${writingKindLabel(w)}</strong>
    <span>${L("বাকি সময়","Time left")}: <span class="timer" id="mock-timer">60:00</span></span></div>
    ${writingEditorHTML(w,"mkw")}
    <p style="margin-top:16px">${M.idx===0
      ?`<button class="btn" id="mock-next">${L("Task 2-তে যান","Go to Task 2")} →</button>`
      :`<button class="btn" id="mock-finish">${L("Writing শেষ করে Speaking-এ যান","Finish Writing, go to Speaking")} →</button>`}</p>
    <p class="small muted">${L("Rubric-এ নিজের band বসান — overall হিসাবের জন্য লাগবে। Model answer mock-এর পরে দেখাই ভালো।","Enter your self-assessed band in the rubric — it feeds the overall calculation. Best to view the model after the mock.")}</p>`;
  }
  if(M.stage==="speaking"){
    const parts=mockSpeaking(n),s=parts[M.idx];
    return `<h1>🗣️ Mock ${bnNum(n)} — Speaking</h1>${mockStepsHTML()}
    <div class="exam-head"><strong>Part ${bnNum(s.part)}/3 · ${esc(s.topic)}</strong></div>
    ${speakingHTML(s,"mks")}
    <div class="card" style="margin-top:16px"><h3>${L("Speaking-এ নিজের band","Your Speaking band")}</h3>
    <p class="muted small">${L("সাবলীলতা, শব্দভান্ডার, ব্যাকরণ ও উচ্চারণ মিলিয়ে সৎভাবে বসান। এটি নিজের মূল্যায়ন, অফিসিয়াল নম্বর নয়।","Judge fluency, vocabulary, grammar and pronunciation honestly. This is self-assessment, not an official score.")}</p>
    <select id="mock-speaking-band"><option value="">—</option>${[5,5.5,6,6.5,7,7.5,8,8.5,9].map(b=>`<option value="${b}" ${M.selfBands.speaking===b?"selected":""}>${fmtBand(b)}</option>`).join("")}</select></div>
    <p style="margin-top:16px">${M.idx<2
      ?`<button class="btn" id="mock-next">${L("পরের part","Next part")} →</button>`
      :`<button class="btn" id="mock-finish">${L("Mock শেষ করে ফলাফল দেখুন","Finish mock and see result")} 🏆</button>`}</p>`;
  }
  /* result */
  const r=M.results,overall=(r.listening&&r.reading&&M.selfBands.writing&&M.selfBands.speaking)
    ?overallBand(r.listening.band,r.reading.band,M.selfBands.writing,M.selfBands.speaking):null;
  return `<h1>🏆 Mock ${bnNum(n)} — ${L("ফলাফল","Result")}</h1>${mockStepsHTML()}
  <div class="score-banner"><div class="small muted">${L("Overall Band (আনুমানিক)","Overall Band (estimated)")}</div>
    <div class="big">${overall!=null?fmtBand(overall):"—"}</div>
    ${overall==null?`<p class="small">${L("Writing/Speaking-এর নিজের band বসানো হয়নি বলে overall হিসাব হয়নি।","Overall could not be calculated because Writing/Speaking self-bands were not entered.")}</p>`:""}</div>
  <div class="table-wrap"><table><tr><th>${L("Module","Module")}</th><th>${L("Score","Score")}</th><th>Band</th></tr>
    <tr><td>🎧 Listening</td><td>${r.listening?bnNum(r.listening.score)+"/40":"—"}</td><td><strong>${r.listening?fmtBand(r.listening.band):"—"}</strong></td></tr>
    <tr><td>📖 Reading</td><td>${r.reading?bnNum(r.reading.score)+"/40":"—"}</td><td><strong>${r.reading?fmtBand(r.reading.band):"—"}</strong></td></tr>
    <tr><td>✍️ Writing</td><td>${L("নিজের মূল্যায়ন","Self-assessed")}</td><td><strong>${M.selfBands.writing?fmtBand(M.selfBands.writing):"—"}</strong></td></tr>
    <tr><td>🗣️ Speaking</td><td>${L("নিজের মূল্যায়ন","Self-assessed")}</td><td><strong>${M.selfBands.speaking?fmtBand(M.selfBands.speaking):"—"}</strong></td></tr>
  </table></div>
  <p class="muted small">${L("Listening/Reading band প্রচলিত রূপান্তর টেবিল থেকে আনুমানিক — আসল পরীক্ষায় version অনুযায়ী সীমা এক-দুই নম্বর এদিক-ওদিক হতে পারে। Writing/Speaking band আপনার নিজের মূল্যায়ন। Overall আসল rounding নিয়মে হিসাব করা। ফলাফল history-তে সংরক্ষিত হয়েছে।","Listening/Reading bands are estimates from the commonly published conversion tables — real boundaries can shift by a mark or two between test versions. Writing/Speaking bands are your self-assessment. The overall uses the real rounding rule. The result is saved in your history.")}</p>
  <div id="mock-review"></div>
  <p><button class="btn" id="mock-review-btn">${L("Listening ও Reading-এর উত্তর ব্যাখ্যাসহ দেখুন","Review Listening & Reading answers with explanations")}</button>
  <a class="btn ghost" href="#/mocks">${L("সব mock","All mocks")}</a>
  <a class="btn ghost" href="#/">${L("হোম","Home")}</a></p>`;
}
function mockCollectCurrent(){
  if(M.stage==="listening"||M.stage==="reading"){
    const sets=M.stage==="listening"?mockListening(M.n):mockReading(M.n);
    Object.assign(M.answers,collectAnswers([sets[M.idx]],"mk"));
  }
  saveMock();
}
function mockRestoreCurrent(){
  if(M.stage!=="listening"&&M.stage!=="reading")return;
  const sets=M.stage==="listening"?mockListening(M.n):mockReading(M.n);
  sets[M.idx].questions.forEach(q=>{
    const v=M.answers[q.id];if(!v)return;
    document.getElementsByName("mk-"+q.id).forEach(el=>{
      if(el.type==="radio")el.checked=el.value===v;else el.value=v;});
  });
  const answered=Object.values(M.answers).filter(v=>String(v).trim()).length;
  const el=$("#mock-answered");if(el)el.textContent=bnNum(answered);
}
function wireMock(n){
  if(!M)return;
  const start=$("#mock-start");
  if(start)start.onclick=()=>{M.stage="listening";M.idx=0;saveMock();touchDay();route();};
  const reset=$("#mock-reset");
  if(reset)reset.onclick=()=>{localStorage.removeItem("bandup_mock_draft");M=null;route();};
  if(M.stage==="listening"){
    const sets=mockListening(n);wireTTS("mock",sets[M.idx].transcript);mockRestoreCurrent();
    const form=$("#mock-form");if(form)form.onchange=()=>{mockCollectCurrent();mockRestoreCurrent();};
  }
  if(M.stage==="reading"){
    mockRestoreCurrent();
    if(!M.readingEnd){M.readingEnd=Date.now()+60*60000;saveMock();}
    const el=$("#mock-timer");
    const tick=()=>{const left=(M.readingEnd-Date.now())/1000;el.textContent=fmtTime(left);
      el.classList.toggle("low",left<=300);};
    tick();every(1000,tick);
    const form=$("#mock-form");if(form)form.onchange=()=>mockCollectCurrent();
  }
  if(M.stage==="writing"){
    const tasks=mockWriting(n);
    if(!M.writingEnd){M.writingEnd=Date.now()+60*60000;saveMock();}
    const el=$("#mock-timer");
    const tick=()=>{const left=(M.writingEnd-Date.now())/1000;el.textContent=fmtTime(left);
      el.classList.toggle("low",left<=300);};
    tick();every(1000,tick);
    wireWritingEditor(tasks[M.idx],"mkw",band=>{
      const prev=M.selfBands["writingTask"+M.idx];
      M.selfBands["writingTask"+M.idx]=band;
      const vals=[M.selfBands.writingTask0,M.selfBands.writingTask1].filter(v=>v!=null);
      if(vals.length)M.selfBands.writing=Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*2)/2;
      saveMock();});
  }
  if(M.stage==="speaking"){
    const parts=mockSpeaking(n);wireSpeaking(parts[M.idx],"mks");
    const sel=$("#mock-speaking-band");
    if(sel)sel.onchange=()=>{M.selfBands.speaking=parseFloat(sel.value)||null;saveMock();};
  }
  const prev=$("#mock-prev"),next=$("#mock-next"),finish=$("#mock-finish");
  if(prev)prev.onclick=()=>{mockCollectCurrent();M.idx--;saveMock();route();};
  if(next)next.onclick=()=>{mockCollectCurrent();M.idx++;saveMock();route();window.scrollTo(0,0);};
  if(finish)finish.onclick=()=>{
    mockCollectCurrent();
    if(M.stage==="listening"){
      const sets=mockListening(n);const{score,total}=scoreSets(sets,M.answers);
      M.results.listening={score,total,band:rawToBand(score,"listening")};
      M.stage="reading";M.idx=0;
    }else if(M.stage==="reading"){
      const sets=mockReading(n);const{score,total}=scoreSets(sets,M.answers);
      M.results.reading={score,total,band:rawToBand(score,"reading")};
      M.stage="writing";M.idx=0;
    }else if(M.stage==="writing"){
      M.stage="speaking";M.idx=0;
    }else if(M.stage==="speaking"){
      M.stage="result";
      const r=M.results;
      const overall=(r.listening&&r.reading&&M.selfBands.writing&&M.selfBands.speaking)
        ?overallBand(r.listening.band,r.reading.band,M.selfBands.writing,M.selfBands.speaking):null;
      addHistory("mock",`Mock ${n} — Full Mock Exam`,
        (r.listening?.score||0)+(r.reading?.score||0),80,overall);
      localStorage.removeItem("bandup_mock_draft");
    }
    if(M.stage!=="result")saveMock();route();window.scrollTo(0,0);
  };
  const reviewBtn=$("#mock-review-btn");
  if(reviewBtn)reviewBtn.onclick=()=>{
    const lSets=mockListening(n),rSets=mockReading(n);
    $("#mock-review").innerHTML=
      `<h2>🎧 Listening — ${L("উত্তর ও ব্যাখ্যা","answers & explanations")}</h2>`+
      lSets.map((set,si)=>`<h3>${L("Section","Section")} ${bnNum(si+1)} · ${esc(set.title)}</h3>`+
        set.questions.map((q,i)=>questionHTML(q,si*10+i,"rv")).join("")).join("")+
      `<h2>📖 Reading — ${L("উত্তর ও ব্যাখ্যা","answers & explanations")}</h2>`+
      rSets.map((set,si)=>{const startQ=rSets.slice(0,si).reduce((a,s)=>a+s.questions.length,0);
        return `<h3>${L("Passage","Passage")} ${bnNum(si+1)} · ${esc(set.title)}</h3>`+
        set.questions.map((q,i)=>questionHTML(q,startQ+i,"rv")).join("");}).join("");
    [...lSets,...rSets].forEach(set=>set.questions.forEach(q=>{
      document.getElementsByName("rv-"+q.id).forEach(el=>{
        if(el.type==="radio")el.checked=el.value===M.answers[q.id];else el.value=M.answers[q.id]||"";});
    }));
    revealAnswers([...lSets,...rSets],M.answers,"rv");
    reviewBtn.disabled=true;
  };
}


/* ---------- solved question papers ---------- */
const OFFICIAL_LINKS=[
 ["IELTS.org — Academic sample test questions","https://www.ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test"],
 ["British Council — free IELTS practice & mock tests","https://takeielts.britishcouncil.org/en-gb/prepare/ielts-free-practice-mock-tests"],
 ["British Council — free Listening practice","https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening"],
 ["British Council — free Academic Reading practice","https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/reading"],
 ["IDP IELTS Bangladesh — free mock test resources","https://ielts.idp.com/bangladesh/prepare/mock-test"],
 ["IDP IELTS — Academic practice tests with answers","https://ielts.idp.com/mauritius/prepare/ielts-academic-practice-test"]
];
function officialLinksHTML(){
  return `<div class="card" style="margin-top:18px"><h3>🔗 ${L("অফিসিয়াল ফ্রি sample test","Official free sample tests")}</h3>
  <p class="muted small">${L("আসল অফিসিয়াল নমুনা প্রশ্ন ফ্রিতে অনুশীলন করতে IELTS-এর মালিকদের নিজস্ব সাইটগুলো ব্যবহার করুন:","Practise genuine official sample questions free on the IELTS owners' own sites:")}</p>
  <ul class="tight">${OFFICIAL_LINKS.map(x=>`<li><a href="${x[1]}" target="_blank" rel="noopener">${esc(x[0])}</a></li>`).join("")}</ul></div>`;
}
function pagePapers(){
  return `<h1>📝 ${L("আগের প্রশ্নপত্র সমাধান (Solved Question Papers)","Solved question papers")}</h1>
  <p class="muted">${L("প্রতিটি প্রশ্নপত্র পূর্ণ পরীক্ষার ফরম্যাটে: Listening ৪ section / ৪০ প্রশ্ন, Reading ৩ passage / ৪০ প্রশ্ন, Writing ২ task, Speaking ৩ part। দুইভাবে ব্যবহার করুন — আগে নিজে solve করে score দেখুন, অথবা ধাপে ধাপে solution পড়ুন: প্রতিটি উত্তরের ব্যাখ্যা, ফাঁদ ও keyword-paraphraseসহ।","Each paper follows the full test format: Listening 4 sections / 40 questions, Reading 3 passages / 40 questions, Writing 2 tasks, Speaking 3 parts. Use them two ways — solve first and see your score, or study the step-by-step solutions with explanations, traps and keyword paraphrases.")}</p>
  <div class="notice plain"><strong>${L("সৎ কথা:","Honest note:")}</strong> ${L("আসল Cambridge past paper-এর প্রশ্ন কপিরাইটযুক্ত, তাই এগুলো হুবহু আগের প্রশ্ন নয় — আগের প্রশ্নপত্রের ফরম্যাট, কাঠিন্য ও question type অনুযায়ী মৌলিকভাবে লেখা প্রশ্নপত্র। আসল অফিসিয়াল নমুনা প্রশ্নের লিংক নিচে দেওয়া আছে।","Real Cambridge past-paper questions are copyrighted, so these are not copies of actual past papers — they are original papers written in the same format, difficulty and question types. Links to genuine official sample questions are below.")}</div>
  <div class="grid">${Array.from({length:PAPER_COUNT},(_,i)=>i+1).map(n=>{
    const done=store.history.filter(h=>h.type==="paper"&&h.title.includes("Paper "+n)).length;
    const lt=paperListening(n).map(x=>x.title).join(" · "),rt=paperReading(n).map(x=>x.title).join(" · ");
    return `<div class="card"><h3>${L("প্রশ্নপত্র","Question Paper")} ${bnNum(n)}</h3>
    <p class="muted small">🎧 ${esc(lt)}<br>📖 ${esc(rt)}
    ${done?`<br>✓ ${L("আগে solve করেছেন","Solved before")} ${bnNum(done)} ${L("বার","time(s)")}`:""}</p>
    <p><a class="btn" href="#/paper/${n}/solve">${L("নিজে solve করুন","Solve it yourself")}</a>
    <a class="btn ghost" href="#/paper/${n}/solution">${L("Solution দেখুন","View solutions")}</a></p></div>`;}).join("")}</div>
  ${officialLinksHTML()}`;
}
function solutionQuestionHTML(q,i){
  const explain=LANG==="bn"?(q.explain_bn||""):(q.explain_en||"");
  const trap=LANG==="bn"?(q.trap_bn||""):(q.trap_en||"");
  return `<details class="qcard"><summary style="cursor:pointer"><span class="qno">${bnNum(i+1)}.</span> ${esc(q.q)}
    — <strong>${L("উত্তর","Answer")}: ${esc(q.answer)}</strong></summary>
    <div class="explain" style="margin-top:10px"><div>${esc(explain)}</div>
    ${q.keyword?`<div class="small" style="margin-top:6px">🔑 ${L("মূল শব্দ ও paraphrase","Keyword & paraphrase")}: <span class="en">${esc(q.keyword)}</span></div>`:""}
    ${trap?`<div class="small" style="margin-top:4px">⚠️ ${L("ফাঁদ","Trap")}: ${esc(trap)}</div>`:""}</div></details>`;
}
function pagePaper(n,mode){
  const lSets=paperListening(n),rSets=paperReading(n),wTasks=paperWriting(n),sParts=paperSpeaking(n);
  if(!lSets.length||!rSets.length)return pagePapers();
  const sol=mode==="solution";
  let lq=0,rq=0;
  return `<p><a href="#/papers">← ${L("সব প্রশ্নপত্র","All question papers")}</a></p>
  <h1>📝 ${L("প্রশ্নপত্র","Question Paper")} ${bnNum(n)} — ${sol?L("ধাপে ধাপে Solution","Step-by-step solutions"):L("নিজে Solve করুন","Solve it yourself")}</h1>
  <p><a class="btn ${sol?"ghost":""}" href="#/paper/${n}/solve">${L("Solve মোড","Solve mode")}</a>
     <a class="btn ${sol?"":"ghost"}" href="#/paper/${n}/solution">${L("Solution মোড","Solution mode")}</a></p>
  <p class="muted small">${sol?L("প্রতিটি প্রশ্নে ক্লিক করলে উত্তর, ব্যাখ্যা, ফাঁদ ও paraphrase খুলবে। আগে নিজে ভেবে তারপর খুলুন।","Click each question to reveal the answer, explanation, trap and paraphrase. Think first, then open.")
    :L("সময় ধরে করুন: Listening একবার শুনুন, Reading ৬০ মিনিট। শেষে জমা দিলে score ও প্রতিটি উত্তরের ব্যাখ্যা পাবেন।","Work against the clock: listen once, give Reading 60 minutes. Submit at the end for your score and explanations.")}</p>
  <form id="paper-form">
  <h2>🎧 Listening — ${bnNum(40)} ${L("প্রশ্ন","questions")}</h2>
  ${lSets.map((set,si)=>{const start=lq;lq+=set.questions.length;
    const ctx=LANG==="bn"?(set.context_bn||""):(set.context_en||"");
    return `<h3>${L("Section","Section")} ${bnNum(si+1)} · ${esc(set.title)}</h3><p class="muted">${esc(ctx)}</p>
    ${audioBarHTML("paper"+si)}
    ${sol?set.questions.map((q,i)=>solutionQuestionHTML(q,start+i)).join("")
         :set.questions.map((q,i)=>questionHTML(q,start+i,"pp")).join("")}
    <details style="margin:10px 0 18px"><summary style="cursor:pointer">Transcript</summary>
    <div class="transcript">${esc(set.transcript)}</div></details>`;}).join("")}
  <h2>📖 Reading — ${bnNum(40)} ${L("প্রশ্ন","questions")} · 60 ${L("মিনিট","minutes")}</h2>
  ${sol?"":`<p>${L("বাকি সময়","Time left")}: <span class="timer" id="paper-timer">60:00</span></p>`}
  ${rSets.map((set,si)=>{const start=rq;rq+=set.questions.length;
    return `<h3>${L("Passage","Passage")} ${bnNum(si+1)} · ${esc(set.title)}</h3>${passageHTML(set)}
    ${sol?set.questions.map((q,i)=>solutionQuestionHTML(q,start+i)).join("")
         :set.questions.map((q,i)=>questionHTML(q,start+i,"pp")).join("")}`;}).join("")}
  ${sol?"":`<p><button type="submit" class="btn">${L("Listening + Reading জমা দিন ও score দেখুন","Submit Listening + Reading and see score")}</button></p>
  <div id="paper-result"></div>`}
  </form>
  <h2>✍️ Writing — Task 1 + Task 2</h2>
  ${wTasks.map((w,i)=>`<h3>Task ${bnNum(i+1)}</h3>${writingEditorHTML(w,"pw"+i)}`).join("")}
  <h2>🗣️ Speaking — Part 1, 2, 3</h2>
  ${sParts.map((s,i)=>`<h3>Part ${bnNum(s.part)} · ${esc(s.topic)}</h3>${speakingHTML(s,"ps"+i)}`).join("")}
  ${officialLinksHTML()}`;
}
function wirePaper(n,mode){
  const lSets=paperListening(n),rSets=paperReading(n);
  lSets.forEach((set,si)=>wireTTS("paper"+si,set.transcript));
  paperWriting(n).forEach((w,i)=>wireWritingEditor(w,"pw"+i));
  paperSpeaking(n).forEach((s,i)=>wireSpeaking(s,"ps"+i));
  if(mode==="solution")return;
  const el=$("#paper-timer");
  if(el)startCountdown(el,3600,()=>{const r=$("#paper-result");
    if(r&&!r.innerHTML)r.innerHTML=`<div class="notice">${L("Reading-এর সময় শেষ! এখন জমা দিন।","Reading time is up! Submit now.")}</div>`;});
  const form=$("#paper-form");if(!form)return;
  form.onsubmit=e=>{e.preventDefault();
    const ans=collectAnswers([...lSets,...rSets],"pp");
    const ls=scoreSets(lSets,ans),rs=scoreSets(rSets,ans);
    revealAnswers([...lSets,...rSets],ans,"pp");
    const lb=rawToBand(ls.score,"listening"),rb=rawToBand(rs.score,"reading");
    $("#paper-result").innerHTML=`<div class="score-banner">
      <div class="big">🎧 ${bnNum(ls.score)}/40 · 📖 ${bnNum(rs.score)}/40</div>
      <p>Listening ${L("আনুমানিক Band","approx. Band")} <strong>${fmtBand(lb)}</strong> ·
         Reading ${L("আনুমানিক Band","approx. Band")} <strong>${fmtBand(rb)}</strong></p>
      <p class="small muted">${L("ওপরে প্রতিটি প্রশ্নের ব্যাখ্যা, ফাঁদ ও paraphrase দেখুন। Writing/Speaking-এর model ও নমুনা নিচে আছে।","Review each explanation, trap and paraphrase above. Writing models and Speaking samples are below.")}</p></div>`;
    $("#paper-result").scrollIntoView({behavior:"smooth"});
    store.done["paper-"+n]=true;
    addHistory("paper",`Solved Question Paper ${n}`,ls.score+rs.score,80,Math.round((lb+rb)/2*2)/2);
  };
}

/* ---------- calculator / library / references ---------- */
function pageCalculator(){
  const opts=[0,1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9];
  const field=(id,label)=>`<div><label for="calc-${id}">${label}</label>
    <select id="calc-${id}">${opts.map(b=>`<option value="${b}" ${b===7?"selected":""}>${fmtBand(b)}</option>`).join("")}</select></div>`;
  return `<h1>🧮 ${L("Band হিসাবযন্ত্র","Band calculator")}</h1>
  <p class="muted">${L("Overall band = চার module-এর গড়, নিকটতম অর্ধ-band-এ rounding। গড় .25 হলে উপরের অর্ধ-band (6.25 → 6.5), .75 হলে উপরের পূর্ণ band (6.75 → 7.0)।","Overall band = average of the four modules, rounded to the nearest half band. An average ending in .25 rounds up to the next half band (6.25 → 6.5); .75 rounds up to the next whole band (6.75 → 7.0).")}</p>
  <div class="band-inputs">
    ${field("l","🎧 Listening")}${field("r","📖 Reading")}${field("w","✍️ Writing")}${field("s","🗣️ Speaking")}
  </div>
  <div class="score-banner"><div class="small muted">Overall Band</div><div class="big" id="calc-result">7.0</div>
  <p class="small muted" id="calc-detail"></p></div>
  <h2>${L("Raw score (৪০-এর মধ্যে) থেকে আনুমানিক band","Raw score (out of 40) to approximate band")}</h2>
  <div class="table-wrap"><table><tr><th>Band</th><th>Listening</th><th>${L("Reading (Academic)","Reading (Academic)")}</th></tr>
  ${[[9,"39–40","39–40"],[8.5,"37–38","37–38"],[8,"35–36","35–36"],[7.5,"32–34","33–34"],[7,"30–31","30–32"],[6.5,"26–29","27–29"],[6,"23–25","23–26"],[5.5,"18–22","19–22"],[5,"16–17","15–18"],[4.5,"13–15","13–14"],[4,"10–12","10–12"]]
    .map(r=>`<tr><td><strong>${fmtBand(r[0])}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
  </table></div>
  <p class="muted small">${L("IELTS একটি নির্দিষ্ট রূপান্তর টেবিল প্রকাশ করে না; প্রতিটি test version-এ সীমা এক-দুই নম্বর এদিক-ওদিক হতে পারে। উপরেরটি বহুল প্রচলিত আনুমানিক টেবিল।","IELTS does not publish one fixed conversion table; boundaries can shift by a mark or two between test versions. The table above is the widely used approximation.")}</p>`;
}
function wireCalculator(){
  const upd=()=>{
    const vals=["l","r","w","s"].map(id=>parseFloat($("#calc-"+id).value));
    const avg=vals.reduce((a,b)=>a+b,0)/4;
    $("#calc-result").textContent=fmtBand(overallBand(...vals));
    $("#calc-detail").textContent=L(`গড় ${avg.toFixed(3)} → rounding-এর পর ${fmtBand(overallBand(...vals))}`,
      `Average ${avg.toFixed(3)} → ${fmtBand(overallBand(...vals))} after rounding`);
  };
  ["l","r","w","s"].forEach(id=>$("#calc-"+id).onchange=upd);upd();
}
let libState={q:"",filter:"all"};
function pageLibrary(){
  const filters=[["all",L("সব","All")],["listening","🎧 Listening"],["reading","📖 Reading"],
    ["writing","✍️ Writing"],["speaking","🗣️ Speaking"],["mock",L("🏆 পূর্ণ Mock","🏆 Full mocks")],
    ["paper",L("📝 সমাধানসহ প্রশ্নপত্র","📝 Solved papers")]];
  return `<h1>📚 ${L("প্র্যাকটিস লাইব্রেরি","Practice library")}</h1>
  <p class="muted">${L("সব practice ও mock এক জায়গায় — সব ফ্রি, সীমাহীন, লগইন ছাড়া।","All practice and mocks in one place — all free, unlimited, no login.")}</p>
  <div class="toolbar"><input type="search" id="lib-q" placeholder="${L("খুঁজুন…","Search…")}" value="${esc(libState.q)}"></div>
  <div class="toolbar" id="lib-filters">${filters.map(f=>`<button class="chip ${libState.filter===f[0]?"on":""}" data-f="${f[0]}">${f[1]}</button>`).join("")}</div>
  <div id="lib-body"></div>`;
}
function renderLibrary(){
  const body=$("#lib-body");if(!body)return;
  const q=libState.q.trim().toLowerCase(),f=libState.filter;
  const items=[];
  if(f==="all"||f==="mock")Array.from({length:MOCK_COUNT},(_,i)=>i+1).forEach(n=>items.push({href:`#/mock/${n}`,title:`🏆 Full Mock Exam ${n}`,
    sub:L("Listening ৪০ + Reading ৪০ + Writing ২ + Speaking ৩","Listening 40 + Reading 40 + Writing 2 + Speaking 3")}));
  if(f==="all"||f==="paper")Array.from({length:PAPER_COUNT},(_,i)=>i+1).forEach(n=>items.push({href:`#/paper/${n}`,
    title:`📝 ${L("সমাধানসহ প্রশ্নপত্র","Solved Question Paper")} ${n}`,
    sub:L("নিজে solve বা ধাপে ধাপে solution — Listening ৪০ + Reading ৪০ + Writing ২ + Speaking ৩","Solve it or study step-by-step solutions — Listening 40 + Reading 40 + Writing 2 + Speaking 3")}));
  if(f==="all"||f==="listening")LISTENING.forEach(s=>items.push({href:`#/listening/${s.id}`,
    title:`🎧 ${s.title}`,sub:`Section ${s.part} · ${s.questions.length} questions${isMockId(s.id)?" · Mock":isPaperId(s.id)?" · Solved Paper":""}`}));
  if(f==="all"||f==="reading")READING.forEach(s=>items.push({href:`#/reading/${s.id}`,
    title:`📖 ${s.title}`,sub:`${s.topic||""} · ${s.questions.length} questions${isMockId(s.id)?" · Mock":isPaperId(s.id)?" · Solved Paper":""}`}));
  if(f==="all"||f==="writing")WRITING.forEach(w=>items.push({href:`#/writing/${w.id}`,
    title:`✍️ ${writingKindLabel(w)} — ${w.type||""}`,sub:w.prompt.slice(0,110)+"…"}));
  if(f==="all"||f==="speaking")SPEAKING.forEach(s=>items.push({href:`#/speaking/${s.id}`,
    title:`🗣️ Speaking Part ${s.part} — ${s.topic}`,sub:(s.cue||(s.questions||[])[0]||"").slice(0,110)}));
  const shown=items.filter(i=>!q||(i.title+" "+i.sub).toLowerCase().includes(q));
  body.innerHTML=shown.length?`<div class="grid2">${shown.map(i=>`<a class="card" href="${i.href}"><h3 style="font-size:18px">${esc(i.title)}</h3><p class="muted small">${esc(i.sub)}</p></a>`).join("")}</div>`
    :`<p class="muted">${L("কিছু পাওয়া যায়নি।","Nothing found.")}</p>`;
}
function wireLibrary(){
  const q=$("#lib-q");if(q)q.oninput=()=>{libState.q=q.value;renderLibrary();};
  $$("#lib-filters .chip").forEach(ch=>ch.onclick=()=>{libState.filter=ch.dataset.f;
    $$("#lib-filters .chip").forEach(x=>x.classList.toggle("on",x===ch));renderLibrary();});
  renderLibrary();
}
function pageReferences(){
  return `<h1>${L("তথ্যসূত্র ও দাবিত্যাগ","References & disclaimer")}</h1>
  <div class="card">
  <h3>${L("এই সাইট সম্পর্কে","About this site")}</h3>
  <p>${L("BandUp IELTS একটি স্বতন্ত্র, সম্পূর্ণ ফ্রি পড়াশোনার মাধ্যম। এটি IELTS, British Council, IDP IELTS বা Cambridge University Press & Assessment-এর সঙ্গে কোনোভাবে যুক্ত নয় এবং তাদের অনুমোদিতও নয়। IELTS একটি নিবন্ধিত ট্রেডমার্ক; নামটি শুধু পরীক্ষাটি বোঝাতে ব্যবহার করা হয়েছে।","BandUp IELTS is an independent, completely free study tool. It is not affiliated with or endorsed by IELTS, the British Council, IDP IELTS or Cambridge University Press & Assessment. IELTS is a registered trademark; the name is used only to identify the test.")}</p>
  <h3>${L("উপাদান সম্পর্কে","About the material")}</h3>
  <p>${L("এখানকার সব passage, প্রশ্ন, transcript, model answer, নমুনা উত্তর ও ব্যাখ্যা মৌলিকভাবে এই সাইটের জন্য লেখা। কোনো ওয়েবসাইট, বই বা অফিসিয়াল পরীক্ষার উপাদান কপি করা হয়নি। পরীক্ষার ফরম্যাট, সময় ও band হিসাবের নিয়ম অফিসিয়াল উৎস থেকে যাচাই করা হয়েছে।","All passages, questions, transcripts, model answers, sample answers and explanations here were written originally for this site. Nothing was copied from any website, book or official test material. The test format, timings and band calculation rules were verified against official sources.")}</p>
  <h3>${L("অফিসিয়াল উৎস","Official sources")}</h3>
  <ul class="tight">
    <li>IELTS.org — ${L("পরীক্ষার ফরম্যাট ও band score-এর নিয়ম","test format and band score rules")}</li>
    <li>British Council (takeielts.britishcouncil.org) — ${L("ফরম্যাট ও প্রস্তুতির নির্দেশনা","format and preparation guidance")}</li>
    <li>IDP IELTS (ielts.idp.com) — ${L("প্রস্তুতির উপাদান ও ফরম্যাট","preparation material and format")}</li>
    <li>Cambridge University Press & Assessment — ${L("IELTS-এর যৌথ মালিক","joint owner of IELTS")}</li>
  </ul>
  <h3>${L("সীমাবদ্ধতা","Limitations")}</h3>
  <ul class="tight">
    <li>${L("Listening অডিও ব্রাউজারের text-to-speech কণ্ঠে চলে; আসল পরীক্ষায় মানুষের কণ্ঠ ও বিভিন্ন accent থাকে।","Listening audio uses your browser's text-to-speech voice; the real test uses human voices and varied accents.")}</li>
    <li>${L("Writing/Speaking-এর feedback ও band নিজের মূল্যায়নভিত্তিক heuristic — অফিসিয়াল examiner-এর নম্বর নয়।","Writing/Speaking feedback and bands are self-assessment heuristics — not official examiner scores.")}</li>
    <li>${L("Listening/Reading raw score থেকে band প্রচলিত আনুমানিক টেবিল অনুযায়ী; আসল সীমা version অনুযায়ী বদলাতে পারে।","Listening/Reading bands use the commonly published approximate conversion tables; real boundaries vary by test version.")}</li>
    <li>${L("Band 8-এর কোনো গ্যারান্টি দেওয়া হয় না; ফলাফল আপনার পড়াশোনা ও দক্ষতার ওপর নির্ভর করে।","No Band 8 result is guaranteed; outcomes depend on your study and ability.")}</li>
    <li>${L("অগ্রগতি শুধু এই ব্রাউজারের localStorage-এ থাকে; কোনো তথ্য সার্ভারে পাঠানো হয় না।","Progress is stored only in this browser's localStorage; no data is sent to any server.")}</li>
  </ul></div>`;
}

/* ---------- router ---------- */
function route(){
  cleanup();
  const hash=location.hash||"#/";
  const parts=hash.replace(/^#\//,"").split("/").filter(Boolean);
  const app=$("#app");
  let html="",wire=null;
  if(parts.length===0){html=pageHome();}
  else if(parts[0]==="roadmap"){html=pageRoadmap();}
  else if(parts[0]==="lessons"&&parts[1]){html=pageLessonModule(parts[1]);}
  else if(parts[0]==="lessons"){html=pageLessons();}
  else if(parts[0]==="vocab"){html=pageVocab();wire=wireVocab;}
  else if(parts[0]==="grammar"&&parts[1]){html=pageGrammarDetail(parts[1]);wire=()=>wireGrammarDetail(parts[1]);}
  else if(parts[0]==="grammar"){html=pageGrammar();}
  else if(parts[0]==="listening"&&parts[1]){html=pageListeningSet(parts[1]);
    const set=LISTENING.find(s=>s.id===parts[1]);wire=()=>set&&wireExamSet("listening",set);}
  else if(parts[0]==="listening"){html=pageListeningList();}
  else if(parts[0]==="reading"&&parts[1]){html=pageReadingSet(parts[1]);
    const set=READING.find(s=>s.id===parts[1]);wire=()=>set&&wireExamSet("reading",set);}
  else if(parts[0]==="reading"){html=pageReadingList();}
  else if(parts[0]==="writing"&&parts[1]){html=pageWritingDetail(parts[1]);
    const w=WRITING.find(x=>x.id===parts[1]);wire=()=>w&&wireWritingEditor(w,"wr");}
  else if(parts[0]==="writing"){html=pageWritingList();}
  else if(parts[0]==="speaking"&&parts[1]){html=pageSpeakingDetail(parts[1]);
    const s=SPEAKING.find(x=>x.id===parts[1]);wire=()=>s&&wireSpeaking(s,"sp");}
  else if(parts[0]==="speaking"){html=pageSpeakingList();}
  else if(parts[0]==="papers"){html=pagePapers();}
  else if(parts[0]==="paper"&&parts[1]){const n=parseInt(parts[1],10)||1;
    const mode=parts[2]==="solution"?"solution":"solve";
    html=pagePaper(n,mode);wire=()=>wirePaper(n,mode);}
  else if(parts[0]==="mocks"){html=pageMocks();}
  else if(parts[0]==="mock"&&parts[1]){const n=Math.min(MOCK_COUNT,Math.max(1,parseInt(parts[1],10)||1));html=pageMock(n);wire=()=>wireMock(n);}
  else if(parts[0]==="calculator"){html=pageCalculator();wire=wireCalculator;}
  else if(parts[0]==="library"){html=pageLibrary();wire=wireLibrary;}
  else if(parts[0]==="references"){html=pageReferences();}
  else{html=pageHome();}
  app.innerHTML=html;
  if(wire)wire();
  $("#drawer").classList.remove("open");
  $("#moreMenu").classList.remove("open");
}
/* header interactions + language toggle */
const burger=$("#burger"),drawer=$("#drawer");
if(burger)burger.onclick=()=>{const open=drawer.classList.toggle("open");
  burger.setAttribute("aria-expanded",open);};
const moreBtn=$("#moreBtn"),moreMenu=$("#moreMenu");
if(moreBtn)moreBtn.onclick=e=>{e.stopPropagation();
  const open=moreMenu.classList.toggle("open");moreBtn.setAttribute("aria-expanded",open);};
document.addEventListener("click",e=>{if(moreMenu&&!moreMenu.contains(e.target))moreMenu.classList.remove("open");});
const langBtn=document.createElement("button");
langBtn.id="langToggle";langBtn.className="chip";langBtn.style.cssText="white-space:nowrap;font-weight:600";
langBtn.setAttribute("aria-label","ভাষা বদলান / Change language");
langBtn.onclick=()=>{LANG=LANG==="bn"?"en":"bn";localStorage.setItem("bandup_lang",LANG);applyChrome();route();};
const topbar=document.querySelector(".topbar");
topbar.insertBefore(langBtn,burger);
applyChrome();
window.addEventListener("hashchange",()=>{route();window.scrollTo(0,0);});
route();
})();
