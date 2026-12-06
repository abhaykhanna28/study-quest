/* World Tour: capitals and flags by continent. A passport stamp = he has got both right. */
(()=>{
/* [country code, country, capital]. Places with more than one capital, or a recent change, are left out. */
const parse=s=>s.split(";").map(x=>x.split("|"));
const WORLD={
"Asia":parse("IN|India|New Delhi;CN|China|Beijing;JP|Japan|Tokyo;KR|South Korea|Seoul;NP|Nepal|Kathmandu;BT|Bhutan|Thimphu;BD|Bangladesh|Dhaka;PK|Pakistan|Islamabad;MM|Myanmar|Naypyidaw;TH|Thailand|Bangkok;VN|Vietnam|Hanoi;KH|Cambodia|Phnom Penh;LA|Laos|Vientiane;MY|Malaysia|Kuala Lumpur;PH|Philippines|Manila;MN|Mongolia|Ulaanbaatar;UZ|Uzbekistan|Tashkent;KZ|Kazakhstan|Astana;IR|Iran|Tehran;IQ|Iraq|Baghdad;SA|Saudi Arabia|Riyadh;AE|United Arab Emirates|Abu Dhabi;QA|Qatar|Doha;OM|Oman|Muscat;JO|Jordan|Amman;LB|Lebanon|Beirut;TR|Turkey|Ankara;MV|Maldives|Malé"),
"Europe":parse("GB|United Kingdom|London;FR|France|Paris;DE|Germany|Berlin;IT|Italy|Rome;ES|Spain|Madrid;PT|Portugal|Lisbon;IE|Ireland|Dublin;NL|Netherlands|Amsterdam;BE|Belgium|Brussels;CH|Switzerland|Bern;AT|Austria|Vienna;GR|Greece|Athens;SE|Sweden|Stockholm;NO|Norway|Oslo;DK|Denmark|Copenhagen;FI|Finland|Helsinki;IS|Iceland|Reykjavik;PL|Poland|Warsaw;CZ|Czech Republic|Prague;HU|Hungary|Budapest;RO|Romania|Bucharest;BG|Bulgaria|Sofia;HR|Croatia|Zagreb;RS|Serbia|Belgrade;UA|Ukraine|Kyiv;RU|Russia|Moscow"),
"Africa":parse("EG|Egypt|Cairo;MA|Morocco|Rabat;DZ|Algeria|Algiers;TN|Tunisia|Tunis;LY|Libya|Tripoli;SD|Sudan|Khartoum;ET|Ethiopia|Addis Ababa;KE|Kenya|Nairobi;UG|Uganda|Kampala;RW|Rwanda|Kigali;NG|Nigeria|Abuja;GH|Ghana|Accra;SN|Senegal|Dakar;ML|Mali|Bamako;CM|Cameroon|Yaoundé;AO|Angola|Luanda;ZM|Zambia|Lusaka;ZW|Zimbabwe|Harare;BW|Botswana|Gaborone;NA|Namibia|Windhoek;MZ|Mozambique|Maputo;MG|Madagascar|Antananarivo;SO|Somalia|Mogadishu"),
"North America":parse("US|United States|Washington, D.C.;CA|Canada|Ottawa;MX|Mexico|Mexico City;CU|Cuba|Havana;JM|Jamaica|Kingston;HT|Haiti|Port-au-Prince;DO|Dominican Republic|Santo Domingo;GT|Guatemala|Guatemala City;HN|Honduras|Tegucigalpa;SV|El Salvador|San Salvador;NI|Nicaragua|Managua;CR|Costa Rica|San José;PA|Panama|Panama City;BS|Bahamas|Nassau;TT|Trinidad and Tobago|Port of Spain;BZ|Belize|Belmopan;BB|Barbados|Bridgetown"),
"South America":parse("BR|Brazil|Brasília;AR|Argentina|Buenos Aires;CL|Chile|Santiago;PE|Peru|Lima;CO|Colombia|Bogotá;EC|Ecuador|Quito;VE|Venezuela|Caracas;UY|Uruguay|Montevideo;PY|Paraguay|Asunción;GY|Guyana|Georgetown;SR|Suriname|Paramaribo"),
"Oceania":parse("AU|Australia|Canberra;NZ|New Zealand|Wellington;FJ|Fiji|Suva;PG|Papua New Guinea|Port Moresby;WS|Samoa|Apia;TO|Tonga|Nukuʻalofa;VU|Vanuatu|Port Vila;SB|Solomon Islands|Honiara")};
const TRIP=5 /* countries per trip, two questions each */,DAILY=3 /* trips per day; a trip counts once started */,KEY="tour-v1",el=id=>document.getElementById(id);
const flag=code=>[...code].map(c=>String.fromCodePoint(0x1F1E6+c.charCodeAt(0)-65)).join("");
/* st.k[code] = {c: capital known, f: flag known, miss: got it wrong last time} */
let st={k:{}};try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const know=code=>st.k[code]||(st.k[code]={});
const stamped=x=>{const k=st.k[x[0]];return!!(k&&k.c&&k.f)};
const count=name=>WORLD[name].filter(stamped).length;
const today=()=>new Date().toDateString();
const left=()=>Math.max(0,DAILY-(st.day===today()?st.trips||0:0));
const leftText=()=>left()?`Trips left today: ${left()} of ${DAILY}`:"That's all your trips for today. See you tomorrow! 👋";
let place,queue,again,asked,right,trip,since;
const body=()=>el("tbox");
function add(tag,text,box=body()){const n=document.createElement(tag);n.textContent=text;box.append(n);return n}
function row(){const d=add("div","");d.className="opts";d.style.justifyContent="center";return d}
function button(box,text,fn,cls){const b=add("button",text,box);b.className=cls||"";b.onclick=fn;return b}
const centre=n=>(n.style.textAlign="center",n);
function menu(){body().innerHTML="";centre(add("h2","🌍 World Tour"));centre(add("p",`Pick a continent. Each trip visits ${TRIP} countries: get the capital AND flag right to stamp your passport.`));
 centre(add("p",leftText()));
 const d=row();Object.keys(WORLD).forEach(n=>button(d,`${n} · ${count(n)}/${WORLD[n].length} 🛂`,()=>start(n)).disabled=!left());button(row(),"📘 My passport",passport,"primary")}
function passport(){body().innerHTML="";centre(add("h2","📘 My passport"));centre(add("small","Stamps earned on this device only."));
 Object.keys(WORLD).forEach(n=>{add("h2",`${n}: ${count(n)} of ${WORLD[n].length}`);const p=add("p",WORLD[n].filter(stamped).map(x=>`${flag(x[0])} ${x[1]}`).join("  ·  ")||"No stamps yet.")});
 button(row(),"← Back",menu)}
/* missed countries first, then half-stamped ones, then new ones, then revision */
function start(name){if(!left())return menu();if(st.day!==today()){st.day=today();st.trips=0}st.trips++;save();place=name;const rank=x=>{const k=st.k[x[0]]||{};return k.miss?0:stamped(x)?3:k.c||k.f?1:2};
 queue=shuf(WORLD[name]).sort((a,b)=>rank(a)-rank(b)).slice(0,TRIP);/* first lap asks one thing about each country, second lap asks the other, so one answer doesn't give away the next */
 const first=queue.map(x=>({x,about:pick(["c","f"])}));
 queue=[...shuf(first),...shuf(first.map(i=>({x:i.x,about:i.about==="c"?"f":"c"})))];
 again=new Set();asked=0;right=0;trip=Date.now();next()}
function next(){if(!queue.length)return end();
 const item=queue.shift(),{x,about}=item,[code,country,capital]=x,k=know(code);
 const style=about==="c"?(k.c?pick(["capital","country"]):"capital"):pick(["name","flag"]);
 const others=shuf(WORLD[place].filter(y=>y[0]!==code&&!(["NL","LU"].includes(code)&&["NL","LU"].includes(y[0])))).slice(0,3),all=shuf([x,...others]);
 const label={capital:y=>y[2],country:y=>y[1],name:y=>y[1],flag:y=>flag(y[0])}[style];
 body().innerHTML="";centre(add("p",`✈️ ${place} · ${asked+1} of ${asked+1+queue.length}`));
 const q={capital:`What is the capital of ${country}?`,country:`${capital} is the capital of which country?`,name:"Which country has this flag?",flag:`Which is the flag of ${country}?`}[style];
 centre(add("h2",q));if(style==="name")add("div",flag(code)).style.cssText="font-size:110px;text-align:center;line-height:1.2";
 const d=row();since=Date.now();
 all.forEach(y=>{const b=button(d,label(y),()=>answer(item,style,y===x,q,label,d,b));if(style==="flag"){b.style.fontSize="56px";b.setAttribute("aria-label","flag choice")}})}
function answer(item,style,ok,q,label,d,chosen){const{x,about}=item,[code,country,capital]=x,k=know(code),before=stamped(x);
 [...d.children].forEach(b=>{b.disabled=true;if(b.textContent===label(x))b.classList.add("sel");else if(b!==chosen)b.style.opacity=.4});
 asked++;if(ok){right++;k[about]=true;k.miss=false}else{k[about]=false;k.miss=true;if(!again.has(code+about)){again.add(code+about);queue.push(item)}}save();
 logAnswer({attempt:trip,subject:"Geography",topic:"World Tour",round:place,no:asked,skill:about==="c"?"Capitals":"Flags",question:style==="name"?`Which country has this flag? ${flag(code)}`:q,correct:ok,secs:Math.min(600,Math.round((Date.now()-since)/1000))});
 centre(add("p",ok?(!before&&stamped(x)?`Correct! 🛂 ${country} is stamped in your passport!`:"Correct! 🎉"):`Good try. ${about==="c"?`The capital of ${country} is ${capital}.`:`${flag(code)} is the flag of ${country}.`}${queue.includes(item)?" It will come back.":""}`));
 button(row(),queue.length?"Next stop →":"Finish trip →",next,"primary")}
function end(){body().innerHTML="";centre(add("h2","🛬 Trip complete!"));centre(add("p",`${right} of ${asked} right. ${place}: ${count(place)} of ${WORLD[place].length} stamps.`));
 centre(add("p",leftText()));
 const d=row();if(left()){button(d,"Fly again ✈️",()=>start(place),"primary");button(d,"Another continent",menu)}else button(d,"📘 My passport",passport,"primary")}
el("tourBtn").onclick=()=>{show("tour");menu()};
el("tquit").onclick=()=>{subject=null;home()};
window.tour={WORLD,flag};
})();
