const OPEN=[
['Hallo! Ich bin Ahmed aus Ägypten. Ich lerne Deutsch und kann dir Arabisch beibringen.','أهلا! أنا أحمد من مصر. بتعلم ألماني وأقدر أعلمك عربي.'],
['Mein Deutsch ist noch nicht so gut. Kannst du bitte langsam schreiben?','الألماني بتاعي لسه مش قوي. ممكن تكتب ببطء؟'],
['Kannst du meinen Satz korrigieren?','ممكن تصحح جملتي؟'],
['Hast du Lust auf einen Sprachaustausch per Sprachnachricht?','تحب نعمل تبادل لغة برسايل صوتية؟'],
['Was bedeutet dieses Wort?','الكلمة دي معناها إيه؟'],
['Wie sagt man das auf Deutsch?','بتتقال إزاي دي بالألماني؟']
];
const WT=[
{lv:'A1',t:'عرّف نفسك',task:'اكتب 40 كلمة: اسمك، سنك، منين، ساكن فين، بتشتغل إيه، بتتكلم لغات إيه، وهواية.',min:40,ck:[['اسم',/hei(ß|ss)e|name ist/i],['البلد',/komme aus/i],['السكن',/wohne/i],['الشغل',/arbeite|bin .*(ingenieur|student|lehrer|arzt)|beruf/i],['اللغات',/spreche/i],['هواية',/gern/i]],model:'Hallo! Ich heiße Ahmed. Ich bin 28 Jahre alt. Ich komme aus Ägypten und wohne in Kairo. Ich bin Ingenieur von Beruf. Ich spreche Arabisch, Englisch und ein bisschen Deutsch. In meiner Freizeit spiele ich gern Fußball.'},
{lv:'A1',t:'رسالة لصاحبك: مش هقدر آجي',task:'صاحبك عازمك يوم السبت. اكتب له 30 كلمة: إنك مش هتقدر تيجي، وليه، واقترح ميعاد تاني.',min:30,ck:[['تحية البداية',/^(hallo|hi|lieber|liebe)/i],['الاعتذار',/leider|tut mir leid/i],['السبب (weil)',/weil|denn/i],['اقتراح ميعاد',/montag|dienstag|mittwoch|donnerstag|freitag|sonntag|nächste|am /i],['تحية الختام',/grüße|gruß|bis bald|tschüss/i]],model:'Hallo Jonas,\ndanke für die Einladung! Leider kann ich am Samstag nicht kommen, weil ich arbeiten muss. Hast du am Sonntag Zeit? Wir können zusammen Kaffee trinken.\nViele Grüße\nAhmed'},
{lv:'A2',t:'إيميل لصاحب الشقة: التدفئة بايظة',task:'اكتب 50 كلمة لصاحب الشقة (رسمي بـ Sie): التدفئة مش شغالة من 3 أيام، الجو برد، واطلب إنه يبعت حد يصلحها وقول إمتى إنت في البيت.',min:50,ck:[['تحية رسمية',/sehr geehrte|guten tag/i],['المشكلة (Heizung)',/heizung/i],['من إمتى',/seit/i],['الطلب بأدب',/können sie|könnten sie|bitte/i],['مواعيدك',/uhr|zu hause|montag|dienstag|mittwoch|donnerstag|freitag/i],['ختام رسمي',/freundlichen grüßen|mit freundlichen/i]],model:'Sehr geehrter Herr Becker,\nleider funktioniert die Heizung in meiner Wohnung seit drei Tagen nicht. Es ist sehr kalt. Können Sie bitte einen Techniker schicken? Ich bin jeden Tag ab 17 Uhr zu Hause, am Samstag den ganzen Tag.\nVielen Dank im Voraus.\nMit freundlichen Grüßen\nAhmed Hassan'},
{lv:'A2',t:'إلغاء ميعاد الدكتور',task:'اكتب 40 كلمة للعيادة: إنك مش هتقدر تيجي ميعاد بكره الساعة 10، واعتذر، واطلب ميعاد جديد الأسبوع الجاي.',min:40,ck:[['تحية رسمية',/sehr geehrte|guten tag/i],['الميعاد',/termin/i],['الاعتذار',/leider|entschuldigung|tut mir leid/i],['طلب ميعاد جديد',/neuen termin|anderen termin/i],['ختام',/grüßen/i]],model:'Sehr geehrte Damen und Herren,\nich habe morgen um 10 Uhr einen Termin bei Dr. Weber. Leider kann ich nicht kommen, weil ich krank bin. Entschuldigung! Kann ich bitte nächste Woche einen neuen Termin bekommen?\nMit freundlichen Grüßen\nAhmed Hassan'},
{lv:'B1',t:'رأيك: الشغل في بلد تاني',task:'اكتب 80 كلمة في منتدى: إيه مميزات وعيوب إنك تشتغل في بلد تانية؟ وإيه رأيك إنت؟ استخدم روابط زي: einerseits / andererseits / meiner Meinung nach / deshalb.',min:80,ck:[['رأي',/meiner meinung nach|ich finde|ich denke/i],['ميزة',/vorteil|einerseits/i],['عيب',/nachteil|andererseits/i],['رابط سبب/نتيجة',/deshalb|weil|denn|darum/i],['خاتمة',/insgesamt|zum schluss|deshalb/i]],model:'Meiner Meinung nach ist es eine gute Idee, im Ausland zu arbeiten. Einerseits kann man viel lernen: eine neue Sprache, eine neue Kultur und neue Methoden im Beruf. Außerdem verdient man oft mehr Geld. Andererseits ist es nicht leicht, weil man die Familie und die Freunde vermisst. Am Anfang ist auch die Bürokratie schwierig. Insgesamt finde ich, dass die Vorteile größer sind. Deshalb lerne ich jetzt Deutsch und möchte in zwei Jahren in Deutschland arbeiten.'}
];
const GRAM=[
['قواعد تخمين der/die/das','<table><tr><th>لو الاسم بينتهي بـ</th><th>الأداة غالبًا</th></tr><tr><td class="de">-ung, -heit, -keit, -schaft, -ion, -tät</td><td><span class="art die">die</span> دايمًا</td></tr><tr><td class="de">-e</td><td><span class="art die">die</span> في 90%</td></tr><tr><td class="de">-chen, -lein, -um, -ment</td><td><span class="art das">das</span> دايمًا</td></tr><tr><td class="de">-er (شخص), -ismus, -ling</td><td><span class="art der">der</span></td></tr><tr><td>الأيام والشهور والفصول</td><td><span class="art der">der</span></td></tr></table>'],
['الضمائر وsein وhaben','<table><tr><th>الضمير</th><th>المعنى</th><th>sein (يكون)</th><th>haben (عنده)</th></tr><tr><td class="de">ich</td><td>أنا</td><td class="de">bin</td><td class="de">habe</td></tr><tr><td class="de">du</td><td>إنت</td><td class="de">bist</td><td class="de">hast</td></tr><tr><td class="de">er/sie/es</td><td>هو/هي</td><td class="de">ist</td><td class="de">hat</td></tr><tr><td class="de">wir</td><td>إحنا</td><td class="de">sind</td><td class="de">haben</td></tr><tr><td class="de">ihr</td><td>إنتوا</td><td class="de">seid</td><td class="de">habt</td></tr><tr><td class="de">sie/Sie</td><td>هم/حضرتك</td><td class="de">sind</td><td class="de">haben</td></tr></table>'],
['الحالات (Kasus) في جدول واحد','الحالة يعني دور الاسم في الجملة: فاعل (Nominativ)، مفعول (Akkusativ)، أو بعد حروف زي mit/bei (Dativ).<div class="scroll"><table><tr><th></th><th>مذكر</th><th>مؤنث</th><th>محايد</th><th>جمع</th></tr><tr><td>Nominativ</td><td class="de">der / ein</td><td class="de">die / eine</td><td class="de">das / ein</td><td class="de">die</td></tr><tr><td>Akkusativ</td><td class="de">den / einen</td><td class="de">die / eine</td><td class="de">das / ein</td><td class="de">die</td></tr><tr><td>Dativ</td><td class="de">dem / einem</td><td class="de">der / einer</td><td class="de">dem / einem</td><td class="de">den (+n)</td></tr></table></div><p class="note">مثال: <span class="ltr">Der Mann gibt dem Kind einen Apfel.</span> = الراجل بيدي الطفل تفاحة.</p>'],
['ترتيب الجملة','<b>1)</b> الفعل في المكان التاني: <span class="ltr">Morgen fahre ich nach Berlin.</span><br><b>2)</b> سؤال نعم/لا الفعل الأول: <span class="ltr">Fährst du nach Berlin?</span><br><b>3)</b> بعد weil / dass الفعل في الآخر: <span class="ltr">…, weil ich Deutsch lerne.</span><br><b>4)</b> TeKaMoLo: زمان ← سبب ← طريقة ← مكان: <span class="ltr">Ich fahre heute wegen der Arbeit mit dem Zug nach Hamburg.</span>'],
['النفي: nicht ولا kein؟','<b class="ltr">kein</b> لنفي اسم من غير أداة أو بـ ein: <span class="ltr">Ich habe kein Auto.</span><br><b class="ltr">nicht</b> لنفي أي حاجة تانية (فعل، صفة، اسم بأداة der): <span class="ltr">Ich arbeite nicht. Das ist nicht teuer.</span>'],
['حروف الجر الأساسية','<b>+Akkusativ:</b> <span class="ltr">für, ohne, durch, gegen, um</span><br><b>+Dativ:</b> <span class="ltr">mit, bei, nach, von, zu, aus, seit</span><br><b>الاتنين (مكان):</b> <span class="ltr">in, an, auf…</span> لو فيه حركة = Akkusativ، لو ثابت = Dativ.<br><span class="ltr">Ich gehe in die Stadt. / Ich bin in der Stadt.</span>']
];
const IRR={
sein:['bin','bist','ist','sind','seid','sind'],haben:['habe','hast','hat','haben','habt','haben'],werden:['werde','wirst','wird','werden','werdet','werden'],
können:['kann','kannst','kann','können','könnt','können'],müssen:['muss','musst','muss','müssen','müsst','müssen'],wollen:['will','willst','will','wollen','wollt','wollen'],
dürfen:['darf','darfst','darf','dürfen','dürft','dürfen'],sollen:['soll','sollst','soll','sollen','sollt','sollen'],mögen:['mag','magst','mag','mögen','mögt','mögen'],
möchten:['möchte','möchtest','möchte','möchten','möchtet','möchten'],wissen:['weiß','weißt','weiß','wissen','wisst','wissen']
};
const STEM={sprechen:'sprich',essen:'iss',fahren:'fähr',lesen:'lies',sehen:'sieh',nehmen:'nimm',geben:'gib',schlafen:'schläf',laufen:'läuf',treffen:'triff',helfen:'hilf',vergessen:'vergiss',tragen:'träg',waschen:'wäsch',fallen:'fäll',halten:'hält',empfehlen:'empfiehl',sterben:'stirb',werfen:'wirf',fangen:'fäng'};
const HOER=[
['Achtung am Gleis sieben: Der Zug nach Berlin hat zehn Minuten Verspätung.','القطر اللي رايح برلين متأخر قد إيه؟',['10 دقايق','7 دقايق','20 دقيقة'],0],
['Hallo Ahmed, hier ist Lena. Wir treffen uns morgen um halb drei vor dem Kino.','هيتقابلوا الساعة كام؟',['2:30','3:30','2:00'],0],
['Liebe Kunden, heute sind alle Schuhe zwanzig Prozent billiger.','إيه اللي عليه خصم؟',['الجزم','الهدوم','الأكل'],0],
['Guten Tag, Praxis Doktor Weber. Die Praxis ist am Mittwoch geschlossen.','العيادة قافلة إمتى؟',['الأربع','الاتنين','الجمعة'],0],
['Der Bus Nummer zwölf fährt heute nicht. Bitte nehmen Sie die U-Bahn.','الناس تركب إيه النهارده؟',['المترو','أتوبيس 12','تاكسي'],0]
];
const LESEN=[
['Bürgeramt Mitte – Öffnungszeiten: Montag bis Freitag 8 bis 13 Uhr. Nur mit Termin!','ينفع تروح يوم السبت؟',['لا','أيوه'],0],
['Suche Mitbewohner! Zimmer 18 m², 450 Euro warm, ab 1. März frei. Tel. 0176 …','الأوضة فاضية من إمتى؟',['أول مارس','أول مايو','النهارده'],0],
['Liebe Nachbarn, am Samstag feiern wir meinen Geburtstag. Es wird vielleicht ein bisschen laut. Entschuldigung! Ihr Tom','Tom بيعتذر عن إيه؟',['الدوشة','العربية','الزبالة'],0],
['Deutschkurs A1 – Montag und Mittwoch, 18 bis 20 Uhr. Der Kurs kostet nichts.','الكورس بكام؟',['ببلاش','20 يورو','18 يورو'],0],
['Restaurant Sonne: Heute Ruhetag. Morgen ab 11 Uhr wieder geöffnet.','المطعم فاتح النهارده؟',['لا','أيوه'],0]
];
const ROAD=[
['شهر 1–3','A1 من الموقع ده','المحطات 1 لـ 12 هنا + Nicos Weg A1. ساعة ونص يوميًا. امتحان شهري آخر كل شهر.'],
['شهر 3','امتحان Goethe A1 (اختياري)','لو هتقدم على Chancenkarte بالألماني، A1 من الشروط. لو مش محتاجه كمّل علطول.'],
['شهر 4–6','A2 + بداية كلام حقيقي','محطات A2 + Tandem مرتين في الأسبوع + كتابة إيميلات رسمية.'],
['شهر 7–9','B1 + امتحان Goethe B1','B1 هو المفتاح لأغلب الشغل والـ Ausbildung. سعره في القاهرة 10,750 جنيه (7,000 لطلاب جوته) حسب آخر تحديث.'],
['شهر 9–12','الأوراق: معادلة شهادتك + السي ڤي الألماني','معادلة الشهادة (Anerkennung) + Lebenslauf ألماني + تقديم على شغل من مصر.'],
['شهر 12–16','الفيزا والسفر','Chancenkarte: محتاج A1 ألماني أو B2 إنجليزي + 6 نقاط + إثبات مصاريف 1,091 يورو في الشهر. الحجز بقى عن طريق البوابة القنصلية من 1 أكتوبر 2026.'],
['أول أسبوع هناك','Anmeldung وحساب بنك وتأمين صحي','سجّل عنوانك، افتح حساب، اعمل التأمين الصحي، وهتوصلك Steuer-ID بالبريد.']
];
const PHR=[
['المصلحة','Ich möchte mich anmelden.','عايز أسجّل عنواني.'],['المصلحة','Können Sie das bitte langsam wiederholen?','ممكن تعيد ده ببطء لو سمحت؟'],
['السكن','Ist die Wohnung noch frei?','الشقة لسه فاضية؟'],['السكن','Wie hoch ist die Warmmiete?','الإيجار بالمصاريف كام؟'],
['الدكتور','Ich brauche einen Termin, bitte.','محتاج ميعاد لو سمحت.'],['الشغل','Ich habe fünf Jahre Berufserfahrung.','عندي خمس سنين خبرة.'],
['الشغل','Wann kann ich anfangen?','إمتى أقدر أبدأ؟'],['المواصلات','Welcher Bus fährt zum Hauptbahnhof?','أنهي أتوبيس رايح المحطة الرئيسية؟'],
['عام','Entschuldigung, ich verstehe das nicht.','آسف، مش فاهم ده.']
];
const OFFI=[
['Make it in Germany','البوابة الرسمية للشغل في ألمانيا: الفيزا والـ Chancenkarte بالعربي.','https://www.make-it-in-germany.com/ar/'],
['البوابة القنصلية (Auslandsportal)','حجز مواعيد الفيزا والتقديم أونلاين.','https://digital.diplo.de/visa'],
['anabin','تشوف شهادتك وجامعتك معترف بيها ولا لأ.','https://anabin.kmk.org'],
['Anerkennung in Deutschland','معادلة الشهادات المهنية خطوة بخطوة.','https://www.anerkennung-in-deutschland.de'],
['Goethe-Institut Kairo','مواعيد وأسعار امتحانات Goethe في مصر.','https://www.goethe.de/ins/eg/ar/index.html'],
['Jobbörse (Arbeitsagentur)','أكبر موقع وظايف حكومي.','https://www.arbeitsagentur.de/jobsuche/'],
['ausbildung.de','دوّر على Ausbildung (تدريب مهني بمرتب).','https://www.ausbildung.de']
];
const GOETHE='<p>امتحان A1 الرسمي اسمه <b class="ltr">Start Deutsch 1</b> وفيه 4 أجزاء، والنجاح من 60%:</p><table><tr><th>الجزء</th><th>الوقت تقريبًا</th><th>بتعمل إيه</th></tr><tr><td>Hören (سماع)</td><td>20 دقيقة</td><td>إعلانات ومكالمات قصيرة، اختار الإجابة</td></tr><tr><td>Lesen (قراءة)</td><td>25 دقيقة</td><td>إعلانات ولافتات ورسايل قصيرة</td></tr><tr><td>Schreiben (كتابة)</td><td>20 دقيقة</td><td>تملا استمارة + رسالة قصيرة 30 كلمة</td></tr><tr><td>Sprechen (كلام)</td><td>15 دقيقة</td><td>تعرّف نفسك، تسأل وترد، تطلب حاجة بأدب</td></tr></table><p class="note">اتأكد من التفاصيل والأسعار على موقع جوته قبل ما تحجز. التمارين اللي تحت تقليد لشكل الامتحان بمحتوى من عندنا.</p>';
const BADGES=[['first','أول خطوة','خلّصت أول تمرين',s=>Object.keys(s.done).length>=1],['s3','3 أيام','سلسلة 3 أيام',s=>streak()>=3],['s7','أسبوع كامل','سلسلة 7 أيام',s=>streak()>=7],['s30','شهر حديد','سلسلة 30 يوم',s=>streak()>=30],['w50','50 كلمة','اتعلمت 50 كلمة',s=>learnedN()>=50],['w150','150 كلمة','اتعلمت 150 كلمة',s=>learnedN()>=150],['rev100','مراجع جامد','100 مراجعة',s=>tot('review')>=100],['write1','كاتب','أول كتابة',s=>s.writes.length>=1],['dlg3','بتتكلم','خلّصت 3 حوارات',s=>tot('dialog')>=3],['exam','ناجح','عدّيت امتحان شهري',s=>s.exams.some(e=>e.p>=70)],['a1','محطة A1','خلّصت كل دروس A1',s=>L.every((l,i)=>(l.lv||'A1')!=='A1'||s.done[i]>=70)],['xp1k','1000 نقطة','جمعت 1000 نقطة',s=>s.xp>=1000]];
/* ===== v3 additions ===== */
LIB.splice(4,0,['A1','تعلم اللغة الألمانية مع شحاته (عربي)','من الصفر بالعربي، وبيشرح القواعد خطوة خطوة.',yt('تعلم اللغة الالمانية مع شحاته')],['A1','خالد بوزان (عربي)','قواعد بالتفصيل مع تمارين.',yt('خالد بوزان الماني قواعد')],['A1','Deutsch für dich (Goethe)','تمارين ومجتمع مجاني من معهد جوته.','https://www.goethe.de/de/spr/ueb/dfd.html']);
LIB.push(['B1','Language Reactor (إضافة لكروم)','ترجمتين مع بعض على يوتيوب ونتفليكس: ألماني + عربي.','https://www.languagereactor.com']);
const STORIES=[
{t:'أول يوم في برلين',li:1,de:['Ahmed kommt aus Kairo.','Heute ist sein erster Tag in Berlin.','Er geht in ein Café und sagt: „Guten Morgen! Einen Kaffee, bitte.“','Die Frau lächelt: „Gern. Woher kommen Sie?“','„Ich komme aus Ägypten“, sagt Ahmed.'],ar:['أحمد من القاهرة.','النهارده أول يوم ليه في برلين.','بيدخل كافيه ويقول: "صباح الخير! قهوة لو سمحت."','الست بتبتسم: "حاضر. حضرتك منين؟"','أحمد بيقول: "أنا من مصر".'],q:[['أحمد منين؟',['القاهرة','برلين','ميونخ'],0],['طلب إيه؟',['قهوة','شاي','مية'],0]]},
{t:'العيلة على الفيديو',li:3,de:['Am Sonntag spricht Ahmed mit seiner Familie.','Seine Mutter fragt: „Wie geht es dir?“','„Gut, danke! Ich lerne jeden Tag Deutsch.“','Sein Bruder lacht: „Sag etwas auf Deutsch!“','Ahmed sagt: „Ich vermisse euch.“'],ar:['يوم الحد أحمد بيكلم عيلته.','مامته بتسأل: "إزيك؟"','"كويس، شكرًا! بتعلم ألماني كل يوم."','أخوه بيضحك: "قول حاجة بالألماني!"','أحمد بيقول: "وحشتوني".'],q:[['بيكلم عيلته إمتى؟',['يوم الحد','يوم السبت','كل يوم'],0],['مين قال "قول حاجة بالألماني"؟',['أخوه','مامته','باباه'],0]]},
{t:'فين المحطة؟',li:5,de:['Ahmed sucht den Bahnhof.','Er fragt einen Mann: „Entschuldigung, wo ist der Bahnhof?“','„Gehen Sie geradeaus und dann rechts.“','Ahmed geht geradeaus, aber dann geht er links.','Jetzt ist er im Park. Kein Problem, er fragt noch einmal!'],ar:['أحمد بيدوّر على المحطة.','بيسأل راجل: "لو سمحت، فين المحطة؟"','"امشي على طول وبعدين يمين."','أحمد بيمشي على طول، بس بعدين بيروح شمال.','دلوقتي هو في الجنينة. مش مشكلة، هيسأل تاني!'],q:[['الراجل قال يروح فين بعد على طول؟',['يمين','شمال','يرجع'],0],['أحمد وصل فين؟',['الجنينة','المحطة','الكافيه'],0]]},
{t:'شقة جديدة',li:8,de:['Ahmed sucht eine Wohnung.','Die Wohnung hat zwei Zimmer, eine Küche und ein Bad.','Die Miete ist 650 Euro warm.','Das ist teuer, aber die Wohnung ist schön und hell.','Ahmed sagt: „Ich nehme sie!“'],ar:['أحمد بيدوّر على شقة.','الشقة فيها أوضتين ومطبخ وحمام.','الإيجار 650 يورو بالمصاريف.','ده غالي، بس الشقة حلوة ومنوّرة.','أحمد بيقول: "هاخدها!"'],q:[['الشقة فيها كام أوضة؟',['2','3','1'],0],['الإيجار كام؟',['650 يورو','560 يورو','600 يورو'],0]]},
{t:'عند الدكتور',li:10,de:['Ahmed ist krank. Er hat Kopfschmerzen und Fieber.','Er ruft die Praxis an: „Ich brauche heute einen Termin.“','„Kommen Sie um elf Uhr.“','Der Arzt sagt: „Trinken Sie viel Wasser und schlafen Sie.“','Er bekommt ein Rezept für die Apotheke.'],ar:['أحمد عيّان. عنده صداع وسخونية.','بيكلم العيادة: "محتاج ميعاد النهارده."','"تعالى الساعة 11."','الدكتور بيقول: "اشرب مية كتير ونام."','بياخد روشتة للصيدلية.'],q:[['أحمد عنده إيه؟',['صداع وسخونية','وجع بطن','كحة'],0],['الميعاد الساعة كام؟',['11','10','12'],0]]},
{t:'يوم عادي في هامبورج',li:13,de:['Lena steht um sechs Uhr auf.','Sie duscht, frühstückt und trinkt einen Kaffee.','Um halb acht fährt sie mit dem Bus zur Arbeit.','In der Mittagspause isst sie mit einer Kollegin.','Nach dem Feierabend kauft sie im Supermarkt ein.','Am Abend kocht sie, sieht fern und geht um elf Uhr ins Bett.'],ar:['لينا بتصحى الساعة ستة.','بتاخد دُش وتفطر وتشرب قهوة.','الساعة سبعة ونص بتروح الشغل بالأتوبيس.','في بريك الغدا بتاكل مع زميلتها.','بعد الشغل بتشتري حاجات من السوبر ماركت.','بالليل بتطبخ وتتفرج على التليفزيون وتنام الساعة حداشر.'],q:[['لينا بتصحى إمتى؟',['الساعة 6','الساعة 7:30','الساعة 11'],0],['بتروح الشغل بإيه؟',['بالأتوبيس','بالقطر','بالعجلة'],0],['بتعمل إيه بعد الشغل؟',['بتشتري حاجات','بتروح الجيم','بتنام'],0]]}
];
const GD=[
['Ich ___ Ahmed.',['bin','bist','ist'],'bin','مع ich دايمًا bin.'],['Du ___ aus Ägypten.',['kommst','komme','kommt'],'kommst','du ← -st'],['Er ___ in Berlin.',['wohnt','wohnst','wohne'],'wohnt','er ← -t'],['Wir ___ Deutsch.',['lernen','lernt','lernst'],'lernen','wir ← -en زي المصدر'],
['Ich ___ einen Bruder.',['habe','hat','bin'],'habe','haben = عنده'],['___ Tisch ist groß.',['Der','Die','Das'],'Der','der Tisch'],['___ Küche ist klein.',['Die','Der','Das'],'Die','die Küche (بتخلص بـ e)'],['Ich kaufe ___ Tisch.',['den','der','dem'],'den','Akkusativ: der ← den'],
['Ich habe ___ Auto.',['kein','nicht','keine'],'kein','نفي اسم = kein'],['Das ist ___ teuer.',['nicht','kein','keine'],'nicht','نفي صفة = nicht'],['Heute ___ ich.',['arbeite','ich arbeite','arbeitet'],'arbeite','الفعل في المكان التاني: Heute arbeite ich'],['Ich ___ gut Deutsch sprechen.',['kann','können','kannst'],'kann','können مع ich = kann'],
['___ wohnst du?',['Wo','Wer','Was'],'Wo','wo = فين'],['Ich fahre mit ___ Bus.',['dem','den','der'],'dem','mit + Dativ: der ← dem'],['Ich fülle das Formular ___.',['aus','an','mit'],'aus','ausfüllen بيتفصل'],['Ich ___ nach Berlin gefahren.',['bin','habe','ist'],'bin','الحركة بـ sein في Perfekt'],
['Ich ___ in Kairo gearbeitet.',['habe','bin','hat'],'habe','أغلب الأفعال بـ haben'],['Das Mädchen ist ___.',['nett','netter','nette'],'nett','بعد sein الصفة من غير نهاية'],['Ich lerne Deutsch, ___ ich in Deutschland arbeiten möchte.',['weil','und','aber'],'weil','weil = عشان، والفعل في الآخر'],['Kannst du mir ___?',['helfen','hilfst','hilft'],'helfen','بعد الفعل المساعد المصدر في الآخر']
];
const PLACE=[['Hallo','أهلا'],['Danke','شكرًا'],['die Mutter','الأم'],['der Bahnhof','محطة القطر'],['heute','النهارده'],['die Wohnung','الشقة'],['teuer','غالي'],['der Termin','الميعاد'],['die Erfahrung','الخبرة'],['das Formular','الاستمارة'],['die Verspätung','التأخير'],['die Umwelt','البيئة'],['die Meinung','الرأي'],['verantwortlich','مسؤول'],['die Voraussetzung','الشرط']];
const DICTS=[['Langenscheidt (ألماني ↔ عربي)',w=>'https://de.langenscheidt.com/arabisch-deutsch/search?term='+encodeURIComponent(w)],['Reverso Context (جمل حقيقية)',w=>'https://context.reverso.net/translation/german-arabic/'+encodeURIComponent(w)],['Forvo (نطق ناس ألمان)',w=>'https://forvo.com/word/'+encodeURIComponent(w)+'/#de'],['Verbformen (تصريف كامل)',w=>'https://www.verbformen.de/?w='+encodeURIComponent(w)],['Google Translate',w=>'https://translate.google.com/?sl=de&tl=ar&text='+encodeURIComponent(w)]];
const COVER=[
['DW Nicos Weg','منهج متدرج بقصة','✓','المنهج 14 محطة + لينك لكل حلقة + "القصص"'],
['Goethe Deutsch für dich','تمارين قواعد','✓','تمارين القواعد (20 سؤال) + لينك'],
['Duolingo','سلسلة، نقاط، أوسمة، تمارين ألعاب، توصيل كلمات','✓','كله موجود + تجميد السلسلة + دوري أسبوعي ضد نفسك'],
['Duolingo','قصص قصيرة','✓','6 قصص بصوت وترجمة وأسئلة'],
['Duolingo','دوري مع ناس تانيين','≈','دوري ضد أسابيعك اللي فاتت (مفيش حسابات ناس في موقع مجاني بدون تسجيل)'],
['Duolingo Max','محادثة AI وشرح الغلطة','✓','المدرّس الذكي (تمثيل مواقف + شرح الغلط بالعربي) + الحوارات التمثيلية'],
['Babbel','دروس + قواعد + تعرّف على الكلام','✓','الدروس + قاعدة كل درس + الميكروفون'],
['Babbel','امتحان تحديد مستوى','✓','"حدد مستواك" في الامتحانات'],
['Babbel Live','حصص مع مدرس','✗','مستحيل مجانًا. البديل: Tandem + Claude + حصة italki لو احتجت'],
['Busuu','خطة دراسة + كتابة مع تصحيح','✓','خطة النهارده + الكتابة + LanguageTool + المدرّس الذكي'],
['Busuu','تصحيح من ناطقين أصليين','≈','المدرّس الذكي + LanguageTool + زرار "اطلب تصحيح من ألماني" تبعته في HelloTalk'],
['Anki','مراجعة متباعدة + كروت من عندك','✓','المراجعة الذكية + زوّد كلمة'],
['Anki','تصفح وبحث وتعديل الكروت وتصدير','✓','"قاموسي": بحث، حذف، صعب، وتصدير لـ Anki'],
['Tandem / HelloTalk','كلام مع ألمان حقيقيين','≈','صفحة "اتكلم مع ألمان": أماكن مجانية فيها ألمان + خطة مكالمة + رسايل جاهزة + سجل مكالماتك. المكالمة نفسها بتبقى على Tandem أو Discord'],
['HelloTalk','ترجمة ونطق أي كلمة','✓','"دوّر على كلمة": قاموس عربي، جمل حقيقية، ونطق ناس ألمان'],
['italki / Preply','مدرس خصوصي','≈','المدرّس الذكي جوه الموقع: بيكلمك ويصحح بالعربي (مجاني بمفتاح Gemini). مش بشري، بس متاح 24 ساعة'],
['Lingoda','حصص جماعية مباشرة','✗','بالفلوس بس. البديل: الحوارات + Tandem'],
['Goethe-Institut','شهادة رسمية','✗','لازم امتحان رسمي. الموقع بيجهزك: تجربة Hören و Lesen + الكتابة + الكلام'],
['يوتيوب عربي','شرح بالعربي','✓','قاعدة كل درس بالعربي + لينكات القنوات'],
['Easy German / Extr@','سماع وأفلام','✓','مكتبة السماع + إملاء + Language Reactor'],
['كل التطبيقات','تذكير يومي','✓','زرار يضيف تذكير يومي لتقويم موبايلك'],
['كل التطبيقات','يشتغل من غير نت','✓','بعد ما ترفعه وتثبّته كتطبيق']
];

