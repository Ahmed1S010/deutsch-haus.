/* ===== plus.js: 6 مميزات جديدة (مزامنة، تذكير وسلسلة، محادثة صوتية، تصحيح كتابة، حوارات صوتية، امتحان Goethe تجريبي) ===== */
/* --- إعدادات المزامنة: Supabase (المفتاح ده publishable، معمول عشان يتحط في المواقع) --- */
const SB_URL='',SB_KEY='';
const SYK='de-hub-sync';
const mkView=(id,html)=>{if($('#v-'+id))return;const s=document.createElement('section');s.className='view';s.id='v-'+id;s.innerHTML=html;document.querySelector('main').appendChild(s)};
const card=(id,where,pos='afterbegin')=>{let c=$('#'+id);if(!c){c=document.createElement('div');c.className='card';c.id=id;const w=typeof where==='string'?$(where):where;if(w)w.insertAdjacentElement(pos,c)}return c};

/* ================= 1) المزامنة بين الأجهزة ================= */
const sy=()=>{try{return JSON.parse(localStorage.getItem(SYK)||'null')}catch(e){return null}};
const syOn=()=>!!(SB_URL&&SB_KEY&&sy());
async function sbRpc(fn,body){const r=await fetch(SB_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+SB_KEY},body:JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));if(!r.ok){const m=(j.message||'')+'';throw new Error(/wrong_password/.test(m)?'كلمة السر غلط':/bad_username/.test(m)?'اسم المستخدم لازم 3 حروف إنجليزي أو أرقام على الأقل، من غير مسافات':/short_password/.test(m)?'كلمة السر لازم 6 حروف على الأقل':'مقدرتش أوصل للسيرفر ('+r.status+')')}return j}
const stateStr=()=>{const{_ts,...x}=S;return JSON.stringify(x)};
let syLast=stateStr(),syBusy=false,syMsg='';
async function syPush(){const a=sy();if(!syOn()||syBusy)return;syBusy=true;try{S._ts=S._ts||Date.now();save();await sbRpc('dh_save',{p_user:a.u,p_pass:a.p,p_data:S});syMsg='آخر حفظ أونلاين: '+new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}catch(e){syMsg='المزامنة وقفت: '+e.message}syBusy=false;syDraw()}
async function syPull(render=true){const a=sy();if(!syOn())return;try{const j=await sbRpc('dh_load',{p_user:a.u,p_pass:a.p});
  if(j.exists&&j.data&&(j.data._ts||0)>(S._ts||0)){S={...S,...j.data};save();syLast=stateStr();head();if(render)go(location.hash.slice(1)||'today');toast('اتجاب تقدمك من حسابك')}
  else if(!j.exists||(S._ts||0)>(j.data?._ts||0))await syPush();syMsg=syMsg||'متزامن ✓'}catch(e){syMsg='المزامنة وقفت: '+e.message}syDraw()}
setInterval(()=>{const s=stateStr();if(s!==syLast){syLast=s;S._ts=Date.now();save();if(syOn()){clearTimeout(syPush.t);syPush.t=setTimeout(syPush,8000)}}},5000);
addEventListener('visibilitychange',()=>{if(!syOn())return;if(document.visibilityState==='hidden')syPush();else syPull()});
function syDraw(){const c=$('#syncCard');if(!c)return;const a=sy();
 if(!SB_URL||!SB_KEY){c.innerHTML='<h3>حسابك أونلاين (مزامنة بين الأجهزة)</h3><p class="note">قريّب جدًا: السيرفر بيتجهز. لحد ما يشتغل، انقل تقدمك بين الأجهزة بـ "انسخ النسخة" تحت في الإعدادات.</p>';return}
 c.innerHTML=a?`<div class="row" style="justify-content:space-between"><h3 style="margin:0">حسابك أونلاين</h3><span class="pill" style="background:var(--okbg);color:var(--ok)">${esc(a.u)}</span></div><p class="note">تقدمك بيتحفظ لوحده كل ما تذاكر. افتح الموقع من أي جهاز وادخل بنفس الاسم وكلمة السر.</p><p class="note" id="syMsg">${esc(syMsg||'…')}</p><div class="row"><button class="gh" id="syNow">زامن دلوقتي</button><button class="gh" id="syOut">خروج من الجهاز ده</button></div>`
 :`<h3>حسابك أونلاين (مزامنة بين الأجهزة)</h3><p class="note">اعمل اسم مستخدم وكلمة سر، وتقدمك هيتحفظ أونلاين ويظهر على الموبايل واللابتوب. أول مرة بتكتبهم، الحساب بيتعمل لوحده.</p><div class="row"><input id="syU" dir="ltr" placeholder="ahmed.de" autocomplete="username" style="flex:1 1 160px"><input id="syP" type="password" dir="ltr" placeholder="كلمة السر (6 حروف+)" autocomplete="current-password" style="flex:1 1 160px"><button id="syIn">دخول / حساب جديد</button></div><p class="note" id="syMsg">${esc(syMsg)}</p>`}
document.addEventListener('click',async e=>{const id=e.target.id;
 if(id==='syIn'){const u=$('#syU').value.trim().toLowerCase(),p=$('#syP').value;if(!u||!p)return toast('اكتب الاسم وكلمة السر');e.target.disabled=true;$('#syMsg').textContent='بدخّلك…';
  try{const j=await sbRpc('dh_load',{p_user:u,p_pass:p});if(j.exists&&j.data){const rem=j.data._ts||0,loc=S._ts||0;S=rem>=loc?{...S,...j.data}:S;save();syLast=stateStr()}
   if(!j.exists){await sbRpc('dh_save',{p_user:u,p_pass:p,p_data:S});toast('اتعمل حسابك: '+u)}else toast('أهلا! دخلت حسابك');
   localStorage.setItem(SYK,JSON.stringify({u,p}));syMsg='متزامن ✓';head();go(location.hash.slice(1)||'progress')}catch(er){$('#syMsg').textContent=er.message;e.target.disabled=false}}
 if(id==='syNow'){syMsg='بزامن…';syDraw();await syPull()}
 if(id==='syOut'){localStorage.removeItem(SYK);syMsg='';syDraw();toast('خرجت. تقدمك لسه على الجهاز ده وفي حسابك')}});

/* ================= 2) التذكير اليومي + عدّاد السلسلة ================= */
const bestStreak=()=>{const days=Object.keys(S.log).filter(k=>on(k)).sort();let b=0,c=0,prev=null;days.forEach(d=>{c=prev&&addD(prev,1)===d?c+1:1;b=Math.max(b,c);prev=d});return Math.max(b,streak())};
async function remState(){try{const st={last:on(TODAY)?TODAY:'',t:S.remT||'20:00',on:!!S.remOn};const c=await caches.open('dh-state');await c.put('./__state',new Response(JSON.stringify(st),{headers:{'Content-Type':'application/json'}}))}catch(e){}}
async function remEnable(){if(!('Notification'in window))return toast('المتصفح ده مش بيدعم الإشعارات. استخدم "ضيفه للتقويم"');
 const p=await Notification.requestPermission();if(p!=='granted')return toast('الإشعارات مقفولة من المتصفح. افتحها من إعدادات الموقع');
 S.remOn=1;save();await remState();
 try{const reg=await navigator.serviceWorker.ready;if('periodicSync'in reg){await reg.periodicSync.register('dh-remind',{minInterval:6*3600*1000}).catch(()=>{})}
  reg.showNotification('دويتش هاوس',{body:'تمام! هفكّرك كل يوم الساعة '+(S.remT||'20:00')+' لو لسه ما ذاكرتش.',icon:'icon.svg',tag:'dh-test'})}catch(e){new Notification('دويتش هاوس',{body:'الإشعارات اشتغلت.'})}
 strDraw()}
/* وانت فاتح الموقع: لو عدّى معاد التذكير ولسه ما ذاكرتش، يطلع إشعار مرة واحدة في اليوم */
setInterval(async()=>{if(!S.remOn||on(TODAY)||S.remSent===TODAY)return;const[h,m]=(S.remT||'20:00').split(':').map(Number),n=new Date();if(n.getHours()*60+n.getMinutes()<h*60+m)return;
 S.remSent=TODAY;save();try{(await navigator.serviceWorker.ready).showNotification('يلا يا أحمد! 🔥',{body:`سلسلتك ${streak()} يوم. 10 دقايق بس عشان متقطعهاش.`,icon:'icon.svg',tag:'dh-remind'})}catch(e){}},60000);
