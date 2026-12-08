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
/* India: history and leaders */
["Who built Fatehpur Sikri?","Akbar","Humayun","Jahangir"],
["Who founded the Mughal Empire in India?","Babur","Akbar","Humayun"],
["Who founded the Maurya Empire?","Chandragupta Maurya","Ashoka","Bindusara"],
["Who wrote the Arthashastra?","Chanakya (Kautilya)","Kalidasa","Valmiki"],
["Which Chinese traveller visited India during the Gupta period?","Fa-Hien","Marco Polo","Ibn Battuta"],
["Which battle of 1757 began British rule in Bengal?","Battle of Plassey","Battle of Panipat","Battle of Buxar"],
["Which city was the capital of British India until 1911?","Calcutta","Bombay","Madras"],
["The Quit India Movement began in which year?","1942","1930","1919"],
["Who led the Salt March (Dandi March) in 1930?","Mahatma Gandhi","Jawaharlal Nehru","Sardar Patel"],
["Who was the first Governor-General of independent India?","Lord Mountbatten","C Rajagopalachari","Lord Curzon"],
["Who was the first woman Prime Minister of India?","Indira Gandhi","Sarojini Naidu","Sucheta Kripalani"],
["Who gave the slogan 'Jai Jawan Jai Kisan'?","Lal Bahadur Shastri","Indira Gandhi","Jawaharlal Nehru"],
["Who is known as the 'Iron Man of India'?","Sardar Vallabhbhai Patel","Subhas Chandra Bose","Lala Lajpat Rai"],
["Who wrote the book 'The Discovery of India'?","Jawaharlal Nehru","Mahatma Gandhi","Rabindranath Tagore"],
["Who composed the national song 'Vande Mataram'?","Bankim Chandra Chatterjee","Rabindranath Tagore","Muhammad Iqbal"],
["Who chaired the Drafting Committee of the Indian Constitution?","Dr B R Ambedkar","Jawaharlal Nehru","Dr Rajendra Prasad"],
["In which year did India become a republic?","1950","1947","1952"],
["Which civilisation built Mohenjo-daro?","Indus Valley","Egyptian","Mesopotamian"],
["Who wrote the Panchatantra?","Vishnu Sharma","Kalidasa","Chanakya"],
["Who wrote the Ramayana?","Valmiki","Vyasa","Tulsidas"],
["Who is traditionally said to have written the Mahabharata?","Vyasa","Valmiki","Kalidasa"],
["Which mathematician wrote the first clear rules for using zero?","Brahmagupta","Aryabhata","Bhaskara"],
/* India: geography */
["Which is the longest river of peninsular India?","Godavari","Krishna","Kaveri"],
["Which Indian state has the longest coastline?","Gujarat","Tamil Nadu","Maharashtra"],
["Which is the largest state of India by area?","Rajasthan","Madhya Pradesh","Maharashtra"],
["Which is the smallest state of India by area?","Goa","Sikkim","Tripura"],
["Which is the highest peak lying fully in India?","Kangchenjunga","Nanda Devi","K2"],
["The Tropic of Cancer passes through which of these states?","Chhattisgarh","Kerala","Punjab"],
["Which strait separates India from Sri Lanka?","Palk Strait","Strait of Malacca","Bering Strait"],
["Which is India's largest coastal lagoon?","Chilika Lake","Pulicat Lake","Vembanad Lake"],
["Which river is called the 'Sorrow of Bihar'?","Kosi","Ganga","Son"],
["The Ganga starts from which glacier?","Gangotri","Siachen","Zemu"],
["Where is the Sun Temple of Konark?","Odisha","Tamil Nadu","Karnataka"],
["The Ajanta caves are in which state?","Maharashtra","Madhya Pradesh","Odisha"],
["Hampi, a World Heritage Site, is in which state?","Karnataka","Andhra Pradesh","Tamil Nadu"],
["Where is the Meenakshi Temple?","Madurai","Thanjavur","Rameswaram"],
["What is the capital of Arunachal Pradesh?","Itanagar","Kohima","Imphal"],
["What is the capital of Odisha?","Bhubaneswar","Cuttack","Puri"],
["What is the capital of Kerala?","Thiruvananthapuram","Kochi","Kozhikode"],
["What is the capital of Assam?","Dispur","Guwahati","Shillong"],
["Which dance form comes from Kerala?","Kathakali","Bharatanatyam","Kuchipudi"],
["Which dance form comes from Tamil Nadu?","Bharatanatyam","Odissi","Kathak"],
["How many states does India have?","28","29","25"],
["Which is the national aquatic animal of India?","Ganges river dolphin","Whale shark","Mugger crocodile"],
["Which is India's national tree?","Banyan","Peepal","Neem"],
/* India: space and science people */
["Which was India's first satellite, launched in 1975?","Aryabhata","Bhaskara","INSAT-1A"],
["From where does ISRO launch its big rockets?","Sriharikota","Bengaluru","Chennai"],
["Which Indian mission reached Mars orbit in 2014?","Mangalyaan","Chandrayaan-1","Aditya-L1"],
["Chandrayaan-3 landed near which part of the Moon?","South pole","North pole","Equator"],
["Who is known as the Father of the Indian space programme?","Vikram Sarabhai","Homi Bhabha","Satish Dhawan"],
["Who is called the 'Missile Man of India'?","Dr APJ Abdul Kalam","Vikram Sarabhai","Homi Bhabha"],
["Who was the first Indian to go into space?","Rakesh Sharma","Kalpana Chawla","Sunita Williams"],
["Who was the first Indian to win a Nobel Prize?","Rabindranath Tagore","C V Raman","Mother Teresa"],
["C V Raman won the Nobel Prize in which subject?","Physics","Chemistry","Medicine"],
/* World geography */
["Which is the deepest ocean trench?","Mariana Trench","Java Trench","Puerto Rico Trench"],
["Which is the largest island in the world?","Greenland","Borneo","Madagascar"],
["Which river carries the most water in the world?","Amazon","Congo","Nile"],
["Which is the longest mountain range on land?","Andes","Rockies","Himalayas"],
["Which mountains separate Europe from Asia?","Ural Mountains","Alps","Andes"],
["Which is the driest non-polar desert?","Atacama","Sahara","Thar"],
["Which desert covers parts of Mongolia and northern China?","Gobi","Kalahari","Atacama"],
["Which strait links the Mediterranean Sea to the Atlantic Ocean?","Strait of Gibraltar","Bosporus","Strait of Hormuz"],
["Which canal joins the Mediterranean Sea to the Red Sea?","Suez Canal","Panama Canal","Kiel Canal"],
["Through which city does the Prime Meridian (0° longitude) pass?","Greenwich","Paris","Cairo"],
["Which is the largest country in Africa by area?","Algeria","DR Congo","Sudan"],
["What is the capital of Canada?","Ottawa","Toronto","Vancouver"],
["What is the capital of Brazil?","Brasília","Rio de Janeiro","São Paulo"],
["What is the capital of Turkey?","Ankara","Istanbul","Izmir"],
["What is the capital of Switzerland?","Bern","Zurich","Geneva"],
["What is the capital of New Zealand?","Wellington","Auckland","Christchurch"],
["What is the capital of Kenya?","Nairobi","Mombasa","Kampala"],
["What is the capital of Nigeria?","Abuja","Lagos","Accra"],
["What is the currency of South Africa?","Rand","Peso","Rupee"],
["What is the currency of Switzerland?","Franc","Euro","Krone"],
["Which is the smallest country in the world?","Vatican City","Monaco","Maldives"],
["Machu Picchu, one of the New Seven Wonders, is in which country?","Peru","Mexico","Jordan"],
["In which city is the Colosseum?","Rome","Athens","Milan"],
/* Space and science */
["Which planet has the Great Red Spot?","Jupiter","Saturn","Neptune"],
["Which is the hottest planet in the Solar System?","Venus","Mercury","Mars"],
["Which planet spins on its side?","Uranus","Neptune","Saturn"],
["Which is the largest moon in the Solar System?","Ganymede","Titan","Our Moon"],
["Which is the nearest star to Earth after the Sun?","Proxima Centauri","Sirius","Betelgeuse"],
["About how long does sunlight take to reach Earth?","8 minutes","8 seconds","8 hours"],
["Which scale measures earthquake magnitude?","Richter scale","Beaufort scale","Celsius scale"],
["What do we call the study of earthquakes?","Seismology","Meteorology","Geology"],
["Which is the hardest natural substance?","Diamond","Quartz","Iron"],
["Which metal is liquid at room temperature?","Mercury","Sodium","Lead"],
["What is the chemical symbol of gold?","Au","Ag","Gd"],
["What is the chemical symbol of sodium?","Na","So","Sd"],
["What is the SI unit of force?","Newton","Joule","Watt"],
["Which vitamin does our skin make in sunlight?","Vitamin D","Vitamin C","Vitamin A"],
["How many bones does an adult human body have?","206","212","300"],
["Which is the longest bone in the human body?","Femur","Tibia","Humerus"],
["Which is the largest organ of the human body?","Skin","Liver","Lungs"],
["Which blood cells fight infection?","White blood cells","Red blood cells","Platelets"],
["Who discovered penicillin?","Alexander Fleming","Louis Pasteur","Edward Jenner"],
["Who gave the Laws of Motion and the law of gravity?","Isaac Newton","Galileo Galilei","Albert Einstein"],
["Who developed the theory of relativity?","Albert Einstein","Isaac Newton","Stephen Hawking"],
["Who created the World Wide Web?","Tim Berners-Lee","Bill Gates","Steve Jobs"],
["Who is known for inventing the telephone?","Alexander Graham Bell","Thomas Edison","Isaac Newton"],
/* Animals */
["How many hearts does an octopus have?","3","2","8"],
["Which is the fastest bird (in a dive)?","Peregrine falcon","Golden eagle","Ostrich"],
["Which is the largest living bird?","Ostrich","Emu","Albatross"],
["Which is the largest animal that has ever lived?","Blue whale","African elephant","Giraffe"],
/* Sports */
["Who captained India to the 1983 Cricket World Cup win?","Kapil Dev","Sunil Gavaskar","Ravi Shastri"],
["Where were the first modern Olympic Games held in 1896?","Athens","Paris","London"],
["Which country won the first FIFA World Cup in 1930?","Uruguay","Brazil","Argentina"],
["How many Olympic gold medals has India won in hockey?","8","6","10"],
["Who won India's first individual Olympic gold medal?","Abhinav Bindra","Neeraj Chopra","PV Sindhu"],
["Who was the first Indian woman to win an Olympic medal?","Karnam Malleswari","PT Usha","Mary Kom"],
/* Arts and the world */
["Who painted the Mona Lisa?","Leonardo da Vinci","Michelangelo","Raphael"],
["Who reached the Americas in 1492?","Christopher Columbus","Vasco da Gama","Ferdinand Magellan"],
["Who found the sea route from Europe to India in 1498?","Vasco da Gama","Christopher Columbus","Ferdinand Magellan"],
["Which language has the most native speakers in the world?","Mandarin Chinese","English","Hindi"],
["What does ISRO stand for?","Indian Space Research Organisation","International Space Rocket Organisation","Indian Satellite Research Office"]];

