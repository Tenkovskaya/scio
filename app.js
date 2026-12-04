/* Scio NPS 2027 trainer — static, progress in localStorage */
"use strict";
const BANK=window.BANK;
const SECS=["vsp","mats","aj"].filter(s=>BANK&&BANK[s]);
const $=s=>document.querySelector(s);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmtT=ms=>{const t=Math.max(0,Math.ceil(ms/1000));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
const LET="ABCDE",LET2="EFGH";
const pts=x=>{const r=Math.round(x*100)/100;return S.lang!=="en"?String(r).replace(".",","):String(r)};

/* ---------- storage ---------- */
const KEY="scio2027";
const S=(()=>{let d={};try{d=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
  return Object.assign({lang:"ru",target:2,stats:{vsp:{},mat:{},aj:{}},exams:{vsp:[],mat:[],aj:[]},days:{},les:{}},d)})();
S.les=S.les||{};S.steps=S.steps||{};
SECS.forEach(s=>{S.stats[s]=S.stats[s]||{};S.exams[s]=S.exams[s]||[]});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function record(sec,id,ok){const st=S.stats[sec][id]||{n:0,k:0};st.n++;if(ok)st.k++;st.l=ok?1:0;st.t=Date.now();S.stats[sec][id]=st;S.days[today()]=(S.days[today()]||0)+1;save()}

/* ---------- i18n ---------- */
const I={
ru:{eFor:"Для чего",eLangSk:"язык теста СЛОВАЦКИЙ",ePct60:"нужно 60+ перцентиль",eForm:"Форма",eFormV:"<b>prezenčne (очно)</b> — не онлайн",eReg:"Регистрация до",eLate:"поздняя, с доплатой, до",ePay:"Оплатить до",ePrice:"Стоимость",ePriceV:"Точная цена видна в e-shop Scio после входа и зависит от прайса на день записи. Ориентир с scio.sk (ноябрь 2026): очно 72 €, онлайн 53 €. При поздней записи — доплата. Впиши реальную цену ниже.",ePlace:"Где",ePlaceV:"Город выбираешь при записи (Bratislava). Очные тесты обычно проходят в зданиях средних школ; точный адрес и аудитория — только в приглашении. Город можно сменить в профиле до 12 дней до теста.",eInv:"Приглашение (pozvánka)",eInvV:"Появится в профиле Scio (Moje skúšky), придёт письмо, только электронно. Проверь: имя, тест и язык, форму prezenčne, адрес здания, время начала (после начала здание закрывают), что взять. Сохрани в телефон или распечатай.",eRes:"Результаты",eResV:d=>`Окончательные — через 14–20 дней. Указание отправить их в вузы — в профиле, до ${d}`,eMine:"Мои данные из e-shop и приглашения (сохраняются в браузере):",fPrice:"Цена, €",fPlace:"Адрес из приглашения",fTime:"Начало",fOrder:"№ заказа",scioReg:"Запись на Scio (очно)",scioLead:"Пошагово для каждого твоего срока. Везде выбирай форму ПРЕЗЕНЧНО (очно), не онлайн: FMFI засчитывает только очный MAT на словацком, онлайн-тесты 2027 не принимает.",scioTerms:"сроки и регистрация",scioCond:"условия Scio (сроки, оплата, возврат)",scioOnce:"Один раз",scioRules:["Регистрация закрывается не позже чем за 15 дней до теста; поздняя — до 5-го дня, с доплатой.","Оплатить нужно не позже чем за 12 дней до теста.","Город, срок и форму можно менять в профиле до 12 дней до теста.","Приглашение появляется в профиле за 10–2 дня до теста.","Окончательные результаты — через 14–20 дней. В вузы они уходят только по твоему указанию в профиле (можно дать до 4 дней после теста).","Отказ за 12+ дней — возврат 65 %, позже — без возврата."],uni:"Поступление",uniLead:"Сроки, документы и статусы по факультетам. Отметки сохраняются в этом браузере.",allSteps:"Все шаги",programs:"Программы",facts:"Условия приёма",links:"Ссылки",stepsH:"Что сделать",doneMark:"сделано / отправлено",notDone:"не сделано",overdue:"срок прошёл",approx:"примерно",myScio:"Мои экзамены Scio",nextExam:"до ближайшего экзамена",checklist:"Чеклист поступления",openAll:"Все шаги и вузы",doneOf:(a,b)=>`сделано ${a} из ${b}`,examIn:n=>n>0?`через ${n} дн.`:n===0?"сегодня":"прошёл",planWhy:"Почему такие даты: MAT стоит первым (30.1), чтобы при неудаче успеть пересдать его 20.3 или 24.4 — FMFI засчитывает лучший результат, заявление туда до 31.3. VŠP (20.2) и AJ (20.3) дают результаты до середины апреля, это раньше дедлайна EUBA 1.5.2027. Срок 24.4 для VŠP и AJ не подходит: результат пришёл бы после 1.5.",noLetters:"Мотивационное письмо и рекомендации эти факультеты для бакалавриата не требуют (по их сайтам на 28.11.2026). Главное — Scio, e-prihláška, оплата и документы об образовании.",checked:"Данные с сайтов факультетов, проверено 28.11.2026. Перед подачей перепроверь по ссылкам.",fac:"Факультет",need:"Нужен Scio",appBy:"Заявление до",pctShort:"ориентир перцентиля",plan:"мест",lead:"Подготовка к Национальным сравнительным экзаменам Scio: VŠP, математика на словацком и английский язык. Тест в формате экзамена, тренажёр с объяснениями, справочник и прогресс.",
 home:"Главная",learn:"С нуля",test:"Тест",train:"Тренажёр",ref:"Справочник",hint:"Подсказка",lessonOpen:"Урок",checkSelf:n=>`Проверь себя: ${n} базовых вопросов`,level:"Уровень",lvlAll:"все",lvlBase:"базовые",startZero:"Начни с нуля",startZeroNote:"Уроки разжёвывают основы с самого начала: проценты, дроби, степени, корни, порядок действий, логику, базовую грамматику. После каждого урока — короткая проверка из простых вопросов.",lesDone:(a,b)=>`пройдено уроков: ${a} из ${b}`,baseScore:(a,b)=>`базовые: ${a}/${b}`,read:"прочитан",markRead:"Отметить как прочитанный",learnIntro:"Иди по урокам сверху вниз. Прочитай урок, потом нажми «Проверь себя». Кнопка «!» у любого вопроса даёт подсказку и сам урок.",
 foot:"Тренировочные задания составлены самостоятельно; в MAT SK, VŠP и AJ добавлены задачи из опубликованных тестов Scio 2025/2026 (© Scio). Прогресс хранится только в этом браузере.",
 daysTo:"дней до экзамена",daysTo1:"день до экзамена",daysTo2:"дня до экзамена",examDay:"Сегодня экзамен. Удачи!",examPast:"Этот срок уже прошёл, выбери следующий.",
 targetTerm:"Мой срок",terms:"Сроки NPS 2027",termNote:"Все сроки — субботы. Какие тесты проходят в каждый срок и точную дату окончания регистрации проверь на scio.sk: для мартовского срока регистрация обычно закрывается примерно в начале марта, позже растёт плата.",
 ready:"Готовность",readyHow:"Готовность = 40 % точность последних ответов + 30 % охват банка + 30 % лучший пробный тест.",
 acc:"точность",cov:"охват",mock:"лучший тест",lv:["старт","в пути","хорошо","почти готово","готово"],
 perDay:n=>`Чтобы пройти все новые вопросы до экзамена, решай примерно ${n} в день.`,
 todayDone:n=>`Сегодня решено: ${n}`,
 open:"Открыть",questions:"вопросов",
 rules:"Правила экзамена",
 data:"Мои данные",exp:"Скачать прогресс",imp:"Загрузить прогресс",reset:"Сбросить всё",resetSure:"Нажми ещё раз, чтобы удалить весь прогресс",
 cats:"Темы",all:"все",none:"снять",src:"Какие вопросы",srcAll:"все",srcNew:"новые",srcBad:"мои ошибки",howMany:"Сколько",start:"Начать",
 noQ:"Нет вопросов под этот выбор.",check:"Проверить",next:"Дальше",finish:"Завершить",right:"Верно",wrong:"Неверно",corrAns:"Правильный ответ",
 yourAns:"Твой ответ",noAns:"без ответа",expl:"Объяснение",again:"Ещё раз",toStart:"К выбору",
 trainDone:"Тренировка завершена",weak:"Слабые места",typeAns:"Впиши ответ",listen:"Прослушать",listening:"Звучит…",playsLeft:n=>`осталось прослушиваний: ${n}`,noTTS:"Браузер не поддерживает озвучку. Текст записи:",showText:"Показать текст записи",
 fullTest:"Режим экзамена",miniTest:"Мини-тест",fullDesc:"Генерируется из базы: те же блоки заданий, их порядок, число, время частей и варианты A–D, что на реальном тесте. Без подсказок, вычет −1/3 за ошибку.",examN:"Экзамен",task:"Задание",tasks:"Задания",pctl:"Примерный перцентиль",pctlNote:"Очень грубая оценка: мы считаем, что средний участник набирает около 40 % от максимума. Реальный перцентиль зависит от того, кто писал тест в этот срок.",byBlock:"По блокам",sheetH:"Лист ответов",examRules:"На экзамене: нельзя возвращаться к предыдущей части, подсказок нет, за неверный ответ с выбором −1/3 балла, за пропуск 0.",miniDesc:"Треть объёма и времени: удобно на каждый день.",
 part:"Часть",of:"из",prev:"Назад",flag:"Отметить",unflag:"Снять отметку",clear:"Стереть ответ",endPart:"Завершить часть",endTest:"Сдать тест",sure:"Нажми ещё раз для подтверждения",
 answered:"отвечено",nextPart:"Следующая часть",partBreak:"Часть завершена. В следующей части вернуться к предыдущей нельзя, как на экзамене.",timeUp:"Время вышло",
 result:"Результат",points:"баллов",okN:"верно",badN:"неверно",skipN:"пропущено",byCat:"По темам",review:"Разбор",filtAll:"все",filtBad:"ошибки и пропуски",filtOk:"верные",
 history:"История тестов",noHist:"Пока нет пройденных тестов.",running:"Идёт тест",resume:"Продолжить",abandon:"Прервать тест",
 stats:"Точность по темам",seen:"решено",lastWrong:"ошибок сейчас",
 keys:"Клавиши: 1–5 выбор ответа, Enter — дальше.",
 openNote:"Открытый вопрос: впиши одно слово заглавными буквами. За ошибку баллы не снимаются.",
 an2Note:"Задание из двух частей: выбери по одному варианту в каждой колонке. Балл только за обе верные.",
 matLang:"В Словакии MAT сдаётся только на словацком (это раздел MAT SK). Английская версия есть у Scio в Чехии и принимается отдельными вузами — проверь, какой язык нужен твоему вузу.",
 ttsHint:"Аудио озвучивается голосом браузера (английский). На экзамене запись звучит из колонок."},
en:{eFor:"For",eLangSk:"test language SLOVAK",ePct60:"60+ percentile needed",eForm:"Form",eFormV:"<b>prezenčne (in person)</b> — not online",eReg:"Register by",eLate:"late, with surcharge, until",ePay:"Pay by",ePrice:"Price",ePriceV:"The exact price shows in the Scio e-shop after you log in and follows the price list on the day you register. Guide from scio.sk (Nov 2026): in person €72, online €53. Late registration costs extra. Enter the real price below.",ePlace:"Where",ePlaceV:"You pick the city when registering (Bratislava). In-person tests are usually held in secondary-school buildings; the exact address and room are only in the invitation. You can change the city in your profile up to 12 days before.",eInv:"Invitation (pozvánka)",eInvV:"Appears in your Scio profile (Moje skúšky), with an email, electronic only. Check: name, test and language, form prezenčne, building address, start time (the building is locked once it starts), what to bring. Save it to your phone or print it.",eRes:"Results",eResV:d=>`Final results 14–20 days later. Instruct Scio to send them to universities in your profile by ${d}`,eMine:"My details from the e-shop and invitation (saved in this browser):",fPrice:"Price, €",fPlace:"Address from invitation",fTime:"Start",fOrder:"Order no.",scioReg:"Scio registration (in person)",scioLead:"Step by step for each of your dates. Always choose the IN-PERSON form (prezenčne), not online: FMFI only counts in-person MAT in Slovak and does not accept online tests in 2027.",scioTerms:"dates and registration",scioCond:"Scio terms (deadlines, payment, refunds)",scioOnce:"Once",scioRules:["Registration closes at least 15 days before the test; late registration until the 5th day, with a surcharge.","Pay no later than 12 days before the test.","City, date and form can be changed in your profile up to 12 days before.","The invitation appears in your profile 10–2 days before the test.","Final results come 14–20 days later. They go to universities only on your instruction in the profile (possible up to 4 days after the test).","Cancelling 12+ days before refunds 65%; later, no refund."],uni:"Admissions",uniLead:"Deadlines, documents and status for each faculty. Your ticks are saved in this browser.",allSteps:"All steps",programs:"Programmes",facts:"Admission rules",links:"Links",stepsH:"To do",doneMark:"done / sent",notDone:"not done",overdue:"overdue",approx:"approx.",myScio:"My Scio exams",nextExam:"to the next exam",checklist:"Admission checklist",openAll:"All steps and faculties",doneOf:(a,b)=>`${a} of ${b} done`,examIn:n=>n>0?`in ${n} days`:n===0?"today":"done",planWhy:"Why these dates: MAT goes first (30.1) so that if it goes badly you can retake it on 20.3 or 24.4 — FMFI counts the best result, and its application deadline is 31.3. VŠP (20.2) and AJ (20.3) results arrive by mid-April, before EUBA's 1.5.2027 deadline. The 24.4 term does not work for VŠP and AJ: the result would come after 1.5.",noLetters:"These faculties do not ask for a motivation letter or references for bachelor study (per their websites on 28.11.2026). What matters is Scio, the e-application, the fee and your school documents.",checked:"From the faculty websites, checked 28.11.2026. Double-check via the links before applying.",fac:"Faculty",need:"Scio needed",appBy:"Apply by",pctShort:"percentile guide",plan:"places",lead:"Preparation for Scio's National Comparative Exams: VŠP, mathematics in Slovak and English language. Exam-style tests, a trainer with explanations, reference notes and progress tracking.",
 home:"Home",learn:"From zero",test:"Test",train:"Trainer",ref:"Reference",hint:"Hint",lessonOpen:"Lesson",checkSelf:n=>`Check yourself: ${n} starter questions`,level:"Level",lvlAll:"all",lvlBase:"starter",startZero:"Start from zero",startZeroNote:"Lessons explain the basics from the very beginning: percentages, fractions, powers, roots, order of operations, logic, basic grammar. Each lesson ends with a short check of easy questions.",lesDone:(a,b)=>`lessons done: ${a} of ${b}`,baseScore:(a,b)=>`starter: ${a}/${b}`,read:"read",markRead:"Mark as read",learnIntro:"Work through the lessons top to bottom. Read a lesson, then press \"Check yourself\". The \"!\" button on any question gives a hint and the lesson itself.",
 foot:"Practice tasks are original; MAT SK, VŠP and AJ also include tasks from published Scio 2025/2026 papers (© Scio). Progress is stored only in this browser.",
 daysTo:"days to the exam",daysTo1:"day to the exam",daysTo2:"days to the exam",examDay:"Exam day today. Good luck!",examPast:"This term has passed; pick the next one.",
 targetTerm:"My term",terms:"NPS 2027 dates",termNote:"All dates are Saturdays. Check scio.sk for which tests run on each date and the exact registration deadline: for the March term registration usually closes around early March, and late registration costs more.",
 ready:"Readiness",readyHow:"Readiness = 40% accuracy of latest answers + 30% bank coverage + 30% best practice test.",
 acc:"accuracy",cov:"coverage",mock:"best test",lv:["starting","on the way","good","almost ready","ready"],
 perDay:n=>`To see every new question before the exam, do about ${n} a day.`,
 todayDone:n=>`Done today: ${n}`,
 open:"Open",questions:"questions",
 rules:"Exam rules",
 data:"My data",exp:"Download progress",imp:"Load progress",reset:"Reset everything",resetSure:"Click again to delete all progress",
 cats:"Topics",all:"all",none:"clear",src:"Which questions",srcAll:"all",srcNew:"new",srcBad:"my mistakes",howMany:"How many",start:"Start",
 noQ:"No questions match this selection.",check:"Check",next:"Next",finish:"Finish",right:"Correct",wrong:"Wrong",corrAns:"Correct answer",
 yourAns:"Your answer",noAns:"no answer",expl:"Explanation",again:"Again",toStart:"Back to setup",
 trainDone:"Practice finished",weak:"Weak spots",typeAns:"Type your answer",listen:"Play",listening:"Playing…",playsLeft:n=>`plays left: ${n}`,noTTS:"Your browser cannot read aloud. Transcript:",showText:"Show transcript",
 fullTest:"Exam mode",miniTest:"Mini test",fullDesc:"Generated from the bank: the same task blocks, order, counts, part timing and A–D options as the real test. No hints, −1/3 for a wrong answer.",examN:"Exam",task:"Task",tasks:"Tasks",pctl:"Approximate percentile",pctlNote:"A very rough estimate: we assume the average candidate scores about 40% of the maximum. Your real percentile depends on who took the test on that date.",byBlock:"By block",sheetH:"Answer sheet",examRules:"As in the exam: you cannot return to a previous part, there are no hints, a wrong multiple-choice answer costs −1/3 point, a blank costs 0.",miniDesc:"A third of the length and time: handy every day.",
 part:"Part",of:"of",prev:"Back",flag:"Flag",unflag:"Unflag",clear:"Clear answer",endPart:"End part",endTest:"Submit test",sure:"Click again to confirm",
 answered:"answered",nextPart:"Next part",partBreak:"Part finished. As in the exam, you cannot return to the previous part.",timeUp:"Time is up",
 result:"Result",points:"points",okN:"correct",badN:"wrong",skipN:"skipped",byCat:"By topic",review:"Review",filtAll:"all",filtBad:"wrong & skipped",filtOk:"correct",
 history:"Test history",noHist:"No tests taken yet.",running:"Test in progress",resume:"Resume",abandon:"Abandon test",
 stats:"Accuracy by topic",seen:"done",lastWrong:"current mistakes",
 keys:"Keys: 1–5 pick an answer, Enter for next.",
 openNote:"Open question: write one word in capital letters. No points are deducted for a wrong answer.",
 an2Note:"Two-part task: pick one option in each column. The point counts only if both are right.",
 matLang:"In Slovakia MAT is offered only in Slovak (see the MAT SK section). Scio offers an English version in the Czech Republic, accepted by some universities — check which language your university needs.",
 ttsHint:"Audio is read by your browser's English voice. In the exam the recording is played through speakers."},
sk:{eFor:"Na čo",eLangSk:"jazyk testu SLOVENČINA",ePct60:"treba percentil 60+",eForm:"Forma",eFormV:"<b>prezenčne</b> — nie online",eReg:"Prihlásiť do",eLate:"neskorá, s príplatkom, do",ePay:"Zaplatiť do",ePrice:"Cena",ePriceV:"Presnú cenu uvidíš v e-shope Scio po prihlásení, platí cenník v deň prihlášky. Orientačne podľa scio.sk (nov. 2026): prezenčne 72 €, online 53 €. Neskorá prihláška je drahšia. Skutočnú cenu zapíš nižšie.",ePlace:"Kde",ePlaceV:"Mesto vyberáš pri prihláške (Bratislava). Prezenčné skúšky bývajú v budovách stredných škôl; presnú adresu a miestnosť nájdeš až v pozvánke. Mesto zmeníš v profile najneskôr 12 dní pred skúškou.",eInv:"Pozvánka",eInvV:"Objaví sa v profile Scio (Moje skúšky), príde e-mail, len elektronicky. Skontroluj: meno, test a jazyk, formu prezenčne, adresu budovy, čas začiatku (po začiatku sa budova zamkne), čo si vziať. Ulož si ju do mobilu alebo vytlač.",eRes:"Výsledky",eResV:d=>`Konečné o 14–20 dní. Pokyn na odoslanie na vysoké školy daj v profile do ${d}`,eMine:"Moje údaje z e-shopu a pozvánky (ukladajú sa v prehliadači):",fPrice:"Cena, €",fPlace:"Adresa z pozvánky",fTime:"Začiatok",fOrder:"Č. objednávky",scioReg:"Prihláška na Scio (prezenčne)",scioLead:"Krok za krokom pre každý tvoj termín. Vždy vyber formu PREZENČNE, nie online: FMFI uznáva len prezenčnú MAT po slovensky a online testy v roku 2027 neprijíma.",scioTerms:"termíny a registrácia",scioCond:"obchodné podmienky Scio (termíny, platba, storno)",scioOnce:"Raz",scioRules:["Riadna uzávierka je najneskôr 15 dní pred skúškou; neskorá prihláška do 5. dňa, s príplatkom.","Zaplatiť najneskôr 12 dní pred skúškou.","Mesto, termín a formu zmeníš v profile najneskôr 12 dní pred skúškou.","Pozvánka sa objaví v profile 10 až 2 dni pred skúškou.","Konečné výsledky o 14–20 dní. Na univerzity idú len na tvoj pokyn v profile (do 4 dní po skúške).","Storno 12+ dní vopred — vrátenie 65 %, neskôr bez vrátenia."],uni:"Prijímačky",uniLead:"Termíny, doklady a stav pre každú fakultu. Označenia sa ukladajú v tomto prehliadači.",allSteps:"Všetky kroky",programs:"Programy",facts:"Podmienky prijatia",links:"Odkazy",stepsH:"Čo treba urobiť",doneMark:"hotové / odoslané",notDone:"nehotové",overdue:"po termíne",approx:"približne",myScio:"Moje skúšky Scio",nextExam:"do najbližšej skúšky",checklist:"Kontrolný zoznam prijímačiek",openAll:"Všetky kroky a fakulty",doneOf:(a,b)=>`hotové ${a} z ${b}`,examIn:n=>n>0?`o ${n} dní`:n===0?"dnes":"prebehla",planWhy:"Prečo tieto termíny: MAT je prvá (30.1), aby si ju v prípade neúspechu stihla zopakovať 20.3 alebo 24.4 — FMFI berie najlepší výsledok, prihláška tam do 31.3. Výsledky VŠP (20.2) a AJ (20.3) prídu do polovice apríla, pred termínom EUBA 1.5.2027. Termín 24.4 pre VŠP a AJ nevyhovuje: výsledok by prišiel po 1.5.",noLetters:"Motivačný list ani odporúčania tieto fakulty na bakalárske štúdium nežiadajú (podľa ich webov k 28.11.2026). Rozhoduje Scio, e-prihláška, poplatok a doklady o vzdelaní.",checked:"Údaje z webov fakúlt, overené 28.11.2026. Pred podaním si ich over cez odkazy.",fac:"Fakulta",need:"Potrebný Scio",appBy:"Prihláška do",pctShort:"orientačný percentil",plan:"miest",lead:"Príprava na Národné porovnávacie skúšky Scio: VŠP, matematika a anglický jazyk. Testy vo formáte skúšky, trenažér s vysvetleniami, prehľad učiva a sledovanie pokroku.",
 home:"Domov",learn:"Od nuly",test:"Test",train:"Trenažér",ref:"Prehľad",hint:"Nápoveda",lessonOpen:"Lekcia",checkSelf:n=>`Over sa: ${n} základných otázok`,level:"Úroveň",lvlAll:"všetky",lvlBase:"základné",startZero:"Začni od nuly",startZeroNote:"Lekcie vysvetľujú základy úplne od začiatku: percentá, zlomky, mocniny, odmocniny, poradie operácií, logiku, základnú gramatiku. Každá lekcia končí krátkou kontrolou z ľahkých otázok.",lesDone:(a,b)=>`prečítané lekcie: ${a} z ${b}`,baseScore:(a,b)=>`základné: ${a}/${b}`,read:"prečítané",markRead:"Označiť ako prečítané",learnIntro:"Prechádzaj lekcie zhora nadol. Prečítaj lekciu a potom stlač „Over sa“. Tlačidlo „!“ pri každej otázke ukáže nápovedu aj samotnú lekciu.",
 foot:"Cvičné úlohy sú pôvodné; v MAT SK, VŠP a AJ sú aj úlohy zo zverejnených testov Scio 2025/2026 (© Scio). Pokrok sa ukladá len v tomto prehliadači.",
 daysTo:"dní do skúšky",daysTo1:"deň do skúšky",daysTo2:"dni do skúšky",examDay:"Dnes je skúška. Veľa šťastia!",examPast:"Tento termín už prebehol, vyber si ďalší.",
 targetTerm:"Môj termín",terms:"Termíny NPS 2027",termNote:"Všetky termíny sú soboty. Ktoré testy sa konajú v ktorom termíne a presný koniec prihlasovania over na scio.sk: na marcový termín sa prihlasovanie zvyčajne končí začiatkom marca, neskoršie prihlásenie je drahšie.",
 ready:"Pripravenosť",readyHow:"Pripravenosť = 40 % úspešnosť posledných odpovedí + 30 % pokrytie banky + 30 % najlepší cvičný test.",
 acc:"úspešnosť",cov:"pokrytie",mock:"najlepší test",lv:["začiatok","na ceste","dobre","takmer pripravená","pripravená"],
 perDay:n=>`Aby si do skúšky prešla všetky nové otázky, rieš asi ${n} denne.`,
 todayDone:n=>`Dnes vyriešené: ${n}`,
 open:"Otvoriť",questions:"otázok",
 rules:"Pravidlá skúšky",
 data:"Moje údaje",exp:"Stiahnuť pokrok",imp:"Nahrať pokrok",reset:"Vymazať všetko",resetSure:"Klikni ešte raz a celý pokrok sa vymaže",
 cats:"Témy",all:"všetky",none:"zrušiť",src:"Aké otázky",srcAll:"všetky",srcNew:"nové",srcBad:"moje chyby",howMany:"Koľko",start:"Začať",
 noQ:"Tomuto výberu nezodpovedajú žiadne otázky.",check:"Skontrolovať",next:"Ďalej",finish:"Ukončiť",right:"Správne",wrong:"Nesprávne",corrAns:"Správna odpoveď",
 yourAns:"Tvoja odpoveď",noAns:"bez odpovede",expl:"Vysvetlenie",again:"Znova",toStart:"Späť na výber",
 trainDone:"Tréning ukončený",weak:"Slabé miesta",typeAns:"Napíš odpoveď",listen:"Prehrať",listening:"Prehráva sa…",playsLeft:n=>`zostáva prehratí: ${n}`,noTTS:"Prehliadač nevie čítať nahlas. Prepis nahrávky:",showText:"Zobraziť prepis",
 fullTest:"Režim skúšky",miniTest:"Mini test",fullDesc:"Zostaví sa z banky: rovnaké bloky úloh, ich poradie, počet, čas častí a možnosti A–D ako na skutočnom teste. Bez nápovedy, −1/3 bodu za chybu.",examN:"Skúška",task:"Úloha",tasks:"Úlohy",pctl:"Približný percentil",pctlNote:"Veľmi hrubý odhad: predpokladáme, že priemerný účastník získa asi 40 % z maxima. Skutočný percentil závisí od toho, kto test v danom termíne písal.",byBlock:"Podľa blokov",sheetH:"Odpoveďový hárok",examRules:"Ako na skúške: k predchádzajúcej časti sa nedá vrátiť, nápoveda nie je, nesprávna odpoveď s výberom stojí −1/3 bodu, vynechaná 0.",miniDesc:"Tretina rozsahu a času: dobré na každý deň.",
 part:"Časť",of:"z",prev:"Späť",flag:"Označiť",unflag:"Zrušiť označenie",clear:"Vymazať odpoveď",endPart:"Ukončiť časť",endTest:"Odovzdať test",sure:"Klikni ešte raz na potvrdenie",
 answered:"zodpovedané",nextPart:"Ďalšia časť",partBreak:"Časť je ukončená. Ako na skúške, k predchádzajúcej časti sa už nedá vrátiť.",timeUp:"Čas vypršal",
 result:"Výsledok",points:"bodov",okN:"správne",badN:"nesprávne",skipN:"vynechané",byCat:"Podľa tém",review:"Rozbor",filtAll:"všetky",filtBad:"chyby a vynechané",filtOk:"správne",
 history:"História testov",noHist:"Zatiaľ žiadne testy.",running:"Prebieha test",resume:"Pokračovať",abandon:"Prerušiť test",
 stats:"Úspešnosť podľa tém",seen:"vyriešené",lastWrong:"aktuálne chyby",
 keys:"Klávesy: 1–5 výber odpovede, Enter ďalej.",
 openNote:"Otvorená otázka: napíš jedno slovo veľkými písmenami. Za chybu sa body neodpočítavajú.",
 an2Note:"Úloha z dvoch častí: vyber po jednej možnosti v každom stĺpci. Bod získaš, len ak sú správne obe.",
 matLang:"Na Slovensku sa MAT píše len po slovensky (sekcia MAT SK). Anglickú verziu ponúka Scio v Česku a uznávajú ju niektoré vysoké školy: over si, aký jazyk potrebuje tvoja škola.",
 ttsHint:"Nahrávku číta anglický hlas prehliadača. Na skúške znie nahrávka z reproduktorov.",
 fallback:"Vysvetlenia, lekcie a prehľad zatiaľ nie sú preložené do slovenčiny, preto sa zobrazujú po anglicky."}};

const t=(k,...a)=>{const v=(I[S.lang]||I.ru)[k];return typeof v==="function"?v(...a):(v??k)};
const T3=(ru,en,sk)=>S.lang==="sk"?sk:S.lang==="ru"?ru:en;
const LOC=()=>S.lang==="ru"?"ru-RU":S.lang==="sk"?"sk-SK":"en-GB";
const L=o=>o==null?"":typeof o==="string"?o:(o[S.lang]||(S.lang==="sk"?o.en:"")||o.ru||"");

/* ---------- section meta ---------- */
const META={
 vsp:{name:"VŠP",c:"var(--vsp)",full:{ru:"Všeobecné študijné predpoklady — общие учебные предпосылки",en:"Všeobecné študijné predpoklady — general study aptitude",sk:"Všeobecné študijné predpoklady"},lang:{ru:"на словацком",en:"in Slovak",sk:"po slovensky"},
  parts:{ru:["1-я часть: вербальная, 33 задания, 35 мин","2-я часть: аналитическая и числовая, 33 задания, 50 мин"],en:["Part 1: verbal, 33 tasks, 35 min","Part 2: analytical & numerical, 33 tasks, 50 min"],sk:["1. časť: verbálna, 33 úloh, 35 min","2. časť: analytická a číselná, 33 úloh, 50 min"]}},
 mats:{name:"MAT SK",c:"var(--mats)",full:{ru:"Matematika — математика на словацком (так её сдают в Словакии)",en:"Matematika — mathematics in Slovak (the version taken in Slovakia)",sk:"Matematika — slovenská verzia testu"},lang:{ru:"на словацком",en:"in Slovak",sk:"po slovensky"},parts:{ru:["35 заданий, 90 мин"],en:["35 tasks, 90 min"],sk:["35 úloh, 90 min"]}},
 mat:{name:"MAT EN",c:"var(--mat)",full:{ru:"Mathematics — математика на английском (версия Scio CZ)",en:"Mathematics in English (Scio CZ version)",sk:"Mathematics — matematika po anglicky (verzia Scio CZ)"},lang:{ru:"на английском",en:"in English",sk:"po anglicky"},parts:{ru:["30 заданий, 90 мин"],en:["30 tasks, 90 min"],sk:["30 úloh, 90 min"]}},
 aj:{name:"AJ",c:"var(--aj)",full:{ru:"Anglický jazyk — английский язык",en:"English language",sk:"Anglický jazyk"},lang:{ru:"на английском",en:"in English",sk:"po anglicky"},parts:{ru:["60 заданий: аудирование 22 мин, чтение 20 мин, языковые средства 20 мин"],en:["60 tasks: listening 22 min, reading 20 min, use of English 20 min"],sk:["60 úloh: počúvanie 22 min, čítanie 20 min, jazykové prostriedky 20 min"]}}};
const INSTR={
 syn:{ru:"Выбери слово, наиболее близкое по значению к подчёркнутому.",en:"Choose the word closest in meaning to the underlined one.",sk:"Vyber slovo s najbližším významom k podčiarknutému."},
 ant:{ru:"Выбери слово с противоположным значением.",en:"Choose the word with the opposite meaning.",sk:"Vyber slovo s opačným významom."},
 an:{ru:"Выбери пару с тем же отношением, что и в заданной паре (порядок важен).",en:"Choose the pair with the same relationship as the given pair (order matters).",sk:"Vyber dvojicu s rovnakým vzťahom ako v zadanej dvojici (na poradí záleží)."},
 an2:{ru:"Дополни аналогию: одно слово из левой и одно из правой колонки.",en:"Complete the analogy: one word from the left and one from the right column.",sk:"Doplň analógiu: jedno slovo z ľavého a jedno z pravého stĺpca."},
 dop:{ru:"Выбери вариант, который лучше всего дополняет предложение.",en:"Choose the option that best completes the sentence.",sk:"Vyber možnosť, ktorá najlepšie dopĺňa vetu."},
 txt:{ru:"Прочитай текст и ответь на вопрос.",en:"Read the text and answer the question.",sk:"Prečítaj text a odpovedz na otázku."},
 cmp:{ru:"Сравни величины A и B.",en:"Compare quantities A and B.",sk:"Porovnaj veličiny A a B."},
 suf:{ru:"Реши, хватает ли данных (1) и (2), чтобы ответить на вопрос.",en:"Decide whether statements (1) and (2) are enough to answer the question.",sk:"Rozhodni, či údaje (1) a (2) stačia na zodpovedanie otázky."},
 listen:{ru:"Прослушай запись и ответь на вопрос.",en:"Listen to the recording and answer the question.",sk:"Vypočuj si nahrávku a odpovedz na otázku."},
 read:{ru:"Прочитай текст и выбери один верный ответ.",en:"Read the text and choose one correct answer.",sk:"Prečítaj text a vyber jednu správnu odpoveď."},
 vocab:{ru:"Что значит выделенное слово или выражение?",en:"What does the underlined word or phrase mean?",sk:"Čo znamená podčiarknuté slovo alebo výraz?"},
 gram:{ru:"Выбери вариант, который правильно заполняет пропуск.",en:"Choose the option that correctly fills the gap.",sk:"Vyber možnosť, ktorá správne dopĺňa medzeru."},
 dop2:{ru:"Выбери пару слов, которая лучше всего заполняет оба пропуска.",en:"Choose the pair of words that best fills both gaps.",sk:"Vyber dvojicu slov, ktorá najlepšie dopĺňa obe medzery."},
 synant:{ru:"Выбери синоним (A–D) и антоним (E–H) подчёркнутого слова.",en:"Choose a synonym (A–D) and an antonym (E–H) of the underlined word.",sk:"Vyber synonymum (A–D) a antonymum (E–H) podčiarknutého slova."},
 odd:{ru:"Какая часть текста не относится к нему по смыслу или логике?",en:"Which part of the text does not belong to it?",sk:"Ktorá časť textu doň obsahovo alebo logicky nepatrí?"},
 vypl:{ru:"Выбери утверждение, которое обязательно следует из текста.",en:"Choose the statement that necessarily follows from the text.",sk:"Vyber tvrdenie, ktoré z textu nutne vyplýva."},
 cmp2:{ru:"Прочитай два текста и ответь на вопрос.",en:"Read both texts and answer the question.",sk:"Prečítaj oba texty a odpovedz na otázku."},
 graf:{ru:"Ответь по графику.",en:"Answer using the chart.",sk:"Odpovedz podľa grafu."},
 tab:{ru:"Ответь по таблице.",en:"Answer using the table.",sk:"Odpovedz podľa tabuľky."},
 vyraz:{ru:"Посчитай по определению операции.",en:"Work it out from the definition of the operation.",sk:"Vypočítaj podľa definície operácie."},
 lgs:{ru:"Общие условия действуют для всех вопросов набора, условие «Ak navyše platí» — только для этого вопроса.",en:"The shared conditions apply to every question in the set; \"Ak navyše platí\" applies only to this one.",sk:"Spoločné podmienky platia pre všetky otázky skupiny, podmienka „Ak navyše platí“ len pre túto otázku."},
 match:{ru:"Какому тексту (A–D) соответствует утверждение? Один текст можно выбирать несколько раз.",en:"Which text (A–D) does the statement refer to? A text may be chosen more than once.",sk:"Ku ktorému textu (A–D) patrí tvrdenie? Text možno vybrať aj viackrát."},
 conv:{ru:"Выбери самую уместную реакцию.",en:"Choose the most appropriate response.",sk:"Vyber najvhodnejšiu reakciu."},
 cloze:{ru:"Выбери слово, которое лучше всего подходит в пропуск в тексте.",en:"Choose the word that best fits the gap in the text.",sk:"Vyber slovo, ktoré najlepšie pasuje do medzery v texte."},
 open:{ru:"Впиши ОДНО слово заглавными буквами. Если в скобках дано слово, образуй от него нужную форму.",en:"Write ONE word in capitals. If a word is given in brackets, form the right word from it.",sk:"Napíš JEDNO slovo veľkými písmenami. Ak je v zátvorke slovo, utvor z neho správny tvar."}};
const TERMS=[["2027-01-30"],["2027-02-20"],["2027-03-20"],["2027-04-24"]];
const fmtDate=s=>{const d=new Date(s+"T08:00:00");return d.toLocaleDateString(LOC(),{day:"numeric",month:"long",year:"numeric"})};
["LESSONS","HINTS","HINT_LES"].forEach(k=>{window[k]=window[k]||{};if(!window[k].mats)window[k].mats=window[k].mat});if(window.REF&&!window.REF.mats)window.REF.mats=window.REF.mat;
const byId={};SECS.forEach(s=>{byId[s]={};BANK[s].items.forEach(it=>byId[s][it.id]=it)});
const catOf=(sec,c)=>L(BANK[sec].cats[c]);

/* ---------- readiness ---------- */
function readiness(sec){
 const items=BANK[sec].items,st=S.stats[sec];let seen=0,ok=0;
 items.forEach(it=>{const s=st[it.id];if(s){seen++;if(s.l)ok++}});
 const acc=seen?ok/seen:0,cov=seen/items.length;
 const ex=S.exams[sec].filter(e=>e.full).slice(-5);const mk=ex.length?Math.max(0,Math.min(1,Math.max(...ex.map(e=>e.score/e.max)))):0;
 const accW=acc*Math.min(1,seen/40); // need some volume before accuracy counts fully
 const r=Math.round(100*(.4*accW+.3*cov+.3*mk));
 return {r,acc,cov,mk,seen,ok,total:items.length,unseen:items.length-seen,bad:seen-ok,hasMock:ex.length>0};
}
const lvl=r=>t("lv")[r<25?0:r<50?1:r<70?2:r<85?3:4];
function daysLeft(){const d=new Date(TERMS[S.target][0]+"T08:00:00");const n=new Date();n.setHours(0,0,0,0);return Math.round((d-n)/864e5)}
const plural=n=>S.lang==="en"?(n===1?t("daysTo1"):t("daysTo")):S.lang==="sk"?(n===1?t("daysTo1"):n>=2&&n<=4?t("daysTo2"):t("daysTo")):(n%10===1&&n%100!==11?t("daysTo1"):(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?t("daysTo2"):t("daysTo"));

/* ---------- routing ---------- */
let RUN=null,TRAIN=null;const TCONF={};
function route(){const h=location.hash.replace(/^#\/?/,"");const [sec,view]=h.split(/[-\/]/);
 if(sec==="uni")return {sec:"uni",view:view||"all"};
 if(SECS.includes(sec))return {sec,view:["learn","test","train","ref"].includes(view)?view:"learn",les:h.split("/")[1]};return {sec:"home"}}
function go(h){if(location.hash!==h)location.hash=h;else render()}
window.addEventListener("hashchange",()=>{render();window.scrollTo(0,0)});
function tabs(){const r=route();
 $("#tabs").innerHTML=`<a href="#home" style="--c:var(--accent)" aria-selected="${r.sec==="home"}">${t("home")}</a><a href="#uni" style="--c:var(--accent)" aria-selected="${r.sec==="uni"}">${t("uni")}</a>`+SECS.map(s=>`<a href="#${s}-learn" style="--c:${META[s].c}" aria-selected="${r.sec===s}"><span class="dot"></span>${META[s].name}</a>`).join("")}
function render(){try{render0()}catch(err){console.error(err);const a=document.getElementById("app");if(a)a.innerHTML=`<section class="panel"><p class="callout">Страница загрузилась не полностью (старая версия файла в кеше). Обнови страницу: Cmd+Shift+R / Ctrl+F5.<br>The page loaded only partly (an old cached file). Hard-reload: Cmd+Shift+R / Ctrl+F5.</p><p class="small">${String(err&&err.message||err)}</p></section>`}}
function render0(){document.documentElement.lang=S.lang;document.title=S.lang==="ru"?"Scio NPS 2027 – тренажёр":S.lang==="sk"?"Scio NPS 2027 – trenažér":"Scio NPS 2027 – practice";
 $("#lead").textContent=t("lead");$("#foot").textContent=t("foot");
 document.querySelectorAll("#langSeg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===S.lang));
 tabs();const r=route();const app=$("#app");
 if(r.sec==="home"){app.innerHTML=homeView();bindHome();return}
 if(r.sec==="uni"){app.innerHTML=uniView(r.view);bindSteps(app);bindScores(app);return}
 const sub=`<nav class="subnav" style="--c:${META[r.sec].c}">${["learn","train","test","ref"].map(v=>`<a href="#${r.sec}-${v}" ${r.view===v?'aria-current="page"':""}>${t(v)}${v==="test"&&RUN&&RUN.sec===r.sec&&!RUN.done?" •":""}</a>`).join("")}</nav>`;
 const head=`<section class="panel" style="gap:8px;border-top:5px solid ${META[r.sec].c}"><div class="row between"><h2>${META[r.sec].name} <span class="small">· ${L(META[r.sec].lang)}</span></h2><span class="small">${BANK[r.sec].items.length} ${t("questions")}</span></div><p class="note">${L(META[r.sec].full)}. ${L(META[r.sec].parts).join(" · ")}</p>${r.sec==="mat"?`<p class="callout">${t("matLang")}</p>`:""}${S.lang==="sk"?`<p class="small">${t("fallback")}</p>`:""}</section>`;
 app.innerHTML=head+sub+`<div id="view" style="display:flex;flex-direction:column;gap:20px"></div>`;
 ({learn:learnView,test:testView,train:trainView,ref:refView})[r.view](r.sec,$("#view"));
}
$("#langSeg").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;S.lang=b.dataset.v;save();render()});

/* ---------- ADMISSIONS ---------- */
const dTo=d=>{const x=new Date(d+"T08:00:00");const n=new Date();n.setHours(0,0,0,0);return Math.round((x-n)/864e5)};
const shortD=d=>new Date(d+"T08:00:00").toLocaleDateString(LOC(),{day:"numeric",month:"short"});
function stepRow(st){const done=S.steps[st.id];const late=!done&&dTo(st.d)<0;const fac=(window.UNIS.find(u=>u.id===st.f)||{}).short||(st.f==="scio"?"Scio":"");
 return `<li class="step ${done?"done":""} ${late?"late":""}"><button class="chk" data-step="${st.id}" aria-pressed="${!!done}" title="${done?t("doneMark"):t("notDone")}">${done?"✓":""}</button>
  <div class="sbody"><div class="smeta"><b>${st.ap?"≈ ":""}${shortD(st.d)}</b>${fac?` · <span class="ftag">${fac}</span>`:""}${late?` · <span class="lt">${t("overdue")}</span>`:""}${done?` · ${t("doneMark")} ${new Date(done).toLocaleDateString(LOC())}`:""}</div>
  <span>${L(st.t)}</span>${st.n?`<span class="small">${L(st.n)}</span>`:""}${st.u?` <a class="small" href="${st.u}" target="_blank" rel="noopener">${st.u.replace(/^https?:\/\/|mailto:/,"").replace(/\/$/,"").slice(0,48)} ↗</a>`:""}</div></li>`}
function bindSteps(el){el.querySelectorAll("[data-si]").forEach(i=>i.onchange=()=>{const a=(S.scioInfo=S.scioInfo||{});(a[i.dataset.si]=a[i.dataset.si]||{})[i.dataset.k]=i.value.trim();save()});el.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>{const id=b.dataset.step;if(S.steps[id])delete S.steps[id];else S.steps[id]=Date.now();save();render()})}
const sortSteps=a=>a.slice().sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:0);
function checklistHome(){const all=window.STEPS;const n=all.filter(s=>S.steps[s.id]).length;const open=sortSteps(all.filter(s=>!S.steps[s.id])).slice(0,6);
 return `<section class="panel"><div class="row between"><h2>${t("checklist")}</h2><span class="small">${t("doneOf",n,all.length)}</span></div><div class="mini"><i style="width:${100*n/all.length}%"></i></div>
  <ul class="steps">${open.map(stepRow).join("")}</ul><div class="row"><a class="btn ghost sm" href="#uni-scio">${t("scioReg")} →</a><a class="btn ghost sm" href="#uni">${t("openAll")} →</a><a class="btn ghost sm" href="#uni-scores">${T3("Мои баллы","My scores","Moje výsledky")} →</a><a class="btn ghost sm" href="#uni-progs">${T3("Обзор программ","Programme reviews","Prehľad programov")} →</a></div></section>`}
const stepsFor=id=>window.STEPS.filter(s=>s.f===id||s.f==="all"||(s.f==="scio"&&(id==="fmfi"?/^(reg|pay|chk|inv|cons|res)2$|^mat$|^acc$|^bring$/:/^(reg|pay|chk|inv|cons|res)[13]$|^vsp$|^aj$|^acc$|^bring$/).test(s.id))||(id!=="fmfi"&&["euba-scio","euba-exam"].includes(s.id)));
const addD=(d,n)=>{const x=new Date(d+"T12:00:00");x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
function examCard(x){const I=(S.scioInfo=S.scioInfo||{})[x.sec]||{};const f=(k,lab,ph)=>`<label class="fld"><span class="small">${lab}</span><input data-si="${x.sec}" data-k="${k}" value="${(I[k]||"").replace(/"/g,"&quot;")}" placeholder="${ph}"></label>`;
 const row=(a,b)=>`<tr><th>${a}</th><td>${b}</td></tr>`;
 return `<div class="ecard" style="--c:${META[x.sec].c}"><div class="tw"><table><tbody>
  ${row(t("eFor"),x.sec==="mats"?"FMFI UK — "+t("eLangSk"):"FHI + FPM EUBA — "+t("ePct60"))}
  ${row(t("eForm"),t("eFormV"))}
  ${row(t("eReg"),`<b>${fmtDate(addD(x.d,-15))}</b> · ${t("eLate")} ${fmtDate(addD(x.d,-5))}`)}
  ${row(t("ePay"),`<b>${fmtDate(addD(x.d,-12))}</b>`)}
  ${row(t("ePrice"),t("ePriceV"))}
  ${row(t("ePlace"),t("ePlaceV"))}
  ${row(t("eInv"),`${fmtDate(addD(x.d,-10))} – ${fmtDate(addD(x.d,-2))}<br>${t("eInvV")}`)}
  ${row(t("eRes"),`${fmtDate(addD(x.d,14))} – ${fmtDate(addD(x.d,20))}<br>${t("eResV",fmtDate(addD(x.d,4)))}`)}
 </tbody></table></div><p class="small" style="margin:8px 0 4px">${t("eMine")}</p><div class="flds">${f("price",t("fPrice"),"€")}${f("place",t("fPlace"),"Bratislava, …")}${f("time",t("fTime"),"8:30")}${f("order",t("fOrder"),"#")}</div></div>`}
function uniView(v){const U=window.UNIS;const u=U.find(x=>x.id===v);
 const nav=`<nav class="subnav" style="--c:var(--accent)"><a href="#uni" ${v==="all"?'aria-current="page"':""}>${t("allSteps")}</a><a href="#uni-progs" ${v==="progs"?'aria-current="page"':""}>${T3("Обзор программ","Programme reviews","Prehľad programov")}</a><a href="#uni-scores" ${v==="scores"?'aria-current="page"':""}>${T3("Мои баллы","My scores","Moje výsledky")}</a><a href="#uni-scio" ${v==="scio"?'aria-current="page"':""}>${t("scioReg")}</a>${U.map(x=>`<a href="#uni-${x.id}" ${u===x?'aria-current="page"':""}>${x.short}</a>`).join("")}</nav>`;
 const head=`<section class="panel" style="gap:8px"><h2>${t("uni")}</h2><p class="note">${t("uniLead")}</p><p class="small">${t("checked")}</p></section>`;
 if(v==="progs")return head+nav+progsView();
 if(v==="scores")return head+nav+scoresView();
 if(v==="scio"){const st=window.STEPS.filter(s=>s.f==="scio");const n=st.filter(s=>S.steps[s.id]).length;
  return head+nav+`<section class="panel"><h2>${t("scioReg")}</h2><p class="note">${t("scioLead")}</p><div class="tw"><table><tbody>${window.SCIO_PLAN.map(x=>`<tr><th>${x.name}</th><td>${fmtDate(x.d)}</td><td>${x.sec==="mats"?"FMFI UK":"FHI, FPM EUBA"}</td></tr>`).join("")}</tbody></table></div>
   <ul class="rules">${t("scioRules").map(x=>`<li>${x}</li>`).join("")}</ul><p class="small"><a href="https://www.scio.sk/terminy-prijimaciek-na-vs" target="_blank" rel="noopener">scio.sk: ${t("scioTerms")} ↗</a> · <a href="https://www.scio.sk/obchodne-podmienky" target="_blank" rel="noopener">${t("scioCond")} ↗</a></p></section>
  <section class="panel"><div class="row between"><h2>${t("stepsH")}</h2><span class="small">${t("doneOf",n,st.length)}</span></div><div class="mini"><i style="width:${100*n/st.length}%"></i></div>
  ${window.SCIO_PLAN.map((x,i)=>`<h3 style="margin-top:6px">${x.name} · ${fmtDate(x.d)}</h3>${examCard(x)}<ul class="steps">${sortSteps(st.filter(s=>new RegExp("^(reg|pay|chk|inv|cons|res)"+({vsp:1,mats:2,aj:3}[x.sec])+"$|^"+({vsp:"vsp",mats:"mat",aj:"aj"}[x.sec])+"$").test(s.id))).map(stepRow).join("")}</ul>`).join("")}
  <h3 style="margin-top:6px">${t("scioOnce")}</h3><ul class="steps">${st.filter(s=>s.id==="acc"||s.id==="bring").map(stepRow).join("")}</ul></section>`}
 if(!u){const all=window.STEPS;const n=all.filter(s=>S.steps[s.id]).length;
  const ov=`<section class="panel"><div class="tw"><table><thead><tr><th>${t("fac")}</th><th>${t("programs")}</th><th>${t("need")}</th><th>${t("appBy")}</th></tr></thead><tbody>
   <tr><th><a href="#uni-fmfi">FMFI UK</a></th><td>${U[0].progs.map(p=>p.n).join(", ")}</td><td>MAT SK</td><td>${fmtDate("2027-03-31")}</td></tr>
   <tr><th><a href="#uni-fhi">FHI EUBA</a></th><td>${U[1].progs.map(p=>p.n).join(", ")}</td><td>VŠP + AJ (60+)</td><td>${fmtDate("2027-04-30")}</td></tr>
   <tr><th><a href="#uni-fpm">FPM EUBA</a></th><td>${U[2].progs.map(p=>p.n).join(", ")}</td><td>VŠP + AJ (60+)</td><td>${fmtDate("2027-04-30")}</td></tr></tbody></table></div>
   <p class="note">${t("planWhy")}</p><p class="note">${t("noLetters")}</p></section>`;
  return head+nav+ov+`<section class="panel"><div class="row between"><h2>${t("stepsH")}</h2><span class="small">${t("doneOf",n,all.length)}</span></div><div class="mini"><i style="width:${100*n/all.length}%"></i></div><ul class="steps">${sortSteps(all).map(stepRow).join("")}</ul></section>`}
 const st=sortSteps(stepsFor(u.id));
 return head+nav+`<section class="panel" style="border-top:5px solid ${u.c}"><h2>${u.short}</h2><p class="note">${L(u.name)}</p>
  <h3>${t("programs")}</h3><ul class="rules">${u.progs.map(p=>`<li><a href="${p.u}" target="_blank" rel="noopener">${p.n} ↗</a>${p.pct?` <span class="small">· ${t("pctShort")} ${p.pct}</span>`:""}${p.plan?` <span class="small">· ${p.plan} ${t("plan")}</span>`:""}</li>`).join("")}</ul>
  <h3>${t("facts")}</h3><div class="tw"><table><tbody>${u.facts.map(([k,v])=>`<tr><th>${L(k)}</th><td>${L(v)}</td></tr>`).join("")}</tbody></table></div></section>
 <section class="panel"><h2>${t("stepsH")}</h2><ul class="steps">${st.map(stepRow).join("")}</ul></section>
 <section class="panel"><h2>${t("links")}</h2><ul class="rules">${u.links.map(([h,x])=>`<li><a href="${h}" target="_blank" rel="noopener">${L(x)} ↗</a></li>`).join("")}</ul><p class="note">${t("noLetters")}</p></section>`}

/* ---------- HOME ---------- */
function homeView(){
 const PL=window.SCIO_PLAN;const nx=PL.find(x=>dTo(x.d)>=0);const dl=nx?dTo(nx.d):-1;const last=dTo(PL[PL.length-1].d);
 const cnt=nx?`<div class="count-hero"><span class="big">${dl}</span><span>${plural(dl)} · <b>${nx.name}</b> · ${fmtDate(nx.d)}</span></div>`:`<p class="callout">${t("examPast")}</p>`;
 const plan=`<div class="plan">${PL.map(x=>{const n=dTo(x.d);return `<a class="prow" href="#${x.sec}-test" style="--c:${META[x.sec].c}"><span class="dot"></span><b>${x.name}</b><span>${fmtDate(x.d)}</span><span class="small">${t("examIn",n)}</span></a>`}).join("")}</div>`;
 const R=SECS.map(s=>[s,readiness(s)]);
 const unseen=R.reduce((a,[,x])=>a+x.unseen,0);
 const tiles=R.map(([s,x])=>`<a class="tile" href="#${s}-train" style="--c:${META[s].c}">
   <div class="row between"><h3>${META[s].name}</h3><span class="small">${L(META[s].lang)}${(window.SCIO_PLAN.find(p=>p.sec===s)||{}).d?" · "+shortD(window.SCIO_PLAN.find(p=>p.sec===s).d):""}</span></div>
   <div class="row" style="align-items:baseline;gap:8px"><span class="big">${x.r}</span><span class="small">/ 100</span><span class="lvl">${lvl(x.r)}</span></div>
   <div class="mini" aria-hidden="true"><i style="width:${x.r}%"></i></div>
   <span class="small">${t("acc")} ${Math.round(x.acc*100)}% · ${t("cov")} ${x.seen}/${x.total} · ${t("mock")} ${x.hasMock?Math.round(x.mk*100)+"%":"—"}</span></a>`).join("");
 return `<section class="panel">
  <div class="row between"><span class="label">${t("myScio")}</span><span class="small">${t("todayDone",S.days[today()]||0)}</span></div>
  ${cnt}${plan}
  ${last>0&&unseen?`<p class="note">${t("perDay",Math.max(1,Math.ceil(unseen/last)))}</p>`:""}
 </section>
 ${checklistHome()}
 <section class="panel"><h2>${t("startZero")}</h2><p class="note">${t("startZeroNote")}</p><div class="tiles">${SECS.map(s=>{const LS=window.LESSONS[s]||[];const d=LS.filter(l=>S.les[l.id]).length;return `<a class="tile" href="#${s}-learn" style="--c:${META[s].c}"><h3>${META[s].name}</h3><span class="small">${t("lesDone",d,LS.length)}</span><div class="mini"><i style="width:${LS.length?100*d/LS.length:0}%"></i></div></a>`}).join("")}</div></section>
 <section class="panel"><h2>${t("ready")}</h2><div class="tiles">${tiles}</div><p class="small">${t("readyHow")}</p></section>
 <section class="panel"><h2>${t("terms")}</h2>
  <div class="dates" id="terms">${TERMS.map(([d],i)=>{const past=new Date(d+"T12:00:00")<new Date();const mine=window.SCIO_PLAN.filter(x=>x.d===d).map(x=>x.name).join(" + ");return `<button class="date ${past?"past":""}" data-i="${i}" aria-pressed="${!!mine}"><span class="label">${new Date(d+"T08:00:00").toLocaleDateString(LOC(),{weekday:"long"})}</span><b>${fmtDate(d)}</b>${mine?`<span class="small"><b>${mine}</b></span>`:""}</button>`}).join("")}</div>
  <p class="note">${t("termNote")}</p><p class="note">${t("planWhy")}</p>
  <div class="tw"><table><thead><tr><th>${T3("Тест","Test","Test")}</th><th>${T3("Заданий и время","Tasks & time","Úlohy a čas")}</th><th>${T3("Язык","Language","Jazyk")}</th></tr></thead><tbody>
   <tr><th>VŠP</th><td>66 · 85 ${T3("мин (35 + 50)","min (35 + 50)","min (35 + 50)")}</td><td>${T3("словацкий","Slovak","slovenčina")}</td></tr>
   <tr><th>MAT SK</th><td>35 · 90 ${T3("мин","min","min")}*</td><td>${T3("словацкий (так сдают в Словакии)","Slovak (the version taken in Slovakia)","slovenčina (verzia na Slovensku)")}</td></tr>
   <tr><th>AJ</th><td>60 · 62 ${T3("мин (22 + 20 + 20)","min (22 + 20 + 20)","min (22 + 20 + 20)")}</td><td>${T3("английский","English","angličtina")}</td></tr></tbody></table></div>
  <p class="small">* ${T3("Время словацкой MAT в нашем тренажёре — 90 минут; точное время проверь в своём профиле на scio.sk.","We use 90 minutes for Slovak MAT; check the exact time in your scio.sk profile.","Pre slovenskú MAT používame 90 minút; presný čas si over vo svojom profile na scio.sk.")}</p>
 </section>
 ${rulesHTML()}
 <section class="panel"><h2>${t("data")}</h2><div class="row"><button class="btn ghost sm" id="exp">${t("exp")}</button><label class="btn ghost sm" style="cursor:pointer">${t("imp")}<input type="file" id="imp" accept="application/json" hidden></label><button class="btn ghost sm" id="rst">${t("reset")}</button></div></section>`;
}
function bindHome(){
 bindSteps($("#app"));
 $("#exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));a.download="scio2027-progress-"+today()+".json";a.click()};
 $("#imp").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(x=>{try{const d=JSON.parse(x);if(d&&d.stats){Object.assign(S,d);save();render()}}catch(err){}})};
 $("#rst").onclick=e=>{const b=e.currentTarget;if(b.dataset.sure){localStorage.removeItem(KEY);location.reload();return}b.dataset.sure=1;b.textContent=t("resetSure")};
}
function rulesHTML(){const T=T3;
 const li=a=>"<ul class='rules'>"+a.map(x=>`<li>${x}</li>`).join("")+"</ul>";
 return `<section class="panel" id="rules"><h2>${t("rules")}</h2>
 <h3>${T("Баллы","Scoring","Body")}</h3>${li(T(["Верный ответ: <b>+1</b> балл.","Неверный ответ в задании с выбором: <b>−1/3</b> балла.","Без ответа: 0. Два отмеченных варианта считаются как без ответа.","В каждом задании с выбором ровно один верный вариант.","Двухчастные задания VŠP (синоним + антоним): балл только если обе части верны; обе отмечены, но есть ошибка — −1/3; отмечена одна часть — 0.","Открытые вопросы в конце теста AJ: за ошибку ничего не вычитается — всегда пиши ответ."],["Correct answer: <b>+1</b> point.","Wrong answer in a multiple-choice task: <b>−1/3</b> point.","No answer: 0. Two marked options count as no answer.","Every multiple-choice task has exactly one correct option.","Two-part VŠP tasks (synonym + antonym): the point counts only if both parts are right; both marked with a mistake: −1/3; only one part marked: 0.","Open questions at the end of the AJ test: nothing is deducted for a wrong answer — always write something."],["Správna odpoveď: <b>+1</b> bod.","Nesprávna odpoveď v úlohe s výberom: <b>−1/3</b> bodu.","Bez odpovede: 0. Dve označené možnosti sa počítajú ako bez odpovede.","Každá úloha s výberom má práve jednu správnu možnosť.","Dvojdielne úlohy VŠP (synonymum + antonymum): bod len ak sú správne obe časti; obe označené, no s chybou: −1/3; označená len jedna časť: 0.","Otvorené otázky na konci testu AJ: za chybu sa nič neodpočítava, odpoveď preto vždy napíš."]))}
 <h3>${T("Когда угадывать","When to guess","Kedy tipovať")}</h3>
 <p class="note">${T("При 5 вариантах случайная догадка даёт в среднем 1/5 − 4/5·1/3 ≈ −0,07 балла, при 4 вариантах — ровно 0. Если ты уверенно исключила хотя бы один вариант, догадка уже выгодна. Совсем не знаешь — пропускай.","With 5 options a blind guess is worth 1/5 − 4/5·1/3 ≈ −0.07 points on average; with 4 options exactly 0. Once you can confidently rule out at least one option, guessing pays off. If you have no idea, skip.","Pri 5 možnostiach dáva náhodný tip v priemere 1/5 − 4/5·1/3 ≈ −0,07 bodu, pri 4 možnostiach presne 0. Ak s istotou vylúčiš aspoň jednu možnosť, tip sa už oplatí. Ak vôbec nevieš, vynechaj.")}</p>
 <h3>${T("Время","Timing","Čas")}</h3>${li(T(["VŠP — 66 заданий, 85 мин в двух частях: 35 мин (вербальная) и 50 мин (аналитическая и числовая). Возвращаться к прошлой части или заглядывать в следующую запрещено.","MAT в Словакии — на словацком, 35 заданий A–D. Английская версия (Scio CZ) — 30 заданий, 90 мин. Есть чистые листы для черновика; калькулятор, линейку и циркуль приносить нельзя.","AJ — 60 заданий за 62 мин в трёх частях: аудирование (22 мин, каждая запись звучит дважды), чтение (20 мин), языковые средства (20 мин). Открытые ответы пиши заглавными печатными буквами.","За 5 минут до конца администратор предупреждает. Выйти можно только после окончания."],["VŠP — 66 tasks, 85 min in two parts: 35 min (verbal) and 50 min (analytical & numerical). Going back to a previous part or looking ahead is forbidden.","MAT in Slovakia is in Slovak, 35 tasks A–D. The English version (Scio CZ) has 30 tasks in 90 min. Blank sheets for notes are provided; no calculator, ruler or compasses.","AJ — 60 tasks in 62 min, three parts: listening (22 min, each recording is played twice), reading (20 min), use of English (20 min). Write open answers in block capitals.","The administrator warns 5 minutes before the end. You may leave only after the test ends."],["VŠP — 66 úloh, 85 min v dvoch častiach: 35 min (verbálna) a 50 min (analytická a číselná). Vracať sa k predchádzajúcej časti alebo nazerať do ďalšej je zakázané.","MAT na Slovensku je po slovensky, 35 úloh A–D. Anglická verzia (Scio CZ) má 30 úloh za 90 min. Dostaneš čisté papiere na poznámky; kalkulačka, pravítko a kružidlo nie sú povolené.","AJ — 60 úloh za 62 min v troch častiach: počúvanie (22 min, každá nahrávka zaznie dvakrát), čítanie (20 min), jazykové prostriedky (20 min). Otvorené odpovede píš veľkými tlačenými písmenami.","5 minút pred koncom administrátor upozorní. Odísť možno až po skončení testu."]))}
 <h3>${T("Бланк ответов","Answer sheet","Odpoveďový hárok")}</h3>${li(T(["Отмечай ответы только в бланке, крестиком по диагоналям квадратика, не выходя за края.","Исправление: закрась весь квадратик целиком и поставь крестик в другом. Вернуть закрашенный ответ нельзя.","Пиши чёрным микромаркером (выдают) или яркой чёрной ручкой. Никаких других пометок в бланке."],["Mark answers only on the answer sheet, with a cross along the square's diagonals, staying inside the edges.","To correct: fill the whole square and put a cross in another. A filled answer cannot be restored.","Use the black micro-marker provided or a bold black pen. No other marks on the sheet."],["Odpovede označuj len v hárku, krížikom cez uhlopriečky štvorčeka, bez prekročenia okrajov.","Oprava: celý štvorček vyfarbi a krížik daj do iného. Vyfarbenú odpoveď už nemožno vrátiť.","Píš čiernym mikrofixom (dostaneš ho) alebo výrazným čiernym perom. Žiadne iné značky do hárku."]))}
 <h3>${T("Взять с собой / нельзя","Bring / do not bring","Čo si vziať / čo nie")}</h3>${li(T(["Взять: удостоверение личности или паспорт (действительный!), запасной чёрный маркер или ручку, питьё без этикетки, резинку для волос — уши должны быть открыты весь экзамен.","Нельзя: телефон в руках (удаление сразу, даже за вибрацию — выключи до входа), любые часы, наушники, калькулятор (кроме химии), свои бумаги, книги, линейку и циркуль.","Приходи заранее: здание открывается не позже чем за 20 минут до начала, опоздавших не пускают.","Без действительного документа экзамен сдать дадут, но результат нельзя будет использовать при поступлении."],["Bring: a valid ID card or passport, a spare black marker or pen, a drink without a label, a hair tie — both ears must stay visible.","Do not bring or use: your phone (instant removal, even for a vibration — switch it off before entering), any watch, earphones, a calculator (except chemistry), your own paper, books, ruler or compasses.","Arrive early: the building opens at least 20 minutes before the start; latecomers are not admitted.","Without a valid ID you may sit the exam, but the result cannot be used for admission."],["Vziať si: platný občiansky preukaz alebo pas, náhradný čierny fix alebo pero, nápoj bez etikety, gumičku do vlasov: uši musia byť počas celej skúšky odkryté.","Nesmieš mať: mobil v ruke (okamžité vylúčenie, aj za vibráciu, vypni ho pred vstupom), akékoľvek hodinky, slúchadlá, kalkulačku (okrem chémie), vlastné papiere, knihy, pravítko a kružidlo.","Príď včas: budova sa otvára najneskôr 20 minút pred začiatkom, oneskorencov nepustia.","Bez platného dokladu skúšku písať môžeš, ale výsledok nebude možné použiť pri prijímaní."]))}
 <h3>${T("После экзамена","After the exam","Po skúške")}</h3>${li(T(["Вечером в день экзамена: задания и ключ ответов в личном профиле на scio.sk, можно подать замечания.","Через несколько дней: копии бланков и набранные баллы (2 дня на возражения).","До 14 дней: подробные результаты и перцентиль."],["Evening of the exam day: the tasks and answer key in your profile on scio.sk; comments can be submitted.","A few days later: copies of answer sheets and raw scores (2 days for objections).","Within 14 days: detailed results and percentile."],["Večer v deň skúšky: úlohy a kľúč správnych odpovedí v osobnom profile na scio.sk, môžeš podať pripomienky.","O niekoľko dní: kópie hárkov a získané body (2 dni na námietky).","Do 14 dní: podrobné výsledky a percentil."]))}
 <p class="small">${T("По памятке Scio для участников NPS 2026/2027. Полный текст — в личном профиле и на scio.sk.","Based on Scio's NPS 2026/2027 participant guide. Full text in your profile and on scio.sk.","Podľa pokynov Scio pre účastníkov NPS 2026/2027. Celý text nájdeš v profile a na scio.sk.")}</p></section>`}

/* ---------- question rendering ---------- */
let VOICES=[];const synth=window.speechSynthesis;
function loadVoices(){try{VOICES=synth.getVoices().filter(v=>/^en[-_]/i.test(v.lang))}catch(e){VOICES=[]}}
if(synth){loadVoices();synth.onvoiceschanged=loadVoices}
let speaking=null;
function playClip(id,btn,onEnd){const c=BANK.aj.clips.find(x=>x.id===id);if(!synth||!c){return false}
 try{synth.cancel()}catch(e){}
 const gb=VOICES.filter(v=>/GB/i.test(v.lang)),us=VOICES.filter(v=>/US/i.test(v.lang));const A=gb[0]||VOICES[0]||null;const Bv=us.find(v=>v!==A)||VOICES.find(v=>v!==A)||A;
 speaking=id;if(btn){btn.disabled=true;btn.textContent=t("listening")}
 c.l.forEach(([who,txt],i)=>{const u=new SpeechSynthesisUtterance(txt);u.lang=(who==="A"?A:Bv)?.lang||"en-GB";const v=who==="A"?A:Bv;if(v)u.voice=v;u.rate=.95;
  if(i===c.l.length-1)u.onend=()=>{speaking=null;onEnd&&onEnd()};synth.speak(u)});return true}
function clipBox(it,ctx){const c=BANK.aj.clips.find(x=>x.id===it.clip);const left=ctx.playsLeft;
 const can=!!synth;const tr=c.l.map(([w,x])=>`<b>${w}:</b> ${x}`).join("<br>");
 return `<div class="clip"><button class="btn sm" data-play="${c.id}" ${(!can||left===0)?"disabled":""}>▶ ${t("listen")}</button><span><b>${L(c.t)}</b>${left!=null?` <span class="small">· ${t("playsLeft",left)}</span>`:""}</span></div>
  ${can?`${ctx.showTr?`<details class="pass"><summary>${t("showText")}</summary><p class="note" style="margin-top:6px">${tr}</p></details>`:""}`:`<p class="callout">${t("noTTS")}<br>${tr}</p>`}`}
function passageBox(sec,it,open){const p=BANK[sec].passages[it.p];if(!p)return"";let tx=p.text;if(it.gap)tx=tx.replace(`(${it.gap}) ___`,`<mark>(${it.gap}) ___</mark>`);const body=(p.t?`<h3>${p.t}</h3>`:"")+tx;
 return `<div class="passage">${body}</div>`}
/* order: array of original indices in display order */
function mkOrder(it){if(!it.o)return null;if(it.fixed)return it.o.map((_,i)=>i);return shuffle(it.o.map((_,i)=>i))}
function mkOrder2(it){if(!it.o2)return null;const o=it.o2.map((_,i)=>i);return it.fixed?o:shuffle(o)}
function optsHTML(it,st,reveal){ // st: {ord,ord2,ans}
 if(!it.o){const v=st.ans||"";const g=reveal?(isRight(it,v)?"right":"wrong"):"";return `<div class="inrow"><input id="openIn" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${t("typeAns")}" value="${v.replace(/"/g,"&quot;")}" class="${g}" ${reveal?"disabled":""}>${reveal?"":`<button class="btn" data-act="check">${t("check")}</button>`}</div>`}
 if(it.o2){const col=(arr,ord,side,lets)=>`<div class="opts">${ord.map((oi,k)=>{const sel=st.ans&&st.ans[side]===oi;let cls=sel?"sel":"";if(reveal){if(oi===it.a[side])cls="right";else if(sel)cls="wrong"}return `<button class="opt ${cls}" data-side="${side}" data-o="${oi}" ${reveal?"disabled":""}><span class="k">${lets[k]}</span><span>${arr[oi]}</span></button>`}).join("")}</div>`;
  return `<div class="opts two">${col(it.o,st.ord,0,LET)}${col(it.o2,st.ord2,1,LET2)}</div>`}
 return `<div class="opts">${st.ord.map((oi,k)=>{const sel=st.ans===oi;let cls=sel?"sel":"";if(reveal){if(oi===it.a)cls="right";else if(sel)cls="wrong"}return `<button class="opt ${cls}" data-o="${oi}" ${reveal?"disabled":""}><span class="k">${LET[k]}</span><span>${it.o[oi]}</span></button>`}).join("")}</div>`}
const norm=s=>String(s||"").trim().toUpperCase().replace(/[.!?,]+$/,"").replace(/\s+/g," ");
function isRight(it,ans){if(!it.o)return it.ans.some(a=>norm(a)===norm(ans));if(it.o2)return !!ans&&ans[0]===it.a[0]&&ans[1]===it.a[1];return ans===it.a}
function answeredQ(it,ans){if(!it.o)return !!norm(ans);if(it.o2)return !!ans&&ans[0]!=null&&ans[1]!=null;return ans!=null}
function grade(it,ans){if(!answeredQ(it,ans))return 0;if(isRight(it,ans))return 1;return it.o?-1/3:0}
function ansText(it,ans,ord,ord2){if(!answeredQ(it,ans))return t("noAns");if(!it.o)return norm(ans);if(it.o2)return `${it.o[ans[0]]} / ${it.o2[ans[1]]}`;return `${LET[ord?ord.indexOf(ans):ans]}) ${it.o[ans]}`}
function rightText(it,ord){if(!it.o)return it.ans.join(" / ");if(it.o2)return `${it.o[it.a[0]]} / ${it.o2[it.a[1]]}`;return `${LET[ord?ord.indexOf(it.a):it.a]}) ${it.o[it.a]}`}
const instr=(sec,it)=>{const k=INSTR[it.c];return k?`<p class="instr">${L(k)}${it.o2?" "+t("an2Note"):""}</p>`:""};

/* ---------- HINTS & LESSONS ---------- */
const lessonOf=(sec,it)=>{const id=it.les||(window.HINT_LES[sec]||{})[it.c];return (window.LESSONS[sec]||[]).find(l=>l.id===id)};
const hintBtn=()=>`<button class="hintbtn" id="hintBtn" aria-label="${t("hint")}" title="${t("hint")}">!</button>`;
function hintBox(sec,it){const h=(window.HINTS[sec]||{})[it.c];const les=lessonOf(sec,it);
 return `<div class="fb warn" id="hintBox" hidden><b class="h">! ${t("hint")}</b><span>${L(h)}</span>${les?`<details class="pass"><summary>${t("lessonOpen")}: ${L(les.t)}</summary><div class="lesson">${L(les.body)}</div></details>`:""}</div>`}
function bindHint(el){const b=el.querySelector("#hintBtn"),x=el.querySelector("#hintBox");if(b&&x)b.onclick=()=>{x.hidden=!x.hidden;b.classList.toggle("on",!x.hidden)}}
function lesStats(sec,l){const its=BANK[sec].items.filter(it=>it.les===l.id);const st=S.stats[sec];let ok=0;its.forEach(it=>{if(st[it.id]&&st[it.id].l)ok++});return {n:its.length,ok,its}}
function startLesson(sec,l){const {its}=lesStats(sec,l);if(!its.length)return;S.les[l.id]=1;save();
 TRAIN={sec,items:its.map(it=>({id:it.id,ord:mkOrder(it),ord2:mkOrder2(it),ans:it.o2?[null,null]:(it.o?null:""),done:false})),i:0,ok:0};go("#"+sec+"-train")}
function learnView(sec,el){const LS=window.LESSONS[sec]||[];const r=route();
 const open=r.les&&LS.find(l=>l.id===r.les);
 if(open){const s=lesStats(sec,open);
  el.innerHTML=`<section class="panel lesson" style="--c:${META[sec].c}"><a href="#${sec}-learn" class="small">← ${t("learn")}</a><h2>${L(open.t)}</h2>${L(open.body)}
   <div class="row">${s.n?`<button class="btn" id="chk">${t("checkSelf",s.n)}</button>`:""}<button class="btn ghost" id="mr">${S.les[open.id]?"✓ "+t("read"):t("markRead")}</button></div></section>`;
  const c=$("#chk");if(c)c.onclick=()=>startLesson(sec,open);
  $("#mr").onclick=()=>{S.les[open.id]=1;save();learnView(sec,el)};return}
 el.innerHTML=`<section class="panel"><p class="note">${t("learnIntro")}</p></section>`+`<section class="panel" style="gap:10px">${LS.map(l=>{const s=lesStats(sec,l);const done=S.les[l.id];return `<a class="lesrow" href="#${sec}-learn/${l.id}" style="--c:${META[sec].c}"><span class="lesmark ${done?"done":""}">${done?"✓":""}</span><span style="flex:1;min-width:0"><b>${L(l.t)}</b>${s.n?`<br><span class="small">${t("baseScore",s.ok,s.n)}</span>`:""}</span><span aria-hidden="true">→</span></a>`}).join("")}</section>`;
}

/* ---------- TRAINER ---------- */
function trainView(sec,el){
 if(TRAIN&&TRAIN.sec===sec)return trainRun(el);
 const cats=Object.keys(BANK[sec].cats);const conf=TCONF[sec]=TCONF[sec]||{cats:new Set(cats),src:"all",n:20,lvl:"all"};
 const st=S.stats[sec];const items=BANK[sec].items;
 const cnt=c=>items.filter(it=>it.c===c).length;
 const pool=()=>items.filter(it=>conf.cats.has(it.c)&&(conf.lvl==="all"||it.lvl===0)&&(conf.src==="all"||(conf.src==="new"?!st[it.id]:(st[it.id]&&!st[it.id].l))));
 const accRows=cats.map(c=>{const its=items.filter(it=>it.c===c);let s=0,k=0;its.forEach(it=>{const x=st[it.id];if(x){s++;if(x.l)k++}});return {c,s,k,n:its.length}});
 el.innerHTML=`<section class="panel" style="--c:${META[sec].c}">
  <div class="row between"><h2>${t("cats")}</h2><div class="row"><button class="linkbtn" id="allOn">${t("all")}</button><button class="linkbtn" id="allOff">${t("none")}</button></div></div>
  <div class="chips" id="chips">${cats.map(c=>`<button class="chip" data-c="${c}" aria-pressed="${conf.cats.has(c)}"><span class="dot"></span>${catOf(sec,c)} <span class="n">${cnt(c)}</span></button>`).join("")}</div>
  <div class="row" style="gap:18px;align-items:flex-end">
   <div style="display:flex;flex-direction:column;gap:6px"><span class="label">${t("src")}</span><div class="seg" id="srcSeg">${["all","new","bad"].map(v=>`<button data-v="${v}" aria-pressed="${conf.src===v}">${t("src"+v[0].toUpperCase()+v.slice(1))}</button>`).join("")}</div></div>
   <div style="display:flex;flex-direction:column;gap:6px"><span class="label">${t("level")}</span><div class="seg" id="lvSeg">${["all","base"].map(v=>`<button data-v="${v}" aria-pressed="${conf.lvl===v}">${t(v==="all"?"lvlAll":"lvlBase")}</button>`).join("")}</div></div>
   <div style="display:flex;flex-direction:column;gap:6px"><span class="label">${t("howMany")}</span><div class="seg" id="nSeg">${[10,20,50].map(v=>`<button data-v="${v}" aria-pressed="${conf.n===v}">${v}</button>`).join("")}</div></div>
  </div>
  <div class="row"><button class="btn" id="go">${t("start")}</button><span class="small" id="poolInfo"></span></div>
  <p class="small">${t("keys")}</p></section>
  <section class="panel"><h2>${t("stats")}</h2><div style="display:grid;gap:8px">${accRows.map(r=>`<div class="trow" style="--c:${META[sec].c}"><span>${catOf(sec,r.c)} <span class="small">· ${r.s}/${r.n}</span></span><div class="mini"><i style="width:${r.s?Math.round(100*r.k/r.s):0}%"></i></div><span class="pct">${r.s?Math.round(100*r.k/r.s)+"%":"—"}</span></div>`).join("")}</div></section>`;
 const upd=()=>{$("#poolInfo").textContent=pool().length+" "+t("questions");$("#go").disabled=!pool().length};upd();
 $("#chips").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;const c=b.dataset.c;conf.cats.has(c)?conf.cats.delete(c):conf.cats.add(c);b.setAttribute("aria-pressed",conf.cats.has(c));upd()};
 $("#allOn").onclick=()=>{cats.forEach(c=>conf.cats.add(c));trainView(sec,el)};$("#allOff").onclick=()=>{conf.cats.clear();trainView(sec,el)};
 $("#srcSeg").onclick=e=>{const b=e.target.closest("button");if(!b)return;conf.src=b.dataset.v;trainView(sec,el)};
 $("#lvSeg").onclick=e=>{const b=e.target.closest("button");if(!b)return;conf.lvl=b.dataset.v;trainView(sec,el)};
 $("#nSeg").onclick=e=>{const b=e.target.closest("button");if(!b)return;conf.n=+b.dataset.v;trainView(sec,el)};
 $("#go").onclick=()=>{let p=shuffle(pool());
  // keep passage/clip groups together but don't exceed n by much
  p=p.slice(0,conf.n);
  TRAIN={sec,items:p.map(it=>({id:it.id,ord:mkOrder(it),ord2:mkOrder2(it),ans:it.o2?[null,null]:(it.o?null:""),done:false})),i:0,ok:0};trainRun(el)};
}
function trainRun(el){const T=TRAIN,sec=T.sec;
 if(T.i>=T.items.length)return trainEnd(el);
 const s=T.items[T.i],it=byId[sec][s.id];
 el.innerHTML=`<section class="panel" style="--c:${META[sec].c}">
  <div class="bar"><i style="width:${100*T.i/T.items.length}%"></i></div>
  <div class="qhead"><span class="tag"><span class="dot"></span>${catOf(sec,it.c)}${it.lvl===0?` · ${t("lvlBase")}`:""}</span><span class="row" style="gap:8px"><span class="count">${T.i+1} / ${T.items.length} · ✓ ${T.ok}</span>${hintBtn()}</span></div>${hintBox(sec,it)}
  ${instr(sec,it)}
  ${it.p?passageBox(sec,it):""}
  ${it.clip?clipBox(it,{playsLeft:null,showTr:s.done}):""}
  <p class="question">${it.q}</p>
  ${!it.o?`<p class="small">${t("openNote")}</p>`:""}
  <div id="opts">${optsHTML(it,s,s.done)}</div>
  <div id="fb">${s.done?fbHTML(it,s):""}</div>
  <div class="actions"><button class="btn ghost sm" id="quit">${t("finish")}</button>${s.done?`<button class="btn" id="nx">${t("next")} →</button>`:""}</div></section>`;
 const decide=()=>{s.done=true;const ok=isRight(it,s.ans);if(ok)T.ok++;record(sec,it.id,ok);trainRun(el);const n=$("#nx");n&&n.focus()};
 $("#opts").onclick=e=>{const b=e.target.closest("button");if(!b||s.done)return;
  if(b.dataset.act==="check"){s.ans=$("#openIn").value;if(!norm(s.ans))return;decide();return}
  if(it.o2){s.ans[+b.dataset.side]=+b.dataset.o;if(s.ans[0]!=null&&s.ans[1]!=null)decide();else{$("#opts").innerHTML=optsHTML(it,s,false)}return}
  s.ans=+b.dataset.o;decide()};
 const inp=$("#openIn");if(inp&&!s.done){inp.focus();inp.onkeydown=e=>{if(e.key==="Enter"){s.ans=inp.value;if(norm(s.ans))decide()}}}
 bindPlay(el,null);bindHint(el);
 $("#quit").onclick=()=>{T.items=T.items.slice(0,T.i+(s.done?1:0));T.i=T.items.length;trainRun(el)};
 const nx=$("#nx");if(nx)nx.onclick=()=>{T.i++;trainRun(el);window.scrollTo({top:$("#view").offsetTop-60})};
}
function fbHTML(it,s){const ok=isRight(it,s.ans);return `<div class="fb ${ok?"ok":"bad"}"><b class="h">${ok?t("right"):t("wrong")}</b>${ok?"":`<span>${t("corrAns")}: <b>${rightText(it,s.ord)}</b></span>`}<span>${L(it.e)}</span></div>`}
function trainEnd(el){const T=TRAIN,sec=T.sec;const n=T.items.length;
 const byc={};T.items.forEach(s=>{const it=byId[sec][s.id];const b=byc[it.c]=byc[it.c]||{n:0,k:0};b.n++;if(isRight(it,s.ans))b.k++});
 const weak=Object.entries(byc).filter(([,b])=>b.k/b.n<.6).map(([c])=>catOf(sec,c));
 el.innerHTML=`<section class="panel" style="--c:${META[sec].c}"><span class="label">${t("trainDone")}</span><div class="score">${T.ok} / ${n}</div>
  ${weak.length?`<p>${t("weak")}: <b>${weak.join(", ")}</b></p>`:""}
  <div class="row"><button class="btn" id="ag">${t("again")}</button><button class="btn ghost" id="bk">${t("toStart")}</button></div></section>
  <section class="panel"><h2>${t("review")}</h2><ul class="mist">${T.items.map(s=>{const it=byId[sec][s.id];const ok=isRight(it,s.ans);return `<li class="${ok?"ok":"bad"}"><span class="q">${it.q}</span>${ok?"":`<span class="yours">${t("yourAns")}: ${ansText(it,s.ans,s.ord)}</span>`}<span class="corr">${t("corrAns")}: ${rightText(it,s.ord)}</span><span class="ex">${L(it.e)}</span></li>`}).join("")}</ul></section>`;
 $("#ag").onclick=()=>{TRAIN=null;trainView(sec,el);$("#go")&&$("#go").click()};
 $("#bk").onclick=()=>{TRAIN=null;trainView(sec,el)};
}
document.addEventListener("keydown",e=>{
 if(e.target.tagName==="INPUT"||e.altKey||e.ctrlKey||e.metaKey)return;const r=route();if(r.sec==="home")return;
 if(r.view==="train"&&TRAIN&&TRAIN.sec===r.sec){const s=TRAIN.items[TRAIN.i];if(!s)return;
  if(e.key==="Enter"&&s.done){e.preventDefault();$("#nx")&&$("#nx").click();return}
  const k=parseInt(e.key,10);if(k>=1&&k<=5&&!s.done){const btns=[...document.querySelectorAll('#opts .opt[data-side="0"],#opts .opt:not([data-side])')];btns[k-1]&&btns[k-1].click()}}
 if(r.view==="test"&&RUN&&RUN.sec===r.sec&&!RUN.done&&!RUN.brk){const k=parseInt(e.key,10);if(k>=1&&k<=5){const btns=[...document.querySelectorAll('#opts .opt:not([data-side])')];btns[k-1]&&btns[k-1].click()}
  if(e.key==="ArrowRight")$("#tnx")&&$("#tnx").click();if(e.key==="ArrowLeft")$("#tpv")&&$("#tpv").click()}
});
function bindPlay(el,ctx){el.querySelectorAll("[data-play]").forEach(b=>b.onclick=()=>{
 if(ctx){const k=b.dataset.play;if((ctx.plays[k]||0)>=2)return;ctx.plays[k]=(ctx.plays[k]||0)+1}
 playClip(b.dataset.play,b,()=>{b.disabled=ctx?(ctx.plays[b.dataset.play]>=2):false;b.textContent="▶ "+t("listen")})})}

/* ---------- TEST ---------- */
function sample(sec,arr,n){const st=S.stats[sec];return arr.map(it=>[it,(st[it.id]?1:0)+Math.random()*.95]).sort((a,b)=>a[1]-b[1]).slice(0,n).map(x=>x[0])}
function groupSample(sec,arr,key,minQ){const g={};arr.forEach(it=>{if(it[key])(g[it[key]]=g[it[key]]||[]).push(it)});const ks=shuffle(Object.keys(g));const out=[];for(const k of ks){if(out.length>=minQ)break;out.push(...g[k])}return out}
function buildTest(sec,mini){const items=BANK[sec].items;const f=c=>items.filter(it=>it.c===c);const m=mini?1/3:1;const r=x=>Math.max(1,Math.round(x*m));
 if(sec==="vsp"){
  const txt=groupSample(sec,items.filter(it=>it.c==="txt"),"p",mini?3:7);
  const p1=[...sample(sec,f("syn"),r(4)),...sample(sec,f("ant"),r(3)),...sample(sec,f("an"),r(4)),...sample(sec,f("an2"),r(2)),...sample(sec,f("dop"),r(4)),...txt];
  const grpA=groupSample(sec,items.filter(it=>it.c==="ord"&&it.p),"p",mini?0:3);const tab=groupSample(sec,f("tab"),"p",mini?0:3);
  const p2=[...sample(sec,f("log"),r(3)),...sample(sec,f("seq"),r(5)),...sample(sec,f("cod"),r(3)),...sample(sec,items.filter(it=>it.c==="ord"&&!it.p),r(2)),...grpA,
   ...sample(sec,f("num"),r(7)),...sample(sec,f("cmp"),r(4)),...sample(sec,f("suf"),r(3)),...tab];
  return [{name:L(META.vsp.parts)[0],ids:p1.map(x=>x.id),min:Math.round(35*m)},{name:L(META.vsp.parts)[1],ids:p2.map(x=>x.id),min:Math.round(50*m)}]}
 if(sec==="mat"||sec==="mats"){const cats=Object.keys(BANK[sec].cats);const ids=cats.flatMap(c=>sample(sec,f(c),mini?1:3)).map(x=>x.id);return [{name:L(META[sec].parts)[0].replace("30",ids.length).replace("90",Math.round(90*m)),ids,min:Math.round(90*m)}]}
 const lis=groupSample(sec,f("listen"),"clip",mini?2:6),rd=groupSample(sec,f("read"),"p",mini?4:10);
 const ids=[...lis,...rd,...sample(sec,f("vocab"),r(8)),...sample(sec,f("gram"),r(12)),...sample(sec,f("open"),r(8))].map(x=>x.id);
 return [{name:T3("Английский язык","English","Anglický jazyk"),ids,min:Math.round(60*m)}]}
/* ---------- EXAM MODE: real Scio structure, generated from the bank ---------- */
// block: [category or filter, count, instruction(exam language), kind]
const EXI={
 vsp:{dop2:"Vyberte možnosť, ktorá najlepšie dopĺňa vynechané miesta vo vete.",an:"Vyberte dvojicu slov, ktorej vzťah je najpodobnejší vzťahu v zadanej dvojici.",synant:"Vyberte synonymum (A–D) a antonymum (E–H) podčiarknutého slova. Bod získate iba za obe správne odpovede.",odd:"Ktorá časť textu do neho obsahovo alebo logicky nepatrí?",vypl:"Vyberte tvrdenie, ktoré z textu nutne vyplýva.",txt:"Prečítajte si text a odpovedzte na otázky.",cmp2:"Prečítajte si dva texty a odpovedzte na otázky.",graf:"Odpovedzte na otázky podľa grafu.",tab:"Odpovedzte na otázky podľa tabuľky.",cmp:"Porovnajte hodnoty (vľavo a vpravo, resp. A a B) a zvoľte správnu odpoveď.",suf:"Rozhodnite, či na zodpovedanie otázky postačujú údaje (1) a (2).",num:"Vyriešte slovné úlohy.",vyraz:"Vypočítajte hodnotu výrazu alebo operácie.",lgs:"Na základe podmienok odpovedzte na otázky. Spoločné podmienky platia pre všetky otázky skupiny, podmienka „Ak navyše platí“ iba pre danú otázku."},
 mat:{all:"Choose the one correct answer (A)–(D). A wrong answer costs 1/3 point; an unanswered task scores 0."},
 mats:{all:"Vyberte jednu správnu odpoveď (A)–(D). Za nesprávnu odpoveď sa odpočítava 1/3 bodu, za vynechanú úlohu 0 bodov."},
 aj:{long:"You will hear a recording twice. Answer the questions.",short:"You will hear six short recordings, each twice. Answer one question about each.",match:"Read texts A–D. For each statement choose the text it refers to. A text may be chosen more than once.",read:"Read the text and choose the correct answer.",conv:"Choose the most appropriate response.",cloze:"Read the texts and choose the word that best fits each gap.",gram:"Choose the option that correctly completes the sentence.",open:"Write the correct form of the word in brackets. Use CAPITAL letters."}};
function pickN(sec,arr,n){return sample(sec,arr,n)}
// choose one group (passage/clip) that has at least n items; take n of them in bank order
function pickGroup(sec,arr,key,n,avoid){const g={};arr.forEach(it=>{if(it[key])(g[it[key]]=g[it[key]]||[]).push(it)});
 const st=S.stats[sec];let ks=Object.keys(g).filter(k=>!(avoid&&avoid.has(k)));let ok=ks.filter(k=>g[k].length>=n);if(!ok.length)ok=ks.sort((a,b)=>g[b].length-g[a].length).slice(0,1);
 const fresh=k=>g[k].filter(it=>!st[it.id]).length/g[k].length;ok=shuffle(ok).sort((a,b)=>fresh(b)-fresh(a));const k=ok[0];if(!k)return [];if(avoid)avoid.add(k);
 const its=g[k];if(its.length<=n)return its;const keep=new Set(shuffle(its.map((_,i)=>i)).slice(0,n));return its.filter((_,i)=>keep.has(i))}
function buildExam(sec){const items=BANK[sec].items.filter(it=>!it.lvl);const f=c=>items.filter(it=>it.c===c);const used=new Set();
 const B=(c,its,ins)=>({c,ids:its.map(x=>x.id),ins});
 if(sec==="vsp"){const X=EXI.vsp;
  const dop2=f("dop2").length>=3?f("dop2"):f("dop2").concat(f("dop"));
  const p1=[B("dop2",pickN(sec,dop2,3),X.dop2),B("an",pickN(sec,f("an"),3),X.an),B("synant",pickN(sec,f("synant"),3),X.synant),B("odd",pickN(sec,f("odd"),6),X.odd),
   B("vypl",pickN(sec,f("vypl").length>=8?f("vypl"):f("vypl").concat(f("log")),8),X.vypl),
   B("txt",[...pickGroup(sec,f("txt"),"p",3,used),...pickGroup(sec,f("txt"),"p",3,used)],X.txt),B("cmp2",pickGroup(sec,f("cmp2"),"p",4,used),X.cmp2)];
  const p2=[B("graf",pickGroup(sec,f("graf"),"p",3,used),X.graf),B("tab",pickGroup(sec,f("tab").filter(it=>it.p),"p",3,used),X.tab),B("cmp",pickN(sec,f("cmp"),6),X.cmp),
   B("suf",pickN(sec,f("suf"),4),X.suf),B("num",pickN(sec,f("num"),6),X.num),B("vyraz",pickN(sec,f("vyraz"),4),X.vyraz),
   B("lgs",[...pickGroup(sec,f("lgs"),"p",4,used),...pickGroup(sec,f("lgs"),"p",3,used)],X.lgs)];
  return mkParts([{name:L(META.vsp.parts)[0],min:35,blocks:p1},{name:L(META.vsp.parts)[1],min:50,blocks:p2}])}
 if(sec==="mats"){const D={num:6,alg:5,fun:5,seq:3,com:3,prob:3,trig:2,geo:3,sol:2,ana:3};const ids=Object.keys(D).flatMap(c=>{const real=f(c).filter(it=>it.src),gen=f(c).filter(it=>!it.src);const k=Math.min(real.length,Math.round(D[c]*.45));return [...pickN(sec,real,k),...pickN(sec,gen,D[c]-k)]});
  return mkParts([{name:L(META.mats.parts)[0],min:90,blocks:[B("all",ids,EXI.mats.all)]}])}
 if(sec==="mat"){const ids=Object.keys(BANK.mat.cats).flatMap(c=>pickN(sec,f(c),3));
  return mkParts([{name:L(META.mat.parts)[0],min:90,blocks:[B("all",ids,EXI.mat.all)]}])}
 const X=EXI.aj;const lis=f("listen");const longIds=new Set(BANK.aj.clips.filter(c=>c.long).map(c=>c.id));
 const longQ=pickGroup(sec,lis.filter(it=>longIds.has(it.clip)),"clip",6,used);
 const byClip={};lis.filter(it=>it.clip&&!longIds.has(it.clip)).forEach(it=>(byClip[it.clip]=byClip[it.clip]||[]).push(it));
 const shortQ=shuffle(Object.keys(byClip)).slice(0,6).map(k=>pickN(sec,byClip[k],1)[0]);
 const wf=f("open").filter(it=>/\([A-Z]{3,}\)/.test(it.q));
 const parts=[{name:"Listening",min:22,blocks:[B("long",longQ,X.long),B("short",shortQ,X.short)]},
  {name:"Reading",min:20,blocks:[B("match",pickGroup(sec,f("match"),"p",8,used),X.match),B("read",pickGroup(sec,f("read"),"p",6,used),X.read)]},
  {name:"Use of English",min:20,blocks:[B("conv",pickN(sec,f("conv"),6),X.conv),B("cloze",[...pickGroup(sec,f("cloze"),"p",6,used),...pickGroup(sec,f("cloze"),"p",6,used)],X.cloze),
   B("gram",pickN(sec,f("gram"),8),X.gram),B("open",pickN(sec,wf.length>=8?wf:f("open"),8),X.open)]}];
 parts.forEach(p=>{if(S.lang==="sk")p.name={Listening:"Počúvanie","Reading":"Čítanie","Use of English":"Jazykové prostriedky"}[p.name]+" · "+p.name;else if(S.lang==="ru")p.name={Listening:"Аудирование","Reading":"Чтение","Use of English":"Языковые средства"}[p.name]+" · "+p.name});
 return mkParts(parts)}
function mkParts(parts){let off=0;return parts.map(p=>{const ids=[],blocks=[];p.blocks.forEach(b=>{if(!b.ids.length)return;blocks.push({c:b.c,from:off+ids.length+1,to:off+ids.length+b.ids.length,ins:b.ins});ids.push(...b.ids)});
 const r={name:p.name,min:p.min,ids,blocks,off};off+=ids.length;return r})}
const blockOf=(part,i)=>part.blocks?part.blocks.find(b=>part.off+i+1>=b.from&&part.off+i+1<=b.to):null;
// in the exam, every non-fixed question shows 4 options A–D (correct + 3 distractors)
function examOrder(it){const o=mkOrder(it);if(!o||it.fixed||o.length<=4||Array.isArray(it.a))return o;const keep=[it.a,...shuffle(o.filter(i=>i!==it.a)).slice(0,3)];return shuffle(keep)}
function npsGenParts(){const G=window.NPSGEN;const take=(arr,n)=>shuffle(arr).slice(0,n).map(g=>npsGenItem(g)).filter(Boolean);
 const its=[...take(G.A,13),...take(G.B,15),...take(G.C,7)];its.forEach(it=>byId.mats[it.id]=it);
 return mkParts([{name:T3("Новый вариант по типу NPS","New NPS-style paper","Nový test podľa typu NPS"),min:90,blocks:[{c:"all",ids:its.map(x=>x.id),ins:EXI.mats.all}]}])}
function npsParts(v){const ids=BANK.mats.items.filter(it=>it.src===v).sort((a,b)=>a.n-b.n).map(x=>x.id);return mkParts([{name:window.NPS_SETS[v],min:90,blocks:[{c:"all",ids,ins:EXI.mats.all}]}])}
// real Scio 2026 papers for VŠP / AJ in the original order
function realParts(sec,v){const its=(window.REAL_ITEMS&&window.REAL_ITEMS[sec]||[]).filter(it=>it.src===v).sort((a,b)=>a.n-b.n);its.forEach(it=>byId[sec][it.id]=it);
 const blocks=arr=>{const bl=[];arr.forEach(it=>{const last=bl[bl.length-1];if(last&&last.c===it.c)last.ids.push(it.id);else bl.push({c:it.c,ids:[it.id],ins:EXI[sec][it.c]||EXI[sec].gram})});return bl};
 const name=window.REAL_SETS[sec][v];
 if(sec==="vsp")return mkParts([{name:T3("Вербальная часть","Verbal part","Verbálna časť")+" · "+name,min:35,blocks:blocks(its.filter(it=>it.n<=33))},{name:T3("Аналитическая часть","Analytical part","Analytická časť")+" · "+name,min:50,blocks:blocks(its.filter(it=>it.n>33))}]);
 return mkParts([{name:T3("Чтение","Reading","Čítanie")+" · "+name,min:30,blocks:blocks(its.filter(it=>it.c==="read"))},{name:T3("Языковые средства","Use of English","Jazykové prostriedky")+" · "+name,min:30,blocks:blocks(its.filter(it=>it.c!=="read"))}])}
// new paper in the structure of the real VŠP test: analytical tasks generated with new numbers, verbal/logic from the bank (half real)
function vspGenParts(){const sec="vsp",X=EXI.vsp;const items=BANK.vsp.items.filter(it=>!it.lvl);const f=c=>items.filter(it=>it.c===c);const used=new Set();
 const B=(c,its,ins)=>({c,ids:its.map(x=>x.id),ins});
 const mix=(arr,n)=>{const real=arr.filter(it=>it.src),oth=arr.filter(it=>!it.src);const k=Math.min(real.length,Math.ceil(n/2));return shuffle([...pickN(sec,real,k),...pickN(sec,oth,n-k)])};
 const gen=(c,n)=>{const G=window.VSPGEN[c],ord=shuffle(G.map((_,i)=>i));const a=[];for(let i=0;a.length<n&&i<n*3;i++){const it=vspGenItem(c,ord[i%ord.length]);if(it){byId.vsp[it.id]=it;a.push(it)}}return a};
 const grp=(c,n)=>{const real=f(c).filter(it=>it.src&&it.p);return real.length&&Math.random()<.6?pickGroup(sec,real,"p",n,used):pickGroup(sec,f(c),"p",n,used)};
 const dop2=f("dop2").length>=3?f("dop2"):f("dop2").concat(f("dop"));
 const p1=[B("dop2",mix(dop2,3),X.dop2),B("an",mix(f("an"),3),X.an),B("synant",mix(f("synant"),3),X.synant),B("odd",mix(f("odd"),6),X.odd),B("vypl",mix(f("vypl"),8),X.vypl),
  B("txt",[...grp("txt",3),...grp("txt",3)],X.txt),B("cmp2",grp("cmp2",4),X.cmp2)];
 const cg=c=>{const g=window.vspChartGroup&&vspChartGroup(c);if(!g)return pickGroup(sec,f(c).filter(it=>it.p),"p",3,used);BANK.vsp.passages[g.pid]=g.passage;g.items.forEach(it=>byId.vsp[it.id]=it);return g.items};
 const p2=[B("graf",cg("graf"),X.graf),B("tab",cg("tab"),X.tab),B("cmp",gen("cmp",6),X.cmp),B("suf",gen("suf",4),X.suf),B("num",gen("num",6),X.num),B("vyraz",gen("vyraz",4),X.vyraz),
  B("lgs",[...grp("lgs",4),...grp("lgs",3)],X.lgs)];
 const nm=T3("Новый вариант по типу реального","New paper, real-test style","Nový test podľa skutočného");
 return mkParts([{name:T3("Вербальная часть","Verbal part","Verbálna časť")+" · "+nm,min:35,blocks:p1},{name:T3("Аналитическая часть","Analytical part","Analytická časť")+" · "+nm,min:50,blocks:p2}])}
// AJ: a new paper in the real structure, assembled from the bank with priority to real tasks
function ajGenParts(){const sec="aj",X=EXI.aj;const items=BANK.aj.items.filter(it=>!it.lvl);const f=c=>items.filter(it=>it.c===c);const used=new Set();
 const B=(c,its,ins)=>({c,ids:its.map(x=>x.id),ins});
 const mix=(arr,n)=>{const real=arr.filter(it=>it.src),oth=arr.filter(it=>!it.src);const k=Math.min(real.length,Math.ceil(n*.6));return shuffle([...pickN(sec,real,k),...pickN(sec,oth,n-k)])};
 const lis=f("listen");const longIds=new Set(BANK.aj.clips.filter(c=>c.long).map(c=>c.id));
 const longQ=pickGroup(sec,lis.filter(it=>longIds.has(it.clip)),"clip",6,used);
 const byClip={};lis.filter(it=>it.clip&&!longIds.has(it.clip)).forEach(it=>(byClip[it.clip]=byClip[it.clip]||[]).push(it));
 const shortQ=shuffle(Object.keys(byClip)).slice(0,6).map(k=>pickN(sec,byClip[k],1)[0]);
 const realRead=f("read").filter(it=>it.src&&it.p);const read1=Math.random()<.6&&realRead.length?pickGroup(sec,realRead,"p",11,used):pickGroup(sec,f("read"),"p",11,used);
 const read2=pickN(sec,f("read").filter(it=>!it.p),4);
 const realCl=f("cloze").filter(it=>it.src);const cl=()=>Math.random()<.6&&realCl.length?pickGroup(sec,realCl,"p",8,used):pickGroup(sec,f("cloze"),"p",8,used);
 const genAj=(n,kind)=>{if(!window.ajGenItem)return mix(kind==="open"?f("open"):[...f("gram"),...f("vocab")],n);const out=[],seen=new Set();const G=window.AJGEN.gram,ord=shuffle(G.map((_,i)=>i));let gi=0;
  for(let i=0;out.length<n&&i<n*10;i++){const k=kind||(out.length<2?"vocab":"gram");const it=ajGenItem(k,k==="gram"?ord[gi++%ord.length]:null);if(!it)continue;const key=(it.ans?it.ans[0]:"")+it.q.slice(0,40);if(seen.has(key))continue;seen.add(key);byId.aj[it.id]=it;out.push(it)}return out};
 const nm=T3("новый вариант по типу реального","new paper, real-test style","nový test podľa skutočného");
 const parts=[{name:T3("Аудирование","Listening","Počúvanie")+" · "+nm,min:22,blocks:[B("long",longQ,X.long),B("short",shortQ,X.short)]},
  {name:T3("Чтение","Reading","Čítanie")+" · "+nm,min:30,blocks:[B("read",read1,X.read),B("read",read2,X.read)]},
  {name:T3("Языковые средства","Use of English","Jazykové prostriedky")+" · "+nm,min:30,blocks:[B("cloze",[...cl(),...cl()],X.cloze),B("gram",genAj(9),X.gram),B("open",genAj(8,"open"),X.open)]}];
 return mkParts(parts)}
function startTest(sec,mini,v){const exam=!mini;const parts=v==="gen"?(sec==="mats"?npsGenParts():sec==="vsp"?vspGenParts():ajGenParts()):v?(sec==="mats"?npsParts(v):realParts(sec,v)):exam?buildExam(sec):buildTest(sec,true);const st={};parts.forEach(p=>p.ids.forEach(id=>{const it=byId[sec][id];st[id]={ord:exam?examOrder(it):mkOrder(it),ord2:mkOrder2(it),ans:it.o2?[null,null]:(it.o?null:""),flag:false}}));
 RUN={sec,mini,exam,v:v||null,parts,pi:0,i:0,st,end:Date.now()+parts[0].min*60e3,done:false,plays:{},started:Date.now()};render()}
let TICK=null;
function testView(sec,el){clearInterval(TICK);
 if(RUN&&RUN.sec===sec&&!RUN.done)return RUN.brk?partBreak(el):testRun(el);
 if(RUN&&RUN.sec===sec&&RUN.done)return testResult(el);
 const other=RUN&&!RUN.done&&RUN.sec!==sec;
 const hist=S.exams[sec].slice().reverse();
 el.innerHTML=`${other?`<p class="callout">${t("running")}: ${META[RUN.sec].name}. <a href="#${RUN.sec}-test">${t("resume")}</a></p>`:""}
 <section class="panel" style="--c:${META[sec].c}"><div class="tiles">
  <button class="tile" style="--c:${META[sec].c};text-align:left;font:inherit;cursor:pointer" data-mode="full"><h3>${t("fullTest")}</h3><span class="small">${L(META[sec].parts).join(" · ")}</span><span class="small">${t("fullDesc")}</span><span class="small">${t("examRules")}</span></button>
  <button class="tile" style="--c:${META[sec].c};text-align:left;font:inherit;cursor:pointer" data-mode="mini"><h3>${t("miniTest")}</h3><span class="small">${t("miniDesc")}</span></button></div>
  ${sec==="mats"&&window.NPS_SETS?`<div class="ecard" style="--c:${META[sec].c}"><h3>${T3("Реальный вариант NPS","Real NPS paper","Skutočný test NPS")}</h3><p class="small">${T3("Задания настоящих тестов Scio 2025/2026 (© Scio) в исходном порядке, 90 минут, штраф −1/3. Средний результат участников на этих вариантах — 34–46 %. «Сгенерировать новый вариант» — 35 задач тех же типов с новыми числами, каждый раз другие.","Tasks from real Scio 2025/2026 papers (© Scio) in the original order, 90 minutes, −1/3 penalty. Test-takers averaged 34–46 % on these papers. “Generate a new paper” gives 35 tasks of the same types with new numbers every time.","Úlohy zo skutočných testov Scio 2025/2026 (© Scio) v pôvodnom poradí, 90 minút, −1/3 bodu. Priemerná úspešnosť účastníkov na nich bola 34–46 %. „Vygenerovať nový test“ dá 35 úloh rovnakých typov s novými číslami, zakaždým iné.")}</p><div class="row">${window.NPSGEN?`<button class="btn sm" data-nps="gen">${T3("Сгенерировать новый вариант","Generate a new paper","Vygenerovať nový test")}</button>`:""}${Object.keys(window.NPS_SETS).map(k=>`<button class="btn ghost sm" data-nps="${k}">${k==="T3"?T3("Январь 2026 (T3)","January 2026 (T3)","Január 2026 (T3)"):k}</button>`).join("")}</div></div>`:""}
  ${(sec==="vsp"||sec==="aj")&&window.REAL_SETS?`<div class="ecard" style="--c:${META[sec].c}"><h3>${T3("Реальные варианты Scio 2026","Real Scio 2026 papers","Skutočné testy Scio 2026")}</h3><p class="small">${sec==="vsp"?T3("Задания настоящих тестов VŠP 2026 (© Scio) в исходном порядке. Графики и таблицы (34–39) показаны как в оригинале, картинку можно открыть крупно. «Новый вариант по типу реального» — та же структура: графики, таблицы и аналитические задачи (сравнение величин, достаточность данных, словесные задачи, выражения) каждый раз с новыми данными, вербальные и логические — из банка, половина из реальных тестов.","Tasks from real VŠP 2026 papers (© Scio) in the original order. Graphs and tables (34–39) are shown as in the original; tap to enlarge. “New paper, real-test style” keeps the same structure: graphs, tables and analytical tasks (comparison, data sufficiency, word problems, expressions) get new data every time; verbal and logic tasks come from the bank, half of them from real tests.","Úlohy zo skutočných testov VŠP 2026 (© Scio) v pôvodnom poradí. Grafy a tabuľky (34–39) sú ako v origináli, obrázok sa dá zväčšiť. „Nový test podľa skutočného“ má rovnakú štruktúru: grafy, tabuľky a analytické úlohy (porovnanie, dostatočnosť údajov, slovné úlohy, výrazy) majú zakaždým nové údaje, verbálne a logické sú z banky, polovica zo skutočných testov."):T3("Задания настоящих тестов AJ 2026 (© Scio): чтение, тексты с пропусками, грамматика и словообразование в исходном порядке. Аудирование реальных тестов не вошло: Scio не публикует записи (на scioexams.com/english есть только описание). «Новый вариант по типу реального» — та же структура из 60 заданий: грамматика, лексика и словообразование каждый раз генерируются заново по типам реального теста, тексты для чтения, клоуза и аудирования (озвучивает браузер) берутся из банка, включая новые тексты в формате Scio.","Tasks from real AJ 2026 papers (© Scio): reading, cloze texts, grammar and word formation in the original order. Real listening is left out: Scio does not publish the recordings (scioexams.com/english only describes the section). “New paper, real-test style” has the same 60-task structure: grammar, vocabulary and word formation are generated afresh by the real task types; reading, cloze and listening texts (read aloud by the browser) come from the bank, including new Scio-format texts.","Úlohy zo skutočných testov AJ 2026 (© Scio): čítanie, texty s medzerami, gramatika a tvorenie slov v pôvodnom poradí. Počúvanie zo skutočných testov chýba: Scio nahrávky nezverejňuje. „Nový test podľa skutočného“ má rovnakú štruktúru 60 úloh: gramatika, slovná zásoba a tvorenie slov sa zakaždým generujú nanovo, texty na čítanie, cloze a počúvanie (číta prehliadač) sú z banky vrátane nových textov vo formáte Scio.")}</p><div class="row"><button class="btn sm" data-nps="gen">${T3("Новый вариант по типу реального","New paper, real-test style","Nový test podľa skutočného")}</button>${Object.entries(window.REAL_SETS[sec]).map(([k,n])=>`<button class="btn ghost sm" data-nps="${k}">${n}</button>`).join("")}</div></div>`:""}
  ${sec==="aj"?`<p class="small">${t("ttsHint")}</p>`:""}</section>
 <section class="panel"><h2>${t("history")}</h2>${hist.length?`<div class="tw"><table><tbody>${hist.slice(0,12).map(h=>`<tr><td>${new Date(h.d).toLocaleDateString(LOC())}</td><td>${h.v==="gen"?(sec==="mats"?T3("Генерация по типу NPS","NPS-style generated","Generovaný test NPS"):T3("Новый вариант по типу реального","New paper, real-test style","Nový test podľa skutočného")):h.v?(window.NPS_SETS&&window.NPS_SETS[h.v]||window.REAL_SETS&&window.REAL_SETS[sec]&&window.REAL_SETS[sec][h.v]||h.v):h.full?t("fullTest"):t("miniTest")}</td><td><b>${pts(h.score)}</b> / ${h.max}</td><td class="pct">${Math.round(100*Math.max(0,h.score)/h.max)}%</td></tr>`).join("")}</tbody></table></div>`:`<p class="note">${t("noHist")}</p>`}</section>`;
 el.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{if(other&&!b.dataset.sure){b.dataset.sure=1;b.querySelector(".small:last-child").textContent=t("sure");return}startTest(sec,b.dataset.mode==="mini")});
 el.querySelectorAll("[data-nps]").forEach(b=>b.onclick=()=>{if(other&&!b.dataset.sure){b.dataset.sure=1;b.textContent=t("sure");return}startTest(sec,false,b.dataset.nps)});
}
function testRun(el){const R=RUN,sec=R.sec,part=R.parts[R.pi];const id=part.ids[R.i],it=byId[sec][id],s=R.st[id];
 const nAns=part.ids.filter(x=>answeredQ(byId[sec][x],R.st[x].ans)).length;const last=R.pi===R.parts.length-1;
 el.innerHTML=`<section class="panel" style="--c:${META[sec].c}">
  <div class="qhead"><span class="label">${R.parts.length>1?`${t("part")} ${R.pi+1} ${t("of")} ${R.parts.length} · `:""}${part.name}</span><span class="row" style="gap:10px"><span class="count">${nAns}/${part.ids.length} ${t("answered")}</span><span class="timer" id="tm">${fmtT(R.end-Date.now())}</span></span></div>
  <div class="bar"><i style="width:${100*(R.i+1)/part.ids.length}%"></i></div>
  <div class="qhead"><span class="tag"><span class="dot"></span>${R.exam?`${sec==="vsp"||sec==="mats"?"Úloha":"Task"} ${(part.off||0)+R.i+1}`:`${R.i+1}. ${catOf(sec,it.c)}`}</span><span class="row" style="gap:6px">${R.exam?"":hintBtn()}<button class="btn ghost sm" id="tfl">${s.flag?"★ "+t("unflag"):"☆ "+t("flag")}</button>${answeredQ(it,s.ans)&&it.o?`<button class="btn ghost sm" id="tcl">${t("clear")}</button>`:""}</span></div>
  ${R.exam?"":hintBox(sec,it)}
  ${R.exam?examIns(sec,part,R.i,it):instr(sec,it)}
  ${it.p?passageBox(sec,it):""}
  ${it.clip?clipBox(it,{playsLeft:2-(R.plays[it.clip]||0),showTr:false}):""}
  <p class="question">${it.q}</p>
  ${!it.o?`<p class="small">${t("openNote")}</p>`:""}
  <div id="opts">${optsHTML(it,s,false).replace(/<button class="btn" data-act="check">.*?<\/button>/,"")}</div>
  <div class="actions"><button class="btn ghost" id="tpv" ${R.i===0?"disabled":""}>← ${t("prev")}</button><button class="btn" id="tnx" ${R.i===part.ids.length-1?"disabled":""}>${t("next")} →</button></div>
 </section>
 <section class="panel"><div class="sheet" id="sheet">${part.ids.map((x,k)=>{const q=byId[sec][x],ss=R.st[x];return `<button data-k="${k}" class="${answeredQ(q,ss.ans)?"ans":""} ${k===R.i?"cur":""} ${ss.flag?"flag":""}">${(part.off||0)+k+1}</button>`}).join("")}</div>
  <div class="row between"><button class="btn ghost sm" id="tab">${t("abandon")}</button><button class="btn sm" id="tend">${last?t("endTest"):t("endPart")}</button></div></section>`;
 const re=()=>testRun(el);
 $("#opts").onclick=e=>{const b=e.target.closest(".opt");if(!b)return;if(it.o2){const sd=+b.dataset.side;s.ans[sd]=s.ans[sd]===+b.dataset.o?null:+b.dataset.o}else s.ans=s.ans===+b.dataset.o?null:+b.dataset.o;re()};
 const inp=$("#openIn");if(inp){inp.oninput=()=>{s.ans=inp.value;const b=document.querySelector(`#sheet [data-k="${R.i}"]`);b&&b.classList.toggle("ans",!!norm(inp.value))};inp.onkeydown=e=>{if(e.key==="Enter")$("#tnx").click()}}
 $("#tfl").onclick=()=>{s.flag=!s.flag;re()};const cl=$("#tcl");if(cl)cl.onclick=()=>{s.ans=it.o2?[null,null]:null;re()};
 $("#tpv").onclick=()=>{if(R.i>0){R.i--;re()}};$("#tnx").onclick=()=>{if(R.i<part.ids.length-1){R.i++;re()}};
 $("#sheet").onclick=e=>{const b=e.target.closest("button");if(!b)return;R.i=+b.dataset.k;re()};
 $("#tend").onclick=e=>{const b=e.currentTarget;if(!b.dataset.sure){b.dataset.sure=1;b.textContent=t("sure");return}endPart(el)};
 $("#tab").onclick=e=>{const b=e.currentTarget;if(!b.dataset.sure){b.dataset.sure=1;b.textContent=t("sure");return}RUN=null;clearInterval(TICK);try{synth&&synth.cancel()}catch(x){}render()};
 bindPlay(el,R);bindHint(el);
 clearInterval(TICK);TICK=setInterval(()=>{const left=R.end-Date.now();const tm=$("#tm");if(tm){tm.textContent=fmtT(left);tm.classList.toggle("low",left<5*60e3)}if(left<=0){clearInterval(TICK);endPart(el,true)}},500);
}
function examIns(sec,part,i,it){const b=blockOf(part,i);if(!b)return instr(sec,it);const w=sec==="vsp"||sec==="mats"?"Úlohy":"Tasks";
 return `<p class="instr exins"><b>${w} ${b.from}–${b.to}.</b> ${b.ins}${sec!=="vsp"||!S.lang?"":""}</p>${S.lang!=="en"&&INSTR[it.c]&&sec!=="mats"&&sec!=="mat"?`<p class="small">${L(INSTR[it.c])}</p>`:""}`}
