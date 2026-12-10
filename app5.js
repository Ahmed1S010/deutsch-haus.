function rChat(){$('#scen').innerHTML=DG.map((d,i)=>`<button class="${i===dI?'':'gh'}" data-sc="${i}">${esc(d.t)}</button>`).join('');
 $('#prompts').innerHTML=PROMPTS.map((p,i)=>`<details><summary>${esc(p[0])}</summary><p class="note" style="white-space:pre-wrap">${esc(p[1])}</p><button class="gh" data-cp="${i}">انسخ الأمر</button></details>`).join('');
 $('#comm').innerHTML=COMM.map(c=>`<a class="vid" href="${c[2]}" target="_blank" rel="noopener"><span style="flex:1"><b>${esc(c[0])}</b><small>${esc(c[1])}</small></span></a>`).join('');
 const lv=L[curIdx()].lv;$('#script').innerHTML=`<p class="note">مستواك دلوقتي ${lv}:</p><ol style="padding-inline-start:20px;margin:0">${(SCRIPT[lv]||SCRIPT.A1).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`;
 tkDraw();aiDraw();$('#aiMic').innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1A7 7 0 0 0 19 12z"/></svg>';
 $('#openers').innerHTML=OPEN.map(o=>`<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)"><div style="flex:1"><div class="ltr" style="font-weight:600">${esc(o[0])}</div><small class="note">${esc(o[1])}</small></div>${sayBtn(o[0])}<button class="gh" data-cpt="${esc(o[0])}" aria-label="انسخ">انسخ</button></div>`).join('');
 if(dI<0){$('#chatBox').innerHTML='<p class="note">اختار موقف من فوق عشان تبدأ.</p>';$('#turn').innerHTML=''}}
async function copyT(t){try{await navigator.clipboard.writeText(t);toast('اتنسخ')}catch(e){toast('مقدرتش أنسخ، حدد النص وانسخه بإيدك')}}
document.addEventListener('click',e=>{const c=e.target.closest('[data-cp]');if(c)copyT(PROMPTS[+c.dataset.cp][1]);const t=e.target.closest('[data-cpt]');if(t)copyT(t.dataset.cpt)});
function bubble(me,de,pr,ar){const d=document.createElement('div');d.className='msg'+(me?' me':'');d.innerHTML=`<div class="de" style="font-size:16px">${esc(de)}</div>${pr?`<small>${esc(pr)}</small><br>`:''}${ar?`<small>${esc(ar)}</small>`:''}`;$('#chatBox').appendChild(d);$('#chatBox').scrollTop=1e5}
function dTurn(){const d=DG[dI];if(dS>=d.s.length){$('#turn').innerHTML=`<p><b>خلّصت الحوار!</b> عيده لحد ما تقوله من غير ما تبص على الردود.</p><button data-sc="${dI}">عيد الحوار</button>`;addXP(8,'dialog');return}
 const st=d.s[dS];bubble(false,...st[0]);speak(st[0][0]);
 $('#turn').innerHTML=`<div class="note">دورك. قول واحد من الردود دي:</div>${st[1].map(r=>`<div class="row" style="margin:6px 0"><span style="flex:1"><b class="ltr">${esc(r[0])}</b><br><small class="pr">${esc(r[1])}</small> · <small>${esc(r[2])}</small></span>${sayBtn(r[0])}</div>`).join('')}
 <div class="row" style="margin-top:8px"><button class="red" id="dMic">قول بصوتك</button><input id="dIn" dir="ltr" placeholder="أو اكتب ردك" style="flex:1;min-width:160px"><button id="dGo">ابعت</button><button class="gh" id="dSkip">عدّي</button></div><p id="dRes"></p>`}
function dScore(said){const st=DG[dI].s[dS];if(!said||!norm(said).length){$('#dRes').textContent='مسمعتش حاجة، جرّب تاني أو اكتب.';return}
 const best=st[1].flatMap(r=>said.split(' | ').map(g=>({r,g,...match(r[0],g)}))).sort((a,b)=>b.p-a.p)[0];
 bubble(true,best.g,'',best.p>=70?'✓ '+best.p+'%':best.p+'%');addXP(best.p>=60?2:1,'speak');
 if(best.p>=60){dS++;setTimeout(dTurn,700)}else $('#dRes').innerHTML=`<b style="color:var(--red)">${best.p}%</b> · ناقصك: <span class="ltr">${esc(best.miss.join(', '))}</span>. اسمع الرد وجرّب تاني.`}
document.addEventListener('click',async e=>{const sc=e.target.closest('[data-sc]');if(sc){dI=+sc.dataset.sc;dS=0;rChat();$('#chatBox').innerHTML='';dTurn();return}
 if(e.target.id==='dMic'){const g=await listen(e.target);if(g===null){$('#dRes').textContent='الميكروفون مش متاح هنا: قول الرد بصوت عالي واكتبه، أو دوس عدّي.';return}dScore(g)}
 if(e.target.id==='dGo')dScore($('#dIn').value);if(e.target.id==='dSkip'){dS++;dTurn()}});
document.addEventListener('keydown',e=>{if(e.target.id==='dIn'&&e.key==='Enter')dScore(e.target.value)});

