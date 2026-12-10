L.forEach((l,i)=>{l.lv=l.lv||'A1';l.w.forEach((w,j)=>{w.id=i+'-'+j;w.li=i})});
const ALL=L.flatMap(l=>l.w);
const byId=id=>id.startsWith('c')?(S.custom.find(c=>c.id===id)||null):ALL.find(w=>w.id===id);
const bare=w=>w[0].replace(/^(der|die|das) /,'');
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuf(a).slice(0,n);
const addD=(s,n)=>{const d=parseD(s);d.setDate(d.getDate()+n);return ymd(d)};

let S={v:2,start:TODAY,goal:50,xp:0,log:{},learned:{},srs:{},custom:[],done:{},writes:[],exams:[],hard:'',voice:'',rate:0.9};
const K='de-hub-v2';
try{const x=JSON.parse(localStorage.getItem(K)||'null');if(x)S={...S,...x};else{const o=JSON.parse(localStorage.getItem('de-coach-v1')||'null');if(o&&o.heard){S.start=o.start||TODAY;for(const id in o.heard){S.learned[id]=o.heard[id];S.srs[id]={d:TODAY,i:0,e:2.5,n:0}}}}}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const lg=d=>S.log[d]||(S.log[d]={xp:0,sec:0,ex:{},man:0});
const tot=k=>Object.values(S.log).reduce((a,d)=>a+(d.ex[k]||0),0);
const on=k=>(S.log[k]||{}).xp>0||(S.frozen||{})[k];
const streak=()=>{let n=0,d=new Date();if(!on(ymd(d)))d.setDate(d.getDate()-1);while(on(ymd(d))){n++;d.setDate(d.getDate()-1)}return n};
const learnedN=()=>Object.keys(S.learned).length;
const dueIds=()=>Object.keys(S.srs).filter(id=>S.srs[id].d<=TODAY&&byId(id));
const planDay=()=>Math.max(1,Math.floor((parseD(TODAY)-parseD(S.start))/864e5)+1);
const curIdx=()=>{const i=L.findIndex((l,k)=>!(S.done[k]>=70));return i<0?L.length-1:i};
function addXP(n,kind,cnt=1){const d=lg(TODAY);const before=d.xp;d.xp+=n;S.xp+=n;d.ex[kind]=(d.ex[kind]||0)+cnt;save();
 if(before<S.goal&&d.xp>=S.goal){let m='وصلت لهدف النهارده! السلسلة بقت '+streak()+' يوم';if(streak()%7===0&&(S.fz||0)<2){S.fz=(S.fz||0)+1;m+=' وكسبت تجميد سلسلة';save()}toast(m)}
 const nb=BADGES.filter(b=>!S.badges?.[b[0]]&&b[3](S));if(nb.length){S.badges=S.badges||{};nb.forEach(b=>S.badges[b[0]]=TODAY);save();setTimeout(()=>toast('وسام جديد: '+nb[0][1]),1200)}
 head()}
function learnWord(id){if(!S.learned[id]){S.learned[id]=TODAY;S.srs[id]=S.srs[id]||{d:TODAY,i:0,e:2.5,n:0}}}

/* activity time: counts only while you are using the page */
let lastAct=Date.now();['click','keydown','pointerdown','scroll'].forEach(e=>addEventListener(e,()=>lastAct=Date.now(),{passive:true}));
setInterval(()=>{if(document.visibilityState==='visible'&&Date.now()-lastAct<90000){lg(TODAY).sec+=30;save()}},30000);

/* ===== audio ===== */
let voices=[];
const loadV=()=>{if(!('speechSynthesis'in window))return;voices=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang));const s=$('#voiceSel');if(s)s.innerHTML=voices.length?voices.map(v=>`<option ${v.name===S.voice?'selected':''}>${esc(v.name)}</option>`).join(''):'<option>صوت المتصفح الافتراضي</option>'};
if('speechSynthesis'in window){loadV();speechSynthesis.onvoiceschanged=loadV}
const slowOn=()=>$('#slow').checked;
function speak(text,o={}){return new Promise(res=>{if(!('speechSynthesis'in window)){toast('الصوت مش متاح في المتصفح ده، اقرا النطق المكتوب');return res()}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=o.lang||'de-DE';u.rate=o.rate||(slowOn()?0.62:S.rate);
 if(!o.lang){const v=voices.find(v=>v.name===S.voice)||voices[0];if(v)u.voice=v}else{const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith(o.lang.slice(0,2)));if(v)u.voice=v;else if(o.lang.startsWith('ar'))return res()}
 let done=false;const fin=()=>{if(!done){done=true;res()}};u.onend=fin;u.onerror=fin;setTimeout(fin,Math.max(3000,text.length*140));speechSynthesis.speak(u)})}
