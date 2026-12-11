/* Asset > English. Practice in the style of the school ASSET English paper: passages with questions, cloze, vocabulary, grammar, sorting.
   All passages and questions are original. Passage rounds show one passage per play, and rotate through the passages so none repeats until all have been used. */
(()=>{
const SEEN="asset-v1";
const seen=()=>{try{return JSON.parse(localStorage.getItem(SEEN))||{}}catch(e){return{}}};
function next(round,list){const s=seen();let left=list.filter(p=>!(s[round]||[]).includes(p.id));if(!left.length){left=list;s[round]=[]}
 const p=pick(left);(s[round]=s[round]||[]).push(p.id);try{localStorage.setItem(SEEN,JSON.stringify(s))}catch(e){}return p}

/* ---- passage boxes ---- */
const box=(title,html)=>`<div style="text-align:left;background:#f7f9ff;border:2px solid #c9d4f2;border-radius:14px;padding:12px 14px;margin:0 0 14px;line-height:1.55"><b style="font-size:1.1em">${title}</b>${html}</div>`;
const paras=a=>a.map(x=>`<p style="margin:.5em 0">${x}</p>`).join("");
const poem=lines=>"<div style=\"margin:.5em 0\">"+lines.map((l,i)=>`<div><small style="color:#7a859e;display:inline-block;width:1.8em">${i+1}</small>${l}</div>`).join("")+"</div>";
const blank=n=>`<u>&nbsp;&nbsp;(${n})&nbsp;&nbsp;&nbsp;</u>`;

/* [level, skill, question, right, [wrong...], why]   or fixed order: [level, skill, question, right, null, why, [options in order]] */
const mk=(d,head)=>{const[level,skill,q,right,wrong,why,fixed]=d;return Object.assign(choice(q,head,fixed||shuf([right,...wrong]),right,why),{level,skill})};
const passageRound=(id,name,sub,list)=>({id,name,sub,make:()=>{const p=next(id,list);return p.qs.map(d=>mk(d,p.head))}});

/* ================= stories ================= */
const stories=[
{id:"kite",head:box("The Red Kite",paras([
 "Rohan’s red kite had flown away. A strong gust had snapped the string, and the kite twirled over the rooftops like a tired bird looking for a branch.",
 "“Forget it,” said his cousin Tara. “We can buy another one tomorrow.”",
 "But Rohan was already racing down the lane, his eyes fixed on the sky. He leapt over a puddle, squeezed past a cart of oranges and scrambled up the steps of the old temple. There, on the topmost wall, the kite had caught on a thorny bush. Rohan stretched out his arm. Too short! He looked around, found a long bamboo pole and carefully hooked the kite free.",
 "Tara clapped. “I would have given up,” she said.",
 "Rohan grinned. “It took me two months to make this one. Giving up is not in my plan.”"])),
 qs:[
 [1,"Story","Why did Rohan run after the kite?","He had made it himself and did not want to lose it",["Tara had dared him to","He wanted to sell it","The temple was about to close"],"He said it took him two months to make it."],
 [1,"Story","Where did the kite finally get stuck?","On a thorny bush on a temple wall",["In a tree near the lane","On a cart of oranges","In a puddle"],"“On the topmost wall… a thorny bush.”"],
 [2,"Vocabulary in context","What does ‘twirled’ mean in the passage?","spun round and round",["fell straight down","stood still","moved very slowly"],"To twirl is to spin."],
 [2,"Characters","Which word best describes Rohan?","determined",["careless","greedy","nervous"],"He kept going until he got his kite back."],
 [3,"Inference","From the passage, it can be said that Tara…","admires Rohan’s effort",["is jealous of Rohan","thinks all kites are silly","wants to hide the kite"],"She said she would have given up, and she clapped."],
 [3,"Figures of speech","“…twirled over the rooftops like a tired bird.” This is an example of a…","simile",["metaphor","rhyme","command"],"A simile compares two things using ‘like’ or ‘as’."]]},
{id:"library",head:box("The Little Library",paras([
 "Every Saturday, Meera opened the wooden box outside her gate. It was a tiny library with a glass door, and anyone could take a book or leave one behind. At first, only the postman stopped by. “Not many readers around here,” he said.",
 "But Meera did not mind. She painted the box bright yellow, hung a bell on its door and stuck a note inside: <i>Take a story. Leave a story.</i>",
 "Soon, children from the next lane began to visit. An old man left a book of poems. A girl left her torn comic with a sorry note: “Please fix with tape!” By the end of the month, the box overflowed, and Meera had to build a second shelf. She had started with only seven books.",
 "“Funny,” she thought. “The more you share, the more you get.”"])),
 qs:[
 [1,"Story","What did Meera’s note ask people to do?","Take a story and leave a story",["Pay for each book","Return books on Saturday","Ring the bell loudly"],"The note said: Take a story. Leave a story."],
 [1,"Story","Who was the first to stop by the little library?","The postman",["The old man","A girl with a comic","Meera’s teacher"],"“At first, only the postman stopped by.”"],
 [2,"Vocabulary in context","What does ‘overflowed’ mean here?","held more than it could fit",["became empty","fell over","was painted again"],"So many books arrived that a second shelf was needed."],
 [2,"Cause and effect","Why did Meera build a second shelf?","The box had too many books",["The postman asked her to","The old shelf broke","She wanted to sell books"],"The box overflowed."],
 [3,"Inference","What does Meera mean by “The more you share, the more you get”?","Sharing can bring back more than you give",["Books grow by themselves","Postmen bring free books","Libraries should be yellow"],"She started with seven books and ended up with many more."],
 [3,"Characters","Which statement is TRUE about Meera?","She was not discouraged when few people came",["She was upset with the postman","She charged money for books","She closed the library after a month"],"“Meera did not mind.”"]]},
{id:"rain-match",head:box("The Rainy Match",paras([
 "Dark clouds rolled over the ground just as the final match began. “We should stop,” groaned Imran, the captain. “The pitch will turn into a swamp.”",
 "Coach Dev only smiled. “Let’s see how the team handles it.”",
 "The first drops fell. Players slipped, the ball skidded off the grass and the other team looked ready to cheer. Then Nisha, the smallest player, tied her shoelaces tight. “If we can’t run fast, let’s run smart,” she said. She asked everyone to stay low, pass the ball along the ground and wait for the rivals to tire themselves out.",
 "It worked. The other team, sliding everywhere, kept losing the ball. When the whistle blew, the score was 2–1 in their favour. Dripping and muddy, the team lifted Nisha on their shoulders."])),
 qs:[
 [1,"Story","Why did Imran want to stop the match?","The pitch would turn into a swamp",["The team was too tired","The coach was late","The ball was lost"],"He said the pitch would turn into a swamp."],
 [1,"Story","What was Nisha’s plan?","Stay low and pass the ball along the ground",["Kick the ball high","Stop the match","Change the captain"],"“Stay low, pass the ball along the ground.”"],
 [2,"Vocabulary in context","In the passage, ‘swamp’ means…","soggy, muddy ground",["a deep blue lake","a dry desert","a cool shady park"],"A swamp is wet and muddy."],
 [2,"Cause and effect","Why did the other team keep losing the ball?","They were sliding on the wet ground",["They were not allowed to run","Nisha stole their shoes","The whistle blew too early"],"The rivals were “sliding everywhere”."],
 [3,"Inference","What did Nisha mean by “let’s run smart”?","Use a clever plan instead of only speed",["Run away from the match","Run faster than everyone","Ask the coach to run"],"Smart = clever thinking."],
 [3,"Main idea","Which is the best title for this story?","Playing Smart in the Rain",["A Day at the Beach","The Coach’s Secret","Why Rain Is Bad"],"The story is about a clever plan in wet weather."]]}];

/* ================= poems ================= */
const poems=[
{id:"market",head:box("Rain in the Market",poem([
 "The rain came down on the market square,","And umbrellas bloomed like flowers there.","The tea-seller hummed a cheerful song,","As the crowd went hurrying along.","A boy jumped over a muddy stream,","And chased his paper boat’s silver gleam.","The shopkeeper laughed and shook his head,","“Too wet to sell, let us dance instead!”","So the whole street splashed in the pouring rain,","And nobody wished for the sun again."])),
 qs:[
 [1,"Poem","What did the shopkeeper suggest?","Dancing in the rain",["Closing the shop","Buying umbrellas","Going home"],"“Too wet to sell, let us dance instead!”"],
 [1,"Poem","Who chased a paper boat?","A boy",["The tea-seller","The shopkeeper","A girl with an umbrella"],"“A boy jumped over a muddy stream…”"],
 [2,"Figures of speech","“Umbrellas bloomed like flowers.” What does the poet mean?","Many bright umbrellas opened up",["Flowers grew on umbrellas","Umbrellas were sold as seeds","It was spring"],"A simile: umbrellas opening look like flowers opening."],
 [2,"Rhyme","“And the tune rang loud and strong.”<br>After which line can the line above be added, keeping in mind the rhyme scheme?","line 4",null,"Lines 3 and 4 end in ‘song’ and ‘along’, which rhyme with ‘strong’.",["line 2","line 4","line 7","line 9"]],
 [3,"Poem","Why would a reader find this poem interesting?","A gloomy rainy day turns into a joyful street party",["It names the town","It is about a serious problem","It describes a long journey"],"Everyone dances and nobody misses the sun."]]},
{id:"night-train",head:box("The Night Train",poem([
 "The night train whistles down the track,","Its lights are two bright eyes in black.","It rushes past the sleeping town,","Where all the windows are closed down.","It carries letters, fruit and toys,","And sleepy girls and sleepy boys.","The moon runs with it for a while,","Then waves goodbye with a silver smile."])),
 qs:[
 [1,"Poem","What are the “two bright eyes in black”?","The lights of the train",["Two stars","A pair of owls","Lamps in the town"],"The train’s lights shine in the dark."],
 [1,"Rhyme","Which word in the poem rhymes with ‘town’?","down",["track","toys","smile"],"Town – down."],
 [2,"Figures of speech","“The moon runs with it for a while.” What does this suggest?","The moon seems to follow the train",["The moon falls on the track","The train stops for the moon","The moon is a passenger"],"Things in the sky seem to move along with us as we travel."],
 [2,"Poem","Which of these does the train NOT carry?","Animals",["Letters","Fruit","Sleepy children"],"Line 5 and 6 list letters, fruit, toys and children."],
 [3,"Mood","What is the mood of the poem?","calm and peaceful",["angry and loud","sad and lonely","scary and tense"],"Sleeping town, sleepy children, a smiling moon."]]},
{id:"lighthouse",head:box("The Lighthouse",poem([
 "The lighthouse stands on a rock alone,","Its lamp turns round at night;","Though the waves are loud and the winds have blown,","It keeps its steady light.","The sailors far from their homes can see","Its beam across the foam,","And they steer their boats to the rocky quay","And know that they’re nearly home."])),
 qs:[
 [1,"Poem","What does the lamp do at night?","It turns round",["It goes out","It sings","It floats away"],"“Its lamp turns round at night.”"],
 [1,"Rhyme","Which word in the poem rhymes with ‘light’?","night",["rock","see","boat"],"Night – light."],
 [2,"Rhyme","Which two lines rhyme with each other?","lines 2 and 4",["lines 1 and 2","lines 3 and 4","lines 4 and 5"],"‘night’ and ‘light’ rhyme.",["lines 1 and 2","lines 2 and 4","lines 3 and 4","lines 4 and 5"]],
 [2,"Poem","Why are the sailors glad to see the beam?","It guides them safely to land",["It warms their boat","It scares the waves","It tells them the time"],"“…steer their boats to the rocky quay.”"],
 [3,"Inference","What does the poet say about the lighthouse?","It can be trusted, even in bad weather",["It is lonely and sad","It is afraid of storms","It is too bright"],"It “keeps its steady light” though the winds have blown."]]}];

/* ================= fact files ================= */
const facts=[
{id:"bamboo",head:box("Bamboo, the Giant Grass",paras([
 "Many people think bamboo is a tree, but it is actually a giant grass. Some kinds can grow nearly a metre in a single day, which makes bamboo one of the fastest-growing plants on Earth.",
 "Its stems are hollow, light and surprisingly strong. In many countries, builders use bamboo to make scaffolding, bridges and even houses. Farmers use it for fences and baskets.",
 "Because bamboo grows back quickly after it is cut, it is considered friendlier to the environment than many kinds of wood. Pandas love it too: a giant panda may spend up to twelve hours a day chewing bamboo shoots."])),
 qs:[
 [1,"Facts","Bamboo is really a…","giant grass",["small tree","water plant","kind of flower"],"The first sentence says so."],
 [1,"Facts","What are bamboo stems like?","hollow, light and strong",["soft and heavy","thick and solid","thin and weak"],"Paragraph 2 describes them."],
 [2,"Vocabulary in context","‘Surprisingly’ strong means strong in a way that is…","unexpected",["boring","slow","quiet"],"We would not expect something so light to be so strong."],
 [2,"Cause and effect","Why is bamboo considered friendly to the environment?","It grows back quickly after it is cut",["It cannot be used for building","It is eaten by pandas","It is always painted green"],"Paragraph 3 explains it."],
 [3,"Main idea","What is the main idea of paragraph 2?","Bamboo is strong and has many uses",["Pandas eat bamboo","Bamboo is a tree","Bamboo grows in rivers"],"Scaffolding, bridges, houses, fences, baskets."],
 [3,"Main idea","Which is the best title for the passage?","The Amazing Giant Grass",["How to Build a Bridge","A Day with a Panda","Trees of the World"],"It is all about bamboo."]]},
{id:"honeybee",head:box("The Dance of the Honeybee",paras([
 "When a honeybee finds a field full of flowers, she flies back to the hive and performs a special dance. She moves in a figure of eight and shakes her body in the middle. This is called the waggle dance.",
 "The angle of the straight part of the dance shows the other bees which direction to fly, using the sun as a guide. The longer she waggles, the farther away the flowers are. Watching her, the other bees fly off to the same spot.",
 "Scientists studied this dance for many years before they understood what it meant. Today it is considered one of the most remarkable ways animals share information."])),
 qs:[
 [1,"Facts","What is the special dance called?","The waggle dance",["The figure dance","The flower dance","The sun dance"],"It is named in paragraph 1."],
 [1,"Facts","Where does the bee perform the dance?","In the hive",["In the flower field","On the sun","On the scientist’s hand"],"She flies back to the hive and dances."],
 [2,"Facts","What does a longer waggle tell the other bees?","The flowers are farther away",["The flowers are closer","It will soon rain","The dance is ending"],"“The longer she waggles, the farther away…”"],
 [2,"Vocabulary in context","In the passage, ‘remarkable’ means…","worth noticing because it is amazing",["very quiet","easy to forget","dangerous"],"It is one of the most amazing ways to share information."],
 [3,"Inference","Why do the other bees watch the dance?","To learn where the flowers are",["To learn how to fly","To copy her shaking","To find the scientists"],"The dance gives direction and distance."],
 [3,"Inference","What does the passage suggest about scientists?","They were patient in finding out the dance’s meaning",["They disliked bees","They found it right away","They invented the dance"],"They studied it “for many years”."]]},
{id:"camel",head:box("The Camel’s Secrets",paras([
 "Camels are often called the ‘ships of the desert’. Many people believe that a camel’s hump stores water, but it actually stores fat. When food is hard to find, the camel’s body uses this fat for energy.",
 "A camel can drink more than a hundred litres of water in just a few minutes, and then travel for days without another drink. Its wide, soft feet stop it from sinking into sand, and its long eyelashes keep the dust out of its eyes. These features help it live where few other animals can."])),
 qs:[
 [1,"Facts","What does a camel’s hump store?","Fat",["Water","Sand","Food from the day before"],"“…it actually stores fat.”"],
 [1,"Facts","What stops a camel’s feet from sinking into sand?","They are wide and soft",["They are very heavy","They are covered in fur","They have shoes"],"Paragraph 2."],
 [2,"Purpose","Why does the writer say “Many people believe that a camel’s hump stores water”?","To correct a common mistake",["To praise camels","To scare the reader","To describe the desert"],"The next words are “but it actually stores fat”."],
 [2,"Vocabulary in context","‘Features’ in the last sentence means…","special parts or qualities",["tiny bugs","slow steps","loud noises"],"Wide feet, long eyelashes, a hump, and so on."],
 [3,"Inference","Why are long eyelashes useful in the desert?","They protect the eyes from dust",["They keep the camel cool","They store water","They scare enemies"],"“…keep the dust out of its eyes.”"],
 [3,"Main idea","Which is the best title?","How Camels Survive in the Desert",["Why Camels Are Slow","Ships and Camels","The Hump Mystery"],"The passage describes camel features that help survival."]]}];

/* ================= posters and notices ================= */
const posters=[
{id:"park",head:box("KEEP OUR PARK CLEAN!",`<ul style="margin:.5em 0;padding-left:1.2em"><li>Litter spoils the grass and can harm birds and squirrels.</li><li>Plastic wrappers take many years to break down.</li><li>Dropped food attracts flies and rats.</li><li>Please use the bins, or take your rubbish home.</li></ul><p style="margin:.5em 0"><b>Join our Clean-Up Sunday!</b><br>8 a.m. at Gate 2. Gloves and bags provided. Bring a friend!</p>`),
 qs:[
 [1,"Notice","What is the purpose of this poster?","To persuade people to keep the park clean",["To sell gloves and bags","To advertise a picnic","To close the park"],"The title says it all."],
 [1,"Notice","Where will people meet for Clean-Up Sunday?","At Gate 2",["At the bins","At the bus stop","At Gate 8"],"“8 a.m. at Gate 2.”"],
 [2,"Notice","Why should you not drop food in the park?","It attracts flies and rats",["It makes the grass taller","It feeds the gardeners","It blocks the bins"],"Third bullet point."],
 [2,"Vocabulary in context","‘Litter’ means…","rubbish left lying around",["a group of puppies","a kind of plant","a loud noise"],"It spoils the grass."],
 [3,"Inference","What can you tell from the poster about Clean-Up Sunday?","Volunteers need not bring their own gloves",["It happens every evening","Only adults can join","It costs money"],"“Gloves and bags provided.”"],
 [3,"Notice","Which would be the best title for the bullet points?","Why Litter Is a Problem",["How to Cook Food","Games in the Park","Our New Gates"],"Each point tells how litter causes harm."]]},
{id:"science-fair",head:box("SCHOOL SCIENCE FAIR",`<p style="margin:.5em 0"><b>Friday 14 March, 10 a.m. to 1 p.m., Main Hall</b></p><p style="margin:.5em 0"><b>Who can take part?</b> Students of Classes 4 to 6.</p><p style="margin:.5em 0"><b>What to bring?</b> A working model and a one-page note explaining it.</p><p style="margin:.5em 0"><b>Rules:</b> Work in groups of up to three. Models must not use fire or sharp tools. Judges will visit each table between 11 and 12.</p><p style="margin:.5em 0"><b>Prizes:</b> Best Idea, Best Model, Best Explanation.</p><p style="margin:.5em 0"><b>Register</b> with your class teacher before 7 March.</p>`),
 qs:[
 [1,"Notice","Before which date must students register?","7 March",["14 March","10 March","1 March"],"“Register… before 7 March.”"],
 [1,"Notice","Which classes can take part?","Classes 4 to 6",["Classes 1 to 3","Classes 6 to 8","All classes"],"Under ‘Who can take part?’"],
 [2,"Notice","What is the largest group size allowed?","three",["two","four","five"],"“Groups of up to three.”"],
 [2,"Notice","When will the judges visit each table?","Between 11 and 12",["At 10 a.m.","At 1 p.m.","Before 7 March"],"Listed under Rules."],
 [3,"Inference","Which model would NOT be allowed?","One that uses fire",["One that uses magnets","One that has moving parts","One made from recycled paper"],"“Models must not use fire or sharp tools.”"],
 [3,"Inference","Which student CANNOT take part?","A Class 3 student",["A Class 4 student","A Class 5 student","A Class 6 student"],"Only Classes 4 to 6 can."]]}];

/* ================= how-to texts ================= */
const howtos=[
{id:"beans",head:box("Grow Beans in a Jar",`<p style="margin:.5em 0"><b>You need:</b> a clear glass jar, a paper towel, a few dried beans, water.</p><p style="margin:.5em 0"><b>Step 1:</b> Fold the paper towel and push it against the inside of the jar.</p><p style="margin:.5em 0"><b>Step 2:</b> Pour in a little water until the towel is <u>damp</u>. Do not fill the jar.</p><p style="margin:.5em 0"><b>Step 3:</b> Slide the beans between the towel and the glass so you can see them.</p><p style="margin:.5em 0"><b>Step 4:</b> Keep the jar near a sunny window and add a little water each day.</p><p style="margin:.5em 0"><b>Step 5:</b> In about a week, roots will appear, followed by tiny green shoots.</p>`),
 qs:[
 [1,"Instructions","Why are the beans slid between the towel and the glass?","So that you can see them",["So that they stay dry","So that birds cannot eat them","So that they float"],"Step 3 says so."],
 [1,"Instructions","What should you NOT do in Step 2?","Fill the jar with water",["Use a clear jar","Fold the towel","Use a little water"],"“Do not fill the jar.”"],
 [2,"Vocabulary in context","‘Damp’ means…","slightly wet",["very dry","full of water","frozen"],"A little water – not a lot."],
 [2,"Instructions","What will appear first?","Roots",["Green shoots","Flowers","Fruit"],"Roots appear, “followed by” shoots."],
 [3,"Inference","The paper towel becomes dry after two days. What should you do?","Add a little water",["Throw away the beans","Fill the jar with water","Put the jar in the dark"],"Step 4: add a little water each day."],
 [3,"Purpose","This passage would most likely appear in a magazine about…","easy science activities for children",["cooking rules","famous scientists","football matches"],"It is a simple experiment."]]},
{id:"lemonade",head:box("How to Make Lemonade",`<p style="margin:.5em 0"><b>You need:</b> 4 lemons, 4 spoons of sugar, 1 litre of cold water, a little warm water, ice.</p><p style="margin:.5em 0"><b>Step 1:</b> Wash the lemons and roll them on the table. This makes them juicier.</p><p style="margin:.5em 0"><b>Step 2:</b> Cut each lemon in half, squeeze out the juice and remove the seeds.</p><p style="margin:.5em 0"><b>Step 3:</b> Mix the juice, sugar and warm water until the sugar <u>dissolves</u>.</p><p style="margin:.5em 0"><b>Step 4:</b> Pour in the cold water and stir.</p><p style="margin:.5em 0"><b>Step 5:</b> Add ice and serve at once.</p>`),
 qs:[
 [1,"Instructions","Why are the lemons rolled on the table?","To make them juicier",["To wash them","To make them sweeter","To remove the seeds"],"Step 1."],
 [1,"Instructions","What is added last?","Ice",["Sugar","Cold water","Lemon juice"],"Step 5."],
 [2,"Vocabulary in context","‘Dissolves’ means…","mixes in completely and seems to disappear",["freezes hard","burns","falls down"],"Sugar in warm water vanishes into the liquid."],
 [2,"Instructions","Which happens just before the cold water is poured in?","The juice, sugar and warm water are mixed",["The lemons are washed","Ice is added","The lemonade is served"],"Step 3 comes before Step 4."],
 [3,"Inference","Why is warm water used in Step 3?","It helps the sugar dissolve",["It makes the lemons sour","It melts the ice","It cleans the glass"],"Sugar dissolves better in warm water."],
 [3,"Purpose","Which of these is NOT needed for the recipe?","An oven",["Lemons","Sugar","A spoon for stirring"],"Nothing is baked."]]}];

/* ================= cloze (fill the gaps) ================= */
const gaps=(title,parts)=>box(title,`<p style="margin:.5em 0">${parts}</p>`);
const cloze=[
{id:"robot",head:gaps("Robot Waiter Serves Noodles",`A restaurant in the city has hired ${blank(1)} robot to serve its customers. The robot, ${blank(2)} looks like a tall dustbin, glides between the tables and carries bowls of noodles ${blank(3)} its tray. The owner says that it ${blank(4)} dropped a single bowl. Customers love the robot ${blank(5)} it never gets tired. They do have one small complaint, ${blank(6)} they wish it could say thank you.`),
 qs:[
 [1,"Cloze: articles","Which of these correctly completes (1)?","a",["an","the","some"],"‘Robot’ starts with a consonant sound, so ‘a robot’."],
 [1,"Cloze: pronouns","Which of these correctly completes (2)?","which",["who","whom","whose"],"‘Which’ is used for things."],
 [1,"Cloze: prepositions","Which of these correctly completes (3)?","on",["at","by","with"],"Things are carried on a tray."],
 [2,"Cloze: tenses","Which of these correctly completes (4)?","has never",["had never","have never","never has"],"‘It has never dropped’: present perfect with a singular subject."],
 [2,"Cloze: conjunctions","Which of these correctly completes (5)?","because",["although","unless","until"],"It never gets tired is the reason they love it."],
 [3,"Cloze: conjunctions","Which of these correctly completes (6)?","but",["so","because","or"],"A complaint, about something that is lacking: ‘but’."]]},
{id:"museum",head:gaps("A Trip to the Museum",`Our class went ${blank(1)} a trip to the science museum last Friday. We ${blank(2)} to the museum by bus and reached ${blank(3)} ten o’clock. The guide, ${blank(4)} name was Mr Verma, showed us the skeleton of a huge dinosaur. ${blank(5)} we were leaving, we bought postcards from the shop. It was one of ${blank(6)} best days of the year.`),
 qs:[
 [1,"Cloze: prepositions","Which of these correctly completes (1)?","on",["in","at","by"],"We go ‘on a trip’."],
 [1,"Cloze: tenses","Which of these correctly completes (2)?","travelled",["travel","travels","travelling"],"‘Last Friday’ means the past."],
 [2,"Cloze: prepositions","Which of these correctly completes (3)?","at",["on","in","by"],"We say ‘at ten o’clock’."],
 [2,"Cloze: pronouns","Which of these correctly completes (4)?","whose",["who","which","whom"],"‘Whose name’ shows belonging."],
 [3,"Cloze: conjunctions","Which of these correctly completes (5)?","When",["Although","Unless","Until"],"‘When we were leaving’ tells the time."],
 [3,"Cloze: articles","Which of these correctly completes (6)?","the",["a","an","these"],"‘One of the best days’."]]},
{id:"penguin",head:gaps("Penguins on the Ice",`Penguins are birds ${blank(1)} cannot fly. Instead, they use their strong flippers to dive ${blank(2)} the water at great speed. Penguins live ${blank(3)} large groups, which keeps them warm. A mother penguin lays ${blank(4)} egg, and the father balances it ${blank(5)} his feet until it hatches. Penguin chicks stay close to their parents ${blank(6)} they are old enough to swim.`),
 qs:[
 [2,"Cloze: pronouns","Which of these correctly completes (1)?","which",["who","whom","whose"],"For animals and things we use ‘which’."],
 [1,"Cloze: prepositions","Which of these correctly completes (2)?","into",["onto","across","over"],"We dive into water."],
 [1,"Cloze: prepositions","Which of these correctly completes (3)?","in",["on","at","by"],"We live ‘in’ groups."],
 [1,"Cloze: articles","Which of these correctly completes (4)?","an",["a","the","some"],"‘Egg’ starts with a vowel sound."],
 [2,"Cloze: prepositions","Which of these correctly completes (5)?","on",["in","at","by"],"The egg rests ‘on’ his feet."],
 [3,"Cloze: conjunctions","Which of these correctly completes (6)?","until",["unless","because","although"],"They stay close up to the time they can swim."]]}];

/* ================= standalone pools ================= */
const P=(level,skill,q,right,wrong,why)=>({level,make:()=>Object.assign(choice(q,"",shuf([right,...wrong]),right,why),{level,skill})});
const W=[
 P(1,"Synonyms","Which word means the same as ‘enormous’?","huge",["tiny","quick","quiet"],"Enormous = very big."),
 P(1,"Antonyms","Which word means the opposite of ‘ancient’?","modern",["old","dusty","broken"],"Ancient is very old; modern is new."),
 P(1,"Antonyms","Which word means the opposite of ‘generous’?","selfish",["kind","wealthy","cheerful"],"A generous person shares; a selfish one does not."),
 P(1,"Synonyms","Which word means the same as ‘rapid’?","fast",["slow","noisy","weak"],"Rapid = fast."),
 P(1,"Homophones","I could not ___ the music over the noise.","hear",["here","hair","her"],"‘Hear’ is what we do with our ears."),
 P(1,"Homophones","The ___ shone brightly in the sky.","sun",["son","sum","soon"],"The sun in the sky. A son is a boy in a family."),
 P(1,"Plurals","What is the plural of ‘wolf’?","wolves",["wolfs","wolfes","woolves"],"Wolf → wolves."),
 P(1,"Plurals","What is the plural of ‘child’?","children",["childs","childes","childrens"],"An irregular plural."),
 P(1,"Collective nouns","A ___ of bees","swarm",["pride","herd","pack"],"A swarm of bees."),
 P(1,"Collective nouns","A ___ of lions","pride",["swarm","flock","school"],"A pride of lions."),
 P(1,"Prefixes","Which word becomes its opposite when ‘un-’ is added?","tidy",["table","window","pencil"],"Tidy → untidy."),
 P(1,"Sound words","Which word sounds like the sound it describes?","buzz",["yellow","gentle","table"],"Buzz is onomatopoeia."),
 P(1,"Spelling","Which word is spelt correctly?","library",["libary","liberry","librery"],"Li-brar-y."),
 P(2,"Spelling","Which word is spelt correctly?","necessary",["neccessary","necesary","neccesary"],"One c, two s."),
 P(2,"Spelling","Which word is spelt correctly?","separate",["seperate","separete","seprate"],"Remember: there is ‘a rat’ in sep-a-rate."),
 P(2,"Spelling","Which word is spelt correctly?","February",["Febuary","Feburary","Febrary"],"Feb-ru-ary."),
 P(2,"Spelling","Which word is spelt correctly?","believe",["beleive","belive","beleve"],"‘i’ before ‘e’ except after ‘c’."),
 P(2,"Suffixes","After which word can ‘-en’ be added to make another correct word?","wide",["tall","long","big"],"Wide → widen."),
 P(2,"Suffixes","Which word can take ‘-ful’ to make a new word?","hope",["chair","run","blue"],"Hope → hopeful."),
 P(2,"Idioms","‘Learning to swim was a piece of cake.’ This means it was…","very easy",["very sweet","very long","very scary"],"A piece of cake = easy."),
 P(2,"Idioms","‘I am feeling under the weather.’ This means I am…","slightly unwell",["standing in the rain","very happy","lost"],"Under the weather = not well."),
 P(2,"Idioms","‘Don’t spill the beans!’ means…","Don’t tell the secret",["Don’t waste food","Don’t cook","Don’t make a mess"],"To spill the beans = to reveal a secret."),
 P(2,"Idioms","‘Let’s break the ice.’ means let’s…","start a friendly conversation",["crack some frozen water","feel cold","end a friendship"],"Breaking the ice = easing the first awkwardness."),
 P(2,"Vocabulary in context","She gave a brief reply. ‘Brief’ means…","short",["rude","loud","angry"],"A brief reply is short."),
 P(2,"Vocabulary in context","The old bridge looked fragile. ‘Fragile’ means…","easily broken",["very long","brightly painted","newly built"],"Fragile things break easily."),
 P(2,"Antonyms","Which word means the opposite of ‘fragile’?","sturdy",["delicate","thin","tiny"],"Sturdy = strong and solid."),
 P(3,"Synonyms","Which word means the same as ‘reluctant’?","unwilling",["eager","tired","happy"],"Reluctant = not wanting to."),
 P(3,"Antonyms","Which word means the opposite of ‘scarce’?","plentiful",["rare","tiny","costly"],"Scarce = hard to find; plentiful = a lot."),
 P(3,"Synonyms","To ‘hesitate’ is to…","pause before acting",["rush ahead","shout loudly","laugh a lot"],"Hesitate = stop for a moment, unsure."),
 P(3,"Vocabulary in context","The detective was suspicious of the stranger. ‘Suspicious’ means…","not trusting",["fond","afraid","jealous"],"A suspicious person doubts."),
 P(3,"Vocabulary in context","Heavy rain left the travellers stranded. ‘Stranded’ means…","stuck and unable to move on",["very fast","well fed","happy"],"Left behind with no way to go on."),
 P(3,"Idioms","‘He was on cloud nine after winning.’ This means he was…","extremely happy",["flying a plane","feeling ill","very lost"],"Cloud nine = joy."),
 P(3,"Idioms","‘It’s raining cats and dogs.’ means it is…","raining very heavily",["raining animals","drizzling lightly","about to snow"],"An idiom for heavy rain."),
 P(3,"Idioms","‘That bag costs an arm and a leg.’ means it is…","very expensive",["very cheap","heavy","broken"],"Costs a huge amount."),
 P(3,"Idioms","‘We meet once in a blue moon.’ means we meet…","very rarely",["every night","at midnight","every Sunday"],"A blue moon is rare."),
 P(3,"Homophones","The ___ of the box was too much to lift.","weight",["wait","wheat","white"],"Weight is how heavy something is."),
 P(3,"Spelling","Which sentence has a SPELLING MISTAKE?","The pilot made an emergancy landing.",["She received a beautiful bouquet.","Please keep the receipt.","He is allergic to pollen."],"It is ‘emergency’."),
 P(3,"Spelling","Which sentence has a SPELLING MISTAKE?","We watched the sceanery from the hill.",["It was a peaceful evening.","He answered with courage.","Her knowledge amazed us."],"It is ‘scenery’."),
 P(2,"Word classes","Which word is an adverb in: ‘The brave firefighter climbed quickly.’?","quickly",["brave","firefighter","climbed"],"An adverb tells how something is done."),
 P(2,"Word classes","Which word does NOT belong with the others?","run",["cat","dog","bird"],"Run is a verb; the rest are nouns.")];

const G=[
 P(1,"Verbs","Which sentence is correct?","She goes to school every day.",["She go to school every day.","She going to school every day.","She gone to school every day."],"With ‘she’ we add -s: goes."),
 P(1,"Verbs","There ___ five mangoes in the basket.","are",["is","am","was"],"Five mangoes: plural, so ‘are’."),
 P(1,"Tenses","We ___ a film yesterday.","watched",["watch","watches","watching"],"‘Yesterday’ means the past."),
 P(1,"Sentences","Which of these is a complete sentence?","The baby giggled at the puppy.",["Under the old wooden bridge.","A tall man with a red hat.","Running across the playground."],"It has a subject and a verb and makes sense."),
 P(1,"Articles","She is ___ honest girl.","an",["a","the","some"],"‘Honest’ starts with a vowel sound."),
 P(1,"Pronouns","Ria and I went out. ___ bought ice cream.","We",["Us","Them","Her"],"‘We’ replaces ‘Ria and I’."),
 P(1,"Prepositions","The cat is hiding ___ the sofa.","under",["at","since","until"],"Under shows the place."),
 P(1,"Punctuation","Which is punctuated correctly?","What’s your name?",["Whats your name?","Whats your name.","What’s your name."],"Apostrophe in ‘What’s’, question mark at the end."),
 P(1,"Punctuation","Which sentence should end with an exclamation mark?","What a lovely surprise",["Where is my bag","He is reading a book","I like apples"],"It shows strong feeling."),
 P(1,"Verbs","Right now, the children ___ in the garden.","are playing",["plays","is playing","played"],"‘Right now’ = present continuous."),
 P(1,"Degrees","Mount Everest is ___ than any other mountain.","higher",["high","highest","more highest"],"Compare two things: -er."),
 P(1,"Degrees","She is the ___ girl in the class.","tallest",["taller","tall","more tall"],"The ... in the class: -est."),
 P(1,"Conjunctions","I wanted to play, ___ it was raining.","but",["and","so","or"],"‘But’ shows contrast."),
 P(1,"Tenses","What is the past tense of ‘buy’?","bought",["buyed","boughten","bough"],"Irregular verb."),
 P(2,"Verbs","Which sentence is grammatically correct?","If she comes, I will go.",["If she come, I will go.","If she coming, I will go.","If she came, I will go."],"‘She comes’ with ‘will’ in the next clause."),
 P(2,"Tenses","By the time we reached, the film ___.","had started",["has started","starts","was start"],"Past perfect: it started before we arrived."),
 P(2,"Agreement","Neither of the boys ___ ready.","was",["were","are","have"],"‘Neither’ takes a singular verb."),
 P(2,"Pronouns","Please give the books to ___.","them",["they","their","theirs"],"‘Them’ after a preposition."),
 P(2,"Apostrophes","The ___ toys were scattered across the floor.","children’s",["childrens’","childrens","childs’"],"Children is already plural, so add ’s."),
 P(2,"Apostrophes","Which sentence uses the apostrophe correctly?","I borrowed Priya’s pencil.",["I borrowed Priyas’ pencil.","I borrowed Priyas pencil’s.","I borrowed Priya pencil’s."],"One owner, so ’s."),
 P(2,"Punctuation","Which is punctuated correctly?","We bought apples, bananas, grapes and mangoes.",["We bought apples, bananas grapes and mangoes.","We bought, apples bananas, grapes and mangoes.","We, bought apples bananas grapes, and mangoes."],"Items in a list are separated by commas."),
 P(2,"Punctuation","Which is punctuated correctly?","“Come here,” said Mum.",["“Come here” said, Mum.","“Come here, said Mum.","Come here, “said Mum.”"],"The spoken words are inside the quotation marks."),
 P(2,"Question tags","You haven’t finished, ___?","have you",["haven’t you","did you","are you"],"A negative sentence takes a positive tag."),
 P(2,"Combining sentences","Ira was thirsty. Ira drank some water.<br>Which BEST combines the two sentences?","Ira was thirsty, so she drank some water.",["Ira was thirsty because she drank some water.","Ira drank some water although she was thirsty.","Ira was thirsty, but she drank some water."],"Thirst is the reason she drank."),
 P(2,"Combining sentences","Raj was late. The bus broke down.<br>Which BEST combines the two sentences?","Raj was late because the bus broke down.",["Raj was late so the bus broke down.","Raj was late but the bus broke down.","Raj was late unless the bus broke down."],"The bus breaking down is the cause."),
 P(2,"Spelling in sentences","Our teacher was pleased with our performence.<br>Which correction is needed?","change ‘performence’ to ‘performance’",["change ‘teacher’ to ‘techer’","change ‘pleased’ to ‘pleesed’","change ‘our’ to ‘are’"],"Perform-ance."),
 P(2,"Prepositions","She is good ___ drawing.","at",["in","on","for"],"Good at something."),
 P(2,"Prepositions","He is afraid ___ dogs.","of",["from","at","with"],"Afraid of."),
 P(2,"Tenses","I have ___ my homework.","done",["did","do","doing"],"‘Have’ goes with the past participle: done."),
 P(2,"Tenses","What is the past tense of ‘swim’?","swam",["swimmed","swum","swimed"],"Irregular: swim, swam, swum."),
 P(2,"Possessives","Which sentence uses ‘its’ correctly?","The bird flapped its wings.",["The bird flapped it’s wings.","The bird flapped its’ wings.","The bird flapped it wings."],"‘Its’ shows belonging; ‘it’s’ means ‘it is’."),
 P(3,"Agreement","Which sentence has a verb that agrees with its subject?","The pack of wolves howls at night.",["The pack of wolves howl at night.","The packs of wolf howls at night.","The pack of wolves howling at night."],"The subject is ‘pack’, which is singular."),
 P(3,"Reported speech","“I am tired,” said Anu. → Anu said that she ___ tired.","was",["is","were","be"],"In reported speech, ‘am’ becomes ‘was’."),
 P(3,"Spelling in sentences","She felt a sudden wave of embarassment.<br>Which correction is needed?","change ‘embarassment’ to ‘embarrassment’",["change ‘sudden’ to ‘suddan’","change ‘wave’ to ‘waive’","change ‘felt’ to ‘fealt’"],"Embarrassment has double r and double s."),
 P(3,"Modal verbs","You ___ wear a helmet when you ride a bike. (It is a rule.)","must",["might","could","would"],"‘Must’ is used for rules."),
 P(3,"Conjunctions","She stayed at home ___ she was ill.","because",["although","unless","until"],"Being ill is the reason."),
 P(3,"Punctuation","Which sentence is punctuated correctly?","She asked, “Where is my bag?”",["She asked “Where is my bag.”","She asked, Where is my bag?","She asked, “Where is my bag”?"],"The question mark goes inside the quotation marks."),
 P(3,"Agreement","The teacher, together with her students, ___ going to the zoo.","is",["are","were","have"],"The subject is ‘teacher’, a singular noun."),
 P(3,"Homophones","Which sentence uses their / there / they’re correctly?","They’re waiting for their friends over there.",["Their waiting for there friends over they’re.","There waiting for they’re friends over their.","They’re waiting for there friends over their."],"They’re = they are; their = belonging; there = place.")];

/* sorting: tap in order */
const SO=(level,skill,q,steps,why)=>({level,make:()=>Object.assign(sequence(q,steps,why),{level,skill})});
const SORT=[
 SO(1,"Order of events","Tap in the order things happen.",["She wakes up","She brushes her teeth","She eats breakfast","She leaves for school"],"Morning routine."),
 SO(1,"Order of events","Tap in the order things happen.",["Dig a small hole","Drop in the seed","Cover it with soil","Water it every day"],"Planting a seed."),
 SO(1,"Order of events","Tap in the order things happen.",["Mix the batter","Pour it into the pan","Bake it in the oven","Eat the cake"],"Baking a cake."),
 SO(1,"Order of events","Tap in the order things happen.",["An egg is laid","A caterpillar hatches","It forms a pupa","A butterfly comes out"],"The life cycle of a butterfly."),
 SO(2,"Alphabetical order","Tap the words in alphabetical order.",["lemon","mango","melon","orange"],"L, M-a, M-e, O."),
 SO(2,"Alphabetical order","Tap the words in alphabetical order.",["table","tent","tiger","tulip"],"Look at the second letter, then the third: a, e, i, u."),
 SO(2,"Sentence order","Tap the words to make a sentence.",["The","tired","dog","slept","all","afternoon"],"The tired dog slept all afternoon."),
 SO(2,"Sentence order","Tap the words to make a sentence.",["Please","close","the","window","before","leaving"],"Please close the window before leaving."),
 SO(3,"Alphabetical order","Tap the words in alphabetical order.",["rabbit","rain","rainbow","raisin"],"rab, rain, rainb, rais."),
 SO(3,"Alphabetical order","Tap the words in alphabetical order.",["sheep","shell","ship","shirt"],"shee, shel, ship, shir."),
 SO(3,"Order of events","Tap in the order things happen.",["The seed is planted","A shoot appears","The plant grows flowers","Fruit forms"],"The life of a plant."),
 SO(3,"Order of events","Tap in the order things happen.",["Rain falls on the hills","A stream begins to flow","Streams join to form a river","The river reaches the sea"],"The journey of rain."),
 SO(3,"Order of events","Tap in the order things happen.",["Water evaporates","Clouds form","Rain falls","Rivers carry water back to the sea"],"The water cycle.")];

/* a fresh mix each time: [easy, medium, hard] */
const draw=(pool,counts)=>()=>counts.flatMap((n,k)=>shuf(pool.filter(x=>x.level===k+1)).slice(0,n)).map(x=>x.make());
const pool=(id,name,sub,list,counts=[3,3,2])=>({id,name,sub,make:draw(list,counts)});

addTopic({id:"asset-english",subject:"Asset",grade:"Class 5",title:"English",rounds:[
 passageRound("story","Story time","Read a story, then answer",stories),
 passageRound("poem","Poem corner","Rhymes, meaning, mood",poems),
 passageRound("facts","Fact files","Read to learn, then answer",facts),
 passageRound("posters","Posters and notices","Read the notice, find the facts",posters),
 passageRound("howto","How to…","Follow the steps",howtos),
 passageRound("cloze","Fill the gaps","Pick the word that fits",cloze),
 pool("words","Word power","Meanings, spelling, idioms",W,[3,3,2]),
 pool("grammar","Grammar and punctuation","Tenses, commas, apostrophes",G,[3,3,2]),
 pool("sort","Sort and order","Alphabet, events, sentences",SORT,[2,2,2])]});
})();
