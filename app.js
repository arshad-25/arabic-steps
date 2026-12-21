const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const navItems=[["home","⌂","Home"],["course","▤","Lessons"],["progress","▥","Progress"],["groups","♧","My Class"],["account","◉","Account"]];
let role="student", adminUsers=[];
const sampleMembers=[["Amina",4],["Yusuf",3],["Maryam",2],["Ibrahim",1]];
const guestKey="arabicStepsV2Guest";
const key=()=>Cloud.user?"arabicStepsV2User:"+Cloud.user.id:guestKey;
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))||fallback}catch(e){return fallback}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){return false}}
let records=read(key(),{}), profile={name:"",share:false}, view="home", active=null;
let groups=[],dashboard=null,selectedGroup="",groupLoading=false,installEvent=null,syncChain=Promise.resolve();
const lesson=id=>LESSONS.find(l=>l.id===id);
function blank(){return {step:0,stage:"study",seen:[],qi:0,answers:[],complete:false,best:0,updatedAt:0}}
function record(id){return records[id]||blank()}
const count=()=>LESSONS.filter(l=>record(l.id).complete).length;
const pct=()=>Math.round(100*count()/LESSONS.length);
function nextLesson(){return LESSONS.find(l=>!record(l.id).complete)||LESSONS[0]}
function notice(msg,error=false){$("notice").textContent=msg;$("notice").className="notice"+(error?" error":"");$("notice").hidden=false;clearTimeout(notice.timer);notice.timer=setTimeout(()=>$("notice").hidden=true,5500)}
function persist(id){
 const r=records[id];r.updatedAt=Date.now();
 if(!write(key(),records))notice("Device storage is unavailable. Progress may be lost.",true);
 if(Cloud.user&&navigator.onLine){const userId=Cloud.user.id, snapshot=JSON.parse(JSON.stringify(r));
  syncChain=syncChain.then(async()=>{if(Cloud.user?.id===userId)await Cloud.putProgress(id,snapshot)}).catch(()=>notice("Saved on this device. Cloud sync failed; try Sync progress in Account.",true));
 }
}
function go(page){
 if((page==="teacher"&&(!Cloud.user||!["teacher","admin"].includes(role)))||(page==="admin"&&(!Cloud.user||role!=="admin")))page="home";
 view=page;active=null;render();window.scrollTo(0,0);
 if((page==="groups"||page==="teacher")&&Cloud.user)loadGroups();
 if(page==="admin"&&role==="admin")loadAdmin();
}
function startLesson(id,repeat=false){
 if(!lesson(id))return;
 if(repeat){const old=record(id);records[id]={...blank(),complete:old.complete,best:old.best};persist(id);}
 else if(record(id).stage==="result"){const old=record(id);records[id]={...blank(),complete:old.complete,best:old.best};persist(id);}
 else if(!records[id]){records[id]=blank();persist(id);}
 active=id;view="study";render();window.scrollTo(0,0);
}
const icons={
 home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
 course:'<path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/>',
 groups:'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 4 5"/>',
 account:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 progress:'<path d="M4 20V12M10 20V7M16 20V3M22 20H2"/>',
 teacher:'<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"/>',
 admin:'<path d="M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6zM8 12l3 3 5-6"/>'
};
function navButton(id,label){
 const activePage=view===id||(view==="study"&&id==="course");
 return `<button class="navbtn ${activePage?"active":""}" data-action="nav" data-id="${id}" ${activePage?'aria-current="page"':""}><svg class="navsvg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]}</svg><span>${label}</span></button>`;
}
function nav(){
 const items=navItems.map(([id,icon,label])=>[id,label]);
 if(["teacher","admin"].includes(role)&&Cloud.user)items.splice(items.length-1,0,["teacher","Teacher"]);
 if(role==="admin"&&Cloud.user)items.splice(items.length-1,0,["admin","Admin"]);
 $("nav").innerHTML=items.map(([id,label])=>navButton(id,label)).join("");
 $("mobile-nav").innerHTML=[["home","Home"],["course","Lessons"],["groups","My Class"],["account","Account"]].map(([id,label])=>navButton(id,label)).join("");
 $("top-label").textContent=({home:"Learning dashboard",course:"Course library",study:"Interactive lesson",groups:"My Class",teacher:"Teacher dashboard",account:"Your account",progress:"My Progress",admin:"Administration"})[view];
}
function tile(l,i){const r=record(l.id);return `<article class="lesson-tile">
 <div class="row"><span class="eyebrow">Lesson ${String(i+1).padStart(2,"0")}</span><span class="badge ${r.complete?"":"gold"}">${r.complete?"Completed":r.updatedAt?"In progress":"New"}</span></div>
 <div class="arabic tile-ar" lang="ar" dir="rtl">${l.ar}</div><h3>${l.title}</h3>
 <p class="muted small" lang="ml">${l.desc}</p><div class="row"><span class="small muted">${l.cards.length} cards · ${l.quiz.length} questions</span>
 <button class="secondary" data-action="open" data-id="${l.id}">${r.complete?"Review":r.updatedAt?"Continue":"Start"} →</button></div></article>`;}