const spk='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';
const sayBtn=(t,cls='gh')=>`<button class="ic ${cls}" data-say="${esc(t)}" aria-label="اسمع">${spk}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say)});
const norm=s=>s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean);
const match=(t,h)=>{t=norm(t);h=norm(h);return{p:t.length?Math.round(t.filter(w=>h.includes(w)).length/t.length*100):0,miss:t.filter(w=>!h.includes(w))}};
/* mic */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let micOk=!!SR;
function listen(btn){return new Promise(res=>{if(!micOk)return res(null);const r=new SR();r.lang='de-DE';r.interimResults=false;r.maxAlternatives=3;let got='';
 const lbl=btn.textContent;btn.textContent='بسمعك… اتكلم';btn.disabled=true;
 r.onresult=e=>{got=[...e.results[0]].map(a=>a.transcript).join(' | ')};r.onerror=e=>{if(/not-allowed|service|audio/.test(e.error))micOk=false};
 r.onend=()=>{btn.textContent=lbl;btn.disabled=false;res(micOk?got:null)};try{r.start()}catch(e){micOk=false;btn.textContent=lbl;btn.disabled=false;res(null)}})}

/* ===== nav ===== */
const TABS=[['today','لوحتي'],['zero','من الصفر'],['path','المنهج'],['review','المراجعة'],['stories','القصص'],['listen','السماع'],['speak','النطق'],['chat','المحادثة'],['write','الكتابة'],['grammar','القواعد'],['exam','الامتحانات'],['progress','تقدمي'],['features','كل المميزات']];
function go(v){if(!TABS.some(t=>t[0]===v)&&v!=='session')v='today';document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));
 $('#nav').innerHTML=TABS.map(t=>`<a href="#${t[0]}" ${t[0]===v?'aria-current="page"':''}>${t[1]}${t[0]==='review'&&dueIds().length?`<i>${dueIds().length}</i>`:''}</a>`).join('');
 const r={today:rToday,path:rPath,review:rReview,listen:rListen,speak:rSpeak,chat:rChat,write:rWrite,grammar:rGram,exam:rExam,life:rLife,progress:rProg,zero:rZero,stories:rStories,features:rFeat}[v];if(r)r();scrollTo(0,0)}
addEventListener('hashchange',()=>{if(sess&&location.hash!=='#session'){sess=null}go(location.hash.slice(1))});
function head(){const d=lg(TODAY);$('#sStreak').textContent=streak();$('#sXp').textContent=d.xp+'/'+S.goal;$('#sDue').textContent=dueIds().length;$('#sWords').textContent=learnedN()}

/* ===== today ===== */
function rToday(){rDash();
 $('#todayDate').textContent=new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
 const d=lg(TODAY),ci=curIdx(),due=dueIds().length;
 const steps=[
  ['review',due?`راجع ${Math.min(due,30)} كلمة`:'مفيش مراجعة مستحقة','المراجعة الذكية: 10 دقايق','#review',due?(d.ex.review||0)>=Math.min(due+(d.ex.review||0),20):true],
  lvInfo().zero?['lesson',`درس ${ci+1}: ${L[ci].t}`,'اسمع الكلمات واعمل التمرين','#path',(d.ex.lesson||0)>=1]:['zero','المرحلة صفر: الحروف والأصوات','اسمع الحروف وأول 10 كلمات واعمل الاختبار','#zero',(d.ex.abc||0)>=1||(d.ex.test||0)>=1],
  ['listen','فيديو أو إملاء','من مكتبة السماع، أو 5 جمل إملاء','#listen',(d.ex.video||0)+(d.ex.dictation||0)>=1],
  ['speak','5 جمل بصوتك','Shadowing أو حوار تمثيلي','#speak',(d.ex.speak||0)+(d.ex.dialog||0)*5>=5],
  ['write',planDay()%2?'كتابة قصيرة':'لعبة der/die/das','يوم كتابة ويوم أدوات',planDay()%2?'#write':'#grammar',(d.ex.write||0)+(d.ex.artikel||0)>=1]
 ];
 const n=steps.filter(s=>s[4]).length;$('#planPct').textContent=n+' من '+steps.length;
 $('#goalBar').style.width=Math.min(100,d.xp/S.goal*100)+'%';
 $('#plan').innerHTML=steps.map((s,i)=>`<a class="step ${s[4]?'done':''}" href="${s[3]}" style="color:inherit;text-decoration:none"><span class="n">${s[4]?'✓':i+1}</span><div><b>${esc(s[1])}</b><small>${esc(s[2])}</small></div></a>`).join('');
 const pool=ALL.filter(w=>!S.learned[w.id]);const wd=(pool.length?pool:ALL)[(planDay()*7)%(pool.length||ALL.length)];
 $('#wordDay').innerHTML=`<div class="note">كلمة النهارده</div><div class="row" style="gap:14px;margin-top:6px">${pic(wd[3],60)}<div style="flex:1"><div class="de">${wd[4]?`<span class="art ${wd[4]}">${wd[4]}</span>`+esc(bare(wd)):esc(wd[0])}</div><div><span class="pr">${esc(wd[1])}</span> · ${esc(wd[2])}</div></div>${sayBtn(wd[0])}</div>`;
 const m=Math.round(d.sec/60)+(d.man||0);$('#timeToday').textContent=`النهارده: ${m} دقيقة (${Math.round(d.sec/60)} على الموقع + ${d.man||0} برّه).`;
 drawMetro();
 const lv=L[ci].lv;$('#metroTxt').textContent=`إنت في محطة ${ci+1} (${L[ci].t}) على خط ${lv}. خلّصت ${Object.values(S.done).filter(p=>p>=70).length} من ${L.length} محطة · اليوم رقم ${planDay()} في الخطة.`;
}
const lvC=lv=>lv==='B1'?'#e0a800':lv==='A2'?'#3b8be0':'#e2001a';
function drawMetro(){const s=$('#metroSvg');const W=s.clientWidth||700,H=s.clientHeight||170,n=L.length,ci=curIdx();
 const narrow=W<560,pad=narrow?30:62,rows=narrow||n>16?2:1,per=Math.ceil(n/rows);let g='';const pts=L.map((l,i)=>{const r=Math.floor(i/per),k=i%per,dir=r%2?-1:1;const span=W-pad*2;const x=dir>0?W-pad-k*span/(per-1):pad+k*span/(per-1);const y=rows===1?H/2:(r===0?H*0.3:H*0.75);return[x,y]});
 for(let i=0;i<n-1;i++){const c=lvC(L[i+1].lv);g+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i+1][0]}" y2="${pts[i+1][1]}" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`}
 L.forEach((l,i)=>{const[x,y]=pts[i],ok=S.done[i]>=70;g+=`<a href="#path" data-open="${i}"><circle cx="${x}" cy="${y}" r="${i===ci?13:9}" fill="${ok?'#fff':'#0b2754'}" stroke="${lvC(l.lv)}" stroke-width="4"/>${ok?`<path d="M${x-4} ${y}l3 3 6-6" stroke="#138a4a" stroke-width="3" fill="none"/>`:''}</a>`;
  if(!narrow||i===ci)g+=`<text x="${x}" y="${y+(i%2?-22:32)}" fill="#c9d8fb" font-size="12" text-anchor="middle" font-family="IBM Plex Sans Arabic">${esc(l.t)}</text>`});
 const[tx,ty]=pts[ci];g+=`<g transform="translate(${tx-18},${ty-40})"><rect width="36" height="22" rx="6" fill="#ffcc00"/><rect x="5" y="5" width="11" height="8" rx="2" fill="#0b2754"/><rect x="20" y="5" width="11" height="8" rx="2" fill="#0b2754"/><path d="M18 22v6" stroke="#ffcc00" stroke-width="3"/></g>`;
 s.innerHTML=g}
