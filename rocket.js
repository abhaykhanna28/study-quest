/* Rocket maths: right answer = up one stop, wrong or too slow = down one. Reach Pluto to win. */
(()=>{
const SECONDS=8,HARD_SECONDS=15; /* time per question: change here */
const HARD_FROM=6; /* from this stop on, questions are challenge ones */
const STAR_EVERY=8,STARS=2; /* cricket stars: STARS for every STAR_EVERY right answers, counted across trips */
const FALLS=3; /* every FALLS falls costs 1 cricket star, counted across trips */
const DAILY=3; /* trips per day; a trip counts once launched */
const KEY="rocket-v1",el=id=>document.getElementById(id);
const STOPS=[["🌍","Earth"],["🌕","the Moon"],["🔴","Mars"],["☄️","the Asteroid Belt"],["🟠","Jupiter"],["🪐","Saturn"],["🟢","Uranus"],["🔵","Neptune"],["⚪","Pluto"]];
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
st.best=Math.min(st.best||0,STOPS.length-1);
const today=()=>new Date().toDateString();
const left=()=>Math.max(0,DAILY-(st.day===today()?st.trips||0:0));
const leftText=()=>left()?`Trips left today: <b>${left()}</b> of ${DAILY}`:"That's all your trips for today. See you tomorrow! 👋";
let at,no,limit,q,typed,since,timer,ops=[],mission,live=false;
function stop(){clearTimeout(timer);live=false}
const body=()=>el("rbox");
function button(box,text,cls,fn){const b=document.createElement("button");b.textContent=text;b.className=cls;b.onclick=fn;box.append(b);return b}
function intro(){stop();body().innerHTML=`<h2 style="text-align:center">🚀 Rocket maths</h2><p style="text-align:center">${SECONDS} seconds for each answer, ${HARD_SECONDS} for the last ${STOPS.length-1-HARD_FROM} challenge jumps. Right answer: jump up one. Wrong or too slow: fall back one. Reach <b>Pluto</b> to win!<br>Every ${STAR_EVERY} right answers = ${STARS} ⭐ for cricket (${(st.right||0)%STAR_EVERY} of ${STAR_EVERY} so far).<br>Every ${FALLS} falls = lose 1 ⭐ (${(st.falls||0)%FALLS} of ${FALLS} so far).<br>${st.best?`Best trip: <b>${STOPS[st.best][1]}</b> ${STOPS[st.best][0]}`:"Can you reach Pluto?"}<br>${leftText()}</p><div class="actions"></div>`;
 if(left())button(body().querySelector(".actions"),"Launch! 🚀","primary",launch)}
function launch(){if(!left())return intro();if(st.day!==today()){st.day=today();st.trips=0}st.trips++;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
 at=0;no=0;mission=Date.now();ops=[];
 /* questions on the left, the climb to Pluto on the right */
 body().innerHTML=`<div id="rtop" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px"><span>🎯 Target: Pluto</span><span id="rwhere"></span></div>
 <div style="display:flex;gap:12px;margin-top:8px">
 <div style="flex:1;min-width:0">
 <div style="height:14px;border:2px solid var(--line);border-radius:8px;overflow:hidden"><div id="rtime" style="height:100%;background:var(--blue)"></div></div>
 <div class="big" id="rq"></div><div class="big" id="rans" style="min-height:1.4em;color:var(--blue)"></div><p id="rmsg" role="status" style="text-align:center;min-height:3em"></p><div id="rpad" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:340px;margin:0 auto"></div>
 </div>
 <div id="rsky" aria-hidden="true" style="position:relative;flex:0 0 clamp(96px,24%,170px);min-height:540px;border-radius:16px;overflow:hidden;background:radial-gradient(#fff9 1px,transparent 1.5px) 0 0/34px 41px,linear-gradient(#070b1f,#1d2b5c)">
 ${STOPS.map((st_,k)=>`<span style="position:absolute;left:${spot(k).x}%;bottom:${spot(k).y}%;transform:translate(-50%,50%);font-size:30px">${st_[0]}</span>`).join("")}
 <div id="rship" style="position:absolute;transform:translate(-50%,50%);margin-bottom:26px;font-size:40px;line-height:1"><span style="display:inline-block;transform:rotate(-45deg)">🚀</span></div>
 </div></div>`;
 ["1","2","3","4","5","6","7","8","9","⌫","0"].forEach(k=>{const b=button(el("rpad"),k,"",()=>press(k));b.style.fontSize="28px"});
 ask()}
/* stops zig-zag upwards so every move is a real hop */
const spot=k=>({x:k%2?70:30,y:5+k*10.8});
const still=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
/* crouch, leap in a high arc, land with a little bounce */
function jump(from,to){const ship=el("rship");if(!ship.animate||still())return;const p=spot(from),n=spot(to),at_=(x,y,t)=>({left:x+"%",bottom:y+"%",transform:`translate(-50%,50%) ${t}`});
 ship.animate([at_(p.x,p.y,"scale(1,1)"),{...at_(p.x,p.y,"scale(1.25,.7)"),offset:.15},{...at_((p.x+n.x)/2,n.y+8,"scale(1.5,1.5)"),offset:.55},{...at_(n.x,n.y,"scale(1.2,.75)"),offset:.85},{...at_(n.x,n.y+2,"scale(1,1)"),offset:.93},at_(n.x,n.y,"scale(1,1)")],{duration:950,easing:"ease-in-out"})}
/* tumble back down one stop */
function fall(from,to){const ship=el("rship");if(!ship.animate||still())return;const p=spot(from),n=spot(to),at_=(s_,t)=>({left:s_.x+"%",bottom:s_.y+"%",transform:`translate(-50%,50%) ${t}`});
 ship.animate([at_(p,"rotate(0deg)"),{...at_(p,"rotate(-18deg)"),offset:.15},{...at_(p,"rotate(18deg)"),offset:.3},{...at_(n,"rotate(360deg) scale(1.1,.8)"),offset:.9},at_(n,"rotate(360deg)")],{duration:950,easing:"ease-in"})}
function wobble(){const ship=el("rship");if(!ship.animate||still())return;ship.animate([-14,12,-9,6,0].map(d=>({transform:`translate(-50%,50%) rotate(${d}deg)`})),{duration:500})}
function status(){el("rwhere").textContent=`At ${STOPS[at][1]}`;const ship=el("rship");ship.style.left=spot(at).x+"%";ship.style.bottom=spot(at).y+"%"}
function ask(){if(!ops.length)ops=shuf(["+","−","×","÷"]);const stage=at<2?0:at<4?1:at<HARD_FROM?2:3;limit=stage===3?HARD_SECONDS:SECONDS;q=question(ops.pop(),stage);typed="";no++;status();
 el("rq").textContent=q.text;el("rans").textContent="?";el("rmsg").textContent=stage===3?`🔥 Challenge question: ${limit} seconds`:"";
 const bar=el("rtime");bar.style.transition="none";bar.style.width="100%";bar.offsetWidth;bar.style.transition=`width ${limit}s linear`;bar.style.width="0%";
 since=Date.now();live=true;timer=setTimeout(()=>answer(false,"⏰ Time up!"),limit*1000)}
function press(k){if(!live)return;typed=k==="⌫"?typed.slice(0,-1):typed+k;el("rans").textContent=typed||"?";
 /* checks itself once he has typed as many digits as the answer has */
 if(typed.length>=String(q.ans).length)answer(Number(typed)===q.ans,"Not quite.")}
function answer(ok,why){if(!live)return;stop();
 const bar=el("rtime");bar.style.width=getComputedStyle(bar).width;bar.style.transition="none";
 logAnswer({attempt:mission,subject:"Maths",topic:"Mental maths",round:"Rocket",no,skill:q.skill,question:q.text,correct:ok,secs:Math.round((Date.now()-since)/1000)});
 const from=at;at=ok?at+1:Math.max(0,at-1);status();if(ok)jump(from,at);else if(at<from)fall(from,at);else wobble();
 el("rmsg").textContent=ok?`Jump! 🚀 Welcome to ${STOPS[at][1]}.`:`${why} ${q.text} = ${q.ans}${at<from?` Back to ${STOPS[at][1]}.`:""}`;
 if(ok){st.right=(st.right||0)+1;
  if(st.right%STAR_EVERY===0&&window.cricket){const over=cricket.add(STARS);el("rmsg").textContent+=` +${STARS} ⭐${over?" 🏏 You earned an over!":""}`}}
 if(at<from){st.falls=(st.falls||0)+1;
  if(st.falls%FALLS===0&&window.cricket&&cricket.lose(1))el("rmsg").textContent+=` −1 ⭐ (${FALLS} falls)`}
 if(at>st.best)st.best=at;
 try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
 timer=setTimeout(at===STOPS.length-1?end:ask,ok?1200:2200)}
function end(){body().innerHTML=`<h2 style="text-align:center">You reached Pluto! ⚪🏆</h2><p style="text-align:center">Mission complete in <b>${no}</b> questions (perfect trip: ${STOPS.length-1}).</p><p style="text-align:center">${leftText()}</p><div class="actions"></div>`;
 if(left())button(body().querySelector(".actions"),"Fly again 🚀","primary",launch)}
addEventListener("keydown",e=>{if(el("rocket").hidden)return;if(/^[0-9]$/.test(e.key))press(e.key);else if(e.key==="Backspace")press("⌫")});
el("rocketBtn").onclick=()=>{show("rocket");intro()};
el("rquit").onclick=()=>{stop();subject=null;home()};
window.rocket={stop};
})();
