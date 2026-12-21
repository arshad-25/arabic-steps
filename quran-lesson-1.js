// Level 1, Lesson 1. Counts are Quranic Arabic Corpus lemma frequencies.
// Source: https://corpus.quran.com/lemmas.jsp (inflected forms grouped).
const QURAN_WORDS_1 = [
 {ar:"اللَّهُ",ml:"അല്ലാഹു",count:2699,ayah:"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",ref:"Al-Fatihah 1:2",meaning:"സർവലോകങ്ങളുടെയും രക്ഷിതാവായ അല്ലാഹുവിനാണ് സർവസ്തുതിയും.",note:"لِلَّهِ എന്ന രൂപത്തിലും ഈ നാമം വരുന്നു."},
 {ar:"رَبٌّ",ml:"രക്ഷിതാവ് / പരിപാലകൻ",count:975,ayah:"رَبِّ الْعَالَمِينَ",ref:"Al-Fatihah 1:2",meaning:"ലോകങ്ങളുടെ രക്ഷിതാവ്.",note:"رَبِّي — എന്റെ രക്ഷിതാവ്. رَبُّنَا — ഞങ്ങളുടെ രക്ഷിതാവ്."},
 {ar:"كِتَابٌ",ml:"ഗ്രന്ഥം / പുസ്തകം",count:260,ayah:"ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ",ref:"Al-Baqarah 2:2",meaning:"ആ ഗ്രന്ഥത്തിൽ യാതൊരു സംശയവുമില്ല.",note:"الْكِتَابُ എന്നത് നിശ്ചിതമായ ഗ്രന്ഥത്തെ സൂചിപ്പിക്കുന്നു."},
 {ar:"رَسُولٌ",ml:"ദൂതൻ",count:332,ayah:"مُحَمَّدٌ رَسُولُ اللَّهِ",ref:"Al-Fath 48:29",meaning:"മുഹമ്മദ് അല്ലാഹുവിന്റെ ദൂതനാണ്.",note:"رَسُولُ اللَّهِ — അല്ലാഹുവിന്റെ ദൂതൻ."},
 {ar:"مِنْ",ml:"നിന്ന്",count:3226,ayah:"عَلَىٰ هُدًى مِنْ رَبِّهِمْ",ref:"Al-Baqarah 2:5",meaning:"അവരുടെ രക്ഷിതാവിൽ നിന്നുള്ള സന്മാർഗത്തിൽ.",note:"مِنْ തുടക്കം അല്ലെങ്കിൽ ഉറവിടം സൂചിപ്പിക്കാറുണ്ട്."},
 {ar:"فِي",ml:"അകത്ത് / ൽ",count:1701,ayah:"فِي قُلُوبِهِمْ مَرَضٌ",ref:"Al-Baqarah 2:10",meaning:"അവരുടെ ഹൃദയങ്ങളിൽ രോഗമുണ്ട്.",note:"فِي الْبَيْتِ — വീട്ടിൽ."},
 {ar:"عَلَىٰ",ml:"മേൽ / മുകളിൽ",count:1445,ayah:"عَلَىٰ هُدًى مِنْ رَبِّهِمْ",ref:"Al-Baqarah 2:5",meaning:"അവരുടെ രക്ഷിതാവിൽ നിന്നുള്ള സന്മാർഗത്തിലാകുന്നു അവർ.",note:"عَلَىٰ الْكُرْسِيِّ — കസേരയുടെ മേൽ. സന്ദർഭമനുസരിച്ച് അർഥം മാറാം."},
 {ar:"إِلَىٰ",ml:"ലേക്ക് / അടുക്കലേക്ക്",count:742,ayah:"وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ",ref:"Al-Baqarah 2:195",meaning:"നിങ്ങളെത്തന്നെ നാശത്തിലേക്ക് തള്ളിവിടരുത്.",note:"إِلَى الْبَيْتِ — വീട്ടിലേക്ക്."}
];
const QURAN_LESSON_1 = {
 id:"quran-vocab-1",title:"Quranic words · Lesson 1",ar:"مُفْرَدَاتٌ قُرْآنِيَّةٌ",
 desc:"ഖുർആൻ പദങ്ങളിലൂടെ ഒരു തുടക്കം",
 cards:["Welcome",...QURAN_WORDS_1.map(w=>w.ar),"Frequency","Coverage","Phrases","Matching","Arrange"],
 quiz:[
 ["رَبٌّ","ഈ പദത്തിന്റെ അർഥം ഏത്?",["ദൂതൻ","രക്ഷിതാവ്","ഗ്രന്ഥം"],1],
 ["رَسُولٌ","ഈ പദത്തിന്റെ അർഥം ഏത്?",["ദൂതൻ","രക്ഷിതാവ്","വീട്"],0],
 ["كِتَابٌ","ഈ പദത്തിന്റെ അർഥം ഏത്?",["ഗ്രന്ഥം","ഹൃദയം","വഴി"],0],
 ["فِي","ഈ പദത്തിന്റെ അർഥം ഏത്?",["നിന്ന്","അകത്ത്","ലേക്ക്"],1],
 ["مِنْ","ഈ പദത്തിന്റെ അർഥം ഏത്?",["നിന്ന്","അകത്ത്","മേൽ"],0],
 ["إِلَىٰ","ഈ പദത്തിന്റെ അർഥം ഏത്?",["ലേക്ക്","നിന്ന്","മേൽ"],0],
 ["عَلَىٰ","ഈ പദത്തിന്റെ അടിസ്ഥാന അർഥം ഏത്?",["മേൽ","അകത്ത്","നിന്ന്"],0],
 ["إِلَى الْبَيْتِ","ഇതിന്റെ അർഥം ഏത്?",["വീട്ടിൽ","വീട്ടിലേക്ക്","വീട്ടിൽ നിന്ന്"],1]
 ]
};
LESSONS.unshift(QURAN_LESSON_1);

