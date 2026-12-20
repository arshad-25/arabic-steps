// Supabase Auth and PostgREST over HTTPS. No external JavaScript SDK required.
const Cloud = (() => {
 const enabled=Boolean(CONFIG.supabaseUrl && CONFIG.supabaseKey);
 const base=CONFIG.supabaseUrl.replace(/\/$/,"");
 const storage="arabicStepsCloudSession";
 let session=null, recovering=false;
 try{session=JSON.parse(localStorage.getItem(storage))}catch(e){}
 function setSession(s){session=s;try{if(s)localStorage.setItem(storage,JSON.stringify(s));else localStorage.removeItem(storage)}catch(e){}}
 async function request(path,{method="GET",body,token,headers={}}={}){
  const r=await fetch(base+path,{method,headers:{apikey:CONFIG.supabaseKey,"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{}),...headers},...(body===undefined?{}:{body:JSON.stringify(body)})});
  const raw=await r.text();let data;try{data=raw?JSON.parse(raw):null}catch(e){data=null}
  if(!r.ok)throw new Error(data?.msg||data?.message||data?.error_description||"Request failed ("+r.status+")");
  return data;
 }
 function saveAuth(s){if(s?.access_token){s.expires_at=s.expires_at||Math.floor(Date.now()/1000)+(s.expires_in||3600);setSession(s);}return s;}
 async function token(){
  if(!session)throw new Error("Please sign in.");
  if(session.expires_at && session.expires_at< Date.now()/1000+60){
   const s=await request("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:session.refresh_token}});saveAuth(s);
  }return session.access_token;
 }
 async function api(path,opts={}){return request(path,{...opts,token:await token()});}
 async function init(){
  if(!enabled)return;
  const params=new URLSearchParams(location.hash.slice(1));
  if(params.has("access_token")){
   const access_token=params.get("access_token"),refresh_token=params.get("refresh_token");
   recovering=params.get("type")==="recovery";
   try{const user=await request("/auth/v1/user",{token:access_token});saveAuth({access_token,refresh_token,user,expires_in:Number(params.get("expires_in")||3600)});}
   finally{history.replaceState(null,"",location.pathname+location.search);}
  }else if(params.has("error_description")){const msg=params.get("error_description");history.replaceState(null,"",location.pathname+location.search);throw new Error(msg);}
 }
 async function signIn(email,password){return saveAuth(await request("/auth/v1/token?grant_type=password",{method:"POST",body:{email,password}}));}
 async function signUp(email,password){
  const redirect=location.origin+location.pathname;
  return saveAuth(await request("/auth/v1/signup?redirect_to="+encodeURIComponent(redirect),{method:"POST",body:{email,password}}));
 }
 async function signOut(){try{if(session)await api("/auth/v1/logout",{method:"POST"});}finally{setSession(null)}}
 async function profile(name,share){return api("/rest/v1/arabic_profiles?on_conflict=user_id",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},body:{user_id:session.user.id,display_name:name,share_progress:share}});}
 async function getProfile(){const rows=await api("/rest/v1/arabic_profiles?select=*");return rows[0]||null;}
 async function getProgress(){const rows=await api("/rest/v1/arabic_progress?select=lesson_id,state");return Object.fromEntries(rows.map(r=>[r.lesson_id,r.state]));}
 async function putProgress(id,state){return api("/rest/v1/arabic_progress?on_conflict=user_id,lesson_id",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},body:{user_id:session.user.id,lesson_id:id,state}});}
 async function rpc(fn,body={}){return api("/rest/v1/rpc/"+fn,{method:"POST",body});}
 return {enabled,init,signIn,signUp,signOut,profile,getProfile,getProgress,putProgress,rpc,get user(){return session?.user||null;}};
})();
