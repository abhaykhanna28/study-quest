/* Asset > Maths. Practice in the style of the school ASSET Maths paper. Numbers are made fresh each time. */
(()=>{
const R_=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const uniq=a=>[...new Set(a)];
const mk=(level,skill,q,right,wrongs,why)=>{
  right=String(right);
  let w=uniq(wrongs.map(String)).filter(x=>x!==right);
  while(w.length<3)w.push(String(+right+R_(1,9)*(w.length+1)));
  return Object.assign(choice(q,"",shuf([right,...uniq(w).slice(0,3)]),right,why),{level,skill});
};
const fr=(n,d)=>`${n}/${d}`;
const gens={
place:[
 ()=>{const a=R_(2,9),b=R_(1,9),c=R_(1,9),n=a*1000+b*100+c;return mk(1,"Place value",`What number is ${a} thousands, ${b} hundreds and ${c} ones?`,n,[a*100+b*10+c,a*1000+c*100+b,n+10],`${a*1000} + ${b*100} + ${c} = ${n}`)},
 ()=>{const n=R_(1200,9800);const t=Math.floor(n/1000);return mk(1,"Place value",`In the number ${n}, what is the value of the digit ${t}?`,t*1000,[t*100,t,t*10],`It is in the thousands place.`)},
 ()=>{const n=R_(1100,9900);const r=Math.round(n/100)*100;return mk(2,"Rounding",`Round ${n} to the nearest hundred.`,r,[r+100,r-100,Math.round(n/10)*10],`Look at the tens digit to round.`)},
 ()=>{const a=R_(300,900);return mk(1,"Mental maths",`${a+100} − 99 = ?`,a+1,[a,a+2,a-1],`Take 100 and add 1 back.`)},
 ()=>{const a=R_(2,9)*100+R_(1,9)*10;return mk(2,"Mental maths",`${a} + 200 − 30 = ?`,a+170,[a+230,a+200,a+30],`+200 then −30 = +170.`)},
 ()=>{const a=R_(2,7)*100+R_(1,9)*10+R_(1,9);return mk(3,"Place value",`Which number is the SMALLEST that can be made from the digits ${String(a).split("").join(", ")} using each once?`,String(a).split("").sort().join("").replace(/^0+/,""),[String(a).split("").sort().reverse().join(""),a,String(a+11)],`Put the smallest digit first.`)}],
operate:[
 ()=>{const a=R_(1200,4800),b=R_(1200,4800);return mk(1,"Column addition",`${a} + ${b} = ?`,a+b,[a+b+100,a+b-10,a+b+1000],`Add column by column and carry.`)},
 ()=>{const a=R_(5000,9000),b=R_(1200,4800);return mk(2,"Subtraction",`${a} − ${b} = ?`,a-b,[a-b+100,a-b-100,a+b],`Subtract, borrowing when needed.`)},
 ()=>{const a=R_(11,19),b=R_(11,19)*10;return mk(2,"Multiplication",`${a} × ${b/10} × 10 = ?`,a*b,[a*b/10,a*b*10,a*b+10],`Multiply, then times 10.`)},
 ()=>{const d=R_(2,9),a=R_(30,99);return mk(2,"Division",`${a*d} ÷ ${d} = ?`,a,[a+1,a-1,a*d],`Think of the ${d} times table.`)},
 ()=>{const m=R_(2,5)*100;return mk(2,"Multiples",`${m} × 11 = ?`,m*11,[m*10,m*12,m*11+10],`Multiply by 10 and add one more ${m}.`)},
 ()=>{const x=R_(5,12)*4;return mk(3,"Number puzzle",`A number divided by 4 is ${x}. What is the number divided by 2?`,x*2,[x,x*4,x*2+4],`The number is ${x*4}; half of it is ${x*2}.`)},
 ()=>{const a=R_(20,70);return mk(3,"Number puzzle",`I think of a number, double it and add ${a}. I get ${a*3}. What is my number?`,a,[a*2,a+10,a*3],`Double = ${a*2}, so the number is ${a}.`)}],
fractions:[
 ()=>{const n=R_(2,9)*4;return mk(1,"Fractions of amounts",`What is 1/4 of ${n*4}?`,n,[n*2,n*4,n/2],`Divide by 4.`)},
 ()=>{const n=R_(2,9)*40;return mk(2,"Fractions of amounts",`What is 3/4 of ${n}?`,n/4*3,[n/4,n/2,n/4*3+10],`Find 1/4, then times 3.`)},
 ()=>{const t=R_(3,9)*8;return mk(1,"Fractions of amounts",`${t} sandwiches are cut. Aman eats half. How many are left?`,t/2,[t/4,t,t/2+2],`Half of ${t} is ${t/2}.`)},
 ()=>{return mk(1,"Fraction facts","Which is the biggest fraction?","1/2",["1/3","1/4","1/8"],"The smaller the bottom number, the bigger each piece.")},
 ()=>{const q=R_(3,9)*10;return mk(3,"Pie chart",`A circle is split in four equal parts. One part shows ${q} students. How many students are in the whole circle?`,q*4,[q*2,q*3,q+4],`${q} × 4 = ${q*4}.`)},
 ()=>{const s=R_(2,6)*10;return mk(3,"Fraction reasoning",`Half the animals on a farm are sheep (${s}). One quarter are cows. How many cows are there?`,s/2,[s,s/4,s*2],`Total = ${s*2}; a quarter is ${s/2}.`)},
 ()=>{return mk(2,"Fraction facts","Which fraction is the same as 2/4?","1/2",["1/4","3/4","2/3"],"Divide top and bottom by 2.")}],
money:[
 ()=>{const p=R_(12,48)*5,pay=Math.ceil((p+5)/50)*50;return mk(1,"Money",`A book costs ₹${p}. Sana pays with ₹${pay}. How much change does she get?`,pay-p,[pay-p+5,pay+p,p-pay+100],`${pay} − ${p} = ${pay-p}.`)},
 ()=>{const a=R_(4,9)*25;return mk(2,"Money",`Ravi had ₹${a}. He doubled his money by selling toys. How much does he have now?`,a*2,[a+a/2,a*3,a+25],`Double of ${a} is ${a*2}.`)},
 ()=>{const p=R_(2,9)*6,n=R_(3,6);return mk(2,"Money",`One pen costs ₹${p}. How much do ${n} pens cost?`,p*n,[p+n,p*n+p,p*(n-1)],`${p} × ${n}.`)},
 ()=>{const a=R_(2,9)*50,b=R_(2,9)*50;return mk(2,"Money",`Maya spent ₹${a} on Monday and ₹${b} on Tuesday. How much did she spend altogether?`,a+b,[a+b+50,a+b-50,Math.abs(a-b)],`Add the two amounts.`)},
 ()=>{const k=R_(2,9)*50;return mk(3,"Weights",`An elephant weighs ${k*10+450} kg and a rhino weighs ${k*5+100} kg. How much heavier is the elephant?`,k*10+450-k*5-100,[k*10+450+k*5+100,k*5+350,k*10],`Subtract the smaller weight.`)}],
shapes:[
 ()=>mk(1,"Shapes","How many faces does a cube have?",6,[4,8,12],"A cube has 6 square faces."),
 ()=>mk(1,"Shapes","How many corners (vertices) does a cube have?",8,[6,12,4],"A cube has 8 corners."),
 ()=>mk(1,"Shapes","How many edges does a cube have?",12,[6,8,10],"A cube has 12 edges."),
 ()=>mk(2,"Symmetry","How many lines of symmetry does a square have?",4,[1,2,8],"Two through the middle of sides and two diagonals."),
 ()=>mk(2,"Symmetry","Which letter has a vertical line of symmetry?","A",["F","G","R"],"Fold A down the middle and both sides match."),
 ()=>{const n=R_(3,6);return mk(2,"Triangles",`How many triangles are in a row of ${n} triangles drawn side by side, without counting bigger ones?`,n,[n+1,n*2,n-1],`One for each small triangle.`)},
 ()=>{const s=R_(3,9);return mk(2,"Perimeter",`A square has sides of ${s} cm. What is its perimeter?`,s*4,[s*2,s*s,s+4],`4 sides × ${s}.`)},
 ()=>{const l=R_(4,12),w=R_(2,l-1);return mk(3,"Perimeter",`A rectangle is ${l} cm long and ${w} cm wide. What is its perimeter?`,2*(l+w),[l*w,l+w,2*l+w],`Add all four sides: 2 × (${l} + ${w}).`)},
 ()=>{const s=R_(3,8);return mk(3,"Area",`A square tile has sides of ${s} cm. What is its area in square cm?`,s*s,[s*4,s*2,s+s+s],`Area = ${s} × ${s}.`)}],
measure:[
 ()=>{const h=R_(20,30)*4;return mk(1,"Time",`A film starts at 3:45 p.m. and lasts ${h/4} minutes. At what time does it end?`,(()=>{let m=45+h/4,H=3+Math.floor(m/60);m%=60;return `${H}:${String(m).padStart(2,"0")} p.m.`})(),["4:45 p.m.","4:00 p.m.","5:00 p.m."],`Add the minutes to 3:45 and carry over the hour.`)},
 ()=>mk(1,"Measurement","Which unit is best for measuring the length of a classroom?","metres",["millimetres","kilograms","litres"],"A classroom is a few metres long."),
 ()=>mk(1,"Measurement","How many millilitres are in 1 litre?",1000,[100,10,500],"1 L = 1000 mL."),
 ()=>mk(1,"Measurement","How many centimetres are in 1 metre?",100,[10,1000,50],"1 m = 100 cm."),
 ()=>{const h=R_(2,6)*10;return mk(2,"Estimation",`A table is about ${h*2} cm tall. A chair seat is half of that. About how tall is the chair seat?`,h,[h*2,h/2,h*4],`Half of ${h*2} is ${h}.`)},
 ()=>{const a=R_(2,7);return mk(2,"Measurement",`A jug holds ${a} litres. How many millilitres is that?`,a*1000,[a*100,a*10,a],`${a} × 1000.`)},
 ()=>{const k=R_(3,9);return mk(3,"Pictograph",`In a pictograph each apple picture stands for 500 fruits. A row shows ${k} apples. How many fruits is that?`,k*500,[k*50,k*5,k*100],`${k} × 500.`)},
 ()=>{const a=R_(2,9);return mk(3,"Measurement",`A ribbon is ${a} m 30 cm long. Which is the BEST estimate of its length in cm?`,`About ${a*100+30} cm`,[`About ${a*10} cm`,`About ${a*1000} cm`,`About ${a} cm`],`${a} m is ${a*100} cm.`)}],
logic:[
 ()=>{const d=R_(2,5)*5,s=R_(1,4)*5;return mk(1,"Patterns",`What comes next? ${s}, ${s+d}, ${s+2*d}, ${s+3*d}, ?`,s+4*d,[s+4*d+1,s+3*d,s+5*d],`The pattern adds ${d}.`)},
 ()=>{const a=R_(2,6)*3;return mk(2,"Patterns",`What comes next? ${a}, ${a*2}, ${a*3}, ${a*4}, ?`,a*5,[a*4+1,a*6,a*5+3],`Adding ${a} each time.`)},
 ()=>{const d=R_(3,9);const s=R_(5,20);return mk(2,"Patterns",`Find the missing number: ${s}, ${s+d}, ${s+2*d}, ___ , ${s+4*d}`,s+3*d,[s+3*d+1,s+2*d,s+4*d],`The gap is ${d}.`)},
 ()=>{const g=R_(2,5);return mk(2,"Reasoning",`${g*5} marbles are shared equally between 5 bowls. How many are in each bowl?`,g,[g*5,g+5,g+1],`${g*5} ÷ 5.`)},
 ()=>{const a=R_(2,9),b=R_(2,9);return mk(3,"Reasoning",`Which two numbers have the sum ${a+b} and product ${a*b}?`,`${a} and ${b}`,[`${a+1} and ${b}`,`${a} and ${b+1}`,`${a+b} and 1`],`${a} + ${b} = ${a+b}, ${a} × ${b} = ${a*b}.`)},
 ()=>{const n=R_(3,6);return mk(3,"Reasoning",`${n} friends each shake hands once with every other friend. How many handshakes are there?`,n*(n-1)/2,[n*n,n*(n-1),n+n],`${n} × ${n-1} ÷ 2.`)},
 ()=>mk(1,"Directions","If you face north and turn right, which way do you face?","East",["West","South","North"],"Right of north is east."),
 ()=>mk(2,"Directions","You face east and turn around to face the opposite way. Which direction do you face?","West",["North","South","East"],"Opposite of east is west."),
 ()=>mk(3,"Directions","Starting facing north, you turn right, then right again, then left. Which way do you face?","East",["North","South","West"],"N → E → S → E.")]};

const draw=(list,counts)=>()=>{const out=[];const by=[1,2,3].map(l=>[]);
 for(let i=0;i<60&&out.length<counts.reduce((a,b)=>a+b,0);i++){const q=list[R_(0,list.length-1)]();by[q.level-1].push(q);}
 const seen=new Set();return counts.flatMap((n,k)=>by[k].filter(q=>!seen.has(q.q)&&seen.add(q.q)).slice(0,n));};
const round=(id,name,sub,counts=[3,3,2])=>({id,name,sub,make:draw(gens[id],counts)});
addTopic({id:"asset-maths",subject:"Asset",grade:"Class 5",title:"Maths",rounds:[
 round("place","Numbers and place value","Place value, rounding, mental maths"),
 round("operate","Add, subtract, multiply, divide","Sums, products, puzzles"),
 round("fractions","Fractions","Fractions of amounts, pie charts"),
 round("money","Money and weights","Change, totals, doubles"),
 round("shapes","Shapes and symmetry","Faces, edges, perimeter, area"),
 round("measure","Measure and time","Length, litres, clocks, pictographs"),
 round("logic","Patterns and directions","Patterns, reasoning, turns")]});
})();
