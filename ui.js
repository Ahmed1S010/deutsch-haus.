/* ===== التصميم الجديد: 5 أقسام بس + قسم فرعي لكل واحد ===== */
TABS.push(['prac','الممارسة والتدريب']);
const IC={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 learn:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 1 2-2h13"/>',
 gram:'<path d="M5 4h14M5 9h14M5 14h9M5 19h6"/>',
 prac:'<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
 me:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'};
const GROUPS=[
 ['home','النهارده',[['today','لوحتي']]],
 ['learn','التعلّم',[['path','المحطات'],['zero','من الصفر'],['review','المراجعة'],['stories','القصص'],['listen','السماع'],['speak','النطق'],['write','الكتابة']]],
 ['gram','القواعد',[['grammar','القواعد والأفعال']]],
 ['prac','الممارسة',[['prac','أفلام وأغاني'],['chat','المحادثة والمدرّس']]],
 ['me','تقدّمي',[['progress','تقدّمي'],['exam','الاختبارات'],['features','كل المميزات']]]];
const grpOf=v=>GROUPS.find(g=>g[2].some(s=>s[0]===v))||GROUPS[0];
const _go=go;
go=function(v){_go(v);const cur=document.querySelector('.view.on'),id=cur?cur.id.slice(2):'today';
 const G=id==='session'?null:grpOf(id);
 $('#nav').innerHTML=GROUPS.map(g=>{const due=g[0]==='learn'&&dueIds().length;return`<a href="#${g[2][0][0]}" class="nv" ${G&&G[0]===g[0]?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${IC[g[0]]}</svg><span>${g[1]}</span>${due?`<i>${due}</i>`:''}</a>`}).join('');
 const sub=$('#subnav');if(sub){if(G&&G[2].length>1){sub.hidden=false;sub.innerHTML=G[2].map(s=>`<a href="#${s[0]}" ${s[0]===id?'aria-current="page"':''}>${s[1]}${s[0]==='review'&&dueIds().length?` <i>${dueIds().length}</i>`:''}</a>`).join('')}else sub.hidden=true}
 if(id==='prac'&&typeof rPrac==='function')rPrac()};
/* كارت "إزاي تمشي في الموقع" لحد ما يقفله */
const _rd=rDash;
rDash=function(){_rd();const d=$('#dash');if(!d)return;
 d.insertAdjacentHTML('afterbegin','<div class="hero-k">تذكرة النهارده: خطوتك الجاية</div>');let m=$('#dashMore');if(!m){m=document.createElement('div');m.className='card';m.id='dashMore';d.after(m)}m.innerHTML='';const k=[...d.children],ix=k.findIndex(x=>x.classList.contains('dcols'));if(ix>0)k.slice(ix).forEach(x=>m.appendChild(x));const n=$('#dashNext');if(n)n.textContent=n.textContent.replace(/\s*←\s*$/,'');
 if(!S.guideOff)d.insertAdjacentHTML('beforeend',`<div class="guide"><b>إزاي تمشي في الموقع من غير ما تتوه:</b><ol><li><b>كل يوم</b> افتح "النهارده" واضغط الزرار الكبير اللي في التذكرة الصفرا، هو بيقولك تعمل إيه.</li><li><b>التعلّم</b> فيه المحطات بالترتيب: محطة كل يومين، وفي آخر كل محطة اختبار قراءة واستماع ونطق.</li><li><b>المراجعة</b> كل يوم 10 دقايق للكلمات اللي هتنساها.</li><li><b>القواعد</b> لما تقف في قاعدة، و<b>الممارسة</b> للأفلام والأغاني في وقت فراغك.</li></ol><button class="gh" id="guideOff">فهمت، اقفل الشرح</button></div>`);
 const b=$('#guideOff');if(b)b.onclick=()=>{S.guideOff=1;save();rDash()}};
/* الوضع الفاتح دايمًا */
document.documentElement.dataset.theme='light';
/* --- start --- */
$('#hello').textContent=planDay()===1&&!S.xp?'أهلا يا أحمد! ابدأ من اللوحة تحت: أول خطوة المرحلة صفر.':`اليوم رقم ${planDay()} · كمّل يا أحمد، إنت ماشي كويس.`;
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
head();go(location.hash.slice(1)||'today');

/* المميزات الجديدة (مزامنة، تذكير، محادثة صوتية، تصحيح كتابة، حوارات، امتحان Goethe) */
{const ld=(f,n)=>{const s=document.createElement("script");s.src=f;if(n)s.onload=n;document.body.appendChild(s)};ld("plus.js?v=7",()=>ld("sync.js?v=9",()=>ld("guide.js?v=12",()=>ld("org.js?v=10",()=>ld("theme.js?v=11",()=>ld("plan.js?v=13"))))))}