function stats(){return `<div class="stats"><div class="stat"><b>${count()}/${LESSONS.length}</b><span>Lessons completed</span></div>
 <div class="stat"><b>${pct()}%</b><span>Course progress</span></div><div class="stat"><b>${LESSONS.reduce((n,l)=>n+(record(l.id).complete?l.quiz.length:0),0)}</b><span>Quiz items completed</span></div></div>`;}
function home(){const l=nextLesson();return `<div class="eyebrow">Ayaath QHLC · Learning space</div><h1>Welcome ${esc(profile.name||"to Arabic Steps")}</h1>
 <p class="muted">Your Qur’anic Arabic course, one lesson at a time.</p>
 <section class="hero"><div class="eyebrow">${count()===LESSONS.length?"Review your course":"Continue learning"}</div>
 <h2>${l.title}</h2><div class="arabic tile-ar"  lang="ar" dir="rtl">${l.ar}</div>
 <div class="row small muted"><span>Course progress</span><span>${pct()}%</span></div><div class="bar"><i style="width:${pct()}%"></i></div>
 <div class="actions"><button class="primary" data-action="open" data-id="${l.id}">${record(l.id).updatedAt?"Continue lesson":"Start lesson"} →</button></div></section>
 ${stats()}<div class="row progress-link"><button class="secondary" data-action="nav" data-id="progress">View my progress →</button></div><div class="row"><h2>Course lessons</h2><button class="linkbtn" data-action="nav" data-id="course">View all</button></div>
 <div class="grid">${LESSONS.slice(0,3).map(tile).join("")}</div>
 ${legacy()&&!record("present").complete?`<div class="panel"><p>Previous single-lesson progress was found on this device.</p><button class="secondary" data-action="legacy">Import previous lesson</button></div>`:""}
 ${!Cloud.user?`<p class="small muted" style="margin-top:18px">Demo mode · Progress is saved on this device. ${Cloud.enabled?"Sign in under Account to sync.":"Cloud accounts can be enabled with Supabase."}</p>`:""}`;}
