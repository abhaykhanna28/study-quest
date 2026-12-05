/* Science > Solids, Liquids and Gases. Each round draws a fresh mix from its pool. */
(()=>{
const tag=(level,skill,make)=>({level,make:()=>Object.assign(make(),{level,skill})});
const C=(level,skill,q,right,wrong,why,head)=>tag(level,skill,()=>choice(q,head?head():"",shuf([right,...wrong]),right,why));
const T=(level,skill,s,yes,why)=>tag(level,skill,()=>choice(`True or false? ${s}`,"",["True","False"],yes?"True":"False",why));
const M=(level,skill,q,right,wrong,why)=>tag(level,skill,()=>multi(`${q} (tap all that fit)`,"",shuf([...right.map(x=>[x,true]),...wrong.map(x=>[x,false])]),why));
const N=(level,skill,q,n,why,unit)=>tag(level,skill,()=>value(q,"",n,0,why,unit));
const S=(level,skill,q,steps,why)=>tag(level,skill,()=>sequence(q,steps,why));
/* self-marked, so always 1 star */
const E=(skill,q,model)=>tag(1,skill,()=>explain(q,model));

/* molecule pictures */
function dots(state){const p=[];
 if(state==="solid")for(let y=0;y<6;y++)for(let x=0;x<8;x++)p.push([20+x*22,20+y*22]);
 if(state==="liquid")for(let y=0;y<4;y++)for(let x=0;x<7;x++){if(R(0,5)===0)continue;p.push([22+x*26+R(-4,4),68+y*23+R(-4,4)])}
 if(state==="gas")[[30,28],[95,45],[160,24],[55,95],[135,90],[25,135],[105,140],[175,128]].forEach(([x,y])=>p.push([x+R(-8,8),y+R(-8,8)]));
 return `<div style="max-width:240px;margin:10px auto"><svg viewBox="0 0 200 165" role="img" aria-label="molecules in a box"><rect x="3" y="3" width="194" height="159" fill="none" stroke="currentColor" stroke-width="3"/>${p.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#3d7fe0"/>`).join("")}</svg></div>`}
const picture=(level,state,name)=>C(level,"Molecules in each state","These are molecules in a box. Which state of matter is it?",name,["Solid","Liquid","Gas"].filter(x=>x!==name),"Packed tight = solid. Close but loose = liquid. Far apart = gas.",()=>dots(state));

const pools={
basics:[
 C(1,"What is matter","Anything that has weight and takes up space is called…","Matter",["Energy","Volume","Shape"],"Matter has weight and occupies space."),
 C(1,"Volume and weight","The amount of space an object takes up is its…","Volume",["Weight","Shape","Matter"],"Volume = space taken up."),
 C(1,"Molecules and atoms","The tiny particles that matter is made of, such as the particles of water, are called…","Molecules",["Sediments","Crystals","Grains"],"All matter is made of molecules."),
 C(1,"Volume and weight","Which has more volume?","A bus",["A car","A cat","A brick"],"The bus takes up the most space."),
 M(2,"What is matter","Which of these are matter?",["Air","Water","A chair"],["A shadow","A thought"],"Matter must take up space and have weight."),
 C(2,"Molecules and atoms","Molecules are made up of still smaller particles called…","Atoms",["Crystals","Sediments","Drops"],"Atoms join to make molecules."),
 T(2,"Molecules and atoms","All the molecules of one substance are the same.",true,"Every water molecule is like every other water molecule."),
 T(2,"Molecules and atoms","Molecules of water and vinegar are the same.",false,"Different substances have different molecules."),
 N(2,"Molecules and atoms","About how many kinds of atoms are there, as your chapter says?",100,"About 100 kinds, which join in different ways."),
 T(3,"Molecules and atoms","Atoms are made up of molecules.",false,"It's the other way round: molecules are made of atoms."),
 C(3,"Molecules and atoms","About 100 kinds of atoms make millions of substances. Which comparison explains this?","A few letters can make thousands of words",["Every substance has its own new atom","Big objects have bigger atoms","Atoms change colour"],"Atoms join in different ways, like letters in words."),
 C(3,"Volume and weight","A big balloon of air and a small iron ball: which statement must be true?","The balloon has more volume",["The balloon has more weight","The iron ball is not matter","Air has no weight"],"Volume is about space, not heaviness.")],
states:[
 picture(1,"solid","Solid"),picture(1,"gas","Gas"),
 C(1,"Properties of states","Which has a definite shape?","A brick",["Water","Air","Milk"],"Solids keep their shape."),
 C(1,"Properties of states","What are the three states of matter?","Solid, liquid, gas",["Hot, cold, warm","Land, water, air","Atom, molecule, crystal"],"Solid, liquid and gas."),
 C(1,"Properties of states","Water poured from a jug into a bowl takes the shape of…","The bowl",["The jug","A cube","Nothing at all"],"A liquid takes the shape of its container."),
 picture(2,"liquid","Liquid"),
 C(2,"Properties of states","Which has a definite volume but no definite shape?","Liquid",["Solid","Gas","All three"],"Liquids flow, but their volume stays the same."),
 C(2,"Molecules in each state","In which state is the space between molecules the greatest?","Gas",["Solid","Liquid","Same in all"],"Gas molecules are far apart."),
 C(2,"Molecules in each state","In which state is the attraction between molecules the strongest?","Solid",["Liquid","Gas","Same in all"],"Strong attraction holds a solid in shape."),
 C(2,"Crystals","A solid with a regular geometrical shape, like a grain of sugar, is called a…","Crystal",["Molecule","Sediment","Solution"],"Sugar and salt contain crystals."),
 M(3,"Properties of states","Which are true for a gas?",["No definite shape","No definite volume","Fills all the space available"],["Molecules packed tightly","Strong attraction between molecules"],"Gas molecules move freely."),
 C(3,"Molecules in each state","Why can you pump so much air into a cycle tyre?","Gas can be squeezed into less space",["Air has no molecules","The air turns into a liquid","Tyres make air disappear"],"Gas molecules have lots of space between them."),
 C(3,"Properties of states","You pour 200 ml of juice from a tall glass into a wide plate. What stays the same?","Its volume",["Its shape","Its height","The space it covers"],"A liquid has a definite volume.")],
separate:[
 C(1,"Soluble and insoluble","Which of these is soluble in water?","Sugar",["Sand","Tea leaves","Pebbles"],"Soluble means it dissolves."),
 C(1,"Soluble and insoluble","Which of these is insoluble in water?","Sand",["Sugar","Salt","Glucose"],"Sand does not dissolve."),
 C(1,"Separating mixtures","What do you use to separate tea leaves from tea?","A sieve",["A magnet","A fan","A spoon of sugar"],"Water passes through the holes; leaves don't."),
 C(1,"Separating mixtures","Heavy particles settling at the bottom of water is called…","Sedimentation",["Decantation","Filtration","Solution"],"The settled particles are sediments."),
 C(2,"Separating mixtures","Carefully pouring off the clear liquid after the solid has settled is called…","Decantation",["Sedimentation","Filtration","Dissolving"],"Tilt the beaker gently."),
 C(2,"Separating mixtures","Why is filter paper better than a tea sieve for muddy water?","It has much finer holes",["It is bigger","It dissolves the sand","It heats the water"],"Fine sand slips through a tea sieve."),
 M(2,"Soluble and insoluble","Which are soluble in water?",["Sugar","Salt"],["Sand","Tea leaves","Chalk powder"],"Sugar and salt dissolve."),
 S(2,"Separating mixtures","Tap the steps for cleaning sandy water by decantation, in order.",["Mix sand and water","Leave it undisturbed","Sand settles at the bottom","Pour off the clear water"],"Sedimentation first, then decantation."),
 C(3,"Separating mixtures","How can you get back salt that has dissolved in water, using sedimentation, decantation or filtration?","None of these will work",["Sedimentation","Decantation","Filtration"],"Dissolved salt passes through filter paper and never settles."),
 C(3,"Separating mixtures","Light sawdust floats on water. What is the best way to separate it?","Filtration",["Sedimentation","Decantation after it settles","Stirring harder"],"It floats, so it will not settle. Filter it."),
 S(3,"Separating mixtures","Tap the steps for filtration, in order.",["Fold the filter paper into a cone","Put the cone in a funnel","Place a beaker below the funnel","Pour the muddy water in slowly"],"Set everything up before you pour.")],
air:[
 C(1,"Composition of air","Air is…","A mixture of many gases",["A single gas","A liquid","Not matter"],"Air is a mixture."),
 C(1,"Composition of air","Which gas makes up most of the air?","Nitrogen",["Oxygen","Carbon dioxide","Argon"],"A little more than three-fourths is nitrogen."),
 C(1,"Uses of gases","Which gas do we need for breathing?","Oxygen",["Nitrogen","Carbon dioxide","Argon"],"Plants and animals need oxygen."),
 C(1,"Uses of gases","Which gas do plants use to make food?","Carbon dioxide",["Oxygen","Nitrogen","Argon"],"A small amount is enough for plants."),
 N(2,"Composition of air","What percentage of air is oxygen?",21,"About one-fifth of air.","%"),
 N(2,"Composition of air","What percentage of air is nitrogen?",78,"A little more than three-fourths.","%"),
 C(2,"Composition of air","Which is a colourless gas with no smell that forms most of air?","Nitrogen",["Smoke","Water vapour","Carbon dioxide"],"Nitrogen has no colour or smell."),
 T(2,"Composition of air","The two main gases in air are oxygen and carbon dioxide.",false,"The main two are nitrogen and oxygen."),
 C(3,"Composition of air","Roughly what fraction of air is oxygen?","One-fifth",["One-half","Three-fourths","One-hundredth"],"21% is close to 20%, or one-fifth."),
 N(3,"Composition of air","Nitrogen is 78% and oxygen is 21%. What percentage is left for all other gases?",1,"100 − 78 − 21 = 1.","%"),
 N(3,"Composition of air","In 200 litres of air, about how many litres are oxygen?",42,"21 out of every 100, so 42 out of 200.","litres")],
wind:[
 C(1,"Why wind blows","Hot air is … than cold air, so it rises.","Lighter",["Heavier","Wetter","Darker"],"Light hot air moves up."),
 C(1,"Land and sea breezes","During the day at the seaside, the wind blows…","From sea to land",["From land to sea","Straight down","It never blows"],"This is the sea breeze."),
 C(1,"Monsoon winds","Winds that bring the rainy season to India are called…","Monsoon winds",["Land breezes","Sea breezes","Ventilators"],"They carry water vapour."),
 C(2,"Land and sea breezes","The wind that blows from land to sea at night is the…","Land breeze",["Sea breeze","Monsoon wind","Hot wind"],"A breeze is named after where it comes from."),
 C(2,"Land and sea breezes","Which heats up faster during the day?","Land",["Sea","Both the same","Neither"],"Land heats and cools faster than water."),
 M(2,"Monsoon winds","From which waters do monsoon winds rush towards India?",["Arabian Sea","Indian Ocean","Bay of Bengal"],["Red Sea","Atlantic Ocean"],"They pick up water vapour from these."),
 C(2,"Land and sea breezes","Which is true at night in a coastal area?","Air above the sea is warmer than air above land",["Air above the sea is cooler than air above land","Wind blows from sea to land","Both are equally warm"],"Land cools faster than the sea."),
 S(3,"Land and sea breezes","Tap to show how a sea breeze forms, in order.",["The Sun heats the land faster than the sea","Air above the land becomes hot","The hot air rises","Cooler air from the sea rushes in"],"Heat, rise, replace."),
 S(3,"Land and sea breezes","Tap to show how a land breeze forms, in order.",["At night the land cools faster than the sea","Air above the sea stays warmer","The warm air over the sea rises","Cooler air from the land rushes to the sea"],"At night the sea is the warmer one."),
 C(3,"Monsoon winds","Why do winds rush from the seas to India in summer?","Hot air over the land rises and sea air takes its place",["The sea becomes hotter than the land","Clouds pull the wind","Mountains blow the air"],"It works like a very large sea breeze.")],
fresh:[
 C(1,"Ventilation","Where are ventilators placed in a room?","High up on the wall",["Near the floor","Under the bed","In the middle of the floor"],"Warm used air rises."),
 C(1,"Ventilation","What helps warm air from a fireplace leave the house?","A chimney",["A carpet","A sieve","A funnel"],"Hot air rises up the chimney."),
 C(1,"Ventilation","The air we breathe out has more of which gas than the air we breathe in?","Carbon dioxide",["Oxygen","Nitrogen","Argon"],"We breathe out more carbon dioxide."),
 M(2,"Ventilation","Which can remove warm air from a room?",["A ventilator","A high exhaust fan","A chimney"],["A closed window","A table"],"All three let warm air out from high up."),
 C(2,"Ventilation","Used air leaves through the ventilator. How does fresh air get in?","Through doors and windows",["Through the ceiling","It is made inside","It cannot get in"],"Fresh air replaces the air that left."),
 C(2,"Ventilation","Ten people sit in a closed room. What happens to the air?","Less oxygen, more carbon dioxide",["More oxygen, less carbon dioxide","Nothing changes","The nitrogen disappears"],"Breathing changes the air."),
 C(3,"Ventilation","Why is an exhaust fan placed near the top in a cinema hall?","Warm breathed-out air rises to the top",["Cold air collects at the top","It is too noisy below","Fresh air is only at the bottom of the screen"],"Breathed-out air is warmer and lighter."),
 S(3,"Ventilation","Tap to show how a ventilator keeps a room fresh, in order.",["People breathe out warm air","The warm air rises","It escapes through the ventilator","Fresh air comes in through doors and windows"],"Out at the top, in at the sides.")],
why:[
 E("Explaining why","What is matter, and what is it made up of?","Anything that has weight and takes up space is matter. It is made of tiny particles called molecules, which are made of atoms."),
 E("Explaining why","How are the molecules in ice arranged differently from those in water?","In ice (a solid) they are packed very close and hardly move. In water (a liquid) they are less tightly packed and can move around."),
 E("Explaining why","Why do gases have no definite shape or volume?","Gas molecules are far apart with very little attraction, so they move freely and fill all the space."),
 E("Explaining why","Why does wind blow from the sea to the land during the day?","Land heats faster. Hot air over it rises and cooler air from the sea rushes in."),
 E("Explaining why","Why are exhaust fans placed near the ceiling in a cinema hall?","Breathed-out air is warm and light, so it rises. The fan near the top removes it."),
 C(2,"Explaining why","Why does a brick keep its shape?","Its molecules are packed close and strongly attracted",["Its molecules are far apart","It has no molecules","It is heavier than air"],"Strong attraction holds the molecules in place."),
 C(2,"Explaining why","Why can water flow?","Its molecules can move around more freely than in a solid",["Its molecules are packed tightest","It has no volume","It is lighter than air"],"Weaker attraction lets them move."),
 C(3,"Explaining why","A sugar spoon in water: why does the sugar seem to disappear?","It dissolves and spreads through the water",["It turns into water","It stops being matter","It floats away into the air"],"The water still tastes sweet, so the sugar is there."),
 C(3,"Explaining why","A solid floats on water. Why won't sedimentation separate it?","It does not settle at the bottom",["It has no weight","It dissolves","The beaker is too small"],"Sedimentation needs the solid to sink.")]};

/* a new mix each time: [easy, medium, hard] */
const draw=(pool,counts)=>()=>counts.flatMap((n,k)=>shuf(pool.filter(x=>x.level===k+1)).slice(0,n)).map(x=>x.make());
const round=(id,name,sub,counts=[3,3,2])=>({id,name,sub,make:draw(pools[id],counts)});

addTopic({id:"matter",subject:"Science",grade:"Class 5",title:"Solids, Liquids and Gases",rounds:[
 round("basics","What is matter?","Volume, weight, molecules, atoms"),
 round("states","Solid, liquid or gas?","With molecule pictures"),
 round("separate","Separating mixtures","Settle, pour, filter"),
 round("air","What's in air?","The gases around us"),
 round("wind","Winds and breezes","Sea, land and monsoon"),
 round("fresh","Keeping air fresh","Ventilators and chimneys",[3,3,2]),
 round("why","Think like a scientist","Explain it, then prove it",[2,2,2])]});
})();
