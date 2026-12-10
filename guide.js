/* ===== guide.js: المرشد. "إنت في الخطوة كذا، اعمل كذا" في كل صفحة + جولة أول مرة ===== */
(()=>{
const css=document.createElement('style');css.textContent=`
#gbar{max-width:1180px;margin:12px auto 0;padding:0 max(4vw,14px)}
#gbar .gb{background:#fff;border:2px solid var(--ink);border-radius:16px;padding:12px 14px;display:grid;gap:8px}
#gbar .gtop{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
#gbar .gnum{flex:none;width:38px;height:38px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font:700 16px "Readex Pro",sans-serif}
#gbar .gnum.ok{background:#1f9d55}
#gbar .gtx{flex:1;min-width:200px}
#gbar .gtx small{display:block;color:var(--mut);font-size:13px}
#gbar .gtx b{font-size:16px}
#gbar .gdots{display:flex;gap:5px}
#gbar .gdots a{width:26px;height:8px;border-radius:4px;background:#e3e8f1;display:block}
#gbar .gdots a.d{background:#1f9d55}#gbar .gdots a.c{background:var(--gold,#ffc83d);outline:2px solid var(--ink)}
#gbar details{border-top:1px dashed var(--line);padding-top:6px}
#gbar summary{cursor:pointer;font-weight:600;color:var(--blue);font-size:14.5px;min-height:32px;display:flex;align-items:center}
#gbar ol{margin:6px 0 0;padding-inline-start:22px;line-height:1.9}
#gbar .gact{display:flex;gap:8px;flex-wrap:wrap}
#gtour{position:fixed;inset:0;z-index:200;pointer-events:none}
#gtour .gshade{position:fixed;inset:0;background:rgba(15,22,40,.55);pointer-events:auto}
#gtour .gbub{position:fixed;z-index:202;max-width:min(340px,92vw);background:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.25);pointer-events:auto}
#gtour .gbub h4{margin:0 0 4px;font-size:17px}#gtour .gbub p{margin:0 0 10px;color:var(--mut);line-height:1.7}
.ghi{position:relative;z-index:201!important;outline:4px solid var(--gold,#ffc83d)!important;outline-offset:3px;border-radius:12px;background:#fff}
.gpulse{animation:gp 1.2s ease-in-out 3}@keyframes gp{50%{box-shadow:0 0 0 8px rgba(255,200,61,.55)}}
.guide{display:none!important}
#gbar .gtip{background:#fff8e1;border-radius:10px;padding:7px 10px;font-size:14px;line-height:1.7}
@media (prefers-reduced-motion:reduce){.gpulse{animation:none}}`;document.head.appendChild(css);

/* رحلة كل محطة بالترتيب اللي أحمد طلبه: حروف وأصوات ← كلمات ← قواعد مربوطة ← أغنية أو فيلم ← اختبار */
const KEYS=['abc','lesson','grammar','practice'];
function jr(){let ci=curIdx();if(S.jr&&S.jr.i<L.length){const j=S.jr.i,ok=S.st&&S.st[j]&&S.st[j].p>=70;if(j>ci||(j<ci&&!ok))ci=j}/* المرشد مايعدّيش المحطة غير بعد اختبارها */
 if(!S.jr||S.jr.i!==ci){S.jr={i:ci,b:Object.fromEntries(KEYS.map(k=>[k,tot(k)])),m:[0,0,0,0,0],d0:TODAY};save()}return S.jr}
function steps(){const J=jr(),ci=J.i,l=L[ci],g=typeof GTL!=='undefined'&&GTL[ci],gt=typeof GT!=='undefined'&&GT[ci],st=S.st&&S.st[ci];
 const auto=k=>tot(k)>J.b[k];
 return[
  {v:'zero',t:'اسمع الحروف والأصوات',go:()=>{location.hash='zero'},done:J.m[0]||auto('abc'),
   how:['دوس على كل حرف واسمع صوته وكرره.','ركّز على الحروف اللي مش في العربي: ä ö ü ß.','اسمع 5 حروف على الأقل، والخطوة هتتعلّم لوحدها.']},
  {v:'path',t:`كلمات المحطة ${ci+1}: ${l.t}`,go:()=>{location.hash='path';setTimeout(()=>openLesson(ci),0)},done:J.m[1]||auto('lesson'),
   how:['اسمع كل كلمة وكررها بصوت عالي.','بص على الصورة والمعنى.','اعمل تمرين الدرس اللي في الآخر.']},
  {v:'grammar',t:`القواعد المربوطة بالكلمات${gt?': '+gt[0]:''}`,go:()=>{if(g)openGrammar(g);else location.hash='grammar'},done:J.m[2]||auto('grammar'),
   how:['اقرا الشرح بالعربي والأمثلة.','لاحظ إزاي القاعدة دي بتستخدم كلمات المحطة.','اعمل تمرين التصريف، أو دوس "خلّصت" لما تفهمها.']},
  {v:'prac',t:'أغنية أو فيلم على قد مستواك',go:()=>{location.hash='prac'},done:J.m[3]||auto('practice'),
   how:['اختار أغنية أو فيلم من مستوى '+(l.lv||'A1')+'.','اسمع وطلّع الكلمات اللي اتعلمتها.','اعمل الاختبار الصغير على الكلمات.']},
  {v:'test',t:`اختبار المحطة ${ci+1}`,go:()=>startStation(ci),done:!!(st&&st.p>=70),tried:st&&st.d>=J.d0?st.p:null,
   how:['الاختبار فيه قراءة واستماع ونطق.','محتاج 70% عشان تعدّي للمحطة الجاية.','لو ما عدّيتش، ارجع للكلمات وجرّب تاني.']}]}
const TIPS=[
 ['ä بتتنطق قريب من "إيه"، و ö زي "أو" والبُق مدوّر، و ü زي "يو" والبُق مقفول كأنك بتصفّر.','Mädchen · schön · über'],
 ['ß ده مجرد "ss"، يعني س تقيلة. Straße = شتراسّه.','die Straße'],
 ['ei بتتنطق "آي"، و ie بتتنطق "ي" طويلة. الاتنين بيتلخبطوا أول ما تبدأ، عادي.','mein · Liebe'],
 ['كل اسم في الألماني بيبتدي بحرف كبير، حتى لو في نص الجملة.','der Tisch · die Tür'],
 ['احفظ الكلمة دايمًا مع أداة التعريف بتاعتها: der أو die أو das. ما تحفظهاش لوحدها.','der Kaffee · die Milch · das Wasser'],
 ['الفعل في الجملة العادية بييجي في المكان التاني على طول.','Ich trinke Tee. · Heute trinke ich Tee.'],
 ['Sie بحرف كبير يعني "حضرتك"، و du يعني "إنت" للصحاب.','Wie heißen Sie? · Wie heißt du?'],
 ['لو مش فاهم حاجة قول: Wie bitte? يعني "نعم؟ قصدك إيه؟"','Wie bitte?'],
 ['w بتتنطق "ف"، و v غالبًا "ف" برضه، و z بتتنطق "تس".','Wasser · Vater · Zeit'],
 ['sch بتتنطق "ش"، و st في أول الكلمة بتبقى "شت".','Schule · Stadt'],
 ['الأغاني بتثبّت النطق أسرع من أي حاجة: اسمع، وبعدين غنّي مع الكلمات.','Bruder Jakob, schläfst du noch?'],
 ['الاختبار مش امتحان عشان يقلقك: ده بيوريك إيه اللي محتاج تراجعه بس.','Übung macht den Meister. = التمرين بيعمل المعلّم']];
const tip=()=>{const t=TIPS[(planDay()+(S.jr?S.jr.i:0))%TIPS.length];return`<div class="gtip">💡 <b>معلومة النهارده:</b> ${t[0]} <span class="ltr" style="font-weight:600">${t[1]}</span> ${typeof sayBtn==='function'?sayBtn(t[1].split(' · ')[0].split(' = ')[0]):''}</div>`};
const stepOf=v=>({zero:0,path:1,grammar:2,prac:3})[v]??-1;
/* شرح كل صفحة: إنت هنا ليه + تعمل إيه */
const HELP={
 today:['دي لوحتك: منها بتعرف تعمل إيه النهارده.',['دوس الزرار الكبير في التذكرة الصفرا، أو "يلا" في المرشد ده.','خلّص الـ 5 خطوات بالترتيب.','شوف السلسلة تحت عشان متقطعهاش.']],
 path:['هنا المحطات (الدروس) بالترتيب.',['افتح المحطة اللي عليها "إنت هنا".','اتعلم الكلمات والجمل.','اعمل اختبار المحطة، ولو جبت 70% تفتح اللي بعدها.']],
 zero:['هنا بتتعلم الحروف والأصوات الألماني من الصفر.',['دوس كل حرف واسمعه.','اسمع أول 10 كلمات.','اعمل الاختبار، ولو جبت 70% تبدأ المحطات.']],
 review:['هنا بتراجع الكلمات قبل ما تنساها.',['حاول تفتكر المعنى الأول.','دوس "اكشف المعنى" وقيّم نفسك.','كل يوم 10 دقايق كفاية.']],
 stories:['قصص وحوارات صوتية على قد مستواك.',['اختار مستواك (A1 / A2 / B1).','اسمع الحوار من غير ما تقرا، وبعدين اقرا معاه.','جاوب الأسئلة وقول دور أحمد بصوتك.']],
 listen:['هنا بتدرّب ودنك.',['اختار فيديو قصير على قد مستواك.','أو اعمل إملاء: اسمع واكتب.','جرّب الأرقام كمان.']],
 speak:['هنا بتدرّب نطقك.',['اسمع الجملة.','دوس الميكروفون وقولها.','الموقع يقولك نسبة نطقك والكلمات الناقصة.']],
 write:['هنا بتكتب وتتصحح.',['اقرا المهمة.','اكتب على قدك.','دوس "صحّح كتابتي بالمدرّس" تشوف أخطائك بالعربي.']],
 grammar:['هنا القواعد والأفعال، مربوطة بالمحطات.',['افتح القاعدة اللي واقف فيها.','اقرا المثال واسمعه.','اعمل التمرين أو لعبة der/die/das.']],
 prac:['أفلام ومسلسلات وأغاني على قد مستواك.',['اختار النوع والمستوى.','اتفرج أو اسمع بترجمة ألماني.','اعمل الاختبار الصغير على الكلمات.']],
 chat:['المدرّس الذكي: محادثة كتابة أو صوت.',['أول مرة بس: حط مفتاح Gemini المجاني.','اختار موقف ودوس "ابدأ المحادثة".','اتكلم أو اكتب، والمدرّس يصححلك.']],
 progress:['هنا تقدمك كله: مهاراتك ومستواك.',['شوف أضعف مهارة عندك.','اعمل اختبار مستوى كل شهر.','انسخ نسخة احتياطية لو هتغير الجهاز.']],
 exam:['الاختبارات: محطات ومستوى وامتحان Goethe.',['اعمل اختبار المحطة بعد كل درس.','اختبار المستوى كل شهر.','امتحان Goethe التجريبي لما تقرّب من A1.']],
 mock:['امتحان Goethe A1 تجريبي بنفس الشكل والتوقيت.',['خلي معاك سماعة و80 دقيقة فاضيين.','جاوب كل جزء قبل ما الوقت يخلص.','في الآخر شوف أضعف جزء وذاكره.']],
 features:['كل مميزات الموقع، ومقارنة بالمنصات التانية.',['دوّر على الميزة اللي محتاجها.','دوس عليها تروحلها.','لو تهت، ارجع "النهارده".']],
 life:['ألماني الحياة اليومية والكلام مع الألمان.',['اختار الموقف.','اقرا السكريبت واسمعه.','جرّب مكالمة حقيقية لما تبقى جاهز.']]};
const NAME=Object.fromEntries((typeof GROUPS!=='undefined'?GROUPS:[]).flatMap(g=>g[2].map(s=>[s[0],g[1]+' ← '+s[1]])));
const cur=()=>{const v=document.querySelector('.view.on');return v?v.id.slice(2):'today'};

function draw(){let bar=$('#gbar');if(!bar){bar=document.createElement('div');bar.id='gbar';$('#subnav').after(bar)}
 const v=cur();if(v==='session'){bar.hidden=true;return}bar.hidden=false;
 const st=steps(),J=S.jr,ci=J.i,n=st.filter(s=>s.done).length,ix=st.findIndex(s=>!s.done),here=stepOf(v),h=HELP[v],due=dueIds().length;
 const dots=`<div class="gdots" aria-label="خطوات المحطة">${st.map((s,i)=>`<a href="#" data-gstep="${i}" title="${i+1}. ${esc(s.t)}" class="${s.done?'d':i===ix?'c':''}"></a>`).join('')}</div>`;
 let num,top,act='';
 if(ix<0){num='<span class="gnum ok">✓</span>';top=`<small>المحطة ${ci+1} خلصت بالـ 5 خطوات</small><b>عاش يا أحمد! عدّيت اختبار المحطة ${ci+1} 🎉 كده إنت بتتقدم بجد.</b>`;
  act=`<div class="gact">${ci+1<L.length?`<button id="gNextSt">ابدأ المحطة ${ci+2}: ${esc(L[ci+1].t)}</button>`:''}</div>`}
 else{num=`<span class="gnum">${ix+1}</span>`;
  const sub=`<small>المحطة ${ci+1}: ${esc(L[ci].t)} · إنت في الخطوة ${ix+1} من 5</small>`;
  if(here===ix){top=sub+`<b>يلا يا أحمد، دلوقتي: ${esc(st[ix].t)}</b>`;
   act=`<ol>${st[ix].how.map(x=>`<li>${x}</li>`).join('')}</ol><div class="gact">${ix<4?`<button class="gh" id="gDone">خلّصت الخطوة دي ✓</button>`:''}<span class="note" style="align-self:center">بعدها المرشد يوديك للخطوة ${ix+2<=5?ix+2:''} على طول.</span></div>`}
  else{const fail=ix===4&&st[4].tried!=null;
   top=sub+`<b>${here>ix?`استنى! لسه الخطوة ${ix+1} قبل دي: `:'خطوتك الجاية: '}${esc(st[ix].t)}</b>${fail?`<small style="color:var(--red)">آخر محاولة جبت ${st[4].tried}%. محتاج 70%.</small>`:''}`;
   act=`<div class="gact"><button id="gGo">${ix===4?'ابدأ الاختبار':'يلا، روح للخطوة '+(ix+1)}</button></div>`}}
 bar.innerHTML=`<div class="gb"><div class="gtop">${num}<div class="gtx">${top}</div>${dots}</div>${act}
 ${v==='today'||here===ix?tip():''}
 ${due?`<small class="note">ومعاها كل يوم: <a href="#review">مراجعة ${due} كلمة مستحقة</a> (10 دقايق).</small>`:''}
 ${h?`<details ${S.gOpen?'open':''}><summary>❓ الصفحة دي بتاعة إيه؟ وأعمل فيها إيه؟</summary><p style="margin:6px 0 0">${h[0]}</p><ol>${h[1].map(x=>`<li>${x}</li>`).join('')}</ol><button class="gh" id="gTour" style="margin-top:6px">شوف جولة الموقع من الأول</button></details>`:''}</div>`;
 const dt=bar.querySelector('details');if(dt)dt.ontoggle=()=>{S.gOpen=dt.open?1:0;save()}}
document.addEventListener('click',e=>{const id=e.target.id,st=$('#gbar')&&steps();if(!st)return;const ix=st.findIndex(s=>!s.done);
 if(id==='gGo'&&ix>=0)st[ix].go();
 if(id==='gDone'&&ix>=0){S.jr.m[ix]=1;save();toast(`عاش! ✓ خلّصت الخطوة ${ix+1}. يلا على الخطوة ${ix+2}: ${st[ix+1].t}`);setTimeout(()=>st[ix+1].go(),900)}
 if(id==='gNextSt'){const ci=S.jr.i+1;S.jr=null;S.jr={i:ci,b:Object.fromEntries(KEYS.map(k=>[k,tot(k)])),m:[0,0,0,0,0],d0:TODAY};save();steps()[0].go()}
 const d=e.target.closest('[data-gstep]');if(d){e.preventDefault();const i=+d.dataset.gstep;if(i>ix&&ix>=0)return toast(`الترتيب مهم: خلّص الخطوة ${ix+1} الأول`);st[i].go()}});

/* لما يخلّص خطوة وهو في صفحة: يقوله الجاية */
let lastN=null;setInterval(()=>{if(!$('#gbar'))return;const st=steps(),n=st.filter(s=>s.done).length;if(lastN!==null&&n>lastN){const ix=st.findIndex(s=>!s.done);
 toast(ix<0?'🎉 خلّصت المحطة كلها!':`عاش يا معلم! ✓ الخطوة الجاية (${ix+1} من 5): ${st[ix].t}`);draw();const b=$('#gbar .gb');if(b){b.classList.remove('gpulse');void b.offsetWidth;b.classList.add('gpulse')}}lastN=n},3000);

/* جولة أول مرة */
const TOUR=[
 [null,'أهلا يا أحمد 👋','أنا هبقى معاك خطوة بخطوة، زي صاحبك اللي بيذاكر معاك. تعالى أفرّجك على الموقع في 6 خطوات بسرعة عشان متتوهش. وتقدر تقفلها في أي وقت.'],
 ['#gbar .gb','المرشد','الكارت ده معاك في كل صفحة. كل محطة ليها 5 خطوات بالترتيب: (1) الحروف والأصوات ← (2) الكلمات ← (3) القواعد ← (4) أغنية أو فيلم ← (5) الاختبار. المرشد بيقولك إنت في أنهي خطوة، وزرار يوديك للي بعدها.'],
 ['nav a.nv:nth-child(1)','النهارده','كل يوم ابدأ من هنا، وكمّل من الخطوة اللي المرشد واقف عندها.'],
 ['nav a.nv:nth-child(2)','التعلّم','المحطات (الدروس) بالترتيب، والمراجعة، والقصص، والسماع، والنطق، والكتابة.'],
 ['nav a.nv:nth-child(3)','القواعد','لما تقف في قاعدة أو فعل، تلاقي شرحه بالعربي وتمارينه هنا.'],
 ['nav a.nv:nth-child(5)','تقدّمي','مستواك، ومهاراتك، والاختبارات، وامتحان Goethe التجريبي.']];
function tour(i=0){endTour();if(i>=TOUR.length){S.tourDone=1;save();toast('تمام! ابدأ بالخطوة 1 في المرشد');return}
 if(i===0&&cur()!=='today')location.hash='today';
 const[sel,t,p]=TOUR[i],el=sel&&document.querySelector(sel),w=document.createElement('div');w.id='gtour';w.innerHTML='<div class="gshade"></div><div class="gbub" role="dialog" aria-live="polite"></div>';document.body.appendChild(w);
 const b=w.querySelector('.gbub');b.innerHTML=`<h4>${t}</h4><p>${p}</p><div class="row" style="justify-content:space-between"><span class="note">${i+1} / ${TOUR.length}</span><div class="row"><button class="gh" id="gtSkip">اقفل</button><button id="gtNext">${i<TOUR.length-1?'التالي':'يلا نبدأ'}</button></div></div>`;
 if(el){el.classList.add('ghi');el.scrollIntoView({block:'nearest'});const r=el.getBoundingClientRect(),bw=Math.min(340,innerWidth*.92);let top=r.bottom+12;if(top+190>innerHeight)top=Math.max(10,r.top-200);
  b.style.top=top+'px';b.style.left=Math.max(8,Math.min(innerWidth-bw-8,r.left+r.width/2-bw/2))+'px'}
 else{b.style.top='30%';b.style.left='50%';b.style.transform='translateX(-50%)'}
 b.querySelector('#gtNext').onclick=()=>tour(i+1);b.querySelector('#gtSkip').onclick=()=>{endTour();S.tourDone=1;save()};b.querySelector('#gtNext').focus()}
function endTour(){const w=$('#gtour');if(w)w.remove();document.querySelectorAll('.ghi').forEach(x=>x.classList.remove('ghi'))}
document.addEventListener('click',e=>{if(e.target.id==='gTour')tour(0)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#gtour')){endTour();S.tourDone=1;save()}});

/* "خطة النهارده" والتذكرة الصفرا بقوا نفس الـ 5 خطوات بالترتيب */
const _rT=rToday;rToday=function(){_rT();const st=steps(),ix=st.findIndex(s=>!s.done),ci=S.jr.i;
 const pl=$('#plan');if(pl){pl.innerHTML=st.map((s,i)=>`<a class="step ${s.done?'done':''}" href="#" data-gstep="${i}" style="color:inherit;text-decoration:none"><span class="n">${s.done?'✓':i+1}</span><div><b>${esc(s.t)}</b><small>${i===ix?'👈 إنت هنا دلوقتي':s.done?'خلصت':'بعد الخطوة '+i}</small></div></a>`).join('');
  const pc=$('#planPct');if(pc)pc.textContent=st.filter(s=>s.done).length+' من 5';const h=pl.closest('.card')&&pl.closest('.card').querySelector('h2,h3');if(h&&!h.dataset.g){h.dataset.g=1;h.textContent='خطوات المحطة '+(ci+1)+' بالترتيب'}}
 const dn=$('#dashNext');if(dn&&ix>=0){dn.id='gDashNext';dn.textContent=`الخطوة ${ix+1} من 5: ${st[ix].t}`;dn.onclick=e=>{e.preventDefault();steps()[steps().findIndex(s=>!s.done)].go()}}};
function ammy(){const w=document.createTreeWalker(document.querySelector('main')||document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.nodeValue.includes('اضغط'))n.nodeValue=n.nodeValue.replace(/اضغط/g,'دوس')}}
const _g=go;go=function(v){_g(v);endTour();draw();ammy()};
go(location.hash.slice(1)||'today');lastN=steps().filter(s=>s.done).length;
if(!S.tourDone)setTimeout(()=>tour(0),700);
})();
