/* Cricket reward: a 5-over match. Every 20 study stars (first-try right answers) earns one 6-ball over. */
(()=>{
const NEED=20,KEY="cricket-v1";
// [question, right answer, wrong, wrong, level 1 easy / 2 medium / 3 hard] — historical facts only, so they don't go out of date
const BANK=[
["In which year did India win its first men's Cricket World Cup?","1983","1975","2011",2],
["Who captained India to the 1983 World Cup win?","Kapil Dev","Sunil Gavaskar","Ravi Shastri",1],
["Who captained India to the 2011 World Cup win?","MS Dhoni","Sachin Tendulkar","Virat Kohli",1],
["Whom did India beat in the 2011 World Cup final?","Sri Lanka","Australia","Pakistan",2],
["Where was the 2011 World Cup final played?","Wankhede, Mumbai","Eden Gardens, Kolkata","Lord's, London",2],
["Who won the first men's T20 World Cup in 2007?","India","Pakistan","Australia",1],
["Who captained India to the 2024 T20 World Cup title?","Rohit Sharma","Hardik Pandya","KL Rahul",1],
["Who hit six sixes in an over at the 2007 T20 World Cup?","Yuvraj Singh","MS Dhoni","Virender Sehwag",1],
["Who was the first player to score 100 international hundreds?","Sachin Tendulkar","Ricky Ponting","Virat Kohli",1],
["Which Indian bowler took all 10 wickets in a Test innings in 1999?","Anil Kumble","Harbhajan Singh","Javagal Srinath",2],
["Who was the first Indian to score a Test triple century?","Virender Sehwag","VVS Laxman","Sunil Gavaskar",2],
["Which Indian batter was nicknamed 'The Wall'?","Rahul Dravid","Sourav Ganguly","Cheteshwar Pujara",2],
["Who captained India to the 2025 Women's World Cup title?","Harmanpreet Kaur","Smriti Mandhana","Mithali Raj",1],
["In which year was the first IPL season?","2008","2005","2010",2],
["Which team won the first IPL?","Rajasthan Royals","Chennai Super Kings","Mumbai Indians",2],
["Which team won the IPL in 2022, its very first season?","Gujarat Titans","Lucknow Super Giants","Delhi Capitals",2],
["Which team won its first IPL title in 2025?","Royal Challengers Bengaluru","Punjab Kings","Delhi Capitals",2],
["Which team won IPL 2024?","Kolkata Knight Riders","Sunrisers Hyderabad","Rajasthan Royals",2],
["In the IPL, who gets the Orange Cap?","The top run scorer","The top wicket taker","The best fielder",1],
["In the IPL, who gets the Purple Cap?","The top wicket taker","The top run scorer","The winning captain",1],
["Chepauk is the home ground of which IPL team?","Chennai Super Kings","Mumbai Indians","Kolkata Knight Riders",1],
["Who won the first men's World Cup in 1975?","West Indies","England","Australia",3],
["Which country won the men's World Cup in 2019?","England","New Zealand","India",2],
["Which country won the men's World Cup in 2023?","Australia","India","South Africa",2],
["Who scored 400 not out in a Test innings?","Brian Lara","Don Bradman","Matthew Hayden",3],
["Who took 800 wickets in Test cricket?","Muttiah Muralitharan","Shane Warne","Anil Kumble",3],
["Don Bradman's Test batting average was about…","99.94","59.94","79.50",3],
["Who scored 264 in a single one-day international?","Rohit Sharma","Virender Sehwag","Martin Guptill",2],
["How many balls are in a normal over?","6","5","8",1],
["How long is a cricket pitch between the two sets of stumps?","22 yards","18 yards","30 yards",2],
["Three wickets in three balls in a row is called…","A hat-trick","A triple play","A maiden",1],
["An over with no runs conceded by the bowler is called…","A maiden over","A duck","A dead over",1],
["A batter out without scoring has made a…","Duck","Maiden","Bye",1],
["The ball crosses the boundary without bouncing. How many runs?","6","4","5",1],
["What does LBW stand for?","Leg before wicket","Leg behind wicket","Low ball wide",1],
["How many stumps are at each end of the pitch?","3","2","4",1],
["Who won the 2022 men's T20 World Cup?","England","Pakistan","India",3],
["Who won the 2021 men's T20 World Cup?","Australia","New Zealand","England",3],
["Whom did India beat in the 2024 T20 World Cup final?","South Africa","England","Australia",2],
["Whom did India beat in the 1983 World Cup final?","West Indies","England","Pakistan",2],
["Whom did India beat in the 2007 T20 World Cup final?","Pakistan","Sri Lanka","Australia",2],
["Who captained India to the 2013 Champions Trophy title?","MS Dhoni","Virat Kohli","Gautam Gambhir",2],
["Who was Player of the Tournament at the 2011 World Cup?","Yuvraj Singh","Sachin Tendulkar","Zaheer Khan",3],
["Who was Player of the Tournament at the 2023 World Cup?","Virat Kohli","Rohit Sharma","Mohammed Shami",2],
["Who hit the winning six in the 2011 World Cup final?","MS Dhoni","Yuvraj Singh","Gautam Gambhir",1],
["Who was the first Indian bowler to take a Test hat-trick?","Harbhajan Singh","Anil Kumble","Irfan Pathan",3],
["Who was the first batter to score a double century in men's ODIs?","Sachin Tendulkar","Virender Sehwag","Chris Gayle",3],
["Who is nicknamed 'Captain Cool'?","MS Dhoni","Rahul Dravid","Kapil Dev",1],
["Who is nicknamed 'Hitman'?","Rohit Sharma","Hardik Pandya","Rishabh Pant",1],
["Sourav Ganguly is often called…","Dada","The Wall","Jumbo",2],
["Which bowler was nicknamed 'Jumbo'?","Anil Kumble","Zaheer Khan","Ashish Nehra",3],
["Which Australian spinner bowled the 'Ball of the Century' in 1993?","Shane Warne","Nathan Lyon","Brett Lee",3],
["Who hit 175 not out in an IPL innings in 2013?","Chris Gayle","AB de Villiers","Brendon McCullum",3],
["Who scored 158 not out in the very first IPL match?","Brendon McCullum","Chris Gayle","Suresh Raina",3],
["Eden Gardens is in which city?","Kolkata","Mumbai","Chennai",1],
["M. Chinnaswamy Stadium is in which city?","Bengaluru","Hyderabad","Chennai",1],
["The Narendra Modi Stadium is in which city?","Ahmedabad","Delhi","Pune",1],
["Which ground is called the 'Home of Cricket'?","Lord's","The Oval","MCG",2],
["The Ashes is played between England and…","Australia","South Africa","New Zealand",2],
["The Border-Gavaskar Trophy is played between India and…","Australia","England","Sri Lanka",2],
["India's domestic first-class championship is the…","Ranji Trophy","Santosh Trophy","Durand Cup",1],
["How many players from one team are on the field when fielding?","11","10","12",1],
["How many overs does each side get in a T20 match?","20","50","10",1],
["How many overs does each side get in a one-day international?","50","20","40",1],
["How many days can a men's Test match last?","5","3","7",1],
["The small pieces resting on top of the stumps are called…","Bails","Pegs","Caps",1],
["A batter out first ball has made a…","Golden duck","Silver duck","Maiden",2],
["How many runs make a century?","100","50","200",1],
["A delivery that bowlers aim at the batter's feet is a…","Yorker","Bouncer","Full toss",1],
["A leg-spinner's ball that turns the other way is a…","Googly","Yorker","Bouncer",2],
["A ball that reaches the batter without bouncing is a…","Full toss","Half volley","Long hop",2],
["Which signal does an umpire give for a six?","Both arms raised","One finger raised","Arm waved side to side",1],
["Which signal does an umpire give for out?","Index finger raised","Both arms raised","Arms crossed",1],
["What does DRS stand for?","Decision Review System","Direct Run Scoring","Delivery Rating System",2],
["What is the usual penalty after a front-foot no-ball in T20s?","A free hit","A new batter","The over ends",1],
["Fielding restrictions in the first overs of a T20 innings are called the…","Powerplay","Super Over","Time-out",2],
["A tied T20 match is usually decided by a…","Super Over","Coin toss","Bowl-out of 10 overs",1],
["Who took the first hat-trick in World Cup history?","Chetan Sharma","Kapil Dev","Wasim Akram",3],
["Who was Player of the Match in the 1983 World Cup final?","Mohinder Amarnath","Kapil Dev","Madan Lal",3],
["Against which team did Kapil Dev score 175 not out in 1983?","Zimbabwe","West Indies","Australia",3],
["Who bowled the last over of the 2007 T20 World Cup final?","Joginder Sharma","Irfan Pathan","RP Singh",3],
["Who caught Misbah-ul-Haq to win the 2007 T20 World Cup?","Sreesanth","Yuvraj Singh","Rohit Sharma",3],
["Who took the boundary catch to dismiss David Miller in the 2024 T20 World Cup final?","Suryakumar Yadav","Ravindra Jadeja","Virat Kohli",3],
["Who was Player of the Match in the 2024 T20 World Cup final?","Virat Kohli","Jasprit Bumrah","Hardik Pandya",3],
["In which year did India play its first Test match?","1932","1947","1911",3],
["Who was India's first Test captain?","CK Nayudu","Lala Amarnath","Vijay Hazare",3],
["Who scored India's first Test century?","Lala Amarnath","CK Nayudu","Vijay Merchant",3],
["Who was the first Indian to reach 10,000 Test runs?","Sunil Gavaskar","Sachin Tendulkar","Rahul Dravid",3],
["How many wickets did Jim Laker take in one Test match in 1956?","19","16","15",3],
["AB de Villiers' record ODI century in 2015 took how many balls?","31","36","45",3],
["Against which team did Herschelle Gibbs hit six sixes in an over in 2007?","Netherlands","England","Scotland",3],
["VVS Laxman scored his famous 281 against Australia at which ground?","Eden Gardens","Wankhede","Chepauk",3],
["Who captained Australia to the 2003 World Cup title?","Ricky Ponting","Steve Waugh","Adam Gilchrist",3],
["Who captained Pakistan to the 1992 World Cup title?","Imran Khan","Wasim Akram","Javed Miandad",3],
["In which year did Sri Lanka win the men's World Cup?","1996","1992","1999",3],
["Who captained Rajasthan Royals to the first IPL title?","Shane Warne","Rahul Dravid","Graeme Smith",3],
["Who has taken the most Test wickets for India?","Anil Kumble","Ravichandran Ashwin","Kapil Dev",3],
["In which year did Sachin Tendulkar make his Test debut?","1989","1991","1987",3],
["Which Indian has scored two Test triple centuries?","Virender Sehwag","Karun Nair","Rohit Sharma",3],
["Which New Zealander took all 10 wickets in a Test innings against India in 2021?","Ajaz Patel","Tim Southee","Kyle Jamieson",3]];
const OVERS=5,WKTS=10,BALLS=OVERS*6;
const read=()=>{try{return Object.assign({right:0,used:0},JSON.parse(localStorage.getItem(KEY)))}catch(e){return{right:0,used:0}}};
let st=read();const save=()=>{st.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
/* an over used to cost 15 right answers, then 25 stars; carry old progress over once */
if(st.v!==3){const used=st.used||0,right=st.right||0,spare=st.v===2?right-used*25:Math.round((right-used*15)*25/15);st.right=used*NEED+Math.max(0,spare);st.v=3;save()}
const ready=()=>Math.floor(st.right/NEED)-st.used;
const el=id=>document.getElementById(id);
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const plural=(n,w)=>`${n} ${w}${n===1?"":"s"}`;
/* st.m = match in progress: side, balls, runs, wkts, left (balls left in the paid over), log, first (1st innings) */
const open_=()=>st.m&&st.m.left>0;
/* st.pend = other unfinished matches (e.g. started on another device); st.fin = ids of finished matches. All of them must be finished before a new match can start */
const pend=()=>st.pend||(st.pend=[]),fin=()=>st.fin||(st.fin=[]);
if(st.m&&!st.m.id){st.m.id=Date.now();save()}
/* one-off: three matches were left half-played on different devices before sync existed; bring them back from the scores that were logged */
if(st.rescued!==1){const T=(a,b)=>[a,b],mk=(id,teams,side,first)=>({side,balls:0,runs:0,wkts:0,left:0,log:[],overRuns:0,teams,id,first});
 [mk(1796547899928,T("Chennai Super Kings","Gujarat Titans"),"bat",{runs:10,wkts:10,balls:15}),
  mk(1796564861948,T("Chennai Super Kings","Royal Challengers Bengaluru"),"bat",{runs:22,wkts:8,balls:12}),
  mk(1796658002872,undefined,"bowl",{runs:130,wkts:3,balls:30})]
 .forEach(m=>{if(!fin().includes(m.id)&&!(st.m&&st.m.id===m.id)&&!pend().some(x=>x.id===m.id))pend().push(m)});
 st.rescued=1;save()}
/* team names only; no logos */
const TEAMS={"🌍 International":["India","Australia","England","Pakistan","South Africa","New Zealand","Sri Lanka","West Indies","Afghanistan","Bangladesh"],
 "🏆 IPL":["Chennai Super Kings","Mumbai Indians","Royal Challengers Bengaluru","Kolkata Knight Riders","Rajasthan Royals","Sunrisers Hyderabad","Delhi Capitals","Punjab Kings","Gujarat Titans","Lucknow Super Giants"]};
const names=m=>m.teams||["You","Computer"];
const stats=()=>st.stats||(st.stats={sixes:0,fours:0,wkts:0,hats:0,high:0,tied:0,recent:[]});
function refresh(){const b=el("cricketBtn"),n=ready();b.disabled=!(n>0||open_());
 b.textContent=open_()?`🏏 Finish your over (${plural(st.m.left,"ball")})`:n>0?`🏏 ${st.m||pend().length?"Next over of your match":"New match"} (${n} ready)${pend().length?` · ${pend().length+(st.m?1:0)} to finish`:""}`:`🏏 Next over: ${st.right%NEED}/${NEED} ⭐`}
function btns(list){const d=document.createElement("div");d.className="opts";list.forEach(([t,f,c])=>{const b=document.createElement("button");b.textContent=t;b.className=c||"";b.onclick=f;d.append(b)});el("cbody").append(d)}
const leave=()=>{subject=null;home()};
/* rows for the parents' page: they go to the same sheet as the answers */
const send=(subject_,topic_,round_,attempt,no,skill,question)=>{if(window.logAnswer)logAnswer({attempt,subject:subject_,topic:topic_,round:round_,no,skill,question,correct:true,secs:0})};
const logStars=(topic_,n)=>send("Stars",topic_,"",Date.now(),n,"","");
function logScore(m,result){const[me,cpu]=names(m),inn=x=>`${x.runs}/${x.wkts}${x.balls===undefined?"":` (${Math.floor(x.balls/6)}.${x.balls%6} ov)`}`,
 mine=m.side==="bat"?m:m.first,theirs=m.side==="bowl"?m:m.first;
 send("Cricket","Match",`${me} v ${cpu}`,m.id||(m.id=Date.now()),m.balls,result,`${me} ${mine?inn(mine):"yet to bat"} · ${cpu} ${theirs?inn(theirs):"yet to bat"}`)}

/* ---- little celebrations for sixes, fours and wickets (skipped if the device asks for reduced motion) ---- */
document.head.append(Object.assign(document.createElement("style"),{textContent:`
.fx{position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden}
.fxt{position:absolute;left:0;right:0;top:16%;text-align:center;font:900 68px/1 system-ui,sans-serif;color:#ffb300;text-shadow:0 5px 0 #b34700,0 0 24px #fff;animation:fxpop 1.7s ease-out forwards}
.fx.bad .fxt{color:#ef5350;text-shadow:0 5px 0 #7f1d1d,0 0 18px #fff}
@keyframes fxpop{0%{transform:scale(0) rotate(-14deg);opacity:0}14%{transform:scale(1.45) rotate(5deg);opacity:1}28%{transform:scale(1) rotate(0)}85%{opacity:1}100%{transform:scale(1.1) translateY(-34px);opacity:0}}
.cball{position:absolute;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff7a6e,#c62828 62%,#7f1010);box-shadow:inset 0 0 0 2px rgba(255,255,255,.35),0 6px 10px rgba(0,0,0,.3)}
.fx-six .cball{left:calc(50% - 17px);bottom:6%;animation:sixfly 1.2s cubic-bezier(.25,.6,.4,1) forwards}
@keyframes sixfly{0%{transform:translate(0,0) scale(1) rotate(0)}55%{transform:translate(90px,-52vh) scale(.7) rotate(540deg)}100%{transform:translate(150px,-82vh) scale(.15) rotate(900deg);opacity:0}}
.spk{position:absolute;left:62%;top:20%;font-size:34px;animation:spk 1.2s ease-out forwards;animation-delay:.7s;opacity:0}
@keyframes spk{0%{opacity:1;transform:rotate(var(--a)) translateX(0) scale(.4)}100%{opacity:0;transform:rotate(var(--a)) translateX(var(--d)) scale(1.3)}}
.fx-four .cball{left:-50px;bottom:14%;animation:fourroll 1.1s cubic-bezier(.3,.1,.6,1) forwards}
@keyframes fourroll{0%{transform:translateX(0) rotate(0)}100%{transform:translateX(calc(100vw + 100px)) rotate(1080deg)}}
.rope{position:absolute;left:0;right:0;bottom:calc(14% + 14px);height:6px;background:#fff;box-shadow:0 0 14px 4px #4caf50;opacity:0;animation:rope 1.1s ease-out forwards;animation-delay:.55s}
@keyframes rope{0%{opacity:0}30%{opacity:1}100%{opacity:0}}
.fx-wicket .cball{left:calc(50% - 17px);top:100%;animation:wball .5s ease-in forwards}
@keyframes wball{0%{transform:translateY(0)}100%{transform:translateY(-60vh) scale(.8);opacity:0}}
.stumps{position:absolute;left:calc(50% - 45px);top:40%;width:90px;height:100px}
.stm{position:absolute;bottom:0;width:10px;height:96px;background:#f1d9a6;border-radius:4px;box-shadow:inset -2px 0 0 rgba(0,0,0,.2);animation:stmfly 1.2s ease-in forwards;animation-delay:.4s}
.bail{position:absolute;top:-4px;width:34px;height:7px;border-radius:3px;background:#d7b46a;animation:stmfly 1.2s ease-out forwards;animation-delay:.4s}
@keyframes stmfly{0%{transform:none;opacity:1}100%{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
.rain{position:absolute;top:-60px;font-size:40px;animation:rain 2.2s linear forwards}
@keyframes rain{to{transform:translateY(110vh) rotate(360deg)}}
.trophy{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:150px;line-height:1;filter:drop-shadow(0 0 28px #ffd54f);animation:trise 3.4s cubic-bezier(.2,1.2,.4,1) forwards}
@keyframes trise{0%{transform:translateY(90vh) scale(.4) rotate(-20deg);opacity:0}25%{transform:translateY(0) scale(1.25) rotate(8deg);opacity:1}40%{transform:scale(1) rotate(-6deg)}55%{transform:scale(1.15) rotate(6deg)}70%{transform:scale(1) rotate(0)}88%{opacity:1}100%{transform:translateY(-10vh) scale(1.05);opacity:0}}
.fx-trophy .fxt{top:12%;animation-duration:3.4s}
.shake{animation:shk .5s .45s}
@keyframes shk{0%,100%{transform:none}20%{transform:translateX(-10px)}40%{transform:translateX(9px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}}
`}));
const rnd=(a,b)=>a+Math.random()*(b-a);
function fx(kind,text,good=true,rain=false){
 if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const o=document.createElement("div");o.className=`fx fx-${kind}${good?"":" bad"}`;
 let h=`<div class="fxt"${text.length>9?' style="font-size:46px"':""}>${text}</div>`;
 if(kind==="six")h+='<div class="cball"></div>'+Array.from({length:14},(_,i)=>`<span class="spk" style="--a:${Math.round(i*360/14)}deg;--d:${Math.round(rnd(90,190))}px">${["🎆","✨","🎉","⭐"][i%4]}</span>`).join("");
 if(kind==="four")h+='<div class="rope"></div><div class="cball"></div>';
 if(kind==="wicket")h+='<div class="cball"></div><div class="stumps">'+[0,1,2].map(i=>`<div class="stm" style="left:${i*40}px;--x:${Math.round(rnd(-130,130))}px;--y:${Math.round(rnd(-200,-60))}px;--r:${Math.round(rnd(-360,360))}deg"></div>`).join("")+[0,1].map(i=>`<div class="bail" style="left:${i*40+2}px;--x:${Math.round(rnd(-170,170))}px;--y:${Math.round(rnd(-260,-120))}px;--r:${Math.round(rnd(-720,720))}deg"></div>`).join("")+"</div>";
 if(kind==="trophy")h+='<div class="trophy">🏆</div>';
 if(rain||kind==="trophy")h+=Array.from({length:kind==="trophy"?26:16},(_,i)=>`<span class="rain" style="left:${Math.round(rnd(0,92))}%;animation-delay:${(i*0.1).toFixed(2)}s">${(kind==="trophy"?["🎉","🏆","⭐","🎊"]:["🎩","🎉","⭐"])[i%(kind==="trophy"?4:3)]}</span>`).join("");
 o.innerHTML=h;document.body.append(o);
 if(kind==="wicket"){const b=el("cbody");b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),1100)}
 setTimeout(()=>o.remove(),kind==="trophy"?4600:2400)}

/* [name, runs if right, chance of OUT if wrong] */
const SHOTS=[["Push",1,0],["Sweep",2,.25],["Cover drive",3,.4],["Straight drive",4,.5],["Pull shot",5,.75],["Helicopter",6,1]];
/* [name, chance of WICKET if right, runs given if wrong] */
const BOWL=[["Good length",0,1],["Bouncer",.25,2],["Googly",.5,3],["Reverse swing",.65,4],["Knuckleball",.8,5],["Yorker",1,6]];
const CPU=[0,1,1,2,4,6]; /* what the computer scores off a good ball that takes no wicket */
function menu(list){btns(list);const d=el("cbody").lastChild;d.style.justifyContent="center";d.querySelectorAll("button").forEach(x=>x.style.whiteSpace="pre-line")}
/* each ball: 4 or 5 options, always including a safe, a medium and a big one */
const some=l=>{const keep=[0,2,4].map(i=>l[i+Math.floor(Math.random()*2)]),extra=mix(l.filter(x=>!keep.includes(x))).slice(0,1+Math.floor(Math.random()*2));return l.filter(x=>keep.includes(x)||extra.includes(x))};
const pct=p=>Math.round(p*100)+"%";
/* no question repeats until the whole bank has been asked */
function draw(lv){const d=st.decks||(st.decks={});if(!d[lv]||!d[lv].length)d[lv]=mix(BANK.map((q,i)=>i).filter(i=>BANK[i][4]===lv));const q=BANK[d[lv].pop()];save();return q}
/* SHOTS and BOWL are in pairs: first two easy, next two medium, last two hard */
const level=(list,pick)=>Math.floor(list.indexOf(pick)/2)+1;
const stars_=n=>"⭐".repeat(n);
function board(m){const[me,cpu]=names(m),bat=m.side==="bat",need=m.first?m.first.runs+1-m.runs:0,left=BALLS-m.balls;
 const chase=!m.first?"1st innings":need<=0?"Target passed":!left||m.wkts===WKTS?"Innings over":`${bat?me:cpu} need ${plural(need,"run")} from ${plural(left,"ball")}`;
 const r=st.rec;
 /* both teams, always: the side batting now is marked */
 const row=(name,x,now)=>`<tr${now?' style="font-weight:800"':""}><td>${now?"🏏 ":""}${name}</td><td style="font-size:26px;white-space:nowrap">${x?`${x.runs}/${x.wkts}`:"–"}</td><td style="white-space:nowrap">${x?x.balls===undefined?"":`${Math.floor(x.balls/6)}.${x.balls%6} ov`:"yet to bat"}</td></tr>`;
 const mine=bat?m:m.first,theirs=bat?m.first:m;
 return `<table aria-label="scoreboard">${row(me+(m.teams?" (you)":""),mine,bat)}${row(cpu,theirs,!bat)}</table><p style="text-align:center"><b>${bat?"🏏 You are batting":"🎯 You are bowling"}</b> · Overs ${Math.floor(m.balls/6)}.${m.balls%6} of ${OVERS}<br>${chase}<br>This over: ${m.log.join(" ")||"–"}${r?`<br><small>Matches won: ${r.won} of ${r.played}</small>`:""}</p>`}
function turn(){const m=st.m,bat=m.side==="bat";
 el("cbody").innerHTML=board(m)+`<p style="text-align:center"><b>Pick your ${bat?"shot":"delivery"}.</b><br><small>⭐ = how hard the question is.<br>${bat?"Bigger shot = more runs, more risk if you get it wrong.":"Right answer: chance of a wicket. Wrong gives away runs."}</small></p>`;
 menu(bat?some(SHOTS).map(s=>[`${s[0]} ${stars_(level(SHOTS,s))}\n${plural(s[1],"run")} · risk ${pct(s[2])}`,()=>ask(s)]):some(BOWL).map(d=>[`${d[0]} ${stars_(level(BOWL,d))}\nwicket ${pct(d[1])} · miss ${d[2]}`,()=>ask(d)]))}
function ask(pick){const lv=level(st.m.side==="bat"?SHOTS:BOWL,pick),[q,right,w1,w2]=draw(lv),wrong=[w1,w2];
 el("cbody").innerHTML=board(st.m)+`<p style="text-align:center">${stars_(lv)} ${["Easy","Medium","Hard"][lv-1]} question</p><p><b></b></p>`;el("cbody").querySelector("p:last-child b").textContent=q;
 btns(mix([right,...wrong]).map(o=>[o,()=>ball(pick,o===right,right)]))}
function ball(pick,ok,right){const m=st.m,[name,a,b]=pick;let msg,got=0,out=false;
 if(m.side==="bat"){
  if(ok){got=a;msg=`${name}! `+(a===6?"SIX! 🚀":a===4?"FOUR! 🔥":`${plural(a,"run")} 🏃`)}
  else if(Math.random()<b){out=true;msg="OUT! ☝️"}else msg=b?"Beaten, but you survive! 😅":"Dot ball."
 }else{
  if(ok&&Math.random()<a){out=true;msg=`${name}: WICKET! 🎯`}
  else{got=ok?CPU[Math.floor(Math.random()*CPU.length)]:b;msg=got===0?"Dot ball. Tight bowling!":got===6?"Hit for SIX! 😮":got===4?"Hit for FOUR!":`${plural(got,"run")} conceded.`}
  m.row=out?(m.row||0)+1:0;if(m.row===3)msg="HAT-TRICK! 🎩"
 }
 m.balls++;m.left--;m.runs+=got;m.overRuns+=got;if(out)m.wkts++;m.log.push(out?"W":got||"•");
 const s=stats();
 if(m.side==="bat"){if(got===6)s.sixes++;if(got===4)s.fours++}else{if(out)s.wkts++;if(out&&m.row===3)s.hats++}
 const done=m.balls===BALLS||m.wkts===WKTS||!!(m.first&&m.runs>m.first.runs);
 if(done)m.left=0;
 let end="",view=board(m);const[me,cpu]=names(m);
 if(done&&m.side==="bat")s.high=Math.max(s.high,m.runs);
 if(m.side==="bowl"&&m.log.length===6&&m.overRuns===0)end+="<p>Maiden over! 👏</p>";
 if(done&&!m.first){
  end+=`<p><b>Innings over: ${m.runs}/${m.wkts}.</b><br>${m.side==="bat"?`Now bowl. ${cpu} need ${m.runs+1} to win.`:`Now bat. You need ${m.runs+1} to win.`}</p>`;
  st.m={side:m.side==="bat"?"bowl":"bat",balls:0,runs:0,wkts:0,left:0,log:[],overRuns:0,teams:m.teams,id:m.id||(m.id=Date.now()),first:{runs:m.runs,wkts:m.wkts,balls:m.balls}};
 }else if(done){
  const you=m.side==="bat"?m.runs:m.first.runs,them=m.side==="bat"?m.first.runs:m.runs,r=st.rec||(st.rec={won:0,played:0});
  r.played++;if(you>them)r.won++;if(you===them)s.tied++;
  s.recent.unshift(`${you>them?"✅ Won":you<them?"❌ Lost":"🤝 Tied"}: ${me} ${you} v ${cpu} ${them}`);s.recent.length=Math.min(s.recent.length,5);st.m=null;fin().push(m.id);if(fin().length>60)st.fin=fin().slice(-60);view=board(m);
  end+=`<h2>${you>them?`${me} WIN! 🏆`:you<them?`${cpu} win. Rematch? 💪`:"It's a TIE! 🤝"}</h2><p>${me} ${you} · ${cpu} ${them}</p>`;
 }else if(m.left===0)end+="<p><b>Over complete.</b> Match saved.</p>";
 const stop=done||m.left===0;
 if(stop)logScore(m,done&&m.first?(end.includes("WIN!")?"Won":end.includes("TIE!")?"Tied":"Lost"):"In progress");
 save();refresh();
 el("cbody").innerHTML=view+`<div class="card" style="text-align:center"><h2>${msg}</h2><p class="ans"></p>${end}</div>`;
 if(!ok)el("cbody").querySelector(".ans").textContent="Right answer: "+right;
 btns([[stop?"Done":"Next ball →",stop?leave:turn,"primary"]]);
 /* celebrate (or wince) */
 const bat=m.side==="bat";
 if(out)fx("wicket",!bat&&m.row===3?"HAT-TRICK! 🎩":bat?"OUT! ☝️":"WICKET! 🎯",!bat,!bat&&m.row===3);
 else if(got===6)fx("six",bat?"SIX! 🚀":"SIX… 😮",bat);
 else if(got===4)fx("four",bat?"FOUR! 🔥":"FOUR… 😬",bat);;
 /* winner gets the trophy, after the last ball's own celebration */
 if(done&&m.first&&end.includes("WIN!"))setTimeout(()=>fx("trophy","WINNERS! 🏆"),got===4||got===6||out?1500:300)}
/* an earned over is used up only when it starts; leaving mid-over keeps the remaining balls */
function startOver(){const m=st.m;st.used++;m.left=Math.min(6,BALLS-m.balls);m.log=[];m.overRuns=0;m.row=0;save();turn()}
el("cricketBtn").onclick=()=>{if(!open_()&&ready()<1)return;show("cricket");
 if(open_())return turn();
 if(st.m)return startOver();
 if(pend().length){st.m=pend().shift();save();return open_()?turn():startOver()}
 chooseType()};
function ask_(title,list){el("cbody").innerHTML=`<h2 style="text-align:center">${title}</h2>`;menu(list)}
function chooseType(){ask_(`New match: ${OVERS} overs each side`,Object.keys(TEAMS).map(k=>[k,()=>chooseTeam(k),"primary"]))}
function chooseTeam(k){ask_("Pick your team",TEAMS[k].map(t=>[t,()=>chooseRival(k,t)]).concat([["← Back",chooseType]]))}
function chooseRival(k,me){const others=TEAMS[k].filter(t=>t!==me);
 ask_("Who are you playing?",[["🎲 Surprise me",()=>toss([me,mix(others)[0]]),"primary"]].concat(others.map(t=>[t,()=>toss([me,t])]),[["← Back",()=>chooseTeam(k)]]))}
function toss(teams){const go=side=>()=>{st.m={side,balls:0,runs:0,wkts:0,left:0,log:[],first:null,teams,id:Date.now()};startOver()};
 ask_(`Toss time! ${teams[0]} v ${teams[1]}`,[["🏏 Bat first",go("bat"),"primary"],["🎯 Bowl first",go("bowl"),"primary"]])}
function showStats(){const s=stats(),r=st.rec||{won:0,played:0},lost=r.played-r.won-s.tied;
 const box=(v,l)=>`<div class="card" style="text-align:center"><div class="big">${v}</div>${l}</div>`;
 show("cricket");el("cbody").innerHTML=`<h2 style="text-align:center">📊 Cricket stats</h2><p style="text-align:center"><small>Play on this device only.</small></p><div class="grid">${box(r.played,"matches")}${box(r.won,"won")}${box(lost,"lost")}${box(s.tied,"tied")}${box(s.sixes,"sixes hit")}${box(s.fours,"fours hit")}${box(s.wkts,"wickets taken")}${box(s.hats,"hat-tricks")}${box(s.high,"highest score")}</div>`+
  (s.recent.length?`<h2>Last matches</h2><ul>${s.recent.map(x=>`<li>${x}</li>`).join("")}</ul>`:"<p>Finish a match to see it here.</p>")}
el("statsBtn").onclick=showStats;
/* leaving in the middle of an over still reports the score so far */
el("cquit").onclick=()=>{if(open_()&&st.m.log.length){logScore(st.m,"In progress");save()}leave()};
window.cricket={fx,add(n=1){const was=Math.floor(st.right/NEED);st.right+=n;save();refresh();logStars("Earned",n);return Math.floor(st.right/NEED)>was},refresh,ready,
/* take stars back, only from progress towards the next over: an unlocked over is never removed */
lose(n=1){const take=Math.min(n,st.right%NEED);st.right-=take;save();refresh();if(take)logStars("Lost",take);return take}};
refresh();
})();
