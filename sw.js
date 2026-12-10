const C='de-hub-v13';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./app1.js','./app2.js','./app2b.js','./app3.js','./app4.js','./app5.js','./v5.js','./practice.js','./grammar.js','./ui.js','./plus.js?v=7','./sync.js?v=9','./guide.js?v=8','./org.js?v=10','./theme.js?v=11','./plan.js?v=13','./manifest.json','./icon.svg'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='dh-state').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||(u.origin!==location.origin&&!/fonts\.g/.test(u.host)))return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});
/* تذكير يومي حتى لو الموقع مقفول (Chrome على أندرويد لما الموقع متضاف للشاشة الرئيسية) */
self.addEventListener('periodicsync',e=>{if(e.tag!=='dh-remind')return;e.waitUntil((async()=>{const c=await caches.open('dh-state'),r=await c.match('./__state');if(!r)return;const st=await r.json();if(!st.on)return;
 const n=new Date(),d=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');if(st.last===d)return;const[h,m]=(st.t||'20:00').split(':').map(Number);if(n.getHours()*60+n.getMinutes()<h*60+m)return;
 await self.registration.showNotification('يلا يا أحمد! 🔥',{body:'لسه ما ذاكرتش النهارده. 10 دقايق بس تحافظ على سلسلتك.',icon:'icon.svg',tag:'dh-remind'})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{for(const w of l){if('focus'in w)return w.focus()}return clients.openWindow('./#today')}))});
