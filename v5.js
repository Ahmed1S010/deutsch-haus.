/* ===== v5: stage zero, dashboard, skill tests (reading / listening / speaking) ===== */
S.sk=S.sk||{read:[],listen:[],speak:[]};S.st=S.st||{};S.doneAt=S.doneAt||{};S.tests=S.tests||[];

/* --- stage zero data --- */
const ABC=[['A','آ','Apfel','تفاحة'],['B','بيه','Brot','عيش'],['C','تسيه','Computer','كمبيوتر'],['D','ديه','Danke','شكرًا'],['E','إيه','Essen','أكل'],['F','إف','Familie','عيلة'],['G','جيه','Geld','فلوس'],['H','ها','Haus','بيت'],['I','إي','Idee','فكرة'],['J','يوت','ja','أيوه'],['K','كا','Kaffee','قهوة'],['L','إل','Liebe','حب'],['M','إم','Mutter','أم'],['N','إن','Name','اسم'],['O','أو','Obst','فاكهة'],['P','پيه','Post','بريد'],['Q','كو','Quark','جبنة طرية'],['R','إر','rot','أحمر'],['S','إس','Sonne','شمس'],['T','تيه','Tag','يوم'],['U','أو','Uhr','ساعة'],['V','فاو','Vater','أب'],['W','ڤيه','Wasser','مية'],['X','إكس','Taxi','تاكسي'],['Y','أوبسيلون','Yoga','يوجا'],['Z','تسيت','Zug','قطر'],['Ä','إيه مفتوحة','Käse','جبنة'],['Ö','أُو (شفايف مدورة)','Öl','زيت'],['Ü','إُو (شفايف مدورة)','Übung','تمرين'],['ß','إس-تسيت','Straße','شارع']];
const SOUNDS=[
['ch بعد a o u','خ','زي الخاء بالظبط.',['Buch','acht','Koch']],
['ch بعد e i ä ö ü','ش رفيعة','شين خفيفة من غير ما تدوّر شفايفك.',['ich','Milch','sprechen']],
['sch','ش','شين عادية.',['Schule','schön','Tisch']],
['sp / st في أول الكلمة','شب / شت','الـ s بتتقري ش.',['Sport','Straße','spielen']],
['ei','آي','دايمًا آي، مش إي.',['drei','mein','Arbeit']],
['ie','إي طويلة','عكس ei: بتتقري إي.',['vier','Liebe','sieben']],
['eu / äu','أوي','زي "أوي" بالمصري.',['neu','heute','Häuser']],
['w','ڤ','الـ w بتتقري ڤ.',['Wasser','wie','Woche']],
['v','ف','في أغلب الكلمات الـ v = ف.',['Vater','viel','vier']],
['z','تس','دايمًا تس.',['Zug','zehn','Zimmer']],
['s قبل حرف علة','ز','في أول الكلمة قبل حرف علة بتبقى ز.',['Sonne','sieben','Saft']],
['j','ي','الـ j بتتقري ي.',['ja','Januar','jung']],
['h بعد حرف علة','مدّ','مش بتتنطق، بس بتطوّل الصوت اللي قبلها.',['Uhr','gehen','Sohn']],
['r','غ خفيفة','من الزور، وفي آخر الكلمة بتقرب من "ا".',['rot','Brot','Vater']],
['-ig في الآخر','إش','في آخر الكلمة بتتقري إش.',['zwanzig','richtig','billig']],
['ä ö ü','أصوات جديدة','ä = إيه مفتوحة. ö = قول إيه وشفايفك مدورة. ü = قول إي وشفايفك مدورة.',['Käse','schön','fünf']]
];
const FIRST=[['Hallo','هالو','أهلا'],['ja','يا','أيوه'],['nein','ناين','لأ'],['Danke','دانكه','شكرًا'],['Bitte','بيته','من فضلك / العفو'],['Tschüss','تشوس','باي'],['ich','إيش','أنا'],['du','دو','إنت'],['gut','جوت','كويس'],['Wasser','ڤاسر','مية']];
const sayL=l=>l==='ß'?'Eszett':l==='Ä'?'Ä':l==='Y'?'Ypsilon':l;

