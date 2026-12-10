/* grammar tip per unit, by index */
const GT=[
['الألماني بيفرّق بين "إنت" الرسمي والعادي','<b class="ltr">du</b> = إنت (لصاحبك والعيلة). <b class="ltr">Sie</b> = حضرتك (للغريب والمدير والموظف). في الشغل والمصالح دايمًا Sie.','Wie geht es Ihnen? / Wie geht es dir?'],
['الفعل بيتغيّر مع الضمير','<b class="ltr">ich komme, du kommst, er kommt</b>. احفظ النهايات: ich ‎-e، du ‎-st، er/sie ‎-t، wir ‎-en.','Ich wohne in Kairo. Er wohnt in Berlin.'],
['الأرقام من 21 لـ 99 بالمقلوب','بتقول الآحاد الأول وبعدين العشرات: 21 = einundzwanzig (واحد و عشرين). زي العربي بالظبط!','35 = fünfunddreißig'],
['أداة الاسم جزء منه','كل اسم ليه der أو die أو das. احفظ الاسم دايمًا بأداته ولونه. die Mutter, der Vater, das Kind.','Das ist meine Mutter.'],
['möchte = عايز (بأدب)','للطلب في المطعم والكافيه: Ich möchte + الحاجة. أدب من ich will.','Ich möchte einen Kaffee, bitte.'],
['W-Fragen: أسئلة بـ W','wo = فين، wohin = على فين، woher = منين، wann = إمتى، wie = إزاي، was = إيه، wer = مين.','Wo ist der Bahnhof?'],
['الفعل دايمًا في المكان التاني','في الجملة العادية الفعل هو العنصر رقم 2 مهما حصل. لو بدأت بالوقت، الفاعل يتأخر.','Heute arbeite ich. (مش Heute ich arbeite)'],
['الأفعال المساعدة (Modalverben)','können/müssen/wollen: الفعل المساعد في المكان التاني، والفعل الأصلي في آخر الجملة.','Ich kann gut Deutsch sprechen.'],
['ein / eine / kein','ein للمذكر والمحايد، eine للمؤنث. والنفي للاسم بـ kein/keine.','Ich habe ein Zimmer. Ich habe keine Küche.'],
['المفعول به (Akkusativ)','der بتبقى den لما الاسم يبقى مفعول. die و das زي ما هم.','Ich kaufe den Tisch. Ich kaufe die Hose.'],
['weh tun و Schmerzen','عشان تقول حاجة بتوجعك: Mein Kopf tut weh. أو Ich habe Kopfschmerzen.','Mein Bauch tut weh.'],
['gern = بحب أعمل','حط gern بعد الفعل عشان تقول بتحب تعمل الحاجة. nicht gern = مش بحب.','Ich schwimme gern. Ich koche nicht gern.'],
['الأفعال اللي بتتفصل (trennbare Verben)','زي anmelden و ausfüllen: الجزء الأول بيروح آخر الجملة.','Ich fülle das Formular aus.'],
['اطلب بأدب رسمي (Imperativ مع Sie)','في المصالح هتسمع الفعل الأول وبعده Sie: <b class="ltr">Füllen Sie bitte das Formular aus.</b> = املا الاستمارة لو سمحت.','Unterschreiben Sie bitte hier.'],
['weil: الفعل بيروح لآخر الجملة','بعد <b class="ltr">weil</b> (عشان) الفعل المتصرف بيتنقل لآخر الجملة: <b class="ltr">…, weil ich in Deutschland lebe.</b>','Ich lerne viel, weil ich die Prüfung schaffen will.'],
['الماضي التام (Perfekt) للكلام','haben/sein + الفعل في صيغة Partizip في الآخر. أغلب الأفعال بـ haben، والحركة بـ sein.','Ich habe in Kairo gearbeitet. Ich bin nach Berlin gefahren.'],
['الحالة من الفعل (Partizip II)','أغلب كلمات الحالة جاية من الفعل: <b class="ltr">freigeben ← freigegeben</b>، <b class="ltr">stornieren ← storniert</b>. ومعاها ist أو wurde: Die Rechnung wurde storniert.','Die Bestellung ist freigegeben.'],
['الطلب المؤدب في الشغل','بدل ich will قول <b class="ltr">Ich hätte gern …</b> أو <b class="ltr">Könnten Sie …?</b> (ممكن حضرتك…؟). ده المستعمل مع المورّدين.','Könnten Sie uns bis Freitag ein Angebot schicken?'],
['الأسماء المركبة','الألماني بيلزق الكلمات في بعض: <b class="ltr">Bestell + Anforderung = Bestellanforderung</b>. الأداة دايمًا بتاعة آخر كلمة: die Anforderung ← die Bestellanforderung.','der Wareneingang = die Ware + der Eingang'],
['zu + صفة: كتير أوي','<b class="ltr">zu groß</b> = كبير زيادة عن اللزوم. <b class="ltr">größer</b> = أكبر. مفيدة جدًا لما تدي ملاحظات على تصميم.','Die Schrift ist zu klein. Kannst du sie größer machen?'],
['Konjunktiv II للتفاوض','عشان تبان مؤدب وإنت بتتفاوض: <b class="ltr">Wäre ein Rabatt möglich?</b> (هل ممكن خصم؟) <b class="ltr">Wir würden gern …</b> (كنا نحب…).','Wäre eine Lieferung bis Montag möglich?'],
['einerseits … andererseits','عشان تقارن وتدي الرأيين: <b class="ltr">Einerseits …, andererseits …</b> والفعل بييجي بعدها علطول.','Einerseits ist Berlin groß, andererseits ist es sehr teuer.']
];
const LIB=[
['A1','DW Nicos Weg A1 (الكورس الكامل)','مسلسل تعليمي مجاني من DW بترجمة وتمارين. ابدأ بيه.','https://learngerman.dw.com/de/nicos-weg/c-36519789'],
['A1','Super Easy German (Easy German)','فيديوهات قصيرة ببطء مع شرح، للمبتدئين خالص.',yt('Super Easy German')],
['A1','Learn German with Jenny (A1)','شرح قواعد بالإنجليزي بسيط وواضح.',yt('Learn German with Jenny A1')],
['A1','ألماني بالعربي للمبتدئين','لما تقف في قاعدة، اسمعها بالعربي.',yt('تعلم اللغة الالمانية للمبتدئين A1 درس')],
['A2','Easy German: مقابلات في الشارع','ألمان حقيقيين بيتكلموا بسرعة عادية مع ترجمة مزدوجة.','https://www.youtube.com/@EasyGerman'],
['A2','DW Nicos Weg A2','تكملة القصة بمستوى أعلى.','https://learngerman.dw.com/de/nicos-weg/c-36519789'],
['A2','Extr@ auf Deutsch','مسلسل كوميدي مخصوص للمتعلمين.',yt('Extra auf Deutsch Folge 1')],
['B1','Langsam gesprochene Nachrichten (DW)','أخبار اليوم بصوت بطيء مع النص.','https://learngerman.dw.com/de/langsam-gesprochene-nachrichten/s-60040332'],
['B1','Tagesschau in 100 Sekunden','أخبار ألمانيا في دقيقتين، بسرعة حقيقية.',yt('Tagesschau in 100 Sekunden')],
['B1','مسلسل Dark (نتفليكس) بترجمة ألماني','لما توصل B1 شغّل الترجمة بالألماني مش بالعربي.',yt('Dark Netflix deutsch Trailer')],
['B1','Coffee Break German / Slow German بودكاست','للمشي والمواصلات.',yt('Slow German podcast')]
];
const PIT=[
['ü (زي ي بشفايف مدوّرة)','قول "ي" ودوّر شفايفك كأنك هتقول "و".',[['Tür','الباب'],['Tier','حيوان'],['für','عشان'],['vier','أربعة']]],
['ö (زي إ بشفايف مدوّرة)','قول "إ" ودوّر شفايفك.',[['schön','جميل'],['schon','خلاص'],['hören','يسمع']]],
['ch بعد e و i (إيش)','زي صوت القطة لما تنفخ، مش "ش" ولا "خ".',[['ich','أنا'],['nicht','مش'],['Milch','لبن']]],
['ch بعد a و o و u (خ)','زي الخاء العربي بالظبط.',[['Bach','جدول مية'],['Buch','كتاب'],['acht','تمانية']]],
['p مش b','العرب بيقولوا الـ p زي الـ b. انفخ هوا وانت بتقولها.',[['Paar','زوج'],['Bar','بار'],['Post','بريد'],['Boot','مركب']]],
['v = ف و w = ڤ','v في الأغلب بتتنطق ف، و w بتتنطق ڤ (زي v في الإنجليزي).',[['Vater','الأب'],['Wasser','المية'],['wo','فين']]],
['z = تس','حرف z دايمًا "تس".',[['Zeit','وقت'],['zehn','عشرة'],['Zug','قطر']]],
['ei = آي و ie = إي','الحرف التاني هو اللي بيتنطق.',[['Wein','نبيذ'],['Wien','ڤيينا'],['mein','بتاعي'],['Miete','إيجار']]],
['sp و st في الأول = شب و شت','في أول الكلمة الـ s بتبقى ش.',[['Sport','رياضة'],['Straße','شارع'],['sprechen','يتكلم']]],
['r من الزور','الـ r الألماني زي "غ" خفيفة من الزور، مش ر عربي.',[['rot','أحمر'],['Brot','عيش'],['richtig','صح']]]
];
const PROMPTS=[
['مدرّس محادثة A1','أنت مدرّس ألماني صبور. أنا مصري وبتعلم ألماني من الصفر (مستوى A1). كلّمني بالألماني بجمل قصيرة جدًا عن حياتي اليومية، واسألني سؤال واحد في المرة. بعد كل رد مني: صحّح أخطائي بالعربي المصري، واكتب الجملة الصح، واشرح القاعدة في سطر واحد. ابدأ بسؤال عن اسمي وأنا منين.'],
['صحّح كتابتي','صحّح النص الألماني ده لمتعلم مستوى A1/A2. اكتب النسخة المصححة، وبعدها جدول فيه كل غلطة وتصحيحها وشرحها بالعربي المصري، وفي الآخر درجة من 10 ونصيحة واحدة: '],
['تمثيل موقف: مصلحة حكومية','هنلعب دور: إنت موظف في Bürgeramt في برلين وأنا جاي أعمل Anmeldung. اتكلم ألماني مستوى A2 بس. لو مافهمتش هكتب "?" وانت تعيد بشكل أبسط. بعد ما نخلص، قيّمني بالعربي.'],
['تمثيل: شغل المشتريات','إنت مورّد ألماني وأنا مسؤول مشتريات (Einkäufer) بطلب منك عرض سعر وخصم وميعاد تسليم. اتكلم ألماني مستوى A2-B1 وجمل قصيرة. بعد كل رد صحّحني بالعربي المصري واقترح جملة أحسن.'],
['امتحنّي في كلمات','اعملي امتحان 10 أسئلة اختيار من متعدد على الكلمات الألماني دي، وبعد كل إجابة قولي صح ولا غلط: ']
];