/* ===== write ===== */
let wi=0;
function rWrite(){$('#wTask').innerHTML=WT.map((w,i)=>`<option value="${i}" ${i===wi?'selected':''}>${w.lv} · ${esc(w.t)}</option>`).join('');wDraw();
 $('#wHist').innerHTML=S.writes.length?S.writes.slice(-6).reverse().map(w=>`<details><summary>${esc(w.d)} · ${esc(WT[w.k]?.t||'')} · ${w.n} كلمة</summary><p class="ltr" style="white-space:pre-wrap">${esc(w.t)}</p></details>`).join(''):'<p class="note">لسه مكتبتش حاجة. أول كتابة ليها وسام!</p>'}
function wDraw(){const w=WT[wi];$('#wInfo').innerHTML=`<span class="pill">${w.lv}</span> <b>${esc(w.task)}</b>`;const d=(S.drafts||{})[wi];$('#wText').value=d||'';$('#wRes').innerHTML='';wLive()}
function wLive(){const w=WT[wi],t=$('#wText').value,n=(t.match(/[A-Za-zÄÖÜäöüß]+/g)||[]).length;$('#wCount').textContent=n+' / '+w.min+' كلمة';
 $('#wList').innerHTML=[['عدد الكلمات '+w.min+' أو أكتر',n>=w.min],...w.ck.map(c=>[c[0],c[1].test(t)]),['الجمل بتبدأ بحرف كبير',t.trim()&&!/[.!?]\s+[a-zäöü]/.test(t)],['الأسماء بحرف كبير (Wohnung, Termin…)',t.trim()&&!/\b(wohnung|termin|arbeit|heizung|freund|familie|zeit|tag|woche)\b/.test(t)]].map(c=>`<div class="chk ${c[1]?'on':''}">${c[1]?'✓':'○'} ${esc(c[0])}</div>`).join('');
 S.drafts=S.drafts||{};S.drafts[wi]=t;save()}
document.addEventListener('click',e=>{if(e.target.id==='wAsk')copyT('Hallo! Ich lerne Deutsch (A1/A2). Kannst du bitte meinen Text korrigieren? Danke!\n\n'+$('#wText').value).then(()=>toast('اتنسخ: الصقه في HelloTalk أو Tandem أو Busuu'))});
$('#wTask').onchange=()=>{wi=+$('#wTask').value;wDraw()};$('#wText').oninput=wLive;
$('#wModel').onclick=()=>{$('#wRes').innerHTML=`<div class="card" style="background:var(--soft);border:0"><b>إجابة نموذجية</b><p class="ltr" style="white-space:pre-wrap;margin-top:6px">${esc(WT[wi].model)}</p>${sayBtn(WT[wi].model.replace(/\n/g,' '))}</div>`};
$('#wCheck').onclick=async()=>{const t=$('#wText').value.trim(),w=WT[wi];if(t.length<10)return toast('اكتب الأول');const n=(t.match(/[A-Za-zÄÖÜäöüß]+/g)||[]).length,ok=w.ck.filter(c=>c[1].test(t)).length;
 $('#wRes').innerHTML='<p class="note">بصحح…</p>';let lt='';
 try{const r=await fetch('https://api.languagetool.org/v2/check',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({text:t,language:'de-DE',motherTongue:'ar'})});const j=await r.json();
  lt=j.matches.length?`<b>تصحيح LanguageTool (${j.matches.length} ملاحظة):</b>`+j.matches.slice(0,12).map(m=>`<div style="padding:6px 0;border-bottom:1px solid var(--line)"><span class="ltr" style="background:var(--badbg);padding:0 4px;border-radius:4px">${esc(t.substr(m.offset,m.length))}</span> ← <b class="ltr" style="color:var(--ok)">${esc((m.replacements[0]||{}).value||'؟')}</b><br><small class="note ltr">${esc(m.message)}</small></div>`).join(''):'<b style="color:var(--ok)">LanguageTool ملقاش أخطاء. ممتاز!</b>'}
 catch(e){lt=`<p class="note">التصحيح الأوتوماتيك محتاج الموقع يكون مفتوح كملف أو على استضافة (مش جوه Claude). بديل مجاني: انسخ النص وافتح <a href="https://languagetool.org/de" target="_blank" rel="noopener">languagetool.org</a>، أو استخدم أمر "صحّح كتابتي" من صفحة المحادثة.</p>`}
 const score=Math.round((Math.min(1,n/w.min)*40)+(ok/w.ck.length)*60);
 $('#wRes').innerHTML=`<div class="row"><span class="big" style="font-size:34px">${score}%</span><button class="gh" id="wAsk">اطلب تصحيح من ألماني</button><button id="wAI">صحّحها بالمدرّس الذكي</button><span class="note">حسب الطول والنقط المطلوبة. ${score>=80?'شغل حلو!':'كمّل النقط اللي لسه ○ في القايمة.'}</span></div>${lt}`;
 S.writes.push({d:TODAY,k:wi,t,n});addXP(10+Math.round(score/10),'write');rWrite();$('#wText').value=t}