const ro=new ResizeObserver(()=>{if($('#v-today').classList.contains('on'))drawMetro()});ro.observe($('#metroSvg'));
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){e.preventDefault();location.hash='path';setTimeout(()=>openLesson(+o.dataset.open),0)}});
$('#extraSave').onclick=()=>{const m=Math.max(0,Math.min(600,+$('#extraMin').value||0));if(!m)return;const d=lg(TODAY);d.man=(d.man||0)+m;const k=$('#extraKind').value;addXP(Math.min(30,Math.round(m/2)),k==='video'?'video':k==='talk'?'speak':'course',k==='talk'?Math.ceil(m/2):1);$('#extraMin').value='';rToday();toast('اتسجل '+m+' دقيقة')};

/* ===== path ===== */
let curL=0;
function rPath(){$('#pathList').hidden=false;$('#lessonView').hidden=true;const ci=curIdx();
 $('#units').innerHTML=L.map((l,i)=>{const p=S.done[i]||0;return`<button class="unit ${p>=70?'ok':i===ci?'cur':''}" data-ul="${i}"><span class="pill lv">${l.lv}</span><b>${i+1}. ${esc(l.t)}</b><small>${esc(l.goal)}</small><div class="bar" style="margin-top:8px"><i style="width:${p}%;${p>=70?'background:var(--ok)':''}"></i></div><small>${p?'أحسن نتيجة '+p+'%':i===ci?'محطتك دلوقتي':'لسه'}</small></button>`}).join('')+`<div class="unit" style="border-style:dashed"><span class="pill lv">B2</span><b>محطات B2</b><small>بتتضاف لما تخلّص B1. ابعت التقرير الأسبوعي وهنكمّل المنهج معاك.</small></div>`}