function endPart(el,timeout){const R=RUN;clearInterval(TICK);try{synth&&synth.cancel()}catch(e){}
 R.flash=timeout?t("timeUp"):"";
 if(R.pi<R.parts.length-1){R.brk=true;return partBreak(el)}
 finishTest(el)}
function partBreak(el){const R=RUN;el.innerHTML=`<section class="panel" style="--c:${META[R.sec].c}">${R.flash?`<p class="callout">${R.flash}</p>`:""}<p>${t("partBreak")}</p><h2>${t("part")} ${R.pi+2}: ${R.parts[R.pi+1].name}</h2><div class="row"><button class="btn" id="np">${t("nextPart")} →</button></div></section>`;
 $("#np").onclick=()=>{R.brk=false;R.pi++;R.i=0;R.end=Date.now()+R.parts[R.pi].min*60e3;R.flash="";testRun(el)}}
function finishTest(el){const R=RUN,sec=R.sec;let score=0,max=0;
 R.parts.forEach(p=>p.ids.forEach(id=>{const it=byId[sec][id],s=R.st[id];const g=grade(it,s.ans);score+=g;max++;if(answeredQ(it,s.ans)&&!it.gen)record(sec,id,isRight(it,s.ans))}));
 S.exams[sec].push({d:Date.now(),full:!R.mini,exam:R.exam?1:0,v:R.v||undefined,score:Math.round(score*100)/100,max});save();
 R.done=true;R.score=score;R.max=max;R.filter="bad";testResult(el)}