const KEY="fun-v1",el=id=>document.getElementById(id);
let st={};try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
/* no repeats until a whole list has been shown */
function draw(name,list){if(!st[name]||!st[name].length)st[name]=shuf(list.map((x,i)=>i));const x=list[st[name].pop()];try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}return x||list[0]}
/* GK: remember every question already shown (by its text, so editing the list never confuses it) and never show one twice, on any device, until the whole bank has been used */
const hs=t=>{let h=5381;for(const c of t)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
function drawGK(list){let seen=st.gkSeen||(st.gkSeen=[]);let left=list.filter(q=>!seen.includes(hs(q[0])));if(!left.length){seen=st.gkSeen=[];left=list}
 const q=left[R(0,left.length-1)];seen.push(hs(q[0]));try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}return q}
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
 const[q,right,...wrong]=drawGK(GK);add("h2","🧠 Quick GK (just for fun)");add("p",q);const opts=row_();
 shuf([right,...wrong]).forEach(o=>button(opts,o,"",()=>{[...opts.children].forEach(b=>{b.disabled=true;if(b.textContent===right)b.classList.add("sel")});add("p",o===right?"Correct! 🎉":`Good try! It's ${right}.`);carryOn()}))}
window.fun={reset(){hide();next_()},/* call between two questions; true if it took over the screen */
 maybe(done){if(--wait>0)return false;next_();show(done);return true}};
})();
