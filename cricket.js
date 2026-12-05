/* Cricket reward: every 15 first-try right answers earns a 6-ball over. */
(()=>{
const NEED=15,KEY="cricket-v1";
// [question, right answer, wrong, wrong] — historical facts only, so they don't go out of date
const BANK=[
["In which year did India win its first men's Cricket World Cup?","1983","1975","2011"],
["Who captained India to the 1983 World Cup win?","Kapil Dev","Sunil Gavaskar","Ravi Shastri"],
["Who captained India to the 2011 World Cup win?","MS Dhoni","Sachin Tendulkar","Virat Kohli"],
["Whom did India beat in the 2011 World Cup final?","Sri Lanka","Australia","Pakistan"],
["Where was the 2011 World Cup final played?","Wankhede, Mumbai","Eden Gardens, Kolkata","Lord's, London"],
["Who won the first men's T20 World Cup in 2007?","India","Pakistan","Australia"],
["Who captained India to the 2024 T20 World Cup title?","Rohit Sharma","Hardik Pandya","KL Rahul"],
["Who hit six sixes in an over at the 2007 T20 World Cup?","Yuvraj Singh","MS Dhoni","Virender Sehwag"],
["Who was the first player to score 100 international hundreds?","Sachin Tendulkar","Ricky Ponting","Virat Kohli"],
["Which Indian bowler took all 10 wickets in a Test innings in 1999?","Anil Kumble","Harbhajan Singh","Javagal Srinath"],
["Who was the first Indian to score a Test triple century?","Virender Sehwag","VVS Laxman","Sunil Gavaskar"],
["Which Indian batter was nicknamed 'The Wall'?","Rahul Dravid","Sourav Ganguly","Cheteshwar Pujara"],
["Who captained India to the 2025 Women's World Cup title?","Harmanpreet Kaur","Smriti Mandhana","Mithali Raj"],
["In which year was the first IPL season?","2008","2005","2010"],
["Which team won the first IPL?","Rajasthan Royals","Chennai Super Kings","Mumbai Indians"],
["Which team won the IPL in 2022, its very first season?","Gujarat Titans","Lucknow Super Giants","Delhi Capitals"],
["Which team won its first IPL title in 2025?","Royal Challengers Bengaluru","Punjab Kings","Delhi Capitals"],
["Which team won IPL 2024?","Kolkata Knight Riders","Sunrisers Hyderabad","Rajasthan Royals"],
["In the IPL, who gets the Orange Cap?","The top run scorer","The top wicket taker","The best fielder"],
["In the IPL, who gets the Purple Cap?","The top wicket taker","The top run scorer","The winning captain"],
["Chepauk is the home ground of which IPL team?","Chennai Super Kings","Mumbai Indians","Kolkata Knight Riders"],
["Who won the first men's World Cup in 1975?","West Indies","England","Australia"],
["Which country won the men's World Cup in 2019?","England","New Zealand","India"],
["Which country won the men's World Cup in 2023?","Australia","India","South Africa"],
["Who scored 400 not out in a Test innings?","Brian Lara","Don Bradman","Matthew Hayden"],
["Who took 800 wickets in Test cricket?","Muttiah Muralitharan","Shane Warne","Anil Kumble"],
["Don Bradman's Test batting average was about…","99.94","59.94","79.50"],
["Who scored 264 in a single one-day international?","Rohit Sharma","Virender Sehwag","Martin Guptill"],
["How many balls are in a normal over?","6","5","8"],
["How long is a cricket pitch between the two sets of stumps?","22 yards","18 yards","30 yards"],
["Three wickets in three balls in a row is called…","A hat-trick","A triple play","A maiden"],
["An over with no runs conceded by the bowler is called…","A maiden over","A duck","A dead over"],
["A batter out without scoring has made a…","Duck","Maiden","Bye"],
["The ball crosses the boundary without bouncing. How many runs?","6","4","5"],
["What does LBW stand for?","Leg before wicket","Leg behind wicket","Low ball wide"],
["How many stumps are at each end of the pitch?","3","2","4"]];
const read=()=>{try{return Object.assign({right:0,used:0,best:0},JSON.parse(localStorage.getItem(KEY)))}catch(e){return{right:0,used:0,best:0}}};
let st=read();const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const ready=()=>Math.floor(st.right/NEED)-st.used;
const el=id=>document.getElementById(id);
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let deck=[],balls,runs,wkts,log;
function refresh(){const b=el("cricketBtn"),n=ready();b.disabled=n<1;b.textContent=n>0?`🏏 Play your over! (${n} ready)`:`🏏 Next over: ${st.right%NEED}/${NEED} ⭐`}
const score=()=>`<div class="big">${runs}/${wkts}</div><p style="text-align:center">${log.join(" ")||"New over"}${st.best?` · Best: ${st.best}`:""}</p>`;
function btns(list){const d=document.createElement("div");d.className="opts";list.forEach(([t,f,c])=>{const b=document.createElement("button");b.textContent=t;b.className=c||"";b.onclick=f;d.append(b)});el("cbody").append(d)}
/* [name, runs if right, chance of OUT if wrong] */
const SHOTS=[["Push",1,0],["Sweep",2,.25],["Cover drive",3,.4],["Straight drive",4,.5],["Pull shot",5,.75],["Helicopter",6,1]];
function menu(list){btns(list);const d=el("cbody").lastChild;d.style.justifyContent="center";d.querySelectorAll("button").forEach(x=>x.style.whiteSpace="pre-line")}
/* each ball: 4 or 5 options, always including a safe, a medium and a big one */
const some=l=>{const keep=[0,2,4].map(i=>l[i+Math.floor(Math.random()*2)]),extra=mix(l.filter(x=>!keep.includes(x))).slice(0,1+Math.floor(Math.random()*2));return l.filter(x=>keep.includes(x)||extra.includes(x))};
const pct=p=>Math.round(p*100)+"%";
function shot(){el("cbody").innerHTML=score()+`<p style="text-align:center"><b>Ball ${balls+1} of 6.</b> Pick your shot.<br><small>Bigger shot = more runs, more risk if you get it wrong.</small></p>`;
 menu(some(SHOTS).map(s=>[`${s[0]}\n${s[1]} run${s[1]>1?"s":""} · risk ${pct(s[2])}`,()=>ball(s)]))}
function ball([name,r,risk]){if(!deck.length)deck=mix(BANK);const[q,right,...wrong]=deck.pop();
 el("cbody").innerHTML=score()+`<p><b></b></p>`;el("cbody").querySelector("b").textContent=q;
 btns(mix([right,...wrong]).map(o=>[o,()=>{balls++;let msg;
  if(o===right){runs+=r;log.push(r);msg=`${name}! `+(r===6?"SIX! 🚀":r===4?"FOUR! 🔥":`${r} run${r>1?"s":""} 🏃`)}else if(Math.random()<risk){wkts++;log.push("W");msg="OUT! ☝️"}else{log.push("•");msg=risk?"Beaten, but you survive! 😅":"Dot ball."}
  const over=balls===6||wkts===2,record=over&&runs>st.best;if(record){st.best=runs;save()}
  el("cbody").innerHTML=score()+`<div class="card" style="text-align:center"><h2>${msg}</h2>${o===right?"":"<p></p>"}${over?`<p><b>Innings over: ${runs} runs.</b>${record?" New best! 🏆":""}</p>`:""}</div>`;
  if(o!==right)el("cbody").querySelector(".card p").textContent="Right answer: "+right;
  btns([[over?"Done":"Next ball →",over?()=>{subject=null;home()}:shot,"primary"]])}]))}
/* bowling: pick a delivery, then answer */
/* [name, chance of WICKET if right, runs given if wrong] */
const BOWL=[["Good length",0,1],["Bouncer",.25,2],["Googly",.5,3],["Reverse swing",.65,4],["Knuckleball",.8,5],["Yorker",1,6]];
let row_=0;
const figures=()=>`<div class="big">${wkts}/${runs}</div><p style="text-align:center">wickets / runs<br>${log.join(" ")||"New over"}${st.bowl?` · Best: ${st.bowl[0]}/${st.bowl[1]}`:""}</p>`;
function delivery(){el("cbody").innerHTML=figures()+`<p style="text-align:center"><b>Ball ${balls+1} of 6.</b> Pick your delivery.<br><small>Answer right for a chance of a wicket. Wrong gives away runs.</small></p>`;
 menu(some(BOWL).map(d=>[`${d[0]}\nwicket ${pct(d[1])} · miss ${d[2]}`,()=>bowl(d)]))}
function bowl([name,chance,cost]){if(!deck.length)deck=mix(BANK);const[q,right,...wrong]=deck.pop();
 el("cbody").innerHTML=figures()+`<p><b></b></p>`;el("cbody").querySelector("b").textContent=q;
 btns(mix([right,...wrong]).map(o=>[o,()=>{balls++;const ok=o===right,wicket=ok&&Math.random()<chance;
  const given=ok?0:cost;runs+=given;if(wicket)wkts++;row_=wicket?row_+1:0;log.push(wicket?"W":given||"•");
  const msg=wicket?(row_===3?"HAT-TRICK! 🎩":`${name}: WICKET! 🎯`):ok?"Dot ball. Tight bowling!":given===6?"Hit for SIX! 😮":`${given} run${given>1?"s":""} conceded.`;
  const over=balls===6,record=over&&(!st.bowl||wkts>st.bowl[0]||(wkts===st.bowl[0]&&runs<st.bowl[1]));if(record){st.bowl=[wkts,runs];save()}
  el("cbody").innerHTML=figures()+`<div class="card" style="text-align:center"><h2>${msg}</h2><p class="ans"></p>${over?`<p><b>Over done: ${wkts} wicket${wkts===1?"":"s"} for ${runs} run${runs===1?"":"s"}.</b>${runs===0?" Maiden over! 👏":""}${record?" New best! 🏆":""}</p>`:""}</div>`;
  if(!ok)el("cbody").querySelector(".ans").textContent="Right answer: "+right;
  btns([[over?"Done":"Next ball →",over?()=>{subject=null;home()}:delivery,"primary"]])}]))}
/* one earned over: bat or bowl. It is only used up once he chooses. */
function start_(play){st.used++;save();balls=runs=wkts=row_=0;log=[];play()}
el("cricketBtn").onclick=()=>{if(ready()<1)return;show("cricket");el("cbody").innerHTML='<h2 style="text-align:center">Toss time! What will you do with this over?</h2>';
 btns([["🏏 Bat",()=>start_(shot),"primary"],["🎯 Bowl",()=>start_(delivery),"primary"]])};
el("cquit").onclick=()=>{subject=null;home()};
window.cricket={add(){st.right++;save();refresh();return st.right%NEED===0},refresh,ready};
refresh();
})();