function strDraw(){const c=$('#streakCard');if(!c)return;const s=streak(),b=bestStreak(),d=lg(TODAY);
 const days=[];for(let i=13;i>=0;i--){const k=addD(TODAY,-i);days.push(`<i title="${k}" style="display:grid;place-items:center;height:30px;border-radius:8px;font-style:normal;font-size:12px;${(S.frozen||{})[k]?'background:#dbeafe':on(k)?'background:#ffb020;color:#fff':'background:var(--soft);color:var(--mut)'}${k===TODAY?';outline:2px solid var(--ink)':''}">${(S.frozen||{})[k]?'❄':+k.slice(8)}</i>`)}
 c.innerHTML=`<div class="row" style="justify-content:space-between"><h3 style="margin:0">🔥 سلسلتك: ${s} يوم</h3><span class="note">أحسن سلسلة: ${b} يوم · تجميد معاك: ${S.fz||0}</span></div>
 <p class="note" style="margin:6px 0">${on(TODAY)?'ذاكرت النهارده ✓ السلسلة محفوظة.':`لسه ما ذاكرتش النهارده. ${Math.max(0,S.goal-d.xp)} نقطة وتوصل لهدفك.`}</p>
 <div style="display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:4px;direction:ltr">${days.join('')}</div>
 <div class="row" style="margin-top:10px"><label class="note">تذكير يومي الساعة</label><input type="time" id="remT2" value="${S.remT||'20:00'}" style="width:auto"><button id="remOn" class="${S.remOn?'gh':''}">${S.remOn?'الإشعار شغال ✓':'شغّل الإشعار'}</button><button class="gh" id="remCal">ضيفه للتقويم</button></div>
 <p class="note" style="margin-top:6px">الإشعار بيوصلك أضمن لو ضفت الموقع للشاشة الرئيسية (Add to Home screen). التقويم بيفكّرك حتى لو الموقع مقفول.</p>`}
document.addEventListener('change',e=>{if(e.target.id==='remT2'){S.remT=e.target.value;S.remSent='';save();remState();const r=$('#remT');if(r)r.value=S.remT}});
document.addEventListener('click',e=>{if(e.target.id==='remOn')remEnable();if(e.target.id==='remCal'){const r=$('#remT');if(r)r.value=S.remT||'20:00';$('#remGo').click()}});

/* ================= Gemini JSON helper ================= */
async function aiJSON(sys,contents,maxT=700){const k=getKey();if(!k)throw new Error('nokey');
 const m=($('#aiModel')&&$('#aiModel').value.trim())||'gemini-flash-latest';
 const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(m)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':k},body:JSON.stringify({systemInstruction:{parts:[{text:sys}]},contents,generationConfig:{temperature:0.6,maxOutputTokens:maxT,responseMimeType:'application/json'}})});
 const j=await r.json();if(!r.ok)throw new Error(r.status===429?'وصلت للحد المجاني، استنى دقيقة.':'المفتاح أو الموديل مش مظبوط ('+r.status+')');
 const t=((j.candidates||[])[0]?.content?.parts||[]).map(p=>p.text||'').join('');try{return JSON.parse(t.replace(/^```json|```$/g,''))}catch(e){throw new Error('الرد جه مش مظبوط، جرّب تاني')}}
const noKeyMsg='<p class="note">المدرّس الذكي محتاج مفتاح Gemini مجاني مرة واحدة: افتح <a href="#chat">المحادثة والمدرّس</a> ← "تشغيل المدرّس" (دقيقتين).</p>';

/* ================= 3) محادثة صوتية مع المدرّس ================= */
function listen2(btn){return new Promise(res=>{if(!SR||!micOk)return res(null);const r=new SR();r.lang='de-DE';r.interimResults=false;r.maxAlternatives=3;let out={t:'',alts:[],conf:0};
 const lbl=btn?btn.textContent:'';if(btn){btn.textContent='بسمعك… اتكلم ألماني';btn.disabled=true}
 r.onresult=e=>{const a=[...e.results[0]];out={t:a[0].transcript,alts:a.slice(1).map(x=>x.transcript),conf:Math.round((a[0].confidence||0)*100)}};
 r.onerror=e=>{if(/not-allowed|service|audio/.test(e.error))micOk=false};r.onend=()=>{if(btn){btn.textContent=lbl;btn.disabled=false}res(micOk?out:null)};try{r.start()}catch(e){micOk=false;res(null)}})}
const VC_SC=[['free','دردشة حرة عن يومك'],['intro','تعارف: عرّف نفسك'],['shop','في السوبر ماركت'],['flat','بتأجر شقة'],['work','شغلي: مشتريات وSAP'],['doc','عند الدكتور']];
let vc={on:false,h:[],sc:'free'};
const vcSys=()=>{const lv=($('#aiLv')||{}).value||(L[curIdx()]||{}).lv||'A1';const sc=VC_SC.find(x=>x[0]===vc.sc)[1];
 return `إنت مدرّس ألماني ودود في محادثة صوتية مع أحمد (مصري، مستواه ${lv}، شغال في المشتريات وSAP MM). الموقف: ${sc}. إنت بتلعب الطرف التاني بالألماني.
كلام أحمد جاي من تحويل الصوت لنص، ومعاه نسبة ثقة واحتمالات تانية. لو فيه كلمة غريبة أو مش منطقية أو الثقة أقل من 75% غالبًا اتنطقت غلط.
رد بـ JSON بس بالشكل ده:
{"reply_de":"ردك بالألماني: جملة أو اتنين قصيرين على قد ${lv} وينتهوا بسؤال","reply_ar":"ترجمة ردك بالمصري","fix_de":"الجملة اللي أحمد كان يقصدها مكتوبة صح، أو فاضي لو كلامه مظبوط","fix_ar":"شرح الغلط في سطر بالمصري، أو فاضي","pron_ar":"لو فيه كلمة اتنطقت غلط: الكلمة الصح ونطقها بحروف عربي ونصيحة قصيرة، أو فاضي","score":رقم من 10 لجملته}`};
function vcDraw(){const c=$('#vcCard');if(!c)return;
 c.innerHTML=`<div class="row" style="justify-content:space-between"><h3 style="margin:0">🎙 محادثة صوتية مع المدرّس</h3><span class="pill">${micOk?'الميكروفون جاهز':'اكتب بدل الصوت'}</span></div>
 <p class="note">اتكلم ألماني بصوتك، والمدرّس يرد عليك بالصوت، ويصحح الجملة والنطق بعد كل دور. الأحسن تفتحها من Chrome.</p>
 <div class="row"><select id="vcSc" style="width:auto;flex:1">${VC_SC.map(s=>`<option value="${s[0]}" ${s[0]===vc.sc?'selected':''}>${s[1]}</option>`).join('')}</select><button id="vcGo" class="${vc.on?'gh':''}">${vc.on?'وقّف المحادثة':'ابدأ المحادثة'}</button></div>
 <div class="msgs" id="vcBox" style="max-height:380px;margin-top:8px">${vc.h.length?'':'<p class="note">دوس "ابدأ المحادثة"، المدرّس هيبدأ بسؤال، وبعدين دوس "اتكلم".</p>'}</div>
 <div class="row" style="margin-top:8px"><button class="red" id="vcMic" ${vc.on?'':'disabled'}>🎤 اتكلم</button><input id="vcIn" dir="ltr" placeholder="أو اكتب جملتك" style="flex:1"><button class="gh" id="vcSend" ${vc.on?'':'disabled'}>ابعت</button></div>`;
 vc.h.forEach(vcBubble)}
function vcBubble(m){const b=$('#vcBox');if(!b)return;if(b.querySelector('p.note:only-child'))b.innerHTML='';const d=document.createElement('div');
 if(m.r==='user'){d.className='msg me';d.innerHTML=`<div class="de" style="font-size:16px;color:#fff">${esc(m.t)}</div>${m.conf?`<small>الميكروفون فهمك بنسبة ${m.conf}%</small>`:''}`}
 else{const j=m.j||{};d.className='msg';d.innerHTML=`${j.fix_de?`<div style="background:var(--badbg);border-radius:10px;padding:6px 10px;margin-bottom:6px">✏️ <b class="ltr">${esc(j.fix_de)}</b><br><small>${esc(j.fix_ar||'')}</small></div>`:j.score?`<div style="color:var(--ok);font-weight:600">✓ جملتك مظبوطة (${j.score}/10)</div>`:''}${j.pron_ar?`<div style="background:#fff6d6;border-radius:10px;padding:6px 10px;margin-bottom:6px">🗣 ${esc(j.pron_ar)}</div>`:''}<div class="row"><span class="de" style="font-size:16px;flex:1">${esc(j.reply_de||'')}</span>${sayBtn(j.reply_de||'')}</div><small>${esc(j.reply_ar||'')}</small>`}
 b.appendChild(d);b.scrollTop=1e6}
