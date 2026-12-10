/* ===== الممارسة والتدريب: أفلام ومسلسلات وأغاني ===== */
const gq=q=>'https://www.google.com/search?q='+encodeURIComponent(q);
/* [id, title, level, type, why, task, [[label,url],...]] */
const WATCH=[
['nw','Nicos Weg (DW)','A1','مسلسل تعليمي','قصة شاب جاي ألمانيا، كل حلقة دقايق ومعاها ترجمة وتمارين. أسهل بداية.','شوف حلقة واحدة مرتين: مرة بترجمة، ومرة من غيرها، وكرر 3 جمل بصوتك.',[['الحلقات (DW)','https://learngerman.dw.com/de/nicos-weg/c-36519789']]],
['maus','Die Sendung mit der Maus','A1','برنامج أطفال (WDR)','بيشرح حاجات الحياة اليومية بكلام بسيط وبطيء ومعاه صورة توضح كل كلمة.','شوف فيلم "Sachgeschichte" واحد واكتب 5 كلمات عرفتها من الصورة.',[['الموقع الرسمي','https://www.wdrmaus.de/'],['الأفلام','https://www.wdrmaus.de/filme/']]],
['peppa','Peppa Wutz (Peppa Pig بالألماني)','A1','كرتون','جمل قصيرة جدًا عن العيلة والبيت والأكل، ونطق واضح.','حلقة 5 دقايق: اسمعها وقلّد كل جملة بعد ما تقف الحلقة.',[['يوتيوب',yt('Peppa Wutz deutsch ganze Folgen')]]],
['extra','Extr@ auf Deutsch','A2','مسلسل كوميدي للمتعلمين','سيتكوم كامل معمول للمتعلمين: كلام الحياة اليومية بسرعة مريحة.','حلقة كل أسبوع. وقف بعد كل مشهد ولخّصه بجملتين ألماني.',[['يوتيوب',yt('Extra auf Deutsch Folge 1')]]],
['logo','logo! Kindernachrichten (ZDF)','A2','أخبار للأطفال','أخبار اليوم بكلام سهل. أحسن جسر قبل الأخبار الحقيقية.','خبر واحد يوميًا: اكتب عنوانه بالعربي وكلمتين جداد.',[['يوتيوب',yt('logo! Kindernachrichten ZDF')]]],
['almanya','Almanya – Willkommen in Deutschland','A2','فيلم (2011)','عيلة تركية عايشة في ألمانيا: الغربة والشغل والعيلة. قريب من تجربتك ومضحك.','شوفه بترجمة ألماني، واكتب 10 جمل عن الحياة في ألمانيا سمعتها.',[['التريلر',yt('Almanya Willkommen in Deutschland Trailer deutsch')]]],
['tfa','Türkisch für Anfänger','A2-B1','مسلسل كوميدي (ARD)','عيلتين عايشين في بيت واحد في برلين. كلام شباب طبيعي وسريع شوية.','حلقة وارجع لمشهد واحد 3 مرات لحد ما تفهمه كله.',[['يوتيوب',yt('Türkisch für Anfänger Serie ganze Folge')]]],
['jojo','Jojo sucht das Glück (DW)','B1','تيليڤيلا للمتعلمين','بنت برازيلية في كولونيا: شغل وسكن وأصحاب. معاها تمارين على كل حلقة.','حلقة يوميًا وحل تمارينها على موقع DW.',[['الحلقات (DW)','https://learngerman.dw.com/de/jojo-sucht-das-gl%C3%BCck/c-53437698'],['يوتيوب (DW)','https://www.youtube.com/playlist?list=PLB92CD6B288E5DB61']]],
['goodbye','Good Bye, Lenin!','B1','فيلم (2003)','ابن بيخبّي عن أمه إن الحيطة وقعت. لغة واضحة وقصة عن ألمانيا الشرقية.','شوفه على يومين بترجمة ألماني، واكتب ملخص 5 جمل.',[['التريلر',yt('Good Bye Lenin Trailer deutsch')]]],
['welle','Die Welle','B1','فيلم (2008)','مدرس بيعمل تجربة في الفصل. كلام مدرسة وشباب واضح.','اكتب رأيك في الفيلم بـ weil و deshalb.',[['التريلر',yt('Die Welle 2008 Trailer deutsch')]]],
['lola','Lola rennt','B1','فيلم (1998)','نفس الـ 20 دقيقة بتتكرر 3 مرات، فبتسمع نفس الجمل كذا مرة. ممتاز للسماع.','بعد كل جولة قول إيه اللي اتغيّر.',[['التريلر',yt('Lola rennt Trailer deutsch')]]],
['dark','Dark (Netflix)','B2','مسلسل','لما توصل B1 كويس: لغة طبيعية مية في المية. شغّل الصوت والترجمة ألماني.','حلقة بترجمة ألماني، واكتب كل كلمة جديدة في بنك الكلمات.',[['التريلر',yt('Dark Netflix Trailer deutsch')]]],
];
/* songs: [id,title,artist,level,why,pd(1=public domain lyrics shown),listenQ,lyricsQ,lines(pd only:[[de,ar]]),vocab:[[de,ar,ourSentence,gapForm]]] */
const SONGS=[
['jakob','Bruder Jakob','أغنية شعبية',
'A1','أشهر أغنية أطفال (زي Frère Jacques). أسئلة بـ du وكلمة schlafen.',1,'Bruder Jakob Kinderlied','',
[['Bruder Jakob, Bruder Jakob,','يا أخويا يعقوب، يا أخويا يعقوب،'],['schläfst du noch? Schläfst du noch?','لسه نايم؟ لسه نايم؟'],['Hörst du nicht die Glocken? Hörst du nicht die Glocken?','مش سامع الأجراس؟ مش سامع الأجراس؟'],['Ding, dang, dong. Ding, dang, dong.','دينج، دانج، دونج.']],
[['der Bruder','الأخ','Mein Bruder wohnt in Kairo.','Bruder'],['schlafen','ينام','Ich schlafe acht Stunden.','schlafe'],['noch','لسه','Bist du noch im Büro?','noch'],['hören','يسمع','Ich höre jeden Tag Deutsch.','höre'],['die Glocke','الجرس','Die Glocke ist laut.','Glocke']]],
['entchen','Alle meine Entchen','أغنية شعبية',
'A1','جملة بسيطة جدًا: alle, schwimmen, auf dem See. حلوة لنطق ü و ö.',1,'Alle meine Entchen Kinderlied','',
[['Alle meine Entchen schwimmen auf dem See,','كل البطّات بتوعي بيعوموا في البحيرة،'],['schwimmen auf dem See,','بيعوموا في البحيرة،'],['Köpfchen in das Wasser,','راسهم الصغيرة في المية،'],['Schwänzchen in die Höh\'.','وديلهم لفوق.']],
[['alle','كل','Alle Kollegen sind da.','Alle'],['schwimmen','يعوم','Am Wochenende schwimme ich.','schwimme'],['der See','البحيرة','Der See ist sehr schön.','See'],['das Wasser','المية','Ich trinke viel Wasser.','Wasser'],['der Kopf','الراس','Mein Kopf tut weh.','Kopf']]],
['haensch','Hänschen klein','أغنية شعبية',
'A1','قصة ولد صغير خرج للدنيا لوحده وأمه زعلانة. كلمات: allein, die Welt, Mama, nach Haus.',1,'Hänschen klein Kinderlied','',
[['Hänschen klein ging allein','هانس الصغير راح لوحده'],['in die weite Welt hinein.','للدنيا الواسعة.'],['Stock und Hut steht ihm gut,','العصاية والبرنيطة لايقين عليه،'],['ist gar wohlgemut.','وهو مبسوط ومرتاح.'],['Aber Mama weinet sehr,','بس ماما بتعيط قوي،'],['hat ja nun kein Hänschen mehr.','خلاص مبقاش عندها هانس.'],['Da besinnt sich das Kind,','ساعتها الولد فكّر تاني،'],['läuft nach Haus geschwind.','وجري على البيت بسرعة.']],
[['klein','صغير','Meine Wohnung ist klein.','klein'],['allein','لوحده','Ich wohne allein.','allein'],['die Welt','الدنيا / العالم','Die Welt ist groß.','Welt'],['weinen','يعيط','Das Baby weint.','weint'],['nach Hause','على البيت','Um sechs gehe ich nach Hause.','Hause']]],
['tanne','O Tannenbaum','أغنية شعبية (كريسماس)',
'A1','أغنية الشتا والكريسماس في ألمانيا. كلمات: der Winter, der Sommer, es schneit.',1,'O Tannenbaum Lied','',
[['O Tannenbaum, o Tannenbaum,','يا شجرة التنوب، يا شجرة التنوب،'],['wie treu sind deine Blätter!','ورقك وفي قد إيه!'],['Du grünst nicht nur zur Sommerzeit,','مش بتخضّري في الصيف بس،'],['nein, auch im Winter, wenn es schneit.','لأ، وفي الشتا كمان لما التلج بينزل.'],['O Tannenbaum, o Tannenbaum,','يا شجرة التنوب، يا شجرة التنوب،'],['wie treu sind deine Blätter!','ورقك وفي قد إيه!']],
[['der Baum','الشجرة','Vor dem Haus steht ein Baum.','Baum'],['der Sommer','الصيف','Im Sommer ist es heiß.','Sommer'],['der Winter','الشتا','Im Winter ist es kalt.','Winter'],['es schneit','التلج بينزل','Heute schneit es in Berlin.','schneit'],['das Blatt','الورقة (ورقة شجر أو ورق)','Ich brauche ein Blatt Papier.','Blatt']]],
['stille','Stille Nacht (المقطع الأول)','أغنية شعبية (كريسماس، 1818)',
'A2','أشهر أغنية كريسماس في العالم، أصلها نمساوي. بطيئة جدًا فتسمع كل حرف.',1,'Stille Nacht heilige Nacht','',
[['Stille Nacht, heilige Nacht!','ليلة هادية، ليلة مقدسة!'],['Alles schläft; einsam wacht','كله نايم، وصاحي لوحده'],['nur das traute hochheilige Paar.','بس الزوجين الحبايب المقدسين.'],['Holder Knabe im lockigen Haar,','يا طفل جميل بشعر مموّج،'],['schlaf in himmlischer Ruh!','نام في هدوء سماوي!'],['Schlaf in himmlischer Ruh!','نام في هدوء سماوي!']],
[['still','هادي / ساكت','Im Büro ist es still.','still'],['die Nacht','الليل','Gute Nacht!','Nacht'],['alles','كل حاجة','Alles ist erledigt.','Alles'],['das Haar','الشعر','Ihr Haar ist lang.','Haar'],['die Ruhe','الهدوء','Ich brauche Ruhe.','Ruhe']]],
['welt','Nur noch kurz die Welt retten','Tim Bendzko',
'A2','أغنية عن واحد مشغول جدًا ومش فاضي. كلام شغل ومكتب ورسايل، يعني كلامك إنت!',0,'Tim Bendzko Nur noch kurz die Welt retten offiziell','Tim Bendzko Nur noch kurz die Welt retten Songtext','',
[['die Welt','العالم','Ich möchte die Welt sehen.','Welt'],['retten','ينقذ','Die Feuerwehr rettet die Katze.','rettet'],['zu tun haben','وراه شغل','Heute habe ich viel zu tun.','tun'],['später','بعدين','Ich rufe Sie später an.','später'],['brauchen','يحتاج','Wir brauchen ein neues Angebot.','brauchen'],['die Mail','الإيميل','Ich schreibe eine Mail an den Lieferanten.','Mail']]],
['luft','99 Luftballons','Nena',
'A2','أغنية من الثمانينات عن 99 بالونة اتظنّت خطر وبدأت حرب. أرقام وكلمات واضحة.',0,'Nena 99 Luftballons offizielles Video','Nena 99 Luftballons Songtext','',
[['der Luftballon','البالونة','Das Kind hat einen roten Luftballon.','Luftballon'],['die Zeit','الوقت','Hast du heute Zeit?','Zeit'],['der Horizont','الأفق','Die Sonne geht am Horizont unter.','Horizont'],['der Krieg','الحرب','Niemand will Krieg.','Krieg'],['denken an','يفكر في','Ich denke an meine Familie.','denke']]],
['auf','Auf uns','Andreas Bourani',
'A2','أغنية فرحة وتفاؤل اتشهرت مع كاس العالم 2014. بتتكرر فيها كلمات قليلة كتير.',0,'Andreas Bourani Auf uns offiziell','Andreas Bourani Auf uns Songtext','',
[['das Leben','الحياة','Das Leben in Deutschland ist teuer.','Leben'],['der Moment','اللحظة','Einen Moment, bitte!','Moment'],['bleiben','يفضل / يقعد','Ich bleibe heute zu Hause.','bleibe'],['heute','النهارده','Heute lerne ich zehn Wörter.','Heute'],['zusammen','مع بعض','Wir arbeiten zusammen.','zusammen']]],
['millionen','80 Millionen','Max Giesinger',
'A2','عن إنك تلاقي شخص واحد وسط 80 مليون (عدد سكان ألمانيا). كلمات: suchen, finden.',0,'Max Giesinger 80 Millionen offiziell','Max Giesinger 80 Millionen Songtext','',
[['die Million','المليون','Deutschland hat über 80 Millionen Einwohner.','Millionen'],['suchen','يدوّر على','Ich suche eine Wohnung.','suche'],['finden','يلاقي','Ich finde den Schlüssel nicht.','finde'],['die Stadt','المدينة','Hamburg ist eine große Stadt.','Stadt'],['endlich','أخيرًا','Endlich ist Freitag!','Endlich']]],
['atem','Atemlos durch die Nacht','Helene Fischer',
'A2','أشهر أغنية "شلاجر" (Schlager) في ألمانيا، بتتسمع في كل فرح وحفلة.',0,'Helene Fischer Atemlos durch die Nacht offiziell','Helene Fischer Atemlos durch die Nacht Songtext','',
[['die Nacht','الليل','Die Nacht ist kalt.','Nacht'],['die Liebe','الحب','Die Liebe ist wichtig.','Liebe'],['spüren','يحس','Ich spüre die Sonne.','spüre'],['atemlos','نفسه مقطوع','Nach dem Laufen bin ich atemlos.','atemlos'],['tanzen','يرقص','Wir tanzen auf der Party.','tanzen']]],
['haus','Haus am See','Peter Fox',
'B1','واحد بيحلم بحياته الجاية: بيت على البحيرة وعيلة كبيرة. كلام عن الحلم والمستقبل.',0,'Peter Fox Haus am See offiziell','Peter Fox Haus am See Songtext','',
[['das Haus','البيت','Das Haus hat einen Garten.','Haus'],['die Straße','الشارع','Die Straße ist sehr laut.','Straße'],['geboren','مولود','Ich bin in Kairo geboren.','geboren'],['das Ende','الآخر / النهاية','Am Ende des Tages bin ich müde.','Ende'],['alt werden','يكبر في السن','Ich möchte in Deutschland alt werden.','alt']]],
['gepaeck','Leichtes Gepäck','Silbermond',
'B1','فكرتها إن 99% من الحاجات اللي شايلها مش محتاجها. كلام عن البساطة.',0,'Silbermond Leichtes Gepäck offiziell','Silbermond Leichtes Gepäck Songtext','',
[['das Gepäck','الشنط','Mein Gepäck ist zu schwer.','Gepäck'],['leicht','خفيف / سهل','Die Prüfung war leicht.','leicht'],['brauchen','يحتاج','Ich brauche nicht viel.','brauche'],['eines Tages','في يوم من الأيام','Eines Tages spreche ich fließend Deutsch.','Tages'],['wegwerfen','يرمي','Ich werfe die alten Papiere weg.','werfe']]],
];
S.pr=S.pr||{};
let prTab='watch',prLv='all';
function prRow(lv){return['all','A1','A2','B1','B2'].map(x=>`<button class="${prLv===x?'':'gh'}" data-plv="${x}">${x==='all'?'الكل':x}</button>`).join('')}
const lvOk=l=>prLv==='all'||l.startsWith(prLv)||l.includes(prLv);
function rPrac(){const b=$('#prBody');if(!b)return;
 document.querySelectorAll('[data-pt]').forEach(x=>x.className=x.dataset.pt===prTab?'':'gh');
 $('#prLv').innerHTML=prRow();
 const done=Object.keys(S.pr).length;$('#prState').innerHTML=`<span class="pill">خلّصت ${done} من ${WATCH.length+SONGS.length}</span>`;
 if(prTab==='how'){b.innerHTML=`<h3>إزاي تستفيد من فيلم أو أغنية (طريقة 4 خطوات)</h3>
 <ol><li><b>اسمع مرة للمتعة</b> من غير ما توقف، حتى لو فهمت 20% بس.</li><li><b>اتعلم الكلمات المهمة</b> من هنا (اضغط "ضيفها للمراجعة" وهتجيلك في المراجعة اليومية).</li><li><b>اسمع تاني والكلمات قدامك</b>: في الأغاني افتح صفحة الكلمات، وفي الأفلام شغّل الترجمة <b>بالألماني</b> مش بالعربي.</li><li><b>كرر بصوتك</b> (Shadowing): وقّف بعد كل جملة وقولها زيه بالظبط، وبعدين اعمل التمرين.</li></ol>
 <p class="note">المستوى: A1 = لسه بادئ، A2 = بتفهم كلام الحياة اليومية، B1 = بتتكلم في أغلب المواقف. ابدأ بمستواك وماتقفزش لـ B2 بدري عشان ماتزهقش.</p>
 <p class="note">ليه مش كاتبين كلمات الأغاني الحديثة كاملة هنا؟ لأنها محمية بحقوق نشر. فإحنا بنحطلك الكلمات المهمة منها مع جمل من عندنا وتمرين، ولينك لصفحة الكلمات الكاملة. الأغاني الشعبية القديمة (زي Bruder Jakob) ملكية عامة فكلماتها كاملة هنا مع الترجمة.</p>
 <p class="note">بعض المسلسلات على ARD/ZDF Mediathek ممكن تكون مقفولة من مصر؛ استخدم الروابط الرسمية على يوتيوب.</p>`;return}
 if(prTab==='watch'){const it=WATCH.filter(w=>lvOk(w[2]));b.innerHTML=it.map(w=>`<div class="card" style="margin:10px 0"><div class="row" style="justify-content:space-between"><h3 class="ltr" style="margin:0">${esc(w[1])}</h3><span><span class="pill">${w[2]}</span> <span class="pill">${esc(w[3])}</span></span></div>
 <p>${esc(w[4])}</p><p class="note"><b>مهمتك:</b> ${esc(w[5])}</p><div class="row">${w[6].map(l=>`<a class="btn gh" href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('')}<button class="${S.pr[w[0]]?'ok':'gh'}" data-pdone="${w[0]}">${S.pr[w[0]]?'✓ اتفرجت':'اتفرجت عليه'}</button></div></div>`).join('')||'<p class="note">مفيش حاجة في المستوى ده.</p>';return}
 const it=SONGS.filter(s=>lvOk(s[3]));b.innerHTML=it.map(s=>`<div class="card" style="margin:10px 0"><div class="row" style="justify-content:space-between"><h3 style="margin:0"><span class="ltr">${esc(s[1])}</span> <small class="note">${esc(s[2])}</small></h3><span class="pill">${s[3]}</span></div>
 <p>${esc(s[4])}</p>
 <div class="row"><a class="btn gh" href="${yt(s[6])}" target="_blank" rel="noopener">اسمعها على يوتيوب</a>${s[5]?`<button class="gh" data-plyr="${s[0]}">الكلمات والترجمة</button>`:`<a class="btn gh" href="${gq(s[7])}" target="_blank" rel="noopener">صفحة الكلمات (Songtext)</a>`}<button class="gh" data-padd="${s[0]}">ضيف الكلمات للمراجعة</button><button class="red" data-ptest="${s[0]}">تمرين الأغنية</button><button class="${S.pr[s[0]]?'ok':'gh'}" data-pdone="${s[0]}">${S.pr[s[0]]?'✓ اتعلمتها':'اتعلمتها'}</button></div>
 <div id="ply-${s[0]}" hidden>${s[5]?s[8].map(l=>`<div class="row" style="border-bottom:1px solid var(--line);padding:6px 0">${sayBtn(l[0])}<div><div class="ltr" style="font-weight:600">${esc(l[0])}</div><small class="note">${esc(l[1])}</small></div></div>`).join(''):''}</div>
 <details style="margin-top:8px"><summary>الكلمات المهمة (${s[9].length})</summary>${s[9].map(v=>`<div class="row" style="padding:4px 0">${sayBtn(v[0])}<b class="ltr">${esc(v[0])}</b><span>= ${esc(v[1])}</span><small class="note ltr">${esc(v[2])}</small></div>`).join('')}</details></div>`).join('')||'<p class="note">مفيش حاجة في المستوى ده.</p>'}
function songById(id){return SONGS.find(s=>s[0]===id)}
function prAdd(s){let n=0;s[9].forEach((v,i)=>{const id='cs_'+s[0]+'_'+i;if(!S.custom.some(c=>c.id===id)){S.custom.push({id,de:v[0],ar:v[1],ex:v[2]});n++}if(!S.learned[id]){S.learned[id]=TODAY;S.srs[id]={d:TODAY,i:0,e:2.5,n:0}}});save();if(typeof head==='function')head();return n}
function prQs(s){const V=s[9],qs=[];
 shuf(V).forEach(v=>{const o=pick(V.filter(x=>x!==v),3).map(x=>x[1]);qs.push({k:'mc',sk:'listen',p:`<div class="qp">اسمع الكلمة من الأغنية واختار معناها</div><div class="row">${sayBtn(v[0],'')}</div>`,say:v[0],o:shuf([v[1],...o]),a:v[1]})});
 shuf(V).forEach(v=>{const o=pick(V.filter(x=>x[3]!==v[3]),3).map(x=>x[3]);const sent=v[2].split(' ').map(t=>t.replace(/[.,!?]/g,'')===v[3]?t.replace(v[3],'_____'):t).join(' ');qs.push({k:'mc',sk:'read',mute:1,ltr:1,p:`<div class="qp">كمّل الجملة بكلمة من الأغنية</div><div class="card ltr" style="background:var(--soft);border:0;font-size:18px">${esc(sent)}</div>`,o:shuf([v[3],...o]),a:v[3]})});
 pick(V,2).forEach(v=>qs.push(qSay(v[2])));
 return qs}
document.addEventListener('click',e=>{const t=e.target.closest('[data-pt],[data-plv],[data-pdone],[data-plyr],[data-padd],[data-ptest]');if(!t||!t.closest('#v-prac'))return;
 if(t.dataset.pt){prTab=t.dataset.pt;return rPrac()}
 if(t.dataset.plv){prLv=t.dataset.plv;return rPrac()}
 if(t.dataset.pdone){const id=t.dataset.pdone;if(S.pr[id])delete S.pr[id];else{S.pr[id]=TODAY;addXP(5,'practice')}save();return rPrac()}
 if(t.dataset.plyr){const d=$('#ply-'+t.dataset.plyr);d.hidden=!d.hidden;return}
 if(t.dataset.padd){const n=prAdd(songById(t.dataset.padd));toast(n?`اتضافت ${n} كلمات للمراجعة`:'الكلمات موجودة في المراجعة بالفعل');return}
 if(t.dataset.ptest){const s=songById(t.dataset.ptest);prAdd(s);startSession('تمرين: '+s[1],prQs(s),(p,sk)=>{if(typeof pushSkills==='function')pushSkills(sk,'song_'+s[0]);addXP(6,'practice');save();toast('خلصت تمرين الأغنية: '+p+'%');location.hash='prac';go('prac')})}
});