/* --- extra A2 tasks for the level test --- */
const HOER2=[
['Liebe Fahrgäste, wegen einer Störung fährt dieser Zug nur bis Köln. Bitte steigen Sie dort um.','لازم الركاب يعملوا إيه؟',['يغيّروا القطر في كولونيا','ينزلوا دلوقتي','يستنوا ساعة'],0],
['Hallo, hier ist Frau Klein vom Jobcenter. Ihr Termin ist nicht am Montag, sondern am Dienstag um neun.','الميعاد بقى إمتى؟',['التلات الساعة 9','الاتنين الساعة 9','التلات الساعة 10'],0],
['Ich gehe nicht gern ins Fitnessstudio. Ich fahre lieber jeden Tag mit dem Fahrrad zur Arbeit.','بيعمل رياضة إزاي؟',['بيركب عجلة للشغل','بيروح الجيم','مش بيعمل رياضة'],0]
];
const LESEN2=[
['Wir suchen ab sofort eine Verkäuferin oder einen Verkäufer in Teilzeit (20 Stunden). Deutschkenntnisse B1 erforderlich. Bewerbung bitte per E-Mail.','الشغلانة دي محتاجة إيه؟',['ألماني B1','خبرة 5 سنين','عربية'],0],
['Hausordnung: Bitte bringen Sie den Müll nur zwischen 7 und 20 Uhr in den Hof. Glas gehört in den grünen Container.','الإزاز بيترمي فين؟',['في الصندوق الأخضر','في أي وقت في الحوش','في المطبخ'],0],
['Liebe Kursteilnehmer, am Freitag fällt der Kurs aus, weil die Lehrerin krank ist. Wir holen die Stunde am Samstag nach.','ليه الحصة اتلغت؟',['المدرّسة عيانة','عشان الإجازة','المكان مقفول'],0]
];

/* --- question builders tagged by skill --- */
const lvOf=i=>(L[i]||{}).lv||'A1';
const LVS=['A1','A2','B1'];
function wordsUpTo(i){return ALL.filter(w=>w.li<=i)}
function sentsUpTo(i){return L.slice(0,i+1).flatMap(l=>l.s)}
function qReadMean(w,pool){const o=pick(pool.filter(x=>x!==w&&x[2]!==w[2]),3);return{k:'mc',sk:'read',mute:1,p:`<div class="qp">اقرا (من غير صوت) واختار المعنى</div><div class="de" style="font-size:26px">${esc(w[0])}</div>`,o:shuf([w,...o]).map(x=>x[2]),a:w[2],w}}
function qGap(s,pool){const cand=pool.filter(w=>{const b=bare(w);return b.length>3&&!b.includes(' ')&&!b.includes('…')&&s.split(' ').some(t=>t.replace(/[.,!?]/g,'')===b)});
 if(!cand.length)return null;const w=pick(cand,1)[0],b=bare(w);const o=pick(pool.filter(x=>{const y=bare(x);return y!==b&&!y.includes(' ')&&y.length>2}),3).map(bare);if(o.length<3)return null;
 return{k:'mc',sk:'read',mute:1,ltr:1,p:`<div class="qp">اقرا الجملة وكمّل الكلمة الناقصة</div><div class="card ltr" style="background:var(--soft);border:0;font-size:18px">${esc(s.split(' ').map(t=>t.replace(/[.,!?]/g,'')===b?t.replace(b,'_____'):t).join(' '))}</div>`,o:shuf([b,...o]),a:b}}
