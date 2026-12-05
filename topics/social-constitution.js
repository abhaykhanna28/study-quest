/* Social Studies > Our Constitution. Each round draws a fresh mix from its pool. */
(()=>{
const tag=(level,skill,make)=>({level,make:()=>Object.assign(make(),{level,skill})});
const C=(level,skill,q,right,wrong,why)=>tag(level,skill,()=>choice(q,"",shuf([right,...wrong]),right,why));
const T=(level,skill,s,yes,why)=>tag(level,skill,()=>choice(`True or false? ${s}`,"",["True","False"],yes?"True":"False",why));
const M=(level,skill,q,right,wrong,why)=>tag(level,skill,()=>multi(`${q} (tap all that fit)`,"",shuf([...right.map(x=>[x,true]),...wrong.map(x=>[x,false])]),why));
const N=(level,skill,q,n,why)=>tag(level,skill,()=>value(q,"",n,0,why));
const S=(level,skill,q,steps,why)=>tag(level,skill,()=>sequence(q,steps,why));
/* self-marked, so always 1 star */
const E=(skill,q,model)=>tag(1,skill,()=>explain(q,model));

const q1=E("What is a constitution","What is a constitution?","A constitution is the supreme law of a country. It lays down the principles that guide the nation, how it is governed, and the rights and duties of its citizens."),
q2=E("Ideals of the Preamble","Briefly explain the ideals given in the Preamble of the Indian Constitution.","JUSTICE: everyone is treated fairly (social, economic and political). LIBERTY: freedom of thought, expression, belief, faith and worship. EQUALITY: equal status and equal opportunity for all. FRATERNITY: a feeling of brotherhood that protects each person's dignity and keeps the nation united.");
const own=[
 E("Values in daily life","Choose one value: Justice, Liberty, Equality or Fraternity. Explain it in your own words and give one example of how you can practise it at school or at home.","Example: Equality means everyone gets the same respect and chance. At school I can let every classmate have a turn to play."),
 E("Values in daily life","If every Indian could follow just ONE of the four values, which would you choose, and why? Give your answer a title.","There is no single right answer. Name the value, give a title, say why it matters, and give an example."),
 E("What is a constitution","Why does a country need a constitution?","So that everyone, including the government, follows the same basic rules, and citizens' rights are protected.")];
const pools={
what:[
 C(1,"What is a constitution","The supreme law of our country is the…","Constitution",["National Anthem","Newspaper","School diary"],"The Constitution is above all other laws."),
 C(1,"Making of the Constitution","Constitution Day is celebrated every year on…","26 November",["26 January","15 August","2 October"],"The Constitution was adopted on 26 November 1949."),
 C(1,"Making of the Constitution","The Constitution came into effect on…","26 January 1950",["26 November 1949","15 August 1947","2 October 1950"],"We celebrate that day as Republic Day."),
 C(1,"What is a constitution","The introduction to the Constitution is called the…","Preamble",["Pledge","Anthem","Index"],"The Preamble gives the vision and ideals."),
 C(2,"Making of the Constitution","The Constitution was adopted on…","26 November 1949",["26 January 1950","15 August 1947","26 November 1950"],"Adopted in 1949, in effect from 1950."),
 C(2,"Making of the Constitution","Who headed the committee that drafted the Constitution?","Dr B. R. Ambedkar",["Mahatma Gandhi","Sardar Patel","Subhas Chandra Bose"],"Dr Ambedkar chaired the Drafting Committee."),
 M(2,"What is a constitution","What does a constitution lay down?",["Rights of citizens","Duties of citizens","How the country is governed"],["Cricket rules","Your school timetable"],"It guides the whole nation."),
 N(2,"Making of the Constitution","In which year did the Constitution come into effect?",1950,"26 January 1950."),
 C(3,"Making of the Constitution","The group of people who made our Constitution was called the…","Constituent Assembly",["Municipal Corporation","Supreme Court","Gram Panchayat"],"The Preamble names it at the end."),
 C(3,"What is a constitution","A new law goes against the Constitution. What should happen?","The law cannot stand",["The Constitution is ignored","Both are followed","Only children must follow it"],"The Constitution is the supreme law, and courts can strike the other law down."),
 S(3,"Making of the Constitution","Tap in order of time, earliest first.",["India becomes independent","The Constitution is adopted","The Constitution comes into effect"],"1947, then 1949, then 1950."),
 C(3,"Making of the Constitution","Who was the President of the Constituent Assembly?","Dr Rajendra Prasad",["Dr B. R. Ambedkar","Jawaharlal Nehru","Mahatma Gandhi"],"He later became India's first President.")],
words:[
 C(1,"Words of the Preamble","The Preamble begins with the words…","We, the people of India",["We, the government of India","I, the citizen of India","Long live India"],"Power comes from the people."),
 C(1,"Words of the Preamble","In a DEMOCRATIC country, who chooses the government?","The people, by voting",["A king","The army","Another country"],"Demo means people."),
 C(1,"Words of the Preamble","A SECULAR country…","Treats all religions equally",["Has one official religion","Bans all religions","Has no festivals"],"Everyone may follow their own faith."),
 C(2,"Words of the Preamble","SOVEREIGN means India…","Takes its own decisions, free from outside rule",["Has a king","Is the biggest country","Has many languages"],"No other country can order India around."),
 C(2,"Words of the Preamble","In a REPUBLIC, the head of the country is…","Elected, not born into the job",["A king's son","Chosen by another country","The oldest citizen"],"Our President is elected."),
 C(2,"Words of the Preamble","SOCIALIST means the country tries to…","Reduce the gap between rich and poor",["Make everyone use social media","Hold more parties","Let only the rich vote"],"Wealth and chances should be shared more fairly."),
 T(2,"Words of the Preamble","India has an official national religion.",false,"India is secular."),
 C(3,"Words of the Preamble","Which word of the Preamble means no king or queen rules as head of the country?","Republic",["Secular","Sovereign","Socialist"],"A republic's head is elected."),
 C(3,"Words of the Preamble","Another country tries to tell India which laws to make. India says no, because it is…","Sovereign",["Secular","Socialist","A republic"],"Sovereign = we decide for ourselves."),
 S(3,"Words of the Preamble","Tap the words in the order the Preamble uses them.",["Sovereign","Socialist","Secular","Democratic","Republic"],"Sovereign Socialist Secular Democratic Republic."),
 S(3,"Words of the Preamble","Tap the four values in the order the Preamble lists them.",["Justice","Liberty","Equality","Fraternity"],"J, L, E, F.")],
ideals:[
 C(1,"Ideals of the Preamble","Which value means fairness?","Justice",["Liberty","Equality","Fraternity"],"Justice = fair treatment."),
 C(1,"Ideals of the Preamble","Which value means freedom?","Liberty",["Justice","Equality","Fraternity"],"Liberty = freedom."),
 C(1,"Ideals of the Preamble","Which value means brotherhood?","Fraternity",["Justice","Liberty","Equality"],"Fraternity = we belong to one family."),
 C(1,"Ideals of the Preamble","Which value means everyone gets the same status and chances?","Equality",["Justice","Liberty","Fraternity"],"No one is higher or lower."),
 M(2,"Ideals of the Preamble","The Preamble promises which kinds of JUSTICE?",["Social","Economic","Political"],["Musical","Magical"],"Justice: social, economic and political."),
 M(2,"Ideals of the Preamble","LIBERTY in the Preamble is freedom of…",["Thought","Expression","Belief","Faith and worship"],["Breaking rules","Hurting others"],"Freedom does not mean harming people."),
 C(2,"Ideals of the Preamble","EQUALITY in the Preamble is equality of…","Status and opportunity",["Height and weight","Money and houses","Marks and prizes"],"Same standing, same chances."),
 C(2,"Ideals of the Preamble","FRATERNITY assures the dignity of the individual and the…","Unity and integrity of the Nation",["Wealth of the government","Size of the army","Number of states"],"It keeps us together."),
 T(3,"Ideals of the Preamble","Liberty means you can do anything you like, even if it hurts others.",false,"Freedom comes with responsibility."),
 T(3,"Ideals of the Preamble","Equality of opportunity means everyone should get a fair chance to try.",true,"The chance is equal; results may differ."),
 C(3,"Ideals of the Preamble","A ramp is built so a child in a wheelchair can reach class like everyone else. This best supports…","Equality of opportunity",["Liberty of worship","Sovereignty","A republic"],"Sometimes extra help makes the chance equal."),
 C(3,"Ideals of the Preamble","People from different states help each other during a flood. Which value is this?","Fraternity",["Liberty","Political justice","Sovereignty"],"Brotherhood across differences.")],
daily:[
 C(1,"Values in daily life","You invite a new classmate to join your game. You are practising…","Fraternity",["Liberty","Sovereignty","A republic"],"Friendship and belonging."),
 C(1,"Values in daily life","You are allowed to share your opinion in class. This is…","Liberty",["Justice","Fraternity","Secularism"],"Freedom of expression."),
 C(1,"Values in daily life","Boys and girls both get a chance to captain the team. This is…","Equality",["Liberty","Sovereignty","Fraternity"],"Same chance for all."),
 C(2,"Values in daily life","A teacher hears both sides before deciding who was wrong. This is…","Justice",["Liberty","Fraternity","Sovereignty"],"Fair decisions need both sides."),
 C(2,"Values in daily life","Your neighbour celebrates a different festival and you respect it. This shows the idea of a … country.","Secular",["Sovereign","Socialist","Republic"],"All faiths are respected."),
 C(2,"Values in daily life","Which is the fairest way to choose a class monitor in a democracy?","A vote by the class",["The tallest child","The loudest child","Whoever brings sweets"],"Everyone gets a say."),
 M(2,"Values in daily life","Which actions show Fraternity?",["Sharing your notes with an absent friend","Helping someone who fell down"],["Mocking someone's accent","Leaving a classmate out"],"Fraternity is caring for one another."),
 C(3,"Values in daily life","One child always takes the swing first because he is stronger. Which values are being ignored most?","Justice and equality",["Sovereignty and republic","Liberty of worship only","None of them"],"Everyone deserves a fair turn."),
 C(3,"Values in daily life","You disagree with a friend. Which response respects liberty AND fraternity?","Listen, then politely say what you think",["Stop him from speaking","Make fun of his idea","Never talk to him again"],"Free to speak, kind while doing it."),
 C(3,"Values in daily life","A shopkeeper pays two workers differently for the same work only because of their religion. This is against…","Justice and equality",["Sovereignty","The summer holidays","The right to vote only"],"Same work should not be treated differently for such a reason.")],
write:[
 C(2,"What is a constitution","Which best describes a constitution?","The supreme law that guides a country",["A list of holidays","A history story book","A map of India"],"Start your answer with: supreme law."),
 C(2,"Ideals of the Preamble","Which list has the four ideals of the Preamble?","Justice, Liberty, Equality, Fraternity",["Justice, Library, Energy, Family","Peace, Power, Plenty, Play","Liberty, Unity, Money, Votes"],"JLEF."),
 C(2,"Words of the Preamble","The Preamble describes India as a Sovereign Socialist Secular … Republic.","Democratic",["Royal","Military","Religious"],"Democratic = people vote."),
 C(3,"Ideals of the Preamble","Which sentence explains Fraternity best?","A feeling of brotherhood that keeps people and the nation united",["Freedom to do anything","Everyone must earn the same marks","The courts are closed"],"Use the words brotherhood and unity."),
 C(3,"Ideals of the Preamble","Which sentence explains Justice best?","Everyone is treated fairly in social, economic and political life",["Only leaders are protected","Everyone must think the same","Rich people vote twice"],"Name all three kinds."),
 C(3,"What is a constitution","Who must follow the Constitution?","Both citizens and the government",["Only citizens","Only the government","Only adults who vote"],"No one is above it.")]};

/* a new mix each time: [easy, medium, hard] */
const draw=(pool,counts)=>()=>counts.flatMap((n,k)=>shuf(pool.filter(x=>x.level===k+1)).slice(0,n)).map(x=>x.make());
const round=(id,name,sub,counts=[3,3,2])=>({id,name,sub,make:draw(pools[id],counts)});

const written=()=>[q1,q2,pick(own),...shuf(pools.write.filter(x=>x.level===2)).slice(0,2),...shuf(pools.write.filter(x=>x.level===3)).slice(0,2)].map(x=>x.make());
addTopic({id:"constitution",subject:"Social Studies",grade:"Class 5",title:"Our Constitution",rounds:[
 round("what","What is a constitution?","Supreme law, key dates, people"),
 round("words","Preamble word power","Sovereign, secular, republic…"),
 round("ideals","The four ideals","Justice, liberty, equality, fraternity"),
 round("daily","Values in real life","At school and at home"),
 {id:"write",name:"Write your answers",sub:"The two homework questions and more",make:written}]});
})();
