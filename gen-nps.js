/* Generators of MAT SK tasks modelled on real NPS papers (T3, T5, T6): new numbers every time.
   window.NPSGEN = {A:[...], B:[...], C:[...]}; each generator returns {c,q,o[4],a,e:{ru,en}}. */
(function(){
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const lcm=(a,b)=>a/gcd(a,b)*b;
const F=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`;
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;return d===1?`${n}`:(n<0?"−":"")+F(Math.abs(n),d)};
const frt=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;return d===1?`${n}`:`${n}/${d}`};
const m=x=>String(x).replace(/^-/,"−").replace(/\+ -/g,"− ");
const sg=(k,first)=>k<0?(first?"−":" − ")+Math.abs(k):(first?"":" + ")+k;
const nf=x=>String(x).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g," ");
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const fact=n=>n<=1?1:n*fact(n-1);
// build options: correct + candidate distractors, 4 distinct strings; shuffle unless keep
function opts(correct,cands,keep){const out=[String(correct)];for(const c of cands){const s=String(c);if(!out.includes(s)&&s!=="NaN"&&s!=="undefined")out.push(s);if(out.length===4)break}
 let k=1;while(out.length<4){const v=(typeof correct==="number"?correct+k*(k%2?1:-1)*Math.max(1,Math.round(Math.abs(correct)*.1)):correct+"′"+k);if(!out.includes(String(v)))out.push(String(v));k++}
 if(keep)return {o:out.slice().sort((x,y)=>parseFloat(x)-parseFloat(y)),a:null,correct:String(correct)};
 const o=shuf(out);return {o,a:o.indexOf(String(correct))}}
function mk(c,q,correct,cands,ru,en,sorted){const r=opts(correct,cands);let o=r.o,a=r.a;
 if(sorted){const num=s=>parseFloat(String(s).replace(/<[^>]+>/g," ").replace("−","-").replace(",","."));const allNum=o.every(x=>!isNaN(num(x)));if(allNum){o=o.slice().sort((x,y)=>num(x)-num(y));a=o.indexOf(String(correct))}}
 return {c,q,o,a,e:{ru,en}}}
const poly=ts=>{let o="";ts.forEach(([c,v])=>{if(!c)return;const a=Math.abs(c),sgn=c<0?"−":"+";const t=(a===1&&v?"":a)+v;o+=o?` ${sgn} ${t}`:(c<0?"−":"")+t});return o||"0"};
const sk=n=>["","jeden","dva","tri","štyri","päť","šesť","sedem","osem","deväť","desať"][n]||n;

/* ================= A: word problems, numbers, logic ================= */
const A=[
// interval for x when linear f(x) in [−1;0]
()=>{const b=pick([2,3,4,5]),a=ri(2,5);// f=a−x/b ∈[−1,0] → x∈[ab, (a+1)b]
 const lo=a*b,hi=(a+1)*b;const I=(p,q)=>`⟨${m(p)}, ${m(q)}⟩`;
 return mk("fun",`Funkcia f je definovaná vzťahom f(x) = ${a} − ${F("x",b)}. Z akého intervalu je určite x, ak platí f(x) ∈ ⟨−1, 0⟩?`,I(lo,hi),[I(a-1,a),I(-hi,-lo),I(1,a),I(lo-b,lo)],
 `−1 ≤ ${a} − x/${b} ≤ 0 → ${a} ≤ x/${b} ≤ ${a+1} → ${lo} ≤ x ≤ ${hi}.`,`−1 ≤ ${a} − x/${b} ≤ 0 → ${lo} ≤ x ≤ ${hi}.`)},
// round robin
()=>{const n=ri(5,10),k=ri(1,3);const M=n*(n-1)/2,N=n+k,R=N*(N-1)/2;
 return mk("com",`V súťaži hralo každé z n mužstiev práve jeden zápas s každým z ostatných mužstiev. Celkom bolo odohraných ${M} zápasov. Koľko zápasov by bolo odohraných, keby sa súťaže zúčastnilo o ${k} ${k===1?"mužstvo":"mužstvá"} viac?`,R,[N*(N-1),M+k*n,R+N,R-n],
 `n(n−1)/2 = ${M} → n = ${n}. При ${N} командах: ${N}·${N-1}/2 = ${R}.`,`n(n−1)/2 = ${M} → n = ${n}. With ${N} teams: ${R}.`,true)},
// halving weeks
()=>{const w=ri(3,4),x=pick([8,16,32,48,64,80,96])*1000/(w===3?8:16)*(w===3?8:16);// keep integer
 const first=pick([16,32,48,64,80])*1000;let tot=0;for(let i=0;i<w;i++)tot+=first/2**i;const q=first/2**w;
 return mk("seq",`Video na internete videlo v prvých ${w===3?"troch":"štyroch"} týždňoch od nahrania celkom ${nf(tot)} užívateľov. V druhom a každom ďalšom týždni ho videl vždy polovičný počet užívateľov oproti predchádzajúcemu týždňu. Koľko užívateľov videlo video v ${w+1}. týždni?`,nf(q),[nf(q*2),nf(q/2),nf(tot/(w+1)),nf(q*3)],
 `Первая неделя x, сумма x(1 + 1/2 + …) = ${nf(tot)} → x = ${nf(first)}. Неделя ${w+1}: x/${2**w} = ${nf(q)}.`,`First week x, geometric sum gives x = ${nf(first)}. Week ${w+1}: x/${2**w} = ${nf(q)}.`,true)},
// sum of divisors
()=>{const n=pick([12,18,20,24,28,30,36,40,45,48,50]);let s=0;const d=[];for(let i=1;i<=n;i++)if(n%i===0){s+=i;d.push(i)}
 return mk("num",`Súčet všetkých kladných celých čísel, ktoré sú deliteľmi čísla ${n}, je:`,s,[s-n,s-1,s-n-1,s+n],`Делители ${n}: ${d.join(", ")}. Сумма ${s}.`,`Divisors of ${n}: ${d.join(", ")}. Sum ${s}.`,true)},
// price raised by fraction, then by another fraction
()=>{const [pn,pd]=pick([[4,5],[3,5],[1,4],[2,5],[1,2],[3,4]]),[qn,qd]=pick([[1,3],[1,5],[1,2],[2,3],[1,4]]);const base=lcm(pd,qd)*ri(2,6);const p1=base*(pd+pn)/pd,p2=base*(qd+qn)/qd;
 return mk("num",`Čokoláda zdražená o ${frt(pn,pd)} pôvodnej ceny stojí ${nf(p1)} korún. Koľko by stála zdražená len o ${frt(qn,qd)} pôvodnej ceny?`,nf(p2),[nf(base),nf(p1*(qd+qn)/qd),nf(p1-base*pn/pd+base*qn/qd+qn),nf(base*qn/qd)],
 `(1 + ${pn}/${pd})·p = ${p1} → p = ${base}. (1 + ${qn}/${qd})·${base} = ${nf(p2)}.`,`(1 + ${pn}/${pd})·p = ${p1} → p = ${base}; then ${nf(p2)}.`,true)},
// ratio with loss
()=>{const a=ri(1,3),b=a+ri(1,3),loss=pick([10,20,25]),k=pick([20,40,50,100]);const diff=(b-a)*k*(100-loss)/100;
 return mk("num",`V koláči bol hmotnostný pomer cesta a náplne pred upečením ${a} : ${b}. Pri pečení sa hmotnosti cesta aj náplne zmenšili o ${loss} % a rozdiel hmotností náplne a cesta po upečení bol ${nf(diff)} g. Aká bola celková hmotnosť koláča pred upečením?`,`${(a+b)*k} g`,[`${(a+b)*k*(100-loss)/100} g`,`${(a+b)*k+diff} g`,`${(a+b)*diff/(b-a)} g`,`${(a+b)*k*(100+loss)/100} g`],
 `Тесто ${a}k, начинка ${b}k. После: ${(b-a)}k·${(100-loss)/100} = ${diff} → k = ${k}. Всего ${(a+b)}k = ${(a+b)*k} г.`,`Difference after baking ${(b-a)}k·${(100-loss)/100} = ${diff} → k = ${k}; total ${(a+b)*k} g.`)},
// speeds over the bridge
()=>{const [tn,td]=pick([[1,3],[1,4],[1,5],[2,5]]);const v=ri(3,9)*(td-tn);const f=td/(td-tn);const d=v*f-v;
 return mk("alg",`Cez most prechádzajú modré a červené auto, každé inou stálou rýchlosťou. Modré auto ide o ${d} m/s rýchlejšie než červené, takže most prejde za čas o ${frt(tn,td)} kratší. Akou rýchlosťou ide červené auto?`,`${v} m/s`,[`${v+d} m/s`,`${d*td/tn} m/s`,`${v-ri(1,3)} m/s`,`${v+ri(1,3)} m/s`],
 `Время ×${frt(td-tn,td)} → скорость ×${frt(td,td-tn)}: ${frt(td,td-tn)}·v = v + ${d} → v = ${v}.`,`Time ×${frt(td-tn,td)} → speed ×${frt(td,td-tn)}: v = ${v}.`)},
// work rates
()=>{const h=pick([6,7,8]),ex=ri(1,3),[sn,sd]=pick([[1,3],[1,4],[1,2]]);const r=sd*ri(3,8);const rv=r*(sd-sn)/sd;const tot=h*r+(h+ex)*rv;
 return mk("alg",`Vít a Pavol pracujú stálou rýchlosťou. Za deň spolu vyrobia ${tot} súčiastok. Vít pracuje o ${frt(sn,sd)} pomalšie než Pavol, ale o ${ex} h denne dlhšie. Pavol pracuje ${h} hodín denne. Koľko súčiastok denne vyrobí Vít?`,(h+ex)*rv,[h*r,tot/2,(h+ex)*rv+ex*rv,h*rv],
 `Павол r/ч, Вит ${frt(sd-sn,sd)}r. ${h}r + ${h+ex}·${frt(sd-sn,sd)}r = ${tot} → r = ${r}. Вит: ${(h+ex)}·${rv} = ${(h+ex)*rv}.`,`Pavol r per hour, Vít ${frt(sd-sn,sd)}r → r = ${r}; Vít makes ${(h+ex)*rv}.`,true)},
// averages
()=>{const z=ri(2,15),y=z+2*ri(3,15);let x=y+2*ri(3,15);while((x+y+z)%3)x+=2;const t=(x+y+z);const c1=ri(1,3),c2=ri(1,2);
 return mk("alg",`Aritmetický priemer troch rôznych čísel (x > y > z) sa rovná ${t/3}. Aritmetický priemer čísel x a y je ${(x+y)/2}, aritmetický priemer čísel y a z je ${(y+z)/2}. Čomu sa rovná ${c1>1?c1:""}z + ${c2>1?c2:""}y?`,c1*z+c2*y,[c1*y+c2*z,c1*z+c2*x,x+y+z-c1*z,c1*z+c2*y+3],
 `x + y + z = ${t}, x + y = ${x+y} → z = ${z}; y + z = ${y+z} → y = ${y}. Ответ ${c1*z+c2*y}.`,`z = ${t}−${x+y} = ${z}, y = ${y}. Answer ${c1*z+c2*y}.`,true)},
// only even / odd digits up to N
()=>{const odd=Math.random()<.5,N=pick([100,150,200,300]);let c=0;for(let i=1;i<=N;i++)if([...String(i)].every(d=>odd?(+d)%2===1:(+d)%2===0))c++;
 return mk("com",`Koľko celých čísel od 1 do ${N} obsahuje len ${odd?"nepárne":"párne"} číslice${odd?"":" (0 je párna číslica)"}?`,c,[c+1,c-ri(2,5),Math.round(N/(odd?4:5)),c+ri(4,9)],
 `Считаем по разрядам: однозначные, двузначные (${odd?"5·5":"4·5"}), трёхзначные до ${N}. Итого ${c}.`,`Count by number of digits: ${c}.`,true)},
// minimum overlap seats
()=>{const S=pick([30,40,45,50]);const a=S-ri(2,8),b=S-ri(1,6),c=S-ri(3,9);const r=S-((S-a)+(S-b)+(S-c));
 return mk("num",`V autobuse je ${S} sedadiel. Pri prvej jazde ich bolo obsadených ${a}, pri druhej ${b} a pri tretej ${c}. Koľko najmenej sedadiel je takých, že boli obsadené pri všetkých troch jazdách?`,r,[Math.min(a,b,c),a+b+c-2*S+ri(1,3),r+ri(2,4),S-Math.max(S-a,S-b,S-c)],
 `Пустых мест всего ${S-a} + ${S-b} + ${S-c} = ${3*S-a-b-c}. Даже если все разные, занятыми во всех поездках остаются ${S} − ${3*S-a-b-c} = ${r}.`,`At most ${3*S-a-b-c} seats were ever empty, so at least ${r} were always taken.`,true)},
// square table covered by sheets
()=>{const [w,h]=pick([[30,42],[20,28],[24,36],[18,30],[21,35]]);const L=lcm(w,h);const ranges=[[0,L-1],[L,L+40],[L+41,2*L],[2*L+1,9999]];
 const lab=r=>r[0]===0?`menej než ${L}`:r[1]===9999?`viac než ${2*L}`:`od ${r[0]} do ${r[1]} cm`;
 return mk("num",`Štvorcová doska stola je úplne pokrytá obdĺžnikovými listami ${w} × ${h} cm, ktoré sa neprekrývajú a nezasahujú mimo dosku. Dlhšie strany všetkých listov sú rovnobežné a stôl má najmenší možný rozmer. Aká je dĺžka strany dosky?`,`${L} cm`,[`${w*h} cm`,`${2*L} cm`,`${w+h} cm`,`${L/2} cm`],
 `Сторона делится и на ${w}, и на ${h} → НОК(${w}, ${h}) = ${L}.`,`The side is a common multiple of ${w} and ${h} → lcm = ${L}.`)},
// tens digit of a power
()=>{const b=pick([3,7,9,11,13,6]),e=ri(20,140);let r=1;for(let i=0;i<e;i++)r=r*b%100;const t=Math.floor(r/10);
 return mk("num",`Aká číslica bude na mieste desiatok čísla ${b}<sup>${e}</sup>?`,t,[(t+2)%10,(t+5)%10,r%10,(t+7)%10],
 `Последние две цифры степеней ${b} повторяются по циклу; считаем ${b}^${e} mod 100 = ${String(r).padStart(2,"0")}. Десятки: ${t}.`,`Last two digits repeat in a cycle: ${b}^${e} ≡ ${String(r).padStart(2,"0")} (mod 100). Tens digit ${t}.`,true)},
// contrapositive / negation
()=>{const P=pick([["hráčovi padne šestka","musí v nasledujúcom ťahu pohnúť modrou figúrkou","nepadne šestka","nemusí pohnúť modrou figúrkou"],["prší","Jana ide do školy autobusom","neprší","Jana nejde do školy autobusom"],["je pondelok","jedáleň varí polievku","nie je pondelok","jedáleň nevarí polievku"],["študent napíše test na 100 %","dostane jednotku","študent nenapíše test na 100 %","nedostane jednotku"]]);
 const [A1,B1,nA,nB]=P;const opt=[`Ak ${nB}, tak ${nA}.`,`Ak ${B1}, tak ${A1}.`,`Ak ${nA}, tak ${nB}.`,`${A1[0].toUpperCase()+A1.slice(1)} a ${nB}.`];
 return mk("num",`Ktorý výrok je ekvivalentný s výrokom: „Ak ${A1}, tak ${B1}.“`,opt[0],opt.slice(1),
 `A → B равносильно не B → не A (контрапозиция). Обратное (B → A) и противоположное (не A → не B) не равносильны.`,`A → B ⇔ not B → not A (contrapositive). The converse and inverse are not equivalent.`)},
// pythagorean with odd prime leg
()=>{const p=pick([5,7,11,13,17]);const b=(p*p-1)/2,c=(p*p+1)/2;
 return mk("geo",`Dĺžky všetkých strán pravouhlého trojuholníka v centimetroch sú celé čísla. Najkratšia strana má dĺžku ${p} cm. Aký je rozdiel dĺžok dvoch zvyšných strán?`,"1 cm",["2 cm",`${p-2} cm`,`${p} cm`,"3 cm"],
 `c² − b² = ${p*p} = (c − b)(c + b). ${p*p} = 1·${p*p} → c = ${c}, b = ${b}. Разница 1.`,`(c − b)(c + b) = ${p*p} = 1·${p*p} → ${c} and ${b}; difference 1.`)},
// weekday shift
()=>{const days=["pondelok","utorok","streda","štvrtok","piatok","sobota","nedeľa"];const d0=ri(0,6),N=ri(40,400);const r=(d0+N)%7;
 return mk("num",`Dnes je ${days[d0]}. Ktorý deň v týždni bude o ${N} dní?`,days[r],[days[(r+1)%7],days[(r+6)%7],days[(d0+N%10)%7],days[(r+3)%7]],
 `${N} = ${Math.floor(N/7)}·7 + ${N%7} → сдвиг на ${N%7} дн.: ${days[r]}.`,`${N} mod 7 = ${N%7}: ${days[r]}.`)},
// tour table minimum
()=>{const w=()=>ri(2,12);const ab=w(),ac=w(),ad=w(),bc=w(),bd=w(),cd=w();const t=[ab+bc+cd+ad,ab+bd+cd+ac,ac+bc+bd+ad];const mn=Math.min(...t);
 return mk("num",`Autobus má vyjsť z mesta A, prejsť zastávkami B, C, D (v ľubovoľnom poradí) a vrátiť sa do A. Jazda trvá (v minútach): A–B ${ab}, A–C ${ac}, A–D ${ad}, B–C ${bc}, B–D ${bd}, C–D ${cd}. Koľko najmenej minút môže trvať okružná jazda?`,`${mn} min`,[...t.filter(x=>x!==mn).map(x=>`${x} min`),`${mn-ri(1,3)} min`,`${ab+ac+ad} min`],
 `Различных кругов 3: A-B-C-D-A = ${t[0]}, A-B-D-C-A = ${t[1]}, A-C-B-D-A = ${t[2]}. Минимум ${mn}.`,`Three distinct loops: ${t.join(", ")}. Minimum ${mn}.`,true)}];

/* ================= B: algebra, functions, sequences, trig ================= */
const B=[
()=>{const r1=ri(-3,2),r2=r1+ri(1,5);const s=r1+r2,p=r1*r2;const I=(a,b)=>`(−∞, ${m(a)}⟩ ∪ ⟨${m(b)}, ∞)`;
 return mk("fun",`Definičný obor funkcie f: y = √(${poly([[1,"x²"],[-s,"x"],[p,""]])}) je množina:`,I(r1,r2),[`⟨${m(r1)}, ${m(r2)}⟩`,I(-r2,-r1),`(−∞, ${m(r1)}) ∪ (${m(r2)}, ∞)`,I(r1-1,r2+1)],
 `${poly([[1,"x²"],[-s,"x"],[p,""]])} = (${poly([[1,"x"],[-r1,""]])})(${poly([[1,"x"],[-r2,""]])}) ≥ 0 → вне корней: x ≤ ${r1} или x ≥ ${r2}.`,`(x − ${r1})(x − ${r2}) ≥ 0 → x ≤ ${r1} or x ≥ ${r2}.`)},
()=>{const k=ri(1,4);const R=4*k;
 return mk("fun",`Graf funkcie y = x² + px + ${k===1?"":k}p, kde p je reálne číslo, nemá s osou x žiadny spoločný bod práve vtedy, keď:`,`p ∈ (0; ${R})`,[`p ∈ (${R}; ∞)`,`p ∈ (−∞; 0)`,`p ∈ (−∞; 0) ∪ (${R}; ∞)`,`p ∈ (0; ${2*k})`],
 `D < 0: p² − ${R}p < 0 → p(p − ${R}) < 0 → 0 < p < ${R}.`,`D < 0: p² − ${R}p < 0 → 0 < p < ${R}.`)},
()=>{const a=ri(1,6),b=ri(1,6);
 return mk("alg",`Nerovnici ${F(`x − ${a}`,`x + ${b}`)} ≥ 0 zodpovedajú všetky x z intervalu:`,`(−∞; −${b})`,[`(−∞; −${b}⟩`,`(−${b}; ${a})`,`(−${b}; ∞)`,`⟨−${b}; ${a}⟩`],
 `Решение: x < −${b} или x ≥ ${a}. Целиком внутри из вариантов только (−∞; −${b}); −${b} нельзя — знаменатель 0.`,`Solution x < −${b} or x ≥ ${a}; only (−∞; −${b}) lies inside it.`)},
()=>{const c=ri(-3,6),lo=ri(1,2),hi=lo+ri(1,2);const S=`⟨${m(c-hi)}, ${m(c-lo)}) ∪ (${m(c+lo)}, ${m(c+hi)}⟩`;const ab=x=>`|${poly([[1,"x"],[-x,""]])}|`;
 return mk("alg",`Množina ${S} je riešením nerovnice:`,`${lo} < ${ab(c)} ≤ ${hi}`,[`${lo} < ${ab(-c)} ≤ ${hi}`,`${lo} ≤ ${ab(c)} < ${hi}`,`${lo} < ${ab(c+1)} ≤ ${hi+1}`,`${lo-1} < ${ab(c)} ≤ ${hi}`],
 `Множество симметрично вокруг ${c}; расстояние от ${c} больше ${lo} и не больше ${hi}.`,`Symmetric around ${c}: distance from ${c} is in (${lo}; ${hi}].`)},
()=>{const a1=ri(20,90),d=ri(3,15),n=ri(30,90);const an=a1+(n-1)*d;
 return mk("seq",`Počty kľukov, ktoré Aleš robil v jednotlivých dňoch, tvoria rastúcu aritmetickú postupnosť. Prvý deň urobil ${a1} kľukov, ${n}. deň ${an}. Koľko kľukov urobil druhý deň?`,a1+d,[a1+d-1,a1+d+1,Math.round(an/n),a1+2*d],
 `a${n} = a1 + ${n-1}d → ${an} = ${a1} + ${n-1}d → d = ${d}. a2 = ${a1+d}.`,`d = (${an} − ${a1})/${n-1} = ${d}; a2 = ${a1+d}.`,true)},
()=>{const da=ri(2,4),db=1,a2=ri(-6,2),b6=ri(15,40);// a_k=a2+(k-2)da, b_k=b6+(k-6)
 let k=1;while(!(a2+(k-2)*da>b6+(k-6)*db))k++;
 return mk("seq",`Aritmetická postupnosť (aₙ) má diferenciu ${da} a a₂ = ${m(a2)}. Aritmetická postupnosť (bₙ) má diferenciu 1 a b₆ = ${b6}. Pre ktoré najmenšie k platí a<sub>k</sub> > b<sub>k</sub>?`,`k = ${k}`,[`k = ${k-1}`,`k = ${k+1}`,`k = ${k-2}`,`k = ${k+2}`],
 `a_k = ${m(a2)} + ${da}(k − 2), b_k = ${b6} + (k − 6). Решаем неравенство: k > ${((b6-6)-(a2-2*da))/(da-1)} → k = ${k}.`,`Solve a_k > b_k: k = ${k}.`,true)},
()=>{const h=pick([1,2,3,4]),n=ri(4,7);// path until n-th landing, halving
 const den=2**(n-2);const num=h*den+2*h*(den*2-2)/2;// h + 2h(1/2+...+1/2^(n-1))
 let s=h;for(let i=1;i<n;i++)s+=2*h/2**i;const D=2**(n-1);const N=Math.round(s*D);
 return mk("seq",`Loptička sa po dopade odrazí vždy do polovice výšky, z ktorej padala. Pustíme ju z výšky ${h} m. Akú celkovú dráhu (v m) prejde do okamihu svojho ${n}. dopadu na zem?`,fr(N,D),[fr(N-h*2,D),fr(Math.round((s-h)*D),D),fr(N+h,D),fr(2*h*D,D)],
 `${h} + 2·${h}·(1/2 + 1/4 + … + 1/2^${n-1}) = ${fr(N,D).replace(/<[^>]+>/g,"")}. Каждый подъём проходится вверх и вниз.`,`${h} + 2·${h}·(1/2 + … + 1/2^${n-1}) = ${N}/${D}.`)},
()=>{const k=ri(1,3);
 return mk("fun",`Funkcia f je pre všetky reálne x daná predpisom f(x) = 2<sup>x + ${k}</sup>. Ktorá rovnosť platí pre hodnotu funkcie pri zdvojnásobení argumentu?`,`f(2x) = ${F("(f(x))²",2**k)}`,["f(2x) = (f(x))²","f(2x) = 2·f(x)",`f(2x) = f(x) + ${k}`,`f(2x) = ${2**k}·(f(x))²`],
 `f(2x) = 2^(2x+${k}); (f(x))² = 2^(2x+${2*k}) = ${2**k}·f(2x).`,`(f(x))² = 2^(2x+${2*k}) = ${2**k}·f(2x).`)},
()=>{const r1=-ri(1,5),r2=ri(1,6);const v=(r1+r2)/2;const a=-ri(1,2);const M=a*(v-r1)*(v-r2);const f0=a*(0-r1)*(0-r2);if(!Number.isInteger(M))return null;
 return mk("fun",`Graf kvadratickej funkcie f pretína os x v bodoch [${m(r1)}; 0] a [${r2}; 0]. Maximálna hodnota funkcie je ${M}. Aká je hodnota f(0)?`,f0,[M,-f0,f0+a,Math.abs(r1*r2)],
 `f = a(${poly([[1,"x"],[-r1,""]])})(${poly([[1,"x"],[-r2,""]])}), вершина x = ${v}: a·${v-r1}·${v-r2} = ${M} → a = ${a}. f(0) = ${f0}.`,`Vertex at x = ${v} gives a = ${a}; f(0) = ${f0}.`,true)},
()=>{const a=ri(2,4),b=ri(2,8),t=ri(1,5);const y=t*t;const c=a*y+b;const k=ri(1,t);
 return mk("fun",`Funkcia f je daná vzťahom f(x) = ${a}x + ${b} a funkcia g vzťahom g(x) = √x − ${k}. Akú hodnotu má g(y), ak f(y) = ${c}?`,t-k,[y-k,t,t-k+1,Math.round(Math.sqrt(c))-k+1],
 `${a}y + ${b} = ${c} → y = ${y}; g(${y}) = ${t} − ${k} = ${t-k}.`,`y = ${y}; g(${y}) = ${t-k}.`,true)},
()=>{const d=ri(2,7);const r=d-2;
 return mk("alg",`Pre reálne čísla p, q platí p = ${d} + q a p + q ≠ 0. Akú hodnotu má výraz ${F("(p − 1)² − (q + 1)²","p + q")}?`,r,[d,d+2,"Hodnota sa nedá jednoznačne určiť."],
 `Разность квадратов: (p − q − 2)(p + q)/(p + q) = p − q − 2 = ${d} − 2 = ${r}.`,`Difference of squares → p − q − 2 = ${r}.`)},
()=>{const k=ri(2,5);
 return mk("alg",`Aká je hodnota výrazu (${F("x","y")})², ak pre nenulové reálne čísla x, y platí x² − ${2*k}xy + ${k*k}y² = 0?`,k*k,[k,2*k,fr(1,k*k),fr(1,k)],
 `(x − ${k}y)² = 0 → x = ${k}y → (x/y)² = ${k*k}.`,`(x − ${k}y)² = 0 → x/y = ${k} → ${k*k}.`)},
()=>{const a=ri(2,6),b=ri(1,4);const list=[-4,-3,-2,-1,0,1,2,3,4,5,6];const roots=[a,b,-b].filter(x=>list.includes(x));const cnt=new Set(roots).size;
 return mk("alg",`Premenná x nadobúda hodnoty ${list.map(m).join(", ")}. Pre koľko z nich má výraz ${poly([[1,"x³"],[-a,"x²"],[-b*b,"x"],[a*b*b,""]])} hodnotu 0?`,cnt,[0,1,2,3].filter(x=>x!==cnt),
 `x²(x − ${a}) − ${b*b}(x − ${a}) = (x − ${a})(x − ${b})(x + ${b}). Корни ${a}, ${b}, −${b}; в списке ${cnt}.`,`(x − ${a})(x² − ${b*b}): roots ${a}, ±${b}; ${cnt} of them listed.`,true)},
()=>{const mm=pick([1,2,3,4]);const h=fr(mm,2);
 return mk("alg",`Rovnica kx² − ${mm===1?"":mm}x + k = 0 (k ∈ ℝ je parameter) má reálne korene práve vtedy, keď:`,`k ∈ ⟨−${h}; ${h}⟩`,[`k ∈ (−∞; −${h}⟩ ∪ ⟨${h}; ∞)`,`k ∈ ⟨${h}; ∞)`,`k ∈ (−${h}; ${h})`],
 `k = 0: x = 0 — корень есть. Иначе D = ${mm*mm} − 4k² ≥ 0 → |k| ≤ ${frt(mm,2)}.`,`k = 0 works; otherwise D = ${mm*mm} − 4k² ≥ 0 → |k| ≤ ${frt(mm,2)}.`)},
()=>{const k=ri(-20,20)||7,q=ri(-30,30),x=ri(100,999);
 return mk("fun",`Je daná lineárna funkcia f(x) = ${poly([[k,"x"],[q,""]])}. O koľko sa (v absolútnej hodnote) líšia jej hodnoty v bodoch x₁ = ${x} a x₂ = ${x+1}?`,Math.abs(k),[Math.abs(q),1,Math.abs(k)+Math.abs(q),Math.abs(k-q)],
 `Шаг x на 1 меняет f на |k| = ${Math.abs(k)}.`,`A step of 1 changes f by |k| = ${Math.abs(k)}.`,true)},
()=>{const p=ri(1,5),q=ri(1,5),gt=Math.random()<.5;const lhs=gt?`${F(`a + ${p}`,"a")} > ${F(`a − ${q}`,"a")}`:`${F(`a + ${p}`,"a")} < ${F(`a − ${q}`,"a")}`;
 return mk("alg",`Aké riešenie v obore reálnych čísel má nerovnica ${lhs} ?`,gt?"a > 0":"a < 0",[gt?"a < 0":"a > 0",`a < −${p}`,"Nerovnica nemá žiadne riešenie."],
 `Переносим: ${p+q}/a ${gt?">":"<"} 0 → a ${gt?">":"<"} 0. Умножать на a нельзя — знак неизвестен.`,`${p+q}/a ${gt?">":"<"} 0 → a ${gt?">":"<"} 0.`)},
()=>{const s=pick([5,10,20]),T=pick([500,1000,2000]);let n=1;while(s*2**(n-1)<=T)n++;const ord=["","prvý","druhý","tretí","štvrtý","piaty","šiesty","siedmy","ôsmy","deviaty","desiaty","jedenásty","dvanásty"];
 return mk("seq",`Prvý deň sa nakazilo ${s} ľudí. Každý nakazený nakazí hneď nasledujúci deň ďalšie dve osoby a potom už nikoho. Ktorý deň prvýkrát prekročí počet ľudí nakazených práve v ten deň hodnotu ${nf(T)}?`,ord[n],[ord[n-1],ord[n+1],ord[n+2]],
 `Новых в день n: ${s}·2^(n−1). День ${n-1}: ${s*2**(n-2)}, день ${n}: ${s*2**(n-1)}.`,`New cases ${s}·2^(n−1): day ${n} gives ${s*2**(n-1)}.`)},
()=>{const V=[["sin "+F("π",6),"1/2",1,2],["cos "+F("π",3),"1/2",1,2],["sin "+F("π",2),"1",1,1],["cos 0","1",1,1],["cos "+F("π",2),"0",0,1],["sin 0","0",0,1],["tg "+F("π",4),"1",1,1],["sin "+F("3π",2),"−1",-1,1],["cos π","−1",-1,1]];
 const a=pick(V),b=pick(V),c1=ri(1,4),c2=ri(1,4);const num=c1*a[2]*b[3]+c2*b[2]*a[3],den=a[3]*b[3];
 return mk("trig",`Vypočítajte ${c1>1?c1+"·":""}${a[0]} + ${c2>1?c2+"·":""}${b[0]}.`,fr(num,den),[fr(num+1,den),fr(num-den,den),fr(-num,den),fr(num+2*den,den)],
 `${a[0].replace(/<[^>]+>/g,"")} = ${a[1]}, ${b[0].replace(/<[^>]+>/g,"")} = ${b[1]} (таблица значений). ${c1}·${a[1]} + ${c2}·${b[1]} = ${frt(num,den)}.`,`Table values: ${a[1]} and ${b[1]} → ${frt(num,den)}.`)},
()=>{const b=pick([2,3,5]),k=ri(1,3),c=ri(0,2);// f(x)=log_b(x−k)−c ; points
 const p1=k+1,p2=k+b,p3=k+b*b;
 return mk("fun",`Graf funkcie prechádza bodmi [${p1}; ${m(-c)}], [${p2}; ${1-c}] a [${p3}; ${2-c}] a priamka x = ${k} je jeho zvislá asymptota. Ktorá funkcia to môže byť?`,`f(x) = log<sub>${b}</sub>(x − ${k})${c?" − "+c:""}`,[`f(x) = log<sub>${b}</sub>(x + ${k})${c?" − "+c:""}`,`f(x) = log<sub>${b}</sub>x − ${k+c}`,`f(x) = log<sub>${b}</sub>(x − ${k})${c?" + "+c:" + 1"}`],
 `Асимптота x = ${k} → аргумент x − ${k}. Проверка: x = ${p1}: log 1 = 0 → ${-c}.`,`Asymptote x = ${k} → argument x − ${k}; x = ${p1} gives ${-c}.`)},
()=>{const a=ri(2,9),b=ri(2,6),k=ri(2,4);// log_a(a^b) + log... compute log_k(k^b)*... simple log combo
 const x=k**b;
 return mk("fun",`Koľko je log<sub>${k}</sub>${x*k} − log<sub>${k}</sub>${k} + log<sub>${k}</sub>1?`,b,[b+1,b-1,x,0],
 `log a − log b = log(a/b): log_${k}(${x}) = ${b}; log 1 = 0.`,`log_${k}(${x*k}/${k}) = ${b}; log 1 = 0.`,true)}];

/* ================= C: combinatorics, probability, geometry ================= */
const C2=[
()=>{const g=ri(3,5),bb=ri(1,2),n=g+bb;const all=C(n,2)**2,none=C(g,2)**2;
 return mk("com",`Každá z dvoch ${n}-členných skupín má ${g} dievčat a ${bb===1?"jedného chlapca":"dvoch chlapcov"}. Každá skupina vyšle do výboru dvoch zástupcov. Koľko je zložení výboru, v ktorých je aspoň jeden chlapec?`,all-none,[all,none,all-none-ri(2,8),C(2*n,4)-C(2*g,4)],
 `Всего C(${n},2)² = ${all}, без мальчиков C(${g},2)² = ${none}. ${all} − ${none} = ${all-none}.`,`Total ${all} minus no-boy ${none} = ${all-none}.`,true)},
()=>{const w=pick(["ANANAS","BANANA","KAKAO","PAPAJA","MAMUT","TATRA","KOKOS","ALABAMA"]);const cnt={};[...w].forEach(c=>cnt[c]=(cnt[c]||0)+1);const r=fact(w.length)/Object.values(cnt).reduce((p,v)=>p*fact(v),1)-1;
 return mk("com",`Koľko rôznych slov (aj nezmyselných) môže vzniknúť zmenou poradia písmen slova ${w}? (Samotné slovo ${w} nezapočítavame.)`,r,[r+1,r-1,fact(w.length)-1,r*2],
 `${w.length}!/(${Object.values(cnt).filter(v=>v>1).map(v=>v+"!").join("·")}) = ${r+1}, минус само слово = ${r}.`,`${w.length}! over repeats = ${r+1}, minus the word = ${r}.`,true)},
()=>{const r=ri(1,3),g=ri(1,3),y=6-r-g;if(y<1)return null;const num=r*r+g*g+y*y;
 return mk("prob",`Šesťstenná kocka má ${r}× červenú, ${g}× zelenú a ${y}× žltú stenu. Aká je pravdepodobnosť, že pri dvoch hodoch padne dvakrát stena rovnakej farby?`,fr(num,36),[fr(num-2,36),fr(1,3),fr(r+g+y,36),fr(num+4,36)],
 `(${r}² + ${g}² + ${y}²)/36 = ${num}/36 = ${frt(num,36)}.`,`(${r}² + ${g}² + ${y}²)/36 = ${frt(num,36)}.`)},
()=>{const a=ri(3,7),b=ri(2,5);const ao=Math.ceil(a/2),ae=Math.floor(a/2),bo=Math.ceil(b/2),be=Math.floor(b/2);const num=ao*bo+ae*be;
 return mk("prob",`Adéla vyberie náhodne číslo z množiny {1, …, ${a}}, Betka z množiny {1, …, ${b}}. Aká je pravdepodobnosť, že súčet vybraných čísel je párny?`,fr(num,a*b),[fr(a*b-num,a*b),fr(1,2),fr(num+1,a*b),fr(ao*bo,a*b)],
 `Оба нечётные ${ao}·${bo} + оба чётные ${ae}·${be} = ${num} из ${a*b}.`,`Both odd ${ao}·${bo} + both even ${ae}·${be} = ${num} of ${a*b}.`)},
()=>{const d=ri(3,5),L=ri(3,5);const r=d*(d-1)**(L-1);
 return mk("com",`Z číslic 1 až ${d} skladáme ${L}-ciferné čísla. Číslice sa môžu opakovať, ale rovnaké číslice nesmú ísť priamo po sebe. Koľko takých čísel existuje?`,r,[d**L,d*(d-1)*(d-2)>0?C(d,1)*fact(d)/fact(Math.max(d-L,0)):r+d,(d-1)**L,r+d],
 `Первую цифру выбираем ${d} способами, каждую следующую — ${d-1} (любая, кроме предыдущей): ${d}·${d-1}^${L-1} = ${r}.`,`${d}·${d-1}^${L-1} = ${r}.`,true)},
()=>{const n=ri(5,9),odd=Math.random()<.5;
 return mk("com",`Aký je v rozvoji výrazu (a + 1)<sup>${n}</sup> podľa binomickej vety súčet koeficientov pri ${odd?"nepárnych":"párnych"} mocninách a?`,2**(n-1),[2**n,2**(n-1)-1,C(n,Math.floor(n/2)),2**(n-1)+n],
 `Сумма всех коэффициентов 2^${n} = ${2**n}; при чётных и нечётных степенях поровну: ${2**(n-1)}.`,`All coefficients sum to ${2**n}; split equally: ${2**(n-1)}.`,true)},
()=>{const a=ri(-5,5),b=ri(-5,5),r=ri(2,6);const c=r*r-a*a-b*b;const d2=a*a+b*b;if(!d2)return null;const sq=x=>Number.isInteger(Math.sqrt(x))?String(Math.sqrt(x)):`√${x}`;
 return mk("ana",`Kružnica je daná rovnicou ${poly([[1,"x²"],[-2*a,"x"],[1,"y²"],[-2*b,"y"]])} = ${m(c)}. Vzdialenosť jej stredu od počiatku súradnicovej sústavy je:`,sq(d2),[sq(d2+1),sq(Math.abs(d2-1)||2),String(r),sq(d2+r*r)],
 `(${poly([[1,"x"],[-a,""]])})² + (${poly([[1,"y"],[-b,""]])})² = ${r*r} → центр [${m(a)}; ${m(b)}], расстояние √(${a*a} + ${b*b}) = ${sq(d2)}.`,`Centre [${a}; ${b}], distance ${sq(d2)}.`)},
()=>{const x1=ri(-5,3),y1=ri(-4,4);const dx=2*ri(1,4),dy=2*ri(-3,3);const x2=x1+dx,y2=y1+dy;const mx=(x1+x2)/2,my=(y1+y2)/2;const g=gcd(dx,dy);const A1=dx/g,B1=dy/g;const C1=-(A1*mx+B1*my);
 const eq=(a,b,c)=>`${poly([[a,"x"],[b,"y"],[c,""]])} = 0`;if(!B1)return null;
 return mk("ana",`Sú dané body A[${m(x1)}; ${m(y1)}] a B[${m(x2)}; ${m(y2)}]. Ktorá všeobecná rovnica priamky zodpovedá osi úsečky AB?`,eq(A1,B1,C1),[eq(B1,A1,-(B1*mx+A1*my)),eq(A1,-B1,-(A1*mx-B1*my)),eq(A1,B1,C1+A1),eq(-B1,A1,-(-B1*mx+A1*my))],
 `Середина [${mx}; ${my}], вектор AB (${dx}; ${dy}) — нормаль оси. ${eq(A1,B1,C1)}.`,`Midpoint [${mx}; ${my}], normal (${dx}; ${dy}).`)},
()=>{const k=pick([3,4,5]),L=ri(2,6);const S=L*k*k/2;if(!Number.isInteger(S))return null;
 return mk("geo",`Zo štvorca odstrihneme všetky štyri rohy tak, že každý ústrižok je rovnoramenný pravouhlý trojuholník s odvesnami dlhými ${k===3?"tretinu":k===4?"štvrtinu":"pätinu"} strany štvorca. Vzniknutý osemuholník má o ${L} cm² menší obsah než štvorec. Aký bol obsah štvorca?`,`${S} cm²`,[`${nf(S/2)} cm²`,`${S*2} cm²`,`${L*k} cm²`,`${S+L} cm²`],
 `Четыре уголка: 4·(s/${k})²/2 = 2s²/${k*k} = ${L} → s² = ${S}.`,`Four corners: 2s²/${k*k} = ${L} → s² = ${S}.`)},
()=>{const n=pick([7,9,11,13]);let iso=0,tot=0;const d=(i,j)=>{const x=Math.abs(i-j);return Math.min(x,n-x)};for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){tot++;const a=d(i,j),b=d(j,k),c=d(i,k);if(a===b||b===c||a===c)iso++}
 return mk("prob",`Na kružnici je ${n} bodov, ktoré ju delia na ${n} rovnakých oblúkov. Náhodne vyberieme tri z nich a spojíme ich. Aká je pravdepodobnosť, že vznikne rovnoramenný trojuholník?`,fr(iso,tot),[fr(iso+n,tot),fr(n*Math.floor((n-1)/2),tot),fr(1,3),fr(iso-3,tot)],
 `Всего C(${n},3) = ${tot}. Для каждой вершины-верхушки ${(n-1)/2} симметричных пар → ${n*(n-1)/2}${n%3===0?`, минус двойной счёт равносторонних`:""}: ${iso}. ${frt(iso,tot)}.`,`C(${n},3) = ${tot}; isosceles ${iso} → ${frt(iso,tot)}.`)},
()=>{const [p,q]=[pick([[1,2],[1,3],[2,3],[1,4]]),pick([[1,2],[1,3],[3,4]])];const num=p[0]*q[0],den=2*p[1]*q[1];
 return mk("geo",`V rovnobežníku ABCD leží bod E na strane AB tak, že AE = ${frt(p[0],p[1])}·AB, a bod F na strane AD tak, že AF = ${frt(q[0],q[1])}·AD. Aký je pomer obsahu trojuholníka AEF a obsahu rovnobežníka ABCD?`,fr(num,den),[fr(num,den/2),fr(num,2*den),fr(p[0]+q[0],den),fr(1,4)],
 `Треугольник ABD — половина параллелограмма. S(AEF) = ${frt(p[0],p[1])}·${frt(q[0],q[1])}·S(ABD) → ${frt(num,den)} от ABCD.`,`S(AEF) = ${frt(p[0],p[1])}·${frt(q[0],q[1])}·½·S(ABCD) = ${frt(num,den)}.`)},
()=>{const k=ri(1,4),r=ri(1,3);const a=k*r*ri(1,2);const num=a**3,den=r*r;const g=gcd(num,den);
 const f=(n,d)=>{const gg=gcd(n,d);n/=gg;d/=gg;return d===1?`${F(n,"π")}`:F(n,d+"π")};
 return mk("sol",`Kocka má hranu ${a} cm. Valec s polomerom podstavy ${r} cm má rovnaký objem ako kocka. Aká je výška valca (v cm)?`,f(num,den),[f(num,2*den),f(num*2,den),f(a*a,den),`${F(num,den)}·π`],
 `a³ = πr²v → v = ${a}³/(π·${r}²) = ${frt(num,den)}/π.`,`v = a³/(πr²) = ${frt(num,den)}/π.`)},
()=>{const x0=pick([0,1,2,3]),k=pick([1,3,5]);// midpoint with parameter A[k;1+k], B[3k;2]? generalize
 const kk=fr(1,pick([2,4]));const kv=eval(kk.replace(/<[^>]+>/g," ").trim().split(/\s+/).join("/"));const A=[kv,1+kv],Bp=[3*kv,2];const M=[(A[0]+Bp[0])/2,(A[1]+Bp[1])/2];
 const fx=v=>{for(const d of [1,2,4,8]){if(Number.isInteger(v*d))return fr(v*d,d)}return String(v)};
 return mk("ana",`Body A[k; 1 + k] a B[3k; 2] ležia na priamke m. Kde leží stred úsečky AB, ak k = ${kk}?`,`[${fx(M[0])}; ${fx(M[1])}]`,[`[${fx(M[0])}; ${fx(M[1]+0.5)}]`,`[${fx(M[0]*2)}; ${fx(M[1])}]`,`[${fx(M[0])}; ${fx(1+kv)}]`,`[${fx(kv)}; ${fx(M[1])}]`],
 `A[${frt(kv*4,4)}; ${frt((1+kv)*4,4)}], B[${frt(3*kv*4,4)}; 2]; середина — среднее координат.`,`Midpoint = average of coordinates.`)}];

window.NPSGEN={A,B,C:C2};
let seq=0;
// one valid item from a generator (retry on null / duplicates)
window.npsGenItem=function(g,c0){for(let t=0;t<20;t++){let r=null;try{r=g()}catch(e){r=null}if(!r||r.a<0||r.o.length!==4||new Set(r.o).size!==4||r.o.some(x=>/NaN|undefined|Infinity/.test(x)))continue;
 return {id:"gx"+Date.now().toString(36)+(seq++),c:r.c||c0,q:r.q,o:r.o,a:r.a,fixed:true,gen:1,e:{ru:"Сгенерированная задача по типу NPS. "+r.e.ru,en:"Generated NPS-style task. "+r.e.en}}}return null};
})();