$('#units').addEventListener('click',e=>{const b=e.target.closest('[data-ul]');if(b)openLesson(+b.dataset.ul)});
function openLesson(i){curL=i;const l=L[i];$('#pathList').hidden=true;$('#lessonView').hidden=false;$('#lsLv').textContent=l.lv+' · محطة '+(i+1);
 $('#lsTitle').textContent=l.t;$('#lsGoal').textContent='هدف الدرس: '+l.goal+' اسمع كل كلمة وكررها بصوت عالي 3 مرات قبل التمرين.';
 $('#lsWords').innerHTML=l.w.map(w=>`<div class="w">${S.learned[w.id]?'<span class="pill" style="position:absolute;top:8px;left:8px;background:var(--okbg);color:var(--ok)">✓</span>':''}${pic(w[3])}<div class="de">${w[4]?`<span class="art ${w[4]}">${w[4]}</span>`+esc(bare(w)):esc(w[0])}</div><div class="pr">${esc(w[1])}</div><div>${esc(w[2])}</div><div class="row">${sayBtn(w[0])}</div></div>`).join('');
 const g=GT[i];$('#lsGram').innerHTML=g?`<b>${esc(g[0])}</b><p>${g[1]}</p><div class="row" style="background:var(--soft);padding:8px 12px;border-radius:12px"><span class="de" style="flex:1;font-size:16px">${esc(g[2])}</span>${sayBtn(g[2])}</div>`:'';
 $('#lsVids').innerHTML=l.v.map(v=>`<a class="vid" href="${v[1]}" target="_blank" rel="noopener"><span class="pl"><svg viewBox="0 0 24 24" width="20" height="20" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span><span><b>${esc(v[0])}</b><small>بيفتح في يوتيوب</small></span></a>`).join('')+`<div class="note">الجمل المهمة:</div>`+l.s.map(s=>`<div class="row"><span class="de" style="font-size:16px;flex:1">${esc(s)}</span>${sayBtn(s)}</div>`).join('');
 scrollTo(0,0)}
$('#backPath').onclick=rPath;
$('#playAll').onclick=async()=>{for(const w of L[curL].w){await speak(w[0]);await new Promise(r=>setTimeout(r,450))}};
$('#startPractice').onclick=()=>startSession('درس '+(curL+1)+': '+L[curL].t,lessonQs(curL),p=>{S.done[curL]=Math.max(S.done[curL]||0,p);if(p>=70&&!S.doneAt[curL])S.doneAt[curL]=TODAY;if(p>=70)L[curL].w.forEach(w=>learnWord(w.id));addXP(10+Math.round(p/10),'lesson');return p>=70?'الكلمات دخلت المراجعة الذكية. المحطة الجاية اتفتحت.':'محتاج 70% عشان تقفل المحطة. اسمع الكلمات تاني وجرّب.'});

/* ===== exercise engine ===== */
function qWord(w,pool,types){const t=pick(types.filter(t=>t!=='art'||w[4]).filter(t=>t!=='type'||bare(w).length<=14),1)[0];const others=pick(pool.filter(x=>x!==w&&x[2]!==w[2]),3);
 if(t==='mean')return{k:'mc',p:`<div class="row">${pic(w[3],56)}<span class="de" style="font-size:26px">${esc(w[0])}</span>${sayBtn(w[0])}</div><div class="note">يعني إيه؟</div>`,say:w[0],o:shuf([w,...others]).map(x=>x[2]),a:w[2],w};
 if(t==='rev')return{k:'mc',p:`<div class="qp">إزاي تقول: «${esc(w[2])}»؟</div>`,o:shuf([w,...others]).map(x=>x[0]),a:w[0],ltr:1,w};
 if(t==='lis')return{k:'mc',p:`<div class="qp">اسمع واختار اللي اتقال</div><div class="row">${sayBtn(w[0],'')}</div>`,say:w[0],o:shuf([w,...others]).map(x=>x[0]),a:w[0],ltr:1,w};
 if(t==='art')return{k:'mc',p:`<div class="qp">أداة الكلمة دي إيه؟</div><div class="row">${pic(w[3],56)}<span class="de" style="font-size:26px">${esc(bare(w))}</span><span class="note">(${esc(w[2])})</span></div>`,o:['der','die','das'],a:w[4],ltr:1,w};
 return{k:'type',p:`<div class="qp">اكتب بالألماني: «${esc(w[2])}»</div><div class="note">${w[4]?'اكتب الأداة كمان (der/die/das). ':''}مش لازم تكتب ä ö ü: ae oe ue تنفع.</div>`,a:w[0],w}}