const COMM=[
['Tandem','تطبيق موبايل: ألمان بيتعلموا عربي، شات وصوت وفيديو.','https://www.tandem.net'],
['HelloTalk','زي Tandem، والتصحيح جوه الرسالة نفسها.','https://www.hellotalk.com'],
['Discord: Deutsch Lernen und Debattieren','سيرفر كبير (أكتر من 20 ألف عضو): قنوات صوت وأمسيات كلام.','https://discord.com/servers/deutsch-lernen-und-debattieren-773685835462606868'],
['Discord: سيرفرات تعلم الألماني','قايمة سيرفرات بتتحدّث (اختار اللي فيه قنوات صوت للمبتدئين).','https://disboard.org/servers/tag/german-learning'],
['r/German','أكبر مجتمع لمتعلمي الألماني على Reddit: اسأل وانشر نص للتصحيح.','https://www.reddit.com/r/German/'],
['r/Language_Exchange','دوّر على شريك ألماني بيتعلم عربي.','https://www.reddit.com/r/language_exchange/'],
['ConversationExchange','موقع مجاني قديم لإيجاد شركاء، فيه بحث بالمدينة كمان.','https://www.conversationexchange.com']
];
const SCRIPT={A1:['دقيقتين: سلام وتعريف (اسمي، منين، ساكن فين).','5 دقايق: كل واحد يسأل 5 أسئلة من الدرس (Was machst du? Hast du Geschwister?).','5 دقايق: اطلب منه يقول 5 كلمات من حياته وإنت تكررها.','3 دقايق: اكتبله جملة وهو يصححها في الشات.','15 دقيقة: بالعربي، إنت المدرّس.'],A2:['3 دقايق: يومك امبارح عمل إيه (Perfekt).','7 دقايق: موضوع واحد: الشغل أو السكن أو الأكل في البلدين.','5 دقايق: اسأله عن 3 تعبيرات بيقولها الألمان كل يوم.','15 دقيقة: بالعربي.'],B1:['10 دقايق: نقاش رأي (المواصلات، الشغل من البيت…) واستخدم meiner Meinung nach / einerseits.','5 دقايق: احكيله خبر قريته واطلب رأيه.','15 دقيقة: بالعربي.']};
/* ===== core ===== */
Object.assign(P,P2);
const pic=(k,sz)=>k&&P[k]?`<svg class="pic" viewBox="0 0 64 64" aria-hidden="true"${sz?` style="width:${sz}px;height:${sz}px"`:''}>${P[k]}</svg>`:'';
L.push(...NEWL);
