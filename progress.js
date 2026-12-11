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
let all=[],tab="study",range=7;
const TABS=[["study","📚 Study"],["mental","🚀 Mental maths"],["tour","🌍 World Tour"],["reward","🏏 Stars and cricket"]];
const kind=x=>x.subject==="Stamps"||x.topic==="Stats"?"snap":x.subject==="Stars"||x.subject==="Cricket"?"reward":x.topic==="Mental maths"?"mental":x.topic==="World Tour"?"tour":"study";
function draw(rows){
  all=rows.map(r=>({t:r[0],attempt:r[1],subject:r[2],topic:r[3],round:r[4],skill:r[6],q:r[7],ok:r[8]==="Right",no:Number(r[5])||0,secs:Number(r[9])||0}));
  show();
}
function show(){
  if(!all.length){$("body").innerHTML="<p>No answers logged yet.</p>";return}
  const a=all.filter(x=>kind(x)===tab),r=a.filter(x=>x.t>Date.now()-range*864e5);
  $("body").innerHTML=`<p>${TABS.map(([k,l])=>`<button data-tab="${k}"${k===tab?' class="primary" aria-pressed="true"':""}>${l}</button>`).join(" ")}</p>`+`<p>Show: <select id="range">${[[7,"Last 7 days"],[15,"Last 15 days"],[30,"Last 30 days"]].map(([d,l])=>`<option value="${d}"${d===range?" selected":""}>${l}</option>`).join("")}</select></p>`+(tab==="reward"?cricketTotals()+reward(r):(tab==="tour"?passport():"")+(a.length?summary(a)+({study,mental,tour})[tab](r):"<p>Nothing here yet.</p>"));
  $("body").insertAdjacentHTML("afterbegin",todayBox());
  if($("range"))$("range").onchange=e=>{range=+e.target.value;show()};
  $("body").querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;show()});
}
function summary(a){
  const today=new Date().toDateString(),week=Date.now()-7*864e5;
  const box=(label,list)=>{const s=stat(list);return `<div><b>${s.n}</b>questions ${label}<br>${pct(s)} first try · ${took(s.secs)}</div>`};
  const days=new Set(a.map(x=>new Date(x.t).toDateString()));let streak=0;const d=new Date();if(!days.has(today))d.setDate(d.getDate()-1);while(days.has(d.toDateString())){streak++;d.setDate(d.getDate()-1)}
  return `<div class="nums">${box("today",a.filter(x=>new Date(x.t).toDateString()===today))}${box("in 7 days",a.filter(x=>x.t>week))}${box("in all",a)}<div><b>🔥 ${streak}</b>day streak</div></div>`;
}
const date=t=>fmt(t,{day:"numeric",month:"short"}),when=t=>fmt(t,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});
const day=t=>fmt(t,{weekday:"short",day:"numeric",month:"short"});
const split=q=>{const p=String(q).split(" ⟶ ");return{q:p[0],said:p.length>2?p[1]:"",right:p.length>2?p[2]:(p[1]||""),opts:p[3]||""}};
const misses=(a,head,cell)=>{const m=a.filter(x=>!x.ok).reverse().slice(0,100);return "<h2>Missed questions</h2>"+(m.length?table(["When",...head,"Options","He chose","Right answer"],m.map(x=>{const s=split(x.q),c=cell({...x,q:s.q});return[date(x.t),...c,s.opts||"–",s.said||"–",s.right||"–"]})):"<p>Nothing missed in this period. 🎉</p>")};
const trips=a=>[...group(a,x=>String(x.attempt))].reverse().slice(0,20).map(([,l])=>({l,s:stat(l)}));
/* totals sent by the child's device. If several devices have played, use the one with the most stars (his iPad, not a parent's phone). */
function snaps(){const s=all.filter(x=>kind(x)==="snap");if(!s.length)return[];
  /* the child's iPad is the device with the most stamps; stars break a tie */
  const score={};s.forEach(x=>{const d=String(x.attempt),o=score[d]||(score[d]={st:{},stars:0});o.stars=Math.max(o.stars,x.no);
    if(x.subject==="Stamps")o.st[x.round]=String(x.q).split(" ").filter(Boolean).length});
  const n=d=>Object.values(score[d].st).reduce((a,b)=>a+b,0)*1e6+score[d].stars;
  const best=Object.keys(score).reduce((m,d)=>n(d)>n(m)?d:m);return s.filter(x=>String(x.attempt)===best)}
const SENT="<p>Open the app once on his iPad and this fills in.</p>";
function cricketTotals(){const x=snaps().filter(x=>x.topic==="Stats").pop();if(!x)return "<h2>Cricket stats so far</h2>"+SENT;
  const v=String(x.q).split(" ");return "<h2>Cricket stats so far</h2><div class=\"nums\">"+["matches","won","lost","tied","sixes","fours","wickets","hat-tricks","highest score"].map((l,i)=>`<div><b>${esc(v[i]||0)}</b>${l}</div>`).join("")+"</div>"}