const qOrder=s=>({k:'order',p:'<div class="qp">اسمع ورتّب الجملة</div><div class="row">'+sayBtn(s,'')+'</div>',say:s,a:s,t:shuf(s.split(' '))});
const qMatch=ws=>({k:'match',p:'<div class="qp">وصّل كل كلمة بمعناها</div>',ws:pick(ws,4)});
function lessonQs(i){const l=L[i],pool=ALL.filter(w=>w.li<=i+1);const qs=l.w.map(w=>qWord(w,pool.length>4?pool:ALL,['mean','rev','lis','art','type','art']));qs.push(qMatch(l.w));pick(l.s,2).forEach(s=>qs.push(qOrder(s)));return shuf(qs)}
let sess=null;
function startSession(title,qs,onEnd){sess={title,qs,i:0,first:0,seen:new Set(),onEnd,sel:null,checked:false,total:qs.length};location.hash='session';go('session');showQ()}
function showQ(){const s=sess,q=s.qs[s.i];$('#sTitle').textContent=s.title;$('#sCount').textContent=Math.min(s.i+1,s.qs.length)+' / '+s.qs.length;$('#sBar').style.width=(s.i/s.qs.length*100)+'%';
 s.sel=null;s.checked=false;$('#sFb').className='fb';$('#sCheck').textContent='اتأكد';$('#sCheck').disabled=true;
 let h=q.p;if(q.k==='mc')h+=`<div class="opts">${q.o.map((o,j)=>`<button class="opt" data-o="${j}" ${q.ltr?'dir="ltr"':''}>${esc(o)}</button>`).join('')}</div>`;
 if(q.k==='type')h+=`<input id="qIn" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false">`;
 if(q.k==='match'){q.got=0;q.miss=0;q.A=null;h+=`<div class="g2" style="gap:8px"><div class="opts" style="grid-template-columns:1fr">${shuf(q.ws).map(w=>`<button class="opt" dir="ltr" data-m="${w.id}" data-side="de">${esc(w[0])}</button>`).join('')}</div><div class="opts" style="grid-template-columns:1fr">${shuf(q.ws).map(w=>`<button class="opt" data-m="${w.id}" data-side="ar">${esc(w[2])}</button>`).join('')}</div></div>`}
 if(q.k==='say'){q.res=0;h+=sayBox()}
 if(q.k==='order'){q.built=[];h+=`<div class="tiles" id="built"></div><div class="tiles" id="bank" style="border:0">${q.t.map((t,j)=>`<button class="tile" data-t="${j}">${esc(t)}</button>`).join('')}</div>`}
 $('#qbox').innerHTML=h;if(q.say)setTimeout(()=>speak(q.say),250);const inp=$('#qIn');if(inp){inp.focus();inp.oninput=()=>{$('#sCheck').disabled=!inp.value.trim()}}}
$('#qbox').addEventListener('click',e=>{const s=sess;if(!s||s.checked)return;const q=s.qs[s.i];
 const o=e.target.closest('[data-o]');if(o){document.querySelectorAll('.opt').forEach(b=>b.setAttribute('aria-pressed',b===o));s.sel=q.o[+o.dataset.o];$('#sCheck').disabled=false;if(q.ltr&&q.k==='mc'&&q.o[0]!=='der'&&!q.mute)speak(s.sel)}
 const m=e.target.closest('[data-m]');if(m&&q.k==='match'&&!m.disabled){const side=m.dataset.side;if(side==='de')speak(m.textContent);const prev=q.A;if(!prev||prev.dataset.side===side){document.querySelectorAll('[data-side="'+side+'"]').forEach(b=>b.setAttribute('aria-pressed',b===m));q.A=m;return}
  if(prev.dataset.m===m.dataset.m){[prev,m].forEach(b=>{b.classList.add('right');b.disabled=true;b.removeAttribute('aria-pressed')});q.got++;q.A=null;if(q.got===q.ws.length){$('#sCheck').disabled=false;$('#sCheck').click()}}else{q.miss++;m.classList.add('wrong');setTimeout(()=>m.classList.remove('wrong'),500)}return}
 const t=e.target.closest('[data-t]');if(t){const inBank=t.parentElement.id==='bank';(inBank?$('#built'):$('#bank')).appendChild(t);q.built=[...$('#built').children].map(b=>b.textContent);$('#sCheck').disabled=!q.built.length}});
