/* Sync across devices. A parent types the family PIN once on each device; the device then keeps only a random token.
   Every few seconds the device merges its progress with the copy in the sheet, so any device shows the same stars, rounds, cricket and passport. */
(()=>{
const KEYS=["cricket-v1","report-v1","rocket-v1","tour-v1","fun-v1"],TOKEN="sync-token",OFF="sync-off",WHEN="sync-at",el=id=>document.getElementById(id);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const parse=(s,d)=>{try{const v=JSON.parse(s);return v==null?d:v}catch(e){return d}};
const same=(a,b)=>a===b||new Date(a).toDateString()===new Date(b).toDateString();
/* ---- merging two copies ---- */
function mergeTour(a,b){const k={};for(const code of new Set([...Object.keys(a.k||{}),...Object.keys(b.k||{})])){const x=(a.k||{})[code]||{},y=(b.k||{})[code]||{},r={};
  ["c","f"].forEach(f=>{if(x[f]||y[f])r[f]=true;else if(x[f]===false||y[f]===false)r[f]=false});
  r.miss=!(r.c&&r.f)&&!!(x.miss||y.miss);k[code]=r}
 const day=a.day===b.day?a.day:(Date.parse(a.day)>Date.parse(b.day)?a.day:b.day);
 return{...a,...b,k,day,trips:a.day===b.day?Math.max(a.trips||0,b.trips||0):(day===a.day?a.trips:b.trips)}}
function mergeRocket(a,b){const day=a.day===b.day?a.day:(Date.parse(a.day)>Date.parse(b.day)?a.day:b.day),n=k=>Math.max(a[k]||0,b[k]||0);
 return{...a,...b,best:n("best"),right:n("right"),falls:n("falls"),day,trips:a.day===b.day?n("trips"):(day===a.day?a.trips:b.trips)}}
function mergeReport(a,b){const m=new Map();[...a,...b].forEach(x=>{const o=m.get(x.id);if(!o||(x.done||0)>(o.done||0))m.set(x.id,x)});return[...m.values()].sort((p,q)=>p.id-q.id).slice(-300)}
/* cricket is one tangled state (stars, match, stats): the most recent copy wins */
const blank=c=>!c.right&&!c.used&&!c.m&&!(c.pend&&c.pend.length)&&!(c.rec&&c.rec.played)&&!(c.stats&&(c.stats.sixes||c.stats.fours||c.stats.wkts));
/* newest state wins for stars and stats; unfinished matches from BOTH sides are kept (one live, the rest waiting), finished ones are dropped */
const adv=m=>(m.first?1000:0)+(m.balls||0);
function mergeCricket(a,b){if(blank(a))return b;if(blank(b))return a;
 const base=(a.ts||0)>=(b.ts||0)?a:b,fin=[...new Set([...(a.fin||[]),...(b.fin||[])])].slice(-60),best=new Map();
 [a.m,b.m,...(a.pend||[]),...(b.pend||[])].filter(m=>m&&!fin.includes(m.id)).forEach(m=>{const p=best.get(m.id);if(!p||adv(m)>adv(p))best.set(m.id,m)});
 const cur=base.m&&best.get(base.m.id)||null;
 return Object.assign({},base,{fin,m:cur,pend:[...best.values()].filter(m=>m!==cur).sort((x,y)=>x.id-y.id)})}
const mergeFun=(a,b)=>Object.assign({},b,a,{gkSeen:[...new Set([...(a.gkSeen||[]),...(b.gkSeen||[])])]});
function merge(local,cloud){const out={};
 out["cricket-v1"]=JSON.stringify(mergeCricket(parse(local["cricket-v1"],{}),parse(cloud["cricket-v1"],{})));
 out["report-v1"]=JSON.stringify(mergeReport(parse(local["report-v1"],[]),parse(cloud["report-v1"],[])));
 out["rocket-v1"]=JSON.stringify(mergeRocket(parse(local["rocket-v1"],{}),parse(cloud["rocket-v1"],{})));
 out["tour-v1"]=JSON.stringify(mergeTour(parse(local["tour-v1"],{}),parse(cloud["tour-v1"],{})));
 /* GK questions already shown: union, so none repeats on any device */
 out["fun-v1"]=JSON.stringify(mergeFun(parse(local["fun-v1"],{}),parse(cloud["fun-v1"],{})));
 /* a key neither side has stays empty */
 KEYS.forEach(k=>{if(local[k]==null&&cloud[k]==null)out[k]=null});return out}
const snapshot=()=>Object.fromEntries(KEYS.map(k=>[k,get(k)]));
const text=o=>JSON.stringify(KEYS.map(k=>o[k]));
async function call(body){const t=JSON.stringify(body);
 const r=await(await fetch(LOG_URL,{method:"POST",headers:{"Content-Type":"text/plain"},body:t,keepalive:t.length<60000})).json();
 if(r.error)throw new Error(r.error);return r}
/* ---- the sync cycle ---- */
let busy=false,failed=false,lastLocal="",pending=null;
const idle=()=>!el("home").hidden||!el("report").hidden||!el("backup").hidden;
function apply(m){KEYS.forEach(k=>set(k,m[k]));set(WHEN,String(Date.now()));location.reload()}
const on=()=>!get(OFF)&&!!SYNC_TOKEN;
async function sync(){const token=SYNC_TOKEN;if(!on()||busy)return;busy=true;
 try{const{data}=await call({action:"load",token}),cloud=data?JSON.parse(data):{},local=snapshot(),m=merge(local,cloud);
  if(text(m)!==text(local)){if(idle())return apply(m);pending=m}   /* he is mid-game: apply when he is back at the home screen */
  const want=pending||m;
  if(text(want)!==text(cloud)){await call({action:"save",token,data:JSON.stringify(want)})}
  lastLocal=text(local);failed=false;set(WHEN,String(Date.now()))}
 catch(e){failed=true}
 busy=false;label()}
function label(){el("cloudBtn").textContent=!on()?"☁️ Sync: off":failed?"☁️ Sync: waiting":"☁️ Sync: on"}
setInterval(()=>{if(pending&&idle()){const m=pending;pending=null;apply(m)}else if(on()&&text(snapshot())!==lastLocal)sync()},4000);
setInterval(sync,30000);addEventListener("online",sync);
document.addEventListener("visibilitychange",sync);
/* ---- the Sync screen ---- */
function page(){const box=el("bbox");
 if(on()){const at=+get(WHEN);
  box.innerHTML=`<h2 style="text-align:center">${failed?"Waiting for the internet":"Sync is on ✅"}</h2><p style="text-align:center">${at?"Last synced "+new Date(at).toLocaleString("en-IN",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"Not synced yet"}</p><p style="text-align:center">Stars, rounds, cricket, rocket and World Tour are shared with every device.</p><div class="actions"><button id="bnow" class="primary">Sync now</button><button id="boff">Turn off (parent)</button></div><div id="bask"></div>`;
  el("bnow").onclick=()=>{el("bnow").textContent="Syncing…";sync().then(page)};
  el("boff").onclick=()=>{el("bask").innerHTML=`<form><p>Type the parent passcode to turn sync off on this device.</p><input id="bpin" type="password" autocomplete="off" aria-label="Parent passcode" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:2px solid var(--line)"><p style="text-align:center"><button class="primary">Turn off</button></p></form><p id="bmsg" role="status" style="text-align:center"></p>`;
   el("bask").querySelector("form").onsubmit=async e=>{e.preventDefault();const pin=el("bpin").value;if(!pin)return;el("bmsg").textContent="Checking…";
    try{await call({action:"link",pin});set(OFF,"1");label();page()}catch(err){el("bmsg").textContent=err instanceof TypeError||err instanceof SyntaxError?"Couldn't check. Check the internet.":err.message}}};return}
 box.innerHTML=`<h2 style="text-align:center">Sync is off</h2><p style="text-align:center">Progress on this device is not being shared.</p><div class="actions"><button id="bon" class="primary">Turn on sync</button></div>`;
 el("bon").onclick=()=>{set(OFF,null);label();sync().then(page)}}
el("cloudBtn").onclick=()=>{show("backup");page()};
el("bquit").onclick=()=>{subject=null;home()};
el("cloudBtn").textContent="☁️ Sync";label();sync();
})();
