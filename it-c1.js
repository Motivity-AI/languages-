(function () {
'use strict';

window.LESSONS_IT_C1 = [];

const L = (n, t, w, s, c) => ({
  id: 'it-c1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 20: قواعد متقدمة ===== */
window.LESSONS_IT_C1.push(

L(1, 'Congiuntivo presente (الشرط/الاحتمال)', [
  ["Penso che", "أعتقد أن"], ["Credo che", "أظن أن"], ["Dubito che", "أشك في أن"], ["Temo che", "أخشى أن"],
  ["Spero che", "آمل أن"], ["Voglio che", "أريد أن"], ["Sembra che", "يبدو أن"], ["È probabile che", "من المحتمل أن"],
  ["È necessario che", "من الضروري أن"], ["Bisogna che", "يجب أن"]
], [
  ["أعتقد أنه محق.", "Penso che abbia ragione."],
  ["أخشى أن يصل متأخراً.", "Temo che arrivi in ritardo."],
  ["من الضروري أن تقولوا الحقيقة.", "È necessario che diciate la verità."],
  ["أريد أن تأتي معنا.", "Voglio che tu venga con noi."]
], [
  ["Penso che lui ___ ragione.", ["ha", "abbia", "avrà"], "abbia", "بعد penso che نستخدم congiuntivo."],
  ["Voglio che tu ___ con noi.", ["vieni", "venga", "verrai"], "venga", "بعد volere che: congiuntivo."],
  ["Dopo \"dubito che\" si usa:", ["il congiuntivo", "l'indicativo", "l'imperativo"], "il congiuntivo", "أفعال الشك تستدعي congiuntivo."],
  ["È necessario che voi ___ la verità.", ["dite", "diciate", "direte"], "diciate", "congiuntivo presente لـ dire."]
]),

L(2, 'Congiuntivo imperfetto', [
  ["Se fossi", "لو كنت"], ["Se avessi", "لو كان عندي"], ["Se potessi", "لو استطعت"], ["Se sapessi", "لو علمت"],
  ["Magari", "ليت"], ["Come se", "كأنما"], ["Vorrei che", "أود أن"], ["Pensavo che", "كنت أظن أن"],
  ["Supponiamo che", "لنفترض أن"], ["Immaginiamo che", "لنتخيل أن"]
], [
  ["لو كنت مكانك، لاعتذرت.", "Se fossi in te, mi scuserei."],
  ["يتصرف كأنه يعرف كل شيء.", "Si comporta come se sapesse tutto."],
  ["كنت أظن أنهم سيأتون.", "Pensavo che venissero."],
  ["ليتني أستطيع السفر!", "Magari potessi viaggiare!"]
], [
  ["Se io ___ ricco, viaggerei.", ["sono", "fossi", "sarò"], "fossi", "Se + congiuntivo imperfetto."],
  ["Si comporta come se ___ tutto.", ["sa", "sapesse", "saprà"], "sapesse", "come se + imperfetto/trapassato."],
  ["Vorrei che tu ___ qui.", ["sei", "fossi", "sarai"], "fossi", "vorrei che + imperfetto."],
  ["\"Magari potessi\" esprime:", ["un desiderio", "un obbligo", "un fatto"], "un desiderio", "تعبّر عن أمنية."]
]),

L(3, 'Congiuntivo passato e trapassato', [
  ["Che abbia fatto", "أن يكون قد فعل"], ["Che sia arrivato", "أن يكون قد وصل"], ["Che avesse detto", "أن يكون قد قال"],
  ["Credevo che", "كنت أظن أن"], ["Non sapevo che", "لم أكن أعلم أن"], ["Benché fosse stanco", "رغم أنه كان متعباً"],
  ["Mi dispiace che", "يؤسفني أن"], ["Sono contento che", "أنا سعيد أن"], ["Peccato che", "يا للأسف أن"], ["Nonostante avesse", "رغم أنه كان قد"]
], [
  ["أعتقد أنه وصل بالفعل.", "Credo che sia già arrivato."],
  ["يؤسفني أنك لم تأتِ.", "Mi dispiace che tu non sia venuto."],
  ["كنت أظن أنهم قد أكلوا.", "Pensavo che avessero già mangiato."],
  ["يا للأسف أنه خسر.", "Peccato che abbia perso."]
], [
  ["Credo che lui ___ già arrivato.", ["è", "sia", "sarebbe"], "sia", "congiuntivo passato."],
  ["Mi dispiace che tu non ___ venuto.", ["sei", "sia", "saresti"], "sia", "congiuntivo passato."],
  ["Pensavo che loro ___ già mangiato.", ["hanno", "abbiano", "avessero"], "avessero", "congiuntivo trapassato بعد فعل ماضٍ."],
  ["Il congiuntivo trapassato si forma con:", ["imperfetto di essere/avere + participio", "presente + participio", "futuro + participio"], "imperfetto di essere/avere + participio", "تركيبه."]
]),

L(4, 'Periodo ipotetico (الجملة الشرطية)', [
  ["Qualora", "في حال"], ["Purché", "شريطة أن"], ["A meno che non", "ما لم"], ["A condizione che", "بشرط أن"],
  ["Nel caso in cui", "في حال أن"], ["Ammesso che", "على افتراض أن"], ["Altrimenti", "وإلا"], ["Anche se", "حتى لو"],
  ["Se mai", "إن حدث"], ["In caso contrario", "في الحالة المعاكسة"]
], [
  ["إذا أمطرت، سأبقى في البيت.", "Se piove, resto a casa."],
  ["لو كان عندي وقت، لسافرت.", "Se avessi tempo, viaggerei."],
  ["لو درست لنجحت في الامتحان.", "Se avessi studiato, avrei superato l'esame."],
  ["سأخرج شريطة أن تأتي.", "Uscirò purché tu venga."]
], [
  ["Se ___ tempo, viaggerei.", ["ho", "avessi", "avrò"], "avessi", "النوع الثاني: imperfetto + condizionale."],
  ["Se avessi studiato, ___ l'esame.", ["supero", "avrei superato", "supererò"], "avrei superato", "النوع الثالث."],
  ["\"Purché\" richiede il:", ["congiuntivo", "indicativo", "gerundio"], "congiuntivo", "purché + congiuntivo."],
  ["L'irrealtà nel passato usa:", ["trapassato + condizionale composto", "presente + futuro", "imperfetto + presente"], "trapassato + condizionale composto", "الشرط المستحيل في الماضي."]
]),

L(5, 'Passato remoto', [
  ["Fui", "كنتُ"], ["Ebbi", "كان لديّ"], ["Feci", "فعلتُ"], ["Dissi", "قلتُ"], ["Vidi", "رأيتُ"],
  ["Venni", "جئتُ"], ["Andai", "ذهبتُ"], ["Nacque", "وُلد"], ["Morì", "مات"], ["Scrisse", "كتب"]
], [
  ["دانتي وُلد في فلورنسا.", "Dante nacque a Firenze."],
  ["كتب الكوميديا الإلهية.", "Scrisse la Divina Commedia."],
  ["ذلك العام ذهبنا إلى روما.", "Quell'anno andammo a Roma."],
  ["قال الحقيقة.", "Disse la verità."]
], [
  ["Dante ___ a Firenze nel 1265.", ["nacque", "nascerà", "nascesse"], "nacque", "passato remoto لـ nascere."],
  ["Il passato remoto si usa per:", ["fatti lontani e conclusi", "azioni future", "abitudini presenti"], "fatti lontani e conclusi", "أحداث بعيدة منتهية."],
  ["Passato remoto di \"fare\" (io):", ["feci", "facevo", "farò"], "feci", "feci."],
  ["Passato remoto di \"dire\" (lui):", ["disse", "dice", "dirà"], "disse", "disse."]
]),

L(6, 'Trapassato prossimo e remoto', [
  ["Avevo finito", "كنت قد انتهيت"], ["Ero partito", "كنت قد غادرت"], ["Appena ebbe finito", "حالما انتهى"], ["Dopo che ebbe detto", "بعد أن قال"],
  ["Non appena", "حالما"], ["Già", "بالفعل"], ["Ormai", "قد فات الأوان / الآن"], ["Fino ad allora", "حتى ذلك الحين"],
  ["In precedenza", "سابقاً"], ["Poco prima", "قبل ذلك بقليل"]
], [
  ["عندما وصلت كان القطار قد غادر.", "Quando arrivai, il treno era già partito."],
  ["حالما انتهى من الكلام، خرج.", "Appena ebbe finito di parlare, uscì."],
  ["كنت قد أكلت قبل ذلك.", "Avevo già mangiato prima."],
  ["بعد أن غادروا، هدأ كل شيء.", "Dopo che furono partiti, tutto si calmò."]
], [
  ["Quando arrivai, il treno ___ partito.", ["era già", "è già", "sarà"], "era già", "trapassato prossimo."],
  ["Appena ___ finito, uscì.", ["ebbe", "aveva", "ha"], "ebbe", "trapassato remoto."],
  ["Il trapassato prossimo si forma con:", ["imperfetto di avere/essere + participio", "passato remoto + infinito", "presente + gerundio"], "imperfetto di avere/essere + participio", "تركيبه."],
  ["\"In precedenza\" significa:", ["سابقاً", "لاحقاً", "دائماً"], "سابقاً", "سابقاً."]
]),

L(7, 'Condizionale composto', [
  ["Avrei voluto", "كنت أود"], ["Sarei andato", "كنت سأذهب"], ["Avrebbe dovuto", "كان ينبغي عليه"], ["Avrebbe potuto", "كان بإمكانه"],
  ["Sarebbe stato meglio", "كان من الأفضل"], ["Avrei preferito", "كنت أفضّل"], ["Il futuro nel passato", "المستقبل في الماضي"],
  ["Secondo indiscrezioni", "حسب تسريبات"], ["Avrebbe confessato", "يُقال إنه اعترف"], ["Rimpianto", "ندم"]
], [
  ["كنت أود أن أساعدك.", "Avrei voluto aiutarti."],
  ["قال إنه سيأتي.", "Disse che sarebbe venuto."],
  ["كان ينبغي أن تتصل.", "Avresti dovuto telefonare."],
  ["حسب التسريبات، استقال الوزير.", "Secondo indiscrezioni, il ministro si sarebbe dimesso."]
], [
  ["Avrei ___ aiutarti.", ["voluto", "volere", "voglio"], "voluto", "condizionale composto."],
  ["Disse che ___ venuto.", ["sarebbe", "sarà", "era"], "sarebbe", "المستقبل في الماضي."],
  ["Il condizionale composto può esprimere:", ["rimpianto o notizia non confermata", "un ordine", "un'abitudine"], "rimpianto o notizia non confermata", "ندم أو خبر غير مؤكد."],
  ["Tu ___ dovuto telefonare.", ["avresti", "avrai", "hai"], "avresti", "avresti dovuto."]
]),

L(8, 'Forma passiva', [
  ["Viene approvato", "يُقَرّ"], ["Va rispettato", "يجب احترامه"], ["Fu scritto", "كُتب"], ["È stato deciso", "تم اتخاذ القرار"],
  ["Da parte di", "من قِبَل"], ["Complemento d'agente", "مفعول الفاعل"], ["Si vendono case", "تُباع منازل"],
  ["Risulta che", "يتبين أن"], ["Si dice che", "يقال إن"], ["Sarà promulgata", "ستُصدر (القانون)"]
], [
  ["القانون سيُقرّ غداً.", "La legge verrà approvata domani."],
  ["القواعد يجب احترامها.", "Le regole vanno rispettate."],
  ["تُباع منازل هنا.", "Qui si vendono case."],
  ["الرواية كتبها مانزوني.", "Il romanzo fu scritto da Manzoni."]
], [
  ["La legge ___ approvata domani.", ["verrà", "andrà", "si"], "verrà", "venire + participio = مبني للمجهول."],
  ["Le regole ___ rispettate (= devono essere).", ["vanno", "hanno", "stanno"], "vanno", "andare + participio = واجب."],
  ["Qui ___ vendono case.", ["si", "ci", "ne"], "si", "si passivante."],
  ["\"Va fatto\" significa:", ["يجب أن يُفعل", "فُعل", "يفعل"], "يجب أن يُفعل", "andare + participio."]
]),

L(9, 'Pronomi combinati', [
  ["Me lo", "لي إياه"], ["Te la", "لك إياها"], ["Glielo", "له/لها إياه"], ["Ce ne", "لنا منه"],
  ["Ve lo", "لكم إياه"], ["Se ne", "منه (انعكاسي)"], ["Gliene", "له/لها منه"], ["Me ne vado", "أنا ذاهب"],
  ["Dammelo", "أعطنيه"], ["Non glielo dire", "لا تقل له ذلك"]
], [
  ["هل أعطيت الكتاب لماريو؟ نعم، أعطيته إياه.", "Hai dato il libro a Mario? Sì, glielo ho dato."],
  ["أعطني إياه.", "Dammelo."],
  ["أخبرتني القصة.", "Me l'ha raccontata."],
  ["سأحدثك عن ذلك.", "Te ne parlerò."]
], [
  ["Hai dato il libro a Mario? Sì, ___ ho dato.", ["glielo", "lo gli", "gli lo"], "glielo", "gli + lo = glielo."],
  ["Dammi il libro → ___", ["Dammelo", "Dammilo", "Dalmelo"], "Dammelo", "mi + lo = me lo."],
  ["\"gli\" + \"lo\" diventa:", ["glielo", "gllo", "lo gli"], "glielo", "يُكتب ككلمة واحدة."],
  ["Questa storia? Me ___ ha raccontata Luca.", ["l'", "la", "ne"], "l'", "Me l'ha raccontata."]
]),

L(10, 'Ci e ne', [
  ["Ci penso", "أفكر في ذلك"], ["Ci vado", "أذهب إلى هناك"], ["Ne parlo", "أتحدث عنه"], ["Ne ho tre", "لدي ثلاثة منه"],
  ["Ci vuole", "يلزم (مفرد)"], ["Ci vogliono", "يلزم (جمع)"], ["Contarci", "الاعتماد على ذلك"], ["Farcela", "ينجح"],
  ["Non ne posso più", "لم أعد أحتمل"], ["Che ne dici?", "ما رأيك؟"]
], [
  ["هل تفكر في المشكلة؟ نعم، أفكر فيها.", "Pensi al problema? Sì, ci penso."],
  ["كم كتاباً قرأت؟ قرأت خمسة.", "Quanti libri hai letto? Ne ho letti cinque."],
  ["يلزم ساعتان.", "Ci vogliono due ore."],
  ["لن أنجح.", "Non ce la farò."]
], [
  ["Pensi al problema? Sì, ___ penso.", ["ci", "ne", "lo"], "ci", "pensare a → ci."],
  ["Quanti libri? ___ ho letti cinque.", ["Ne", "Ci", "Lo"], "Ne", "ne للكمية."],
  ["Per arrivare ___ vogliono due ore.", ["ci", "ne", "si"], "ci", "ci vogliono."],
  ["\"Non ne posso più\" significa:", ["لم أعد أحتمل", "لا أستطيع الذهاب", "لا أملك شيئاً"], "لم أعد أحتمل", "تعبير ثابت."]
]),

L(11, 'Pronomi relativi', [
  ["Che", "الذي"], ["Cui", "الذي (مع حرف جر)"], ["Il quale", "الذي"], ["Chi", "من"],
  ["Ciò che", "ما"], ["Quello che", "الذي/ما"], ["Il cui", "الذي ... ـه"], ["Dove", "حيث"],
  ["Quanto", "كل ما"], ["Per il quale", "الذي من أجله"]
], [
  ["الرجل الذي تحدثت عنه طبيب.", "L'uomo di cui ho parlato è medico."],
  ["هذا هو الكاتب الذي كتابه مشهور.", "Questo è lo scrittore il cui libro è famoso."],
  ["ما قلته صحيح.", "Ciò che hai detto è vero."],
  ["من يطلب يحصل.", "Chi chiede ottiene."]
], [
  ["L'uomo di ___ ho parlato è medico.", ["cui", "che", "chi"], "cui", "cui بعد حرف الجر."],
  ["Ciò ___ hai detto è vero.", ["che", "cui", "quale"], "che", "ciò che."],
  ["\"Il cui\" indica:", ["possesso", "tempo", "luogo"], "possesso", "الملكية."],
  ["___ dorme non piglia pesci.", ["Chi", "Che", "Cui"], "Chi", "chi = من."]
]),

L(12, 'Gerundio, participio e infinito (جمل ضمنية)', [
  ["Avendo finito", "بعد أن أنهى"], ["Essendo stanco", "لكونه متعباً"], ["Camminando", "أثناء المشي"], ["Finito il lavoro", "بعد انتهاء العمل"],
  ["Visto che", "بما أن"], ["Pur essendo", "مع كونه"], ["Una volta arrivati", "حال وصولهم"], ["Prima di partire", "قبل المغادرة"],
  ["Dopo aver mangiato", "بعد الأكل"], ["Senza dire nulla", "دون قول شيء"]
], [
  ["لكونه متعباً نام باكراً.", "Essendo stanco, andò a dormire presto."],
  ["بعد انتهاء العمل عاد إلى البيت.", "Finito il lavoro, tornò a casa."],
  ["خرج دون أن يقول شيئاً.", "Uscì senza dire nulla."],
  ["قبل أن أسافر أتصل بك.", "Prima di partire ti chiamo."]
], [
  ["___ stanco, andò a dormire.", ["Essendo", "Essere", "Stato"], "Essendo", "gerundio للسبب."],
  ["___ il lavoro, tornò a casa.", ["Finito", "Finendo", "Finire"], "Finito", "participio assoluto."],
  ["Dopo ___ mangiato, uscimmo.", ["aver", "avendo", "avuto"], "aver", "dopo + infinito passato."],
  ["Senza ___ nulla, uscì.", ["dire", "detto", "dicendo"], "dire", "senza + infinito."]
]),

L(13, 'Discorso indiretto', [
  ["Disse che", "قال إن"], ["Chiese se", "سأل إن كان"], ["Ordinò di", "أمر بـ"], ["Promise di", "وعد بـ"],
  ["Ammise di", "اعترف بـ"], ["Negò di", "أنكر"], ["Consigliò di", "نصح بـ"], ["Avvertì che", "حذّر من أن"],
  ["Il giorno prima", "في اليوم السابق"], ["Il giorno dopo", "في اليوم التالي"]
], [
  ["قال إنه سيأتي في اليوم التالي.", "Disse che sarebbe venuto il giorno dopo."],
  ["سألني إن كنت جاهزاً.", "Mi chiese se ero pronto."],
  ["اعترف بأنه أخطأ.", "Ammise di aver sbagliato."],
  ["نصحني بالانتظار.", "Mi consigliò di aspettare."]
], [
  ["Disse: \"Verrò domani\" → Disse che ___ il giorno dopo.", ["verrà", "sarebbe venuto", "è venuto"], "sarebbe venuto", "المستقبل يتحول إلى condizionale composto."],
  ["Mi chiese ___ ero pronto.", ["se", "che", "di"], "se", "سؤال غير مباشر."],
  ["Ammise ___ aver sbagliato.", ["di", "che", "a"], "di", "ammettere di + infinito."],
  ["\"Domani\" nel discorso indiretto al passato diventa:", ["il giorno dopo", "ieri", "oggi"], "il giorno dopo", "تغيّر الظرف."]
]),

L(14, 'Concordanza dei tempi', [
  ["Contemporaneità", "تزامن"], ["Anteriorità", "سبق"], ["Posteriorità", "لاحقية"], ["Proposizione principale", "جملة رئيسية"],
  ["Proposizione subordinata", "جملة تابعة"], ["Speravo che", "كنت آمل أن"], ["Credevo che", "كنت أظن أن"], ["Ritenevo che", "كنت أرى أن"],
  ["Immaginavo che", "كنت أتخيل أن"], ["Dubitavo che", "كنت أشك في أن"]
], [
  ["كنت أظن أنه نائم.", "Credevo che dormisse."],
  ["أعتقد أنه نام.", "Penso che abbia dormito."],
  ["كنت آمل أن تنجح.", "Speravo che tu riuscissi."],
  ["كنت أشك في أنهم وصلوا.", "Dubitavo che fossero arrivati."]
], [
  ["Credevo che lui ___.", ["dorma", "dormisse", "dormirà"], "dormisse", "تزامن في الماضي: imperfetto."],
  ["Penso che lui ___ dormito (prima).", ["abbia", "avesse", "ha"], "abbia", "سبق في الحاضر: passato."],
  ["Principale al passato + contemporaneità → congiuntivo:", ["imperfetto", "presente", "futuro"], "imperfetto", "القاعدة."],
  ["Speravo che tu ___.", ["riesca", "riuscissi", "riuscirai"], "riuscissi", "imperfetto."]
]),

L(15, 'Connettivi concessivi', [
  ["Benché", "رغم أن"], ["Sebbene", "مع أن"], ["Nonostante", "بالرغم من"], ["Malgrado", "رغم"],
  ["Per quanto", "مهما"], ["Quantunque", "على الرغم من أن"], ["Anche se", "حتى لو"], ["Eppure", "ومع ذلك"],
  ["Tuttavia", "غير أن"], ["Pur", "مع أنه"]
], [
  ["رغم أنه متعب، يعمل.", "Benché sia stanco, lavora."],
  ["بالرغم من المطر خرجنا.", "Nonostante la pioggia, uscimmo."],
  ["مهما حاولت، لن تنجح.", "Per quanto tu ci provi, non ci riuscirai."],
  ["كان صعباً؛ ومع ذلك نجح.", "Era difficile; eppure ce l'ha fatta."]
], [
  ["Benché ___ stanco, lavora.", ["è", "sia", "sarà"], "sia", "benché + congiuntivo."],
  ["___ la pioggia, uscimmo.", ["Nonostante", "Benché", "Sebbene"], "Nonostante", "nonostante + اسم."],
  ["\"Eppure\" significa:", ["ومع ذلك", "لذلك", "لأن"], "ومع ذلك", "ومع ذلك."],
  ["Dopo \"sebbene\" si usa il:", ["congiuntivo", "indicativo", "imperativo"], "congiuntivo", "sebbene + congiuntivo."]
]),

L(16, 'Connettivi causali e finali', [
  ["Poiché", "لأن"], ["Giacché", "إذ إن"], ["Dato che", "بما أن"], ["Siccome", "بما أن"],
  ["Affinché", "كي"], ["In modo che", "بحيث"], ["Allo scopo di", "بهدف"], ["Per via di", "بسبب"],
  ["Grazie a", "بفضل"], ["A causa di", "بسبب (سلبي)"]
], [
  ["بما أن الوقت متأخر، سأذهب.", "Siccome è tardi, vado."],
  ["أخبرتك كي تفهم.", "Te l'ho detto affinché tu capisca."],
  ["بفضل مساعدتك نجحت.", "Grazie al tuo aiuto ce l'ho fatta."],
  ["أُلغي الاجتماع بسبب المرض.", "La riunione è stata annullata a causa della malattia."]
], [
  ["Te l'ho detto affinché tu ___.", ["capisci", "capisca", "capirai"], "capisca", "affinché + congiuntivo."],
  ["___ è tardi, vado.", ["Siccome", "Affinché", "Benché"], "Siccome", "سبب."],
  ["\"Grazie a\" introduce una causa:", ["positiva", "negativa", "ipotetica"], "positiva", "سبب إيجابي."],
  ["\"A causa di\" introduce una causa:", ["di solito negativa", "sempre positiva", "finale"], "di solito negativa", "عادة سلبي."]
]),

L(17, 'Si impersonale e passivante', [
  ["Si dice", "يقال"], ["Si vive", "يعيش المرء"], ["Si mangia bene", "يأكل المرء جيداً"], ["Si è contenti", "يكون المرء سعيداً"],
  ["Si parla italiano", "يُتحدَّث بالإيطالية"], ["Si affittano camere", "تؤجَّر غرف"], ["Uno", "المرء"], ["La gente", "الناس"],
  ["Ci si diverte", "يستمتع المرء"], ["Non si sa mai", "لا يعرف المرء أبداً"]
], [
  ["هنا يُتحدَّث بالإيطالية.", "Qui si parla italiano."],
  ["تؤجَّر غرف.", "Si affittano camere."],
  ["عندما يكون المرء متعباً، ينام.", "Quando si è stanchi, si dorme."],
  ["في إيطاليا يأكل المرء جيداً.", "In Italia si mangia bene."]
], [
  ["Si ___ camere. (affittare)", ["affitta", "affittano", "affittiamo"], "affittano", "si passivante يتفق مع الاسم الجمع."],
  ["Quando si ___ stanchi, si dorme.", ["è", "sono", "siamo"], "è", "si impersonale + essere."],
  ["\"Ci si diverte\" è un:", ["si impersonale con verbo riflessivo", "passivo", "imperativo"], "si impersonale con verbo riflessivo", "ci si."],
  ["\"Non si sa mai\" significa:", ["لا يعرف المرء أبداً", "لا نعرف الآن", "لم يعرف"], "لا يعرف المرء أبداً", "تعبير ثابت."]
]),

L(18, 'Verbi pronominali', [
  ["Farcela", "ينجح"], ["Andarsene", "يذهب بعيداً"], ["Cavarsela", "يتدبر أمره"], ["Prendersela", "يغضب / يتأثر"],
  ["Smetterla", "يكف عن"], ["Mettercela tutta", "يبذل كل جهده"], ["Vedersela brutta", "يواجه موقفاً صعباً"],
  ["Non poterne più", "لم يعد يحتمل"], ["Infischiarsene", "لا يبالي"], ["Arrangiarsi", "يدبّر أمره"]
], [
  ["لقد نجحت!", "Ce l'ho fatta!"],
  ["لا تغضب.", "Non prendertela."],
  ["بذلت كل جهدي.", "Ce l'ho messa tutta."],
  ["تدبّر أمره جيداً.", "Se l'è cavata bene."]
], [
  ["Ce l'ho ___!", ["fatta", "fatto", "fare"], "fatta", "farcela."],
  ["Non ___ (prendersela)!", ["prendertela", "prenderla", "prenderti"], "prendertela", "imperativo negativo + pronomi."],
  ["\"Cavarsela\" significa:", ["يتدبر أمره", "يهرب", "يتأخر"], "يتدبر أمره", "تدبّر الأمر."],
  ["\"Andarsene\" significa:", ["يذهب بعيداً", "يعود", "يبقى"], "يذهب بعيداً", "يذهب."]
]),

L(19, 'Frasi scisse e dislocazioni', [
  ["È proprio lì che", "هناك بالضبط"], ["Sono io che", "أنا من"], ["È stato lui a", "هو من"], ["Fu allora che", "حينها"],
  ["Quanto a", "أما بالنسبة لـ"], ["Per quanto riguarda", "فيما يخص"], ["Ecco perché", "لهذا السبب"], ["Il libro lo leggo", "الكتاب أقرؤه"],
  ["A Marco gli scrivo", "لماركو أكتب له"], ["Ciò che conta", "ما يهم"]
], [
  ["أنا من اتصل.", "Sono io che ho telefonato."],
  ["هو من فعل ذلك.", "È stato lui a farlo."],
  ["الكتاب، قرأته أمس.", "Il libro, l'ho letto ieri."],
  ["فيما يخص الميزانية، سنقرر لاحقاً.", "Per quanto riguarda il budget, decideremo dopo."]
], [
  ["Sono io ___ ho telefonato.", ["che", "cui", "chi"], "che", "frase scissa."],
  ["È stato lui ___ farlo.", ["a", "che", "di"], "a", "è stato lui a + infinito."],
  ["La frase scissa serve a:", ["mettere in rilievo", "negare", "chiedere"], "mettere in rilievo", "للتأكيد."],
  ["Il libro, ___ ho letto ieri.", ["l'", "lo", "gli"], "l'", "dislocazione a sinistra."]
]),

L(20, 'Registro formale e informale', [
  ["Lei", "حضرتك"], ["Voi", "أنتم"], ["Gentile signora", "سيدتي الكريمة"], ["Egregio", "المحترم"],
  ["Cordiali saluti", "تحياتي الودية"], ["Distinti saluti", "مع فائق الاحترام"], ["Mi permetto di", "أسمح لنفسي بأن"],
  ["Vorrei pregarLa di", "أرجو من حضرتكم أن"], ["Resto a disposizione", "أبقى رهن إشارتكم"], ["Porgo", "أقدّم"]
], [
  ["أرجو منكم أن تؤكدوا الاستلام.", "Vorrei pregarLa di confermare la ricezione."],
  ["أبقى رهن إشارتكم.", "Resto a disposizione."],
  ["تفضل بالجلوس (رسمي).", "Si accomodi, prego."],
  ["مع فائق الاحترام.", "Distinti saluti."]
], [
  ["___ signora Rossi,", ["Gentile", "Caro", "Ciao"], "Gentile", "افتتاحية رسمية."],
  ["Il pronome di cortesia singolare è:", ["Lei", "Tu", "Voi"], "Lei", "Lei."],
  ["\"Distinti saluti\" si usa in:", ["lettere formali", "chat tra amici", "canzoni"], "lettere formali", "رسمي."],
  ["Resto a ___.", ["disposizione", "disposto", "disporre"], "disposizione", "resto a disposizione."]
])

);

/* ===== الدروس 21 - 45: مفردات متقدمة ===== */
window.LESSONS_IT_C1.push(

L(21, 'Politica e governo', [
  ["Governo", "حكومة"], ["Parlamento", "برلمان"], ["Potere esecutivo", "سلطة تنفيذية"], ["Potere giudiziario", "سلطة قضائية"],
  ["Collegio elettorale", "دائرة انتخابية"], ["Mandato", "تفويض"], ["Coalizione", "ائتلاف"], ["Opposizione", "معارضة"],
  ["Responsabilità politica", "مساءلة"], ["Trasparenza", "شفافية"]
], [
  ["الحكم الرشيد أساسي.", "Il buon governo è fondamentale."],
  ["البرلمان يسنّ القوانين.", "Il Parlamento approva le leggi."],
  ["المعارضة تطالب بالشفافية.", "L'opposizione chiede trasparenza."],
  ["التفويض الانتخابي واضح.", "Il mandato elettorale è chiaro."]
], [
  ["Il ___ approva le leggi.", ["Parlamento", "mandato", "collegio"], "Parlamento", "برلمان."],
  ["L'___ chiede trasparenza.", ["opposizione", "coalizione", "maggioranza"], "opposizione", "معارضة."],
  ["\"coalizione\" significa:", ["ائتلاف", "معارضة", "تفويض"], "ائتلاف", "ائتلاف."],
  ["\"trasparenza\" significa:", ["شفافية", "مساءلة", "سلطة"], "شفافية", "شفافية."]
]),

L(22, 'Democrazia e società civile', [
  ["Democrazia", "ديمقراطية"], ["Società civile", "مجتمع مدني"], ["Pluralismo", "تعددية"], ["Cittadinanza attiva", "مواطنة فاعلة"],
  ["Partecipazione", "مشاركة"], ["Sensibilizzazione", "توعية ومناصرة"], ["Dal basso", "من القاعدة"], ["Attivismo", "نشاط"],
  ["Emancipazione", "تمكين"], ["Inclusione", "شمول"]
], [
  ["المجتمع المدني أساس الديمقراطية.", "La società civile è la base della democrazia."],
  ["المشاركة المدنية مهمة.", "La partecipazione civica è importante."],
  ["المناصرة تدعم الحقوق.", "La sensibilizzazione sostiene i diritti."],
  ["الحركات القاعدية تعبّر عن المطالب.", "I movimenti dal basso esprimono le richieste."]
], [
  ["La ___ civile è la base della democrazia.", ["società", "comunità", "partecipazione"], "società", "مجتمع مدني."],
  ["La ___ civica è importante.", ["partecipazione", "emancipazione", "inclusione"], "partecipazione", "مشاركة."],
  ["\"dal basso\" significa:", ["من القاعدة", "من الأعلى", "رسمي"], "من القاعدة", "شعبي."],
  ["\"emancipazione\" significa:", ["تمكين / تحرر", "تعددية", "شمول"], "تمكين / تحرر", "تمكين."]
]),

L(23, 'Relazioni internazionali', [
  ["Diplomazia", "دبلوماسية"], ["Sovranità", "سيادة"], ["Multilateralismo", "تعددية الأطراف"], ["Bilaterale", "ثنائي"],
  ["Trattato", "معاهدة"], ["Sanzione", "عقوبة"], ["Alleanza", "تحالف"], ["Mediazione", "وساطة"],
  ["Negoziato", "مفاوضات"], ["Vertice", "قمة"]
], [
  ["الدبلوماسية ضرورية.", "La diplomazia è essenziale."],
  ["السيادة مبدأ أساسي.", "La sovranità è un principio fondamentale."],
  ["الوساطة حلّت النزاع.", "La mediazione ha risolto il conflitto."],
  ["القمة انعقدت أمس.", "Il vertice si è tenuto ieri."]
], [
  ["La ___ è essenziale.", ["diplomazia", "sanzione", "alleanza"], "diplomazia", "دبلوماسية."],
  ["La ___ è un principio fondamentale.", ["sovranità", "mediazione", "bilaterale"], "sovranità", "سيادة."],
  ["\"multilateralismo\" significa:", ["تعددية الأطراف", "ثنائي", "تحالف"], "تعددية الأطراف", "تعددية الأطراف."],
  ["\"sanzione\" significa:", ["عقوبة", "معاهدة", "قمة"], "عقوبة", "عقوبة."]
]),

L(24, 'Conflitto e guerra', [
  ["Conflitto", "صراع"], ["Cessate il fuoco", "وقف إطلاق النار"], ["Escalation", "تصعيد"], ["Umanitario", "إنساني"],
  ["Rifugiato", "لاجئ"], ["Vittima", "ضحية"], ["Sfollamento", "نزوح"], ["Riconciliazione", "مصالحة"],
  ["Mantenimento della pace", "حفظ السلام"], ["Tregua", "هدنة"]
], [
  ["أُعلن وقف إطلاق النار.", "È stato dichiarato il cessate il fuoco."],
  ["التصعيد خطير.", "L'escalation è pericolosa."],
  ["الأزمة الإنسانية حادة.", "La crisi umanitaria è grave."],
  ["المصالحة صعبة.", "La riconciliazione è difficile."]
], [
  ["È stato dichiarato il ___ il fuoco.", ["cessate", "cessato", "cessare"], "cessate", "cessate il fuoco."],
  ["La crisi ___ è grave.", ["umanitaria", "umanitario", "umanità"], "umanitaria", "اتفاق المؤنث."],
  ["\"sfollamento\" significa:", ["نزوح", "تصعيد", "مصالحة"], "نزوح", "نزوح."],
  ["\"tregua\" significa:", ["هدنة", "صراع", "ضحية"], "هدنة", "هدنة."]
]),

L(25, 'Diritto e giustizia', [
  ["Legislazione", "تشريع"], ["Giurisdizione", "اختصاص قضائي"], ["Sentenza", "حكم قضائي"], ["Appello", "استئناف"],
  ["Testimonianza", "شهادة"], ["Pubblica accusa", "نيابة عامة"], ["Difesa", "دفاع"], ["Assoluzione", "تبرئة"],
  ["Condanna", "إدانة"], ["Pena", "عقوبة"]
], [
  ["التشريع الجديد صارم.", "La nuova legislazione è severa."],
  ["الحكم كان بالإدانة.", "La sentenza è stata di condanna."],
  ["النيابة قدمت الأدلة.", "La pubblica accusa ha presentato le prove."],
  ["استأنف الحكم.", "Ha presentato appello contro la sentenza."]
], [
  ["La nuova ___ è severa.", ["legislazione", "sentenza", "difesa"], "legislazione", "تشريع."],
  ["La ___ accusa ha presentato le prove.", ["pubblica", "pubblico", "pubblicità"], "pubblica", "pubblica accusa."],
  ["\"assoluzione\" significa:", ["تبرئة", "إدانة", "استئناف"], "تبرئة", "تبرئة."],
  ["\"giurisdizione\" significa:", ["اختصاص قضائي", "شهادة", "دفاع"], "اختصاص قضائي", "اختصاص."]
]),

L(26, 'Diritti umani', [
  ["Universale", "عالمي"], ["Inalienabile", "غير قابل للتصرف"], ["Dignità", "كرامة"], ["Uguaglianza", "مساواة"],
  ["Discriminazione", "تمييز"], ["Persecuzione", "اضطهاد"], ["Asilo", "لجوء"], ["Tutela", "حماية"],
  ["Violazione", "انتهاك"], ["Ratifica", "تصديق"]
], [
  ["الحقوق عالمية.", "I diritti sono universali."],
  ["الكرامة حق أساسي.", "La dignità è un diritto fondamentale."],
  ["التمييز غير مقبول.", "La discriminazione è inaccettabile."],
  ["اللجوء حق قانوني.", "L'asilo è un diritto legale."]
], [
  ["I diritti sono ___.", ["universali", "locali", "temporanei"], "universali", "عالمية."],
  ["La ___ è un diritto fondamentale.", ["dignità", "persecuzione", "violazione"], "dignità", "كرامة."],
  ["\"inalienabile\" significa:", ["غير قابل للتصرف", "عالمي", "قانوني"], "غير قابل للتصرف", "غير قابل للتصرف."],
  ["\"ratifica\" significa:", ["تصديق", "حماية", "انتهاك"], "تصديق", "تصديق."]
]),

L(27, 'Etica e valori', [
  ["Etica", "أخلاق"], ["Moralità", "أخلاقيات"], ["Integrità", "استقامة"], ["Virtù", "فضيلة"],
  ["Principio", "مبدأ"], ["Dilemma", "معضلة"], ["Coscienza", "ضمير"], ["Onestà", "نزاهة"],
  ["Giustizia", "عدالة"], ["Dovere", "واجب"]
], [
  ["النزاهة مهمة.", "L'onestà è importante."],
  ["أواجه معضلة أخلاقية.", "Affronto un dilemma morale."],
  ["الضمير يرشدنا.", "La coscienza ci guida."],
  ["العدالة أساس.", "La giustizia è fondamentale."]
], [
  ["L'___ è importante.", ["onestà", "dilemma", "coscienza"], "onestà", "نزاهة."],
  ["Affronto un ___ morale.", ["dilemma", "principio", "dovere"], "dilemma", "معضلة."],
  ["\"virtù\" significa:", ["فضيلة", "عدالة", "مبدأ"], "فضيلة", "فضيلة."],
  ["\"coscienza\" significa:", ["ضمير", "نزاهة", "عدالة"], "ضمير", "ضمير."]
]),

L(28, 'Filosofia', [
  ["Epistemologia", "نظرية المعرفة"], ["Ontologia", "علم الوجود"], ["Etica", "علم الأخلاق"], ["Logica", "منطق"],
  ["Metafisica", "ميتافيزيقا"], ["Razionalismo", "عقلانية"], ["Empirismo", "تجريبية"], ["Esistenzialismo", "وجودية"],
  ["Fenomenologia", "ظاهراتية"], ["Dialettica", "جدلية"]
], [
  ["نظرية المعرفة تدرس المعرفة.", "L'epistemologia studia la conoscenza."],
  ["المنطق أساس التفكير.", "La logica è la base del ragionamento."],
  ["الجدلية منهج فلسفي.", "La dialettica è un metodo filosofico."],
  ["الوجودية تؤكد الحرية.", "L'esistenzialismo sottolinea la libertà."]
], [
  ["L'___ studia la conoscenza.", ["epistemologia", "logica", "etica"], "epistemologia", "نظرية المعرفة."],
  ["La ___ è la base del ragionamento.", ["logica", "ontologia", "metafisica"], "logica", "منطق."],
  ["\"empirismo\" significa:", ["تجريبية", "عقلانية", "جدلية"], "تجريبية", "تجريبية."],
  ["\"ontologia\" significa:", ["علم الوجود", "وجودية", "منطق"], "علم الوجود", "علم الوجود."]
]),

L(29, 'Religione e credenze', [
  ["Teologia", "لاهوت"], ["Dottrina", "عقيدة"], ["Rito", "طقس"], ["Laico", "علماني"],
  ["Spiritualità", "روحانية"], ["Fede", "إيمان"], ["Sacro", "مقدس"], ["Profano", "دنيوي"],
  ["Pellegrinaggio", "حج / رحلة حج"], ["Confessione", "طائفة / اعتراف"]
], [
  ["اللاهوت يدرس الدين.", "La teologia studia la religione."],
  ["الروحانية مهمة.", "La spiritualità è importante."],
  ["الإيمان شخصي.", "La fede è personale."],
  ["الحج طقس ديني.", "Il pellegrinaggio è un rito religioso."]
], [
  ["La ___ studia la religione.", ["teologia", "dottrina", "fede"], "teologia", "لاهوت."],
  ["La ___ è personale.", ["fede", "dottrina", "confessione"], "fede", "إيمان."],
  ["\"laico\" significa:", ["علماني", "مقدس", "ديني"], "علماني", "علماني."],
  ["\"sacro\" significa:", ["مقدس", "دنيوي", "طقس"], "مقدس", "مقدس."]
]),

L(30, 'Economia', [
  ["Macroeconomia", "اقتصاد كلي"], ["Microeconomia", "اقتصاد جزئي"], ["Inflazione", "تضخم"], ["Recessione", "ركود"],
  ["PIL", "الناتج المحلي الإجمالي"], ["Fiscale", "ضريبي/مالي"], ["Monetario", "نقدي"], ["Disavanzo", "عجز"],
  ["Sussidio", "دعم"], ["Dazio", "رسوم جمركية"]
], [
  ["التضخم مرتفع.", "L'inflazione è alta."],
  ["الاقتصاد في ركود.", "L'economia è in recessione."],
  ["السياسة المالية مهمة.", "La politica fiscale è importante."],
  ["العجز يتزايد.", "Il disavanzo aumenta."]
], [
  ["L'___ è alta.", ["inflazione", "recessione", "sussidio"], "inflazione", "تضخم."],
  ["La politica ___ è importante.", ["fiscale", "dazio", "disavanzo"], "fiscale", "مالية."],
  ["\"recessione\" significa:", ["ركود", "تضخم", "عجز"], "ركود", "ركود."],
  ["\"dazio\" significa:", ["رسوم جمركية", "دعم", "عجز"], "رسوم جمركية", "رسوم."]
]),

L(31, 'Finanza e investimenti', [
  ["Portafoglio", "محفظة"], ["Attività", "أصول"], ["Passività", "خصوم"], ["Dividendo", "أرباح موزعة"],
  ["Obbligazione", "سند"], ["Azione", "سهم"], ["Liquidità", "سيولة"], ["Volatilità", "تقلب"],
  ["Diversificazione", "تنويع"], ["Speculazione", "مضاربة"]
], [
  ["المحفظة متنوعة.", "Il portafoglio è diversificato."],
  ["السيولة مهمة.", "La liquidità è importante."],
  ["التقلب مرتفع.", "La volatilità è alta."],
  ["التنويع يقلل المخاطر.", "La diversificazione riduce il rischio."]
], [
  ["Il ___ è diversificato.", ["portafoglio", "dividendo", "azione"], "portafoglio", "محفظة."],
  ["La ___ riduce il rischio.", ["diversificazione", "speculazione", "volatilità"], "diversificazione", "تنويع."],
  ["\"liquidità\" significa:", ["سيولة", "تقلب", "أصول"], "سيولة", "سيولة."],
  ["\"obbligazione\" significa:", ["سند", "سهم", "أرباح"], "سند", "سند."]
]),

L(32, 'Strategia aziendale', [
  ["Vantaggio competitivo", "ميزة تنافسية"], ["Quota di mercato", "حصة سوقية"], ["Portatore di interesse", "صاحب مصلحة"], ["Sinergia", "تآزر"],
  ["Benchmark", "معيار مرجعي"], ["Esternalizzare", "يستعين بمصادر خارجية"], ["Diversificare", "ينوّع"], ["Scalabilità", "قابلية التوسع"],
  ["Sostenibilità", "استدامة"], ["Innovazione", "ابتكار"]
], [
  ["الميزة التنافسية أساسية.", "Il vantaggio competitivo è essenziale."],
  ["الحصة السوقية تزداد.", "La quota di mercato aumenta."],
  ["التآزر يخلق قيمة.", "La sinergia crea valore."],
  ["الاستدامة أولوية.", "La sostenibilità è una priorità."]
], [
  ["Il vantaggio ___ è essenziale.", ["competitivo", "aziendale", "scalabile"], "competitivo", "تنافسية."],
  ["La ___ di mercato aumenta.", ["quota", "sinergia", "scalabilità"], "quota", "حصة."],
  ["\"sinergia\" significa:", ["تآزر", "تنويع", "ابتكار"], "تآزر", "تآزر."],
  ["\"scalabilità\" significa:", ["قابلية التوسع", "استدامة", "تنويع"], "قابلية التوسع", "قابلية التوسع."]
]),

L(33, 'Imprenditoria', [
  ["Imprenditore", "رائد أعمال"], ["Impresa", "مشروع / شركة"], ["Pitch", "عرض تقديمي للمستثمرين"], ["Finanziamento", "تمويل"],
  ["Incubatore", "حاضنة أعمال"], ["Acceleratore", "مسرّع أعمال"], ["Startup", "شركة ناشئة"], ["Svolta strategica", "تحول استراتيجي"],
  ["Valutazione", "تقييم"], ["Exit", "خروج (بيع)"]
], [
  ["رائد الأعمال يبدأ مشروعاً.", "L'imprenditore avvia un'impresa."],
  ["الحاضنة تدعم الشركات الناشئة.", "L'incubatore sostiene le startup."],
  ["التقييم مرتفع.", "La valutazione è alta."],
  ["الخروج الاستراتيجي مهم.", "L'exit strategica è importante."]
], [
  ["L'___ avvia un'impresa.", ["imprenditore", "incubatore", "acceleratore"], "imprenditore", "رائد أعمال."],
  ["L'___ sostiene le startup.", ["incubatore", "pitch", "exit"], "incubatore", "حاضنة."],
  ["\"svolta strategica\" significa:", ["تحول استراتيجي", "تقييم", "تمويل"], "تحول استراتيجي", "تحول."],
  ["\"finanziamento\" significa:", ["تمويل", "تقييم", "خروج"], "تمويل", "تمويل."]
]),

L(34, 'Marketing e marchio', [
  ["Valore del marchio", "قيمة العلامة"], ["Posizionamento", "تموضع"], ["Segmentazione", "تجزئة السوق"], ["Mercato di riferimento", "السوق المستهدف"],
  ["Campagna", "حملة"], ["Coinvolgimento", "تفاعل"], ["Fidelizzazione", "بناء الولاء"], ["Differenziazione", "تمييز"],
  ["Percezione", "إدراك"], ["Marchio", "علامة تجارية"]
], [
  ["قيمة العلامة مرتفعة.", "Il valore del marchio è alto."],
  ["التموضع واضح.", "Il posizionamento è chiaro."],
  ["الحملة ناجحة.", "La campagna ha successo."],
  ["بناء الولاء مهم.", "La fidelizzazione è importante."]
], [
  ["Il ___ è chiaro.", ["posizionamento", "marchio", "mercato"], "posizionamento", "تموضع."],
  ["La ___ ha successo.", ["campagna", "percezione", "segmentazione"], "campagna", "حملة."],
  ["\"segmentazione\" significa:", ["تجزئة السوق", "تفاعل", "تمييز"], "تجزئة السوق", "تجزئة."],
  ["\"differenziazione\" significa:", ["تمييز", "ولاء", "إدراك"], "تمييز", "تمييز."]
]),

L(35, 'Consumismo', [
  ["Consumismo", "استهلاكية"], ["Materialismo", "مادية"], ["Usa e getta", "للاستعمال مرة واحدة"], ["Sostenibilità", "استدامة"],
  ["Etico", "أخلاقي"], ["Commercio equo", "تجارة عادلة"], ["Sovraconsumo", "استهلاك مفرط"], ["Minimalismo", "بساطة"],
  ["Parsimonia", "اقتصاد في الإنفاق"], ["Spreco", "هدر"]
], [
  ["الاستهلاكية تزداد.", "Il consumismo aumenta."],
  ["المادية مشكلة.", "Il materialismo è un problema."],
  ["الاستهلاك المفرط مضر.", "Il sovraconsumo è dannoso."],
  ["البساطة نمط حياة.", "Il minimalismo è uno stile di vita."]
], [
  ["Il ___ aumenta.", ["consumismo", "minimalismo", "commercio"], "consumismo", "استهلاكية."],
  ["Il ___ è dannoso.", ["sovraconsumo", "commercio equo", "risparmio"], "sovraconsumo", "استهلاك مفرط."],
  ["\"parsimonia\" significa:", ["اقتصاد في الإنفاق", "بساطة", "مادية"], "اقتصاد في الإنفاق", "اقتصاد."],
  ["\"spreco\" significa:", ["هدر", "استدامة", "أخلاق"], "هدر", "هدر."]
]),

L(36, 'Lavoro e occupazione', [
  ["Manodopera", "قوى عاملة"], ["Occupazione", "توظيف"], ["Disoccupazione", "بطالة"], ["Salario", "أجر"],
  ["Stipendio", "راتب"], ["Benefit", "مزايا"], ["Sindacato", "نقابة"], ["Contrattazione collettiva", "تفاوض جماعي"],
  ["Produttività", "إنتاجية"], ["Contratto", "عقد"]
], [
  ["القوى العاملة ماهرة.", "La manodopera è qualificata."],
  ["البطالة تزداد.", "La disoccupazione sale."],
  ["النقابة تفاوض.", "Il sindacato negozia."],
  ["الإنتاجية ترتفع.", "La produttività aumenta."]
], [
  ["La ___ è qualificata.", ["manodopera", "disoccupazione", "produttività"], "manodopera", "قوى عاملة."],
  ["La ___ sale.", ["disoccupazione", "produttività", "occupazione"], "disoccupazione", "بطالة."],
  ["\"contrattazione collettiva\" significa:", ["تفاوض جماعي", "إنتاجية", "نقابة"], "تفاوض جماعي", "تفاوض جماعي."],
  ["\"stipendio\" significa:", ["راتب", "عقد", "مزايا"], "راتب", "راتب."]
]),

L(37, 'Sviluppo professionale', [
  ["Percorso di carriera", "مسار مهني"], ["Tutoraggio", "إرشاد"], ["Rete di contatti", "شبكة علاقات"], ["Aggiornamento delle competenze", "رفع المهارات"],
  ["Riqualificazione", "إعادة تأهيل"], ["Formazione continua", "تعليم مستمر"], ["Certificazione", "شهادة اعتماد"], ["Competenza", "كفاءة"],
  ["Esperienza", "خبرة"], ["Padronanza", "إتقان"]
], [
  ["المسار المهني واضح.", "Il percorso di carriera è chiaro."],
  ["الإرشاد مهم.", "Il tutoraggio è importante."],
  ["التعليم المستمر ضروري.", "La formazione continua è essenziale."],
  ["الإتقان يأتي بالممارسة.", "La padronanza viene con la pratica."]
], [
  ["Il ___ di carriera è chiaro.", ["percorso", "tutoraggio", "contatto"], "percorso", "مسار."],
  ["La ___ continua è essenziale.", ["formazione", "padronanza", "competenza"], "formazione", "تعليم."],
  ["\"riqualificazione\" significa:", ["إعادة تأهيل", "إتقان", "شهادة"], "إعادة تأهيل", "إعادة تأهيل."],
  ["\"padronanza\" significa:", ["إتقان", "خبرة", "كفاءة"], "إتقان", "إتقان."]
]),

L(38, 'Sistemi educativi', [
  ["Programma di studi", "منهج"], ["Pedagogia", "علم التربية"], ["Valutazione", "تقييم"], ["Alfabetizzazione", "محو الأمية"],
  ["Competenze matematiche", "مهارات حسابية"], ["Inclusione", "شمول"], ["Equità", "إنصاف"], ["Obbligo scolastico", "التعليم الإلزامي"],
  ["Standardizzato", "موحّد"], ["Esito", "نتيجة"]
], [
  ["المنهج محدَّث.", "Il programma di studi è aggiornato."],
  ["علم التربية مهم.", "La pedagogia è importante."],
  ["الشمول أولوية.", "L'inclusione è una priorità."],
  ["الإنصاف هدف.", "L'equità è un obiettivo."]
], [
  ["Il ___ di studi è aggiornato.", ["programma", "esito", "obbligo"], "programma", "منهج."],
  ["L'___ è una priorità.", ["inclusione", "esito", "valutazione"], "inclusione", "شمول."],
  ["\"pedagogia\" significa:", ["علم التربية", "منهج", "تقييم"], "علم التربية", "تربية."],
  ["\"alfabetizzazione\" significa:", ["محو الأمية", "إنصاف", "نتيجة"], "محو الأمية", "محو الأمية."]
]),

L(39, 'Apprendimento e insegnamento', [
  ["Acquisizione", "اكتساب"], ["Memorizzazione", "حفظ واسترجاع"], ["Metacognizione", "ما وراء المعرفة"], ["Supporto graduale", "دعم تدريجي"],
  ["Personalizzazione", "تفريد التعليم"], ["Formativo", "تكويني"], ["Sommativo", "ختامي"], ["Coinvolgimento", "تفاعل"],
  ["Motivazione", "دافع"], ["Autonomia", "استقلالية"]
], [
  ["اكتساب اللغة مهم.", "L'acquisizione linguistica è importante."],
  ["الحفظ يعتمد على الممارسة.", "La memorizzazione dipende dalla pratica."],
  ["الاستقلالية هدف تربوي.", "L'autonomia è un obiettivo educativo."],
  ["الدافع أساسي.", "La motivazione è fondamentale."]
], [
  ["L'___ linguistica è importante.", ["acquisizione", "motivazione", "autonomia"], "acquisizione", "اكتساب."],
  ["La ___ è fondamentale.", ["motivazione", "metacognizione", "valutazione"], "motivazione", "دافع."],
  ["\"metacognizione\" significa:", ["ما وراء المعرفة", "اكتساب", "تفاعل"], "ما وراء المعرفة", "ما وراء المعرفة."],
  ["\"sommativo\" si riferisce a una valutazione:", ["finale", "iniziale", "continua"], "finale", "ختامي."]
]),

L(40, 'Ricerca scientifica', [
  ["Ipotesi", "فرضية"], ["Metodologia", "منهجية"], ["Empirico", "تجريبي"], ["Revisione tra pari", "مراجعة الأقران"],
  ["Replicazione", "تكرار التجربة"], ["Validità", "صلاحية"], ["Affidabilità", "موثوقية"], ["Distorsione", "تحيز"],
  ["Significatività", "دلالة إحصائية"], ["Generalizzazione", "تعميم"]
], [
  ["الفرضية قابلة للاختبار.", "L'ipotesi è verificabile."],
  ["المنهجية دقيقة.", "La metodologia è rigorosa."],
  ["الصلاحية مهمة.", "La validità è importante."],
  ["الموثوقية أساسية.", "L'affidabilità è fondamentale."]
], [
  ["L'___ è verificabile.", ["ipotesi", "replicazione", "distorsione"], "ipotesi", "فرضية."],
  ["La ___ è importante.", ["validità", "replicazione", "generalizzazione"], "validità", "صلاحية."],
  ["\"empirico\" significa:", ["تجريبي", "نظري", "منهجي"], "تجريبي", "تجريبي."],
  ["\"distorsione\" (in statistica) significa:", ["تحيز", "دلالة", "تعميم"], "تحيز", "تحيز."]
]),

L(41, 'Scienza e scoperta', [
  ["Scoperta", "اكتشاف"], ["Innovazione", "ابتكار"], ["Svolta", "اختراق"], ["Paradigma", "نموذج معرفي"],
  ["Ipotesi", "فرضية"], ["Teoria", "نظرية"], ["Legge", "قانون علمي"], ["Esperimento", "تجربة"],
  ["Osservazione", "ملاحظة"], ["Falsificabilità", "قابلية الدحض"]
], [
  ["الاكتشاف مذهل.", "La scoperta è straordinaria."],
  ["الاختراق العلمي مهم.", "La svolta scientifica è significativa."],
  ["النظرية مثبتة.", "La teoria è dimostrata."],
  ["التجربة ناجحة.", "L'esperimento è riuscito."]
], [
  ["La ___ è straordinaria.", ["scoperta", "legge", "osservazione"], "scoperta", "اكتشاف."],
  ["L'___ è riuscito.", ["esperimento", "paradigma", "teoria"], "esperimento", "تجربة."],
  ["\"paradigma\" significa:", ["نموذج معرفي", "نظرية", "قانون"], "نموذج معرفي", "نموذج."],
  ["\"falsificabilità\" significa:", ["قابلية الدحض", "قابلية التكرار", "ملاحظة"], "قابلية الدحض", "قابلية الدحض."]
]),

L(42, 'Tecnologia e innovazione', [
  ["Dirompente", "مُربِك للسوق"], ["Automazione", "أتمتة"], ["Algoritmo", "خوارزمية"], ["Scalabilità", "قابلية التوسع"],
  ["Interoperabilità", "قابلية التشغيل البيني"], ["Cybersicurezza", "أمن سيبراني"], ["Crittografia", "تشفير"], ["Prototipo", "نموذج أولي"],
  ["Iterazione", "تكرار تحسيني"], ["Digitalizzazione", "رقمنة"]
], [
  ["الابتكار يغيّر الأسواق.", "L'innovazione dirompente cambia i mercati."],
  ["الأتمتة توفر الوقت.", "L'automazione fa risparmiare tempo."],
  ["التشفير مهم.", "La crittografia è importante."],
  ["التكرار يحسّن المنتج.", "L'iterazione migliora il prodotto."]
], [
  ["L'___ fa risparmiare tempo.", ["automazione", "iterazione", "crittografia"], "automazione", "أتمتة."],
  ["La ___ è importante.", ["crittografia", "digitalizzazione", "scalabilità"], "crittografia", "تشفير."],
  ["\"interoperabilità\" significa:", ["قابلية التشغيل البيني", "أتمتة", "تشفير"], "قابلية التشغيل البيني", "تشغيل بيني."],
  ["\"prototipo\" significa:", ["نموذج أولي", "خوارزمية", "تكرار"], "نموذج أولي", "نموذج أولي."]
]),

L(43, 'Intelligenza artificiale ed etica', [
  ["Intelligenza artificiale", "ذكاء اصطناعي"], ["Apprendimento automatico", "تعلم آلي"], ["Pregiudizio algoritmico", "تحيز خوارزمي"], ["Trasparenza", "شفافية"],
  ["Responsabilità", "مسؤولية / مساءلة"], ["Autonomia", "استقلالية"], ["Sorveglianza", "مراقبة"], ["Riservatezza", "خصوصية"],
  ["Etica", "أخلاقيات"], ["Regolamentazione", "تنظيم قانوني"]
], [
  ["الذكاء الاصطناعي يتطور.", "L'intelligenza artificiale si sviluppa."],
  ["التحيز الخوارزمي مشكلة.", "Il pregiudizio algoritmico è un problema."],
  ["الشفافية ضرورية.", "La trasparenza è necessaria."],
  ["التنظيم القانوني مطلوب.", "La regolamentazione è richiesta."]
], [
  ["Il ___ algoritmico è un problema.", ["pregiudizio", "apprendimento", "controllo"], "pregiudizio", "تحيز."],
  ["La ___ è richiesta.", ["regolamentazione", "sorveglianza", "autonomia"], "regolamentazione", "تنظيم."],
  ["\"sorveglianza\" significa:", ["مراقبة", "خصوصية", "أخلاق"], "مراقبة", "مراقبة."],
  ["\"apprendimento automatico\" significa:", ["تعلم آلي", "ذكاء اصطناعي", "أتمتة"], "تعلم آلي", "تعلم آلي."]
]),

L(44, 'Dati e privacy', [
  ["Dati", "بيانات"], ["Riservatezza", "خصوصية"], ["Consenso", "موافقة"], ["Anonimato", "إخفاء الهوية"],
  ["Profilazione", "تنميط"], ["Crittografia", "تشفير"], ["Violazione dei dati", "اختراق البيانات"], ["Normativa", "لوائح"],
  ["Trasparenza", "شفافية"], ["Titolare del trattamento", "مسؤول معالجة البيانات"]
], [
  ["الخصوصية مهمة.", "La riservatezza è importante."],
  ["الموافقة ضرورية.", "Il consenso è essenziale."],
  ["اختراق البيانات خطير.", "La violazione dei dati è grave."],
  ["التنظيم مطلوب.", "La normativa è necessaria."]
], [
  ["Il ___ è essenziale.", ["consenso", "anonimato", "dato"], "consenso", "موافقة."],
  ["La ___ dei dati è grave.", ["violazione", "profilazione", "normativa"], "violazione", "اختراق."],
  ["\"anonimato\" significa:", ["إخفاء الهوية", "خصوصية", "تنميط"], "إخفاء الهوية", "إخفاء الهوية."],
  ["\"profilazione\" significa:", ["تنميط", "تشفير", "موافقة"], "تنميط", "تنميط."]
]),

L(45, 'Cybersicurezza', [
  ["Cybersicurezza", "أمن سيبراني"], ["Firewall", "جدار حماية"], ["Crittografia", "تشفير"], ["Malware", "برمجيات خبيثة"],
  ["Phishing", "تصيّد احتيالي"], ["Violazione", "اختراق"], ["Vulnerabilità", "ثغرة"], ["Autenticazione", "مصادقة"],
  ["Minaccia", "تهديد"], ["Resilienza", "مرونة"]
], [
  ["الأمن السيبراني أولوية.", "La cybersicurezza è una priorità."],
  ["التشفير ضروري.", "La crittografia è essenziale."],
  ["الثغرة خطيرة.", "La vulnerabilità è grave."],
  ["التهديدات تتزايد.", "Le minacce aumentano."]
], [
  ["La ___ è una priorità.", ["cybersicurezza", "minaccia", "resilienza"], "cybersicurezza", "أمن سيبراني."],
  ["La ___ è essenziale.", ["crittografia", "violazione", "minaccia"], "crittografia", "تشفير."],
  ["\"vulnerabilità\" significa:", ["ثغرة", "تهديد", "اختراق"], "ثغرة", "ثغرة."],
  ["\"phishing\" significa:", ["تصيّد احتيالي", "تشفير", "مصادقة"], "تصيّد احتيالي", "تصيّد."]
])

);

/* ===== الدروس 46 - 70: مفردات متقدمة ===== */
window.LESSONS_IT_C1.push(

L(46, 'Giornalismo e stampa', [
  ["Giornalismo", "صحافة"], ["Obiettività", "موضوعية"], ["Pregiudizio", "تحيز"], ["Censura", "رقابة"],
  ["Propaganda", "دعاية"], ["Editoriale", "مقال افتتاحي"], ["Titolo", "عنوان"], ["Fonte", "مصدر"],
  ["Verifica", "تحقق"], ["Credibilità", "مصداقية"]
], [
  ["الصحافة مهمة.", "Il giornalismo è importante."],
  ["الموضوعية أساسية.", "L'obiettività è fondamentale."],
  ["الرقابة خطيرة.", "La censura è pericolosa."],
  ["المصداقية مهمة.", "La credibilità è importante."]
], [
  ["Il ___ è importante.", ["giornalismo", "pregiudizio", "titolo"], "giornalismo", "صحافة."],
  ["L'___ è fondamentale.", ["obiettività", "propaganda", "censura"], "obiettività", "موضوعية."],
  ["\"verifica\" significa:", ["تحقق", "مصداقية", "مصدر"], "تحقق", "تحقق."],
  ["\"editoriale\" significa:", ["مقال افتتاحي", "عنوان", "رقابة"], "مقال افتتاحي", "افتتاحية."]
]),

L(47, 'Disinformazione', [
  ["Disinformazione", "تضليل متعمّد"], ["Informazione errata", "معلومات خاطئة"], ["Propaganda", "دعاية"], ["Notizia falsa", "خبر كاذب"],
  ["Manipolazione", "تلاعب"], ["Pregiudizio", "تحيز"], ["Camera dell'eco", "غرفة صدى"], ["Bolla di filtraggio", "فقاعة الفلترة"],
  ["Verifica dei fatti", "التحقق من الوقائع"], ["Alfabetizzazione mediatica", "التربية الإعلامية"]
], [
  ["التضليل مشكلة.", "La disinformazione è un problema."],
  ["الدعاية خطيرة.", "La propaganda è pericolosa."],
  ["التلاعب يقوّض الثقة.", "La manipolazione mina la fiducia."],
  ["التحقق من الوقائع مهم.", "La verifica dei fatti è importante."]
], [
  ["La ___ è un problema.", ["disinformazione", "verifica", "fonte"], "disinformazione", "تضليل."],
  ["La ___ dei fatti è importante.", ["verifica", "bolla", "camera"], "verifica", "تحقق."],
  ["\"informazione errata\" significa:", ["معلومات خاطئة", "تضليل متعمّد", "دعاية"], "معلومات خاطئة", "خاطئة."],
  ["\"bolla di filtraggio\" significa:", ["فقاعة الفلترة", "غرفة صدى", "دعاية"], "فقاعة الفلترة", "فقاعة."]
]),

L(48, 'Social media', [
  ["Piattaforma", "منصة"], ["Coinvolgimento", "تفاعل"], ["Virale", "منتشر كالنار في الهشيم"], ["Influencer", "مؤثر"],
  ["Camera dell'eco", "غرفة صدى"], ["Bolla di filtraggio", "فقاعة الفلترة"], ["Anonimato", "إخفاء الهوية"], ["Troll", "مُستفز على الإنترنت"],
  ["Moderazione dei contenuti", "إدارة المحتوى"], ["Algoritmo", "خوارزمية"]
], [
  ["التفاعل عالٍ.", "Il coinvolgimento è alto."],
  ["الفيديو انتشر بسرعة.", "Il video è diventato virale."],
  ["غرف الصدى مشكلة.", "Le camere dell'eco sono un problema."],
  ["إدارة المحتوى ضرورية.", "La moderazione dei contenuti è necessaria."]
], [
  ["Il video è diventato ___.", ["virale", "anonimo", "algoritmico"], "virale", "منتشر."],
  ["La ___ dei contenuti è necessaria.", ["moderazione", "piattaforma", "bolla"], "moderazione", "إدارة."],
  ["\"troll\" significa:", ["مُستفز على الإنترنت", "مؤثر", "منصة"], "مُستفز على الإنترنت", "مستفز."],
  ["\"camera dell'eco\" significa:", ["غرفة صدى", "فقاعة الفلترة", "خوارزمية"], "غرفة صدى", "غرفة صدى."]
]),

L(49, 'Cinema e televisione', [
  ["Fotografia", "تصوير سينمائي"], ["Narrazione", "سرد"], ["Protagonista", "بطل"], ["Antagonista", "خصم"],
  ["Montaggio", "مونتاج"], ["Messa in scena", "إخراج مشهدي"], ["Colonna sonora", "موسيقى تصويرية"], ["Sceneggiatura", "سيناريو"],
  ["Documentario", "فيلم وثائقي"], ["Critica", "نقد"]
], [
  ["التصوير السينمائي مذهل.", "La fotografia è stupefacente."],
  ["السرد متماسك.", "La narrazione è coerente."],
  ["البطل معقد.", "Il protagonista è complesso."],
  ["النقد إيجابي.", "La critica è positiva."]
], [
  ["La ___ è stupefacente.", ["fotografia", "critica", "narrazione"], "fotografia", "تصوير."],
  ["La ___ è coerente.", ["narrazione", "colonna", "sceneggiatura"], "narrazione", "سرد."],
  ["\"protagonista\" significa:", ["بطل", "خصم", "ناقد"], "بطل", "بطل."],
  ["\"antagonista\" significa:", ["خصم", "بطل", "منتج"], "خصم", "خصم."]
]),

L(50, 'Letteratura e critica', [
  ["Letterario", "أدبي"], ["Canone", "قائمة الأعمال المرجعية"], ["Narrativa", "أدب سردي"], ["Metafora", "استعارة"],
  ["Simbolismo", "رمزية"], ["Ironia", "سخرية"], ["Satira", "هجاء"], ["Genere", "نوع أدبي"],
  ["Critica", "نقد"], ["Interpretazione", "تفسير"]
], [
  ["النقد الأدبي مهم.", "La critica letteraria è importante."],
  ["الاستعارة قوية.", "La metafora è efficace."],
  ["الرمزية عميقة.", "Il simbolismo è profondo."],
  ["التفسير ذاتي.", "L'interpretazione è soggettiva."]
], [
  ["La critica ___ è importante.", ["letteraria", "letterario", "letteratura"], "letteraria", "اتفاق المؤنث."],
  ["La ___ è efficace.", ["metafora", "satira", "ironia"], "metafora", "استعارة."],
  ["\"satira\" significa:", ["هجاء", "سخرية", "رمزية"], "هجاء", "هجاء."],
  ["\"canone\" significa:", ["قائمة الأعمال المرجعية", "نوع أدبي", "نقد"], "قائمة الأعمال المرجعية", "كانون."]
]),

L(51, 'Poesia e prosa', [
  ["Poesia", "شعر"], ["Prosa", "نثر"], ["Verso", "بيت شعري"], ["Strofa", "مقطع شعري"],
  ["Metro", "وزن"], ["Rima", "قافية"], ["Immagine poetica", "صورة شعرية"], ["Allitterazione", "جناس استهلالي"],
  ["Enjambement", "تدفق الأبيات"], ["Metafora", "استعارة"]
], [
  ["الشعر فن.", "La poesia è un'arte."],
  ["النثر سردي.", "La prosa è narrativa."],
  ["القافية مهمة.", "La rima è importante."],
  ["الصورة الشعرية حية.", "L'immagine poetica è vivida."]
], [
  ["La ___ è un'arte.", ["poesia", "prosa", "rima"], "poesia", "شعر."],
  ["La ___ è narrativa.", ["prosa", "strofa", "metro"], "prosa", "نثر."],
  ["\"allitterazione\" significa:", ["جناس استهلالي", "قافية", "وزن"], "جناس استهلالي", "جناس."],
  ["\"strofa\" significa:", ["مقطع شعري", "بيت شعري", "قافية"], "مقطع شعري", "مقطع."]
]),

L(52, 'Arte ed estetica', [
  ["Estetico", "جمالي"], ["Contemporaneo", "معاصر"], ["Astratto", "تجريدي"], ["Realismo", "واقعية"],
  ["Cubismo", "تكعيبية"], ["Surrealismo", "سريالية"], ["Installazione", "عمل تركيبي"], ["Capolavoro", "تحفة فنية"],
  ["Mostra", "معرض"], ["Curatore", "قيّم المعرض"]
], [
  ["الفن التجريدي جميل.", "L'arte astratta è bella."],
  ["المعرض مثير للاهتمام.", "La mostra è interessante."],
  ["التحفة الفنية رائعة.", "Il capolavoro è meraviglioso."],
  ["الفن المعاصر مهم.", "L'arte contemporanea è importante."]
], [
  ["L'arte ___ è bella.", ["astratta", "astratto", "astrazione"], "astratta", "اتفاق المؤنث."],
  ["Il ___ è meraviglioso.", ["capolavoro", "curatore", "cubismo"], "capolavoro", "تحفة."],
  ["\"surrealismo\" significa:", ["سريالية", "تكعيبية", "واقعية"], "سريالية", "سريالية."],
  ["\"curatore\" significa:", ["قيّم المعرض", "فنان", "زائر"], "قيّم المعرض", "قيّم."]
]),

L(53, 'Musica e spettacolo', [
  ["Orchestra", "أوركسترا"], ["Compositore", "ملحّن"], ["Direttore d'orchestra", "قائد الأوركسترا"], ["Sinfonia", "سيمفونية"],
  ["Improvvisazione", "ارتجال"], ["Armonia", "تناغم"], ["Melodia", "لحن"], ["Ritmo", "إيقاع"],
  ["Acustica", "صوتيات"], ["Esecuzione", "أداء"]
], [
  ["الأوركسترا تعزف.", "L'orchestra suona."],
  ["الملحّن مشهور.", "Il compositore è famoso."],
  ["الارتجال أساسي في الجاز.", "L'improvvisazione è fondamentale nel jazz."],
  ["الأداء رائع.", "L'esecuzione è stupenda."]
], [
  ["L'___ suona.", ["orchestra", "armonia", "melodia"], "orchestra", "أوركسترا."],
  ["L'___ è fondamentale nel jazz.", ["improvvisazione", "acustica", "sinfonia"], "improvvisazione", "ارتجال."],
  ["\"armonia\" significa:", ["تناغم", "لحن", "إيقاع"], "تناغم", "تناغم."],
  ["\"acustica\" significa:", ["صوتيات", "أداء", "لحن"], "صوتيات", "صوتيات."]
]),

L(54, 'Architettura e design', [
  ["Architettura", "عمارة"], ["Estetica", "جماليات"], ["Funzionalità", "وظيفية"], ["Sostenibilità", "استدامة"],
  ["Urbanistica", "تخطيط عمراني"], ["Infrastruttura", "بنية تحتية"], ["Facciata", "واجهة"], ["Strutturale", "إنشائي"],
  ["Ristrutturazione", "تجديد"], ["Conservazione", "حفظ وترميم"]
], [
  ["العمارة الحديثة مهمة.", "L'architettura moderna è importante."],
  ["الوظيفية أساسية.", "La funzionalità è fondamentale."],
  ["الاستدامة أولوية.", "La sostenibilità è una priorità."],
  ["الحفظ ضروري.", "La conservazione è essenziale."]
], [
  ["L'___ moderna è importante.", ["architettura", "facciata", "ristrutturazione"], "architettura", "عمارة."],
  ["La ___ è fondamentale.", ["funzionalità", "facciata", "infrastruttura"], "funzionalità", "وظيفية."],
  ["\"facciata\" significa:", ["واجهة", "عمارة", "تجديد"], "واجهة", "واجهة."],
  ["\"urbanistica\" significa:", ["تخطيط عمراني", "حفظ", "تجديد"], "تخطيط عمراني", "تخطيط عمراني."]
]),

L(55, 'Ambiente e clima', [
  ["Sostenibilità", "استدامة"], ["Biodiversità", "تنوع حيوي"], ["Ecosistema", "نظام بيئي"], ["Emissione", "انبعاث"],
  ["Impronta di carbonio", "بصمة كربونية"], ["Rinnovabile", "متجدد"], ["Tutela", "حماية"], ["Clima", "مناخ"],
  ["Mitigazione", "تخفيف"], ["Adattamento", "تكيّف"]
], [
  ["الاستدامة مهمة.", "La sostenibilità è importante."],
  ["التنوع الحيوي في خطر.", "La biodiversità è a rischio."],
  ["الانبعاثات تزداد.", "Le emissioni aumentano."],
  ["التخفيف ضروري.", "La mitigazione è essenziale."]
], [
  ["La ___ è a rischio.", ["biodiversità", "mitigazione", "tutela"], "biodiversità", "تنوع حيوي."],
  ["Le ___ aumentano.", ["emissioni", "emissione", "mitigazioni"], "emissioni", "جمع."],
  ["\"mitigazione\" significa:", ["تخفيف", "تكيّف", "استدامة"], "تخفيف", "تخفيف."],
  ["\"adattamento\" significa:", ["تكيّف", "تخفيف", "حماية"], "تكيّف", "تكيّف."]
]),

L(56, 'Energia e transizione', [
  ["Fonti rinnovabili", "مصادر متجددة"], ["Combustibile fossile", "وقود أحفوري"], ["Emissioni", "انبعاثات"], ["Rete elettrica", "شبكة كهربائية"],
  ["Efficienza", "كفاءة"], ["Transizione", "تحوّل"], ["Decarbonizzazione", "إزالة الكربون"], ["Solare", "شمسي"],
  ["Eolico", "رياحي"], ["Fabbisogno energetico", "احتياج الطاقة"]
], [
  ["الطاقة المتجددة تنمو.", "Le energie rinnovabili crescono."],
  ["الانبعاثات مشكلة.", "Le emissioni sono un problema."],
  ["التحول الطاقي ضروري.", "La transizione energetica è essenziale."],
  ["الكفاءة مهمة.", "L'efficienza è importante."]
], [
  ["La ___ energetica è essenziale.", ["transizione", "efficienza", "rete"], "transizione", "تحول."],
  ["L'___ è importante.", ["efficienza", "emissione", "decarbonizzazione"], "efficienza", "كفاءة."],
  ["\"decarbonizzazione\" significa:", ["إزالة الكربون", "انبعاثات", "كفاءة"], "إزالة الكربون", "إزالة الكربون."],
  ["\"eolico\" significa:", ["رياحي", "شمسي", "أحفوري"], "رياحي", "رياحي."]
]),

L(57, 'Sostenibilità e società', [
  ["Resilienza", "مرونة"], ["Economia circolare", "اقتصاد دائري"], ["Conservazione", "حفظ"], ["Gestione responsabile", "إدارة مسؤولة"],
  ["Impronta", "بصمة"], ["Equità", "إنصاف"], ["Governance", "حوكمة"], ["Trasparenza", "شفافية"],
  ["Sviluppo sostenibile", "تنمية مستدامة"], ["Rifiuti", "نفايات"]
], [
  ["الاستدامة أساس.", "La sostenibilità è fondamentale."],
  ["الاقتصاد الدائري بديل.", "L'economia circolare è un'alternativa."],
  ["المرونة مطلوبة.", "La resilienza è richiesta."],
  ["الإنصاف هدف.", "L'equità è un obiettivo."]
], [
  ["L'economia ___ è un'alternativa.", ["circolare", "rinnovabile", "equa"], "circolare", "دائري."],
  ["La ___ è richiesta.", ["resilienza", "impronta", "governance"], "resilienza", "مرونة."],
  ["\"rifiuti\" significa:", ["نفايات", "بصمة", "إنصاف"], "نفايات", "نفايات."],
  ["\"equità\" significa:", ["إنصاف", "استدامة", "شفافية"], "إنصاف", "إنصاف."]
]),

L(58, 'Salute pubblica', [
  ["Epidemiologia", "علم الأوبئة"], ["Pandemia", "جائحة"], ["Vaccinazione", "تطعيم"], ["Immunità", "مناعة"],
  ["Prevalenza", "معدل الانتشار"], ["Incidenza", "معدل الحدوث"], ["Mortalità", "وفيات"], ["Morbilità", "اعتلال"],
  ["Prevenzione", "وقاية"], ["Screening", "فحص مبكر"]
], [
  ["علم الأوبئة مهم.", "L'epidemiologia è importante."],
  ["التطعيم ضروري.", "La vaccinazione è essenziale."],
  ["الوقاية أساس.", "La prevenzione è fondamentale."],
  ["الفحص المبكر مهم.", "Lo screening precoce è importante."]
], [
  ["La ___ è essenziale.", ["vaccinazione", "mortalità", "prevalenza"], "vaccinazione", "تطعيم."],
  ["La ___ è fondamentale.", ["prevenzione", "incidenza", "morbilità"], "prevenzione", "وقاية."],
  ["\"mortalità\" significa:", ["وفيات", "اعتلال", "انتشار"], "وفيات", "وفيات."],
  ["\"screening\" significa:", ["فحص مبكر", "وقاية", "مناعة"], "فحص مبكر", "فحص."]
]),

L(59, 'Bioetica e medicina', [
  ["Bioetica", "أخلاقيات طبية حيوية"], ["Consenso informato", "موافقة مستنيرة"], ["Autonomia", "استقلالية"], ["Beneficenza", "الإحسان"],
  ["Non maleficenza", "عدم الإضرار"], ["Giustizia", "عدالة"], ["Palliativo", "تلطيفي"], ["Malato terminale", "مريض في مرحلة نهائية"],
  ["Trapianto", "زراعة أعضاء"], ["Eutanasia", "قتل رحيم"]
], [
  ["أخلاقيات الطب مهمة.", "La bioetica è importante."],
  ["الموافقة المستنيرة ضرورية.", "Il consenso informato è essenziale."],
  ["الاستقلالية حق.", "L'autonomia è un diritto."],
  ["الرعاية التلطيفية إنسانية.", "Le cure palliative sono umane."]
], [
  ["Il consenso ___ è essenziale.", ["informato", "informata", "informazione"], "informato", "موافقة مستنيرة."],
  ["Le cure ___ sono umane.", ["palliative", "terminali", "autonome"], "palliative", "تلطيفية."],
  ["\"trapianto\" significa:", ["زراعة أعضاء", "قتل رحيم", "رعاية"], "زراعة أعضاء", "زراعة."],
  ["\"eutanasia\" significa:", ["قتل رحيم", "زراعة", "إحسان"], "قتل رحيم", "قتل رحيم."]
]),

L(60, 'Salute mentale', [
  ["Benessere", "رفاهية"], ["Resilienza", "مرونة نفسية"], ["Ansia", "قلق"], ["Depressione", "اكتئاب"],
  ["Terapia", "علاج"], ["Stigma", "وصمة"], ["Sensibilizzazione", "توعية"], ["Sostegno", "دعم"],
  ["Mindfulness", "يقظة ذهنية"], ["Gestione dello stress", "إدارة الضغوط"]
], [
  ["الصحة النفسية مهمة.", "La salute mentale è importante."],
  ["التوعية تزداد.", "La sensibilizzazione cresce."],
  ["الوصمة مشكلة.", "Lo stigma è un problema."],
  ["العلاج فعّال.", "La terapia è efficace."]
], [
  ["La salute ___ è importante.", ["mentale", "mente", "mentalità"], "mentale", "صحة نفسية."],
  ["Lo ___ è un problema.", ["stigma", "sostegno", "benessere"], "stigma", "وصمة."],
  ["\"resilienza\" significa:", ["مرونة نفسية", "قلق", "اكتئاب"], "مرونة نفسية", "مرونة."],
  ["\"mindfulness\" significa:", ["يقظة ذهنية", "وصمة", "دعم"], "يقظة ذهنية", "يقظة ذهنية."]
]),

L(61, 'Migrazione', [
  ["Migrazione", "هجرة"], ["Immigrato", "مهاجر وافد"], ["Rifugiato", "لاجئ"], ["Asilo", "لجوء"],
  ["Integrazione", "اندماج"], ["Assimilazione", "انصهار"], ["Diaspora", "شتات"], ["Xenofobia", "رهاب الأجانب"],
  ["Multiculturalismo", "تعدد ثقافي"], ["Cittadinanza", "مواطنة / جنسية"]
], [
  ["الهجرة ظاهرة عالمية.", "La migrazione è un fenomeno globale."],
  ["اللاجئون يحتاجون إلى حماية.", "I rifugiati hanno bisogno di protezione."],
  ["الاندماج مهم.", "L'integrazione è importante."],
  ["المواطنة حق.", "La cittadinanza è un diritto."]
], [
  ["La ___ è un fenomeno globale.", ["migrazione", "diaspora", "xenofobia"], "migrazione", "هجرة."],
  ["I ___ hanno bisogno di protezione.", ["rifugiati", "rifugiato", "rifugio"], "rifugiati", "جمع."],
  ["\"diaspora\" significa:", ["شتات", "اندماج", "هجرة"], "شتات", "شتات."],
  ["\"xenofobia\" significa:", ["رهاب الأجانب", "تعدد ثقافي", "انصهار"], "رهاب الأجانب", "رهاب الأجانب."]
]),

L(62, 'Globalizzazione e sviluppo', [
  ["Globalizzazione", "عولمة"], ["Sviluppo", "تنمية"], ["Disuguaglianza", "عدم مساواة"], ["Sostenibilità", "استدامة"],
  ["Mercato emergente", "سوق ناشئ"], ["Catena di approvvigionamento", "سلسلة التوريد"], ["Delocalizzazione", "نقل الإنتاج للخارج"], ["Interdipendenza", "ترابط متبادل"],
  ["Commercio equo", "تجارة عادلة"], ["Aiuti", "مساعدات"]
], [
  ["العولمة تؤثر في الاقتصاد.", "La globalizzazione influenza l'economia."],
  ["التنمية المستدامة هدف.", "Lo sviluppo sostenibile è un obiettivo."],
  ["عدم المساواة مشكلة.", "La disuguaglianza è un problema."],
  ["سلسلة التوريد معقدة.", "La catena di approvvigionamento è complessa."]
], [
  ["La ___ influenza l'economia.", ["globalizzazione", "delocalizzazione", "interdipendenza"], "globalizzazione", "عولمة."],
  ["La ___ è un problema.", ["disuguaglianza", "sviluppo", "aiuto"], "disuguaglianza", "عدم مساواة."],
  ["\"interdipendenza\" significa:", ["ترابط متبادل", "تنمية", "مساعدات"], "ترابط متبادل", "ترابط."],
  ["\"delocalizzazione\" significa:", ["نقل الإنتاج للخارج", "عولمة", "تجارة"], "نقل الإنتاج للخارج", "نقل الإنتاج."]
]),

L(63, 'Disuguaglianza sociale', [
  ["Disuguaglianza", "عدم مساواة"], ["Divario", "فجوة"], ["Divario di ricchezza", "فجوة الثروة"], ["Emarginazione", "تهميش"],
  ["Privilegio", "امتياز"], ["Discriminazione", "تمييز"], ["Inclusione", "شمول"], ["Equità", "إنصاف"],
  ["Mobilità sociale", "حراك اجتماعي"], ["Povertà", "فقر"]
], [
  ["عدم المساواة يزداد.", "La disuguaglianza aumenta."],
  ["الفجوة واسعة.", "Il divario è ampio."],
  ["الشمول مهم.", "L'inclusione è importante."],
  ["الحراك الاجتماعي صعب.", "La mobilità sociale è difficile."]
], [
  ["La ___ aumenta.", ["disuguaglianza", "inclusione", "mobilità"], "disuguaglianza", "عدم مساواة."],
  ["La mobilità ___ è difficile.", ["sociale", "sociali", "società"], "sociale", "حراك اجتماعي."],
  ["\"divario\" significa:", ["فجوة", "شمول", "امتياز"], "فجوة", "فجوة."],
  ["\"emarginazione\" significa:", ["تهميش", "تمييز", "فقر"], "تهميش", "تهميش."]
]),

L(64, 'Urbanizzazione', [
  ["Urbanizzazione", "تحضّر"], ["Infrastruttura", "بنية تحتية"], ["Congestione", "ازدحام"], ["Sostenibilità", "استدامة"],
  ["Metropoli", "مدينة كبرى"], ["Città intelligente", "مدينة ذكية"], ["Trasporto pubblico", "نقل عام"], ["Edilizia abitativa", "إسكان"],
  ["Verde urbano", "مساحات خضراء"], ["Gentrificazione", "تجديد حضري"]
], [
  ["التحضر يزداد.", "L'urbanizzazione aumenta."],
  ["الازدحام مشكلة.", "La congestione è un problema."],
  ["المساحات الخضراء مهمة.", "Il verde urbano è importante."],
  ["الإسكان تحدٍّ.", "L'edilizia abitativa è una sfida."]
], [
  ["L'___ aumenta.", ["urbanizzazione", "congestione", "metropoli"], "urbanizzazione", "تحضر."],
  ["La ___ è un problema.", ["congestione", "infrastruttura", "sostenibilità"], "congestione", "ازدحام."],
  ["\"gentrificazione\" significa:", ["تجديد حضري", "تحضّر", "ازدحام"], "تجديد حضري", "تجديد حضري."],
  ["\"trasporto pubblico\" significa:", ["نقل عام", "إسكان", "بنية تحتية"], "نقل عام", "نقل عام."]
]),

L(65, 'Cultura e identità', [
  ["Identità", "هوية"], ["Cultura", "ثقافة"], ["Patrimonio", "تراث"], ["Diversità", "تنوع"],
  ["Multiculturalismo", "تعدد ثقافي"], ["Assimilazione", "انصهار"], ["Appartenenza", "انتماء"], ["Tradizione", "تقليد"],
  ["Globalizzazione", "عولمة"], ["Ibridazione", "تهجين"]
], [
  ["الهوية مهمة.", "L'identità è importante."],
  ["التراث يجب حمايته.", "Il patrimonio va protetto."],
  ["التنوع قوة.", "La diversità è una forza."],
  ["الانتماء أساسي.", "L'appartenenza è fondamentale."]
], [
  ["L'___ è importante.", ["identità", "tradizione", "ibridazione"], "identità", "هوية."],
  ["Il ___ va protetto.", ["patrimonio", "appartenenza", "diversità"], "patrimonio", "تراث."],
  ["\"appartenenza\" significa:", ["انتماء", "تراث", "هوية"], "انتماء", "انتماء."],
  ["\"ibridazione\" significa:", ["تهجين", "تعدد", "انصهار"], "تهجين", "تهجين."]
]),

L(66, 'Lingua e comunicazione', [
  ["Linguistica", "لسانيات"], ["Semantica", "علم الدلالة"], ["Pragmatica", "تداولية"], ["Sintassi", "نحو"],
  ["Fonologia", "علم الأصوات الوظيفي"], ["Discorso", "خطاب"], ["Registro", "مستوى لغوي"], ["Sfumatura", "فارق دقيق"],
  ["Connotazione", "دلالة ضمنية"], ["Denotazione", "دلالة صريحة"]
], [
  ["اللسانيات تدرس اللغة.", "La linguistica studia la lingua."],
  ["علم الدلالة مهم.", "La semantica è importante."],
  ["التداولية تدرس الاستعمال.", "La pragmatica studia l'uso."],
  ["الخطاب يحدد المعنى.", "Il discorso determina il significato."]
], [
  ["La ___ studia la lingua.", ["linguistica", "semantica", "sintassi"], "linguistica", "لسانيات."],
  ["La ___ studia l'uso.", ["pragmatica", "fonologia", "denotazione"], "pragmatica", "تداولية."],
  ["\"connotazione\" significa:", ["دلالة ضمنية", "دلالة صريحة", "مستوى لغوي"], "دلالة ضمنية", "ضمنية."],
  ["\"registro\" significa:", ["مستوى لغوي", "خطاب", "نحو"], "مستوى لغوي", "مستوى لغوي."]
]),

L(67, 'Viaggi ed esplorazione', [
  ["Spedizione", "بعثة"], ["Itinerario", "خط سير"], ["Traversata", "رحلة بحرية"], ["Pellegrinaggio", "رحلة حج"],
  ["Esplorazione", "استكشاف"], ["Viaggio zaino in spalla", "سفر بالحقيبة"], ["Souvenir", "تذكار"], ["Destinazione", "وجهة"],
  ["Ospitalità", "ضيافة"], ["Immersione culturale", "انغماس ثقافي"]
], [
  ["البعثة انطلقت.", "La spedizione è partita."],
  ["الرحلة البحرية طويلة.", "La traversata è lunga."],
  ["الضيافة رائعة.", "L'ospitalità è meravigliosa."],
  ["الانغماس الثقافي مفيد.", "L'immersione culturale è utile."]
], [
  ["La ___ è partita.", ["spedizione", "traversata", "destinazione"], "spedizione", "بعثة."],
  ["La ___ è lunga.", ["traversata", "ospitalità", "esplorazione"], "traversata", "رحلة بحرية."],
  ["\"itinerario\" significa:", ["خط سير", "تذكار", "وجهة"], "خط سير", "خط سير."],
  ["\"ospitalità\" significa:", ["ضيافة", "استكشاف", "بعثة"], "ضيافة", "ضيافة."]
]),

L(68, 'Sport e competizione', [
  ["Campionato", "بطولة دوري"], ["Torneo", "دورة"], ["Qualificazione", "تأهل"], ["Eliminazione", "إقصاء"],
  ["Arbitro", "حكم"], ["Sponsorizzazione", "رعاية"], ["Approvazione pubblica", "تأييد"], ["Prestazione", "أداء"],
  ["Traguardo", "إنجاز"], ["Sportività", "روح رياضية"]
], [
  ["البطولة تبدأ غداً.", "Il campionato inizia domani."],
  ["التأهل صعب.", "La qualificazione è difficile."],
  ["الرعاية مهمة.", "La sponsorizzazione è importante."],
  ["الروح الرياضية أساسية.", "La sportività è fondamentale."]
], [
  ["Il ___ inizia domani.", ["campionato", "arbitro", "traguardo"], "campionato", "بطولة."],
  ["La ___ è fondamentale.", ["sportività", "sponsorizzazione", "prestazione"], "sportività", "روح رياضية."],
  ["\"eliminazione\" significa:", ["إقصاء", "تأهل", "بطولة"], "إقصاء", "إقصاء."],
  ["\"traguardo\" significa:", ["إنجاز", "رعاية", "أداء"], "إنجاز", "إنجاز."]
]),

L(69, 'Volontariato', [
  ["Volontariato", "عمل تطوعي"], ["Beneficenza", "عمل خيري"], ["Filantropia", "فعل الخير"], ["Sensibilizzazione", "توعية"],
  ["Attivismo", "نشاط"], ["Servizio alla comunità", "خدمة مجتمعية"], ["Raccolta fondi", "جمع تبرعات"], ["Coinvolgimento sociale", "تواصل مجتمعي"],
  ["Impatto", "أثر"], ["Sostenibilità", "استدامة"]
], [
  ["التطوع مهم.", "Il volontariato è importante."],
  ["العمل الخيري يحدث أثراً.", "La filantropia ha un impatto."],
  ["التوعية تدعم الحقوق.", "La sensibilizzazione sostiene i diritti."],
  ["الاستدامة أساسية.", "La sostenibilità è fondamentale."]
], [
  ["Il ___ è importante.", ["volontariato", "impatto", "attivismo"], "volontariato", "تطوع."],
  ["La ___ ha un impatto.", ["filantropia", "raccolta", "sostenibilità"], "filantropia", "عمل خيري."],
  ["\"raccolta fondi\" significa:", ["جمع تبرعات", "أثر", "نشاط"], "جمع تبرعات", "جمع تبرعات."],
  ["\"beneficenza\" significa:", ["عمل خيري", "توعية", "تطوع"], "عمل خيري", "عمل خيري."]
]),

L(70, 'Diversità e inclusione', [
  ["Diversità", "تنوع"], ["Inclusione", "شمول"], ["Equità", "إنصاف"], ["Appartenenza", "انتماء"],
  ["Rappresentanza", "تمثيل"], ["Emarginazione", "تهميش"], ["Pregiudizio", "تحيز مسبق"], ["Privilegio", "امتياز"],
  ["Accessibilità", "إمكانية الوصول"], ["Accomodamento ragionevole", "تيسير معقول"]
], [
  ["التنوع قوة.", "La diversità è una forza."],
  ["الشمول أساسي.", "L'inclusione è essenziale."],
  ["الإنصاف هدف.", "L'equità è un obiettivo."],
  ["التمثيل مهم.", "La rappresentanza è importante."]
], [
  ["La ___ è una forza.", ["diversità", "emarginazione", "privilegio"], "diversità", "تنوع."],
  ["L'___ è essenziale.", ["inclusione", "emarginazione", "pregiudizio"], "inclusione", "شمول."],
  ["\"accessibilità\" significa:", ["إمكانية الوصول", "تمثيل", "تيسير"], "إمكانية الوصول", "إمكانية الوصول."],
  ["\"rappresentanza\" significa:", ["تمثيل", "إنصاف", "امتياز"], "تمثيل", "تمثيل."]
])

);

/* ===== الدروس 71 - 90: مهارات متقدمة ===== */
window.LESSONS_IT_C1.push(

L(71, 'Scrittura accademica: struttura', [
  ["Tesi", "أطروحة"], ["Introduzione", "مقدمة"], ["Corpo del testo", "متن"], ["Conclusione", "خاتمة"],
  ["Argomentazione", "حجاج"], ["Prova", "دليل"], ["Coerenza", "تماسك"], ["Coesione", "ترابط"],
  ["Struttura", "هيكل"], ["Quadro teorico", "إطار نظري"]
], [
  ["المقدمة تعرض الأطروحة.", "L'introduzione presenta la tesi."],
  ["الحجة تحتاج إلى دليل.", "L'argomentazione richiede delle prove."],
  ["التماسك مهم.", "La coerenza è importante."],
  ["الخاتمة تلخّص.", "La conclusione riassume."]
], [
  ["L'introduzione presenta la ___.", ["tesi", "prova", "conclusione"], "tesi", "أطروحة."],
  ["L'argomentazione richiede delle ___.", ["prove", "tesi", "strutture"], "prove", "أدلة."],
  ["\"coerenza\" significa:", ["تماسك", "ترابط", "هيكل"], "تماسك", "تماسك."],
  ["\"quadro teorico\" significa:", ["إطار نظري", "متن", "مقدمة"], "إطار نظري", "إطار نظري."]
]),

L(72, 'Argomentazione e ragionamento', [
  ["Argomento", "حجة"], ["Premessa", "مقدمة منطقية"], ["Conclusione", "نتيجة"], ["Inferenza", "استنتاج"],
  ["Logica", "منطق"], ["Validità", "صلاحية"], ["Solidità", "سلامة الحجة"], ["Fallacia", "مغالطة"],
  ["Prova", "دليل"], ["Ragionamento", "استدلال"]
], [
  ["الحجة صحيحة.", "L'argomento è valido."],
  ["الاستنتاج منطقي.", "L'inferenza è logica."],
  ["المغالطة خطأ.", "La fallacia è un errore."],
  ["الدليل يدعم الحجة.", "La prova sostiene l'argomento."]
], [
  ["L'argomento è ___.", ["valido", "premessa", "logica"], "valido", "صحيحة."],
  ["La ___ è un errore.", ["fallacia", "premessa", "inferenza"], "fallacia", "مغالطة."],
  ["\"premessa\" significa:", ["مقدمة منطقية", "نتيجة", "دليل"], "مقدمة منطقية", "مقدمة منطقية."],
  ["\"solidità\" (di un argomento) significa:", ["سلامة الحجة", "صلاحية", "مغالطة"], "سلامة الحجة", "سلامة."]
]),

L(73, 'Controargomentazione', [
  ["Controargomento", "حجة مضادة"], ["Confutazione", "دحض"], ["Confutare", "يدحض"], ["Concedere", "يسلّم بـ"],
  ["Riconoscere", "يعترف بـ"], ["Alternativa", "بديل"], ["Prospettiva", "منظور"], ["Sfumatura", "فارق دقيق"],
  ["Compromesso", "حل وسط"], ["Punto debole", "نقطة ضعف"]
], [
  ["الحجة المضادة قوية.", "Il controargomento è forte."],
  ["الدحض مقنع.", "La confutazione è convincente."],
  ["أسلّم بهذه النقطة.", "Concedo questo punto."],
  ["المنظور مختلف.", "La prospettiva è diversa."]
], [
  ["Il ___ è forte.", ["controargomento", "compromesso", "punto"], "controargomento", "حجة مضادة."],
  ["La ___ è convincente.", ["confutazione", "alternativa", "sfumatura"], "confutazione", "دحض."],
  ["\"confutare\" significa:", ["يدحض", "يسلّم", "يقدّم"], "يدحض", "يدحض."],
  ["\"concedere\" (un punto) significa:", ["يسلّم بـ", "يدحض", "يرفض"], "يسلّم بـ", "يسلّم."]
]),

L(74, 'Citazioni e fonti', [
  ["Citazione", "اقتباس / استشهاد"], ["Riferimento", "مرجع"], ["Prova", "دليل"], ["Fonte", "مصدر"],
  ["Plagio", "انتحال"], ["Parafrasi", "إعادة صياغة"], ["Virgolette", "علامات اقتباس"], ["Bibliografia", "قائمة المراجع"],
  ["Fonte primaria", "مصدر أولي"], ["Fonte secondaria", "مصدر ثانوي"]
], [
  ["الاستشهاد ضروري.", "La citazione è necessaria."],
  ["المصدر موثوق.", "La fonte è affidabile."],
  ["الانتحال ممنوع.", "Il plagio è vietato."],
  ["إعادة الصياغة مهارة.", "La parafrasi è una competenza."]
], [
  ["Il ___ è vietato.", ["plagio", "riferimento", "fonte"], "plagio", "انتحال."],
  ["La ___ è affidabile.", ["fonte", "citazione", "parafrasi"], "fonte", "مصدر."],
  ["\"bibliografia\" significa:", ["قائمة المراجع", "اقتباس", "مصدر"], "قائمة المراجع", "مراجع."],
  ["\"parafrasi\" significa:", ["إعادة صياغة", "اقتباس", "انتحال"], "إعادة صياغة", "إعادة صياغة."]
]),

L(75, 'Riassumere e parafrasare', [
  ["Riassumere", "يلخّص"], ["Parafrasare", "يعيد الصياغة"], ["Condensare", "يكثّف"], ["Sintesi", "ملخّص"],
  ["Abstract", "مستخلص"], ["Nucleo", "جوهر"], ["Punti chiave", "نقاط رئيسية"], ["Concisione", "إيجاز"],
  ["Fedeltà", "أمانة"], ["Attribuzione", "نسبة إلى المصدر"]
], [
  ["لخّص النص.", "Riassumi il testo."],
  ["أعد صياغة الفكرة.", "Parafrasa l'idea."],
  ["الملخّص موجز.", "La sintesi è concisa."],
  ["النسبة إلى المصدر مهمة.", "L'attribuzione è importante."]
], [
  ["___ il testo.", ["Riassumi", "Parafrasa", "Cita"], "Riassumi", "لخّص."],
  ["La ___ è importante.", ["attribuzione", "sintesi", "concisione"], "attribuzione", "نسبة."],
  ["\"concisione\" significa:", ["إيجاز", "أمانة", "جوهر"], "إيجاز", "إيجاز."],
  ["\"punti chiave\" significa:", ["نقاط رئيسية", "مستخلص", "مراجع"], "نقاط رئيسية", "نقاط رئيسية."]
]),

L(76, 'Analisi critica', [
  ["Critico", "نقدي"], ["Analizzare", "يحلل"], ["Valutare", "يقيّم"], ["Sintetizzare", "يركّب"],
  ["Presupposto", "افتراض مسبق"], ["Pregiudizio", "تحيز"], ["Prova", "دليل"], ["Interpretazione", "تفسير"],
  ["Quadro di riferimento", "إطار مرجعي"], ["Prospettiva", "منظور"]
], [
  ["التحليل النقدي مهم.", "L'analisi critica è importante."],
  ["علينا تقييم الأدلة.", "Dobbiamo valutare le prove."],
  ["الافتراضات يجب فحصها.", "I presupposti vanno esaminati."],
  ["التفسير مهم.", "L'interpretazione è importante."]
], [
  ["L'analisi ___ è importante.", ["critica", "critico", "criticare"], "critica", "اتفاق."],
  ["Dobbiamo ___ le prove.", ["valutare", "valutazione", "valutato"], "valutare", "يقيّم."],
  ["\"presupposto\" significa:", ["افتراض مسبق", "تحيز", "دليل"], "افتراض مسبق", "افتراض."],
  ["\"sintetizzare\" significa:", ["يركّب", "يحلل", "يقيّم"], "يركّب", "يركّب."]
]),

L(77, 'Sintesi e integrazione', [
  ["Sintesi", "تركيب"], ["Integrazione", "دمج"], ["Coesione", "ترابط"], ["Coerenza", "تماسك"],
  ["Interdisciplinare", "متعدد التخصصات"], ["Transdisciplinare", "عابر للتخصصات"], ["Quadro", "إطار"], ["Modello", "نموذج"],
  ["Paradigma", "نموذج معرفي"], ["Concetto", "مفهوم"]
], [
  ["التركيب مهم.", "La sintesi è importante."],
  ["الدمج يخلق قيمة.", "L'integrazione crea valore."],
  ["الترابط أساسي.", "La coesione è essenziale."],
  ["الإطار متعدد التخصصات.", "Il quadro è interdisciplinare."]
], [
  ["La ___ è importante.", ["sintesi", "coesione", "coerenza"], "sintesi", "تركيب."],
  ["L'___ crea valore.", ["integrazione", "modello", "concetto"], "integrazione", "دمج."],
  ["\"interdisciplinare\" significa:", ["متعدد التخصصات", "نموذج", "مفهوم"], "متعدد التخصصات", "متعدد التخصصات."],
  ["\"concetto\" significa:", ["مفهوم", "إطار", "نموذج"], "مفهوم", "مفهوم."]
]),

L(78, 'Lettere formali', [
  ["Gentile Signora / Egregio Signore", "سيدتي الكريمة / سيدي المحترم"], ["Le scrivo per", "أكتب إليكم من أجل"], ["Riguardo a", "بخصوص"],
  ["Le sarei grato se", "سأكون ممتناً لو"], ["Distinti saluti", "مع فائق الاحترام"], ["In attesa di un Suo riscontro", "في انتظار ردكم"],
  ["Allegato", "مرفق"], ["Oggetto", "الموضوع"], ["In allegato", "مرفقاً"], ["Cordiali saluti", "تحياتي"]
], [
  ["أكتب إليكم للاستفسار.", "Le scrivo per chiedere informazioni."],
  ["بخصوص اجتماعنا.", "Riguardo al nostro incontro."],
  ["سأكون ممتناً لردكم.", "Le sarei grato se rispondesse."],
  ["تجدون المرفقات مع الرسالة.", "In allegato trova i documenti."]
], [
  ["Le ___ per chiedere informazioni.", ["scrivo", "scrivi", "scrive"], "scrivo", "أكتب."],
  ["___ al nostro incontro.", ["Riguardo", "Allegato", "Distinti"], "Riguardo", "بخصوص."],
  ["\"oggetto\" in una lettera significa:", ["الموضوع", "المرفق", "التحية"], "الموضوع", "الموضوع."],
  ["\"In attesa di un Suo riscontro\" significa:", ["في انتظار ردكم", "مع الشكر", "مرفقاً"], "في انتظار ردكم", "في انتظار الرد."]
]),

L(79, 'Relazioni e proposte', [
  ["Relazione", "تقرير"], ["Proposta", "مقترح"], ["Sintesi esecutiva", "ملخص تنفيذي"], ["Risultati", "نتائج"],
  ["Raccomandazione", "توصية"], ["Metodologia", "منهجية"], ["Appendice", "ملحق"], ["Conclusione", "خاتمة"],
  ["Introduzione", "مقدمة"], ["Obiettivo", "هدف"]
], [
  ["التقرير شامل.", "La relazione è completa."],
  ["المقترح مقنع.", "La proposta è convincente."],
  ["التوصية واضحة.", "La raccomandazione è chiara."],
  ["الملخص التنفيذي مهم.", "La sintesi esecutiva è importante."]
], [
  ["La ___ è completa.", ["relazione", "appendice", "proposta"], "relazione", "تقرير."],
  ["La ___ è convincente.", ["proposta", "metodologia", "introduzione"], "proposta", "مقترح."],
  ["\"raccomandazione\" significa:", ["توصية", "نتيجة", "هدف"], "توصية", "توصية."],
  ["\"appendice\" significa:", ["ملحق", "مقدمة", "خاتمة"], "ملحق", "ملحق."]
]),

L(80, 'Recensioni', [
  ["Recensione", "مراجعة"], ["Critica", "نقد"], ["Valutare", "يقيّم"], ["Giudicare", "يحكم على"],
  ["Elogio", "مدح"], ["Criticare", "ينتقد"], ["Equilibrato", "متوازن"], ["Acuto", "عميق وحاد الملاحظة"],
  ["Prospettiva", "منظور"], ["Raccomandazione", "توصية"]
], [
  ["المراجعة متوازنة.", "La recensione è equilibrata."],
  ["النقد عميق.", "La critica è acuta."],
  ["المدح مستحق.", "L'elogio è meritato."],
  ["التوصية إيجابية.", "La raccomandazione è positiva."]
], [
  ["La recensione è ___.", ["equilibrata", "equilibrato", "equilibrio"], "equilibrata", "اتفاق المؤنث."],
  ["La critica è ___.", ["acuta", "elogio", "prospettiva"], "acuta", "عميقة."],
  ["\"criticare\" significa:", ["ينتقد", "يمدح", "يقيّم"], "ينتقد", "ينتقد."],
  ["\"elogio\" significa:", ["مدح", "نقد", "توصية"], "مدح", "مدح."]
]),

L(81, 'Presentazioni orali', [
  ["Presentazione", "عرض تقديمي"], ["Pubblico", "جمهور"], ["Diapositiva", "شريحة"], ["Supporto visivo", "وسيلة بصرية"],
  ["Coinvolgere", "يجذب"], ["Struttura", "هيكل"], ["Segnalare il passaggio", "التمهيد للانتقال"], ["Riepilogo", "تلخيص"],
  ["Domande e risposte", "أسئلة وأجوبة"], ["Esposizione", "إلقاء"]
], [
  ["العرض واضح.", "La presentazione è chiara."],
  ["الجمهور متفاعل.", "Il pubblico è coinvolto."],
  ["الهيكل منطقي.", "La struttura è logica."],
  ["الإلقاء واثق.", "L'esposizione è sicura."]
], [
  ["La ___ è chiara.", ["presentazione", "diapositiva", "struttura"], "presentazione", "عرض."],
  ["Il ___ è coinvolto.", ["pubblico", "supporto", "riepilogo"], "pubblico", "جمهور."],
  ["\"riepilogo\" significa:", ["تلخيص", "شريحة", "إلقاء"], "تلخيص", "تلخيص."],
  ["\"diapositiva\" significa:", ["شريحة", "جمهور", "هيكل"], "شريحة", "شريحة."]
]),

L(82, 'Dibattiti', [
  ["Dibattito", "مناظرة"], ["Argomento", "حجة"], ["Confutazione", "دحض"], ["Mozione", "اقتراح"],
  ["Parte favorevole", "الطرف المؤيد"], ["Parte contraria", "الطرف المعارض"], ["Confutare", "يدحض"], ["Concedere", "يسلّم بـ"],
  ["Persuadere", "يقنع"], ["Retorica", "بلاغة"]
], [
  ["المناظرة حامية.", "Il dibattito è acceso."],
  ["الحجة قوية.", "L'argomento è forte."],
  ["الدحض مقنع.", "La confutazione è convincente."],
  ["البلاغة مهمة.", "La retorica è importante."]
], [
  ["Il ___ è acceso.", ["dibattito", "argomento", "mozione"], "dibattito", "مناظرة."],
  ["La ___ è importante.", ["retorica", "parte", "concessione"], "retorica", "بلاغة."],
  ["\"parte favorevole\" significa:", ["الطرف المؤيد", "الطرف المعارض", "دحض"], "الطرف المؤيد", "مؤيد."],
  ["\"mozione\" significa:", ["اقتراح", "حجة", "بلاغة"], "اقتراح", "اقتراح."]
]),

L(83, 'Negoziazione avanzata', [
  ["Negoziazione", "تفاوض"], ["Leva", "ورقة ضغط"], ["Concessione", "تنازل"], ["Compromesso", "حل وسط"],
  ["Vantaggio reciproco", "مكسب للطرفين"], ["Alternativa migliore", "البديل الأفضل"], ["Compromesso reciproco", "مقايضة"], ["Stallo", "جمود"],
  ["Mediazione", "وساطة"], ["Consenso", "توافق"]
], [
  ["التفاوض ناجح.", "La negoziazione ha successo."],
  ["التنازل ضروري.", "La concessione è necessaria."],
  ["الحل الوسط ممكن.", "Il compromesso è possibile."],
  ["التوافق هو الهدف.", "Il consenso è l'obiettivo."]
], [
  ["La ___ ha successo.", ["negoziazione", "concessione", "leva"], "negoziazione", "تفاوض."],
  ["La ___ è necessaria.", ["concessione", "leva", "mediazione"], "concessione", "تنازل."],
  ["\"stallo\" significa:", ["جمود", "توافق", "وساطة"], "جمود", "جمود."],
  ["\"leva\" (nella negoziazione) significa:", ["ورقة ضغط", "تنازل", "توافق"], "ورقة ضغط", "ورقة ضغط."]
]),

L(84, 'Mediazione e risoluzione dei conflitti', [
  ["Mediazione", "وساطة"], ["Arbitrato", "تحكيم"], ["Negoziazione", "تفاوض"], ["Conciliazione", "تسوية ودية"],
  ["Facilitazione", "تيسير"], ["Conflitto", "صراع"], ["Risoluzione", "حل"], ["Riconciliazione", "مصالحة"],
  ["Consenso", "توافق"], ["Neutralità", "حياد"]
], [
  ["الوساطة مفيدة.", "La mediazione è utile."],
  ["التحكيم ملزم.", "L'arbitrato è vincolante."],
  ["المصالحة ممكنة.", "La riconciliazione è possibile."],
  ["الحياد ضروري.", "La neutralità è essenziale."]
], [
  ["La ___ è utile.", ["mediazione", "arbitrato", "neutralità"], "mediazione", "وساطة."],
  ["La ___ è essenziale.", ["neutralità", "conflitto", "risoluzione"], "neutralità", "حياد."],
  ["\"arbitrato\" significa:", ["تحكيم", "وساطة", "تيسير"], "تحكيم", "تحكيم."],
  ["\"conciliazione\" significa:", ["تسوية ودية", "صراع", "حل"], "تسوية ودية", "تسوية."]
]),

L(85, 'Retorica e persuasione', [
  ["Retorica", "بلاغة"], ["Ethos", "مصداقية المتكلم"], ["Pathos", "استمالة عاطفية"], ["Logos", "استدلال منطقي"],
  ["Persuasione", "إقناع"], ["Argomentazione", "حجاج"], ["Anafora", "تكرار استهلالي"], ["Ironia", "سخرية"],
  ["Metafora", "استعارة"], ["Litote", "تهوين"]
], [
  ["البلاغة فن الإقناع.", "La retorica è l'arte della persuasione."],
  ["مصداقية المتكلم أساسية.", "L'ethos è fondamentale."],
  ["المنطق يدعم الحجة.", "Il logos sostiene l'argomento."],
  ["العاطفة تؤثر.", "Il pathos influenza."]
], [
  ["La ___ è l'arte della persuasione.", ["retorica", "ironia", "anafora"], "retorica", "بلاغة."],
  ["L'___ è fondamentale.", ["ethos", "pathos", "logos"], "ethos", "مصداقية."],
  ["\"pathos\" significa:", ["استمالة عاطفية", "استدلال منطقي", "مصداقية"], "استمالة عاطفية", "عاطفة."],
  ["\"anafora\" significa:", ["تكرار استهلالي", "سخرية", "استعارة"], "تكرار استهلالي", "تكرار."]
]),

L(86, 'Scrittura persuasiva', [
  ["Persuasivo", "إقناعي"], ["Argomento", "حجة"], ["Prova", "دليل"], ["Controargomento", "حجة مضادة"],
  ["Confutazione", "دحض"], ["Tesi", "ادعاء"], ["Giustificazione", "مبرر"], ["Appello", "مناشدة"],
  ["Destinatari", "جمهور مستهدف"], ["Invito all'azione", "دعوة للعمل"]
], [
  ["الحجة مقنعة.", "L'argomento è persuasivo."],
  ["الدليل يدعم الادعاء.", "La prova sostiene la tesi."],
  ["الدحض مهم.", "La confutazione è importante."],
  ["الدعوة للعمل واضحة.", "L'invito all'azione è chiaro."]
], [
  ["L'argomento è ___.", ["persuasivo", "tesi", "appello"], "persuasivo", "مقنع."],
  ["La prova sostiene la ___.", ["tesi", "confutazione", "giustificazione"], "tesi", "ادعاء."],
  ["\"giustificazione\" significa:", ["مبرر", "ادعاء", "دليل"], "مبرر", "مبرر."],
  ["\"destinatari\" significa:", ["جمهور مستهدف", "مناشدة", "حجة"], "جمهور مستهدف", "جمهور."]
]),

L(87, 'Cautela e attenuazione', [
  ["Forse", "ربما"], ["Possibilmente", "على الأرجح"], ["Sembra che", "يبدو أن"], ["Tendere a", "يميل إلى"],
  ["Potrebbe darsi che", "قد يكون أن"], ["In linea di massima", "بوجه عام"], ["Generalmente", "عموماً"], ["In una certa misura", "إلى حد ما"],
  ["Probabilmente", "على الأرجح"], ["Si potrebbe sostenere che", "يمكن القول إن"]
], [
  ["ربما يكون صحيحاً.", "Forse è vero."],
  ["يبدو أن القرار صائب.", "Sembra che la decisione sia giusta."],
  ["بوجه عام، النتائج إيجابية.", "In linea di massima, i risultati sono positivi."],
  ["إلى حد ما، أوافق.", "In una certa misura, sono d'accordo."]
], [
  ["Sembra che la decisione ___ giusta.", ["sia", "è", "sarà"], "sia", "sembra che + congiuntivo."],
  ["\"in linea di massima\" significa:", ["بوجه عام", "بدقة", "فقط"], "بوجه عام", "بوجه عام."],
  ["L'attenuazione rende le affermazioni:", ["più caute", "più forti", "più emotive"], "più caute", "أكثر حذراً."],
  ["\"si potrebbe sostenere che\" significa:", ["يمكن القول إن", "بالتأكيد", "بلا شك"], "يمكن القول إن", "يمكن القول."]
]),

L(88, 'Coesione e coerenza testuale', [
  ["Coesione", "ترابط"], ["Coerenza", "تماسك"], ["Riferimento", "إحالة"], ["Sostituzione", "استبدال"],
  ["Ellissi", "حذف"], ["Connettivo", "رابط"], ["Catena lessicale", "سلسلة معجمية"], ["Frase tematica", "جملة الموضوع"],
  ["Paragrafo", "فقرة"], ["Transizione", "انتقال"]
], [
  ["الترابط مهم.", "La coesione è importante."],
  ["التماسك أساسي.", "La coerenza è essenziale."],
  ["الروابط ضرورية.", "I connettivi sono necessari."],
  ["الانتقال سلس.", "La transizione è fluida."]
], [
  ["La ___ è importante.", ["coesione", "ellissi", "sostituzione"], "coesione", "ترابط."],
  ["I ___ sono necessari.", ["connettivi", "paragrafi", "riferimenti"], "connettivi", "روابط."],
  ["\"catena lessicale\" significa:", ["سلسلة معجمية", "رابط", "انتقال"], "سلسلة معجمية", "سلسلة معجمية."],
  ["\"transizione\" significa:", ["انتقال", "حذف", "فقرة"], "انتقال", "انتقال."]
]),

L(89, 'Variazione di registro', [
  ["Formale", "رسمي"], ["Informale", "غير رسمي"], ["Accademico", "أكاديمي"], ["Colloquiale", "عامّي"],
  ["Neutro", "محايد"], ["Registro", "مستوى لغوي"], ["Appropriato", "مناسب"], ["Contesto", "سياق"],
  ["Destinatario", "المتلقي"], ["Scopo", "غرض"]
], [
  ["الكتابة الأكاديمية رسمية.", "La scrittura accademica è formale."],
  ["اللغة العامية غير مناسبة.", "Il linguaggio colloquiale non è appropriato."],
  ["السياق يحدد المستوى اللغوي.", "Il contesto determina il registro."],
  ["المتلقي والغرض مهمان.", "Il destinatario e lo scopo sono importanti."]
], [
  ["La scrittura accademica è ___.", ["formale", "informale", "colloquiale"], "formale", "رسمية."],
  ["Il ___ determina il registro.", ["contesto", "scopo", "destinatario"], "contesto", "سياق."],
  ["\"colloquiale\" significa:", ["عامّي", "رسمي", "أكاديمي"], "عامّي", "عامّي."],
  ["\"appropriato\" significa:", ["مناسب", "رسمي", "عامّي"], "مناسب", "مناسب."]
]),

L(90, 'Fraseologia e modi di dire', [
  ["Modo di dire", "تعبير اصطلاحي"], ["Collocazione", "تلازم لفظي"], ["Verbo con particella", "فعل مع أداة"], ["Proverbio", "مثل"],
  ["Espressione fissa", "تعبير ثابت"], ["Sfumatura", "فارق دقيق"], ["Naturale", "طبيعي"], ["Appropriato", "مناسب"],
  ["Figurato", "مجازي"], ["Letterale", "حرفي"]
], [
  ["التعبيرات الاصطلاحية مهمة.", "I modi di dire sono importanti."],
  ["التلازمات اللفظية طبيعية.", "Le collocazioni sono naturali."],
  ["المعنى المجازي يختلف.", "Il significato figurato è diverso."],
  ["يُقال: في فم الذئب (بالتوفيق).", "In bocca al lupo!"]
], [
  ["I ___ sono importanti.", ["modi di dire", "proverbi", "verbi"], "modi di dire", "تعبيرات اصطلاحية."],
  ["Le ___ sono naturali.", ["collocazioni", "sfumature", "particelle"], "collocazioni", "تلازمات."],
  ["\"figurato\" significa:", ["مجازي", "حرفي", "ثابت"], "مجازي", "مجازي."],
  ["\"letterale\" significa:", ["حرفي", "مجازي", "اصطلاحي"], "حرفي", "حرفي."]
])

);

/* ===== الدروس 91 - 100: متقدم + مراجعة ===== */
window.LESSONS_IT_C1.push(

L(91, 'Collocazioni avanzate', [
  ["Fare una concessione", "يقدّم تنازلاً"], ["Avere la precedenza", "له الأولوية"], ["Trarre una conclusione", "يستخلص نتيجة"], ["Raggiungere un consenso", "يتوصل إلى توافق"],
  ["Sollevare dubbi", "يثير شكوكاً"], ["Affrontare una questione", "يعالج قضية"], ["Acquisire consapevolezza", "يكتسب وعياً"], ["Costituire una minaccia", "يشكّل تهديداً"],
  ["Soddisfare le aspettative", "يلبّي التوقعات"], ["Subire critiche", "يتعرض للانتقاد"]
], [
  ["التنازل ضروري.", "Fare una concessione è necessario."],
  ["السلامة لها الأولوية.", "La sicurezza ha la precedenza."],
  ["نستخلص أن القرار صائب.", "Traiamo la conclusione che la decisione è giusta."],
  ["أثار شكوكاً.", "Ha sollevato dubbi."]
], [
  ["La sicurezza ___ la precedenza.", ["ha", "fa", "trae"], "ha", "avere la precedenza."],
  ["Ha ___ dubbi.", ["sollevato", "tratto", "subìto"], "sollevato", "sollevare dubbi."],
  ["\"affrontare una questione\" significa:", ["يعالج قضية", "يثير قضية", "يتجاهل"], "يعالج قضية", "يعالج."],
  ["\"costituire una minaccia\" significa:", ["يشكّل تهديداً", "يزيل تهديداً", "يتجاهل"], "يشكّل تهديداً", "يشكّل تهديداً."]
]),

L(92, 'Verbi con preposizioni e locuzioni verbali', [
  ["Tollerare", "يتحمّل"], ["Cavarsela", "ينجو من العقاب / يتدبر"], ["Non vedere l'ora di", "يتطلع بشوق إلى"], ["Venire in mente", "يخطر ببال"],
  ["Esaurire", "ينفد"], ["Risultare", "يتبيّن"], ["Subentrare", "يتولى بدلاً من"], ["Portare a termine", "ينفّذ حتى النهاية"],
  ["Dare luogo a", "يؤدي إلى"], ["Mettersi in cammino", "ينطلق"]
], [
  ["لا أستطيع تحمّل ذلك.", "Non riesco a tollerarlo."],
  ["أتطلع بشوق إلى رؤيتك.", "Non vedo l'ora di vederti."],
  ["خطرت له فكرة.", "Gli è venuta in mente un'idea."],
  ["أنجز المشروع حتى النهاية.", "Ha portato a termine il progetto."]
], [
  ["Non vedo l'___ di vederti.", ["ora", "ore", "tempo"], "ora", "non vedere l'ora."],
  ["Gli è ___ in mente un'idea.", ["venuta", "venuto", "venire"], "venuta", "اتفاق مع idea."],
  ["\"portare a termine\" significa:", ["ينفّذ حتى النهاية", "ينطلق", "يسبب"], "ينفّذ حتى النهاية", "ينجز."],
  ["\"dare luogo a\" significa:", ["يؤدي إلى", "ينفد", "يتبيّن"], "يؤدي إلى", "يؤدي إلى."]
]),

L(93, 'Formazione delle parole', [
  ["Prefisso", "سابقة"], ["Suffisso", "لاحقة"], ["Derivazione", "اشتقاق"], ["Composto", "كلمة مركبة"],
  ["Conversione", "تحويل"], ["Retroformazione", "اشتقاق عكسي"], ["Neologismo", "لفظة مستحدثة"], ["Prestito", "كلمة دخيلة"],
  ["Morfologia", "علم الصرف"], ["Radice", "جذر"]
], [
  ["الاشتقاق يوسّع المفردات.", "La derivazione amplia il lessico."],
  ["الكلمات المركبة شائعة.", "I composti sono comuni."],
  ["علم الصرف يدرس البنية.", "La morfologia studia la struttura."],
  ["الجذر أساس المعنى.", "La radice è la base del significato."]
], [
  ["La ___ amplia il lessico.", ["derivazione", "radice", "morfologia"], "derivazione", "اشتقاق."],
  ["La ___ studia la struttura.", ["morfologia", "radice", "conversione"], "morfologia", "صرف."],
  ["\"neologismo\" significa:", ["لفظة مستحدثة", "كلمة دخيلة", "جذر"], "لفظة مستحدثة", "لفظة مستحدثة."],
  ["\"prestito\" (linguistico) significa:", ["كلمة دخيلة", "لفظة مستحدثة", "سابقة"], "كلمة دخيلة", "دخيلة."]
]),

L(94, 'Sfumature di significato', [
  ["Connotazione", "دلالة ضمنية"], ["Denotazione", "دلالة صريحة"], ["Sfumatura", "فارق دقيق"], ["Registro", "مستوى لغوي"],
  ["Tono", "نبرة"], ["Implicazione", "تضمين"], ["Inferenza", "استنتاج"], ["Ambiguità", "غموض"],
  ["Eufemismo", "تلطيف"], ["Disfemismo", "تخشين"]
], [
  ["الدلالة الضمنية مهمة.", "La connotazione è importante."],
  ["الفارق الدقيق يغيّر المعنى.", "La sfumatura cambia il significato."],
  ["الغموض مشكلة.", "L'ambiguità è un problema."],
  ["التلطيف شائع.", "L'eufemismo è comune."]
], [
  ["La ___ è importante.", ["connotazione", "denotazione", "ambiguità"], "connotazione", "دلالة ضمنية."],
  ["La ___ cambia il significato.", ["sfumatura", "inferenza", "implicazione"], "sfumatura", "فارق دقيق."],
  ["\"eufemismo\" significa:", ["تلطيف", "تخشين", "غموض"], "تلطيف", "تلطيف."],
  ["\"disfemismo\" significa:", ["تخشين", "تلطيف", "تضمين"], "تخشين", "تخشين."]
]),

L(95, 'Precisione linguistica', [
  ["Precisione", "دقة"], ["Chiarezza", "وضوح"], ["Concisione", "إيجاز"], ["Correttezza", "صحة"],
  ["Adeguatezza", "ملاءمة"], ["Registro", "مستوى لغوي"], ["Sfumatura", "فارق دقيق"], ["Ambiguità", "غموض"],
  ["Vaghezza", "ضبابية"], ["Coerenza", "اتساق"]
], [
  ["الدقة مهمة.", "La precisione è importante."],
  ["الوضوح أساسي.", "La chiarezza è fondamentale."],
  ["الإيجاز مطلوب.", "La concisione è richiesta."],
  ["الاتساق ضروري.", "La coerenza è essenziale."]
], [
  ["La ___ è importante.", ["precisione", "ambiguità", "vaghezza"], "precisione", "دقة."],
  ["La ___ è fondamentale.", ["chiarezza", "vaghezza", "ambiguità"], "chiarezza", "وضوح."],
  ["\"concisione\" significa:", ["إيجاز", "دقة", "وضوح"], "إيجاز", "إيجاز."],
  ["\"adeguatezza\" significa:", ["ملاءمة", "صحة", "اتساق"], "ملاءمة", "ملاءمة."]
]),

L(96, 'Lessico accademico', [
  ["Ipotesi", "فرضية"], ["Analisi", "تحليل"], ["Sintesi", "تركيب"], ["Metodologia", "منهجية"],
  ["Empirico", "تجريبي"], ["Paradigma", "نموذج معرفي"], ["Quadro teorico", "إطار نظري"], ["Rilevanza", "أهمية / دلالة"],
  ["Implicazione", "تضمين"], ["Limite", "قيد"]
], [
  ["الفرضية قابلة للاختبار.", "L'ipotesi è verificabile."],
  ["التحليل شامل.", "L'analisi è completa."],
  ["المنهجية دقيقة.", "La metodologia è rigorosa."],
  ["الأهمية واضحة.", "La rilevanza è evidente."]
], [
  ["L'___ è verificabile.", ["ipotesi", "analisi", "sintesi"], "ipotesi", "فرضية."],
  ["La ___ è rigorosa.", ["metodologia", "implicazione", "rilevanza"], "metodologia", "منهجية."],
  ["\"empirico\" significa:", ["تجريبي", "نظري", "منهجي"], "تجريبي", "تجريبي."],
  ["\"limite\" (di uno studio) significa:", ["قيد", "دلالة", "تضمين"], "قيد", "قيد."]
]),

L(97, 'Ascolto e inferenza', [
  ["Inferenza", "استنتاج"], ["Implicazione", "تضمين"], ["Sottinteso", "مفهوم ضمناً"], ["Tono", "نبرة"],
  ["Intonazione", "تنغيم"], ["Enfasi", "تأكيد"], ["Esitazione", "تردد"], ["Intercalare", "حشو لفظي"],
  ["Registro", "مستوى لغوي"], ["Contesto", "سياق"]
], [
  ["الاستنتاج من السياق مهم.", "L'inferenza dal contesto è importante."],
  ["النبرة تكشف المشاعر.", "Il tono rivela i sentimenti."],
  ["التنغيم يغيّر المعنى.", "L'intonazione cambia il significato."],
  ["السياق يحدد التضمين.", "Il contesto determina l'implicazione."]
], [
  ["L'___ dal contesto è importante.", ["inferenza", "esitazione", "enfasi"], "inferenza", "استنتاج."],
  ["Il ___ rivela i sentimenti.", ["tono", "intercalare", "registro"], "tono", "نبرة."],
  ["\"sottinteso\" significa:", ["مفهوم ضمناً", "استنتاج", "تضمين"], "مفهوم ضمناً", "ضمني."],
  ["\"esitazione\" significa:", ["تردد", "تأكيد", "حشو"], "تردد", "تردد."]
]),

L(98, 'Leggere tra le righe', [
  ["Inferenza", "استنتاج"], ["Implicazione", "تضمين"], ["Sottotesto", "نص ضمني"], ["Presupposto", "افتراض"],
  ["Pregiudizio", "تحيز"], ["Ironia", "سخرية"], ["Satira", "هجاء"], ["Allusione", "تلميح"],
  ["Simbolismo", "رمزية"], ["Contesto", "سياق"]
], [
  ["الاستنتاج مهارة.", "L'inferenza è una competenza."],
  ["التحيز يؤثر.", "Il pregiudizio influenza."],
  ["السخرية واضحة.", "L'ironia è evidente."],
  ["السياق يحدد المعنى.", "Il contesto determina il significato."]
], [
  ["L'___ è una competenza.", ["inferenza", "allusione", "satira"], "inferenza", "استنتاج."],
  ["Il ___ influenza.", ["pregiudizio", "simbolismo", "sottotesto"], "pregiudizio", "تحيز."],
  ["\"allusione\" significa:", ["تلميح", "سخرية", "هجاء"], "تلميح", "تلميح."],
  ["\"sottotesto\" significa:", ["نص ضمني", "رمزية", "سياق"], "نص ضمني", "نص ضمني."]
]),

L(99, 'Pensiero critico avanzato', [
  ["Pensiero critico", "تفكير نقدي"], ["Valutare", "يقيّم"], ["Analizzare", "يحلل"], ["Sintetizzare", "يركّب"],
  ["Presupposto", "افتراض"], ["Pregiudizio", "تحيز"], ["Prova", "دليل"], ["Fallacia", "مغالطة"],
  ["Logico", "منطقي"], ["Solido", "متين"]
], [
  ["التفكير النقدي مهم.", "Il pensiero critico è importante."],
  ["علينا تقييم الأدلة.", "Dobbiamo valutare le prove."],
  ["الافتراضات خطرة.", "I presupposti sono pericolosi."],
  ["الاستدلال المنطقي أساسي.", "Il ragionamento logico è essenziale."]
], [
  ["Il ___ critico è importante.", ["pensiero", "pregiudizio", "presupposto"], "pensiero", "تفكير."],
  ["Dobbiamo ___ le prove.", ["valutare", "valutazione", "valutato"], "valutare", "يقيّم."],
  ["\"fallacia\" significa:", ["مغالطة", "افتراض", "تحيز"], "مغالطة", "مغالطة."],
  ["\"solido\" (di un argomento) significa:", ["متين", "منطقي", "نقدي"], "متين", "متين."]
]),

L(100, 'Ripasso finale completo C1', [
  ["Scioltezza", "طلاقة"], ["Accuratezza", "دقة"], ["Raffinatezza", "رقيّ"], ["Registro", "مستوى لغوي"],
  ["Sfumatura", "فارق دقيق"], ["Idiomatico", "اصطلاحي"], ["Coerenza", "تماسك"], ["Precisione", "ضبط"],
  ["Complessità", "تعقيد"], ["Padronanza", "إتقان"]
], [
  ["الطلاقة مهمة.", "La scioltezza è importante."],
  ["الدقة أساسية.", "L'accuratezza è essenziale."],
  ["الرقيّ اللغوي مطلوب.", "La raffinatezza linguistica è richiesta."],
  ["الإتقان هو الهدف.", "La padronanza è l'obiettivo."]
], [
  ["La ___ è importante.", ["scioltezza", "complessità", "sfumatura"], "scioltezza", "طلاقة."],
  ["L'___ è essenziale.", ["accuratezza", "complessità", "raffinatezza"], "accuratezza", "دقة."],
  ["\"raffinatezza\" significa:", ["رقيّ", "تعقيد", "إتقان"], "رقيّ", "رقيّ."],
  ["\"padronanza\" significa:", ["إتقان", "طلاقة", "دقة"], "إتقان", "إتقان."]
])

);

/* ===== فحص السلامة ===== */
(function validateItC1() {
  const lessons = window.LESSONS_IT_C1;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'it-c1-' + String(index + 1).padStart(3, '0');
    if (lesson.id !== expectedId) {
      errors.push('معرّف غير صحيح: ' + lesson.id + ' (المتوقع ' + expectedId + ')');
    }
    if (!lesson.t || !Array.isArray(lesson.w) ||
        !Array.isArray(lesson.s) || !Array.isArray(lesson.c)) {
      errors.push('بنية غير صحيحة في الدرس: ' + lesson.id);
      return;
    }
    if (lesson.w.length !== 10) errors.push('عدد المفردات ليس 10 في: ' + lesson.id);
    if (lesson.s.length !== 4) errors.push('عدد الجمل ليس 4 في: ' + lesson.id);
    if (lesson.c.length !== 4) errors.push('عدد الأسئلة ليس 4 في: ' + lesson.id);

    const seen = new Set();
    lesson.w.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) {
        errors.push('مفردة غير مكتملة في: ' + lesson.id);
      } else {
        if (seen.has(item[0])) errors.push('مفردة مكررة (' + item[0] + ') في: ' + lesson.id);
        seen.add(item[0]);
      }
    });
    lesson.s.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) {
        errors.push('جملة غير مكتملة في: ' + lesson.id);
      }
    });
    lesson.c.forEach(item => {
      if (
        !Array.isArray(item) ||
        item.length !== 4 ||
        !Array.isArray(item[1]) ||
        !item[1].includes(item[2])
      ) {
        errors.push('سؤال أو إجابة غير صحيحة في: ' + lesson.id);
      }
    });
  });

  if (errors.length) {
    console.error('IT C1 validation errors:', errors);
  } else {
    console.log('IT C1 loaded successfully: 100 lessons.');
  }
})();

})();
