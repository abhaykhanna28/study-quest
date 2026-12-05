/* Social Studies > India and Neighbours. Each round draws a fresh mix from its pool. */
(()=>{
const tag=(level,skill,make)=>({level,make:()=>Object.assign(make(),{level,skill})});
const C=(level,skill,q,right,wrong,why)=>tag(level,skill,()=>choice(q,"",shuf([right,...wrong]),right,why));
const T=(level,skill,s,yes,why)=>tag(level,skill,()=>choice(`True or false? ${s}`,"",["True","False"],yes?"True":"False",why));
const M=(level,skill,q,right,wrong,why)=>tag(level,skill,()=>multi(`${q} (tap all that fit)`,"",shuf([...right.map(x=>[x,true]),...wrong.map(x=>[x,false])]),why));
const N=(level,skill,q,n,why)=>tag(level,skill,()=>value(q,"",n,0,why));
const S=(level,skill,q,steps,why)=>tag(level,skill,()=>sequence(q,steps,why));
/* self-marked, so always 1 star */
const E=(skill,q,model)=>tag(1,skill,()=>explain(q,model));

const pools={
neighbours:[
 C(1,"Neighbours","Which mountains stand along India's north?","The Himalayas",["Western Ghats","Aravallis","Eastern Ghats"],"The world's highest range."),
 C(1,"Neighbours","Which island country lies just south of India?","Sri Lanka",["Nepal","Bhutan","Afghanistan"],"Across the sea from Tamil Nadu."),
 C(1,"Neighbours","Kathmandu is the capital of…","Nepal",["Bhutan","Bangladesh","Myanmar"],"Nepal's capital."),
 C(1,"Neighbours","The Great Wall belongs to which neighbour of India?","China",["Nepal","Sri Lanka","Maldives"],"China is to the north and east."),
 C(2,"Neighbours","Thimphu is the capital of…","Bhutan",["Nepal","Myanmar","Maldives"],"Bhutan, the Thunder Dragon land."),
 C(2,"Neighbours","Which delta forest do India and Bangladesh share?","Sundarbans",["Gir","Kaziranga","Thar"],"Famous for tigers and mangroves."),
 M(2,"Neighbours","Which countries share a land border with India?",["Nepal","Bhutan","Bangladesh","Myanmar"],["Sri Lanka","Maldives"],"The other two are islands."),
 C(2,"Neighbours","Which city can you reach from India only by air or sea?","Male",["Kathmandu","Dhaka","Lahore"],"Male is in the island country of Maldives."),
 M(3,"SAARC","Which are members of SAARC?",["India","Maldives","Sri Lanka","Bhutan"],["China","Brazil","Myanmar"],"SAARC has 8 South Asian members."),
 N(3,"SAARC","How many countries are members of SAARC?",8,"Afghanistan, Bangladesh, Bhutan, India, Maldives, Nepal, Pakistan, Sri Lanka."),
 C(3,"Neighbours","Which neighbour is to India's east AND is not a SAARC member?","Myanmar",["Bangladesh","Bhutan","Nepal"],"Myanmar is in Southeast Asia."),
 C(3,"SAARC","SAARC is mainly meant to help South Asian countries…","Cooperate with one another",["Play only cricket","Share one flag","Choose one king"],"The C stands for Cooperation.")],
land:[
 C(1,"Land and products","The Thar Desert is mostly in…","Rajasthan",["Kerala","Assam","Odisha"],"In the north-west."),
 C(1,"Land and products","Which state is famous for tea gardens?","Assam",["Rajasthan","Haryana","Gujarat"],"Rain and slopes suit tea."),
 C(1,"Land and products","Which crop makes the rotis common in Punjab and Haryana?","Wheat",["Coconut","Cashew","Pepper"],"Wheat grows well on these plains."),
 C(1,"Land and products","Sea fishing is a big job in…","Kerala",["Haryana","Madhya Pradesh","Punjab"],"It has a long coast."),
 C(2,"Land and products","Which river is shared by Karnataka and Tamil Nadu?","Kaveri (Cauvery)",["Ganga","Brahmaputra","Narmada"],"It flows east to the Bay of Bengal."),
 C(2,"Land and products","Rourkela, known for its steel plant, is in…","Odisha",["Kerala","Punjab","Goa"],"Odisha is rich in iron ore."),
 C(2,"Land and products","Which state has the longest coastline?","Gujarat",["Kerala","Goa","Odisha"],"Gujarat's coast is very long and wiggly."),
 C(2,"Industries","Large-scale, small-scale and cottage industries are grouped by their…","Size",["Colour","Age of owner","Weather"],"How much money, machines and people they use."),
 C(3,"Land and products","A crop grows well along the coasts of Goa, Kerala and Odisha. It is most likely…","Cashew",["Wheat","Apple","Saffron"],"Cashew likes the coastal plains."),
 C(3,"Industries","Why do steel industries grow near Odisha and Jharkhand?","Iron ore and coal are found nearby",["It snows there","There is a desert","They are far from any minerals"],"Carrying heavy raw material far costs a lot."),
 C(3,"Industries","A family weaves baskets at home with simple tools. This is a…","Cottage industry",["Large-scale industry","Steel industry","Mining industry"],"Small and home-based."),
 M(3,"Land and products","Which states have a sea coast?",["Gujarat","Odisha","Goa","Andhra Pradesh"],["Haryana","Madhya Pradesh"],"The other two are inland.")],
past:[
 C(1,"History","Which game did the British bring to India?","Cricket",["Kabaddi","Chess","Kho-kho"],"Howzat!"),
 C(1,"History","Gandhiji is remembered for fighting for freedom through…","Non-violence",["Wars","Magic","Machines"],"Ahimsa."),
 C(1,"History","India became independent in the year…",  "1947",["1950","1930","1857"],"15 August 1947."),
 C(1,"Culture","Gautama Buddha is the founder of…","Buddhism",["Sikhism","Islam","Christianity"],"Gompas are Buddhist monasteries."),
 C(2,"History","The summer capital of British India was…","Shimla",["Mumbai","Chennai","Hyderabad"],"Cool hills, away from the heat."),
 C(2,"History","Which emperor gave up war after the Kalinga battle?","Ashoka",["Akbar","Aurangzeb","Babur"],"He turned to peace."),
 C(2,"National symbols","The flag used during the freedom struggle had which object in the middle?","A spinning wheel",["A lion","A cricket bat","A star"],"The charkha stood for self-reliance."),
 C(2,"Culture","Which cloth did China first make from the threads of a worm's cocoon?","Silk",["Jute","Cotton","Wool"],"Hence the Silk Route."),
 N(3,"National symbols","How many spokes does the Ashoka Chakra on our flag have?",24,"24 spokes."),
 C(3,"History","For which event can historians give only a rough date?","The start of farming",["India's mission to Mars","The first Republic Day","Gandhiji's birth"],"It happened before written records."),
 S(3,"History","Tap in order of time, oldest first.",["Early humans start farming","Emperor Ashoka rules","The Dandi March","India becomes independent"],"Farming, Ashoka, 1930, 1947."),
 C(3,"History","The capital of British India moved in 1911 from Calcutta to…","Delhi",["Shimla","Bombay","Madras"],"Delhi has been the capital since.")],
civics:[
 C(1,"Government","Who looks after drains and garbage in a big city?","Municipal Corporation",["Police Commissioner","District Judge","Railway Station Master"],"Local civic work."),
 C(1,"Government","At what age can an Indian citizen vote?","18",["12","16","25"],"18 and above."),
 T(1,"Rights","Only grown-ups have the right to life.",false,"Every person has it, from babies upwards."),
 C(1,"Government","In a village, local matters are looked after by the…","Gram Panchayat",["Supreme Court","Municipal Corporation","Army"],"The village council."),
 C(2,"Government","Parties join together because none has a majority. This is a…","Coalition government",["General election","Monarchy","Court"],"Coalition = coming together."),
 C(2,"Government","Which is the best proof of where you live?","An electricity bill",["A grocery bill","A photograph","A cinema ticket"],"It shows your address."),
 C(2,"Government","An NGO is a group that…","Works for people but is not part of the government",["Collects taxes","Makes the laws","Runs the army"],"Non-Government Organisation."),
 M(2,"Rights","Which of these people have the right to life?",["A newborn baby","A 12-year-old","A grandmother"],["A robot","A statue"],"All people, of every age."),
 C(3,"Government","Which would help a poor village most in the long run?","A school",["A television in each house","A box of sweets","A big statue"],"Education keeps helping for years."),
 C(3,"Government","The right of every adult to vote, rich or poor, became possible after India…","Became free and adopted its Constitution",["Played its first cricket match","Built railways","Chose a king"],"Independence gave us self-rule."),
 S(3,"Government","Tap to show how a government is chosen.",["Parties and candidates campaign","People vote","Votes are counted","Winners form the government"],"Campaign, vote, count, form."),
 C(3,"Government","A party wins 200 seats where 272 are needed for a majority. What can it do?","Join with other parties",["Rule alone anyway","Cancel the election","Ask another country to decide"],"A coalition can reach the majority.")]};

/* a new mix each time: [easy, medium, hard] */
const draw=(pool,counts)=>()=>counts.flatMap((n,k)=>shuf(pool.filter(x=>x.level===k+1)).slice(0,n)).map(x=>x.make());
const round=(id,name,sub,counts=[3,3,2])=>({id,name,sub,make:draw(pools[id],counts)});

addTopic({id:"india",subject:"Social Studies",grade:"Class 5",title:"India and Neighbours",rounds:[
 round("neighbours","Our neighbours","Countries, capitals, SAARC"),
 round("land","Land and work","Rivers, crops, industries"),
 round("past","Long ago","History, symbols, culture"),
 round("civics","Who runs what?","Government, voting, rights")]});
})();