const PHI=z=>{const t1=1/(1+.2316419*Math.abs(z));const d=.3989423*Math.exp(-z*z/2);const p=d*t1*(.3193815+t1*(-.3565638+t1*(1.781478+t1*(-1.821256+t1*1.330274))));return z>0?1-p:p};
function examExtra(R){const sec=R.sec;const z=(R.score-.4*R.max)/(.17*R.max);const pc=Math.max(1,Math.min(99,Math.round(100*PHI(z))));
 const rows=R.parts.flatMap(p=>p.blocks.map(b=>{let sc=0,n=0;p.ids.slice(b.from-1-p.off,b.to-p.off).forEach(id=>{sc+=grade(byId[sec][id],R.st[id].ans);n++});return {b,sc,n}}));
 return `<div class="callout"><b>${t("pctl")}: ~${pc}</b><br><span class="small">${t("pctlNote")}</span></div>
 <h3>${t("byBlock")}</h3><div class="tw"><table><tbody>${rows.map(r=>`<tr><td>${r.b.from}–${r.b.to}</td><td>${r.b.c==="all"?"MAT":r.b.c==="long"||r.b.c==="short"?catOf(sec,"listen"):catOf(sec,r.b.c)}</td><td><b>${pts(Math.round(r.sc*100)/100)}</b> / ${r.n}</td></tr>`).join("")}</tbody></table></div>`}
