(function () {
'use strict';

window.LESSONS_IT_B2 = [];

const L = (n, t, w, s, c) => ({
  id: 'it-b2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_IT_B2.push(

L(1, 'Periodi ipotetici misti', [
  ['Se avessi saputo', 'لو كنت قد عرفت'], ['Avrei fatto', 'كنت سأفعل'], ['Sarei', 'كنت سأكون'], ['Sarebbe stato', 'كان سيكون'],
  ['Il passato', 'الماضي'], ['Il presente', 'الحاضر'], ['L\'ipotesi', 'الفرضية'], ['Il rimpianto', 'الندم']
], [
  ['لو درست، لكنت في الجامعة الآن.', 'Se avessi studiato, sarei all\'università adesso.'],
  ['لو كنت غنياً، لسافرت العام الماضي.', 'Se fossi ricco, avrei viaggiato l\'anno scorso.'],
  ['لو عرفت، لما رحلت.', 'Se lei avesse saputo, non sarebbe partita.'],
  ['لو كان عندنا وقت، لكنا ذهبنا.', 'Se avessimo avuto tempo, saremmo andati.']
], [
  ['Se avessi studiato, ___ all\'università adesso.', ['sarei', 'sarò', 'sono'], 'sarei', 'نتيجة حاضرة = condizionale presente.'],
  ['Se fossi ricco, ___ viaggiato l\'anno scorso.', ['avrei', 'ho', 'avrò'], 'avrei', 'نتيجة ماضية = condizionale passato.'],
  ['I periodi ipotetici misti combinano:', ['passato e presente', 'presente e futuro', 'passato e futuro'], 'passato e presente', 'يمزجون الأزمنة.'],
  ['« Se + trapassato » esprime:', ['un irreale del passato', 'una certezza', 'un futuro'], 'un irreale del passato', 'ماضٍ افتراضي.']
]),

L(2, 'Ipotesi con « nel caso in cui »', [
  ['Nel caso in cui', 'في حال'], ['Congiuntivo', 'الشرط (صيغة)'], ['Eventualità', 'احتمال'], ['Prevedere', 'يتوقع'],
  ['Ombrello', 'مظلة'], ['Assicurazione', 'تأمين'], ['Ritardo', 'تأخير'], ['Precauzione', 'احتياط']
], [
  ['خذ مظلة في حال أمطرت.', 'Prendi un ombrello nel caso in cui piova.'],
  ['سأتصل بك في حال تأخرت.', 'Ti chiamerò nel caso in cui io sia in ritardo.'],
  ['احتفظ بالنسخة في حال فقدت الأصل.', 'Tieni una copia nel caso in cui tu perda l\'originale.'],
  ['سآخذ تأميناً في حال حدث حادث.', 'Prenderò un\'assicurazione nel caso in cui ci sia un incidente.']
], [
  ['Prendi un ombrello nel caso in cui ___', ['piova', 'piove', 'pioverà'], 'piova', 'Congiuntivo بعد nel caso in cui.'],
  ['« nel caso in cui » è seguito da:', ['congiuntivo', 'indicativo', 'infinito'], 'congiuntivo', 'Congiuntivo.'],
  ['« nel caso in cui » significa:', ['في حال', 'se', 'perché'], 'في حال', 'في حال.'],
  ['Ti chiamerò ___ io sia in ritardo.', ['nel caso in cui', 'se', 'benché'], 'nel caso in cui', 'Nel caso in cui + congiuntivo.']
]),

L(3, '« Purché » + congiuntivo', [
  ['Purché', 'بشرط أن'], ['Congiuntivo', 'الشرط (صيغة)'], ['Speranza', 'أمل'], ['Desiderio', 'رغبة'],
  ['Superare', 'ينجح'], ['Salute', 'صحة'], ['Condizione', 'شرط'], ['Futuro', 'مستقبل']
], [
  ['بشرط أن تنجح!', 'Purché tu superi l\'esame!'],
  ['بشرط أن يكون بصحة جيدة.', 'Purché stia in buona salute.'],
  ['سآتي بشرط ألا تتأخر.', 'Verrò purché tu non sia in ritardo.'],
  ['بشرط أن يساعدنا الجميع.', 'Purché tutti ci aiutino.']
], [
  ['Purché tu ___!', ['superi', 'superi?', 'supererai'], 'superi', 'Congiuntivo بعد purché.'],
  ['« purché » è seguito da:', ['congiuntivo', 'indicativo', 'infinito'], 'congiuntivo', 'Congiuntivo.'],
  ['« purché » esprime:', ['desiderio / condizione', 'causa', 'conseguenza'], 'desiderio / condizione', 'رغبة/شرط.'],
  ['Purché stia in buona ___.', ['salute', 'salute?', 'saluta'], 'salute', 'اسم.']
]),

L(4, '« A patto che » + congiuntivo', [
  ['A patto che', 'بشرط أن'], ['Congiuntivo', 'الشرط (صيغة)'], ['Accettazione', 'قبول'], ['Accordo', 'اتفاق'],
  ['Negoziazione', 'تفاوض'], ['Garanzia', 'ضمان'], ['Eccezione', 'استثناء'], ['Necessità', 'ضرورة']
], [
  ['أوافق بشرط أن تشرح.', 'Accetto a patto che tu spieghi.'],
  ['سأذهب بشرط ألا نتأخر.', 'Andrò a patto che non siamo in ritardo.'],
  ['سنوقع بشرط أن نقرأ العقد.', 'Firmeremo a patto che leggiamo il contratto.'],
  ['سأدفع بشرط أن أحصل على إيصال.', 'Pagherò a patto che ottenga una ricevuta.']
], [
  ['Accetto a patto che tu ___', ['spieghi', 'spieghi?', 'spiegherai'], 'spieghi', 'Congiuntivo.'],
  ['« a patto che » è seguito da:', ['congiuntivo', 'indicativo', 'infinito'], 'congiuntivo', 'Congiuntivo.'],
  ['« a patto che » significa:', ['بشرط أن', 'perché', 'per'], 'بشرط أن', 'بشرط أن.'],
  ['Firmeremo a patto che ___ il contratto.', ['leggiamo', 'leggiamo?', 'leggeremo'], 'leggiamo', 'Congiuntivo.']
]),

L(5, 'Il terzo condizionale', [
  ['Se avessi', 'لو كنت قد'], ['Avrei', 'كنت سـ'], ['Il rimpianto', 'الندم'], ['Il passato', 'الماضي'],
  ['Non avere', 'لم يكن'], ['Superare', 'ينجح'], ['Scusarsi', 'يعتذر'], ['Reagire', 'يتفاعل']
], [
  ['لو درست أكثر، لنجحت.', 'Se avessi studiato di più, avrei superato.'],
  ['لو عرفت، لكنت اعتذرت.', 'Se avessi saputo, mi sarei scusato.'],
  ['لو لم نتأخر، لما فاتنا القطار.', 'Se non fossimo stati in ritardo, non avremmo perso il treno.'],
  ['لو كان عندي وقت، لكنت ذهبت.', 'Se avessi avuto tempo, sarei andato.']
], [
  ['Se avessi studiato di più, ___ superato.', ['avrei', 'ho', 'avrò'], 'avrei', 'النتيجة: condizionale passato.'],
  ['Se avessi saputo, ___ scusato.', ['mi sarei', 'mi sono', 'mi sarò'], 'mi sarei', 'الفعل الانعكاسي في condizionale passato.'],
  ['Il terzo condizionale descrive:', ['un irreale del passato', 'il presente', 'il futuro'], 'un irreale del passato', 'ماضٍ افتراضي.'],
  ['Se + trapassato →', ['condizionale passato', 'condizionale presente', 'futuro'], 'condizionale passato', 'النتيجة الصحيحة.']
]),

L(6, 'L\'inversione nelle domande formali', [
  ['Parla Lei?', 'هل تتحدث؟'], ['Posso?', 'هل يمكنني؟'], ['È Lei?', 'هل أنت؟'], ['Ha Lui?', 'هل لديه؟'],
  ['Formale', 'رسمي'], ['Lingua colta', 'لغة فصحى'], ['Soggetto', 'فاعل'], ['Verbo', 'فعل']
], [
  ['هل تتحدث الإنجليزية؟', 'Parla inglese?'],
  ['هل يمكنني الدخول؟', 'Posso entrare?'],
  ['هل لديك وقت؟', 'Ha tempo?'],
  ['هل هي معلمة؟', 'È insegnante?']
], [
  ['هل تتحدث الإنجليزية؟', '___ inglese?', ['Parla', 'Parli', 'Parlando'], 'Parla', 'Inversione: verbo + soggetto.'],
  ['هل يمكنني الدخول؟', '___ entrare?', ['Posso', 'Può', 'Può?'], 'Posso', 'Inversione: posso + infinito.'],
  ['L\'inversione usa:', ['verbo prima del soggetto', 'soggetto prima del verbo', 'senza soggetto'], 'verbo prima del soggetto', 'الفعل قبل الفاعل.'],
  ['L\'inversione si usa in:', ['lingua formale', 'lingua familiare', 'gergo'], 'lingua formale', 'في اللغة الفصحى.']
]),

L(7, 'L\'inversione dopo avverbi negativi', [
  ['Appena', 'بالكاد'], ['Raramente', 'نادراً'], ['Mai', 'أبداً'], ['In nessun luogo', 'في أي مكان'],
  ['In nessun caso', 'لا بأي حال'], ['Al massimo', 'على الأكثر'], ['Almeno', 'على الأقل'], ['Inversione', 'قلب']
], [
  ['نادراً ما أذهب إلى هناك.', 'Raramente vado là.'],
  ['بالكاد وصل حتى رنّ الهاتف.', 'Appena era arrivato, squillò il telefono.'],
  ['لم أرَ شيئاً كهذا من قبل.', 'Mai ho visto una cosa simile.'],
  ['لا بأي حال يمكنني قبول ذلك.', 'In nessun caso posso accettare questo.']
], [
  ['Raramente ___ là.', ['vado', 'vado?', 'vado io?'], 'vado', 'Inversione dopo Raramente.'],
  ['Appena ___ arrivato, squillò il telefono.', ['era', 'era?', 'fu'], 'era', 'Inversione dopo Appena.'],
  ['L\'inversione si usa dopo:', ['avverbi negativi all\'inizio', 'avverbi positivi', 'nomi'], 'avverbi negativi all\'inizio', 'بعد الظروف المنفية.'],
  ['« In nessun caso » significa:', ['لا بأي حال', 'sempre', 'a volte'], 'لا بأي حال', 'لا بأي حال.']
]),

L(8, 'Congiuntivo presente: formazione', [
  ['Che io faccia', 'أن أفعل'], ['Che tu vada', 'أن تذهب'], ['Che lui sia', 'أن يكون'], ['Che noi abbiamo', 'أن نملك'],
  ['Che voi veniate', 'أن تأتوا'], ['Che loro possano', 'أن يستطيعوا'], ['Radice', 'الجذر'], ['Irregolari', 'الشواذ']
], [
  ['أريد أن تذهب.', 'Voglio che tu vada.'],
  ['يجب أن نكون في الموعد.', 'Bisogna che siamo in orario.'],
  ['أتمنى أن تأتي.', 'Spero che tu venga.'],
  ['أريدهم أن يستطيعوا المساعدة.', 'Voglio che loro possano aiutare.']
], [
  ['Bisogna che io ___', ['faccia', 'faccio', 'farò'], 'faccia', 'Congiuntivo di fare.'],
  ['Voglio che tu ___', ['vada', 'vai', 'andrai'], 'vada', 'Congiuntivo di andare.'],
  ['Congiuntivo di « essere » (io):', ['che io sia', 'che io sono', 'che io sarò'], 'che io sia', 'Congiuntivo irregolare.'],
  ['Il congiuntivo si forma generalmente da:', ['loro del presente + -a/-a/-a/-iamo/-iate/-ano', 'infinito', 'futuro'], 'loro del presente + -a/-a/-a/-iamo/-iate/-ano', 'القاعدة العامة.']
]),

L(9, 'Congiuntivo dopo verbi di volontà e sentimento', [
  ['Volere che', 'يريد أن'], ['Desiderare che', 'يتمنى أن'], ['Dispiacere che', 'يأسف أن'], ['Temere che', 'يخاف أن'],
  ['Essere contento che', 'يسعد أن'], ['Essere triste che', 'يحزن أن'], ['Avere paura che', 'يخاف أن'], ['Dubitare che', 'يشك في']
], [
  ['أريد أن تأتي.', 'Voglio che tu venga.'],
  ['أخاف أن يتأخر.', 'Temo che sia in ritardo.'],
  ['يسعدني أن تنجح.', 'Sono contento che tu superi l\'esame.'],
  ['أشك في أنه يعرف.', 'Dubito che sappia.']
], [
  ['Voglio che tu ___', ['venga', 'vieni', 'verrai'], 'venga', 'Congiuntivo.'],
  ['Temo che sia in ___.', ['ritardo', 'ritardo?', 'ritardi'], 'ritardo', 'اسم.'],
  ['Dopo verbi di volontà/emozione usiamo:', ['il congiuntivo', 'l\'indicativo', 'l\'infinito'], 'il congiuntivo', 'Congiuntivo.'],
  ['Dubito che ___', ['sappia', 'sa', 'saprà'], 'sappia', 'Congiuntivo di sapere.']
]),

L(10, 'Il congiuntivo passato', [
  ['Che io abbia fatto', 'أن أكون قد فعلت'], ['Che tu sia venuto', 'أن تكون قد جئت'], ['Che lui abbia finito', 'أن يكون قد انتهى'], ['Che noi abbiamo visto', 'أن نكون قد رأينا'],
  ['Il passato', 'الماضي'], ['Avere/essere + participio', 'avere/essere + التصريف الثالث'], ['Bisogna che', 'يجب أن'], ['Benché', 'رغم أن']
], [
  ['يجب أن تكون قد انتهيت.', 'Bisogna che tu abbia finito.'],
  ['رغم أنه جاء متأخراً.', 'Benché sia venuto in ritardo.'],
  ['أأسف لأنني أخطأت.', 'Mi dispiace che io abbia commesso un errore.'],
  ['أتمنى أن يكون قد نجح.', 'Spero che abbia superato.']
], [
  ['Bisogna che tu ___ finito.', ['abbia', 'hai', 'avrai'], 'abbia', 'Congiuntivo passato: avere al congiuntivo + participio.'],
  ['Benché ___ venuto in ritardo.', ['sia', 'è', 'sarà'], 'sia', 'Congiuntivo passato: essere al congiuntivo + participio.'],
  ['Struttura del congiuntivo passato:', ['avere/essere al congiuntivo + participio passato', 'avere + infinito', 'essere + infinito'], 'avere/essere al congiuntivo + participio passato', 'التركيب الصحيح.'],
  ['Il congiuntivo passato esprime:', ['un\'azione anteriore', 'un\'azione futura', 'un\'azione presente'], 'un\'azione anteriore', 'حدث أسبق.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_IT_B2.push(

L(11, 'Congiuntivo dopo « benché » e « sebbene »', [
  ['Benché', 'رغم أن'], ['Sebbene', 'رغم أن'], ['Concessione', 'تنازل'], ['Opposizione', 'تضاد'],
  ['Congiuntivo', 'الشرط (صيغة)'], ['Differenza', 'اختلاف'], ['Tuttavia', 'ومع ذلك'], ['Nonostante', 'رغم']
], [
  ['رغم أنه متعب، يعمل.', 'Benché sia stanco, lavora.'],
  ['رغم أن الجو بارد، خرج.', 'Sebbene faccia freddo, è uscito.'],
  ['رغم أنها صغيرة، فهي ذكية.', 'Benché sia giovane, è intelligente.'],
  ['رغم الصعوبات، نجحنا.', 'Benché sia difficile, abbiamo avuto successo.']
], [
  ['Benché ___ stanco, lavora.', ['sia', 'è', 'sarà'], 'sia', 'Congiuntivo dopo Benché.'],
  ['Sebbene ___ freddo, è uscito.', ['faccia', 'fa', 'farà'], 'faccia', 'Congiuntivo dopo Sebbene.'],
  ['« benché » è seguito da:', ['congiuntivo', 'indicativo', 'infinito'], 'congiuntivo', 'Congiuntivo.'],
  ['« nonostante » è seguito da:', ['un nome', 'congiuntivo', 'frase'], 'un nome', 'Nonostante + اسم.']
]),

L(12, 'Congiuntivo dopo « prima che » e « finché »', [
  ['Prima che', 'قبل أن'], ['Finché', 'حتى'], ['Congiuntivo', 'الشرط (صيغة)'], ['Tempo', 'وقت'],
  ['Aspettare', 'ينتظر'], ['Partire', 'يرحل'], ['Terminare', 'ينتهي'], ['Durare', 'يستمر']
], [
  ['قبل أن ترحل.', 'Prima che tu parta.'],
  ['انتظر حتى ينتهي.', 'Aspetta finché non finisca.'],
  ['قبل أن نبدأ، اسمع.', 'Prima che cominciamo, ascolta.'],
  ['حتى يعود، سأبقى هنا.', 'Finché non torni, resterò qui.']
], [
  ['Prima che tu ___', ['parta', 'parti', 'partirai'], 'parta', 'Congiuntivo dopo prima che.'],
  ['Finché non ___', ['finisca', 'finisce', 'finirà'], 'finisca', 'Congiuntivo dopo finché.'],
  ['« prima che » è seguito da:', ['congiuntivo', 'indicativo', 'infinito'], 'congiuntivo', 'Congiuntivo.'],
  ['« finché » significa:', ['حتى', 'قبل أن', 'perché'], 'حتى', 'حتى.']
]),

L(13, 'Congiuntivo vs indicativo', [
  ['Congiuntivo', 'الشرط (صيغة)'], ['Indicativo', 'الإخبارية'], ['Certezza', 'يقين'], ['Dubbio', 'شك'],
  ['Volontà', 'إرادة'], ['Emozione', 'عاطفة'], ['Necessità', 'ضرورة'], ['Opinione', 'رأي']
], [
  ['أعتقد أنه سيأتي.', 'Credo che verrà.'],
  ['أشك في أنه سيأتي.', 'Dubito che venga.'],
  ['يجب أن يأتي.', 'Bisogna che venga.'],
  ['من المؤكد أنه سيتأخر.', 'È certo che sarà in ritardo.']
], [
  ['Credo che ___', ['verrà', 'venga', 'veniva'], 'verrà', 'Indicativo dopo Credo che (إثبات).'],
  ['Dubito che ___', ['venga', 'verrà', 'viene'], 'venga', 'Congiuntivo dopo Dubito che.'],
  ['Dopo « bisogna che » usiamo:', ['congiuntivo', 'indicativo', 'infinito'], 'congiuntivo', 'Congiuntivo.'],
  ['Dopo « credo che » (affermativo) usiamo:', ['indicativo', 'congiuntivo', 'infinito'], 'indicativo', 'Indicativo.']
]),

L(14, 'Espressioni impersonali + congiuntivo', [
  ['Bisogna che', 'يجب أن'], ['È importante che', 'من المهم أن'], ['È possibile che', 'من الممكن أن'], ['È meglio che', 'من الأفضل أن'],
  ['È un peccato che', 'من المؤسف أن'], ['Sembra che', 'يبدو أن'], ['Necessario', 'ضروري'], ['Preferibile', 'مفضل']
], [
  ['من المهم أن تدرس.', 'È importante che tu studi.'],
  ['من الممكن أن يأتي.', 'È possibile che venga.'],
  ['من الأفضل أن تنام مبكراً.', 'È meglio che tu dorma presto.'],
  ['من المؤسف أنه مريض.', 'È un peccato che sia malato.']
], [
  ['È importante che tu ___', ['studi', 'studi?', 'studierai'], 'studi', 'Congiuntivo.'],
  ['È meglio che tu ___ presto.', ['dorma', 'dormi', 'dormirai'], 'dorma', 'Congiuntivo.'],
  ['Le espressioni impersonali sono seguite da:', ['congiuntivo', 'indicativo', 'infinito'], 'congiuntivo', 'Congiuntivo.'],
  ['« è possibile che » esprime:', ['una possibilità', 'una certezza', 'una negazione'], 'una possibilità', 'احتمال.']
]),

L(15, 'Il condizionale passato', [
  ['Avrei fatto', 'كنت سأفعل'], ['Avresti dovuto', 'كان ينبغي أن'], ['Avrebbe potuto', 'كان بإمكانه'], ['Avremmo voluto', 'كنا نود'],
  ['Rimpianto', 'ندم'], ['Critica', 'انتقاد'], ['Ipotesi', 'فرضية'], ['Opportunità', 'فرصة']
], [
  ['كان ينبغي أن تدرس أكثر.', 'Avresti dovuto studiare di più.'],
  ['كان بإمكانك الفوز.', 'Avresti potuto vincere.'],
  ['كنت سأساعدك لكنني كنت مشغولاً.', 'Ti avrei aiutato ma ero occupato.'],
  ['كنا نود الحضور.', 'Avremmo voluto venire.']
], [
  ['___ dovuto studiare di più.', ['Avresti', 'Hai', 'Avrai'], 'Avresti', 'Condizionale passato.'],
  ['___ potuto vincere.', ['Avresti', 'Hai', 'Avrai'], 'Avresti', 'Condizionale passato.'],
  ['« avrei dovuto » esprime:', ['un rimpianto', 'una certezza', 'un futuro'], 'un rimpianto', 'ندم.'],
  ['Struttura del condizionale passato:', ['avere/essere al condizionale + participio passato', 'avere al presente + participio', 'essere all\'infinito'], 'avere/essere al condizionale + participio passato', 'التركيب الصحيح.']
]),

L(16, 'Esprimere il rimpianto', [
  ['Rimpiangere di', 'يندم على'], ['È un peccato che', 'من المؤسف أن'], ['Avrei dovuto', 'كان ينبغي لي'], ['Se solo', 'لو فقط'],
  ['Congiuntivo', 'الشرط (صيغة)'], ['Condizionale passato', 'الماضي الشرطي'], ['Errore', 'خطأ'], ['Occasione', 'فرصة']
], [
  ['أندم على عدم ذهابي.', 'Mi pento di non essere andato.'],
  ['من المؤسف أنك رحلت.', 'È un peccato che tu sia partito.'],
  ['كان ينبغي أن أقول الحقيقة.', 'Avrei dovuto dire la verità.'],
  ['لو فقط درست أكثر.', 'Se solo avessi studiato di più.']
], [
  ['Mi pento di non ___ andato.', ['essere', 'sono', 'sarò'], 'essere', 'Rimpiangere di + infinito composto.'],
  ['È un peccato che tu ___ partito.', ['sia', 'sei', 'sarai'], 'sia', 'Congiuntivo passato.'],
  ['« avrei dovuto » esprime:', ['un rimpianto', 'una certezza', 'un futuro'], 'un rimpianto', 'ندم.'],
  ['« se solo » è seguito da:', ['trapassato prossimo', 'presente', 'futuro'], 'trapassato prossimo', 'Se solo + trapassato.']
]),

L(17, '« Per quanto » + congiuntivo', [
  ['Per quanto', 'مهما'], ['Congiuntivo', 'الشرط (صيغة)'], ['Sforzo', 'جهد'], ['Inutile', 'غير مجدي'],
  ['Provare', 'يحاول'], ['Ripetere', 'يكرر'], ['Gridare', 'يصرخ'], ['Insistere', 'يلح']
], [
  ['مهما حاول، لن ينجح.', 'Per quanto ci provi, non supererà.'],
  ['مهما كررت، لن أفهم.', 'Per quanto ripeta, non capirò.'],
  ['مهما صرخت، لن يسمعك.', 'Per quanto tu gridi, non ti sentirà.'],
  ['مهما ألححت، لن أوافق.', 'Per quanto insista, non cederò.']
], [
  ['Per quanto ci ___ , non supererà.', ['provi', 'prova', 'proverà'], 'provi', 'Congiuntivo dopo Per quanto.'],
  ['« per quanto » esprime:', ['un\'azione inutile', 'un\'azione utile', 'una causa'], 'un\'azione inutile', 'فعل غير مجدٍ.'],
  ['Dopo « per quanto » usiamo:', ['congiuntivo', 'indicativo', 'condizionale'], 'congiuntivo', 'Congiuntivo.'],
  ['Per quanto ___ , non cederò.', ['insista', 'insisti', 'insisterai'], 'insista', 'Congiuntivo.']
]),

L(18, '« Stare per » + infinito', [
  ['Stare per', 'على وشك'], ['Sta per', 'على وشك'], ['Arrivare', 'يصل'], ['Uscire', 'يرحل'],
  ['Iniziare', 'يبدأ'], ['Finire', 'ينتهي'], ['Cadere', 'يسقط'], ['Piangere', 'يبكي']
], [
  ['هو على وشك الوصول.', 'Sta per arrivare.'],
  ['نحن على وشك البدء.', 'Stiamo per iniziare.'],
  ['هي على وشك البكاء.', 'Sta per piangere.'],
  ['الاجتماع على وشك الانتهاء.', 'La riunione sta per finire.']
], [
  ['Sta ___ arrivare.', ['per', 'a', 'da'], 'per', 'Stare per + infinito.'],
  ['« stare per » esprime:', ['un futuro imminente', 'un passato', 'un\'abitudine'], 'un futuro imminente', 'مستقبل قريب جداً.'],
  ['Dopo « stare per » usiamo:', ['infinito', 'congiuntivo', 'participio'], 'infinito', 'Infinito.'],
  ['Stiamo ___ iniziare.', ['per', 'a', 'da'], 'per', 'Stare per + infinito.']
]),

L(19, '« Avere appena » + participio', [
  ['Avere appena', 'للتو'], ['Passato recente', 'ماضٍ قريب'], ['Arrivare', 'يصل'], ['Uscire', 'يرحل'],
  ['Finire', 'ينتهي'], ['Iniziare', 'يبدأ'], ['Mangiare', 'يأكل'], ['Dormire', 'ينام']
], [
  ['وصلتُ للتو.', 'Sono appena arrivato.'],
  ['انتهيت للتو.', 'Ho appena finito.'],
  ['بدأنا للتو.', 'Abbiamo appena iniziato.'],
  ['نام للتو.', 'Ha appena dormito.']
], [
  ['___ appena arrivato.', ['Sono', 'Ho', 'Sarò'], 'Sono', 'Essere appena + participio.'],
  ['« avere appena » esprime:', ['un passato recente', 'un futuro prossimo', 'un\'abitudine'], 'un passato recente', 'ماضٍ قريب.'],
  ['Dopo « avere appena » usiamo:', ['participio passato', 'congiuntivo', 'infinito'], 'participio passato', 'Participio passato.'],
  ['___ appena iniziato.', ['Abbiamo', 'Siamo', 'Avremo'], 'Abbiamo', 'Avere appena.']
]),

L(20, '« Stare per » vs « avere appena »', [
  ['Stare per', 'على وشك'], ['Avere appena', 'للتو'], ['Futuro imminente', 'مستقبل قريب'], ['Passato recente', 'ماضٍ قريب'],
  ['Uscire', 'يرحل'], ['Entrare', 'يدخل'], ['Mangiare', 'يأكل'], ['Dormire', 'ينام']
], [
  ['هو على وشك الخروج.', 'Sta per uscire.'],
  ['هو خرج للتو.', 'È appena uscito.'],
  ['نحن على وشك الأكل.', 'Stiamo per mangiare.'],
  ['نحن أكلنا للتو.', 'Abbiamo appena mangiato.']
], [
  ['___ per uscire.', ['Sta', 'È', 'Ha'], 'Sta', 'Stare per = على وشك.'],
  ['___ appena uscito.', ['È', 'Ha', 'Sta'], 'È', 'Essere appena = للتو.'],
  ['« stare per » indica:', ['futuro imminente', 'passato recente', 'abitudine'], 'futuro imminente', 'مستقبل قريب.'],
  ['« avere appena » indica:', ['passato recente', 'futuro imminente', 'abitudine'], 'passato recente', 'ماضٍ قريب.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_IT_B2.push(

L(21, 'La voce passiva: forme avanzate', [
  ['È fatto', 'يُصنع'], ['È stato fatto', 'تم'], ['Sarà fatto', 'سيُصنع'], ['Era fatto', 'كان يُصنع'],
  ['Da', 'بواسطة'], ['Agente', 'الفاعل'], ['Di', 'من'], ['Si', 'نحن / المرء']
], [
  ['القهوة تُزرع في البرازيل.', 'Il caffè è coltivato in Brasile.'],
  ['بُني هذا المنزل عام 1900.', 'Questa casa è stata costruita nel 1900.'],
  ['سيُفتتح المتجر غداً.', 'Il negozio sarà aperto domani.'],
  ['كان يُستخدم في الماضي.', 'Si usava in passato.']
], [
  ['Il caffè ___ coltivato in Brasile.', ['è', 'è stato', 'sarà'], 'è', 'Passiva presente.'],
  ['La casa ___ costruita nel 1900.', ['è stata', 'è', 'sarà'], 'è stata', 'Passiva passato prossimo.'],
  ['Struttura della voce passiva:', ['essere + participio passato', 'avere + participio passato', 'fare + infinito'], 'essere + participio passato', 'essere + التصريف الثالث.'],
  ['L\'agente è introdotto da:', ['da / di', 'a', 'con'], 'da / di', 'Da / di.']
]),

L(22, 'La voce passiva con i modali', [
  ['Può essere fatto', 'يمكن فعله'], ['Deve essere fatto', 'يجب فعله'], ['Dovrebbe essere fatto', 'ينبغي فعله'], ['Potrebbe essere fatto', 'يمكن فعله'],
  ['Sarebbe stato fatto', 'كان يمكن فعله'], ['Sarebbe fatto', 'سيكون'], ['Sarà fatto', 'سيُفعل'], ['Sta essendo fatto', 'يُفعل الآن']
], [
  ['يمكن رؤية النجوم بالليل.', 'Le stelle possono essere viste di notte.'],
  ['يجب إنهاء العمل اليوم.', 'Il lavoro deve essere finito oggi.'],
  ['ينبغي إرسال التقرير غداً.', 'Il rapporto dovrebbe essere inviato domani.'],
  ['سيُفتتح المتجر غداً.', 'Il negozio sarà aperto domani.']
], [
  ['Il lavoro ___ essere finito oggi.', ['deve', 'è', 'ha'], 'deve', 'Modale + essere + participio.'],
  ['Le stelle ___ essere viste di notte.', ['possono', 'sono', 'hanno'], 'possono', 'Modale + essere + participio.'],
  ['Passiva con modali:', ['modale + essere + participio', 'modale + participio', 'modale + infinito'], 'modale + essere + participio', 'التركيب الصحيح.'],
  ['« può essere fatto » significa:', ['يمكن فعله', 'يُفعل', 'فُعل'], 'يمكن فعله', 'مبني للمجهول.']
]),

L(23, 'Il passivo impersonale e « si »', [
  ['Si dice che', 'يقال إن'], ['Si pensa che', 'يُعتقد أن'], ['Si crede che', 'يُظن أن'], ['Si sa che', 'يُعرف أن'],
  ['Sembra che', 'يبدو أن'], ['Si racconta che', 'يُروى'], ['Si commenta che', 'يُعلّق'], ['Si dice', 'يقال']
], [
  ['يقال إنه سينجح.', 'Si dice che supererà l\'esame.'],
  ['يُعتقد أنه غادر.', 'Si pensa che sia partito.'],
  ['يبدو أن الجميع يعرف.', 'Sembra che tutti sappiano.'],
  ['يُروى أن هناك كنزاً.', 'Si racconta che ci sia un tesoro.']
], [
  ['___ dice che supererà.', ['Si', 'È', 'Il'], 'Si', 'Si dice che.'],
  ['___ che tutti sappiano.', ['Sembra', 'Si sembra', 'È'], 'Sembra', 'Sembra che.'],
  ['« si » è spesso usato per:', ['un passivo impersonale', 'un futuro', 'un passato'], 'un passivo impersonale', 'مبني للمجهول غير شخصي.'],
  ['« sembra che » significa:', ['يبدو أن', 'يقال إن', 'يُعرف أن'], 'يبدو أن', 'يبدو أن.']
]),

L(24, 'Il discorso indiretto al passato', [
  ['Ha detto che', 'قال إن'], ['Ha spiegato che', 'أوضح أن'], ['Ha affermato che', 'أكد أن'], ['Ha confessato che', 'اعترف أن'],
  ['Ha negato che', 'أنكر أن'], ['Ha promesso che', 'وعد أن'], ['Ha risposto che', 'أجاب أن'], ['Ha aggiunto che', 'أضاف أن']
], [
  ['قال إنه سيسافر.', 'Ha detto che avrebbe viaggiato.'],
  ['أكد أنه كان مشغولاً.', 'Ha affermato che era occupato.'],
  ['اعترف بأنه أخطأ.', 'Ha confessato che aveva commesso un errore.'],
  ['أنكر أنه قال ذلك.', 'Ha negato che avesse detto questo.']
], [
  ['Ha detto che ___ viaggiare.', ['avrebbe', 'viaggerà', 'viaggia'], 'avrebbe', 'Futuro → condizionale.'],
  ['Ha confessato che ___ un errore.', ['aveva commesso', 'ha commesso', 'commetterà'], 'aveva commesso', 'Passato → trapassato.'],
  ['Nel discorso indiretto al passato i tempi:', ['retrocedono di un passo', 'avanzano', 'non cambiano'], 'retrocedono di un passo', 'خطوة للوراء.'],
  ['« ha negato che » significa:', ['أنكر أن', 'أكد أن', 'اعترف أن'], 'أنكر أن', 'أنكر.']
]),

L(25, 'Discorso indiretto: domande', [
  ['Ha chiesto se', 'سأل إذا'], ['Ha chiesto perché', 'سأل لماذا'], ['Ha chiesto dove', 'سأل أين'], ['Ha chiesto quando', 'سأل متى'],
  ['Voleva sapere', 'أراد أن يعرف'], ['Si è chiesto', 'تساءل'], ['Se', 'إذا'], ['Cosa', 'ماذا']
], [
  ['سألني إذا كنت أعرف.', 'Mi ha chiesto se lo conoscessi.'],
  ['سألني أين أعيش.', 'Mi ha chiesto dove abitassi.'],
  ['أراد أن يعرف ماذا أفعل.', 'Voleva sapere cosa facessi.'],
  ['تساءل لماذا تأخرت.', 'Si è chiesto perché fossi in ritardo.']
], [
  ['Mi ha chiesto ___ lo conoscessi.', ['se', 'che', 'cosa'], 'se', 'Se للسؤال المغلق.'],
  ['Mi ha chiesto ___ abitassi.', ['dove', 'se', 'cosa'], 'dove', 'Dove للسؤال المفتوح.'],
  ['Le domande indirette usano:', ['l\'ordine della frase dichiarativa', 'l\'ordine interrogativo', 'l\'infinito'], 'l\'ordine della frase dichiarativa', 'ترتيب الجملة الطبيعية.'],
  ['« cosa » significa:', ['ماذا', 'إذا', 'لماذا'], 'ماذا', 'Cosa.']
]),

L(26, 'Discorso indiretto: ordini e consigli', [
  ['Ha detto che', 'قال أن'], ['Ha chiesto che', 'طلب أن'], ['Ha ordinato che', 'أمر أن'], ['Ha consigliato che', 'نصح أن'],
  ['Ha pregato che', 'توسل أن'], ['Ha avvertito che', 'حذر أن'], ['Ha ricordato che', 'ذكر أن'], ['Ha proibito che', 'منع أن']
], [
  ['أخبرني أن أجلس.', 'Mi ha detto che mi sedessi.'],
  ['طلب مني ألا أتأخر.', 'Mi ha chiesto che non fossi in ritardo.'],
  ['نصحني أن أدرس.', 'Mi ha consigliato che studiassi.'],
  ['منعني من التدخين.', 'Mi ha proibito che fumassi.']
], [
  ['Mi ha detto che mi ___', ['sedessi', 'siedo', 'siederò'], 'sedessi', 'Congiuntivo dopo dire che.'],
  ['Mi ha consigliato che ___', ['studiassi', 'studio', 'studierò'], 'studiassi', 'Congiuntivo.'],
  ['Gli ordini indiretti usano:', ['che + congiuntivo', 'che + indicativo', 'infinito'], 'che + congiuntivo', 'Che + congiuntivo.'],
  ['Gli ordini negativi usano:', ['che non + congiuntivo', 'non + infinito', 'che + indicativo'], 'che non + congiuntivo', 'Che non + congiuntivo.']
]),

L(27, 'Discorso indiretto: cambi di tempo e luogo', [
  ['Adesso → allora', 'الآن → حينها'], ['Oggi → quel giorno', 'اليوم → ذلك اليوم'], ['Domani → il giorno dopo', 'غداً → اليوم التالي'],
  ['Ieri → il giorno prima', 'أمس → اليوم السابق'], ['Qui → là', 'هنا → هناك'], ['Questo → quello', 'هذا → ذلك'],
  ['La prossima settimana → la settimana dopo', 'الأسبوع القادم → التالي'], ['La settimana scorsa → la settimana prima', 'الأسبوع الماضي → السابق']
], [
  ['"أنا هنا الآن" → قال إنه كان هناك حينها.', '"Sono qui adesso" → Ha detto che era là allora.'],
  ['"سأراك غداً" → قال إنه سيراني في اليوم التالي.', '"Ti vedrò domani" → Ha detto che mi avrebbe visto il giorno dopo.'],
  ['"رأيته أمس" → قال إنه رآه في اليوم السابق.', '"L\'ho visto ieri" → Ha detto che l\'aveva visto il giorno prima.']
], [
  ['"oggi" diventa:', ['quel giorno', 'questo giorno', 'domani'], 'quel giorno', 'Oggi → quel giorno.'],
  ['"domani" diventa:', ['il giorno dopo', 'ieri', 'oggi'], 'il giorno dopo', 'Domani → il giorno dopo.'],
  ['"qui" diventa:', ['là', 'questo', 'quello'], 'là', 'Qui → là.'],
  ['"ieri" diventa:', ['il giorno prima', 'il giorno dopo', 'adesso'], 'il giorno prima', 'Ieri → il giorno prima.']
]),

L(28, 'I verbi di parola', [
  ['Dire', 'يقول'], ['Raccontare', 'يروي'], ['Confessare', 'يعترف'], ['Negare', 'ينكر'],
  ['Promettere', 'يوعد'], ['Spiegare', 'يوضح'], ['Aggiungere', 'يضيف'], ['Ripetere', 'يكرر']
], [
  ['قال الحقيقة.', 'Ha detto la verità.'],
  ['روى القصة.', 'Ha raccontato la storia.'],
  ['اعترف بخطئه.', 'Ha confessato il suo errore.'],
  ['وعد بالحضور.', 'Ha promesso di venire.']
], [
  ['___ la storia.', ['Ha raccontato', 'Ha detto', 'Ha confessato'], 'Ha raccontato', 'Raccontare.'],
  ['___ il suo errore.', ['Ha confessato', 'Ha negato', 'Ha raccontato'], 'Ha confessato', 'Confessare.'],
  ['« dire » + :', ['una frase', 'un oggetto', 'un infinito solo'], 'una frase', 'Dire + جملة.'],
  ['« raccontare » + :', ['un oggetto (una storia)', 'una frase', 'un infinito'], 'un oggetto (una storia)', 'Raccontare + مفعول.']
]),

L(29, 'I pronomi relativi composti', [
  ['Il quale', 'الذي (مذكر)'], ['La quale', 'التي (مؤنث)'], ['I quali', 'الذين'], ['Le quali', 'اللواتي'],
  ['Al quale', 'إلى الذي'], ['Alla quale', 'إلى التي'], ['Del quale', 'من الذي'], ['Della quale', 'من التي']
], [
  ['الكتاب الذي أتحدث عنه.', 'Il libro del quale parlo.'],
  ['المدرسة التي أذهب إليها.', 'La scuola alla quale vado.'],
  ['الأشخاص الذين أعتمد عليهم.', 'Le persone sulle quali conto.'],
  ['السبب الذي من أجله جئت.', 'La ragione per la quale sono venuto.']
], [
  ['Il libro ___ parlo.', ['del quale', 'il quale', 'del cui'], 'del quale', 'Parlare di → del quale.'],
  ['La scuola ___ vado.', ['alla quale', 'al quale', 'del quale'], 'alla quale', 'Andare a → alla quale.'],
  ['« il quale » si usa per:', ['cose', 'persone solo', 'luoghi solo'], 'cose', 'للأشياء.'],
  ['Dopo « di » usiamo:', ['del quale / della quale', 'al quale', 'il quale'], 'del quale / della quale', 'Del quale / della quale.']
]),

L(30, '« Cui » e le relative preposizionali', [
  ['Cui', 'الذي (من)'], ['Parlare di', 'يتحدث عن'], ['Avere bisogno di', 'يحتاج إلى'], ['Ricordarsi di', 'يتذكر'],
  ['Avere paura di', 'يخاف من'], ['Essere fiero di', 'فخور بـ'], ['Sognare di', 'يحلم بـ'], ['Diffidare di', 'يحذر من']
], [
  ['الكتاب الذي تحدثت عنه.', 'Il libro di cui ho parlato.'],
  ['الشيء الذي أحتاجه.', 'La cosa di cui ho bisogno.'],
  ['الشخص الذي أتذكره.', 'La persona di cui mi ricordo.'],
  ['النجاح الذي أنا فخور به.', 'Il successo di cui sono fiero.']
], [
  ['Il libro ___ ho parlato.', ['di cui', 'che', 'il quale'], 'di cui', 'Parlare di → di cui.'],
  ['La cosa ___ ho bisogno.', ['di cui', 'che', 'il quale'], 'di cui', 'Avere bisogno di → di cui.'],
  ['« cui » sostituisce:', ['di + nome', 'a + nome', 'il soggetto'], 'di + nome', 'Cui = di + اسم.'],
  ['« cui » si usa con:', ['verbi e aggettivi costruiti con « di »', 'verbi con « a »', 'soggetti'], 'verbi e aggettivi costruiti con « di »', 'مع الأفعال التي تأخذ di.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_IT_B2.push(

L(31, 'Il gerundio', [
  ['Facendo', 'فاعلاً'], ['Parlando', 'متحدثاً'], ['Mangiando', 'آكلاً'], ['Scrivendo', 'كاتباً'],
  ['Correndo', 'راكضاً'], ['Leggendo', 'قارئاً'], ['Lavorando', 'عاملاً'], ['Cantando', 'مغنياً']
], [
  ['أكل وأنا أشاهد التلفاز.', 'Mangio guardando la televisione.'],
  ['تحدث معي مبتسماً.', 'Mi ha parlato sorridendo.'],
  ['أستمع إلى الموسيقى أثناء العمل.', 'Ascolto musica lavorando.'],
  ['تعلمت الفرنسية بالسفر.', 'Ho imparato il francese viaggiando.']
], [
  ['Mangio ___ la televisione.', ['guardando', 'guardo', 'guardato'], 'guardando', 'Gerundio di guardare.'],
  ['Mi ha parlato ___.', ['sorridendo', 'sorride', 'sorriso'], 'sorridendo', 'Gerundio di sorridere.'],
  ['Il gerundio esprime:', ['simultaneità', 'causa solo', 'futuro'], 'simultaneità', 'حدث متزامن.'],
  ['Gerundio di « mangiare »:', ['mangiando', 'mangiato', 'mangiare'], 'mangiando', 'Mangiare → mangiando.']
]),

L(32, 'Gerundio: simultaneità e modo', [
  ['Mentre', 'بينما'], ['Allo stesso tempo', 'في نفس الوقت'], ['Simultaneità', 'تزامن'], ['Modo', 'طريقة'],
  ['Condizione', 'شرط'], ['Causa', 'سبب'], ['Continuare + gerundio', 'يستمر في'], ['Stare + gerundio', 'يمضي في']
], [
  ['أثناء الحديث، كان يبتسم.', 'Mentre parlava, sorrideva.'],
  ['أثناء الأكل، شاهدنا فيلماً.', 'Mangiando, abbiamo guardato un film.'],
  ['تعلمت الإنجليزية بالمشاهدة.', 'Ho imparato l\'inglese guardando la TV.'],
  ['بالبحث، ستجد الإجابة.', 'Cercando, troverai la risposta.']
], [
  ['___ parlava, sorrideva.', ['Mentre', 'A', 'In'], 'Mentre', 'Mentre + imperfetto.'],
  ['Ho imparato l\'inglese ___.', ['guardando', 'guardo', 'guardato'], 'guardando', 'Gerundio.'],
  ['Il gerundio esprime:', ['simultaneità / modo / causa', 'futuro', 'passato'], 'simultaneità / modo / causa', 'تزامن/طريقة/سبب.'],
  ['« continuare + gerundio » significa:', ['continuare a fare qualcosa', 'iniziare qualcosa', 'finire qualcosa'], 'continuare a fare qualcosa', 'الاستمرار.']
]),

L(33, 'Il participio passato composto', [
  ['Avendo fatto', 'بعد أن فعل'], ['Essendo andato', 'بعد أن ذهب'], ['Dopo aver fatto', 'بعد أن فعل'], ['Dopo essere andato', 'بعد أن ذهب'],
  ['Una volta', 'بمجرد'], ['Finito', 'منتهٍ'], ['Fatto', 'منجز'], ['Partito', 'رحل']
], [
  ['بعد أن انتهى، خرج.', 'Avendo finito, è uscito.'],
  ['بعد أن وصل، جلس.', 'Essendo arrivato, si è seduto.'],
  ['بعد أن أنهيت، نمت.', 'Dopo aver finito, ho dormito.'],
  ['بمجرد وصوله، جلس.', 'Una volta arrivato, si è seduto.']
], [
  ['___ finito, è uscito.', ['Avendo', 'Essendo', 'Dopo'], 'Avendo', 'Avendo + participio passato.'],
  ['___ arrivato, si è seduto.', ['Essendo', 'Avendo', 'Dopo'], 'Essendo', 'Essendo + participio passato.'],
  ['« dopo aver » + :', ['participio passato', 'infinito', 'gerundio'], 'participio passato', 'Dopo aver + participio.'],
  ['« dopo essere » + :', ['participio passato', 'infinito', 'gerundio'], 'participio passato', 'Dopo essere + participio.']
]),

L(34, 'La costruzione participiale', [
  ['Il treno partito', 'بعد رحيل القطار'], ['La sessione finita', 'بعد انتهاء الجلسة'], ['I bambini dormiti', 'بعد نوم الأطفال'], ['Il lavoro terminato', 'بعد إنهاء العمل'],
  ['Una volta', 'بمجرد'], ['Partito', 'رحل'], ['Finito', 'انتهى'], ['Terminato', 'منتهٍ']
], [
  ['بعد رحيل القطار، ذهبنا.', 'Il treno partito, siamo andati via.'],
  ['بعد انتهاء الجلسة، غادرنا.', 'La sessione finita, abbiamo lasciato.'],
  ['بعد نوم الأطفال، هدأ المنزل.', 'I bambini dormiti, la casa si è calmata.'],
  ['بعد إنهاء العمل، خرجنا.', 'Il lavoro terminato, siamo usciti.']
], [
  ['Il treno ___, siamo andati via.', ['partito', 'parte', 'partiva'], 'partito', 'Costruzione participiale: nome + participio passato.'],
  ['La sessione ___, abbiamo lasciato.', ['finita', 'finire', 'finisce'], 'finita', 'Costruzione participiale.'],
  ['La costruzione participiale sostituisce:', ['una proposizione subordinata', 'un infinito', 'un avverbio'], 'una proposizione subordinata', 'جملة فرعية.'],
  ['Esprime:', ['un\'azione anteriore', 'un\'azione futura', 'una causa'], 'un\'azione anteriore', 'حدث أسبق.']
]),

L(35, 'Il causativo « fare + infinito »', [
  ['Fare fare', 'يُرتب فعل شيء'], ['Fare riparare', 'يصلح'], ['Fare costruire', 'يبني'], ['Fare dipingere', 'يدهن'],
  ['Fare venire', 'يستدعي'], ['Fare entrare', 'يُدخل'], ['Fare uscire', 'يُخرج'], ['Fare sedere', 'يُجلس']
], [
  ['أصلحت سيارتي.', 'Ho fatto riparare la mia macchina.'],
  ['بنيت منزلاً.', 'Ho fatto costruire una casa.'],
  ['دهنت الجدار.', 'Ho fatto dipingere il muro.'],
  ['أدخلته.', 'L\'ho fatto entrare.']
], [
  ['___ riparare la mia macchina.', ['Ho fatto', 'Faccio', 'Farò'], 'Ho fatto', 'Fare + infinito (causativo).'],
  ['Ho fatto ___ il muro.', ['dipingere', 'dipinto', 'dipingendo'], 'dipingere', 'Fare + infinito.'],
  ['Struttura causativa:', ['fare + infinito', 'fare + participio', 'fare + nome'], 'fare + infinito', 'Fare + infinito.'],
  ['Significa:', ['ordinare che qualcosa sia fatto', 'fare qualcosa da soli', 'rifiutarsi di fare'], 'ordinare che qualcosa sia fatto', 'ترتيب فعل شيء.']
]),

L(36, '« Farsi » e « lasciare » + infinito', [
  ['Farsi tagliare', 'يقص'], ['Farsi riparare', 'يصلح لنفسه'], ['Farsi costruire', 'يبني لنفسه'], ['Lasciare fare', 'يدع'],
  ['Lasciare entrare', 'يسمح بالدخول'], ['Lasciare passare', 'يترك يمر'], ['Lasciare cadere', 'يترك يسقط'], ['Lasciare uscire', 'يترك يرحل']
], [
  ['قصصت شعري.', 'Mi sono fatto tagliare i capelli.'],
  ['أصلحت سيارتي.', 'Mi sono fatto riparare la macchina.'],
  ['دعه يدخل.', 'Lascialo entrare.'],
  ['دعه يرحل.', 'Lascialo uscire.']
], [
  ['Mi ___ tagliare i capelli.', ['sono fatto', 'ho fatto', 'farò'], 'sono fatto', 'Farsi + infinito.'],
  ['___ entrare.', ['Lascialo', 'Lasciale', 'Lasciare'], 'Lascialo', 'Lasciare + infinito.'],
  ['« farsi + infinito »:', ['esprime che il soggetto subisce l\'azione', 'esprime un\'azione volontaria', 'esprime il futuro'], 'esprime che il soggetto subisce l\'azione', 'الفاعل يتلقى الفعل.'],
  ['« lasciare + infinito » significa:', ['permettere', 'negare', 'obbligare'], 'permettere', 'يسمح.']
]),

L(37, 'La messa in rilievo: « È... che / chi »', [
  ['È... che', 'إنه... الذي'], ['È... chi', 'إنه... الذي'], ['È lui che', 'إنه هو من'], ['Sono io che', 'إنه أنا من'],
  ['Sei tu che', 'إنه أنت من'], ['È lei che', 'إنها هي من'], ['Messa in rilievo', 'إبراز'], ['Insistere', 'يؤكد']
], [
  ['أنا من ساعدك.', 'Sono io che ti ho aiutato.'],
  ['أحمد هو من اتصل.', 'È Ahmed che ha chiamato.'],
  ['هذا الكتاب الذي أريده.', 'È questo libro che voglio.'],
  ['هي التي قالت ذلك.', 'È lei che l\'ha detto.']
], [
  ['___ io che ti ho aiutato.', ['Sono', 'È', 'Sei'], 'Sono', 'Sono io che.'],
  ['È Ahmed ___ ha chiamato.', ['che', 'chi', 'cui'], 'che', 'È... che (فاعل).'],
  ['« è... che » enfatizza:', ['un oggetto', 'un soggetto', 'un luogo'], 'un oggetto', 'المفعول.'],
  ['« è... chi » enfatizza:', ['un soggetto', 'un oggetto', 'un luogo'], 'un soggetto', 'الفاعل.']
]),

L(38, '« Quello che... è » e « Ciò che... è »', [
  ['Quello che... è', 'ما... هو'], ['Quella che... è', 'ما... هي'], ['Ciò che... è', 'ما... هو'], ['Quello di cui... è', 'ما... به'],
  ['L\'essenziale', 'الأهم'], ['Il problema', 'المشكلة'], ['La priorità', 'الأولوية'], ['L\'obiettivo', 'الهدف']
], [
  ['ما أحتاجه هو المال.', 'Quello di cui ho bisogno è il denaro.'],
  ['ما يهمني هو النتيجة.', 'Quello che mi importa è il risultato.'],
  ['ما أريده هو السلام.', 'Quello che voglio è la pace.'],
  ['الأهم هو النجاح.', 'L\'essenziale è avere successo.']
], [
  ['___ ho bisogno è il denaro.', ['Quello di cui', 'Quello che', 'Quello che?'], 'Quello di cui', 'Quello di cui + avere bisogno.'],
  ['___ mi importa è il risultato.', ['Quello che', 'Quello di cui', 'Quello che?'], 'Quello che', 'Quello che + soggetto.'],
  ['« quello che » si usa per:', ['un oggetto diretto', 'un soggetto', 'un luogo'], 'un oggetto diretto', 'المفعول المباشر.'],
  ['« quello che » si usa per:', ['un soggetto', 'un oggetto', 'un luogo'], 'un soggetto', 'الفاعل.']
]),

L(39, 'L\'enfasi con pronomi tonici', [
  ['Me', 'أنا'], ['Te', 'أنت'], ['Lui', 'هو'], ['Lei', 'هي'],
  ['Noi', 'نحن'], ['Voi', 'أنتم'], ['Loro', 'هم'], ['Loro', 'هن']
], [
  ['أنا، أوافق.', 'Io, sono d\'accordo.'],
  ['هو، لا يعرف.', 'Lui, non sa.'],
  ['نحن، سنذهب.', 'Noi, andremo.'],
  ['هم، رفضوا.', 'Loro, hanno rifiutato.']
], [
  ['___, sono d\'accordo.', ['Io', 'Mi', 'Mio'], 'Io', 'Pronome tonico.'],
  ['___, non sa.', ['Lui', 'Lo', 'Suo'], 'Lui', 'Pronome tonico.'],
  ['I pronomi tonici servono a:', ['mettere in rilievo', 'sostituire un verbo', 'formare il futuro'], 'mettere in rilievo', 'الإبراز.'],
  ['« loro » è:', ['un pronome tonico', 'un pronome riflessivo', 'un articolo'], 'un pronome tonico', 'ضمير توكيد.']
]),

L(40, 'Le frasi scisse e pseudoscisse', [
  ['È... che', 'إنه… الذي'], ['Quello che... è', 'ما… هو'], ['Quello che... è', 'ما… هو'], ['Quello di cui... è', 'ما… به'],
  ['È a... che', 'إنه إلى… من'], ['È per... che', 'إنه من أجل…'], ['È con... che', 'إنه مع…'], ['Insistere', 'يؤكد']
], [
  ['إنه لأجلك جئت.', 'È per te che sono venuto.'],
  ['إنه إليه كتبت.', 'È a lui che ho scritto.'],
  ['إنه معها تحدثت.', 'È con lei che ho parlato.'],
  ['ما أريده هو الحرية.', 'Quello che voglio è la libertà.']
], [
  ['È per te ___ sono venuto.', ['che', 'chi', 'cui'], 'che', 'È… che.'],
  ['È a lui ___ ho scritto.', ['che', 'chi', 'cui'], 'che', 'È a… che.'],
  ['La frase scissa serve a:', ['mettere in rilievo', 'fare una domanda', 'negare'], 'mettere in rilievo', 'الإبراز.'],
  ['« quello che... è » è:', ['una pseudoscissa', 'una domanda', 'una negazione'], 'una pseudoscissa', 'جملة مشقوقة زائفة.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_IT_B2.push(

L(41, 'I pronomi doppi (glielo, gliela…)', [
  ['Glielo', 'إياه له'], ['Gliela', 'إياها له'], ['Glieli', 'إياهم له'], ['Gliele', 'إياهن له'],
  ['Glielo', 'إياه لهم'], ['Gliela', 'إياها لهم'], ['Me lo', 'إياه لي'], ['Te lo', 'إياه لك']
], [
  ['أعطيته الكتاب.', 'Gliel\'ho dato.'],
  ['أعطيتها الكتب.', 'Glieli ho dati.'],
  ['أعطيتهم المال.', 'Gliel\'ho dato.'],
  ['أعطاني إياه.', 'Me l\'ha dato.']
], [
  ['___ dato il libro.', ['Gliel\'ho', 'Gli ho', 'Lo gli ho'], 'Gliel\'ho', 'Glielo: gli/le → glie قبل lo.'],
  ['___ dati i libri.', ['Glieli ho', 'Gli li ho', 'Li gli ho'], 'Glieli ho', 'Glieli.'],
  ['Quando gli/le precede lo/la/li/le:', ['diventa « glie »', 'si omette', 'si raddoppia'], 'diventa « glie »', 'Gli/le → glie.'],
  ['« glielo » significa:', ['إياه له/لهم', 'إياه لي', 'إياه لك'], 'إياه له/لهم', 'Glielo.']
]),

L(42, '« Ci » e « Ne » avanzati', [
  ['Ci', 'فيه / إليه'], ['Ne', 'منه / بعضه'], ['Andare a', 'يذهب إلى'], ['Pensare a', 'يفكر في'],
  ['Parlare di', 'يتحدث عن'], ['Avere bisogno di', 'يحتاج إلى'], ['Ricordarsi di', 'يتذكر'], ['Occuparsi di', 'يعتني بـ']
], [
  ['أذهب إلى باريس، أذهب إليها غداً.', 'Vado a Parigi, ci vado domani.'],
  ['أفكر في الأمر، أفكر فيه.', 'Penso a questo, ci penso.'],
  ['أتحدث عن الكتاب، أتحدث عنه.', 'Parlo del libro, ne parlo.'],
  ['أحتاج الماء، أحتاجه.', 'Ho bisogno d\'acqua, ne ho bisogno.']
], [
  ['Vado a Parigi, ___ vado domani.', ['ci', 'ne', 'lo'], 'ci', 'Ci = إلى/في.'],
  ['Parlo del libro, ___ parlo.', ['ne', 'ci', 'lo'], 'ne', 'Ne = من/عن.'],
  ['« ci » sostituisce:', ['a + luogo/cosa', 'di + cosa', 'oggetto diretto'], 'a + luogo/cosa', 'Ci = a + مكان/شيء.'],
  ['« ne » sostituisce:', ['di + cosa', 'a + luogo', 'oggetto'], 'di + cosa', 'Ne = di + شيء.']
]),

L(43, 'I pronomi possessivi', [
  ['Il mio', 'ملكي'], ['La mia', 'ملكتي'], ['I miei', 'ملكيّ'], ['Le mie', 'ملكيّ'],
  ['Il tuo', 'ملكك'], ['La tua', 'ملكتك'], ['Il suo', 'ملكه'], ['Il nostro', 'ملكنا']
], [
  ['هذا الكتاب ملكي.', 'Questo libro è il mio.'],
  ['هذه السيارة ملكها.', 'Questa macchina è la sua.'],
  ['هذه الكتب ملكنا.', 'Questi libri sono i nostri.'],
  ['قلمي أفضل من قلمك.', 'La mia penna è migliore della tua.']
], [
  ['Questo libro è ___.', ['il mio', 'mio', 'me'], 'il mio', 'Pronome possessivo.'],
  ['Questa macchina è ___.', ['la sua', 'suo', 'lui'], 'la sua', 'Pronome possessivo.'],
  ['« il nostro » significa:', ['ملكنا', 'ملكه', 'ملكك'], 'ملكنا', 'Il nostro.'],
  ['I pronomi possessivi concordano con:', ['il nome posseduto', 'il possessore', 'il verbo'], 'il nome posseduto', 'مع الاسم المملوك.']
]),

L(44, 'I pronomi dimostrativi', [
  ['Quello', 'ذلك'], ['Quella', 'تلك'], ['Quelli', 'أولئك'], ['Quelle', 'تلك (جمع مؤنث)'],
  ['Questo', 'هذا'], ['Quello', 'ذاك'], ['Questa', 'هذه'], ['Quella', 'تلك']
], [
  ['هذا الكتاب أفضل من ذاك.', 'Questo libro è migliore di quello.'],
  ['هذه السيارة أفضل من تلك.', 'Questa macchina è migliore di quella.'],
  ['هؤلاء أفضل من أولئك.', 'Questi sono migliori di quelli.'],
  ['أريد هذا، لا ذاك.', 'Voglio questo, non quello.']
], [
  ['Questo libro è migliore di ___.', ['quello', 'quella', 'quelli'], 'quello', 'Quello للمذكر.'],
  ['Questa macchina è migliore di ___.', ['quella', 'quello', 'quelle'], 'quella', 'Quella للمؤنث.'],
  ['« questo » significa:', ['هذا', 'ذاك', 'تلك'], 'هذا', 'Questo = هذا.'],
  ['I pronomi dimostrativi concordano con:', ['il nome sostituito', 'il verbo', 'il soggetto'], 'il nome sostituito', 'مع الاسم المستبدل.']
]),

L(45, 'Connettivi logici: causa e conseguenza', [
  ['Perché', 'لأن'], ['Poiché', 'بما أن'], ['Siccome', 'بما أن'], ['Quindi', 'لذلك'],
  ['Di conseguenza', 'وبالتالي'], ['Per questo', 'لهذا السبب'], ['Come risultato', 'نتيجة لذلك'], ['Così', 'هكذا']
], [
  ['أنا متعب لأنني عملت.', 'Sono stanco perché ho lavorato.'],
  ['بما أنه مطر، سنبقى.', 'Siccome piove, restiamo.'],
  ['كان متعباً، لذلك نام.', 'Era stanco, quindi si è coricato.'],
  ['الجو بارد، وبالتالي سنبقى.', 'Fa freddo, di conseguenza restiamo.']
], [
  ['Sono stanco ___ ho lavorato.', ['perché', 'quindi', 'così'], 'perché', 'Perché = لأن.'],
  ['___ piove, restiamo.', ['Siccome', 'Quindi', 'Così'], 'Siccome', 'Siccome = بما أن.'],
  ['« quindi » significa:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'لذلك.'],
  ['« per questo » significa:', ['لهذا السبب', 'لأن', 'لكن'], 'لهذا السبب', 'لهذا السبب.']
]),

L(46, 'Connettivi: opposizione e concessione', [
  ['Ma', 'لكن'], ['Tuttavia', 'لكن'], ['Nonostante', 'مع ذلك'], ['Eppure', 'ومع ذلك'],
  ['Benché', 'رغم أن'], ['Nonostante', 'رغم'], ['Mentre', 'بينما'], ['Al contrario', 'في المقابل']
], [
  ['الجو بارد لكنني خرجت.', 'Fa freddo, ma sono uscito.'],
  ['كان متعباً ومع ذلك عمل.', 'Era stanco, tuttavia ha lavorato.'],
  ['رغم المطر، خرجنا.', 'Nonostante la pioggia, siamo usciti.'],
  ['في المقابل، هو أفضل.', 'Al contrario, è migliore.']
], [
  ['Fa freddo, ___ sono uscito.', ['ma', 'quindi', 'perché'], 'ma', 'Ma = لكن.'],
  ['___ la pioggia, siamo usciti.', ['Nonostante', 'Benché', 'Eppure'], 'Nonostante', 'Nonostante + اسم.'],
  ['« al contrario » significa:', ['في المقابل', 'لذلك', 'بالإضافة'], 'في المقابل', 'في المقابل.'],
  ['« eppure » significa:', ['ومع ذلك', 'لذلك', 'بالإضافة'], 'ومع ذلك', 'ومع ذلك.']
]),

L(47, 'Connettivi: aggiunta e progressione', [
  ['Inoltre', 'علاوة على ذلك'], ['In più', 'بالإضافة'], ['D\'altra parte', 'من ناحية أخرى'], ['Poi', 'ثم'],
  ['Dopo', 'ثم'], ['Infine', 'أخيراً'], ['A proposito', 'بالمناسبة'], ['Soprattutto', 'فوق كل ذلك']
], [
  ['هو ذكي، علاوة على ذلك فهو مجتهد.', 'È intelligente, inoltre è lavoratore.'],
  ['بالإضافة إلى ذلك، هو لطيف.', 'In più, è gentile.'],
  ['أولاً، ثم ثانياً، وأخيراً.', 'Prima, poi dopo, infine.'],
  ['بالمناسبة، هو صديق.', 'A proposito, è un amico.']
], [
  ['È intelligente, ___ è lavoratore.', ['inoltre', 'quindi', 'ma'], 'inoltre', 'Inoltre = علاوة على ذلك.'],
  ['___, è gentile.', ['In più', 'Quindi', 'Ma'], 'In più', 'In più = بالإضافة.'],
  ['« d\'altra parte » significa:', ['من ناحية أخرى', 'لذلك', 'لكن'], 'من ناحية أخرى', 'من ناحية أخرى.'],
  ['« a proposito » significa:', ['بالمناسبة', 'أخيراً', 'أولاً'], 'بالمناسبة', 'بالمناسبة.']
]),

L(48, 'Connettivi: scopo e ipotesi', [
  ['Per', 'لـ'], ['Perché', 'لكي'], ['Affinché', 'لكي'], ['Al fine di', 'لكي'],
  ['Se', 'إذا'], ['A patto che', 'بشرط أن'], ['Nel caso in cui', 'في حال'], ['Purché', 'بشرط أن']
], [
  ['أدرس لأنجح.', 'Studio per superare.'],
  ['أدرس لكي أنجح.', 'Studio affinché io superi.'],
  ['إذا أمطرت، سنبقى.', 'Se piove, restiamo.'],
  ['بشرط أن تنجح.', 'A patto che tu superi.']
], [
  ['Studio ___ superare.', ['per', 'affinché', 'perché'], 'per', 'Per + infinito.'],
  ['Studio ___ io superi.', ['affinché', 'al fine di', 'per'], 'affinché', 'Affinché + congiuntivo.'],
  ['« al fine di » + :', ['infinito', 'congiuntivo', 'nome'], 'infinito', 'Al fine di + infinito.'],
  ['« a patto che » + :', ['congiuntivo', 'indicativo', 'infinito'], 'congiuntivo', 'Congiuntivo.']
]),

L(49, 'Marcatori del discorso', [
  ['Allora', 'إذن'], ['Dunque', 'إذن'], ['In effetti', 'في الحقيقة'], ['In realtà', 'في الواقع'],
  ['Prima', 'أولاً'], ['Poi', 'ثم'], ['Infine', 'أخيراً'], ['In sintesi', 'باختصار']
], [
  ['إذن، ماذا نفعل؟', 'Allora, cosa facciamo?'],
  ['في الحقيقة، لا أعرف.', 'In effetti, non lo so.'],
  ['أولاً، ثم ثانياً.', 'Prima, poi dopo.'],
  ['باختصار، نحن متأخرون.', 'In sintesi, siamo in ritardo.']
], [
  ['___, cosa facciamo?', ['Allora', 'Dunque', 'Infine'], 'Allora', 'Allora = إذن.'],
  ['___, non lo so.', ['In effetti', 'Allora', 'Dunque'], 'In effetti', 'In effetti = في الحقيقة.'],
  ['« in sintesi » significa:', ['باختصار', 'أولاً', 'ثم'], 'باختصار', 'باختصار.'],
  ['« in realtà » significa:', ['في الواقع', 'باختصار', 'أولاً'], 'في الواقع', 'في الواقع.']
]),

L(50, 'L\'ellissi e la sostituzione', [
  ['Il mio', 'ملكي'], ['Il tuo', 'ملكك'], ['Quello', 'هذا'], ['Quella', 'تلك'],
  ['Sottinteso', 'مفهوم ضمنياً'], ['Implicito', 'ضمني'], ['Omettere', 'يحذف'], ['Evitare la ripetizione', 'تجنب التكرار']
], [
  ['أريد هذا الكتاب، وأنت تريد ذاك.', 'Voglio questo libro, e tu vuoi quello.'],
  ['قلمي أفضل من قلمك.', 'La mia penna è migliore della tua.'],
  ['أنا أحبها، وأنت أيضاً.', 'Io la amo, e tu anche.'],
  ['هو ذكي، وهي أيضاً.', 'Lui è intelligente, e lei anche.']
], [
  ['Voglio questo libro, e tu vuoi ___.', ['quello', 'il tuo', 'quella'], 'quello', 'Pronome dimostrativo.'],
  ['La mia penna è migliore della ___.', ['tua', 'mia', 'sua'], 'tua', 'Pronome possessivo.'],
  ['L\'ellissi evita:', ['la ripetizione', 'il futuro', 'il passato'], 'la ripetizione', 'تجنب التكرار.'],
  ['« anch\'io » significa:', ['وأنا أيضاً', 'أنا لا', 'أنا فقط'], 'وأنا أيضاً', 'وأنا أيضاً.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_IT_B2.push(

L(51, 'Il lavoro e la carriera', [
  ['Carriera', 'مسار مهني'], ['Professione', 'مهنة'], ['Promozione', 'ترقية'], ['Dimissioni', 'استقالة'],
  ['Stipendio', 'راتب'], ['Benefici', 'مزايا'], ['Scadenza', 'موعد نهائي'], ['Collega', 'زميل'],
  ['Impiegato', 'موظف'], ['Datore di lavoro', 'صاحب العمل']
], [
  ['أريد تحسين مسيرتي المهنية.', 'Voglio migliorare la mia carriera.'],
  ['حصلت على ترقية.', 'Ho ottenuto una promozione.'],
  ['قدمت استقالتي.', 'Mi sono dimesso.'],
  ['الراتب جيد والمزايا أفضل.', 'Lo stipendio è buono e i benefici sono migliori.']
], [
  ['Ha ottenuto una ___', ['promozione', 'dimissioni', 'scadenza'], 'promozione', 'ترقية.'],
  ['Ha ___', ['dato le dimissioni', 'promosso', 'lavorato'], 'dato le dimissioni', 'استقال.'],
  ['« carriera » significa:', ['مسار مهني', 'وظيفة', 'راتب'], 'مسار مهني', 'المسار المهني.'],
  ['« benefici » significa:', ['مزايا', 'رواتب', 'خصومات'], 'مزايا', 'المزايا.']
]),

L(52, 'La ricerca di lavoro', [
  ['CV', 'سيرة ذاتية'], ['Lettera di presentazione', 'خطاب تقديم'], ['Referenza', 'توصية'], ['Candidato', 'مرشح'],
  ['Qualifica', 'مؤهل'], ['Esperienza', 'خبرة'], ['Punti di forza', 'نقاط قوة'], ['Punti deboli', 'نقاط ضعف'],
  ['Aspettative salariali', 'توقعات الراتب'], ['Assumere', 'يوظف']
], [
  ['أرسلت سيرتي الذاتية.', 'Ho inviato il mio CV.'],
  ['أحتاج خطاب تقديم.', 'Ho bisogno di una lettera di presentazione.'],
  ['ما هي توقعاتك للراتب؟', 'Quali sono le tue aspettative salariali?'],
  ['ما هي نقاط قوتك وضعفك؟', 'Quali sono i tuoi punti di forza e di debolezza?']
], [
  ['Ho inviato il mio ___', ['CV', 'referenza', 'candidato'], 'CV', 'السيرة الذاتية.'],
  ['A person applying for a job:', ['candidato', 'datore di lavoro', 'referenza'], 'candidato', 'المرشح.'],
  ['« referenza » significa:', ['توصية', 'سيرة', 'مقابلة'], 'توصية', 'التوصية.'],
  ['« aspettative salariali »:', ['توقعات الراتب', 'الراتب الحالي', 'مزايا'], 'توقعات الراتب', 'توقعات الراتب.']
]),

L(53, 'I colloqui di lavoro', [
  ['Colloquio', 'مقابلة'], ['Selezionatore', 'مسؤول التوظيف'], ['Posizione', 'منصب'], ['Missione', 'مهمة'],
  ['Responsabilità', 'مسؤوليات'], ['Competenze', 'كفاءات'], ['Motivazione', 'دافع'], ['Disponibilità', 'تفرغ']
], [
  ['لدي مقابلة عمل غداً.', 'Ho un colloquio di lavoro domani.'],
  ['ما هو منصبك؟', 'Qual è la tua posizione?'],
  ['ما هي مسؤولياتك؟', 'Quali sono le tue responsabilità?'],
  ['أنا متفرغ من الاثنين.', 'Sono disponibile da lunedì.']
], [
  ['Ho un ___ di lavoro domani.', ['colloquio', 'posizione', 'missione'], 'colloquio', 'مقابلة.'],
  ['Qual è la tua ___ ?', ['posizione', 'selezionatore', 'motivazione'], 'posizione', 'المنصب.'],
  ['« competenze » significa:', ['كفاءات', 'مهام', 'دافع'], 'كفاءات', 'الكفاءات.'],
  ['« disponibilità » significa:', ['تفرغ', 'مقابلة', 'راتب'], 'تفرغ', 'التفرغ.']
]),

L(54, 'Il mondo degli affari', [
  ['Azienda', 'شركة'], ['Società', 'شركة'], ['Cliente', 'عميل'], ['Fornitore', 'مورد'],
  ['Socio', 'شريك'], ['Contratto', 'عقد'], ['Fatturato', 'رقم الأعمال'], ['Profitto', 'ربح']
], [
  ['أعمل في شركة كبيرة.', 'Lavoro in una grande azienda.'],
  ['العميل راضٍ.', 'Il cliente è soddisfatto.'],
  ['وقعنا عقداً.', 'Abbiamo firmato un contratto.'],
  ['رقم الأعمال ارتفع.', 'Il fatturato è aumentato.']
], [
  ['Lavoro in una grande ___', ['azienda', 'cliente', 'profitto'], 'azienda', 'شركة.'],
  ['Il ___ è soddisfatto.', ['cliente', 'fornitore', 'contratto'], 'cliente', 'العميل.'],
  ['« fatturato » significa:', ['رقم الأعمال', 'الربح', 'العقد'], 'رقم الأعمال', 'رقم الأعمال.'],
  ['« profitto » significa:', ['ربح', 'خسارة', 'راتب'], 'ربح', 'الربح.']
]),

L(55, 'L\'economia e il commercio', [
  ['Economia', 'اقتصاد'], ['Mercato', 'سوق'], ['Offerta', 'عرض'], ['Domanda', 'طلب'],
  ['Inflazione', 'تضخم'], ['Crescita', 'نمو'], ['Importazione', 'استيراد'], ['Esportazione', 'تصدير']
], [
  ['الاقتصاد ينمو.', 'L\'economia cresce.'],
  ['العرض والطلب مهمان.', 'L\'offerta e la domanda sono importanti.'],
  ['التضخم ارتفع.', 'L\'inflazione è aumentata.'],
  ['الصادرات زادت.', 'Le esportazioni sono aumentate.']
], [
  ['L\'___ cresce.', ['economia', 'offerta', 'inflazione'], 'economia', 'الاقتصاد.'],
  ['L\'offerta e la ___ sono importanti.', ['domanda', 'inflazione', 'crescita'], 'domanda', 'الطلب.'],
  ['« inflazione » significa:', ['تضخم', 'نمو', 'سوق'], 'تضخم', 'التضخم.'],
  ['« esportazione » significa:', ['تصدير', 'استيراد', 'نمو'], 'تصدير', 'التصدير.']
]),

L(56, 'La finanza e le banche', [
  ['Conto', 'حساب'], ['Tasso d\'interesse', 'سعر فائدة'], ['Prestito', 'قرض'], ['Mutuo', 'رهن عقاري'],
  ['Valuta', 'عملة'], ['Tasso di cambio', 'سعر صرف'], ['Bonifico', 'تحويل'], ['Prelevare', 'يسحب'],
  ['Depositare', 'يودع'], ['Risparmi', 'مدخرات']
], [
  ['أريد فتح حساب.', 'Voglio aprire un conto.'],
  ['ما هو سعر الفائدة؟', 'Qual è il tasso d\'interesse?'],
  ['أحتاج قرضاً.', 'Ho bisogno di un prestito.'],
  ['أريد تحويل الأموال.', 'Voglio fare un bonifico.']
], [
  ['Voglio aprire un ___', ['conto', 'prestito', 'bonifico'], 'conto', 'الحساب.'],
  ['Qual è il tasso d\'___ ?', ['interesse', 'bonifico', 'cambio'], 'interesse', 'سعر الفائدة.'],
  ['« prestito » significa:', ['قرض', 'حساب', 'عملة'], 'قرض', 'القرض.'],
  ['« prelevare » significa:', ['يسحب', 'يودع', 'يحول'], 'يسحب', 'يسحب.']
]),

L(57, 'Il marketing e la pubblicità', [
  ['Pubblicità', 'إعلان'], ['Campagna', 'حملة'], ['Slogan', 'شعار'], ['Pubblico target', 'جمهور مستهدف'],
  ['Cartellone pubblicitario', 'لوحة إعلانية'], ['Sponsor', 'راعٍ'], ['Promuovere', 'يروّج'], ['Notorietà', 'شهرة']
], [
  ['الإعلان مشهور.', 'La pubblicità è famosa.'],
  ['الحملة الإعلانية ناجحة.', 'La campagna pubblicitaria è riuscita.'],
  ['الشعار جذاب.', 'Lo slogan è accattivante.'],
  ['الجمهور المستهدف شباب.', 'Il pubblico target è giovane.']
], [
  ['La ___ è famosa.', ['pubblicità', 'slogan', 'campagna'], 'pubblicità', 'الإعلان.'],
  ['Lo ___ è accattivante.', ['slogan', 'pubblicità', 'sponsor'], 'slogan', 'الشعار.'],
  ['« campagna » significa:', ['حملة', 'إعلان', 'شعار'], 'حملة', 'الحملة.'],
  ['« pubblico target » significa:', ['الجمهور المستهدف', 'الراعي', 'الشعار'], 'الجمهور المستهدف', 'الجمهور المستهدف.']
]),

L(58, 'Il commercio online', [
  ['Sito web', 'موقع'], ['Carrello', 'سلة'], ['Ordine', 'طلب'], ['Consegna', 'توصيل'],
  ['Pagamento sicuro', 'دفع آمن'], ['Reso', 'إرجاع'], ['Recensione', 'تقييم العميل'], ['Tracciamento ordine', 'تتبع الطلب']
], [
  ['أطلب عبر الإنترنت.', 'Ordino online.'],
  ['التوصيل سريع.', 'La consegna è rapida.'],
  ['الدفع آمن.', 'Il pagamento è sicuro.'],
  ['يمكنني إرجاع المنتج.', 'Posso restituire il prodotto.']
], [
  ['___ online.', ['Ordino', 'Consegna', 'Carrello'], 'Ordino', 'أطلب.'],
  ['La ___ è rapida.', ['consegna', 'ordine', 'reso'], 'consegna', 'التوصيل.'],
  ['« carrello » significa:', ['سلة', 'طلب', 'إرجاع'], 'سلة', 'السلة.'],
  ['« recensione » significa:', ['تقييم العميل', 'طلب', 'دفع'], 'تقييم العميل', 'تقييم العميل.']
]),

L(59, 'Le riunioni e la gestione', [
  ['Riunione', 'اجتماع'], ['Ordine del giorno', 'جدول الأعمال'], ['Verbale', 'محضر'], ['Decisione', 'قرار'],
  ['Scadenza', 'موعد نهائي'], ['Priorità', 'أولوية'], ['Budget', 'ميزانية'], ['Obiettivo', 'هدف']
], [
  ['لدينا اجتماع غداً.', 'Abbiamo una riunione domani.'],
  ['ما هو جدول الأعمال؟', 'Qual è l\'ordine del giorno?'],
  ['أعد المحضر.', 'Redigi il verbale.'],
  ['ما هي الأولويات؟', 'Quali sono le priorità?']
], [
  ['Abbiamo una ___ domani.', ['riunione', 'decisione', 'scadenza'], 'riunione', 'اجتماع.'],
  ['Qual è l\'___ del giorno?', ['ordine', 'budget', 'obiettivo'], 'ordine', 'جدول الأعمال.'],
  ['« verbale » significa:', ['محضر', 'قرار', 'ميزانية'], 'محضر', 'المحضر.'],
  ['« scadenza » significa:', ['موعد نهائي', 'أولوية', 'هدف'], 'موعد نهائي', 'الموعد النهائي.']
]),

L(60, 'La negoziazione', [
  ['Negoziare', 'يتفاوض'], ['Offerta', 'عرض'], ['Contro-offerta', 'عرض مضاد'], ['Compromesso', 'حل وسط'],
  ['Concessione', 'تنازل'], ['Accordo', 'اتفاق'], ['Rifiutare', 'يرفض'], ['Accettare', 'يقبل']
], [
  ['نحن نتفاوض على السعر.', 'Negoziiamo il prezzo.'],
  ['هذا عرضي النهائي.', 'Questa è la mia ultima offerta.'],
  ['نحتاج إلى حل وسط.', 'Abbiamo bisogno di un compromesso.'],
  ['أقبل الاتفاق.', 'Accetto l\'accordo.']
], [
  ['___ il prezzo.', ['Negoziiamo', 'Rifiutiamo', 'Accettiamo'], 'Negoziiamo', 'نتفاوض.'],
  ['Abbiamo bisogno di un ___', ['compromesso', 'rifiuto', 'concessione'], 'compromesso', 'حل وسط.'],
  ['« contro-offerta » significa:', ['عرض مضاد', 'اتفاق', 'تنازل'], 'عرض مضاد', 'العرض المضاد.'],
  ['« concessione » significa:', ['تنازل', 'اتفاق', 'رفض'], 'تنازل', 'التنازل.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_IT_B2.push(

L(61, 'La politica e il governo', [
  ['Governo', 'حكومة'], ['Elezioni', 'انتخابات'], ['Voto', 'تصويت'], ['Parlamento', 'برلمان'],
  ['Presidente', 'رئيس'], ['Ministro', 'وزير'], ['Politica', 'سياسة'], ['Democrazia', 'ديمقراطية'],
  ['Cittadino', 'مواطن'], ['Campagna', 'حملة']
], [
  ['الحكومة أعلنت سياسة جديدة.', 'Il governo ha annunciato una nuova politica.'],
  ['الانتخابات الشهر القادم.', 'Le elezioni sono il mese prossimo.'],
  ['الرئيس زار البلاد.', 'Il presidente ha visitato il paese.'],
  ['المواطنون يصوتون.', 'I cittadini votano.']
], [
  ['Il ___ ha annunciato una nuova politica.', ['governo', 'elezione', 'voto'], 'governo', 'الحكومة.'],
  ['Le ___ sono il mese prossimo.', ['elezioni', 'campagne', 'politiche'], 'elezioni', 'الانتخابات.'],
  ['« parlamento » significa:', ['برلمان', 'حكومة', 'وزير'], 'برلمان', 'البرلمان.'],
  ['« democrazia » significa:', ['ديمقراطية', 'حكومة', 'سياسة'], 'ديمقراطية', 'الديمقراطية.']
]),

L(62, 'Le elezioni e la democrazia', [
  ['Candidato', 'مرشح'], ['Partito', 'حزب'], ['Scheda elettorale', 'ورقة تصويت'], ['Urna', 'صندوق اقتراع'],
  ['Suffragio', 'اقتراع'], ['Maggioranza', 'أغلبية'], ['Opposizione', 'معارضة'], ['Astensione', 'امتناع']
], [
  ['المرشح قدم برنامجه.', 'Il candidato ha presentato il suo programma.'],
  ['وضعت الورقة في الصندوق.', 'Ho messo la scheda nell\'urna.'],
  ['حصل على الأغلبية.', 'Ha ottenuto la maggioranza.'],
  ['المعارضة انتقدت القرار.', 'L\'opposizione ha criticato la decisione.']
], [
  ['Il ___ ha presentato il suo programma.', ['candidato', 'partito', 'suffragio'], 'candidato', 'المرشح.'],
  ['Ha ottenuto la ___', ['maggioranza', 'opposizione', 'astensione'], 'maggioranza', 'الأغلبية.'],
  ['« urna » significa:', ['صندوق اقتراع', 'ورقة', 'حزب'], 'صندوق اقتراع', 'صندوق الاقتراع.'],
  ['« opposizione » significa:', ['معارضة', 'أغلبية', 'حزب'], 'معارضة', 'المعارضة.']
]),

L(63, 'Le questioni sociali', [
  ['Società', 'مجتمع'], ['Disuguaglianza', 'عدم مساواة'], ['Povertà', 'فقر'], ['Discriminazione', 'تمييز'],
  ['Diversità', 'تنوع'], ['Inclusione', 'شمول'], ['Giustizia', 'عدالة'], ['Carità', 'عمل خيري'],
  ['Benessere', 'رفاهية'], ['Diritti umani', 'حقوق الإنسان']
], [
  ['المساواة مهمة.', 'L\'uguaglianza è importante.'],
  ['الفقر مشكلة.', 'La povertà è un problema.'],
  ['التمييز غير مقبول.', 'La discriminazione è inaccettabile.'],
  ['التنوع قوة.', 'La diversità è una forza.']
], [
  ['L\'___ è importante.', ['uguaglianza', 'povertà', 'discriminazione'], 'uguaglianza', 'المساواة.'],
  ['La ___ è un problema.', ['povertà', 'diversità', 'giustizia'], 'povertà', 'الفقر.'],
  ['« disuguaglianza » significa:', ['عدم مساواة', 'مساواة', 'تنوع'], 'عدم مساواة', 'عدم المساواة.'],
  ['« diritti umani » significa:', ['حقوق الإنسان', 'عدالة', 'رفاهية'], 'حقوق الإنسان', 'حقوق الإنسان.']
]),

L(64, 'L\'immigrazione e la diversità', [
  ['Immigrazione', 'هجرة'], ['Immigrato', 'مهاجر'], ['Integrazione', 'اندماج'], ['Cultura', 'ثقافة'],
  ['Lingua', 'لغة'], ['Identità', 'هوية'], ['Tolleranza', 'تسامح'], ['Pregiudizio', 'تحيز']
], [
  ['الهجرة موضوع مهم.', 'L\'immigrazione è un tema importante.'],
  ['الاندماج ضروري.', 'L\'integrazione è necessaria.'],
  ['الثقافة تتغير.', 'La cultura cambia.'],
  ['التسامح مهم.', 'La tolleranza è importante.']
], [
  ['L\'___ è un tema importante.', ['immigrazione', 'integrazione', 'identità'], 'immigrazione', 'الهجرة.'],
  ['L\'___ è necessaria.', ['integrazione', 'immigrazione', 'tolleranza'], 'integrazione', 'الاندماج.'],
  ['« pregiudizio » significa:', ['تحيز', 'تسامح', 'هوية'], 'تحيز', 'التحيز.'],
  ['« tolleranza » significa:', ['تسامح', 'تحيز', 'اندماج'], 'تسامح', 'التسامح.']
]),

L(65, 'L\'ambiente e il clima', [
  ['Cambiamento climatico', 'تغير المناخ'], ['Riscaldamento globale', 'الاحتباس الحراري'], ['Effetto serra', 'تأثير الدفيئة'],
  ['Impronta di carbonio', 'بصمة كربونية'], ['Emissione', 'انبعاث'], ['Sostenibile', 'مستدام'],
  ['Rinnovabile', 'متجدد'], ['Deforestazione', 'إزالة الغابات'], ['Ecosistema', 'نظام بيئي'], ['Biodiversità', 'تنوع حيوي']
], [
  ['تغير المناخ مشكلة كبيرة.', 'Il cambiamento climatico è un grande problema.'],
  ['يجب تقليل الانبعاثات.', 'Dobbiamo ridurre le emissioni.'],
  ['الطاقة المتجددة مهمة.', 'L\'energia rinnovabile è importante.'],
  ['إزالة الغابات خطيرة.', 'La deforestazione è pericolosa.']
], [
  ['Il ___ climatico è un problema.', ['cambiamento', 'effetto', 'impronta'], 'cambiamento', 'تغير المناخ.'],
  ['Dobbiamo ridurre le ___', ['emissioni', 'ecosistemi', 'impronte'], 'emissioni', 'الانبعاثات.'],
  ['« sostenibile » significa:', ['مستدام', 'متجدد', 'خطير'], 'مستدام', 'مستدام.'],
  ['« biodiversità » significa:', ['تنوع حيوي', 'انبعاث', 'غابات'], 'تنوع حيوي', 'التنوع الحيوي.']
]),

L(66, 'L\'ecologia e la sostenibilità', [
  ['Ecologia', 'إيكولوجيا'], ['Inquinamento', 'تلوث'], ['Rifiuti', 'نفايات'], ['Riciclare', 'يعيد التدوير'],
  ['Riutilizzare', 'يعيد الاستخدام'], ['Ridurre', 'يقلل'], ['Discarica', 'مكب نفايات'], ['Plastica', 'بلاستيك'],
  ['Tossico', 'سام'], ['Eliminare', 'يتخلص']
], [
  ['التلوث يزداد.', 'L\'inquinamento aumenta.'],
  ['يجب إعادة التدوير.', 'Dobbiamo riciclare.'],
  ['البلاستيك خطر.', 'La plastica è pericolosa.'],
  ['تخلص من النفايات بشكل صحيح.', 'Elimina i rifiuti correttamente.']
], [
  ['Dobbiamo ___', ['riciclare', 'inquinare', 'eliminare'], 'riciclare', 'إعادة التدوير.'],
  ['___ è pericolosa.', ['La plastica', 'I rifiuti', 'Riciclare'], 'La plastica', 'البلاستيك.'],
  ['« tossico » significa:', ['سام', 'آمن', 'نظيف'], 'سام', 'سام.'],
  ['« discarica » significa:', ['مكب نفايات', 'مصنع', 'حديقة'], 'مكب نفايات', 'مكب النفايات.']
]),

L(67, 'I media e l\'informazione', [
  ['Titolo', 'عنوان رئيسي'], ['Giornalista', 'صحفي'], ['Trasmissione', 'بث'], ['Media', 'إعلام'],
  ['Copertura', 'تغطية'], ['Ultim\'ora', 'خبر عاجل'], ['Fonte', 'مصدر'], ['Intervista', 'مقابلة'],
  ['Articolo', 'مقال'], ['Editoriale', 'مقال افتتاحي']
], [
  ['العنوان الرئيسي مثير.', 'Il titolo è scioccante.'],
  ['الصحفي يكتب مقالاً.', 'Il giornalista scrive un articolo.'],
  ['البث مباشر.', 'La trasmissione è in diretta.'],
  ['المصدر موثوق.', 'La fonte è affidabile.']
], [
  ['Il ___ è scioccante.', ['titolo', 'fonte', 'copertura'], 'titolo', 'العنوان.'],
  ['La ___ è affidabile.', ['fonte', 'titolo', 'articolo'], 'fonte', 'المصدر.'],
  ['« ultim\'ora » significa:', ['خبر عاجل', 'مقال', 'مقابلة'], 'خبر عاجل', 'خبر عاجل.'],
  ['« editoriale » significa:', ['مقال افتتاحي', 'خبر', 'تغطية'], 'مقال افتتاحي', 'مقال افتتاحي.']
]),

L(68, 'I social network', [
  ['Pubblicazione', 'منشور'], ['Mi piace', 'إعجاب'], ['Commento', 'تعليق'], ['Condividere', 'مشاركة'],
  ['Follower', 'متابع'], ['Feed', 'تغذية'], ['Profilo', 'ملف شخصي'], ['Notifica', 'إشعار'],
  ['Influencer', 'مؤثر'], ['Virale', 'فيروسي']
], [
  ['أنشر صورة كل يوم.', 'Pubblico una foto ogni giorno.'],
  ['إعجابات كثيرة على الصورة.', 'Molti mi piace sulla foto.'],
  ['أضفت تعليقاً.', 'Ho aggiunto un commento.'],
  ['لدي إشعارات جديدة.', 'Ho nuove notifiche.']
], [
  ['___ una foto ieri.', ['Ho pubblicato', 'Pubblico', 'Pubblicherò'], 'Ho pubblicato', 'الماضي = passato prossimo.'],
  ['Ha 10.000 ___', ['follower', 'commenti', 'post'], 'follower', 'متابعين.'],
  ['« profilo » significa:', ['ملف شخصي', 'منشور', 'إعجاب'], 'ملف شخصي', 'الملف الشخصي.'],
  ['« notifica » significa:', ['إشعار', 'تعليق', 'مشاركة'], 'إشعار', 'الإشعار.']
]),

L(69, 'La stampa e la libertà di espressione', [
  ['Stampa', 'صحافة'], ['Libertà di espressione', 'حرية التعبير'], ['Censura', 'رقابة'], ['Giornale', 'صحيفة'],
  ['Abbonamento', 'اشتراك'], ['Reportage', 'تقرير'], ['Inchiesta', 'تحقيق'], ['Opinione', 'رأي']
], [
  ['حرية التعبير مهمة.', 'La libertà di espressione è importante.'],
  ['الرقابة ممنوعة.', 'La censura è proibita.'],
  ['قرأت الصحيفة اليوم.', 'Ho letto il giornale oggi.'],
  ['أنا مشترك في الصحيفة.', 'Sono abbonato al giornale.']
], [
  ['La libertà di ___ è importante.', ['espressione', 'stampa', 'opinione'], 'espressione', 'حرية التعبير.'],
  ['La ___ è proibita.', ['censura', 'stampa', 'inchiesta'], 'censura', 'الرقابة.'],
  ['« inchiesta » significa:', ['تحقيق', 'تقرير', 'رأي'], 'تحقيق', 'التحقيق.'],
  ['« abbonamento » significa:', ['اشتراك', 'صحيفة', 'رأي'], 'اشتراك', 'الاشتراك.']
]),

L(70, 'La tecnologia e l\'IA', [
  ['Intelligenza artificiale', 'ذكاء اصطناعي'], ['Apprendimento automatico', 'تعلم آلي'], ['Algoritmo', 'خوارزمية'],
  ['Robot', 'روبوت'], ['Automazione', 'أتمتة'], ['Dati', 'بيانات'], ['Programmazione', 'برمجة'],
  ['Chatbot', 'روبوت محادثة'], ['Autonomo', 'ذاتي'], ['Virtuale', 'افتراضي']
], [
  ['الذكاء الاصطناعي يتطور بسرعة.', 'L\'IA si sviluppa rapidamente.'],
  ['الخوارزمية تحلل البيانات.', 'L\'algoritmo analizza i dati.'],
  ['الروبوتات تعمل في المصانع.', 'I robot lavorano nelle fabbriche.'],
  ['الأتمتة توفر الوقت.', 'L\'automazione fa risparmiare tempo.']
], [
  ['IA means:', ['intelligenza artificiale', 'internet automatico', 'ingresso avanzato'], 'intelligenza artificiale', 'الذكاء الاصطناعي.'],
  ['___ analizza i dati.', ['L\'algoritmo', 'Il robot', 'Il chatbot'], 'L\'algoritmo', 'الخوارزمية.'],
  ['« automazione » significa:', ['أتمتة', 'برمجة', 'بيانات'], 'أتمتة', 'الأتمتة.'],
  ['« autonomo » significa:', ['ذاتي', 'افتراضي', 'آلي'], 'ذاتي', 'ذاتي.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_IT_B2.push(

L(71, 'La scienza e la ricerca', [
  ['Ricerca', 'بحث'], ['Esperimento', 'تجربة'], ['Ipotesi', 'فرضية'], ['Prova', 'دليل'],
  ['Teoria', 'نظرية'], ['Scoperta', 'اكتشاف'], ['Dati', 'بيانات'], ['Laboratorio', 'مختبر'],
  ['Analisi', 'تحليل'], ['Risultati', 'نتائج']
], [
  ['نجري بحثاً.', 'Facciamo ricerca.'],
  ['التجربة نجحت.', 'L\'esperimento è riuscito.'],
  ['النظرية مثبتة.', 'La teoria è provata.'],
  ['الاكتشاف مذهل.', 'La scoperta è straordinaria.']
], [
  ['Facciamo ___', ['ricerca', 'teoria', 'scoperta'], 'ricerca', 'بحث.'],
  ['L\'___ è riuscito.', ['esperimento', 'ipotesi', 'dati'], 'esperimento', 'تجربة.'],
  ['« ipotesi » significa:', ['فرضية', 'نظرية', 'دليل'], 'فرضية', 'الفرضية.'],
  ['« prova » significa:', ['دليل', 'بيانات', 'تحليل'], 'دليل', 'الدليل.']
]),

L(72, 'Scoperte e invenzioni', [
  ['Invenzione', 'اختراع'], ['Inventore', 'مخترع'], ['Scoperta', 'اكتشاف'], ['Brevetto', 'براءة اختراع'],
  ['Innovazione', 'ابتكار'], ['Progresso', 'تقدم'], ['Svolta', 'اختراق'], ['Prototipo', 'نموذج أولي']
], [
  ['الاختراع مذهل.', 'L\'invenzione è straordinaria.'],
  ['المخترع مشهور.', 'L\'inventore è famoso.'],
  ['هذا ابتكار مهم.', 'Questa è un\'innovazione importante.'],
  ['سجلنا براءة اختراع.', 'Abbiamo registrato un brevetto.']
], [
  ['L\'___ è straordinaria.', ['invenzione', 'brevetto', 'prototipo'], 'invenzione', 'الاختراع.'],
  ['L\'___ è famoso.', ['inventore', 'invenzione', 'progresso'], 'inventore', 'المخترع.'],
  ['« brevetto » significa:', ['براءة اختراع', 'اكتشاف', 'ابتكار'], 'براءة اختراع', 'براءة الاختراع.'],
  ['« svolta » significa:', ['اختراق', 'ابتكار', 'تقدم'], 'اختراق', 'الاختراق.']
]),

L(73, 'Lo spazio e l\'esplorazione', [
  ['Spazio', 'فضاء'], ['Universo', 'كون'], ['Pianeta', 'كوكب'], ['Galassia', 'مجرة'],
  ['Astronauta', 'رائد فضاء'], ['Satellite', 'قمر صناعي'], ['Navicella spaziale', 'مركبة فضائية'], ['Orbita', 'مدار'],
  ['Missione', 'مهمة'], ['Lancio', 'إطلاق']
], [
  ['الفضاء واسع.', 'Lo spazio è vasto.'],
  ['رواد الفضاء يعملون.', 'Gli astronauti lavorano.'],
  ['القمر تابع للأرض.', 'La Luna è il satellite della Terra.'],
  ['الإطلاق نجح.', 'Il lancio è riuscito.']
], [
  ['Lo ___ è vasto.', ['spazio', 'galassia', 'orbita'], 'spazio', 'الفضاء.'],
  ['Il ___ è riuscito.', ['lancio', 'orbita', 'navicella'], 'lancio', 'الإطلاق.'],
  ['« astronauta » significa:', ['رائد فضاء', 'مجرة', 'كوكب'], 'رائد فضاء', 'رائد الفضاء.'],
  ['« galassia » significa:', ['مجرة', 'كون', 'كوكب'], 'مجرة', 'المجرة.']
]),

L(74, 'La medicina e la salute pubblica', [
  ['Medicina', 'طب'], ['Salute pubblica', 'صحة عامة'], ['Vaccino', 'لقاح'], ['Epidemia', 'وباء'],
  ['Ospedale', 'مستشفى'], ['Pronto soccorso', 'طوارئ'], ['Diagnosi', 'تشخيص'], ['Trattamento', 'علاج']
], [
  ['الطب يتقدم.', 'La medicina avanza.'],
  ['اللقاح مهم.', 'Il vaccino è importante.'],
  ['الوباء انتشر.', 'L\'epidemia si è diffusa.'],
  ['الطوارئ مفتوحة.', 'Il pronto soccorso è aperto.']
], [
  ['La ___ avanza.', ['medicina', 'epidemia', 'urgenza'], 'medicina', 'الطب.'],
  ['Il ___ è importante.', ['vaccino', 'diagnosi', 'trattamento'], 'vaccino', 'اللقاح.'],
  ['« epidemia » significa:', ['وباء', 'لقاح', 'تشخيص'], 'وباء', 'الوباء.'],
  ['« trattamento » significa:', ['علاج', 'تشخيص', 'لقاح'], 'علاج', 'العلاج.']
]),

L(75, 'La psicologia e il benessere', [
  ['Psicologia', 'علم النفس'], ['Stress', 'توتر'], ['Ansia', 'قلق'], ['Depressione', 'اكتئاب'],
  ['Terapia', 'علاج'], ['Meditazione', 'تأمل'], ['Benessere', 'رفاهية'], ['Equilibrio', 'توازن']
], [
  ['أعاني من التوتر.', 'Soffro di stress.'],
  ['أحتاج للاسترخاء.', 'Ho bisogno di rilassarmi.'],
  ['التأمل يساعد.', 'La meditazione aiuta.'],
  ['الصحة النفسية مهمة.', 'La salute mentale è importante.']
], [
  ['Soffro di ___', ['stress', 'meditazione', 'terapia'], 'stress', 'التوتر.'],
  ['La ___ aiuta.', ['meditazione', 'ansia', 'depressione'], 'meditazione', 'التأمل.'],
  ['« ansia » significa:', ['قلق', 'توتر', 'اكتئاب'], 'قلق', 'القلق.'],
  ['« equilibrio » significa:', ['توازن', 'رفاهية', 'علاج'], 'توازن', 'التوازن.']
]),

L(76, 'La letteratura', [
  ['Romanzo', 'رواية'], ['Poesia', 'شعر'], ['Autore', 'مؤلف'], ['Trama', 'حبكة'],
  ['Personaggio', 'شخصية'], ['Narrativa', 'خيال'], ['Saggistica', 'غير خيالي'], ['Biografia', 'سيرة'],
  ['Autobiografia', 'سيرة ذاتية'], ['Bestseller', 'الأكثر مبيعاً']
], [
  ['أقرأ رواية.', 'Sto leggendo un romanzo.'],
  ['المؤلف مشهور.', 'L\'autore è famoso.'],
  ['أحب الشعر.', 'Amo la poesia.'],
  ['هذه السيرة الذاتية مؤثرة.', 'Questa autobiografia è commovente.']
], [
  ['Sto leggendo un ___', ['romanzo', 'autore', 'poesia'], 'romanzo', 'الرواية.'],
  ['L\'___ è famoso.', ['autore', 'romanzo', 'trama'], 'autore', 'المؤلف.'],
  ['« narrativa » significa:', ['خيال', 'واقع', 'شعر'], 'خيال', 'الخيال.'],
  ['« biografia » significa:', ['سيرة', 'رواية', 'شعر'], 'سيرة', 'السيرة.']
]),

L(77, 'Il cinema e il teatro', [
  ['Film', 'فيلم'], ['Cinema', 'سينما'], ['Attore', 'ممثل'], ['Regista', 'مخرج'],
  ['Trama', 'حبكة'], ['Personaggio', 'شخصية'], ['Seguito', 'جزء ثانٍ'], ['Trailer', 'إعلان']
], [
  ['شاهدت فيلماً رائعاً أمس.', 'Ho visto un bel film ieri.'],
  ['المخرج مشهور.', 'Il regista è famoso.'],
  ['الحبكة مثيرة.', 'La trama è avvincente.'],
  ['شخصيتي المفضلة هي البطل.', 'Il mio personaggio preferito è l\'eroe.']
], [
  ['Il ___ è famoso.', ['regista', 'attore', 'personaggio'], 'regista', 'المخرج.'],
  ['La ___ è avvincente.', ['trama', 'trailer', 'seguito'], 'trama', 'الحبكة.'],
  ['« trailer » significa:', ['إعلان', 'فيلم', 'مخرج'], 'إعلان', 'الإعلان.'],
  ['« seguito » significa:', ['جزء ثانٍ', 'إعلان', 'فيلم أول'], 'جزء ثانٍ', 'الجزء الثاني.']
]),

L(78, 'Le arti e la cultura', [
  ['Arte', 'فن'], ['Pittura', 'رسم'], ['Scultura', 'نحت'], ['Esposizione', 'معرض'],
  ['Galleria', 'صالة عرض'], ['Capolavoro', 'تحفة فنية'], ['Museo', 'متحف'], ['Artista', 'فنان']
], [
  ['المعرض مثير.', 'L\'esposizione è interessante.'],
  ['النحت تحفة فنية.', 'La scultura è un capolavoro.'],
  ['المتحف كبير.', 'Il museo è grande.'],
  ['الفنان مشهور.', 'L\'artista è famoso.']
], [
  ['L\'___ è interessante.', ['esposizione', 'galleria', 'museo'], 'esposizione', 'المعرض.'],
  ['La ___ è un capolavoro.', ['scultura', 'pittura', 'galleria'], 'scultura', 'النحت.'],
  ['« capolavoro » significa:', ['تحفة فنية', 'معرض', 'متحف'], 'تحفة فنية', 'تحفة فنية.'],
  ['« galleria » significa:', ['صالة عرض', 'متحف', 'رسم'], 'صالة عرض', 'صالة العرض.']
]),

L(79, 'La musica', [
  ['Canzone', 'أغنية'], ['Cantante', 'مغنٍ'], ['Banda', 'فرقة'], ['Concerto', 'حفل'],
  ['Testo', 'كلمات الأغنية'], ['Strumento', 'آلة موسيقية'], ['Album', 'ألبوم'], ['Melodia', 'لحن']
], [
  ['هذه أغنيتي المفضلة.', 'Questa è la mia canzone preferita.'],
  ['المغني مشهور.', 'Il cantante è famoso.'],
  ['لدينا حفل الليلة.', 'Abbiamo un concerto stasera.'],
  ['أعزف على الجيتار.', 'Suono la chitarra.']
], [
  ['Amo questa ___', ['canzone', 'band', 'album'], 'canzone', 'الأغنية.'],
  ['Un gruppo di musicisti:', ['band', 'album', 'cantante'], 'band', 'الفرقة.'],
  ['« testo » significa:', ['كلمات الأغنية', 'لحن', 'آلة'], 'كلمات الأغنية', 'كلمات الأغنية.'],
  ['« strumento » significa:', ['آلة موسيقية', 'أغنية', 'ألبوم'], 'آلة موسيقية', 'الآلة.']
]),

L(80, 'Il patrimonio e le tradizioni', [
  ['Patrimonio', 'تراث'], ['Tradizione', 'تقليد'], ['Usanza', 'عرف'], ['Cultura', 'ثقافة'],
  ['Folclore', 'فلكلور'], ['Generazione', 'جيل'], ['Festa', 'عيد'], ['Rituale', 'طقس']
], [
  ['الثقافة العربية غنية.', 'La cultura araba è ricca.'],
  ['هذا تقليد قديم.', 'Questa è una vecchia tradizione.'],
  ['التراث مهم.', 'Il patrimonio è importante.'],
  ['نحتفل بالمهرجان.', 'Celebriamo la festa.']
], [
  ['La ___ è ricca.', ['cultura', 'usanza', 'rituale'], 'cultura', 'الثقافة.'],
  ['Questa è una vecchia ___', ['tradizione', 'patrimonio', 'festa'], 'tradizione', 'التقليد.'],
  ['« patrimonio » significa:', ['تراث', 'ثقافة', 'تقليد'], 'تراث', 'التراث.'],
  ['« rituale » significa:', ['طقس', 'مهرجان', 'عرف'], 'طقس', 'الطقس.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_IT_B2.push(

L(81, 'Gli studi superiori', [
  ['Università', 'جامعة'], ['Facoltà', 'كلية'], ['Laurea triennale', 'إجازة'], ['Laurea magistrale', 'ماجستير'],
  ['Dottorato', 'دكتوراه'], ['Borsa di studio', 'منحة'], ['Tasse universitarie', 'رسوم دراسية'], ['Campus', 'حرم جامعي']
], [
  ['أدرس في الجامعة.', 'Studio all\'università.'],
  ['حصلت على منحة.', 'Ho ottenuto una borsa di studio.'],
  ['الرسوم مرتفعة.', 'Le tasse universitarie sono elevate.'],
  ['الجامعة كبيرة.', 'L\'università è grande.']
], [
  ['Studio all\'___', ['università', 'borsa', 'facoltà'], 'università', 'الجامعة.'],
  ['Ho ottenuto una ___', ['borsa di studio', 'laurea', 'facoltà'], 'borsa di studio', 'المنحة.'],
  ['« laurea triennale » significa:', ['إجازة', 'ماجستير', 'دكتوراه'], 'إجازة', 'الإجازة.'],
  ['« tasse universitarie » significa:', ['رسوم دراسية', 'منحة', 'كلية'], 'رسوم دراسية', 'الرسوم.']
]),

L(82, 'La formazione continua', [
  ['Formazione', 'تدريب'], ['Tirocinio', 'تدريب'], ['Workshop', 'ورشة'], ['Seminario', 'ندوة'],
  ['Diploma', 'شهادة'], ['Certificazione', 'اعتماد'], ['Competenza', 'كفاءة'], ['Apprendimento', 'تعلّم']
], [
  ['أتابع تدريباً.', 'Sto facendo una formazione.'],
  ['أحتاج إلى ورشة.', 'Ho bisogno di un workshop.'],
  ['حصلت على شهادة.', 'Ho ottenuto un diploma.'],
  ['التعلم المستمر مهم.', 'L\'apprendimento continuo è importante.']
], [
  ['Sto facendo una ___', ['formazione', 'certificazione', 'competenza'], 'formazione', 'تدريب.'],
  ['Ho bisogno di un ___', ['workshop', 'diploma', 'apprendimento'], 'workshop', 'ورشة.'],
  ['« certificazione » significa:', ['اعتماد', 'ورشة', 'تدريب'], 'اعتماد', 'الاعتماد.'],
  ['« competenza » significa:', ['كفاءة', 'شهادة', 'تدريب'], 'كفاءة', 'الكفاءة.']
]),

L(83, 'Il viaggio e il turismo', [
  ['Destinazione', 'وجهة'], ['Itinerario', 'مسار'], ['Alloggio', 'إقامة'], ['Souvenir', 'تذكار'],
  ['Attrazione turistica', 'معلم سياحي'], ['Viaggio organizzato', 'رحلة منظمة'], ['Cucina locale', 'مأكولات محلية'], ['Assicurazione di viaggio', 'تأمين سفر']
], [
  ['ما هي وجهتك؟', 'Qual è la tua destinazione?'],
  ['أحتاج مساراً.', 'Ho bisogno di un itinerario.'],
  ['الإقامة جيدة.', 'L\'alloggio è buono.'],
  ['أحب المأكولات المحلية.', 'Amo la cucina locale.']
], [
  ['Qual è la tua ___ ?', ['destinazione', 'souvenir', 'itinerario'], 'destinazione', 'الوجهة.'],
  ['Ho bisogno di un ___', ['itinerario', 'alloggio', 'souvenir'], 'itinerario', 'المسار.'],
  ['« alloggio » significa:', ['إقامة', 'وجهة', 'تذكار'], 'إقامة', 'الإقامة.'],
  ['« souvenir » significa:', ['تذكار', 'رحلة', 'وجهة'], 'تذكار', 'التذكار.']
]),

L(84, 'I trasporti', [
  ['Ingorgo', 'زحام مروري'], ['Ora di punta', 'ساعة الذروة'], ['Trasporto pubblico', 'نقل عام'],
  ['Tariffa', 'أجرة'], ['Pedone', 'مشاة'], ['Ciclista', 'راكب دراجة'], ['Corsia', 'مسار'],
  ['Autostrada', 'طريق سريع'], ['Semaforo', 'إشارة مرور'], ['Attraversamento pedonale', 'معبر مشاة']
], [
  ['الزحام المروري فظيع.', 'L\'ingorgo è terribile.'],
  ['أستخدم النقل العام.', 'Uso il trasporto pubblico.'],
  ['ساعة الذروة مزدحمة.', 'L\'ora di punta è affollata.'],
  ['هناك إشارة مرور.', 'C\'è un semaforo.']
], [
  ['L\'___ è terribile.', ['ingorgo', 'tariffa', 'corsia'], 'ingorgo', 'الزحام المروري.'],
  ['Uso il trasporto ___', ['pubblico', 'pedone', 'tariffa'], 'pubblico', 'النقل العام.'],
  ['« tariffa » significa:', ['أجرة', 'مسار', 'زحام'], 'أجرة', 'الأجرة.'],
  ['« pedone » significa:', ['مشاة', 'سائق', 'راكب دراجة'], 'مشاة', 'المشاة.']
]),

L(85, 'La città e la campagna', [
  ['Urbano', 'حضري'], ['Rurale', 'ريفي'], ['Campagna', 'ريف'], ['Periferia', 'ضاحية'],
  ['Centro città', 'وسط المدينة'], ['Spostamento', 'تنقل'], ['Inquinamento', 'تلوث'], ['Tranquillo', 'هادئ'],
  ['Affollato', 'مزدحم'], ['Servizi', 'مرافق']
], [
  ['الحياة في المدينة مزدحمة.', 'La vita urbana è affollata.'],
  ['الريف هادئ.', 'La campagna è tranquilla.'],
  ['أتنقل يومياً.', 'Faccio lo spostamento ogni giorno.'],
  ['المدينة بها مرافق أكثر.', 'La città ha più servizi.']
], [
  ['La vita ___ è affollata.', ['urbana', 'rurale', 'campagna'], 'urbana', 'الحضرية.'],
  ['La ___ è tranquilla.', ['campagna', 'centro città', 'periferia'], 'campagna', 'الريف.'],
  ['« rurale » significa:', ['ريفي', 'حضري', 'ضاحية'], 'ريفي', 'ريفي.'],
  ['« spostamento » significa:', ['تنقل', 'سكن', 'عمل'], 'تنقل', 'التنقل.']
]),

L(86, 'La casa e l\'immobiliare', [
  ['Affitto', 'إيجار'], ['Mutuo', 'رهن عقاري'], ['Proprietario', 'مالك'], ['Inquilino', 'مستأجر'],
  ['Contratto d\'affitto', 'عقد إيجار'], ['Spese', 'خدمات'], ['Ammobiliato', 'مفروش'], ['Caparra', 'وديعة'],
  ['Quartiere', 'حي'], ['Trasferirsi', 'ينتقل للسكن']
], [
  ['أدفع الإيجار شهرياً.', 'Pago l\'affitto mensilmente.'],
  ['المالك لطيف.', 'Il proprietario è gentile.'],
  ['الشقة مفروشة.', 'L\'appartamento è ammobiliato.'],
  ['أحتاج وديعة.', 'Ho bisogno di una caparra.']
], [
  ['Pago l\'___', ['affitto', 'caparra', 'contratto'], 'affitto', 'الإيجار.'],
  ['Il ___ è gentile.', ['proprietario', 'inquilino', 'caparra'], 'proprietario', 'المالك.'],
  ['« mutuo » significa:', ['رهن عقاري', 'إيجار', 'وديعة'], 'رهن عقاري', 'الرهن العقاري.'],
  ['« ammobiliato » significa:', ['مفروش', 'فارغ', 'جديد'], 'مفروش', 'مفروش.']
]),

L(87, 'Gli acquisti e il consumo', [
  ['Consumatore', 'مستهلك'], ['Marca', 'ماركة'], ['Sconto', 'خصم'], ['Affare', 'صفقة'],
  ['Rimborso', 'استرداد'], ['Garanzia', 'ضمان'], ['Acquisto', 'شراء'], ['Ricevuta', 'إيصال'],
  ['Carta fedeltà', 'بطاقة ولاء'], ['Acquisto compulsivo', 'شراء باندفاع']
], [
  ['المستهلك يشتري كثيراً.', 'Il consumatore compra molto.'],
  ['هذه ماركة مشهورة.', 'Questa è una marca famosa.'],
  ['كانت صفقة رابحة.', 'È stato un affare.'],
  ['أريد استرداد أموالي.', 'Voglio un rimborso.']
], [
  ['È una ___ famosa.', ['marca', 'affare', 'acquisto'], 'marca', 'الماركة.'],
  ['È stato un ___', ['affare', 'marca', 'ricevuta'], 'affare', 'الصفقة.'],
  ['« consumatore » significa:', ['مستهلك', 'بائع', 'ماركة'], 'مستهلك', 'المستهلك.'],
  ['« acquisto » significa:', ['شراء', 'بيع', 'استرداد'], 'شراء', 'الشراء.']
]),

L(88, 'La cucina e la gastronomia', [
  ['Ricetta', 'وصفة'], ['Ingrediente', 'مكوّن'], ['Cucina', 'مطبخ / طعام'], ['Grigliare', 'يشوي'],
  ['Arrostire', 'يحمّر'], ['Bollire', 'يغلي'], ['Friggere', 'يقلي'], ['Cuocere al forno', 'يخبز'],
  ['Condimento', 'توابل'], ['Delizioso', 'لذيذ']
], [
  ['الوصفة سهلة.', 'La ricetta è facile.'],
  ['ما هي المكونات؟', 'Quali sono gli ingredienti?'],
  ['الطعام لذيذ.', 'Il cibo è delizioso.'],
  ['أحب المأكولات الإيطالية.', 'Amo la cucina italiana.']
], [
  ['La ___ è facile.', ['ricetta', 'cucina', 'condimento'], 'ricetta', 'الوصفة.'],
  ['Il cibo è ___.', ['delizioso', 'cucina', 'ingrediente'], 'delizioso', 'لذيذ.'],
  ['« cucina » significa:', ['مطبخ / طعام', 'وصفة', 'مكون'], 'مطبخ / طعام', 'المطبخ.'],
  ['« condimento » significa:', ['توابل', 'مكون', 'وصفة'], 'توابل', 'التوابل.']
]),

L(89, 'Il tempo libero e gli hobby', [
  ['Hobby', 'هواية'], ['Passatempo', 'تسلية'], ['Collezionare', 'يجمع'], ['Fotografia', 'تصوير'],
  ['Giardinaggio', 'بستنة'], ['Maglia', 'حياكة'], ['Scacchi', 'شطرنج'], ['Pesca', 'صيد'],
  ['Escursionismo', 'مشي طويل'], ['Pittura', 'رسم']
], [
  ['هوايتي التصوير.', 'Il mio hobby è la fotografia.'],
  ['أحب جمع الطوابع.', 'Amo collezionare francobolli.'],
  ['البستنة مريحة.', 'Il giardinaggio è rilassante.'],
  ['ألعب الشطرنج.', 'Gioco a scacchi.']
], [
  ['Il mio ___ è la fotografia.', ['hobby', 'passatempo', 'collezionare'], 'hobby', 'الهواية.'],
  ['Amo ___ francobolli.', ['collezionare', 'colleziono', 'collezione'], 'collezionare', 'جمع.'],
  ['« passatempo » significa:', ['تسلية', 'هواية', 'عمل'], 'تسلية', 'التسلية.'],
  ['« maglia » significa:', ['حياكة', 'رسم', 'صيد'], 'حياكة', 'الحياكة.']
]),

L(90, 'Lo sport', [
  ['Atleta', 'رياضي'], ['Campionato', 'بطولة'], ['Torneo', 'دورة'], ['Arbitro', 'حكم'],
  ['Spettatore', 'متفرج'], ['Punteggio', 'نتيجة'], ['Allenatore', 'مدرب'], ['Compagno di squadra', 'زميل فريق'],
  ['Avversario', 'خصم'], ['Medaglia', 'ميدالية']
], [
  ['الفريق فاز بالمباراة.', 'La squadra ha vinto la partita.'],
  ['البطولة تبدأ غداً.', 'Il campionato inizia domani.'],
  ['الحكم أعطى بطاقة حمراء.', 'L\'arbitro ha dato un cartellino rosso.'],
  ['فاز بالميدالية الذهبية.', 'Ha vinto la medaglia d\'oro.']
], [
  ['Il ___ inizia domani.', ['campionato', 'medaglia', 'arbitro'], 'campionato', 'البطولة.'],
  ['L\'___ ha dato un cartellino rosso.', ['arbitro', 'allenatore', 'spettatore'], 'arbitro', 'الحكم.'],
  ['« spettatore » significa:', ['متفرج', 'لاعب', 'مدرب'], 'متفرج', 'المتفرج.'],
  ['« avversario » significa:', ['خصم', 'زميل', 'حكم'], 'خصم', 'الخصم.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_IT_B2.push(

L(91, 'La comunicazione', [
  ['Comunicazione', 'تواصل'], ['Messaggio', 'رسالة'], ['Destinatario', 'مستلم'], ['Mittente', 'مرسل'],
  ['Risposta', 'رد'], ['Scambio', 'تبادل'], ['Chiaro', 'واضح'], ['Preciso', 'دقيق']
], [
  ['سأرسل لك رسالة.', 'Ti manderò un messaggio.'],
  ['التواصل مهم.', 'La comunicazione è importante.'],
  ['الرد واضح.', 'La risposta è chiara.'],
  ['التبادل مفيد.', 'Lo scambio è utile.']
], [
  ['Ti manderò un ___', ['messaggio', 'destinatario', 'scambio'], 'messaggio', 'رسالة.'],
  ['La ___ è importante.', ['comunicazione', 'destinatario', 'mittente'], 'comunicazione', 'التواصل.'],
  ['« mittente » significa:', ['مرسل', 'مستلم', 'رسالة'], 'مرسل', 'المرسل.'],
  ['« destinatario » significa:', ['مستلم', 'مرسل', 'رد'], 'مستلم', 'المستلم.']
]),

L(92, 'Le lingue e la traduzione', [
  ['Lingua', 'لغة'], ['Traduzione', 'ترجمة'], ['Traduttore', 'مترجم'], ['Interprete', 'مترجم شفهي'],
  ['Dialetto', 'لهجة'], ['Accento', 'لكنة'], ['Bilingue', 'ثنائي اللغة'], ['Fluente', 'طليق']
], [
  ['أنا طليق في الإنجليزية.', 'Parlo inglese fluentemente.'],
  ['الترجمة صعبة.', 'La traduzione è difficile.'],
  ['أحتاج مترجماً.', 'Ho bisogno di un interprete.'],
  ['هو ثنائي اللغة.', 'È bilingue.']
], [
  ['Parlo inglese ___', ['fluentemente', 'bilingue', 'traduttore'], 'fluentemente', 'بطلاقة.'],
  ['È ___', ['bilingue', 'fluente', 'traduttore'], 'bilingue', 'ثنائي اللغة.'],
  ['« accento » significa:', ['لكنة', 'لهجة', 'لغة'], 'لكنة', 'اللكنة.'],
  ['« lingua materna » significa:', ['لغة أم', 'لغة أجنبية', 'لهجة'], 'لغة أم', 'اللغة الأم.']
]),

L(93, 'Le relazioni umane', [
  ['Relazione', 'علاقة'], ['Amicizia', 'صداقة'], ['Fiducia', 'ثقة'], ['Rispetto', 'احترام'],
  ['Amore', 'حب'], ['Compagno', 'شريك'], ['Coppia', 'زوجان'], ['Conflitto', 'صراع']
], [
  ['علاقتنا قوية.', 'La nostra relazione è forte.'],
  ['الصداقة كنز.', 'L\'amicizia è un tesoro.'],
  ['الثقة أساس أي علاقة.', 'La fiducia è la base di ogni relazione.'],
  ['هم زوجان سعيدان.', 'Sono una coppia felice.']
], [
  ['La nostra ___ è forte.', ['relazione', 'amicizia', 'fiducia'], 'relazione', 'العلاقة.'],
  ['La ___ è la base di ogni relazione.', ['fiducia', 'amicizia', 'amore'], 'fiducia', 'الثقة.'],
  ['« conflitto » significa:', ['صراع', 'حب', 'صداقة'], 'صراع', 'الصراع.'],
  ['« coppia » significa:', ['زوجان', 'فرد', 'عائلة'], 'زوجان', 'الزوجان.']
]),

L(94, 'La famiglia e le generazioni', [
  ['Famiglia', 'عائلة'], ['Parente', 'قريب'], ['Generazione', 'جيل'], ['Nonni', 'الأجداد'],
  ['Nipoti', 'الأحفاد'], ['Suoceri', 'أهل الزوج'], ['Fratelli', 'الأشقاء'], ['Gemello', 'توأم']
], [
  ['عائلتي كبيرة.', 'La mia famiglia è grande.'],
  ['أشقائي ثلاثة.', 'Ho tre fratelli.'],
  ['جدي هو الجيل الأكبر.', 'Mio nonno è la generazione più anziana.'],
  ['هم توأم.', 'Sono gemelli.']
], [
  ['La mia ___ è grande.', ['famiglia', 'generazione', 'gemello'], 'famiglia', 'العائلة.'],
  ['Ho tre ___', ['fratelli', 'nonni', 'gemelli'], 'fratelli', 'الأشقاء.'],
  ['« generazione » significa:', ['جيل', 'عائلة', 'أجداد'], 'جيل', 'الجيل.'],
  ['« gemello » significa:', ['توأم', 'ابن عم', 'جار'], 'توأم', 'التوأم.']
]),

L(95, 'Le emozioni', [
  ['Emozionato', 'متحمس'], ['Orgoglioso', 'فخور'], ['Geloso', 'غيور'], ['Deluso', 'محبط'],
  ['Riconoscente', 'ممتن'], ['Confuso', 'مرتبك'], ['Preoccupato', 'قلق'], ['Sollevato', 'مرتاح']
], [
  ['أنا متحمس للرحلة.', 'Sono emozionato per il viaggio.'],
  ['أنا فخور بك.', 'Sono orgoglioso di te.'],
  ['أنا ممتن لمساعدتك.', 'Sono riconoscente per il tuo aiuto.'],
  ['أشعر بالقلق.', 'Mi sento preoccupato.']
], [
  ['Sono ___ di te.', ['orgoglioso', 'geloso', 'sollevato'], 'orgoglioso', 'فخور.'],
  ['Sono ___ per il tuo aiuto.', ['riconoscente', 'geloso', 'preoccupato'], 'riconoscente', 'ممتن.'],
  ['« geloso » significa:', ['غيور', 'فخور', 'قلق'], 'غيور', 'غيور.'],
  ['« sollevato » significa:', ['مرتاح', 'قلق', 'محبط'], 'مرتاح', 'مرتاح.']
]),

L(96, 'La personalità e il carattere', [
  ['Socievole', 'اجتماعي'], ['Introverso', 'انطوائي'], ['Ambizioso', 'طموح'], ['Affidabile', 'موثوق'],
  ['Onesto', 'صادق'], ['Generoso', 'كريم'], ['Paziente', 'صبور'], ['Testardo', 'عنيد'],
  ['Ottimista', 'متفائل'], ['Pessimista', 'متشائم']
], [
  ['هو شخص اجتماعي.', 'È socievole.'],
  ['هي طموحة.', 'È ambiziosa.'],
  ['صديقي موثوق.', 'Il mio amico è affidabile.'],
  ['هو متفائل.', 'È ottimista.']
], [
  ['È ___.', ['socievole', 'introverso', 'testardo'], 'socievole', 'اجتماعي.'],
  ['È ___.', ['ambiziosa', 'pessimista', 'introversa'], 'ambiziosa', 'طموحة.'],
  ['« testardo » significa:', ['عنيد', 'صبور', 'كريم'], 'عنيد', 'عنيد.'],
  ['« pessimista » significa:', ['متشائم', 'متفائل', 'طموح'], 'متشائم', 'متشائم.']
]),

L(97, 'L\'argomentazione e l\'espressione di opinioni', [
  ['Argomento', 'حجة'], ['Esempio', 'مثال'], ['Prova', 'دليل'], ['Conclusione', 'خلاصة'],
  ['Opinione', 'رأي'], ['Dibattito', 'نقاش'], ['Confutare', 'يدحض'], ['Convincere', 'يقنع']
], [
  ['حجتي قوية.', 'Il mio argomento è forte.'],
  ['أعطني مثالاً.', 'Dammi un esempio.'],
  ['الخلاصة واضحة.', 'La conclusione è chiara.'],
  ['أريد أن أقنعك.', 'Voglio convincerti.']
], [
  ['Il mio ___ è forte.', ['argomento', 'esempio', 'dibattito'], 'argomento', 'حجة.'],
  ['Dammi un ___', ['esempio', 'argomento', 'prova'], 'esempio', 'مثال.'],
  ['« confutare » significa:', ['يدحض', 'يقنع', 'يناقش'], 'يدحض', 'يدحض.'],
  ['« convincere » significa:', ['يقنع', 'يدحض', 'يناقش'], 'يقنع', 'يقنع.']
]),

L(98, 'La gestione del tempo', [
  ['Scadenza', 'موعد نهائي'], ['Priorità', 'أولوية'], ['Multitasking', 'تعدد المهام'], ['Procrastinare', 'يؤجل'],
  ['Orario', 'جدول'], ['Agenda', 'أجندة'], ['Efficiente', 'فعال'], ['Che richiede tempo', 'مستهلك للوقت'],
  ['Organizzare', 'ينظم'], ['Concentrarsi', 'يركز']
], [
  ['يجب ترتيب أولوياتك.', 'Devi dare priorità.'],
  ['لا تؤجل.', 'Non procrastinare.'],
  ['جدولي مزدحم.', 'Il mio orario è pieno.'],
  ['أحتاج للتركيز.', 'Ho bisogno di concentrarmi.']
], [
  ['Devi ___', ['dare priorità', 'procrastinare', 'multitasking'], 'dare priorità', 'ترتب أولوياتك.'],
  ['Il mio ___ è pieno.', ['orario', 'priorità', 'concentrazione'], 'orario', 'جدولي.'],
  ['« procrastinare » significa:', ['يؤجل', 'ينظم', 'يركز'], 'يؤجل', 'التأجيل.'],
  ['« che richiede tempo » significa:', ['مستهلك للوقت', 'سريع', 'فعال'], 'مستهلك للوقت', 'مستهلك للوقت.']
]),

L(99, 'Il successo e il fallimento', [
  ['Avere successo', 'ينجح'], ['Raggiungere', 'يحقق'], ['Realizzare', 'ينجز'], ['Obiettivo', 'هدف'],
  ['Ambizione', 'طموح'], ['Fallimento', 'فشل'], ['Superare', 'يتغلب على'], ['Lottare', 'يكافح'],
  ['Perseveranza', 'مثابرة'], ['Potenziale', 'إمكانية']
], [
  ['نجحت في الامتحان.', 'Ho avuto successo nell\'esame.'],
  ['حققت هدفي.', 'Ho raggiunto il mio obiettivo.'],
  ['تغلبنا على الصعوبات.', 'Abbiamo superato le difficoltà.'],
  ['المثابرة مهمة.', 'La perseveranza è importante.']
], [
  ['___ nell\'esame.', ['Ho avuto successo', 'Ho raggiunto', 'Ho superato'], 'Ho avuto successo', 'نجحت.'],
  ['Ho ___ il mio obiettivo.', ['raggiunto', 'avuto successo', 'lottato'], 'raggiunto', 'حققت.'],
  ['« superare » significa:', ['يتغلب على', 'ينجح', 'يكافح'], 'يتغلب على', 'يتغلب على.'],
  ['« perseveranza » significa:', ['مثابرة', 'فشل', 'هدف'], 'مثابرة', 'المثابرة.']
]),

L(100, 'Ripasso finale B2', [
  ['Esperienza', 'خبرة'], ['Migliorare', 'يحسن'], ['Raggiungere', 'يحقق'], ['Opportunità', 'فرصة'],
  ['Sfida', 'تحدٍ'], ['Fiducioso', 'واثق'], ['Successo', 'نجاح'], ['Viaggio', 'رحلة'],
  ['Obiettivo', 'هدف'], ['Perseveranza', 'مثابرة']
], [
  ['تعلمت من تجربتي.', 'Ho imparato dalla mia esperienza.'],
  ['أريد تحسين لغتي.', 'Voglio migliorare la mia lingua.'],
  ['هذه فرصة رائعة.', 'Questa è una grande opportunità.'],
  ['التحديات تجعلنا أقوى.', 'Le sfide ci rendono più forti.']
], [
  ['Voglio ___ il mio italiano.', ['migliorare', 'raggiungere', 'sfidare'], 'migliorare', 'أحسّن.'],
  ['Questa è una grande ___', ['opportunità', 'perseveranza', 'obiettivo'], 'opportunità', 'فرصة.'],
  ['« perseveranza » significa:', ['مثابرة', 'نجاح', 'تحدٍ'], 'مثابرة', 'المثابرة.'],
  ['« fiducia » significa:', ['ثقة', 'نجاح', 'خبرة'], 'ثقة', 'الثقة.']
])

);

/* ===== فحص السلامة ===== */
(function validateItB2() {
  const lessons = window.LESSONS_IT_B2;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'it-b2-' + String(index + 1).padStart(3, '0');
    if (lesson.id !== expectedId) {
      errors.push('معرّف غير صحيح: ' + lesson.id + ' (المتوقع ' + expectedId + ')');
    }
    if (!lesson.t || !Array.isArray(lesson.w) ||
        !Array.isArray(lesson.s) || !Array.isArray(lesson.c)) {
      errors.push('بنية غير صحيحة في الدرس: ' + lesson.id);
    }
    lesson.w.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) {
        errors.push('مفردة غير مكتملة في: ' + lesson.id);
      }
    });
    lesson.s.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) {
        errors.push('جملة غير مكتملة في: ' + lesson.id);
      }
    });
    lesson.c.forEach(item => {
      if (
        !Array.isArray(item) || item.length !== 4 ||
        !Array.isArray(item[1]) || !item[1].includes(item[2])
      ) {
        errors.push('سؤال أو إجابة غير صحيحة في: ' + lesson.id);
      }
    });
  });

  if (errors.length) {
    console.error('IT B2 validation errors:', errors);
  } else {
    console.log('IT B2 loaded successfully: 100 lessons.');
  }
})();

})();
