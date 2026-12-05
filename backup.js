/* Cloud backup: once a parent links this device with the family PIN, progress is copied to the sheet whenever it changes. */
(()=>{
const KEYS=["cricket-v1","report-v1","rocket-v1","tour-v1"],TOKEN="sync-token",WHEN="sync-at",el=id=>document.getElementById(id);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const parse=(s,d)=>{try{return JSON.parse(s)||d}catch(e){return d}};
const snapshot=()=>JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,get(k)])));
async function call(body){const text=JSON.stringify(body);
 const r=await(await fetch(LOG_URL,{method:"POST",headers:{"Content-Type":"text/plain"},body:text,keepalive:text.length<60000})).json();
 if(r.error)throw new Error(r.error);return r}
let saved="",busy=false,failed=false;
async function push(){const token=get(TOKEN),now=snapshot();if(!token||busy||now===saved)return;busy=true;
 try{await call({action:"save",token,data:now});saved=now;failed=false;set(WHEN,String(Date.now()))}catch(e){failed=true}
 busy=false;label()}
function label(){el("cloudBtn").textContent=!get(TOKEN)?"☁️ Backup: off":failed?"☁️ Backup: waiting":"☁️ Backup: on"}
/* what a set of progress contains, in words */
function describe(keys){const c=parse(keys["cricket-v1"],{}),h=parse(keys["report-v1"],[]),m=c.m,[me,cpu]=(m&&m.teams)||["You","Computer"];
 const score=m?`Match: ${me} v ${cpu}, ${m.side==="bat"?me:cpu} ${m.runs}/${m.wkts} (${Math.floor(m.balls/6)}.${m.balls%6} ov)`:"No match in progress";
 return `${score}<br>${c.rec?c.rec.played:0} matches played · ${c.right||0} cricket stars · ${h.length} rounds`}
const empty=keys=>{const c=parse(keys["cricket-v1"],{});return !parse(keys["report-v1"],[]).length&&!keys["rocket-v1"]&&!keys["tour-v1"]&&!c.right&&!c.m&&!c.rec};
function actions(list){const d=document.createElement("div");d.className="actions";list.forEach(([t,f,c])=>{const b=document.createElement("button");b.textContent=t;b.className=c||"";b.onclick=f;d.append(b)});el("bbox").append(d)}
function restore(token,keys){KEYS.forEach(k=>set(k,typeof keys[k]==="string"?keys[k]:null));set(TOKEN,token);set(WHEN,String(Date.now()));location.reload()}
function start(token){set(TOKEN,token);saved="";push().then(page)}
function page(){const box=el("bbox");
 if(get(TOKEN)){const at=+get(WHEN);
  box.innerHTML=`<h2 style="text-align:center">${failed?"Backup is waiting for the internet":"Backup is on ✅"}</h2><p style="text-align:center">${at?"Last saved "+new Date(at).toLocaleString("en-IN",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"Not saved yet"}</p><p style="text-align:center">${describe(parse(snapshot(),{}))}</p>`;return}
 box.innerHTML=`<h2 style="text-align:center">For a parent</h2><p>Type the family PIN to save progress and the cricket match online. Do this on the child's iPad only. The PIN is not kept on this device.</p><form><input id="bpin" type="password" autocomplete="off" aria-label="Family PIN" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:2px solid var(--line)"><p style="text-align:center"><button class="primary">Turn on backup</button></p></form><p id="bmsg" role="status" style="text-align:center"></p>`;
 box.querySelector("form").onsubmit=async e=>{e.preventDefault();const pin=el("bpin").value;if(!pin)return;const msg=el("bmsg");msg.textContent="Checking…";
  try{const{token}=await call({action:"link",pin});el("bpin").value="";
   const{data}=await call({action:"load",token}),cloud=data?JSON.parse(data):null,here=parse(snapshot(),{});
   if(!cloud||empty(cloud))return start(token);
   if(empty(here))return restore(token,cloud);
   box.innerHTML=`<h2 style="text-align:center">Which one should be kept?</h2><p><b>Saved online</b><br>${describe(cloud)}</p><p><b>On this iPad</b><br>${describe(here)}</p>`;
   actions([["Use the online copy",()=>restore(token,cloud),"primary"],["Keep this iPad's",()=>{if(confirm("Replace the online copy with what is on this iPad?"))start(token)}]])
  }catch(err){msg.textContent=err instanceof TypeError||err instanceof SyntaxError?"Couldn't reach the backup. Check the internet.":err.message}}}
el("cloudBtn").onclick=()=>{show("backup");page()};
el("bquit").onclick=()=>{subject=null;home()};
setInterval(push,5000);addEventListener("online",push);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")push()});
label();push();
})();
