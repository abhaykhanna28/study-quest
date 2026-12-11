/* Asset > Social Studies. Practice in the style of the school ASSET SST paper. All questions are original. */
(()=>{
const P=(level,skill,q,right,wrong,why,head="")=>({level,make:()=>Object.assign(choice(q,head,shuf([right,...wrong]),right,why),{level,skill})});
const note=t=>`<p style="text-align:left;background:#f7f9ff;border:2px solid #c9d4f2;border-radius:14px;padding:10px 14px;line-height:1.5">${t}</p>`;

const pools={
history:[
 P(1,"Early humans","Which came LAST in the story of human history?","People settled and grew crops",["People hunted animals","People gathered fruits and roots","People used fire to cook"],"Farming started after long ages of hunting and gathering."),
 P(1,"Early humans","Early humans who moved from place to place looking for food are called…","hunter-gatherers",["farmers","traders","kings"],"They hunted animals and gathered plants."),
 P(1,"Indus Valley","Which of these did people of the Indus Valley make?","Clay toys and seals",["Mobile phones","Paper money","Cars"],"Archaeologists found toys, seals and beads."),
 P(1,"Indus Valley","How do we know about life in the Indus Valley cities?","From objects and ruins that archaeologists dug up",["From newspapers of that time","From their TV shows","From photographs"],"They left no film or newspapers; the evidence is in the ground."),
 P(1,"Sources","Which is a PRIMARY source about the past?","A letter written by a person who lived then",["A modern storybook about that time","A cartoon made today","A school quiz"],"Primary sources come from the time itself."),
 P(2,"Indus Valley","Many Indus seals show animals such as bulls. Why can historians say animals mattered to these people?","The animals were carved again and again on seals and toys",["Because animals are strong","Because seals are small","Because bulls are black"],"Repeated images show importance."),
 P(2,"Sources","Which BEST helps us learn what ancient Rome was like?","Coins, buildings and letters from that time",["A film made last year","A toy shop","A weather report"],"These are primary sources."),
 P(2,"Dates","An event is dated ‘about 10,000 years ago’. Why is the date not exact?","There were no written records for it",["Nobody cared about dates","Time moves faster in the past","The sun moved"],"Dates of very old events are estimated."),
 P(2,"Communication","Which is the oldest way of sending a message?","A messenger carrying it",["A text message","An email","A video call"],"Messages were once carried by people or birds."),
 P(2,"Early humans","The invention of farming changed how people lived. Which was a result?","People built villages and stayed in one place",["People stopped eating","People moved faster","People learnt to fly"],"Crops need tending, so people settled."),
 P(3,"1857","Which leader fought bravely against the British in 1857?","Rani Lakshmibai",["Mahatma Gandhi","Sardar Patel","Dr. Ambedkar"],"Gandhi, Patel and Ambedkar came later."),
 P(3,"1857","Tatya Tope was a famous…","leader in the revolt of 1857",["poet of the Mughals","founder of the Indus cities","ruler of Rome"],"He fought alongside Rani Lakshmibai."),
 P(3,"Dates","Which is the correct order, oldest first?","Hunting and gathering → farming → cities → printing press",["Cities → hunting → farming → printing","Printing → farming → cities → hunting","Farming → hunting → printing → cities"],"Each stage built on the one before."),
 P(3,"Trade","Merchants carried spices from India to far lands. What does this show?","India traded with distant countries long ago",["India had no markets","Spices were not valued","Nobody travelled"],"Spices were valuable goods in trade.")],
govt:[
 P(1,"Constitution","What is the Constitution of India?","The set of rules by which the country is run",["A history book","A map of India","A list of festivals"],"It sets out how the government works and what rights people have."),
 P(1,"Constitution","On which day do we celebrate the Republic Day of India?","26 January",["15 August","2 October","14 November"],"The Constitution came into force on 26 January 1950."),
 P(1,"Constitution","Who was the first Prime Minister of India?","Jawaharlal Nehru",["Mahatma Gandhi","Sardar Patel","Rajendra Prasad"],"Rajendra Prasad was the first President."),
 P(1,"Rights","Which is a right of every child?","Going to school",["Driving a car","Voting","Joining the army"],"Education is a right."),
 P(1,"Government","Who runs the government of a STATE?","The Chief Minister",["The Prime Minister","The President","The Mayor"],"The Chief Minister heads the state government."),
 P(2,"Constitution","The Preamble of the Constitution is…","its opening statement of aims and values",["its last page","a list of laws","a map"],"It begins ‘We, the people of India…’."),
 P(2,"States and UTs","How is a Union Territory different from a State?","The central government has more direct control over it",["It is bigger","It has no people","It has no capital"],"UTs are administered mainly by the Centre."),
 P(2,"States","In 1956 many Indian states were redrawn mainly on the basis of…","language",["rivers","height","colour"],"People who spoke the same language wanted one state."),
 P(2,"Rights","A shop refuses to let a child enter because of their religion. Which is this?","Unfair treatment, against the Constitution",["A fair rule","A school rule","A holiday"],"The Constitution forbids unfair treatment."),
 P(2,"Government","A decision about a whole region, like a new dam across several districts, is usually taken by…","the state or central government",["A single family","A school","A neighbour"],"Big decisions for large areas are taken by governments."),
 P(3,"Government","Which job belongs to the local government (panchayat or municipality)?","Looking after village or city roads and water supply",["Printing money","Defending the border","Making national laws"],"Local bodies handle local needs."),
 P(3,"Constitution","Why do countries have a written Constitution?","So everyone knows the rules and rights, and rulers cannot just make up their own",["To decorate the library","To teach farming","To set festival dates"],"Written rules protect people."),
 P(3,"Community","A community helper is someone who…","does a job that helps many people",["only helps their relatives","only works at night","only works for money"],"Doctors, postmen and teachers serve everyone.")],
geo:[
 P(1,"India","Which is the capital of India?","New Delhi",["Mumbai","Kolkata","Chennai"],"Delhi has been the capital since 1911."),
 P(1,"India","The ‘summer capital’ of Himachal Pradesh in British times, a cool hill town, is…","Shimla",["Chennai","Jaipur","Surat"],"The British moved there in the hot months."),
 P(1,"Rivers","The Narmada flows into which sea?","Arabian Sea",["Bay of Bengal","Indian Ocean","Red Sea"],"It flows west."),
 P(1,"Rivers","A river’s watershed is…","the area from which water drains into the river",["a type of bridge","a dam","a boat"],"All rain in that area flows into the river."),
 P(1,"Resources","Jharkhand is well known for…","coal and minerals",["tea","coconut","cranes"],"The Damodar valley has coalfields."),
 P(2,"Weather","Which part of India gets very heavy rain?","The North-East",["Thar desert","Ladakh","Rann of Kutch"],"Cherrapunji and Mawsynram are in the North-East."),
 P(2,"Weather","If the winds that bring rain fail for a few years, what may happen?","A drought",["A flood","A snowfall","An earthquake"],"No rain means dry land and no crops."),
 P(2,"Homes","Which house would stay COOL in a hot place?","A house with thick earthen walls",["A thin metal-roofed hut","A glass box","A tent of black plastic"],"Mud walls keep heat out."),
 P(2,"Wildlife","Kaziranga in Assam is famous for…","the one-horned rhinoceros",["camels","penguins","polar bears"],"It lives in wet grasslands."),
 P(2,"Food","Which festival is celebrated in Kerala with a big feast?","Onam",["Baisakhi","Bihu","Pongal"],"Onam has a feast on banana leaf."),
 P(3,"Trade","Sandalwood grows mostly in which part of India?","South India (Karnataka and Tamil Nadu)",["Rajasthan","Punjab","Kashmir"],"It likes warm, dry climates."),
 P(3,"Trade","Why were spices like cinnamon and pepper so valuable long ago?","They grew only in a few places far from buyers",["They were cheap","They could be found everywhere","They were poisonous"],"Rare and far-travelled goods cost a lot."),
 P(3,"Maps","On a map, a place that has no label near it and is shown in green most likely is a…","forest or vegetation area",["sea","desert","glacier"],"Colour keys show land types."),
 P(3,"Cities","Ahmedabad was once called the ‘Manchester of India’ because it…","had many textile mills",["had many rivers","had many mountains","had many forts"],"Manchester in England was famous for cotton mills.")],
civics:[
 P(1,"Traffic","What should you do at a zebra crossing?","Wait for vehicles to stop, then cross",["Run across","Cross without looking","Stand in the middle"],"Look, wait, then cross."),
 P(1,"Traffic","Why is public transport good for the environment?","Fewer vehicles, less pollution",["More noise","More cars","More fuel burnt"],"One bus can replace many cars."),
 P(1,"Money","Black money means…","money earned or held without paying tax",["money kept in a black bag","money printed in black ink","old coins"],"It is illegal money not shown to the government."),
 P(1,"Community","Who keeps our streets clean?","Sanitation workers",["Singers","Pilots","Bankers"],"They deserve our thanks."),
 P(2,"Zoos","Why can some animals live ONLY in a zoo today?","Their natural homes have been destroyed or they would not be safe in the wild",["They like cages","They cannot eat","They are not animals"],"Some endangered animals are protected in zoos."),
 P(2,"Community","Which poster message promotes public safety?","Wear a helmet when you ride a two-wheeler",["Buy more sweets","Come to the fair","Sell your old toys"],"Safety messages keep people safe."),
 P(2,"Environment","Which action is MOST eco-friendly?","Using cloth bags instead of plastic bags",["Burning leaves","Wasting water","Leaving taps open"],"Cloth bags can be reused again and again."),
 P(2,"Cartoons","A cartoon shows a man hiding bags of money from the tax officer. The message is…","hiding money to avoid tax is wrong",["taxes are fun","money should be buried","tax officers are rich"],"Cartoons use pictures to show a message."),
 P(3,"Community","A town needs a new public library. Who is MOST likely to decide and pay for it?","The local government",["A single shopkeeper","A tourist","A school bus driver"],"Public buildings come from public funds."),
 P(3,"Environment","Why are green grasslands like Dudhwa important?","They give homes to many wild animals",["They make rain stop","They are used for airports","They are factories"],"Habitats are home to wildlife."),
 P(3,"Posters","A poster says ‘Save water: fix leaky taps’. Its aim is to…","persuade people to act",["entertain people","sell water","show a map"],"Posters often try to change what people do."),
 P(3,"Communication","Which is a record of communication from the past?","A letter or telegram",["A song on a speaker","A movie ticket","A bicycle"],"Old messages tell us about people and events.")]};

const draw=(pool,counts)=>()=>counts.flatMap((n,k)=>shuf(pool.filter(x=>x.level===k+1)).slice(0,n)).map(x=>x.make());
const round=(id,name,sub,counts=[3,3,2])=>({id,name,sub,make:draw(pools[id],counts)});
addTopic({id:"asset-sst",subject:"Asset",grade:"Class 5",title:"Social Studies",rounds:[
 round("history","Long ago","Early humans, Indus Valley, sources"),
 round("govt","Government and Constitution","Rules, rights, states"),
 round("geo","India and its places","Rivers, weather, resources"),
 round("civics","Community and environment","Helpers, traffic, posters, cartoons")]});
})();
