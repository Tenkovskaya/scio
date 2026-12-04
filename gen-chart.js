/* VŠP: generated graphs and tables in the style of real Scio 2026 papers (new data every time).
   Each generator returns {text, items:[3 items]}; text is the shared passage (SVG chart or HTML table). */
(function(){
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nf=x=>{const r=Math.round(x*100)/100;return String(r).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g," ")};
const esc=s=>String(s);
function numItem(q,val,cands,fmt,ru,en){const seen=new Set([fmt(val)]);const d=[];for(const x of shuf(cands)){if(!(isFinite(x)&&x>=0))continue;const s=fmt(x);if(!seen.has(s)){seen.add(s);d.push(x)}if(d.length===3)break}
 if(d.length<3)return null;const all=[val,...d].sort((a,b)=>a-b);return {c:"",q,o:all.map(fmt),a:all.indexOf(val),e:{ru,en}}}
function txtItem(q,correct,wrong,ru,en){const w=[...new Set(wrong.filter(x=>x!==correct))].slice(0,3);if(w.length<3)return null;const o=shuf([correct,...w]);return {c:"",q,o,a:o.indexOf(correct),e:{ru,en}}}

// ---------- SVG helpers ----------
function barChart(title,cats,series,names,max,step){const W=330,H=230,L=34,B=44,T=30,R=6;const pw=W-L-R,ph=H-T-B;const y=v=>T+ph-v/max*ph;
 let s=`<svg viewBox="0 0 ${W} ${H}" class="gch" role="img" aria-label="${title}"><text x="${W/2}" y="12" class="gt">${title}</text>`;
 s+=`<rect x="${L+20}" y="18" width="8" height="8" class="b0"/><text x="${L+31}" y="25" class="gl">${names[0]}</text><rect x="${L+150}" y="18" width="8" height="8" class="b1"/><text x="${L+161}" y="25" class="gl">${names[1]}</text>`;
 for(let v=0;v<=max;v+=2){s+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" class="gg"/>`+(v%step===0?`<text x="${L-3}" y="${y(v)+3}" class="ga" text-anchor="end">${v}</text>`:"")}
 const gw=pw/cats.length,bw=gw*0.3;cats.forEach((c,i)=>{const x0=L+gw*i+gw*0.18;series.forEach((ser,k)=>{s+=`<rect x="${x0+k*bw*1.15}" y="${y(ser[i])}" width="${bw}" height="${ph-(y(ser[i])-T)}" class="b${k}"/>`});
  const words=c.split(" ");s+=`<text x="${L+gw*i+gw/2}" y="${H-B+13}" class="ga" text-anchor="middle">${words[0]}</text>`;if(words[1])s+=`<text x="${L+gw*i+gw/2}" y="${H-B+23}" class="ga" text-anchor="middle">${words.slice(1).join(" ")}</text>`});
 s+=`<text x="10" y="${T+ph/2}" class="ga" transform="rotate(-90 10 ${T+ph/2})" text-anchor="middle">počet osôb</text></svg>`;return s}
function scatter(title,pts,xr,yr){const W=330,H=240,L=34,B=34,T=30,R=8;const pw=W-L-R,ph=H-T-B;const X=v=>L+(v-xr[0])/(xr[1]-xr[0])*pw,Y=v=>T+ph-(v-yr[0])/(yr[1]-yr[0])*ph;
 let s=`<svg viewBox="0 0 ${W} ${H}" class="gch" role="img" aria-label="${title}"><text x="${W/2}" y="12" class="gt">${title}</text><circle cx="${L+70}" cy="22" r="3.5" class="pd"/><text x="${L+77}" y="25" class="gl">dievča</text><rect x="${L+130}" y="18.5" width="7" height="7" class="pc"/><text x="${L+140}" y="25" class="gl">chlapec</text>`;
 for(let v=xr[0];v<=xr[1];v++){s+=`<line x1="${X(v)}" x2="${X(v)}" y1="${T}" y2="${T+ph}" class="gg"/><text x="${X(v)}" y="${T+ph+11}" class="ga" text-anchor="middle">${v}</text>`}
 for(let k=Math.round(yr[0]*10);k<=Math.round(yr[1]*10);k+=2){const v=k/10;s+=`<line x1="${L}" x2="${L+pw}" y1="${Y(v)}" y2="${Y(v)}" class="gg"/><text x="${L-3}" y="${Y(v)+3}" class="ga" text-anchor="end">${nf(v)}</text>`}
 pts.forEach(p=>{s+=p.g?`<rect x="${X(p.x)-3.5}" y="${Y(p.y)-3.5}" width="7" height="7" class="pc"/>`:`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.8" class="pd"/>`});
 s+=`<text x="${L+pw/2}" y="${H-4}" class="ga" text-anchor="middle">dĺžka (cm)</text><text x="9" y="${T+ph/2}" class="ga" transform="rotate(-90 9 ${T+ph/2})" text-anchor="middle">hmotnosť (kg)</text></svg>`;return s}
const wrap=(intro,body)=>`${intro}\n<span class="gwrap">${body}</span>`;

// ---------- 1. two bar charts: applicants/admitted, started/finished ----------
function gBars(){const pool=["všeobecná lingvistika","bulharčina","gréčtina","švédčina","japončina","fínčina","maďarčina","čínština","arabčina","nórčina","portugalčina","kórejčina"];const cats=shuf(pool).slice(0,5);
 const adm=[],app=[],st=[],fin=[];for(let i=0;i<5;i++){const share=pick([.25,.4,.5,.6,.75,.8,1/3,2/3,1]);const cand=[];for(let x=10;x<=28;x+=2){const y=x*share;if(Math.abs(y-Math.round(y))<1e-9&&Math.round(y)%2===0)cand.push(x)}if(!cand.length)return null;const a=pick(cand);const f=Math.round(a*share);const s=Math.max(f,a-2*ri(0,3));adm.push(a);st.push(s);fin.push(f);app.push(a+2*ri(1,10))}
 const max=Math.ceil((Math.max(...app)+1)/4)*4;
 const text=wrap("Grafy prezentujú informácie pre päť odborov jednej fakulty. Prvý graf znázorňuje počet prihlásených a prijatých osôb v danom akademickom roku. Druhý graf znázorňuje, koľko z prijatých osôb nastúpilo do 1. ročníka a koľko nakoniec štúdium úspešne dokončilo.",
  barChart("",cats,[app,adm],["prihlásených","prijatých"],max,4)+barChart("",cats,[st,fin],["nastúpilo do 1. ročníka","úspešne dokončilo"],max,4));
 const its=[];
 // Q1 share
 {const i=ri(0,4);const v=Math.round(fin[i]/adm[i]*1000)/10;const it=numItem(`Aký podiel osôb prijatých na odbor ${cats[i]} nakoniec štúdium úspešne dokončil?`,v,[Math.round(fin[i]/st[i]*1000)/10,Math.round(fin[i]/app[i]*1000)/10,Math.round(adm[i]/app[i]*1000)/10,100-v,v+10,v-10],x=>nf(x)+" %",
  `Принято ${adm[i]}, окончило ${fin[i]}: ${fin[i]}/${adm[i]} = ${nf(v)} %. Ловушка — делить на «nastúpilo» (${st[i]}) или на «prihlásených».`,`Admitted ${adm[i]}, finished ${fin[i]}: ${fin[i]}/${adm[i]} = ${nf(v)} %. Trap: dividing by “started” (${st[i]}) or by applicants.`);if(!it)return null;its.push(it)}
 // Q2 conditions
 {let T,U,set;for(let k=0;k<30;k++){T=2*ri(5,12)+1;U=2*ri(3,10)+1;set=cats.filter((c,i)=>adm[i]>=T&&fin[i]<U);if(set.length>=1&&set.length<=2)break;set=null}if(!set)return null;
  const fmt=s=>s.length===1?`len pre odbor ${s[0]}`:`pre každý odbor z dvojice ${s.join(", ")}`;const corr=fmt(set);const wr=[];for(let k=0;k<40&&wr.length<6;k++){const n=ri(1,2);const s=shuf(cats).slice(0,n);if(fmt(s)!==corr&&!wr.includes(fmt(s)))wr.push(fmt(s))}
  const it=txtItem(`Pre ktoré odbory platí, že na ne bolo prijatých aspoň ${T} osôb a zároveň štúdium úspešne dokončilo menej než ${U} osôb?`,corr,shuf(wr),`Выпиши по каждому направлению: принято ≥ ${T} и окончило < ${U}. Подходят: ${set.join(", ")}.`,`Check each field: admitted ≥ ${T} and finished < ${U}. Matching: ${set.join(", ")}.`);if(!it)return null;its.push(it)}
 // Q3 not started
 {const i=ri(0,4);const v=adm[i]-st[i];const fmt=x=>x===0?"Všetci prijatí nastúpili.":String(x);const it=numItem(`Koľkí z tých, ktorí boli prijatí na odbor ${cats[i]}, do 1. ročníka <b>nenastúpili</b>?`,v,[0,v+2,v+4,Math.max(0,v-2),adm[i]-fin[i],st[i]-fin[i],app[i]-adm[i]],fmt,
  `Принято ${adm[i]}, поступило в 1-й курс ${st[i]} → не пришли ${v}.`,`Admitted ${adm[i]}, started ${st[i]} → ${v} did not start.`);if(!it)return null;its.push(it)}
 return {c:"graf",text,items:its}}

// ---------- 2. scatter: newborns ----------
function gScatter(){const n=ri(12,15);const pts=[];const used=new Set();for(let k=0;pts.length<n&&k<200;k++){const x=ri(46,58),y=ri(27,43)/10,g=Math.random()<.5?1:0;const key=x+"_"+y;if(used.has(key))continue;used.add(key);pts.push({x,y,g})}
 const girls=pts.filter(p=>!p.g),boys=pts.filter(p=>p.g);if(girls.length<4||boys.length<4)return null;
 const text=wrap(`Graf zachytáva údaje (dĺžku v cm, hmotnosť v kg) o ${n} novorodencoch narodených v pôrodnici v januári. Všetky hmotnosti sú celočíselné násobky 0,1 kg, všetky dĺžky sú celočíselné násobky 1 cm.`,scatter("január",pts,[45,59],[2.4,4.4]));
 const its=[];
 {const Lx=ri(48,55),Wy=ri(30,38)/10;if(girls.some(p=>p.x===Lx||Math.abs(p.y-Wy)<1e-9))return null;const v=girls.filter(p=>p.x>Lx&&p.y>Wy).length;
  const it=numItem(`Koľko sa narodilo dievčat, ktoré merali viac než ${Lx} cm a zároveň mali hmotnosť vyššiu než ${nf(Wy)} kg?`,v,[v+1,v+2,Math.max(0,v-1),v+3,girls.filter(p=>p.x>Lx).length,girls.filter(p=>p.y>Wy).length],String,
  `Смотрим только кружки правее ${Lx} и выше ${nf(Wy)}: их ${v}.`,`Only circles right of ${Lx} and above ${nf(Wy)}: ${v}.`);if(!it)return null;its.push(it)}
 {const Lx=ri(49,56);const sel=boys.filter(p=>p.x<Lx);if(sel.length<2||boys.some(p=>p.x===Lx))return null;const v=Math.round(sel.reduce((a,p)=>a+p.y,0)/sel.length*100)/100;if(Math.abs(v*20-Math.round(v*20))>1e-9)return null;
  const it=numItem(`Aká bola priemerná hmotnosť tých chlapcov, ktorí merali menej než ${Lx} cm?`,v,[v+0.2,v-0.2,v+0.1,v-0.15,v+0.25,Math.round(boys.reduce((a,p)=>a+p.y,0)/boys.length*100)/100],x=>nf(x)+" kg",
  `Квадраты левее ${Lx}: ${sel.map(p=>nf(p.y)).join(" + ")} = ${nf(sel.reduce((a,p)=>a+p.y,0))}; делим на ${sel.length} → ${nf(v)} kg.`,`Squares left of ${Lx}: sum ${nf(sel.reduce((a,p)=>a+p.y,0))} ÷ ${sel.length} = ${nf(v)} kg.`);if(!it)return null;its.push(it)}
 {const ws=girls.map(p=>p.y).sort((a,b)=>b-a);if(ws[0]===ws[1]||ws[1]===ws[2])return null;const g2=girls.find(p=>p.y===ws[1]);const g1=girls.find(p=>p.y===ws[0]);
  const it=numItem("Koľko cm meralo dievča, ktoré malo zo všetkých dievčat druhú najvyššiu pôrodnú hmotnosť?",g2.x,[g1.x,g2.x+1,g2.x-1,g2.x+2,...girls.map(p=>p.x)],x=>x+" cm",
  `Самый высокий кружок — ${nf(ws[0])} kg, второй — ${nf(ws[1])} kg, его длина ${g2.x} см.`,`Highest circle ${nf(ws[0])} kg, second ${nf(ws[1])} kg; its length is ${g2.x} cm.`);if(!it)return null;its.push(it)}
 return {c:"graf",text,items:its}}

// ---------- 3. nested table: patients ----------
const TIMES={2:"dvakrát",3:"trikrát",4:"štyrikrát",1.5:"jedenapolkrát",2.5:"dvaapolkrát"};
function gTable(){const u=pick([56,64,72,48,112]);const r1=pick([[3,1],[2,1],[1,2],[1,3],[3,2],[2,3]]);const r2=pick([[3,1],[2,1],[1,2],[1,3],[3,2],[2,3]]);
 // children / adults: injuries total, with imaging, without imaging; nausea
 const kT=u*ri(2,5),kTech=kT*r1[0]/(r1[0]+r1[1]);const aT=u*ri(1,3),aTech=aT*r2[0]/(r2[0]+r2[1]);if(!Number.isInteger(kTech)||!Number.isInteger(aTech))return null;
 const kN=u*ri(1,4)/ (Math.random()<.5?2:1),aN=u*ri(1,4);if(!Number.isInteger(kN))return null;
 const row=(a,b,c,d)=>[a+d,a,b,d];const R=[row(kT,kTech,0,kN),row(aT,aTech,0,aN)];const tot=R[0].map((v,i)=>v+R[1][i]);const f=n=>nf(n);
 const table=`<table class="gtab"><thead><tr><th rowspan="3"></th><th colspan="4">počet ošetrených pacientov</th></tr><tr><th rowspan="2">celkovo</th><th colspan="2">úrazy</th><th rowspan="2">nevoľnosti<br><small>(vždy bez zobrazovacích techník)</small></th></tr><tr><th>celkovo</th><th>z toho s použitím zobrazovacích techník</th></tr></thead><tbody><tr><th>deti</th>${R[0].map(v=>`<td>${f(v)}</td>`).join("")}</tr><tr><th>dospelí</th>${R[1].map(v=>`<td>${f(v)}</td>`).join("")}</tr><tr><th>celkovo</th>${tot.map(v=>`<td>${f(v)}</td>`).join("")}</tr></tbody></table>`;
 const text=wrap("Tabuľka zobrazuje počty ošetrených pacientov na urgentnej ambulancii okresnej nemocnice počas prázdnin (t. j. mesiacov júl a august).",table);
 const its=[];const who=pick([["dospelých pacientov",1],["detských pacientov",0],["pacientov",2]]);const Rw=who[1]===2?tot:R[who[1]];
 {const v=(Rw[1]-Rw[2])+Rw[3];const it=numItem(`Celkovo koľko ${who[0]} bolo ošetrených bez použitia zobrazovacích techník?`,v,[Rw[1]-Rw[2],Rw[3],Rw[2],Rw[0]-Rw[3],v+u],f,
  `Без техник = (травмы − с техниками) + все nevoľnosti: (${f(Rw[1])} − ${f(Rw[2])}) + ${f(Rw[3])} = ${f(v)}.`,`Without imaging = (injuries − with imaging) + all nausea: (${f(Rw[1])} − ${f(Rw[2])}) + ${f(Rw[3])} = ${f(v)}.`);if(!it)return null;its.push(it)}
 {const fr=pick([[1,3,"o jednu tretinu"],[1,2,"o polovicu"],[1,4,"o jednu štvrtinu"]]);const base=tot[2];const v=base*fr[1]/(fr[0]+fr[1]);if(!Number.isInteger(v))return null;
  const it=numItem(`Cez prázdniny narástol počet úrazov ošetrených pomocou zobrazovacích techník oproti ich súčtu za mesiace máj a jún ${fr[2]}. Celkovo koľko úrazov bolo ošetrených pomocou zobrazovacích techník za máj a jún?`,v,[base-base*fr[0]/fr[1],base*(1-fr[0]/fr[1]),base*fr[0]/fr[1],v+u/2,base].map(Math.round),f,
  `Летом = весна × (1 + ${fr[0]}/${fr[1]}). Весна = ${f(base)} : ${fr[0]+fr[1]}/${fr[1]} = ${f(v)}. Ловушка — вычесть ${fr[0]}/${fr[1]} от летнего числа.`,`Summer = spring × (1 + ${fr[0]}/${fr[1]}). Spring = ${f(base)} ÷ ${fr[0]+fr[1]}/${fr[1]} = ${f(v)}. Trap: subtracting ${fr[0]}/${fr[1]} of the summer number.`);if(!it)return null;its.push(it)}
 {const i=pick([0,1]);const tech=R[i][2],no=R[i][1]-R[i][2];const r=tech/no;const big=r>=1?r:1/r;if(!TIMES[big])return null;const corr=`${TIMES[big]} ${r>=1?"viac":"menej"}`;
  const wr=Object.values(TIMES).flatMap(t=>[t+" viac",t+" menej"]).filter(x=>x!==corr);const nm=i?"dospelých":"detských";
  const it=txtItem(`Koľkokrát menej alebo viac ${nm} pacientov s úrazom bolo ošetrených s použitím zobrazovacích techník než bez ich použitia?`,corr,[`${TIMES[big]} ${r>=1?"menej":"viac"}`,...shuf(wr)],
  `С техниками ${f(tech)}, без них ${f(R[i][1])} − ${f(tech)} = ${f(no)}. ${f(tech)} : ${f(no)} = ${nf(r)}.`,`With imaging ${f(tech)}, without ${f(no)}. Ratio ${nf(r)}.`);if(!it)return null;its.push(it)}
 return {c:"tab",text,items:its}}

// ---------- 4. timetable ----------
const hm=m=>`${Math.floor(m/60)}.${String(m%60).padStart(2,"0")}`;
function gTimetable(){const dur={L1:pick([35,40,45]),L2:pick([55,60,65]),L3:pick([25,30])};const delayed=shuf(["L1","L2","L3"]).slice(0,2);
 const deps=[];let t=7*60+ri(0,5)*5+30;while(deps.length<16&&t<19*60){const l=pick(["L1","L2","L3"]);const d=delayed.includes(l)&&Math.random()<.7?pick([10,15,20,25,30]):0;deps.push({t,l,d});t+=pick([25,30,35,40,45,55,60,70])}
 if(deps.length<12)return null;const arr=x=>x.t+dur[x.l]+x.d;
 const table=`<table class="gtab tt"><tbody><tr><th>odjazd</th>${deps.map(x=>`<td><b>${hm(x.t)}</b></td>`).join("")}</tr><tr><th>linka</th>${deps.map(x=>`<td>${x.l}</td>`).join("")}</tr><tr><th>meškanie</th>${deps.map(x=>`<td>${x.d||""}</td>`).join("")}</tr></tbody></table>`;
 const text=wrap(`Z Novej Lehoty do Nemčíc jazdia tri rôzne linky autobusu. Kvôli obchádzke naberajú dve linky na trase meškanie. V tabuľke sú uvedené odjazdy z Novej Lehoty všetkých spojov a meškanie (v minútach), ktoré autobusy majú pri príjazde do Nemčíc. Trvanie jazdy bez meškania: L1 ${dur.L1} minút, L2 ${dur.L2} minút, L3 ${dur.L3} minút.`,table);
 const its=[];
 {const v=deps.filter(x=>dur[x.l]+x.d>=60).length;const it=numItem("Celkovo koľko spojov prichádza do Nemčíc najmenej hodinu po odchode z Novej Lehoty?",v,[v+1,v+2,Math.max(0,v-1),v-2,deps.filter(x=>x.l==="L2").length,deps.filter(x=>x.d>0).length],String,
  `Время в пути = базовое + опоздание. Считаем рейсы с ≥ 60 мин: ${v}.`,`Travel time = base + delay. Count trips with ≥ 60 min: ${v}.`);if(!it)return null;its.push(it)}
 {const start=deps[ri(1,5)].t;const feas0=deps.filter(x=>x.t>=start);const lim=arr(feas0[ri(2,Math.min(6,feas0.length-1))]);const feas=feas0.filter(x=>arr(x)<=lim);if(!feas.length)return null;const v=Math.min(...feas.map(x=>dur[x.l]+x.d));
  const it=numItem(`Pokiaľ Tomáš potrebuje byť v Nemčiciach najneskôr o ${hm(lim)} a nemôže vyraziť z Novej Lehoty skôr ako o ${hm(start)}, najmenej koľko času strávi jazdou v autobuse?`,v,[dur.L1,dur.L2,dur.L3,v+5,v+10,v+15].filter(x=>x!==v),x=>x+" minút",
  `Подходят рейсы с отправлением не раньше ${hm(start)} и прибытием не позже ${hm(lim)}; из них минимальное время в пути ${v} мин.`,`Trips leaving at ${hm(start)} or later and arriving by ${hm(lim)}; the shortest ride is ${v} min.`);if(!it)return null;its.push(it)}
 {const X=arr(deps[ri(5,deps.length-1)])+pick([5,10,15]);const ok=deps.filter(x=>arr(x)<=X);if(ok.length<4)return null;const best=ok.reduce((a,b)=>arr(b)>arr(a)?b:a);if(ok.filter(x=>arr(x)===arr(best)).length>1)return null;
  const lab=x=>`spojom ${x.l} o ${hm(x.t)}`;const wrong=shuf(deps.filter(x=>x!==best&&Math.abs(x.t-best.t)<=120)).map(lab);
  const it=txtItem(`Jánovi odchádza o ${hm(X)} z Nemčíc autobus ďalej. Ktorým spojom by mal odísť z Novej Lehoty, aby v Nemčiciach čakal čo najkratší čas?`,lab(best),wrong,
  `Нужен рейс с самым поздним прибытием, но не позже ${hm(X)}: ${lab(best)} прибывает в ${hm(arr(best))}. Не забудь про опоздания — поздний выезд не значит позднее прибытие.`,`Pick the latest arrival not after ${hm(X)}: ${lab(best)} arrives at ${hm(arr(best))}. Mind the delays.`);if(!it)return null;its.push(it)}
 return {c:"tab",text,items:its}}

let gid=0;
window.vspChartGroup=function(c,avoid){const gens=c==="graf"?[gBars,gScatter]:[gTable,gTimetable];let first=pick(gens.filter(g=>g!==avoid))||gens[0];for(let i=0;i<300;i++){let g=null;const gen=i<200?first:pick(gens);try{g=gen()}catch(e){g=null}if(g)g.gen=gen;
 if(!g||g.items.length!==3||g.items.some(it=>!it||it.o.length!==4||new Set(it.o).size!==4||it.a<0))continue;
 const pid="gp"+(++gid)+"_"+Date.now().toString(36);g.items.forEach((it,k)=>{it.c=c;it.id=pid+"_"+k;it.p=pid;it.fixed=1;it.gen=1;it.g="n";it.e={ru:"Сгенерированная задача по типу реального теста. "+it.e.ru,en:"Generated task modelled on the real test. "+it.e.en}});
 return {pid,gen:g.gen,passage:{t:"",text:g.text},items:g.items}}return null};
})();