const eqDe=(a,b)=>norm(a).join(' ')===norm(b).join(' ');
function check(){const s=sess,q=s.qs[s.i];if(s.checked){s.i++;if(s.i>=s.qs.length)return endS();return showQ()}
 let ans=q.k==='mc'?s.sel:q.k==='type'?$('#qIn').value:q.k==='match'||q.k==='say'?'':q.built.join(' ');const ok=q.k==='say'?(q.res||0)>=60:q.k==='match'?q.miss===0:q.k==='mc'?ans===q.a:eqDe(ans,q.a);
 const key=s.qs[s.i];if(!s.seen.has(key)){s.seen.add(key);if(ok)s.first++;if(q.sk){const t=s.skt||(s.skt={});t[q.sk]=t[q.sk]||[0,0];t[q.sk][1]++;if(ok)t[q.sk][0]++}}
 if(!ok&&!key.re&&q.k!=='match'&&!s.noRe){s.qs.push({...key,re:1})}
 s.checked=true;if(q.k==='mc')document.querySelectorAll('.opt').forEach(b=>{const v=q.o[+b.dataset.o];if(v===q.a)b.classList.add('right');else if(v===ans)b.classList.add('wrong')});
 const w=q.w;$('#sFb').className='fb on '+(ok?'good':'bad');
 if(q.k==='say'){$('#sFb').innerHTML=ok?'<b style="color:var(--ok)">نطقك مفهوم!</b>':'<b style="color:var(--red)">محتاج تتمرّن على الجملة دي شوية.</b> '+sayBtn(q.a)}else if(q.k==='match'){$('#sFb').innerHTML=ok?'<b style="color:var(--ok)">صح كلهم من أول مرة!</b>':`<b>وصّلتهم كلهم، بس غلطت ${q.miss} مرة.</b>`}else $('#sFb').innerHTML=(ok?'<b style="color:var(--ok)">صح! عاش.</b>':`<b style="color:var(--red)">قرّبت. الصح:</b> <span class="de" style="font-size:17px">${esc(q.a)}</span>`)+(w?` <div class="row" style="margin-top:6px">${sayBtn(w[0])}<span class="de" style="font-size:16px">${esc(w[0])}</span> <span class="pr">${esc(w[1])}</span> · ${esc(w[2])}</div>`:` ${sayBtn(q.a)}`)+(!ok?'<div class="note">السؤال ده هيرجعلك في الآخر.</div>':'');
 if(!ok&&q.say)speak(q.a);$('#sCheck').textContent=s.i+1>=s.qs.length?'النتيجة':'كمّل';$('#sCheck').disabled=false}
$('#sCheck').onclick=check;
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&$('#v-session').classList.contains('on')&&!$('#sCheck').disabled){e.preventDefault();check()}});
function endS(){const s=sess;const p=Math.round(s.first/s.total*100);const msg=s.onEnd(p,s.skt||{});sess=null;
 $('#sBar').style.width='100%';$('#qbox').innerHTML=`<div style="text-align:center"><div class="big">${p}%</div><p>${p>=90?'ممتاز جدًا!':p>=70?'كويس جدًا!':'محتاج تراجع شوية.'} صح من أول مرة: ${s.first} من ${s.total}.</p><p class="note">${esc(msg||'')}</p></div>`;$('#sFb').className='fb';$('#sCheck').textContent='رجوع';$('#sCheck').disabled=false;$('#sCheck').onclick=()=>{$('#sCheck').onclick=check;history.back()}}
$('#quitS').onclick=()=>{sess=null;history.back()};

/* ===== review (SRS, SM-2 style) ===== */
let rq=[],rShow=false;
function rReview(){rq=shuf(dueIds()).slice(0,30);rShow=false;drawCard();rBank();$('#cInfo').textContent=S.custom.length?`زوّدت ${S.custom.length} كلمة من عندك.`:''}
function drawCard(){const n=dueIds().length;$('#rvInfo').textContent=n?n+' مستحقة':'خلصت';if(!rq.length){$('#rvBox').innerHTML=`<div class="flash"><div class="big">✓</div><p>مفيش مراجعة دلوقتي. ${learnedN()?'تعالى بكره.':'خلّص أول درس في المنهج والكلمات هتظهر هنا.'}</p><a class="btn" href="#path">روح للمنهج</a></div>`;head();return}
 const w=byId(rq[0]),c=rq[0].startsWith('c');const de=c?w.de:w[0],ar=c?w.ar:w[2],ex=c?w.ex:(L[w.li].s.find(s=>norm(s).some(x=>norm(bare(w)).includes(x)&&x.length>3))||'');
 $('#rvBox').innerHTML=`<div class="flash">${c?'':pic(w[3],60)}<div class="de">${esc(de)}</div>${rShow?`<div class="pr">${c?'':esc(w[1])}</div><div style="font-size:20px">${esc(ar)}</div>${ex?`<div class="ltr note">${esc(ex)}</div>`:''}`:'<div class="note">افتكر المعنى، وبعدين اكشف</div>'}<div class="row" style="justify-content:center">${sayBtn(de)}</div></div>`+
 (rShow?`<div class="grade"><button class="red" data-g="0">تاني<small>نسيتها</small></button><button class="gh" data-g="1">صعب<small>${ivTxt(rq[0],1)}</small></button><button data-g="2">كويس<small>${ivTxt(rq[0],2)}</small></button><button class="ok" data-g="3">سهل<small>${ivTxt(rq[0],3)}</small></button></div>`:`<div class="row" style="justify-content:center;margin-top:12px"><button id="reveal">اكشف المعنى</button></div>`);
 if(!rShow)speak(de)}
