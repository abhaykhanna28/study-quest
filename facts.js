/* Fun breaks between study questions: a fact, or a quick GK question. No stars, nothing logged. */
(()=>{
/* stable facts only, so they don't go out of date */
const FACTS=[
"🐙 An octopus has three hearts, and its blood is blue.",
"🪐 Saturn is so light for its size that its density is less than water.",
"🌕 Footprints left on the Moon can last for millions of years.",
"☀️ Sunlight takes about 8 minutes to reach Earth.",
"🌍 More than 1,000 Earths could fit inside Jupiter.",
"🔥 Venus is the hottest planet, even though Mercury is closer to the Sun.",
"🐢 A day on Venus is longer than a year on Venus.",
"🤫 Sound cannot travel through empty space.",
"⚡ A lightning bolt can be about five times hotter than the surface of the Sun.",
"🦋 Butterflies taste with their feet.",
"🦒 A giraffe has seven neck bones, the same number as you.",
"🦈 Sharks were swimming in the oceans before there were any trees.",
"🟫 Wombats make cube-shaped poo. Yes, really.",
"🐘 Elephants cannot jump.",
"🐦 Hummingbirds can fly backwards.",
"🐨 Koalas have fingerprints that look very like human ones.",
"🐅 A tiger's skin is striped too, not just its fur.",
"🐻‍❄️ Under its white-looking fur, a polar bear has black skin.",
"👁️ An ostrich's eye is bigger than its brain.",
"🦥 Some sloths can hold their breath longer than dolphins can.",
"🦩 A group of flamingos is called a flamboyance.",
"🦦 Sea otters sometimes hold paws while sleeping so they don't drift apart.",
"🐆 A cheetah cannot roar, but it can purr.",
"🐦‍⬛ Crows can remember human faces. Be nice to them.",
"🐳 A blue whale's heart can weigh more than 150 kg.",
"🦴 Babies have more bones than adults. Many join together as you grow.",
"🍌 To a scientist, a banana is a berry but a strawberry is not.",
"🍯 Sealed honey can stay good for an extremely long time.",
"🧊 Ice floats because water takes up more space when it freezes.",
"🗼 The Eiffel Tower can grow several centimetres taller on a hot day.",
"♟️ Chess began in India, as a game called chaturanga.",
"🎲 Snakes and Ladders comes from India.",
"0️⃣ The Indian mathematician Brahmagupta wrote rules for using zero about 1,400 years ago.",
"🌧️ Mawsynram in Meghalaya is one of the wettest places on Earth.",
"🚀 In 2023, India's Chandrayaan-3 became the first mission to land near the Moon's south pole.",
"🐄 Cow dung and crop waste can be turned into biogas that can run vehicles."];
/* [question, right, wrong, wrong] */
const GK=[
["What is the capital of Japan?","Tokyo","Beijing","Seoul"],
["Which is the largest ocean?","Pacific","Atlantic","Indian"],
["Which is the highest mountain above sea level?","Mount Everest","K2","Kangchenjunga"],
["What is India's national bird?","Peacock","Parrot","Eagle"],
["What is India's national animal?","Tiger","Lion","Elephant"],
["Who was India's first Prime Minister?","Jawaharlal Nehru","Mahatma Gandhi","Sardar Patel"],
["Who was India's first President?","Dr Rajendra Prasad","Dr S Radhakrishnan","Dr APJ Abdul Kalam"],
["Who wrote India's national anthem?","Rabindranath Tagore","Bankim Chandra Chatterjee","Sarojini Naidu"],
["Which is called the Red Planet?","Mars","Venus","Jupiter"],
["Which is the largest country by area?","Russia","China","Canada"],
["What is the capital of Australia?","Canberra","Sydney","Melbourne"],
["Who was the first person to walk on the Moon?","Neil Armstrong","Yuri Gagarin","Buzz Aldrin"],
["Who was the first Indian to go into space?","Rakesh Sharma","Kalpana Chawla","Sunita Williams"],
["Which is the largest hot desert?","Sahara","Thar","Gobi"],
["Which is the fastest land animal?","Cheetah","Lion","Horse"],
["Which city is called the Pink City?","Jaipur","Jodhpur","Udaipur"],
["What is the money of Japan called?","Yen","Yuan","Won"],
["Which country gave the Statue of Liberty to the USA?","France","England","Italy"],
["In which country are the Pyramids of Giza?","Egypt","Mexico","Iraq"],
["Where is the Great Barrier Reef?","Australia","Brazil","South Africa"],
["Who built the Taj Mahal?","Shah Jahan","Akbar","Aurangzeb"],
["Who is known for inventing the telephone?","Alexander Graham Bell","Thomas Edison","Isaac Newton"],
["Which is the southernmost continent?","Antarctica","Africa","South America"],
["How many rings are on the Olympic flag?","5","4","7"],
["Who won India's first individual Olympic gold medal?","Abhinav Bindra","Neeraj Chopra","PV Sindhu"],
["Neeraj Chopra is famous for which sport?","Javelin throw","Shot put","Archery"],
["The Ganga starts from which glacier?","Gangotri","Siachen","Zemu"],
["Which is the smallest country in the world?","Vatican City","Monaco","Maldives"]];

const KEY="fun-v1",el=id=>document.getElementById(id);
let st={};try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
/* no repeats until a whole list has been shown */
function draw(name,list){if(!st[name]||!st[name].length)st[name]=shuf(list.map((x,i)=>i));const x=list[st[name].pop()];try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}return x||list[0]}
let wait=0,turn=Math.random()<.5;
const next_=()=>wait=R(2,4);
function hide(){el("fun").hidden=true;el("qcard").hidden=false}
function button(box,text,cls,fn){const b=document.createElement("button");b.textContent=text;b.className=cls;b.onclick=fn;box.append(b);return b}
function show(done){const box=el("fun");box.innerHTML="";box.hidden=false;el("qcard").hidden=true;scrollTo(0,0);
 const add=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;n.style.textAlign="center";box.append(n);return n};
 const row_=()=>{const d=document.createElement("div");d.className="opts";d.style.justifyContent="center";box.append(d);return d};
 const carryOn=()=>button(row_(),"Back to the questions →","primary",()=>{hide();done()});
 turn=!turn;
 if(turn){add("h2","🤯 Did you know?");add("p",draw("facts",FACTS));carryOn();return}
 const[q,right,...wrong]=draw("gk",GK);add("h2","🧠 Quick GK (just for fun)");add("p",q);const opts=row_();
 shuf([right,...wrong]).forEach(o=>button(opts,o,"",()=>{[...opts.children].forEach(b=>{b.disabled=true;if(b.textContent===right)b.classList.add("sel")});add("p",o===right?"Correct! 🎉":`Good try! It's ${right}.`);carryOn()}))}
window.fun={reset(){hide();next_()},/* call between two questions; true if it took over the screen */
 maybe(done){if(--wait>0)return false;next_();show(done);return true}};
})();
