/* Maths > Decimals. One file per topic: register it with addTopic(). */
(()=>{
/* ---- question makers ---- */
const names=["ones","tenths","hundredths","thousandths"];
function placeQ(){const ds=shuf([1,2,3,4,5,6,7,8,9]).slice(0,6),s=ds.slice(0,3).join("")+"."+ds.slice(3).join(""),i=R(0,5),pl=["hundreds","tens","ones","tenths","hundredths","thousandths"],e=[2,1,0,-1,-2,-3][i];
 const val=e>=0?String(ds[i]*10**e):D(ds[i],-e);
 return pick([
  ()=>choice(`In ${s}, what is the <b>place</b> of the digit ${ds[i]}?`,"",pl,pl[i],"Count outwards from the decimal point."),
  ()=>typed(`In ${s}, write the <b>place value</b> of ${ds[i]} as a decimal or number.`,"",v=>same(num(v),Number(val)),val,`${ds[i]} is in the ${pl[i]} place.`)])()}
function expandQ(){const a=R(1,9),b=R(1,9),c=R(1,9),d=R(1,9),n=a*1000+b*100+c*10+d;return value("Write as a decimal",big(`${a} + ${D(b,1)} + ${D(c,2)} + ${D(d,3)}`),n,3,"Put each digit in its own place.")}
function describeQ(){const h=R(1,9),t=R(0,9),o=R(1,9),a=R(1,9),c=R(1,9),n=h*100000+t*10000+o*1000+a*100+c;return value(`Write the number: ${h} hundreds, ${t} tens, ${o} ones, ${a} tenths, 0 hundredths and ${c} thousandths.`,"",n,3,"The empty hundredths place needs a 0.")}
function nameQ(){const w=R(2,9),f=nz(1001,9999),s=D(w*10000+f,4,true),u=["ten thousandths","thousandths","hundredths"];return choice(`How do you read the decimal part of ${s} in the number name?`,"",u.map(x=>`${f} ${x}`),`${f} ten thousandths`,"Four digits after the point means ten thousandths.")}
function sumDecQ(){const h=R(1,9),o=R(1,9),a=R(1,9),b=R(1,9);return value("Write as a decimal",big(`${h*100} + ${o} + ${D(a,1)} + ${D(b,2)}`),h*10000+o*100+a*10+b,2,"There are no tens, so write 0 in the tens place.")}
function toFracQ(){const w=pick([0,3,7,12,18]),p=pick([2,3]),n=p===2?nz(11,99):pick([72,405,125,8,36,625,48,225,375,16,904]),g=gcd(n,10**p);return mixed(`Write as a ${w?"mixed number":"fraction"} in lowest form`,big(D(w*10**p+n,p)),w,n/g,10**p/g,`${F(n,10**p)}, then divide top and bottom by ${g}.`)}
function fracDecQ(){const d=pick([4,5,8,20,25,50]);let n;do n=R(1,d*2-1);while(gcd(n,d)!==1);const m=1000/d;return value("Convert to a decimal",big(F(n,d)),n*m,3,`Make the bottom 10, 100 or 1000: multiply top and bottom by ${d===8?125:100/d}.`)}
function padQ(){const p=pick([1,2,3]),n=nz(1,10**(p+1)*2),ans=D(n*10**(4-p),4,true);return typed("Write with <b>four</b> decimal places",big(D(n,p)),s=>/^\d+\.\d{4}$/.test(s)&&same(+s,+ans),ans,"Add zeros at the END. Zeros at the end don't change the value; zeros in the middle do.")}
function equalQ(){const [v,fr,w]=pick([["0.5",[1,2],"half"],["0.25",[1,4],"a quarter"],["0.75",[3,4],"three quarters"],["0.2",[1,5],"one fifth"]]),n=Math.round(v*100);return multi(`${v} is equal to… (more than one answer)`,"",shuf([[F(...fr),true],[w,true],[F(n,1000),false],[`${String(n).replace(/0$/,"")} wholes`,false]]),`${v} = ${F(n,100)} = ${F(...fr)}`)}
let eqF=()=>twoFracs(pick([2,4,6,8,5]));
function tfQ(){const a=R(1,9),b=R(1,9),c=R(1,9),[x,y,t]=pick([[`${a}.${b}0`,`${a}.${b}`,true],[`${a}.0${b}0`,`${a}.0${b}`,true],[`0.${a}0${c}`,`0.${a}${c}`,false],[`${a}.0${b}`,`${a}.${b}`,false]]);return choice("True or false?",big(`${x} = ${y}`),["True","False"],t?"True":"False","Only zeros at the very end can be removed.")}
function cmpQ(){const w=R(0,14),a=R(1,9),b=R(1,9),[x,y]=shuf(pick([[w*1000+a*100+b,w*1000+a*100+b*10],[w*1000+a*100+b*10,w*1000+b*100+a*10],[w*1000+a*100,w*1000+a*100],[w*1000+a*10+b,w*1000+b*10+a]]));return choice("Which sign goes in the box?",big(`${D(x,3,x===y)} ☐ ${D(y,3)}`),["&gt;","&lt;","="],x>y?"&gt;":x<y?"&lt;":"=","Give both the same number of decimal places, then compare.")}
function orderQ(){const a=R(1,8),b=pick([6,7,8,9].filter(x=>x!==a)),w=pick([0,2,6,9]),v=[w*1000+b*10,w*1000+b*100+b,w*1000+b*10+b,w*1000+b*100],asc=!R(0,1);return order(`Arrange in <b>${asc?"ascending":"descending"}</b> order`,shuf(v),asc,"Write every number with three decimal places first.")}
function roundQ(kind){const [label,unit]={whole:["whole number",10000],tenth:["tenth",1000],hund:["hundredth",100],ten:["ten",100000]}[kind||pick(["whole","tenth","hund","ten"])];const n=nz(120001,989999),r=Math.round(n/unit)*unit;return value(`Round to the nearest <b>${label}</b>`,big(D(n,4)),r,4,label==="ten"?"Nearest ten means 10, 20, 30… Look at the ones digit.":"Look at the next digit: 5 or more rounds up.")}
function possibleQ(){const t=R(21,189);return typed(`A number rounds to ${D(t,1)} (one decimal place). Give one possible number with <b>three</b> decimal places.`,"",s=>/^\d+\.\d{3}$/.test(s)&&Math.floor((Math.round(+s*1000)+50)/100)===t,"for example "+D(t*100-37,3,true),`Anything from ${D(t*100-50,3,true)} to ${D(t*100+49,3,true)} works.`)}
function regroupQ(){const t=R(2,9),u=R(11,19),c=R(1,9);return value(`Write as a decimal: ${t} tens, ${u} tenths and ${c} thousandths`,"",t*10000+u*100+c,3,"10 tenths make 1 one, so regroup first.")}
function easyOpQ(){let a=R(21,89),b=R(11,19);const plus=R(0,1);return value("Calculate",big(`${D(a,1)} ${plus?"+":"−"} ${D(b,1)}`),plus?a+b:a-b,1,"Line up the decimal points.")}
function midQ(){const a=R(11,88),gap=pick([1,3,5]);return value(`What number is exactly <b>halfway</b> between ${D(a,1)} and ${D(a+gap,1)} on a number line?`,"",a*10+gap*5,2,"Write both with two decimal places, then find the middle.")}
function reasonQ(){const a=R(5,9),b=R(1,a-2),c=R(1,9),y=`0.${b}${c}`,right=`0.${a} = 0.${a}0, and ${a}0 hundredths is more than ${b}${c} hundredths`;return choice(`Which reason shows that 0.${a} is bigger than ${y}?`,"",shuf([right,`${y} has more digits, so it must be smaller`,`${a} comes after ${b}${c} when you count`]),right,"Give both numbers the same number of decimal places.")}
function proveQ(){const a=R(2,9),b=R(1,9),right=`${a}.${b} × 10 = ${a}${b}, not ${a}.${b}0`;return choice("A student says: to multiply by 10, just put a 0 at the end. Which example proves this is wrong?","",shuf([right,`${a}${b} × 10 = ${a}${b}0`,`${a}0 × 10 = ${a}00`]),right,"Try the rule on a number with a decimal point.")}
const tip="Line up the decimal points and fill gaps with zeros.";
function subQ(){const a=R(0,1)?R(40,120)*1000:R(400,1200)*100,b=nz(10001,a-1000);return value("Calculate",big(`${D(a,3)} − ${D(b,3)}`),a-b,3,tip)}
function addQ(){const a=nz(1001,9999),b=R(11,199)*100,c=nz(11,99);return value("Calculate",big(`${D(a,3)} + ${D(b,3)} + ${D(c,3)}`),a+b+c,3,tip)}
function mulQ(){const [a,pa]=pick([[nz(101,999),3],[nz(1001,1999),2],[nz(101,999),2]]),b=nz(2,39);return value("Multiply",big(`${D(a,pa)} × ${D(b,1)}`),a*b,pa+1,"Multiply as whole numbers, then count the total decimal places.")}
function tensQ(kind){const k=pick([10,100,1000]),n=nz(101,9999),why=`× makes it bigger, ÷ makes it smaller. Move digits ${String(k).length-1} place(s).`;kind=kind??R(0,3);const q=tensKind(kind,k,n,why);q.level=kind===0?1:2;return q}
function tensKind(kind,k,n,why){
 if(kind===0)return value("Fill in the blank",big(`${D(n,3)} × ${k} = ?`),n*k,3,why);
 if(kind===1)return value("Fill in the blank",big(`${D(n,2)} ÷ ${k} = ?`),n*1000/k,5,why);
 if(kind===2)return value("Fill in the blank",big(`? × ${D(n,2)} = ${D(n*k,2)}`),k,0,why);
 return value("Fill in the blank",big(`? ÷ ${k} = ${D(n,3)}`),n*k,3,"Work backwards: multiply the answer by "+k+".")}
function divQ(kind){kind=kind??R(0,3);const q=divKind(kind);q.level=kind===1?2:3;return q}
function divKind(kind){
 if(kind===0){const d=pick([4,8]);let n;do n=R(30,99);while(n%d===0);return value("Divide. Give a decimal answer (no remainder).",big(`${n} ÷ ${d}`),n*1000/d,3,"When there is a remainder, put a decimal point, add zeros and keep dividing.")}
 if(kind===1){const d=R(3,9),q=nz(31,299);return value("Divide",big(`${D(q*d,1)} ÷ ${d}`),q,1,"Keep the decimal point directly above.")}
 if(kind===2){const d=pick([4,6,7,8]),q=nz(51,499);return value("Divide",big(`${D(q*d,2)} ÷ ${D(d,1)}`),q,1,"Multiply both numbers by 10 so you divide by a whole number.")}
 const d=pick([12,24,36]),q=pick([15,25,35,45]);return value("Divide",big(`${D(q*d,5)} ÷ ${D(d,1)}`),q,4,"Make the divisor whole, then keep going until the remainder is 0.")}
const money=n=>"₹"+D(n,2,true);
const words=[
 ()=>{const a=R(95,200),b=nz(1001,8999);return value(`A rope is ${D(a,1)} m long. A piece of ${D(b,3)} m is cut off. How much rope is left?`,"",a*100-b,3,"Subtract.","m")},
 ()=>{const a=R(400,900)*5,b=R(300,700)*5,c=R(200,400)*5;return value(`Kabir buys three items costing ${money(a)}, ${money(b)} and ${money(c)}. Find the total cost.`,"",a+b+c,2,"Add.","rupees")},
 ()=>{const a=R(250,700)*5,k=R(4,9);return value(`A pen box costs ${money(a)}. Find the cost of ${k} boxes.`,"",a*k,2,"Multiply, then put the decimal point back.","rupees")},
 ()=>{const k=pick([4,5,6,8]),q=pick([125,150,175,225,250,350]);return value(`${D(q*k,2)} litres of lassi is poured equally into ${k} jugs. How much is in each jug?`,"",q,2,"Divide, and check where the decimal point goes.","litres")},
 ()=>{const k=pick([8,16,4]),kg=R(3,9)*k+k/2+1;return value(`${kg} kg of atta is packed equally into ${k} bags. How much is in each bag?`,"",kg*10000/k,4,"Keep dividing after the decimal point.","kg")},
 ()=>{const a=pick([125,150,200]),b=nz(201,899);return value(`A flask holds ${D(a,2)} litres. Tara drinks ${D(b,3)} litres. How much is left?`,"",a*10-b,3,"Write both with three decimal places, then subtract.","litres")},
 ()=>{const p=R(3,9),k=R(6,15);return value(`A ${D(p*k,1)} m ribbon is cut into pieces ${D(p,1)} m long. How many pieces?`,"",k,0,"Multiply both by 10, then divide.","pieces")},
 ()=>{const a=nz(101,499),b=R(11,49),c=nz(1001,5999);return value(`A cyclist rides ${D(a,2)} km, ${D(b,1)} km and ${D(c,3)} km on three days. How far altogether?`,"",a*10+b*100+c,3,tip,"km")}];
const whys=()=>{const a=R(2,9),b=R(1,9),c=R(3,8);return shuf([
 explain(`Explain why ${a}.${b}, ${a}.${b}0 and ${a}.${b}00 have the same value.`,`Zeros at the end add no extra tenths, hundredths or thousandths. All three are ${a} ones and ${b} tenths.`),
 explain(`A student says 0.${c-1}8 is greater than 0.${c} because ${c-1}8 is greater than ${c}. Why is the student wrong?`,`0.${c} = 0.${c}0, which is ${c}0 hundredths. 0.${c-1}8 is only ${c-1}8 hundredths. Compare the same place values.`),
 explain(`Is 0.0${b} the same as 0.${b}? Explain.`,`No. In 0.${b} the ${b} means tenths. In 0.0${b} it means hundredths, which is ten times smaller.`)])};

/* skill names feed the report card */
/* level = stars for getting it right first time: 1 easy, 2 medium, 3 hard */
const tag=(skill,level,f)=>(...a)=>{const q=f(...a);q.skill=skill;q.level=q.level||level;return q};
placeQ=tag("Place value",1,placeQ);
expandQ=tag("Expanded form",2,expandQ);
describeQ=tag("Writing numbers",2,describeQ);
nameQ=tag("Number names",1,nameQ);
sumDecQ=tag("Expanded form",2,sumDecQ);
toFracQ=tag("Decimal to fraction",3,toFracQ);
fracDecQ=tag("Fraction to decimal",2,fracDecQ);
padQ=tag("Four decimal places",1,padQ);
equalQ=tag("Equal values",1,equalQ);
eqF=tag("Equivalent fractions",2,eqF);
tfQ=tag("True or false",1,tfQ);
cmpQ=tag("Comparing",1,cmpQ);
orderQ=tag("Ordering",2,orderQ);
roundQ=tag("Rounding",2,roundQ);
possibleQ=tag("Rounding backwards",3,possibleQ);
subQ=tag("Subtraction",2,subQ);
addQ=tag("Addition",2,addQ);
mulQ=tag("Multiplication",3,mulQ);
tensQ=tag("× and ÷ by 10, 100, 1000",2,tensQ);
divQ=tag("Division",3,divQ);
const baseLine=line,numberLine=read=>{const q=baseLine(read);q.level=read?1:2;q.skill="Number line";return q};
regroupQ=tag("Writing numbers",3,regroupQ);
easyOpQ=tag("Addition and subtraction",1,easyOpQ);
midQ=tag("Number line",3,midQ);
reasonQ=tag("Explaining why",2,reasonQ);
proveQ=tag("Explaining why",3,proveQ);
/* one level per story, in the order above */
words.forEach((f,i)=>words[i]=tag("Word problems",[2,1,1,2,3,2,3,3][i],f));
const whysTagged=()=>whys().map(q=>Object.assign(q,{skill:"Explaining why",level:1}));
const rounds=[
 {id:"tricky",name:"⚡ Tricky spots",sub:"The sneaky ones. Slow and steady!",make:()=>shuf([padQ(),padQ(),roundQ("ten"),roundQ("ten"),tensQ(1),tensQ(3),eqF(),divQ(0),divQ(3),words[3](),words[5](),whysTagged()[0]])},
 {id:"place",name:"Place value",sub:"Places, expanded form, number names",make:()=>[placeQ(),placeQ(),regroupQ(),expandQ(),sumDecQ(),describeQ(),nameQ(),placeQ()]},
 {id:"frac",name:"Fractions ↔ decimals",sub:"Lowest form and four decimal places",make:()=>[toFracQ(),toFracQ(),toFracQ(),fracDecQ(),fracDecQ(),fracDecQ(),eqF(),equalQ(),padQ(),padQ()]},
 {id:"compare",name:"Compare and round",sub:"True/false, signs, ordering, rounding",make:()=>[tfQ(),tfQ(),cmpQ(),cmpQ(),orderQ(),orderQ(),roundQ("whole"),roundQ("tenth"),roundQ("hund"),roundQ("ten"),possibleQ()]},
 {id:"ops",name:"Add, subtract, multiply",sub:"Use the rough work space",make:()=>[easyOpQ(),easyOpQ(),addQ(),subQ(),mulQ(),mulQ()]},
 {id:"div",name:"×÷ 10s and division",sub:"Where does the point go?",make:()=>[tensQ(0),tensQ(1),tensQ(2),tensQ(3),tensQ(),divQ(0),divQ(1),divQ(2),divQ(3)]},
 {id:"line",name:"Number line",sub:"Read it and plot it",make:()=>[numberLine(true),numberLine(false),midQ(),numberLine(true),numberLine(false),midQ()]},
 {id:"words",name:"Word problems",sub:"Eight real-life puzzles",make:()=>words.map(f=>f())},
 {id:"why",name:"Explain why",sub:"Think like a teacher",make:()=>[...whysTagged().slice(0,2),reasonQ(),proveQ()]}];

addTopic({id:"decimals",subject:"Maths",grade:"Class 5",title:"Decimals",rounds});
})();