/* ===== grammar ===== */
function rGram(){$('#gram').innerHTML=GRAM.map((g,i)=>`<details ${i===0?'open':''}><summary>${esc(g[0])}</summary><div style="margin-top:8px">${g[1]}</div></details>`).join('')+'<h3 style="margin-top:14px">قاعدة كل درس</h3>'+GT.map((g,i)=>`<details><summary>${i+1}. ${esc(g[0])}</summary><p>${g[1]}</p><p class="ltr note">${esc(g[2])}</p></details>`).join('')}
function conj(v){v=v.trim().toLowerCase();if(!v)return null;const P=['ich','du','er/sie/es','wir','ihr','sie/Sie'];if(IRR[v])return IRR[v].map((f,i)=>[P[i],f]);
 if(!/(en|ln|rn)$/.test(v))return 'bad';const st=v.replace(/(e?n)$/,'');const ins=/([td]|[^aeioulrh][mn])$/.test(st)?'e':'';const sz=/[sßzx]$/.test(st);const ch=STEM[v];const s2=ch||st;
 const f=[st+'e',s2+(sz&&!ch?'t':(ch&&/[sßz]$/.test(ch)?'t':(ch?'':ins)+'st')),s2+(ch?(/[td]$/.test(ch)?'':'t'):ins+'t'),v,st+ins+'t',v];if(/ln$/.test(v))f[0]=st.replace(/el$/,'le');if(ch&&/t$/.test(ch))f[2]=ch;return f.map((x,i)=>[P[i],x])}
$('#vGo').onclick=()=>{const r=conj($('#vIn').value);if(!r)return;if(r==='bad'){$('#vOut').innerHTML='<p class="note">اكتب الفعل في المصدر، بيخلص بـ en غالبًا (زي machen، lernen).</p>';return}
 $('#vOut').innerHTML=`<table>${r.map(x=>`<tr><td class="de" style="color:var(--mut)">${x[0]}</td><td class="de">${esc(x[1])}</td><td>${sayBtn(x[0].split('/')[0]+' '+x[1])}</td></tr>`).join('')}</table><p class="note">${IRR[$('#vIn').value.trim().toLowerCase()]?'فعل شاذ: احفظه زي ما هو.':STEM[$('#vIn').value.trim().toLowerCase()]?'فعل بيغيّر الحرف مع du و er.':'فعل منتظم (على حسب القاعدة). لو الفعل شاذ ومش في القايمة، اتأكد من قاموس.'}</p>`;addXP(1,'grammar')};
$('#vIn').onkeydown=e=>{if(e.key==='Enter')$('#vGo').click()};
let ag=null;const nouns=()=>ALL.filter(w=>w[4]);
$('#agGo').onclick=()=>{ag={s:0,n:0,end:Date.now()+60000,w:null};document.querySelectorAll('[data-ag]').forEach(b=>b.disabled=false);agNext();ag.t=setInterval(()=>{const l=Math.ceil((ag.end-Date.now())/1000);$('#agS').textContent=`${ag.s} صح · ${l} ثانية`;if(l<=0)agEnd()},250)};
function agNext(){ag.w=pick(nouns(),1)[0];$('#agW').textContent=bare(ag.w);$('#agM').textContent=ag.w[2]}
function agEnd(){clearInterval(ag.t);document.querySelectorAll('[data-ag]').forEach(b=>b.disabled=true);const best=Math.max(S.agBest||0,ag.s);const nw=ag.s>(S.agBest||0);S.agBest=best;$('#agW').textContent=ag.s+' صح من '+ag.n;$('#agM').textContent=nw?'رقم قياسي جديد!':'أحسن رقم ليك: '+best;addXP(Math.min(15,ag.s),'artikel');ag=null}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ag]');if(!b||!ag)return;ag.n++;const ok=b.dataset.ag===ag.w[4];if(ok)ag.s++;else toast(ag.w[4]+' '+bare(ag.w));$('#agW').style.color=ok?'var(--ok)':'var(--red)';setTimeout(()=>{$('#agW').style.color='';if(ag)agNext()},250)});

/* ===== exams ===== */
function rExam(){$('#goethe').innerHTML=GOETHE;$('#exHist').innerHTML=S.exams.length?'<h3>نتايجك</h3>'+S.exams.slice(-8).reverse().map(x=>`<div class="row" style="margin:6px 0"><span class="note" style="width:110px">${esc(x.d)} · ${esc(x.k)}</span><div class="bar" style="flex:1"><i style="width:${x.p}%;${x.p>=70?'background:var(--ok)':''}"></i></div><b style="width:44px">${x.p}%</b></div>`).join(''):'<p class="note">لسه ما امتحنتش. أول امتحان آخر الشهر، أو دلوقتي لو حابب تعرف مستواك.</p>'}
$('#exGo').onclick=()=>{const done=L.map((l,i)=>i).filter(i=>i<=curIdx());const pool=ALL.filter(w=>done.includes(w.li));const qs=pick(pool,16).map(w=>qWord(w,pool.length>4?pool:ALL,['mean','rev','lis','art','type']));pick(done.flatMap(i=>L[i].s),4).forEach(s=>qs.push(qOrder(s)));
 startSession('الامتحان الشهري',shuf(qs),p=>{S.exams.push({d:TODAY,p,k:'شهري'});addXP(20+Math.round(p/5),'exam');return p>=70?'ناجح! كمّل على المحطات الجاية.':'ارجع راجع الدروس اللي فيها أغلب أخطائك، وامتحن تاني بعد أسبوع.'})};