function qLisMean(w,pool){const o=pick(pool.filter(x=>x!==w&&x[2]!==w[2]),3);return{k:'mc',sk:'listen',p:`<div class="qp">اسمع بس (من غير ما تقرا) واختار المعنى</div><div class="row">${sayBtn(w[0],'')}<span class="note">تقدر تعيدها</span></div>`,say:w[0],o:shuf([w,...o]).map(x=>x[2]),a:w[2],w}}
function qLisSent(s,pool){const o=pick(pool.filter(x=>x!==s),2);if(o.length<2)return null;return{k:'mc',sk:'listen',mute:1,ltr:1,p:`<div class="qp">اسمع الجملة واختار اللي اتقال بالظبط</div><div class="row">${sayBtn(s,'')}</div>`,say:s,o:shuf([s,...o]),a:s}}
function qSay(s){return{k:'say',sk:'speak',p:`<div class="qp">اسمع الجملة وقولها بصوتك</div><div class="card ltr" style="background:var(--soft);border:0;font-size:19px;text-align:center">${esc(s)}</div>`,say:s,a:s}}
function qTask(x,aud,sk){const q=mkMc(x,aud);q.o=shuf(q.o);q.sk=sk;q.mute=1;return q}

/* --- skill score store --- */
function pushSkills(t,src){const out={};for(const k of ['read','listen','speak']){if(t&&t[k]&&t[k][1]){const p=Math.round(t[k][0]/t[k][1]*100);S.sk[k].push({d:TODAY,p,src});S.sk[k]=S.sk[k].slice(-30);out[k]=p}}save();return out}
const skAvg=k=>{const a=(S.sk[k]||[]).slice(-5);return a.length?Math.round(a.reduce((x,y)=>x+y.p,0)/a.length):null};
const skTxt=o=>[['read','قراءة'],['listen','استماع'],['speak','نطق']].map(([k,n])=>n+' '+(o[k]==null?'—':o[k]+'%')).join(' · ');

/* --- station test --- */
function stationQs(i){const l=L[i],pool=wordsUpTo(Math.max(i,1)),own=l.w,sents=l.s,big=sentsUpTo(i);const qs=[];
 pick(own,2).forEach(w=>qs.push(qReadMean(w,pool)));
 let g=0;for(const s of shuf(sents.concat(big))){if(g>=2)break;const q=qGap(s,own.concat(pool));if(q){qs.push(q);g++}}
 while(qs.filter(q=>q.sk==='read').length<4)qs.push(qReadMean(pick(own,1)[0],pool));
 pick(own,2).forEach(w=>qs.push(qLisMean(w,pool)));
 pick(sents,2).forEach(s=>{const q=qLisSent(s,big.length>4?big:sents.concat(PHR.map(p=>p[1])));if(q)qs.push(q)});
 pick(sents,3).forEach(s=>qs.push(qSay(s)));
 return qs}
function startStation(i){startSession('اختبار المحطة '+(i+1)+': '+L[i].t,stationQs(i),(p,t)=>{const o=pushSkills(t,'st'+i);S.st[i]={d:TODAY,p,...o};S.tests.push({d:TODAY,k:'محطة '+(i+1),p,...o});addXP(8,'test');save();
 return skTxt(o)+'. '+(p>=70?'المحطة دي ثابتة عندك.':'راجع كلمات المحطة واسمع الجمل تاني، وبعدين جرّب الاختبار.')});sess.noRe=1}

/* --- level test: 3 skills --- */
function levelQs(){const ci=curIdx(),top=Math.max(ci,2),pool=wordsUpTo(top),sents=sentsUpTo(top),a2=LVS.indexOf(lvOf(ci))>=1;const qs=[];
 pick(a2?LESEN2:LESEN,3).forEach(x=>qs.push(qTask(x,0,'read')));pick(pool,1).forEach(w=>qs.push(qReadMean(w,pool)));
 let g=0;for(const s of shuf(sents)){if(g>=2)break;const q=qGap(s,pool);if(q){qs.push(q);g++}}
 pick(a2?HOER2:HOER,3).forEach(x=>qs.push(qTask(x,1,'listen')));pick(pool,1).forEach(w=>qs.push(qLisMean(w,pool)));pick(sents,2).forEach(s=>{const q=qLisSent(s,sents);if(q)qs.push(q)});
 pick(sents,4).forEach(s=>qs.push(qSay(s)));return qs}
