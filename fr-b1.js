(function () {
'use strict';

window.LESSONS_FR_B1 = [];

const L = (n, t, w, s, c) => ({
  id: 'fr-b1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_FR_B1.push(

L(1, "المضارع للمدة: depuis وil y a وêtre en train de", [
  ["Depuis deux heures", "منذ ساعتين"],
  ["Il y a", "منذ (قبل)"],
  ["Ça fait... que", "مضى على..."],
  ["Être en train de", "يفعل الآن"],
  ["Récemment", "مؤخراً"],
  ["Depuis quand", "منذ متى"],
  ["Toute la journée", "طوال اليوم"],
  ["En ce moment", "في هذه اللحظة"]
], [
  ["أعمل هنا منذ ساعتين.", "Je travaille ici depuis deux heures."],
  ["منذ متى تنتظر؟", "Depuis quand tu attends ?"],
  ["أنا أدرس الآن.", "Je suis en train d’étudier."],
  ["سافرت إلى باريس قبل عامين.", "Je suis allé à Paris il y a deux ans."]
], [
  ["Je travaille ici ___ deux heures.", ["pendant", "il y a", "depuis"], "depuis", "depuis + مضارع للاستمرار."],
  ["Je suis allé à Paris ___ deux ans.", ["depuis", "dans", "il y a"], "il y a", "il y a + ماضٍ منتهٍ."],
  ["« Être en train de » exprime:", ["un futur", "une action en cours", "un souvenir"], "une action en cours", "حدث جارٍ."],
  ["« Depuis quand » demande:", ["le point de départ", "le lieu", "la raison"], "le point de départ", "نقطة البداية."]
]),

L(2, "الماضي المركب مقابل الناقص", [
  ["Hier", "أمس"],
  ["Chaque jour", "كل يوم"],
  ["Pendant que", "بينما"],
  ["Soudain", "فجأة"],
  ["D’habitude", "عادةً"],
  ["Autrefois", "قديماً"],
  ["Quand j’étais petit", "عندما كنت صغيراً"],
  ["Ce soir-là", "في تلك الليلة"]
], [
  ["عندما كنت طفلاً كنت ألعب في الشارع.", "Quand j’étais petit, je jouais dans la rue."],
  ["أمس قابلت صديقاً قديماً.", "Hier, j’ai rencontré un vieil ami."],
  ["كان يقرأ عندما انقطع التيار.", "Il lisait quand le courant a été coupé."],
  ["كل صيف كنا نذهب إلى البحر.", "Chaque été, nous allions à la mer."]
], [
  ["Petit, je ___ souvent chez mes grands-parents.", ["suis allé", "allais", "irai"], "allais", "عادة ماضية: imparfait."],
  ["Hier, j’___ un très beau film.", ["ai vu", "verrai", "voyais"], "ai vu", "حدث منتهٍ: passé composé."],
  ["L’imparfait sert à:", ["parler du futur", "décrire et exprimer l’habitude", "dater un événement précis"], "décrire et exprimer l’habitude", "الوصف والعادة."],
  ["« Soudain » introduit souvent:", ["le passé composé", "le futur", "l’imparfait"], "le passé composé", "حدث مفاجئ."]
]),

L(3, "الماضي البعيد (Le plus-que-parfait)", [
  ["J’avais déjà mangé", "كنت قد أكلت"],
  ["J’étais déjà sorti", "كنت قد خرجت"],
  ["Je n’avais jamais vu", "لم أكن قد رأيت قط"],
  ["Avant de", "قبل أن"],
  ["Après que", "بعد أن"],
  ["Déjà", "بالفعل"],
  ["À peine", "ما إن"],
  ["Jusque-là", "حتى ذلك الحين"]
], [
  ["عندما وصلت كان قد غادر.", "Quand je suis arrivé, il était déjà parti."],
  ["لم أكن قد رأيته من قبل.", "Je ne l’avais jamais vu avant."],
  ["كانوا قد أنهوا الغداء قبل الواحدة.", "Ils avaient fini le déjeuner avant une heure."],
  ["كنا قد أكلنا عندما وصلوا.", "Nous avions déjà mangé quand ils sont arrivés."]
], [
  ["Quand je suis arrivé, elle ___ déjà partie.", ["était", "sera", "a été"], "était", "imparfait de être."],
  ["Je n’___ jamais vu ce film.", ["ai", "avais", "aurai"], "avais", "avais + participe."],
  ["Le plus-que-parfait exprime:", ["le futur", "une action antérieure à une autre au passé", "une habitude présente"], "une action antérieure à une autre au passé", "الأسبق في الماضي."],
  ["Il se forme avec:", ["imparfait de avoir/être + participe passé", "futur + participe passé", "présent + participe passé"], "imparfait de avoir/être + participe passé", "المساعد في imparfait."]
]),

L(4, "الماضي البعيد مقابل الماضي المركب", [
  ["D’abord", "أولاً"],
  ["Ensuite", "ثم"],
  ["Puis", "ثم"],
  ["Quand", "عندما"],
  ["Comme", "بما أن"],
  ["Parce que", "لأن"],
  ["Dès que", "ما إن"],
  ["Entre-temps", "في هذه الأثناء"]
], [
  ["كنت متعباً لأنني لم أنم جيداً.", "J’étais fatigué parce que je n’avais pas bien dormi."],
  ["أولاً أنهيت العمل ثم خرجت.", "D’abord j’ai fini le travail, puis je suis sorti."],
  ["عندما اتصلت كنت قد وصلت للتو.", "Quand tu as appelé, j’étais à peine arrivé."],
  ["كان الفيلم قد بدأ عندما دخلنا.", "Le film avait déjà commencé quand nous sommes entrés."]
], [
  ["J’étais fatigué parce que j’___ peu dormi.", ["aurai", "avais", "ai"], "avais", "سبب سابق."],
  ["D’abord j’ai mangé, ensuite je ___ rentré.", ["étais", "serai", "suis"], "suis", "تسلسل: passé composé."],
  ["Le plus-que-parfait exprime l’action:", ["la plus récente", "la plus ancienne", "future"], "la plus ancienne", "الأبعد زمنياً."],
  ["Quand nous sommes entrés, le film ___ commencé.", ["a déjà", "aura déjà", "avait déjà"], "avait déjà", "الأسبق."]
]),

L(5, "المستقبل التام (Le futur antérieur)", [
  ["J’aurai fini", "سأكون قد أنهيت"],
  ["Je serai arrivé", "سأكون قد وصلت"],
  ["D’ici demain", "قبل غد"],
  ["Dès que", "ما إن"],
  ["Quand", "عندما"],
  ["Une fois que", "بمجرد أن"],
  ["Avant cinq heures", "قبل الخامسة"],
  ["Dans un an", "بعد عام"]
], [
  ["قبل الخامسة سأكون قد أنهيت.", "J’aurai fini avant cinq heures."],
  ["عندما تصل سأكون قد خرجت.", "Quand tu arriveras, je serai déjà sorti."],
  ["سأتصل بك ما إن أصل.", "Je t’appellerai dès que je serai arrivé."],
  ["بعد عام سأكون قد تخرجت.", "Dans un an, j’aurai obtenu mon diplôme."]
], [
  ["D’ici ce soir, j’___ fini le travail.", ["aurai", "ai", "avais"], "aurai", "futur antérieur."],
  ["Dès que je ___ arrivé, je t’appelle.", ["serai", "suis", "étais"], "serai", "مع être."],
  ["Le futur antérieur indique:", ["une action terminée avant un moment futur", "une action passée", "une habitude"], "une action terminée avant un moment futur", "حدث ينتهي قبل مستقبل."],
  ["Il se forme avec:", ["présent + participe", "futur de avoir/être + participe passé", "conditionnel + participe"], "futur de avoir/être + participe passé", "المساعد في المستقبل."]
]),

L(6, "المستقبل القريب مقابل البسيط", [
  ["Je vais partir", "سأغادر (قريباً)"],
  ["Je partirai", "سأغادر"],
  ["Bientôt", "قريباً"],
  ["Demain", "غداً"],
  ["L’an prochain", "العام القادم"],
  ["Tout à l’heure", "بعد قليل"],
  ["Dans dix minutes", "بعد عشر دقائق"],
  ["Un jour", "يوماً ما"]
], [
  ["سأغادر بعد قليل.", "Je vais partir tout à l’heure."],
  ["سأعيش في باريس يوماً ما.", "J’habiterai à Paris un jour."],
  ["انظر إلى الغيوم، ستمطر.", "Regarde les nuages, il va pleuvoir."],
  ["سنسافر العام القادم.", "Nous voyagerons l’année prochaine."]
], [
  ["Regarde ce ciel : il ___ pleuvoir.", ["va", "allait", "ira"], "va", "futur proche لحدث وشيك."],
  ["Un jour, je ___ au Japon.", ["vivrai", "vivais", "vais vivre"], "vivrai", "مستقبل بعيد."],
  ["Le futur proche se forme avec:", ["avoir + participe", "aller + infinitif", "être + gérondif"], "aller + infinitif", "aller + مصدر."],
  ["Le futur simple convient pour:", ["un projet lointain", "un souvenir", "un événement imminent"], "un projet lointain", "مشروع بعيد."]
]),

L(7, "الشرطي البسيط (Le conditionnel présent)", [
  ["Je voudrais", "أود"],
  ["Je pourrais", "يمكنني"],
  ["Je devrais", "ينبغي لي"],
  ["J’aimerais", "أحب"],
  ["Ce serait", "سيكون"],
  ["J’aurais", "سيكون لدي"],
  ["Tu ferais", "ستفعل"],
  ["J’irais", "سأذهب"]
], [
  ["أود قهوة من فضلك.", "Je voudrais un café, s’il vous plaît."],
  ["هل يمكنك مساعدتي؟", "Pourriez-vous m’aider ?"],
  ["ينبغي أن أدرس أكثر.", "Je devrais étudier davantage."],
  ["أحب أن أسافر إلى اليابان.", "J’aimerais voyager au Japon."]
], [
  ["Je ___ un café, s’il vous plaît.", ["voulais", "voudrais", "veux"], "voudrais", "طلب مهذب."],
  ["J’___ visiter Rome.", ["aimai", "aimerais", "aime"], "aimerais", "conditionnel."],
  ["Le conditionnel présent sert à:", ["la politesse et au souhait", "une action terminée", "une habitude passée"], "la politesse et au souhait", "المجاملة والرغبة."],
  ["Conditionnel de « pouvoir » (vous):", ["pouvez", "pourriez", "pouviez"], "pourriez", "pourriez."]
]),

L(8, "الشرطي التام (Le conditionnel passé)", [
  ["J’aurais voulu", "كنت أود"],
  ["Je serais allé", "كنت سأذهب"],
  ["J’aurais dû", "كان ينبغي لي"],
  ["J’aurais pu", "كان بإمكاني"],
  ["Ç’aurait été", "كان سيكون"],
  ["Malheureusement", "للأسف"],
  ["Le regret", "الندم"],
  ["Au lieu de", "بدلاً من"]
], [
  ["كنت سأذهب لكنني كنت مشغولاً.", "Je serais allé, mais j’étais occupé."],
  ["كان ينبغي أن أدرس أكثر.", "J’aurais dû étudier davantage."],
  ["كان بإمكانك أن تتصل بي.", "Tu aurais pu m’appeler."],
  ["قال إنه سينتهي قبل الظهر.", "Il a dit qu’il aurait fini avant midi."]
], [
  ["J’___ dû étudier davantage.", ["aurais", "avais", "ai"], "aurais", "conditionnel passé."],
  ["Je serais ___ volontiers.", ["allé", "vais", "aller"], "allé", "être + participe."],
  ["Le conditionnel passé exprime:", ["un regret ou une action non réalisée", "un ordre", "une habitude"], "un regret ou une action non réalisée", "الندم."],
  ["« Il a dit qu’il viendrait » exprime le futur:", ["dans le passé", "lointain", "présent"], "dans le passé", "مستقبل في الماضي."]
]),

L(9, "الجملة الشرطية: النوع الثالث", [
  ["Si j’avais su", "لو كنت أعلم"],
  ["J’aurais aidé", "كنت سأساعد"],
  ["Si j’avais été", "لو كنت"],
  ["Si j’avais étudié", "لو درست"],
  ["Le regret", "الندم"],
  ["Irréel", "غير واقعي"],
  ["Le passé", "الماضي"],
  ["La conséquence", "النتيجة"]
], [
  ["لو درست أكثر لنجحت.", "Si j’avais plus étudié, j’aurais réussi."],
  ["لو عرفت لساعدتك.", "Si je l’avais su, je t’aurais aidé."],
  ["لو لم نتأخر لما فاتنا القطار.", "Si nous n’étions pas arrivés en retard, nous n’aurions pas raté le train."],
  ["لو كان لدي وقت لذهبت.", "Si j’avais eu le temps, je serais allé."]
], [
  ["Si j’___ étudié, j’aurais réussi.", ["avais", "aurais", "ai"], "avais", "si + plus-que-parfait."],
  ["Si je l’avais su, je t’___ aidé.", ["aurais", "avais", "ai"], "aurais", "conditionnel passé."],
  ["Le troisième type parle de:", ["un futur probable", "un fait réel", "une hypothèse impossible dans le passé"], "une hypothèse impossible dans le passé", "ماضٍ غير واقعي."],
  ["Structure:", ["si + présent + futur", "si + plus-que-parfait + conditionnel passé", "si + imparfait + conditionnel présent"], "si + plus-que-parfait + conditionnel passé", "التركيب الصحيح."]
]),

L(10, "الجملة الشرطية المختلطة", [
  ["Si j’avais étudié", "لو كنت قد درست"],
  ["Je serais", "سأكون"],
  ["Maintenant", "الآن"],
  ["Aujourd’hui", "اليوم"],
  ["Alors", "حينها"],
  ["À l’heure actuelle", "حالياً"],
  ["Si j’étais", "لو كنت"],
  ["J’aurais fait", "كنت سأفعل"]
], [
  ["لو درست بجد لكنت الآن في الجامعة.", "Si j’avais bien étudié, je serais à l’université maintenant."],
  ["لو كنت غنياً لسافرت العام الماضي.", "Si j’étais riche, j’aurais voyagé l’an dernier."],
  ["لو لم تمطر أمس لخرجنا.", "S’il n’avait pas plu hier, nous serions sortis."],
  ["لو كنت مكانك ما فعلت ذلك.", "Si j’étais toi, je ne l’aurais pas fait."]
], [
  ["Si j’avais étudié, je ___ diplômé aujourd’hui.", ["suis", "serais", "étais"], "serais", "نتيجة حاضرة."],
  ["L’hypothèse mixte combine:", ["passé et présent", "seulement le futur", "seulement le passé"], "passé et présent", "يمزج الأزمنة."],
  ["Si j’étais toi, je ne l’___ pas fait.", ["ai", "aurais", "avais"], "aurais", "مرتبط بالماضي."],
  ["Si + plus-que-parfait + conditionnel présent indique:", ["un fait réel", "une conséquence dans le présent", "une habitude"], "une conséquence dans le présent", "نتيجة في الحاضر."]
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_FR_B1.push(

L(11, "التمني بالمضارع الاحتمالي", [
  ["J’aimerais que", "أتمنى أن"],
  ["Pourvu que", "آمل أن"],
  ["Si seulement", "لو فقط"],
  ["Que je sois", "أن أكون"],
  ["Que j’aie", "أن يكون لدي"],
  ["Que je puisse", "أن أستطيع"],
  ["Qu’il fasse", "أن يفعل"],
  ["Qu’il vienne", "أن يأتي"]
], [
  ["أتمنى لو كنت أطول.", "J’aimerais être plus grand."],
  ["آمل أن تنجح.", "Pourvu que tu réussisses !"],
  ["أتمنى أن تأتي معنا.", "J’aimerais que tu viennes avec nous."],
  ["لو فقط أعرف الجواب.", "Si seulement je connaissais la réponse."]
], [
  ["J’aimerais que tu ___ avec nous.", ["viennes", "viens", "viendras"], "viennes", "بعد j’aimerais que: subjonctif."],
  ["Pourvu que tu ___ !", ["réussis", "réussiras", "réussisses"], "réussisses", "pourvu que + subjonctif."],
  ["« Pourvu que » exprime:", ["une cause", "un ordre", "un souhait"], "un souhait", "رغبة."],
  ["Subjonctif de « être » (je):", ["que je sois", "que je serais", "que je suis"], "que je sois", "que je sois."]
]),

L(12, "الندم والأسف", [
  ["Si seulement j’avais", "لو فقط كنت"],
  ["J’aurais aimé", "كنت أود"],
  ["Je regrette", "أندم على"],
  ["Dommage", "يا للأسف"],
  ["Je n’aurais pas dû", "ما كان ينبغي لي"],
  ["Regretter", "يندم"],
  ["Trop tard", "متأخر جداً"],
  ["Maintenant", "الآن"]
], [
  ["لو فقط درست أكثر.", "Si seulement j’avais plus étudié."],
  ["ليتني لم أقل ذلك.", "J’aurais aimé ne pas le dire."],
  ["أندم على عدم الاتصال بك.", "Je regrette de ne pas t’avoir appelé."],
  ["لو فقط ذهبت معك.", "Si seulement j’étais venu avec toi."]
], [
  ["Si seulement j’___ plus étudié !", ["aurais", "ai", "avais"], "avais", "plus-que-parfait."],
  ["Je regrette de ne pas ___ appelé.", ["t’ai", "t’aurais", "t’avoir"], "t’avoir", "infinitif passé."],
  ["« Si seulement » + plus-que-parfait exprime:", ["un futur", "un regret", "une habitude"], "un regret", "ندم."],
  ["« Regretter » signifie:", ["يأمل", "يفرح", "يندم"], "يندم", "يندم."]
]),

L(13, "المبني للمجهول", [
  ["Est fait", "يُصنع"],
  ["A été construit", "بُني"],
  ["Sont utilisés", "يُستخدمون"],
  ["Fut écrit", "كُتب"],
  ["Est parlé", "يُتحدث به"],
  ["Par", "من قبل"],
  ["Le sujet", "الفاعل النحوي"],
  ["L’agent", "منفّذ الفعل"]
], [
  ["هذا الجسر بُني عام 1900.", "Ce pont a été construit en 1900."],
  ["الفرنسية تُتحدث في بلدان كثيرة.", "Le français est parlé dans de nombreux pays."],
  ["كُتبت الرواية على يد مؤلف مشهور.", "Le roman a été écrit par un auteur célèbre."],
  ["القهوة تُزرع في البرازيل.", "Le café est cultivé au Brésil."]
], [
  ["Le pont ___ construit en 1900.", ["avait", "est", "a été"], "a été", "passé composé passif."],
  ["Le roman est écrit ___ un auteur.", ["pour", "de", "par"], "par", "منفّذ الفعل: par."],
  ["Le passif se forme avec:", ["avoir + participe", "aller + infinitif", "être + participe passé"], "être + participe passé", "être + participe."],
  ["Au passif, le participe s’accorde avec:", ["le sujet", "le verbe", "l’agent"], "le sujet", "مع الفاعل النحوي."]
]),

L(14, "بدائل المبني للمجهول", [
  ["On parle", "يُتحدث"],
  ["Se vendre", "يُباع"],
  ["Se faire", "يتعرض لـ"],
  ["Se voir", "يُرى / يُمنح"],
  ["Il faut", "يجب"],
  ["À faire", "يجب فعله"],
  ["Ça se dit", "يُقال"],
  ["Ça se mange", "يؤكل"]
], [
  ["هنا يُتحدث الفرنسية.", "Ici, on parle français."],
  ["هذا المنتج يُباع في كل مكان.", "Ce produit se vend partout."],
  ["تعرّض للسرقة.", "Il s’est fait voler."],
  ["هذا الطبق يؤكل بارداً.", "Ce plat se mange froid."]
], [
  ["Ici, ___ français.", ["parle", "on parle", "est parlé"], "on parle", "on + فعل."],
  ["Ce produit ___ partout.", ["est vendu par", "vend", "se vend"], "se vend", "se + فعل."],
  ["« Il s’est fait voler son sac » signifie:", ["سُرقت حقيبته", "باع حقيبته", "سرق حقيبة"], "سُرقت حقيبته", "تعرّض للسرقة."],
  ["« Ça se mange froid » est:", ["une forme pronominale à sens passif", "un futur", "un ordre"], "une forme pronominale à sens passif", "مبني للمجهول بصيغة انعكاسية."]
]),

L(15, "المبني للمجهول في الأزمنة المركبة", [
  ["A été fait", "تم فعله"],
  ["Avait été fait", "كان قد تم"],
  ["Sera fait", "سيتم"],
  ["Serait fait", "سيتم (شرط)"],
  ["Déjà", "بالفعل"],
  ["À peine", "للتو"],
  ["Encore", "ما زال"],
  ["Avant", "قبل"]
], [
  ["تم بيع كل التذاكر.", "Tous les billets ont été vendus."],
  ["كان الجسر قد بُني قبل عام 2000.", "Le pont avait été construit avant 2000."],
  ["سيُنشر التقرير غداً.", "Le rapport sera publié demain."],
  ["تم العثور على المفتاح أخيراً.", "La clé a enfin été retrouvée."]
], [
  ["Tous les billets ___ vendus.", ["sont", "avaient", "ont été"], "ont été", "جمع + passé composé."],
  ["Le rapport ___ publié demain.", ["est", "était", "sera"], "sera", "مستقبل مبني للمجهول."],
  ["« Avait été fait » est le passif du:", ["plus-que-parfait", "présent", "futur"], "plus-que-parfait", "التام في الماضي."],
  ["Passif du passé composé:", ["avait + participe", "est + participe", "a été + participe"], "a été + participe", "a été."]
]),

L(16, "الكلام المنقول: الجمل الخبرية", [
  ["Il a dit que", "قال إن"],
  ["Il a déclaré", "صرّح"],
  ["Il a avoué", "اعترف"],
  ["Il a expliqué", "شرح"],
  ["Il a promis", "وعد"],
  ["Il a répondu", "أجاب"],
  ["Il a affirmé", "أكّد"],
  ["Il a ajouté", "أضاف"]
], [
  ["قال إنه سيسافر في اليوم التالي.", "Il a dit qu’il partirait le lendemain."],
  ["اعترف بأنه أخطأ.", "Il a avoué qu’il s’était trompé."],
  ["أوضح أنه كان مشغولاً.", "Il a expliqué qu’il avait été occupé."],
  ["وعد بأنه سيساعدني.", "Il a promis qu’il m’aiderait."]
], [
  ["Il a dit : « Je pars demain » → Il a dit qu’il ___ le lendemain.", ["partirait", "part", "partira"], "partirait", "المستقبل يصير conditionnel."],
  ["« Je suis fatigué » → Il a dit qu’il ___ fatigué.", ["sera", "était", "est"], "était", "المضارع يصير imparfait."],
  ["Après un verbe au passé, le présent devient:", ["imparfait", "passé simple", "futur"], "imparfait", "المضارع يصير imparfait."],
  ["« Avouer » signifie:", ["ينكر", "يعد", "يعترف"], "يعترف", "يعترف."]
]),

L(17, "الكلام المنقول: الأسئلة", [
  ["Il a demandé si", "سأل إن"],
  ["Il voulait savoir", "أراد أن يعرف"],
  ["Il s’est demandé", "تساءل"],
  ["Pourquoi", "لماذا"],
  ["Où", "أين"],
  ["Quand", "متى"],
  ["Comment", "كيف"],
  ["Qui", "من"]
], [
  ["سألني إن كنت أعرف.", "Il m’a demandé si je savais."],
  ["أراد أن يعرف أين أسكن.", "Il voulait savoir où j’habitais."],
  ["تساءلت لماذا تأخر.", "Je me suis demandé pourquoi il était en retard."],
  ["سألتني إن كان بإمكاني مساعدتها.", "Elle m’a demandé si je pouvais l’aider."]
], [
  ["Il m’a demandé ___ je savais la réponse.", ["si", "comment", "que"], "si", "سؤال نعم/لا: si."],
  ["Il voulait savoir ___ j’habitais.", ["que", "si", "où"], "où", "où للسؤال المفتوح."],
  ["Dans une question indirecte, l’ordre est:", ["inversé", "celui de la phrase affirmative", "sans verbe"], "celui de la phrase affirmative", "ترتيب الجملة الخبرية."],
  ["« Où habites-tu ? » → Il m’a demandé où ___.", ["j’habiterai", "j’habitais", "j’habite"], "j’habitais", "imparfait."]
]),

L(18, "الكلام المنقول: الأوامر والطلبات", [
  ["Il m’a dit de", "طلب مني أن"],
  ["Il m’a demandé de", "رجاني أن"],
  ["Il m’a ordonné de", "أمرني أن"],
  ["Il m’a conseillé de", "نصحني أن"],
  ["Il m’a averti de", "حذرني من"],
  ["Il m’a supplié de", "توسل إلي أن"],
  ["Il m’a rappelé de", "ذكّرني أن"],
  ["De ne pas", "ألا"]
], [
  ["طلب مني أن أجلس.", "Il m’a dit de m’asseoir."],
  ["طلب مني ألا أتأخر.", "Il m’a demandé de ne pas être en retard."],
  ["نصحني بأن أدرس أكثر.", "Il m’a conseillé d’étudier davantage."],
  ["حذرني من الاقتراب.", "Il m’a averti de ne pas m’approcher."]
], [
  ["Il m’a dit ___ m’asseoir.", ["de", "à", "que"], "de", "dire de + infinitif."],
  ["Il m’a demandé de ne pas ___ en retard.", ["étant", "suis", "être"], "être", "de ne pas + infinitif."],
  ["L’impératif au discours indirect devient:", ["que + indicatif", "de + infinitif", "gérondif"], "de + infinitif", "de + مصدر."],
  ["« N’entre pas ! » → Il m’a dit de ___ entrer.", ["pas", "ne pas", "jamais"], "ne pas", "de ne pas."]
]),

L(19, "الكلام المنقول: تغيّر الزمان والمكان", [
  ["Aujourd’hui → ce jour-là", "اليوم ← ذلك اليوم"],
  ["Demain → le lendemain", "غداً ← اليوم التالي"],
  ["Hier → la veille", "أمس ← اليوم السابق"],
  ["Ici → là", "هنا ← هناك"],
  ["Ce → ce...-là", "هذا ← ذاك"],
  ["Maintenant → alors", "الآن ← حينها"],
  ["Il y a → auparavant", "منذ ← قبل"],
  ["Prochain → suivant", "القادم ← التالي"]
], [
  ["قال: أنا هنا الآن. ← قال إنه كان هناك حينها.", "« Je suis ici maintenant » → Il a dit qu’il était là alors."],
  ["قال: سأراكم غداً. ← قال إنه سيرانا في اليوم التالي.", "« Je vous verrai demain » → Il a dit qu’il nous verrait le lendemain."],
  ["قال: التقيت به أمس. ← قال إنه التقى به في اليوم السابق.", "« Je l’ai rencontré hier » → Il a dit qu’il l’avait rencontré la veille."],
  ["قالت: هذا الكتاب لي. ← قالت إن ذلك الكتاب كان لها.", "« Ce livre est à moi » → Elle a dit que ce livre-là était à elle."]
], [
  ["« Demain » devient:", ["aujourd’hui", "hier", "le lendemain"], "le lendemain", "اليوم التالي."],
  ["« Hier » devient:", ["le lendemain", "maintenant", "la veille"], "la veille", "اليوم السابق."],
  ["« Ici » devient:", ["là", "ce", "celui"], "là", "هناك."],
  ["« Aujourd’hui » devient:", ["demain", "ce jour", "ce jour-là"], "ce jour-là", "ذلك اليوم."]
]),

L(20, "الضمائر الموصولة: qui وque وoù", [
  ["Qui", "الذي (فاعل)"],
  ["Que", "الذي (مفعول)"],
  ["Où", "حيث / الذي فيه"],
  ["L’homme qui", "الرجل الذي"],
  ["Le livre que", "الكتاب الذي"],
  ["La ville où", "المدينة التي"],
  ["Le jour où", "اليوم الذي"],
  ["La personne que", "الشخص الذي"]
], [
  ["الرجل الذي يعمل هنا هو مديري.", "L’homme qui travaille ici est mon chef."],
  ["الكتاب الذي قرأته ممتاز.", "Le livre que j’ai lu est excellent."],
  ["المدينة التي أعيش فيها كبيرة.", "La ville où j’habite est grande."],
  ["أتذكر اليوم الذي التقينا فيه.", "Je me souviens du jour où nous nous sommes rencontrés."]
], [
  ["L’homme ___ travaille ici est mon chef.", ["où", "que", "qui"], "qui", "qui فاعل."],
  ["Le film ___ j’ai vu est bon.", ["que", "dont", "qui"], "que", "que مفعول."],
  ["« Où » remplace un complément de:", ["cause", "lieu ou de temps", "personne"], "lieu ou de temps", "مكان أو زمان."],
  ["Avec « que », le participe passé s’accorde avec:", ["aucun mot", "le sujet", "l’antécédent"], "l’antécédent", "مع المفعول المتقدم."]
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_FR_B1.push(

L(21, "الموصولة: dont وlequel وce qui", [
  ["Dont", "الذي (عنه / ملكية)"],
  ["Lequel", "الذي (مع حرف جر)"],
  ["Auquel", "الذي إليه"],
  ["Duquel", "الذي منه"],
  ["Ce qui", "ما (فاعل)"],
  ["Ce que", "ما (مفعول)"],
  ["Ce dont", "ما (عنه)"],
  ["Tout ce que", "كل ما"]
], [
  ["الكتاب الذي حدثتك عنه ممتاز.", "Le livre dont je t’ai parlé est excellent."],
  ["الصديق الذي أتحدث إليه طبيب.", "L’ami auquel je parle est médecin."],
  ["ما قلته صحيح.", "Ce que tu as dit est vrai."],
  ["كل ما أريده هو السلام.", "Tout ce que je veux, c’est la paix."]
], [
  ["Le livre ___ j’ai besoin est ici.", ["que", "qui", "dont"], "dont", "avoir besoin de."],
  ["___ m’intéresse, c’est la musique.", ["Ce dont", "Ce que", "Ce qui"], "Ce qui", "ce qui فاعل."],
  ["« Dont » remplace:", ["de + nom", "à + nom", "le sujet"], "de + nom", "de + اسم."],
  ["« Lequel » s’emploie après:", ["une préposition", "un verbe seul", "un adverbe"], "une préposition", "بعد حرف جر."]
]),

L(22, "المضارع الاحتمالي للرأي والشك", [
  ["Je ne pense pas que", "لا أظن أن"],
  ["Je doute que", "أشك أن"],
  ["Il me semble que", "يبدو لي أن"],
  ["Je crains que", "أخشى أن"],
  ["Il est possible que", "من الممكن أن"],
  ["Il se peut que", "قد يكون أن"],
  ["Je ne crois pas que", "لا أعتقد أن"],
  ["J’espère que", "آمل أن"]
], [
  ["لا أظن أنه على حق.", "Je ne pense pas qu’il ait raison."],
  ["أشك في أنه سيأتي.", "Je doute qu’il vienne."],
  ["من الممكن أن تكون مريضة.", "Il se peut qu’elle soit malade."],
  ["آمل أنك ستنجح.", "J’espère que tu réussiras."]
], [
  ["Je ne pense pas qu’il ___ raison.", ["a", "ait", "aura"], "ait", "subjonctif."],
  ["Je doute qu’elle ___ à l’heure.", ["sera", "soit", "est"], "soit", "subjonctif."],
  ["Après « j’espère que », on emploie:", ["l’indicatif", "l’infinitif", "le subjonctif"], "l’indicatif", "indicatif."],
  ["Après « je doute que », on emploie:", ["le futur", "le subjonctif", "l’indicatif"], "le subjonctif", "subjonctif."]
]),

L(23, "المضارع الاحتمالي الماضي", [
  ["Qu’il soit allé", "أن يكون قد ذهب"],
  ["Qu’il ait fait", "أن يكون قد فعل"],
  ["Je pense qu’il", "أظن أنه"],
  ["Je ne crois pas qu’il", "لا أعتقد أنه"],
  ["Bien que", "رغم أن"],
  ["Quoique", "مع أن"],
  ["Après que", "بعد أن"],
  ["Il est possible qu’il", "من الممكن أنه"]
], [
  ["لا أظن أنه قد وصل.", "Je ne pense pas qu’il soit arrivé."],
  ["أشك في أنها قد نسيت.", "Je doute qu’elle ait oublié."],
  ["رغم أنه كان متعباً أنهى العمل.", "Bien qu’il ait été fatigué, il a fini le travail."],
  ["من الممكن أنهم غادروا.", "Il est possible qu’ils soient partis."]
], [
  ["Je ne pense pas qu’il ___ déjà parti.", ["soit", "était", "est"], "soit", "subjonctif passé."],
  ["Je doute qu’elle ___ oublié.", ["a", "avait", "ait"], "ait", "subjonctif passé."],
  ["Le subjonctif passé exprime une action:", ["future", "antérieure", "habituelle"], "antérieure", "سابقة."],
  ["Après « bien que », on emploie:", ["l’impératif", "l’indicatif", "le subjonctif"], "le subjonctif", "subjonctif."]
]),

L(24, "devoir وpouvoir في الماضي", [
  ["J’aurais dû", "كان ينبغي لي"],
  ["Je n’aurais pas dû", "ما كان ينبغي لي"],
  ["J’aurais pu", "كان بإمكاني"],
  ["Je n’aurais pas pu", "ما كان بإمكاني"],
  ["Je devais", "كان عليّ"],
  ["J’ai dû", "اضطررت"],
  ["Je pouvais", "كان يمكنني"],
  ["J’ai pu", "تمكنت"]
], [
  ["كان ينبغي أن تدرس أكثر.", "Tu aurais dû étudier davantage."],
  ["ما كان ينبغي أن تقول ذلك.", "Tu n’aurais pas dû le dire."],
  ["كان بإمكانك الفوز.", "Tu aurais pu gagner."],
  ["اضطررت أن أبقى في البيت.", "J’ai dû rester à la maison."]
], [
  ["Tu ___ dû étudier davantage.", ["aurais", "avais", "as"], "aurais", "conditionnel passé."],
  ["Tu n’___ pas dû le dire.", ["avais", "as", "aurais"], "aurais", "ما كان ينبغي."],
  ["« J’aurais pu » exprime:", ["une habitude", "une possibilité non réalisée", "une obligation"], "une possibilité non réalisée", "إمكانية لم تتحقق."],
  ["« J’ai dû » exprime souvent:", ["une hypothèse", "une obligation réalisée", "un regret"], "une obligation réalisée", "إلزام حدث فعلاً."]
]),

L(25, "العادة والتعوّد", [
  ["Avoir l’habitude de", "معتاد على"],
  ["S’habituer à", "يعتاد على"],
  ["Être habitué à", "معتاد على"],
  ["D’habitude", "عادةً"],
  ["Autrefois", "قديماً"],
  ["Il m’arrive de", "يحدث أن أفعل"],
  ["Se faire à", "يتأقلم مع"],
  ["Désormais", "من الآن"]
], [
  ["كنت ألعب كرة القدم عندما كنت صغيراً.", "Je jouais au football quand j’étais petit."],
  ["أنا معتاد على الاستيقاظ مبكراً.", "J’ai l’habitude de me lever tôt."],
  ["اعتدت على الحياة هنا.", "Je me suis habitué à vivre ici."],
  ["هي معتادة على العمل تحت الضغط.", "Elle est habituée à travailler sous pression."]
], [
  ["J’ai l’habitude ___ me lever tôt.", ["pour", "de", "à"], "de", "avoir l’habitude de."],
  ["Je me suis habitué ___ vivre ici.", ["à", "pour", "de"], "à", "s’habituer à."],
  ["Pour une habitude passée, on emploie:", ["le passé composé", "le futur", "l’imparfait"], "l’imparfait", "imparfait."],
  ["« S’habituer » signifie:", ["يتغير", "ينسى", "يعتاد"], "يعتاد", "يعتاد."]
]),

L(26, "أفعال تتبعها مصدر مباشرة", [
  ["Vouloir", "يريد"],
  ["Pouvoir", "يستطيع"],
  ["Devoir", "يجب"],
  ["Savoir", "يعرف (كيف)"],
  ["Préférer", "يفضل"],
  ["Désirer", "يرغب"],
  ["Oser", "يجرؤ"],
  ["Laisser", "يترك"]
], [
  ["أريد أن أسافر.", "Je veux voyager."],
  ["هل تستطيع مساعدتي؟", "Tu peux m’aider ?"],
  ["أفضّل البقاء في البيت.", "Je préfère rester à la maison."],
  ["هي تعرف السباحة جيداً.", "Elle sait très bien nager."]
], [
  ["Je veux ___ en France.", ["à aller", "aller", "d’aller"], "aller", "vouloir + مصدر مباشرة."],
  ["Je préfère ___ à la maison.", ["à rester", "rester", "de rester"], "rester", "بدون حرف جر."],
  ["Après « pouvoir », l’infinitif est:", ["direct", "avec à", "avec de"], "direct", "مباشر."],
  ["« Savoir + infinitif » signifie:", ["يضطر", "يريد", "يعرف كيف"], "يعرف كيف", "يعرف كيف."]
]),

L(27, "أفعال + de + مصدر", [
  ["Décider de", "يقرر أن"],
  ["Arrêter de", "يتوقف عن"],
  ["Essayer de", "يحاول أن"],
  ["Espérer", "يأمل أن"],
  ["Finir de", "ينتهي من"],
  ["Se souvenir de", "يتذكر أن"],
  ["Oublier de", "ينسى أن"],
  ["Promettre de", "يعد بأن"]
], [
  ["قررت أن أغيّر عملي.", "J’ai décidé de changer de travail."],
  ["توقف عن التدخين.", "Il a arrêté de fumer."],
  ["أحاول أن أفهم.", "J’essaie de comprendre."],
  ["نسيت أن أتصل بك.", "J’ai oublié de t’appeler."]
], [
  ["J’ai décidé ___ partir.", ["de", "à", "pour"], "de", "décider de."],
  ["Il a arrêté ___ fumer.", ["de", "à", "par"], "de", "arrêter de."],
  ["« Promettre de » est suivi de:", ["le gérondif", "l’infinitif", "le participe"], "l’infinitif", "مصدر."],
  ["« Essayer de » signifie:", ["يعد", "يرفض أن", "يحاول أن"], "يحاول أن", "يحاول."]
]),

L(28, "أفعال + à + مصدر", [
  ["Commencer à", "يبدأ في"],
  ["Apprendre à", "يتعلم أن"],
  ["Réussir à", "ينجح في"],
  ["Continuer à", "يستمر في"],
  ["Aider à", "يساعد على"],
  ["Passer du temps à", "يقضي الوقت في"],
  ["S’habituer à", "يعتاد على"],
  ["Hésiter à", "يتردد في"]
], [
  ["بدأت أتعلم الغيتار.", "J’ai commencé à apprendre la guitare."],
  ["نجح في اجتياز الامتحان.", "Il a réussi à passer l’examen."],
  ["استمر في الكلام.", "Il a continué à parler."],
  ["ساعدني على الفهم.", "Il m’a aidé à comprendre."]
], [
  ["J’ai commencé ___ étudier.", ["pour", "à", "de"], "à", "commencer à."],
  ["J’ai réussi ___ comprendre.", ["à", "par", "de"], "à", "réussir à."],
  ["« Apprendre à » signifie:", ["يرفض", "ينسى", "يتعلم أن"], "يتعلم أن", "يتعلم."],
  ["« Continuer à » signifie:", ["يبدأ", "يستمر في", "يتوقف"], "يستمر في", "يستمر."]
]),

L(29, "السببية: faire + مصدر", [
  ["Faire faire", "يجعل (شخصاً) يفعل"],
  ["Se faire couper les cheveux", "يقص شعره"],
  ["Faire réparer", "يصلّح (عند غيره)"],
  ["Faire entrer", "يُدخل"],
  ["Se faire faire", "يطلب أن يُصنع له"],
  ["Faire rire", "يُضحك"],
  ["Faire voir", "يُري"],
  ["Laisser faire", "يترك يفعل"]
], [
  ["قصصت شعري عند الحلاق.", "Je me suis fait couper les cheveux."],
  ["أصلحت سيارتي.", "J’ai fait réparer ma voiture."],
  ["هذا الفيلم يجعلني أضحك.", "Ce film me fait rire."],
  ["أرني الصورة.", "Fais-moi voir la photo."]
], [
  ["Je me suis ___ couper les cheveux.", ["faire", "faite", "fait"], "fait", "se faire + مصدر."],
  ["J’ai ___ réparer ma voiture.", ["faisant", "fait", "faire"], "fait", "ai fait + مصدر."],
  ["« Faire rire » signifie:", ["يُضحك", "يتحدث", "يبكي"], "يُضحك", "يُضحك."],
  ["Cette construction exprime:", ["faire exécuter quelque chose par quelqu’un", "refuser", "faire seul"], "faire exécuter quelque chose par quelqu’un", "ترتيب فعل شيء."]
]),

L(30, "الاستفهام", [
  ["Qui", "من"],
  ["Qu’est-ce que", "ماذا"],
  ["Quel", "أي"],
  ["Combien", "كم"],
  ["Pourquoi", "لماذا"],
  ["Comment", "كيف"],
  ["Où", "أين"],
  ["Quand", "متى"]
], [
  ["من اتصل؟", "Qui a téléphoné ?"],
  ["ماذا فعلت أمس؟", "Qu’est-ce que tu as fait hier ?"],
  ["أي كتاب تفضل؟", "Quel livre préfères-tu ?"],
  ["كم يكلف هذا؟", "Combien ça coûte ?"]
], [
  ["___ a téléphoné ?", ["Qu’est-ce que", "Qui", "Quel"], "Qui", "qui للشخص."],
  ["___ livre préfères-tu ?", ["Quel", "Combien", "Que"], "Quel", "quel للاختيار."],
  ["« Combien » demande:", ["le lieu", "la quantité ou le prix", "le motif"], "la quantité ou le prix", "الكمية أو السعر."],
  ["« Pourquoi » demande:", ["le lieu", "la cause", "le temps"], "la cause", "السبب."]
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_FR_B1.push(

L(31, "الأمر مع الضمائر", [
  ["Viens !", "تعال!"],
  ["Venez !", "تفضلوا بالقدوم"],
  ["Ne fume pas !", "لا تدخن!"],
  ["Dis-moi", "قل لي"],
  ["Donne-le-moi", "أعطني إياه"],
  ["Ne me le dis pas", "لا تقله لي"],
  ["Attends-moi", "انتظرني"],
  ["Asseyez-vous", "اجلسوا"]
], [
  ["تعال هنا من فضلك.", "Viens ici, s’il te plaît."],
  ["تفضل بالجلوس.", "Asseyez-vous, je vous en prie."],
  ["لا تتأخر.", "Ne sois pas en retard."],
  ["قل لي الحقيقة.", "Dis-moi la vérité."]
], [
  ["(tu) ___ ici, s’il te plaît !", ["Venez", "Viens", "Venir"], "Viens", "أمر للمفرد."],
  ["(vous) ___ , je vous en prie !", ["Asseyez-vous", "S’asseoir", "Assieds-toi"], "Asseyez-vous", "أمر رسمي."],
  ["À l’impératif affirmatif, le pronom se place:", ["après le verbe", "avant le verbe", "à la fin de la phrase"], "après le verbe", "بعد الفعل."],
  ["À l’impératif négatif, le pronom se place:", ["avant le verbe", "après le verbe", "n’existe pas"], "avant le verbe", "قبل الفعل."]
]),

L(32, "الضمائر المزدوجة", [
  ["Me le", "لي إياه"],
  ["Te le", "لك إياه"],
  ["Le lui", "له إياه"],
  ["Nous le", "لنا إياه"],
  ["Vous le", "لكم إياه"],
  ["Lui en", "له منه"],
  ["Leur en", "لهم منه"],
  ["Me les", "لي إياهم"]
], [
  ["هل تعطيني الكتاب؟ نعم أعطيك إياه.", "Tu me donnes le livre ? Oui, je te le donne."],
  ["أرسلت له الرسالة.", "Je lui ai envoyé la lettre → Je la lui ai envoyée."],
  ["أخبرتها بالخبر.", "Je lui ai dit la nouvelle → Je la lui ai dite."],
  ["أعطه منها.", "Donne-lui-en."]
], [
  ["Tu me donnes le livre ? Oui, je ___ donne.", ["te lui", "le te", "te le"], "te le", "me ← te قبل le."],
  ["Je donne le cadeau à Paul → je ___ donne.", ["lui le", "lui la", "le lui"], "le lui", "le lui."],
  ["Avec deux pronoms, « me / te » se placent:", ["jamais", "après le / la / les", "avant le / la / les"], "avant le / la / les", "قبل le/la/les."],
  ["« Donnes-en-lui » vs « Donne-lui-en » : la forme correcte est:", ["Lui-en donne", "Donnes-en-lui", "Donne-lui-en"], "Donne-lui-en", "الترتيب الصحيح."]
]),

L(33, "اتفاق اسم المفعول مع المفعول المتقدم", [
  ["Je l’ai vue", "رأيتها"],
  ["Je les ai achetés", "اشتريتهم"],
  ["Je les ai rencontrées", "قابلتهن"],
  ["J’en ai pris trois", "أخذت منها ثلاثة"],
  ["Je l’ai fait", "فعلته"],
  ["Je ne l’ai pas lu", "لم أقرأه"],
  ["Je les ai déjà vus", "رأيتهم بالفعل"],
  ["La lettre que j’ai écrite", "الرسالة التي كتبتها"]
], [
  ["رأيت ماري وحييتها.", "J’ai vu Marie et je l’ai saluée."],
  ["اشتريت الكتب وقرأتها.", "J’ai acheté les livres et je les ai lus."],
  ["الفيلم؟ لم أشاهده.", "Le film ? Je ne l’ai pas vu."],
  ["الرسالة التي كتبتها طويلة.", "La lettre que j’ai écrite est longue."]
], [
  ["La pomme ? Je l’ai ___ hier.", ["mangée", "mangés", "mangé"], "mangée", "يتفق مع la."],
  ["Les livres ? Je les ai ___.", ["lue", "lu", "lus"], "lus", "يتفق مع les."],
  ["Le participe passé avec avoir s’accorde avec:", ["le sujet", "le COI", "le COD placé avant"], "le COD placé avant", "مع المفعول المتقدم."],
  ["Avec « en », le participe passé:", ["devient infinitif", "s’accorde toujours", "ne s’accorde pas"], "ne s’accorde pas", "لا يتفق."]
]),

L(34, "الأدوات المقترنة وأداة التبعيض", [
  ["Au", "إلى الـ / في الـ"],
  ["Du", "من الـ"],
  ["Des", "من الـ (جمع)"],
  ["Aux", "إلى الـ (جمع)"],
  ["Du pain", "بعض الخبز"],
  ["De la confiture", "بعض المربى"],
  ["De l’eau", "بعض الماء"],
  ["Pas de", "لا..."]
], [
  ["أذهب إلى السينما.", "Je vais au cinéma."],
  ["أتيت من الجامعة.", "Je viens de l’université."],
  ["أريد بعض الخبز.", "Je voudrais du pain."],
  ["ليس عندي وقت.", "Je n’ai pas de temps."]
], [
  ["Je vais ___ cinéma.", ["à le", "du", "au"], "au", "à + le = au."],
  ["Je voudrais ___ pain.", ["de le", "des", "du"], "du", "de + le = du."],
  ["Après une négation, « du / de la / des » devient:", ["du", "le", "de / d’"], "de / d’", "de."],
  ["À + les =", ["à les", "aux", "des"], "aux", "aux."]
]),

L(35, "تعبيرات الكمية", [
  ["Chaque", "كل"],
  ["Plusieurs", "عدة"],
  ["Quelques", "بعض"],
  ["Aucun", "لا أحد"],
  ["Tout le monde", "الجميع"],
  ["Beaucoup de", "كثير من"],
  ["Assez de", "كفاية من"],
  ["Peu de", "قليل من"]
], [
  ["كل طالب يجب أن يقرأ.", "Chaque étudiant doit lire."],
  ["عدة أصدقاء جاؤوا.", "Plusieurs amis sont venus."],
  ["لم يأتِ أحد.", "Aucun ami n’est venu."],
  ["لدي كثير من العمل.", "J’ai beaucoup de travail."]
], [
  ["___ étudiant doit lire.", ["Chaque", "Tous", "Plusieurs"], "Chaque", "chaque + مفرد."],
  ["___ amis sont venus.", ["Plusieurs", "Chaque", "Aucun"], "Plusieurs", "plusieurs + جمع."],
  ["Après « chaque », le nom est:", ["pluriel", "invariable", "singulier"], "singulier", "مفرد."],
  ["« Aucun » s’emploie avec:", ["ne", "jamais", "toujours"], "ne", "ne + فعل."]
]),

L(36, "trop وassez وsi...que", [
  ["Trop", "كثير جداً"],
  ["Assez", "بما يكفي"],
  ["Si...que", "لدرجة أن"],
  ["Tellement...que", "لدرجة أن"],
  ["Trop...pour", "أكثر من اللازم لـ"],
  ["Assez...pour", "كافٍ لـ"],
  ["Très", "جداً"],
  ["Peu", "قليل"]
], [
  ["كان الجو حاراً جداً لدرجة أننا لم نخرج.", "Il faisait si chaud que nous ne sommes pas sortis."],
  ["هو صغير جداً على القيادة.", "Il est trop jeune pour conduire."],
  ["هو كبير بما يكفي للقيادة.", "Il est assez grand pour conduire."],
  ["أنا متعب جداً.", "Je suis trop fatigué."]
], [
  ["Il faisait si chaud ___ nous sommes restés.", ["que", "pour", "de"], "que", "si...que."],
  ["Il est trop jeune ___ conduire.", ["de", "pour", "que"], "pour", "trop...pour."],
  ["« Assez » se place:", ["après le verbe être seulement", "à la fin de la phrase", "avant l’adjectif"], "avant l’adjectif", "قبل الصفة."],
  ["« Trop » exprime:", ["la suffisance", "la rareté", "l’excès"], "l’excès", "الإفراط."]
]),

L(37, "روابط التناقض", [
  ["Bien que", "رغم أن"],
  ["Quoique", "مع أن"],
  ["Malgré", "على الرغم من"],
  ["Même si", "حتى لو"],
  ["Pourtant", "ومع ذلك"],
  ["Cependant", "غير أن"],
  ["Alors que", "بينما"],
  ["Au contraire", "على العكس"]
], [
  ["رغم أنه متعب فهو يعمل.", "Bien qu’il soit fatigué, il travaille."],
  ["على الرغم من التعب يعمل.", "Malgré la fatigue, il travaille."],
  ["الجو بارد ومع ذلك خرج.", "Il faisait froid, pourtant il est sorti."],
  ["أحب الشاي بينما تفضل هي القهوة.", "J’aime le thé, alors qu’elle préfère le café."]
], [
  ["___ il soit fatigué, il travaille.", ["Comme", "Parce qu’", "Bien qu’"], "Bien qu’", "bien que + subjonctif."],
  ["___ la pluie, nous sommes sortis.", ["Malgré", "Parce que", "Bien que"], "Malgré", "malgré + اسم."],
  ["Après « même si », on emploie en général:", ["le subjonctif toujours", "l’indicatif", "l’infinitif"], "l’indicatif", "indicatif."],
  ["« Pourtant » signifie:", ["لذلك", "لأن", "ومع ذلك"], "ومع ذلك", "ومع ذلك."]
]),

L(38, "روابط السبب والنتيجة والغاية", [
  ["Parce que", "لأن"],
  ["Comme", "بما أن"],
  ["Puisque", "ما دام أن"],
  ["Donc", "لذلك"],
  ["Par conséquent", "وبالتالي"],
  ["C’est pourquoi", "لهذا السبب"],
  ["Afin que", "كي"],
  ["Pour", "لـ"]
], [
  ["تأخرت لأن الحافلة تأخرت.", "Je suis arrivé en retard parce que le bus était en retard."],
  ["كان المطر غزيراً لذلك بقينا.", "Il pleuvait fort, donc nous sommes restés."],
  ["أدرس كي أنجح.", "J’étudie pour réussir."],
  ["أشرح لك كي تفهم.", "Je t’explique afin que tu comprennes."]
], [
  ["Je suis arrivé en retard ___ le bus était en retard.", ["parce que", "afin que", "bien que"], "parce que", "سبب."],
  ["Il pleuvait, ___ nous sommes restés.", ["comme", "donc", "bien que"], "donc", "نتيجة."],
  ["Après « afin que », on emploie:", ["le subjonctif", "le futur", "l’indicatif"], "le subjonctif", "subjonctif."],
  ["« J’étudie pour réussir » exprime:", ["l’opposition", "le but", "la cause"], "le but", "الغاية."]
]),

L(39, "الجملة المشقوقة والتوكيد", [
  ["C’est...qui", "هو...الذي (فاعل)"],
  ["C’est...que", "هو...الذي (مفعول)"],
  ["Ce qui...c’est", "ما...هو"],
  ["Ce que je veux, c’est", "ما أريده هو"],
  ["C’est pour ça que", "لهذا السبب"],
  ["C’est ainsi que", "هكذا"],
  ["Moi, je", "أنا شخصياً"],
  ["Lui, il", "هو شخصياً"]
], [
  ["ما أحتاجه هو المال.", "Ce dont j’ai besoin, c’est d’argent."],
  ["أحمد هو من اتصل.", "C’est Ahmed qui a téléphoné."],
  ["في عام 1990 حدث ذلك.", "C’est en 1990 que c’est arrivé."],
  ["أنا من قرر ذلك.", "C’est moi qui l’ai décidé."]
], [
  ["___ Ahmed qui a téléphoné.", ["Il est", "C’est", "Ça est"], "C’est", "c’est...qui."],
  ["C’est en 1990 ___ c’est arrivé.", ["dont", "qui", "que"], "que", "c’est...que."],
  ["La mise en relief sert à:", ["insister sur un élément", "interroger", "nier"], "insister sur un élément", "التوكيد."],
  ["« C’est pour ça que » signifie:", ["لهذا السبب", "حتى لو", "رغم ذلك"], "لهذا السبب", "لهذا السبب."]
]),

L(40, "Moi aussi وMoi non plus (الموافقة)", [
  ["Moi aussi", "وأنا أيضاً"],
  ["Moi non plus", "ولا أنا"],
  ["Pas moi", "ليس أنا"],
  ["Moi si", "أنا نعم"],
  ["Moi non", "أنا لا"],
  ["Et moi alors", "وأنا ماذا عني"],
  ["Moi, par contre", "أما أنا"],
  ["Si", "بلى"]
], [
  ["أحب القهوة. - وأنا أيضاً.", "J’aime le café. - Moi aussi."],
  ["لا أحب الشاي. - ولا أنا.", "Je n’aime pas le thé. - Moi non plus."],
  ["أنا متعب. - وأنا أيضاً.", "Je suis fatigué. - Moi aussi."],
  ["ألا تحب القهوة؟ - بلى أحبها.", "Tu n’aimes pas le café ? - Si, je l’aime."]
], [
  ["Je suis fatigué. - ___.", ["Moi aussi", "Moi non plus", "Pas moi"], "Moi aussi", "اتفاق إيجابي."],
  ["Je ne sais pas nager. - ___.", ["Moi non plus", "Moi aussi", "Moi si"], "Moi non plus", "اتفاق سلبي."],
  ["« Si » répond à:", ["un ordre", "une question positive", "une question négative"], "une question négative", "لسؤال منفي."],
  ["« Moi non plus » s’emploie après:", ["une phrase négative", "une phrase positive", "une question"], "une phrase négative", "بعد جملة منفية."]
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_FR_B1.push(

L(41, "مفردات: العمل والحياة المهنية", [
  ["La carrière", "مسار مهني"],
  ["La profession", "مهنة"],
  ["La promotion", "ترقية"],
  ["La démission", "استقالة"],
  ["Le salaire", "راتب"],
  ["Les avantages", "مزايا"],
  ["L’échéance", "موعد نهائي"],
  ["Le collègue", "زميل"]
], [
  ["أريد تحسين مسيرتي المهنية.", "Je veux améliorer ma carrière."],
  ["حصلت على ترقية.", "J’ai obtenu une promotion."],
  ["قدمت استقالتي.", "J’ai donné ma démission."],
  ["الراتب جيد والمزايا أفضل.", "Le salaire est bon et les avantages sont meilleurs."]
], [
  ["Elle a obtenu une ___.", ["démission", "promotion", "échéance"], "promotion", "الترقية."],
  ["J’ai donné ma ___.", ["promotion", "carrière", "démission"], "démission", "الاستقالة."],
  ["« Carrière » signifie:", ["وظيفة مؤقتة", "مسار مهني", "راتب"], "مسار مهني", "المسار المهني."],
  ["« Échéance » signifie:", ["زميل", "ترقية", "موعد نهائي"], "موعد نهائي", "الموعد النهائي."]
]),

L(42, "مفردات: مقابلة العمل", [
  ["Le CV", "سيرة ذاتية"],
  ["La lettre de motivation", "خطاب تقديم"],
  ["La référence", "توصية"],
  ["Le candidat", "مرشح"],
  ["La qualification", "مؤهل"],
  ["L’expérience", "خبرة"],
  ["Les points forts", "نقاط القوة"],
  ["Les prétentions salariales", "توقعات الراتب"]
], [
  ["أرسلت سيرتي الذاتية.", "J’ai envoyé mon CV."],
  ["أحتاج إلى خطاب تقديم.", "J’ai besoin d’une lettre de motivation."],
  ["ما هي توقعاتك للراتب؟", "Quelles sont vos prétentions salariales ?"],
  ["ما هي نقاط قوتك؟", "Quels sont vos points forts ?"]
], [
  ["J’ai envoyé mon ___.", ["référence", "CV", "candidat"], "CV", "السيرة."],
  ["Une personne qui postule est un:", ["candidat", "collègue", "employeur"], "candidat", "المرشح."],
  ["« Référence » signifie:", ["توصية", "سيرة", "مقابلة"], "توصية", "التوصية."],
  ["« Qualification » signifie:", ["خبرة", "راتب", "مؤهل"], "مؤهل", "المؤهل."]
]),

L(43, "مفردات: التعليم والتعلم", [
  ["Le programme", "منهج"],
  ["Le cours magistral", "محاضرة"],
  ["Le séminaire", "ندوة"],
  ["Le devoir", "تكليف"],
  ["La date limite", "موعد التسليم"],
  ["La note", "درجة"],
  ["L’attestation", "شهادة"],
  ["Le diplôme", "شهادة جامعية"]
], [
  ["المنهج صعب هذا العام.", "Le programme est difficile cette année."],
  ["لدي محاضرة غداً.", "J’ai un cours magistral demain."],
  ["سلمت التكليف قبل الموعد.", "J’ai rendu le devoir avant la date limite."],
  ["حصلت على شهادة.", "J’ai obtenu une attestation."]
], [
  ["Demain, j’ai un ___ à l’université.", ["cours magistral", "programme vide", "diplôme"], "cours magistral", "المحاضرة."],
  ["J’ai rendu le ___.", ["devoir", "programme", "diplôme"], "devoir", "التكليف."],
  ["« Note » (scolaire) signifie:", ["محاضرة", "درجة", "ندوة"], "درجة", "الدرجة."],
  ["« Attestation » signifie:", ["منهج", "شهادة (إثبات)", "تكليف"], "شهادة (إثبات)", "شهادة."]
]),

L(44, "مفردات: الحياة الجامعية", [
  ["Le campus", "حرم جامعي"],
  ["La résidence universitaire", "سكن جامعي"],
  ["La faculté", "كلية"],
  ["Le semestre", "فصل دراسي"],
  ["La bourse", "منحة"],
  ["Les frais de scolarité", "رسوم دراسية"],
  ["La licence", "شهادة البكالوريوس"],
  ["Le diplômé", "خريج"]
], [
  ["الحرم الجامعي كبير.", "Le campus est grand."],
  ["أعيش في السكن الجامعي.", "J’habite en résidence universitaire."],
  ["حصلت على منحة دراسية.", "J’ai obtenu une bourse."],
  ["التخرج في يونيو.", "La remise des diplômes est en juin."]
], [
  ["J’habite en ___ universitaire.", ["faculté", "licence", "résidence"], "résidence", "السكن."],
  ["J’ai obtenu une ___ d’études.", ["bourse", "faculté", "licence"], "bourse", "منحة."],
  ["« Frais de scolarité » signifie:", ["منحة", "رسوم دراسية", "فصل"], "رسوم دراسية", "الرسوم."],
  ["« Faculté » signifie:", ["سكن", "كلية", "حرم"], "كلية", "الكلية."]
]),

L(45, "مفردات: الصحة واللياقة", [
  ["La forme physique", "لياقة"],
  ["L’entraînement", "تمرين"],
  ["La salle de sport", "نادٍ رياضي"],
  ["L’exercice", "تمرين"],
  ["Le muscle", "عضلة"],
  ["L’endurance", "تحمل"],
  ["La blessure", "إصابة"],
  ["L’échauffement", "إحماء"]
], [
  ["أذهب إلى النادي كل يوم.", "Je vais à la salle de sport tous les jours."],
  ["أحتاج إلى تمرين.", "J’ai besoin d’un entraînement."],
  ["أصبت أثناء المباراة.", "Je me suis blessé pendant le match."],
  ["الإحماء مهم.", "L’échauffement est important."]
], [
  ["Je vais à la ___ de sport.", ["blessure", "salle", "forme"], "salle", "النادي."],
  ["Je me suis ___ pendant le match.", ["échauffé", "entraîné", "blessé"], "blessé", "أصيب."],
  ["« Endurance » signifie:", ["إحماء", "عضلة", "تحمل"], "تحمل", "التحمل."],
  ["« Échauffement » signifie:", ["إحماء", "عضلة", "إصابة"], "إحماء", "الإحماء."]
]),

L(46, "مفردات: الغذاء والتغذية", [
  ["La nutrition", "تغذية"],
  ["Le régime", "نظام غذائي"],
  ["Les calories", "سعرات حرارية"],
  ["Les protéines", "بروتينات"],
  ["Les glucides", "كربوهيدرات"],
  ["Les vitamines", "فيتامينات"],
  ["La malbouffe", "طعام غير صحي"],
  ["Bio", "عضوي"]
], [
  ["تحتاج إلى نظام غذائي متوازن.", "Tu as besoin d’un régime équilibré."],
  ["كم سعرة في هذا؟", "Combien de calories y a-t-il là-dedans ?"],
  ["البروتين مهم للعضلات.", "Les protéines sont importantes pour les muscles."],
  ["أفضل الطعام العضوي.", "Je préfère les produits bio."]
], [
  ["Il faut un régime ___.", ["calorique nul", "rapide", "équilibré"], "équilibré", "متوازن."],
  ["Les ___ servent aux muscles.", ["vitamines seules", "calories", "protéines"], "protéines", "البروتين."],
  ["« Calories » signifie:", ["بروتينات", "سعرات حرارية", "فيتامينات"], "سعرات حرارية", "السعرات."],
  ["« Bio » signifie:", ["مجمّد", "حلو", "عضوي"], "عضوي", "عضوي."]
]),

L(47, "مفردات: النوم والراحة", [
  ["L’insomnie", "أرق"],
  ["La sieste", "قيلولة"],
  ["Le manque de sommeil", "قلة النوم"],
  ["L’heure du coucher", "وقت النوم"],
  ["Le réveil", "منبه"],
  ["Épuisé", "منهك"],
  ["Détendre", "يريح"],
  ["Se reposer", "يرتاح"]
], [
  ["أعاني من الأرق.", "Je souffre d’insomnie."],
  ["آخذ قيلولة قصيرة.", "Je fais une petite sieste."],
  ["أنا منهك.", "Je suis épuisé."],
  ["أحتاج إلى الراحة.", "J’ai besoin de me reposer."]
], [
  ["Je souffre d’___.", ["réveil", "insomnie", "sieste"], "insomnie", "الأرق."],
  ["Je fais une courte ___ après le déjeuner.", ["insomnie", "nuit nulle", "sieste"], "sieste", "قيلولة."],
  ["« Épuisé » signifie:", ["نائم", "منهك", "نشيط"], "منهك", "منهك."],
  ["« Réveil » (objet) signifie:", ["منبه", "سرير", "حلم"], "منبه", "المنبه."]
]),

L(48, "مفردات: التوتر والصحة النفسية", [
  ["Le stress", "توتر"],
  ["L’anxiété", "قلق"],
  ["La dépression", "اكتئاب"],
  ["La thérapie", "علاج"],
  ["Se détendre", "يسترخي"],
  ["La méditation", "تأمل"],
  ["Le bien-être", "رفاهية"],
  ["Faire face à", "يتعامل مع"]
], [
  ["أعاني من التوتر.", "Je souffre de stress."],
  ["أحتاج إلى الاسترخاء.", "J’ai besoin de me détendre."],
  ["التأمل يساعد.", "La méditation aide."],
  ["الصحة النفسية مهمة.", "La santé mentale est importante."]
], [
  ["Je souffre de ___ au travail.", ["bien-être", "stress", "thérapie"], "stress", "التوتر."],
  ["La ___ m’aide à me détendre.", ["méditation", "anxiété", "dépression"], "méditation", "التأمل."],
  ["« Anxiété » signifie:", ["قلق", "اكتئاب", "علاج"], "قلق", "القلق."],
  ["« Faire face à » signifie:", ["يهرب من", "يتجاهل", "يتعامل مع"], "يتعامل مع", "يتعامل."]
]),

L(49, "مفردات: البيئة والمناخ", [
  ["Le changement climatique", "تغير المناخ"],
  ["Le réchauffement climatique", "الاحتباس الحراري"],
  ["L’effet de serre", "تأثير الدفيئة"],
  ["L’empreinte carbone", "بصمة كربونية"],
  ["Les émissions", "انبعاثات"],
  ["Durable", "مستدام"],
  ["La déforestation", "إزالة الغابات"],
  ["La biodiversité", "تنوع حيوي"]
], [
  ["تغير المناخ مشكلة كبيرة.", "Le changement climatique est un grand problème."],
  ["يجب تقليل الانبعاثات.", "Nous devons réduire les émissions."],
  ["الطاقة المستدامة مهمة.", "L’énergie durable est importante."],
  ["إزالة الغابات خطيرة.", "La déforestation est dangereuse."]
], [
  ["Nous devons réduire les ___.", ["biodiversités", "forêts", "émissions"], "émissions", "الانبعاثات."],
  ["Le ___ climatique est un problème.", ["réveil", "changement", "effet"], "changement", "تغير."],
  ["« Durable » signifie:", ["مستحيل", "ملوث", "مستدام"], "مستدام", "مستدام."],
  ["« Biodiversité » signifie:", ["مناخ", "تنوع حيوي", "انبعاثات"], "تنوع حيوي", "التنوع الحيوي."]
]),

L(50, "مفردات: التلوث وإعادة التدوير", [
  ["La pollution", "تلوث"],
  ["Les déchets", "نفايات"],
  ["Recycler", "يعيد التدوير"],
  ["Réutiliser", "يعيد الاستخدام"],
  ["Réduire", "يقلل"],
  ["La décharge", "مكب نفايات"],
  ["Le plastique", "بلاستيك"],
  ["Toxique", "سام"]
], [
  ["التلوث يزداد.", "La pollution augmente."],
  ["يجب إعادة التدوير.", "Nous devons recycler."],
  ["البلاستيك خطير.", "Le plastique est dangereux."],
  ["تخلص من النفايات بشكل صحيح.", "Jetez les déchets correctement."]
], [
  ["Nous devons ___ le plastique.", ["polluer", "recycler", "brûler seulement"], "recycler", "يعيد التدوير."],
  ["Les déchets vont à la ___.", ["biodiversité", "décharge", "serre"], "décharge", "مكب النفايات."],
  ["« Toxique » signifie:", ["نظيف", "آمن", "سام"], "سام", "سام."],
  ["« Réutiliser » signifie:", ["يعيد الاستخدام", "يرمي", "يشتري"], "يعيد الاستخدام", "يعيد الاستخدام."]
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_FR_B1.push(

L(51, "مفردات: الطاقة المتجددة", [
  ["Solaire", "شمسي"],
  ["Éolien", "رياح"],
  ["Hydraulique", "كهرمائي"],
  ["Géothermique", "حراري أرضي"],
  ["Renouvelable", "متجدد"],
  ["Le combustible fossile", "وقود أحفوري"],
  ["La source", "مصدر"],
  ["Propre", "نظيف"]
], [
  ["الطاقة الشمسية نظيفة.", "L’énergie solaire est propre."],
  ["طاقة الرياح متجددة.", "L’énergie éolienne est renouvelable."],
  ["يجب التخلي عن الوقود الأحفوري.", "Nous devons abandonner les combustibles fossiles."],
  ["يمكننا استخدام مصادر متجددة.", "Nous pouvons utiliser des sources renouvelables."]
], [
  ["L’énergie ___ est propre.", ["solaire", "fossile", "toxique"], "solaire", "الشمسية."],
  ["L’énergie éolienne est ___.", ["fossile", "nocive", "renouvelable"], "renouvelable", "متجددة."],
  ["« Combustible fossile » signifie:", ["رياح", "وقود أحفوري", "طاقة شمسية"], "وقود أحفوري", "الوقود الأحفوري."],
  ["« Source » signifie:", ["مصدر", "طاقة", "نهر"], "مصدر", "المصدر."]
]),

L(52, "مفردات: التكنولوجيا والابتكار", [
  ["L’innovation", "ابتكار"],
  ["L’invention", "اختراع"],
  ["La découverte", "اكتشاف"],
  ["L’appareil", "جهاز"],
  ["De pointe", "رائد"],
  ["La mise à jour", "تحديث"],
  ["Obsolète", "متقادم"],
  ["Le prototype", "نموذج أولي"]
], [
  ["هذه تقنية رائدة.", "C’est une technologie de pointe."],
  ["الجهاز يحتاج إلى تحديث.", "L’appareil a besoin d’une mise à jour."],
  ["الاختراع مذهل.", "L’invention est étonnante."],
  ["الأساليب القديمة صارت متقادمة.", "Les anciennes méthodes sont devenues obsolètes."]
], [
  ["C’est une technologie ___.", ["fossile", "obsolète", "de pointe"], "de pointe", "رائدة."],
  ["L’appareil a besoin d’une ___.", ["découverte", "mise à jour", "invention"], "mise à jour", "تحديث."],
  ["« Obsolète » signifie:", ["رائد", "جديد", "متقادم"], "متقادم", "متقادم."],
  ["« Prototype » signifie:", ["نموذج أولي", "جهاز", "اختراع"], "نموذج أولي", "النموذج الأولي."]
]),

L(53, "مفردات: الإنترنت والتواصل الاجتماعي", [
  ["La plateforme", "منصة"],
  ["Viral", "فيروسي"],
  ["L’influenceur", "مؤثر"],
  ["Le contenu", "محتوى"],
  ["La vie privée", "خصوصية"],
  ["La cybersécurité", "أمن سيبراني"],
  ["L’empreinte numérique", "بصمة رقمية"],
  ["Téléverser", "يرفع"]
], [
  ["انتشر الفيديو بسرعة.", "La vidéo est devenue virale."],
  ["المؤثر مشهور.", "L’influenceur est célèbre."],
  ["الخصوصية مهمة.", "La vie privée est importante."],
  ["لدي بصمة رقمية.", "J’ai une empreinte numérique."]
], [
  ["La vidéo est devenue ___.", ["virale", "privée", "numérique"], "virale", "فيروسي."],
  ["La ___ privée est importante.", ["empreinte", "vie", "plateforme"], "vie", "الخصوصية."],
  ["« Influenceur » signifie:", ["مؤثر", "منصة", "محتوى"], "مؤثر", "المؤثر."],
  ["« Téléverser un fichier » signifie:", ["يرفع ملفاً", "يطبع ملفاً", "يحذف ملفاً"], "يرفع ملفاً", "يرفع."]
]),

L(54, "مفردات: الذكاء الاصطناعي", [
  ["L’intelligence artificielle", "ذكاء اصطناعي"],
  ["L’apprentissage automatique", "تعلم آلي"],
  ["L’algorithme", "خوارزمية"],
  ["Le robot", "روبوت"],
  ["L’automatisation", "أتمتة"],
  ["Les données", "بيانات"],
  ["La programmation", "برمجة"],
  ["Le chatbot", "روبوت محادثة"]
], [
  ["الذكاء الاصطناعي يتطور بسرعة.", "L’intelligence artificielle se développe rapidement."],
  ["الخوارزمية تحلل البيانات.", "L’algorithme analyse les données."],
  ["الروبوتات تعمل في المصانع.", "Les robots travaillent dans les usines."],
  ["الأتمتة توفر الوقت.", "L’automatisation fait gagner du temps."]
], [
  ["L’___ analyse les données.", ["programmation", "algorithme", "robot"], "algorithme", "الخوارزمية."],
  ["L’automatisation fait ___ du temps.", ["gagner", "gaspiller", "perdre"], "gagner", "توفر."],
  ["« Données » signifie:", ["برامج", "روبوتات", "بيانات"], "بيانات", "البيانات."],
  ["« Apprentissage automatique » signifie:", ["تعلم آلي", "برمجة", "أتمتة"], "تعلم آلي", "التعلم الآلي."]
]),

L(55, "مفردات: السفر والسياحة", [
  ["La destination", "وجهة"],
  ["L’itinéraire", "خطة رحلة"],
  ["L’hébergement", "إقامة"],
  ["Les visites touristiques", "جولات سياحية"],
  ["Le souvenir", "تذكار"],
  ["L’attraction touristique", "معلم سياحي"],
  ["Le voyage organisé", "رحلة منظمة"],
  ["L’assurance voyage", "تأمين سفر"]
], [
  ["ما وجهتك؟", "Quelle est ta destination ?"],
  ["أحتاج إلى خطة رحلة.", "J’ai besoin d’un itinéraire."],
  ["الإقامة جيدة.", "L’hébergement est bon."],
  ["أحب المأكولات المحلية.", "J’adore la cuisine locale."]
], [
  ["Quelle est ta ___ ?", ["hébergement", "destination", "assurance"], "destination", "الوجهة."],
  ["J’ai besoin d’un ___.", ["itinéraire", "hébergement", "souvenir"], "itinéraire", "خطة الرحلة."],
  ["« Hébergement » signifie:", ["وجهة", "تذكار", "إقامة"], "إقامة", "الإقامة."],
  ["« Souvenir » (objet) signifie:", ["فندق", "تذكار", "رحلة"], "تذكار", "التذكار."]
]),

L(56, "مفردات: النقل والمرور", [
  ["L’embouteillage", "زحام مروري"],
  ["L’heure de pointe", "ساعة الذروة"],
  ["Les transports en commun", "نقل عام"],
  ["Le tarif", "أجرة"],
  ["Le piéton", "مشاة"],
  ["Le cycliste", "راكب دراجة"],
  ["La voie", "مسار"],
  ["L’autoroute", "طريق سريع"]
], [
  ["الزحام المروري فظيع.", "L’embouteillage est terrible."],
  ["أستخدم النقل العام.", "Je prends les transports en commun."],
  ["ساعة الذروة مزدحمة.", "L’heure de pointe est bondée."],
  ["هناك إشارة مرور.", "Il y a un feu rouge."]
], [
  ["L’___ est terrible aujourd’hui.", ["tarif", "voie", "embouteillage"], "embouteillage", "الزحام."],
  ["Je prends les transports en ___.", ["piétons", "public", "commun"], "commun", "النقل العام."],
  ["« Tarif » signifie:", ["مسار", "أجرة", "زحام"], "أجرة", "الأجرة."],
  ["« Piéton » signifie:", ["راكب دراجة", "سائق", "مشاة"], "مشاة", "المشاة."]
]),

L(57, "مفردات: السكن", [
  ["Le loyer", "إيجار"],
  ["Le prêt immobilier", "رهن عقاري"],
  ["Le propriétaire", "مالك"],
  ["Le locataire", "مستأجر"],
  ["Le bail", "عقد إيجار"],
  ["Les charges", "مصاريف / خدمات"],
  ["Meublé", "مفروش"],
  ["La caution", "وديعة"]
], [
  ["أدفع الإيجار شهرياً.", "Je paie le loyer chaque mois."],
  ["المالك لطيف.", "Le propriétaire est gentil."],
  ["الشقة مفروشة.", "L’appartement est meublé."],
  ["أحتاج إلى وديعة.", "Il faut une caution."]
], [
  ["Je paie le ___ chaque mois.", ["loyer", "bail", "locataire"], "loyer", "الإيجار."],
  ["L’appartement est ___.", ["vide", "loué seul", "meublé"], "meublé", "مفروش."],
  ["« Prêt immobilier » signifie:", ["وديعة", "إيجار", "رهن عقاري"], "رهن عقاري", "الرهن."],
  ["« Locataire » signifie:", ["مستأجر", "جار", "مالك"], "مستأجر", "المستأجر."]
]),

L(58, "مفردات: المال والبنوك", [
  ["Le compte", "حساب"],
  ["Le taux d’intérêt", "سعر الفائدة"],
  ["Le prêt", "قرض"],
  ["La devise", "عملة"],
  ["Le taux de change", "سعر صرف"],
  ["Le virement", "تحويل مصرفي"],
  ["Retirer", "يسحب"],
  ["Déposer", "يودع"]
], [
  ["أريد فتح حساب.", "Je voudrais ouvrir un compte."],
  ["ما سعر الفائدة؟", "Quel est le taux d’intérêt ?"],
  ["أحتاج إلى قرض.", "J’ai besoin d’un prêt."],
  ["أريد إجراء تحويل.", "Je veux faire un virement."]
], [
  ["Je voudrais ouvrir un ___.", ["virement", "compte", "prêt"], "compte", "حساب."],
  ["Le ___ d’intérêt est bas.", ["compte", "change", "taux"], "taux", "سعر الفائدة."],
  ["« Retirer » (de l’argent) signifie:", ["يحول", "يسحب", "يودع"], "يسحب", "يسحب."],
  ["« Devise » signifie:", ["قرض", "رصيد", "عملة"], "عملة", "العملة."]
]),

L(59, "مفردات: التسوق والاستهلاك", [
  ["Le consommateur", "مستهلك"],
  ["La marque", "ماركة"],
  ["La remise", "خصم"],
  ["La bonne affaire", "صفقة"],
  ["Le remboursement", "استرداد"],
  ["La garantie", "ضمان"],
  ["L’achat", "شراء"],
  ["La carte de fidélité", "بطاقة ولاء"]
], [
  ["المستهلك يشتري كثيراً.", "Le consommateur achète beaucoup."],
  ["هذه ماركة مشهورة.", "C’est une marque célèbre."],
  ["كانت صفقة رابحة.", "C’était une bonne affaire."],
  ["أريد استرداد أموالي.", "Je veux un remboursement."]
], [
  ["C’est une ___ célèbre.", ["carte", "marque", "garantie"], "marque", "الماركة."],
  ["C’était une bonne ___.", ["affaire", "achat", "remise"], "affaire", "صفقة."],
  ["« Consommateur » signifie:", ["بائع", "مستهلك", "ماركة"], "مستهلك", "المستهلك."],
  ["« Achat » signifie:", ["استرداد", "شراء", "بيع"], "شراء", "الشراء."]
]),

L(60, "مفردات: الإعلان", [
  ["La publicité", "إعلان"],
  ["Le spot", "إعلان تلفزيوني"],
  ["La campagne", "حملة"],
  ["Le slogan", "شعار"],
  ["Le public cible", "الجمهور المستهدف"],
  ["Le panneau d’affichage", "لوحة إعلانية"],
  ["Le sponsor", "راعٍ"],
  ["Promouvoir", "يروّج"]
], [
  ["الإعلان مشهور.", "La publicité est célèbre."],
  ["الحملة الإعلانية ناجحة.", "La campagne publicitaire est réussie."],
  ["الشعار جذاب.", "Le slogan est accrocheur."],
  ["الجمهور المستهدف شباب.", "Le public cible est jeune."]
], [
  ["La ___ publicitaire est réussie.", ["campagne", "sponsor", "slogan"], "campagne", "الحملة."],
  ["Le ___ est accrocheur.", ["slogan", "panneau", "public"], "slogan", "الشعار."],
  ["« Sponsor » signifie:", ["راعٍ", "شعار", "حملة"], "راعٍ", "الراعي."],
  ["« Promouvoir » signifie:", ["يشتري", "يروّج", "يلغي"], "يروّج", "يروّج."]
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_FR_B1.push(

L(61, "مفردات: الإعلام والأخبار", [
  ["Le titre", "عنوان رئيسي"],
  ["Le journaliste", "صحفي"],
  ["La diffusion", "بث"],
  ["Les médias", "وسائل الإعلام"],
  ["La couverture", "تغطية"],
  ["L’information de dernière minute", "خبر عاجل"],
  ["La source", "مصدر"],
  ["L’interview", "مقابلة"]
], [
  ["العنوان الرئيسي صادم.", "Le titre est choquant."],
  ["الصحفي يكتب مقالاً.", "Le journaliste écrit un article."],
  ["البث مباشر.", "La diffusion est en direct."],
  ["المصدر موثوق.", "La source est fiable."]
], [
  ["Le ___ est choquant.", ["journaliste", "titre", "article"], "titre", "العنوان."],
  ["La source est ___.", ["fiable", "diffusée", "titrée"], "fiable", "موثوق."],
  ["« En direct » signifie:", ["مباشر", "مسجل", "متأخر"], "مباشر", "مباشر."],
  ["« Médias » signifie:", ["صحف فقط", "وسائل الإعلام", "إعلانات"], "وسائل الإعلام", "الإعلام."]
]),

L(62, "مفردات: التلفزيون والبث", [
  ["La chaîne", "قناة"],
  ["Le service de streaming", "خدمة بث"],
  ["La série", "مسلسل"],
  ["L’épisode", "حلقة"],
  ["La saison", "موسم"],
  ["Le documentaire", "وثائقي"],
  ["La télé-réalité", "برنامج واقعي"],
  ["Les sous-titres", "ترجمة نصية"]
], [
  ["المسلسل رائع.", "La série est fantastique."],
  ["شاهدت الحلقة الأخيرة.", "J’ai regardé le dernier épisode."],
  ["الوثائقي مفيد.", "Le documentaire est utile."],
  ["أشاهد مع الترجمة.", "Je regarde avec les sous-titres."]
], [
  ["J’ai regardé le dernier ___.", ["saison", "série", "épisode"], "épisode", "الحلقة."],
  ["Le ___ est très utile.", ["documentaire", "canal", "réalité"], "documentaire", "الوثائقي."],
  ["« Saison » (d’une série) signifie:", ["موسم", "قناة", "حلقة"], "موسم", "موسم."],
  ["« Sous-titres » signifie:", ["دبلجة", "إعلان", "ترجمة نصية"], "ترجمة نصية", "الترجمة النصية."]
]),

L(63, "مفردات: السينما والأفلام", [
  ["L’intrigue", "حبكة"],
  ["Le personnage", "شخصية"],
  ["Le réalisateur", "مخرج"],
  ["La bande originale", "موسيقى تصويرية"],
  ["La suite", "جزء ثانٍ"],
  ["Les effets spéciaux", "مؤثرات خاصة"],
  ["La distribution", "طاقم الممثلين"],
  ["Le scénario", "سيناريو"]
], [
  ["الحبكة مثيرة.", "L’intrigue est captivante."],
  ["الشخصية الرئيسية رائعة.", "Le personnage principal est génial."],
  ["الموسيقى التصويرية جميلة.", "La bande originale est magnifique."],
  ["المخرج مشهور.", "Le réalisateur est célèbre."]
], [
  ["L’___ est captivante.", ["intrigue", "distribution", "suite"], "intrigue", "الحبكة."],
  ["La bande ___ est magnifique.", ["originale", "intrigue", "réalisée"], "originale", "الموسيقى التصويرية."],
  ["« Suite » (film) signifie:", ["إعلان", "جزء ثانٍ", "بداية"], "جزء ثانٍ", "الجزء الثاني."],
  ["« Distribution » (film) signifie:", ["طاقم الممثلين", "مخرج", "مؤثرات"], "طاقم الممثلين", "طاقم الممثلين."]
]),

L(64, "مفردات: الموسيقى والفنون", [
  ["Le genre", "نوع فني"],
  ["La mélodie", "لحن"],
  ["Les paroles", "كلمات الأغنية"],
  ["Le rythme", "إيقاع"],
  ["L’orchestre", "أوركسترا"],
  ["Le chef d’orchestre", "قائد أوركسترا"],
  ["L’exposition", "معرض"],
  ["Le chef-d’œuvre", "تحفة فنية"]
], [
  ["هذه الأغنية جميلة.", "Cette chanson est magnifique."],
  ["كلمات الأغنية رائعة.", "Les paroles sont splendides."],
  ["المعرض مثير للاهتمام.", "L’exposition est intéressante."],
  ["هذه المنحوتة تحفة فنية.", "Cette sculpture est un chef-d’œuvre."]
], [
  ["Les ___ de la chanson sont splendides.", ["paroles", "genres", "rythmes"], "paroles", "الكلمات."],
  ["Cette sculpture est un ___.", ["chef-d’œuvre", "rythme", "genre"], "chef-d’œuvre", "تحفة."],
  ["« Genre » (musical) signifie:", ["إيقاع", "نوع", "لحن"], "نوع", "النوع."],
  ["« Exposition » (art) signifie:", ["حفل", "معرض", "عرض مسرحي"], "معرض", "معرض."]
]),

L(65, "مفردات: الأدب والقراءة", [
  ["Le roman", "رواية"],
  ["La poésie", "شعر"],
  ["L’auteur", "مؤلف"],
  ["L’intrigue", "حبكة"],
  ["Le personnage", "شخصية"],
  ["La fiction", "أدب قصصي"],
  ["L’essai", "كتب غير أدبية"],
  ["La biographie", "سيرة"]
], [
  ["أقرأ رواية.", "Je lis un roman."],
  ["المؤلف مشهور.", "L’auteur est célèbre."],
  ["أحب الشعر.", "J’aime la poésie."],
  ["هذه السيرة الذاتية مؤثرة.", "Cette autobiographie est émouvante."]
], [
  ["Je lis un ___.", ["auteur", "roman", "essai vide"], "roman", "رواية."],
  ["L’___ est célèbre.", ["auteur", "intrigue", "poésie"], "auteur", "المؤلف."],
  ["« Fiction » signifie:", ["مقال", "شعر", "أدب قصصي"], "أدب قصصي", "الأدب القصصي."],
  ["« Biographie » signifie:", ["رواية", "سيرة", "شعر"], "سيرة", "السيرة."]
]),

L(66, "مفردات: الرياضة", [
  ["L’athlète", "رياضي"],
  ["Le championnat", "بطولة"],
  ["Le tournoi", "دورة"],
  ["L’arbitre", "حكم"],
  ["Le spectateur", "متفرج"],
  ["Le score", "نتيجة"],
  ["L’entraîneur", "مدرب"],
  ["La médaille", "ميدالية"]
], [
  ["الفريق فاز بالمباراة.", "L’équipe a gagné le match."],
  ["البطولة تبدأ غداً.", "Le championnat commence demain."],
  ["الحكم أعطى بطاقة حمراء.", "L’arbitre a donné un carton rouge."],
  ["فاز بالميدالية الذهبية.", "Il a gagné la médaille d’or."]
], [
  ["Le ___ commence demain.", ["championnat", "score", "spectateur"], "championnat", "البطولة."],
  ["L’___ a donné un carton rouge.", ["entraîneur", "arbitre", "athlète"], "arbitre", "الحكم."],
  ["« Spectateur » signifie:", ["متفرج", "مدرب", "لاعب"], "متفرج", "المتفرج."],
  ["« Score » signifie:", ["نتيجة", "ميدالية", "بطولة"], "نتيجة", "النتيجة."]
]),

L(67, "مفردات: الهوايات ووقت الفراغ", [
  ["Le passe-temps", "هواية"],
  ["La collection", "جمع المقتنيات"],
  ["La photographie", "تصوير"],
  ["Le jardinage", "بستنة"],
  ["Le tricot", "حياكة"],
  ["Les échecs", "شطرنج"],
  ["La randonnée", "مشي في الطبيعة"],
  ["La peinture", "رسم"]
], [
  ["هوايتي التصوير.", "Mon passe-temps, c’est la photographie."],
  ["أحب جمع الطوابع.", "J’adore collectionner les timbres."],
  ["البستنة مريحة.", "Le jardinage est relaxant."],
  ["ألعب الشطرنج كل مساء.", "Je joue aux échecs chaque soir."]
], [
  ["Mon ___ préféré, c’est la photographie.", ["passe-temps", "devoir", "travail"], "passe-temps", "الهواية."],
  ["J’adore ___ les timbres.", ["collection", "collectionné", "collectionner"], "collectionner", "مصدر بعد adorer."],
  ["« Randonnée » signifie:", ["صيد", "مشي في الطبيعة", "سباحة"], "مشي في الطبيعة", "المشي في الطبيعة."],
  ["« Échecs » signifie:", ["كرة", "ورق", "شطرنج"], "شطرنج", "الشطرنج."]
]),

L(68, "مفردات: الطعام والطبخ", [
  ["La recette", "وصفة"],
  ["L’ingrédient", "مكوّن"],
  ["La cuisine", "مطبخ / طعام"],
  ["Griller", "يشوي"],
  ["Rôtir", "يحمّر في الفرن"],
  ["Bouillir", "يغلي"],
  ["Frire", "يقلي"],
  ["L’assaisonnement", "توابل"]
], [
  ["الوصفة سهلة.", "La recette est facile."],
  ["ما هي المكونات؟", "Quels sont les ingrédients ?"],
  ["الطعام لذيذ.", "Le plat est délicieux."],
  ["أحب المطبخ الفرنسي.", "J’adore la cuisine française."]
], [
  ["La ___ est facile.", ["grille", "recette", "cuisine"], "recette", "الوصفة."],
  ["Le plat est ___.", ["délicieux", "cuisiner", "ingrédient"], "délicieux", "لذيذ."],
  ["« Cuisine » (type de plats) signifie:", ["وصفة", "مكون", "مطبخ"], "مطبخ", "المطبخ."],
  ["« Assaisonnement » signifie:", ["توابل", "وصفة", "مكون"], "توابل", "التتبيل."]
]),

L(69, "مفردات: المطاعم والأكل في الخارج", [
  ["La réservation", "حجز"],
  ["La carte", "قائمة"],
  ["Le serveur", "نادل"],
  ["L’addition", "فاتورة"],
  ["Le pourboire", "بقشيش"],
  ["L’entrée", "مقبلات"],
  ["Le plat principal", "الطبق الرئيسي"],
  ["À emporter", "للأخذ"]
], [
  ["لدي حجز.", "J’ai une réservation."],
  ["القائمة متنوعة.", "La carte est variée."],
  ["أريد الفاتورة.", "Je voudrais l’addition."],
  ["سأطلب طبقاً رئيسياً.", "Je prendrai un plat principal."]
], [
  ["J’ai une ___ pour deux.", ["addition", "réservation", "entrée"], "réservation", "حجز."],
  ["Je voudrais l’___, s’il vous plaît.", ["addition", "carte", "entrée"], "addition", "الفاتورة."],
  ["« Pourboire » signifie:", ["حجز", "بقشيش", "فاتورة"], "بقشيش", "البقشيش."],
  ["« À emporter » signifie:", ["للأكل هنا", "للأخذ", "محجوز"], "للأخذ", "للأخذ."]
]),

L(70, "مفردات: الثقافة والتقاليد", [
  ["La culture", "ثقافة"],
  ["La coutume", "عرف"],
  ["La tradition", "تقليد"],
  ["Le patrimoine", "تراث"],
  ["La croyance", "معتقد"],
  ["La fête", "مهرجان / عيد"],
  ["Le folklore", "فلكلور"],
  ["Le rite", "طقس"]
], [
  ["الثقافة العربية غنية.", "La culture arabe est riche."],
  ["هذا تقليد قديم.", "C’est une vieille tradition."],
  ["التراث مهم.", "Le patrimoine est important."],
  ["نحتفل بهذا العيد كل عام.", "Nous célébrons cette fête chaque année."]
], [
  ["La ___ arabe est riche.", ["culture", "coutume", "croyance"], "culture", "الثقافة."],
  ["C’est une vieille ___.", ["fête", "patrimoine", "tradition"], "tradition", "تقليد."],
  ["« Patrimoine » signifie:", ["ثقافة", "تراث", "تقليد"], "تراث", "التراث."],
  ["« Rite » signifie:", ["عيد", "طقس", "عرف"], "طقس", "الطقس."]
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_FR_B1.push(

L(71, "مفردات: الأعياد والاحتفالات", [
  ["Célébrer", "يحتفل"],
  ["L’anniversaire de mariage", "ذكرى زواج"],
  ["La cérémonie", "حفل"],
  ["Le défilé", "استعراض"],
  ["Le feu d’artifice", "ألعاب نارية"],
  ["Les décorations", "زينة"],
  ["Le cadeau", "هدية"],
  ["L’invité", "ضيف"]
], [
  ["نحتفل بالعيد.", "Nous célébrons la fête."],
  ["الحفل رائع.", "La cérémonie est splendide."],
  ["هناك ألعاب نارية.", "Il y a un feu d’artifice."],
  ["الهدايا جميلة.", "Les cadeaux sont beaux."]
], [
  ["Nous ___ le Nouvel An.", ["célébrer", "célèbre", "célébrons"], "célébrons", "مع nous."],
  ["Il y a un ___ d’artifice.", ["jeu", "cadeau", "feu"], "feu", "الألعاب النارية."],
  ["« Défilé » signifie:", ["استعراض", "حفل", "هدية"], "استعراض", "الاستعراض."],
  ["« Invité » signifie:", ["هدية", "زينة", "ضيف"], "ضيف", "الضيف."]
]),

L(72, "مفردات: العلاقات الأسرية", [
  ["Le parent éloigné", "قريب بعيد"],
  ["Le frère ou la sœur", "شقيق / شقيقة"],
  ["Les beaux-parents", "أهل الزوج / الزوجة"],
  ["La génération", "جيل"],
  ["L’éducation", "تربية"],
  ["La famille nucléaire", "أسرة نووية"],
  ["La famille élargie", "أسرة ممتدة"],
  ["L’ancêtre", "سلف"]
], [
  ["عائلتي كبيرة.", "Ma famille est grande."],
  ["لدي ثلاثة إخوة وأخوات.", "J’ai trois frères et sœurs."],
  ["جدي من الجيل الأكبر.", "Mon grand-père est de la génération précédente."],
  ["تربيتي كانت صارمة.", "Mon éducation était stricte."]
], [
  ["Mon ___ était stricte.", ["génération", "éducation", "ancêtre"], "éducation", "التربية."],
  ["Mes ___ habitent près de chez nous.", ["ancêtres", "beaux-parents", "générations"], "beaux-parents", "أهل الزوجة."],
  ["« Ancêtre » signifie:", ["حفيد", "سلف", "عم"], "سلف", "السلف."],
  ["« Famille élargie » signifie:", ["أسرة ممتدة", "عائلة صغيرة", "أسرة نووية"], "أسرة ممتدة", "الأسرة الممتدة."]
]),

L(73, "مفردات: الصداقة", [
  ["L’amitié", "صداقة"],
  ["Loyal", "مخلص"],
  ["Fiable", "موثوق"],
  ["Solidaire", "داعم"],
  ["Le compagnon", "رفيق"],
  ["La connaissance", "معرفة"],
  ["Le lien", "رابطة"],
  ["Rester en contact", "يبقى على تواصل"]
], [
  ["الصداقة كنز.", "L’amitié est un trésor."],
  ["صديقي مخلص.", "Mon ami est loyal."],
  ["نحن دائماً على تواصل.", "Nous restons toujours en contact."],
  ["تشاجرنا ثم تصالحنا.", "Nous nous sommes disputés puis réconciliés."]
], [
  ["L’amitié est un ___.", ["compagnon", "lien", "trésor"], "trésor", "كنز."],
  ["Mon ami est ___.", ["connaissance", "loyal", "lien"], "loyal", "مخلص."],
  ["« Connaissance » (personne) signifie:", ["رفيق", "صديق مقرب", "معرفة"], "معرفة", "المعرفة."],
  ["« Se disputer » signifie:", ["يتكلم", "يتصالح", "يتشاجر"], "يتشاجر", "يتشاجر."]
]),

L(74, "مفردات: الحب والزواج", [
  ["La relation", "علاقة"],
  ["Le rendez-vous", "موعد غرامي"],
  ["Les fiançailles", "خطوبة"],
  ["Le mariage", "زواج"],
  ["Le divorce", "طلاق"],
  ["Le couple", "زوجان"],
  ["Le conjoint", "زوج / زوجة"],
  ["Le partenaire", "شريك"]
], [
  ["علاقتنا قوية.", "Notre relation est solide."],
  ["خطوبتنا في الصيف.", "Nos fiançailles sont en été."],
  ["الزفاف في يونيو.", "Le mariage est en juin."],
  ["هما زوجان سعيدان.", "Ils forment un couple heureux."]
], [
  ["Notre ___ est solide.", ["conjoint", "divorce", "relation"], "relation", "علاقتنا."],
  ["Le ___ est en juin.", ["mariage", "rendez-vous", "divorce"], "mariage", "الزفاف."],
  ["« Fiançailles » signifie:", ["طلاق", "خطوبة", "زواج"], "خطوبة", "الخطوبة."],
  ["« Conjoint » signifie:", ["خطيب", "زوج / زوجة", "شريك"], "زوج / زوجة", "الزوج."]
]),

L(75, "مفردات: المشاعر", [
  ["Excité", "متحمس"],
  ["Nerveux", "متوتر"],
  ["Anxieux", "قلق"],
  ["Déçu", "محبط"],
  ["Reconnaissant", "ممتن"],
  ["Jaloux", "غيور"],
  ["Gêné", "محرج"],
  ["Soulagé", "مرتاح"]
], [
  ["أنا متحمس للرحلة.", "Je suis excité par le voyage."],
  ["أشعر بالقلق.", "Je me sens anxieux."],
  ["أنا ممتن لمساعدتك.", "Je te suis reconnaissant pour ton aide."],
  ["شعرت بالإحراج.", "Je me suis senti gêné."]
], [
  ["Je suis ___ par le voyage.", ["excité", "jaloux", "soulagé"], "excité", "متحمس."],
  ["Je te suis ___ pour ton aide.", ["reconnaissant", "nerveux", "jaloux"], "reconnaissant", "ممتن."],
  ["« Soulagé » signifie:", ["قلق", "محبط", "مرتاح"], "مرتاح", "مرتاح."],
  ["« Gêné » signifie:", ["هادئ", "فخور", "محرج"], "محرج", "محرج."]
]),

L(76, "مفردات: الشخصية والطبع", [
  ["Sociable", "اجتماعي"],
  ["Introverti", "انطوائي"],
  ["Ambitieux", "طموح"],
  ["Fiable", "موثوق"],
  ["Honnête", "صادق"],
  ["Généreux", "كريم"],
  ["Patient", "صبور"],
  ["Têtu", "عنيد"]
], [
  ["هو شخص اجتماعي.", "C’est une personne sociable."],
  ["هي طموحة جداً.", "Elle est très ambitieuse."],
  ["صديقي موثوق.", "Mon ami est fiable."],
  ["هو متفائل دائماً.", "Il est toujours optimiste."]
], [
  ["Il est ___ et aime être avec les autres.", ["sociable", "têtu", "introverti"], "sociable", "اجتماعي."],
  ["Elle veut réussir sa carrière : elle est ___.", ["paresseuse", "ambitieuse", "timide"], "ambitieuse", "طموحة."],
  ["« Têtu » signifie:", ["عنيد", "صبور", "كريم"], "عنيد", "عنيد."],
  ["Le contraire de « pessimiste »:", ["têtu", "optimiste", "honnête"], "optimiste", "متفائل."]
]),

L(77, "مفردات: المظهر والموضة", [
  ["À la mode", "عصري"],
  ["Élégant", "أنيق"],
  ["Décontracté", "غير رسمي"],
  ["Formel", "رسمي"],
  ["Tendance", "رائج"],
  ["Les vêtements", "ملابس"],
  ["L’accessoire", "إكسسوار"],
  ["Soigné", "مهندم"]
], [
  ["ملابسه أنيقة.", "Ses vêtements sont élégants."],
  ["الزي غير رسمي.", "La tenue est décontractée."],
  ["هو دائماً مهندم.", "Il est toujours soigné."],
  ["الموضة تتغير.", "La mode change."]
], [
  ["Ses vêtements sont ___.", ["élégant", "élégance", "élégants"], "élégants", "جمع."],
  ["Pour un dîner formel, il faut une tenue ___.", ["sportive", "décontractée", "formelle"], "formelle", "رسمي."],
  ["« Accessoire » signifie:", ["مقاس", "إكسسوار", "لون"], "إكسسوار", "الإكسسوار."],
  ["« Tendance » signifie:", ["رائج", "رسمي", "قديم"], "رائج", "رائج."]
]),

L(78, "مفردات: المدينة مقابل الريف", [
  ["Urbain", "حضري"],
  ["Rural", "ريفي"],
  ["La campagne", "ريف"],
  ["La banlieue", "ضاحية"],
  ["Le centre-ville", "وسط المدينة"],
  ["Les trajets quotidiens", "التنقل اليومي"],
  ["Calme", "هادئ"],
  ["Les services", "خدمات"]
], [
  ["الحياة في المدينة مزدحمة.", "La vie urbaine est trépidante."],
  ["الريف هادئ.", "La campagne est calme."],
  ["أتنقل يومياً للعمل.", "Je fais le trajet tous les jours pour aller au travail."],
  ["المدينة فيها خدمات أكثر.", "La ville offre plus de services."]
], [
  ["La vie ___ est trépidante.", ["rurale", "urbaine", "calme"], "urbaine", "حضرية."],
  ["La ___ est calme.", ["banlieue seule", "métropole", "campagne"], "campagne", "الريف."],
  ["« Rural » signifie:", ["ضاحية", "ريفي", "حضري"], "ريفي", "ريفي."],
  ["« Banlieue » signifie:", ["وسط", "قرية", "ضاحية"], "ضاحية", "الضاحية."]
]),

L(79, "مفردات: الحي والمجتمع", [
  ["Le quartier", "حي"],
  ["La communauté", "مجتمع محلي"],
  ["Le résident", "مقيم"],
  ["Local", "محلي"],
  ["Le bénévole", "متطوع"],
  ["L’association", "جمعية"],
  ["L’événement", "حدث"],
  ["Participer", "يشارك"]
], [
  ["الحي هادئ.", "Le quartier est calme."],
  ["أنا متطوع.", "Je suis bénévole."],
  ["نشارك في الفعاليات.", "Nous participons aux événements."],
  ["أتفاهم مع جيراني.", "Je m’entends bien avec mes voisins."]
], [
  ["Le ___ est calme.", ["événement", "résident", "quartier"], "quartier", "الحي."],
  ["Nous ___ aux événements du quartier.", ["participer", "participons", "participe"], "participons", "نشارك."],
  ["« Résident » signifie:", ["مالك", "زائر", "مقيم"], "مقيم", "المقيم."],
  ["« S’entendre bien » signifie:", ["يتشاجر", "يغادر", "يتفاهم"], "يتفاهم", "يتفاهم."]
]),

L(80, "مفردات: الجريمة والقانون", [
  ["Le crime", "جريمة"],
  ["Le criminel", "مجرم"],
  ["Le vol", "سرقة"],
  ["Le braquage", "سطو"],
  ["Le meurtre", "قتل"],
  ["La peine", "عقوبة"],
  ["Le tribunal", "محكمة"],
  ["L’avocat", "محامٍ"]
], [
  ["الجريمة تزداد.", "La criminalité augmente."],
  ["الشرطة تحقق.", "La police enquête."],
  ["أصدرت المحكمة الحكم.", "Le tribunal a rendu son jugement."],
  ["المحامي يدافع عن موكله.", "L’avocat défend son client."]
], [
  ["La ___ augmente.", ["peine", "criminalité", "défense"], "criminalité", "الجريمة."],
  ["L’___ défend son client.", ["juge", "criminel", "avocat"], "avocat", "المحامي."],
  ["« Peine » (justice) signifie:", ["محكمة", "سرقة", "عقوبة"], "عقوبة", "العقوبة."],
  ["« Braquage » signifie:", ["قتل", "سطو", "حكم"], "سطو", "السطو."]
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_FR_B1.push(

L(81, "مفردات: السياسة والحكومة", [
  ["Le gouvernement", "حكومة"],
  ["Les élections", "انتخابات"],
  ["Le vote", "تصويت"],
  ["Le parlement", "برلمان"],
  ["Le président", "رئيس"],
  ["Le ministre", "وزير"],
  ["La politique", "سياسة"],
  ["La démocratie", "ديمقراطية"]
], [
  ["أعلنت الحكومة سياسة جديدة.", "Le gouvernement a annoncé une nouvelle politique."],
  ["الانتخابات الشهر القادم.", "Les élections ont lieu le mois prochain."],
  ["الرئيس زار البلاد.", "Le président a visité le pays."],
  ["المواطنون يصوتون.", "Les citoyens votent."]
], [
  ["Les ___ ont lieu le mois prochain.", ["élections", "lois", "réformes"], "élections", "الانتخابات."],
  ["Le ___ a annoncé une réforme.", ["vote", "gouvernement", "citoyen"], "gouvernement", "الحكومة."],
  ["« Parlement » signifie:", ["وزير", "برلمان", "حكومة"], "برلمان", "البرلمان."],
  ["« Démocratie » signifie:", ["ديكتاتورية", "حكومة", "ديمقراطية"], "ديمقراطية", "الديمقراطية."]
]),

L(82, "مفردات: المجتمع والقضايا الاجتماعية", [
  ["La société", "مجتمع"],
  ["L’inégalité", "عدم مساواة"],
  ["La pauvreté", "فقر"],
  ["La discrimination", "تمييز"],
  ["La diversité", "تنوع"],
  ["L’inclusion", "شمول"],
  ["La justice", "عدالة"],
  ["Les droits de l’homme", "حقوق الإنسان"]
], [
  ["المساواة مهمة.", "L’égalité est importante."],
  ["الفقر مشكلة.", "La pauvreté est un problème."],
  ["التمييز غير مقبول.", "La discrimination est inacceptable."],
  ["التنوع قوة.", "La diversité est une force."]
], [
  ["La ___ est un problème grave.", ["diversité", "justice", "pauvreté"], "pauvreté", "الفقر."],
  ["La discrimination est ___.", ["inclusive", "utile", "inacceptable"], "inacceptable", "غير مقبول."],
  ["« Inégalité » signifie:", ["عدم مساواة", "عدالة", "تنوع"], "عدم مساواة", "عدم المساواة."],
  ["« Droits de l’homme » signifie:", ["حقوق الإنسان", "عقوبات", "قوانين"], "حقوق الإنسان", "حقوق الإنسان."]
]),

L(83, "مفردات: التطوع والعمل الخيري", [
  ["Le bénévolat", "تطوع"],
  ["La charité", "عمل خيري"],
  ["Le don", "تبرع"],
  ["La collecte de fonds", "جمع تبرعات"],
  ["À but non lucratif", "غير ربحي"],
  ["Le service communautaire", "خدمة مجتمعية"],
  ["Contribuer", "يساهم"],
  ["La sensibilisation", "توعية"]
], [
  ["أنا أتطوع.", "Je fais du bénévolat."],
  ["تبرعنا للجمعية الخيرية.", "Nous avons fait un don à l’association."],
  ["ننظم حملة لجمع التبرعات.", "Nous organisons une collecte de fonds."],
  ["أساهم في خدمة المجتمع.", "Je contribue à la communauté."]
], [
  ["Je fais du ___ chaque samedi.", ["don", "lucre", "bénévolat"], "bénévolat", "تطوع."],
  ["Nous avons fait un ___.", ["collecte", "service", "don"], "don", "تبرع."],
  ["« Charité » signifie:", ["حملة", "عمل خيري", "تبرع"], "عمل خيري", "العمل الخيري."],
  ["« Sensibilisation » signifie:", ["توعية", "تبرع", "مساعدة"], "توعية", "التوعية."]
]),

L(84, "مفردات: العلوم والبحث", [
  ["La recherche", "بحث"],
  ["L’expérience", "تجربة علمية"],
  ["L’hypothèse", "فرضية"],
  ["La preuve", "دليل"],
  ["La théorie", "نظرية"],
  ["La découverte", "اكتشاف"],
  ["Le laboratoire", "مختبر"],
  ["Les résultats", "نتائج"]
], [
  ["نجري بحثاً علمياً.", "Nous menons une recherche scientifique."],
  ["نجحت التجربة.", "L’expérience a réussi."],
  ["النظرية مثبتة.", "La théorie est démontrée."],
  ["الاكتشاف مذهل.", "La découverte est extraordinaire."]
], [
  ["Nous menons une ___.", ["découverte", "hypothèse", "recherche"], "recherche", "بحث."],
  ["L’___ a réussi.", ["hypothèse", "expérience", "théorie"], "expérience", "التجربة."],
  ["« Hypothèse » signifie:", ["نظرية", "فرضية", "دليل"], "فرضية", "الفرضية."],
  ["« Preuve » signifie:", ["امتحان", "محاولة", "دليل"], "دليل", "الدليل."]
]),

L(85, "مفردات: الفضاء والاستكشاف", [
  ["L’espace", "فضاء"],
  ["L’univers", "كون"],
  ["La planète", "كوكب"],
  ["La galaxie", "مجرة"],
  ["L’astronaute", "رائد فضاء"],
  ["Le satellite", "قمر صناعي"],
  ["Le vaisseau spatial", "مركبة فضائية"],
  ["L’orbite", "مدار"]
], [
  ["الفضاء واسع.", "L’espace est immense."],
  ["رواد الفضاء يعملون.", "Les astronautes travaillent."],
  ["القمر تابع للأرض.", "La Lune est le satellite de la Terre."],
  ["الإطلاق نجح.", "Le lancement a réussi."]
], [
  ["L’___ est immense.", ["orbite", "espace", "satellite"], "espace", "الفضاء."],
  ["Le ___ a réussi.", ["lancement", "planète", "astronaute"], "lancement", "الإطلاق."],
  ["« Astronaute » signifie:", ["رائد فضاء", "مجرة", "كوكب"], "رائد فضاء", "رائد الفضاء."],
  ["« Galaxie » signifie:", ["مجرة", "كون", "مدار"], "مجرة", "المجرة."]
]),

L(86, "مفردات: التاريخ والماضي", [
  ["Ancien", "قديم"],
  ["Médiéval", "قروسطي"],
  ["Moderne", "حديث"],
  ["La révolution", "ثورة"],
  ["L’empire", "إمبراطورية"],
  ["La civilisation", "حضارة"],
  ["Le siècle", "قرن"],
  ["L’archéologie", "علم الآثار"]
], [
  ["مصر القديمة كانت عظيمة.", "L’Égypte ancienne était grande."],
  ["غيّرت الثورة التاريخ.", "La révolution a changé l’histoire."],
  ["الإمبراطورية الرومانية كانت واسعة.", "L’Empire romain était vaste."],
  ["علم الآثار يكتشف الماضي.", "L’archéologie découvre le passé."]
], [
  ["L’___ Égypte était grande.", ["ancienne", "médiévale", "moderne"], "ancienne", "القديمة."],
  ["L’___ romain était vaste.", ["siècle", "révolution", "Empire"], "Empire", "الإمبراطورية."],
  ["« Médiéval » signifie:", ["قديم", "قروسطي", "حديث"], "قروسطي", "قروسطي."],
  ["« Civilisation » signifie:", ["حضارة", "ثورة", "قرن"], "حضارة", "الحضارة."]
]),

L(87, "مفردات: اللغات والتواصل", [
  ["Courant", "طليق"],
  ["Bilingue", "ثنائي اللغة"],
  ["Natif", "ناطق أصلي"],
  ["L’accent", "لكنة"],
  ["Le dialecte", "لهجة"],
  ["Traduire", "يترجم"],
  ["Interpréter", "يترجم شفهياً"],
  ["La langue étrangère", "لغة أجنبية"]
], [
  ["أتحدث الإنجليزية بطلاقة.", "Je parle couramment anglais."],
  ["هو ثنائي اللغة.", "Il est bilingue."],
  ["الترجمة صعبة.", "Traduire est difficile."],
  ["أحتاج إلى مترجم شفهي.", "J’ai besoin d’un interprète."]
], [
  ["Je parle ___ anglais.", ["couramment", "bilingue", "dialecte"], "couramment", "بطلاقة."],
  ["Il est ___ : il parle deux langues depuis l’enfance.", ["courant", "étranger", "bilingue"], "bilingue", "ثنائي اللغة."],
  ["« Accent » signifie:", ["لكنة", "لهجة", "لغة"], "لكنة", "اللكنة."],
  ["« Langue maternelle » signifie:", ["لهجة", "لغة أجنبية", "لغة الأم"], "لغة الأم", "لغة الأم."]
]),

L(88, "مفردات: إدارة الوقت", [
  ["L’échéance", "موعد نهائي"],
  ["La priorité", "أولوية"],
  ["Faire plusieurs choses à la fois", "تعدد المهام"],
  ["Procrastiner", "يؤجل"],
  ["L’emploi du temps", "جدول"],
  ["L’agenda", "أجندة"],
  ["Efficace", "فعال"],
  ["Se concentrer", "يركز"]
], [
  ["يجب أن ترتب أولوياتك.", "Tu dois établir tes priorités."],
  ["لا تؤجل.", "Ne procrastine pas."],
  ["جدولي مزدحم.", "Mon emploi du temps est chargé."],
  ["أحتاج إلى التركيز.", "J’ai besoin de me concentrer."]
], [
  ["Tu dois établir tes ___.", ["agendas", "échéances vides", "priorités"], "priorités", "الأولويات."],
  ["Ne ___ pas le travail !", ["concentre", "organise", "procrastine"], "procrastine", "لا تؤجل."],
  ["« Efficace » signifie:", ["مشغول", "متأخر", "فعال"], "فعال", "فعال."],
  ["« Se concentrer » signifie:", ["يرتاح", "يركز", "يؤجل"], "يركز", "يركز."]
]),

L(89, "مفردات: القرارات والاختيارات", [
  ["Décider", "يقرر"],
  ["Le choix", "خيار"],
  ["L’option", "خيار متاح"],
  ["L’alternative", "بديل"],
  ["Évaluer", "يقيّم"],
  ["Peser le pour et le contre", "يوازن"],
  ["La conséquence", "نتيجة"],
  ["Le dilemme", "معضلة"]
], [
  ["اتخذت قراري.", "J’ai pris ma décision."],
  ["لدي خياران.", "J’ai deux options."],
  ["أفكر في البدائل.", "J’étudie les alternatives."],
  ["أحتاج وقتاً لأقرر.", "J’ai besoin de temps pour décider."]
], [
  ["J’ai pris ma ___.", ["alternative", "conséquence", "décision"], "décision", "قراري."],
  ["J’ai deux ___.", ["décisions", "options", "dilemmes"], "options", "خياران."],
  ["« Dilemme » signifie:", ["قرار", "خيار", "معضلة"], "معضلة", "المعضلة."],
  ["« Conséquence » signifie:", ["خيار", "بديل", "نتيجة"], "نتيجة", "النتيجة."]
]),

L(90, "مفردات: النجاح والفشل", [
  ["Réussir", "ينجح"],
  ["Atteindre", "يحقق"],
  ["Accomplir", "ينجز"],
  ["L’objectif", "هدف"],
  ["L’ambition", "طموح"],
  ["L’échec", "فشل"],
  ["Surmonter", "يتغلب على"],
  ["La persévérance", "مثابرة"]
], [
  ["نجحت في الامتحان.", "J’ai réussi l’examen."],
  ["حققت هدفي.", "J’ai atteint mon objectif."],
  ["تغلبنا على الصعوبات.", "Nous avons surmonté les difficultés."],
  ["المثابرة مهمة.", "La persévérance est importante."]
], [
  ["J’ai ___ mon objectif.", ["échoué", "surmonté", "atteint"], "atteint", "حققت."],
  ["La ___ est importante.", ["persévérance", "renonciation", "défaite"], "persévérance", "المثابرة."],
  ["« Échec » signifie:", ["هدف", "نجاح", "فشل"], "فشل", "الفشل."],
  ["« Surmonter » (une difficulté) signifie:", ["يتجاهل", "يسبب", "يتغلب على"], "يتغلب على", "يتغلب."]
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_FR_B1.push(

L(91, "إبداء الرأي والاتفاق والاختلاف", [
  ["À mon avis", "في رأيي"],
  ["Je crois que", "أعتقد أن"],
  ["Personnellement", "شخصياً"],
  ["De mon point de vue", "من وجهة نظري"],
  ["Je suis d’accord", "أوافق"],
  ["Je ne suis pas d’accord", "لا أوافق"],
  ["Je comprends ton point de vue", "أفهم وجهة نظرك"],
  ["Exactement", "بالضبط"]
], [
  ["في رأيي هذا أفضل.", "À mon avis, c’est mieux."],
  ["أعتقد أنك على حق.", "Je crois que tu as raison."],
  ["شخصياً لا أوافق.", "Personnellement, je ne suis pas d’accord."],
  ["أفهم وجهة نظرك لكنني أرى غير ذلك.", "Je comprends ton point de vue, mais je pense autrement."]
], [
  ["___ mon avis, c’est mieux.", ["De", "À", "En"], "À", "à mon avis."],
  ["Je crois que tu ___ raison.", ["auras", "as", "aies"], "as", "crois que + indicatif."],
  ["« De mon point de vue » signifie:", ["ضدي", "من وجهة نظري", "من أجلي"], "من وجهة نظري", "من وجهة نظري."],
  ["Pour dire « بالضبط »:", ["Dommage", "Je ne crois pas", "Exactement"], "Exactement", "بالضبط."]
]),

L(92, "الاقتراحات والتوصيات", [
  ["Suggérer", "يقترح"],
  ["Conseiller", "ينصح / يوصي"],
  ["Que dirais-tu de", "ما رأيك في"],
  ["Pourquoi ne pas", "لمَ لا"],
  ["Allons", "هيا نذهب"],
  ["On pourrait", "يمكننا"],
  ["Ça te dit de", "هل ترغب في"],
  ["Je propose de", "أقترح أن"]
], [
  ["أقترح أن نذهب.", "Je propose d’y aller."],
  ["أوصي بهذا المطعم.", "Je recommande ce restaurant."],
  ["ما رأيك في فيلم؟", "Que dirais-tu d’un film ?"],
  ["لمَ لا نجرب؟", "Pourquoi ne pas essayer ?"]
], [
  ["Que dirais-tu ___ un film ?", ["à", "pour", "d’"], "d’", "que dirais-tu de."],
  ["Ça te ___ de sortir ce soir ?", ["dis", "dira", "dit"], "dit", "ça te dit de."],
  ["« On pourrait » est utilisé pour:", ["refuser", "ordonner", "proposer"], "proposer", "للاقتراح."],
  ["« Conseiller » signifie:", ["ينصح", "يرفض", "يحاول"], "ينصح", "ينصح."]
]),

L(93, "تقديم النصيحة", [
  ["Tu devrais", "ينبغي لك"],
  ["Tu ferais mieux de", "من الأفضل لك أن"],
  ["Pourquoi ne pas", "لمَ لا"],
  ["Si j’étais toi", "لو كنت مكانك"],
  ["Je te conseille de", "أنصحك بأن"],
  ["Il vaut mieux", "من الأفضل"],
  ["C’est une bonne idée", "فكرة جيدة"],
  ["Essaie de", "حاول أن"]
], [
  ["ينبغي أن ترتاح.", "Tu devrais te reposer."],
  ["من الأفضل أن ترى الطبيب.", "Tu ferais mieux de voir un médecin."],
  ["لو كنت مكانك لاعتذرت.", "Si j’étais toi, je m’excuserais."],
  ["أنصحك بأن تدرس أكثر.", "Je te conseille d’étudier davantage."]
], [
  ["Tu ___ te reposer.", ["dois être", "devais", "devrais"], "devrais", "نصيحة: devrais."],
  ["Si j’___ toi, je partirais.", ["serai", "suis", "étais"], "étais", "si j’étais toi."],
  ["Après « je te conseille », on emploie:", ["que + indicatif", "le futur", "de + infinitif"], "de + infinitif", "de + مصدر."],
  ["« Tu ferais mieux de » signifie:", ["من الأفضل لك أن", "لا تفعل", "يجب أن"], "من الأفضل لك أن", "من الأفضل."]
]),

L(94, "الشكاوى والاعتذار", [
  ["Se plaindre", "يشتكي"],
  ["S’excuser", "يعتذر"],
  ["Déposer une réclamation", "يقدم شكوى"],
  ["Je suis désolé", "أنا آسف"],
  ["Je m’excuse", "أعتذر"],
  ["Ça ne se reproduira pas", "لن يتكرر"],
  ["Le remboursement", "استرداد"],
  ["La faute", "خطأ / ذنب"]
], [
  ["أريد أن أقدم شكوى.", "Je voudrais déposer une réclamation."],
  ["أعتذر عن التأخير.", "Je m’excuse pour le retard."],
  ["هذا خطئي.", "C’est ma faute."],
  ["سأحل المشكلة.", "Je vais résoudre le problème."]
], [
  ["Je voudrais déposer une ___.", ["faute", "réclamation", "excuse"], "réclamation", "شكوى."],
  ["Je m’___ pour le retard.", ["excuse", "rembourse", "plains"], "excuse", "أعتذر."],
  ["« Faute » signifie:", ["اعتذار", "خطأ / ذنب", "شكوى"], "خطأ / ذنب", "الخطأ."],
  ["« Ça ne se reproduira pas » signifie:", ["ربما يتكرر", "حدث مجدداً", "لن يتكرر"], "لن يتكرر", "لن يتكرر."]
]),

L(95, "وصف الأشخاص والأشياء", [
  ["Grand", "طويل"],
  ["Mince", "نحيف"],
  ["Bouclé", "مجعد"],
  ["La barbe", "لحية"],
  ["Sympathique", "ودود"],
  ["Généreux", "كريم"],
  ["Spacieux", "واسع"],
  ["Confortable", "مريح"]
], [
  ["هو طويل ونحيف.", "Il est grand et mince."],
  ["شعره مجعد.", "Il a les cheveux bouclés."],
  ["هي ودودة.", "Elle est sympathique."],
  ["المنزل واسع ومريح.", "La maison est spacieuse et confortable."]
], [
  ["Il a les cheveux ___.", ["bouclés", "bouclé", "bouclée"], "bouclés", "جمع مذكر."],
  ["Elle est ___ avec tout le monde.", ["sympathique", "confortable", "spacieuse"], "sympathique", "ودودة."],
  ["« Spacieux » signifie:", ["قديم", "ضيق", "واسع"], "واسع", "واسع."],
  ["« Confortable » signifie:", ["مريح", "كبير", "ضيق"], "مريح", "مريح."]
]),

L(96, "سرد القصص والطرائف", [
  ["Il était une fois", "كان يا ما كان"],
  ["Un jour", "في يوم من الأيام"],
  ["Soudain", "فجأة"],
  ["À la fin", "في النهاية"],
  ["Puis", "ثم"],
  ["Après cela", "بعد ذلك"],
  ["Heureusement", "لحسن الحظ"],
  ["Malheureusement", "لسوء الحظ"]
], [
  ["كان يا ما كان ملك حكيم.", "Il était une fois un roi sage."],
  ["في يوم من الأيام وصلت رسالة.", "Un jour, une lettre est arrivée."],
  ["فجأة انطفأ النور.", "Soudain, la lumière s’est éteinte."],
  ["في النهاية عاد الجميع إلى البيت.", "À la fin, tous sont rentrés à la maison."]
], [
  ["___ une fois un roi.", ["Il était", "Il fut", "C’était"], "Il était", "il était une fois."],
  ["___, le téléphone a sonné.", ["Heureusement", "Soudain", "À la fin"], "Soudain", "فجأة."],
  ["« À la fin » signifie:", ["في البداية", "في النهاية", "فجأة"], "في النهاية", "في النهاية."],
  ["« Heureusement » signifie:", ["فجأة", "لسوء الحظ", "لحسن الحظ"], "لحسن الحظ", "لحسن الحظ."]
]),

L(97, "الأمنيات والندم", [
  ["Si seulement", "لو فقط"],
  ["J’aurais aimé", "كنت أود"],
  ["Regretter", "يندم"],
  ["J’aurais dû", "كان ينبغي لي"],
  ["J’aurais pu", "كان بإمكاني"],
  ["Je voudrais avoir", "أود لو كان لدي"],
  ["Dommage que", "يا للأسف أن"],
  ["Je suis navré de", "يؤسفني أن"]
], [
  ["ليتني أستطيع.", "Si seulement je pouvais."],
  ["ليتني درست.", "J’aurais aimé étudier."],
  ["أندم على ذلك.", "Je le regrette."],
  ["كان ينبغي أن أذهب.", "J’aurais dû y aller."]
], [
  ["J’aurais aimé ___ plus.", ["étudier", "étudié", "étudiant"], "étudier", "aurais aimé + مصدر."],
  ["Si seulement je ___ plus de temps !", ["avais", "aurai", "ai"], "avais", "imparfait."],
  ["« J’aurais dû » signifie:", ["كان ينبغي لي", "سأضطر", "يجب أن"], "كان ينبغي لي", "كان ينبغي."],
  ["« Dommage que » est suivi de:", ["subjonctif", "futur", "impératif"], "subjonctif", "subjonctif."]
]),

L(98, "التنبؤات", [
  ["Prévoir", "يتنبأ"],
  ["Les prévisions", "توقعات"],
  ["Probablement", "على الأرجح"],
  ["Sûrement", "بالتأكيد"],
  ["Peut-être", "ربما"],
  ["Il est probable que", "من المحتمل أن"],
  ["Il est peu probable que", "من غير المحتمل أن"],
  ["S’attendre à", "يتوقع"]
], [
  ["أتوقع أن تمطر.", "Je m’attends à ce qu’il pleuve."],
  ["من المحتمل أن يفوز.", "Il est probable qu’il gagne."],
  ["ربما سيحدث ذلك.", "Peut-être que ça arrivera."],
  ["بالتأكيد سأذهب.", "J’irai sûrement."]
], [
  ["Il est peu probable qu’il ___.", ["gagne sûrement", "gagnera", "gagne"], "gagne", "subjonctif."],
  ["___ demain il pleuvra.", ["Afin que", "Bien que", "Probablement"], "Probablement", "على الأرجح."],
  ["« Prévisions » signifie:", ["ذكريات", "توقعات", "قرارات"], "توقعات", "التوقعات."],
  ["« S’attendre à » signifie:", ["يعد", "ينتظر فقط", "يتوقع"], "يتوقع", "يتوقع."]
]),

L(99, "المقارنة والتباين", [
  ["Par rapport à", "مقارنة بـ"],
  ["Au contraire", "على العكس"],
  ["Alors que", "بينما"],
  ["D’un autre côté", "من ناحية أخرى"],
  ["De même", "بالمثل"],
  ["Tous les deux", "كلاهما"],
  ["Ni l’un ni l’autre", "لا هذا ولا ذاك"],
  ["Identique à", "مماثل لـ"]
], [
  ["مقارنة بالأمس الجو أفضل.", "Par rapport à hier, le temps est meilleur."],
  ["هو يحب الشاي بينما تفضل هي القهوة.", "Il aime le thé, alors qu’elle préfère le café."],
  ["من ناحية أخرى الحياة هنا أغلى.", "D’un autre côté, la vie ici est plus chère."],
  ["كلاهما ناجحان.", "Tous les deux réussissent."]
], [
  ["___ à hier, il fait meilleur.", ["Au contraire", "Alors", "Par rapport"], "Par rapport", "par rapport à."],
  ["Il aime le thé, ___ elle préfère le café.", ["alors qu’", "par rapport", "tous"], "alors qu’", "alors que = بينما."],
  ["« D’un autre côté » signifie:", ["على العكس", "بالمثل", "من ناحية أخرى"], "من ناحية أخرى", "من ناحية أخرى."],
  ["« Tous les deux » signifie:", ["لا أحد", "بعضهم", "كلاهما"], "كلاهما", "كلاهما."]
]),

L(100, "مراجعة نهائية شاملة B1", [
  ["L’expérience", "خبرة"],
  ["Améliorer", "يحسّن"],
  ["Atteindre", "يحقق"],
  ["L’opportunité", "فرصة"],
  ["Le défi", "تحدٍ"],
  ["Sûr de soi", "واثق"],
  ["Le succès", "نجاح"],
  ["La persévérance", "مثابرة"]
], [
  ["تعلمت من تجربتي.", "J’ai appris de mon expérience."],
  ["أريد تحسين لغتي.", "Je veux améliorer ma langue."],
  ["هذه فرصة رائعة.", "C’est une belle opportunité."],
  ["التحديات تجعلنا أقوى.", "Les défis nous rendent plus forts."]
], [
  ["Je veux ___ mon français.", ["améliorant", "améliorer", "amélioration"], "améliorer", "فعل."],
  ["C’est une belle ___.", ["défi", "opportunité", "persévérance"], "opportunité", "فرصة."],
  ["« Persévérance » signifie:", ["مثابرة", "تحدٍ", "نجاح"], "مثابرة", "المثابرة."],
  ["« Sûr de soi » signifie:", ["واثق", "حزين", "خائف"], "واثق", "واثق."]
])

);

/* ===== فحص السلامة ===== */
(function validateFrB1() {
  const lessons = window.LESSONS_FR_B1;
  const errors = [];
  if (lessons.length !== 100) errors.push('عدد الدروس غير صحيح: ' + lessons.length);
  lessons.forEach((lesson, index) => {
    const expectedId = 'fr-b1-' + String(index + 1).padStart(3, '0');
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
  if (errors.length) console.error('FR B1 validation errors:', errors);
  else console.log('FR B1 loaded successfully: 100 lessons.');
})();

})();