const mkMc=(x,aud)=>({k:'mc',p:aud?`<div class="qp">${esc(x[1])}</div><div class="row">${sayBtn(x[0],'')}<span class="note">اسمع الإعلان (تقدر تعيده)</span></div>`:`<div class="card ltr" style="background:var(--soft);border:0;font-size:17px">${esc(x[0])}</div><div class="qp">${esc(x[1])}</div>`,say:aud?x[0]:null,o:x[2],a:x[2][x[3]]});
$('#gHoer').onclick=()=>startSession('Goethe A1: Hören',HOER.map(x=>{const q=mkMc(x,1);q.o=shuf(q.o);q.sk='listen';q.mute=1;return q}),(p,t)=>{pushSkills(t,'goethe');S.exams.push({d:TODAY,p,k:'Hören'});addXP(10,'exam');return'في الامتحان الحقيقي بتسمع كل حاجة مرتين بالظبط.'});
$('#gLes').onclick=()=>startSession('Goethe A1: Lesen',LESEN.map(x=>{const q=mkMc(x);q.o=shuf(q.o);q.sk='read';return q}),(p,t)=>{pushSkills(t,'goethe');S.exams.push({d:TODAY,p,k:'Lesen'});addXP(10,'exam');return'اقرا السؤال الأول وبعدين دوّر على المعلومة في النص.'});

/* ===== life ===== */
function rLife(){$('#road').innerHTML=ROAD.map(r=>`<div class="tl"><div class="t">${esc(r[0])}</div><div class="dot"></div><div class="c"><b>${esc(r[1])}</b><p class="note" style="margin:2px 0 0">${esc(r[2])}</p></div></div>`).join('');
 $('#phr').innerHTML=PHR.map(p=>`<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)"><span class="pill">${esc(p[0])}</span><div style="flex:1"><div class="ltr" style="font-weight:600">${esc(p[1])}</div><small class="note">${esc(p[2])}</small></div>${sayBtn(p[1])}</div>`).join('');
 $('#offi').innerHTML=OFFI.map(o=>`<a class="vid" href="${o[2]}" target="_blank" rel="noopener"><span style="flex:1"><b>${esc(o[0])}</b><small>${esc(o[1])}</small></span></a>`).join('')}

/* ===== progress ===== */
function week(){const days=[];for(let i=6;i>=0;i--)days.push(addD(TODAY,-i));const g=k=>days.reduce((a,d)=>a+((S.log[d]||{ex:{}}).ex[k]||0),0);
 return{days,act:days.filter(d=>(S.log[d]||{}).xp>0).length,min:days.reduce((a,d)=>a+Math.round(((S.log[d]||{}).sec||0)/60)+((S.log[d]||{}).man||0),0),words:Object.values(S.learned).filter(d=>days.includes(d)).length,rev:g('review'),speak:g('speak')+g('dialog')*5,vid:g('video'),xp:days.reduce((a,d)=>a+((S.log[d]||{}).xp||0),0)}}
function report(){const w=week();const last=S.exams.slice(-1)[0];return`تقرير الأسبوع رقم ${Math.ceil(planDay()/7)} (${w.days[0]} → ${TODAY})
1) أيام المذاكرة: ${w.act} / 6
2) الدقايق: ${w.min}
3) كلمات جديدة: ${w.words} · مراجعات: ${w.rev}
4) جمل قلتها بصوتي: ${w.speak}
5) فيديوهات: ${w.vid}
6) اختبارات الأسبوع: ${skTxt(wkSk())}
مستواك: ${lvLabel()} · المحطة الحالية: ${curIdx()+1}. ${L[curIdx()].t} · نقاط الأسبوع: ${w.xp}
${last?'آخر امتحان: '+last.p+'% ('+last.k+')':'لسه ما امتحنتش'}
أصعب حاجة: ${S.hard||'—'}`}
function rProg(){const totMin=Object.values(S.log).reduce((a,d)=>a+Math.round(d.sec/60)+(d.man||0),0),mast=Object.values(S.srs).filter(c=>c.i>=21).length;
 $('#kp').innerHTML=[[streak(),'سلسلة الأيام'],[S.xp,'إجمالي النقاط'],[learnedN(),'كلمة اتعلمتها'],[mast,'كلمة ثبتت (3 أسابيع+)'],[Math.round(totMin/6)/10+' س','ساعات المذاكرة'],[Object.values(S.done).filter(p=>p>=70).length+' / '+L.length,'محطات خلصت']].map(k=>`<div><b>${k[0]}</b><span>${k[1]}</span></div>`).join('');
 const d14=[];for(let i=13;i>=0;i--)d14.push(addD(TODAY,-i));const mx=Math.max(S.goal,...d14.map(d=>(S.log[d]||{}).xp||0));
 $('#xpBars').innerHTML=d14.map(d=>{const x=(S.log[d]||{}).xp||0;return`<div title="${d}: ${x}"><span>${x||''}</span><i class="${x>=S.goal?'g':''}" style="height:${x/mx*80}%"></i><span>${+d.slice(8)}</span></div>`}).join('');
 const cells=[];for(let i=55;i>=0;i--){const d=addD(TODAY,-i),x=S.log[d],m=x?Math.round(x.sec/60)+(x.man||0):0;cells.push(`<i class="${m>=60?'l3':m>=25?'l2':x&&x.xp?'l1':''} ${d===TODAY?'td':''}" title="${d}: ${m} د"></i>`)}$('#heat').innerHTML=cells.join('');
 const sk=[['السماع',tot('video')*5+tot('dictation')*2+tot('numbers')+tot('listen')*3],['الكلام',tot('speak')*2+tot('dialog')*8],['القراءة والكلمات',tot('review')+tot('lesson')*10],['الكتابة',tot('write')*15+tot('artikel')*2]];const sm=Math.max(50,...sk.map(s=>s[1]));
 $('#skills').innerHTML=sk.map(s=>`<div class="row" style="margin:6px 0"><span style="width:130px">${s[0]}</span><div class="bar b" style="flex:1"><i style="width:${s[1]/sm*100}%"></i></div><b style="width:40px">${s[1]}</b></div>`).join('')+'<p class="note">الشريط الأقصر هو المهارة اللي محتاجة وقت أكتر الأسبوع ده.</p>';
 rLeague();$('#badges').innerHTML=BADGES.map(b=>`<div class="badge ${S.badges?.[b[0]]?'on':''}"><b>${esc(b[1])}</b>${esc(b[2])}</div>`).join('');
 $('#report').textContent=report();$('#hard').value=S.hard||'';$('#startD').value=S.start;$('#goalSel').value=String(S.goal);loadV()}