async function vcTurn(text,conf,alts){if(text){const m={r:'user',t:text,conf};vc.h.push(m);vcBubble(m)}
 const w=document.createElement('p');w.className='note';w.textContent='المدرّس بيفكّر…';$('#vcBox').appendChild(w);
 const contents=vc.h.slice(-16).map(m=>({role:m.r==='user'?'user':'model',parts:[{text:m.r==='user'?`${m.t}\n(السيستم سمع: "${m.t}"${m.conf?`، ثقة ${m.conf}%`:''}${m.alts&&m.alts.length?`، احتمالات تانية: ${m.alts.join(' / ')}`:''})`:JSON.stringify(m.j)}]}));
 if(!contents.length)contents.push({role:'user',parts:[{text:'ابدأ المحادثة بسؤال بسيط.'}]});
 if(text&&alts)vc.h[vc.h.length-1].alts=alts;
 try{const j=await aiJSON(vcSys(),contents);w.remove();const m={r:'model',j};vc.h.push(m);vcBubble(m);addXP(3,'speak');if(j.reply_de)await speak(j.reply_de);
  if(vc.on&&micOk&&$('#vcMic')&&S.vcAuto!==0)$('#vcMic').focus()}
 catch(e){w.textContent=e.message==='nokey'?'':'⚠ '+e.message;if(e.message==='nokey'){w.outerHTML=noKeyMsg;vc.on=false}}}
document.addEventListener('change',e=>{if(e.target.id==='vcSc'){vc.sc=e.target.value;vc.h=[];vc.on=false;vcDraw()}});
document.addEventListener('click',async e=>{const id=e.target.id;
 if(id==='vcGo'){if(vc.on){vc.on=false;speechSynthesis&&speechSynthesis.cancel();vcDraw();return}if(!getKey()){$('#vcBox').innerHTML=noKeyMsg;return}vc.on=true;vc.h=[];vcDraw();vcTurn('')}
 if(id==='vcMic'){const g=await listen2(e.target);if(g===null){toast('الميكروفون مش متاح هنا، اكتب جملتك');return}if(!g.t)return toast('مسمعتش حاجة، قرّب وجرّب تاني');vcTurn(g.t,g.conf,g.alts)}
 if(id==='vcSend'){const t=$('#vcIn').value.trim();if(t){$('#vcIn').value='';vcTurn(t,0)}}});
document.addEventListener('keydown',e=>{if(e.target.id==='vcIn'&&e.key==='Enter'&&vc.on){e.preventDefault();$('#vcSend').click()}});

/* ================= 4) الكتابة مع تصحيح المدرّس ================= */
function wrDraw(){const c=$('#wrCard');if(!c)return;c.innerHTML=`<div class="row" style="justify-content:space-between"><h3 style="margin:0">✏️ تصحيح المدرّس الذكي</h3><button id="wrGo">صحّح كتابتي بالمدرّس</button></div><p class="note">بيصحح نصك كله، ويشرح كل غلطة بالعربي، ويديك درجة ونسخة أحسن. التصحيح بيتحفظ في كتاباتك.</p><div id="wrOut"></div>`}
async function wrCheck(){const t=$('#wText').value.trim(),w=WT[wi],o=$('#wrOut');if(t.length<10)return toast('اكتب الأول');if(!getKey()){o.innerHTML=noKeyMsg;return}o.innerHTML='<p class="note">المدرّس بيقرا نصك…</p>';
 const sys=`إنت مصحح كتابة ألماني لمتعلم مصري مستواه ${w.lv}. المهمة كانت: "${w.task}". رد بـ JSON بس:
{"corrected":"النص كله مصحح","errors":[{"wrong":"الجزء الغلط زي ما اتكتب","right":"الصح","why_ar":"السبب بالمصري في سطر"}],"task_ar":"هل غطّى كل نقط المهمة؟ سطر بالمصري","score":رقم من 10,"better":"نسخة أحلى شوية بنفس المستوى","tip_ar":"نصيحة واحدة للمرة الجاية"}`;
 try{const j=await aiJSON(sys,[{role:'user',parts:[{text:t}]}],1400);let hl=esc(t);(j.errors||[]).forEach(x=>{if(x.wrong){const ew=esc(x.wrong);hl=hl.split(ew).join(`<mark style="background:var(--badbg);border-radius:4px">${ew}</mark>`)}});
  o.innerHTML=`<div class="row" style="margin:6px 0"><span class="big" style="font-size:34px">${j.score??'?'}/10</span><span class="note" style="flex:1">${esc(j.task_ar||'')}</span></div>
  <p class="ltr" style="white-space:pre-wrap;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px">${hl}</p>
  ${(j.errors||[]).length?`<table>${j.errors.map(x=>`<tr><td class="ltr" style="color:var(--red)">${esc(x.wrong)}</td><td class="ltr" style="color:var(--ok);font-weight:600">${esc(x.right)}</td><td>${esc(x.why_ar)}</td></tr>`).join('')}</table>`:'<p style="color:var(--ok);font-weight:600">مفيش أخطاء. ممتاز!</p>'}
  <details open><summary>النص المصحح</summary><p class="ltr" style="white-space:pre-wrap">${esc(j.corrected||'')}</p>${sayBtn(j.corrected||'')}</details>
  <details><summary>نسخة أحلى</summary><p class="ltr" style="white-space:pre-wrap">${esc(j.better||'')}</p>${sayBtn(j.better||'')}</details>
  <p class="note">💡 ${esc(j.tip_ar||'')}</p>`;
  S.writes.push({d:TODAY,k:wi,t,n:(t.match(/[A-Za-zÄÖÜäöüß]+/g)||[]).length,ai:j.score});addXP(12,'write');save()}
 catch(e){o.innerHTML=`<p class="note">⚠ ${esc(e.message)}</p>`}}
document.addEventListener('click',e=>{if(e.target.id==='wrGo')wrCheck()});