function testResult(el){const R=RUN,sec=R.sec;const all=R.parts.flatMap(p=>p.ids);
 let ok=0,bad=0,skip=0;const byc={};
 all.forEach(id=>{const it=byId[sec][id],s=R.st[id];const a=answeredQ(it,s.ans),r=a&&isRight(it,s.ans);if(r)ok++;else if(a)bad++;else skip++;const b=byc[it.c]=byc[it.c]||{n:0,k:0};b.n++;if(r)b.k++});
 const f=R.filter||"bad";
 const list=all.map((id,n)=>({id,n,it:byId[sec][id],s:R.st[id]})).filter(x=>{const r=answeredQ(x.it,x.s.ans)&&isRight(x.it,x.s.ans);return f==="all"||(f==="bad"?!r:r)});
 el.innerHTML=`<section class="panel" style="--c:${META[sec].c}">${R.flash?`<p class="callout">${R.flash}</p>`:""}<span class="label">${t("result")} · ${R.mini?t("miniTest"):t("fullTest")}</span>
  <div class="row" style="align-items:baseline;gap:10px"><span class="score">${pts(R.score)}</span><span>/ ${R.max} ${t("points")} · ${Math.round(100*Math.max(0,R.score)/R.max)}%</span></div>
  <p>✓ ${ok} ${t("okN")} · ✗ ${bad} ${t("badN")} · ○ ${skip} ${t("skipN")}</p>
  ${R.exam?examExtra(R):""}
  <h3>${t("byCat")}</h3><div style="display:grid;gap:8px">${Object.entries(byc).map(([c,b])=>`<div class="trow" style="--c:${META[sec].c}"><span>${catOf(sec,c)} <span class="small">· ${b.k}/${b.n}</span></span><div class="mini"><i style="width:${Math.round(100*b.k/b.n)}%"></i></div><span class="pct">${Math.round(100*b.k/b.n)}%</span></div>`).join("")}</div>
  <div class="row"><button class="btn" id="nt">${t("again")}</button></div></section>
 <section class="panel"><div class="row between"><h2>${t("review")}</h2><div class="seg" id="flt">${["bad","all","ok"].map(v=>`<button data-v="${v}" aria-pressed="${f===v}">${t(v==="bad"?"filtBad":v==="all"?"filtAll":"filtOk")}</button>`).join("")}</div></div>
  <ul class="mist">${list.map(x=>{const it=x.it,s=x.s;const a=answeredQ(it,s.ans),r=a&&isRight(it,s.ans);return `<li class="${r?"ok":"bad"}"><span class="small">№ ${x.n+1} · ${catOf(sec,it.c)}</span>${it.p?`<details class="pass"><summary>${BANK[sec].passages[it.p].t||"Text"}</summary><div class="passage">${BANK[sec].passages[it.p].text}</div></details>`:""}<span class="q">${it.q}</span>${r?"":`<span class="yours">${t("yourAns")}: ${ansText(it,s.ans,s.ord)}</span>`}<span class="corr">${t("corrAns")}: ${rightText(it,s.ord)}</span><span class="ex">${L(it.e)}</span></li>`}).join("")}</ul></section>`;
 $("#flt").onclick=e=>{const b=e.target.closest("button");if(!b)return;R.filter=b.dataset.v;testResult(el)};
 $("#nt").onclick=()=>{RUN=null;render()};
}
window.addEventListener("beforeunload",e=>{if(RUN&&!RUN.done){e.preventDefault();e.returnValue=""}});