function course(){return `<div class="eyebrow">Course library</div><h1>Qur’anic Arabic basics</h1><p class="muted">Explore the Quranic vocabulary lesson and the earlier practice lessons.</p><div class="grid">${LESSONS.map(tile).join("")}</div>`;}
function ar(word){return /[\u0600-\u06ff]/.test(word)?'arabic':"";}
function study(){
 const l=lesson(active);if(!l)return course();const r=record(l.id);
 if(r.stage==="result")return `<div class="study center"><section class="study-card"><div class="eyebrow">Lesson complete</div><h1>Well done!</h1><p>${l.title}</p>
 <div class="big-ar arabic" lang="ar">أَحْسَنْتَ</div><h2>${r.imported?r.best:r.answers.filter((a,i)=>a===l.quiz[i]?.[3]).length} / ${l.quiz.length} correct</h2>
 <p class="muted">Best score ${r.best} / ${l.quiz.length}</p>
 ${l.id==="quran-vocab-1"?`<div class="ayah-box" lang="ml"><h2>മികവുറ്റ തുടക്കം!</h2><p>8 ഖുർആൻ പദങ്ങൾ പരിചയപ്പെട്ടു.</p><p class="small muted">പദരൂപങ്ങളുടെ ഏകദേശ ആവർത്തന താരതമ്യം · 14.7%</p></div>`:""}
 <div class="actions" style="justify-content:center">
 <button class="primary" data-action="nav" data-id="course">Course menu</button><button class="secondary" data-action="repeat" data-id="${l.id}">Try again</button></div></section></div>`;
 const quiz=r.stage==="quiz", pos=quiz?r.qi:r.step, total=quiz?l.quiz.length:l.cards.length;
 const progress=quiz?Math.round(100*(l.cards.length+r.qi+(r.answers[r.qi]!==undefined?1:0))/(l.cards.length+l.quiz.length)):Math.round(100*(r.seen.length)/(l.cards.length+l.quiz.length));
 let content="";
 if(!quiz && l.id==="quran-vocab-1"){
  content=lesson1Content(r);
 }else if(!quiz){
  const c=l.cards[r.step]||l.cards[0], head=c[3];
  const word=head&&c[0].startsWith(head)?`<span style="color:#a34e72">${head}</span>${c[0].slice(head.length)}`:c[0];
  content=`<div class="eyebrow">Explore the cards</div><div class="big-ar arabic" lang="ar" dir="rtl">${word}</div>
   <div class="meaning" lang="ml">${c[1]}</div><p class="hint" lang="ml">${c[2]}</p>
   <div class="chips">${l.cards.map((c,i)=>`<button class="chip ${i===r.step?"selected":""}" data-action="card" data-index="${i}" aria-pressed="${i===r.step}"><span class="arabic" lang="ar">${c[3]?c[3]:i+1}</span></button>`).join("")}</div>
   <div class="row"><button class="outline" data-action="speak" data-text="${esc(c[0])}">🔊 Listen</button>
   <button class="primary" data-action="study-next">${r.step===l.cards.length-1?"Start quiz":"Next card"} →</button></div>`;
 }else{
  const q=l.quiz[r.qi], answered=r.answers[r.qi]!==undefined, chosen=r.answers[r.qi];
  content=`<div class="eyebrow">Quiz question ${r.qi+1} of ${l.quiz.length}</div><h2 lang="ml" style="margin-top:12px">${q[1]}</h2>
  ${q[0]?`<div class="big-ar arabic" lang="ar">${q[0]}</div>`:""}
  ${q[2].map((a,i)=>`<button class="answer ${answered?(i===q[3]?"good":i===chosen?"bad":""):""} ${ar(a)}" ${answered?"disabled":""} data-action="answer" data-index="${i}">${esc(a)}</button>`).join("")}
  ${answered?`<div class="feedback">${chosen===q[3]?"ശരി ✓":"ശരിയായ ഉത്തരം · "+esc(q[2][q[3]])}</div><button class="primary" data-action="quiz-next">${r.qi===l.quiz.length-1?"See results":"Next question"} →</button>`:""}`;
 }
 return `<div class="study"><button class="linkbtn" data-action="nav" data-id="course">← Course menu</button>
 <div class="row"><span class="eyebrow">${quiz?"Quiz":"Lesson"} · ${pos+1}/${total}</span><span class="small muted">${progress}% explored</span></div>
 <div class="bar"><i style="width:${progress}%"></i></div><h1 style="margin-top:16px">${l.title}</h1>
 <section class="study-card">${content}</section></div>`;
}
function member(name,n){return `<div class="member"><div class="row"><strong>${esc(name)}</strong><span class="small muted">${n}/${LESSONS.length} lessons</span></div><div class="bar"><i style="width:${Math.min(100,100*n/LESSONS.length)}%"></i></div></div>`;}
function progressView(){return `<div class="eyebrow">Personal learning</div><h1>My Progress</h1>${stats()}
 <div class="panel"><h2>Lesson history</h2>${LESSONS.map(l=>{const r=record(l.id);return `<div class="member"><div class="row"><strong>${l.title}</strong><span class="badge ${r.complete?"":"gold"}">${r.complete?"Completed":r.updatedAt?"In progress":"Not started"}</span></div><div class="row"><span class="small muted">${r.complete?"Best quiz score "+r.best+"/"+l.quiz.length:""}</span><button class="linkbtn" data-action="open" data-id="${l.id}">${r.complete?"Review":"Open"} →</button></div></div>`;}).join("")}</div>`;}
