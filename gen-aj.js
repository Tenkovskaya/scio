/* AJ: generators of Use-of-English tasks in the format of real Scio 2026 papers.
   Sentences are assembled from templates and word lists, so every run gives new combinations. */
(function(){
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const P=[["Anna","she","her"],["Tom","he","his"],["my sister","she","her"],["our manager","she","her"],["Mark","he","his"],["Julia","she","her"],["my neighbour","he","his"],["the new intern","he","his"],["Petra","she","her"],["David","he","his"]];
function mc(c,q,correct,wrong,ru,en){const o=shuf([correct,...shuf(wrong).slice(0,3)]);if(new Set(o).size<4)return null;return {c,q,o,a:o.indexOf(correct),e:{ru,en}}}

const gram=[
 // future perfect
 ()=>{const [n,p]=pick(P);const [v,pp,obj]=pick([["finish","finished","university"],["buy","bought","a flat of "+(p==="she"?"her":"his")+" own"],["visit","visited","every continent"],["write","written","a novel"],["save","saved","enough money for a car"],["learn","learned","three foreign languages"],["leave","left","home"]]);const age=ri(25,40);
  return mc("gram",`${cap(n)} is still a student, but by the time ${p} is ${age}, ${p} expects ${p} ______ ${obj}.`,`will have ${pp}`,[`will had ${pp}`,`will to ${v}`,`have ${pp}`,`would ${v}`],
  `«By the time …» + ожидание о будущем → Future Perfect: <b>will have + V3</b> (действие завершится к моменту в будущем).`,`“By the time …” about the future → future perfect: <b>will have + past participle</b>.`)},
 // mandative subjunctive
 ()=>{const [n]=pick(P);const [who,verb]=pick([["The doctor","recommends"],["The doctor","insists"],["The lawyer","suggests"],["The coach","demands"],["The committee","recommends"]]);const [v,pp,ing,rest]=pick([["stay","stayed","staying","in hospital for another week"],["avoid","avoided","avoiding","sugar for a month"],["take","taken","taking","the medicine twice a day"],["see","seen","seeing","a specialist as soon as possible"],["rest","rested","resting","for at least two weeks"],["sign","signed","signing","nothing before Monday"]]);
  return mc("gram",`${who} ${verb} that ${n} ______ ${rest}.`,v,[`has ${pp}`,`had ${pp}`,ing,`${v}s`],
  `После recommend / insist / suggest / demand + that в формальном английском — сослагательное наклонение: <b>голый инфинитив</b> без -s (that he <b>${v}</b>).`,`After recommend / insist / suggest / demand + that, formal English uses the subjunctive: the <b>bare infinitive</b> (that he <b>${v}</b>).`)},
 // preposition + gerund
 ()=>{const [subj,adj]=pick([["Many people","are opposed"],["Most residents","object"],["Our team is","committed"],["The students","look forward"],["I","am used"],["She","is accustomed"]].map(x=>[x[0],x[1]]));const [v,ing,obj]=pick([["eat","eating","meat"],["pay","paying","for parking in the centre"],["work","working","at weekends"],["build","building","a new motorway here"],["use","using","plastic bags"],["share","sharing","an office"]]);
  const s=subj.endsWith(" is")?`${subj} ${adj} to ______ ${obj}.`:`${subj} ${adj} ______ ${obj}.`;const corr=subj.endsWith(" is")?ing:`to ${ing}`;const wrong=subj.endsWith(" is")?[v,`for ${ing}`,`on ${ing}`]:[`to ${v}`,`from ${ing}`,`against ${ing}`,`for ${ing}`];
  return mc("gram",s,corr,wrong,`В выражениях be opposed to / object to / look forward to / be used to / be committed to <b>to — предлог</b>, поэтому после него герундий: to <b>${ing}</b>.`,`In be opposed to / object to / look forward to / be used to / be committed to, <b>to is a preposition</b>, so a gerund follows: to <b>${ing}</b>.`)},
 // concession
 ()=>{const pairs=[["he gives the impression of honesty","you can’t really trust him","his friendly manner"],["the restaurant was almost empty","the service was very slow","the empty restaurant"],["she had trained for months","she didn’t win a medal","months of training"],["the tickets were expensive","the concert sold out in an hour","the high prices"],["it was raining heavily","we decided to go for a walk","the heavy rain"]];const [cl,main,np]=pick(pairs);
  if(Math.random()<.5)return mc("gram",`______ ${cl}, ${main}.`,pick(["Though","Although"]),["Despite","In spite","Regardless","Despite of"],`Дальше идет полное придаточное (подлежащее + сказуемое) → нужен союз <b>though / although</b>. Despite / in spite of требуют существительного или -ing.`,`A full clause follows → a conjunction: <b>though / although</b>. Despite / in spite of need a noun or -ing form.`);
  return mc("gram",`______ ${np}, ${main}.`,pick(["Despite","In spite of"]),["Although","Even though","Though","However"],`Дальше идет существительное (${np}), а не придаточное → <b>despite / in spite of</b>.`,`A noun phrase follows (${np}), not a clause → <b>despite / in spite of</b>.`)},
 // third conditional
 ()=>{const [n,p]=pick(P);const [v3,base,ps,obj,res]=pick([["caught","catch","caught","the earlier train","arrived on time"],["listened","listen","listened","to the advice","avoided the mistake"],["checked","check","checked","the forecast","taken an umbrella"],["saved","save","saved","the document","lost nothing"],["booked","book","booked","the tickets in advance","paid much less"],["taken","take","took","a taxi","caught the flight"]]);
  return mc("gram",`If ${n} ______ ${obj}, ${p} would have ${res}.`,`had ${v3}`,[`would have ${v3}`,`has ${v3}`,ps===v3?`would ${base}`:ps,`was ${base}ing`.replace("eing","ing")],
  `Нереальное прошлое (third conditional): <b>If + had + V3</b>, would have + V3. В части с if «would» не ставят.`,`Third conditional: <b>If + had + past participle</b>, would have + past participle. No “would” in the if-clause.`)},
 // modal perfect deduction
 ()=>{const [n,p]=pick(P);const T=pick([[`${cap(n)} looks exhausted this morning. ${cap(p)} ______ all night.`,"must have worked",["must work","should work","can’t have worked"],"Уверенный вывод о прошлом по факту → <b>must have + V3</b>.","A confident deduction about the past → <b>must have + past participle</b>."],
   [`${cap(n)} ______ the email – ${p} was offline the whole day.`,"can’t have sent",["must have sent","mustn’t send","shouldn’t have sent"],"Уверенность, что в прошлом чего-то не было → <b>can’t have + V3</b>.","Certainty that something did not happen → <b>can’t have + past participle</b>."],
   [`You ______ me you were coming – I would have cooked something!`,"should have told",["must have told","could tell","had to tell"],"Упрек/сожаление о прошлом → <b>should have + V3</b>.","Criticism or regret about the past → <b>should have + past participle</b>."]]);
  return mc("gram",T[0],T[1],T[2],T[3],T[4])},
 // wish
 ()=>{const T=pick([["I wish I ______ more free time these days.","had",["have","would have","had had"],"Сожаление о настоящем → <b>wish + Past Simple</b>.","Regret about the present → <b>wish + past simple</b>."],
   ["I wish I ______ to the party last Saturday – everyone says it was great.","had gone",["went","would go","have gone"],"Сожаление о прошлом → <b>wish + Past Perfect</b>.","Regret about the past → <b>wish + past perfect</b>."],
   ["I wish the neighbours ______ so much noise every night.","wouldn’t make",["don’t make","didn’t make it","haven’t made"],"Раздражение чужим повторяющимся поведением → <b>wish + would</b>.","Annoyance at someone’s repeated behaviour → <b>wish + would</b>."]]);return mc("gram",T[0],T[1],T[2],T[3],T[4])},
 // used to / be used to
 ()=>{const [n,p]=pick(P);const T=pick([[`${cap(n)} ______ getting up early, so the new job is no problem for ${p==="she"?"her":"him"}.`,"is used to",["used to","uses to","is using to"],"Привычка в настоящем → <b>be used to + -ing</b>.","Being accustomed now → <b>be used to + -ing</b>."],
   [`${cap(n)} ______ play the piano, but ${p} gave it up years ago.`,"used to",["is used to","was used to","use to"],"Прошлая привычка, которой больше нет → <b>used to + инфинитив</b>.","A past habit that has stopped → <b>used to + infinitive</b>."]]);return mc("gram",T[0],T[1],T[2],T[3],T[4])},
 // phrasal verbs
 ()=>{const T=pick([["I cannot be with you on your birthday, but I will make ______ to you, I promise!","it up",["for it","around","it out"],"make it up to sb = загладить вину перед кем-то.","make it up to sb = to compensate someone for a disappointment."],
   ["The match was ______ because of the storm.","called off",["called up","called on","called out"],"call off = отменить.","call off = cancel."],
   ["We have ______ of milk – could you buy some on your way home?","run out",["run off","run over","run into"],"run out of = закончиться (о запасе).","run out of = have none left."],
   ["The police promised to look ______ the complaint as soon as possible.","into",["after","for","up"],"look into = расследовать, разобраться.","look into = investigate."],
   ["She ______ a brilliant idea for the campaign during the meeting.","came up with",["came across","came down with","came round to"],"come up with = придумать.","come up with = think of (an idea)."],
   ["He ______ the job offer because the salary was too low.","turned down",["turned up","turned over","turned in"],"turn down = отклонить предложение.","turn down = refuse an offer."],
   ["Researchers ______ a survey of 2,000 households last year.","carried out",["carried on","carried off","carried away"],"carry out = провести (исследование).","carry out = conduct (a study)."]]);return mc("gram",T[0],T[1],T[2],T[3],T[4])},
 // inversion
 ()=>{const [n,p]=pick(P);const T=pick([[`Not only ______ late, but ${p} also forgot the tickets.`,`did ${p} arrive`,[`${p} arrived`,`${p} did arrive`,`arrived ${p}`],"После Not only в начале предложения — инверсия с вспомогательным глаголом: <b>did he arrive</b>.","After initial Not only → inversion with an auxiliary: <b>did he arrive</b>."],
   ["Hardly ______ the house when it started to rain.","had we left",["we had left","did we leave","we left"],"Hardly … when → инверсия + Past Perfect: <b>had we left</b>.","Hardly … when → inversion + past perfect: <b>had we left</b>."],
   ["Never before ______ such a beautiful sunset.","have I seen",["I have seen","I saw","seen I have"],"Never before в начале → инверсия: <b>have I seen</b>.","Initial never before → inversion: <b>have I seen</b>."]]);return mc("gram",T[0],T[1],T[2],T[3],T[4])},
 // reported questions
 ()=>{const [n]=pick(P);const [w,v,vd]=pick([["where","live","lived"],["why","leave","had left"],["how long","work","had worked"],["what","study","studied"]]);const corr=vd;
  return mc("gram",`${cap(n)} asked me ${w} I ______ before moving to Bratislava.`.replace("where I ______ before moving to Bratislava","where I ______ at that time"),corr,[`did I ${v}`,`do I ${v}`,`have I ${vd.replace("had ","")}`],"В косвенном вопросе прямой порядок слов (без do/did) и сдвиг времени назад.","Reported questions use statement word order (no do/did) and backshift.")},
 // passive future
 ()=>{const [obj,v3,v]=pick([["The new bridge","built","build"],["The results","published","publish"],["All applicants","informed","inform"],["The old factory","demolished","demolish"]]);
  return mc("gram",`${obj} ______ by the end of next year.`,`will have been ${v3}`,[`will have ${v3}`,`will be ${v}ing`.replace("eing","ing"),`has been ${v3}`],"Пассив + завершенность к сроку в будущем → <b>will have been + V3</b>.","Passive completed by a future point → <b>will have been + past participle</b>.")},
 // homophones (real format: which sentence needs the other word)
 ()=>{const H=pick([["bear","bare",["Alice didn’t want to bear the responsibility for such a hard task.","A pear tree will bear fruit some five years after planting.","Please bear with me while I explain what happened."],"The investigation laid bear the flaws in the security system."],
   ["weather","whether",["The weather in the mountains changes quickly.","We stayed inside because of the bad weather.","Strong companies can weather an economic crisis."],"I am not sure weather I should accept the offer."],
   ["piece","peace",["Could I have another piece of cake?","She played a difficult piece by Chopin.","Each piece of the puzzle was numbered."],"After years of war, the country finally lived in piece."],
   ["brake","break",["The driver hit the brake just in time.","My bike needs new brakes.","He had to brake suddenly on the icy road."],"Let’s take a short brake and continue in ten minutes."],
   ["principle","principal",["It is against my principles to lie.","The device works on a simple principle.","In principle, I agree with you."],"The school principle gave a speech at the ceremony."],
   ["stationary","stationery",["The car remained stationary at the lights.","A stationary bike is good for winter training.","Prices stayed stationary for a year."],"We need to order more stationary: pens, paper and envelopes."]]);
  const o=shuf([H[3],...H[2]]);return {c:"gram",q:`In the following sentence, the word “${H[0]}” must be replaced with the word “${H[1]}” for the sentence to make sense: ______`,o,a:o.indexOf(H[3]),e:{ru:`${H[0]} / ${H[1]} звучат одинаково, но значат разное. Только в одном предложении по смыслу нужно «${H[1]}».`,en:`${H[0]} and ${H[1]} sound the same but mean different things; only one sentence needs “${H[1]}”.`}}},
];

// word formation: [BASE, answer, frames]  ({N} = name, {p} = pronoun)
const WF=[["RELIEVE","RELIEF",["After days of worrying about the results, {N} felt immense ______ when the email finally arrived."]],
 ["THEORY","THEORETICALLY",["______, the plan should work, but nobody has tested it in practice yet."]],
 ["PERMIT","PERMISSION",["{N} asked the landlord for ______ to keep a cat in the flat."]],
 ["EASE","UNEASY",["{N} felt ______ about walking home alone through the dark park."]],
 ["CONSEQUENT","CONSEQUENCE",["{N} forgot to set the alarm; as a ______, {p} missed the morning meeting."]],
 ["DIVERSE","DIVERSIFY",["The company wants to ______ its products to attract younger customers."]],
 ["SHARP","SHARPENED",["{N} has carefully ______ all the kitchen knives."]],
 ["DISTINCT","DISTINCTIVE",["The architect has a ______ style that is easy to recognise."]],
 ["LOOSE","LOOSEN",["After sitting at the desk all day, {N} did some stretches to ______ the tight muscles."]],
 ["NEGOTIATE","RENEGOTIATE",["The two companies decided to ______ the contract because the original terms were outdated."]],
 ["DECIDE","INDECISIVE",["{N} is so ______ that choosing a dessert takes {o} ten minutes."]],
 ["RESPONSIBLE","IRRESPONSIBLE",["Leaving a small child alone in the car is completely ______."]],
 ["APPEAR","DISAPPEARANCE",["The police are investigating the sudden ______ of a valuable painting."]],
 ["STRONG","STRENGTHEN",["Regular exercise helps to ______ your bones and muscles."]],
 ["WIDE","WIDEN",["The city plans to ______ the main road to reduce traffic jams."]],
 ["COMFORT","UNCOMFORTABLE",["The seats on the night bus were so ______ that {N} couldn’t sleep at all."]],
 ["EXPLAIN","EXPLANATION",["The manager gave no ______ for the sudden change of plans."]],
 ["SUCCEED","SUCCESSFUL",["The campaign was so ______ that the company doubled its sales."]],
 ["CREATE","CREATIVITY",["Teachers should encourage ______ rather than memorisation."]],
 ["RELY","UNRELIABLE",["The bus service here is so ______ that most people drive to work."]],
 ["OCCASION","OCCASIONALLY",["{N} only ______ eats meat – maybe once a month."]],
 ["DEPEND","INDEPENDENCE",["Moving abroad gave {N} a new sense of ______."]],
 ["ACCURATE","INACCURATE",["The newspaper had to apologise for publishing ______ information."]],
 ["SIGNIFY","SIGNIFICANT",["There has been a ______ increase in the number of cyclists this year."]],
 ["COMPETE","COMPETITIVE",["The job market for young lawyers is extremely ______."]],
 ["ACHIEVE","ACHIEVEMENT",["Finishing the marathon was {N}’s greatest ______ of the year."]],
 ["POSSIBLE","IMPOSSIBLE",["Without a visa, it is ______ to enter the country."]],
 ["DANGER","ENDANGER",["Careless tourists can ______ rare plants in the national park."]],
 ["KNOW","KNOWLEDGEABLE",["Our guide was very ______ about the history of the castle."]],
 ["ANXIOUS","ANXIETY",["Many students suffer from ______ before important exams."]],
 ["PERSUADE","PERSUASIVE",["{N} made a very ______ argument, and the board accepted the proposal."]],
 ["ORIGIN","ORIGINALLY",["The building was ______ a factory, but now it is a gallery."]],
 ["MAINTAIN","MAINTENANCE",["The lift is closed today for regular ______."]],
 ["ANALYSE","ANALYSIS",["A detailed ______ of the data showed some surprising trends."]],
 ["BEHAVE","BEHAVIOUR",["The teacher praised the children for their excellent ______ during the trip."]],
 ["DEEP","DEPTH",["The lake reaches a ______ of almost forty metres."]],
 ["PROVE","PROOF",["The police had no ______ that {N} had been at the scene."]],
 ["SATISFY","DISSATISFIED",["Many customers were ______ with the new version of the app."]],
 ["PREDICT","UNPREDICTABLE",["Mountain weather is notoriously ______, so take warm clothes."]],
 ["HESITATE","HESITATION",["{N} accepted the offer without a moment’s ______."]]];
const ALT={BEHAVIOUR:["BEHAVIOR"],ANALYSIS:[],UNRELIABLE:[],SHARPENED:[]};
function wordForm(){const [base,ans,frames]=pick(WF);const [n,p]=pick(P);let q=pick(frames).replace("{N}",n).replace("{p}",p).replace("{o}",p==="she"?"her":"him");q=q.charAt(0).toUpperCase()+q.slice(1);
 return {c:"open",q:`${q} (${base})`,ans:[ans,...(ALT[ans]||[])],e:{ru:`${base} → <b>${ans}</b>. Посмотри, какая часть речи нужна в пропуске (существительное, прилагательное, наречие, глагол) и нужен ли отрицательный префикс по смыслу.`,en:`${base} → <b>${ans}</b>. Decide which part of speech the gap needs and whether the meaning requires a negative prefix.`}}}

// vocabulary in context ("closest in meaning")
const VC=[["unsolicited","The executive was inundated with unsolicited advice from her junior colleagues.","not asked for",["not accepted","offensive","not well-meant"]],
 ["take apart","He had to take the engine apart to find the source of the strange noise.","dismantle",["repair","remove","clean thoroughly"]],
 ["reluctant","The witness was reluctant to speak to journalists.","unwilling",["unable","afraid","eager"]],
 ["thrive","Small businesses tend to thrive in this part of the city.","do well",["survive","struggle","expand slowly"]],
 ["meticulous","She is meticulous about checking every detail of the contract.","very careful",["very quick","very strict","very nervous"]],
 ["mitigate","The new dam should mitigate the effects of flooding.","reduce",["prevent","measure","cause"]],
 ["notorious","The road is notorious for its traffic jams.","well known in a bad way",["completely unknown","rarely mentioned","praised"]],
 ["put off","We had to put off the meeting until next week.","postpone",["cancel","shorten","organise"]],
 ["scarce","Fresh water is becoming scarce in the region.","in short supply",["polluted","expensive","plentiful"]],
 ["bewildered","The tourists looked bewildered by the complicated ticket machine.","confused",["impressed","annoyed","bored"]],
 ["obsolete","Many of these skills will soon be obsolete.","out of date",["essential","rare","complicated"]],
 ["lenient","The judge was surprisingly lenient with the young offender.","not strict",["very harsh","unfair","quick"]],
 ["concise","Please keep your report concise.","short and clear",["detailed","polite","accurate"]],
 ["ample","There is ample space for luggage in the back.","more than enough",["hardly any","exactly enough","limited"]],
 ["deteriorate","His health began to deteriorate after the operation.","get worse",["improve","stay the same","be checked"]]];
function vocab(){const [w,s,c,wr]=pick(VC);return mc("vocab",`${s}\nIn the context of the sentence above, the ${w.includes(" ")?"expression":"word"} “${w}” is closest in meaning to ______.`,c,wr,`«${w}» здесь = <b>${c}</b>.`,`“${w}” here means <b>${c}</b>.`)}

window.AJGEN={gram,wordForm,vocab};
let gid=0;
window.ajGenItem=function(kind,idx){for(let i=0;i<30;i++){let it=null;try{it=kind==="open"?wordForm():kind==="vocab"?vocab():(idx!=null&&i<10?gram[idx%gram.length]:pick(gram))()}catch(e){it=null}
 if(!it)continue;if(it.o&&(it.o.length!==4||new Set(it.o).size!==4||it.a<0||it.o.some(x=>!x)))continue;
 it.id="ga"+(++gid)+"_"+Date.now().toString(36);it.fixed=1;it.gen=1;it.e={ru:"Сгенерированное задание по типу реального теста. "+it.e.ru,en:"Generated task modelled on the real test. "+it.e.en};return it}return null};
})();
