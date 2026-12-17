(function () {
'use strict';

window.LESSONS_IT_A1 = [];

const L = (n, t, w, s, c) => ({
  id: 'it-a1-' + String(n).padStart(2, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_IT_A1.push(

L(1, 'التحيات والتعارف', [
  ['Ciao', 'مرحباً'], ['Buongiorno', 'صباح الخير'], ['Buonasera', 'مساء الخير'],
  ['Arrivederci', 'مع السلامة'], ['Per favore', 'من فضلك'], ['Grazie', 'شكراً لك'],
  ['Prego', 'العفو'], ['Piacere', 'سعيد بلقائك']
], [
  ['مرحباً، اسمي أحمد.', 'Ciao, mi chiamo Ahmed.'],
  ['صباح الخير، كيف حالك؟', 'Buongiorno, come stai?'],
  ['أنا بخير، شكراً لك.', 'Sto bene, grazie.'],
  ['سعيد بلقائك.', 'Piacere.']
], [
  ['What does Ciao mean?', ['مرحباً', 'وداعاً', 'شكراً'], 'مرحباً', 'Ciao تعني مرحباً.'],
  ['How do you say صباح الخير?', ['Buonasera', 'Buongiorno', 'Arrivederci'], 'Buongiorno', 'Buongiorno تعني صباح الخير.'],
  ['___ chiamo Sara.', ['Mi', 'Ti', 'Si'], 'Mi', 'نستخدم Mi قبل chiamo للتعبير عن الاسم.'],
  ['How do you respond to Grazie?', ['Prego', 'Ciao', 'Buonasera'], 'Prego', 'Prego تعني العفو.']
]),

L(2, 'تقديم نفسك', [
  ['Nome', 'اسم'], ['Età', 'عمر'], ['Paese', 'بلد'], ['Città', 'مدينة'],
  ['Studente', 'طالب'], ['Insegnante', 'معلم'], ['Abitare', 'يسكن'], ['Di', 'من']
], [
  ['اسمي سارة.', 'Mi chiamo Sara.'],
  ['أنا من السودان.', 'Sono del Sudan.'],
  ['أعيش في الخرطوم.', 'Abito a Khartum.'],
  ['عمري عشرون سنة.', "Ho vent'anni."]
], [
  ['Il mio ___ è Ali.', ['nome', 'età', 'città'], 'nome', 'Nome تعني الاسم.'],
  ['Sono ___ Sudan.', ['del', 'di', 'a'], 'del', 'نستخدم del للتعبير عن البلد الأصلي.'],
  ['___ a Khartum.', ['Abito', 'Abiti', 'Abita'], 'Abito', 'مع io نستخدم Abito.'],
  ["Ho vent'anni asks about:", ['العمر', 'الاسم', 'المدينة'], 'العمر', 'Ho … anni تعبير عن العمر.']
]),

L(3, 'الضمائر وأفعال الكينونة', [
  ['Io', 'أنا'], ['Tu', 'أنت'], ['Lui', 'هو'], ['Lei', 'هي'],
  ['Noi', 'نحن'], ['Voi', 'أنتم'], ['Loro', 'هم'], ['Essere', 'يكون']
], [
  ['أنا طالب.', 'Sono studente.'],
  ['هي معلمة.', 'Lei è insegnante.'],
  ['نحن أصدقاء.', 'Siamo amici.'],
  ['هم في المنزل.', 'Loro sono a casa.']
], [
  ['Io ___ felice.', ['sono', 'sei', 'è'], 'sono', 'مع io نستخدم sono.'],
  ['Lei ___ medico.', ['è', 'sono', 'sei'], 'è', 'مع lei نستخدم è.'],
  ['Noi ___ amici.', ['siamo', 'siete', 'sono'], 'siamo', 'مع noi نستخدم siamo.'],
  ['Which pronoun means نحن?', ['Noi', 'Voi', 'Loro'], 'Noi', 'Noi تعني نحن.']
]),

L(4, 'العائلة والأقارب', [
  ['Famiglia', 'عائلة'], ['Madre', 'أم'], ['Padre', 'أب'], ['Fratello', 'أخ'],
  ['Sorella', 'أخت'], ['Figlio', 'ابن'], ['Figlia', 'ابنة'], ['Genitori', 'الوالدان']
], [
  ['هذه عائلتي.', 'Questa è la mia famiglia.'],
  ['أمي طبيبة.', 'Mia madre è medico.'],
  ['لدي أخ وأخت.', 'Ho un fratello e una sorella.'],
  ['أبي يعمل في شركة.', "Mio padre lavora in un'azienda."]
], [
  ['Madre means:', ['أم', 'أخت', 'ابنة'], 'أم', 'Madre تعني أم.'],
  ['Mio padre ___ gentile.', ['è', 'sono', 'sei'], 'è', 'Padre مفرد فنستخدم è.'],
  ['Ho due ___.', ['fratelli', 'fratello', 'un fratello'], 'fratelli', 'بعد due نستخدم الجمع.'],
  ['Genitori means:', ['الوالدان', 'الأصدقاء', 'الأطفال'], 'الوالدان', 'Genitori تعني الوالدان.']
]),

L(5, 'الأرقام والعمر', [
  ['Uno', 'واحد'], ['Due', 'اثنان'], ['Tre', 'ثلاثة'], ['Quattro', 'أربعة'],
  ['Cinque', 'خمسة'], ['Dieci', 'عشرة'], ['Venti', 'عشرون'], ['Cento', 'مئة']
], [
  ['لدي ثلاثة كتب.', 'Ho tre libri.'],
  ['أخي عمره عشر سنوات.', 'Mio fratello ha dieci anni.'],
  ['أريد خمسة أقلام.', 'Voglio cinque penne.'],
  ['عمري خمسة وعشرون عاماً.', 'Ho venticinque anni.']
], [
  ['What is the meaning of Cinque?', ['خمسة', 'أربعة', 'عشرة'], 'خمسة', 'Cinque تعني خمسة.'],
  ['Ho tre ___.', ['libri', 'libro', 'un libro'], 'libri', 'بعد tre نستخدم الجمع.'],
  ['Venti means:', ['عشرون', 'اثنا عشر', 'مئة'], 'عشرون', 'Venti تعني عشرين.'],
  ['How do you say عمري عشر سنوات?', ['Ho dieci anni', 'Sono dieci anni', 'Ho dieci anno'], 'Ho dieci anni', 'نستخدم avere للتعبير عن العمر.']
]),

L(6, 'الألوان والوصف', [
  ['Rosso', 'أحمر'], ['Blu', 'أزرق'], ['Verde', 'أخضر'], ['Nero', 'أسود'],
  ['Bianco', 'أبيض'], ['Giallo', 'أصفر'], ['Bello', 'جميل'], ['Colore', 'لون']
], [
  ['السيارة حمراء.', 'La macchina è rossa.'],
  ['السماء زرقاء.', 'Il cielo è blu.'],
  ['هذا منزل جميل.', 'Questa è una bella casa.'],
  ['ما لون حقيبتك؟', 'Di che colore è la tua borsa?']
], [
  ['Il cielo è usually ___.', ['blu', 'rosso', 'nero'], 'blu', 'Blu تعني أزرق.'],
  ['Bianco means:', ['أبيض', 'أسود', 'أصفر'], 'أبيض', 'Bianco تعني أبيض.'],
  ['È ___ bella casa.', ['una', 'un', 'il'], 'una', 'نستخدم una قبل الاسم المؤنث المفرد.'],
  ['Di che colore asks about:', ['اللون', 'العمر', 'الاسم'], 'اللون', 'Di che colore للسؤال عن اللون.']
]),

L(7, 'الطعام والوجبات', [
  ['Cibo', 'طعام'], ['Pane', 'خبز'], ['Riso', 'أرز'], ['Carne', 'لحم'],
  ['Pollo', 'دجاج'], ['Pesce', 'سمك'], ['Colazione', 'إفطار'], ['Pranzo', 'غداء']
], [
  ['أنا أحب الأرز.', 'Mi piace il riso.'],
  ['أتناول الإفطار في الصباح.', 'Faccio colazione la mattina.'],
  ['نحن نأكل الدجاج.', 'Mangiamo pollo.'],
  ['أريد بعض الخبز.', 'Vorrei del pane.']
], [
  ['Riso means:', ['أرز', 'خبز', 'لحم'], 'أرز', 'Riso تعني أرز.'],
  ['Io ___ pollo ogni settimana.', ['mangio', 'mangi', 'mangiare'], 'mangio', 'مع io نستخدم mangio.'],
  ['Colazione means:', ['إفطار', 'عشاء', 'غداء'], 'إفطار', 'Colazione وجبة الصباح.'],
  ['Vorrei ___ pane.', ['del', 'dei', 'il'], 'del', 'نستخدم del مع غير المعدود.']
]),

L(8, 'المشروبات والطلبات', [
  ['Acqua', 'ماء'], ['Latte', 'حليب'], ['Tè', 'شاي'], ['Caffè', 'قهوة'],
  ['Succo', 'عصير'], ['Bere', 'يشرب'], ['Bicchiere', 'كوب زجاجي'], ['Bottiglia', 'زجاجة']
], [
  ['أشرب الماء كل يوم.', 'Bevo acqua ogni giorno.'],
  ['أريد كوباً من الشاي.', 'Vorrei un bicchiere di tè.'],
  ['هل تريد عصيراً؟', 'Vuoi un succo?'],
  ["زجاجة الماء على الطاولة.", "La bottiglia d'acqua è sul tavolo."]
], [
  ['Acqua means:', ['ماء', 'حليب', 'عصير'], 'ماء', 'Acqua تعني ماء.'],
  ['Lei ___ caffè ogni mattina.', ['beve', 'bevo', 'bere'], 'beve', 'مع lei نستخدم beve.'],
  ['Vorrei un bicchiere ___ tè.', ['di', 'a', 'in'], 'di', 'نقول un bicchiere di tè.'],
  ['Vuoi un succo? is:', ['عرض مهذب', 'وداع', 'سؤال عن العمر'], 'عرض مهذب', 'Vuoi…؟ صيغة مهذبة لتقديم شيء.']
]),

L(9, 'أيام الأسبوع والوقت', [
  ['Lunedì', 'الاثنين'], ['Martedì', 'الثلاثاء'], ['Mercoledì', 'الأربعاء'], ['Giovedì', 'الخميس'],
  ['Venerdì', 'الجمعة'], ['Sabato', 'السبت'], ['Domenica', 'الأحد'], ['Oggi', 'اليوم']
], [
  ['اليوم هو الاثنين.', 'Oggi è lunedì.'],
  ['أعمل يوم الجمعة.', 'Lavoro il venerdì.'],
  ['غداً يوم السبت.', 'Domani è sabato.'],
  ['أذهب إلى المدرسة كل يوم.', 'Vado a scuola ogni giorno.']
], [
  ['Venerdì means:', ['الجمعة', 'الأحد', 'الثلاثاء'], 'الجمعة', 'Venerdì تعني الجمعة.'],
  ['Oggi ___ domenica.', ['è', 'sono', 'sei'], 'è', 'Oggi مفرد فنستخدم è.'],
  ['Lavoro ___ venerdì.', ['il', 'a', 'in'], 'il', 'نستخدم il مع أيام الأسبوع.'],
  ['Domani means:', ['غداً', 'أمس', 'اليوم'], 'غداً', 'Domani تعني غداً.']
]),

L(10, 'الوقت والساعة والروتين', [
  ['Ora', 'ساعة / وقت'], ['Minuto', 'دقيقة'], ['Mattina', 'صباح'], ['Pomeriggio', 'بعد الظهر'],
  ['Sera', 'مساء'], ['Notte', 'ليل'], ['Presto', 'مبكراً'], ['Tardi', 'متأخراً']
], [
  ['الساعة الآن الثالثة.', 'Sono le tre.'],
  ['أستيقظ في السادسة صباحاً.', 'Mi sveglio alle sei di mattina.'],
  ['أذهب إلى العمل مبكراً.', 'Vado al lavoro presto.'],
  ['أنام في العاشرة مساءً.', 'Dormo alle dieci di sera.']
], [
  ['La lezione inizia ___ nove.', ['alle', 'in', 'il'], 'alle', 'نستخدم alle مع الساعة المحددة.'],
  ['Mattina means:', ['صباح', 'مساء', 'ليل'], 'صباح', 'Mattina تعني صباح.'],
  ['Mi ___ alle sei.', ['sveglio', 'svegli', 'sveglia'], 'sveglio', 'مع io نستخدم sveglio.'],
  ['Sono le dieci means:', ['الساعة العاشرة', 'عشرة أيام', 'عشرة كتب'], 'الساعة العاشرة', 'Sono le … لقراءة الساعة.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_IT_A1.push(

L(11, 'الملابس والمظهر', [
  ['Camicia', 'قميص'], ['Maglietta', 'قميص قصير'], ['Pantaloni', 'بنطال'], ['Scarpe', 'حذاء'],
  ['Vestito', 'فستان'], ['Giacca', 'سترة'], ['Cappello', 'قبعة'], ['Indossare', 'يرتدي']
], [
  ['أرتدي قميصاً أبيض.', 'Indosso una camicia bianca.'],
  ['هي ترتدي فستاناً جميلاً.', 'Lei indossa un vestito bello.'],
  ['حذائي جديد.', 'Le mie scarpe sono nuove.'],
  ['أحتاج إلى سترة في الشتاء.', 'Ho bisogno di una giacca in inverno.']
], [
  ['What does Scarpe mean?', ['حذاء', 'قميص', 'قبعة'], 'حذاء', 'Scarpe تعني أحذية.'],
  ['Lei ___ un vestito rosso.', ['indossa', 'indossi', 'indossare'], 'indossa', 'مع lei نستخدم indossa.'],
  ['Le mie ___ sono nere.', ['scarpe', 'camicia', 'cappello'], 'scarpe', 'نستخدم sono مع الجمع.'],
  ['What do you wear in winter?', ['Una giacca', 'Un costume', 'Sandali'], 'Una giacca', 'السترة مناسبة للشتاء.']
]),

L(12, 'أجزاء الجسم والصحة', [
  ['Testa', 'رأس'], ['Viso', 'وجه'], ['Occhio', 'عين'], ['Orecchio', 'أذن'], ['Naso', 'أنف'],
  ['Bocca', 'فم'], ['Mano', 'يد'], ['Piede', 'قدم'], ['Corpo', 'جسم'], ['Stomaco', 'معدة']
], [
  ['لدي عينان وأذنان.', 'Ho due occhi e due orecchie.'],
  ['رأسي يؤلمني.', 'Mi fa male la testa.'],
  ['أغسل يدي قبل الطعام.', 'Mi lavo le mani prima di mangiare.'],
  ['فمي صغير.', 'La mia bocca è piccola.']
], [
  ['We see with our ___.', ['occhi', 'orecchie', 'mani'], 'occhi', 'نرى بأعيننا.'],
  ['I hear with my ___.', ['orecchie', 'naso', 'piedi'], 'orecchie', 'نسمع بالأذنين.'],
  ['Mi ___ male lo stomaco.', ['fa', 'fanno', 'faccio'], 'fa', 'Stomaco مفرد فنستخدم fa.'],
  ['What does Mano mean?', ['يد', 'قدم', 'وجه'], 'يد', 'Mano تعني يد.']
]),

L(13, 'الحيوانات والطبيعة', [
  ['Gatto', 'قطة'], ['Cane', 'كلب'], ['Uccello', 'طائر'], ['Pesce', 'سمكة'], ['Cavallo', 'حصان'],
  ['Elefante', 'فيل'], ['Leone', 'أسد'], ['Coniglio', 'أرنب'], ['Animale', 'حيوان'], ['Foresta', 'غابة']
], [
  ['لدي قطة صغيرة.', 'Ho un gatto piccolo.'],
  ['الأسد حيوان قوي.', 'Il leone è un animale forte.'],
  ['الطيور تطير في السماء.', 'Gli uccelli volano nel cielo.'],
  ['الفيل كبير جداً.', "L'elefante è molto grande."]
], [
  ['Which animal can fly?', ['Uccello', 'Pesce', 'Gatto'], 'Uccello', 'الطائر يطير.'],
  ["L'elefante è ___.", ['grande', 'piccolo', 'minuscolo'], 'grande', 'الفيل حيوان كبير.'],
  ['Un pesce vive in ___.', ['acqua', 'alberi', 'case'], 'acqua', 'السمكة تعيش في الماء.'],
  ['What does Foresta mean?', ['غابة', 'بحر', 'مدينة'], 'غابة', 'Foresta تعني غابة.']
]),

L(14, 'المنزل والغرف', [
  ['Casa', 'منزل'], ['Cucina', 'مطبخ'], ['Camera da letto', 'غرفة نوم'],
  ['Bagno', 'حمام'], ['Soggiorno', 'غرفة معيشة'], ['Giardino', 'حديقة'],
  ['Porta', 'باب'], ['Finestra', 'نافذة']
], [
  ['منزلي كبير.', 'La mia casa è grande.'],
  ['أمي في المطبخ.', 'Mia madre è in cucina.'],
  ['أنام في غرفة النوم.', 'Dormo in camera da letto.'],
  ['لدينا حديقة جميلة.', 'Abbiamo un bel giardino.']
], [
  ['Where do you sleep?', ['In camera da letto', 'In cucina', 'In giardino'], 'In camera da letto', 'ننام في غرفة النوم.'],
  ['Mia madre è ___ cucina.', ['in', 'su', 'sotto'], 'in', 'نستخدم in للتعبير عن داخل مكان.'],
  ['What does Finestra mean?', ['نافذة', 'باب', 'سقف'], 'نافذة', 'Finestra تعني نافذة.'],
  ['We cook food in the ___.', ['cucina', 'camera da letto', 'bagno'], 'cucina', 'نطبخ في المطبخ.']
]),

L(15, 'الأثاث والأشياء المنزلية', [
  ['Tavolo', 'طاولة'], ['Sedia', 'كرسي'], ['Letto', 'سرير'], ['Divano', 'أريكة'], ['Scrivania', 'مكتب'],
  ['Lampada', 'مصباح'], ['Specchio', 'مرآة'], ['Armadio', 'خزانة'], ['Tappeto', 'سجادة'], ['Frigorifero', 'ثلاجة']
], [
  ['الكتاب على الطاولة.', 'Il libro è sul tavolo.'],
  ['أجلس على الكرسي.', 'Mi siedo sulla sedia.'],
  ['الثلاجة في المطبخ.', 'Il frigorifero è in cucina.'],
  ['هناك مصباح بجانب السرير.', "C'è una lampada accanto al letto."]
], [
  ['We sit on a ___.', ['sedia', 'lampada', 'specchio'], 'sedia', 'نجلس على الكرسي.'],
  ['The food is in the ___.', ['frigorifero', 'letto', 'tappeto'], 'frigorifero', 'نحفظ الطعام في الثلاجة.'],
  ['The book is ___ the table.', ['sul', 'nel', 'sotto il'], 'sul', 'Sul تعني على.'],
  ['What does Specchio mean?', ['مرآة', 'مصباح', 'خزانة'], 'مرآة', 'Specchio تعني مرآة.']
]),

L(16, 'الأماكن في المدينة', [
  ['Città', 'مدينة'], ['Strada', 'شارع'], ['Ospedale', 'مستشفى'], ['Scuola', 'مدرسة'],
  ['Banca', 'بنك'], ['Mercato', 'سوق'], ['Ristorante', 'مطعم'], ['Parco', 'حديقة عامة'],
  ['Moschea', 'مسجد'], ['Farmacia', 'صيدلية']
], [
  ['المستشفى قريب من منزلي.', "L'ospedale è vicino a casa mia."],
  ['أذهب إلى السوق كل أسبوع.', 'Vado al mercato ogni settimana.'],
  ['المسجد بجانب المدرسة.', 'La moschea è accanto alla scuola.'],
  ['نحن نأكل في المطعم.', 'Mangiamo al ristorante.']
], [
  ['Where can you buy medicine?', ['Farmacia', 'Scuola', 'Parco'], 'Farmacia', 'Farmacia تعني صيدلية.'],
  ['We study at a ___.', ['scuola', 'banca', 'ristorante'], 'scuola', 'ندرس في المدرسة.'],
  ['Il parco è ___ casa mia.', ['vicino a', 'mangia', 'beve'], 'vicino a', 'Vicino a تعني قريب من.'],
  ['What does Ospedale mean?', ['مستشفى', 'سوق', 'مطعم'], 'مستشفى', 'Ospedale تعني مستشفى.']
]),

L(17, 'وسائل النقل والسفر', [
  ['Macchina', 'سيارة'], ['Autobus', 'حافلة'], ['Treno', 'قطار'], ['Aereo', 'طائرة'],
  ['Taxi', 'سيارة أجرة'], ['Bicicletta', 'دراجة'], ['Aeroporto', 'مطار'], ['Stazione', 'محطة'],
  ['Biglietto', 'تذكرة'], ['Viaggiare', 'يسافر']
], [
  ['أسافر بالطائرة.', 'Viaggio in aereo.'],
  ['أذهب إلى العمل بالحافلة.', 'Vado al lavoro in autobus.'],
  ['أحتاج إلى تذكرة قطار.', 'Ho bisogno di un biglietto del treno.'],
  ['المطار بعيد عن المدينة.', "L'aeroporto è lontano dalla città."]
], [
  ['I travel ___ airplane.', ['in', 'a', 'su'], 'in', 'نستخدم in مع وسيلة النقل.'],
  ['Where do airplanes arrive?', ['Aeroporto', 'Scuola', 'Ospedale'], 'Aeroporto', 'Aeroporto تعني مطار.'],
  ['I need a ___ to travel by train.', ['biglietto', 'finestra', 'sedia'], 'biglietto', 'Biglietto تعني تذكرة.'],
  ['What does Bicicletta mean?', ['دراجة', 'قطار', 'سيارة'], 'دراجة', 'Bicicletta تعني دراجة.']
]),

L(18, 'المهن والعمل', [
  ['Medico', 'طبيب'], ['Insegnante', 'معلم'], ['Ingegnere', 'مهندس'], ['Autista', 'سائق'],
  ['Infermiere', 'ممرض'], ['Contadino', 'مزارع'], ['Poliziotto', 'شرطي'], ['Cuoco', 'طاهٍ'],
  ['Lavoro', 'وظيفة'], ['Lavorare', 'يعمل']
], [
  ['أبي مهندس.', 'Mio padre è ingegnere.'],
  ['أمي معلمة.', 'Mia madre è insegnante.'],
  ['الطبيب يعمل في المستشفى.', 'Il medico lavora in ospedale.'],
  ['أخي سائق.', 'Mio fratello è autista.']
], [
  ['A person who teaches is a ___.', ['insegnante', 'medico', 'autista'], 'insegnante', 'Insegnante تعني معلم.'],
  ['A doctor works in a ___.', ['ospedale', 'scuola', 'banca'], 'ospedale', 'الطبيب يعمل في المستشفى.'],
  ['Mio padre ___ ingegnere.', ['è', 'sono', 'sei'], 'è', 'نستخدم è مع المفرد الغائب.'],
  ['What does Contadino mean?', ['مزارع', 'شرطي', 'طاهٍ'], 'مزارع', 'Contadino تعني مزارع.']
]),

L(19, 'الأفعال اليومية والروتين', [
  ['Svegliarsi', 'يستيقظ'], ['Alzarsi', 'ينهض'], ['Lavarsi', 'يغسل'], ['Mangiare', 'يأكل'],
  ['Bere', 'يشرب'], ['Andare', 'يذهب'], ['Studiare', 'يدرس'], ['Lavorare', 'يعمل'],
  ['Tornare', 'يعود'], ['Dormire', 'ينام']
], [
  ['أستيقظ في السادسة صباحاً.', 'Mi sveglio alle sei di mattina.'],
  ['أغسل وجهي كل صباح.', 'Mi lavo la faccia ogni mattina.'],
  ['أذهب إلى العمل في الثامنة.', 'Vado al lavoro alle otto.'],
  ['أعود إلى المنزل مساءً.', 'Torno a casa la sera.']
], [
  ['I ___ up at seven.', ['mi sveglio', 'si sveglia', 'ti svegli'], 'mi sveglio', 'مع io نستخدم mi sveglio.'],
  ['Lui ___ a scuola ogni giorno.', ['va', 'vado', 'vai'], 'va', 'مع lui نستخدم va.'],
  ['What does Dormire mean?', ['ينام', 'يأكل', 'يستيقظ'], 'ينام', 'Dormire تعني ينام.'],
  ['Io ___ acqua ogni mattina.', ['bevo', 'beve', 'bere'], 'bevo', 'مع io نستخدم bevo.']
]),

L(20, 'المضارع البسيط والعادات', [
  ['Sempre', 'دائماً'], ['Spesso', 'غالباً'], ['A volte', 'أحياناً'], ['Mai', 'أبداً'],
  ['Ogni giorno', 'كل يوم'], ['Ogni settimana', 'كل أسبوع'], ['Abitudine', 'عادة'],
  ['Piacere', 'يحب'], ['Giocare', 'يلعب'], ['Leggere', 'يقرأ']
], [
  ['أقرأ كل يوم.', 'Leggo ogni giorno.'],
  ['هي تشرب القهوة صباحاً.', 'Lei beve caffè la mattina.'],
  ['نحن نلعب كرة القدم يوم الجمعة.', 'Giochiamo a calcio il venerdì.'],
  ['هو لا يعمل يوم الأحد.', 'Lui non lavora la domenica.']
], [
  ['Lei ___ inglese ogni giorno.', ['studia', 'studi', 'studiare'], 'studia', 'مع lei نستخدم studia.'],
  ['Io ___ a calcio il venerdì.', ['gioco', 'giochi', 'giocare'], 'gioco', 'مع io نستخدم gioco.'],
  ['Mai means:', ['أبداً', 'دائماً', 'غالباً'], 'أبداً', 'Mai تعني أبداً.'],
  ['Lui non ___ caffè.', ['beve', 'bevo', 'bere'], 'beve', 'بعد non نستخدم beve مع lui.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_IT_A1.push(

L(21, 'تكوين الأسئلة الأساسية', [
  ['Cosa', 'ماذا / ما'], ['Dove', 'أين'], ['Chi', 'من'], ['Quando', 'متى'], ['Perché', 'لماذا'],
  ['Come', 'كيف'], ['Quale', 'أي'], ['Domanda', 'سؤال'], ['Risposta', 'إجابة'], ['Chiedere', 'يسأل']
], [
  ['ما اسمك؟', 'Come ti chiami?'],
  ['أين تعيش؟', 'Dove abiti?'],
  ['من هذا الرجل؟', "Chi è quest'uomo?"],
  ['كيف حالك اليوم؟', 'Come stai oggi?'],
  ['متى تبدأ المدرسة؟', 'Quando inizia la scuola?']
], [
  ['___ ti chiami?', ['Come', 'Dove', 'Chi'], 'Come', 'Come للسؤال عن الاسم.'],
  ['___ abiti?', ['Dove', 'Quando', 'Perché'], 'Dove', 'Dove للسؤال عن المكان.'],
  ['___ è tuo fratello?', ['Chi', 'Come', 'Cosa'], 'Chi', 'Chi للسؤال عن الأشخاص.'],
  ['___ sei in ritardo?', ['Perché', 'Dove', 'Chi'], 'Perché', 'Perché للسؤال عن السبب.']
]),

L(22, 'النفي في اللغة الإيطالية', [
  ['Non', 'ليس / لا'], ['No', 'لا'], ['Mai', 'أبداً'], ['Niente', 'لا شيء'],
  ['Nessuno', 'لا أحد'], ['Neanche', 'ولا'], ['Impossibile', 'مستحيل'], ['Non ancora', 'ليس بعد'],
  ['Non più', 'لم يعد'], ['Nessun', 'لا (قبل اسم)']
], [
  ['أنا لا أحب القهوة.', 'Non mi piace il caffè.'],
  ['هي لا تعمل يوم الجمعة.', 'Lei non lavora il venerdì.'],
  ['نحن لا نعيش في لندن.', 'Non abitiamo a Londra.'],
  ['هو لا يستطيع السباحة.', 'Non può nuotare.'],
  ['ليس لدي سيارة.', 'Non ho una macchina.']
], [
  ['___ mi piace il tè.', ['Non', 'No', 'Mai'], 'Non', 'النفي: non + فعل.'],
  ['Lei ___ parla francese.', ['non', 'no', 'niente'], 'non', 'non قبل الفعل للنفي.'],
  ['Lui non ___ calcio.', ['gioca', 'giochi', 'giocare'], 'gioca', 'بعد non نستخدم gioca مع lui.'],
  ['Impossibile means:', ['مستحيل', 'ممكن', 'ساهل'], 'مستحيل', 'Impossibile تعني مستحيل.']
]),

L(23, 'الملكية والعلاقات', [
  ['Mio', 'لي'], ['Tuo', 'لك'], ['Suo', 'له / لها'], ['Nostro', 'لنا'],
  ['Vostro', 'لكم'], ['Loro', 'لهم'], ['Il mio', 'ملكي'], ['Il tuo', 'ملكك'],
  ['Famiglia', 'عائلة'], ['Appartenere', 'ينتمي']
], [
  ['هذا كتابي.', 'Questo è il mio libro.'],
  ['هذه سيارتها.', 'Questa è la sua macchina.'],
  ['منزله كبير.', 'La sua casa è grande.'],
  ['هذه مدرستنا.', 'Questa è la nostra scuola.'],
  ['هذا القلم ملكي.', 'Questa penna è mia.']
], [
  ['Questo è ___ libro.', ['il mio', 'mio', 'me'], 'il mio', 'نستخدم il mio قبل الاسم للملكية.'],
  ['Ahmed ama ___ madre.', ['sua', 'suo', 'suoi'], 'sua', 'sua مع مؤنث (madre).'],
  ['Questa è ___ aula.', ['la nostra', 'nostra', 'noi'], 'la nostra', 'La nostra تعني خاصتنا.'],
  ['Mio means:', ['ملكي', 'ملكك', 'ملكهم'], 'ملكي', 'Mio ضمير ملكية.']
]),

L(24, 'أسماء الإشارة والمكان', [
  ['Questo', 'هذا (مذكر)'], ['Questa', 'هذه (مؤنث)'], ['Questi', 'هؤلاء (مذكر)'],
  ['Queste', 'هؤلاء (مؤنث)'], ['Quello', 'ذلك'], ['Quella', 'تلك'],
  ['Qui', 'هنا'], ['Lì', 'هناك'], ['Vicino', 'قريب'], ['Lontano', 'بعيد']
], [
  ['هذا كتابي.', 'Questo è il mio libro.'],
  ['تلك سيارة جميلة.', 'Quella è una bella macchina.'],
  ['هؤلاء أصدقائي.', 'Questi sono i miei amici.'],
  ['المدرسة بجانب المسجد.', 'La scuola è accanto alla moschea.'],
  ["المتجر بين البنك والمستشفى.", "Il negozio è tra la banca e l'ospedale."]
], [
  ['___ è la mia penna qui.', ['Questo', 'Questa', 'Questi'], 'Questo', 'Questo للمفرد المذكر.'],
  ['___ sono i miei amici.', ['Questi', 'Questo', 'Quella'], 'Questi', 'Questi للجمع المذكر.'],
  ["La banca è ___ l'ospedale e la scuola.", ['tra', 'sotto', 'dietro'], 'tra', 'Tra تعني بين شيئين.'],
  ['Lontano means:', ['بعيد', 'قريب', 'هنا'], 'بعيد', 'Lontano تعني بعيد.']
]),

L(25, 'حروف الجر الأساسية', [
  ['In', 'في / داخل'], ['Su', 'على'], ['A', 'عند / في'], ['Sotto', 'تحت'],
  ['Dietro', 'خلف'], ['Davanti', 'أمام'], ['Tra', 'بين'], ['Accanto', 'بجانب'],
  ['Sopra', 'فوق'], ['Dentro', 'بالداخل']
], [
  ['الكتاب في الحقيبة.', 'Il libro è nella borsa.'],
  ['الهاتف على الطاولة.', 'Il telefono è sul tavolo.'],
  ['القطة تحت الكرسي.', 'Il gatto è sotto la sedia.'],
  ['السيارة أمام المنزل.', 'La macchina è davanti alla casa.'],
  ['أنا في المدرسة.', 'Sono a scuola.']
], [
  ['Le chiavi sono ___ tavolo.', ['sul', 'nel', 'sotto il'], 'sul', 'Sul تعني على.'],
  ['Il gatto è ___ sedia.', ['sotto la', 'tra la', 'sopra la'], 'sotto la', 'Sotto la تعني تحت.'],
  ['Sono ___ scuola.', ['a', 'su', 'sotto'], 'a', 'A تستخدم للتعبير عن المكان.'],
  ['La macchina è ___ casa.', ['davanti alla', 'dentro la', 'sotto la'], 'davanti alla', 'Davanti alla تعني أمام.']
]),

L(26, 'الصفات ووصف الأشخاص', [
  ['Alto', 'طويل'], ['Basso', 'قصير'], ['Giovane', 'شاب'], ['Vecchio', 'كبير السن'],
  ['Bello', 'جميل'], ['Amichevole', 'ودود'], ['Gentile', 'لطيف'], ['Divertente', 'مضحك'],
  ['Intelligente', 'ذكي'], ['Forte', 'قوي']
], [
  ['أخي طويل.', 'Mio fratello è alto.'],
  ['صديقتي لطيفة.', 'La mia amica è gentile.'],
  ['المعلم ذكي.', "L'insegnante è intelligente."],
  ['هذا الرجل ودود.', "Quest'uomo è amichevole."],
  ['الطفل مضحك.', 'Il bambino è divertente.']
], [
  ['A person who helps others is ___.', ['gentile', 'arrabbiato', 'pigro'], 'gentile', 'Gentile تعني لطيف.'],
  ['Mio fratello è molto ___.', ['alto', 'basso', 'vecchio'], 'alto', 'Alto تعني طويل.'],
  ['Intelligente means:', ['ذكي', 'حزين', 'غاضب'], 'ذكي', 'Intelligente تعني ذكي.'],
  ['The opposite of vecchio is:', ['giovane', 'forte', 'amichevole'], 'giovane', 'Giovane عكس vecchio.']
]),

L(27, 'الطقس والفصول', [
  ['Tempo', 'طقس'], ['Soleggiato', 'مشمس'], ['Piovoso', 'ممطر'], ['Nuvoloso', 'غائم'],
  ['Ventoso', 'عاصف'], ['Caldo', 'حار'], ['Freddo', 'بارد'], ['Primavera', 'الربيع'],
  ['Estate', 'الصيف'], ['Inverno', 'الشتاء'], ['Autunno', 'الخريف']
], [
  ['الطقس مشمس اليوم.', "C'è il sole oggi."],
  ['الجو بارد في الشتاء.', 'Fa freddo in inverno.'],
  ['أحب فصل الصيف.', "Mi piace l'estate."],
  ['إنها تمطر الآن.', 'Sta piovendo adesso.'],
  ['السماء غائمة.', 'Il cielo è nuvoloso.']
], [
  ['___ oggi. Prendi un ombrello.', ['Piove', "C'è il sole", 'Fa caldo'], 'Piove', 'Piove تعني تمطر.'],
  ['Inverno means:', ['الشتاء', 'الصيف', 'الربيع'], 'الشتاء', 'Inverno تعني الشتاء.'],
  ['The opposite of caldo is:', ['freddo', 'tiepido', 'soleggiato'], 'freddo', 'Freddo عكس caldo.'],
  ['Il cielo è pieno di nuvole. È ___.', ['nuvoloso', 'ventoso', 'caldo'], 'nuvoloso', 'Nuvoloso تعني غائم.']
]),

L(28, 'في المطعم وطلب الطعام', [
  ['Menù', 'قائمة الطعام'], ['Cameriere', 'نادل'], ['Cameriera', 'نادلة'], ['Ordinare', 'يطلب'],
  ['Conto', 'فاتورة'], ['Tavolo', 'طاولة'], ['Delizioso', 'لذيذ'], ['Affamato', 'جائع'],
  ['Assetato', 'عطشان'], ['Acqua', 'ماء'], ['Per favore', 'من فضلك']
], [
  ['أريد قائمة الطعام من فضلك.', 'Vorrei il menù, per favore.'],
  ['هل يمكنني طلب الطعام؟', 'Posso ordinare?'],
  ['هذا الطعام لذيذ جداً.', 'Questo cibo è molto delizioso.'],
  ['أريد الفاتورة من فضلك.', 'Vorrei il conto, per favore.'],
  ["أنا عطشان، أريد ماءً.", "Ho sete. Vorrei dell'acqua."]
], [
  ['Ho molta ___. Ho bisogno di cibo.', ['fame', 'sete', 'sonno'], 'fame', 'Fame تعني جوع.'],
  ['Posso ___ una pizza?', ['ordinare', 'ordino', 'ordini'], 'ordinare', 'بعد posso نستخدم المصدر.'],
  ['Il ___ porta il cibo.', ['cameriere', 'medico', 'autista'], 'cameriere', 'Cameriere هو النادل.'],
  ['Vorrei il ___, per favore.', ['conto', 'finestra', 'sedia'], 'conto', 'Conto تعني الفاتورة.']
]),

L(29, 'التسوق والمال والأسعار', [
  ['Negozio', 'متجر'], ['Mercato', 'سوق'], ['Comprare', 'يشتري'], ['Vendere', 'يبيع'],
  ['Prezzo', 'سعر'], ['Economico', 'رخيص'], ['Caro', 'غالي'], ['Denaro', 'مال'],
  ['Contanti', 'نقد'], ['Resto', 'الباقي'], ['Quanto', 'بكم']
], [
  ['كم سعر هذا القميص؟', 'Quanto costa questa camicia?'],
  ['أريد شراء حذاء جديد.', 'Voglio comprare scarpe nuove.'],
  ['هذا الهاتف غالي جداً.', 'Questo telefono è molto caro.'],
  ['هل تقبل الدفع نقداً؟', 'Accettate contanti?'],
  ['هذا المتجر يبيع الملابس.', 'Questo negozio vende vestiti.']
], [
  ['Quanto means:', ['بكم', 'أين', 'متى'], 'بكم', 'Quanto للسؤال عن السعر.'],
  ['Voglio ___ un telefono nuovo.', ['comprare', 'compro', 'compri'], 'comprare', 'بعد voglio نستخدم المصدر.'],
  ['The opposite of caro is:', ['economico', 'grande', 'forte'], 'economico', 'Economico تعني رخيص.'],
  ['Accettate ___?', ['contanti', 'tempo', 'casa'], 'contanti', 'Contanti تعني الدفع النقدي.']
]),

L(30, 'الساعة والمواعيد والحياة اليومية', [
  ['Orologio', 'ساعة'], ['Ora', 'وقت'], ['Presto', 'مبكراً'], ['Tardi', 'متأخراً'],
  ['Appuntamento', 'موعد'], ['Oggi', 'اليوم'], ['Domani', 'غداً'], ['Ieri', 'أمس'],
  ['Minuto', 'دقيقة'], ['Fine settimana', 'عطلة نهاية الأسبوع'], ['Settimana', 'أسبوع']
], [
  ['لدي موعد في الساعة العاشرة.', 'Ho un appuntamento alle dieci.'],
  ['أنا متأخر خمس دقائق.', 'Sono in ritardo di cinque minuti.'],
  ['سأراك غداً.', 'Ci vediamo domani.'],
  ['أذهب إلى العمل مبكراً.', 'Vado al lavoro presto.'],
  ['أمس ذهبت إلى السوق.', 'Ieri sono andato al mercato.']
], [
  ['La riunione inizia ___ otto.', ['alle', 'su', 'sotto'], 'alle', 'نستخدم alle مع الساعة المحددة.'],
  ['Domani means:', ['غداً', 'أمس', 'اليوم'], 'غداً', 'Domani تعني غداً.'],
  ['Sono cinque minuti ___.', ['in ritardo', 'presto', 'affamato'], 'in ritardo', 'In ritardo تعني متأخر.'],
  ['Fine settimana means:', ['عطلة نهاية الأسبوع', 'بداية الأسبوع', 'منتصف اليوم'], 'عطلة نهاية الأسبوع', 'Fine settimana تعني عطلة نهاية الأسبوع.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_IT_A1.push(

L(31, 'المضارع المستمر', [
  ['Adesso', 'الآن'], ['In questo momento', 'في هذه اللحظة'], ['Leggere', 'يقرأ'],
  ['Scrivere', 'يكتب'], ['Ascoltare', 'يستمع'], ['Parlare', 'يتحدث'],
  ['Guardare', 'يشاهد'], ['Giocare', 'يلعب'], ['Studiare', 'يدرس'], ['Lavorare', 'يعمل']
], [
  ['أنا أقرأ الآن.', 'Sto leggendo adesso.'],
  ['هي تشاهد التلفاز.', 'Lei sta guardando la TV.'],
  ['هم يلعبون كرة القدم.', 'Loro stanno giocando a calcio.'],
  ['نحن ندرس الإنجليزية حالياً.', 'Stiamo studiando inglese in questo momento.'],
  ['ماذا تفعل الآن؟', 'Cosa stai facendo adesso?']
], [
  ['Lei ___ la TV adesso.', ['sta guardando', 'guarda', 'guarderà'], 'sta guardando', 'المضارع المستمر: stare + gerundio.'],
  ['Loro ___ giocando.', ['stanno', 'sta', 'siamo'], 'stanno', 'مع loro نستخدم stanno.'],
  ['Sto ___ (studiare).', ['studiando', 'studio', 'studiare'], 'studiando', 'نضيف -ando للفعل في المضارع المستمر.'],
  ['Presente progressivo describes:', ['حدث الآن', 'عادة', 'حدث ماضٍ'], 'حدث الآن', 'المضارع المستمر يصف حدثاً يقع الآن.']
]),

L(32, 'القدرة potere / sapere', [
  ['Potere', 'يستطيع'], ['Non potere', 'لا يستطيع'], ['Nuotare', 'يسبح'], ['Guidare', 'يقود'],
  ['Cucinare', 'يطبخ'], ['Parlare', 'يتحدث'], ['Capire', 'يفهم'], ['Giocare', 'يلعب'],
  ['Aiutare', 'يساعد'], ['Capacità', 'قدرة']
], [
  ['أستطيع السباحة.', 'Posso nuotare.'],
  ['لا أستطيع الطهي.', 'Non posso cucinare.'],
  ['هل تستطيع التحدث بالإيطالية؟', 'Puoi parlare italiano?'],
  ['هي تستطيع القيادة.', 'Lei può guidare.'],
  ['هل يمكنك مساعدتي؟', 'Puoi aiutarmi?']
], [
  ['Io ___ nuotare.', ['posso', 'può', 'possiamo'], 'posso', 'مع io نستخدم posso.'],
  ['Lei ___ parlare francese.', ['può', 'posso', 'puoi'], 'può', 'مع lei نستخدم può.'],
  ['Puoi...? asks about:', ['القدرة', 'الوقت', 'المكان'], 'القدرة', 'Puoi…؟ للسؤال عن القدرة.'],
  ['After "potere" we use:', ['المصدر', 'المضارع', 'الماضي'], 'المصدر', 'potere + infinito.']
]),

L(33, 'الماضي البسيط: ero / eri / era (imperfetto)', [
  ['Ero', 'كنت'], ['Eri', 'كنت'], ['Era', 'كان'], ['Eravamo', 'كنا'],
  ['Eravate', 'كنتم'], ['Erano', 'كانوا'], ['Ieri', 'أمس'], ['Ieri sera', 'الليلة الماضية'],
  ['Molto tempo fa', 'منذ زمن بعيد'], ['Stanco', 'متعب'], ['Felice', 'سعيد'], ['Triste', 'حزين']
], [
  ['كنت في المنزل أمس.', 'Ero a casa ieri.'],
  ['كان الجو بارداً.', 'Faceva freddo.'],
  ['كنا في المدرسة.', 'Eravamo a scuola.'],
  ['كانوا متعبين.', 'Erano stanchi.'],
  ['أين كنت أمس؟', 'Dove eri ieri?']
], [
  ['Io ___ a casa ieri.', ['ero', 'era', 'eravamo'], 'ero', 'مع io نستخدم ero.'],
  ['Loro ___ felici.', ['erano', 'era', 'ero'], 'erano', 'مع loro نستخدم erano.'],
  ['Past of "sono":', ['ero', 'sono stato', 'sarò'], 'ero', 'الماضي من essere = ero.'],
  ['Past of "siete":', ['eravate', 'siete stati', 'sarete'], 'eravate', 'الماضي من essere مع voi = eravate.']
]),

L(34, 'الماضي البسيط: الأفعال المنتظمة (passato prossimo)', [
  ['Giocato', 'لعب'], ['Lavorato', 'عمل'], ['Studiato', 'درس'], ['Visitato', 'زار'],
  ['Guardato', 'شاهد'], ['Camminato', 'مشى'], ['Parlato', 'تحدث'], ['Piaciuto', 'أعجب'],
  ['Voluto', 'أراد'], ['La settimana scorsa', 'الأسبوع الماضي']
], [
  ['لعبت كرة القدم أمس.', 'Ho giocato a calcio ieri.'],
  ['زرت جدي الأسبوع الماضي.', 'Ho visitato mio nonno la settimana scorsa.'],
  ['درست الإنجليزية أمس.', 'Ho studiato inglese ieri.'],
  ['عملت في المكتب.', 'Ho lavorato in ufficio.'],
  ['شاهدت فيلماً جيداً.', 'Ho guardato un buon film.']
], [
  ['Io ___ a calcio ieri.', ['ho giocato', 'gioco', 'giocherò'], 'ho giocato', 'Passato prossimo: avere + participio.'],
  ['Lei ___ la TV ieri sera.', ['ha guardato', 'guarda', 'guarderà'], 'ha guardato', 'Passato prossimo.'],
  ['Past participle of "giocare":', ['giocato', 'giocare', 'giocavo'], 'giocato', 'Participe passé.'],
  ['Past participle of "studiare":', ['studiato', 'studiare', 'studiavo'], 'studiato', 'Participe passé en -ato.']
]),

L(35, 'الماضي البسيط: الأفعال الشاذة', [
  ['Andato', 'ذهب'], ['Venuto', 'جاء'], ['Visto', 'رأى'], ['Mangiato', 'أكل'], ['Bevuto', 'شرب'],
  ['Preso', 'أخذ'], ['Fatto', 'فعل'], ['Detto', 'قال'], ['Avuto', 'حصل على'], ['Stato', 'كان']
], [
  ['ذهبت إلى السوق.', 'Sono andato al mercato.'],
  ['أكلت الطعام.', 'Ho mangiato il cibo.'],
  ['رأيت صديقي.', 'Ho visto il mio amico.'],
  ['أخذت الحافلة.', "Ho preso l'autobus."],
  ["شربت الماء.", "Ho bevuto l'acqua."]
], [
  ['Io ___ a scuola.', ['sono andato', 'ho andato', 'andavo'], 'sono andato', 'Andare يأخذ essere في passato prossimo.'],
  ['Lei ___ un libro.', ['ha letto', 'legge', 'leggerà'], 'ha letto', 'Leggere → letto.'],
  ['Past of "andare":', ['andato', 'andavo', 'va'], 'andato', 'Andare → andato.'],
  ['Past of "mangiare":', ['mangiato', 'mangiavo', 'mangia'], 'mangiato', 'Mangiare → mangiato.']
]),

L(36, 'المستقبل', [
  ['Andare', 'سوف'], ['Domani', 'غداً'], ['La prossima settimana', 'الأسبوع القادم'],
  ['Il prossimo anno', 'السنة القادمة'], ['Presto', 'قريباً'], ['Piano', 'خطة'],
  ['Viaggiare', 'يسافر'], ['Visitare', 'يزور'], ['Futuro', 'مستقبل'], ['Prossimo', 'قادم']
], [
  ['سأسافر غداً.', 'Viaggerò domani.'],
  ['هي ستدرس الليلة.', 'Studierà stasera.'],
  ['نحن سنزور جدتي.', 'Visiteremo mia nonna.'],
  ['هل ستأتي معنا؟', 'Verrai con noi?'],
  ['سيمطر غداً.', 'Pioverà domani.']
], [
  ['Io ___ domani.', ['viaggerò', 'viaggio', 'viaggiavo'], 'viaggerò', 'Futuro semplice: -erò.'],
  ['Lei ___ stasera.', ['studierà', 'studia', 'studiava'], 'studierà', 'lei + studierà.'],
  ['"futuro semplice" expresses:', ['خطة مستقبلية', 'حدث ماضٍ', 'عادة'], 'خطة مستقبلية', 'Futuro semplice للمستقبل.'],
  ['Future of "parlo":', ['parlerò', 'ho parlato', 'parlavo'], 'parlerò', 'Parlare → parlerò.']
]),

L(37, 'There is / There are (c’è / ci sono)', [
  ["C'è", 'يوجد (مفرد)'], ['Ci sono', 'يوجد (جمع)'], ['Alcuni', 'بعض'], ['Molto', 'كثير'],
  ['Nessuno', 'لا يوجد'], ['Una camera', 'غرفة'], ['Gente', 'أشخاص'],
  ['Un libro', 'كتاب'], ['Bambini', 'أطفال'], ["Non c'è", 'لا يوجد']
], [
  ['هناك كتاب على الطاولة.', "C'è un libro sul tavolo."],
  ['هناك أطفال في الحديقة.', 'Ci sono bambini in giardino.'],
  ['هل هناك مطعم قريب؟', "C'è un ristorante qui vicino?"],
  ['لا يوجد ماء.', "Non c'è acqua."],
  ['هناك كثير من الناس.', "C'è molta gente."]
], [
  ["___ un libro sul tavolo.", ["C'è", 'È', 'Ha'], "C'è", "C'è = يوجد (مفرد)."],
  ['___ molti studenti.', ['Ci sono', "C'è", 'È'], 'Ci sono', 'Ci sono مع الجمع.'],
  ["\"c'è\" is used with:", ['المفرد', 'الجمع', 'كلاهما'], 'المفرد', "C'è مع المفرد."],
  ["Negative of \"c'è\":", ["non c'è", 'non è', 'non ha'], "non c'è", "النفي: non c'è."]
]),

L(38, 'Have got (avere)', [
  ['Avere', 'لدي'], ['Ho', 'لدي'], ['Hai', 'لديك'], ['Ha', 'لديه'],
  ['Abbiamo', 'لدينا'], ['Avete', 'لديكم'], ['Hanno', 'لديهم'], ['Animale domestico', 'حيوان أليف'],
  ['Capelli', 'شعر'], ['Occhi', 'عيون']
], [
  ['لدي أخ.', 'Ho un fratello.'],
  ['لديها قطة.', 'Lei ha un gatto.'],
  ['لدينا سيارة.', 'Abbiamo una macchina.'],
  ['ليس لدي سيارة.', 'Non ho una macchina.'],
  ['هل لديك كلب؟', 'Hai un cane?']
], [
  ['Io ___ un gatto.', ['ho', 'hai', 'ha'], 'ho', 'مع io نستخدم ho.'],
  ['Lei ___ capelli lunghi.', ['ha', 'ho', 'hai'], 'ha', 'مع lei نستخدم ha.'],
  ['"avere" means:', ['لدي', 'أنا', 'ليست'], 'لدي', 'Avere تعني الملكية.'],
  ['Negative of "ho":', ['non ho', 'non sono', 'non ho niente'], 'non ho', 'النفي: non ho.']
]),

L(39, 'أدوات التعريف il / la / un / una', [
  ['Un', 'أداة تنكير مذكر'], ['Una', 'أداة تنكير مؤنث'], ['Uno', 'أداة تنكير مذكر (قبل s/z)'],
  ['Il', 'أداة تعريف مذكر'], ['La', 'أداة تعريف مؤنث'], ["L'", 'أداة تعريف قبل مصوت'],
  ['I', 'أداة تعريف جمع مذكر'], ['Le', 'أداة تعريف جمع مؤنث'], ['Gli', 'أداة تعريف جمع مذكر (قبل s/z/مصوت)'],
  ['Mela', 'تفاحة'], ['Libro', 'كتاب'], ['Università', 'جامعة']
], [
  ['أنا طالب.', 'Sono uno studente.'],
  ['أريد تفاحة.', 'Voglio una mela.'],
  ['القمر مضيء.', 'La luna è luminosa.'],
  ['هذه ساعة.', "È un'ora."],
  ['الجامعة قريبة.', "L'università è vicina."]
], [
  ['Voglio ___ mela.', ['una', 'un', 'il'], 'una', 'Mela مؤنثة فتأخذ una.'],
  ['Lei è ___ studentessa.', ['una', 'un', 'il'], 'una', 'Studentessa مؤنثة.'],
  ['"una" is used with:', ['المؤنث', 'المذكر', 'الجمع'], 'المؤنث', 'Una قبل المؤنث.'],
  ['"gli" is used with:', ['الجمع المذكر', 'المفرد', 'المؤنث'], 'الجمع المذكر', 'Gli قبل الجمع المذكر.']
]),

L(40, 'صيغ الجمع', [
  ['Libri', 'كتب'], ['Bambini', 'أطفال'], ['Donne', 'نساء'], ['Uomini', 'رجال'],
  ['Piedi', 'أقدام'], ['Denti', 'أسنان'], ['Gente', 'أشخاص'], ['Pecore', 'خراف'],
  ['Pesci', 'أسماك'], ['Topi', 'فئران']
], [
  ['لدي ثلاثة كتب.', 'Ho tre libri.'],
  ['الأطفال يلعبون.', 'I bambini giocano.'],
  ['النساء يعملن.', 'Le donne lavorano.'],
  ['هناك أرجل كثيرة.', 'Ci sono molti piedi.'],
  ['أسنانك نظيفة.', 'I tuoi denti sono puliti.']
], [
  ['Plural of "bambino":', ['bambini', 'bambino', 'bambinos'], 'bambini', 'Bambino → bambini.'],
  ['Plural of "città":', ['città', 'cittàs', 'cittade'], 'città', 'Città لا تتغير.'],
  ['Plural of "uomo":', ['uomini', 'uomi', 'uomo'], 'uomini', 'Uomo → uomini.'],
  ['Plural of "amico":', ['amici', 'amicos', 'amichi'], 'amici', 'Amico → amici.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_IT_A1.push(

L(41, 'المعدود وغير المعدود', [
  ['Del', 'بعض (مذكر)'], ['Della', 'بعض (مؤنث)'], ["Dell'", 'بعض (قبل مصوت)'],
  ['Dei', 'بعض (جمع)'], ['Molto', 'كثير'], ['Poco', 'قليل'],
  ['Quanto', 'كم'], ['Abbastanza', 'كفاية'], ['Troppo', 'أكثر من اللازم'], ['Un po\'', 'قليلاً']
], [
  ["عندي بعض الماء.", "Ho dell'acqua."],
  ['هل لديك أي أطفال؟', 'Hai bambini?'],
  ['ليس لدينا وقت كثير.', 'Non abbiamo molto tempo.'],
  ['هناك أموال كثيرة.', 'Ci sono molti soldi.'],
  ['كم عدد الطلاب؟', 'Quanti studenti ci sono?']
], [
  ["Ho ___ acqua.", ["dell'", 'del', 'dei'], "dell'", "Dell' قبل المصوت."],
  ['Hai ___ domande?', ['delle', 'del', 'della'], 'delle', 'Delle قبل جمع مؤنث.'],
  ['"molto" is used with:', ['غير المعدود والمعدود', 'المعدود فقط', 'غير المعدود فقط'], 'غير المعدود والمعدود', 'Molto مع الاثنين.'],
  ['"poco" means:', ['قليل', 'كثير', 'كفاية'], 'قليل', 'Poco تعني قليل.']
]),

L(42, 'ظروف التكرار', [
  ['Sempre', 'دائماً'], ['Spesso', 'غالباً'], ['A volte', 'أحياناً'], ['Mai', 'أبداً'],
  ['Raramente', 'نادراً'], ['Di tanto in tanto', 'من حين لآخر'], ['Ogni giorno', 'كل يوم'],
  ['Una volta', 'مرة'], ['Due volte', 'مرتين'], ['Normalmente', 'عادةً']
], [
  ['دائماً أستيقظ مبكراً.', 'Mi sveglio sempre presto.'],
  ['عادةً أشرب القهوة.', 'Normalmente bevo caffè.'],
  ['أحياناً أذهب إلى السوق.', 'A volte vado al mercato.'],
  ['لا أذهب أبداً.', 'Non vado mai.'],
  ['أذهب مرتين في الأسبوع.', 'Vado due volte a settimana.']
], [
  ['Io ___ mi sveglio presto.', ['sempre', 'sempre di', 'sempre a'], 'sempre', 'Sempre ظرف تكرار.'],
  ['Mai means:', ['أبداً', 'دائماً', 'غالباً'], 'أبداً', 'Mai تعني أبداً.'],
  ['Sempre means:', ['دائماً', 'أبداً', 'أحياناً'], 'دائماً', 'Sempre تعني دائماً.'],
  ['Position of frequency adverb:', ['قبل الفعل', 'بعد الفعل', 'آخر الجملة'], 'قبل الفعل', 'يوضع عادةً قبل الفعل.']
]),

L(43, 'المقارنة (Comparatives)', [
  ['Più alto', 'أطول'], ['Più basso', 'أقصر'], ['Più vecchio', 'أكبر'], ['Più giovane', 'أصغر'],
  ['Più grande', 'أكبر حجماً'], ['Più piccolo', 'أصغر'], ['Migliore', 'أفضل'], ['Peggiore', 'أسوأ'],
  ['Di', 'من'], ['Più', 'أكثر']
], [
  ['أخي أطول مني.', 'Mio fratello è più alto di me.'],
  ['القاهرة أكبر من أسوان.', 'Il Cairo è più grande di Assuan.'],
  ['هذه السيارة أفضل من تلك.', 'Questa macchina è migliore di quella.'],
  ['هو أصغر من أخته.', 'Lui è più giovane di sua sorella.']
], [
  ['Lei è ___ di me.', ['più alta', 'alta', 'la più alta'], 'più alta', 'Più + adj + di.'],
  ['Questo è ___ di quello.', ['migliore', 'buono', 'il migliore'], 'migliore', 'مقارنة buono هي migliore.'],
  ['Comparative of "grande":', ['più grande', 'grande', 'il più grande'], 'più grande', 'Più + adj.'],
  ['Comparative of "caro":', ['più caro', 'caro', 'carissimo'], 'più caro', 'Più + adj.']
]),

L(44, 'التفضيل (Superlatives)', [
  ['Il più alto', 'الأطول'], ['Il migliore', 'الأفضل'], ['Il più grande', 'الأكبر'],
  ['Il più bello', 'الأجمل'], ['Il più vecchio', 'الأقدم'], ['Il peggiore', 'الأسوأ'],
  ['Nel mondo', 'في العالم'], ['Di tutti', 'من بين الكل'], ['Il più', 'الأكثر'],
  ['Il meno', 'الأقل']
], [
  ['هو الأطول في الصف.', 'È il più alto della classe.'],
  ['هذه أفضل سيارة.', 'È la migliore macchina.'],
  ['إنها أجمل مدينة.', 'È la città più bella.'],
  ["القاهرة أكبر مدينة في مصر.", "Il Cairo è la città più grande d'Egitto."],
  ['هذا أسوأ فيلم.', 'È il peggiore film.']
], [
  ['Lei è ___ della classe.', ['la più alta', 'più alta', 'alta'], 'la più alta', 'La più + adj.'],
  ['Superlative of "buono":', ['il migliore', 'buono', 'migliore'], 'il migliore', 'Buono → il migliore.'],
  ['Superlative with long adjectives:', ['il più + adj', 'adj + issimo', 'più + adj'], 'il più + adj', 'الصفات الطويلة: il più.'],
  ['"il peggiore" is superlative of:', ['cattivo', 'peggio', 'più cattivo'], 'cattivo', 'Cattivo → peggiore → il peggiore.']
]),

L(45, 'صيغة الأمر (Imperatives)', [
  ['Siediti', 'اجلس'], ['Alzati', 'قف'], ['Apri', 'افتح'], ['Chiudi', 'أغلق'],
  ['Vieni qui', 'تعال هنا'], ['Non', 'لا'], ['Per favore', 'من فضلك'], ['Ascolta', 'استمع'],
  ['Fermati', 'توقف'], ['Guarda', 'انظر']
], [
  ['اجلس من فضلك.', 'Siediti, per favore.'],
  ['افتح الكتاب.', 'Apri il libro.'],
  ['لا تتأخر.', 'Non essere in ritardo.'],
  ['استمع إليّ.', 'Ascoltami.'],
  ['انظر إلى السبورة.', 'Guarda la lavagna.']
], [
  ['___ la porta.', ['Apri', 'Aprire', 'Apre'], 'Apri', 'الأمر بالفعل المجرد.'],
  ['___ fumare qui.', ['Non', 'Mai', 'Niente'], 'Non', 'النفي في الأمر: non + فعل.'],
  ['Imperative of "venire":', ['Vieni', 'Viene', 'Venire'], 'Vieni', 'Venire → vieni.'],
  ['Imperatives are used for:', ['الأوامر والطلبات', 'الماضي', 'المستقبل'], 'الأوامر والطلبات', 'صيغة الأمر للأوامر.']
]),

L(46, 'ضمائر المفعول (Object Pronouns)', [
  ['Mi', 'إياي'], ['Ti', 'إياك'], ['Lo', 'إياه'], ['La', 'إياها'], ["L'", 'إياه / إياها'],
  ['Ci', 'إيانا'], ['Vi', 'إياكم'], ['Li', 'إياهم'], ['Le', 'إياهن'], ['Amare', 'يحب']
], [
  ['أحبك.', 'Ti amo.'],
  ['أعرفه.', 'Lo conosco.'],
  ['ساعدهم.', 'Aiutali.'],
  ["شاهدتها.", "L'ho vista."],
  ['هل يمكنك مساعدتي؟', 'Puoi aiutarmi?']
], [
  ['Io ___ amo.', ['ti', 'tu', 'te'], 'ti', 'ضمير مفعول tu هو ti.'],
  ['Lei ___ conosce.', ['lo', 'le', 'il'], 'lo', 'lo = إياه.'],
  ['Object of "lui":', ['lo', 'le', 'lui'], 'lo', 'lui → lo.'],
  ['Object of "loro" (masculine):', ['li', 'loro', 'le'], 'li', 'loro → li.']
]),

L(47, 'الملكية بـ di', [
  ['Il libro di Ahmed', 'كتاب أحمد'], ['La macchina di mia madre', 'سيارة أمي'],
  ['La casa di mio fratello', 'بيت أخي'], ['La borsa di Sara', 'حقيبة سارة'],
  ['Casa', 'منزل'], ['Macchina', 'سيارة'], ['Libro', 'كتاب'],
  ['Amico', 'صديق'], ['Nome', 'اسم'], ['Possesso', 'ملكية']
], [
  ['هذا كتاب أحمد.', 'Questo è il libro di Ahmed.'],
  ['سيارة أمي جديدة.', 'La macchina di mia madre è nuova.'],
  ['صديق أخي طبيب.', "L'amico di mio fratello è medico."],
  ['بيت سارة كبير.', 'La casa di Sara è grande.'],
  ['ما اسم صديقك؟', 'Come si chiama il tuo amico?']
], [
  ['Questo è ___ libro di Ahmed.', ['il', 'di', 'la'], 'il', 'Il libro di Ahmed = كتاب أحمد.'],
  ['___ è rossa.', ['La macchina di Sara', 'Sara macchina', 'Macchina Sara'], 'La macchina di Sara', 'الملكية: di + اسم.'],
  ['Possession with "di":', ['الملكية', 'الجمع', 'الماضي'], 'الملكية', 'di + اسم للملكية.'],
  ['"la borsa di mio fratello" means:', ['حقيبة أخي', 'أخي وحقيبة', 'حقيبة وأخ'], 'حقيبة أخي', 'di + اسم للملكية.']
]),

L(48, 'أشهر السنة والتواريخ', [
  ['Gennaio', 'يناير'], ['Febbraio', 'فبراير'], ['Marzo', 'مارس'], ['Aprile', 'أبريل'],
  ['Maggio', 'مايو'], ['Giugno', 'يونيو'], ['Luglio', 'يوليو'], ['Agosto', 'أغسطس'],
  ['Settembre', 'سبتمبر'], ['Ottobre', 'أكتوبر'], ['Novembre', 'نوفمبر'], ['Dicembre', 'ديسمبر']
], [
  ['عيد ميلادي في مارس.', 'Il mio compleanno è a marzo.'],
  ['الشهر الأول هو يناير.', 'Il primo mese è gennaio.'],
  ['نذهب في يوليو.', 'Andiamo in luglio.'],
  ['أعيادنا في ديسمبر.', 'Le nostre vacanze sono a dicembre.'],
  ['ما تاريخ اليوم؟', 'Qual è la data di oggi?']
], [
  ['First month of the year:', ['gennaio', 'febbraio', 'dicembre'], 'gennaio', 'يناير هو الشهر الأول.'],
  ['"marzo" is month number:', ['3', '5', '1'], '3', 'مارس هو الشهر الثالث.'],
  ['We use ___ with months.', ['a', 'il', 'da'], 'a', 'A مع الأشهر.'],
  ['Dicembre is month number:', ['12', '10', '2'], '12', 'ديسمبر هو الشهر الثاني عشر.']
]),

L(49, 'الأرقام الترتيبية', [
  ['Primo', 'الأول'], ['Secondo', 'الثاني'], ['Terzo', 'الثالث'], ['Quarto', 'الرابع'],
  ['Quinto', 'الخامس'], ['Sesto', 'السادس'], ['Settimo', 'السابع'], ['Ottavo', 'الثامن'],
  ['Nono', 'التاسع'], ['Decimo', 'العاشر']
], [
  ['هو الأول في الفصل.', 'È il primo della classe.'],
  ['اليوم الثالث من الأسبوع.', 'È il terzo giorno della settimana.'],
  ['أخي الثاني.', 'Mio fratello è il secondo.'],
  ['الشهر الخامس هو مايو.', 'Il quinto mese è maggio.'],
  ['هذا هو العاشر.', 'Questo è il decimo.']
], [
  ['Ordinal of "uno":', ['primo', 'uno', 'unero'], 'primo', 'Uno → primo.'],
  ['"3º" is:', ['terzo', 'tre', 'terso'], 'terzo', '3º = terzo.'],
  ['"secondo" means:', ['الثاني', 'الأول', 'الثالث'], 'الثاني', 'Secondo تعني الثاني.'],
  ['Ordinal of "cinque":', ['quinto', 'cincero', 'cinque'], 'quinto', 'Cinque → quinto.']
]),

L(50, 'الساعة بالتفصيل', [
  ['In punto', 'تمام الساعة'], ['E mezza', 'والنصف'], ['E un quarto', 'والربع'],
  ['Meno un quarto', 'إلا ربعاً'], ['Del mattino', 'صباحاً'], ['Della sera', 'مساءً'],
  ['Mezzogiorno', 'الظهر'], ['Mezzanotte', 'منتصف الليل'], ['Esatto', 'تماماً'], ['Circa', 'حوالي']
], [
  ['الساعة الآن الثالثة تماماً.', 'Sono le tre in punto.'],
  ['الساعة الثالثة والنصف.', 'Sono le tre e mezza.'],
  ['الساعة الثالثة والربع.', 'Sono le tre e un quarto.'],
  ['الساعة الرابعة إلا ربعاً.', 'Sono le quattro meno un quarto.'],
  ['الاجتماع في الثانية عشرة ظهراً.', 'La riunione è a mezzogiorno.']
], [
  ['E mezza =', ['3:30', '3:15', '2:30'], '3:30', 'e mezza = والنصف.'],
  ['Meno un quarto =', ['3:45', '4:15', '4:45'], '3:45', 'meno un quarto = إلا ربعاً.'],
  ['12:00 PM is:', ['mezzogiorno', 'mezzanotte', 'mattina'], 'mezzogiorno', '12:00 PM = الظهر.'],
  ['E un quarto =', ['2:15', '2:45', '1:45'], '2:15', 'e un quarto = والربع.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_IT_A1.push(

L(51, 'الأرقام الكبيرة والكميات', [
  ['Cento', 'مئة'], ['Mille', 'ألف'], ['Un milione', 'مليون'], ['Un miliardo', 'مليار'],
  ['Metà', 'نصف'], ['Quarto', 'ربع'], ['Paio', 'زوج'], ['Dozzina', 'دستة'],
  ['Doppio', 'ضعف'], ['Singolo', 'فردي / بسيط']
], [
  ['مئة قلم.', 'Cento penne.'],
  ['ألف شخص.', 'Mille persone.'],
  ['نصف الكعكة.', 'La metà della torta.'],
  ['كيلو تفاح.', 'Un chilo di mele.'],
  ['اشتريت دستة بيض.', 'Ho comprato una dozzina di uova.']
], [
  ['100 =', ['cento', 'mille', 'dieci'], 'cento', '100 = cento.'],
  ['1,000 =', ['mille', 'cento', 'un milione'], 'mille', '1,000 = mille.'],
  ['Half of 10 =', ['5', '2', '20'], '5', 'نصف العشرة خمسة.'],
  ['Una dozzina =', ['12', '10', '20'], '12', 'الدستة 12.']
]),

L(52, 'الاتجاهات', [
  ['Sinistra', 'يسار'], ['Destra', 'يمين'], ['Dritto', 'مستقيم'], ['Girare', 'ينعطف'],
  ['Angolo', 'زاوية'], ['Di fronte', 'مقابل'], ['Tra', 'بين'], ['Vicino', 'قريب'],
  ['Lontano', 'بعيد'], ['Attraversare', 'يعبر']
], [
  ['اذهب إلى اليمين.', 'Vai a destra.'],
  ['استمر مستقيماً.', 'Continua dritto.'],
  ['المستشفى على اليسار.', "L'ospedale è a sinistra."],
  ['البنك مقابل المسجد.', 'La banca è di fronte alla moschea.'],
  ["انعطف عند الزاوية.", "Gira all'angolo."]
], [
  ["Gira ___ all'angolo.", ['a sinistra', 'a destra', 'dritto'], 'a sinistra', 'A sinistra تعني يسار.'],
  ['Continua ___ .', ['dritto', 'a destra', 'a sinistra'], 'dritto', 'Dritto تعني مستقيم.'],
  ['"di fronte" means:', ['مقابل', 'بجانب', 'خلف'], 'مقابل', 'Di fronte تعني مقابل.'],
  ['"vicino" means:', ['قريب', 'بعيد', 'فوق'], 'قريب', 'Vicino تعني قريب.']
]),

L(53, 'في الفندق', [
  ['Hotel', 'فندق'], ['Camera', 'غرفة'], ['Chiave', 'مفتاح'], ['Arrivo', 'تسجيل الوصول'],
  ['Partenza', 'تسجيل المغادرة'], ['Reception', 'استقبال'], ['Camera singola', 'غرفة مفردة'],
  ['Camera doppia', 'غرفة مزدوجة'], ['Prenotazione', 'حجز'], ['Colazione', 'إفطار']
], [
  ['أريد غرفة مفردة.', 'Vorrei una camera singola.'],
  ['لدي حجز.', 'Ho una prenotazione.'],
  ['المفتاح في الاستقبال.', 'La chiave è alla reception.'],
  ['متى الإفطار؟', 'A che ora è la colazione?'],
  ['أريد تسجيل المغادرة.', 'Voglio fare il check-out.']
], [
  ['"arrivo" means:', ['تسجيل الوصول', 'المغادرة', 'الحجز'], 'تسجيل الوصول', 'Arrivo = وصول.'],
  ['"reception" means:', ['استقبال', 'غرفة', 'مفتاح'], 'استقبال', 'Reception = استقبال.'],
  ['A room for one person:', ['camera singola', 'camera doppia', 'grande camera'], 'camera singola', 'Camera singola = غرفة مفردة.'],
  ['"prenotazione" means:', ['حجز', 'فاتورة', 'مفتاح'], 'حجز', 'Prenotazione = حجز.']
]),

L(54, 'عند الطبيب', [
  ['Medico', 'طبيب'], ['Paziente', 'مريض'], ['Mal di testa', 'صداع'], ['Febbre', 'حمى'],
  ['Tosse', 'سعال'], ['Medicina', 'دواء'], ['Ricetta', 'وصفة طبية'], ['Dolore', 'ألم'],
  ['Malato', 'مريض'], ['Sano', 'صحي']
], [
  ['أشعر بالصداع.', 'Ho mal di testa.'],
  ['لدي حمى.', 'Ho la febbre.'],
  ['أحتاج دواء.', 'Ho bisogno di medicine.'],
  ['اشرب الماء وارتاح.', 'Bevi acqua e riposati.'],
  ['أين يؤلمك؟', 'Dove ti fa male?']
], [
  ['Ho un ___.', ['mal di testa', 'medico', 'medicina'], 'mal di testa', 'Mal di testa = صداع.'],
  ['"ricetta" means:', ['وصفة طبية', 'دواء', 'طبيب'], 'وصفة طبية', 'Ricetta = وصفة طبية.'],
  ['Un ___ esamina i pazienti.', ['medico', 'autista', 'insegnante'], 'medico', 'الطبيب يفحص المرضى.'],
  ['"sano" means:', ['صحي', 'مريض', 'متعب'], 'صحي', 'Sano = صحي.']
]),

L(55, 'في المطار', [
  ['Aeroporto', 'مطار'], ['Passaporto', 'جواز سفر'], ['Bagaglio', 'أمتعة'], ["Carta d'imbarco", 'بطاقة صعود'],
  ['Gate', 'بوابة'], ['Volo', 'رحلة جوية'], ['Partenza', 'مغادرة'], ['Arrivo', 'وصول'],
  ['Ritardo', 'تأخير'], ['Posto', 'مقعد']
], [
  ['أين بوابة الطيران؟', "Dov'è il gate?"],
  ['هذه تذكرتي وجواز سفري.', 'Ecco il mio biglietto e il mio passaporto.'],
  ['الرحلة متأخرة.', 'Il volo è in ritardo.'],
  ['أين حقيبتي?', "Dov'è il mio bagaglio?"],
  ["أحتاج بطاقة الصعود.", "Ho bisogno della carta d'imbarco."]
], [
  ['You need a ___ to travel abroad.', ['passaporto', 'menu', 'conto'], 'passaporto', 'جواز السفر للسفر.'],
  ['"bagaglio" means:', ['أمتعة', 'طعام', 'تذكرة'], 'أمتعة', 'Bagaglio = أمتعة.'],
  ['"ritardo" means:', ['تأخير', 'وصول', 'مغادرة'], 'تأخير', 'Ritardo = تأخير.'],
  ['You board a plane at the ___.', ['gate', 'cucina', 'giardino'], 'gate', 'البوابة = gate.']
]),

L(56, 'الإعجاب والتفضيل: mi piace / preferisco', [
  ['Mi piace', 'أحب'], ['Mi piace molto', 'أعشق'], ['Odio', 'أكره'], ['Non mi piace', 'لا أحب'],
  ['Preferisco', 'أفضل'], ['Interessato a', 'مهتم بـ'], ['Favorito', 'المفضل'],
  ['Lettura', 'القراءة'], ['Nuoto', 'السباحة'], ['Cucina', 'الطبخ']
], [
  ['أحب القراءة.', 'Mi piace leggere.'],
  ['أكره الرياضيات.', 'Odio la matematica.'],
  ['أفضل الشاي.', 'Preferisco il tè.'],
  ['أنا مهتم بالموسيقى.', 'Sono interessato alla musica.'],
  ['ما هو طعامك المفضل؟', 'Qual è il tuo cibo preferito?']
], [
  ['After "mi piace" we use:', ['المصدر', 'المضارع', 'الماضي'], 'المصدر', 'mi piace + infinito.'],
  ['Mi ___ leggere.', ['piace', 'piacciono', 'piaci'], 'piace', 'Mi piace = أحب.'],
  ['"preferisco" means:', ['أفضل', 'أكره', 'أحب'], 'أفضل', 'Preferisco = أفضل.'],
  ['"favorito" means:', ['المفضل', 'المكروه', 'الممل'], 'المفضل', 'Favorito = المفضل.']
]),

L(57, 'الهوايات ووقت الفراغ', [
  ['Hobby', 'هواية'], ['Lettura', 'القراءة'], ['Scrittura', 'الكتابة'], ['Disegno', 'الرسم'],
  ['Pittura', 'التلوين'], ['Canto', 'الغناء'], ['Ballo', 'الرقص'], ['Cucina', 'الطبخ'],
  ['Nuoto', 'السباحة'], ['Escursione', 'المشي الطويل']
], [
  ['هوايتي القراءة.', 'Il mio hobby è la lettura.'],
  ['أحب الرسم.', 'Mi piace il disegno.'],
  ['أطبخ في وقتي الحر.', 'Cucino nel tempo libero.'],
  ['ألعب كرة القدم.', 'Gioco a calcio.'],
  ['ما هوايتك؟', 'Qual è il tuo hobby?']
], [
  ['"hobby" means:', ['هواية', 'عمل', 'طعام'], 'هواية', 'Hobby = هواية.'],
  ['A person who paints is interested in:', ['pittura', 'cucina', 'canto'], 'pittura', 'Pittura = التلوين.'],
  ['"ballo" means:', ['الرقص', 'الغناء', 'السباحة'], 'الرقص', 'Ballo = الرقص.'],
  ['Free time activity:', ['hobby', 'lavoro', 'scuola'], 'hobby', 'الهواية نشاط وقت الفراغ.']
]),

L(58, 'الرياضة', [
  ['Calcio', 'كرة القدم'], ['Basket', 'كرة السلة'], ['Tennis', 'التنس'], ['Nuoto', 'السباحة'],
  ['Corsa', 'الجري'], ['Ciclismo', 'ركوب الدراجة'], ['Squadra', 'فريق'], ['Giocatore', 'لاعب'],
  ['Partita', 'مباراة'], ['Allenatore', 'مدرب']
], [
  ['أحب كرة القدم.', 'Mi piace il calcio.'],
  ['هو لاعب ممتاز.', 'È un giocatore eccellente.'],
  ['نلعب التنس.', 'Giochiamo a tennis.'],
  ['المباراة اليوم.', 'La partita è oggi.'],
  ['المدرب في الملعب.', "L'allenatore è in campo."]
], [
  ['A person who plays sport:', ['giocatore', 'allenatore', 'arbitro'], 'giocatore', 'Giocatore = لاعب.'],
  ['A group of players:', ['squadra', 'partita', 'palla'], 'squadra', 'Squadra = فريق.'],
  ['"partita" means:', ['مباراة', 'مدرب', 'لاعب'], 'مباراة', 'Partita = مباراة.'],
  ['A person who trains players:', ['allenatore', 'giocatore', 'tifoso'], 'allenatore', 'Allenatore = مدرب.']
]),

L(59, 'التكنولوجيا والهواتف', [
  ['Telefono', 'هاتف'], ['Computer', 'حاسوب'], ['Internet', 'إنترنت'], ['Email', 'بريد إلكتروني'],
  ['Messaggio', 'رسالة'], ['Chiamata', 'مكالمة'], ['Fotocamera', 'كاميرا'], ['Schermo', 'شاشة'],
  ['Batteria', 'بطارية'], ['Caricare', 'يشحن']
], [
  ['هاتفي نفدت بطاريته.', 'Il mio telefono è scarico.'],
  ['أحتاج للاتصال.', 'Ho bisogno di chiamare.'],
  ['الإنترنت بطيء.', 'Internet è lento.'],
  ['أنا أرسل رسالة.', 'Sto inviando un messaggio.'],
  ['أحتاج لشحن هاتفي.', 'Ho bisogno di caricare il telefono.']
], [
  ['"batteria" means:', ['بطارية', 'شاشة', 'كاميرا'], 'بطارية', 'Batteria = بطارية.'],
  ['To give power to a phone:', ['caricare', 'chiamare', 'inviare'], 'caricare', 'Caricare = يشحن.'],
  ['"schermo" means:', ['شاشة', 'بطارية', 'رسالة'], 'شاشة', 'Schermo = شاشة.'],
  ['A written message sent online:', ['email', 'batteria', 'schermo'], 'email', 'Email = بريد إلكتروني.']
]),

L(60, 'الأفلام والترفيه', [
  ['Film', 'فيلم'], ['Cinema', 'سينما'], ['Teatro', 'مسرح'], ['Attore', 'ممثل'],
  ['Attrice', 'ممثلة'], ['Serie', 'مسلسل'], ['Guardare', 'يشاهد'], ['Divertente', 'مضحك'],
  ['Noioso', 'ممل'], ['Interessante', 'ممتع']
], [
  ['أحب الأفلام.', 'Mi piacciono i film.'],
  ['الفيلم ممتع.', 'Il film è interessante.'],
  ['دعنا نذهب إلى السينما.', 'Andiamo al cinema.'],
  ['هذا المسلسل ممل.', 'Questa serie è noiosa.'],
  ['من هو ممثلك المفضل؟', 'Chi è il tuo attore preferito?']
], [
  ['We watch a movie at the ___.', ['cinema', 'cucina', 'mercato'], 'cinema', 'السينما = cinema.'],
  ['"noioso" means:', ['ممل', 'ممتع', 'مضحك'], 'ممل', 'Noioso = ممل.'],
  ['A female actor:', ['attrice', 'attore', 'giocatrice'], 'attrice', 'Attrice = ممثلة.'],
  ['"interessante" means:', ['ممتع', 'ممل', 'غريب'], 'ممتع', 'Interessante = ممتع.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_IT_A1.push(

L(61, 'المشاعر والأحاسيس', [
  ['Felice', 'سعيد'], ['Triste', 'حزين'], ['Arrabbiato', 'غاضب'], ['Stanco', 'متعب'], ['Affamato', 'جائع'],
  ['Assetato', 'عطشان'], ['Annoiato', 'مملول'], ['Emozionato', 'متحمس'], ['Spaventato', 'خائف'],
  ['Sorpreso', 'متفاجئ']
], [
  ['أنا سعيد.', 'Sono felice.'],
  ['هي حزينة.', 'Lei è triste.'],
  ['هم متعبون.', 'Sono stanchi.'],
  ['أشعر بالبرد.', 'Ho freddo.'],
  ['لماذا أنت غاضب؟', 'Perché sei arrabbiato?']
], [
  ['Mi sento ___.', ['triste', 'tristezza', 'tristemente'], 'triste', 'نستخدم الصفة بعد sentire.'],
  ['"spaventato" means:', ['خائف', 'سعيد', 'غاضب'], 'خائف', 'Spaventato = خائف.'],
  ['"emozionato" means:', ['متحمس', 'متعب', 'حزين'], 'متحمس', 'Emozionato = متحمس.'],
  ['Opposite of felice:', ['triste', 'contento', 'arrabbiato'], 'triste', 'Triste عكس felice.']
]),

L(62, 'صفات الشخصية', [
  ['Amichevole', 'ودود'], ['Gentile', 'لطيف'], ['Divertente', 'مضحك'], ['Intelligente', 'ذكي'], ['Timido', 'خجول'],
  ['Sicuro', 'واثق'], ['Paziente', 'صبور'], ['Generoso', 'كريم'], ['Onesto', 'صادق'],
  ['Pigro', 'كسول']
], [
  ['صديقي ودود.', 'Il mio amico è amichevole.'],
  ['هي ذكية.', 'Lei è intelligente.'],
  ['هو خجول.', 'Lui è timido.'],
  ['معلمتي صبورة.', 'La mia insegnante è paziente.'],
  ['أخي كسول.', 'Mio fratello è pigro.']
], [
  ['A person who tells the truth is ___.', ['onesto', 'pigro', 'timido'], 'onesto', 'Onesto = صادق.'],
  ['A person who shares with others is ___.', ['generoso', 'pigro', 'timido'], 'generoso', 'Generoso = كريم.'],
  ['"paziente" means:', ['صبور', 'غاضب', 'ممل'], 'صبور', 'Paziente = صبور.'],
  ['Opposite of lavoratore:', ['pigro', 'intelligente', 'gentile'], 'pigro', 'Pigro = كسول.']
]),

L(63, 'وصف المظهر', [
  ['Alto', 'طويل'], ['Basso', 'قصير'], ['Magro', 'نحيف'], ['Grasso', 'سمين'], ['Giovane', 'شاب'],
  ['Vecchio', 'كبير'], ['Bello', 'جميل'], ["Bell'uomo", 'وسيم'], ['Capelli ricci', 'شعر مجعد'],
  ['Capelli lisci', 'شعر مستقيم']
], [
  ['أخي طويل.', 'Mio fratello è alto.'],
  ['صديقتي جميلة.', 'La mia amica è bella.'],
  ['جدي كبير السن.', 'Mio nonno è vecchio.'],
  ['شعري مجعد.', 'I miei capelli sono ricci.'],
  ["هو وسيم.", "È un bell'uomo."]
], [
  ['I miei capelli sono ___.', ['ricci', 'riccio', 'riccia'], 'ricci', 'Capelli جمع فتأخذ ricci.'],
  ['A man who looks good is ___.', ['bello', 'bella', 'brutto'], 'bello', 'Bello = جميل / وسيم.'],
  ['Opposite of magro:', ['grasso', 'alto', 'basso'], 'grasso', 'Grasso = سمين.'],
  ['"basso" means:', ['قصير', 'طويل', 'نحيف'], 'قصير', 'Basso = قصير.']
]),

L(64, 'وصف الأشياء', [
  ['Grande', 'كبير'], ['Piccolo', 'صغير'], ['Nuovo', 'جديد'], ['Vecchio', 'قديم'], ['Pesante', 'ثقيل'],
  ['Leggero', 'خفيف'], ['Caro', 'غالي'], ['Economico', 'رخيص'], ['Bello', 'جميل'],
  ['Brutto', 'قبيح']
], [
  ['هذا كتاب جديد.', 'Questo è un nuovo libro.'],
  ['الحقيبة ثقيلة.', 'La borsa è pesante.'],
  ['السيارة غالية.', 'La macchina è cara.'],
  ['البيت جميل.', 'La casa è bella.'],
  ['الهاتف خفيف.', 'Il telefono è leggero.']
], [
  ['La borsa è molto ___. Non posso portarla.', ['pesante', 'leggera', 'economica'], 'pesante', 'Pesante = ثقيلة.'],
  ['Opposite of nuovo:', ['vecchio', 'grande', 'piccolo'], 'vecchio', 'Vecchio = قديم.'],
  ['"economico" means:', ['رخيص', 'غالي', 'ثقيل'], 'رخيص', 'Economico = رخيص.'],
  ['Opposite of bello:', ['brutto', 'carino', 'buono'], 'brutto', 'Brutto = قبيح.']
]),

L(65, 'وصف الأماكن', [
  ['Affollato', 'مزدحم'], ['Tranquillo', 'هادئ'], ['Rumoroso', 'صاخب'], ['Pulito', 'نظيف'], ['Sporco', 'متسخ'],
  ['Pieno', 'مزدحم'], ['Pacifico', 'مسالم'], ['Moderno', 'حديث'], ['Bello', 'جميل'],
  ['Vecchio', 'قديم']
], [
  ['المدينة مزدحمة.', 'La città è affollata.'],
  ['الحديقة هادئة.', 'Il parco è tranquillo.'],
  ['الشارع نظيف.', 'La strada è pulita.'],
  ['السوق صاخب.', 'Il mercato è rumoroso.'],
  ['المنزل حديث.', 'La casa è moderna.']
], [
  ['A place with many people:', ['affollato', 'tranquillo', 'pulito'], 'affollato', 'Affollato = مزدحم.'],
  ['Opposite of rumoroso:', ['tranquillo', 'affollato', 'pulito'], 'tranquillo', 'Tranquillo = هادئ.'],
  ['"sporco" means:', ['متسخ', 'نظيف', 'حديث'], 'متسخ', 'Sporco = متسخ.'],
  ['Opposite of moderno:', ['vecchio', 'nuovo', 'pulito'], 'vecchio', 'Vecchio = قديم.']
]),

L(66, 'أدوات الربط', [
  ['E', 'و'], ['Ma', 'لكن'], ['O', 'أو'], ['Perché', 'لأن'], ['Quindi', 'لذلك'],
  ['Anche', 'أيضاً'], ['Tuttavia', 'لكن'], ['Benché', 'رغم أن'], ['Se', 'إذا'],
  ['Allora', 'إذن']
], [
  ['أحب الشاي والقهوة.', 'Mi piace il tè e il caffè.'],
  ['هو ذكي لكنه خجول.', 'È intelligente ma timido.'],
  ['أنا متعب لأنني عملت.', 'Sono stanco perché ho lavorato.'],
  ['أذهب أو أبقى.', 'Vado o resto.'],
  ['إذا أمطرت، سنبقى.', 'Se piove, restiamo.']
], [
  ['Sono stanco ___ ho lavorato.', ['perché', 'ma', 'o'], 'perché', 'Perché = لأن.'],
  ['È intelligente ___ timido.', ['ma', 'e', 'o'], 'ma', 'Ma = لكن.'],
  ['"quindi" means:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'Quindi = لذلك.'],
  ['"benché" means:', ['رغم أن', 'بسبب', 'أيضاً'], 'رغم أن', 'Benché = رغم أن.']
]),

L(67, 'الطلبات المهذبة', [
  ['Potrebbe', 'هل يمكنك'], ['Vorrebbe', 'هل تود'], ['Può', 'هل تستطيع'],
  ['Per favore', 'من فضلك'], ['Posso', 'هل يمكنني'], ['Mi scusi', 'عذراً'],
  ['Mi dispiace', 'آسف'], ['Perdono', 'عذراً'], ['Gentilmente', 'بلطف'], ['Grazie', 'شكراً']
], [
  ['هل يمكنك مساعدتي؟', 'Potrebbe aiutarmi?'],
  ['هل تمانع فتح النافذة؟', 'Potrebbe aprire la finestra?'],
  ['هل يمكنني الدخول؟', 'Posso entrare?'],
  ['من فضلك، أعطني الماء.', 'Per favore, mi dia dell\'acqua.'],
  ["عذراً، أين الحمام؟", "Mi scusi, dov'è il bagno?"]
], [
  ['___ entrare?', ['Posso', 'Può', 'Puoi'], 'Posso', 'Posso…؟ = هل يمكنني.'],
  ['___ aiutarmi, per favore?', ['Potrebbe', 'È', 'Ha'], 'Potrebbe', 'Potrebbe…؟ طلب مهذب.'],
  ['A polite way to say "I\'m sorry":', ['Mi scusi', 'Ehi', 'No'], 'Mi scusi', 'Mi scusi أسلوب مهذب.'],
  ['"per favore" means:', ['من فضلك', 'شكراً', 'عذراً'], 'من فضلك', 'Per favore = من فضلك.']
]),

L(68, 'الدعوات والعروض', [
  ['Vorrebbe', 'هل تود'], ['Andiamo', 'دعنا'], ['Che ne dici di', 'ما رأيك في'], ['Invitare', 'يدعو'],
  ['Festa', 'حفلة'], ['Libero', 'متفرغ'], ['Unirsi', 'ينضم'], ['Insieme', 'معاً'], ['Offerta', 'عرض'],
  ['Accettare', 'يقبل']
], [
  ['هل تود الحضور؟', 'Vorrebbe venire?'],
  ['دعنا نذهب.', 'Andiamo.'],
  ['ما رأيك في فيلم؟', 'Che ne dici di un film?'],
  ['انضم إلينا.', 'Unisciti a noi.'],
  ['أنا متفرغ غداً.', 'Sono libero domani.']
], [
  ['___ al parco.', ['Andiamo', 'Va', 'Vai'], 'Andiamo', 'Andiamo = دعنا.'],
  ['Vorrebbe ___?', ['venire', 'vieni', 'venga'], 'venire', 'Vorrebbe + مصدر.'],
  ['"unirsi" means:', ['ينضم', 'يدعو', 'يقبل'], 'ينضم', 'Unirsi = ينضم.'],
  ['"libero" means:', ['متفرغ', 'مشغول', 'سعيد'], 'متفرغ', 'Libero = متفرغ.']
]),

L(69, 'الاعتذار', [
  ['Mi dispiace', 'آسف'], ['Scusarsi', 'يعتذر'], ['Perdonami', 'سامحني'], ['Colpa mia', 'خطئي'],
  ['Nessun problema', 'لا مشكلة'], ['Va bene', 'لا بأس'], ['Non ti preoccupare', 'لا تقلق'],
  ['Mi scusi', 'عذراً'], ['In ritardo', 'متأخر'], ['Errore', 'خطأ']
], [
  ['أنا آسف.', 'Mi dispiace.'],
  ['أعتذر عن التأخير.', 'Mi scuso per il ritardo.'],
  ['لا مشكلة.', 'Nessun problema.'],
  ['لا تقلق.', 'Non ti preoccupare.'],
  ['هذا خطئي.', 'È colpa mia.']
], [
  ['___ per il ritardo.', ['Mi scuso', 'Mi dispiace', 'Perdono'], 'Mi scuso', 'Scusarsi = يعتذر.'],
  ['"nessun problema" means:', ['لا مشكلة', 'شكراً', 'آسف'], 'لا مشكلة', 'Nessun problema = لا مشكلة.'],
  ['A response to an apology:', ['Va bene', 'Grazie', 'Ciao'], 'Va bene', 'Va bene = لا بأس.'],
  ['"perdonami" means:', ['سامحني', 'شكراً', 'من فضلك'], 'سامحني', 'Perdonami = سامحني.']
]),

L(70, 'شراء الملابس', [
  ['Taglia', 'مقاس'], ['Piccolo', 'صغير'], ['Medio', 'متوسط'], ['Grande', 'كبير'],
  ['Provare', 'يقيس'], ['Camerino', 'غرفة القياس'], ['Andare bene', 'يناسب'], ['Stile', 'نمط'],
  ['Moda', 'موضة'], ['Vestirsi', 'يلبس']
], [
  ['ما مقاسك؟', 'Qual è la tua taglia?'],
  ['هل يمكنني تجربته؟', 'Posso provarlo?'],
  ['هذا كبير جداً.', 'È troppo grande.'],
  ['إنه يناسبني.', 'Mi sta bene.'],
  ["أين غرفة القياس؟", "Dov'è il camerino?"]
], [
  ['Posso ___?', ['provarlo', 'provo', 'provato'], 'provarlo', 'Provare = يقيس.'],
  ['Qual è la tua ___?', ['taglia', 'moda', 'stile'], 'taglia', 'Taglia = مقاس.'],
  ['"mi sta bene" means:', ['يناسبني', 'كبير', 'صغير'], 'يناسبني', 'Mi sta bene = يناسبني.'],
  ['A room to try clothes:', ['camerino', 'camera da letto', 'cucina'], 'camerino', 'Camerino = غرفة القياس.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_IT_A1.push(

L(71, 'المال والدفع', [
  ['Pagare', 'يدفع'], ['Contanti', 'نقد'], ['Carta di credito', 'بطاقة ائتمان'], ['Resto', 'الباقي'],
  ['Ricevuta', 'إيصال'], ['Costo', 'تكلفة'], ['Prezzo', 'سعر'], ['Sconto', 'خصم'],
  ['Gratis', 'مجاني'], ['Totale', 'الإجمالي']
], [
  ['كم السعر؟', 'Qual è il prezzo?'],
  ['هل يمكنني الدفع بالبطاقة؟', 'Posso pagare con carta?'],
  ['أعطني الإيصال.', 'Mi dia la ricevuta.'],
  ["هل هناك خصم؟", "C'è uno sconto?"],
  ['الإجمالي عشرة دولارات.', 'Il totale è dieci dollari.']
], [
  ['Posso ___ con carta?', ['pagare', 'pago', 'pagato'], 'pagare', 'بعد posso نستخدم المصدر.'],
  ['"ricevuta" means:', ['إيصال', 'سعر', 'خصم'], 'إيصال', 'Ricevuta = إيصال.'],
  ['"sconto" means:', ['خصم', 'دفع', 'سعر'], 'خصم', 'Sconto = خصم.'],
  ['"resto" here means:', ['الباقي', 'تغيير', 'تبديل'], 'الباقي', 'Resto = الباقي من النقود.']
]),

L(72, 'الطبخ والطعام', [
  ['Cucinare', 'يطبخ'], ['Bollire', 'يغلي'], ['Friggere', 'يقلي'], ['Infornare', 'يخبز'],
  ['Tagliare', 'يقطع'], ['Mescolare', 'يخلط'], ['Aggiungere', 'يضيف'], ['Ricetta', 'وصفة'],
  ['Ingrediente', 'مكون'], ['Assaggiare', 'يتذوق']
], [
  ['أطبخ العشاء.', 'Cucino la cena.'],
  ['أضف الملح.', 'Aggiungi il sale.'],
  ['اخلط المكونات.', 'Mescola gli ingredienti.'],
  ['هذا لذيذ.', 'Questo è delizioso.'],
  ['ما هي وصفة الكعكة؟', 'Qual è la ricetta della torta?']
], [
  ['___ sale alla zuppa.', ['Aggiungi', 'Taglia', 'Mescola'], 'Aggiungi', 'Aggiungere = يضيف.'],
  ['"bollire" means:', ['يغلي', 'يقلي', 'يخبز'], 'يغلي', 'Bollire = يغلي.'],
  ['"ingrediente" means:', ['مكون', 'وصفة', 'طبق'], 'مكون', 'Ingrediente = مكون.'],
  ['To cook in an oven:', ['infornare', 'bollire', 'friggere'], 'infornare', 'Infornare = يخبز.']
]),

L(73, 'العادات الصحية', [
  ['Fare sport', 'يمارس الرياضة'], ['Dormire', 'ينام'], ['Mangiare sano', 'يأكل صحياً'],
  ['Bere acqua', 'يشرب الماء'], ['Camminare', 'يمشي'], ['Riposare', 'يرتاح'],
  ['Fumare', 'يدخن'], ['Verdure', 'خضروات'], ['Frutta', 'فواكه'], ['Zucchero', 'سكر']
], [
  ['أنام ثماني ساعات.', 'Dormo otto ore.'],
  ['آكل الفواكه.', 'Mangio frutta.'],
  ['أتمشى يومياً.', 'Cammino ogni giorno.'],
  ['لا أدخن.', 'Non fumo.'],
  ['أشرب الماء كثيراً.', 'Bevo molta acqua.']
], [
  ['Io ___ ogni giorno per restare in forma.', ['faccio sport', 'fumo', 'dormo'], 'faccio sport', 'Fare sport = يمارس الرياضة.'],
  ['Fumare è cattivo. Quindi non ___!', ['fumare', 'camminare', 'riposare'], 'fumare', 'لا تدخن = non fumare.'],
  ['"verdure" means:', ['خضروات', 'فواكه', 'لحوم'], 'خضروات', 'Verdure = خضروات.'],
  ['To stay healthy you should:', ['dormire bene', 'fumare', 'mangiare zucchero'], 'dormire bene', 'النوم الجيد صحي.']
]),

L(74, 'المواد الدراسية', [
  ['Matematica', 'الرياضيات'], ['Scienze', 'العلوم'], ['Inglese', 'الإنجليزية'], ['Arabo', 'العربية'],
  ['Storia', 'التاريخ'], ['Geografia', 'الجغرافيا'], ['Arte', 'الفن'], ['Musica', 'الموسيقى'],
  ['Educazione fisica', 'التربية البدنية'], ['Informatica', 'الحاسوب']
], [
  ['أحب الرياضيات.', 'Mi piace la matematica.'],
  ['الإنجليزية مفيدة.', "L'inglese è utile."],
  ['التاريخ ممتع.', 'La storia è interessante.'],
  ['ندرس الفن.', 'Studiamo arte.'],
  ['ما هي مادتك المفضلة؟', 'Qual è la tua materia preferita?']
], [
  ['We study numbers in ___.', ['matematica', 'arte', 'musica'], 'matematica', 'Matematica = الرياضيات.'],
  ['"storia" means:', ['التاريخ', 'الجغرافيا', 'الفن'], 'التاريخ', 'Storia = التاريخ.'],
  ['We sing in ___ class.', ['musica', 'matematica', 'scienze'], 'musica', 'Musica = الموسيقى.'],
  ['"materia" means:', ['مادة دراسية', 'مدرسة', 'كتاب'], 'مادة دراسية', 'Materia = مادة دراسية.']
]),

L(75, 'العمل وجدول اليوم', [
  ['Riunione', 'اجتماع'], ['Capo', 'مدير'], ['Collega', 'زميل'], ['Ufficio', 'مكتب'],
  ['Scadenza', 'موعد نهائي'], ['Progetto', 'مشروع'], ['Pausa pranzo', 'استراحة الغداء'],
  ['Orario', 'جدول'], ['Compito', 'مهمة'], ['Rapporto', 'تقرير']
], [
  ['لدي اجتماع.', 'Ho una riunione.'],
  ['المدير في المكتب.', 'Il capo è in ufficio.'],
  ['موعدي في الثالثة.', 'Il mio appuntamento è alle tre.'],
  ["استراحة الغداء الساعة الواحدة.", "La pausa pranzo è all'una."],
  ['أحتاج لكتابة تقرير.', 'Ho bisogno di scrivere un rapporto.']
], [
  ['La mia ___ è alle 10.', ['riunione', 'pausa', 'scadenza'], 'riunione', 'Riunione = اجتماع.'],
  ['A person you work with:', ['collega', 'capo', 'insegnante'], 'collega', 'Collega = زميل.'],
  ['"scadenza" means:', ['موعد نهائي', 'استراحة', 'مهمة'], 'موعد نهائي', 'Scadenza = موعد نهائي.'],
  ['"orario" means:', ['جدول', 'مكتب', 'تقرير'], 'جدول', 'Orario = جدول.']
]),

L(76, 'السفر والعطلات', [
  ['Vacanze', 'عطلة'], ['Viaggio', 'رحلة'], ['Giro', 'جولة'], ['Guida', 'مرشد'],
  ['Visita', 'مشاهدة المعالم'], ['Spiaggia', 'شاطئ'], ['Montagna', 'جبال'],
  ['Souvenir', 'تذكار'], ['Macchina fotografica', 'كاميرا'], ['Biglietto', 'تذكرة']
], [
  ['أنا في عطلة.', 'Sono in vacanza.'],
  ['السفر ممتع.', 'Viaggiare è divertente.'],
  ['نذهب إلى الشاطئ.', 'Andiamo in spiaggia.'],
  ['هذه صورة تذكارية.', 'Questa è una foto ricordo.'],
  ["أين المرشد السياحي؟", "Dov'è la guida turistica?"]
], [
  ['We swim at the ___.', ['spiaggia', 'montagna', 'ufficio'], 'spiaggia', 'Spiaggia = شاطئ.'],
  ['"souvenir" means:', ['تذكار', 'شاطئ', 'رحلة'], 'تذكار', 'Souvenir = تذكار.'],
  ['A person who shows tourists around:', ['guida', 'capo', 'giocatore'], 'guida', 'Guida = مرشد.'],
  ['"visita" means:', ['مشاهدة المعالم', 'النوم', 'الطبخ'], 'مشاهدة المعالم', 'Visita = مشاهدة المعالم.']
]),

L(77, 'الطقس والنشرة الجوية', [
  ['Previsioni', 'توقعات الجو'], ['Grado', 'درجة'], ['Temperatura', 'درجة الحرارة'], ['Pioggia', 'مطر'],
  ['Neve', 'ثلج'], ['Sole', 'شمس'], ['Vento', 'رياح'], ['Tempesta', 'عاصفة'],
  ['Nuvoloso', 'غائم'], ['Caldo', 'حار']
], [
  ['الجو حار اليوم.', 'Fa caldo oggi.'],
  ['ستمطر غداً.', 'Pioverà domani.'],
  ['درجة الحرارة ثلاثون.', 'La temperatura è di trenta gradi.'],
  ['هناك عاصفة قادمة.', 'Sta arrivando una tempesta.'],
  ['الجو بارد في الشتاء.', 'Fa freddo in inverno.']
], [
  ['Le ___ annunciano pioggia.', ['previsioni', 'gradi', 'soli'], 'previsioni', 'Previsioni = توقعات.'],
  ['"temperatura" means:', ['درجة الحرارة', 'مطر', 'رياح'], 'درجة الحرارة', 'Temperatura = درجة الحرارة.'],
  ['Water falls from the sky as ___.', ['pioggia', 'vento', 'sole'], 'pioggia', 'Pioggia = مطر.'],
  ['"tempesta" means:', ['عاصفة', 'شمس', 'ثلج'], 'عاصفة', 'Tempesta = عاصفة.']
]),

L(78, 'الاحتفالات والأعياد', [
  ['Compleanno', 'عيد ميلاد'], ['Matrimonio', 'حفل زفاف'], ['Festa', 'حفلة'], ['Torta', 'كعكة'],
  ['Regalo', 'هدية'], ['Celebrare', 'يحتفل'], ['Ospiti', 'ضيوف'], ['Invito', 'دعوة'],
  ['Candela', 'شمعة'], ['Felice', 'سعيد']
], [
  ['عيد ميلادي اليوم.', 'Il mio compleanno è oggi.'],
  ['حفلة رائعة.', 'È una bella festa.'],
  ['هذه هدية.', 'Questo è un regalo.'],
  ['نحتفل معاً.', 'Celebriamo insieme.'],
  ["شكراً على الدعوة.", "Grazie per l'invito."]
], [
  ['We celebrate a birthday with a ___.', ['torta', 'libro', 'macchina'], 'torta', 'Torta = كعكة.'],
  ['"regalo" means:', ['هدية', 'دعوة', 'كعكة'], 'هدية', 'Regalo = هدية.'],
  ['"matrimonio" means:', ['زفاف', 'عيد ميلاد', 'حفلة'], 'زفاف', 'Matrimonio = زفاف.'],
  ['People who come to a party:', ['ospiti', 'capi', 'giocatori'], 'ospiti', 'Ospiti = ضيوف.']
]),

L(79, 'العائلة الممتدة والعلاقات', [
  ['Nonno', 'جد'], ['Nonna', 'جدة'], ['Zio', 'عم / خال'], ['Zia', 'عمة / خالة'],
  ['Cugino', 'ابن عم / خال'], ['Nipote', 'ابن أخ / أخت'], ['Marito', 'زوج'], ['Moglie', 'زوجة'],
  ['Sposato', 'متزوج'], ['Celibe', 'أعزب']
], [
  ['جدي كبير السن.', 'Mio nonno è vecchio.'],
  ['عمي في السوق.', 'Mio zio è al mercato.'],
  ['ابن عمي طالب.', 'Mio cugino è studente.'],
  ['هي متزوجة.', 'Lei è sposata.'],
  ['زوجها طبيب.', 'Suo marito è medico.']
], [
  ['My father\'s brother is my ___.', ['zio', 'cugino', 'nipote'], 'zio', 'Zio = عم.'],
  ['My mother\'s sister is my ___.', ['zia', 'zio', 'nipote'], 'zia', 'Zia = خالة.'],
  ['A man who is married is a ___.', ['marito', 'moglie', 'cugino'], 'marito', 'Marito = زوج.'],
  ['"cugino" means:', ['ابن عم/خال', 'جد', 'زوج'], 'ابن عم/خال', 'Cugino = ابن عم.']
]),

L(80, 'المعلومات الشخصية', [
  ['Nome', 'اسم'], ['Età', 'عمر'], ['Indirizzo', 'عنوان'], ['Numero di telefono', 'رقم الهاتف'],
  ['Email', 'بريد إلكتروني'], ['Nazionalità', 'جنسية'], ['Sposato', 'متزوج'], ['Celibe', 'أعزب'],
  ['Professione', 'مهنة'], ['Città', 'مدينة']
], [
  ['ما اسمك؟', 'Come ti chiami?'],
  ['عمري 25 سنة.', 'Ho 25 anni.'],
  ['أنا من السودان.', 'Sono del Sudan.'],
  ['رقم هاتفي هو 123456.', 'Il mio numero di telefono è 123456.'],
  ['أنا طالب.', 'Sono studente.']
], [
  ['Qual è il tuo ___?', ['nome', 'indirizzo', 'età'], 'nome', 'Nome = اسم.'],
  ['Ho ___ 20.', ['20 anni', '20', '20 anno'], '20 anni', 'العمر: anni.'],
  ['"professione" means:', ['مهنة', 'عمر', 'مدينة'], 'مهنة', 'Professione = مهنة.'],
  ['A person who is not married is ___.', ['celibe', 'sposato', 'vecchio'], 'celibe', 'Celibe = أعزب.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_IT_A1.push(

L(81, 'الإجابات القصيرة', [
  ['Sì', 'نعم'], ['No', 'لا'], ['Io', 'أنا'], ['Tu', 'أنت'],
  ['Lui', 'هو'], ['Lei', 'هي'], ['Loro', 'هم'], ['Anche', 'أيضاً'],
  ['Neanche', 'ولا أنا'], ['Certo', 'بالتأكيد']
], [
  ['هل تحب القهوة؟ نعم.', 'Ti piace il caffè? Sì.'],
  ['هل هي معلمة؟ لا.', 'È insegnante? No.'],
  ['هل تستطيع السباحة؟ نعم.', 'Sai nuotare? Sì.'],
  ['هل لديك سيارة؟ لا.', 'Hai una macchina? No.']
], [
  ['Ti piace il tè? ___, mi piace.', ['Sì', 'No', 'Mai'], 'Sì', 'إجابة إيجابية.'],
  ['È dottore? No, non ___ .', ['è', 'ha', 'fa'], 'è', 'النفي: non è.'],
  ['Sai nuotare? Sì, ___ .', ['so', 'faccio', 'sono'], 'so', 'Sì, so.'],
  ['Short answers start with:', ['Sì / No', 'Che / Chi', 'Dove / Quando'], 'Sì / No', 'تبدأ بـ Sì/No.']
]),

L(82, 'مراجعة أدوات الاستفهام', [
  ['Cosa', 'ماذا'], ['Dove', 'أين'], ['Chi', 'من'], ['Quando', 'متى'], ['Perché', 'لماذا'],
  ['Come', 'كيف'], ['Quale', 'أي'], ['Di chi', 'لمن'], ['Quanto', 'كم (سعر)'],
  ['Quanti', 'كم (عدد)']
], [
  ['ما هذا؟', "Cos'è questo?"],
  ['أين تعيش؟', 'Dove abiti?'],
  ['من هو؟', 'Chi è lui?'],
  ['كم عمرك؟', 'Quanti anni hai?'],
  ['لماذا أنت حزين؟', 'Perché sei triste?']
], [
  ['___ è questo? È un libro.', ["Cos'", 'Dove', 'Chi'], "Cos'", "Cos'è = ماذا."],
  ['___ abiti? Al Cairo.', ['Dove', 'Quando', 'Perché'], 'Dove', 'Dove = أين.'],
  ['___ piangi? Perché sono triste.', ['Perché', 'Dove', 'Come'], 'Perché', 'Perché = لماذا.'],
  ['___ costa questa borsa?', ['Quanto', 'Quale', 'Dove'], 'Quanto', 'Quanto للسعر.']
]),

L(83, 'أسئلة نعم/لا', [
  ['Sei', 'هل أنت'], ['È', 'هل هو/هي'], ['Siamo', 'هل نحن'],
  ['Siete', 'هل أنتم'], ['Sono', 'هل هم'], ['Hai', 'هل لديك'],
  ['Ha', 'هل لديه'], ['Puoi', 'هل تستطيع'], ['Vuoi', 'هل تريد'], ['Vai', 'هل تذهب']
], [
  ['هل تعرف أحمد؟', 'Conosci Ahmed?'],
  ['هل هي هنا؟', 'È lei qui?'],
  ['هل تستطيع الطهي؟', 'Sai cucinare?'],
  ['هل لديك وقت؟', 'Hai tempo?'],
  ['هل ستأتي غداً?', 'Verrai domani?']
], [
  ['___ tu il tè?', ['Ami', 'Ama', 'Amo'], 'Ami', 'مع tu نستخدم Ami.'],
  ['___ lei il caffè?', ['Ama', 'Ami', 'Amo'], 'Ama', 'مع lei نستخدم Ama.'],
  ['Yes/No questions begin with:', ['فعل', 'اسم', 'ظرف'], 'فعل', 'تبدأ بالفعل.'],
  ['___ nuotare?', ['Sai', 'Sei', 'Hai'], 'Sai', 'Sai nuotare? سؤال قدرة.']
]),

L(84, 'حروف جر الزمن', [
  ['In', 'في (شهر/فصل)'], ['Il', 'في (يوم)'], ['A', 'في (ساعة)'],
  ['Prima di', 'قبل'], ['Dopo', 'بعد'], ['Durante', 'خلال'], ['Fino a', 'حتى'],
  ['Da', 'منذ'], ['Per', 'لمدة'], ['Di', 'من']
], [
  ['في الصباح.', 'Di mattina.'],
  ['يوم الجمعة.', 'Il venerdì.'],
  ['الساعة الثالثة.', 'Alle tre.'],
  ['قبل الغداء.', 'Prima di pranzo.'],
  ['بعد المدرسة.', 'Dopo la scuola.']
], [
  ['Ci vediamo ___ venerdì.', ['il', 'in', 'a'], 'il', 'Il مع أيام الأسبوع.'],
  ['Ci vediamo ___ le 5.', ['a', 'il', 'in'], 'a', 'A مع الساعة.'],
  ['Fa caldo ___ estate.', ['in', 'il', 'a'], 'in', 'In مع الفصول.'],
  ['___ la riunione, abbiamo pranzato.', ['Dopo', 'A', 'In'], 'Dopo', 'Dopo = بعد.']
]),

L(85, 'مراجعة حروف جر المكان', [
  ['In', 'في'], ['Su', 'على'], ['A', 'عند'], ['Sotto', 'تحت'],
  ['Sopra', 'فوق'], ['Dietro', 'خلف'], ['Davanti', 'أمام'], ['Tra', 'بين'],
  ['Fra', 'بين'], ['Vicino a', 'قريب من']
], [
  ['الكتاب على الطاولة.', 'Il libro è sul tavolo.'],
  ['القطة تحت الكرسي.', 'Il gatto è sotto la sedia.'],
  ['أنا في المنزل.', 'Sono a casa.'],
  ["البنك بين المدرسة والمستشفى.", "La banca è tra la scuola e l'ospedale."],
  ['السيارة أمام المنزل.', 'La macchina è davanti alla casa.']
], [
  ['La penna è ___ scrivania.', ['sulla', 'nella', 'sotto la'], 'sulla', 'Sulla = على.'],
  ['Sono ___ casa.', ['a', 'in', 'su'], 'a', 'A casa تعبير ثابت.'],
  ['Lei è ___ porta.', ['dietro la', 'in', 'a'], 'dietro la', 'Dietro la = خلف.'],
  ['Tra is used with:', ['شيئين', 'ثلاثة', 'واحد'], 'شيئين', 'Tra بين شيئين.']
]),

L(86, 'ظروف الكيفية', [
  ['Rapidamente', 'بسرعة'], ['Lentamente', 'ببطء'], ['Attentamente', 'بحذر'], ['Forte', 'بقوة'],
  ['Silenziosamente', 'بهدوء'], ['Bene', 'بشكل جيد'], ['Male', 'بشكل سيئ'], ['Facilmente', 'بسهولة'],
  ['Duramente', 'بجد'], ['Velocemente', 'سريعاً']
], [
  ['هو يعمل بسرعة.', 'Lui lavora rapidamente.'],
  ['هي تدرس بجد.', 'Lei studia duramente.'],
  ['اقرأ ببطء.', 'Leggi lentamente.'],
  ['تحدث بهدوء.', 'Parla piano.'],
  ['هو يتحدث الإيطالية بشكل جيد.', 'Parla bene italiano.']
], [
  ['Lui corre ___.', ['rapidamente', 'rapido', 'rapidità'], 'rapidamente', 'Rapidamente = بسرعة.'],
  ['Lei canta ___.', ['bene', 'buono', 'migliore'], 'bene', 'Bene = ظرف buono.'],
  ['"bene" is the adverb of:', ['buono', 'bene', 'migliore'], 'buono', 'Bene ظرف buono.'],
  ['"lentamente" means:', ['ببطء', 'بسرعة', 'بهدوء'], 'ببطء', 'Lentamente = ببطء.']
]),

L(87, 'الفرق بين mi piace و vorrei', [
  ['Mi piace', 'أحب (عام)'], ['Voglio', 'أريد'], ['Vorrei', 'أود (محدد)'], ['Adoro', 'أعشق'],
  ['Preferisco', 'أفضل'], ['Odio', 'أكره'], ['Tè', 'شاي'],
  ['Caffè', 'قهوة'], ['Succo', 'عصير'], ['Acqua', 'ماء']
], [
  ['أحب القهوة.', 'Mi piace il caffè.'],
  ['أود قهوة.', 'Vorrei un caffè.'],
  ['هل تود الجلوس؟', 'Vorrebbe sedersi?'],
  ['أفضل الشاي.', 'Preferisco il tè.'],
  ["أريد بعض الماء.", "Voglio dell'acqua."]
], [
  ["___ dell'acqua adesso.", ['Vorrei', 'Mi piace', 'Adoro'], 'Vorrei', 'Vorrei = أود (محدد).'],
  ['___ molto il tè.', ['Mi piace', 'Vorrei', 'Sono'], 'Mi piace', 'Mi piace = يحب عام.'],
  ['"vorrei" is more:', ['مهذب', 'وقح', 'غاضب'], 'مهذب', 'Vorrei أكثر تهذيباً.'],
  ['After "vorrei" we use:', ['اسم أو مصدر', 'مضارع', 'ماضٍ'], 'اسم أو مصدر', 'vorrei + اسم/مصدر.']
]),

L(88, 'too / very / really', [
  ['Troppo', 'أكثر من اللازم'], ['Molto', 'جداً'], ['Davvero', 'حقاً'], ['Così', 'جداً'],
  ['Abbastanza', 'كفاية'], ['Tanto', 'كثير'], ['Un po\'', 'قليلاً'],
  ['Estremamente', 'للغاية'], ['Piuttosto', 'إلى حد ما'], ['Troppo poco', 'قليل جداً']
], [
  ['هذا كبير جداً.', 'È troppo grande.'],
  ['أنا متعب جداً.', 'Sono molto stanco.'],
  ['الفيلم ممتع حقاً.', 'Il film è davvero interessante.'],
  ['هذا صعب جداً.', 'È così difficile.'],
  ['هذا جيد بما يكفي.', 'È abbastanza buono.']
], [
  ['Il caffè è ___ caldo per bere.', ['troppo', 'molto', 'davvero'], 'troppo', 'Troppo + صفة = أكثر من اللازم.'],
  ['Sono ___ contento oggi.', ['molto', 'troppo', 'abbastanza'], 'molto', 'Molto = جداً (إيجابي).'],
  ['"davvero" means:', ['حقاً', 'أيضاً', 'فقط'], 'حقاً', 'Davvero = حقاً.'],
  ['Opposite of "troppo":', ['abbastanza', 'molto', 'tanto'], 'abbastanza', 'Abbastanza = كفاية.']
]),

L(89, 'مراجعة some / any / much / many', [
  ['Del', 'بعض'], ['Della', 'بعض'], ["Dell'", 'بعض'], ['Molto', 'كثير'],
  ['Molti', 'كثير (جمع)'], ['Poco', 'قليل'], ['Pochi', 'قليل (جمع)'],
  ['Tutto', 'كل'], ['Nessuno', 'لا شيء'], ['Abbastanza', 'كفاية']
], [
  ["عندي بعض الماء.", "Ho dell'acqua."],
  ['ليس لدي أطفال.', 'Non ho bambini.'],
  ['كم من الوقت؟', 'Quanto tempo?'],
  ['كثير من الناس.', 'Molta gente.'],
  ['قليل من المال.', 'Poco denaro.']
], [
  ['Ho ___ denaro.', ['del', 'molti', 'alcuni'], 'del', 'Del مع غير المعدود.'],
  ['Hai ___ fratelli?', ['dei', 'del', 'della'], 'dei', 'Dei في السؤال.'],
  ['"poco" is used with:', ['غير المعدود', 'المعدود', 'كلاهما'], 'غير المعدود', 'Poco مع غير المعدود.'],
  ['"molto" is used with:', ['الاثنين', 'المعدود فقط', 'غير المعدود فقط'], 'الاثنين', 'Molto مع الاثنين.']
]),

L(90, 'الأفعال الناقصة: dovere / potere / volere', [
  ['Dovere', 'يجب'], ['Non dovere', 'لا يجب'], ['Potere', 'يستطيع'], ['Proibito', 'ممنوع'],
  ['Permesso', 'مسموح'], ['Consigliare', 'ينصح'], ['Obbligatorio', 'إلزامي'], ['Facoltativo', 'اختياري'],
  ['Autorizzato', 'مسموح'], ['Bisogna', 'يجب (غير شخصي)']
], [
  ['يجب أن أذهب.', 'Devo andare.'],
  ['ممنوع التدخين هنا.', 'È proibito fumare qui.'],
  ['عليّ العمل اليوم.', 'Devo lavorare oggi.'],
  ['يجب أن ترتاح.', 'Dovresti riposare.'],
  ['يجب أن نذهب.', 'Bisogna andare.']
], [
  ['È ___ fumare qui.', ['proibito', 'permesso', 'obbligatorio'], 'proibito', 'Proibito = ممنوع.'],
  ['Io ___ partire.', ['devo', 'deve', 'dobbiamo'], 'devo', 'Dovere مع io = devo.'],
  ['"consigliare" is used for:', ['النصيحة', 'الأمر القوي', 'الطلب'], 'النصيحة', 'Consigliare = ينصح.'],
  ['"bisogna" means:', ['يجب', 'ممنوع', 'مسموح'], 'يجب', 'Bisogna = يجب.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_IT_A1.push(

L(91, 'مراجعة: الأزمنة الحاضرة', [
  ['Presente', 'المضارع البسيط'], ['Progressivo', 'المضارع المستمر'],
  ['Sempre', 'دائماً'], ['Adesso', 'الآن'], ['Ogni giorno', 'كل يوم'],
  ['In questo momento', 'في هذه اللحظة'], ['Spesso', 'غالباً'], ['Attualmente', 'حالياً'],
  ['Oggi', 'اليوم'], ['Stasera', 'الليلة']
], [
  ['أعمل كل يوم.', 'Lavoro ogni giorno.'],
  ['أنا أعمل الآن.', 'Sto lavorando adesso.'],
  ['دائماً أشرب القهوة.', 'Bevo sempre caffè.'],
  ['أدرس الإيطالية حالياً.', 'Studio italiano attualmente.'],
  ['هي تلعب التنس الآن.', 'Sta giocando a tennis adesso.']
], [
  ['Io ___ italiano ogni giorno.', ['studio', 'studiavo', 'studierò'], 'studio', 'عادة يومية = presente.'],
  ['Lei ___ la TV adesso.', ['sta guardando', 'guarda', 'guarderà'], 'sta guardando', 'الآن = presente progressivo.'],
  ['Presente semplice is used for:', ['العادات', 'الآن', 'الماضي'], 'العادات', 'للعادات والروتين.'],
  ['Presente progressivo is used for:', ['الآن', 'كل يوم', 'أمس'], 'الآن', 'للأحداث الحالية.']
]),

L(92, 'مراجعة: الماضي والمستقبل', [
  ['Passato prossimo', 'الماضي المركب'], ['Imperfetto', 'الماضي الناقص'], ['Ero', 'كنت'],
  ['Eravamo', 'كنا'], ['Andato', 'ذهب'], ['Vado', 'أذهب'], ['Andrò', 'سأذهب'],
  ['Ieri', 'أمس'], ['Domani', 'غداً'], ['La settimana scorsa', 'الأسبوع الماضي']
], [
  ['ذهبت أمس.', 'Sono andato ieri.'],
  ['سأذهب غداً.', 'Andrò domani.'],
  ['كنت طالباً.', 'Ero studente.'],
  ['سأدرس.', 'Studierò.'],
  ['الأسبوع الماضي زرت جدي.', 'La settimana scorsa ho visitato mio nonno.']
], [
  ['Io ___ al mercato ieri.', ['sono andato', 'vado', 'andrò'], 'sono andato', 'Ieri = passato prossimo.'],
  ['Io ___ domani.', ['andrò', 'sono', 'ho'], 'andrò', 'Domani = futuro semplice.'],
  ['Past of "sono":', ['ero', 'sono stato', 'sarò'], 'ero', 'الماضي من essere = ero.'],
  ['Future of "gioco":', ['giocherò', 'ho giocato', 'giocavo'], 'giocherò', 'المستقبل: giocherò.']
]),

L(93, 'مراجعة: تكوين الأسئلة', [
  ['Sì o no', 'هل'], ['Cosa', 'ماذا'], ['Chi', 'من'],
  ['Dove', 'أين'], ['Quando', 'متى'], ['Come', 'كيف'],
  ['Parole interrogative', 'أدوات الاستفهام'], ['Inversione', 'قلب الفعل'], ['Ausiliare', 'فعل مساعد'],
  ['Domanda diretta', 'سؤال مباشر']
], [
  ['هل تعرف أحمد؟', 'Conosci Ahmed?'],
  ['أين ذهبت؟', 'Dove sei andato?'],
  ['متى ستأتي؟', 'Quando verrai?'],
  ['لماذا تأخرت؟', 'Perché sei in ritardo?'],
  ['هل هي في المنزل؟', 'È a casa?']
], [
  ['___ ti piace il tè?', ['Ti', 'Tu', 'Te'], 'Ti', 'Ti piace = تحب.'],
  ['___ lei è andata ieri?', ['Dove', 'Quando', 'Chi'], 'Dove', 'Dove = أين.'],
  ['Wh-questions start with:', ['أداة استفهام', 'فعل', 'اسم'], 'أداة استفهام', 'تبدأ بأداة استفهام.'],
  ['Yes/No questions start with:', ['فعل', 'اسم', 'ظرف'], 'فعل', 'تبدأ بالفعل.']
]),

L(94, 'الأرقام والكميات', [
  ['Uno', 'واحد'], ['Dieci', 'عشرة'], ['Venti', 'عشرون'], ['Cento', 'مئة'], ['Mille', 'ألف'],
  ['Metà', 'نصف'], ['Quarto', 'ربع'], ['Doppio', 'ضعف'], ['Paio', 'زوج'],
  ['Dozzina', 'دستة']
], [
  ['مئة قلم.', 'Cento penne.'],
  ['ألف شخص.', 'Mille persone.'],
  ['نصف الكعكة.', 'La metà della torta.'],
  ['كيلو تفاح.', 'Un chilo di mele.'],
  ['اشتريت دستة بيض.', 'Ho comprato una dozzina di uova.']
], [
  ['100 =', ['cento', 'mille', 'dieci'], 'cento', '100 = cento.'],
  ['1,000 =', ['mille', 'cento', 'un milione'], 'mille', '1,000 = mille.'],
  ['Half of 10 =', ['5', '2', '20'], '5', 'نصف العشرة خمسة.'],
  ['Una dozzina =', ['12', '10', '20'], '12', 'الدستة 12.']
]),

L(95, 'ظروف الزمن والتعبيرات الزمنية', [
  ['Oggi', 'اليوم'], ['Ieri', 'أمس'], ['Domani', 'غداً'], ['Adesso', 'الآن'],
  ['Poi', 'ثم'], ['Presto', 'قريباً'], ['Già', 'بالفعل'], ['Ancora', 'لا يزال'],
  ['Non ancora', 'ليس بعد'], ['Mai', 'أبداً']
], [
  ['اليوم هو الاثنين.', 'Oggi è lunedì.'],
  ['أمس ذهبت إلى السوق.', 'Ieri sono andato al mercato.'],
  ['غداً سأدرس.', 'Domani studierò.'],
  ['أنا مشغول الآن.', 'Sono occupato adesso.'],
  ['هل انتهيت بعد؟', 'Hai già finito?']
], [
  ['L\'ho visto ___.', ['ieri', 'domani', 'adesso'], 'ieri', 'Ieri = أمس.'],
  ['Andrò ___.', ['domani', 'ieri', 'la settimana scorsa'], 'domani', 'Domani = غداً.'],
  ['"presto" means:', ['قريباً', 'أمس', 'الآن'], 'قريباً', 'Presto = قريباً.'],
  ['"già" means:', ['بالفعل', 'بعد', 'أبداً'], 'بالفعل', 'Già = بالفعل.']
]),

L(96, 'الروتين اليومي الموسع', [
  ['Svegliarsi', 'يستيقظ'], ['Lavarsi i denti', 'يفرش أسنانه'], ['Doccia', 'يستحم'],
  ['Vestirsi', 'يرتدي'], ['Colazione', 'إفطار'], ['Pranzo', 'غداء'],
  ['Cena', 'عشاء'], ['Rilassarsi', 'يسترخي'], ['Dormire', 'ينام'], ['Addormentarsi', 'ينام']
], [
  ['أستيقظ في السابعة.', 'Mi sveglio alle sette.'],
  ['أستحم.', 'Faccio la doccia.'],
  ['أرتدي ملابسي.', 'Mi vesto.'],
  ['أتناول الإفطار.', 'Faccio colazione.'],
  ['أذهب إلى العمل في الثامنة.', 'Vado al lavoro alle otto.']
], [
  ['First, I ___ up at 7.', ['mi sveglio', 'mi vesto', 'mi addormento'], 'mi sveglio', 'Svegliarsi = يستيقظ.'],
  ['Then I eat ___.', ['la colazione', 'la cena', 'il pranzo'], 'la colazione', 'Colazione = إفطار.'],
  ['"rilassarsi" means:', ['يسترخي', 'يعمل', 'ينام'], 'يسترخي', 'Rilassarsi = يسترخي.'],
  ['At night I ___.', ['dormo', 'mi sveglio', 'mi lavo i denti'], 'dormo', 'Dormire = ينام.']
]),

L(97, 'أنشطة نهاية الأسبوع', [
  ['Rilassarsi', 'يسترخي'], ['Visitare', 'يزور'], ['Invitare', 'يدعو'], ['Uscire', 'يخرج'],
  ['Cucinare', 'يطبخ'], ['Guardare', 'يشاهد'], ['Giocare', 'يلعب'], ['Leggere', 'يقرأ'],
  ['Riposare', 'يرتاح'], ['Godersi', 'يستمتع']
], [
  ['في عطلة نهاية الأسبوع أرتاح.', 'Nel fine settimana mi rilasso.'],
  ['أزور عائلتي.', 'Visito la mia famiglia.'],
  ['نشاهد فيلماً.', 'Guardiamo un film.'],
  ['نطبخ معاً.', 'Cuciniamo insieme.'],
  ['أستمتع بالوقت مع أصدقائي.', 'Mi godo il tempo con i miei amici.']
], [
  ['Io ___ la mia famiglia nel fine settimana.', ['visito', 'visiti', 'visitare'], 'visito', 'مع io نستخدم visito.'],
  ['Noi ___ la TV insieme.', ['guardiamo', 'guardate', 'guardano'], 'guardiamo', 'مع noi نستخدم guardiamo.'],
  ['"rilassarsi" means:', ['يسترخي', 'يعمل', 'يذهب'], 'يسترخي', 'Rilassarsi = يسترخي.'],
  ['"uscire" means:', ['يخرج', 'يدخل', 'ينام'], 'يخرج', 'Uscire = يخرج.']
]),

L(98, 'عمل الخطط والترتيبات', [
  ['Piano', 'خطة'], ['Organizzare', 'يرتب'], ['Incontrarsi', 'يلتقي'], ['Andiamo', 'دعنا'],
  ['Vorrebbe', 'هل تود'], ['Invitare', 'يدعو'], ['Confermare', 'يؤكد'], ['Annullare', 'يلغي'],
  ['Rinviare', 'يؤجل'], ['Fissare', 'يحدد']
], [
  ['دعنا نلتقي غداً.', 'Incontriamoci domani.'],
  ['هل تود الذهاب؟', 'Vorrebbe venire?'],
  ['سنلتقي الساعة 5.', 'Ci incontriamo alle 5.'],
  ['ألغيت الموعد.', "Ho annullato l'appuntamento."],
  ['تم تأجيل الاجتماع.', 'La riunione è stata rinviata.']
], [
  ['___ alle 5.', ['Incontriamoci', 'Incontrare', 'Incontrato'], 'Incontriamoci', 'Incontriamoci = دعنا نلتقي.'],
  ['"annullare" means:', ['يلغي', 'يؤكد', 'يؤجل'], 'يلغي', 'Annullare = يلغي.'],
  ['"rinviare" means:', ['يؤجل', 'يلغي', 'يؤكد'], 'يؤجل', 'Rinviare = يؤجل.'],
  ['"confermare" means:', ['يؤكد', 'يلغي', 'يدعو'], 'يؤكد', 'Confermare = يؤكد.']
]),

L(99, 'المحادثات الهاتفية', [
  ['Chiamata', 'مكالمة'], ['Squillare', 'يرن'], ['Rispondere', 'يرد'], ['Aspettare', 'انتظر'],
  ['Riagganciare', 'يغلق الخط'], ['Messaggio', 'رسالة'], ['Segreteria', 'بريد صوتي'],
  ['Comporre', 'يتصل'], ['Occupato', 'مشغول'], ['Caduta', 'انقطاع']
], [
  ['مرحباً، من معي؟', 'Pronto, chi parla?'],
  ['لحظة من فضلك.', 'Aspetti un momento, per favore.'],
  ['سأعاود الاتصال.', 'Richiamerò.'],
  ['الخط مشغول.', 'La linea è occupata.'],
  ['سأترك رسالة.', 'Lascio un messaggio.']
], [
  ['___ un momento, per favore.', ['Aspetti', 'Riagganci', 'Chiami'], 'Aspetti', 'Aspettare = انتظر.'],
  ['"riagganciare" means:', ['يغلق الخط', 'يرد', 'يتصل'], 'يغلق الخط', 'Riagganciare = يغلق الخط.'],
  ['"occupato" here means:', ['مشغول', 'سعيد', 'جاهز'], 'مشغول', 'Occupato = مشغول.'],
  ['To make a call:', ['chiamare', 'riagganciare', 'aspettare'], 'chiamare', 'Chiamare = يتصل.']
]),

L(100, 'مراجعة نهائية شاملة', [
  ['Ciao', 'مرحباً'], ['Grazie', 'شكراً'], ['Per favore', 'من فضلك'], ['Famiglia', 'عائلة'],
  ['Cibo', 'طعام'], ['Lavoro', 'عمل'], ['Ora', 'وقت'], ['Felice', 'سعيد'],
  ['Bello', 'جميل'], ['Arrivederci', 'مع السلامة']
], [
  ['مرحباً، اسمي علي.', 'Ciao, mi chiamo Ali.'],
  ['أنا من السودان وأعيش في الخرطوم.', 'Sono del Sudan e abito a Khartum.'],
  ['أعمل في مكتب وأحب القراءة.', 'Lavoro in un ufficio e mi piace leggere.'],
  ['أستيقظ في السادسة كل صباح.', 'Mi sveglio alle sei ogni mattina.'],
  ['مع السلامة، شكراً لك.', 'Arrivederci, grazie.']
], [
  ['Mi ___ Ahmed.', ['chiamo', 'chiami', 'chiama'], 'chiamo', 'Mi chiamo = اسمي.'],
  ['Sono ___ Sudan.', ['del', 'di', 'a'], 'del', 'Del = من (بلد).'],
  ['Mi ___ leggere.', ['piace', 'piacciono', 'piaci'], 'piace', 'Mi piace = أحب.'],
  ['How do you say "مع السلامة"?', ['Arrivederci', 'Ciao', 'Grazie'], 'Arrivederci', 'Arrivederci = مع السلامة.']
])

);

/* ===== فحص السلامة ===== */
(function validateItA1() {
  const lessons = window.LESSONS_IT_A1;
  const errors = [];
  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }
  lessons.forEach((lesson, index) => {
    const expectedId = 'it-a1-' + String(index + 1).padStart(2, '0');
    if (lesson.id !== expectedId) {
      errors.push('معرّف غير صحيح: ' + lesson.id + ' (المتوقع ' + expectedId + ')');
    }
    if (!lesson.t || !Array.isArray(lesson.w) || !Array.isArray(lesson.s) || !Array.isArray(lesson.c)) {
      errors.push('بنية غير صحيحة في الدرس: ' + lesson.id);
    }
    lesson.w.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) errors.push('مفردة غير مكتملة في: ' + lesson.id);
    });
    lesson.s.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) errors.push('جملة غير مكتملة في: ' + lesson.id);
    });
    lesson.c.forEach(item => {
      if (!Array.isArray(item) || item.length !== 4 || !Array.isArray(item[1]) || !item[1].includes(item[2])) {
        errors.push('سؤال أو إجابة غير صحيحة في: ' + lesson.id);
      }
    });
  });
  if (errors.length) console.error('IT A1 validation errors:', errors);
  else console.log('IT A1 loaded successfully: 100 lessons.');
})();

})();