$('#hard').onchange=()=>{S.hard=$('#hard').value.slice(0,200);save();rProg()};
$('#goalSel').onchange=()=>{S.goal=+$('#goalSel').value;save();head()};
$('#voiceSel').onchange=()=>{S.voice=$('#voiceSel').value;save();speak('Hallo! Ich bin deine Stimme.')};
$('#startD').onchange=()=>{if($('#startD').value){S.start=$('#startD').value;save()}};
$('#copyRep').onclick=()=>copyT(report());
const dump=()=>JSON.stringify(S);
$('#expCopy').onclick=()=>copyT(dump());
$('#expFile').onclick=()=>{let fr=true;try{fr=window.top!==window}catch(e){}if(fr)return toast('التنزيل مش متاح جوه Claude: استخدم "انسخ النسخة"، أو افتح ملف الموقع على جهازك');try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([dump()],{type:'application/json'}));a.download='deutsch-haus-'+TODAY+'.json';a.click();toast('اتنزل الملف')}catch(e){toast('التنزيل مش متاح هنا، استخدم انسخ النسخة')}};
function imp(t){try{const x=JSON.parse(t);if(!x||typeof x!=='object'||!x.log)throw 0;S={...S,...x};save();head();rProg();toast('اترجع تقدمك')}catch(e){toast('الملف ده مش نسخة صالحة')}}
$('#impFile').onchange=async e=>{const f=e.target.files[0];if(f)imp(await f.text())};$('#impGo').onclick=()=>imp($('#impTxt').value);

/* ===== v3: freeze, stories, bank, dict, drills, placement, cert, league, reminder, features ===== */
{const y=addD(TODAY,-1),y2=addD(TODAY,-2);if(!on(y)&&on(y2)&&(S.fz||0)>0){S.frozen=S.frozen||{};S.frozen[y]=1;S.fz--;save();setTimeout(()=>toast('امبارح ما ذاكرتش، فاستخدمنا تجميد السلسلة. سلسلتك لسه شغالة!'),1500)}}
let stI=-1;
function rStories(){const ci=curIdx();$('#stList').innerHTML=STORIES.map((st,i)=>{const open=st.li<=ci+1||S.done[st.li-1]>=70;return`<button class="unit ${S.stories?.[i]?'ok':''}" style="min-height:0" data-st="${i}" ${open?'':'disabled'}><b>${i+1}. ${esc(st.t)}</b><small>${open?(S.stories?.[i]?'خلّصتها ✓':'جاهزة'):'بتتفتح عند محطة '+st.li}</small></button>`}).join('');if(stI>=0)stDraw()}
function stDraw(){const st=STORIES[stI];$('#stBox').innerHTML=`<div class="row" style="justify-content:space-between"><h2>${esc(st.t)}</h2><button id="stAll">اسمع القصة كلها</button></div><label class="row note"><input type="checkbox" id="stTr" style="width:20px;min-height:20px"> ورّيني الترجمة</label>`+st.de.map((d,i)=>`<div style="padding:8px 0;border-bottom:1px solid var(--line);cursor:pointer" data-say="${esc(d)}"><div class="de" style="font-size:17px">${esc(d)}</div><small class="tr" hidden>${esc(st.ar[i])}</small></div>`).join('')+`<h3 style="margin-top:12px">فهمت؟</h3><button class="red" id="stQ">جاوب الأسئلة</button>`}
$('#stList').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(b){stI=+b.dataset.st;stDraw()}});
$('#stBox').addEventListener('change',e=>{if(e.target.id==='stTr')document.querySelectorAll('#stBox .tr').forEach(x=>x.hidden=!e.target.checked)});
$('#stBox').addEventListener('click',async e=>{if(e.target.id==='stAll'){for(const d of STORIES[stI].de){await speak(d);await new Promise(r=>setTimeout(r,400))}}
 if(e.target.id==='stQ'){const st=STORIES[stI],i=stI;const qs=st.q.map(x=>({k:'mc',p:`<div class="qp">${esc(x[0])}</div>`,o:shuf(x[1]),a:x[1][x[2]]}));qs.push(qOrder(pick(st.de.filter(d=>d.split(' ').length<=8),1)[0]||st.de[0]));
  startSession('قصة: '+st.t,qs,p=>{S.stories=S.stories||{};S.stories[i]=Math.max(S.stories[i]||0,p);addXP(10,'story');return 'اقرا القصة تاني بصوت عالي من غير ترجمة.'})}});
