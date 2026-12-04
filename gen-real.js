/* VŠP: generators of analytical tasks by the types of real Scio 2026 papers (new numbers each time) */
(function(){
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
const F=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`;
const nf=x=>{const r=Math.round(x*100)/100;return String(r).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g," ")};
const fr=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?String(p).replace("-","−"):(p<0?"−":"")+F(Math.abs(p),q)};
const CMPO=["Hodnota vľavo je väčšia než hodnota vpravo.","Hodnota vpravo je väčšia než hodnota vľavo.","Hodnota vpravo je rovnaká ako hodnota vľavo.","Nie je možné jednoznačne určiť, ktorá hodnota je väčšia."];
const SUFO=["Každé tvrdenie je samo osebe dostačujúce.","Práve jedno z tvrdení je samo osebe dostačujúce.","Obe tvrdenia dohromady sú dostačujúce, ale ani jedno z tvrdení nie je samo osebe dostačujúce.","Ani obe tvrdenia dohromady nie sú dostačujúce."];
const cq=(info,l,r)=>(info?info+"\n":"")+`<b>vľavo:</b> ${l}\n<b>vpravo:</b> ${r}`;
const cmpA=(L,R)=>Math.abs(L-R)<1e-9?2:L>R?0:1;
const CMP=(q,a,ru,en)=>({c:"cmp",q,o:CMPO,a,e:{ru,en}});
const sufA=(s1,s2,both)=>s1&&s2?0:(s1||s2)?1:both?2:3;
const SUF=(q,s1,s2,both,ru,en)=>({c:"suf",q,o:SUFO,a:sufA(s1,s2,both),e:{ru,en}});
// numeric options: correct + distractors, sorted ascending like in the real test
function num(c,q,val,cands,fmt,ru,en){const seen=new Set([fmt(val)]);const d=[];for(const x of shuf(cands)){const s=fmt(x);if(!seen.has(s)&&isFinite(x)&&x>0){seen.add(s);d.push(x)}if(d.length===3)break}
 if(d.length<3)return null;const all=[val,...d].sort((a,b)=>a-b);return {c,q,o:all.map(fmt),a:all.indexOf(val),e:{ru,en}}}
function txt(c,q,correct,wrong,ru,en){const o=shuf([correct,...wrong.slice(0,3)]);if(new Set(o).size<4)return null;return {c,q,o,a:o.indexOf(correct),e:{ru,en}}}
const gu=n=>n===1?"bude 1 guľôčka":n<5?`budú ${n} guľôčky`:`bude ${n} guľôčok`;
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};

const cmp=[
 ()=>{const k=pick([2,3,4,5]);const cnt={2:9,3:90,4:90,5:900}[k];const w={2:"dvojciferných",3:"trojciferných",4:"štvorciferných",5:"päťciferných"}[k];const R=pick([cnt,cnt+pick([-10,10,1,-1]),cnt*pick([1,1.1])].map(Math.round));
  return CMP(cq("Ako symetrické číslo označme každé číslo, ktoré nekončí nulou a čítané sprava doľava má rovnakú hodnotu ako pri čítaní zľava doprava.",`počet kladných ${w} symetrických čísel`,String(R)),cmpA(cnt,R),
  `Симметричное число задается первой половиной цифр: первая цифра 1–9, остальные 0–9. ${k}-значных: ${cnt}. Справа ${R}.`,`A symmetric number is fixed by its first half: first digit 1–9, the rest 0–9. ${k}-digit ones: ${cnt}. Right: ${R}.`)},
 ()=>{const d=ri(1,9);const big=Math.random()<.5;const ps=[];for(let n=d*10;n<d*10+10;n++)if(isPrime(n))ps.push(n);if(!ps.length)return null;const L=big?ps[ps.length-1]:ps[0];
  const opts=[[101,3,"tretina najmenšieho kladného trojciferného prvočísla"],[97,2,"polovica najväčšieho kladného dvojciferného prvočísla"],[101,4,"štvrtina najmenšieho kladného trojciferného prvočísla"],[11,1,"najmenšie kladné dvojciferné prvočíslo"]];const [p,q,t]=pick(opts);const R=p/q;
  const lt=`${big?"najväčšie":"najmenšie"} kladné dvojciferné prvočíslo, ktorého prvá číslica zľava je ${d}`;const sw=Math.random()<.5;
  return CMP(cq("",sw?t:lt,sw?lt:t),sw?cmpA(R,L):cmpA(L,R),`Это число ${L}. Другая сторона: ${p}/${q} ≈ ${nf(R)}.`,`That number is ${L}. Other side: ${p}/${q} ≈ ${nf(R)}.`)},
 ()=>{const pairs=[[70,35],[60,40],[40,60],[25,75],[30,45],[80,20],[50,75],[20,30]];const [p,q]=pick(pairs);const r=p/q;// y=r·x
  const A=ri(1,9),B=ri(1,9);const L=A,R=B*r;
  return CMP(cq(`Čísla x a y sú kladné.\n${p} % z x má rovnakú hodnotu ako ${q} % z y.`,`${A}x`,`${B}y`),cmpA(L,R),`${p}x = ${q}y → y = ${nf(r)}x. Справа ${B}y = ${nf(R)}x, слева ${A}x.`,`${p}x = ${q}y → y = ${nf(r)}x. Right ${B}y = ${nf(R)}x, left ${A}x.`)},
 ()=>{let r1=ri(-5,8),r2=ri(-5,9);if(r1===r2)return null;const s=r1+r2,p=r1*r2;const eq=`x² ${s>0?"− "+s+"x":s<0?"+ "+(-s)+"x":""} ${p>=0?"+ "+p:"− "+(-p)} = 0`.replace(/\s+/g," ");
  const kind=pick(["priemer","súčet","súčin"]);const L=kind==="priemer"?s/2:kind==="súčet"?s:p;const R=Math.round(L)+pick([-1,0,1]);
  const lt=kind==="priemer"?`aritmetický priemer koreňov rovnice ${eq}`:`${kind} koreňov rovnice ${eq}`;
  return CMP(cq("",lt,String(R).replace("-","−")),cmpA(L,R),`Корни ${r1} и ${r2} (по Виету: сумма ${s}, произведение ${p}). Слева ${nf(L)}, справа ${R}.`,`Roots ${r1} and ${r2} (Vieta: sum ${s}, product ${p}). Left ${nf(L)}, right ${R}.`)},
 ()=>{const Q=[["počet minút za týždeň",10080],["počet sekúnd v jednom dni",86400],["počet hodín v 365-dňovom roku",8760],["počet minút za šesť dní",8640],["počet sekúnd za tri hodiny",10800],["počet minút za dva týždne",20160],["počet hodín za päť týždňov",840],["počet minút za 14 hodín",840],["počet sekúnd za 2 hodiny a 24 minút",8640],["počet dní v 24 týždňoch",168],["počet hodín za týždeň",168],["počet minút za 3 dni",4320],["počet sekúnd za 72 minút",4320]];
  const [a,b]=shuf(Q);if(Math.max(a[1],b[1])/Math.min(a[1],b[1])>12)return null;
  return CMP(cq("",a[0],b[0]),cmpA(a[1],b[1]),`Слева ${nf(a[1])}, справа ${nf(b[1])}.`,`Left ${nf(a[1])}, right ${nf(b[1])}.`)},
 ()=>{const b=ri(4,12),w=ri(4,12);const n=b+w;const kind=pick([0,1]);let L,R,lt,rt;
  if(kind===0){lt="pravdepodobnosť, že vytiahneme dve biele guľôčky";rt="pravdepodobnosť, že vytiahneme najskôr bielu a potom čiernu guľôčku";L=w*(w-1);R=w*b}
  else{lt="pravdepodobnosť, že vytiahneme dve guľôčky rovnakej farby";rt="pravdepodobnosť, že vytiahneme dve guľôčky rôznej farby";L=w*(w-1)+b*(b-1);R=2*w*b}
  return CMP(cq(`Z vrecka s ${b} čiernymi a ${w} bielymi guľôčkami postupne náhodne vyberieme bez vrátenia dve guľôčky.`,lt,rt),cmpA(L,R),
  `Знаменатель у обеих одинаковый: ${n}·${n-1}. Сравниваем числители: ${L} и ${R}.`,`Both share the denominator ${n}·${n-1}. Compare numerators: ${L} and ${R}.`)},
 ()=>{const p=pick([10,20,25,30]),q=pick([20,40,50,60].filter(x=>x>p));if(!q)return null;const r=(100-p)/(100-q);// N=K·r
  const A=ri(2,4),B=ri(2,4);const L=A,R=B*r;const num=["","","dvoj","troj","štvor"];
  return CMP(cq(`Košeľa bola zlacnená zo svojej pôvodnej ceny o ${p} %, nohavice boli zlacnené zo svojej pôvodnej ceny o ${q} %. Po týchto zľavách stojí košeľa rovnako ako nohavice.`,`${num[A]}násobok pôvodnej ceny košele`,`${num[B]}násobok pôvodnej ceny nohavíc`),cmpA(L,R),
  `${(100-p)/100}·K = ${(100-q)/100}·N → N = ${nf(r)}·K. Слева ${A}K, справа ${nf(R)}K.`,`${(100-p)/100}·K = ${(100-q)/100}·N → N = ${nf(r)}·K. Left ${A}K, right ${nf(R)}K.`)},
 ()=>{const r1=pick([[6,1],[5,1],[4,1],[3,1],[2,1],[3,2],[5,3]]),r2=pick([[3,4],[1,1],[2,3],[4,5],[5,1],[3,1]]);const f=([a,b])=>a*b/((a+b)*(a+b));if(r1[0]*r2[1]===r1[1]*r2[0])return null;
  return CMP(cq(`Obdĺžnik ABCD má obvod x cm a dĺžky strán v pomere ${r1[0]} : ${r1[1]}.\nObdĺžnik KLMN má obvod x cm a dĺžky strán v pomere ${r2[0]} : ${r2[1]}.`,"obsah obdĺžnika ABCD","obsah obdĺžnika KLMN"),cmpA(f(r1),f(r2)),
  "При одинаковом периметре площадь больше у прямоугольника, стороны которого ближе друг к другу (ближе к квадрату). Можно проверить: стороны a·k и b·k, где 2(a+b)k = x.","With equal perimeters the rectangle closer to a square has the larger area. Check: sides a·k and b·k with 2(a+b)k = x.")},
 ()=>{const ops=[["x # y = "+F("x","y − x"),(x,y)=>x/(y-x)],["x # y = "+F("x + y","x − y"),(x,y)=>(x+y)/(x-y)],["x # y = x·y − x",(x,y)=>x*y-x],["x # y = x² − y",(x,y)=>x*x-y]];const [t,fn]=pick(ops);const a=ri(1,5),b=ri(1,5);if(a===b)return null;const L=fn(a,b),R=fn(b,a);
  return CMP(cq(`Operácia # je definovaná vzťahom ${t}.`,`${a} # ${b}`,`${b} # ${a}`),cmpA(L,R),`${a} # ${b} = ${nf(L)}, ${b} # ${a} = ${nf(R)}.`,`${a} # ${b} = ${nf(L)}, ${b} # ${a} = ${nf(R)}.`)},
 ()=>{const T=pick([
   ["Je daný pravouhlý trojuholník ABC s odvesnami a, b a preponou c.","obsah obdĺžnika so stranami a, c","obsah obdĺžnika so stranami b, c",3,"Сравниваем a и b — неизвестно, какой катет длиннее.","We compare a with b — which leg is longer is unknown."],
   ["Je daný pravouhlý trojuholník ABC s rôzne dlhými odvesnami a, b a preponou c.","obsah obdĺžnika so stranami a, b","obsah štvorca so stranou c",1,"c² = a² + b² ≥ 2ab > ab.","c² = a² + b² ≥ 2ab > ab."],
   ["Je daný pravouhlý trojuholník ABC s odvesnami a, b a preponou c.","a + b","c",0,"Неравенство треугольника: сумма двух сторон больше третьей.","Triangle inequality: two sides together exceed the third."],
   ["Platí 0 < x < 1.","x","x²",0,"Число между 0 и 1 при возведении в квадрат уменьшается.","A number between 0 and 1 shrinks when squared."],
   ["Platí x > 1.","x²","x³",1,"При x > 1 каждая следующая степень больше.","For x > 1 each higher power is larger."],
   ["Platí x ≠ 0.","x²","x",3,"x = 2: 4 > 2; x = 0,5: 0,25 < 0,5.","x = 2: 4 > 2; x = 0.5: 0.25 < 0.5."],
   ["x ≠ y, x a y sú nenulové.","x · y : "+F("y","x"),F("x","y")+" : (x · y)",3,"Слева x², справа 1/y² — зависит от чисел.","Left x², right 1/y² — depends on the numbers."],
   ["Čísla x a y sú kladné a x > y.",F("x","y"),F("y","x"),0,"Слева больше 1, справа меньше 1.","Left exceeds 1, right is below 1."]]);
  return CMP(cq(T[0],T[1],T[2]),T[3],T[4],T[5])},
];

const suf=[
 ()=>{const k=pick([2,3,4,5,6]);const st=()=>{const m=ri(2,12),n=pick([4,6,8,9,10,12,14,15,18,20,24]);return [m,n,n/gcd(m,n)]};const [m1,n1,d1]=st(),[m2,n2,d2]=st();
  const s1=d1%k===0,s2=d2%k===0,both=lcm(d1,d2)%k===0;const W={2:"dvoma",3:"tromi",4:"štyrmi",5:"piatimi",6:"šiestimi"},WN=n=>n+"";
  return SUF(`Je kladné celé číslo x deliteľné ${W[k]}?\nTvrdenie (1) Číslo ${m1}x je deliteľné číslom ${WN(n1)}.\nTvrdenie (2) Číslo ${m2}x je deliteľné číslom ${WN(n2)}.`,s1,s2,both,
  `${m1}x делится на ${n1} ⇔ x делится на ${d1}. ${m2}x делится на ${n2} ⇔ x делится на ${d2}. Вместе x делится на ${lcm(d1,d2)}. Делимость на ${k} гарантирована, только если ${k} делит это число.`,`${m1}x divisible by ${n1} ⇔ x divisible by ${d1}. ${m2}x divisible by ${n2} ⇔ x divisible by ${d2}. Together x divisible by ${lcm(d1,d2)}. Divisibility by ${k} is guaranteed only if ${k} divides that number.`)},
 ()=>{const t=ri(2,6);const a=ri(2,5),b=ri(-6,6),c1=ri(-2,10);const b1=(c1-b)/a;const s=pick([t*t-pick([1,2,3]),t*t+pick([1,2,3]),t*t]);const s1=b1<=t,s2=Math.sqrt(s)<=t,both=Math.min(b1,Math.sqrt(s))<=t;
  const lin=`${a}x ${b>=0?"+ "+b:"− "+(-b)} &lt; ${String(c1).replace("-","−")}`;
  return SUF(`Platí, že x je menšie než ${t}?\nTvrdenie (1) ${lin}\nTvrdenie (2) x² &lt; ${s}`,s1,s2,both,`(1) x &lt; ${nf(b1)}. (2) |x| &lt; √${s} ≈ ${nf(Math.sqrt(s))}. Хватает, если граница не больше ${t}. Если «нет» возможно, но не обязательно, данных мало.`,`(1) x &lt; ${nf(b1)}. (2) |x| &lt; √${s} ≈ ${nf(Math.sqrt(s))}. Sufficient if the bound is at most ${t}.`)},
 ()=>{const P=pick([20,25,50]);const m=ri(5,12),n=ri(4,11);if(m===n)return null;const r=m/n;const k3=ri(2,4),k5=ri(k3+1,7);const s2=k5/k3>=1+P/100;
  return SUF(`Je v kaviarni káva drahšia než čaj o viac než ${P} %?\nTvrdenie (1) ${m} čajov stojí rovnako ako ${n} káv.\nTvrdenie (2) ${k3} kávy sú drahšie než ${k5} čajov.`,true,s2,true,
  `(1) káva = ${m}/${n} čaju — отношение известно точно, ответ однозначный. (2) káva &gt; ${k5}/${k3} ≈ ${nf(k5/k3)} čaju: ${s2?"этого хватает для «да»":"это не исключает ни «да», ни «нет»"}.`,`(1) coffee = ${m}/${n} tea — the ratio is exact. (2) coffee &gt; ${nf(k5/k3)} tea: ${s2?"enough for “yes”":"does not decide"}.`)},
 ()=>{const N=ri(9,15);const sets=[];for(let a=1;a<N;a++)for(let b=a+1;b<N;b++){const c=N-a-b;if(c>b)sets.push([a,b,c])}const s=pick(sets.map(x=>x[0])),L=pick(sets.map(x=>x[2]));
  const mids=f=>new Set(sets.filter(f).map(x=>x[1]));const m1=mids(x=>x[0]===s),m2=mids(x=>x[2]===L),m12=mids(x=>x[0]===s&&x[2]===L);if(!m12.size)return null;
  return SUF(`Rozdelíme ${N} guľôčok na tri kôpky s rôznym počtom (na každej je aspoň jedna). Keď kôpky zoradíme od najmenšej po najväčšiu, koľko guľôčok bude na prostrednej kôpke?\nTvrdenie (1) Na najmenšej kôpke ${gu(s)}.\nTvrdenie (2) Na najväčšej kôpke ${gu(L)}.`,m1.size===1,m2.size===1,m12.size===1,
  `Переберите тройки a &lt; b &lt; c с суммой ${N}. При (1) средняя кучка: ${[...m1].join(", ")}. При (2): ${[...m2].join(", ")}. Вместе: ${[...m12].join(", ")}.`,`List triples a &lt; b &lt; c summing to ${N}. With (1) the middle is ${[...m1].join(", ")}. With (2): ${[...m2].join(", ")}. Together: ${[...m12].join(", ")}.`)},
 ()=>{const T=pick([
   ["Koľko rokov má Martin?","Martin je o 4 roky starší ako Ivana.","Martin a Ivana majú spolu 30 rokov.",false,false,true,"По отдельности одно уравнение с двумя неизвестными, вместе — система.","Each alone is one equation with two unknowns; together a system."],
   ["Z obdĺžnika ABCD chceme vystrihnúť čo najväčší štvorec. Aká bude dĺžka strany tohto štvorca?","Dlhšia strana obdĺžnika meria 9 cm.","Kratšia strana obdĺžnika meria 6 cm.",false,true,true,"Сторона наибольшего квадрата — короткая сторона прямоугольника.","The largest square has the rectangle’s shorter side."],
   ["Aké sú dĺžky strán obdĺžnika?","Obvod obdĺžnika je 30 cm.","Strany obdĺžnika sú v pomere 2 : 3.",false,false,true,"Периметр + отношение сторон → стороны 6 и 9.","Perimeter + side ratio → sides 6 and 9."],
   ["V pekárni upiekli 800 kusov pečiva troch druhov. Koľko upiekli šišiek?","Počty croissantov, šišiek a koláčov boli v pomere 2 : 1 : 1.","Rozdiel medzi najpočetnejším a najmenej početným druhom bol 200 kusov.",true,false,true,"(1) → šišky 800/4 = 200. (2) разница не задает количества.","(1) → doughnuts 800/4 = 200. (2) a difference does not fix the counts."],
   ["Koľko rokov má Eva?","Eva je o 3 roky mladšia ako Jana.","Jana je o 2 roky staršia ako Petra.",false,false,false,"Нет ни одного абсолютного значения — только разницы.","No absolute value given — only differences."],
   ["Aký je obsah pravouhlého trojuholníka?","Jedna odvesna meria 6 cm.","Prepona meria 10 cm.",false,false,true,"Вместе: вторая отвесна 8 → площадь 24.","Together: other leg 8 → area 24."],
   ["Je celé číslo n párne?","n² je párne.","n + 3 je nepárne.",true,true,true,"(1) квадрат четный только у четного. (2) n + 3 нечетное → n четное.","(1) only even numbers have even squares. (2) n + 3 odd → n even."]]);
  return SUF(`${T[0]}\nTvrdenie (1) ${T[1]}\nTvrdenie (2) ${T[2]}`,T[3],T[4],T[5],T[6],T[7])},
];

const numG=[
 ()=>{const a=ri(3,12),b=ri(2,9);if(a===b)return null;const k=ri(2,4);const L=Math.max(a,b),S=Math.min(a,b);const tri=a*b/2,rect=L*S*k;const g=gcd(tri*2,rect*2);const p=tri*2/g,q=rect*2/g;if(p!==1)return null;
  return num("num",`Pán Kováč má záhradu v tvare pravouhlého trojuholníka s odvesnami s dĺžkou ${a} m a ${b} m. Jeho sused má záhradu v tvare obdĺžnika, ktorého jednu stranu tvorí dlhšia odvesna a druhá strana je ${k}-krát dlhšia než kratšia odvesna trojuholníkovej záhrady. V akom pomere je obsah záhrady pána Kováča k obsahu záhrady jeho suseda?`,q,[q-1,q+1,q+2,q-2,q*2,k*2,k],x=>"1 : "+x,`Треугольник ${a}·${b}/2 = ${nf(tri)}, прямоугольник ${L}·${S*k} = ${rect}. Отношение 1 : ${q}.`,`Triangle ${a}·${b}/2 = ${nf(tri)}, rectangle ${L}·${S*k} = ${rect}. Ratio 1 : ${q}.`)},
 ()=>{const ka=ri(2,6)*10,kh=ri(1,4)*10,pa=ri(3,8)*10,d=pick([10,20]);const ph=pa+d;const tot=ka*pa+kh*ph;
  return num("num",`Počas jedného dňa predal stánkar ${ka} kg jabĺk a ${kh} kg hrušiek za celkovú čiastku ${nf(tot)} korún. Cena jedného kilogramu hrušiek bola o ${d} korún vyššia ako cena jedného kilogramu jabĺk. Koľko stál jeden kilogram hrušiek?`,ph,[pa,ph+10,ph-20,ph+20,pa-10],x=>x+" korún",`${ka}a + ${kh}(a + ${d}) = ${tot} → ${ka+kh}a = ${tot-kh*d} → a = ${pa}, груши ${ph}.`,`${ka}a + ${kh}(a + ${d}) = ${tot} → a = ${pa}, pears ${ph}.`)},
 ()=>{const dm=pick([0.4,0.5,0.6,0.8,1]),h=pick([2,4,5,8,10]);const V=Math.round((dm/2)**2*h*1000*100)/100;const b=pick([2,4,5,8,10].filter(x=>V%x===0));if(!b)return null;const n=V/b;
  return num("num",`Treba naplniť prázdnu nádrž tvaru valca s priemerom ${nf(dm)} m a výškou ${h} m až po okraj vodou pomocou vedra s objemom ${b}π litrov. Najmenej koľkokrát treba vedro naplniť?`,n,[n*2,n/2,n*4,n+b,Math.round(n*0.8),n*10],x=>nf(x)+"×",`V = π·${nf(dm/2)}²·${h} м³ = ${nf(V)}π л. ${nf(V)}π : ${b}π = ${n}.`,`V = π·${nf(dm/2)}²·${h} m³ = ${nf(V)}π l. ${nf(V)}π ÷ ${b}π = ${n}.`)},
 ()=>{const w=ri(2,4),c=pick([1,2,3]),hh=pick([2.5,2.4,3]),ww=pick([4,5,6]),m=pick([6,8,10,12,15]);const A=w*c*hh*ww;const n=Math.ceil(A/m-1e-9);if(Math.abs(A/m-n)<1e-9)return null;
  return num("num",`V miestnosti máme natrieť ${w} steny, každú ${c===1?"jednou vrstvou":c+"-mi vrstvami"} náteru. Každá stena má výšku ${nf(hh)} m a šírku ${ww} m. Jedna plechovka vystačí na ${m} m² plochy. Najmenej koľko plechoviek si musíme zaobstarať?`.replace("2-mi vrstvami","dvoma vrstvami").replace("3-mi vrstvami","troma vrstvami"),n,[n-1,n+1,n+2,Math.ceil(n/2),n*2],String,`${w}·${nf(hh)}·${ww}·${c} = ${nf(A)} м². ${nf(A)} : ${m} = ${nf(A/m)} → ${n} (округляем вверх).`,`${w}·${nf(hh)}·${ww}·${c} = ${nf(A)} m². ${nf(A)} ÷ ${m} = ${nf(A/m)} → ${n} (round up).`)},
 ()=>{const p=pick([3,4,5]),q=pick([2,3]),r=pick([2,3]);// A=1/p, F=A/2, T=F/q + (rest)/r
  const A=[1,p],Fh=[1,2*p],T1=[1,2*p*q];const D=2*p*q*r;const restN=D-D/p-D/(2*p)-D/(2*p*q);const Tn=D/(2*p*q)+restN/r;if(!Number.isInteger(restN/r))return null;const g=gcd(Tn,D);const tn=Tn/g,td=D/g;
  const W={2:"polovicu",3:"tretinu",4:"štvrtinu",5:"pätinu"},W2={3:"tretinu",4:"štvrtinu",5:"pätinu"};
  const cands=[[1,p],[1,2*p],[tn+1,td],[tn,td+1],[Math.max(1,tn-1),td],[1,2],[2,3]];const seen=new Set([tn+"/"+td]);const ds=[];for(const [a,b] of shuf(cands)){const gg=gcd(a,b),k=(a/gg)+"/"+(b/gg);if(!seen.has(k)&&a<b){seen.add(k);ds.push([a/gg,b/gg])}if(ds.length===3)break}if(ds.length<3)return null;
  const all=[[tn,td],...ds].sort((x,y)=>x[0]/x[1]-y[0]/y[1]);return {c:"num",q:`Adam, Filip a Tomáš našli poklad. Adam z neho dostal ${W2[p]}. Filip dostal polovicu toho, čo Adam. Tomáš dostal ${W[q]} toho, čo Filip, a potom ešte ${W[r]} zvyšku k tomu. Akú časť z celého pokladu dostal Tomáš?`,
   o:all.map(([a,b])=>F(a,b)),a:all.findIndex(x=>x[0]===tn&&x[1]===td),e:{ru:`Адам 1/${p}, Филип 1/${2*p}, Томаш сначала 1/${2*p*q}. Остаток ${restN}/${D}, его 1/${r} = ${restN/r}/${D}. Итого ${tn}/${td}.`,en:`Adam 1/${p}, Filip 1/${2*p}, Tomáš first 1/${2*p*q}. Remainder ${restN}/${D}; 1/${r} of it = ${restN/r}/${D}. Total ${tn}/${td}.`}}},
 ()=>{const s=pick([200,300,400,500]),a=pick([10,20,25]),b=pick([10,20,25,50]);const fin=s*(1-a/100)*(1-b/100);const P=Math.round((1-fin/s)*1000)/10;
  return num("num",`Júlia skáče do diaľky. Jej prvý skok meral ${s} cm, druhý skok bol o ${a} % kratší než prvý a tretí o ${b} % kratší než druhý. O koľko percent bol tretí skok kratší než prvý?`,P,[a+b,a+b+5,a+b-2,Math.max(a,b),P+5,P-5],x=>"o "+nf(x)+" %",`${s} → ${nf(s*(1-a/100))} → ${nf(fin)}. ${nf(fin)}/${s} = ${nf(fin/s)} → короче на ${nf(P)} %. Проценты не складываются.`,`${s} → ${nf(s*(1-a/100))} → ${nf(fin)}; ${nf(fin/s)} → ${nf(P)} % shorter. Percentages do not add up.`)},
 ()=>{const [lo,hi]=pick([[20,60],[10,40],[10,50],[20,50],[30,70],[15,45]]);const t=ri(lo/5+1,hi/5-1)*5;const x=hi-t,y=t-lo;const g=gcd(x,y);const p=x/g,q=y/g;if(p===q)return null;
  const o=shuf([`${p} : ${q}`,`${q} : ${p}`,`${p} : ${q+1}`,`${p+1} : ${q}`,`1 : ${p+q}`]);return txt("num",`Petra potrebuje pripraviť ${t} % roztok cukru. K dispozícii má ${lo} % roztok a ${hi} % roztok. V akom pomere musí roztoky v uvedenom poradí zmiešať?`,`${p} : ${q}`,o.filter(s=>s!==`${p} : ${q}`),
  `${lo}a + ${hi}b = ${t}(a + b) → (${t} − ${lo})a = (${hi} − ${t})b → a : b = ${x} : ${y} = ${p} : ${q}.`,`(${t}−${lo})a = (${hi}−${t})b → a : b = ${x} : ${y} = ${p} : ${q}.`)},
 ()=>{const t0=pick([60,80,100,120]),p=pick([25,50,20]),k=3;const ts=[t0,t0*(1+p/100),t0*(1+p/100)**2];if(!ts.every(Number.isInteger))return null;const S=ts.reduce((a,b)=>a+b,0);const fm=x=>`${Math.floor(x/60)} min ${x%60} s`;
  return num("num",`Eva bežala tri kolá bez prestávky. Prvé kolo zvládla za ${fm(t0)}, každé ďalšie kolo bežala o ${p} % dlhšie ako predchádzajúce. Celkovo ako dlho Eva behala?`,S,[3*t0,S+25,S-25,S+40,t0+2*ts[1]],fm,`${ts.join(" + ")} = ${S} с = ${fm(S)}.`,`${ts.join(" + ")} = ${S} s = ${fm(S)}.`)},
 ()=>{const h=pick([2,3,4,0.5]),d=pick([0.5,2,3]);const v=h*d*d;const W={0.125:"osminový",0.25:"štvrtinový",0.5:"polovičný",1:"rovnaký",2:"dvojnásobný",3:"trojnásobný",4:"štvornásobný",4.5:"4,5-násobný",8:"osemnásobný",9:"deväťnásobný",12:"dvanásťnásobný",18:"18-násobný",27:"27-násobný",36:"36-násobný",6:"šesťnásobný",0.75:"tri štvrtiny",1.5:"jedenapolnásobný"};if(!W[v])return null;
  const pool=Object.keys(W).map(Number).filter(x=>x!==v);const ds=shuf(pool).slice(0,3);const all=[v,...ds].sort((a,b)=>a-b);
  const hw={2:"dvakrát väčšiu",3:"trikrát väčšiu",4:"štyrikrát väčšiu",0.5:"polovičnú"}[h],dw={0.5:"polovičný",2:"dvojnásobný",3:"trojnásobný"}[d];
  return {c:"num",q:`Karol má dva valcové sudy. Zelený sud má ${hw} výšku než modrý sud a ${dw} priemer dna. Aký je objem zeleného suda v porovnaní s modrým?`,o:all.map(x=>W[x]),a:all.indexOf(v),e:{ru:`V ~ d²·h: ${d}²·${h} = ${v}.`,en:`V ~ d²·h: ${d}²·${h} = ${v}.`}}},
 ()=>{const d1=pick([80,100,120,50]),k=pick([1.2,1.5,1.6,2,1.25]);const d2=d1*k;const what=pick(["obvod","obsah"]);const P=Math.round(((what==="obvod"?k:k*k)-1)*1000)/10;
  return num("num",`Pružná kruhová podložka má v zmrštenom stave priemer ${d1} cm, pri maximálnom roztiahnutí má tvar kruhu s priemerom ${nf(d2)} cm. O koľko percent väčší ${what} má podložka pri maximálnom roztiahnutí?`,P,[(k-1)*100,(k*k-1)*100,P+10,P*2,P/2].map(x=>Math.round(x*10)/10),x=>"o "+nf(x)+" %",what==="obvod"?`Обвод пропорционален диаметру: ×${nf(k)} → на ${nf(P)} %.`:`Площадь пропорциональна квадрату диаметра: ×${nf(k*k)} → на ${nf(P)} %.`,what==="obvod"?`Circumference ∝ diameter: ×${nf(k)} → ${nf(P)} %.`:`Area ∝ diameter²: ×${nf(k*k)} → ${nf(P)} %.`)},
 ()=>{const w=ri(2,4),h=ri(4,15),w2=ri(2,8);if(w2===w||(w*h)%w2)return null;const r=w*h/w2;
  return num("num",`${w} robotníci vykopú jarok za ${h} hodín. Za koľko hodín ho vykope skupina ${w2} robotníkov pri rovnakom tempe?`.replace(/^2 robotníci/,"Dvaja robotníci").replace(/^3 robotníci/,"Traja robotníci").replace(/^4 robotníci/,"Štyria robotníci"),r,[h*w2/w,r+1,r-1,r+2,h],x=>nf(x),`Работа = ${w}·${h} = ${w*h} человеко-часов. ${w*h} : ${w2} = ${nf(r)}.`,`Work = ${w}·${h} = ${w*h} worker-hours. ${w*h} ÷ ${w2} = ${nf(r)}.`)},
];

const vyraz=[
 ()=>{const t=pick([["a # b = "+F("a + b","a − b"),(a,b)=>(a+b)/(a-b)],["a # b = √"+F("a − b","a + b"),(a,b)=>Math.sqrt((a-b)/(a+b))],["a # b = a² − 2b",(a,b)=>a*a-2*b],["a # b = "+F("a·b","a + b"),(a,b)=>a*b/(a+b)]]);const a=ri(-4,7),b=ri(-5,6);const v=t[1](a,b);if(!isFinite(v)||Math.abs(v*12-Math.round(v*12))>1e-9)return null;
  const vv=Math.round(v*12)/12;const fm=x=>{const n=Math.round(x*12);return fr(n,12)};const c=[vv+1,vv-1,-vv,vv*2,vv+2,1/vv].filter(x=>isFinite(x)&&Math.abs(x*12-Math.round(x*12))<1e-9);const seen=new Set([fm(vv)]);const ds=[];for(const x of shuf(c)){const s=fm(x);if(!seen.has(s)){seen.add(s);ds.push(x)}if(ds.length===3)break}if(ds.length<3)return null;const all=[vv,...ds].sort((x,y)=>x-y);
  const B=b<0?`(${String(b).replace("-","−")})`:b,A=a<0?`(${String(a).replace("-","−")})`:a;return {c:"vyraz",q:`Operácia # je definovaná vzťahom ${t[0]}. Akú hodnotu má ${String(a).replace("-","−")} # ${B}?`,o:all.map(fm),a:all.indexOf(vv),e:{ru:`Подставляем a = ${a}, b = ${b}: получаем ${fm(vv).replace(/<[^>]+>/g," ")}.`,en:`Plug in a = ${a}, b = ${b}: the result is ${fm(vv).replace(/<[^>]+>/g," ")}.`}}},
 ()=>{const k=ri(1,3),m=ri(1,4),n=ri(2,5),val=pick([1,k,-1]);// k/(m+nx)=val → x=(k/val−m)/n
  const xn=k-m*val,xd=n*val;const x=xn/xd;if(Math.abs(xn)%1||Math.abs(x)>4)return null;const fm=(p,q)=>fr(p,q);const corr=fm(xn,xd);const cands=[fm(-xn,xd),fm(xn+xd,xd),fm(xn,xd*2),fm(m,n),fm(-m,n),"0","1","−1"].filter(s=>s!==corr);const ds=[...new Set(cands)].slice(0,8);const o=shuf([corr,...shuf(ds).slice(0,3)]);
  return {c:"vyraz",q:`Funkcia f je daná predpisom f(x) = ${F(k,m+" + "+n+"x")}. Čomu sa rovná x, ak f(x) = ${String(val).replace("-","−")}?`,o,a:o.indexOf(corr),e:{ru:`${k} = ${val}·(${m} + ${n}x) → x = ${corr.replace(/<[^>]+>/g," ")}.`,en:`${k} = ${val}·(${m} + ${n}x) → x = ${corr.replace(/<[^>]+>/g," ")}.`}}},
 ()=>{const a=ri(2,7);const kind=pick([0,1]);const q=kind?`${F("x + "+a,a*a+" − x²")} = ${F("1","?")}`:`${F("x − "+a,"x² − "+a*a)} = ${F("1","?")}`;const corr=kind?`${a} − x`:`x + ${a}`;const o=shuf([`x + ${a}`,`x − ${a}`,`${a} − x`,`−x − ${a}`]);
  return {c:"vyraz",q:"Ktorú z ponúknutých častí výrazu je potrebné doplniť do nasledujúceho vzťahu na miesto vyznačené otáznikom, aby vznikla platná rovnosť?\n"+q,o,a:o.indexOf(corr),e:{ru:`Разность квадратов: ${kind?a*a+" − x² = ("+a+" − x)("+a+" + x)":"x² − "+a*a+" = (x − "+a+")(x + "+a+")"}. Сокращаем → 1/(${corr}).`,en:`Difference of squares; cancel → 1/(${corr}).`}}},
 ()=>{const T=pick([["Vo vlaku s v rovnakými vagónmi je celkovo m miest. V každom vagóne je s miest obsadených a p miest prázdnych.","m = v(s + p)",["m = vsp","m = vs + p","m = v(s − p)"],"В каждом вагоне s + p мест, вагонов v.","Each car has s + p seats; there are v cars."],
   ["V kinosále je r radov, v každom rade je o obsadených a f voľných sedadiel. Celkovo je v sále S sedadiel.","S = r(o + f)",["S = rof","S = ro + f","S = r + o + f"],"В каждом ряду o + f мест, рядов r.","Each row has o + f seats; there are r rows."],
   ["Na výlet ide a autobusov, v každom je k miest; b miest zostalo neobsadených. Na výlete je n ľudí.","n = ak − b",["n = a(k − b)","n = ak + b","n = (a − b)k"],"Всего мест ak, из них b пустые.","There are ak seats, b of them empty."]]);
  return txt("vyraz",T[0]+"\nKtorý z nasledujúcich vzťahov vyjadruje uvedenú situáciu?",T[1],T[2],T[3],T[4])},
 ()=>{const a=ri(2,9),b=ri(2,9);if(a===b)return null;const forms=[[3,-2],[2,-3],[-2,1],[1,-2],[2,-1],[-1,2],[4,-3],[3,-4],[1,1],[2,1]];const ok=forms.filter(([p,q])=>p*a+q*b===forms.map(([p,q])=>p*a+q*b)[0]);
  const target=pick(forms);const val=target[0]*a+target[1]*b;const wrong=forms.filter(([p,q])=>p*a+q*b!==val);if(wrong.length<3)return null;const fmt=([p,q])=>`a # b = ${p===1?"":p===-1?"−":String(p).replace("-","−")}a ${q<0?"− "+(q===-1?"":-q):"+ "+(q===1?"":q)}b`;
  return txt("vyraz",`Pre operáciu # platí vzťah ${a} # ${b} = ${String(val).replace("-","−")}.\nKtorý z nasledujúcich predpisov operácie zodpovedá tejto rovnosti?`,fmt(target),shuf(wrong).slice(0,3).map(fmt),`Подставь a = ${a}, b = ${b} в каждый вариант: только ${fmt(target)} дает ${val}.`,`Plug a = ${a}, b = ${b} into each: only ${fmt(target)} gives ${val}.`)},
 ()=>{const k=pick([2,3,4]),m=pick([2,3]),d=ri(2,6);// in k years T = m(J+k); S + k = J − d
  const W={2:"dva",3:"tri",4:"štyri"},M={2:"dvakrát",3:"trikrát"};const c1=`J = ${F(`T − ${m*k-k}`,m)}`.replace("T − 0","T"),c2=`J = S + ${k+d}`;
  const corr=`${c1}, ${c2}`;const wr=[`J = ${F(`T + ${k}`,m)}, ${c2}`,`${c1}, J = S + ${d}`,`J = ${m}T + ${k}, ${c2}`,`J = ${F(`T − ${k}`,m)}, J = S − ${k+d}`];
  return txt("vyraz",`Jurko má J rokov, jeho sestra S rokov, ich otec T rokov. Za ${W[k]} roky bude otec ${M[m]} starší než Jurko v tom čase a sestra bude mať o ${d} roky menej, než má Jurko teraz.\nKtorá z nasledujúcich dvojíc vzťahov platí?`.replace(/o (\d) roky/,(s,x)=>+x>4?`o ${x} rokov`:s),corr,shuf(wr).slice(0,3),
  `T + ${k} = ${m}(J + ${k}) → J = (T − ${m*k-k})/${m}. S + ${k} = J − ${d} → J = S + ${k+d}.`,`T + ${k} = ${m}(J + ${k}) → J = (T − ${m*k-k})/${m}. S + ${k} = J − ${d} → J = S + ${k+d}.`)},
];

window.VSPGEN={cmp,suf,num:numG,vyraz};
let gid=0;
window.vspGenItem=function(c,idx){const arr=window.VSPGEN[c];for(let i=0;i<30;i++){let it=null;try{it=(idx!=null&&i<15?arr[idx%arr.length]:pick(arr))()}catch(e){it=null}
 if(!it||!it.o||it.o.length!==4||new Set(it.o).size!==4||it.a<0||it.a>3)continue;
 it.id="gv"+(++gid)+"_"+Date.now().toString(36);it.fixed=1;it.gen=1;it.g="n";const mn=x=>x.replace(/(^|[\s(=·:])-(\d)/g,"$1−$2");it.e={ru:"Сгенерированная задача по типу реального теста. "+mn(it.e.ru),en:"Generated task modelled on the real test. "+mn(it.e.en)};return it}
 return null};
})();