const flag=c=>[...c].map(l=>String.fromCodePoint(0x1F1E6+l.charCodeAt(0)-65)).join("");
const country=c=>{try{return new Intl.DisplayNames(["en"],{type:"region"}).of(c)}catch(e){return c}};
function passport(){const latest=new Map(snaps().filter(x=>x.subject==="Stamps").map(x=>[x.round,String(x.q).split(" ").filter(c=>/^[A-Z]{2}$/.test(c))]));
  if(!latest.size)return "<h2>Passport stamps</h2>"+SENT;
  const total=[...latest.values()].reduce((n,l)=>n+l.length,0);
  return `<h2>Passport stamps: ${total}</h2>`+[...latest].filter(([,l])=>l.length).map(([k,l])=>`<p><b>${esc(k)} (${l.length})</b><br>${l.map(c=>`${flag(c)} ${esc(country(c))}`).join(" · ")}</p>`).join("")}
/* stars and cricket */
const stars=a=>a.filter(x=>x.subject==="Stars").reduce((s,x)=>(s[x.topic==="Lost"?"lost":"won"]+=x.no,s),{won:0,lost:0});
/* one line per match: its latest score in the list given */
/* one match is live (the newest); other unfinished ones are waiting, he must finish them before a new match */
const live=()=>{const last=[...group(all.filter(x=>x.subject==="Cricket"&&x.topic==="Match"),x=>String(x.attempt))].map(([,l])=>l[l.length-1]).filter(x=>x.skill==="In progress");return last.length?String(last.reduce((m,x)=>new Date(x.t)>new Date(m.t)?x:m).attempt):""};
const matches=a=>{const L=live();return [...group(a.filter(x=>x.subject==="Cricket"&&x.topic==="Match"),x=>String(x.attempt))].map(([,l])=>l[l.length-1]).map(x=>x.skill==="In progress"&&String(x.attempt)!==L?Object.assign({},x,{skill:"Waiting to be finished"}):x).reverse()};
function todayBox(){const t=new Date().toDateString(),a=all.filter(x=>new Date(x.t).toDateString()===t),s=stars(a),m=matches(a);
  return `<h2>Today</h2><div class="nums"><div><b>⭐ ${s.won-s.lost}</b>stars today<br>${s.won} earned · ${s.lost} lost</div><div style="grid-column:span 2"><b>🏏</b>${m.length?m.map(x=>`${esc(x.q).replace(" · ","<br>")}<br><small>${esc(x.skill)}</small>`).join("<br>"):"No cricket today"}</div></div>`}
function reward(a){if(!a.length)return "<p>Stars and scores show here from now on.</p>";
  return "<h2>Day by day</h2>"+table(["Day","Earned","Lost","Net"],[...group(a.filter(x=>x.subject==="Stars"),x=>day(x.t))].reverse().slice(0,30).map(([k,l])=>{const s=stars(l);return[k,s.won,s.lost,s.won-s.lost]}))
   +"<h2>Cricket scores</h2>"+table(["Day","Your team","Opponent","Result"],[...group(a.filter(x=>x.subject==="Cricket"),x=>day(x.t))].reverse().slice(0,30).flatMap(([k,l])=>matches(l).map(x=>{const[me,them=""]=x.q.split(" · ");return[k,me,them,x.skill]})));
}
function study(a){
  const weak=[...group(a,x=>`${x.subject} · ${x.topic} · ${x.skill}`)].map(([k,l])=>{const s=stat(l);return[k,s.n-s.right,s.n]}).filter(x=>x[1]).sort((p,q)=>q[1]/q[2]-p[1]/p[2]||q[1]-p[1]).slice(0,8);
  const byDay=[...group(a,x=>day(x.t)+"|"+x.subject)].reverse().slice(0,20);
  return "<h2>Needs practice</h2>"+(weak.length?table(["Skill","Missed"],weak.map(w=>[w[0],`${w[1]} of ${w[2]}`])):"<p>Nothing missed. 🎉</p>")
   +misses(a,["Where","Question"],x=>[x.subject+" · "+x.topic+" · "+x.round,x.q])
   +"<h2>Day by day</h2>"+table(["Day","Subject","Questions","First try","Time"],byDay.map(([k,l])=>{const s=stat(l);return[k.split("|")[0],l[0].subject,s.n,pct(s),took(s.secs)]}))
   +"<h2>Rounds</h2>"+table(["When","Subject","Round","Right","Time"],trips(a).map(({l,s})=>[when(l[0].t),l[0].subject,`${l[0].topic} · ${l[0].round}`,`${s.right}/${s.n}`,took(s.secs)]));
}
function mental(a){
  return "<h2>By operation</h2>"+table(["Operation","Right","Correct","Average time"],[...group(a,x=>x.skill)].map(([k,l])=>{const s=stat(l);return[k.replace("Mental ","").replace(/^./,c=>c.toUpperCase()),`${s.right}/${s.n}`,pct(s),(s.secs/s.n).toFixed(1)+" sec"]}))
   +misses(a,["Question"],x=>[x.q])
   +"<h2>Trips</h2>"+table(["When","Right","Missed","Time"],trips(a).map(({l,s})=>[when(l[0].t),`${s.right}/${s.n}`,s.n-s.right,took(s.secs)]));
}
function tour(a){
  return "<h2>By continent</h2>"+table(["Continent","Right","Correct"],[...group(a,x=>x.round)].map(([k,l])=>{const s=stat(l);return[k,`${s.right}/${s.n}`,pct(s)]}))
   +misses(a,["Continent","Question"],x=>[x.round,x.q])
   +"<h2>Trips</h2>"+table(["When","Continent","Right","Time"],trips(a).map(({l,s})=>[when(l[0].t),l[0].round,`${s.right}/${s.n}`,took(s.secs)]));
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