function startLevel(){const lv=lvInfo();startSession('اختبار مستوى: قراءة واستماع ونطق',levelQs(),(p,t)=>{const o=pushSkills(t,'level');S.tests.push({d:TODAY,k:'مستوى '+lv.cur,p,...o});S.exams.push({d:TODAY,p,k:'مستوى 3 مهارات'});addXP(15,'exam');save();
 const weak=['read','listen','speak'].filter(k=>o[k]!=null).sort((a,b)=>o[a]-o[b])[0];
 return skTxt(o)+'. '+(weak?'ركّز الأسبوع ده على '+{read:'القراءة (قصص ونصوص قصيرة)',listen:'السماع (إملاء وفيديوهات)',speak:'النطق (Shadowing كل يوم)'}[weak]+'.':'')});sess.noRe=1}

/* --- 'say' question in the session engine --- */
$('#qbox').addEventListener('click',async e=>{const s=sess;if(!s||s.checked)return;const q=s.qs[s.i];if(q.k!=='say')return;
 if(e.target.closest('#qSayL'))return speak(q.a);
 const sb=e.target.closest('[data-qs]');if(sb){q.res=+sb.dataset.qs;$('#qSayR').textContent='اتسجّل تقييمك';$('#sCheck').disabled=false;return}
 const mb=e.target.closest('#qMic');if(!mb)return;const got=await listen(mb);if(sess!==s)return;
 if(got===null){$('#qSelf').hidden=false;$('#qSayR').textContent='';return}
 const best=got.split(' | ').map(g=>({g,...match(q.a,g)})).sort((a,b)=>b.p-a.p)[0]||{p:0,g:'',miss:[]};
 if(!got){$('#qSayR').textContent='مسمعتش حاجة، قرّب من الميكروفون وجرّب تاني.';return}
 q.res=Math.max(q.res||0,best.p);$('#qSayR').innerHTML=`<span class="big" style="font-size:28px;color:${best.p>=60?'var(--ok)':'var(--red)'}">${best.p}%</span><br>سمعتك بتقول: <span class="ltr">${esc(best.g)}</span>${best.miss.length?`<br>محتاجة شغل: <b class="ltr">${esc(best.miss.join(', '))}</b>`:''}`;$('#sCheck').disabled=false});
function sayBox(){return`<div class="row" style="justify-content:center;margin-top:10px"><button class="gh" id="qSayL">اسمع تاني</button><button class="red" id="qMic">سجّل صوتك</button></div><p id="qSayR" style="text-align:center"></p><div id="qSelf" class="row" style="justify-content:center" hidden><span class="note">الميكروفون مش متاح هنا. قيّم نفسك بصراحة:</span><button class="gh" data-qs="40">لسه</button><button class="gh" data-qs="70">قريب</button><button class="ok" data-qs="95">زيه بالظبط</button></div><p class="note" style="text-align:center">60% أو أكتر = صح</p>`}

/* --- level / progress model --- */
const lvLabel=()=>{const l=lvInfo();return l.zero?l.cur+' — '+l.pct+'%':'قبل A1 (المرحلة صفر)'};
const wkSk=()=>{const since=addD(TODAY,-6),o={};for(const k of ['read','listen','speak']){const a=(S.sk[k]||[]).filter(x=>x.d>=since);o[k]=a.length?Math.round(a.reduce((t,x)=>t+x.p,0)/a.length):null}return o};
function lvInfo(){const zero=S.zero>=70||Object.values(S.done).some(p=>p>=70);
 for(const lv of LVS){const idx=L.map((l,i)=>i).filter(i=>lvOf(i)===lv);const done=idx.filter(i=>S.done[i]>=70);
  if(done.length<idx.length){const words=L.filter((l,i)=>lvOf(i)===lv).flatMap(l=>l.w);return{cur:lv,zero,idx,done,left:idx.filter(i=>!(S.done[i]>=70)),pct:Math.round(done.length/idx.length*100),next:LVS[LVS.indexOf(lv)+1]||'B2',words,wl:words.filter(w=>S.learned[w.id]).length}}}
 return{cur:'B1',zero,idx:[],done:[],left:[],pct:100,next:'B2',words:[],wl:0}}