function bankRows(){const q=($('#bankQ').value||'').trim().toLowerCase(),f=$('#bankF').value;return Object.keys(S.learned).filter(byId).map(id=>{const w=byId(id),c=id.startsWith('c');return{id,de:c?w.de:w[0],ar:c?w.ar:w[2],c,k:S.srs[id]||{}}}).filter(r=>(!q||r.de.toLowerCase().includes(q)||r.ar.includes(q))&&(f==='all'||(f==='hard'&&(r.k.e<2.2||r.k.h))||(f==='new'&&(r.k.n||0)<2)||(f==='strong'&&r.k.i>=21)))}
function rBank(){const rs=bankRows();$('#wbank').innerHTML=rs.length?`<table>${rs.map(r=>`<tr><td class="de" style="font-size:15px">${esc(r.de)}</td><td>${esc(r.ar)}</td><td class="note" style="white-space:nowrap">${r.k.d>TODAY?'بعد '+Math.round((parseD(r.k.d)-parseD(TODAY))/864e5)+' يوم':'النهارده'}</td><td style="white-space:nowrap">${sayBtn(r.de)}<button class="ic gh" data-hard="${r.id}" aria-label="صعبة" title="رجّعها النهارده">↺</button>${r.c?`<button class="ic gh" data-del="${r.id}" aria-label="امسح">✕</button>`:''}</td></tr>`).join('')}</table>`:'<p class="note">مفيش كلمات هنا لسه.</p>'}
$('#bankQ').oninput=rBank;$('#bankF').onchange=rBank;
$('#wbank').addEventListener('click',e=>{const h=e.target.closest('[data-hard]');if(h){const c=S.srs[h.dataset.hard];c.d=TODAY;c.h=1;c.e=Math.max(1.3,c.e-.2);save();rBank();head();toast('هترجعلك في مراجعة النهارده')}const d=e.target.closest('[data-del]');if(d){const id=d.dataset.del;S.custom=S.custom.filter(c=>c.id!==id);delete S.learned[id];delete S.srs[id];save();rBank();head()}});
$('#ankiExp').onclick=()=>copyT(bankRows().map(r=>r.de.replace(/\t/g,' ')+'\t'+r.ar.replace(/\t/g,' ')).join('\n')).then(()=>toast('اتنسخ. في Anki: File ← Import والصق في ملف txt'));
const dictDraw=()=>{const w=$('#dictIn').value.trim();$('#dictOut').innerHTML=w?DICTS.map(d=>`<a class="vid" href="${d[1](w)}" target="_blank" rel="noopener"><span style="flex:1"><b>${esc(d[0])}</b><small class="ltr">${esc(w)}</small></span></a>`).join(''):''};
$('#dictIn').oninput=dictDraw;$('#dictSay').onclick=()=>{const w=$('#dictIn').value.trim();if(w)speak(w)};
$('#gdGo').onclick=()=>startSession('تمرين قواعد',pick(GD,10).map(g=>({k:'mc',p:`<div class="qp ltr">${esc(g[0])}</div><div class="note">اختار الكلمة اللي تكمّل الجملة</div>`,o:shuf(g[1]),a:g[2],ltr:1,w:[g[0].replace('___',g[2]),'',g[3]]})),p=>{addXP(10,'grammar',10);S.exams.push({d:TODAY,p,k:'قواعد'});return p>=70?'قواعدك ماشية كويس.':'ارجع لصفحة القواعد واقرا الجزء اللي غلطت فيه.'});
$('#plGo').onclick=()=>{const qs=PLACE.map((x,i)=>{const others=pick(PLACE.filter(y=>y!==x),3).map(y=>y[1]);return{k:'mc',p:`<div class="qp">يعني إيه: <span class="de" style="font-size:24px">${esc(x[0])}</span></div><div class="note">لو مش عارف اختار "مش عارف" بصراحة</div>`,say:x[0],o:[...shuf([x[1],...others]),'مش عارف'],a:x[1],lvl:i}});
 startSession('حدد مستواك',qs,p=>{const n=Math.round(p/100*PLACE.length);const unit=n>=12?13:n>=9?11:n>=6?7:n>=4?4:0;for(let i=0;i<unit;i++){S.done[i]=Math.max(S.done[i]||0,70);L[i].w.forEach(w=>learnWord(w.id))}save();return unit?`عرفت ${n} من ${PLACE.length}. فتحنالك لحد محطة ${unit+1} (${L[unit].t}) وكلمات اللي قبلها دخلت المراجعة.`:'هنبدأ من الأول خالص، وده أحسن.'})};