/* ---------- REFERENCE ---------- */
function refView(sec,el){const R=window.REF[sec];
 el.innerHTML=`<section class="panel"><nav class="toc">${R.map((x,i)=>`<a href="#" data-to="r${i}">${L(x.t)}</a>`).join("")}</nav></section>`+
  R.map((x,i)=>`<section class="panel ref" id="r${i}"><h2>${L(x.t)}</h2>${typeof x.b==="function"?x.b():L(x.b)}</section>`).join("");
 el.querySelector(".toc").onclick=e=>{const a=e.target.closest("a");if(!a)return;e.preventDefault();document.getElementById(a.dataset.to).scrollIntoView({behavior:"smooth"})};
 const gi=$("#glossQ");if(gi){const draw=()=>{const q=gi.value.trim().toLowerCase();const rows=BANK.mats.glossary.filter(w=>!q||w.slice(1).join(" ").toLowerCase().includes(q));let prev="";
  $("#glossT").innerHTML=rows.map(w=>{const g=w[0]!==prev?`<tr><th colspan="3" class="label" style="padding-top:14px">${w[0]}</th></tr>`:"";prev=w[0];return g+`<tr><td><b>${w[1]}</b></td><td>${w[2]}</td><td>${S.lang==="ru"?w[3]:""}</td></tr>`}).join("")};gi.oninput=draw;draw()}
}

/* ---------- boot ---------- */
if(!location.hash)history.replaceState(null,"","#home");
render();
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