/* ================= 5) قصص وحوارات صوتية بالمستوى ================= */
const DLG=[
 {lv:'A1',t:'في السوبر ماركت',who:['الكاشيرة','أحمد'],l:[
  [0,'Guten Tag! Haben Sie eine Payback-Karte?','أهلا! معاك كارت Payback؟'],[1,'Nein, leider nicht.','لا، للأسف.'],[0,'Das macht zwölf Euro fünfzig.','الحساب 12 يورو و50.'],[1,'Kann ich mit Karte bezahlen?','ينفع أدفع بالكارت؟'],[0,'Ja, natürlich. Brauchen Sie eine Tüte?','أيوه طبعًا. محتاج كيس؟'],[1,'Ja, bitte. Eine Tüte.','أيوه لو سمحتي، كيس واحد.'],[0,'Die Tüte kostet zwanzig Cent. Danke und schönen Tag!','الكيس بـ 20 سنت. شكرًا ويومك حلو!'],[1,'Danke, Ihnen auch!','شكرًا، وانتي كمان!']],
  q:[['أحمد هيدفع إزاي؟',['بالكارت','كاش','مش هيدفع'],0],['الحساب كام؟',['12,50 يورو','20 يورو','2,50 يورو'],0],['الكيس بكام؟',['20 سنت','50 سنت','ببلاش'],0]]},
 {lv:'A1',t:'أول يوم في الكورس',who:['المدرّسة','أحمد'],l:[
  [0,'Hallo! Wie heißen Sie?','أهلا! اسمك إيه؟'],[1,'Ich heiße Ahmed. Und Sie?','اسمي أحمد. وحضرتك؟'],[0,'Ich bin Frau Becker, Ihre Lehrerin. Woher kommen Sie?','أنا فراو بيكر، المدرّسة بتاعتك. حضرتك منين؟'],[1,'Ich komme aus Ägypten, aus Kairo.','أنا من مصر، من القاهرة.'],[0,'Schön! Was sind Sie von Beruf?','حلو! شغلتك إيه؟'],[1,'Ich arbeite im Einkauf.','أنا شغال في المشتريات.'],[0,'Sehr gut. Herzlich willkommen im Kurs!','كويس جدًا. أهلا بيك في الكورس!']],
  q:[['اسم المدرّسة إيه؟',['فراو بيكر','فراو كلاين','فراو ليندا'],0],['أحمد منين؟',['القاهرة','برلين','إسكندرية'],0],['أحمد شغال فين؟',['المشتريات','البنك','المستشفى'],0]]},
 {lv:'A2',t:'مكالمة مع صاحب الشقة',who:['صاحب الشقة','أحمد'],l:[
  [1,'Guten Morgen, Herr Wolf. Hier ist Ahmed aus der Wohnung 3.','صباح الخير يا هير فولف. معاك أحمد من شقة 3.'],[0,'Guten Morgen! Was kann ich für Sie tun?','صباح النور! أقدر أساعدك بإيه؟'],[1,'Die Heizung ist seit gestern kaputt. Es ist sehr kalt.','الدفاية بايظة من امبارح. الدنيا ساقعة جدًا.'],[0,'Oh, das tut mir leid. Ich rufe sofort den Techniker an.','آسف جدًا. هكلّم الفني حالًا.'],[1,'Wann kann er kommen?','يقدر ييجي إمتى؟'],[0,'Vielleicht morgen Vormittag. Sind Sie zu Hause?','يمكن بكره الصبح. هتبقى في البيت؟'],[1,'Ich arbeite bis 14 Uhr. Geht es am Nachmittag?','أنا شغال لحد 2. ينفع بعد الضهر؟'],[0,'Ja, ich sage ihm: morgen um 15 Uhr.','ماشي، هقوله: بكره الساعة 3.']],
  q:[['إيه اللي بايظ؟',['الدفاية','التلاجة','الباب'],0],['أحمد شغال لحد إمتى؟',['الساعة 2','الساعة 3','الساعة 5'],0],['الفني جاي إمتى؟',['بكره الساعة 3','النهارده','بكره الصبح بدري'],0]]},
 {lv:'A2',t:'في البنك: فتح حساب',who:['موظفة البنك','أحمد'],l:[
  [1,'Guten Tag, ich möchte ein Girokonto eröffnen.','أهلا، عايز أفتح حساب جاري.'],[0,'Gern. Haben Sie Ihren Pass und die Meldebescheinigung dabei?','حاضر. معاك الباسبور وشهادة تسجيل السكن؟'],[1,'Ja, hier sind sie. Kostet das Konto etwas?','أيوه، اتفضلي. الحساب ليه مصاريف؟'],[0,'Das Konto kostet fünf Euro im Monat. Die Karte ist kostenlos.','الحساب بـ 5 يورو في الشهر. والكارت ببلاش.'],[1,'Kann ich auch online Geld überweisen?','أقدر أحوّل فلوس أونلاين كمان؟'],[0,'Ja, mit unserer App. Ihre Karte kommt in einer Woche per Post.','أيوه، بالأبلكيشن بتاعنا. الكارت هيوصلك في أسبوع بالبوستة.']],
  q:[['أحمد عايز يعمل إيه؟',['يفتح حساب','ياخد قرض','يغيّر فلوس'],0],['الحساب بكام في الشهر؟',['5 يورو','ببلاش','10 يورو'],0],['الكارت هيوصل إزاي؟',['بالبوستة','من الفرع','بالإيميل'],0]]},
 {lv:'B1',t:'مقابلة شغل في المشتريات',who:['مديرة الموارد البشرية','أحمد'],l:[
  [0,'Erzählen Sie uns bitte etwas über Ihre Berufserfahrung.','احكيلنا شوية عن خبرتك في الشغل.'],[1,'Ich arbeite seit fünf Jahren im strategischen Einkauf und betreue internationale Lieferanten.','بشتغل من 5 سنين في المشتريات الاستراتيجية ومسؤول عن موردين دوليين.'],[0,'Mit welchen Systemen haben Sie gearbeitet?','اشتغلت على أنهي أنظمة؟'],[1,'Hauptsächlich mit SAP MM: Bestellanforderungen, Bestellungen und Rechnungsprüfung.','أساسًا SAP MM: طلبات الشراء، أوامر الشراء، ومراجعة الفواتير.'],[0,'Was war Ihr größter Erfolg?','إيه أكبر نجاح عملته؟'],[1,'Ich habe durch neue Rahmenverträge die Kosten um zwölf Prozent gesenkt.','قلّلت التكاليف 12% بعقود إطارية جديدة.'],[0,'Beeindruckend! Warum möchten Sie nach Deutschland kommen?','حلو جدًا! ليه عايز تيجي ألمانيا؟'],[1,'Weil ich mich weiterentwickeln möchte und die deutsche Industrie sehr schätze.','عشان عايز أتطور وبقدّر الصناعة الألمانية جدًا.']],
  q:[['أحمد بيشتغل في المشتريات بقاله قد إيه؟',['5 سنين','12 سنة','سنتين'],0],['قلّل التكاليف بكام؟',['12%','5%','20%'],0],['إزاي قلّلها؟',['عقود إطارية جديدة','موردين أقل','موظفين أقل'],0]]},
 {lv:'B1',t:'تفاوض مع مورّد',who:['المورّد','أحمد'],l:[
  [1,'Vielen Dank für Ihr Angebot. Der Preis ist aber leider zu hoch für uns.','شكرًا على عرضك. بس السعر للأسف عالي علينا.'],[0,'Wie viele Stück würden Sie denn bestellen?','طيب هتطلبوا كام قطعة؟'],[1,'Wenn der Preis stimmt, bestellen wir zweitausend Stück pro Quartal.','لو السعر مناسب، هنطلب 2000 قطعة كل ربع سنة.'],[0,'Bei dieser Menge können wir Ihnen acht Prozent Rabatt geben.','بالكمية دي نقدر نديكم خصم 8%.'],[1,'Und wie sieht es mit der Lieferzeit aus? Wir brauchen die Ware in drei Wochen.','وإيه الأخبار في معاد التسليم؟ محتاجين البضاعة في 3 أسابيع.'],[0,'Drei Wochen sind knapp, aber machbar. Ich schicke Ihnen heute ein neues Angebot.','3 أسابيع ضيقة بس ممكنة. هبعتلك عرض جديد النهارده.']],
  q:[['أحمد هيطلب كام قطعة كل ربع سنة؟',['2000','800','3000'],0],['الخصم كام؟',['8%','3%','12%'],0],['محتاجين البضاعة إمتى؟',['في 3 أسابيع','بكره','في 3 شهور'],0]]}];
let dlgLv='A1';
async function sayDlg(i){const d=DLG[i];if(!('speechSynthesis'in window))return toast('الصوت مش متاح هنا');const vs=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang));
 for(const [k,de] of d.l.map(x=>[x[0],x[1]])){if(!dlgPlay)break;await new Promise(res=>{const u=new SpeechSynthesisUtterance(de);u.lang='de-DE';u.rate=slowOn&&$('#slow')&&$('#slow').checked?0.62:(S.rate||0.9);u.pitch=k?0.85:1.25;const v=vs[k%Math.max(1,vs.length)]||vs[0];if(v)u.voice=v;u.onend=u.onerror=res;setTimeout(res,Math.max(3500,de.length*150));speechSynthesis.speak(u)});await new Promise(r=>setTimeout(r,350))}dlgPlay=false}
let dlgPlay=false,dlgOpen=-1;
function dlgDraw(){const c=$('#dlgCard');if(!c)return;S.dlg=S.dlg||{};
 c.innerHTML=`<div class="row" style="justify-content:space-between"><h3 style="margin:0">🎧 حوارات صوتية بالمستوى</h3><div class="row">${['A1','A2','B1'].map(l=>`<button class="${l===dlgLv?'':'gh'}" data-dlv="${l}">${l}</button>`).join('')}</div></div>
 <p class="note">حوارات من مواقف حقيقية بصوتين مختلفين، والنص قدامك. اسمع الأول من غير ما تقرا، وبعدين اقرا مع الصوت، وجاوب الأسئلة.</p>
 <div class="plan">${DLG.map((d,i)=>d.lv!==dlgLv?'':`<button class="unit ${S.dlg[i]?'ok':''}" style="min-height:0" data-dlg="${i}"><b>${esc(d.t)}</b><small>${d.l.length} جمل · ${S.dlg[i]?'خلّصته ✓ '+S.dlg[i]+'%':'جاهز'}</small></button>`).join('')}</div><div id="dlgBox"></div>`;if(dlgOpen>=0&&DLG[dlgOpen].lv===dlgLv)dlgShow(dlgOpen)}
function dlgShow(i){dlgOpen=i;const d=DLG[i],b=$('#dlgBox');b.innerHTML=`<div class="row" style="justify-content:space-between;margin-top:12px"><h3 style="margin:0">${esc(d.t)}</h3><div class="row"><button id="dlgAll">▶ اسمع الحوار</button><button class="gh" id="dlgStop">وقّف</button><label class="row note"><input type="checkbox" id="dlgTr" style="width:20px;min-height:20px"> الترجمة</label></div></div>`+
 d.l.map(x=>`<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line);cursor:pointer;align-items:flex-start" data-say="${esc(x[1])}"><span class="pill" style="${x[0]?'background:#fff6d6;color:#8a5a00':''}">${esc(d.who[x[0]])}</span><div style="flex:1"><div class="de" style="font-size:16px">${esc(x[1])}</div><small class="tr" hidden>${esc(x[2])}</small></div></div>`).join('')+
 `<div class="row" style="margin-top:10px"><button class="red" id="dlgQ">جاوب الأسئلة</button><button class="gh" id="dlgSh">قول دور أحمد بصوتك</button></div>`}
