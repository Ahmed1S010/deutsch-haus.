/* ===== org.js: تنظيم الموقع صفحة صفحة =====
   1) النهارده: 3 أقسام واضحة بالترتيب (ابدأ هنا ← حافظ على يومك ← وصلت لفين) من غير تكرار
   2) كل صفحة طويلة: سطر "في الصفحة دي" يوديك لأي جزء على طول
   3) المحطات: مقسّمة بالمستوى A1 / A2 / B1
   4) آخر كل صفحة: "خلّصت هنا؟" يوصّلك بالمرشد وبالصفحة اللي بعدها في نفس القسم */
(()=>{
const css=document.createElement('style');css.textContent=`
.secH{display:flex;align-items:baseline;gap:10px;margin:22px 2px 8px;font:700 17px "Readex Pro",sans-serif;color:var(--ink)}
.secH small{font:400 13px inherit;color:var(--mut)}
.secH:first-child{margin-top:4px}
#pgToc{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 10px;margin-bottom:4px;scrollbar-width:none}
#pgToc::-webkit-scrollbar{display:none}
#pgToc span{flex:none;font-size:13px;color:var(--mut);align-self:center}
#pgToc a{flex:none;font-size:13.5px;padding:6px 12px;border-radius:999px;background:var(--soft,#eef2f8);color:var(--ink);text-decoration:none;min-height:32px;display:flex;align-items:center;white-space:nowrap}
#pgToc a:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.lvDiv{grid-column:1/-1;display:block;margin:18px 2px 6px;font:700 16px "Readex Pro",sans-serif}
.lvDiv small{display:block;font-weight:400;font-size:13px;color:var(--mut)}
.lvDiv:first-child{margin-top:6px}
#pgNext{margin-top:18px;border-style:dashed}
#pgNext .row{flex-wrap:wrap}
body[data-v="today"] #gbar .gtop,body[data-v="today"] #gbar .gact,body[data-v="today"] #gbar>.gb>ol{display:none}
body[data-v="today"] #gbar .gb{border-width:1px;gap:6px}
`;document.head.appendChild(css);

const cur=()=>{const v=document.querySelector('.view.on');return v?v.id.slice(2):'today'};
const head=(txt,sub,id)=>{const h=document.createElement('div');h.className='secH';h.dataset.org=id;h.innerHTML=txt+(sub?` <small>${sub}</small>`:'');return h};
const cardOf=sel=>{const e=document.querySelector('#v-today '+sel);return e&&(e.classList.contains('card')?e:e.closest('.card'))};

/* ---------- 1) النهارده ---------- */
function orgToday(){const V=$('#v-today');if(!V)return;V.querySelectorAll('[data-org]').forEach(x=>x.remove());
 const dash=$('#dash'),plan=cardOf('#plan'),streak=$('#streakCard'),metro=V.querySelector('.metro'),more=$('#dashMore');
 const known=[dash,plan,streak,metro,more];
 /* أي حاجة تانية في الصفحة (كلمة النهارده، ذاكرت برّه الموقع...) تروح قسم "حافظ على يومك" */
 const g2=V.querySelector('.g2');if(g2&&plan&&g2.contains(plan))g2.after(plan);
 const others=[...V.children].filter(c=>!known.includes(c)&&!c.classList.contains('secH')&&c.id!=='pgToc'&&c.id!=='pgNext'&&c.children.length);
 const A=[head('ابدأ من هنا','خطوتك الجاية وخطوات المحطة بالترتيب','a'),dash,plan],
  B=[head('حافظ على يومك','السلسلة، وكلمة النهارده، واللي ذاكرته برّه الموقع','b'),streak,...others],
  C=[head('وصلت لفين','خط المترو بتاعك، والأرقام، ومهاراتك','c'),metro,more];
 [...A,...B,...C].filter(Boolean).forEach(x=>V.appendChild(x));
 if(g2&&!g2.children.length)g2.remove();
 [plan,...others].forEach(c=>{if(c)c.style.marginTop='12px'})}

/* ---------- 2) في الصفحة دي ---------- */
const NO_TOC=['today','session','path'];
function toc(v){const old=$('#pgToc');if(old)old.remove();if(NO_TOC.includes(v))return;const V=$('#v-'+v);if(!V)return;
 const hs=[...V.querySelectorAll('.card > h2, .card > h3, .card > .row > h2, .card > .row > h3, .card > .row > h3, .card > div > h3')].filter(h=>h.offsetParent&&h.innerText.trim()&&!h.closest('#lessonView'));
 const seen=new Set(),list=hs.filter(h=>{const c=h.closest('.card');if(seen.has(c))return false;seen.add(c);return true});
 if(list.length<3||list.length>9)return;
 const d=document.createElement('nav');d.id='pgToc';d.setAttribute('aria-label','أجزاء الصفحة');
 d.innerHTML='<span>في الصفحة دي:</span>'+list.map((h,i)=>{h.dataset.toc=i;return`<a href="#" data-tocgo="${i}">${esc(h.innerText.replace(/^[^\p{L}\p{N}]+/u,'').trim().slice(0,32))}</a>`}).join('');
 V.prepend(d)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-tocgo]');if(!a)return;e.preventDefault();const h=document.querySelector(`.view.on [data-toc="${a.dataset.tocgo}"]`);if(!h)return;const c=h.closest('.card')||h;
 window.scrollTo({top:c.getBoundingClientRect().top+scrollY-70,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});

/* ---------- 3) المحطات بالمستوى ---------- */
const LVN={A1:'الأساسيات: تعرّف نفسك وتعيش يومك',A2:'الحياة والشغل في ألمانيا',B1:'شغل المشتريات والتفاوض والمجتمع',B2:'جاية بعد B1'};
function orgPath(){const P=$('#pathList');if(!P)return;P.querySelectorAll('.lvDiv').forEach(x=>x.remove());let last='';
 P.querySelectorAll('[data-ul]').forEach(b=>{const l=L[+b.dataset.ul];if(!l||l.lv===last)return;last=l.lv;const n=L.filter(x=>x.lv===l.lv).length,done=L.filter((x,i)=>x.lv===l.lv&&S.st&&S.st[i]&&S.st[i].p>=70).length;
  const d=document.createElement('div');d.className='lvDiv';d.innerHTML=`مستوى ${l.lv} <small>${LVN[l.lv]||''} · ${n} محطة · خلّصت ${done}</small>`;b.before(d)})}

/* ---------- 4) آخر الصفحة: كمّل منين ---------- */
function foot(v){const old=$('#pgNext');if(old)old.remove();if(v==='session'||v==='today')return;const V=$('#v-'+v);if(!V||typeof GROUPS==='undefined')return;
 const G=GROUPS.find(g=>g[2].some(s=>s[0]===v));const sib=G?G[2]:[],ix=sib.findIndex(s=>s[0]===v),nx=ix>=0&&ix<sib.length-1?sib[ix+1]:null;
 const gi=G?GROUPS.indexOf(G):-1,ng=!nx&&gi>=0&&gi<GROUPS.length-1?GROUPS[gi+1]:null;
 const d=document.createElement('div');d.className='card';d.id='pgNext';
 d.innerHTML=`<b>خلّصت هنا؟</b><p class="note" style="margin:4px 0 10px">ارجع للمرشد يقولك الخطوة الجاية، أو كمّل للي بعدها.</p><div class="row"><button id="pgGuide">ارجع للمرشد</button>${nx?`<a class="btn gh" href="#${nx[0]}" style="text-decoration:none">الصفحة الجاية: ${nx[1]}</a>`:ng?`<a class="btn gh" href="#${ng[2][0][0]}" style="text-decoration:none">القسم الجاي: ${ng[1]}</a>`:''}<a class="btn gh" href="#today" style="text-decoration:none">النهارده</a></div>`;
 V.appendChild(d)}
document.addEventListener('click',e=>{if(e.target.id!=='pgGuide')return;window.scrollTo({top:0,behavior:'smooth'});const b=$('#gbar .gb');if(b){b.classList.remove('gpulse');void b.offsetWidth;b.classList.add('gpulse')}});

/* ---------- تشغيل ---------- */
function run(){const v=cur();document.body.dataset.v=v;if(v==='today')orgToday();if(v==='path')orgPath();toc(v);foot(v)}
const _g=go;go=function(x){_g(x);run()};
if(typeof rToday==='function'){const _r=rToday;rToday=function(){_r();if(cur()==='today')orgToday()}}
run();
})();
