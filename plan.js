/* ===== plan.js: خطتك + ترحيب أول دخول + قارن بالعربي + مدرّب الغلطات + تقرير الجمعة =====
   بيتحمّل بعد theme.js. كله بيعدّل على الدوال الموجودة من غير ما يغيّر الملفات القديمة. */
(function(){
const css=document.createElement('style');css.textContent=`
.plTl{display:grid;gap:10px;margin:10px 0}
.plSt{display:grid;grid-template-columns:44px 1fr;gap:10px;align-items:start;padding:10px 12px;border:1px solid var(--line);border-radius:14px;background:#fff}
.plSt b.n{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#eef3fb;color:#2f3b57;font-size:15px}
.plSt.now{border-color:#5bbfae;box-shadow:0 0 0 3px #5bbfae33}.plSt.now b.n{background:#5bbfae;color:#fff}
.plSt.done b.n{background:#dff3ef;color:#2d7d70}
.plBar{height:8px;border-radius:6px;background:#eef1f6;overflow:hidden;margin-top:6px}.plBar i{display:block;height:100%;background:#5bbfae;border-radius:6px}
.plDay{display:grid;gap:6px;margin:8px 0;padding:0;list-style:none}
.plDay li{display:grid;grid-template-columns:62px 1fr;gap:8px;padding:8px 10px;background:var(--soft);border-radius:12px}
.plDay li span{font-weight:700;color:#2f3b57}
.cmpAr{margin-top:10px;border:1px solid #cfe7e1;background:#f3fbf9;border-radius:14px;padding:10px 12px}
.cmpAr h4{margin:0 0 6px;font-size:15px;color:#2d7d70}
.cmpAr table{width:100%}.cmpAr td{vertical-align:top}
.cmpAr .trap{margin-top:6px;padding:6px 10px;background:#fff6ea;border-radius:10px}
#welc{position:fixed;inset:0;z-index:260;background:rgba(15,22,40,.55);display:grid;place-items:center;padding:14px}
#welc .wbox{background:#fff;border-radius:20px;max-width:440px;width:100%;max-height:88vh;overflow:auto;padding:18px 18px 14px;box-shadow:0 16px 40px rgba(0,0,0,.25)}
#welc .wdots{display:flex;gap:6px;justify-content:center;margin:10px 0}#welc .wdots i{width:8px;height:8px;border-radius:50%;background:#dfe5ee}#welc .wdots i.on{background:#5bbfae;width:22px;border-radius:6px}
.planLink{display:inline-flex;align-items:center;gap:6px;margin:4px 0 8px;font-weight:700;text-decoration:none;color:#2f3b57;background:#eef3fb;border-radius:999px;padding:6px 12px}
.mxRow{display:grid;grid-template-columns:1fr auto;gap:6px;padding:6px 0;border-bottom:1px dashed var(--line)}
.wkG{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:8px 0}
.wkG div{background:var(--soft);border-radius:12px;padding:8px 10px;text-align:center}.wkG b{display:block;font-size:22px;color:#2f3b57}
`;document.head.appendChild(css);

const LV=['A1','A2','B1'],lvOf=i=>(L[i]&&L[i].lv)||'A1';
const passed=i=>!!(S.st&&S.st[i]&&S.st[i].p>=70);
const dstr=d=>d.toISOString().slice(0,10);
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return dstr(d)};
const fmtD=s=>{try{return new Date(s+'T12:00:00').toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'})}catch(e){return s}};
/* مدة كل مرحلة بالأسابيع، على 90 لـ 120 دقيقة في اليوم، 6 أيام في الأسبوع */
const STAGES=[
 {id:'zero',n:'0',t:'المرحلة صفر: الحروف والأصوات',w:1,what:'تسمع كل حرف وتكرره، وتتعلم الحروف اللي مش في العربي (ä ö ü ß).',ex:'مثال: تعرف إن <span class="ltr">ei</span> بتتنطق "آي" زي <span class="ltr">nein</span>، و <span class="ltr">ie</span> بتتنطق "إي" زي <span class="ltr">Liebe</span>.',href:'#zero'},
 {id:'A1',n:'A1',t:'A1: البداية (تعرّف نفسك وتمشي أمورك)',w:12,what:'تقدّم نفسك، تشتري، تسأل على الطريق، تملا استمارة، وتفهم جمل قصيرة.',ex:'مثال: <span class="ltr">Ich heiße Ahmed. Ich komme aus Ägypten und arbeite im Einkauf.</span>',href:'#path'},
 {id:'A2',n:'A2',t:'A2: الحياة اليومية والشغل البسيط',w:12,what:'تحكي اللي حصل امبارح، تتكلم عن شغلك، دكتور وسكن وبنك، وإيميلات قصيرة.',ex:'مثال: <span class="ltr">Gestern habe ich eine Bestellung im SAP angelegt.</span> (امبارح عملت أمر شرا على SAP)',href:'#path'},
 {id:'B1',n:'B1',t:'B1: تتكلم براحتك وتشتغل بيها',w:14,what:'تعبّر عن رأيك، تتفاوض مع مورّد، تكتب إيميل رسمي، وتفهم الأخبار البسيطة. ده المستوى المطلوب للشغل والإقامة.',ex:'مثال: <span class="ltr">Könnten Sie mir bitte ein Angebot bis Freitag schicken?</span> (ممكن تبعتلي عرض سعر قبل الجمعة؟)',href:'#path'},
 {id:'exam',n:'🎓',t:'امتحان Goethe B1 والسفر',w:4,what:'امتحانات تجريبية بالتوقيت، وبعدها تحجز الامتحان الحقيقي وتجهّز ورق الـ Chancenkarte (تأشيرة البحث عن شغل).',ex:'مثال: تعمل امتحان Goethe التجريبي في الموقع مرة كل أسبوع لحد ما تجيب 70% في كل جزء.',href:'#mock'}];
const DAY=[
 ['10 د','المراجعة الذكية: الكلمات اللي جه ميعادها (الموقع بيحسبها لوحده).'],
 ['5 د','تمرين غلطاتك: أسئلة على غلطاتك اللي فاتت بس.'],
 ['45 د','خطوة أو اتنين من المحطة بالترتيب: الحروف ← الكلمات ← القاعدة ← أغنية/فيلم ← الاختبار.'],
 ['15 د','سماع: حوار أو قصة، أو وضع الأوتوبيس وإنت في المواصلات.'],
 ['10 د','نطق أو كتابة: كرر جمل المحطة، أو اكتب 3 جمل عن يومك ويصححها المدرّس.']];
const WEEK=[['كل يوم','الخطة اللي فوق (حوالي ساعة ونص). لو يومك زحمة: المراجعة + تمرين الغلطات بس (15 دقيقة) عشان السلسلة ماتقطعش.'],
 ['الجمعة','تقرير الأسبوع الذكي: إيه اللي إنت قوي فيه، وإيه اللي محتاج شغل، وتركيزك الأسبوع الجاي.'],
 ['كل شهر','الامتحان الشهري: لازم 70% عشان تكمّل.'],
 ['كل 3 شهور','نراجع الخطة، ومن A2 وطالع: امتحان Goethe تجريبي.']];

function where(){const ci=typeof jr==='function'?jr().i:curIdx();const st=typeof steps==='function'?steps():[];const ix=st.findIndex(s=>!s.done);
 const zeroDone=tot('abc')>=5||ci>0||passed(0);
 const per=LV.map(lv=>{const ids=L.map((l,i)=>i).filter(i=>lvOf(i)===lv);return{lv,n:ids.length,d:ids.filter(passed).length,first:ids[0]}});
 return{ci,ix,st,zeroDone,per,cur:zeroDone?lvOf(ci):'zero'}}
function eta(){const start=S.start||TODAY;let acc=0;return STAGES.map(s=>{acc+=s.w;return{id:s.id,end:addDays(start,acc*7)}})}

/* ===== صفحة خطتك ===== */
function rPlan(){const v=$('#v-plan');if(!v)return;const w=where(),E=eta(),pc=w.per;
 const nDone=L.filter((l,i)=>passed(i)).length,wk=Math.max(1,Math.round((Date.parse(TODAY)-Date.parse(S.start||TODAY))/864e5/7));
 const stIdx=w.cur==='zero'?0:STAGES.findIndex(s=>s.id===w.cur);
 const stage=s=>{const i=STAGES.indexOf(s),p=pc.find(x=>x.lv===s.id),done=i<stIdx,now=i===stIdx;const e=E[i].end;
  return`<div class="plSt ${now?'now':done?'done':''}"><b class="n">${done?'✓':s.n}</b><div><b>${esc(s.t)}</b>${now?' <span class="pill">إنت هنا</span>':''}
  <div class="note">${s.what}</div><div class="note" style="margin-top:4px">${s.ex}</div>
  ${p?`<div class="plBar"><i style="width:${p.n?Math.round(p.d/p.n*100):0}%"></i></div><small class="note">${p.d} من ${p.n} محطة عدّيت اختبارها</small>`:''}
  <small class="note" style="display:block">المدة: حوالي ${s.w>=4?Math.round(s.w/4.3)+' شهور':s.w+' أسبوع'}. على خطتك هتخلّصها قبل ${fmtD(e)}.</small></div></div>`};
 const st=w.st,ix=w.ix,todo=[];
 if(dueIds().length)todo.push(`<a href="#review">راجع ${dueIds().length} كلمة مستحقة</a> (10 دقايق)`);
 const mx=mxDue();if(mx.length)todo.push(`<a href="#" data-mxgo>تمرين غلطاتك: ${mx.length} سؤال</a> (5 دقايق)`);
 if(st.length&&ix>=0)todo.push(`المحطة ${w.ci+1}: <a href="#" data-plstep="${ix}">الخطوة ${ix+1} من 5: ${esc(st[ix].t)}</a>`);
 v.innerHTML=`<div class="card"><h2 style="margin-top:0">🗺️ خطتك من الصفر لـ B1</h2>
 <p>الخطة دي معمولة على إنك بتذاكر <b>ساعة ونص لساعتين في اليوم، 6 أيام في الأسبوع</b>. على كده توصل B1 في حوالي <b>9 شهور</b>، وتبقى جاهز لامتحان Goethe والسفر بعدها بشهر.</p>
 <p class="note">بدأت يوم ${fmtD(S.start||TODAY)}. عدّيت لحد دلوقتي ${nDone} من ${L.length} محطة في ${wk} أسبوع.</p></div>
 <div class="card"><h3 style="margin-top:0">✅ النهارده تعمل إيه؟</h3>${todo.length?`<ol>${todo.map(x=>`<li>${x}</li>`).join('')}</ol>`:'<p>خلّصت كل حاجة النهارده. عاش! اسمع أغنية أو حوار وإنت مرتاح.</p>'}</div>
 <div class="card"><h3 style="margin-top:0">🚉 مراحل الرحلة</h3><div class="plTl">${STAGES.map(stage).join('')}</div></div>
 <div class="card"><h3 style="margin-top:0">⏱️ يومك شكله إيه (حوالي 85 دقيقة)</h3><ul class="plDay">${DAY.map(d=>`<li><span>${d[0]}</span><div>${d[1]}</div></li>`).join('')}</ul>
 <p class="note">مثال ليوم حقيقي: الصبح في المواصلات 15 دقيقة وضع الأوتوبيس، وبالليل المراجعة وتمرين الغلطات وبعدهم خطوة "الكلمات" في المحطة.</p></div>
 <div class="card"><h3 style="margin-top:0">🔁 كل محطة بتمشي كده (بنفس الترتيب دايمًا)</h3>
 <ol><li><b>الحروف والأصوات</b>: تسمع الأصوات اللي في المحطة.</li><li><b>الكلمات</b>: تسمع وتكرر، وبعدها تمرين الدرس.</li><li><b>القاعدة المربوطة</b>: الشرح بالعربي، وجنبه "قارن بالعربي".</li><li><b>أغنية أو فيلم</b> على قد مستواك.</li><li><b>اختبار المحطة</b>: قراءة واستماع ونطق، ومحتاج 70% عشان تعدّي.</li></ol>
 <p class="note">المرشد اللي فوق كل صفحة بيقولك إنت في أنهي خطوة، وبيوديك لها على طول.</p></div>
 <div class="card"><h3 style="margin-top:0">📅 أسبوعك وشهرك</h3><ul class="plDay">${WEEK.map(d=>`<li><span>${d[0]}</span><div>${d[1]}</div></li>`).join('')}</ul></div>
 <div class="card" id="wkPlan"></div>
 <div class="row"><button data-welc>شوف رسالة الترحيب تاني</button><a class="planLink" href="#today">ارجع للنهارده</a></div>`;
 wkDraw($('#wkPlan'))}

/* ===== ترحيب أول دخول ===== */
const WS=[
 ()=>`<h2 style="margin-top:0">أهلًا يا أحمد 👋</h2><p>ده موقعك إنت عشان تتعلم ألماني من الصفر لحد B1، وكله ببلاش.</p><p>هنمشي مع بعض <b>محطة محطة</b> زي المترو. كل محطة فيها كلمات وقاعدة وأغنية واختبار صغير.</p><p class="note">مثال: أول محطة "التحيات" بتعلمك <span class="ltr">Hallo, Guten Morgen, Tschüss</span> وإزاي تقول اسمك.</p>`,
 ()=>`<h3 style="margin-top:0">🗺️ الرحلة كلها</h3><ol>${STAGES.map(s=>`<li><b>${esc(s.t)}</b> <span class="note">(${s.w>=4?'حوالي '+Math.round(s.w/4.3)+' شهور':s.w+' أسبوع'})</span></li>`).join('')}</ol><p class="note">على ساعة ونص في اليوم، B1 في حوالي 9 شهور.</p>`,
 ()=>`<h3 style="margin-top:0">⏱️ يومك</h3><ul class="plDay">${DAY.map(d=>`<li><span>${d[0]}</span><div>${d[1]}</div></li>`).join('')}</ul><p class="note">يوم زحمة؟ 15 دقيقة مراجعة وغلطات تكفي عشان السلسلة ماتقطعش.</p>`,
 ()=>`<h3 style="margin-top:0">✅ أول حاجة النهارده</h3><p>ابدأ بـ <b>المرحلة صفر</b>: اسمع الحروف والأصوات وكررها. 10 دقايق بس.</p><p>وبعدها المرشد (الشريط اللي فوق كل صفحة) هيقولك الخطوة الجاية لوحده.</p><p class="note">والخطة كاملة موجودة دايمًا في صفحة "خطتك" تحت "النهارده".</p>`];
function welc(i=0){let o=$('#welc');if(!o){o=document.createElement('div');o.id='welc';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o)}
 const last=i===WS.length-1;
 o.innerHTML=`<div class="wbox">${WS[i]()}<div class="wdots">${WS.map((x,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div>
 <div class="row" style="justify-content:space-between">${i?`<button class="gh" id="wcBack">رجوع</button>`:`<button class="gh" id="wcSkip">بعدين</button>`}
 ${last?`<span class="row" style="gap:6px"><button class="gh" id="wcPlan">شوف خطتك كاملة</button><button id="wcGo">يلا نبدأ</button></span>`:`<button id="wcNext">التالي</button>`}</div></div>`;
 const done=()=>{o.remove();S.welcomed=1;save()};
 const b=id=>o.querySelector(id);
 if(b('#wcNext'))b('#wcNext').onclick=()=>welc(i+1);if(b('#wcBack'))b('#wcBack').onclick=()=>welc(i-1);if(b('#wcSkip'))b('#wcSkip').onclick=done;
 if(b('#wcPlan'))b('#wcPlan').onclick=()=>{done();location.hash='plan'};
 if(b('#wcGo'))b('#wcGo').onclick=()=>{done();if(S.tourDone)location.hash='zero'};
 (b('#wcNext')||b('#wcGo')).focus()}

/* ===== مدرّب الغلطات المتكررة ===== */
S.mx=S.mx||{};S.wk=S.wk||{};
const cat=q=>q.k==='say'?'النطق':q.k==='order'?'ترتيب الجملة':q.k==='type'?'الإملاء':q.k==='match'?'معاني الكلمات':q.o&&q.o[0]==='der'?'der / die / das':q.say?'السماع':'القراءة والمعاني';
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
function mxAdd(key,rec){const m=S.mx[key]||(S.mx[key]={n:0,ok:0,first:TODAY,...rec});m.n++;m.ok=0;m.last=TODAY;Object.assign(m,rec);
 const ks=Object.keys(S.mx);if(ks.length>80){ks.sort((a,b)=>(S.mx[a].last||'').localeCompare(S.mx[b].last||''));delete S.mx[ks[0]]}}
function tally(c,ok){const d=lg(TODAY);d.qa=d.qa||{};const t=d.qa[c]||(d.qa[c]=[0,0]);t[1]++;if(ok)t[0]++}
/* الغلطات اللي لسه ماتصلحتش (صح مرتين ورا بعض = اتصلحت) */
function mxDue(){return Object.entries(S.mx).filter(([k,m])=>m.ok<2).sort((a,b)=>b[1].n-a[1].n||(b[1].last||'').localeCompare(a[1].last||''))}
function mxQ(k,m){if(m.q)return{...m.q,mxk:k,re:0};return{k:'type',p:`<p>صحّح الجملة دي <small class="note">(من ${esc(m.src||'')})</small>:</p><p class="ltr" style="font-size:18px;color:var(--red)">${esc(m.wrong)}</p>${m.why?`<p class="note">تلميح: ${esc(m.why)}</p>`:''}`,a:m.right,say:'',mxk:k}}
function mxStart(){const list=mxDue().slice(0,12);if(!list.length)return toast('مفيش غلطات متسجلة. كمّل تمارينك وأي غلطة هتيجي هنا لوحدها.');
 const qs=shuf(list.map(([k,m])=>mxQ(k,m)));startSession('تمرين غلطاتك',qs,p=>{addXP(8,'review');S.mxLast=TODAY;save();const left=mxDue().length;
  return left?`فاضلك ${left} غلطة. السؤال بيتشال من القايمة لما تجاوبه صح مرتين في يومين مختلفين.`:'🎉 صلّحت كل غلطاتك!'});sess.mxDrill=1;sess.noRe=1}
if(typeof check==='function'){const _ck=check;check=function(){const s=sess;if(!s||s.checked)return _ck();const q=s.qs[s.i];let ok=null;
 try{ok=q.k==='mc'?s.sel===q.a:q.k==='type'?eqDe(($('#qIn')||{}).value||'',q.a):q.k==='order'?eqDe((q.built||[]).join(' '),q.a):q.k==='say'?(q.res||0)>=60:null}catch(e){}
 const r=_ck();
 try{if(q.k==='match')ok=q.miss===0;if(ok!==null){const c=cat(q);tally(c,ok);
  if(q.mxk&&S.mx[q.mxk]){const m=S.mx[q.mxk];if(ok){if(m.okd!==TODAY){m.ok=(m.ok||0)+1;m.okd=TODAY}}else{m.n++;m.ok=0;m.last=TODAY}}
  else if(!ok&&q.k!=='match'&&q.k!=='say'){const cp={};['k','p','o','a','say','ltr','t','sk'].forEach(x=>{if(q[x]!==undefined)cp[x]=q[x]});mxAdd(q.k+'|'+strip(q.p).slice(0,60)+'|'+q.a,{q:cp,cat:c,src:s.title})}
  save()}}catch(e){}
 return r};$('#sCheck').onclick=check}
/* غلطات المدرّس الذكي (الكتابة والمحادثة) */
if(typeof aiJSON==='function'){const _ai=aiJSON;aiJSON=async function(sys,contents,maxT){const j=await _ai(sys,contents,maxT);
 try{if(j&&Array.isArray(j.errors))j.errors.forEach(x=>{if(x.wrong&&x.right&&x.wrong!==x.right)mxAdd('w|'+x.wrong,{wrong:x.wrong,right:x.right,why:x.why_ar||'',cat:'الكتابة',src:'تصحيح الكتابة'})});
  if(j&&j.fix_de){const u=[...contents].reverse().find(c=>c.role==='user');const said=u&&u.parts[0].text.split('\n')[0];if(said&&strip(said).toLowerCase()!==strip(j.fix_de).toLowerCase())mxAdd('v|'+said,{wrong:said,right:j.fix_de,why:j.fix_ar||'',cat:'المحادثة',src:'المحادثة الصوتية'})}
  save()}catch(e){}return j}}

function mxCard(){const d=mxDue();if(!d.length)return'';const old=d.filter(([k,m])=>m.last<TODAY).length;
 const top={};d.forEach(([k,m])=>{top[m.cat||'تانية']=(top[m.cat||'تانية']||0)+1});const t=Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,3);
 return`<div class="card" id="mxCard"><div class="row" style="justify-content:space-between"><h3 style="margin:0">🎯 تمرين غلطاتك</h3><button data-mxgo>ابدأ (${Math.min(12,d.length)} سؤال)</button></div>
 <p class="note">${old?`فيه ${old} غلطة من الأيام اللي فاتت مستنياك النهارده.`:'الغلطات اللي غلطتها النهارده هترجعلك هنا.'} أكتر حاجة بتغلط فيها: ${t.map(x=>`<b>${esc(x[0])}</b> (${x[1]})`).join('، ')}.</p>
 <details><summary>شوف الغلطات</summary>${d.slice(0,8).map(([k,m])=>`<div class="mxRow"><div><span class="ltr" style="color:var(--ok);font-weight:600">${esc(m.right||m.q&&m.q.a||'')}</span>${m.wrong?` <small class="note ltr">(كتبت: ${esc(m.wrong)})</small>`:''}<br><small class="note">${esc(m.cat||'')} · غلطت فيها ${m.n} مرة</small></div><small class="note">${m.ok?'صح مرة ✓':''}</small></div>`).join('')}</details></div>`}

/* ===== تقرير الجمعة الذكي ===== */
function week(endDay){const days=[...Array(7)].map((x,i)=>addDays(endDay,-i));const L7=days.map(d=>S.log[d]).filter(Boolean);
 const act=L7.filter(d=>d.xp>0).length,min=Math.round(L7.reduce((a,d)=>a+(d.sec||0)/60+(d.man||0),0)),xp=L7.reduce((a,d)=>a+d.xp,0);
 const ex=k=>L7.reduce((a,d)=>a+((d.ex||{})[k]||0),0);const qa={};L7.forEach(d=>Object.entries(d.qa||{}).forEach(([c,v])=>{const t=qa[c]||(qa[c]=[0,0]);t[0]+=v[0];t[1]+=v[1]}));
 const words=Object.values(S.learned).filter(d=>d>=days[6]).length;return{days,act,min,xp,ex,qa,words}}
const FOCUS={'der / die / das':'احفظ كل اسم مع أداته ولونه. مثال: <span class="ltr">der Tisch</span> (أزرق)، <span class="ltr">die Lampe</span> (أحمر)، <span class="ltr">das Buch</span> (أخضر). العب لعبة der/die/das في القواعد 5 دقايق كل يوم.',
 'ترتيب الجملة':'افتكر: الفعل دايمًا في المكان التاني. مثال: <span class="ltr">Heute <b>arbeite</b> ich im Büro.</span> اقرا "ترتيب الجملة" في القواعد وشوف "قارن بالعربي".',
 'الإملاء':'اكتب كل كلمة جديدة مرتين بإيدك، وخلي بالك من ä ö ü ß والحروف الكبيرة في أول كل اسم.',
 'السماع':'15 دقيقة سماع كل يوم: حوار من القصص أو وضع الأوتوبيس، واسمع الجملة مرتين قبل ما تجاوب.',
 'القراءة والمعاني':'راجع كلمات المحطة بالصور، وبعدها اقرا القصة القصيرة اللي على قد مستواك.',
 'معاني الكلمات':'راجع الكلمات المستحقة كل يوم من غير ما تفوّت، دي أسرع طريقة الكلمة تثبت.',
 'النطق':'كرر ورا الجمل (Shadowing) 10 دقايق، وركز على الأصوات الصعبة للعرب: ü و ö و ch.',
 'الكتابة':'اكتب 3 جمل كل يوم عن يومك وخلّي المدرّس يصححها.','المحادثة':'اعمل محادثة صوتية قصيرة 5 دقايق مرتين في الأسبوع.'};
function wkDraw(el){if(!el)return;const w=week(TODAY),prev=week(addDays(TODAY,-7));
 const rows=Object.entries(w.qa).filter(([c,v])=>v[1]>=3).map(([c,v])=>({c,p:Math.round(v[0]/v[1]*100),n:v[1]})).sort((a,b)=>b.p-a.p);
 const mxc={};mxDue().forEach(([k,m])=>{if(m.last>=w.days[6])mxc[m.cat||'تانية']=(mxc[m.cat||'تانية']||0)+m.n});
 const strong=rows.filter(r=>r.p>=80).slice(0,2),weakSet=[...rows.filter(r=>r.p<70).map(r=>r.c),...Object.entries(mxc).sort((a,b)=>b[1]-a[1]).map(x=>x[0])];
 const weak=[...new Set(weakSet)].slice(0,2);const isFri=new Date(TODAY+'T12:00:00').getDay()===5;
 const trend=prev.min?Math.round((w.min-prev.min)/prev.min*100):null;
 const txt=`تقرير الأسبوع (${w.days[6]} → ${w.days[0]}): أيام مذاكرة ${w.act}/7، دقايق ${w.min}، كلمات جديدة ${w.words}، مراجعة ${w.ex('review')}، كلام ونطق ${w.ex('speak')+w.ex('say')}. قوي في: ${strong.map(r=>r.c).join('، ')||'—'}. محتاج شغل: ${weak.join('، ')||'—'}.`;
 el.innerHTML=`<div class="row" style="justify-content:space-between"><h3 style="margin:0">📊 تقرير ${isFri?'الجمعة':'الأسبوع'} الذكي</h3><small class="note">آخر 7 أيام</small></div>
 <div class="wkG"><div><b>${w.act}/7</b>أيام مذاكرة</div><div><b>${w.min}</b>دقيقة${trend!==null?` <small class="note">(${trend>=0?'+':''}${trend}%)</small>`:''}</div><div><b>${w.words}</b>كلمة جديدة</div><div><b>${w.xp}</b>نقطة</div></div>
 ${rows.length?`<table>${rows.map(r=>`<tr><td>${esc(r.c)}</td><td style="width:45%"><div class="plBar"><i style="width:${r.p}%;background:${r.p>=80?'#5bbfae':r.p>=60?'#f0b37e':'#e8a0a0'}"></i></div></td><td>${r.p}% <small class="note">(${r.n} سؤال)</small></td></tr>`).join('')}</table>`:'<p class="note">لسه مفيش تمارين كفاية الأسبوع ده عشان أحكم. اعمل تمارين المحطة والتقرير هيتملي لوحده.</p>'}
 <p>💪 <b>إنت قوي في:</b> ${strong.length?strong.map(r=>`${esc(r.c)} (${r.p}%)`).join('، '):'لسه بنجمع بيانات.'}</p>
 <p>🔧 <b>محتاج شغل:</b> ${weak.length?weak.map(esc).join('، '):'مفيش حاجة واضحة. كمّل كده!'}</p>
 <p><b>🎯 تركيزك الأسبوع الجاي:</b></p><ol>${(weak.length?weak:['معاني الكلمات']).map(c=>`<li>${FOCUS[c]||'تمرين غلطاتك كل يوم 5 دقايق.'}</li>`).join('')}<li>${w.act<6?`زوّد أيام المذاكرة من ${w.act} لـ 6، حتى لو 15 دقيقة في اليوم الزحمة.`:'حافظ على الـ 6 أيام. عاش!'}</li></ol>
 <div class="row"><button class="gh" data-wkcopy>انسخ التقرير وابعته</button>${mxDue().length?`<button data-mxgo>تمرين غلطاتك</button>`:''}</div>`;
 el.dataset.txt=txt}

/* ===== قارن بالعربي ===== */
const CMP={
 pron:[[['ich / du / er / sie / es','أنا / إنت / هو / هي / (هو لحاجة محايدة)'],['wir / ihr / sie','إحنا / إنتو / هم'],['Sie (حرف كبير)','حضرتك (رسمي)']],'العربي بيفرّق بين إنتَ وإنتِ، الألماني لأ: du للاتنين. بس الألماني بيفرّق بين du العادي و Sie الرسمي، زي "إنت" و"حضرتك" بالظبط.',['Wie heißt du? / Wie heißen Sie?','اسمك إيه؟ / اسم حضرتك إيه؟']],
 praes:[[['ich mache','أنا بعمل'],['du machst','إنت بتعمل'],['er macht','هو بيعمل']],'زي العربي بالظبط: الفعل بيتغيّر مع الضمير (أعمل، تعمل، يعمل). الفرق إن التغيير في الألماني في آخر الفعل بس، وفي العربي في أوله.',['Ich arbeite im Einkauf.','أنا بشتغل في المشتريات.']],
 stem:[[['ich spreche','أنا بتكلم'],['du sprichst / er spricht','إنت بتتكلم / هو بيتكلم']],'في العربي الحركة بتتغيّر جوه الكلمة (كَتَب / يكتُب) فإنت متعود على كده. هنا الحرف بيتغيّر مع du و er بس.',['Er spricht Arabisch.','هو بيتكلم عربي.']],
 seinhaben:[[['sein = يكون','Ich bin müde = أنا تعبان'],['haben = عنده','Ich habe Zeit = عندي وقت']],'العربي مابيقولش "أنا أكون تعبان"، بيقول "أنا تعبان" على طول. الألماني لازم يحط الفعل: <span class="ltr">Ich <b>bin</b> müde</span>. وكمان "عندي" في العربي حرف جر، لكن في الألماني فعل haben.',['Ich bin Ahmed und ich habe einen Termin.','أنا أحمد وعندي ميعاد.']],
 art:[[['der (مذكر)','زي "هو": der Tisch = الترابيزة'],['die (مؤنث)','زي "هي": die Lampe = اللمبة'],['das (محايد)','مالوش مقابل في العربي: das Buch = الكتاب']],'العربي فيه مذكر ومؤنث بس، والألماني زوّد نوع تالت "محايد". والجنس مش زي العربي: "الترابيزة" مؤنث عندنا بس في الألماني مذكر (der Tisch). عشان كده احفظ الأداة مع الكلمة دايمًا.',['der Stuhl, die Tür, das Fenster','الكرسي، الباب، الشباك']],
 plural:[[['die Frau → die Frauen','ست ← ستات'],['das Kind → die Kinder','طفل ← أطفال']],'في العربي عندنا جمع تكسير مالوش قاعدة واحدة، والألماني نفس الحكاية. والجمع في الألماني أداته دايمًا die. ومفيش مثنى، "اتنين كتب" = <span class="ltr">zwei Bücher</span>.',['Ich habe zwei Kinder.','عندي طفلين.']],
 order:[[['Ich arbeite heute.','أنا بشتغل النهارده.'],['Heute arbeite ich.','النهارده بشتغل أنا.']],'العربي مرن وتقدر تبدأ بالفعل أو بالاسم. الألماني عنده قاعدة واحدة ثابتة: <b>الفعل في المكان التاني</b>، مهما بدأت بإيه. لو بدأت بـ "النهارده" يبقى الفعل بعدها على طول وبعدين الفاعل.',['Morgen fahre ich nach Berlin.','بكرة رايح برلين.']],
 neg:[[['nicht','مش (للفعل والصفة)'],['kein','مفيش / ماعنديش (للاسم)']],'زي "مش" و"مفيش" في المصري بالظبط: <span class="ltr">Ich arbeite nicht</span> = مش بشتغل، و <span class="ltr">Ich habe kein Auto</span> = ماعنديش عربية.',['Das ist nicht teuer. Ich habe keine Zeit.','ده مش غالي. ماعنديش وقت.']],
 q:[[['wer / was / wo','مين / إيه / فين'],['wann / wie / warum','إمتى / إزاي / ليه']],'في المصري أداة السؤال بتيجي في الآخر ("إنت رايح فين؟"). في الألماني لازم في الأول وبعدها الفعل: <span class="ltr">Wohin gehst du?</span>',['Wo wohnst du?','ساكن فين؟']],
 modal:[[['Ich kann Deutsch sprechen.','أنا أقدر أتكلم ألماني.'],['Ich muss arbeiten.','لازم أشتغل.']],'في العربي الفعلين جنب بعض (أقدر أتكلم). في الألماني الفعل التاني بيروح <b>آخر الجملة</b>: <span class="ltr">Ich kann morgen nicht <b>kommen</b>.</span>',['Ich möchte einen Kaffee bestellen.','عاوز أطلب قهوة.']],
 sep:[[['anrufen','يتصل'],['Ich rufe dich an.','هتصل بيك.']],'مالوش مقابل في العربي. تخيل إن "اتصل" بيتقسم نصين والنص الأولاني بيروح آخر الجملة. ركّز في آخر الجملة عشان تفهم المعنى.',['Der Zug fährt um 8 Uhr ab.','القطر بيتحرك الساعة 8.']],
 imp:[[['Komm!','تعالى!'],['Kommen Sie bitte!','اتفضل تعالى (رسمي)']],'زي الأمر في العربي، بيبدأ بالفعل على طول. بس الرسمي في الألماني بيحط Sie بعد الفعل.',['Schicken Sie mir bitte die Rechnung.','ابعتلي الفاتورة لو سمحت.']],
 poss:[[['mein Buch','كتابي'],['dein Auto','عربيتك'],['unser Büro','مكتبنا']],'في العربي الملكية حرف في آخر الكلمة (كتابـي). في الألماني كلمة منفصلة قبل الاسم.',['Das ist mein Kollege.','ده زميلي.']],
 akk:[[['der → den','Ich sehe den Mann = بشوف الراجل'],['die / das','مابيتغيروش']],'في الفصحى المفعول به بياخد فتحة (رأيتُ الرجلَ). الألماني نفس الفكرة بس التغيير في الأداة: der بتبقى den. والحلو إن المذكر بس اللي بيتغيّر.',['Ich brauche einen Laptop.','محتاج لابتوب.']],
 dat:[[['mit dem Bus','بالأوتوبيس'],['dem Kollegen','للزميل']],'زي المجرور في الفصحى (بالأوتوبيسِ). بييجي بعد حروف جر معينة (mit, bei, von, zu, nach, aus) ومع "لـ" المفعول التاني.',['Ich gebe dem Lieferanten die Bestellung.','بدي المورّد الطلب.']],
 perf:[[['Ich habe gearbeitet.','اشتغلت.'],['Ich bin gefahren.','سافرت / ركبت.']],'العربي الماضي كلمة واحدة (اشتغلت). الألماني بيستخدم فعل مساعد + التصريف التالت في آخر الجملة. أفعال الحركة مع sein.',['Gestern habe ich drei Angebote verglichen.','امبارح قارنت 3 عروض أسعار.']],
 conn:[[['weil','عشان'],['dass','إن']],'في العربي بعد "عشان" الجملة بتمشي عادي. في الألماني بعد weil و dass <b>الفعل بيروح آخر الجملة</b>.',['Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.','بتعلم ألماني عشان عاوز أشتغل في ألمانيا.']],
 komp:[[['groß → größer → am größten','كبير ← أكبر ← الأكبر'],['als','من (في المقارنة)']],'زي "أكبر من" بالظبط: <span class="ltr">größer als</span>. الفرق إن الألماني بيزود -er في آخر الصفة بدل وزن "أفعل".',['Dieses Angebot ist billiger als das andere.','العرض ده أرخص من التاني.']],
 refl:[[['sich freuen','يفرح'],['Ich freue mich.','أنا مبسوط.']],'زي "اتـ" في المصري (اتبسط، اتأخر): الفعل بيرجع على نفس الشخص. الألماني بيحط mich / dich / sich.',['Ich bewerbe mich bei Siemens.','بقدّم على شغل في سيمنز.']],
 k2:[[['Ich hätte gern …','كنت عاوز … (بأدب)'],['Könnten Sie …?','ممكن حضرتك …؟']],'زي "لو سمحت" و"ياريت" في العربي: بيخلي الكلام مؤدب أكتر. مهم جدًا في الشغل والإيميلات.',['Könnten Sie mir bitte helfen?','ممكن تساعدني لو سمحت؟']],
 pass:[[['Die Ware wird geliefert.','البضاعة بتتسلم.'],['wurde','اتعمل (في الماضي)']],'زي المبني للمجهول في العربي (اتسلمت، اتبعت). الألماني بيستخدم werden + التصريف التالت في الآخر.',['Die Bestellung wurde gestern verschickt.','الطلب اتبعت امبارح.']],
 rel:[[['der Mann, der …','الراجل اللي …'],['die Firma, die …','الشركة اللي …']],'"اللي" في المصري كلمة واحدة، في الألماني بتاخد نفس أداة الاسم، والفعل بيروح آخر الجملة.',['Das ist der Lieferant, der immer pünktlich liefert.','ده المورّد اللي دايمًا بيسلّم في ميعاده.']]};
const cmpBox=id=>{const c=CMP[id];if(!c)return'';return`<div class="cmpAr"><h4>🔄 قارن بالعربي</h4><table>${c[0].map(r=>`<tr><td class="ltr" style="font-weight:600">${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>
 <div class="trap">💡 ${c[1]}</div><div class="row" style="margin-top:6px">${sayBtn(c[2][0])}<span class="ltr" style="font-weight:600">${esc(c[2][0])}</span><small class="note">${esc(c[2][1])}</small></div></div>`};
if(typeof rGram==='function'){const _rg=rGram;rGram=function(){_rg();Object.keys(CMP).forEach(id=>{const d=$('#gr-'+id);if(d&&!d.querySelector('.cmpAr')){const body=d.querySelector('div');if(body)body.insertAdjacentHTML('beforeend',cmpBox(id))}})}}

/* ===== ربط الصفحات ===== */
mkView('plan','');TABS.push(['plan','خطتك']);
const home=GROUPS.find(g=>g[0]==='home');if(home&&!home[2].some(s=>s[0]==='plan'))home[2].push(['plan','خطتك']);
if(typeof HELP==='object'&&HELP)HELP.plan=['الخريطة الكاملة لرحلتك: المراحل، يومك، وتعمل إيه النهارده.',['شوف إنت في أنهي مرحلة.','اعمل اللي في "النهارده تعمل إيه".','ارجع هنا كل ما تحب تتأكد إنك ماشي صح.']];
function todayExtras(){const V=$('#v-today');if(!V||!V.classList.contains('on'))return;const hs=V.querySelectorAll('.secH');
 if(hs[0]&&!V.querySelector('.planLink'))hs[0].insertAdjacentHTML('afterend','<a class="planLink" href="#plan">🗺️ شوف خطتك كاملة: المراحل ويومك شكله إيه</a>');
 const old=$('#mxCard');if(old)old.remove();const mc=mxCard();if(mc&&hs[1])hs[1].insertAdjacentHTML('afterend',mc);
 const ow=$('#wkToday');if(ow)ow.remove();if(new Date(TODAY+'T12:00:00').getDay()===5&&hs[2]){hs[2].insertAdjacentHTML('afterend','<div class="card" id="wkToday"></div>');wkDraw($('#wkToday'))}}
function progExtras(){const V=$('#v-progress');if(!V||!V.classList.contains('on'))return;let c=$('#wkProg');if(!c){c=document.createElement('div');c.className='card';c.id='wkProg';const f=V.querySelector('.card');if(f)f.insertAdjacentElement('afterend',c);else V.prepend(c)}wkDraw(c)}
const _goP=go;go=function(v){_goP(v);const h=location.hash.slice(1)||v;
 if(h==='plan'||v==='plan'){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-plan'));rPlan();scrollTo(0,0);
  if(typeof draw==='function')try{draw()}catch(e){}}
 setTimeout(()=>{todayExtras();progExtras()},0)};
document.addEventListener('click',e=>{const t=e.target.closest('[data-mxgo],[data-welc],[data-wkcopy],[data-plstep]');if(!t)return;e.preventDefault();
 if(t.hasAttribute('data-mxgo'))return mxStart();
 if(t.hasAttribute('data-welc'))return welc(0);
 if(t.hasAttribute('data-plstep')){const st=steps();const i=+t.dataset.plstep;return st[i]&&st[i].go()}
 if(t.hasAttribute('data-wkcopy')){const x=t.closest('.card').dataset.txt||'';(navigator.clipboard?navigator.clipboard.writeText(x):Promise.reject()).then(()=>toast('اتنسخ! ابعته في المحادثة مع Claude')).catch(()=>{if(!t.nextElementSibling||t.nextElementSibling.tagName!=='TEXTAREA')t.insertAdjacentHTML('afterend',`<textarea readonly style="width:100%;margin-top:6px" rows="4">${esc(x)}</textarea>`)})}});
window.rPlan=rPlan;window.mxStart=mxStart;window.wkDraw=wkDraw;
if((location.hash.slice(1)||'')==='plan')go('plan');else setTimeout(()=>{todayExtras();progExtras()},50);
if(!S.welcomed)setTimeout(()=>welc(0),S.tourDone?300:400);
})();