document.addEventListener('click',e=>{const lv=e.target.closest('[data-dlv]');if(lv){dlgLv=lv.dataset.dlv;dlgOpen=-1;dlgDraw();return}
 const o=e.target.closest('[data-dlg]');if(o){dlgShow(+o.dataset.dlg);return}const id=e.target.id;
 if(id==='dlgAll'){speechSynthesis&&speechSynthesis.cancel();dlgPlay=true;sayDlg(dlgOpen)}if(id==='dlgStop'){dlgPlay=false;speechSynthesis&&speechSynthesis.cancel()}
 if(id==='dlgQ'){const i=dlgOpen,d=DLG[i];const qs=d.q.map(x=>({k:'mc',p:`<div class="qp">${esc(x[0])}</div>`,o:shuf(x[1]),a:x[1][x[2]]}));const me=d.l.filter(x=>x[0]===1&&x[1].split(' ').length<=9);if(me.length)qs.push(qOrder(pick(me,1)[0][1]));
  startSession('حوار: '+d.t,qs,p=>{S.dlg=S.dlg||{};S.dlg[i]=Math.max(S.dlg[i]||0,p);addXP(10,'story');return 'اسمع الحوار تاني وقول دور أحمد بصوت عالي.'})}
 if(id==='dlgSh'){const d=DLG[dlgOpen];const qs=d.l.filter(x=>x[0]===1).map(x=>({k:'say',p:`<div class="qp">قول دور أحمد:</div><div class="row"><span class="de" style="font-size:20px;flex:1">${esc(x[1])}</span>${sayBtn(x[1],'')}</div><div class="note">${esc(x[2])}</div>`,a:x[1],say:x[1]}));
  startSession('دور أحمد: '+d.t,qs,p=>{addXP(8,'speak',qs.length);return 'كرر الحوار لحد ما تقوله من غير ما تبص.'})}});
document.addEventListener('change',e=>{if(e.target.id==='dlgTr')document.querySelectorAll('#dlgBox .tr').forEach(x=>x.hidden=!e.target.checked)});

/* ================= 6) امتحان Goethe A1 تجريبي (نفس الشكل والتوقيت) ================= */
/* الأسئلة من تأليفنا، بنفس تقسيم الامتحان الحقيقي: سماع 3 أجزاء 15 سؤال ~20 دقيقة، قراءة 3 أجزاء 15 سؤال 25 دقيقة، كتابة جزئين 20 دقيقة، كلام 3 أجزاء */
const MK={
 hoer:[
  {teil:1,max:2,note:'الجزء 1: محادثات قصيرة. هتسمع كل واحدة مرتين.',items:[
   ['– Entschuldigung, wann fährt der Bus zum Hauptbahnhof? – Um Viertel nach acht. – Danke schön!','Wann fährt der Bus?',['8:15 Uhr','8:45 Uhr','7:15 Uhr'],0],
   ['– Was kostet der Apfelsaft? – Die Flasche kostet zwei Euro zwanzig.','Wie viel kostet der Saft?',['2,20 €','2,12 €','12,20 €'],0],
   ['– Wo ist hier die Toilette, bitte? – Im ersten Stock, rechts neben dem Aufzug.','Wo ist die Toilette?',['1. Stock, rechts','Erdgeschoss, links','2. Stock, rechts'],0],
   ['– Hast du am Samstag Zeit? Wir gehen ins Kino. – Samstag geht leider nicht, da arbeite ich. Aber Sonntag geht!','Wann hat die Frau Zeit?',['Am Sonntag','Am Samstag','Am Freitag'],0],
   ['– Praxis Dr. Meier, guten Tag. – Guten Tag, ich brauche einen Termin. – Geht Dienstag um zehn Uhr? – Ja, das passt gut.','Wann ist der Termin?',['Dienstag, 10 Uhr','Donnerstag, 10 Uhr','Dienstag, 12 Uhr'],0],
   ['– Was möchten Sie trinken? – Einen Tee mit Milch, bitte. Keinen Kaffee, danke.','Was trinkt der Mann?',['Tee mit Milch','Kaffee','Wasser'],0]]},
  {teil:2,max:1,note:'الجزء 2: إعلانات. هتسمع كل إعلان مرة واحدة بس. صح ولا غلط؟',rf:1,items:[
   ['Liebe Fahrgäste, der ICE nach Hamburg fährt heute von Gleis zwölf.','Der Zug nach Hamburg fährt von Gleis 2.',['Richtig','Falsch'],1],
   ['Liebe Kunden, unser Kaufhaus schließt in fünfzehn Minuten. Bitte kommen Sie zur Kasse.','Das Kaufhaus schließt bald.',['Richtig','Falsch'],0],
   ['Information zu Flug LH 582 nach Kairo: Der Flug hat dreißig Minuten Verspätung.','Der Flug nach Kairo ist pünktlich.',['Richtig','Falsch'],1],
   ['Heute im Angebot: Bananen, ein Kilo nur neunundneunzig Cent!','Bananen sind heute billig.',['Richtig','Falsch'],0]]},
  {teil:3,max:2,note:'الجزء 3: رسايل على التليفون. هتسمع كل رسالة مرتين.',items:[
   ['Hallo Ahmed, hier ist Lena. Wir treffen uns morgen nicht um sechs, sondern um sieben Uhr vor dem Kino. Bis morgen!','Wann treffen sie sich?',['Um 19 Uhr','Um 18 Uhr','Um 17 Uhr'],0],
   ['Guten Tag, hier ist die Praxis Doktor Weber. Bitte bringen Sie morgen Ihre Versichertenkarte mit. Vielen Dank.','Was soll Ahmed mitbringen?',['Die Versichertenkarte','Den Pass','Ein Foto'],0],
   ['Hallo, hier ist Mama. Ich komme am Freitag mit dem Zug. Kannst du mich um vierzehn Uhr am Bahnhof abholen?','Wo soll Ahmed warten?',['Am Bahnhof','Am Flughafen','Zu Hause'],0],
   ['Guten Morgen, hier ist die Firma Schulz. Ihre Bestellung ist da. Rufen Sie uns bitte an: null drei null, vier fünf sechs sieben acht.','Wie ist die Telefonnummer?',['030 45678','030 54678','030 45687'],0],
   ['Hi, hier ist Tom. Ich bin krank und kann heute nicht zum Deutschkurs kommen. Kannst du mir bitte die Hausaufgaben schicken?','Was möchte Tom?',['Die Hausaufgaben','Ein Buch','Einen Arzt'],0]]}],
 les:[
  {teil:1,note:'الجزء 1: اقرا الرسالتين. صح ولا غلط؟',rf:1,texts:[
   'Liebe Sara,\nich bin jetzt in München. Meine Wohnung ist klein, aber schön, und sie hat einen Balkon. Am Montag beginnt mein Deutschkurs, von 9 bis 12 Uhr. Am Nachmittag arbeite ich in einem Café. Besuchst du mich im Mai?\nViele Grüße\nAhmed',
   'Sehr geehrter Herr Braun,\nleider kann ich am Donnerstag nicht zur Besprechung kommen. Ich habe einen Termin beim Zahnarzt. Geht es auch am Freitag um 10 Uhr?\nMit freundlichen Grüßen\nMaria Klein'],items:[
   [0,'Ahmed wohnt jetzt in München.',0],[0,'Die Wohnung hat keinen Balkon.',1],[0,'Der Deutschkurs ist am Nachmittag.',1],[1,'Frau Klein geht am Donnerstag zum Zahnarzt.',0],[1,'Frau Klein möchte die Besprechung am Freitagnachmittag.',1]]},
  {teil:2,note:'الجزء 2: اختار الإعلان الصح (a ولا b).',items:[
   ['Sie möchten am Samstag einkaufen.','Supermarkt Frisch\nMontag bis Freitag 8–20 Uhr','Bio-Markt am Park\nMontag bis Samstag 9–21 Uhr',1],
   ['Sie suchen eine günstige Wohnung.','2-Zimmer-Wohnung, 45 m², 450 € warm, ab sofort frei','Penthouse mit Dachterrasse, 140 m², 2.100 € kalt',0],
   ['Sie möchten am Abend Deutsch lernen.','Sprachschule Lingua: Deutschkurse Mo–Do 18:30–20:00 Uhr','Volkshochschule: Deutsch A1, vormittags 9–12 Uhr',0],
   ['Sie möchten mit dem Bus von Berlin nach Hamburg fahren.','Flüge Berlin–Hamburg ab 59 €','Fernbus Berlin–Hamburg ab 19,90 €',1],
   ['Ihr Fahrrad ist kaputt.','Fahrradverleih: Räder für 10 € pro Tag','Radwerkstatt Klaus: schnelle Reparatur, faire Preise',1]]},
  {teil:3,note:'الجزء 3: يافطات وملاحظات. صح ولا غلط؟',rf:1,items:[
   ['Arztpraxis Dr. Sommer\nVom 1. bis 14. August geschlossen.\nVertretung: Dr. Lang, Hauptstraße 5','Am 10. August können Sie zu Dr. Lang gehen.',0],
   ['Stadtbibliothek\nBitte nicht essen und trinken!','In der Bibliothek darf man Kaffee trinken.',1],
   ['Bahnhof\nFahrkarten nur am Automaten. Der Schalter ist geschlossen.','Sie können die Fahrkarte am Schalter kaufen.',1],
   ['Kaufhaus König\nDamenmode: 2. Stock – Herrenmode: 3. Stock – Café: 4. Stock','Herrenkleidung finden Sie im 3. Stock.',0],
   ['Hallenbad\nHeute wegen Reparatur geschlossen. Morgen wieder geöffnet.','Das Schwimmbad ist heute offen.',1]]}],
 form:{text:'Ihr Freund Karim Haddad, 28 Jahre alt, kommt aus Ägypten. Er wohnt in Köln, Ringstraße 12, 50672 Köln. Er möchte einen Deutschkurs am Abend machen und mit Kreditkarte bezahlen. Er spricht Arabisch und Englisch.',
  f:[['Familienname','haddad'],['Alter','28'],['Postleitzahl, Wohnort','50672 köln'],['Kurszeit (vormittags / abends)','abends'],['Bezahlung (bar / Überweisung / Kreditkarte)','kreditkarte']]},
 brief:{task:'Sie haben am Samstag Geburtstag und machen eine Party. Schreiben Sie Ihrem Freund Max eine Einladung:\n• Wann ist die Party?\n• Wo ist die Party?\n• Was soll Max mitbringen?\nSchreiben Sie circa 30 Wörter. Schreiben Sie auch eine Anrede und einen Gruß.',ar:'عندك عيد ميلاد يوم السبت. اكتب دعوة لصاحبك ماكس: إمتى، فين، ويجيب معاه إيه. حوالي 30 كلمة، ومتنساش التحية في الأول والسلام في الآخر.'},
 spr:[
  {t:'الجزء 1: عرّف نفسك',de:'Stellen Sie sich bitte vor.',cards:['Name?','Alter?','Land?','Wohnort?','Sprachen?','Beruf?','Hobby?'],chk:[/hei(ss|ß)e|name/i,/jahre/i,/komme aus/i,/wohne/i,/spreche/i,/von beruf|arbeite|bin .*(ingenieur|einkäufer|student|kaufmann)/i,/hobby|gern|mag/i]},
  {t:'الجزء 2: اسأل سؤال عن الكلمة (موضوع: الأكل والشرب)',cards:['Frühstück','Obst','Restaurant','Getränk'],ask:1},
  {t:'الجزء 3: اطلب طلب بأدب من الصورة',cards:[['🪟','Fenster'],['🖊','Kugelschreiber'],['💧','Wasser'],['🚪','Tür']],bitte:1}]};
