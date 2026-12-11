/* Asset > Science. Practice in the style of the school ASSET Science paper: everyday reasoning, fair tests, reading data and pictures-in-words.
   All questions are original. A new mix each time: [easy, medium, hard]. */
(()=>{
const P=(level,skill,q,right,wrong,why,head="")=>({level,make:()=>Object.assign(choice(q,head,shuf([right,...wrong]),right,why),{level,skill})});
const tbl=(head,rows)=>`<table style="margin:.4em auto 1em;border-collapse:collapse"><tr>${head.map(h=>`<th style="border:2px solid #c9d4f2;padding:6px 12px;background:#f0f4ff">${h}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td style="border:2px solid #c9d4f2;padding:6px 12px;text-align:center">${c}</td>`).join("")}</tr>`).join("")}</table>`;
const note=t=>`<p style="text-align:left;background:#f7f9ff;border:2px solid #c9d4f2;border-radius:14px;padding:10px 14px;line-height:1.5">${t}</p>`;

const pools={
fair:[
 P(1,"Fair tests","Mira wants to know if plants grow taller in sunlight than in shade. Which two plants should she compare?","Two bean plants, one in sunlight and one in shade, given the same water",["A rose in sunlight and a bean plant in shade","Two plants in sunlight, one watered more","A tall plant and a short plant kept together"],"Change only ONE thing (sun or shade). Keep everything else the same."),
 P(1,"Fair tests","In a fair test, how many things should you change at a time?","One",["Two","Three","As many as you like"],"Change one thing, keep the rest the same, and you know what caused the result."),
 P(1,"Fair tests","You want to know which paper towel soaks up the most water. Which thing must be the SAME for every towel?","The amount of water poured",["The brand of the towel","The thickness of the towel","The price of the towel"],"If the water changes too, you cannot tell what made the difference."),
 P(1,"Fair tests","Which question can be answered by doing an experiment?","Does salt dissolve faster in warm water than in cold water?",["Which season is the prettiest?","Is blue nicer than green?","Which fruit tastes best?"],"Experiments can measure things; opinions cannot be measured."),
 P(1,"Fair tests","Sia wants to know whether sugar dissolves faster in hot or cold water. What should she change?","The temperature of the water",["The amount of sugar","The size of the glass","The spoon she uses"],"Temperature is the thing being tested."),
 P(2,"Fair tests","Four lunchboxes were tested for keeping ice. Each held an ice cube of the same size. Water after 1 hour: P 120 mL, Q 40 mL, R 90 mL, S 65 mL. Which lunchbox is best for keeping ice?","Q",["P","R","S"],"The least water means the least ice melted."),
 P(2,"Fair tests","Ria tests which ball bounces the highest. She drops a tennis ball from 1 m and a rubber ball from 2 m. What is wrong with her test?","The balls were dropped from different heights",["She used two balls","She used a metre ruler","The balls were dropped on the floor"],"Height should be the same for both."),
 P(2,"Fair tests","Dev put three seeds in a dark cupboard and three on a sunny window. All got the same water. What is he testing?","Whether light affects how seeds sprout",["Whether water helps seeds","Which seed is the biggest","How hot the cupboard is"],"Only light is different."),
 P(2,"Conclusions","After 10 days, Plant A (in sunlight) was 14 cm tall and Plant B (in shade) was 9 cm. Which conclusion is BEST?","Plant A grew taller than Plant B in these conditions",["All plants grow best in shade","Sunlight is bad for plants","Plant B was given more water"],"Stick to what the results show."),
 P(2,"Conclusions","Which result would you trust MOST?","One that was repeated several times and gave the same answer",["One that was tried once","One that your friend told you","One you hoped for"],"Repeating makes a result more reliable."),
 P(3,"Honesty in science","Gurpreet’s experiment gave a different result from the textbook. What is the BEST thing to do?","Report what she saw and check her steps for mistakes",["Change her result to match the book","Copy a friend’s result","Keep changing the steps until she gets the book’s result"],"Scientists report what they actually find, and then look for the reason."),
 P(3,"Fair tests","Aman rolls a toy car down a ramp onto sand, carpet and tile to see which surface slows it most. What must stay the SAME?","The car and the height of the ramp",["The surface","The distance the car travels","The result"],"Everything except the surface must be kept the same."),
 P(3,"Fair tests","Ila waters plant X with 50 mL a day and plant Y with 100 mL a day. Same pot, soil and sunlight. What is she testing?","Whether the amount of water affects plant growth",["Whether sunlight helps growth","Which pot is better","Whether soil matters"],"Only the amount of water is different."),
 P(3,"Conclusions","Four students did the same ‘shadows’ experiment. Whose approach is BEST when their result did not match the book?","The student who wrote down exactly what happened",["The student who changed her numbers","The student who copied a friend’s numbers","The student who kept repeating until it matched"],"Honest records matter more than getting the ‘right’ answer.")],
everyday:[
 P(1,"Materials","Which material is BEST for making a raincoat?","Plastic sheet",["Cotton cloth","Paper","Wool"],"Water cannot pass through plastic."),
 P(1,"Materials","Which of these will stretch and then go back to its shape when released?","Elastic band",["Chalk","Paper strip","Thread"],"Elastic things spring back."),
 P(1,"Materials","Why are the handles of cooking pans often made of plastic or wood?","They do not get hot easily",["They are shiny","They are very heavy","They are cheaper than metal"],"They are poor conductors of heat."),
 P(1,"Materials","Which of these is a natural material?","Cotton",["Nylon","Plastic","Polyester"],"Cotton comes from a plant."),
 P(1,"Materials","Which material is a good conductor of heat?","Steel",["Wood","Plastic","Rubber"],"Metals pass heat easily."),
 P(2,"Everyday reasoning","At railway stations, a tap gives water only while a button is pressed. What is the advantage over a normal tap?","It prevents water from being wasted",["It gives colder water","It gives a stronger flow","It keeps water cleaner"],"A normal tap can be left running by mistake."),
 P(2,"Everyday reasoning","Why are bicycle handles covered with rubber?","Rubber gives a good grip",["Rubber is shiny","Rubber conducts electricity","Rubber makes the bicycle faster"],"Hands do not slip on rubber."),
 P(2,"Everyday reasoning","Which clothes keep you coolest on a hot sunny day?","Light-coloured cotton clothes",["Dark woollen clothes","Dark nylon clothes","Thick leather clothes"],"Light colours reflect heat; cotton lets the skin breathe."),
 P(2,"Everyday reasoning","Meera left a banana, a steel spoon, a plastic cup and a glass marble in a drawer for a month. Which changed the most?","The banana",["The steel spoon","The plastic cup","The glass marble"],"Food rots; the others hardly change."),
 P(2,"Everyday reasoning","A dog harness is better than a collar for a dog that pulls. Why?","The pull is spread over the chest, not pressed on the neck",["It makes the dog run faster","It keeps the dog cooler","It helps the dog jump higher"],"A collar can press on the throat."),
 P(3,"Everyday reasoning","A house of playing cards stands, but a house of paper sheets falls down. Why?","Cards are stiffer and keep their shape",["Cards are lighter","Cards are smoother","Cards are more colourful"],"Soft paper bends and folds."),
 P(3,"Everyday reasoning","Notes of money have slightly raised marks. Why?","Blind people can feel them with their fingers",["They make the notes shiny","They stop notes from tearing","They make notes heavier"],"Touch helps those who cannot see."),
 P(3,"Everyday reasoning","Why does a mug with a lid keep tea warm for longer?","Less heat escapes into the air",["The lid makes more heat","The lid makes the tea thicker","Tea cools faster with a lid"],"The lid slows heat loss."),
 P(3,"Everyday reasoning","Electric wires are made of copper and covered in plastic. Why?","Copper carries electricity; plastic keeps us safe from it",["Copper is soft; plastic is hard","Plastic carries electricity","Copper stops electricity"],"Conductor inside, insulator outside.")],
living:[
 P(1,"Animals","A bird swoops down on a lake and grabs a fish. Which beak does it most likely have?","A long, sharp, pointed beak",["A short, thick beak for cracking seeds","A hooked beak for tearing meat","A flat, wide beak for scooping mud"],"Pointed beaks spear or grab fish."),
 P(1,"Animals","“I can swim but cannot fly. I lay eggs.” Who am I?","A penguin",["A duck","A hen","A dolphin"],"A duck flies, a hen does not swim, a dolphin does not lay eggs."),
 P(1,"Plants","Which part of a plant takes in water from the soil?","Roots",["Leaves","Flowers","Fruits"],"Roots drink."),
 P(1,"Plants","Which plant gives us fibre for making cloth?","Cotton",["Wheat","Groundnut","Rice"],"Cotton fibre is spun into thread."),
 P(1,"Animals","Which animal does NOT lay eggs?","Cow",["Hen","Crocodile","Frog"],"A cow gives birth to calves."),
 P(1,"Animals","How many legs does an ant have?","6",["4","8","10"],"All insects have six legs."),
 P(2,"Reading signs","At a lake, Sia saw three kinds of prints: webbed prints with three toes (X), tiny three-toed prints (Y) and hoof prints (Z). X and Y are from birds. How many TYPES of birds visited?","Two",["One","Three","Four"],"X and Y are different birds; Z is a hoofed animal."),
 P(2,"Animals","A deer cannot tell orange from green. Which animal in a grassy forest would be hardest for it to spot?","A tiger",["A zebra","An eagle high in the sky","An elephant"],"An orange tiger blends into green for such an eye."),
 P(2,"Classification","All ants belong to one group. Which feature puts ALL ants (queen, workers, soldiers, males) in the same group?","The number of legs",["Their size","Whether they have wings","The job they do in the nest"],"Size, wings and jobs differ; six legs is common to all."),
 P(2,"Animals","A tailorbird sews leaves together to make a nest. Which leaf is BEST?","A large, wide, soft leaf",["A thin, needle-like leaf","A small, thorny leaf","A stiff palm leaf with many sharp points"],"It must be big, bendable and easy to stitch."),
 P(2,"Animals","A butterfly feeds through a long thin tube. Its food MUST be…","liquid",["solid","dry","hard"],"Only liquids can be sucked up a thin tube."),
 P(2,"Animals","Which of these animals will collect the MOST sound with its ears?","A hare with very long, wide ears",["A mouse with tiny round ears","A hamster with small ears","A seal with no outer ears"],"Larger outer ears gather more sound."),
 P(3,"Adaptation","A cactus has a thick, fleshy stem and thorns. Why?","The stem stores water and the thorns cut water loss and protect it",["The stem stores sunlight and thorns catch rain","It helps it float in water","It attracts insects"],"A desert plant must save water."),
 P(3,"Adaptation","A plant kept in a dark cupboard becomes pale and tall. Why?","It lacks the sunlight it needs to make food and green colour",["It has too much water","It is too warm","It has too many leaves"],"Plants need light to make food."),
 P(3,"Adaptation","Penguins huddle together in the cold. Why?","To share their body heat",["To play games","To find food","To lay eggs"],"A huddle keeps everyone warm."),
 P(3,"Adaptation","A tree has thorns all over its bark. They most likely help it…","stay safe from animals that might eat or climb it",["catch rain","make food","look bigger to birds"],"Thorns are protection.")],
sky:[
 P(1,"Light","Which of these gives out its own light?","The Sun",["The Moon","The Earth","A mirror"],"The Moon only reflects sunlight."),
 P(1,"Sound","Sound CANNOT travel through…","empty space (a vacuum)",["air","water","steel"],"Sound needs something to travel through."),
 P(1,"Light","Why do we see lightning before we hear thunder?","Light travels faster than sound",["Thunder happens first","Lightning is louder","Sound is brighter"],"Light is much faster."),
 P(1,"Space","The Sun looks about as big as the Moon in the sky, though it is much bigger. Why?","The Sun is much farther away",["The Moon is hotter","The Sun is behind the Moon","The Sun is smaller at night"],"Far things look small."),
 P(1,"Light","When is your shadow the LONGEST?","Early in the morning or in the evening",["At noon","At midday","When the sky is cloudy"],"A low Sun makes long shadows."),
 P(2,"Light","In the evening the Sun is in the west. In which direction will a person’s shadow fall?","Towards the east",["Towards the west","Straight up","Towards the Sun"],"The shadow falls opposite the light."),
 P(2,"Light","A torch is held close to a ball in front of a wall. When the torch is moved closer to the ball, the shadow becomes…","bigger",["smaller","the same","brighter than the torch"],"A closer light makes a bigger shadow."),
 P(2,"Sound","Which material would block the most sound?","Thick foam",["Thin paper","Glass","A metal tray"],"Soft, thick materials absorb sound."),
 P(2,"Sound","A drum gives a louder sound when…","it is hit harder",["it is hit softly","it is covered with a cloth","it is held tightly"],"A bigger vibration gives a louder sound."),
 P(2,"Sound","You cup your hand behind your ear to hear better. This works because it…","collects more sound",["makes sound faster","makes sound quieter","blocks the wind only"],"A bigger ‘ear’ catches more sound."),
 P(3,"Space","Four friends spoke about stars. Who is correct?","“Some stars are much bigger than our Sun.”",["“All stars are the same size.”","“The Moon is bigger than every star.”","“Stars look small because they are near.”"],"Stars look tiny because they are very far."),
 P(3,"Light","A torch is moved from 1 m to 2 m from a wall. The spot of light becomes…","larger and dimmer",["smaller and brighter","the same","larger and brighter"],"The light spreads out more."),
 P(3,"Light","At 12 noon, a vertical pole’s shadow is usually…","at its shortest",["at its longest","not there","the same as at 8 a.m."],"The Sun is highest at noon."),
 P(3,"Space","The Moon seems to change shape over a month. This is because…","we see different amounts of its sunlit half",["the Earth’s shadow covers it","it is melting","it makes its own light"],"The Moon’s phases come from our viewing angle.")],
matter:[
 P(1,"Mixtures","Oil floats on water. This means oil is…","lighter than water",["heavier than water","hotter than water","the same as water"],"Lighter liquids float."),
 P(1,"Mixtures","Which can be separated from water by filtering?","Sand",["Salt","Sugar","Ink"],"Sand does not dissolve."),
 P(1,"Mixtures","Which of these dissolves in water?","Salt",["Sand","Pebbles","Chalk pieces"],"Salt disappears into water."),
 P(1,"States","Which change can be reversed?","Melting ice to water",["Burning paper","Cooking an egg","Rusting iron"],"Water can freeze again."),
 P(1,"States","Water turns into vapour by…","evaporation",["freezing","melting","filtering"],"Heat turns water into vapour."),
 P(2,"Mixtures","Identical marbles are put into four identical beakers; water is filled to the same level in each. Beaker A has 1 marble, B has 2, C has 3 and D has 4. Which beaker has the MOST water?","A",["B","C","D"],"More marbles take up more space, leaving less room for water."),
 P(2,"Materials","Four paper strips are coloured with wax crayon, ink pen, watercolour and coloured chalk. Which is LEAST likely to soak up water sprinkled on it?","The strip coloured with wax crayon",["The strip coloured with ink pen","The strip coloured with watercolour","The strip coloured with chalk"],"Wax repels water."),
 P(2,"Mixtures","A spoon of sugar disappears in a cup of tea. Where did the sugar go?","It dissolved and is still in the tea",["It vanished","It turned into water","It fell out of the cup"],"Dissolved things are still there."),
 P(2,"Mixtures","A mug holds sand at the bottom, water above it, and oil on top. More water is added slowly. How will it look?","Sand at the bottom, a thicker water layer, oil still on top",["Oil at the bottom","Sand floating on water","All three mixed together"],"Oil stays on top, sand stays at the bottom."),
 P(2,"Mixtures","Two glasses, one big and one small, are filled with water. Ten drops of ink are stirred into each. Which looks darker?","The small glass",["The big glass","Both the same","Neither"],"The same ink spreads in less water."),
 P(3,"Heat","An ice cube is put in a metal cup and another in a plastic cup, both on a warm table. Which melts faster?","The one in the metal cup",["The one in the plastic cup","Both at the same speed","Neither melts"],"Metal conducts heat quickly."),
 P(3,"Mixtures","How can you get salt back from salt water?","Let the water evaporate",["Filter it","Freeze it","Stir it"],"The salt stays behind."),
 P(3,"States","A closed bottle full of water cracks in the freezer. Why?","Water takes up more space when it freezes",["Ice is heavier","Water shrinks","The bottle melts"],"Ice expands."),
 P(3,"Heat","Why does a wet cloth dry faster in bright sunlight?","Heat makes water evaporate faster",["Sunlight soaks up water","The cloth gets heavier","The cloth shrinks"],"More heat, faster evaporation.")],
data:[
 P(1,"Reading data","Rainfall (mm): Mon 5, Tue 0, Wed 12, Thu 8. On which day was the rainfall highest?","Wednesday",["Monday","Tuesday","Thursday"],"12 mm is the biggest number."),
 P(1,"Directions","Neha walks north along a road. The library is on the east side of the road and the park on the west side. Which is on her LEFT?","The park",["The library","Both","Neither"],"Facing north, left is west."),
 P(1,"Directions","Aman faces east. In which direction is his right hand pointing?","South",["North","West","East"],"Facing east, right is south."),
 P(1,"Reading data","A plant is 5 cm tall on day 1 and 8 cm on day 4. How much did it grow?","3 cm",["13 cm","5 cm","8 cm"],"8 − 5 = 3."),
 P(2,"Reading data","Water cooled like this: 90 °C at 0 min, 70 °C at 5 min, 58 °C at 10 min, 49 °C at 15 min. What is the most likely temperature at 20 min?","A little below 49 °C, about 42 °C",["90 °C","0 °C","60 °C"],"It keeps cooling, but more slowly."),
 P(2,"Estimating","A man is 2 m tall. A giraffe stands about two and a half times as tall as he does. How tall is the giraffe?","5 m",["3 m","10 m","15 m"],"2 × 2½ = 5."),
 P(2,"Paths","Three children walk from school to the ice-cream cart, only going left or up. Ravi: 5 left, 5 up. Brian: 3 left, 2 up, 2 left, 3 up. Salim: 1 up, 5 left, 4 up. Which is true?","All three paths are equally long",["Ravi’s is the longest","Brian’s is the longest","Salim’s is the longest"],"All are 10 blocks."),
 P(2,"Classification","Plants that give cooking oil: sunflower, mustard and ___ .","groundnut",["potato","chilli","sugarcane"],"Groundnut gives oil."),
 P(2,"Everyday reasoning","What should go at the BOTTOM of a shopping bag?","Heavy, hard things like potatoes",["Soft tomatoes","Spinach leaves","Eggs"],"Soft things get crushed under heavy ones."),
 P(3,"Reading data","Which is a fair conclusion? ‘In 10 tries, a paper plane flew 4 m, 5 m, 4 m, 6 m and 5 m.’","Its flight was usually about 4 to 6 m",["It always flew exactly 5 m","It flew over 10 m","It never flew 4 m"],"Look at the whole set of results."),
 P(3,"Directions","Tara faces the Sun in the evening. In which direction does she face?","West",["East","North","South"],"The Sun sets in the west."),
 P(3,"Estimating","Which is the BEST estimate for the height of a regular door?","2 m",["20 cm","20 m","200 m"],"A door is a little taller than a tall adult."),
 P(3,"Reading data","A bar graph shows the time five children took to run 100 m: 18 s, 15 s, 21 s, 16 s and 19 s. Who ran the fastest?","The child with 15 s",["The child with 21 s","The child with 18 s","The child with 19 s"],"Less time means faster.")]};

/* a new mix each time: [easy, medium, hard] */
const draw=(pool,counts)=>()=>counts.flatMap((n,k)=>shuf(pool.filter(x=>x.level===k+1)).slice(0,n)).map(x=>x.make());
const round=(id,name,sub,counts=[3,3,2])=>({id,name,sub,make:draw(pools[id],counts)});

addTopic({id:"asset-science",subject:"Asset",grade:"Class 5",title:"Science",rounds:[
 round("fair","Fair tests","Plan and judge experiments"),
 round("everyday","Everyday science","Materials and why things work"),
 round("living","Living things","Plants, animals, adaptations"),
 round("sky","Light, sound and space","Shadows, sound, the Sun and Moon"),
 round("matter","Matter and mixtures","Dissolving, floating, melting"),
 round("data","Read and estimate","Data, directions, paths")]});
})();