function rLeague(){const wk=o=>{let x=0;for(let i=0;i<7;i++)x+=(S.log[addD(TODAY,-(i+o*7))]||{}).xp||0;return x};const ws=[0,1,2,3].map(wk),best=Math.max(...Object.keys(S.log).length?[...Array(12)].map((_,o)=>wk(o)):[0]);const t=ws[0],l=ws[1];
 $('#league').innerHTML=`<div class="kp"><div><b>${t}</b><span>نقاط الأسبوع ده</span></div><div><b>${l}</b><span>الأسبوع اللي فات</span></div><div><b>${best}</b><span>أحسن أسبوع</span></div><div><b>${S.fz||0}</b><span>تجميد سلسلة معاك</span></div></div><p class="note" style="margin-top:8px">${t>l?'إنت بتكسب نفسك الأسبوع ده! كمّل.':'عشان تكسب الأسبوع اللي فات محتاج '+(l-t+1)+' نقطة كمان.'} كل 7 أيام ورا بعض بتكسب تجميد (لحد 2) يحمي سلسلتك لو فوّت يوم.</p>`}
const remLink=()=>{const[h,m]=($('#remT').value||'20:00').split(':');const d=TODAY.replace(/-/g,'');const st=d+'T'+h+m+'00',en=d+'T'+h+String(+m+30).padStart(2,'0').replace(/^([6-9]\d)$/,'59')+'00';return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('ألماني: دويتش هاوس')+'&details='+encodeURIComponent('افتح الموقع وخلّص خطة النهارده')+'&dates='+st+'/'+en+'&recur='+encodeURIComponent('RRULE:FREQ=DAILY')};
$('#remGo').onclick=()=>{const a=document.createElement('a');a.href=remLink();a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()};
function rFeat(){$('#cover').innerHTML='<thead><tr><th>المنصة</th><th>الميزة</th><th>عندنا؟</th><th>في الموقع / البديل</th></tr></thead><tbody>'+COVER.map(c=>`<tr><td><b>${esc(c[0])}</b></td><td>${esc(c[1])}</td><td style="font-weight:700;color:${c[2]==='✓'?'var(--ok)':c[2]==='≈'?'var(--blt)':'var(--red)'}">${c[2]}</td><td>${esc(c[3])}</td></tr>`).join('')+'</tbody>'}
/* ===== talk log ===== */
function tkDraw(){const t=S.talks||[];$('#tkLog').innerHTML=t.length?`<p class="note">${t.length} مكالمة/شات · ${t.reduce((a,x)=>a+x.m,0)} دقيقة كلام إجمالي</p>`+t.slice(-5).reverse().map(x=>`<div class="note">${esc(x.d)} · ${esc(x.w)} · ${x.m} د${x.n?' · '+esc(x.n):''}</div>`).join(''):'<p class="note">لسه ما سجلتش. أول مكالمة بتبقى الأصعب، وبعدها كله سهل.</p>'}
$('#tkSave').onclick=()=>{const m=Math.max(0,Math.min(300,+$('#tkMin').value||0));if(!m)return toast('اكتب عدد الدقايق');S.talks=S.talks||[];S.talks.push({d:TODAY,w:$('#tkWhere').value,m,n:$('#tkNote').value.trim().slice(0,120)});lg(TODAY).man=(lg(TODAY).man||0)+m;
 if($('#tkNote').value.trim()&&/[a-zäöüß]/i.test($('#tkNote').value)){}addXP(Math.min(40,10+m),'talk');lg(TODAY).ex.speak=(lg(TODAY).ex.speak||0)+Math.ceil(m/2);save();$('#tkMin').value='';$('#tkNote').value='';tkDraw();toast('برافو! المكالمات بتتحسب في تقريرك')};

/* ===== AI teacher (Gemini, user's own key, stored only in this browser) ===== */
const KK='de-hub-aikey';const getKey=()=>{try{return localStorage.getItem(KK)||''}catch(e){return''}};
S.ai=S.ai||[];
const aiSys=()=>{const lv=$('#aiLv').value,m=$('#aiMode').value;const base=`إنت مدرّس ألماني صبور وبتشجّع، لطالب مصري اسمه أحمد مستواه ${lv} وهدفه يعيش ويشتغل في ألمانيا. اكتب الشرح دايمًا بالعربي المصري البسيط، والألماني على قد مستوى ${lv} بالظبط (جمل قصيرة في A1). لو استخدمت مصطلح إنجليزي أو ألماني صعب فسّره بالعربي.`;
 const fmt=` لو أحمد كتب ألماني فيه غلط: ابدأ بسطر "✏️ التصحيح:" فيه الجملة الصح، وبعدها سطر واحد بالعربي يشرح القاعدة. لو مفيش غلط قول "✓ مظبوط". وبعدين كمّل.`;
 return base+({work:fmt+' أحمد شغال في المشتريات (Einkauf) وبيستخدم SAP MM. العب معاه دور واقعي بالألماني بس: مورّد بيبعت عرض سعر، أو زميل بيسأل عن حالة طلب (in Bearbeitung، freigegeben، storniert)، أو مكالمة تفاوض على السعر ومعاد التسليم. استخدم مصطلحات SAP الألماني زي Bestellanforderung وWareneingang. في الأول قول الموقف بالعربي في سطر.',chat:fmt+' كلّمه بالألماني عن حياته اليومية واسأل سؤال واحد بس في كل رد، وتحته ترجمة عربي بين قوسين.',role:fmt+' اختار موقف من يوم عادي في ألمانيا (Bürgeramt، شقة، دكتور، بنك، سوبر ماركت، جيران) وإنت تلعب الطرف التاني بالألماني بس، وأحمد يرد. في الأول قول الموقف بالعربي في سطر.',correct:' أحمد هيبعتلك نص ألماني. اكتب النسخة المصححة كاملة، وبعدها قايمة بكل غلطة: الغلط ← الصح ← السبب بالعربي، وفي الآخر درجة من 10 ونصيحة واحدة.',explain:' أحمد هيسألك عن قاعدة أو كلمة. اشرح بالعربي في 5 سطور بالكتير مع 3 أمثلة ألماني وترجمتها، وفي الآخر سؤال صغير يختبر فهمه.'})[m]};