const MATCH_LEFT_1 = [1,2,3,5];
const MATCH_RIGHT_1 = [5,3,1,2];
const ARRANGE_1 = [
 {words:["رَبِّ","مِنْ"],order:[1,0],meaning:"ഒരു രക്ഷിതാവിൽ നിന്ന്"},
 {words:["اللَّهِ","رَسُولُ"],order:[1,0],meaning:"അല്ലാഹുവിന്റെ ദൂതൻ"}
];
function lesson1Ready(r){
 const a=r.activities||{};
 if(r.step===12)return a.matchChecked===true || (a.matched||[]).length===4;
 if(r.step===13)return (a.arraysDone||0)===2;
 return true;
}
function lesson1Content(r){
 const step=r.step, a=r.activities||{};
 const next=`<div class="row lesson1-actions">${step>0?'<button class="outline" data-action="q1-prev">← Back</button>':""}<button class="primary" data-action="study-next" ${lesson1Ready(r)?"":"disabled"}>${step===13?"Start quiz":"Next card"} →</button></div>`;
 if(step===0)return `<div lang="ml"><div class="eyebrow">Level 1 · Lesson 1</div>
 <div class="big-ar arabic" lang="ar">بِسْمِ اللَّهِ</div>
 <h2>ഖുർആൻ പദങ്ങളിലൂടെ ഒരു തുടക്കം</h2>
 <p>ഖുർആനിലെ പല പദങ്ങളും നമുക്ക് ഇതിനകം പരിചിതമാണ്. അവയുടെ അർഥവും ഉപയോഗവും മനസ്സിലാക്കി നമുക്ക് പഠനം ആരംഭിക്കാം.</p>
 <p>ഈ പാഠത്തിൽ എട്ട് പ്രധാന പദങ്ങളും അവ വരുന്ന ചില ഖുർആൻ പ്രയോഗങ്ങളും പഠിക്കാം.</p>
 <div class="pillrow"><span class="badge">8 പദങ്ങൾ</span><span class="badge">2 പ്രവർത്തനങ്ങൾ</span><span class="badge">8 ചോദ്യങ്ങൾ</span></div></div>${next}`;
 if(step>=1&&step<=8){
  const w=QURAN_WORDS_1[step-1];
  return `<div class="eyebrow">Word ${step} / 8</div>
   <div class="big-ar arabic" lang="ar" dir="rtl">${w.ar}</div>
   <div class="meaning" lang="ml">${w.ml}</div>
   <div class="frequency-pill" lang="ml">ഖുർആനിലെ ആവർത്തനം <strong>${w.count.toLocaleString("en-US")}</strong></div>
   <section class="ayah-box"><div class="eyebrow">Quran example · ${w.ref}</div>
   <div class="ayah-text arabic" lang="ar" dir="rtl">${w.ayah}</div>
   <p lang="ml">${w.meaning}</p></section>
   <p class="muted" lang="ml">${w.note}</p>
   <button class="outline" data-action="speak" data-text="${w.ar}">🔊 Listen</button>${next}`;
 }
 if(step===9)return `<div class="eyebrow">Word frequency</div><h2 lang="ml">ഈ പദങ്ങൾ എത്ര തവണ വരുന്നു?</h2>
 <div class="frequency-list">${[...QURAN_WORDS_1].sort((x,y)=>y.count-x.count).map(w=>`<div class="frequency-item">
 <div class="row"><span class="arabic" lang="ar">${w.ar}</span><strong>${w.count.toLocaleString("en-US")}</strong></div>
 <div class="bar"><i style="width:${100*w.count/3226}%"></i></div></div>`).join("")}</div>
 <p class="muted small" lang="ml">പദത്തിന്റെ വിവിധ വ്യാകരണരൂപങ്ങൾ ഉൾപ്പെടുന്ന നിഘണ്ടു എൻട്രിയുടെ എണ്ണമാണ് കാണിക്കുന്നത്.</p>${next}`;
 if(step===10)return `<div class="eyebrow">Vocabulary discovery</div><div class="coverage-ring"><strong>≈14.7%</strong></div>
 <h2 class="center" lang="ml">പദങ്ങളുടെ ആവർത്തനങ്ങൾ</h2>
 <p lang="ml">ഈ എട്ട് പദങ്ങളുടെ രൂപങ്ങൾ ഖുർആനിൽ ആകെ 11,380 തവണ വരുന്നതായി കോർപ്പസ് പട്ടിക കാണിക്കുന്നു. ഏകദേശം 77,430 പദങ്ങളുമായി താരതമ്യം ചെയ്യുമ്പോൾ ഇത് 14.7% വരും.</p>
 <p class="muted small" lang="ml">ഇത് പദരൂപങ്ങളുടെ ഏകദേശ താരതമ്യമാണ്. വാക്യങ്ങളുടെ പൂർണമായ അർഥം മനസ്സിലാക്കാൻ വ്യാകരണവും സന്ദർഭവും പഠിക്കണം.</p>
 <p class="small"><a href="https://corpus.quran.com/lemmas.jsp" target="_blank" rel="noopener">Quranic Arabic Corpus · frequency source</a></p>${next}`;
 if(step===11)return `<div class="eyebrow">Explore phrases</div><h2 lang="ml">പദങ്ങൾ ചേർത്ത് വായിക്കാം</h2>
 ${[["مِنْ رَبِّهِمْ","അവരുടെ രക്ഷിതാവിൽ നിന്ന്"],["مُحَمَّدٌ رَسُولُ اللَّهِ","മുഹമ്മദ് അല്ലാഹുവിന്റെ ദൂതനാണ്."],["ذَٰلِكَ الْكِتَابُ","ആ ഗ്രന്ഥം"]].map(([ar,ml])=>`<div class="ayah-box"><div class="ayah-text arabic" lang="ar" dir="rtl">${ar}</div><p lang="ml">${ml}</p></div>`).join("")}${next}`;
 if(step===12){
  const links=matchLinks1(a), checked=a.matchChecked||((a.matched||[]).length===4);
  const choice=(i,side)=>{
   const linked=side==="left"?Object.hasOwn(links,i):Object.values(links).includes(i);
   const wrong=checked&&linked&&(side==="left"?links[i]!==i:links[i]!==i);
   const selected=side==="left"&&a.left===i;
   return `<button class="match-choice ${side} ${linked?"linked":""} ${wrong?"incorrect":""} ${selected?"chosen":""} ${checked?"validated":""}"
     data-action="q1-${side}" data-index="${i}" aria-pressed="${selected||linked}" ${side==="right"?'lang="ml"':'lang="ar"'}>${side==="left"?QURAN_WORDS_1[i].ar:QURAN_WORDS_1[i].ml}</button>`;
  };
  return `<div class="match-activity"><div class="match-segments" aria-hidden="true">${Array.from({length:4},(_,i)=>`<i class="${i<Object.keys(links).length?"filled":""}"></i>`).join("")}</div>
  <div class="eyebrow">Activity 1 / 2 · Matching</div><h2 lang="ml">അർഥവുമായി ചേർക്കുക</h2>
  <p class="muted" lang="ml">ഒരു അറബി പദം തിരഞ്ഞെടുക്കുക. തുടർന്ന് അതിന്റെ മലയാള അർഥം തിരഞ്ഞെടുക്കുക.</p>
  <div class="connection-board" id="connection-board">
   <svg class="connection-lines" aria-hidden="true"></svg>
   <div class="connection-column">${MATCH_LEFT_1.map(i=>choice(i,"left")).join("")}</div>
   <div class="connection-column">${MATCH_RIGHT_1.map(i=>choice(i,"right")).join("")}</div>
  </div>
  <p role="status" class="feedback" lang="ml">${esc(a.message||"")}</p>
  <div class="row"><button class="linkbtn" data-action="q1-clear">Clear lines</button>
  <button class="primary match-submit" data-action="q1-submit" ${Object.keys(links).length===4?"":"disabled"}>Check matches</button></div>
  </div>${next}`;
 }
 if(step===13){
  const done=a.arraysDone||0, item=ARRANGE_1[done], picked=a.picked||[];
  return `<div class="eyebrow">Activity 2 / 2</div><h2 lang="ml">പദങ്ങൾ ക്രമത്തിൽ ചേർക്കുക</h2>
  ${item?`<p lang="ml">വലത്തുനിന്ന് ഇടത്തേക്ക് വായിക്കാവുന്ന വിധത്തിൽ പദങ്ങൾ തിരഞ്ഞെടുക്കുക.</p>
  <div class="chips arabic" dir="rtl">${item.words.map((w,i)=>`<button class="chip" data-action="q1-pick" data-index="${i}" ${picked.includes(i)?"disabled":""}>${w}</button>`).join("")}</div>
  <div class="ayah-box ayah-text arabic" dir="rtl">${picked.map(i=>item.words[i]).join(" ")||"…"}</div>
  <button class="linkbtn" data-action="q1-reset">Clear</button>`:`<p lang="ml">രണ്ട് പ്രയോഗങ്ങളും ശരിയായി ക്രമീകരിച്ചു!</p>`}
  <p role="status" class="feedback" lang="ml">${esc(a.message||"")}</p>${next}`;
 }
 return next;
}
function lesson1Action(action,i,r){
 const a=r.activities??={};
 if(action==="q1-prev"){r.step=Math.max(0,r.step-1);return true;}
 if(action.startsWith("q1-")&&r.step===12){
  const links=matchLinks1(a);
  a.links=links;delete a.matched;
  if(action==="q1-clear"){a.links={};a.left=null;a.matchChecked=false;a.message="";return true;}
  if(action==="q1-left"&&MATCH_LEFT_1.includes(i)){
   a.left=a.left===i?null:i;a.matchChecked=false;a.message="";return true;
  }
  if(action==="q1-right"&&MATCH_RIGHT_1.includes(i)){
   if(a.left===null||a.left===undefined){a.message="ആദ്യം ഒരു അറബി പദം തിരഞ്ഞെടുക്കുക.";return true;}
   for(const key of Object.keys(links))if(links[key]===i)delete links[key];
   links[a.left]=i;a.left=null;a.matchChecked=false;a.message="";return true;
  }
  if(action==="q1-submit"&&Object.keys(links).length===4){
   a.matchChecked=Object.entries(links).every(([k,v])=>Number(k)===v);
   a.left=null;a.message=a.matchChecked?"എല്ലാം ശരിയാണ്!":"ചില ഉത്തരങ്ങൾ വീണ്ടും പരിശോധിക്കൂ.";return true;
  }
 }
 if(action==="q1-reset"&&r.step===13){a.picked=[];a.message="";return true;}
 if(action==="q1-pick"&&r.step===13){
  const item=ARRANGE_1[a.arraysDone||0], picked=a.picked||[];
  if(!item||!Number.isInteger(i)||i<0||i>=item.words.length||picked.includes(i))return false;
  if(item.order[picked.length]!==i){a.message="വീണ്ടും ശ്രമിക്കൂ.";return true;}
  a.picked=[...picked,i];a.message="";
  if(a.picked.length===item.order.length){a.arraysDone=(a.arraysDone||0)+1;a.picked=[];a.message="ശരി! "+item.meaning;}
  return true;
 }
 return false;
}

