(function () {
'use strict';

window.LESSONS_IT_B1 = [];

const L = (n, t, w, s, c) => ({
  id: 'it-b1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_IT_B1.push(

L(1, "المضارع المستمر و da + المضارع للمدة", [
  ["Sto facendo", "أنا أفعل الآن"],
  ["Stai aspettando", "أنت تنتظر الآن"],
  ["Da due ore", "منذ ساعتين"],
  ["Da quando", "منذ متى"],
  ["Ultimamente", "مؤخراً"],
  ["Tutto il giorno", "طوال اليوم"],
  ["Da anni", "منذ سنوات"],
  ["In questo periodo", "في هذه الفترة"]
], [
  ["أنا أعمل هنا منذ ساعتين.", "Lavoro qui da due ore."],
  ["مؤخراً أدرس الإيطالية كثيراً.", "Ultimamente studio molto l’italiano."],
  ["منذ متى تنتظر؟", "Da quanto tempo aspetti?"],
  ["أعيش هنا منذ عام 2010.", "Vivo qui dal 2010."]
], [
  ["___ qui da due ore.", ["Lavorerò", "Ho lavorato", "Lavoro"], "Lavoro", "da + مضارع للاستمرار."],
  ["Che cosa stai ___?", ["fare", "fatto", "facendo"], "facendo", "stare + جيروندو."],
  ["\"Da quanto tempo\" chiede:", ["il luogo", "la durata", "il motivo"], "la durata", "يسأل عن المدة."],
  ["Per un’azione in corso ora si usa:", ["stare + gerundio", "essere + participio", "avere + infinito"], "stare + gerundio", "الحدث الجاري."]
]),

L(2, "الماضي المركب مقابل الناقص", [
  ["Ieri", "أمس"],
  ["Ogni giorno", "كل يوم"],
  ["Mentre", "بينما"],
  ["All’improvviso", "فجأة"],
  ["Di solito", "عادةً"],
  ["Una volta", "ذات مرة"],
  ["Da bambino", "عندما كنت طفلاً"],
  ["Quella sera", "في تلك الليلة"]
], [
  ["عندما كنت طفلاً كنت ألعب في الشارع.", "Da bambino giocavo in strada."],
  ["أمس التقيت بصديق قديم.", "Ieri ho incontrato un vecchio amico."],
  ["كان يقرأ عندما انقطع الكهرباء.", "Leggeva quando è andata via la luce."],
  ["كل صيف كنا نذهب إلى البحر.", "Ogni estate andavamo al mare."]
], [
  ["Da piccolo ___ spesso dai nonni.", ["sono andato", "andavo", "andrò"], "andavo", "عادة ماضية: imperfetto."],
  ["Ieri ___ un film bellissimo.", ["ho visto", "vedrò", "vedevo"], "ho visto", "حدث منتهٍ: passato prossimo."],
  ["L’imperfetto serve per:", ["il futuro", "abitudini e descrizioni", "azioni concluse precise"], "abitudini e descrizioni", "العادات والوصف."],
  ["\"All’improvviso\" introduce di solito:", ["il passato prossimo", "il futuro", "l’imperfetto"], "il passato prossimo", "حدث مفاجئ."]
]),

L(3, "الماضي البعيد (Il trapassato prossimo)", [
  ["Avevo già mangiato", "كنت قد أكلت بالفعل"],
  ["Ero già uscito", "كنت قد خرجت بالفعل"],
  ["Non avevo mai visto", "لم أكن قد رأيت قط"],
  ["Prima di", "قبل"],
  ["Dopo che", "بعد أن"],
  ["Già", "بالفعل"],
  ["Appena", "للتو"],
  ["Fino ad allora", "حتى ذلك الحين"]
], [
  ["عندما وصلت كان قد غادر بالفعل.", "Quando sono arrivato, lui era già partito."],
  ["لم أكن قد رأيته من قبل.", "Non l’avevo mai visto prima."],
  ["كانوا قد أنهوا الغداء قبل الواحدة.", "Avevano finito il pranzo prima dell’una."],
  ["بعد أن أكلنا ذهبنا للنوم.", "Dopo che avevamo mangiato, siamo andati a dormire."]
], [
  ["Quando sono arrivato, lei ___ già uscita.", ["era", "sarà", "ha"], "era", "trapassato: essere في imperfetto."],
  ["Non ___ mai visto quel film.", ["ho", "avevo", "avrò"], "avevo", "avevo + participio."],
  ["Il trapassato prossimo indica:", ["il futuro", "un’azione anteriore a un’altra nel passato", "un’abitudine presente"], "un’azione anteriore a un’altra nel passato", "الأسبق في الماضي."],
  ["Si forma con:", ["imperfetto di essere/avere + participio", "futuro + participio", "presente + participio"], "imperfetto di essere/avere + participio", "المساعد في imperfetto."]
]),

L(4, "الماضي البعيد مقابل الماضي المركب", [
  ["Prima", "أولاً / قبل"],
  ["Poi", "ثم"],
  ["Dopo", "بعد"],
  ["Quando", "عندما"],
  ["Siccome", "بما أن"],
  ["Perché", "لأن"],
  ["Finché", "حتى"],
  ["Nel frattempo", "في هذه الأثناء"]
], [
  ["كنت متعباً لأنني لم أنم جيداً.", "Ero stanco perché non avevo dormito bene."],
  ["أولاً أنهيت العمل ثم خرجت.", "Prima ho finito il lavoro, poi sono uscito."],
  ["عندما اتصلت كنت قد وصلت للتو.", "Quando hai chiamato, ero appena arrivato."],
  ["كان الفيلم قد بدأ عندما دخلنا.", "Il film era già iniziato quando siamo entrati."]
], [
  ["Ero stanco perché ___ poco.", ["dormirò", "avevo dormito", "dormo"], "avevo dormito", "سبب سابق: trapassato."],
  ["Prima ho mangiato, poi ___ a casa.", ["ero tornato", "tornerò", "sono tornato"], "sono tornato", "تسلسل: passato prossimo."],
  ["Il trapassato esprime l’azione:", ["più vicina", "più lontana nel tempo", "futura"], "più lontana nel tempo", "الأبعد زمنياً."],
  ["Quando siamo entrati, il film ___ iniziato.", ["è già", "sarà già", "era già"], "era già", "الأسبق: era già."]
]),

L(5, "المستقبل التام (Il futuro anteriore)", [
  ["Avrò finito", "سأكون قد أنهيت"],
  ["Sarò arrivato", "سأكون قد وصلت"],
  ["Entro domani", "قبل غد"],
  ["Appena", "ما إن"],
  ["Dopo che", "بعد أن"],
  ["Quando", "عندما"],
  ["Entro le cinque", "قبل الخامسة"],
  ["Tra un anno", "بعد عام"]
], [
  ["قبل الخامسة سأكون قد أنهيت.", "Entro le cinque avrò finito."],
  ["عندما تصل سأكون قد خرجت.", "Quando arriverai, sarò già uscito."],
  ["سأتصل بك ما إن أصل.", "Ti chiamerò appena sarò arrivato."],
  ["بعد عام سأكون قد تخرجت.", "Tra un anno mi sarò laureato."]
], [
  ["Entro stasera ___ finito il lavoro.", ["avrò", "ho", "avevo"], "avrò", "futuro anteriore."],
  ["Appena ___ arrivato, ti chiamo.", ["sarò", "sono stato", "ero"], "sarò", "مع essere."],
  ["Il futuro anteriore indica:", ["un’azione conclusa prima di un momento futuro", "un’azione passata", "un’abitudine"], "un’azione conclusa prima di un momento futuro", "حدث ينتهي قبل مستقبل."],
  ["Si forma con:", ["presente + participio", "futuro di avere/essere + participio", "condizionale + participio"], "futuro di avere/essere + participio", "المساعد في المستقبل."]
]),

L(6, "المستقبل للتخمين", [
  ["Sarà", "ربما يكون"],
  ["Avrà", "ربما لديه"],
  ["Forse", "ربما"],
  ["Probabilmente", "على الأرجح"],
  ["Chissà", "من يدري"],
  ["Immagino", "أتصور"],
  ["Sarà stato", "ربما كان"],
  ["Avrà fatto", "ربما فعل"]
], [
  ["ربما يكون في البيت الآن.", "Sarà a casa adesso."],
  ["ربما كان مريضاً أمس.", "Sarà stato malato ieri."],
  ["كم عمره؟ ربما ثلاثون.", "Quanti anni ha? Ne avrà trenta."],
  ["من يدري أين هو!", "Chissà dov’è!"]
], [
  ["Dov’è Marco? ___ a casa.", ["Sarà", "Fu", "Era"], "Sarà", "المستقبل للتخمين."],
  ["Ha la febbre: ___ il raffreddore.", ["avrà", "ha", "aveva"], "avrà", "تخمين."],
  ["Il futuro semplice può esprimere:", ["un ordine", "una supposizione", "un ricordo"], "una supposizione", "التخمين."],
  ["\"Sarà stato\" si usa per supporre nel:", ["passato", "presente", "futuro"], "passato", "تخمين عن الماضي."]
]),

L(7, "الشرطي البسيط (Il condizionale presente)", [
  ["Vorrei", "أود"],
  ["Potrei", "يمكنني"],
  ["Dovrei", "ينبغي لي"],
  ["Mi piacerebbe", "أحب"],
  ["Sarebbe", "سيكون"],
  ["Avrei", "سيكون لدي"],
  ["Faresti", "ستفعل"],
  ["Andrei", "سأذهب"]
], [
  ["أود قهوة من فضلك.", "Vorrei un caffè, per favore."],
  ["هل يمكنك مساعدتي؟", "Potresti aiutarmi?"],
  ["ينبغي أن أدرس أكثر.", "Dovrei studiare di più."],
  ["يسعدني أن أسافر إلى اليابان.", "Mi piacerebbe viaggiare in Giappone."]
], [
  ["___ un caffè, per favore.", ["Volevo", "Vorrei", "Voglio"], "Vorrei", "طلب مهذب."],
  ["Mi ___ visitare Roma.", ["piacque", "piacerebbe", "piace"], "piacerebbe", "condizionale."],
  ["Il condizionale presente serve per:", ["cortesia e desideri", "azioni concluse", "abitudini passate"], "cortesia e desideri", "المجاملة والرغبات."],
  ["Condizionale di \"potere\" (tu):", ["puoi", "potresti", "potevi"], "potresti", "potresti."]
]),

L(8, "الشرطي التام (Il condizionale passato)", [
  ["Avrei voluto", "كنت أود"],
  ["Sarei andato", "كنت سأذهب"],
  ["Avrei dovuto", "كان ينبغي لي"],
  ["Avrei potuto", "كان بإمكاني"],
  ["Sarebbe stato", "كان سيكون"],
  ["Purtroppo", "للأسف"],
  ["Il rimpianto", "الندم"],
  ["Invece", "بدلاً من ذلك"]
], [
  ["كنت سأذهب لكنني كنت مشغولاً.", "Sarei andato, ma ero occupato."],
  ["كان ينبغي أن أدرس أكثر.", "Avrei dovuto studiare di più."],
  ["كان بإمكانك أن تتصل بي.", "Avresti potuto chiamarmi."],
  ["قال إنه سيصل متأخراً.", "Ha detto che sarebbe arrivato tardi."]
], [
  ["___ dovuto studiare di più.", ["Avrei", "Avevo", "Ho"], "Avrei", "condizionale passato."],
  ["Sarei ___ volentieri.", ["andato", "vado", "andare"], "andato", "essere + participio."],
  ["Il condizionale passato esprime:", ["rimpianto o azione non realizzata", "ordine", "abitudine"], "rimpianto o azione non realizzata", "الندم."],
  ["\"Ha detto che sarebbe venuto\" esprime il futuro:", ["nel passato", "remoto", "presente"], "nel passato", "مستقبل في الماضي."]
]),

L(9, "الجملة الشرطية: النوع الثالث", [
  ["Se avessi saputo", "لو كنت أعلم"],
  ["Avrei aiutato", "كنت سأساعد"],
  ["Se fossi stato", "لو كنت"],
  ["Se avessi studiato", "لو درست"],
  ["Il rimpianto", "الندم"],
  ["Irreale", "غير واقعي"],
  ["Il passato", "الماضي"],
  ["La conseguenza", "النتيجة"]
], [
  ["لو درست أكثر لنجحت.", "Se avessi studiato di più, avrei superato l’esame."],
  ["لو عرفت لساعدتك.", "Se l’avessi saputo, ti avrei aiutato."],
  ["لو لم نتأخر لما فاتنا القطار.", "Se non fossimo arrivati tardi, non avremmo perso il treno."],
  ["لو كان لدي وقت لذهبت.", "Se avessi avuto tempo, sarei andato."]
], [
  ["Se ___ studiato, avrei passato l’esame.", ["avessi", "avevo", "ho"], "avessi", "congiuntivo trapassato."],
  ["Se l’avessi saputo, ti ___ aiutato.", ["avrei", "avevo", "ho"], "avrei", "condizionale passato."],
  ["Il terzo tipo parla di:", ["futuro probabile", "fatti reali", "ipotesi impossibili nel passato"], "ipotesi impossibili nel passato", "ماضٍ غير واقعي."],
  ["Struttura:", ["se + presente + futuro", "se + congiuntivo trapassato + condizionale passato", "se + imperfetto + condizionale"], "se + congiuntivo trapassato + condizionale passato", "التركيب الصحيح."]
]),

L(10, "الجملة الشرطية المختلطة", [
  ["Se avessi studiato", "لو كنت قد درست"],
  ["Sarei", "سأكون"],
  ["Adesso", "الآن"],
  ["Ora", "الآن"],
  ["Allora", "حينها"],
  ["Oggi", "اليوم"],
  ["Se fossi", "لو كنت"],
  ["Avrei fatto", "كنت سأفعل"]
], [
  ["لو درست بجد لكنت الآن في الجامعة.", "Se avessi studiato, ora sarei all’università."],
  ["لو كنت غنياً لسافرت العام الماضي.", "Se fossi ricco, l’anno scorso avrei viaggiato."],
  ["لو لم تمطر أمس لخرجنا.", "Se ieri non avesse piovuto, saremmo usciti."],
  ["لو كنت مكانك ما فعلت ذلك.", "Se fossi in te, non l’avrei fatto."]
], [
  ["Se avessi studiato, ora ___ laureato.", ["sono", "sarei", "ero"], "sarei", "نتيجة حاضرة."],
  ["Il periodo ipotetico misto unisce:", ["passato e presente", "solo futuro", "solo passato"], "passato e presente", "يمزج الأزمنة."],
  ["Se fossi in te, non ___ fatto.", ["l’ho", "l’avrei", "lo faccio"], "l’avrei", "مرتبط بالماضي."],
  ["Se + congiuntivo trapassato + condizionale presente indica:", ["fatto reale", "conseguenza nel presente", "abitudine"], "conseguenza nel presente", "نتيجة في الحاضر."]
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_IT_B1.push(

L(11, "التمني: Congiuntivo imperfetto", [
  ["Vorrei che", "أتمنى أن"],
  ["Magari", "يا ليت"],
  ["Se solo", "لو فقط"],
  ["Fossi", "كنت"],
  ["Avessi", "كان لدي"],
  ["Potessi", "استطعت"],
  ["Facesse", "فعل"],
  ["Venisse", "جاء"]
], [
  ["أتمنى لو كنت أطول.", "Vorrei essere più alto."],
  ["يا ليت لدي سيارة!", "Magari avessi una macchina!"],
  ["أتمنى أن تأتي معنا.", "Vorrei che tu venissi con noi."],
  ["لو فقط أعرف الجواب.", "Se solo sapessi la risposta."]
], [
  ["Vorrei che tu ___ con noi.", ["venissi", "vieni", "verrai"], "venissi", "بعد vorrei che: congiuntivo imperfetto."],
  ["Magari ___ più tempo!", ["ho", "avrò", "avessi"], "avessi", "Magari + congiuntivo."],
  ["\"Magari\" esprime:", ["una causa", "un ordine", "un desiderio"], "un desiderio", "رغبة."],
  ["Congiuntivo imperfetto di \"essere\" (io):", ["fossi", "sarei", "sono"], "fossi", "fossi."]
]),

L(12, "الندم: Congiuntivo trapassato", [
  ["Magari avessi", "يا ليتني كنت"],
  ["Se solo avessi", "لو فقط كنت"],
  ["Vorrei aver", "أود لو أنني"],
  ["Peccato", "يا للأسف"],
  ["Non avrei dovuto", "ما كان ينبغي"],
  ["Rimpiango", "أندم على"],
  ["Pentirsi", "يندم"],
  ["Ormai", "الآن (انتهى الأمر)"]
], [
  ["يا ليتني درست أكثر.", "Magari avessi studiato di più."],
  ["ليتني لم أقل ذلك.", "Vorrei non averlo detto."],
  ["لو فقط ذهبت معك.", "Se solo fossi venuto con te."],
  ["أندم على عدم الاتصال بك.", "Mi pento di non averti chiamato."]
], [
  ["Magari ___ studiato di più!", ["avevo", "ho", "avessi"], "avessi", "congiuntivo trapassato."],
  ["Se solo ___ venuto con te!", ["sono", "ero", "fossi"], "fossi", "essere."],
  ["Il congiuntivo trapassato esprime:", ["futuro", "rimpianto sul passato", "fatto presente"], "rimpianto sul passato", "ندم."],
  ["\"Pentirsi\" significa:", ["يأمل", "يفرح", "يندم"], "يندم", "يندم."]
]),

L(13, "المبني للمجهول بـ essere", [
  ["È fatto", "يُصنع"],
  ["È stato costruito", "بُني"],
  ["Sono usati", "يُستخدمون"],
  ["Fu scritto", "كُتب"],
  ["Viene parlato", "يُتحدث به"],
  ["Da", "من قبل"],
  ["Il soggetto", "الفاعل النحوي"],
  ["L’agente", "منفّذ الفعل"]
], [
  ["هذا الجسر بُني عام 1900.", "Questo ponte è stato costruito nel 1900."],
  ["الإيطالية تُتحدث في كثير من البلدان.", "L’italiano è parlato in molti paesi."],
  ["كُتبت الرواية على يد مؤلف مشهور.", "Il romanzo è stato scritto da un autore famoso."],
  ["القهوة تُزرع في البرازيل.", "Il caffè è coltivato in Brasile."]
], [
  ["Il ponte ___ costruito nel 1900.", ["è", "ha", "è stato"], "è stato", "essere + participio."],
  ["Il romanzo è scritto ___ un autore.", ["per", "di", "da"], "da", "منفّذ الفعل: da."],
  ["Il passivo si forma con:", ["avere + participio", "stare + gerundio", "essere + participio passato"], "essere + participio passato", "essere + participio."],
  ["Nel passivo il participio si accorda con:", ["il soggetto", "il verbo", "l’agente"], "il soggetto", "مع الفاعل النحوي."]
]),

L(14, "المبني للمجهول: venire وandare وsi passivante", [
  ["Viene fatto", "يُصنع"],
  ["Va fatto", "يجب فعله"],
  ["Si parla", "يُتحدث"],
  ["Si mangiano", "يؤكلون"],
  ["Va letto", "ينبغي قراءته"],
  ["Viene venduto", "يُباع"],
  ["Si dice", "يُقال"],
  ["Si vende", "يُباع"]
], [
  ["هنا تُتحدث الإيطالية.", "Qui si parla italiano."],
  ["هذا الكتاب ينبغي أن يُقرأ.", "Questo libro va letto."],
  ["المنتج يُباع في كل مكان.", "Il prodotto viene venduto ovunque."],
  ["في إيطاليا تؤكل المعكرونة كثيراً.", "In Italia si mangia molta pasta."]
], [
  ["In Italia ___ molta pasta.", ["mangia", "si mangia", "si mangiano molta"], "si mangia", "si + فعل."],
  ["Il compito ___ fatto entro domani.", ["viene a", "vanno", "va"], "va", "va fatto = يجب فعله."],
  ["\"Si parla italiano\" è:", ["una forma impersonale/passivante", "un imperativo", "un futuro"], "una forma impersonale/passivante", "صيغة مبنية للمجهول."],
  ["\"Viene venduto\" equivale a:", ["è venduto", "vende", "vendeva"], "è venduto", "مرادف."]
]),

L(15, "المبني للمجهول في الأزمنة المركبة", [
  ["È stato fatto", "تم فعله"],
  ["Era stato fatto", "كان قد تم"],
  ["Sarà fatto", "سيتم"],
  ["Sarebbe fatto", "سيتم (شرط)"],
  ["Già", "بالفعل"],
  ["Appena", "للتو"],
  ["Ancora", "ما زال"],
  ["Entro", "قبل"]
], [
  ["تم بيع كل التذاكر.", "Tutti i biglietti sono stati venduti."],
  ["كان الجسر قد بُني قبل عام 2000.", "Il ponte era stato costruito prima del 2000."],
  ["سيُنشر التقرير غداً.", "Il rapporto sarà pubblicato domani."],
  ["تم العثور على المفتاح أخيراً.", "Finalmente la chiave è stata trovata."]
], [
  ["Tutti i biglietti ___ venduti.", ["hanno", "erano", "sono stati"], "sono stati", "جمع + passato."],
  ["Il rapporto ___ pubblicato domani.", ["è", "era", "sarà"], "sarà", "مستقبل مبني للمجهول."],
  ["\"Era stato fatto\" è il passivo del:", ["trapassato prossimo", "presente", "futuro"], "trapassato prossimo", "التام في الماضي."],
  ["Passivo del passato prossimo:", ["viene + participio", "ha + participio", "è stato + participio"], "è stato + participio", "essere في passato prossimo."]
]),

L(16, "الكلام المنقول: الجمل الخبرية", [
  ["Ha detto che", "قال إن"],
  ["Ha dichiarato", "صرّح"],
  ["Ha ammesso", "اعترف"],
  ["Ha spiegato", "شرح"],
  ["Ha promesso", "وعد"],
  ["Ha risposto", "أجاب"],
  ["Ha sostenuto", "ادّعى"],
  ["Ha aggiunto", "أضاف"]
], [
  ["قال إنه سيسافر في اليوم التالي.", "Ha detto che sarebbe partito il giorno dopo."],
  ["اعترف بأنه أخطأ.", "Ha ammesso di aver sbagliato."],
  ["أوضح أنه كان مشغولاً.", "Ha spiegato che era stato occupato."],
  ["وعد بأنه سيساعدني.", "Ha promesso che mi avrebbe aiutato."]
], [
  ["Ha detto: «Parto domani» → Ha detto che ___ il giorno dopo.", ["sarebbe partito", "parte", "partirà"], "sarebbe partito", "المستقبل يصير condizionale passato."],
  ["«Sono stanco» → Ha detto che ___ stanco.", ["sarà", "era", "è"], "era", "المضارع يصير imperfetto."],
  ["Dopo un verbo al passato, il presente diventa:", ["imperfetto", "passato remoto", "futuro"], "imperfetto", "المضارع يصير imperfetto."],
  ["\"Ammettere\" significa:", ["ينكر", "يعد", "يعترف"], "يعترف", "يعترف."]
]),

L(17, "الكلام المنقول: الأسئلة", [
  ["Ha chiesto se", "سأل إن"],
  ["Voleva sapere", "أراد أن يعرف"],
  ["Si è chiesto", "تساءل"],
  ["Perché", "لماذا"],
  ["Dove", "أين"],
  ["Quando", "متى"],
  ["Come", "كيف"],
  ["Chi", "من"]
], [
  ["سألني إن كنت أعرف.", "Mi ha chiesto se sapevo."],
  ["أراد أن يعرف أين أسكن.", "Voleva sapere dove abitavo."],
  ["تساءلت لماذا تأخر.", "Mi sono chiesto perché fosse in ritardo."],
  ["سألتني إن كان بإمكاني المساعدة.", "Mi ha chiesto se potevo aiutarla."]
], [
  ["Mi ha chiesto ___ sapevo la risposta.", ["se", "come", "che"], "se", "سؤال نعم/لا: se."],
  ["Voleva sapere ___ abitavo.", ["che", "se", "dove"], "dove", "dove للسؤال المفتوح."],
  ["Nelle domande indirette l’ordine delle parole è:", ["invertito", "quello della frase affermativa", "senza verbo"], "quello della frase affermativa", "ترتيب الجملة الخبرية."],
  ["«Dove vivi?» → Mi ha chiesto dove ___.", ["vivrò", "vivevo", "vivo"], "vivevo", "imperfetto."]
]),

L(18, "الكلام المنقول: الأوامر والطلبات", [
  ["Mi ha detto di", "طلب مني أن"],
  ["Mi ha chiesto di", "رجاني أن"],
  ["Mi ha ordinato di", "أمرني أن"],
  ["Mi ha consigliato di", "نصحني أن"],
  ["Mi ha avvertito di", "حذرني من"],
  ["Mi ha pregato di", "توسل إلي أن"],
  ["Mi ha ricordato di", "ذكّرني أن"],
  ["Di non", "ألا"]
], [
  ["طلب مني أن أجلس.", "Mi ha detto di sedermi."],
  ["طلب مني ألا أتأخر.", "Mi ha chiesto di non fare tardi."],
  ["نصحني بأن أدرس أكثر.", "Mi ha consigliato di studiare di più."],
  ["حذرني من الاقتراب.", "Mi ha avvertito di non avvicinarmi."]
], [
  ["Mi ha detto ___ sedermi.", ["di", "a", "che"], "di", "dire + di + infinito."],
  ["Mi ha chiesto di non ___ tardi.", ["facendo", "faccio", "fare"], "fare", "di non + infinito."],
  ["L’imperativo nel discorso indiretto diventa:", ["che + indicativo", "di + infinito", "gerundio"], "di + infinito", "di + مصدر."],
  ["«Non entrare!» → Mi ha detto di ___ entrare.", ["no", "non", "mai"], "non", "di non."]
]),

L(19, "الكلام المنقول: تغيّر الزمان والمكان", [
  ["Oggi → quel giorno", "اليوم ← ذلك اليوم"],
  ["Domani → il giorno dopo", "غداً ← اليوم التالي"],
  ["Ieri → il giorno prima", "أمس ← اليوم السابق"],
  ["Qui → lì", "هنا ← هناك"],
  ["Questo → quello", "هذا ← ذاك"],
  ["Ora → allora", "الآن ← حينها"],
  ["Fa → prima", "منذ ← قبل"],
  ["Prossimo → successivo", "القادم ← التالي"]
], [
  ["قال: أنا هنا الآن. ← قال إنه كان هناك حينها.", "«Sono qui ora» → Ha detto che era lì allora."],
  ["قال: سأراكم غداً. ← قال إنه سيرانا في اليوم التالي.", "«Vi vedrò domani» → Ha detto che ci avrebbe visti il giorno dopo."],
  ["قال: التقيت به أمس. ← قال إنه التقى به في اليوم السابق.", "«L’ho incontrato ieri» → Ha detto che l’aveva incontrato il giorno prima."],
  ["قالت: هذا الكتاب لي. ← قالت إن ذلك الكتاب كان لها.", "«Questo libro è mio» → Ha detto che quel libro era suo."]
], [
  ["\"Domani\" diventa:", ["oggi", "ieri", "il giorno dopo"], "il giorno dopo", "اليوم التالي."],
  ["\"Ieri\" diventa:", ["il giorno dopo", "ora", "il giorno prima"], "il giorno prima", "اليوم السابق."],
  ["\"Qui\" diventa:", ["lì", "questo", "quello"], "lì", "هناك."],
  ["\"Oggi\" diventa:", ["domani", "questo giorno", "quel giorno"], "quel giorno", "ذلك اليوم."]
]),

L(20, "الضمائر الموصولة: che وcui وil quale", [
  ["Che", "الذي / التي"],
  ["Cui", "الذي (مع حرف جر)"],
  ["Il quale", "الذي (رسمي)"],
  ["Di cui", "الذي عنه"],
  ["A cui", "الذي إليه"],
  ["In cui", "الذي فيه"],
  ["Con cui", "الذي معه"],
  ["Per cui", "الذي من أجله"]
], [
  ["الرجل الذي يعمل هنا هو مديري.", "L’uomo che lavora qui è il mio capo."],
  ["الصديق الذي أتحدث إليه طبيب.", "L’amico a cui parlo è medico."],
  ["المدينة التي أعيش فيها كبيرة.", "La città in cui vivo è grande."],
  ["الكتاب الذي حدثتك عنه ممتاز.", "Il libro di cui ti ho parlato è ottimo."]
], [
  ["La ragazza ___ ti ho parlato è mia sorella.", ["dove", "che", "di cui"], "di cui", "parlare di."],
  ["Il film ___ ho visto è bello.", ["che", "in cui", "cui"], "che", "che مفعول مباشر."],
  ["Dopo una preposizione si usa:", ["chi", "cui", "che"], "cui", "cui."],
  ["\"La persona con cui lavoro\" significa:", ["الشخص الذي عمل", "الشخص الذي يعمل", "الشخص الذي أعمل معه"], "الشخص الذي أعمل معه", "مع."]
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_IT_B1.push(

L(21, "الموصولة: il cui وchi وquello che", [
  ["Il cui", "الذي (ملكية)"],
  ["La cui", "التي (ملكية)"],
  ["Chi", "من (الذي)"],
  ["Quello che", "الذي / ما"],
  ["Ciò che", "ما"],
  ["Tutto ciò che", "كل ما"],
  ["Chiunque", "أي شخص"],
  ["Qualunque", "أي"]
], [
  ["الرجل الذي سيارته حمراء جاري.", "L’uomo la cui macchina è rossa è il mio vicino."],
  ["من يدرس ينجح.", "Chi studia ha successo."],
  ["ما قلته صحيح.", "Quello che hai detto è vero."],
  ["كل ما أريده هو السلام.", "Tutto ciò che voglio è la pace."]
], [
  ["Lo scrittore ___ libro ho letto è famoso.", ["che", "di cui il", "il cui"], "il cui", "ملكية."],
  ["___ studia, riesce.", ["Cui", "Che", "Chi"], "Chi", "chi = الذي."],
  ["\"Ciò che\" significa:", ["ما", "لماذا", "متى"], "ما", "ما."],
  ["\"Chiunque\" significa:", ["أي شخص", "لا أحد", "بعضهم"], "أي شخص", "أي شخص."]
]),

L(22, "الاحتمالي للرأي والشك", [
  ["Penso che", "أظن أن"],
  ["Credo che", "أعتقد أن"],
  ["Mi sembra che", "يبدو لي أن"],
  ["Dubito che", "أشك أن"],
  ["Non so se", "لا أعرف إن"],
  ["È probabile che", "من المحتمل أن"],
  ["Temo che", "أخشى أن"],
  ["Spero che", "آمل أن"]
], [
  ["أظن أنه على حق.", "Penso che abbia ragione."],
  ["أعتقد أنها مريضة.", "Credo che sia malata."],
  ["أشك في أنه سيأتي.", "Dubito che venga."],
  ["آمل أن تنجح.", "Spero che tu riesca."]
], [
  ["Penso che lui ___ ragione.", ["ha", "abbia", "avrà"], "abbia", "congiuntivo."],
  ["Credo che lei ___ a casa.", ["sarà", "sia", "è"], "sia", "congiuntivo di essere."],
  ["Dopo \"dubito che\" si usa:", ["il congiuntivo", "l’infinito", "l’indicativo"], "il congiuntivo", "congiuntivo."],
  ["Se il soggetto è lo stesso si usa:", ["futuro", "di + infinito", "che + congiuntivo"], "di + infinito", "نفس الفاعل: di + مصدر."]
]),

L(23, "الاحتمالي الماضي (Congiuntivo passato)", [
  ["Che sia andato", "أن يكون قد ذهب"],
  ["Che abbia fatto", "أن يكون قد فعل"],
  ["Penso che sia", "أظن أنه"],
  ["Credo che abbia", "أعتقد أنه"],
  ["Sembra che", "يبدو أن"],
  ["Benché", "رغم أن"],
  ["Sebbene", "رغم أن"],
  ["Nonostante", "على الرغم من"]
], [
  ["أظن أنه قد وصل.", "Penso che sia arrivato."],
  ["أعتقد أنها قد نسيت.", "Credo che abbia dimenticato."],
  ["رغم أنه كان متعباً أنهى العمل.", "Sebbene fosse stanco, ha finito il lavoro."],
  ["يبدو أنهم غادروا.", "Sembra che siano partiti."]
], [
  ["Penso che lui ___ già partito.", ["sia", "fosse", "è"], "sia", "congiuntivo passato."],
  ["Credo che lei ___ dimenticato.", ["ha", "aveva", "abbia"], "abbia", "congiuntivo passato."],
  ["Il congiuntivo passato esprime un fatto:", ["futuro", "anteriore", "abituale"], "anteriore", "سابق."],
  ["Dopo \"sebbene\" si usa:", ["l’infinito", "l’indicativo", "il congiuntivo"], "il congiuntivo", "congiuntivo."]
]),

L(24, "dovere وpotere في الماضي", [
  ["Avrei dovuto", "كان ينبغي لي"],
  ["Non avrei dovuto", "ما كان ينبغي لي"],
  ["Avrei potuto", "كان بإمكاني"],
  ["Non avrei potuto", "ما كان بإمكاني"],
  ["Dovevo", "كان عليّ"],
  ["Ho dovuto", "اضطررت"],
  ["Potevo", "كان يمكنني"],
  ["Sono riuscito", "تمكنت"]
], [
  ["كان ينبغي أن تدرس أكثر.", "Avresti dovuto studiare di più."],
  ["ما كان ينبغي أن تقول ذلك.", "Non avresti dovuto dirlo."],
  ["كان بإمكانك الفوز.", "Avresti potuto vincere."],
  ["اضطررت أن أبقى في البيت.", "Ho dovuto restare a casa."]
], [
  ["Avresti ___ studiare di più.", ["dovuto", "devi", "dovere"], "dovuto", "avresti + participio."],
  ["Non ___ dovuto dirlo.", ["avevi", "hai", "avresti"], "avresti", "ما كان ينبغي."],
  ["\"Avrei potuto\" esprime:", ["un’abitudine", "una possibilità non realizzata", "un obbligo"], "una possibilità non realizzata", "إمكانية لم تتحقق."],
  ["\"Ho dovuto\" esprime:", ["un’ipotesi", "un obbligo realizzato", "un rimpianto"], "un obbligo realizzato", "إلزام حدث فعلاً."]
]),

L(25, "العادة والتعوّد", [
  ["Ero solito", "كنت معتاداً"],
  ["Di solito", "عادةً"],
  ["Essere abituato a", "معتاد على"],
  ["Abituarsi a", "يعتاد على"],
  ["Mi sono abituato", "اعتدت"],
  ["Una volta", "ذات مرة"],
  ["Soleva", "كان من عادته"],
  ["Ormai", "الآن"]
], [
  ["كنت ألعب كرة القدم عندما كنت صغيراً.", "Giocavo a calcio da piccolo."],
  ["أنا معتاد على الاستيقاظ مبكراً.", "Sono abituato a svegliarmi presto."],
  ["اعتدت على الحياة هنا.", "Mi sono abituato a vivere qui."],
  ["هي معتادة على العمل تحت الضغط.", "È abituata a lavorare sotto pressione."]
], [
  ["Sono abituato ___ svegliarmi presto.", ["per", "a", "di"], "a", "essere abituato a."],
  ["Mi sono abituato ___ qui.", ["a vivere", "vivere a", "di vivere"], "a vivere", "abituarsi a + infinito."],
  ["Per un’abitudine passata si usa:", ["il passato prossimo", "il futuro", "l’imperfetto"], "l’imperfetto", "imperfetto."],
  ["\"Abituarsi\" significa:", ["يتغير", "ينسى", "يعتاد"], "يعتاد", "يعتاد."]
]),

L(26, "أفعال تتبعها مصدر مباشرة", [
  ["Volere", "يريد"],
  ["Potere", "يستطيع"],
  ["Dovere", "يجب"],
  ["Sapere", "يعرف (كيف)"],
  ["Preferire", "يفضل"],
  ["Desiderare", "يرغب"],
  ["Osare", "يجرؤ"],
  ["Lasciare", "يترك"]
], [
  ["أريد أن أسافر.", "Voglio viaggiare."],
  ["هل تستطيع مساعدتي؟", "Puoi aiutarmi?"],
  ["أفضّل البقاء في البيت.", "Preferisco restare a casa."],
  ["هي تعرف السباحة جيداً.", "Sa nuotare molto bene."]
], [
  ["Voglio ___ in Italia.", ["ad andare", "andare", "di andare"], "andare", "volere + مصدر مباشرة."],
  ["Preferisco ___ a casa.", ["a restare", "restare", "di restare"], "restare", "بدون حرف جر."],
  ["Dopo \"potere\" l’infinito è:", ["diretto", "con a", "con di"], "diretto", "مباشر."],
  ["\"Sapere + infinito\" significa:", ["يضطر", "يريد", "يعرف كيف"], "يعرف كيف", "يعرف كيف."]
]),

L(27, "أفعال + di + مصدر", [
  ["Decidere di", "يقرر أن"],
  ["Smettere di", "يتوقف عن"],
  ["Cercare di", "يحاول أن"],
  ["Sperare di", "يأمل أن"],
  ["Finire di", "ينتهي من"],
  ["Ricordarsi di", "يتذكر أن"],
  ["Dimenticare di", "ينسى أن"],
  ["Promettere di", "يعد بأن"]
], [
  ["قررت أن أغيّر عملي.", "Ho deciso di cambiare lavoro."],
  ["توقف عن التدخين.", "Ha smesso di fumare."],
  ["أحاول أن أفهم.", "Cerco di capire."],
  ["نسيت أن أتصل بك.", "Ho dimenticato di chiamarti."]
], [
  ["Ho deciso ___ partire.", ["di", "a", "per"], "di", "decidere di."],
  ["Ha smesso ___ fumare.", ["di", "a", "da"], "di", "smettere di."],
  ["\"Sperare di\" significa:", ["يخاف أن", "يأمل أن", "يرفض أن"], "يأمل أن", "يأمل."],
  ["\"Promettere di\" è seguito da:", ["participio", "gerundio", "infinito"], "infinito", "مصدر."]
]),

L(28, "أفعال + a + مصدر", [
  ["Cominciare a", "يبدأ في"],
  ["Imparare a", "يتعلم أن"],
  ["Riuscire a", "ينجح في"],
  ["Continuare a", "يستمر في"],
  ["Aiutare a", "يساعد على"],
  ["Provare a", "يحاول"],
  ["Iniziare a", "يبدأ في"],
  ["Passare il tempo a", "يقضي الوقت في"]
], [
  ["بدأت أتعلم الغيتار.", "Ho cominciato a imparare la chitarra."],
  ["نجح في اجتياز الامتحان.", "È riuscito a superare l’esame."],
  ["استمر في الكلام.", "Ha continuato a parlare."],
  ["ساعدني على الفهم.", "Mi ha aiutato a capire."]
], [
  ["Ho cominciato ___ studiare.", ["per", "a", "di"], "a", "cominciare a."],
  ["Sono riuscito ___ capire.", ["a", "da", "di"], "a", "riuscire a."],
  ["\"Imparare a\" significa:", ["يرفض", "ينسى", "يتعلم أن"], "يتعلم أن", "يتعلم."],
  ["\"Continuare a\" significa:", ["يبدأ", "يستمر في", "يتوقف"], "يستمر في", "يستمر."]
]),

L(29, "السببية: fare + مصدر وfarsi + مصدر", [
  ["Far fare", "يجعل (شخصاً) يفعل"],
  ["Farsi tagliare i capelli", "يقص شعره (عند الحلاق)"],
  ["Far riparare", "يصلّح (عند غيره)"],
  ["Far entrare", "يُدخل"],
  ["Farsi fare", "يطلب أن يُصنع له"],
  ["Far ridere", "يضحك"],
  ["Far vedere", "يُري"],
  ["Lasciare fare", "يترك يفعل"]
], [
  ["قصصت شعري عند الحلاق.", "Mi sono fatto tagliare i capelli."],
  ["أصلحت سيارتي.", "Ho fatto riparare la macchina."],
  ["هذا الفيلم يجعلني أضحك.", "Questo film mi fa ridere."],
  ["أرِني الصورة.", "Fammi vedere la foto."]
], [
  ["Mi sono ___ tagliare i capelli.", ["fare", "fatta", "fatto"], "fatto", "farsi + مصدر."],
  ["Ho ___ riparare la macchina.", ["facendo", "fatto", "fare"], "fatto", "ho fatto + مصدر."],
  ["\"Far ridere\" significa:", ["يضحك", "يتحدث", "يبكي"], "يضحك", "يُضحك."],
  ["La costruzione causativa esprime:", ["far eseguire qualcosa a qualcuno", "rifiutare", "fare da soli"], "far eseguire qualcosa a qualcuno", "ترتيب فعل شيء."]
]),

L(30, "أدوات الاستفهام", [
  ["Chi", "من"],
  ["Che cosa", "ماذا"],
  ["Quale", "أي"],
  ["Quanto", "كم"],
  ["Perché", "لماذا"],
  ["Come", "كيف"],
  ["Dove", "أين"],
  ["Quando", "متى"]
], [
  ["من اتصل؟", "Chi ha chiamato?"],
  ["ماذا فعلت أمس؟", "Che cosa hai fatto ieri?"],
  ["أي كتاب تفضل؟", "Quale libro preferisci?"],
  ["كم يكلف هذا؟", "Quanto costa questo?"]
], [
  ["___ ha telefonato?", ["Che cosa", "Chi", "Quale"], "Chi", "chi للشخص."],
  ["___ libro preferisci?", ["Quale", "Quanto", "Che"], "Quale", "quale للاختيار."],
  ["\"Quanto\" chiede:", ["il luogo", "la quantità o il prezzo", "il motivo"], "la quantità o il prezzo", "الكمية أو السعر."],
  ["\"Perché\" può introdurre:", ["solo la domanda", "domanda e risposta", "solo la risposta"], "domanda e risposta", "للسؤال وللجواب."]
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_IT_B1.push(

L(31, "الأمر الرسمي وغير الرسمي", [
  ["Vieni!", "تعال!"],
  ["Venga!", "تفضل بالقدوم (رسمي)"],
  ["Non fumare!", "لا تدخن!"],
  ["Non fumi!", "لا تدخن (رسمي)"],
  ["Dimmi", "قل لي"],
  ["Mi dica", "قل لي (رسمي)"],
  ["Aspetta", "انتظر"],
  ["Si accomodi", "تفضل بالجلوس"]
], [
  ["تعال هنا من فضلك.", "Vieni qui, per favore."],
  ["تفضل بالجلوس.", "Si accomodi, prego."],
  ["لا تتأخر.", "Non fare tardi."],
  ["قل لي الحقيقة.", "Dimmi la verità."]
], [
  ["(tu) ___ qui, per favore!", ["Venga", "Vieni", "Venire"], "Vieni", "أمر غير رسمي."],
  ["(Lei) ___ pure!", ["Si accomodi", "Accomodare", "Accomodati"], "Si accomodi", "أمر رسمي."],
  ["L’imperativo negativo di \"tu\" è:", ["non + infinito", "non + imperativo", "no + presente"], "non + infinito", "non + مصدر."],
  ["L’imperativo formale usa:", ["il congiuntivo", "il futuro", "l’imperfetto"], "il congiuntivo", "يستعمل congiuntivo."]
]),

L(32, "الضمائر المركبة", [
  ["Me lo", "لي إياه"],
  ["Te lo", "لك إياه"],
  ["Glielo", "له/لها إياه"],
  ["Ce lo", "لنا إياه"],
  ["Ve lo", "لكم إياه"],
  ["Me ne", "لي منه"],
  ["Gliene", "له منه"],
  ["Te la", "لك إياها"]
], [
  ["هل تعطيني الكتاب؟ نعم أعطيك إياه.", "Mi dai il libro? Sì, te lo do."],
  ["أرسلت له الرسالة.", "Gli ho mandato la lettera → Gliel’ho mandata."],
  ["أخبرتها بالخبر.", "Le ho detto la notizia → Gliel’ho detta."],
  ["أعطني بعضاً منه.", "Dammene un po’."]
], [
  ["Mi dai il libro? Sì, ___ do.", ["lo te", "ti lo", "te lo"], "te lo", "me تصير te قبل lo."],
  ["Gli do il regalo → ___ do.", ["Gli lo", "Lo gli", "Glielo"], "Glielo", "gli + lo = glielo."],
  ["Mi + lo diventa:", ["lo mi", "mi lo", "me lo"], "me lo", "me lo."],
  ["\"Dammene\" significa:", ["أعطها", "أعطه", "أعطني منه"], "أعطني منه", "أعطني منه."]
]),

L(33, "اتفاق participio مع ضمائر المفعول", [
  ["L’ho vista", "رأيتها"],
  ["Li ho comprati", "اشتريتهم"],
  ["Le ho incontrate", "قابلتهن"],
  ["Ne ho presi tre", "أخذت منها ثلاثة"],
  ["L’ho fatto", "فعلته"],
  ["Non l’ho letto", "لم أقرأه"],
  ["Li ho già visti", "رأيتهم بالفعل"],
  ["Ne ho mangiata una", "أكلت واحدة منها"]
], [
  ["رأيت ماريا وحييتها.", "Ho visto Maria e l’ho salutata."],
  ["اشتريت الكتب وقرأتها.", "Ho comprato i libri e li ho letti."],
  ["كم تفاحة أكلت؟ أكلت اثنتين.", "Quante mele hai mangiato? Ne ho mangiate due."],
  ["الفيلم؟ لم أشاهده.", "Il film? Non l’ho visto."]
], [
  ["La mela? L’ho ___ ieri.", ["mangiata", "mangiati", "mangiato"], "mangiata", "يتطابق مع la."],
  ["I libri? Li ho ___.", ["lette", "letto", "letti"], "letti", "يتطابق مع li."],
  ["Il participio si accorda con:", ["mi, ti", "gli, le indirette", "lo, la, li, le"], "lo, la, li, le", "يتطابق مع الضمائر المباشرة."],
  ["Con \"ne\" il participio si accorda con:", ["nessuno", "il verbo", "la quantità"], "la quantità", "مع الكمية المذكورة."]
]),

L(34, "حروف الجر المركبة", [
  ["Nel", "في الـ"],
  ["Sul", "على الـ"],
  ["Dal", "من الـ"],
  ["Del", "من الـ"],
  ["Al", "إلى الـ"],
  ["Nella", "في الـ (مؤنث)"],
  ["Sulla", "على الـ (مؤنث)"],
  ["Dei", "من الـ (جمع)"]
], [
  ["الكتاب على الطاولة.", "Il libro è sul tavolo."],
  ["أذهب إلى السينما.", "Vado al cinema."],
  ["أتيت من الجامعة.", "Vengo dall’università."],
  ["هذه حقيبة الأستاذ.", "Questa è la borsa del professore."]
], [
  ["Il libro è ___ tavolo.", ["su il", "sullo", "sul"], "sul", "su + il = sul."],
  ["Vado ___ cinema.", ["a il", "in il", "al"], "al", "a + il = al."],
  ["Di + la =", ["dela", "di la", "della"], "della", "della."],
  ["In + gli =", ["in gli", "negli", "nei"], "negli", "negli."]
]),

L(35, "أدوات الكمية", [
  ["Ogni", "كل"],
  ["Ciascuno", "كل واحد"],
  ["Qualche", "بعض"],
  ["Alcuni", "بعض"],
  ["Nessuno", "لا أحد"],
  ["Tutti", "الجميع"],
  ["Parecchio", "كثير"],
  ["Abbastanza", "كفاية"]
], [
  ["كل طالب يجب أن يقرأ.", "Ogni studente deve leggere."],
  ["بعض الأصدقاء جاؤوا.", "Alcuni amici sono venuti."],
  ["لم يأتِ أحد.", "Non è venuto nessuno."],
  ["لدي كثير من العمل.", "Ho parecchio lavoro."]
], [
  ["___ studente deve leggere.", ["Ogni", "Tutti", "Alcuni"], "Ogni", "ogni + مفرد."],
  ["___ amici sono venuti.", ["Alcuni", "Ogni", "Ciascuno"], "Alcuni", "alcuni + جمع."],
  ["Dopo \"qualche\" il nome è:", ["plurale", "invariabile", "singolare"], "singolare", "مفرد."],
  ["\"Nessuno\" con il verbo dopo richiede:", ["non", "mai", "sempre"], "non", "non + فعل."]
]),

L(36, "troppo وabbastanza وcosì...che", [
  ["Troppo", "كثير جداً"],
  ["Abbastanza", "بما يكفي"],
  ["Così...che", "لدرجة أن"],
  ["Tanto...quanto", "بقدر ما"],
  ["Troppo...per", "أكثر من اللازم لـ"],
  ["Abbastanza...da", "كافٍ لـ"],
  ["Molto", "جداً"],
  ["Poco", "قليل"]
], [
  ["الجو حار جداً لدرجة أننا لم نخرج.", "Faceva così caldo che non siamo usciti."],
  ["هو صغير جداً على القيادة.", "È troppo giovane per guidare."],
  ["هو كبير بما يكفي للقيادة.", "È abbastanza grande per guidare."],
  ["أنا متعب جداً.", "Sono troppo stanco."]
], [
  ["Faceva così caldo ___ restammo a casa.", ["che", "da", "per"], "che", "così...che."],
  ["È troppo giovane ___ guidare.", ["da", "per", "che"], "per", "troppo...per."],
  ["\"Abbastanza\" va di solito:", ["dopo il verbo essere solo", "in fondo alla frase", "prima dell’aggettivo"], "prima dell’aggettivo", "قبل الصفة."],
  ["\"Troppo\" esprime:", ["sufficienza", "scarsità", "eccesso"], "eccesso", "الإفراط."]
]),

L(37, "روابط التناقض", [
  ["Sebbene", "رغم أن"],
  ["Benché", "رغم أن"],
  ["Nonostante", "على الرغم من"],
  ["Anche se", "حتى لو"],
  ["Tuttavia", "ومع ذلك"],
  ["Però", "لكن"],
  ["Mentre", "بينما"],
  ["Invece", "بالعكس"]
], [
  ["رغم أنه متعب فهو يعمل.", "Sebbene sia stanco, lavora."],
  ["على الرغم من التعب يعمل.", "Nonostante la stanchezza, lavora."],
  ["الجو بارد لكنه خرج.", "Faceva freddo, tuttavia è uscito."],
  ["أحب الشاي بينما تفضل هي القهوة.", "Io amo il tè, mentre lei preferisce il caffè."]
], [
  ["___ sia stanco, lavora.", ["Siccome", "Perché", "Sebbene"], "Sebbene", "sebbene + congiuntivo."],
  ["___ la pioggia, siamo usciti.", ["Nonostante", "Perché", "Sebbene"], "Nonostante", "nonostante + اسم."],
  ["Dopo \"anche se\" di solito si usa:", ["il congiuntivo sempre", "l’indicativo", "l’infinito"], "l’indicativo", "indicativo."],
  ["\"Tuttavia\" significa:", ["لذلك", "لأن", "ومع ذلك"], "ومع ذلك", "ومع ذلك."]
]),

L(38, "روابط السبب والنتيجة والغرض", [
  ["Perché", "لأن"],
  ["Siccome", "بما أن"],
  ["Dato che", "نظراً لأن"],
  ["Quindi", "لذلك"],
  ["Perciò", "ولهذا"],
  ["Per questo", "لهذا السبب"],
  ["Affinché", "كي"],
  ["Per", "لـ"]
], [
  ["تأخرت لأن الحافلة تأخرت.", "Ho fatto tardi perché l’autobus era in ritardo."],
  ["كان المطر غزيراً لذلك بقينا.", "Pioveva forte, perciò siamo rimasti."],
  ["أدرس كي أنجح.", "Studio per riuscire."],
  ["أشرح لك كي تفهم.", "Ti spiego affinché tu capisca."]
], [
  ["Ho fatto tardi ___ l’autobus era in ritardo.", ["perché", "affinché", "sebbene"], "perché", "سبب."],
  ["Pioveva, ___ siamo rimasti.", ["siccome", "perciò", "benché"], "perciò", "نتيجة."],
  ["Dopo \"affinché\" si usa:", ["il congiuntivo", "il futuro", "l’indicativo"], "il congiuntivo", "congiuntivo."],
  ["\"Studio per riuscire\" esprime:", ["contrasto", "scopo", "causa"], "scopo", "الغرض."]
]),

L(39, "الجملة المشقوقة والتوكيد", [
  ["È...che", "هو...الذي"],
  ["Sono io che", "أنا من"],
  ["È stato lui a", "هو من"],
  ["Quello che", "ما"],
  ["Ciò che mi serve è", "ما أحتاجه هو"],
  ["Proprio", "تحديداً"],
  ["È in questo modo che", "بهذه الطريقة"],
  ["È per questo che", "لهذا السبب"]
], [
  ["ما أحتاجه هو المال.", "Quello che mi serve è il denaro."],
  ["أحمد هو من اتصل.", "È stato Ahmed a chiamare."],
  ["في عام 1990 حدث ذلك.", "È nel 1990 che è successo."],
  ["أنا من قرر ذلك.", "Sono io che l’ho deciso."]
], [
  ["___ che mi serve è il denaro.", ["Cui", "Quello", "Chi"], "Quello", "quello che."],
  ["È stato Ahmed ___ chiamare.", ["per", "di", "a"], "a", "è stato...a + مصدر."],
  ["La frase scissa serve per:", ["mettere in evidenza", "chiedere", "negare"], "mettere in evidenza", "التوكيد."],
  ["\"È per questo che\" significa:", ["لهذا السبب", "حتى لو", "رغم ذلك"], "لهذا السبب", "لهذا السبب."]
]),

L(40, "Anch’io وNeanch’io (الموافقة)", [
  ["Anch’io", "وأنا أيضاً"],
  ["Neanch’io", "ولا أنا"],
  ["Nemmeno io", "ولا أنا"],
  ["Io sì", "أنا نعم"],
  ["Io no", "أنا لا"],
  ["Anche a me", "وأنا أيضاً"],
  ["Neanche a me", "ولا أنا"],
  ["Io invece", "أما أنا"]
], [
  ["أحب القهوة. - وأنا أيضاً.", "Mi piace il caffè. - Anche a me."],
  ["لا أحب الشاي. - ولا أنا.", "Non mi piace il tè. - Neanche a me."],
  ["أنا متعب. - وأنا أيضاً.", "Sono stanco. - Anch’io."],
  ["لا أستطيع السباحة. - ولا أنا.", "Non so nuotare. - Neanch’io."]
], [
  ["Sono stanco. - ___.", ["Anch’io", "Neanch’io", "Io no"], "Anch’io", "اتفاق إيجابي."],
  ["Non so nuotare. - ___.", ["Neanch’io", "Anch’io", "Io sì"], "Neanch’io", "اتفاق سلبي."],
  ["\"Neanche a me\" si usa con:", ["domanda", "frase positiva", "frase negativa"], "frase negativa", "مع النفي."],
  ["\"Mi piace il caffè\" → risposta d’accordo:", ["Anche a me", "Neanche a me", "Io no"], "Anche a me", "Anche a me."]
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_IT_B1.push(

L(41, "مفردات: العمل والحياة المهنية", [
  ["La carriera", "مسار مهني"],
  ["La professione", "مهنة"],
  ["La promozione", "ترقية"],
  ["Le dimissioni", "استقالة"],
  ["Lo stipendio", "راتب"],
  ["I benefit", "مزايا"],
  ["La scadenza", "موعد نهائي"],
  ["Il collega", "زميل"]
], [
  ["أريد تحسين مسيرتي المهنية.", "Voglio migliorare la mia carriera."],
  ["حصلت على ترقية.", "Ho ottenuto una promozione."],
  ["قدمت استقالتي.", "Ho dato le dimissioni."],
  ["الراتب جيد والمزايا أفضل.", "Lo stipendio è buono e i benefit sono migliori."]
], [
  ["Ha ottenuto una ___.", ["dimissione", "promozione", "scadenza"], "promozione", "الترقية."],
  ["Ho dato le ___.", ["promozioni", "carriere", "dimissioni"], "dimissioni", "الاستقالة."],
  ["\"Carriera\" significa:", ["وظيفة مؤقتة", "مسار مهني", "راتب"], "مسار مهني", "المسار المهني."],
  ["\"Scadenza\" significa:", ["زميل", "ترقية", "موعد نهائي"], "موعد نهائي", "الموعد النهائي."]
]),

L(42, "مفردات: مقابلة العمل", [
  ["Il curriculum", "سيرة ذاتية"],
  ["La lettera di presentazione", "خطاب تقديم"],
  ["La referenza", "توصية"],
  ["Il candidato", "مرشح"],
  ["La qualifica", "مؤهل"],
  ["L’esperienza", "خبرة"],
  ["I punti di forza", "نقاط القوة"],
  ["Le aspettative salariali", "توقعات الراتب"]
], [
  ["أرسلت سيرتي الذاتية.", "Ho inviato il mio curriculum."],
  ["أحتاج إلى خطاب تقديم.", "Ho bisogno di una lettera di presentazione."],
  ["ما هي توقعاتك للراتب؟", "Quali sono le sue aspettative salariali?"],
  ["ما هي نقاط قوتك؟", "Quali sono i suoi punti di forza?"]
], [
  ["Ho inviato il mio ___.", ["referenza", "curriculum", "candidato"], "curriculum", "السيرة."],
  ["Chi si candida per un lavoro è un:", ["candidato", "collega", "datore"], "candidato", "المرشح."],
  ["\"Referenza\" significa:", ["توصية", "سيرة", "مقابلة"], "توصية", "التوصية."],
  ["\"Qualifica\" significa:", ["خبرة", "راتب", "مؤهل"], "مؤهل", "المؤهل."]
]),

L(43, "مفردات: التعليم والتعلم", [
  ["Il programma", "منهج"],
  ["La lezione", "محاضرة"],
  ["Il seminario", "ندوة"],
  ["Il compito", "تكليف"],
  ["La scadenza", "موعد التسليم"],
  ["Il voto", "درجة"],
  ["L’attestato", "شهادة"],
  ["Il titolo di studio", "مؤهل دراسي"]
], [
  ["المنهج صعب هذا العام.", "Il programma è difficile quest’anno."],
  ["لدي محاضرة غداً.", "Domani ho una lezione."],
  ["سلمت التكليف قبل الموعد.", "Ho consegnato il compito prima della scadenza."],
  ["حصلت على شهادة.", "Ho ottenuto un attestato."]
], [
  ["Domani ho una ___ all’università.", ["lezione", "voto", "scadenza"], "lezione", "المحاضرة."],
  ["Ho consegnato il ___.", ["compito", "programma", "voto"], "compito", "التكليف."],
  ["\"Voto\" significa:", ["محاضرة", "درجة", "ندوة"], "درجة", "الدرجة."],
  ["\"Attestato\" significa:", ["منهج", "شهادة", "تكليف"], "شهادة", "شهادة."]
]),

L(44, "مفردات: الحياة الجامعية", [
  ["Il campus", "حرم جامعي"],
  ["La residenza universitaria", "سكن جامعي"],
  ["La facoltà", "كلية"],
  ["Il semestre", "فصل دراسي"],
  ["La borsa di studio", "منحة"],
  ["Le tasse universitarie", "رسوم دراسية"],
  ["La laurea", "تخرج / شهادة جامعية"],
  ["Il laureato", "خريج"]
], [
  ["الحرم الجامعي كبير.", "Il campus è grande."],
  ["أعيش في السكن الجامعي.", "Vivo nella residenza universitaria."],
  ["حصلت على منحة دراسية.", "Ho ottenuto una borsa di studio."],
  ["التخرج في يونيو.", "La laurea è a giugno."]
], [
  ["Vivo nella ___ universitaria.", ["facoltà", "tassa", "residenza"], "residenza", "السكن."],
  ["Ho ottenuto una ___ di studio.", ["borsa", "laurea", "tassa"], "borsa", "منحة."],
  ["\"Tasse universitarie\" significa:", ["منحة", "رسوم دراسية", "فصل"], "رسوم دراسية", "الرسوم."],
  ["\"Facoltà\" significa:", ["سكن", "كلية", "حرم"], "كلية", "الكلية."]
]),

L(45, "مفردات: الصحة واللياقة", [
  ["La forma fisica", "لياقة"],
  ["L’allenamento", "تمرين"],
  ["La palestra", "نادٍ رياضي"],
  ["L’esercizio", "تمرين"],
  ["Il muscolo", "عضلة"],
  ["La resistenza", "تحمل"],
  ["L’infortunio", "إصابة"],
  ["Il riscaldamento", "إحماء"]
], [
  ["أذهب إلى النادي كل يوم.", "Vado in palestra ogni giorno."],
  ["أحتاج إلى تمرين.", "Ho bisogno di un allenamento."],
  ["أصبت في المباراة.", "Mi sono infortunato durante la partita."],
  ["الإحماء مهم.", "Il riscaldamento è importante."]
], [
  ["Vado in ___ ogni giorno.", ["muscolo", "palestra", "infortunio"], "palestra", "النادي."],
  ["Mi sono ___ in partita.", ["riscaldato", "allenato", "infortunato"], "infortunato", "أصيب."],
  ["\"Resistenza\" significa:", ["إحماء", "عضلة", "تحمل"], "تحمل", "التحمل."],
  ["\"Allenamento\" significa:", ["تمرين", "عضلة", "إصابة"], "تمرين", "التمرين."]
]),

L(46, "مفردات: الغذاء والتغذية", [
  ["La nutrizione", "تغذية"],
  ["La dieta", "نظام غذائي"],
  ["Le calorie", "سعرات حرارية"],
  ["Le proteine", "بروتينات"],
  ["I carboidrati", "كربوهيدرات"],
  ["Le vitamine", "فيتامينات"],
  ["Il cibo spazzatura", "طعام غير صحي"],
  ["Biologico", "عضوي"]
], [
  ["تحتاج إلى نظام غذائي متوازن.", "Hai bisogno di una dieta equilibrata."],
  ["كم سعرة في هذا؟", "Quante calorie ci sono qui?"],
  ["البروتين مهم للعضلات.", "Le proteine sono importanti per i muscoli."],
  ["أفضل الطعام العضوي.", "Preferisco il cibo biologico."]
], [
  ["Serve una dieta ___.", ["calorica nulla", "veloce", "equilibrata"], "equilibrata", "متوازن."],
  ["Le ___ servono ai muscoli.", ["vitamine solo", "calorie", "proteine"], "proteine", "البروتين."],
  ["\"Calorie\" significa:", ["بروتينات", "سعرات حرارية", "فيتامينات"], "سعرات حرارية", "السعرات."],
  ["\"Biologico\" significa:", ["مجمّد", "حلو", "عضوي"], "عضوي", "عضوي."]
]),

L(47, "مفردات: النوم والراحة", [
  ["L’insonnia", "أرق"],
  ["Il pisolino", "قيلولة"],
  ["La mancanza di sonno", "قلة النوم"],
  ["L’ora di andare a letto", "وقت النوم"],
  ["La sveglia", "منبه"],
  ["Esausto", "منهك"],
  ["Rilassare", "يريح"],
  ["Riposare", "يرتاح"]
], [
  ["أعاني من الأرق.", "Soffro di insonnia."],
  ["آخذ قيلولة قصيرة.", "Faccio un breve pisolino."],
  ["أنا منهك.", "Sono esausto."],
  ["أحتاج إلى الراحة.", "Ho bisogno di riposare."]
], [
  ["Soffro di ___.", ["pisolino", "insonnia", "sveglia"], "insonnia", "الأرق."],
  ["Faccio un breve ___ dopo pranzo.", ["sonno nulla", "insonnia", "pisolino"], "pisolino", "قيلولة."],
  ["\"Esausto\" significa:", ["نائم", "منهك", "نشيط"], "منهك", "منهك."],
  ["\"Sveglia\" (oggetto) significa:", ["منبه", "سرير", "حلم"], "منبه", "المنبه."]
]),

L(48, "مفردات: التوتر والصحة النفسية", [
  ["Lo stress", "توتر"],
  ["L’ansia", "قلق"],
  ["La depressione", "اكتئاب"],
  ["La terapia", "علاج"],
  ["Rilassarsi", "يسترخي"],
  ["La meditazione", "تأمل"],
  ["Il benessere", "رفاهية"],
  ["Far fronte a", "يتعامل مع"]
], [
  ["أعاني من التوتر.", "Soffro di stress."],
  ["أحتاج إلى الاسترخاء.", "Ho bisogno di rilassarmi."],
  ["التأمل يساعد.", "La meditazione aiuta."],
  ["الصحة النفسية مهمة.", "La salute mentale è importante."]
], [
  ["Soffro di ___ al lavoro.", ["benessere", "stress", "terapia"], "stress", "التوتر."],
  ["La ___ mi aiuta a rilassarmi.", ["meditazione", "ansia", "depressione"], "meditazione", "التأمل."],
  ["\"Ansia\" significa:", ["قلق", "اكتئاب", "علاج"], "قلق", "القلق."],
  ["\"Far fronte a\" significa:", ["يهرب من", "يتجاهل", "يتعامل مع"], "يتعامل مع", "يتعامل."]
]),

L(49, "مفردات: البيئة والمناخ", [
  ["Il cambiamento climatico", "تغير المناخ"],
  ["Il riscaldamento globale", "الاحتباس الحراري"],
  ["L’effetto serra", "تأثير الدفيئة"],
  ["L’impronta di carbonio", "بصمة كربونية"],
  ["Le emissioni", "انبعاثات"],
  ["Sostenibile", "مستدام"],
  ["La deforestazione", "إزالة الغابات"],
  ["La biodiversità", "تنوع حيوي"]
], [
  ["تغير المناخ مشكلة كبيرة.", "Il cambiamento climatico è un grande problema."],
  ["يجب تقليل الانبعاثات.", "Dobbiamo ridurre le emissioni."],
  ["الطاقة المستدامة مهمة.", "L’energia sostenibile è importante."],
  ["إزالة الغابات خطيرة.", "La deforestazione è pericolosa."]
], [
  ["Dobbiamo ridurre le ___.", ["foreste", "biodiversità", "emissioni"], "emissioni", "الانبعاثات."],
  ["Il ___ climatico è un problema.", ["effetto", "cambiamento", "riscaldamento solo"], "cambiamento", "تغير."],
  ["\"Sostenibile\" significa:", ["غير ممكن", "ملوث", "مستدام"], "مستدام", "مستدام."],
  ["\"Biodiversità\" significa:", ["مناخ", "تنوع حيوي", "انبعاثات"], "تنوع حيوي", "التنوع الحيوي."]
]),

L(50, "مفردات: التلوث وإعادة التدوير", [
  ["L’inquinamento", "تلوث"],
  ["I rifiuti", "نفايات"],
  ["Riciclare", "يعيد التدوير"],
  ["Riutilizzare", "يعيد الاستخدام"],
  ["Ridurre", "يقلل"],
  ["La discarica", "مكب نفايات"],
  ["La plastica", "بلاستيك"],
  ["Tossico", "سام"]
], [
  ["التلوث يزداد.", "L’inquinamento aumenta."],
  ["يجب إعادة التدوير.", "Dobbiamo riciclare."],
  ["البلاستيك خطير.", "La plastica è pericolosa."],
  ["تخلص من النفايات بشكل صحيح.", "Smaltisci i rifiuti correttamente."]
], [
  ["Dobbiamo ___ la plastica.", ["inquinare", "riciclare", "bruciare solo"], "riciclare", "يعيد التدوير."],
  ["I rifiuti vanno in ___.", ["biodiversità", "discarica", "serra"], "discarica", "مكب النفايات."],
  ["\"Tossico\" significa:", ["نظيف", "آمن", "سام"], "سام", "سام."],
  ["\"Riutilizzare\" significa:", ["يعيد الاستخدام", "يرمي", "يشتري"], "يعيد الاستخدام", "يعيد الاستخدام."]
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_IT_B1.push(

L(51, "مفردات: الطاقة المتجددة", [
  ["Solare", "شمسي"],
  ["Eolico", "رياح"],
  ["Idroelettrico", "كهرمائي"],
  ["Geotermico", "حراري أرضي"],
  ["Rinnovabile", "متجدد"],
  ["Il combustibile fossile", "وقود أحفوري"],
  ["La fonte", "مصدر"],
  ["Pulito", "نظيف"]
], [
  ["الطاقة الشمسية نظيفة.", "L’energia solare è pulita."],
  ["طاقة الرياح متجددة.", "L’energia eolica è rinnovabile."],
  ["يجب التخلي عن الوقود الأحفوري.", "Dobbiamo abbandonare i combustibili fossili."],
  ["يمكننا استخدام مصادر متجددة.", "Possiamo usare fonti rinnovabili."]
], [
  ["L’energia ___ è pulita.", ["solare", "fossile", "tossica"], "solare", "الشمسية."],
  ["L’energia eolica è ___.", ["fossile", "nociva", "rinnovabile"], "rinnovabile", "متجددة."],
  ["\"Combustibile fossile\" significa:", ["رياح", "وقود أحفوري", "طاقة شمسية"], "وقود أحفوري", "الوقود الأحفوري."],
  ["\"Fonte\" significa:", ["مصدر", "طاقة", "نهر"], "مصدر", "المصدر."]
]),

L(52, "مفردات: التكنولوجيا والابتكار", [
  ["L’innovazione", "ابتكار"],
  ["L’invenzione", "اختراع"],
  ["La scoperta", "اكتشاف"],
  ["Il dispositivo", "جهاز"],
  ["All’avanguardia", "رائد"],
  ["L’aggiornamento", "تحديث"],
  ["Obsoleto", "متقادم"],
  ["Il prototipo", "نموذج أولي"]
], [
  ["هذه تقنية رائدة.", "Questa è una tecnologia all’avanguardia."],
  ["الجهاز يحتاج إلى تحديث.", "Il dispositivo ha bisogno di un aggiornamento."],
  ["الاختراع مذهل.", "L’invenzione è sorprendente."],
  ["الأساليب القديمة صارت متقادمة.", "I vecchi metodi sono diventati obsoleti."]
], [
  ["È una tecnologia ___.", ["fossile", "obsoleta", "all’avanguardia"], "all’avanguardia", "رائدة."],
  ["Il dispositivo ha bisogno di un ___.", ["invenzione", "aggiornamento", "prototipo"], "aggiornamento", "تحديث."],
  ["\"Obsoleto\" significa:", ["رائد", "جديد", "متقادم"], "متقادم", "متقادم."],
  ["\"Prototipo\" significa:", ["نموذج أولي", "جهاز", "اختراع"], "نموذج أولي", "النموذج الأولي."]
]),

L(53, "مفردات: الإنترنت والتواصل الاجتماعي", [
  ["La piattaforma", "منصة"],
  ["Virale", "فيروسي"],
  ["L’influencer", "مؤثر"],
  ["I contenuti", "محتوى"],
  ["La privacy", "خصوصية"],
  ["La sicurezza informatica", "أمن سيبراني"],
  ["L’impronta digitale", "بصمة رقمية"],
  ["Caricare", "يرفع"]
], [
  ["انتشر الفيديو بسرعة.", "Il video è diventato virale."],
  ["المؤثر مشهور.", "L’influencer è famoso."],
  ["الخصوصية مهمة.", "La privacy è importante."],
  ["لدي بصمة رقمية.", "Ho un’impronta digitale."]
], [
  ["Il video è diventato ___.", ["virale", "privato", "digitale"], "virale", "فيروسي."],
  ["La ___ è importante.", ["impronta", "privacy", "piattaforma"], "privacy", "الخصوصية."],
  ["\"Influencer\" significa:", ["مؤثر", "منصة", "محتوى"], "مؤثر", "المؤثر."],
  ["\"Caricare un file\" significa:", ["يرفع ملفاً", "يطبع ملفاً", "يحذف ملفاً"], "يرفع ملفاً", "يرفع."]
]),

L(54, "مفردات: الذكاء الاصطناعي", [
  ["L’intelligenza artificiale", "ذكاء اصطناعي"],
  ["L’apprendimento automatico", "تعلم آلي"],
  ["L’algoritmo", "خوارزمية"],
  ["Il robot", "روبوت"],
  ["L’automazione", "أتمتة"],
  ["I dati", "بيانات"],
  ["La programmazione", "برمجة"],
  ["Il chatbot", "روبوت محادثة"]
], [
  ["الذكاء الاصطناعي يتطور بسرعة.", "L’intelligenza artificiale si sviluppa velocemente."],
  ["الخوارزمية تحلل البيانات.", "L’algoritmo analizza i dati."],
  ["الروبوتات تعمل في المصانع.", "I robot lavorano nelle fabbriche."],
  ["الأتمتة توفر الوقت.", "L’automazione fa risparmiare tempo."]
], [
  ["L’___ analizza i dati.", ["programmazione", "algoritmo", "robot"], "algoritmo", "الخوارزمية."],
  ["L’automazione fa ___ tempo.", ["risparmiare", "perdere", "sprecare"], "risparmiare", "توفر."],
  ["\"Dati\" significa:", ["برامج", "روبوتات", "بيانات"], "بيانات", "البيانات."],
  ["\"Apprendimento automatico\" significa:", ["تعلم آلي", "برمجة", "أتمتة"], "تعلم آلي", "التعلم الآلي."]
]),

L(55, "مفردات: السفر والسياحة", [
  ["La destinazione", "وجهة"],
  ["L’itinerario", "خطة رحلة"],
  ["L’alloggio", "إقامة"],
  ["Le visite turistiche", "جولات سياحية"],
  ["Il souvenir", "تذكار"],
  ["L’attrazione turistica", "معلم سياحي"],
  ["Il viaggio organizzato", "رحلة منظمة"],
  ["L’assicurazione di viaggio", "تأمين سفر"]
], [
  ["ما وجهتك؟", "Qual è la tua destinazione?"],
  ["أحتاج إلى خطة رحلة.", "Ho bisogno di un itinerario."],
  ["الإقامة جيدة.", "L’alloggio è buono."],
  ["أحب المأكولات المحلية.", "Adoro la cucina locale."]
], [
  ["Qual è la tua ___?", ["alloggio", "destinazione", "assicurazione"], "destinazione", "الوجهة."],
  ["Ho bisogno di un ___.", ["itinerario", "alloggio", "souvenir"], "itinerario", "خطة الرحلة."],
  ["\"Alloggio\" significa:", ["وجهة", "تذكار", "إقامة"], "إقامة", "الإقامة."],
  ["\"Souvenir\" significa:", ["فندق", "تذكار", "رحلة"], "تذكار", "التذكار."]
]),

L(56, "مفردات: النقل والمرور", [
  ["L’ingorgo", "زحام مروري"],
  ["L’ora di punta", "ساعة الذروة"],
  ["Il trasporto pubblico", "نقل عام"],
  ["La tariffa", "أجرة"],
  ["Il pedone", "مشاة"],
  ["Il ciclista", "راكب دراجة"],
  ["La corsia", "مسار"],
  ["L’autostrada", "طريق سريع"]
], [
  ["الزحام المروري فظيع.", "L’ingorgo è terribile."],
  ["أستخدم النقل العام.", "Uso i mezzi pubblici."],
  ["ساعة الذروة مزدحمة.", "L’ora di punta è affollata."],
  ["هناك إشارة مرور.", "C’è un semaforo."]
], [
  ["L’___ è terribile oggi.", ["tariffa", "corsia", "ingorgo"], "ingorgo", "الزحام."],
  ["Uso i mezzi ___.", ["pedonali", "pubblicitari", "pubblici"], "pubblici", "النقل العام."],
  ["\"Tariffa\" significa:", ["مسار", "أجرة", "زحام"], "أجرة", "الأجرة."],
  ["\"Pedone\" significa:", ["راكب دراجة", "سائق", "مشاة"], "مشاة", "المشاة."]
]),

L(57, "مفردات: السكن", [
  ["L’affitto", "إيجار"],
  ["Il mutuo", "رهن عقاري"],
  ["Il proprietario", "مالك"],
  ["L’inquilino", "مستأجر"],
  ["Il contratto", "عقد"],
  ["Le spese", "مصاريف / خدمات"],
  ["Arredato", "مفروش"],
  ["La caparra", "وديعة"]
], [
  ["أدفع الإيجار شهرياً.", "Pago l’affitto ogni mese."],
  ["المالك لطيف.", "Il proprietario è gentile."],
  ["الشقة مفروشة.", "L’appartamento è arredato."],
  ["أحتاج إلى وديعة.", "Serve una caparra."]
], [
  ["Pago l’___ ogni mese.", ["affitto", "mutuo", "inquilino"], "affitto", "الإيجار."],
  ["L’appartamento è ___.", ["vuoto", "affittato solo", "arredato"], "arredato", "مفروش."],
  ["\"Mutuo\" significa:", ["وديعة", "إيجار", "رهن عقاري"], "رهن عقاري", "الرهن."],
  ["\"Inquilino\" significa:", ["مستأجر", "جار", "مالك"], "مستأجر", "المستأجر."]
]),

L(58, "مفردات: المال والبنوك", [
  ["Il conto", "حساب"],
  ["Il tasso d’interesse", "سعر الفائدة"],
  ["Il prestito", "قرض"],
  ["La valuta", "عملة"],
  ["Il tasso di cambio", "سعر صرف"],
  ["Il bonifico", "تحويل مصرفي"],
  ["Prelevare", "يسحب"],
  ["Versare", "يودع"]
], [
  ["أريد فتح حساب.", "Vorrei aprire un conto."],
  ["ما سعر الفائدة؟", "Qual è il tasso d’interesse?"],
  ["أحتاج إلى قرض.", "Ho bisogno di un prestito."],
  ["أريد إجراء تحويل.", "Voglio fare un bonifico."]
], [
  ["Vorrei aprire un ___.", ["bonifico", "conto", "prestito"], "conto", "حساب."],
  ["Il ___ d’interesse è basso.", ["conto", "cambio", "tasso"], "tasso", "سعر الفائدة."],
  ["\"Prelevare\" significa:", ["يحول", "يسحب", "يودع"], "يسحب", "يسحب."],
  ["\"Valuta\" significa:", ["قرض", "رصيد", "عملة"], "عملة", "العملة."]
]),

L(59, "مفردات: التسوق والاستهلاك", [
  ["Il consumatore", "مستهلك"],
  ["La marca", "ماركة"],
  ["Lo sconto", "خصم"],
  ["L’affare", "صفقة"],
  ["Il rimborso", "استرداد"],
  ["La garanzia", "ضمان"],
  ["L’acquisto", "شراء"],
  ["La carta fedeltà", "بطاقة ولاء"]
], [
  ["المستهلك يشتري كثيراً.", "Il consumatore compra molto."],
  ["هذه ماركة مشهورة.", "Questa è una marca famosa."],
  ["كانت صفقة رابحة.", "È stato un vero affare."],
  ["أريد استرداد أموالي.", "Voglio un rimborso."]
], [
  ["Questa è una ___ famosa.", ["carta", "marca", "garanzia"], "marca", "الماركة."],
  ["È stato un vero ___.", ["affare", "acquisto", "rimborso"], "affare", "صفقة."],
  ["\"Consumatore\" significa:", ["بائع", "مستهلك", "ماركة"], "مستهلك", "المستهلك."],
  ["\"Acquisto\" significa:", ["استرداد", "شراء", "بيع"], "شراء", "الشراء."]
]),

L(60, "مفردات: الإعلان", [
  ["La pubblicità", "إعلان"],
  ["Lo spot", "إعلان تلفزيوني"],
  ["La campagna", "حملة"],
  ["Lo slogan", "شعار"],
  ["Il pubblico di riferimento", "الجمهور المستهدف"],
  ["Il cartellone", "لوحة إعلانية"],
  ["Lo sponsor", "راعٍ"],
  ["Promuovere", "يروّج"]
], [
  ["الإعلان مشهور.", "La pubblicità è famosa."],
  ["الحملة الإعلانية ناجحة.", "La campagna pubblicitaria ha successo."],
  ["الشعار جذاب.", "Lo slogan è accattivante."],
  ["الجمهور المستهدف شباب.", "Il pubblico di riferimento è giovane."]
], [
  ["La ___ pubblicitaria ha successo.", ["campagna", "sponsor", "slogan"], "campagna", "الحملة."],
  ["Lo ___ è accattivante.", ["slogan", "cartellone", "pubblico"], "slogan", "الشعار."],
  ["\"Sponsor\" significa:", ["راعٍ", "شعار", "حملة"], "راعٍ", "الراعي."],
  ["\"Promuovere\" significa:", ["يشتري", "يروّج", "يلغي"], "يروّج", "يروّج."]
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_IT_B1.push(

L(61, "مفردات: الإعلام والأخبار", [
  ["Il titolo", "عنوان رئيسي"],
  ["Il giornalista", "صحفي"],
  ["La trasmissione", "بث"],
  ["I mezzi di comunicazione", "وسائل الإعلام"],
  ["La copertura", "تغطية"],
  ["L’ultim’ora", "خبر عاجل"],
  ["La fonte", "مصدر"],
  ["L’intervista", "مقابلة"]
], [
  ["العنوان الرئيسي مثير.", "Il titolo è scioccante."],
  ["الصحفي يكتب مقالاً.", "Il giornalista scrive un articolo."],
  ["البث مباشر.", "La trasmissione è in diretta."],
  ["المصدر موثوق.", "La fonte è affidabile."]
], [
  ["Il ___ è scioccante.", ["giornalista", "titolo", "articolo"], "titolo", "العنوان."],
  ["La fonte è ___.", ["affidabile", "trasmessa", "notiziata"], "affidabile", "موثوق."],
  ["\"Ultim’ora\" significa:", ["خبر عاجل", "مقال", "مقابلة"], "خبر عاجل", "خبر عاجل."],
  ["\"In diretta\" significa:", ["مسجل", "مباشر", "متأخر"], "مباشر", "مباشر."]
]),

L(62, "مفردات: التلفزيون والبث", [
  ["Il canale", "قناة"],
  ["Il servizio di streaming", "خدمة بث"],
  ["La serie", "مسلسل"],
  ["La puntata", "حلقة"],
  ["La stagione", "موسم"],
  ["Il documentario", "وثائقي"],
  ["Il reality", "برنامج واقعي"],
  ["I sottotitoli", "ترجمة نصية"]
], [
  ["المسلسل رائع.", "La serie è fantastica."],
  ["شاهدت الحلقة الأخيرة.", "Ho guardato l’ultima puntata."],
  ["الوثائقي مفيد.", "Il documentario è utile."],
  ["أشاهد مع الترجمة.", "Guardo con i sottotitoli."]
], [
  ["Ho guardato l’ultima ___.", ["stagione", "serie", "puntata"], "puntata", "الحلقة."],
  ["Il ___ è molto utile.", ["documentario", "canale", "reality"], "documentario", "الوثائقي."],
  ["\"Stagione\" (di una serie) significa:", ["موسم", "قناة", "حلقة"], "موسم", "موسم."],
  ["\"Sottotitoli\" significa:", ["دبلجة", "إعلان", "ترجمة نصية"], "ترجمة نصية", "الترجمة النصية."]
]),

L(63, "مفردات: السينما والأفلام", [
  ["La trama", "حبكة"],
  ["Il personaggio", "شخصية"],
  ["Il regista", "مخرج"],
  ["La colonna sonora", "موسيقى تصويرية"],
  ["Il seguito", "جزء ثانٍ"],
  ["Gli effetti speciali", "مؤثرات خاصة"],
  ["Il cast", "طاقم الممثلين"],
  ["La sceneggiatura", "سيناريو"]
], [
  ["الحبكة مثيرة.", "La trama è avvincente."],
  ["الشخصية الرئيسية رائعة.", "Il personaggio principale è fantastico."],
  ["الموسيقى التصويرية جميلة.", "La colonna sonora è bellissima."],
  ["المخرج مشهور.", "Il regista è famoso."]
], [
  ["La ___ è avvincente.", ["trama", "colonna", "sceneggiatura"], "trama", "الحبكة."],
  ["La ___ sonora è bellissima.", ["colonna", "trama", "regia"], "colonna", "الموسيقى التصويرية."],
  ["\"Seguito\" (film) significa:", ["إعلان", "جزء ثانٍ", "بداية"], "جزء ثانٍ", "الجزء الثاني."],
  ["\"Cast\" significa:", ["طاقم الممثلين", "مخرج", "مؤثرات"], "طاقم الممثلين", "طاقم الممثلين."]
]),

L(64, "مفردات: الموسيقى والفنون", [
  ["Il genere", "نوع فني"],
  ["La melodia", "لحن"],
  ["Il testo", "كلمات الأغنية"],
  ["Il ritmo", "إيقاع"],
  ["L’orchestra", "أوركسترا"],
  ["Il direttore d’orchestra", "قائد أوركسترا"],
  ["La mostra", "معرض"],
  ["Il capolavoro", "تحفة فنية"]
], [
  ["هذه الأغنية جميلة.", "Questa canzone è bellissima."],
  ["كلمات الأغنية رائعة.", "Il testo è splendido."],
  ["المعرض مثير للاهتمام.", "La mostra è interessante."],
  ["هذه المنحوتة تحفة فنية.", "Questa scultura è un capolavoro."]
], [
  ["Il ___ della canzone è splendido.", ["testo", "genere", "ritmo"], "testo", "الكلمات."],
  ["Questa scultura è un ___.", ["capolavoro", "testo", "genere"], "capolavoro", "تحفة."],
  ["\"Genere\" (musicale) significa:", ["إيقاع", "نوع", "لحن"], "نوع", "النوع."],
  ["\"Mostra\" (arte) significa:", ["حفل", "معرض", "عرض مسرحي"], "معرض", "معرض."]
]),

L(65, "مفردات: الأدب والقراءة", [
  ["Il romanzo", "رواية"],
  ["La poesia", "شعر"],
  ["L’autore", "مؤلف"],
  ["La trama", "حبكة"],
  ["Il personaggio", "شخصية"],
  ["La narrativa", "أدب قصصي"],
  ["La saggistica", "كتب غير أدبية"],
  ["La biografia", "سيرة"]
], [
  ["أقرأ رواية.", "Sto leggendo un romanzo."],
  ["المؤلف مشهور.", "L’autore è famoso."],
  ["أحب الشعر.", "Amo la poesia."],
  ["هذه السيرة الذاتية مؤثرة.", "Questa autobiografia è commovente."]
], [
  ["Sto leggendo un ___.", ["autore", "romanzo", "saggio vuoto"], "romanzo", "رواية."],
  ["L’___ è famoso.", ["autore", "trama", "poesia"], "autore", "المؤلف."],
  ["\"Narrativa\" significa:", ["مقال", "شعر", "أدب قصصي"], "أدب قصصي", "الأدب القصصي."],
  ["\"Biografia\" significa:", ["رواية", "سيرة", "شعر"], "سيرة", "السيرة."]
]),

L(66, "مفردات: الرياضة", [
  ["L’atleta", "رياضي"],
  ["Il campionato", "بطولة"],
  ["Il torneo", "دورة"],
  ["L’arbitro", "حكم"],
  ["Lo spettatore", "متفرج"],
  ["Il punteggio", "نتيجة"],
  ["L’allenatore", "مدرب"],
  ["La medaglia", "ميدالية"]
], [
  ["الفريق فاز بالمباراة.", "La squadra ha vinto la partita."],
  ["البطولة تبدأ غداً.", "Il campionato inizia domani."],
  ["الحكم أعطى بطاقة حمراء.", "L’arbitro ha dato il cartellino rosso."],
  ["فاز بالميدالية الذهبية.", "Ha vinto la medaglia d’oro."]
], [
  ["Il ___ inizia domani.", ["campionato", "punteggio", "spettatore"], "campionato", "البطولة."],
  ["L’___ ha dato il cartellino rosso.", ["allenatore", "arbitro", "atleta"], "arbitro", "الحكم."],
  ["\"Spettatore\" significa:", ["متفرج", "مدرب", "لاعب"], "متفرج", "المتفرج."],
  ["\"Punteggio\" significa:", ["نتيجة", "ميدالية", "بطولة"], "نتيجة", "النتيجة."]
]),

L(67, "مفردات: الهوايات ووقت الفراغ", [
  ["L’hobby", "هواية"],
  ["Il passatempo", "تسلية"],
  ["Collezionare", "يجمع"],
  ["La fotografia", "تصوير"],
  ["Il giardinaggio", "بستنة"],
  ["La maglia", "حياكة"],
  ["Gli scacchi", "شطرنج"],
  ["L’escursionismo", "مشي في الطبيعة"]
], [
  ["هوايتي التصوير.", "Il mio hobby è la fotografia."],
  ["أحب جمع الطوابع.", "Adoro collezionare francobolli."],
  ["البستنة مريحة.", "Il giardinaggio è rilassante."],
  ["ألعب الشطرنج كل مساء.", "Gioco a scacchi ogni sera."]
], [
  ["Il mio ___ è la fotografia.", ["hobby", "dovere", "lavoro"], "hobby", "الهواية."],
  ["Adoro ___ francobolli.", ["collezione", "collezionato", "collezionare"], "collezionare", "مصدر بعد adoro."],
  ["\"Passatempo\" significa:", ["درس", "تسلية", "عمل"], "تسلية", "التسلية."],
  ["\"Escursionismo\" significa:", ["صيد", "سباحة", "مشي في الطبيعة"], "مشي في الطبيعة", "المشي في الطبيعة."]
]),

L(68, "مفردات: الطعام والطبخ", [
  ["La ricetta", "وصفة"],
  ["L’ingrediente", "مكوّن"],
  ["La cucina", "مطبخ / طعام"],
  ["Grigliare", "يشوي"],
  ["Arrostire", "يحمّص في الفرن"],
  ["Bollire", "يغلي"],
  ["Friggere", "يقلي"],
  ["Il condimento", "توابل / تتبيلة"]
], [
  ["الوصفة سهلة.", "La ricetta è facile."],
  ["ما هي المكونات؟", "Quali sono gli ingredienti?"],
  ["الطعام لذيذ.", "Il cibo è delizioso."],
  ["أحب المطبخ الإيطالي.", "Adoro la cucina italiana."]
], [
  ["La ___ è facile.", ["griglia", "ricetta", "cucina"], "ricetta", "الوصفة."],
  ["Il cibo è ___.", ["delizioso", "cucinare", "ingrediente"], "delizioso", "لذيذ."],
  ["\"Cucina\" (tipo di cibo) significa:", ["وصفة", "مكون", "مطبخ"], "مطبخ", "المطبخ."],
  ["\"Condimento\" significa:", ["تتبيلة", "وصفة", "مكون"], "تتبيلة", "التتبيلة."]
]),

L(69, "مفردات: المطاعم والأكل في الخارج", [
  ["La prenotazione", "حجز"],
  ["Il menù", "قائمة"],
  ["Il cameriere", "نادل"],
  ["Il conto", "فاتورة"],
  ["La mancia", "بقشيش"],
  ["L’antipasto", "مقبلات"],
  ["Il secondo", "الطبق الرئيسي"],
  ["Da asporto", "للأخذ"]
], [
  ["لدي حجز.", "Ho una prenotazione."],
  ["القائمة متنوعة.", "Il menù è vario."],
  ["أريد الفاتورة.", "Vorrei il conto."],
  ["سأطلب طبقاً رئيسياً.", "Ordinerò un secondo."]
], [
  ["Ho una ___ per due.", ["mancia", "prenotazione", "portata"], "prenotazione", "حجز."],
  ["Vorrei il ___, per favore.", ["conto", "menù", "secondo"], "conto", "الفاتورة."],
  ["\"Mancia\" significa:", ["حجز", "بقشيش", "فاتورة"], "بقشيش", "البقشيش."],
  ["\"Da asporto\" significa:", ["للأكل هنا", "للأخذ", "محجوز"], "للأخذ", "للأخذ."]
]),

L(70, "مفردات: الثقافة والتقاليد", [
  ["La cultura", "ثقافة"],
  ["L’usanza", "عرف"],
  ["La tradizione", "تقليد"],
  ["Il patrimonio", "تراث"],
  ["La credenza", "معتقد"],
  ["La festa", "مهرجان / عيد"],
  ["Il folclore", "فلكلور"],
  ["Il rito", "طقس"]
], [
  ["الثقافة العربية غنية.", "La cultura araba è ricca."],
  ["هذا تقليد قديم.", "È un’antica tradizione."],
  ["التراث مهم.", "Il patrimonio è importante."],
  ["نحتفل بهذا العيد كل عام.", "Celebriamo questa festa ogni anno."]
], [
  ["La ___ araba è ricca.", ["cultura", "usanza", "credenza"], "cultura", "الثقافة."],
  ["È un’antica ___.", ["festa", "patrimonio", "tradizione"], "tradizione", "تقليد."],
  ["\"Patrimonio\" significa:", ["ثقافة", "تراث", "تقليد"], "تراث", "التراث."],
  ["\"Rito\" significa:", ["عيد", "طقس", "عرف"], "طقس", "الطقس."]
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_IT_B1.push(

L(71, "مفردات: الأعياد والاحتفالات", [
  ["Festeggiare", "يحتفل"],
  ["L’anniversario", "ذكرى سنوية"],
  ["La cerimonia", "حفل"],
  ["La sfilata", "استعراض"],
  ["I fuochi d’artificio", "ألعاب نارية"],
  ["Le decorazioni", "زينة"],
  ["Il regalo", "هدية"],
  ["L’ospite", "ضيف"]
], [
  ["نحتفل بالعيد.", "Festeggiamo la festa."],
  ["الحفل رائع.", "La cerimonia è splendida."],
  ["هناك ألعاب نارية.", "Ci sono i fuochi d’artificio."],
  ["الهدايا جميلة.", "I regali sono belli."]
], [
  ["Noi ___ il Capodanno.", ["festeggiare", "festeggia", "festeggiamo"], "festeggiamo", "مع noi."],
  ["Ci sono i ___ d’artificio.", ["giochi", "luci", "fuochi"], "fuochi", "الألعاب النارية."],
  ["\"Anniversario\" significa:", ["ذكرى سنوية", "حفل", "استعراض"], "ذكرى سنوية", "الذكرى."],
  ["\"Ospite\" significa:", ["هدية", "زينة", "ضيف"], "ضيف", "الضيف."]
]),

L(72, "مفردات: العلاقات الأسرية", [
  ["Il parente", "قريب"],
  ["Il fratello o la sorella", "شقيق / شقيقة"],
  ["I suoceri", "أهل الزوج / الزوجة"],
  ["La generazione", "جيل"],
  ["L’educazione", "تربية"],
  ["La famiglia nucleare", "أسرة نووية"],
  ["La famiglia allargata", "أسرة ممتدة"],
  ["L’antenato", "سلف"]
], [
  ["عائلتي كبيرة.", "La mia famiglia è grande."],
  ["لدي ثلاثة أشقاء.", "Ho tre fratelli."],
  ["جدي من الجيل الأكبر.", "Mio nonno è di una generazione più grande."],
  ["تربيتي كانت صارمة.", "La mia educazione è stata severa."]
], [
  ["La mia ___ è stata severa.", ["generazione", "educazione", "parente"], "educazione", "التربية."],
  ["I miei ___ vivono vicino.", ["antenati", "suoceri", "generazioni"], "suoceri", "أهل الزوجة."],
  ["\"Antenato\" significa:", ["حفيد", "سلف", "عم"], "سلف", "السلف."],
  ["\"Famiglia allargata\" significa:", ["أسرة ممتدة", "عائلة صغيرة", "أسرة نووية"], "أسرة ممتدة", "الأسرة الممتدة."]
]),

L(73, "مفردات: الصداقة", [
  ["L’amicizia", "صداقة"],
  ["Leale", "مخلص"],
  ["Affidabile", "موثوق"],
  ["Solidale", "داعم"],
  ["Il compagno", "رفيق"],
  ["Il conoscente", "معرفة"],
  ["Il legame", "رابطة"],
  ["Restare in contatto", "يبقى على تواصل"]
], [
  ["الصداقة كنز.", "L’amicizia è un tesoro."],
  ["صديقي مخلص.", "Il mio amico è leale."],
  ["نحن على تواصل دائم.", "Restiamo sempre in contatto."],
  ["تشاجرنا ثم تصالحنا.", "Abbiamo litigato e poi ci siamo riconciliati."]
], [
  ["L’amicizia è un ___.", ["conoscente", "legame", "tesoro"], "tesoro", "كنز."],
  ["Il mio amico è ___.", ["conoscente", "leale", "legame"], "leale", "مخلص."],
  ["\"Conoscente\" significa:", ["رفيق", "صديق مقرب", "معرفة"], "معرفة", "المعرفة."],
  ["\"Litigare\" significa:", ["يتكلم", "يتصالح", "يتشاجر"], "يتشاجر", "يتشاجر."]
]),

L(74, "مفردات: الحب والزواج", [
  ["La relazione", "علاقة"],
  ["L’appuntamento", "موعد غرامي"],
  ["Il fidanzamento", "خطوبة"],
  ["Il matrimonio", "زواج"],
  ["Il divorzio", "طلاق"],
  ["La coppia", "زوجان"],
  ["Il coniuge", "زوج / زوجة"],
  ["Il partner", "شريك"]
], [
  ["علاقتنا قوية.", "La nostra relazione è solida."],
  ["خطوبتنا في الصيف.", "Il nostro fidanzamento è in estate."],
  ["الزفاف في يونيو.", "Il matrimonio è a giugno."],
  ["هما زوجان سعيدان.", "Sono una coppia felice."]
], [
  ["La nostra ___ è solida.", ["coniuge", "divorzio", "relazione"], "relazione", "علاقتنا."],
  ["Il ___ è a giugno.", ["matrimonio", "fidanzamento", "divorzio"], "matrimonio", "الزفاف."],
  ["\"Fidanzamento\" significa:", ["طلاق", "خطوبة", "زواج"], "خطوبة", "الخطوبة."],
  ["\"Coniuge\" significa:", ["خطيب", "زوج / زوجة", "شريك"], "زوج / زوجة", "الزوج."]
]),

L(75, "مفردات: المشاعر", [
  ["Emozionato", "متحمس"],
  ["Nervoso", "متوتر"],
  ["Ansioso", "قلق"],
  ["Deluso", "محبط"],
  ["Grato", "ممتن"],
  ["Geloso", "غيور"],
  ["Imbarazzato", "محرج"],
  ["Sollevato", "مرتاح"]
], [
  ["أنا متحمس للرحلة.", "Sono emozionato per il viaggio."],
  ["أشعر بالقلق.", "Mi sento ansioso."],
  ["أنا ممتن لمساعدتك.", "Ti sono grato per l’aiuto."],
  ["شعرت بالإحراج.", "Mi sono sentito imbarazzato."]
], [
  ["Sono ___ per il viaggio.", ["emozionato", "geloso", "sollevato"], "emozionato", "متحمس."],
  ["Ti sono ___ per l’aiuto.", ["grato", "nervoso", "geloso"], "grato", "ممتن."],
  ["\"Sollevato\" significa:", ["قلق", "محبط", "مرتاح"], "مرتاح", "مرتاح."],
  ["\"Imbarazzato\" significa:", ["هادئ", "فخور", "محرج"], "محرج", "محرج."]
]),

L(76, "مفردات: الشخصية والطبع", [
  ["Socievole", "اجتماعي"],
  ["Introverso", "انطوائي"],
  ["Ambizioso", "طموح"],
  ["Affidabile", "موثوق"],
  ["Onesto", "صادق"],
  ["Generoso", "كريم"],
  ["Paziente", "صبور"],
  ["Testardo", "عنيد"]
], [
  ["هو شخص اجتماعي.", "È una persona socievole."],
  ["هي طموحة جداً.", "Lei è molto ambiziosa."],
  ["صديقي موثوق.", "Il mio amico è affidabile."],
  ["هو متفائل دائماً.", "È sempre ottimista."]
], [
  ["Lui è ___ e ama stare con gli altri.", ["socievole", "testardo", "introverso"], "socievole", "اجتماعي."],
  ["Lei vuole fare carriera: è ___.", ["pigra", "ambiziosa", "timida"], "ambiziosa", "طموحة."],
  ["\"Testardo\" significa:", ["عنيد", "صبور", "كريم"], "عنيد", "عنيد."],
  ["Il contrario di \"pessimista\":", ["testardo", "ottimista", "onesto"], "ottimista", "متفائل."]
]),

L(77, "مفردات: المظهر والموضة", [
  ["Alla moda", "عصري"],
  ["Elegante", "أنيق"],
  ["Casual", "غير رسمي"],
  ["Formale", "رسمي"],
  ["Di tendenza", "رائج"],
  ["L’abbigliamento", "ملابس"],
  ["L’accessorio", "إكسسوار"],
  ["Curato", "مهندم"]
], [
  ["ملابسه أنيقة.", "I suoi vestiti sono eleganti."],
  ["الزي غير رسمي.", "L’abbigliamento è casual."],
  ["هو دائماً مهندم.", "È sempre curato."],
  ["الموضة تتغير.", "La moda cambia."]
], [
  ["I suoi vestiti sono ___.", ["elegante", "eleganza", "eleganti"], "eleganti", "جمع."],
  ["Per la cena formale serve un abito ___.", ["sportivo", "casual", "formale"], "formale", "رسمي."],
  ["\"Accessorio\" significa:", ["مقاس", "إكسسوار", "لون"], "إكسسوار", "الإكسسوار."],
  ["\"Di tendenza\" significa:", ["رائج", "رسمي", "قديم"], "رائج", "رائج."]
]),

L(78, "مفردات: المدينة مقابل الريف", [
  ["Urbano", "حضري"],
  ["Rurale", "ريفي"],
  ["La campagna", "ريف"],
  ["La periferia", "ضاحية"],
  ["Il centro", "وسط المدينة"],
  ["Il pendolarismo", "التنقل اليومي"],
  ["Tranquillo", "هادئ"],
  ["I servizi", "خدمات"]
], [
  ["الحياة في المدينة مزدحمة.", "La vita urbana è frenetica."],
  ["الريف هادئ.", "La campagna è tranquilla."],
  ["أتنقل يومياً للعمل.", "Faccio il pendolare ogni giorno."],
  ["المدينة فيها خدمات أكثر.", "La città ha più servizi."]
], [
  ["La vita ___ è frenetica.", ["rurale", "urbana", "tranquilla"], "urbana", "حضرية."],
  ["La ___ è tranquilla.", ["periferia solo", "metropoli", "campagna"], "campagna", "الريف."],
  ["\"Rurale\" significa:", ["ضاحية", "ريفي", "حضري"], "ريفي", "ريفي."],
  ["\"Fare il pendolare\" significa:", ["يسافر مرة", "يسكن قرب العمل", "يتنقل يومياً"], "يتنقل يومياً", "يتنقل."]
]),

L(79, "مفردات: الحي والمجتمع", [
  ["Il quartiere", "حي"],
  ["La comunità", "مجتمع محلي"],
  ["Il residente", "مقيم"],
  ["Locale", "محلي"],
  ["Il volontario", "متطوع"],
  ["L’associazione", "جمعية"],
  ["L’evento", "حدث"],
  ["Partecipare", "يشارك"]
], [
  ["الحي هادئ.", "Il quartiere è tranquillo."],
  ["أنا متطوع.", "Sono un volontario."],
  ["نشارك في الأنشطة.", "Partecipiamo agli eventi."],
  ["أتفاهم مع جيراني.", "Vado d’accordo con i vicini."]
], [
  ["Il ___ è tranquillo.", ["evento", "residente", "quartiere"], "quartiere", "الحي."],
  ["Noi ___ agli eventi del quartiere.", ["partecipare", "partecipiamo", "partecipa"], "partecipiamo", "نشارك."],
  ["\"Residente\" significa:", ["مالك", "زائر", "مقيم"], "مقيم", "المقيم."],
  ["\"Andare d’accordo\" significa:", ["يتشاجر", "يذهب", "يتفاهم"], "يتفاهم", "يتفاهم."]
]),

L(80, "مفردات: الجريمة والقانون", [
  ["Il crimine", "جريمة"],
  ["Il criminale", "مجرم"],
  ["Il furto", "سرقة"],
  ["La rapina", "سطو"],
  ["L’omicidio", "قتل"],
  ["La pena", "عقوبة"],
  ["Il tribunale", "محكمة"],
  ["L’avvocato", "محامٍ"]
], [
  ["الجريمة تزداد.", "Il crimine aumenta."],
  ["الشرطة تحقق.", "La polizia indaga."],
  ["أصدرت المحكمة الحكم.", "Il tribunale ha emesso la sentenza."],
  ["المحامي يدافع عن موكله.", "L’avvocato difende il suo cliente."]
], [
  ["Il ___ aumenta.", ["tribunale", "crimine", "avvocato"], "crimine", "الجريمة."],
  ["L’___ difende il cliente.", ["giudice", "criminale", "avvocato"], "avvocato", "المحامي."],
  ["\"Pena\" significa:", ["محكمة", "سرقة", "عقوبة"], "عقوبة", "العقوبة."],
  ["\"Rapina\" significa:", ["قتل", "سطو", "حكم"], "سطو", "السطو."]
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_IT_B1.push(

L(81, "مفردات: السياسة والحكومة", [
  ["Il governo", "حكومة"],
  ["Le elezioni", "انتخابات"],
  ["Il voto", "تصويت"],
  ["Il parlamento", "برلمان"],
  ["Il presidente", "رئيس"],
  ["Il ministro", "وزير"],
  ["La politica", "سياسة"],
  ["La democrazia", "ديمقراطية"]
], [
  ["أعلنت الحكومة سياسة جديدة.", "Il governo ha annunciato una nuova politica."],
  ["الانتخابات الشهر القادم.", "Le elezioni sono il mese prossimo."],
  ["الرئيس زار البلاد.", "Il presidente ha visitato il paese."],
  ["المواطنون يصوتون.", "I cittadini votano."]
], [
  ["Le ___ sono il mese prossimo.", ["elezioni", "leggi", "riforme"], "elezioni", "الانتخابات."],
  ["Il ___ ha annunciato una riforma.", ["voto", "governo", "cittadino"], "governo", "الحكومة."],
  ["\"Parlamento\" significa:", ["وزير", "برلمان", "حكومة"], "برلمان", "البرلمان."],
  ["\"Democrazia\" significa:", ["ديكتاتورية", "حكومة", "ديمقراطية"], "ديمقراطية", "الديمقراطية."]
]),

L(82, "مفردات: المجتمع والقضايا الاجتماعية", [
  ["La società", "مجتمع"],
  ["La disuguaglianza", "عدم مساواة"],
  ["La povertà", "فقر"],
  ["La discriminazione", "تمييز"],
  ["La diversità", "تنوع"],
  ["L’inclusione", "شمول"],
  ["La giustizia", "عدالة"],
  ["I diritti umani", "حقوق الإنسان"]
], [
  ["المساواة مهمة.", "L’uguaglianza è importante."],
  ["الفقر مشكلة.", "La povertà è un problema."],
  ["التمييز غير مقبول.", "La discriminazione è inaccettabile."],
  ["التنوع قوة.", "La diversità è una forza."]
], [
  ["La ___ è un problema grave.", ["diversità", "giustizia", "povertà"], "povertà", "الفقر."],
  ["La discriminazione è ___.", ["inclusiva", "utile", "inaccettabile"], "inaccettabile", "غير مقبول."],
  ["\"Disuguaglianza\" significa:", ["عدم مساواة", "عدالة", "تنوع"], "عدم مساواة", "عدم المساواة."],
  ["\"Diritti umani\" significa:", ["حقوق الإنسان", "عقوبات", "قوانين"], "حقوق الإنسان", "حقوق الإنسان."]
]),

L(83, "مفردات: التطوع والعمل الخيري", [
  ["Il volontariato", "تطوع"],
  ["La beneficenza", "عمل خيري"],
  ["La donazione", "تبرع"],
  ["La raccolta fondi", "جمع تبرعات"],
  ["Senza scopo di lucro", "غير ربحي"],
  ["Il servizio alla comunità", "خدمة مجتمعية"],
  ["Contribuire", "يساهم"],
  ["La sensibilizzazione", "توعية"]
], [
  ["أنا أتطوع.", "Faccio volontariato."],
  ["تبرعنا للجمعية الخيرية.", "Abbiamo fatto una donazione all’associazione."],
  ["ننظم حملة لجمع التبرعات.", "Organizziamo una raccolta fondi."],
  ["أساهم في خدمة المجتمع.", "Contribuisco alla comunità."]
], [
  ["Faccio ___ ogni sabato.", ["donazione", "lucro", "volontariato"], "volontariato", "تطوع."],
  ["Abbiamo fatto una ___.", ["raccolta", "sensibilizzazione", "donazione"], "donazione", "تبرع."],
  ["\"Beneficenza\" significa:", ["حملة", "عمل خيري", "تبرع"], "عمل خيري", "العمل الخيري."],
  ["\"Sensibilizzazione\" significa:", ["توعية", "تبرع", "مساعدة"], "توعية", "التوعية."]
]),

L(84, "مفردات: العلوم والبحث", [
  ["La ricerca", "بحث"],
  ["L’esperimento", "تجربة"],
  ["L’ipotesi", "فرضية"],
  ["La prova", "دليل"],
  ["La teoria", "نظرية"],
  ["La scoperta", "اكتشاف"],
  ["Il laboratorio", "مختبر"],
  ["I risultati", "نتائج"]
], [
  ["نجري بحثاً علمياً.", "Stiamo svolgendo una ricerca scientifica."],
  ["نجحت التجربة.", "L’esperimento è riuscito."],
  ["النظرية مثبتة.", "La teoria è dimostrata."],
  ["الاكتشاف مذهل.", "La scoperta è straordinaria."]
], [
  ["Stiamo svolgendo una ___.", ["scoperta", "ipotesi", "ricerca"], "ricerca", "بحث."],
  ["L’___ è riuscito.", ["ipotesi", "esperimento", "teoria"], "esperimento", "التجربة."],
  ["\"Ipotesi\" significa:", ["نظرية", "فرضية", "دليل"], "فرضية", "الفرضية."],
  ["\"Prova\" (scientifica) significa:", ["امتحان", "محاولة", "دليل"], "دليل", "الدليل."]
]),

L(85, "مفردات: الفضاء والاستكشاف", [
  ["Lo spazio", "فضاء"],
  ["L’universo", "كون"],
  ["Il pianeta", "كوكب"],
  ["La galassia", "مجرة"],
  ["L’astronauta", "رائد فضاء"],
  ["Il satellite", "قمر صناعي"],
  ["L’astronave", "مركبة فضائية"],
  ["L’orbita", "مدار"]
], [
  ["الفضاء واسع.", "Lo spazio è immenso."],
  ["رواد الفضاء يعملون.", "Gli astronauti lavorano."],
  ["القمر تابع للأرض.", "La Luna è il satellite della Terra."],
  ["الإطلاق نجح.", "Il lancio è riuscito."]
], [
  ["Lo ___ è immenso.", ["orbita", "spazio", "satellite"], "spazio", "الفضاء."],
  ["Il ___ è riuscito.", ["lancio", "pianeta", "astronauta"], "lancio", "الإطلاق."],
  ["\"Astronauta\" significa:", ["رائد فضاء", "مجرة", "كوكب"], "رائد فضاء", "رائد الفضاء."],
  ["\"Galassia\" significa:", ["مجرة", "كون", "مدار"], "مجرة", "المجرة."]
]),

L(86, "مفردات: التاريخ والماضي", [
  ["Antico", "قديم"],
  ["Medievale", "قروسطي"],
  ["Moderno", "حديث"],
  ["La rivoluzione", "ثورة"],
  ["L’impero", "إمبراطورية"],
  ["La civiltà", "حضارة"],
  ["Il secolo", "قرن"],
  ["L’archeologia", "علم الآثار"]
], [
  ["مصر القديمة كانت عظيمة.", "L’antico Egitto era grande."],
  ["غيّرت الثورة التاريخ.", "La rivoluzione ha cambiato la storia."],
  ["الإمبراطورية الرومانية كانت كبيرة.", "L’impero romano era vasto."],
  ["علم الآثار يكتشف الماضي.", "L’archeologia scopre il passato."]
], [
  ["L’___ Egitto era grande.", ["antico", "medievale", "moderno"], "antico", "القديمة."],
  ["L’___ romano era vasto.", ["secolo", "rivoluzione", "impero"], "impero", "الإمبراطورية."],
  ["\"Medievale\" significa:", ["قديم", "قروسطي", "حديث"], "قروسطي", "قروسطي."],
  ["\"Civiltà\" significa:", ["حضارة", "ثورة", "قرن"], "حضارة", "الحضارة."]
]),

L(87, "مفردات: اللغات والتواصل", [
  ["Fluente", "طليق"],
  ["Bilingue", "ثنائي اللغة"],
  ["Madrelingua", "ناطق أصلي"],
  ["L’accento", "لكنة"],
  ["Il dialetto", "لهجة"],
  ["Tradurre", "يترجم"],
  ["Interpretare", "يترجم شفهياً"],
  ["La lingua straniera", "لغة أجنبية"]
], [
  ["أنا طليق في الإنجليزية.", "Parlo inglese in modo fluente."],
  ["هو ثنائي اللغة.", "È bilingue."],
  ["الترجمة صعبة.", "Tradurre è difficile."],
  ["أحتاج إلى مترجم شفهي.", "Ho bisogno di un interprete."]
], [
  ["Parlo inglese in modo ___.", ["fluente", "bilingue", "dialetto"], "fluente", "طليق."],
  ["Lui è ___: parla due lingue dall’infanzia.", ["fluente", "straniero", "bilingue"], "bilingue", "ثنائي اللغة."],
  ["\"Accento\" significa:", ["لكنة", "لهجة", "لغة"], "لكنة", "اللكنة."],
  ["\"Madrelingua\" significa:", ["لهجة", "لغة أجنبية", "لغة أم أو ناطق أصلي"], "لغة أم أو ناطق أصلي", "اللغة الأم."]
]),

L(88, "مفردات: إدارة الوقت", [
  ["La scadenza", "موعد نهائي"],
  ["La priorità", "أولوية"],
  ["Fare più cose insieme", "تعدد المهام"],
  ["Procrastinare", "يؤجل"],
  ["L’orario", "جدول"],
  ["L’agenda", "أجندة"],
  ["Efficiente", "فعال"],
  ["Concentrarsi", "يركز"]
], [
  ["يجب أن ترتب أولوياتك.", "Devi stabilire le priorità."],
  ["لا تؤجل.", "Non procrastinare."],
  ["جدولي مزدحم.", "Il mio orario è pieno."],
  ["أحتاج إلى التركيز.", "Ho bisogno di concentrarmi."]
], [
  ["Devi stabilire le ___.", ["agende", "scadenze vuote", "priorità"], "priorità", "الأولويات."],
  ["Non ___ il lavoro!", ["concentrare", "organizzare", "procrastinare"], "procrastinare", "لا تؤجل."],
  ["\"Efficiente\" significa:", ["مشغول", "متأخر", "فعال"], "فعال", "فعال."],
  ["\"Concentrarsi\" significa:", ["يرتاح", "يركز", "يؤجل"], "يركز", "يركز."]
]),

L(89, "مفردات: القرارات والاختيارات", [
  ["Decidere", "يقرر"],
  ["La scelta", "خيار"],
  ["L’opzione", "خيار متاح"],
  ["L’alternativa", "بديل"],
  ["Valutare", "يقيّم"],
  ["Soppesare", "يوازن"],
  ["La conseguenza", "نتيجة"],
  ["Il dilemma", "معضلة"]
], [
  ["اتخذت قراري.", "Ho preso la mia decisione."],
  ["لدي خياران.", "Ho due opzioni."],
  ["أفكر في البدائل.", "Sto valutando le alternative."],
  ["أحتاج وقتاً لأقرر.", "Ho bisogno di tempo per decidere."]
], [
  ["Ho preso la mia ___.", ["alternativa", "conseguenza", "decisione"], "decisione", "قراري."],
  ["Ho due ___.", ["decisioni", "opzioni", "dilemmi"], "opzioni", "خياران."],
  ["\"Dilemma\" significa:", ["قرار", "خيار", "معضلة"], "معضلة", "المعضلة."],
  ["\"Conseguenza\" significa:", ["خيار", "بديل", "نتيجة"], "نتيجة", "النتيجة."]
]),

L(90, "مفردات: النجاح والفشل", [
  ["Avere successo", "ينجح"],
  ["Raggiungere", "يحقق"],
  ["Realizzare", "ينجز"],
  ["L’obiettivo", "هدف"],
  ["L’ambizione", "طموح"],
  ["Il fallimento", "فشل"],
  ["Superare", "يتغلب على"],
  ["La perseveranza", "مثابرة"]
], [
  ["نجحت في الامتحان.", "Ho superato l’esame."],
  ["حققت هدفي.", "Ho raggiunto il mio obiettivo."],
  ["تغلبنا على الصعوبات.", "Abbiamo superato le difficoltà."],
  ["المثابرة مهمة.", "La perseveranza è importante."]
], [
  ["Ho ___ il mio obiettivo.", ["fallito", "superato", "raggiunto"], "raggiunto", "حققت."],
  ["La ___ è importante.", ["perseveranza", "rinuncia", "sconfitta"], "perseveranza", "المثابرة."],
  ["\"Fallimento\" significa:", ["هدف", "نجاح", "فشل"], "فشل", "الفشل."],
  ["\"Superare\" (una difficoltà) significa:", ["يتجاهل", "يسبب", "يتغلب على"], "يتغلب على", "يتغلب."]
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_IT_B1.push(

L(91, "إبداء الرأي والاتفاق والاختلاف", [
  ["Secondo me", "في رأيي"],
  ["Credo che", "أعتقد أن"],
  ["Personalmente", "شخصياً"],
  ["Dal mio punto di vista", "من وجهة نظري"],
  ["Sono d’accordo", "أوافق"],
  ["Non sono d’accordo", "لا أوافق"],
  ["Capisco il tuo punto di vista", "أفهم وجهة نظرك"],
  ["Esatto", "بالضبط"]
], [
  ["في رأيي هذا أفضل.", "Secondo me, è meglio."],
  ["أعتقد أنك على حق.", "Credo che tu abbia ragione."],
  ["شخصياً لا أوافق.", "Personalmente non sono d’accordo."],
  ["أفهم وجهة نظرك لكنني أرى غير ذلك.", "Capisco il tuo punto di vista, ma la penso diversamente."]
], [
  ["___ me, è meglio.", ["Di", "Secondo", "Per"], "Secondo", "secondo me."],
  ["Credo che tu ___ ragione.", ["avrai", "abbia", "hai"], "abbia", "credo che + congiuntivo."],
  ["\"Dal mio punto di vista\" significa:", ["ضدي", "من وجهة نظري", "من أجلي"], "من وجهة نظري", "من وجهة نظري."],
  ["Per dire \"بالضبط\":", ["Peccato", "Non credo", "Esatto"], "Esatto", "بالضبط."]
]),

L(92, "الاقتراحات والتوصيات", [
  ["Suggerire", "يقترح"],
  ["Consigliare", "ينصح / يوصي"],
  ["Che ne dici di", "ما رأيك في"],
  ["Perché non", "لمَ لا"],
  ["Andiamo", "هيا نذهب"],
  ["Potremmo", "يمكننا"],
  ["Ti va di", "هل ترغب في"],
  ["Propongo di", "أقترح أن"]
], [
  ["أقترح أن نذهب.", "Suggerisco di andare."],
  ["أوصي بهذا المطعم.", "Consiglio questo ristorante."],
  ["ما رأيك في فيلم؟", "Che ne dici di un film?"],
  ["لمَ لا نجرب؟", "Perché non proviamo?"]
], [
  ["Che ne dici ___ un film?", ["a", "per", "di"], "di", "che ne dici di."],
  ["Ti ___ di uscire stasera?", ["vai", "andrà", "va"], "va", "ti va di."],
  ["\"Potremmo\" è usato per:", ["rifiutare", "ordinare", "proporre"], "proporre", "للاقتراح."],
  ["\"Consigliare\" significa:", ["ينصح", "يرفض", "يحاول"], "ينصح", "ينصح."]
]),

L(93, "تقديم النصيحة", [
  ["Dovresti", "ينبغي لك"],
  ["Faresti meglio a", "من الأفضل لك أن"],
  ["Perché non", "لمَ لا"],
  ["Se fossi in te", "لو كنت مكانك"],
  ["Ti consiglio di", "أنصحك بأن"],
  ["Ti conviene", "من الأنسب لك"],
  ["È una buona idea", "فكرة جيدة"],
  ["Prova a", "حاول أن"]
], [
  ["ينبغي أن ترتاح.", "Dovresti riposarti."],
  ["من الأفضل أن ترى الطبيب.", "Faresti meglio a vedere un medico."],
  ["لو كنت مكانك لاعتذرت.", "Se fossi in te, mi scuserei."],
  ["أنصحك بأن تدرس أكثر.", "Ti consiglio di studiare di più."]
], [
  ["Tu ___ riposarti.", ["devi essere", "dovevi", "dovresti"], "dovresti", "نصيحة: dovresti."],
  ["Se ___ in te, partirei.", ["sarò", "sono", "fossi"], "fossi", "se fossi in te."],
  ["Dopo \"ti consiglio\" si usa:", ["che + indicativo", "il futuro", "di + infinito"], "di + infinito", "di + مصدر."],
  ["\"Faresti meglio a\" significa:", ["من الأفضل لك أن", "لا تفعل", "يجب أن"], "من الأفضل لك أن", "من الأفضل."]
]),

L(94, "الشكاوى والاعتذار", [
  ["Lamentarsi", "يشتكي"],
  ["Scusarsi", "يعتذر"],
  ["Presentare un reclamo", "يقدم شكوى"],
  ["Mi dispiace", "أنا آسف"],
  ["Chiedo scusa", "أعتذر"],
  ["Non succederà più", "لن يتكرر"],
  ["Il rimborso", "استرداد"],
  ["La colpa", "خطأ / ذنب"]
], [
  ["أريد أن أقدم شكوى.", "Vorrei presentare un reclamo."],
  ["أعتذر عن التأخير.", "Chiedo scusa per il ritardo."],
  ["هذا خطئي.", "È colpa mia."],
  ["سأحل المشكلة.", "Risolverò il problema."]
], [
  ["Vorrei presentare un ___.", ["rimborso", "reclamo", "errore"], "reclamo", "شكوى."],
  ["Chiedo ___ per il ritardo.", ["scusa", "reclamo", "colpa"], "scusa", "أعتذر."],
  ["\"Colpa\" significa:", ["اعتذار", "خطأ / ذنب", "شكوى"], "خطأ / ذنب", "الخطأ."],
  ["\"Non succederà più\" significa:", ["ربما يتكرر", "حدث مجدداً", "لن يتكرر"], "لن يتكرر", "لن يتكرر."]
]),

L(95, "وصف الأشخاص والأشياء", [
  ["Alto", "طويل"],
  ["Magro", "نحيف"],
  ["Riccio", "مجعد"],
  ["La barba", "لحية"],
  ["Simpatico", "ودود"],
  ["Generoso", "كريم"],
  ["Spazioso", "واسع"],
  ["Comodo", "مريح"]
], [
  ["هو طويل ونحيف.", "È alto e magro."],
  ["شعره مجعد.", "Ha i capelli ricci."],
  ["هي ودودة.", "È simpatica."],
  ["المنزل واسع ومريح.", "La casa è spaziosa e comoda."]
], [
  ["Ha i capelli ___.", ["ricci", "riccio", "riccia"], "ricci", "جمع مذكر."],
  ["Lei è ___ con tutti.", ["simpatica", "comoda", "spaziosa"], "simpatica", "ودودة."],
  ["\"Spazioso\" significa:", ["قديم", "ضيق", "واسع"], "واسع", "واسع."],
  ["\"Comodo\" significa:", ["مريح", "كبير", "ضيق"], "مريح", "مريح."]
]),

L(96, "سرد القصص والطرائف", [
  ["C’era una volta", "كان يا ما كان"],
  ["Un giorno", "في يوم من الأيام"],
  ["All’improvviso", "فجأة"],
  ["Alla fine", "في النهاية"],
  ["Poi", "ثم"],
  ["Dopo di che", "بعد ذلك"],
  ["Per fortuna", "لحسن الحظ"],
  ["Purtroppo", "لسوء الحظ"]
], [
  ["كان يا ما كان ملك حكيم.", "C’era una volta un re saggio."],
  ["في يوم من الأيام وصلت رسالة.", "Un giorno è arrivata una lettera."],
  ["فجأة انطفأ النور.", "All’improvviso si è spenta la luce."],
  ["في النهاية عاد الجميع إلى البيت.", "Alla fine tutti sono tornati a casa."]
], [
  ["___ una volta un re.", ["C’era", "Ci fu", "Era"], "C’era", "c’era una volta."],
  ["___ è suonato il telefono.", ["Per fortuna", "All’improvviso", "Alla fine"], "All’improvviso", "فجأة."],
  ["\"Alla fine\" significa:", ["في البداية", "في النهاية", "فجأة"], "في النهاية", "في النهاية."],
  ["\"Per fortuna\" significa:", ["فجأة", "لسوء الحظ", "لحسن الحظ"], "لحسن الحظ", "لحسن الحظ."]
]),

L(97, "الأمنيات والندم", [
  ["Magari", "يا ليت"],
  ["Se solo", "لو فقط"],
  ["Rimpiangere", "يندم"],
  ["Avrei dovuto", "كان ينبغي"],
  ["Avrei potuto", "كان بإمكاني"],
  ["Vorrei aver", "أود لو أنني"],
  ["Mi dispiace di", "يؤسفني أنني"],
  ["Peccato che", "يا للأسف أن"]
], [
  ["يا ليتني أستطيع.", "Magari potessi."],
  ["ليتني درست.", "Vorrei aver studiato."],
  ["أندم على ذلك.", "Lo rimpiango."],
  ["كان ينبغي أن أذهب.", "Avrei dovuto andare."]
], [
  ["Vorrei ___ studiato di più.", ["aver", "essere", "avere"], "aver", "aver + participio."],
  ["Se solo ___ più tempo!", ["avessi", "avrò", "ho"], "avessi", "congiuntivo imperfetto."],
  ["\"Avrei dovuto\" significa:", ["كان ينبغي لي", "سأضطر", "يجب أن"], "كان ينبغي لي", "كان ينبغي."],
  ["\"Peccato che\" è seguito da:", ["congiuntivo", "futuro", "imperativo"], "congiuntivo", "congiuntivo."]
]),

L(98, "التنبؤات", [
  ["Prevedere", "يتنبأ"],
  ["Le previsioni", "توقعات"],
  ["Probabilmente", "على الأرجح"],
  ["Sicuramente", "بالتأكيد"],
  ["Forse", "ربما"],
  ["È probabile che", "من المحتمل أن"],
  ["È improbabile che", "من غير المحتمل أن"],
  ["Aspettarsi", "يتوقع"]
], [
  ["أتوقع أن تمطر.", "Mi aspetto che piova."],
  ["من المحتمل أن يفوز.", "È probabile che vinca."],
  ["ربما يحدث ذلك.", "Forse succederà."],
  ["بالتأكيد سأذهب.", "Andrò sicuramente."]
], [
  ["È probabile che lui ___.", ["vince", "vincerà", "vinca"], "vinca", "congiuntivo."],
  ["___ domani pioverà.", ["Affinché", "Sebbene", "Probabilmente"], "Probabilmente", "على الأرجح."],
  ["\"Previsioni\" significa:", ["ذكريات", "توقعات", "قرارات"], "توقعات", "التوقعات."],
  ["\"Aspettarsi\" significa:", ["يعد", "ينتظر فقط", "يتوقع"], "يتوقع", "يتوقع."]
]),

L(99, "المقارنة والتباين", [
  ["Rispetto a", "مقارنة بـ"],
  ["Al contrario", "على العكس"],
  ["Mentre", "بينما"],
  ["D’altra parte", "من ناحية أخرى"],
  ["Allo stesso modo", "بالمثل"],
  ["Entrambi", "كلاهما"],
  ["Nessuno dei due", "لا هذا ولا ذاك"],
  ["Uguale a", "مماثل لـ"]
], [
  ["مقارنة بالأمس الجو أفضل.", "Rispetto a ieri, il tempo è migliore."],
  ["هو يحب الشاي بينما تفضل هي القهوة.", "Lui ama il tè, mentre lei preferisce il caffè."],
  ["من ناحية أخرى الحياة هنا أغلى.", "D’altra parte, la vita qui è più cara."],
  ["كلاهما ناجحان.", "Entrambi hanno successo."]
], [
  ["___ a ieri, oggi fa meglio.", ["Contrario", "Mentre", "Rispetto"], "Rispetto", "rispetto a."],
  ["Lui ama il tè, ___ lei il caffè.", ["mentre", "rispetto", "entrambi"], "mentre", "mentre = بينما."],
  ["\"D’altra parte\" significa:", ["على العكس", "بالمثل", "من ناحية أخرى"], "من ناحية أخرى", "من ناحية أخرى."],
  ["\"Entrambi\" significa:", ["لا أحد", "بعضهم", "كلاهما"], "كلاهما", "كلاهما."]
]),

L(100, "مراجعة نهائية شاملة B1", [
  ["L’esperienza", "خبرة"],
  ["Migliorare", "يحسّن"],
  ["Raggiungere", "يحقق"],
  ["L’opportunità", "فرصة"],
  ["La sfida", "تحدٍ"],
  ["Sicuro di sé", "واثق"],
  ["Il successo", "نجاح"],
  ["La perseveranza", "مثابرة"]
], [
  ["تعلمت من تجربتي.", "Ho imparato dalla mia esperienza."],
  ["أريد تحسين لغتي.", "Voglio migliorare la mia lingua."],
  ["هذه فرصة رائعة.", "È una grande opportunità."],
  ["التحديات تجعلنا أقوى.", "Le sfide ci rendono più forti."]
], [
  ["Voglio ___ il mio italiano.", ["migliorando", "migliorare", "miglioramento"], "migliorare", "فعل."],
  ["È una grande ___.", ["sfida", "opportunità", "perseveranza"], "opportunità", "فرصة."],
  ["\"Perseveranza\" significa:", ["مثابرة", "تحدٍ", "نجاح"], "مثابرة", "المثابرة."],
  ["\"Sicuro di sé\" significa:", ["واثق", "حزين", "خائف"], "واثق", "واثق."]
])

);

/* ===== فحص السلامة ===== */
(function validateItB1() {
  const lessons = window.LESSONS_IT_B1;
  const errors = [];
  if (lessons.length !== 100) errors.push('عدد الدروس غير صحيح: ' + lessons.length);
  lessons.forEach((lesson, index) => {
    const expectedId = 'it-b1-' + String(index + 1).padStart(3, '0');
    if (lesson.id !== expectedId) errors.push('معرّف غير صحيح: ' + lesson.id);
    if (!lesson.t || !Array.isArray(lesson.w) || !Array.isArray(lesson.s) || !Array.isArray(lesson.c)) {
      errors.push('بنية غير صحيحة في الدرس: ' + lesson.id);
    }
    lesson.w.forEach(i => { if (!Array.isArray(i) || i.length !== 2) errors.push('مفردة غير مكتملة في: ' + lesson.id); });
    lesson.s.forEach(i => { if (!Array.isArray(i) || i.length !== 2) errors.push('جملة غير مكتملة في: ' + lesson.id); });
    lesson.c.forEach(i => {
      if (!Array.isArray(i) || i.length !== 4 || !Array.isArray(i[1]) || !i[1].includes(i[2])) {
        errors.push('سؤال أو إجابة غير صحيحة في: ' + lesson.id);
      }
    });
  });
  if (errors.length) console.error('IT B1 validation errors:', errors);
  else console.log('IT B1 loaded successfully: 100 lessons.');
})();

})();
