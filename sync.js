/* ===== sync.js: تشغيل المزامنة على مشروع Supabase بتاع دويتش هاوس (منظمة German المجانية) =====
   المفتاح ده publishable: معمول عشان يتحط في المواقع، ومش بيقدر يقرا الجدول مباشرة (الوصول بس من الدالتين dh_load و dh_save) */
const SB2_URL='https://kxjxgrgndzaoaydmoggr.supabase.co',SB2_KEY='sb_publishable_XeCRqpUREVXRrUY2nOd6Pw_yp8x9_Vr';
const syOn2=()=>!!sy();
sbRpc=async function(fn,body){const r=await fetch(SB2_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:SB2_KEY,Authorization:'Bearer '+SB2_KEY},body:JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));if(!r.ok){const m=(j.message||'')+'';throw new Error(/wrong_password/.test(m)?'كلمة السر غلط':/bad_username/.test(m)?'اسم المستخدم لازم 3 حروف إنجليزي أو أرقام على الأقل، من غير مسافات':/short_password/.test(m)?'كلمة السر لازم 6 حروف على الأقل':r.status===404?'السيرفر لسه مش متجهز (ناقص خطوة الـ SQL)':'مقدرتش أوصل للسيرفر ('+r.status+')')}return j};
syPush=async function(){const a=sy();if(!syOn2()||syBusy)return;syBusy=true;try{S._ts=S._ts||Date.now();save();await sbRpc('dh_save',{p_user:a.u,p_pass:a.p,p_data:S});syMsg='آخر حفظ أونلاين: '+new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}catch(e){syMsg='المزامنة وقفت: '+e.message}syBusy=false;syDraw()};
syPull=async function(render=true){const a=sy();if(!syOn2())return;try{const j=await sbRpc('dh_load',{p_user:a.u,p_pass:a.p});
  if(j.exists&&j.data&&(j.data._ts||0)>(S._ts||0)){S={...S,...j.data};save();syLast=stateStr();head();if(render)go(location.hash.slice(1)||'today');toast('اتجاب تقدمك من حسابك')}
  else if(!j.exists||(S._ts||0)>(j.data?._ts||0))await syPush();syMsg=syMsg||'متزامن ✓'}catch(e){syMsg='المزامنة وقفت: '+e.message}syDraw()};
syDraw=function(){const c=$('#syncCard');if(!c)return;const a=sy();
 c.innerHTML=a?`<div class="row" style="justify-content:space-between"><h3 style="margin:0">حسابك أونلاين</h3><span class="pill" style="background:var(--okbg);color:var(--ok)">${esc(a.u)}</span></div><p class="note">تقدمك بيتحفظ لوحده كل ما تذاكر. افتح الموقع من أي جهاز وادخل بنفس الاسم وكلمة السر.</p><p class="note" id="syMsg">${esc(syMsg||'…')}</p><div class="row"><button class="gh" id="syNow">زامن دلوقتي</button><button class="gh" id="syOut">خروج من الجهاز ده</button></div>`
 :`<h3>حسابك أونلاين (مزامنة بين الأجهزة)</h3><p class="note">اعمل اسم مستخدم وكلمة سر، وتقدمك هيتحفظ أونلاين ويظهر على الموبايل واللابتوب. أول مرة بتكتبهم، الحساب بيتعمل لوحده.</p><div class="row"><input id="syU" dir="ltr" placeholder="ahmed.de" autocomplete="username" style="flex:1 1 160px"><input id="syP" type="password" dir="ltr" placeholder="كلمة السر (6 حروف+)" autocomplete="current-password" style="flex:1 1 160px"><button id="syIn">دخول / حساب جديد</button></div><p class="note" id="syMsg">${esc(syMsg)}</p>`};
/* حفظ تلقائي بعد كل تغيير (8 ثواني)، وحفظ لما تقفل الصفحة، وجلب لما ترجعلها */
let syLast2=stateStr();
setInterval(()=>{if(!syOn2())return;const s=stateStr();if(s!==syLast2){syLast2=s;clearTimeout(syPush.t);syPush.t=setTimeout(syPush,8000)}},5000);
addEventListener('visibilitychange',()=>{if(!syOn2())return;if(document.visibilityState==='hidden')syPush();else syPull()});
syDraw();if(syOn2())syPull();