function pace(){const since=addD(TODAY,-28);const recent=Object.values(S.doneAt).filter(d=>d>=since).length;const days=Math.min(28,planDay());
 if(recent>=2&&days>=7)return{r:recent/days*7,real:1};return{r:2,real:0}}
function skillRows(lv){const w=lv.words.length?Math.round(lv.wl/lv.words.length*100):0;const wr=Math.min(100,(S.writes||[]).length*10);
 return[['read','القراءة',skAvg('read'),'متوسط آخر اختبارات قراءة'],['listen','الاستماع',skAvg('listen'),'متوسط آخر اختبارات سماع'],['speak','الكلام والنطق',skAvg('speak'),'متوسط آخر اختبارات نطق'],['write','الكتابة',wr,(S.writes||[]).length+' نص من 10 للمستوى'],['vocab','الكلمات',w,lv.wl+' من '+lv.words.length+' كلمة '+lv.cur]]}
function nextStep(lv){const ci=curIdx(),due=dueIds().length,last=lv.done.length?Math.max(...Object.keys(S.done).filter(k=>S.done[k]>=70).map(Number)):-1;
 if(!lv.zero)return['ابدأ المرحلة صفر: الحروف والأصوات','#zero',''];
 if(due>=15)return['راجع '+Math.min(due,30)+' كلمة الأول (10 دقايق)','#review',''];
 if(last>=0&&!S.st[last])return['اختبار المحطة '+(last+1)+': قراءة واستماع ونطق','#st'+last,''];
 if(lv.cur!==lvOf(Math.max(0,last))&&last>=0&&!S.tests.some(t=>t.k==='مستوى '+lvOf(last)))return['اختبار مستوى '+lvOf(last)+' (المهارات التلاتة)','#lvtest',''];
 return['كمّل المحطة '+(ci+1)+': '+L[ci].t,'#open'+ci,'']}
function rDash(){const lv=lvInfo(),pc=pace(),sk=skillRows(lv),ns=nextStep(lv);
 const weeks=lv.left.length/pc.r,eta=addD(TODAY,Math.ceil(weeks*7));
 const lvName=lv.zero?`${lv.cur} — ${lv.pct}%`:'قبل A1 — المرحلة صفر';
 const doneAll=Object.keys(S.done).filter(k=>S.done[k]>=70).length,hrs=Math.round(Object.values(S.log).reduce((a,d)=>a+d.sec/60+(d.man||0),0)/6)/10;
 const lastT=S.tests.slice(-1)[0];
 $('#dash').innerHTML=`<div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="note">مستواك دلوقتي</div><div class="lvl">${esc(lvName)}</div></div><a class="btn red" href="${ns[1]}" id="dashNext">${esc(ns[0])} ←</a></div>
 <div class="bar" style="height:14px;margin:10px 0 4px"><i style="width:${lv.zero?lv.pct:0}%"></i></div><div class="note">${lv.zero?`خلّصت ${lv.done.length} من ${lv.idx.length} محطة في ${lv.cur}. المستوى الجاي: ${lv.next}.`:'أول خطوة: الحروف والأصوات وأول 10 كلمات، وبعدها المحطة 1.'}</div>
 <div class="g3 dcols">
  <div><h3>عملت إيه</h3><ul><li>${lv.zero?'✓ المرحلة صفر':'○ المرحلة صفر'}</li><li>${doneAll} محطة خلصت</li><li>${learnedN()} كلمة اتعلمتها</li><li>${hrs} ساعة مذاكرة</li><li>${S.tests.length} اختبار${lastT?` (آخره ${lastT.p}%)`:''}</li></ul></div>
  <div><h3>وصلت لفين</h3><ul><li>${lv.zero?`المحطة ${curIdx()+1}: ${esc(L[curIdx()].t)}`:'المرحلة صفر'}</li><li>اليوم رقم ${planDay()} في الخطة</li><li>سلسلة ${streak()} يوم</li></ul></div>
  <div><h3>فاضلك إيه</h3><ul><li>${lv.left.length} محطة في ${lv.cur}${lv.left.length?': '+lv.left.slice(0,3).map(i=>esc(L[i].t)).join('، ')+(lv.left.length>3?'…':''):''}</li><li>${lv.words.length-lv.wl} كلمة في ${lv.cur}</li><li>بعدها اختبار مستوى ${lv.cur}</li></ul></div>
 </div>
 <h3 style="margin-top:6px">مهاراتك</h3>${sk.map(r=>`<div class="row" style="margin:5px 0"><span style="width:118px">${r[1]}</span><div class="bar b" style="flex:1"><i style="width:${r[2]||0}%;${r[2]==null?'':r[2]>=70?'background:var(--ok)':''}"></i></div><b style="width:44px">${r[2]==null?'—':r[2]+'%'}</b></div><div class="note" style="margin:-4px 0 4px 0;font-size:12px">${r[2]==null?'لسه ما اتختبرتش: اعمل اختبار محطة':esc(r[3])}</div>`).join('')}
 <p class="note" style="margin-top:8px">⏱ ${lv.left.length?`على ${pc.real?'سرعتك الحالية':'سرعة الخطة (محطتين في الأسبوع)'} فاضلك حوالي <b>${Math.max(1,Math.round(weeks))} ${Math.round(weeks)>=3&&Math.round(weeks)<=10?'أسابيع':'أسبوع'}</b> لـ ${lv.next} (تقريبًا ${eta}).`:`خلّصت محطات ${lv.cur}: اعمل اختبار المستوى.`}</p>
 <div class="row"><button class="gh" id="dashLv">اختبار مستوى (قراءة، استماع، نطق)</button>${curIdx()>0||S.done[0]?`<button class="gh" id="dashSt">اختبار آخر محطة</button>`:''}</div>`}
