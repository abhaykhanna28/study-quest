/* Rocket maths: answer before the timer runs out to jump to the next stop. */
(()=>{
const SECONDS=8,HARD_SECONDS=15; /* time per question: change here */
const HARD_FROM=7; /* the last jumps are challenge questions */
const STAR_EVERY=8,STARS=2; /* cricket stars: STARS for every STAR_EVERY right answers, counted across trips */
const DAILY=3; /* trips per day; a trip counts once launched */
const FUEL=3,KEY="rocket-v1",el=id=>document.getElementById(id);
const STOPS=[["🌍","Earth"],["🌕","the Moon"],["🔴","Mars"],["☄️","the Asteroid Belt"],["🟠","Jupiter"],["🪐","Saturn"],["🟢","Uranus"],["🔵","Neptune"],["⚪","Pluto, a dwarf planet"],["✨","the Kuiper Belt"],["🌌","deep space"]];
/* questions get harder as the rocket travels: stage 0, 1, 2, then 3 = challenge */
function question(op,stage){let a,b;
 if(stage===3){
  if(op==="+"){a=R(125,689);b=R(46,298);return{text:`${a} + ${b}`,ans:a+b,skill:"Mental addition"}}
  if(op==="−"){a=R(310,950);b=R(56,289);return{text:`${a} − ${b}`,ans:a-b,skill:"Mental subtraction"}}
  a=R(3,9);b=R(13,29);return op==="×"?{text:`${b} × ${a}`,ans:a*b,skill:"Mental multiplication"}:{text:`${a*b} ÷ ${a}`,ans:b,skill:"Mental division"}}
 if(op==="+"){[a,b]=stage===0?[R(3,12),R(2,9)]:stage===1?[R(15,79),R(4,19)]:[R(24,69),R(13,29)];return{text:`${a} + ${b}`,ans:a+b,skill:"Mental addition"}}
 if(op==="−"){[a,b]=stage===0?[R(9,20),R(2,8)]:stage===1?[R(25,80),R(4,19)]:[R(51,99),R(13,48)];return{text:`${a} − ${b}`,ans:a-b,skill:"Mental subtraction"}}
 a=stage===0?R(2,5):stage===1?R(3,9):R(6,12);b=R(2,stage===0?6:stage===1?9:12);
 return op==="×"?{text:`${a} × ${b}`,ans:a*b,skill:"Mental multiplication"}:{text:`${a*b} ÷ ${a}`,ans:b,skill:"Mental division"}}
let st={best:0};try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const today=()=>new Date().toDateString();
const left=()=>Math.max(0,DAILY-(st.day===today()?st.trips||0:0));
const leftText=()=>left()?`Trips left today: <b>${left()}</b> of ${DAILY}`:"That's all your trips for today. See you tomorrow! 👋";
let at,fuel,no,limit,q,typed,since,timer,ops=[],mission,live=false;
function stop(){clearTimeout(timer);live=false}
const body=()=>el("rbox");
function button(box,text,cls,fn){const b=document.createElement("button");b.textContent=text;b.className=cls;b.onclick=fn;box.append(b);return b}
function intro(){stop();body().innerHTML=`<h2 style="text-align:center">🚀 Rocket maths</h2><p style="text-align:center">${SECONDS} seconds for each answer, ${HARD_SECONDS} for the last ${STOPS.length-1-HARD_FROM} challenge jumps. Right answer: jump ahead. Wrong or too slow: lose 1 of ${FUEL} fuel tanks.<br>Every ${STAR_EVERY} right answers = ${STARS} ⭐ for cricket (${(st.right||0)%STAR_EVERY} of ${STAR_EVERY} so far).<br>${st.best?`Best trip: <b>${STOPS[st.best][1]}</b> ${STOPS[st.best][0]}`:"Can you reach deep space?"}<br>${leftText()}</p><div class="actions"></div>`;
 if(left())button(body().querySelector(".actions"),"Launch! 🚀","primary",launch)}
function launch(){if(!left())return intro();if(st.day!==today()){st.day=today();st.trips=0}st.trips++;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
 at=0;fuel=FUEL;no=0;mission=Date.now();ops=[];
 body().innerHTML=`<div id="rtop" style="display:flex;justify-content:space-between"><span id="rfuel"></span><span id="rwhere"></span></div>
 <div style="position:relative;height:84px;margin:6px 14px"><div id="rship" style="position:absolute;top:0;font-size:34px;transition:left .6s;transform:translateX(-50%)"><span style="display:inline-block;transform:rotate(45deg)">🚀</span></div>
 ${STOPS.map((s,k)=>`<span style="position:absolute;top:48px;left:${k*10}%;transform:translateX(-50%);font-size:24px">${s[0]}</span>`).join("")}</div>
 <div style="height:14px;border:2px solid var(--line);border-radius:8px;overflow:hidden"><div id="rtime" style="height:100%;background:var(--blue)"></div></div>
 <div class="big" id="rq"></div><div class="big" id="rans" style="min-height:1.4em;color:var(--blue)"></div><p id="rmsg" role="status" style="text-align:center;min-height:1.5em"></p><div id="rpad" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:340px;margin:0 auto"></div>`;
 ["1","2","3","4","5","6","7","8","9","⌫","0"].forEach(k=>{const b=button(el("rpad"),k,"",()=>press(k));b.style.fontSize="28px"});
 ask()}
function status(){el("rfuel").textContent="Fuel "+"⛽".repeat(fuel);el("rwhere").textContent=`At ${STOPS[at][1]}`;el("rship").style.left=at*10+"%"}
function ask(){if(!ops.length)ops=shuf(["+","−","×","÷"]);const stage=at<3?0:at<5?1:at<HARD_FROM?2:3;limit=stage===3?HARD_SECONDS:SECONDS;q=question(ops.pop(),stage);typed="";no++;status();
 el("rq").textContent=q.text;el("rans").textContent="?";el("rmsg").textContent=stage===3?`🔥 Challenge question: ${limit} seconds`:"";
 const bar=el("rtime");bar.style.transition="none";bar.style.width="100%";bar.offsetWidth;bar.style.transition=`width ${limit}s linear`;bar.style.width="0%";
 since=Date.now();live=true;timer=setTimeout(()=>answer(false,"⏰ Time up!"),limit*1000)}
function press(k){if(!live)return;typed=k==="⌫"?typed.slice(0,-1):typed+k;el("rans").textContent=typed||"?";
 /* checks itself once he has typed as many digits as the answer has */
 if(typed.length>=String(q.ans).length)answer(Number(typed)===q.ans,"Not quite.")}
function answer(ok,why){if(!live)return;stop();
 const bar=el("rtime");bar.style.width=getComputedStyle(bar).width;bar.style.transition="none";
 logAnswer({attempt:mission,subject:"Maths",topic:"Mental maths",round:"Rocket",no,skill:q.skill,question:q.text,correct:ok,secs:Math.round((Date.now()-since)/1000)});
 if(ok)at++;else fuel--;status();
 el("rmsg").textContent=ok?`Jump! 🚀 Welcome to ${STOPS[at][1]}.`:`${why} ${q.text} = ${q.ans}`;
 if(ok){st.right=(st.right||0)+1;
  if(st.right%STAR_EVERY===0&&window.cricket){const over=cricket.add(STARS);el("rmsg").textContent+=` +${STARS} ⭐${over?" 🏏 You earned an over!":""}`}}
 if(at>st.best)st.best=at;
 try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
 const won=at===STOPS.length-1,over=won||!fuel;
 timer=setTimeout(over?()=>end(won):ask,ok?900:2200)}
function end(won){body().innerHTML=`<h2 style="text-align:center">${won?"MISSION COMPLETE! 🌌🏆":"Out of fuel! ⛽"}</h2><p style="text-align:center">You reached <b>${STOPS[at][1]}</b> ${STOPS[at][0]} (${at} of ${STOPS.length-1} jumps).</p><p style="text-align:center">${leftText()}</p><div class="actions"></div>`;
 if(left())button(body().querySelector(".actions"),"Fly again 🚀","primary",launch)}
addEventListener("keydown",e=>{if(el("rocket").hidden)return;if(/^[0-9]$/.test(e.key))press(e.key);else if(e.key==="Backspace")press("⌫")});
el("rocketBtn").onclick=()=>{show("rocket");intro()};
el("rquit").onclick=()=>{stop();subject=null;home()};
window.rocket={stop};
})();