let mk=null;
function mkStart(){mk={sec:0,parts:{},hoerPlays:{},ans:{},t:0};mkSec(0)}
const MKSEC=[['hoer','Hören (سماع)',20*60],['les','Lesen (قراءة)',25*60],['schr','Schreiben (كتابة)',20*60],['spr','Sprechen (كلام)',15*60]];
function mkTimer(sec){clearInterval(mk.t);mk.end=Date.now()+sec*1000;const tick=()=>{const l=Math.max(0,Math.round((mk.end-Date.now())/1000));const el=$('#mkClock');if(el)el.textContent=String(Math.floor(l/60)).padStart(2,'0')+':'+String(l%60).padStart(2,'0');if(el)el.style.color=l<120?'var(--red)':'';if(l<=0){clearInterval(mk.t);toast('الوقت خلص! بنسلّم الجزء ده');mkSubmit()}};tick();mk.t=setInterval(tick,500)}
function mkHead(i){return`<div class="row" style="justify-content:space-between;position:sticky;top:0;background:var(--panel);padding:6px 0;z-index:2;border-bottom:1px solid var(--line)"><b>${i+1}/4 · ${MKSEC[i][1]}</b><span class="pill" style="font-size:18px">⏱ <span id="mkClock"></span></span><button class="gh" id="mkQuit">خروج</button></div>`}
function opt(name,o,j,lab){return`<label class="opt" style="display:flex;gap:8px;align-items:center;min-height:44px;cursor:pointer"><input type="radio" name="${name}" value="${j}" style="width:20px;min-height:20px"> <span dir="ltr">${lab||''}${esc(o)}</span></label>`}
function mkSec(i){mk.sec=i;const k=MKSEC[i][0],b=$('#mkBody');let h=mkHead(i),n=0;
 if(k==='hoer'){MK.hoer.forEach((p,pi)=>{h+=`<h3 style="margin-top:14px">Teil ${p.teil}</h3><p class="note">${p.note}</p>`;p.items.forEach((x,xi)=>{n++;const id='h'+pi+'_'+xi;h+=`<div class="card" style="margin:8px 0"><div class="row"><b>${n}.</b><button class="gh" data-mkplay="${id}">▶ اسمع (${p.max}×)</button><span class="note" id="pl_${id}"></span></div><p class="ltr" style="font-weight:600;margin:6px 0">${esc(x[1])}</p><div class="opts">${x[2].map((o,j)=>opt(id,o,j,p.rf?'':'abc'[j]+') ')).join('')}</div></div>`})})}
 if(k==='les'){const L1=MK.les[0],L2=MK.les[1],L3=MK.les[2];
  h+=`<h3 style="margin-top:14px">Teil 1</h3><p class="note">${L1.note}</p>`+L1.texts.map((t,ti)=>`<div class="card ltr" style="white-space:pre-wrap;background:#fffef6">${esc(t)}</div>`+L1.items.map((x,xi)=>x[0]!==ti?'':`<div class="row" style="margin:6px 0"><b>${++n}.</b><span class="ltr" style="flex:1">${esc(x[1])}</span>${['Richtig','Falsch'].map((o,j)=>opt('l0_'+xi,o,j)).join('')}</div>`).join('')).join('');
  h+=`<h3 style="margin-top:14px">Teil 2</h3><p class="note">${L2.note}</p>`+L2.items.map((x,xi)=>`<div class="card"><b>${++n}.</b> <span class="ltr" style="font-weight:600">${esc(x[0])}</span><div class="g2" style="margin-top:8px">${[x[1],x[2]].map((a,j)=>`<label class="opt" style="display:block;white-space:pre-wrap;cursor:pointer;text-align:start" dir="ltr"><input type="radio" name="l1_${xi}" value="${j}" style="width:20px;min-height:20px"> <b>${'ab'[j]}</b>\n${esc(a)}</label>`).join('')}</div></div>`).join('');
  h+=`<h3 style="margin-top:14px">Teil 3</h3><p class="note">${L3.note}</p>`+L3.items.map((x,xi)=>`<div class="card"><div class="ltr" style="white-space:pre-wrap;border:2px solid var(--ink);border-radius:10px;padding:10px;font-weight:600;background:#fff">${esc(x[0])}</div><div class="row" style="margin-top:6px"><b>${++n}.</b><span class="ltr" style="flex:1">${esc(x[1])}</span>${['Richtig','Falsch'].map((o,j)=>opt('l2_'+xi,o,j)).join('')}</div></div>`).join('')}
 if(k==='schr'){h+=`<h3 style="margin-top:14px">Teil 1: استمارة (5 نقط)</h3><p class="note">اقرا عن كريم واملا الاستمارة.</p><div class="card ltr" style="background:#fffef6">${esc(MK.form.text)}</div>`+MK.form.f.map((f,fi)=>`<div class="row" style="margin:6px 0"><label class="ltr" style="width:230px">${fi+1}. ${esc(f[0])}</label><input id="mf${fi}" dir="ltr" style="flex:1"></div>`).join('')+
  `<h3 style="margin-top:14px">Teil 2: رسالة قصيرة (10 نقط)</h3><div class="card ltr" style="white-space:pre-wrap;background:#fffef6">${esc(MK.brief.task)}</div><p class="note">${MK.brief.ar}</p><textarea id="mkBrief" dir="ltr" lang="de" placeholder="Lieber Max, …"></textarea><p class="note" id="mkWc">0 كلمة</p>`}
 if(k==='spr'){h+=`<p class="note">في الامتحان الحقيقي الكلام بيبقى في مجموعة قدام ممتحنين. هنا بتتكلم للميكروفون، ولو الميكروفون مش متاح قيّم نفسك بصراحة.</p>`+MK.spr.map((p,pi)=>`<div class="card"><h3>${p.t}</h3>${p.de?`<p class="ltr">${p.de}</p>`:''}<div class="row">${p.cards.map((c,ci)=>`<span class="pill" style="font-size:16px;padding:6px 12px;background:#fff;border:2px solid var(--ink);color:var(--ink)" dir="ltr">${Array.isArray(c)?c[0]+' '+c[1]:esc(c)}</span>`).join('')}</div>
  ${p.ask||p.bitte?p.cards.map((c,ci)=>`<div class="row" style="margin-top:8px"><span class="note" style="width:150px" dir="ltr">${Array.isArray(c)?c[0]+' '+c[1]:c}</span><button class="red" data-mkspk="${pi}_${ci}">🎤 قول</button><span id="sp_${pi}_${ci}" class="note" style="flex:1"></span></div>`).join(''):`<div class="row" style="margin-top:8px"><button class="red" data-mkspk="${pi}_0">🎤 عرّف نفسك (دقيقة)</button><span id="sp_${pi}_0" class="note" style="flex:1"></span></div>`}
  <div class="row" style="margin-top:6px"><span class="note">مفيش ميكروفون؟ قيّم نفسك:</span>${[0,50,100].map(v=>`<button class="gh" data-mkself="${pi}_${v}">${v===0?'معرفتش':v===50?'نص نص':'قلتها كويس'}</button>`).join('')}<b id="ss_${pi}"></b></div></div>`).join('')}
 h+=`<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="red" id="mkNext">${i<3?'سلّم الجزء ده وكمّل':'سلّم الامتحان'}</button></div>`;
 b.innerHTML=h;scrollTo(0,0);mkTimer(MKSEC[i][2]);mk.spr=mk.spr||{}}