function groupView(teacher){
 const title=teacher?"Teacher Dashboard":"My Class";
 if(!Cloud.user)return `<div class="eyebrow">Classroom</div><h1>${title}</h1><div class="panel"><p>Sign in to join a class.</p><button class="primary" data-action="nav" data-id="account">Go to account</button></div>`;
 const list=groups.filter(g=>teacher?g.manage:g.status==="member");
 return `<div class="eyebrow">Classroom</div><h1>${title}</h1>
 <p class="muted">${teacher?"Create classes and view student progress.":"Enter the class name from your teacher to join immediately."}</p>
 <div class="grid">
 ${teacher?`<form class="panel" data-form="create-group"><h3>Create a class</h3><label class="field">Class name<input name="name" required maxlength="80" placeholder="Quranic Arabic Batch 1"></label><p class="small muted">Choose a unique name and share it with your students.</p><button class="primary">Create class</button></form>`:
 `<form class="panel" data-form="join-group"><h3>Join a class</h3><label class="field">Class name<input name="name" required maxlength="80" placeholder="Quranic Arabic Batch 1"></label><button class="primary">Join class</button></form>`}
 <div class="panel"><h3>${teacher?"Classes you manage":"Your classes"}</h3>${groupLoading?"<p>Loading…</p>":list.length?list.map(g=>`<button class="answer" data-action="group-open" data-id="${esc(g.id)}">${esc(g.name)} →</button>`).join(""):"<p class='muted small'>No classes yet.</p>"}</div></div>
 ${dashboard&&list.some(g=>g.id===selectedGroup)?`<section class="panel"><div class="row"><h2>${esc(dashboard.name)}</h2><button class="outline" data-action="group-refresh">Refresh</button></div>
 <h3>Class progress</h3>${(dashboard.members||[]).map(m=>member(m.name,m.completed)).join("")||"<p>No shared progress yet.</p>"}</section>`:""}
 <p class="small muted">Students choose whether classmates can see their completion count. Teachers can see their class members’ counts.</p>`;
}
function adminView(){return `<div class="eyebrow">Administration</div><h1>Manage teachers</h1><p class="muted">Approve accounts as teachers. Teachers can create and manage their classes.</p>
 <div class="panel"><button class="outline" data-action="admin-refresh">Refresh accounts</button><div class="divider"></div>
 ${adminUsers.length?adminUsers.map(u=>`<div class="member"><div class="row"><div><strong>${esc(u.name||u.email)}</strong><div class="small muted">${esc(u.email)} · ${esc(u.role)}</div></div>
 ${u.role==="admin"?"":`<button class="secondary" data-action="set-role" data-id="${esc(u.id)}" data-teacher="${u.role!=="teacher"}">${u.role==="teacher"?"Remove teacher":"Approve teacher"}</button>`}</div></div>`).join(""):"<p class='muted'>No accounts loaded.</p>"}</div>`;}
