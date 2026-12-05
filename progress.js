"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(){try{return localStorage.getItem("family-pin")}catch(e){return null}},set(v){try{v?localStorage.setItem("family-pin",v):localStorage.removeItem("family-pin")}catch(e){}}};
let pin=store.get()||"";
const fmt=(t,o)=>new Date(t).toLocaleString("en-IN",o);
const took=s=>s<60?s+" sec":Math.round(s/60)+" min";
const table=(head,rows)=>'<div class="wrap"><table><tr>'+head.map(h=>`<th>${h}</th>`).join("")+"</tr>"+rows.map(r=>"<tr>"+r.map(c=>`<td>${esc(c)}</td>`).join("")+"</tr>").join("")+"</table></div>";
const group=(a,key)=>a.reduce((m,x)=>(m.set(key(x),[...(m.get(key(x))||[]),x]),m),new Map());
const stat=a=>({n:a.length,right:a.filter(x=>x.ok).length,secs:a.reduce((s,x)=>s+x.secs,0)});
const pct=s=>s.n?Math.round(100*s.right/s.n)+"%":"–";
function draw(rows){
  const a=rows.map(r=>({t:r[0],attempt:r[1],subject:r[2],topic:r[3],round:r[4],skill:r[6],q:r[7],ok:r[8]==="Right",secs:Number(r[9])||0}));
  if(!a.length){$("body").innerHTML="<p>No answers logged yet.</p>";return}
  const today=new Date().toDateString(),week=Date.now()-7*864e5;
  const box=(label,list)=>{const s=stat(list);return `<div><b>${s.n}</b>questions ${label}<br>${pct(s)} first try · ${took(s.secs)}</div>`};
  const days=new Set(a.map(x=>new Date(x.t).toDateString()));let streak=0;const d=new Date();
  if(!days.has(today))d.setDate(d.getDate()-1);while(days.has(d.toDateString())){streak++;d.setDate(d.getDate()-1)}
  const weak=[...group(a,x=>`${x.subject} · ${x.topic} · ${x.skill}`)].map(([k,l])=>{const s=stat(l);return[k,s.n-s.right,s.n]}).filter(x=>x[1]).sort((p,q)=>q[1]/q[2]-p[1]/p[2]||q[1]-p[1]).slice(0,8);
  const byDay=[...group(a,x=>fmt(x.t,{weekday:"short",day:"numeric",month:"short"})+"|"+x.subject)].reverse().slice(0,20);
  const rounds=[...group(a,x=>String(x.attempt))].reverse().slice(0,20);
  $("body").innerHTML=`<div class="nums">${box("today",a.filter(x=>new Date(x.t).toDateString()===today))}${box("in 7 days",a.filter(x=>x.t>week))}${box("in all",a)}<div><b>🔥 ${streak}</b>day streak</div></div>`
   +"<h2>Needs practice</h2>"+(weak.length?table(["Skill","Missed"],weak.map(w=>[w[0],`${w[1]} of ${w[2]}`])):"<p>Nothing missed. 🎉</p>")
   +"<h2>Recent misses</h2>"+table(["When","Subject","Question"],a.filter(x=>!x.ok).reverse().slice(0,15).map(x=>[fmt(x.t,{day:"numeric",month:"short"}),x.subject,x.q]))
   +"<h2>Day by day</h2>"+table(["Day","Subject","Questions","First try","Time"],byDay.map(([k,l])=>{const s=stat(l);return[k.split("|")[0],l[0].subject,s.n,pct(s),took(s.secs)]}))
   +"<h2>Rounds</h2>"+table(["When","Subject","Round","Right","Time"],rounds.map(([,l])=>{const s=stat(l);return[fmt(l[0].t,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}),l[0].subject,`${l[0].topic} · ${l[0].round}`,`${s.right}/${s.n}`,took(s.secs)]}));
}
async function load(){
  $("msg").textContent="Loading…";
  try{
    const r=await(await fetch(LOG_URL,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({action:"report",pin})})).json();
    if(r.error){$("msg").textContent=r.error;$("f").hidden=false;$("out").hidden=true;store.set("");return}
    if($("keep").checked)store.set(pin);
    $("msg").textContent="Updated "+fmt(Date.now(),{hour:"numeric",minute:"2-digit"});$("f").hidden=true;$("out").hidden=false;draw(r.rows);
  }catch(e){$("msg").textContent="Couldn't reach the Sheet. Check the connection and try again."}
}
$("f").onsubmit=e=>{e.preventDefault();pin=$("pin").value;if(pin)load()};
$("refresh").onclick=load;
$("forget").onclick=()=>{store.set("");location.reload()};
if(pin){$("keep").checked=true;load()}