const nextIv=(c,g)=>g===0?0:g===1?Math.max(1,Math.round(c.i*1.2)):g===2?(c.n===0?1:c.n===1?3:Math.round(c.i*c.e)):(c.n===0?3:Math.round(Math.max(c.i,1)*c.e*1.4));
const ivTxt=(id,g)=>{const d=nextIv(S.srs[id],g);return d<1?'النهارده':d===1?'بكره':d<30?'بعد '+d+' يوم':'بعد '+Math.round(d/30)+' شهر'};
$('#rvBox').addEventListener('click',e=>{if(e.target.id==='reveal'){rShow=true;drawCard();return}const g=e.target.closest('[data-g]');if(!g)return;const gr=+g.dataset.g,id=rq.shift(),c=S.srs[id];
 const iv=nextIv(c,gr);c.e=Math.max(1.3,Math.min(2.8,c.e+[-.2,-.15,0,.15][gr]));if(gr===0){c.n=0;c.i=0;c.d=TODAY;rq.push(id)}else{c.n++;c.i=iv;c.d=addD(TODAY,iv)}
 addXP(gr?2:1,'review');rShow=false;drawCard()});
document.addEventListener('keydown',e=>{if(!$('#v-review').classList.contains('on')||e.target.tagName==='INPUT')return;if(e.key===' '&&$('#reveal')){e.preventDefault();rShow=true;drawCard()}else if(rShow&&'1234'.includes(e.key)){const b=document.querySelector(`[data-g="${+e.key-1}"]`);if(b)b.click()}});
$('#cAdd').onclick=()=>{const de=$('#cDe').value.trim(),ar=$('#cAr').value.trim();if(!de||!ar)return toast('اكتب الكلمة ومعناها');const id='c'+Date.now();S.custom.push({id,de,ar,ex:$('#cEx').value.trim()});S.learned[id]=TODAY;S.srs[id]={d:TODAY,i:0,e:2.5,n:0};addXP(2,'custom');['#cDe','#cAr','#cEx'].forEach(s=>$(s).value='');rReview();toast('اتضافت للمراجعة')};
let busOn=false;
$('#busGo').onclick=async()=>{const ids=Object.keys(S.learned).filter(byId);if(!ids.length)return toast('اتعلم كلمات الأول من المنهج');busOn=true;
 for(const id of shuf(ids).slice(0,40)){if(!busOn)break;const w=byId(id),c=id.startsWith('c'),de=c?w.de:w[0],ar=c?w.ar:w[2];$('#busNow').textContent=de;await speak(de);await new Promise(r=>setTimeout(r,2200));if(!busOn)break;$('#busNow').textContent=de+' = '+ar;await speak(ar,{lang:'ar-EG',rate:1});await new Promise(r=>setTimeout(r,600));await speak(de);await new Promise(r=>setTimeout(r,1200))}
 if(busOn)addXP(5,'listen');busOn=false};
$('#busStop').onclick=()=>{busOn=false;speechSynthesis&&speechSynthesis.cancel();$('#busNow').textContent=''};

/* ===== listen ===== */
const sentPool=()=>L.filter((l,i)=>i<=curIdx()).flatMap(l=>l.s).concat(HOER.map(h=>h[0]).slice(0,curIdx()>8?5:0));
let dk='';
function rListen(){S.vids=S.vids||{};
 $('#lib').innerHTML=['A1','A2','B1'].map(lv=>`<h3 style="margin-top:10px">${lv}</h3><div class="plan">`+LIB.filter(x=>x[0]===lv).map((x,j)=>{const k=x[1];return`<div class="vid"><span class="pl"><svg viewBox="0 0 24 24" width="20" height="20" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span><span style="flex:1"><a href="${x[3]}" target="_blank" rel="noopener"><b>${esc(x[1])}</b></a><small>${esc(x[2])}${S.vids[k]?` · شفته ${S.vids[k]} مرة`:''}</small></span><button class="gh" data-vid="${esc(k)}">شفته</button></div>`}).join('')+'</div>').join('');
 if(!dk)newDk()}