const qv=n=>{const x=document.querySelector(`input[name="${n}"]:checked`);return x?+x.value:-1};
function mkSubmit(){clearInterval(mk.t);const k=MKSEC[mk.sec][0];let p=0,m=0;
 if(k==='hoer')MK.hoer.forEach((pt,pi)=>pt.items.forEach((x,xi)=>{m++;if(qv('h'+pi+'_'+xi)===x[3])p++}));
 if(k==='les'){MK.les[0].items.forEach((x,xi)=>{m++;if(qv('l0_'+xi)===x[2])p++});MK.les[1].items.forEach((x,xi)=>{m++;if(qv('l1_'+xi)===x[3])p++});MK.les[2].items.forEach((x,xi)=>{m++;if(qv('l2_'+xi)===x[2])p++})}
 if(k==='schr'){MK.form.f.forEach((f,fi)=>{m++;const v=norm($('#mf'+fi).value).join(' ');if(v&&v===norm(f[1]).join(' '))p++});
  const t=$('#mkBrief').value,wc=(t.match(/[A-Za-zÄÖÜäöüß]+/g)||[]).length;m+=10;
  const pts=[[wc>=20,1],[wc>=28,1],[/^\s*(liebe|lieber|hallo|hi)\b/i.test(t),1],[/(grüße|gruß|bis bald|bis samstag|dein|deine|tschüss)/i.test(t),1],[/(samstag|uhr|\d)/i.test(t),2],[/(bei mir|zu mir|in meiner|meine wohnung|straße|im |in der|adresse)/i.test(t),2],[/(mitbringen|bring|salat|getränke|kuchen|cola|saft|musik|chips)/i.test(t),2]];
  p+=pts.reduce((a,x)=>a+(x[0]?x[1]:0),0);mk.brief=t}
 if(k==='spr'){MK.spr.forEach((pt,pi)=>{m+=5;p+=Math.round((mk.spr[pi]??0)/100*5)})}
 mk.parts[k]={p,m};if(mk.sec<3){mkSec(mk.sec+1);return}mkResult()}
function mkResult(){const rows=MKSEC.map(s=>({n:s[1],...mk.parts[s[0]]}));const pc=r=>Math.round(r.p/r.m*100);const tot=Math.round(rows.reduce((a,r)=>a+pc(r),0)/4);
 S.exams.push({d:TODAY,p:tot,k:'Goethe A1 تجريبي'});S.mocks=S.mocks||[];S.mocks.push({d:TODAY,tot,parts:rows.map(r=>[r.n,r.p,r.m])});addXP(30,'exam');save();
 $('#mkBody').innerHTML=`<div style="text-align:center"><div class="big">${tot}%</div><p><b>${tot>=60?'ناجح! 🎉 لو ده الامتحان الحقيقي كنت عدّيت.':'لسه شوية. محتاج 60% عشان تنجح.'}</b></p></div>
 <table>${rows.map(r=>`<tr><td>${r.n}</td><td style="width:45%"><div class="bar"><i style="width:${pc(r)}%;${pc(r)>=60?'background:var(--ok)':'background:var(--red)'}"></i></div></td><td><b>${r.p}/${r.m}</b> (${pc(r)}%)</td></tr>`).join('')}</table>
 <p class="note" style="margin-top:10px">أضعف جزء: <b>${rows.slice().sort((a,b)=>pc(a)-pc(b))[0].n}</b>. ركّز عليه الأسبوع ده. الامتحان الحقيقي في القاهرة بيتحجز من موقع Goethe.</p>
 ${mk.brief&&getKey()?'<button class="gh" id="mkAiBrief">صحّح رسالتي بالمدرّس الذكي</button><div id="mkAiOut"></div>':''}
 <div class="row" style="margin-top:10px"><button id="mkAgain">اعمله تاني</button><a class="btn gh" href="#exam">رجوع للاختبارات</a></div>`;scrollTo(0,0)}
function rMock(){const b=$('#mkBody');if(mk&&mk.t&&b.innerHTML)return;const last=(S.mocks||[]).slice(-1)[0];
 b.innerHTML=`<h2>امتحان Goethe A1 تجريبي (Start Deutsch 1)</h2><p class="note">نفس شكل الامتحان الحقيقي وتوقيته، بأسئلة من تأليفنا. فيه عدّاد وقت لكل جزء، ولما الوقت يخلص الجزء بيتسلّم لوحده.</p>
 <table><tr><th>الجزء</th><th>الأسئلة</th><th>الوقت</th></tr><tr><td>Hören (سماع)</td><td>3 أجزاء، 15 سؤال. الجزء 1 و3 بتسمعهم مرتين، الجزء 2 مرة واحدة</td><td>~20 دقيقة</td></tr><tr><td>Lesen (قراءة)</td><td>3 أجزاء، 15 سؤال</td><td>25 دقيقة</td></tr><tr><td>Schreiben (كتابة)</td><td>استمارة + رسالة ~30 كلمة</td><td>20 دقيقة</td></tr><tr><td>Sprechen (كلام)</td><td>تعريف بنفسك، أسئلة، طلبات</td><td>~15 دقيقة</td></tr></table>
 <p class="note" style="margin-top:8px">النجاح: 60% من المجموع. خلي معاك سماعة وورقة، وأقفل أي حاجة تانية. ${last?`آخر مرة جبت <b>${last.tot}%</b> يوم ${esc(last.d)}.`:''}</p>
 <button class="red" id="mkGo" style="font-size:17px;min-height:54px">ابدأ الامتحان (حوالي 80 دقيقة)</button>`}