document.addEventListener('click',e=>{const a=e.target.closest('#dashNext');if(a){const h=a.getAttribute('href');if(h.startsWith('#st')){e.preventDefault();startStation(+h.slice(3))}else if(h==='#lvtest'){e.preventDefault();startLevel()}else if(h.startsWith('#open')){e.preventDefault();location.hash='path';setTimeout(()=>openLesson(+h.slice(5)),0)}}
 if(e.target.id==='dashLv')startLevel();
 if(e.target.id==='dashSt'){const ks=Object.keys(S.done).filter(k=>S.done[k]>=70).map(Number);startStation(ks.length?Math.max(...ks):0)}
 if(e.target.id==='stTest')startStation(curL);
 if(e.target.id==='exLv')startLevel()});

/* --- stage zero view --- */
let zTab='abc';
function rZero(){const ok=S.zero>=70;
 $('#zState').innerHTML=ok?`<span class="pill" style="background:var(--okbg);color:var(--ok)">✓ خلّصتها بـ ${S.zero}%</span>`:'<span class="pill">لسه</span>';
 document.querySelectorAll('[data-zt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.zt===zTab));
 let h='';
 if(zTab==='abc')h=`<p class="note">دوس على أي حرف: هتسمع اسمه وبعدين كلمة بيه. الألماني بيتكتب زي ما بيتنطق تقريبًا، فلو حفظت الأصوات هتعرف تقرا أي كلمة.</p><div class="abc">${ABC.map(a=>`<button class="gh" data-abc="${esc(a[0])}"><b class="ltr">${esc(a[0])}${a[0].length===1&&a[0]!=='ß'?' '+esc(a[0].toLowerCase()):''}</b><small>${esc(a[1])}</small><small class="ltr">${esc(a[2])}</small><small>${esc(a[3])}</small></button>`).join('')}</div>`;
 if(zTab==='snd')h=`<p class="note">دي الحاجات اللي بتفرق الألماني عن الإنجليزي. اسمع كل مثال وقوله بصوت عالي.</p>`+SOUNDS.map(s=>`<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line)"><b class="ltr" style="width:140px">${esc(s[0])}</b><span class="pill">${esc(s[1])}</span><div style="flex:1;min-width:180px"><small class="note">${esc(s[2])}</small><div class="row" style="margin-top:4px">${s[3].map(x=>`<button class="gh" data-say="${esc(x)}"><span class="ltr">${esc(x)}</span></button>`).join('')}</div></div></div>`).join('');
 if(zTab==='first')h=`<p class="note">أول 10 كلمات. قول كل كلمة 3 مرات بصوت عالي.</p><div class="words">${FIRST.map(w=>`<div class="w"><div class="de">${esc(w[0])}</div><div class="pr">${esc(w[1])}</div><div>${esc(w[2])}</div><div class="row">${sayBtn(w[0])}</div></div>`).join('')}</div>`;
 if(zTab==='test')h=`<p>اختبار المرحلة صفر: 12 سؤال (حروف، أصوات، كلمات، ونطق). لو جبت 70% أو أكتر المرحلة بتتقفل وتبدأ المحطة 1.</p><button class="red" id="zGo">ابدأ الاختبار</button>`;
 $('#zBody').innerHTML=h}
document.addEventListener('click',e=>{const t=e.target.closest('[data-zt]');if(t){zTab=t.dataset.zt;rZero();return}
 const a=e.target.closest('[data-abc]');if(a){const x=ABC.find(y=>y[0]===a.dataset.abc);speak(sayL(x[0])).then(()=>new Promise(r=>setTimeout(r,350))).then(()=>speak(x[2]));addXP(0,'abc');return}
 if(e.target.id==='zGo')startZero()});
function zeroQs(){const qs=[];
 pick(ABC.filter(a=>!'ÄÖÜß'.includes(a[0])),3).forEach(a=>{const o=pick(ABC.filter(y=>y!==a),3);qs.push({k:'mc',sk:'listen',mute:1,ltr:1,p:'<div class="qp">اسمع الحرف واختاره</div><div class="row">'+sayBtn(sayL(a[0]),'')+'</div>',say:sayL(a[0]),o:shuf([a,...o]).map(y=>y[0]),a:a[0]})});
 pick(SOUNDS,4).forEach(s=>{const x=pick(s[3],1)[0];const o=pick(SOUNDS.filter(y=>y!==s).flatMap(y=>y[3]),2);qs.push({k:'mc',sk:'listen',mute:1,ltr:1,p:'<div class="qp">اسمع الكلمة واختار المكتوبة</div><div class="row">'+sayBtn(x,'')+'</div>',say:x,o:shuf([x,...o]),a:x})});
 pick(SOUNDS,2).forEach(s=>{const x=s[3][0];const o=pick(SOUNDS.filter(y=>y!==s&&y[1]!==s[1]),3).map(y=>y[1]);qs.push({k:'mc',sk:'read',mute:1,p:`<div class="qp">الحروف الملوّنة في الكلمة دي بتتقري إزاي؟</div><div class="de" style="font-size:26px">${esc(x)}</div><div class="note">القاعدة: ${esc(s[0])}</div>`,o:shuf([s[1],...o]),a:s[1]})});
 pick(FIRST,1).forEach(w=>{const o=pick(FIRST.filter(y=>y!==w),3);qs.push({k:'mc',sk:'read',mute:1,p:`<div class="qp">يعني إيه؟</div><div class="de" style="font-size:26px">${esc(w[0])}</div>`,o:shuf([w,...o]).map(y=>y[2]),a:w[2]})});
 pick(FIRST,2).forEach(w=>qs.push(qSay(w[0])));return qs}
function startZero(){startSession('اختبار المرحلة صفر',zeroQs(),(p,t)=>{const o=pushSkills(t,'zero');S.zero=Math.max(S.zero||0,p);S.tests.push({d:TODAY,k:'المرحلة صفر',p,...o});addXP(10,'test');save();
 return p>=70?'مبروك! المرحلة صفر خلصت. روح للمحطة 1: التحيات.':'محتاج 70%. اسمع الحروف والأصوات تاني وجرّب.'});sess.noRe=1}