$('#lib').addEventListener('click',e=>{const b=e.target.closest('[data-vid]');if(!b)return;S.vids[b.dataset.vid]=(S.vids[b.dataset.vid]||0)+1;addXP(10,'video');rListen();toast('عاش! زوّد كلمة سمعتها في "المراجعة"')});
function newDk(){dk=pick(sentPool(),1)[0];$('#dkIn').value='';$('#dkRes').textContent=''}
$('#dkPlay').onclick=()=>speak(dk);$('#dkSlow').onclick=()=>speak(dk,{rate:0.6});$('#dkNew').onclick=()=>{newDk();speak(dk)};
const dkCheck=()=>{const v=$('#dkIn').value;if(!v.trim())return;const t=dk.split(' '),h=norm(v);let html=t.map(w=>{const ok=h.includes(norm(w)[0]);return`<span style="color:${ok?'var(--ok)':'var(--red)'};font-weight:600">${esc(w)}</span>`}).join(' ');const p=match(dk,v).p;
 $('#dkRes').innerHTML=`<b>${p}%</b> · <span class="ltr">${html}</span>`;addXP(p>=80?4:2,'dictation');if(p>=80)setTimeout(()=>{newDk();toast('جملة جديدة، دوس اسمع')},1800)};
$('#dkCheck').onclick=dkCheck;$('#dkIn').onkeydown=e=>{if(e.key==='Enter')dkCheck()};
let nNum=null;
$('#nPlay').onclick=()=>{nNum=Math.floor(Math.random()*(+$('#nRange').value+1));$('#nIn').value='';$('#nRes').textContent='';speak(String(nNum))};
$('#nCheck').onclick=()=>{if(nNum===null)return toast('دوس اسمع الأول');const ok=+$('#nIn').value===nNum;$('#nRes').innerHTML=ok?`<b style="color:var(--ok)">صح! ${nNum}</b>`:`<b style="color:var(--red)">الرقم كان ${nNum}</b>`;addXP(ok?2:1,'numbers');if(ok)setTimeout(()=>$('#nPlay').click(),900)};
$('#nIn').onkeydown=e=>{if(e.key==='Enter')$('#nCheck').click()};

/* ===== speak ===== */
let shL=0,shI=0;
function rSpeak(){$('#shLesson').innerHTML=L.map((l,i)=>`<option value="${i}" ${i===shL?'selected':''}>${i+1}. ${esc(l.t)}</option>`).join('')+'<option value="-1">جمل الحياة في ألمانيا</option>';shDraw();
 $('#pit').innerHTML=PIT.map(p=>`<details><summary>${esc(p[0])}</summary><p class="note">${esc(p[1])}</p><div class="row">${p[2].map(x=>`<button class="gh" data-say="${esc(x[0])}"><span class="ltr">${esc(x[0])}</span> <small>${esc(x[1])}</small></button>`).join('')}</div></details>`).join('')}
const shList=()=>shL<0?PHR.map(p=>p[1]):L[shL].s;
function shDraw(){const a=shList();shI%=a.length;$('#shT').textContent=a[shI];$('#shN').textContent=shL<0?PHR[shI][2]:'جملة '+(shI+1)+' من '+a.length;$('#shRes').textContent='';$('#shSelf').hidden=true}
$('#shLesson').onchange=()=>{shL=+$('#shLesson').value;shI=0;shDraw()};
$('#shListen').onclick=()=>speak(shList()[shI]);$('#shNext').onclick=()=>{shI++;shDraw()};
$('#shMic').onclick=async e=>{const got=await listen(e.currentTarget);if(got===null){$('#shSelf').hidden=false;$('#shRes').textContent='';return}
 const t=shList()[shI];const best=got.split(' | ').map(g=>({g,...match(t,g)})).sort((a,b)=>b.p-a.p)[0]||{p:0,g:'',miss:[]};
 $('#shRes').innerHTML=got?`<span class="big" style="font-size:30px;color:${best.p>=70?'var(--ok)':'var(--red)'}">${best.p}%</span><br>سمعتك بتقول: <span class="ltr">${esc(best.g)}</span>${best.miss.length?`<br>الكلمات اللي محتاجة شغل: <b class="ltr">${esc(best.miss.join(', '))}</b>`:''}`:'مسمعتش حاجة، قرّب من الميكروفون وجرّب تاني.';
 if(got)addXP(best.p>=70?3:1,'speak')};
$('#shSelf').onclick=e=>{const b=e.target.closest('[data-self]');if(!b)return;addXP(+b.dataset.self>=70?3:1,'speak');shI++;shDraw();toast('اتسجّل، الجملة اللي بعدها')};

/* ===== chat ===== */
let dI=-1,dS=0;