document.addEventListener('click',async e=>{const t=e.target,id=t.id;
 if(id==='mkGo'||id==='mkAgain')mkStart();if(id==='mkNext'){if(confirmNext())mkSubmit()}if(id==='mkQuit'){clearInterval(mk&&mk.t);mk=null;rMock()}
 const pl=t.closest('[data-mkplay]');if(pl){const id2=pl.dataset.mkplay,[pi,xi]=id2.slice(1).split('_').map(Number),p=MK.hoer[pi];mk.hoerPlays[id2]=(mk.hoerPlays[id2]||0);if(mk.hoerPlays[id2]>=p.max)return toast('في الامتحان مسموح '+(p.max===1?'مرة واحدة بس':'مرتين بس'));
  mk.hoerPlays[id2]++;pl.disabled=true;$('#pl_'+id2).textContent='سمعته '+mk.hoerPlays[id2]+' من '+p.max;const parts=p.items[xi][0].split(/\s*–\s*/).filter(Boolean);
  for(let j=0;j<parts.length;j++){await new Promise(res=>{const u=new SpeechSynthesisUtterance(parts[j]);u.lang='de-DE';u.rate=0.9;u.pitch=j%2?0.85:1.2;const vs=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang));if(vs.length)u.voice=vs[j%vs.length];u.onend=u.onerror=res;setTimeout(res,Math.max(3000,parts[j].length*150));speechSynthesis.speak(u)})}
  pl.disabled=mk.hoerPlays[id2]>=p.max}
 const sk=t.closest('[data-mkspk]');if(sk){const[pi,ci]=sk.dataset.mkspk.split('_').map(Number),p=MK.spr[pi],out=$('#sp_'+pi+'_'+ci);const g=await listen2(sk);if(g===null){out.textContent='الميكروفون مش متاح هنا: قيّم نفسك بالزراير تحت';return}if(!g.t){out.textContent='مسمعتش حاجة، جرّب تاني';return}
  let sc=0,msg='';if(p.chk){const hit=p.chk.map(r=>r.test(g.t));sc=Math.round(hit.filter(Boolean).length/p.chk.length*100);msg=`قلت ${hit.filter(Boolean).length} من ${p.chk.length} معلومات`+(hit.includes(false)?' · ناقص: '+p.cards.filter((c,i)=>!hit[i]).join(' '):'')}
  else{const w=Array.isArray(p.cards[ci])?p.cards[ci][1]:p.cards[ci];const has=norm(g.t).some(x=>norm(w).some(y=>x.startsWith(y.slice(0,5))));const form=p.ask?/^(was|wo|wie|wann|wer|warum|welche|isst|trinkst|magst|hast|gehst|haben|möchten|essen|trinken|können|kannst|gibt)\b/i.test(g.t.trim()):/bitte/i.test(g.t);
   const v=(has?50:0)+(form?50:0);mk.spr['_'+pi]=mk.spr['_'+pi]||{};mk.spr['_'+pi][ci]=v;const vals=Object.values(mk.spr['_'+pi]);sc=Math.round(vals.reduce((a,b)=>a+b,0)/p.cards.length);msg=(has?'✓ الكلمة موجودة':'✗ الكلمة مش موجودة')+' · '+(form?(p.ask?'✓ شكل سؤال':'✓ فيها bitte'):(p.ask?'✗ ابدأ بكلمة سؤال (Was/Wo/Wie…) أو بالفعل':'✗ ناقصة bitte'))}
  mk.spr[pi]=sc;out.innerHTML=`<span class="ltr">"${esc(g.t)}"</span> · ${msg}`;$('#ss_'+pi).textContent=sc+'%'}
 const se=t.closest('[data-mkself]');if(se){const[pi,v]=se.dataset.mkself.split('_').map(Number);mk.spr[pi]=v;$('#ss_'+pi).textContent=v+'%'}
 if(id==='mkAiBrief'){const o=$('#mkAiOut');o.innerHTML='<p class="note">بيصحح…</p>';try{const j=await aiJSON('إنت ممتحن Goethe A1. صحّح رسالة الدعوة دي حسب معايير الامتحان (3 نقط محتوى: إمتى، فين، يجيب إيه + تحية وسلام). رد JSON بس: {"score":رقم من 10,"corrected":"النص مصحح","notes_ar":["ملاحظة بالمصري"]}',[{role:'user',parts:[{text:mk?mk.brief:''}]}]);
  o.innerHTML=`<p><b>${j.score}/10</b> حسب المدرّس</p><p class="ltr" style="white-space:pre-wrap">${esc(j.corrected||'')}</p><ul>${(j.notes_ar||[]).map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`}catch(er){o.innerHTML='<p class="note">⚠ '+esc(er.message)+'</p>'}}});
document.addEventListener('input',e=>{if(e.target.id==='mkBrief')$('#mkWc').textContent=(e.target.value.match(/[A-Za-zÄÖÜäöüß]+/g)||[]).length+' كلمة'});
function confirmNext(){const b=$('#mkBody');const un=[...b.querySelectorAll('.opts,.row,.g2')].length&&[...new Set([...b.querySelectorAll('input[type=radio]')].map(x=>x.name))].filter(n=>!document.querySelector(`input[name="${n}"]:checked`)).length;
 if(un&&!mkNext.warned){mkNext.warned=1;toast(`فيه ${un} سؤال لسه ما جاوبتش. دوس تاني لو عايز تسلّم كده`);setTimeout(()=>mkNext.warned=0,4000);return false}return true}
function mkNext(){}

/* ================= ربط كل ده بالصفحات ================= */
TABS.push(['mock','امتحان Goethe التجريبي']);
GROUPS.find(g=>g[0]==='me')[2].splice(2,0,['mock','امتحان Goethe']);
mkView('mock','<div class="card" id="mkBody"></div>');
const _rT=rToday;rToday=function(){_rT();const c=card('streakCard',$('#dashMore')||$('#dash'),'afterend');strDraw();remState()};
const _rC=rChat;rChat=function(){_rC();card('vcCard',document.querySelector('#v-chat .g2>div'));vcDraw()};
const _rW=rWrite;rWrite=function(){_rW();card('wrCard',$('#wRes'),'afterend');wrDraw()};
const _rS=rStories;rStories=function(){_rS();card('dlgCard','#v-stories','afterbegin');dlgDraw()};
const _rP=rProg;rProg=function(){_rP();card('syncCard','#v-progress','afterbegin');syDraw()};
const _rE=rExam;rExam=function(){_rE();const c=card('mockAd','#v-exam','afterbegin');c.style.background='var(--ticket)';c.style.border='0';c.innerHTML=`<div class="row" style="justify-content:space-between"><div><h3 style="margin:0">امتحان Goethe A1 التجريبي</h3><p class="note" style="margin:0;color:#5b4a14">4 أجزاء بنفس الشكل والتوقيت: سماع، قراءة، كتابة، كلام.</p></div><a class="btn" href="#mock" style="background:var(--ink)">ادخل الامتحان</a></div>`};
const _go2=go;go=function(v){_go2(v);if((location.hash.slice(1)||'')==='mock'||v==='mock'){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-mock'));rMock()}};
/* أول تشغيل */
if(syOn())syPull(true);remState();
go(location.hash.slice(1)||'today');

/* ===== وضع الأوتوبيس: أحمد يختار وقت التفكير، أو "يدوي" (الكلمة الجاية لما يدوس) ===== */
(()=>{const g=$('#busGo');if(!g)return;const row=g.parentElement;
 row.insertAdjacentHTML('beforeend',`<select id="busP" style="width:auto"><option value="2">تفكير ثانيتين</option><option value="4">4 ثواني</option><option value="7">7 ثواني</option><option value="0">يدوي: أنا أدوس "اللي بعدها"</option></select><button class="gh" id="busNext" hidden>اللي بعدها ⏭</button>`);
 $('#busP').value=String(S.busP??4);$('#busP').onchange=e=>{S.busP=+e.target.value;save()};
 let nextRes=null;const waitNext=()=>new Promise(r=>{nextRes=r;$('#busNext').hidden=false});
 $('#busNext').onclick=()=>{$('#busNext').hidden=true;if(nextRes){const r=nextRes;nextRes=null;r()}};
 const sl=ms=>new Promise(r=>setTimeout(r,ms));
 g.onclick=async()=>{const ids=Object.keys(S.learned).filter(byId);if(!ids.length)return toast('اتعلم كلمات الأول من المنهج');if(busOn)return;busOn=true;const P=S.busP??4;
  for(const id of shuf(ids).slice(0,40)){if(!busOn)break;const w=byId(id),c=id.startsWith('c'),de=c?w.de:w[0],ar=c?w.ar:w[2];$('#busNow').textContent=de;await speak(de);
   if(P)await sl(P*1000);else await waitNext();if(!busOn)break;$('#busNow').textContent=de+' = '+ar;await speak(ar,{lang:'ar-EG',rate:1});await sl(600);await speak(de);
   if(P)await sl(1200);else await waitNext()}
  if(busOn)addXP(5,'listen');busOn=false;$('#busNext').hidden=true};
 const st=$('#busStop'),o=st.onclick;st.onclick=()=>{o&&o();$('#busNext').hidden=true;if(nextRes){const r=nextRes;nextRes=null;r()}}})();
