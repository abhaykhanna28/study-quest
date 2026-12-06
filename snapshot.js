/* Sends this device's cricket totals and passport stamps to the sheet, so parents can see them on their own phone.
   Sent when they change, and once a day. */
(()=>{
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const parse=k=>{try{return JSON.parse(get(k))||{}}catch(e){return{}}};
let device=+get("device-id");if(!device){device=Date.now()*1000+Math.floor(Math.random()*1000);set("device-id",device)}
function send(){const c=parse("cricket-v1"),t=parse("tour-v1"),s=c.stats||{},r=c.rec||{won:0,played:0},sent=parse("snap-sent"),day=new Date().toDateString();
 const post=(key,value,subject,topic,round)=>{if(sent[key]===day+value)return;sent[key]=day+value;
  logAnswer({attempt:String(device),subject,topic,round,no:c.right||0,skill:"",question:value,correct:true,secs:0})};
 const totals=[r.played,r.won,r.played-r.won-(s.tied||0),s.tied,s.sixes,s.fours,s.wkts,s.hats,s.high].map(n=>n||0);
 if(totals.some(n=>n))post("cricket",totals.join(" "),"Cricket","Stats","");
 Object.entries(window.tour?tour.WORLD:{}).forEach(([name,list])=>{const have=list.map(x=>x[0]).filter(code=>{const k=(t.k||{})[code];return k&&k.c&&k.f}).join(" ");
  if(have||sent[name])post(name,have,"Stamps","Passport",name)});
 set("snap-sent",JSON.stringify(sent))}
send();setInterval(send,5000);
})();