function aiDraw(){const k=getKey();$('#aiState').textContent=k?'شغال':'محتاج مفتاح';$('#aiState').style.background=k?'var(--okbg)':'var(--badbg)';$('#aiSetup').open=!k;
 $('#aiBox').innerHTML=S.ai.length?S.ai.map(m=>`<div class="msg ${m.r==='user'?'me':''}" style="white-space:pre-wrap" dir="auto">${esc(m.t)}${m.r==='model'&&/[äöüßA-Za-z]{3}/.test(m.t)?`<div class="row" style="margin-top:4px">${sayBtn(m.t.split('\n').filter(l=>/[A-Za-zäöüß]{3}/.test(l)&&!/[؀-ۿ]/.test(l)).join(' ').slice(0,300)||m.t.slice(0,200))}</div>`:''}</div>`).join(''):`<p class="note">${getKey()?'ابدأ بأي جملة، مثلًا: Hallo! Ich heiße Ahmed.':'شغّل المدرّس من فوق الأول، أو استخدم زرار "انسخها لـ Claude".'}</p>`;$('#aiBox').scrollTop=1e6}
$('#aiSave').onclick=()=>{const k=$('#aiKey').value.trim();if(!/^AIza[\w-]{20,}$/.test(k))return toast('المفتاح شكله مش مظبوط، لازم يبدأ بـ AIza');try{localStorage.setItem(KK,k)}catch(e){}$('#aiKey').value='';aiDraw();toast('اتحفظ في متصفحك بس')};
$('#aiDel').onclick=()=>{try{localStorage.removeItem(KK)}catch(e){}aiDraw();toast('المفتاح اتمسح')};
$('#aiNew').onclick=()=>{S.ai=[];save();aiDraw()};
$('#aiMode').onchange=()=>{S.ai=[];save();aiDraw();if(getKey()&&$('#aiMode').value!=='correct'&&$('#aiMode').value!=='explain')aiSend('ابدأ.',true)};
async function aiSend(text,hidden){const k=getKey();if(!text.trim())return;if(!k){toast('محتاج مفتاح Gemini الأول، أو انسخ المحادثة لـ Claude');$('#aiSetup').open=true;return}
 if(!hidden)S.ai.push({r:'user',t:text});aiDraw();$('#aiGo').disabled=true;const wait=document.createElement('p');wait.className='note';wait.textContent='المدرّس بيكتب…';$('#aiBox').appendChild(wait);
 const contents=(hidden?[...S.ai,{r:'user',t:text}]:S.ai).slice(-20).map(m=>({role:m.r,parts:[{text:m.t}]}));
 try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent($('#aiModel').value.trim()||'gemini-flash-latest')+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':k},body:JSON.stringify({systemInstruction:{parts:[{text:aiSys()}]},contents,generationConfig:{temperature:0.7,maxOutputTokens:900}})});
  const j=await r.json();if(!r.ok)throw new Error(r.status===429?'وصلت للحد المجاني، استنى دقيقة وجرّب تاني.':r.status===400||r.status===403?'المفتاح أو اسم الموديل مش مظبوط: '+((j.error||{}).message||'').slice(0,120):'حصلت مشكلة ('+r.status+')');
  const out=((j.candidates||[])[0]?.content?.parts||[]).map(p=>p.text||'').join('').trim()||'(مفيش رد، جرّب تاني)';S.ai.push({r:'model',t:out});S.ai=S.ai.slice(-40);addXP(3,$('#aiMode').value==='correct'?'write':'speak');save()}
 catch(e){S.ai.push({r:'model',t:'تنبيه: '+(e.message&&!/fetch/i.test(e.message)?e.message:'مقدرتش أوصل للمدرّس. لو فاتح الموقع جوه Claude ده طبيعي: افتحه من اللينك بتاعك أو من الملف. أو استخدم "انسخها لـ Claude".')})}
 $('#aiGo').disabled=false;aiDraw()}
$('#aiGo').onclick=()=>{const t=$('#aiIn').value;$('#aiIn').value='';aiSend(t)};$('#aiIn').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#aiGo').click()}};
$('#aiMic').onclick=async e=>{const g=await listen(e.currentTarget);if(g===null)return toast('الميكروفون مش متاح هنا، اكتب');if(g)$('#aiIn').value=g.split(' | ')[0]};
$('#aiCopy').onclick=()=>copyT(aiSys()+'\n\n'+(S.ai.length?S.ai.map(m=>(m.r==='user'?'أحمد: ':'المدرّس: ')+m.t).join('\n'):'ابدأ معايا.')).then(()=>toast('اتنسخ: الصقه في محادثة جديدة مع Claude'));
document.addEventListener('click',e=>{if(e.target.id==='wAI'){$('#aiMode').value='correct';S.ai=[];location.hash='chat';setTimeout(()=>aiSend('صحّحلي النص ده ('+WT[wi].t+'):\n'+$('#wText').value),300)}});