// Preserve previously saved matches.
function matchLinks1(a){
 if(a.links)return {...a.links};
 return Object.fromEntries((a.matched||[]).map(i=>[i,i]));
}
function drawMatchLines1(){
 const board=document.getElementById("connection-board");if(!board)return;
 const svg=board.querySelector("svg"),rect=board.getBoundingClientRect();
 if(!rect.width||!rect.height)return;
 const a=record("quran-vocab-1").activities||{},links=matchLinks1(a);
 const checked=a.matchChecked||((a.matched||[]).length===4);
 svg.setAttribute("viewBox",`0 0 ${rect.width} ${rect.height}`);
 svg.innerHTML=Object.entries(links).map(([left,right])=>{
  const l=board.querySelector(`[data-action="q1-left"][data-index="${Number(left)}"]`);
  const b=board.querySelector(`[data-action="q1-right"][data-index="${Number(right)}"]`);
  if(!l||!b)return "";
  const x=l.getBoundingClientRect(),y=b.getBoundingClientRect();
  const x1=x.right-rect.left,y1=x.top+x.height/2-rect.top;
  const x2=y.left-rect.left,y2=y.top+y.height/2-rect.top;
  const mid=(x1+x2)/2,color=checked&&Number(left)!==right?"#b34c4c":"#3266b2";
  return `<path d="M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="5" fill="${color}"/><circle cx="${x2}" cy="${y2}" r="5" fill="${color}"/>`;
 }).join("");
}
window.addEventListener("resize",()=>requestAnimationFrame(drawMatchLines1));
if(document.fonts?.ready)document.fonts.ready.then(()=>requestAnimationFrame(drawMatchLines1));