async function loadAdmin(){try{adminUsers=await Cloud.rpc("arabic_admin_users")||[];if(view==="admin")render();}catch(e){notice(e.message,true)}}
function legacy(){try{const r=JSON.parse(localStorage.getItem("arabicStepsLesson1"));return r&&Array.isArray(r.seen)?r:null}catch(e){return null}}
function account(){
 if(!Cloud.enabled)return `<div class="eyebrow">Account</div><h1>Local demo mode</h1><div class="panel">
 <h3>Progress on this device</h3><p>Your lessons and quiz results are saved in this browser. Shared accounts and real groups require Supabase configuration.</p>
 <p class="small muted">See README.txt and SETUP.sql in the project package.</p></div>`;
 if(Cloud.recovering)return `<h1>Set a new password</h1><form class="panel" data-form="password"><label class="field">New password<input type="password" name="password" minlength="8" autocomplete="new-password" required></label><button class="primary">Save password</button></form>`;
 if(Cloud.user)return `<div class="eyebrow">Account</div><h1>Your profile</h1>
 ${["teacher","admin"].includes(role)?`<section class="panel role-links"><h3>Dashboards</h3><button class="secondary" data-action="nav" data-id="teacher">Teacher dashboard →</button> ${role==="admin"?'<button class="secondary" data-action="nav" data-id="admin">Admin dashboard →</button>':""}</section>`:""}
 <div class="panel"><p class="muted">${esc(Cloud.user.email)}</p>
 <form data-form="profile"><label class="field">Display name<input name="name" value="${esc(profile.name)}" maxlength="60" required></label>
 <label class="field"><input type="checkbox" name="share" ${profile.share?"checked":""}> Share my completion count with classmates</label>
 <button class="primary">Save profile</button></form><div class="divider"></div>
 <div class="actions"><button class="secondary" data-action="sync">Sync progress</button>
 <button class="secondary" data-action="import">Import guest progress</button><button class="outline" data-action="logout">Sign out</button></div></div>`;
 return `<div class="eyebrow">Account</div><h1>Sign in to sync</h1><p class="muted">Use an account to save progress across devices and join a class.</p>
 <form class="panel" data-form="auth"><label class="field">Email<input name="email" type="email" autocomplete="email" required></label>
 <label class="field">Password<input name="password" type="password" autocomplete="current-password" minlength="8" required></label>
 <div class="actions"><button class="primary" name="mode" value="signin">Sign in</button><button class="secondary" name="mode" value="signup">Create account</button></div></form>
 <form class="panel" data-form="recover"><h3>Forgot your password?</h3><label class="field">Email<input type="email" name="email" required></label><button class="secondary">Send reset link</button></form>`;
}
function render(){nav();$("main").innerHTML=({home,course,study,groups:()=>groupView(false),teacher:()=>groupView(true),account,progress:progressView,admin:adminView}[view])();if(view==="study"&&active==="quran-vocab-1")requestAnimationFrame(drawMatchLines1);}
async function loadGroups(){
 groupLoading=true;render();
 try{groups=await Cloud.rpc("arabic_my_classes")||[];}catch(e){notice(e.message,true)}
 finally{groupLoading=false;if(view==="groups"||view==="teacher")render();}
}
async function openGroup(id){
 try{const result=await Cloud.rpc("arabic_group_dashboard",{p_group:id});selectedGroup=id;dashboard=result;render();}
 catch(e){notice(e.message,true)}
}
function mergeRecords(local,remote){
 const merged={...remote};
 for(const [id,r] of Object.entries(local)){
  if(!lesson(id))continue;
  const other=merged[id];
  if(!other)merged[id]=r;
  else{const newer=(r.updatedAt||0)>(other.updatedAt||0)?r:other;
   merged[id]={...newer,complete:Boolean(r.complete||other.complete),best:Math.max(r.best||0,other.best||0)};}
 }return merged;
}
async function loadCloud(){
 if(!Cloud.user)return;
 role=await Cloud.rpc("arabic_role")||"student";
 const p=await Cloud.getProfile();
 profile=p?{name:p.display_name,share:p.share_progress}:{name:Cloud.user.email?.split("@")[0]||"Student",share:false};
 if(!p)await Cloud.profile(profile.name,false);
 const remote=await Cloud.getProgress();
 records=mergeRecords(read(key(),{}),remote);
 write(key(),records);
}
async function syncAll(){
 if(!Cloud.user)throw new Error("Sign in first.");
 await syncChain;
 const remote=await Cloud.getProgress();
 records=mergeRecords(records,remote);write(key(),records);
 for(const [id,r] of Object.entries(records))if(lesson(id))await Cloud.putProgress(id,r);
}
async function afterAuth(){
 records=read(key(),{});role="student";profile={name:"",share:false};groups=[];dashboard=null;selectedGroup="";
 try{await loadCloud();await syncAll();notice("Signed in. Progress synced.");go("home");}
 catch(e){notice("Signed in. Cloud setup or sync failed: "+e.message,true);render();}
}
document.addEventListener("click",async e=>{
 const b=e.target.closest("[data-action]");if(!b||b.disabled)return;
 const a=b.dataset.action,id=b.dataset.id,i=Number(b.dataset.index);
 if(a==="nav"){go(id);return;}
 if(a==="open"||a==="repeat"){startLesson(id,a==="repeat");return;}
 if(a==="install"){
  if(installEvent){await installEvent.prompt();await installEvent.userChoice;installEvent=null;}
  else notice("Android · Chrome menu → Install app. iPhone · Safari Share → Add to Home Screen.");
  return;
 }
 if(a==="speak"){
  if(!("speechSynthesis" in window)){notice("Arabic speech is unavailable on this device.",true);return;}
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(b.dataset.text);u.lang="ar";u.rate=.8;
  u.onerror=()=>notice("Arabic voice unavailable. Check device speech settings.",true);speechSynthesis.speak(u);return;
 }
 if(a==="admin-refresh"){await loadAdmin();return;}
 if(a==="set-role"&&role==="admin"){
  try{await Cloud.rpc("arabic_set_teacher",{p_user:id,p_teacher:b.dataset.teacher==="true"});await loadAdmin();notice("Role updated.");}catch(e){notice(e.message,true)}return;
 }
 if(a==="group-open"){await openGroup(id);return;}
 if(a==="group-refresh"){await openGroup(selectedGroup);return;}
 if(a==="logout"){
  try{await syncAll();}catch(e){notice("Cloud sync failed. Your device copy is retained.",true)}
  try{await Cloud.signOut();}catch(e){notice("Signed out locally.",true)}
  records=read(guestKey,{});role="student";adminUsers=[];profile={name:"",share:false};groups=[];dashboard=null;go("home");return;
 }
 if(a==="legacy"){
  const old=legacy();if(!old)return;
  const current=record("present");
  if(old.stage==="result"){records.present={...blank(),complete:true,stage:"result",imported:true,best:Math.min(3,Math.max(0,Number(old.score)||0)),answers:[]};}
  else records.present={...current,step:Math.min(3,Math.max(0,Number(old.selected)||0)),seen:old.seen.filter(n=>Number.isInteger(n)&&n>=0&&n<4)};
  persist("present");notice("Previous lesson progress imported.");render();return;
 }
 if(a==="sync"){try{await syncAll();notice("Progress synced.");render();}catch(e){notice(e.message,true)}return;}
 if(a==="import"){
  records=mergeRecords(read(guestKey,{}),records);write(key(),records);
  try{await syncAll();notice("Guest progress imported.");render();}catch(e){notice("Imported locally. Cloud sync failed: "+e.message,true);render();}return;
 }
 if(view==="study"&&active==="quran-vocab-1"&&a.startsWith("q1-")){
  const r=record(active);
  if(r.stage==="study"&&lesson1Action(a,i,r)){records[active]=r;persist(active);render();}
  return;
 }
 if(view!=="study")return;
 const l=lesson(active),r=record(active);if(!l)return;
 if(a==="study-next"&&active==="quran-vocab-1"&&!lesson1Ready(r))return;
 if(a==="card"&&r.stage==="study"&&i>=0&&i<l.cards.length){r.step=i;if(!r.seen.includes(i))r.seen.push(i);}
 else if(a==="study-next"&&r.stage==="study"){
  if(!r.seen.includes(r.step))r.seen.push(r.step);
  if(r.step<l.cards.length-1)r.step++;else{r.stage="quiz";r.qi=0;r.answers=[];}
 }
 else if(a==="answer"&&r.stage==="quiz"&&r.answers[r.qi]===undefined&&i>=0&&i<l.quiz[r.qi][2].length){r.answers[r.qi]=i;}
 else if(a==="quiz-next"&&r.stage==="quiz"&&r.answers[r.qi]!==undefined){
  if(r.qi<l.quiz.length-1)r.qi++;
  else{const score=r.answers.filter((v,j)=>v===l.quiz[j][3]).length;r.best=Math.max(r.best||0,score);r.complete=true;r.stage="result";}
 }else return;
 records[active]=r;persist(active);render();
});
document.addEventListener("submit",async e=>{
 const f=e.target;if(!f.dataset.form)return;e.preventDefault();
 const data=new FormData(f),type=f.dataset.form;
 const buttons=[...f.querySelectorAll("button")];buttons.forEach(b=>b.disabled=true);
 try{
  if(type==="recover"){
   await Cloud.recover(String(data.get("email")).trim());notice("If an account exists, a reset link has been requested.");
  }else if(type==="password"){
   await Cloud.updatePassword(String(data.get("password")));notice("Password updated.");go("home");
  }else if(type==="auth"){
   const email=String(data.get("email")).trim(),password=String(data.get("password"));
   const result=e.submitter?.value==="signup"?await Cloud.signUp(email,password):await Cloud.signIn(email,password);
   if(Cloud.user)await afterAuth();else notice("Check your email to confirm your account, then sign in.");
  }else if(type==="profile"){
   const name=String(data.get("name")).trim();if(!name)throw new Error("Enter a display name.");
   const share=data.has("share");await Cloud.profile(name,share);profile={name,share};notice("Profile saved.");render();
  }else if(type==="create-group"){
   const name=String(data.get("name")).trim();if(!name)throw new Error("Enter a class name.");
   const id=await Cloud.rpc("arabic_create_group",{p_name:name});await loadGroups();await openGroup(id);notice("Class created.");
  }else if(type==="join-group"){
   const id=await Cloud.rpc("arabic_request_class",{p_name:String(data.get("name")).trim()});
   await loadGroups();await openGroup(id);notice("You have joined the class.");
  }
 }catch(err){notice(err.message,true)}
 finally{buttons.forEach(b=>b.disabled=false)}
});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;});
window.addEventListener("appinstalled",()=>{installEvent=null;$("install").hidden=true;});
if(matchMedia("(display-mode: standalone)").matches||navigator.standalone)$("install").hidden=true;
window.addEventListener("online",async()=>{if(Cloud.user){try{await syncAll();notice("Progress synced.");}catch(e){notice("Cloud sync unavailable: "+e.message,true)}}});
if("serviceWorker" in navigator && (location.protocol==="https:"||["localhost","127.0.0.1"].includes(location.hostname))){
 navigator.serviceWorker.register("./sw.js").catch(()=>notice("Offline setup could not be completed.",true));
}
render();
(async()=>{
 try{await Cloud.init();if(Cloud.user){await afterAuth();if(Cloud.recovering)go("account");}}
 catch(e){notice("Account setup failed: "+e.message,true);}
})();
