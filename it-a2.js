(function () {
'use strict';

window.LESSONS_IT_A2 = [];

const L = (n, t, w, s, c) => ({
  id: 'it-a2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_IT_A2.push(

L(1, "الماضي المستمر (L’imperfetto)", [
  ["Facevo", "كنت أفعل"],
  ["Facevi", "كنت تفعل"],
  ["Faceva", "كان يفعل"],
  ["Facevamo", "كنا نفعل"],
  ["Quando", "عندما"],
  ["Mentre", "بينما"],
  ["A quel tempo", "في ذلك الوقت"],
  ["Ieri alle cinque", "أمس الساعة 5"]
], [
  ["كنت أؤدي واجبي عندما اتصلت.", "Facevo i compiti quando hai chiamato."],
  ["كانوا يلعبون في الحديقة.", "Giocavano in giardino."],
  ["بينما كنت أطبخ رنّ الهاتف.", "Mentre cucinavo, è squillato il telefono."],
  ["ماذا كنت تفعل في ذلك الوقت؟", "Che cosa facevi a quel tempo?"]
], [
  ["Io ___ quando hai chiamato.", ["lavorerò", "lavoro", "lavoravo"], "lavoravo", "الماضي المستمر: imperfetto."],
  ["Loro ___ in giardino.", ["giocano", "giocheranno", "giocavano"], "giocavano", "Imperfetto مع loro."],
  ["L’imperfetto descrive:", ["عادة حالية", "حدثاً مستمراً في الماضي", "المستقبل"], "حدثاً مستمراً في الماضي", "وصف حالة مستمرة."],
  ["Dopo \"mentre\" di solito c’è:", ["l’imperfetto", "il futuro", "l’infinito"], "l’imperfetto", "Mentre + imperfetto."]
]),

L(2, "الماضي المستمر مقابل الماضي المركب", [
  ["Mentre", "بينما"],
  ["Quando", "عندما"],
  ["Interrompere", "يقاطع"],
  ["All’improvviso", "فجأة"],
  ["È squillato", "رنّ"],
  ["Ha cominciato", "بدأ"],
  ["Camminavo", "كنت أمشي"],
  ["Cenavano", "كانوا يتعشون"]
], [
  ["بينما كنت أمشي، بدأت تمطر.", "Mentre camminavo, ha cominciato a piovere."],
  ["عندما وصلتُ، كانوا يتعشون.", "Quando sono arrivato, cenavano."],
  ["كنت أستحم عندما رنّ الهاتف.", "Facevo la doccia quando è squillato il telefono."],
  ["ماذا حدث بينما كنت نائماً؟", "Che cosa è successo mentre dormivi?"]
], [
  ["Mentre ___ la cena, lei ha chiamato.", ["preparo", "preparavo", "preparerò"], "preparavo", "Mentre + imperfetto."],
  ["Quando è arrivato, io ___ la TV.", ["guardavo", "guarderò", "guardo"], "guardavo", "الحدث المستمر: imperfetto."],
  ["L’azione breve va al:", ["presente", "passato prossimo", "imperfetto"], "passato prossimo", "الحدث القاطع: passato prossimo."],
  ["\"All’improvviso\" introduce spesso:", ["un’azione breve", "un’abitudine", "un’azione lunga"], "un’azione breve", "للحدث المفاجئ."]
]),

L(3, "الماضي المركب: avere", [
  ["Ho mangiato", "أكلتُ"],
  ["Hai finito", "أنهيتَ"],
  ["Ha lavorato", "عملَ"],
  ["Abbiamo visto", "رأينا"],
  ["Avete fatto", "فعلتم"],
  ["Hanno giocato", "لعبوا"],
  ["Ieri", "أمس"],
  ["La settimana scorsa", "الأسبوع الماضي"]
], [
  ["أكلت الطعام أمس.", "Ho mangiato il pasto ieri."],
  ["أنهيت واجباتي.", "Ho finito i compiti."],
  ["رأينا فيلماً جيداً.", "Abbiamo visto un bel film."],
  ["لعبوا كرة القدم.", "Hanno giocato a calcio."]
], [
  ["Io ___ mangiato il pane.", ["ho", "hai", "sono"], "ho", "مع io نستخدم ho."],
  ["Loro ___ giocato a calcio.", ["sono", "hanno", "avete"], "hanno", "Loro + hanno."],
  ["Il passato prossimo si forma con:", ["avere + infinito", "avere o essere + participio passato", "andare + participio"], "avere o essere + participio passato", "فعل مساعد + التصريف الثالث."],
  ["La maggior parte dei verbi transitivi usa:", ["avere", "fare", "essere"], "avere", "الأفعال المتعدية تأخذ avere."]
]),

L(4, "الماضي المركب: essere", [
  ["Sono andato", "ذهبتُ"],
  ["Sei venuto", "جئتَ"],
  ["È arrivato", "وصلَ"],
  ["Siamo partiti", "غادرنا"],
  ["Siete rimasti", "بقيتم"],
  ["Sono caduti", "سقطوا"],
  ["Nato", "مولود"],
  ["Morto", "مات"]
], [
  ["ذهبت إلى السوق.", "Sono andato al mercato."],
  ["وصلت الحافلة متأخرة.", "L’autobus è arrivato in ritardo."],
  ["غادرنا في الصباح.", "Siamo partiti la mattina."],
  ["سقطوا على الأرض.", "Sono caduti per terra."]
], [
  ["Io ___ andato al mercato.", ["sei", "sono", "ho"], "sono", "Andare مع essere."],
  ["Lei ___ arrivata.", ["ha", "sei", "è"], "è", "Arrivare مع essere."],
  ["Molti verbi di movimento usano:", ["fare", "essere", "stare"], "essere", "أفعال الحركة تأخذ essere غالباً."],
  ["Con \"essere\" il participio si accorda con:", ["il luogo", "il verbo", "il soggetto"], "il soggetto", "يتطابق مع الفاعل."]
]),

L(5, "الماضي المركب: الأفعال الانعكاسية", [
  ["Mi sono alzato", "نهضتُ"],
  ["Ti sei svegliato", "استيقظتَ"],
  ["Si è lavato", "اغتسلَ"],
  ["Ci siamo vestiti", "لبسنا"],
  ["Vi siete divertiti", "استمتعتم"],
  ["Si sono coricati", "ذهبوا للنوم"],
  ["Svegliato", "مستيقظ"],
  ["Addormentato", "نائم"]
], [
  ["استيقظت في السادسة.", "Mi sono svegliato alle sei."],
  ["نهضنا مبكراً.", "Ci siamo alzati presto."],
  ["غسلت يديها.", "Si è lavata le mani."],
  ["ناموا متأخرين.", "Sono andati a letto tardi."]
], [
  ["Io ___ svegliato alle sei.", ["mi sono", "mi ho", "sono mi"], "mi sono", "الانعكاسي: essere + participio."],
  ["Loro ___ alzati tardi.", ["si sono", "sono", "hanno"], "si sono", "Alzarsi: si sono alzati."],
  ["I verbi riflessivi usano:", ["essere", "avere", "fare"], "essere", "تأخذ essere."],
  ["\"Svegliarsi\" significa:", ["ينام", "يستيقظ", "يغتسل"], "يستيقظ", "يستيقظ."]
]),

L(6, "المستقبل البسيط (Il futuro semplice)", [
  ["Parlerò", "سأتحدث"],
  ["Finirai", "ستنهي"],
  ["Partirà", "سيرحل"],
  ["Verremo", "سنأتي"],
  ["Potrete", "ستستطيعون"],
  ["Saranno", "سيكونون"],
  ["Domani", "غداً"],
  ["Presto", "قريباً"]
], [
  ["سأتحدث معه غداً.", "Gli parlerò domani."],
  ["ستنهي عملك قريباً.", "Finirai presto il tuo lavoro."],
  ["سيصلون الليلة.", "Arriveranno stasera."],
  ["سنزور باريس الأسبوع القادم.", "Visiteremo Parigi la settimana prossima."]
], [
  ["Domani ___ al cinema.", ["andrò", "andavo", "vado"], "andrò", "Futuro: andrò."],
  ["Lei ___ i compiti.", ["finirà", "finiva", "finisce"], "finirà", "Finire: finirà."],
  ["Il futuro di \"parlare\" (io):", ["parlo", "parlerò", "parlavo"], "parlerò", "Parlare: parlerò."],
  ["\"Domani\" indica:", ["il futuro", "il presente", "il passato"], "il futuro", "كلمة تدل على المستقبل."]
]),

L(7, "المستقبل القريب (Stare per)", [
  ["Sto per", "أوشك أن (أنا)"],
  ["Stai per", "توشك أن"],
  ["Sta per", "يوشك أن"],
  ["Stiamo per", "نوشك أن"],
  ["State per", "توشكون أن"],
  ["Stanno per", "يوشكون أن"],
  ["Tra poco", "بعد قليل"],
  ["Stasera", "الليلة"]
], [
  ["أنا على وشك السفر.", "Sto per partire."],
  ["هي ستدرس الليلة.", "Stasera studia."],
  ["نحن على وشك أن نأكل.", "Stiamo per mangiare."],
  ["هل ستأتي معنا؟", "Vieni con noi?"]
], [
  ["Io ___ per uscire.", ["sono", "sto", "vado"], "sto", "Stare per + infinito."],
  ["Lei ___ per studiare.", ["è", "sta", "va"], "sta", "Lei + sta."],
  ["Il futuro imminente si forma con:", ["stare per + infinito", "andare + participio", "avere + infinito"], "stare per + infinito", "stare per + مصدر."],
  ["\"Sto per partire\" significa:", ["غادرت", "أوشك أن أغادر", "أغادر عادةً"], "أوشك أن أغادر", "مستقبل قريب جداً."]
]),

L(8, "الشرط الأول (Se + futuro / presente)", [
  ["Se", "إذا"],
  ["Presente", "مضارع"],
  ["Futuro", "مستقبل"],
  ["Pioggia", "مطر"],
  ["Riuscire", "ينجح"],
  ["Esame", "اختبار"],
  ["Sbrigarsi", "يسرع"],
  ["In ritardo", "متأخر"]
], [
  ["إذا أمطرت، سنبقى في المنزل.", "Se piove, resteremo a casa."],
  ["إذا درست، ستنجح.", "Se studi, supererai l’esame."],
  ["إذا لم نسرع، سنتأخر.", "Se non ci sbrighiamo, faremo tardi."],
  ["ماذا ستفعل إذا فزت؟", "Che cosa farai se vinci?"]
], [
  ["Se domani ___, resteremo a casa.", ["piove", "piovesse", "pioveva"], "piove", "Se + presente."],
  ["Se studi, ___ passare l’esame.", ["potrai", "potresti", "potevi"], "potrai", "النتيجة: futuro."],
  ["Il periodo ipotetico reale:", ["se + presente + futuro", "se + condizionale + presente", "se + imperfetto + futuro"], "se + presente + futuro", "شرط ممكن."],
  ["\"Se\" esprime:", ["una condizione", "uno scopo", "una causa"], "una condizione", "شرط."]
]),

L(9, "الشرط الثاني (Se + congiuntivo imperfetto + condizionale)", [
  ["Se", "لو"],
  ["Congiuntivo", "صيغة الاحتمال"],
  ["Condizionale", "الصيغة الشرطية"],
  ["Ricco", "غني"],
  ["Immaginare", "يتخيل"],
  ["Vincere", "يفوز"],
  ["Viaggiare", "يسافر"],
  ["Sognare", "يحلم"]
], [
  ["لو كنت غنياً، لسافرت حول العالم.", "Se fossi ricco, viaggerei per il mondo."],
  ["لو درست أكثر، لنجحت.", "Se studiassi di più, riusciresti."],
  ["ماذا ستفعل لو فزت باليانصيب؟", "Che cosa faresti se vincessi alla lotteria?"],
  ["لو كنت مكانك، لاعتذرت.", "Se fossi in te, mi scuserei."]
], [
  ["Se ___ ricco, viaggerei.", ["fossi", "sarò", "sono"], "fossi", "Se + congiuntivo imperfetto."],
  ["Se avessi soldi, ___ viaggiare.", ["potrei", "potrò", "posso"], "potrei", "النتيجة: condizionale."],
  ["La struttura corretta è:", ["se + presente + congiuntivo", "se + condizionale + condizionale", "se + congiuntivo imperfetto + condizionale"], "se + congiuntivo imperfetto + condizionale", "شرط غير واقعي."],
  ["\"Se fossi in te\" significa:", ["إذا دخلت", "لو كنت مكانك", "أنت هنا"], "لو كنت مكانك", "عبارة نصيحة."]
]),

L(10, "المضارع الاحتمالي (Congiuntivo presente)", [
  ["Che io sia", "أن أكون"],
  ["Che tu abbia", "أن تملك"],
  ["Che lui faccia", "أن يفعل"],
  ["Che noi andiamo", "أن نذهب"],
  ["Bisogna che", "يجب أن"],
  ["Benché", "رغم أن"],
  ["Affinché", "لكي"],
  ["Voglio che", "أريد أن"]
], [
  ["يجب أن أذهب.", "Bisogna che io vada."],
  ["أريد أن تأتي.", "Voglio che tu venga."],
  ["رغم أنه متعب، يعمل.", "Benché sia stanco, lavora."],
  ["يجب أن تدرس.", "Bisogna che tu studi."]
], [
  ["Bisogna che io ___ stasera.", ["parto", "parta", "partirò"], "parta", "Congiuntivo بعد bisogna che."],
  ["Voglio che tu ___ qui.", ["sia", "sarai", "sei"], "sia", "Congiuntivo di essere."],
  ["Congiuntivo di \"essere\" (io):", ["che io sono", "che io sia", "che io sarò"], "che io sia", "فعل شاذ."],
  ["Dopo \"benché\" si usa:", ["l’indicativo", "il congiuntivo", "l’infinito"], "il congiuntivo", "Benché + congiuntivo."]
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_IT_A2.push(

L(11, "الاحتمالي: التعابير غير الشخصية", [
  ["Bisogna che", "يجب أن"],
  ["È importante che", "من المهم أن"],
  ["È possibile che", "من الممكن أن"],
  ["È meglio che", "من الأفضل أن"],
  ["È un peccato che", "من المؤسف أن"],
  ["Sembra che", "يبدو أن"],
  ["Necessario", "ضروري"],
  ["Preferibile", "مفضل"]
], [
  ["من المهم أن تدرس.", "È importante che tu studi."],
  ["من الممكن أن يأتي.", "È possibile che venga."],
  ["من الأفضل أن تنام مبكراً.", "È meglio che tu vada a letto presto."],
  ["من المؤسف أنه مريض.", "È un peccato che sia malato."]
], [
  ["È importante che tu ___ qui.", ["sia", "sei", "sarai"], "sia", "Congiuntivo."],
  ["È meglio che tu ___ presto.", ["parti", "partirai", "parta"], "parta", "Congiuntivo di partire."],
  ["Dopo \"bisogna che\" si usa:", ["il gerundio", "l’indicativo", "il congiuntivo"], "il congiuntivo", "Congiuntivo."],
  ["\"È possibile che\" esprime:", ["una probabilità", "una negazione", "una certezza"], "una probabilità", "احتمال."]
]),

L(12, "الاحتمالي: أفعال الإرادة والشعور", [
  ["Volere che", "يريد أن"],
  ["Dubitare che", "يشك أن"],
  ["Dispiacersi che", "يأسف أن"],
  ["Essere contento che", "يسعد أن"],
  ["Essere triste che", "يحزن أن"],
  ["Avere paura che", "يخاف أن"],
  ["Sperare che", "يأمل أن"],
  ["Preferire che", "يفضل أن"]
], [
  ["أريد أن تأتي معي.", "Voglio che tu venga con me."],
  ["أشك في أنه سيأتي.", "Dubito che venga."],
  ["أتمنى أن تكون سعيداً.", "Spero che tu sia felice."],
  ["يخاف أن يخسر.", "Ha paura di perdere."]
], [
  ["Voglio che tu ___ con me.", ["verrai", "vieni", "venga"], "venga", "Congiuntivo."],
  ["Ho paura che lui ___ malato.", ["è", "sarà", "sia"], "sia", "Congiuntivo."],
  ["Dopo \"voglio che\" si usa:", ["il condizionale", "il congiuntivo", "l’indicativo"], "il congiuntivo", "Congiuntivo."],
  ["Se il soggetto è lo stesso, si dice:", ["Spero venire che", "Spero che io venga", "Spero di venire"], "Spero di venire", "نفس الفاعل: di + infinito."]
]),

L(13, "المقارنة (I comparativi)", [
  ["Più alto", "أطول"],
  ["Meno alto", "أقل طولاً"],
  ["Alto quanto", "بطول مماثل لـ"],
  ["Migliore", "أفضل"],
  ["Peggiore", "أسوأ"],
  ["Meglio", "أحسن"],
  ["Di", "من"],
  ["Meglio di", "أفضل من"]
], [
  ["أخي أطول مني.", "Mio fratello è più alto di me."],
  ["هذا الكتاب أفضل من ذاك.", "Questo libro è migliore dell’altro."],
  ["هذه السيارة أقل سرعة.", "Questa macchina è meno veloce."],
  ["هو يتحدث جيداً مثلك.", "Parla bene quanto te."]
], [
  ["Lei è ___ alta di me.", ["molto", "meglio", "più"], "più", "più + aggettivo + di."],
  ["Questo libro è ___ dell’altro.", ["meglio", "bene", "migliore"], "migliore", "migliore مقارنة buono."],
  ["Comparativo di \"buono\":", ["buonissimo", "meglio", "migliore"], "migliore", "buono: migliore."],
  ["Comparativo di \"bene\":", ["meglio", "buono", "migliore"], "meglio", "bene: meglio."]
]),

L(14, "التفضيل (I superlativi)", [
  ["Il più alto", "الأطول"],
  ["Il meno alto", "الأقل طولاً"],
  ["Il migliore", "الأفضل"],
  ["Il peggiore", "الأسوأ"],
  ["Benissimo", "جيد جداً"],
  ["Il più bello", "الأجمل"],
  ["Del mondo", "في العالم"],
  ["Di tutti", "من بين الكل"]
], [
  ["هو الأطول في الصف.", "È il più alto della classe."],
  ["هذه أفضل سيارة.", "È la macchina migliore."],
  ["إنها أجمل مدينة.", "È la città più bella."],
  ["هذا أسوأ فيلم.", "È il film peggiore."]
], [
  ["Lei è ___ della classe.", ["alta", "la più alta", "più alta"], "la più alta", "la più + aggettivo."],
  ["Superlativo relativo di \"buono\":", ["migliore", "buono", "il migliore"], "il migliore", "il migliore."],
  ["Superlativo relativo di \"cattivo\":", ["il peggiore", "peggio", "cattivo"], "il peggiore", "il peggiore."],
  ["\"Bellissimo\" significa:", ["جميل جداً", "أقل جمالاً", "قبيح"], "جميل جداً", "superlativo assoluto."]
]),

L(15, "الضمير الموصول: che (فاعل)", [
  ["Che", "الذي / التي"],
  ["L’uomo che", "الرجل الذي"],
  ["La donna che", "المرأة التي"],
  ["Il bambino che", "الطفل الذي"],
  ["Lavora", "يعمل"],
  ["Parla", "يتكلم"],
  ["Abita", "يسكن"],
  ["Ama", "يحب"]
], [
  ["الرجل الذي يعمل هنا طبيب.", "L’uomo che lavora qui è medico."],
  ["المرأة التي تدرّسنا لطيفة.", "La donna che ci insegna è gentile."],
  ["هذا صديقي الذي يعيش في لندن.", "È il mio amico che vive a Londra."],
  ["الأشخاص الذين يقرؤون أذكياء.", "Le persone che leggono sono intelligenti."]
], [
  ["L’uomo ___ lavora qui è mio zio.", ["cui", "dove", "che"], "che", "che فاعل."],
  ["La donna ___ parla è mia sorella.", ["chi", "cui", "che"], "che", "che فاعل."],
  ["In \"l’uomo che ride\", \"che\" è:", ["il soggetto", "un verbo", "un luogo"], "il soggetto", "فاعل."],
  ["\"Che\" si usa per:", ["solo luoghi", "solo persone", "persone e cose"], "persone e cose", "للأشخاص والأشياء."]
]),

L(16, "الضمير الموصول: che (مفعول)", [
  ["Che", "الذي (مفعول)"],
  ["Il libro che", "الكتاب الذي"],
  ["Il film che", "الفيلم الذي"],
  ["La cosa che", "الشيء الذي"],
  ["Visto", "رأى"],
  ["Letto", "قرأ"],
  ["Mangiato", "أكل"],
  ["Comprato", "اشترى"]
], [
  ["الكتاب الذي قرأته كان ممتازاً.", "Il libro che ho letto era ottimo."],
  ["هذه السيارة التي اشتراها أبي.", "È la macchina che ha comprato mio padre."],
  ["الفيلم الذي شاهدته رائع.", "Il film che ho visto è fantastico."],
  ["الطعام الذي أكلناه كان لذيذاً.", "Il pasto che abbiamo mangiato era delizioso."]
], [
  ["Il libro ___ ho letto è bello.", ["che", "cui", "dove"], "che", "che مفعول."],
  ["La macchina ___ ha comprato è nuova.", ["cui", "che", "chi"], "che", "che مفعول."],
  ["In \"il film che vedo\", \"che\" è:", ["l’oggetto diretto", "un luogo", "il soggetto"], "l’oggetto diretto", "مفعول به."],
  ["\"Che\" cambia al femminile?", ["sì, diventa \"cha\"", "sì, diventa \"chi\"", "no, è invariabile"], "no, è invariabile", "لا يتغير."]
]),

L(17, "الضمائر الموصولة: dove / cui", [
  ["Dove", "حيث"],
  ["Di cui", "الذي (عنه)"],
  ["La casa dove", "المنزل حيث"],
  ["Il giorno in cui", "اليوم الذي فيه"],
  ["Di cui ho parlato", "الذي تحدثت عنه"],
  ["Di cui ho bisogno", "الذي أحتاجه"],
  ["A cui penso", "الذي أفكر فيه"],
  ["Il cui padre", "الذي والده"]
], [
  ["هذا المطعم الذي نأكل فيه.", "È il ristorante dove mangiamo."],
  ["أتذكر اليوم الذي تقابلنا فيه.", "Ricordo il giorno in cui ci siamo conosciuti."],
  ["هذا الكتاب الذي تحدثت عنه.", "È il libro di cui ho parlato."],
  ["هذا الشيء الذي أحتاجه.", "È la cosa di cui ho bisogno."]
], [
  ["È la casa ___ vivo.", ["dove", "chi", "che"], "dove", "dove للمكان."],
  ["Ricordo il giorno ___ ci siamo conosciuti.", ["chi", "che di", "in cui"], "in cui", "in cui للزمان."],
  ["Il libro ___ ho parlato è bello.", ["che", "di cui", "dove"], "di cui", "parlare di."],
  ["Dopo una preposizione si usa:", ["chi", "cui", "che"], "cui", "cui بعد حرف الجر."]
]),

L(18, "ضمائر المفعول المباشر (lo, la, li, le)", [
  ["Lo", "إياه"],
  ["La", "إياها"],
  ["Li", "إياهم"],
  ["Le", "إياهن"],
  ["Vedere", "يرى"],
  ["Comprare", "يشتري"],
  ["Finire", "ينهي"],
  ["Cominciare", "يبدأ"]
], [
  ["أراه كل يوم.", "Lo vedo ogni giorno."],
  ["اشتريتها أمس.", "L’ho comprata ieri."],
  ["قرأت الكتب.", "I libri? Li ho letti."],
  ["سأنهي العمل.", "Lo finirò."]
], [
  ["Marco? ___ vedo tutti i giorni.", ["Lo", "Il", "Gli"], "Lo", "مفعول مباشر: lo."],
  ["La borsa? L’ho comprat___ ieri.", ["i", "o", "a"], "a", "التطابق مع la."],
  ["Il pronome diretto va di solito:", ["sempre dopo", "prima del verbo coniugato", "alla fine della frase"], "prima del verbo coniugato", "قبل الفعل المصرّف."],
  ["\"Li\" sostituisce:", ["un nome femminile", "un nome maschile plurale", "un nome singolare"], "un nome maschile plurale", "جمع مذكر."]
]),

L(19, "ضمائر المفعول غير المباشر (gli, le)", [
  ["Gli", "له / لهم"],
  ["Le", "لها"],
  ["Parlare a", "يتحدث إلى"],
  ["Dare a", "يعطي لـ"],
  ["Scrivere a", "يكتب لـ"],
  ["Telefonare a", "يهاتف"],
  ["Regalare a", "يهدي لـ"],
  ["Mandare a", "يرسل إلى"]
], [
  ["سأتحدث إليه.", "Gli parlerò."],
  ["أعطيتهم الكتاب.", "Gli ho dato il libro."],
  ["أكتب لهم كل أسبوع.", "Scrivo loro ogni settimana."],
  ["أرسل لها رسالة.", "Le mando un messaggio."]
], [
  ["Paolo? ___ telefono stasera.", ["Le", "Lo", "Gli"], "Gli", "له: gli."],
  ["Maria? ___ scrivo spesso.", ["La", "Gli", "Le"], "Le", "لها: le."],
  ["Il pronome indiretto sostituisce:", ["a + persona", "l’oggetto diretto", "un luogo"], "a + persona", "a + شخص."],
  ["Nell’italiano parlato, \"a loro\" diventa spesso:", ["lo", "li", "gli"], "gli", "gli للجمع."]
]),

L(20, "الضميران ci و ne", [
  ["Ci", "فيه / إليه"],
  ["Ne", "منه / عنه"],
  ["Andare a", "يذهب إلى"],
  ["Pensare a", "يفكر في"],
  ["Parlare di", "يتحدث عن"],
  ["Avere bisogno di", "يحتاج إلى"],
  ["Molto", "كثير"],
  ["Un po’ di", "قليل من"]
], [
  ["سأذهب إليها غداً.", "Ci vado domani."],
  ["أفكر في الأمر.", "Ci penso."],
  ["أتحدث عنه.", "Ne parlo."],
  ["أحتاج بعضاً منه.", "Ne ho bisogno."]
], [
  ["Vai a Roma? Sì, ___ vado.", ["lo", "ne", "ci"], "ci", "ci للمكان."],
  ["Parli del libro? Sì, ___ parlo.", ["ne", "lo", "ci"], "ne", "ne = عنه."],
  ["\"Ci\" sostituisce spesso:", ["il soggetto", "a + luogo/cosa", "di + cosa"], "a + luogo/cosa", "a + مكان أو شيء."],
  ["Quanti caffè bevi? ___ bevo due.", ["Li", "Ci", "Ne"], "Ne", "ne مع الكمية."]
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_IT_A2.push(

L(21, "الأفعال الانعكاسية (I verbi riflessivi)", [
  ["Lavarsi", "يغتسل"],
  ["Alzarsi", "ينهض"],
  ["Coricarsi", "يأوي للنوم"],
  ["Vestirsi", "يلبس"],
  ["Svegliarsi", "يستيقظ"],
  ["Divertirsi", "يستمتع"],
  ["Sbrigarsi", "يسرع"],
  ["Riposarsi", "يرتاح"]
], [
  ["أغتسل كل صباح.", "Mi lavo ogni mattina."],
  ["أنهض في السابعة.", "Mi alzo alle sette."],
  ["يلبس بسرعة.", "Si veste in fretta."],
  ["استمتعنا كثيراً.", "Ci siamo divertiti molto."]
], [
  ["Io ___ alle sette.", ["alzo", "si alzo", "mi alzo"], "mi alzo", "alzarsi مع io."],
  ["Loro ___ divertiti.", ["sono", "hanno", "si sono"], "si sono", "ماضي انعكاسي."],
  ["\"Sbrigarsi\" significa:", ["يسرع", "يرتاح", "ينام"], "يسرع", "يسرع."],
  ["L’infinito riflessivo finisce in:", ["-si", "-re", "-to"], "-si", "مثل lavarsi."]
]),

L(22, "النفي (La negazione)", [
  ["Non", "لا"],
  ["Niente", "لا شيء"],
  ["Nessuno", "لا أحد"],
  ["Mai", "أبداً"],
  ["Non più", "لم يعد"],
  ["Non ancora", "ليس بعد"],
  ["Né... né", "لا... ولا"],
  ["Neanche", "ولا حتى"]
], [
  ["لا أحب القهوة.", "Non mi piace il caffè."],
  ["لم أرَ أحداً.", "Non ho visto nessuno."],
  ["لا أذهب إلى هناك أبداً.", "Non ci vado mai."],
  ["لم يعد يعمل هنا.", "Non lavora più qui."]
], [
  ["___ mi piace il tè.", ["No", "Non", "Né"], "Non", "non قبل الفعل."],
  ["Non viene ___.", ["già", "mai", "sempre"], "mai", "non + فعل + mai."],
  ["In italiano la doppia negazione:", ["è corretta", "non esiste", "è sempre sbagliata"], "è corretta", "مثل non vedo niente."],
  ["\"Non più\" significa:", ["أبداً", "لم يعد", "ليس بعد"], "لم يعد", "لم يعد."]
]),

L(23, "الاستفهام (Le domande)", [
  ["Che cosa", "ماذا"],
  ["Chi", "من"],
  ["Dove", "أين"],
  ["Quando", "متى"],
  ["Perché", "لماذا"],
  ["Come", "كيف"],
  ["Quale", "أي"],
  ["Quanto", "كم"]
], [
  ["هل تحب القهوة؟", "Ti piace il caffè?"],
  ["ماذا تفعل؟", "Che cosa fai?"],
  ["أين تسكن؟", "Dove abiti?"],
  ["كم عمرك؟", "Quanti anni hai?"]
], [
  ["___ fai stasera?", ["Che cosa", "Quale", "Chi"], "Che cosa", "ماذا."],
  ["___ anni hai?", ["Quanto", "Quale", "Quanti"], "Quanti", "quanti مع الجمع."],
  ["La domanda sì/no si fa con:", ["\"est-ce que\"", "l’intonazione", "il congiuntivo"], "l’intonazione", "بنبرة الصوت فقط."],
  ["___ abiti? A Milano.", ["Perché", "Quando", "Dove"], "Dove", "أين."]
]),

L(24, "أسماء الإشارة (I dimostrativi)", [
  ["Questo", "هذا"],
  ["Questa", "هذه"],
  ["Questi", "هؤلاء"],
  ["Queste", "هؤلاء (مؤنث)"],
  ["Quello", "ذلك"],
  ["Quella", "تلك"],
  ["Quelli", "أولئك"],
  ["Quelle", "أولئك (مؤنث)"]
], [
  ["هذا الكتاب ممتاز.", "Questo libro è ottimo."],
  ["هذه السيارة جديدة.", "Questa macchina è nuova."],
  ["هؤلاء أصدقائي.", "Questi sono i miei amici."],
  ["ذلك الرجل طبيب.", "Quell’uomo è medico."]
], [
  ["___ ragazza è mia sorella.", ["Questa", "Questi", "Questo"], "Questa", "مؤنث مفرد."],
  ["___ uomo è mio padre.", ["Quella", "Quello", "Quell’"], "Quell’", "قبل حرف علة."],
  ["\"Questi\" si usa con:", ["il maschile singolare", "il maschile plurale", "il femminile singolare"], "il maschile plurale", "جمع مذكر."],
  ["___ studente è bravo.", ["Quella", "Quello", "Quel"], "Quello", "quello قبل s + ساكن."]
]),

L(25, "صفات الملكية (I possessivi)", [
  ["Il mio", "لي (مذكر)"],
  ["La mia", "لي (مؤنث)"],
  ["I miei", "لي (جمع)"],
  ["Il tuo", "لك"],
  ["La tua", "لكِ / لك (مؤنث)"],
  ["I tuoi", "لك (جمع)"],
  ["Il suo", "له / لها"],
  ["La sua", "له / لها (مؤنث)"]
], [
  ["هذا كتابي.", "È il mio libro."],
  ["هذه سيارتها.", "È la sua macchina."],
  ["هؤلاء أصدقائي.", "Sono i miei amici."],
  ["أين بيتك؟", "Dov’è la tua casa?"]
], [
  ["È ___ casa.", ["mia", "la mia", "il mio"], "la mia", "مع أداة التعريف."],
  ["___ madre è gentile.", ["Mia", "Il mio", "La mia"], "Mia", "بلا أداة مع قريب مفرد."],
  ["\"I miei\" si usa con:", ["il singolare", "il femminile", "il maschile plurale"], "il maschile plurale", "جمع مذكر."],
  ["Il possessivo si accorda con:", ["il verbo", "il possessore", "la cosa posseduta"], "la cosa posseduta", "مع الشيء المملوك."]
]),

L(26, "الظروف (Gli avverbi in -mente)", [
  ["Velocemente", "بسرعة"],
  ["Lentamente", "ببطء"],
  ["Fortunatamente", "لحسن الحظ"],
  ["Sfortunatamente", "لسوء الحظ"],
  ["Facilmente", "بسهولة"],
  ["Difficilmente", "بصعوبة"],
  ["Gentilmente", "بلطف"],
  ["Educatamente", "بأدب"]
], [
  ["هو يعمل بسرعة.", "Lavora velocemente."],
  ["اقرأ ببطء.", "Leggi lentamente."],
  ["لحسن الحظ، نجحنا.", "Fortunatamente, ce l’abbiamo fatta."],
  ["أجاب بأدب.", "Ha risposto educatamente."]
], [
  ["Lui corre ___.", ["velocità", "velocemente", "veloce mente"], "velocemente", "ظرف بـ mente."],
  ["Lei canta ___.", ["buona", "bene", "buono"], "bene", "bene ظرف."],
  ["Da \"facile\" si forma:", ["facilmente", "facilamente", "facilemente"], "facilmente", "تحذف e بعد l."],
  ["\"Lentamente\" significa:", ["بهدوء", "بسرعة", "ببطء"], "ببطء", "ببطء."]
]),

L(27, "حروف الجر للمكان", [
  ["In", "في"],
  ["Su", "على"],
  ["Sotto", "تحت"],
  ["Davanti a", "أمام"],
  ["Dietro", "خلف"],
  ["Tra", "بين"],
  ["Accanto a", "بجانب"],
  ["Di fronte a", "مقابل"]
], [
  ["الكتاب على الطاولة.", "Il libro è sul tavolo."],
  ["القطة تحت الكرسي.", "Il gatto è sotto la sedia."],
  ["السيارة أمام المنزل.", "La macchina è davanti alla casa."],
  ["البنك مقابل المدرسة.", "La banca è di fronte alla scuola."]
], [
  ["Il libro è ___ tavolo.", ["sul", "nel", "sotto il mio al"], "sul", "su + il = sul."],
  ["Il gatto è ___ la sedia.", ["sotto", "sopra di a", "tra"], "sotto", "تحت."],
  ["\"Davanti a\" significa:", ["خلف", "أمام", "بجانب"], "أمام", "أمام."],
  ["\"Dietro\" è il contrario di:", ["dentro", "accanto", "davanti"], "davanti", "عكس أمام."]
]),

L(28, "حروف الجر للزمن", [
  ["Alle", "في (ساعة)"],
  ["In", "في (شهر/سنة)"],
  ["Il lunedì", "كل يوم اثنين"],
  ["Tra", "بعد (مدة)"],
  ["Da", "منذ"],
  ["Durante", "خلال"],
  ["Prima di", "قبل"],
  ["Dopo", "بعد"]
], [
  ["أنا في العطلة في يوليو.", "Sono in vacanza in luglio."],
  ["نلتقي يوم الاثنين.", "Ci vediamo lunedì."],
  ["الاجتماع في الثالثة.", "La riunione è alle tre."],
  ["أعيش هنا منذ 2010.", "Vivo qui dal 2010."]
], [
  ["La riunione è ___ tre.", ["il", "alle", "in"], "alle", "مع الساعة."],
  ["Vivo qui ___ due anni.", ["da", "tra", "per fino"], "da", "da مع المضارع."],
  ["\"Tra due giorni\" significa:", ["خلال يومين مضيا", "منذ يومين", "بعد يومين"], "بعد يومين", "مستقبل."],
  ["Con i mesi si usa:", ["su", "in", "il"], "in", "in luglio."]
]),

L(29, "Il gerundio", [
  ["Mangiando", "آكلاً"],
  ["Parlando", "متحدثاً"],
  ["Camminando", "ماشياً"],
  ["Ascoltando", "مستمعاً"],
  ["Lavorando", "عاملاً"],
  ["Ridendo", "ضاحكاً"],
  ["Mentre", "بينما"],
  ["Dopo aver", "بعد أن"]
], [
  ["آكل وأنا أشاهد التلفاز.", "Mangio guardando la TV."],
  ["تحدث معي مبتسماً.", "Mi ha parlato sorridendo."],
  ["أستمع إلى الموسيقى أثناء العمل.", "Ascolto musica lavorando."],
  ["تعلمت الإيطالية بالسفر.", "Ho imparato l’italiano viaggiando."]
], [
  ["Mangio ___ la TV.", ["guardato", "in guardare", "guardando"], "guardando", "الجيروندو."],
  ["Sto ___ un libro.", ["leggere", "leggendo", "letto"], "leggendo", "stare + gerundio."],
  ["Il gerundio di \"mangiare\":", ["mangiando", "mangiato", "mangiendo"], "mangiando", "-are: ando."],
  ["Il gerundio di \"scrivere\":", ["scrivendo", "scritto", "scrivando"], "scrivendo", "-ere: endo."]
]),

L(30, "الروابط المنطقية", [
  ["Perché", "لأن"],
  ["Siccome", "بما أن"],
  ["Quindi", "لذلك"],
  ["Per questo", "لهذا السبب"],
  ["Ma", "لكن"],
  ["Però", "غير أن"],
  ["Eppure", "مع ذلك"],
  ["Inoltre", "علاوة على ذلك"]
], [
  ["أنا متعب لأنني عملت.", "Sono stanco perché ho lavorato."],
  ["بما أنها تمطر، سنبقى.", "Siccome piove, restiamo."],
  ["كان متعباً، لذلك نام.", "Era stanco, quindi è andato a letto."],
  ["الجو بارد لكنني خرجت.", "Fa freddo, ma sono uscito."]
], [
  ["Sono stanco ___ ho lavorato.", ["ma", "perché", "o"], "perché", "لأن."],
  ["___ piove, restiamo a casa.", ["Siccome", "Oppure", "Però"], "Siccome", "بما أن."],
  ["\"Quindi\" significa:", ["لأن", "لذلك", "لكن"], "لذلك", "لذلك."],
  ["\"Eppure\" significa:", ["لأن", "مع ذلك", "أيضاً"], "مع ذلك", "مع ذلك."]
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_IT_A2.push(

L(31, "مفردات: السفر", [
  ["Il viaggio", "رحلة"],
  ["Viaggiare", "يسافر"],
  ["Il turista", "سائح"],
  ["La destinazione", "وجهة"],
  ["Il soggiorno", "إقامة"],
  ["L’itinerario", "مسار"],
  ["La guida", "مرشد"],
  ["I bagagli", "أمتعة"]
], [
  ["أحب السفر إلى بلدان جديدة.", "Mi piace viaggiare in paesi nuovi."],
  ["كانت الرحلة ممتعة.", "Il viaggio è stato piacevole."],
  ["ما وجهتك القادمة؟", "Qual è la tua prossima destinazione?"],
  ["المرشد السياحي مفيد.", "La guida turistica è utile."]
], [
  ["Domani partiamo per un ___.", ["cuoco", "viaggio", "letto"], "viaggio", "رحلة."],
  ["Chi viaggia per piacere è un:", ["turista", "pilota", "medico"], "turista", "سائح."],
  ["\"Destinazione\" significa:", ["وجهة", "تذكرة", "أمتعة"], "وجهة", "الوجهة."],
  ["\"Bagagli\" significa:", ["أمتعة", "تذاكر", "جوازات"], "أمتعة", "الأمتعة."]
]),

L(32, "مفردات: المطار", [
  ["L’aeroporto", "مطار"],
  ["La partenza", "مغادرة"],
  ["L’arrivo", "وصول"],
  ["La carta d’imbarco", "بطاقة صعود"],
  ["L’uscita", "بوابة"],
  ["Il volo", "رحلة جوية"],
  ["Il ritardo", "تأخير"],
  ["Il check-in", "تسجيل الوصول"]
], [
  ["الرحلة متأخرة ساعتين.", "Il volo ha due ore di ritardo."],
  ["أين البوابة 12؟", "Dov’è l’uscita 12?"],
  ["هذه بطاقة صعودي وجوازي.", "Ecco la mia carta d’imbarco e il passaporto."],
  ["موعد الوصول العاشرة.", "L’arrivo è alle dieci."]
], [
  ["Per viaggiare all’estero serve il ___.", ["conto", "menù", "passaporto"], "passaporto", "جواز السفر."],
  ["\"Ritardo\" significa:", ["وصول", "مغادرة", "تأخير"], "تأخير", "التأخير."],
  ["In aeroporto \"uscita\" (gate) significa:", ["حقيبة", "تذكرة", "بوابة"], "بوابة", "بوابة الصعود."],
  ["Il contrario di \"partenza\":", ["volo", "ritardo", "arrivo"], "arrivo", "الوصول."]
]),

L(33, "مفردات: الفندق", [
  ["L’albergo", "فندق"],
  ["La prenotazione", "حجز"],
  ["La reception", "استقبال"],
  ["La camera", "غرفة"],
  ["La chiave", "مفتاح"],
  ["La colazione", "إفطار"],
  ["L’ascensore", "مصعد"],
  ["Il piano", "طابق"]
], [
  ["لدي حجز باسم علي.", "Ho una prenotazione a nome Ali."],
  ["أريد غرفة مزدوجة.", "Vorrei una camera doppia."],
  ["المفتاح في الاستقبال.", "La chiave è alla reception."],
  ["الإفطار من السابعة.", "La colazione è dalle sette."]
], [
  ["Ho una ___ per due notti.", ["prenotazione", "colazione", "chiave"], "prenotazione", "الحجز."],
  ["Una camera per una persona:", ["matrimoniale", "doppia", "singola"], "singola", "مفردة."],
  ["\"Lasciare la camera\" significa:", ["الحجز", "الوصول", "تسجيل المغادرة"], "تسجيل المغادرة", "المغادرة."],
  ["\"Ascensore\" significa:", ["سلم", "طابق", "مصعد"], "مصعد", "المصعد."]
]),

L(34, "مفردات: العمل والوظائف", [
  ["L’impiegato", "موظف"],
  ["Il datore di lavoro", "صاحب العمل"],
  ["Il collega", "زميل"],
  ["Lo stipendio", "راتب"],
  ["Il colloquio", "مقابلة"],
  ["La candidatura", "طلب توظيف"],
  ["L’esperienza", "خبرة"],
  ["La competenza", "مهارة"]
], [
  ["أعمل موظفاً في بنك.", "Lavoro come impiegato in una banca."],
  ["راتبي جيد.", "Il mio stipendio è buono."],
  ["لدي مقابلة غداً.", "Domani ho un colloquio."],
  ["أحتاج إلى مزيد من الخبرة.", "Ho bisogno di più esperienza."]
], [
  ["Domani ho un ___ di lavoro.", ["stipendio", "collega", "colloquio"], "colloquio", "مقابلة."],
  ["La persona che lavora con te:", ["datore", "cliente", "collega"], "collega", "زميل."],
  ["\"Stipendio\" significa:", ["عمل", "مقابلة", "راتب"], "راتب", "الراتب."],
  ["\"Esperienza\" significa:", ["مهارة", "خبرة", "راتب"], "خبرة", "الخبرة."]
]),

L(35, "مفردات: مقابلة العمل", [
  ["Candidarsi", "يتقدم لوظيفة"],
  ["Il curriculum", "سيرة ذاتية"],
  ["Il posto", "منصب"],
  ["La laurea", "شهادة جامعية"],
  ["I punti di forza", "نقاط القوة"],
  ["I punti deboli", "نقاط الضعف"],
  ["Sicuro di sé", "واثق"],
  ["Disponibile", "متاح"]
], [
  ["تقدمت لوظيفة جديدة.", "Mi sono candidato per un nuovo lavoro."],
  ["أحتاج إلى تحديث سيرتي الذاتية.", "Devo aggiornare il mio curriculum."],
  ["ما هي نقاط قوتك؟", "Quali sono i suoi punti di forza?"],
  ["أنا متاح من الاثنين.", "Sono disponibile da lunedì."]
], [
  ["La settimana scorsa mi ___ per il posto.", ["sono candidato", "candido", "candiderò"], "sono candidato", "ماضٍ."],
  ["Nel ___ c’è la mia esperienza.", ["curriculum", "stipendio", "posto"], "curriculum", "السيرة."],
  ["\"Punti di forza\" significa:", ["نقاط الضعف", "الشهادات", "نقاط القوة"], "نقاط القوة", "القوة."],
  ["\"Disponibile\" significa:", ["متاح", "مشغول", "غائب"], "متاح", "متاح."]
]),

L(36, "مفردات: التعليم", [
  ["La scuola elementare", "ابتدائية"],
  ["Il liceo", "ثانوية"],
  ["L’università", "جامعة"],
  ["Il diploma", "شهادة"],
  ["La materia", "مادة"],
  ["L’esame", "اختبار"],
  ["I compiti", "واجبات"],
  ["L’insegnante", "معلم"]
], [
  ["أدرس في الجامعة.", "Studio all’università."],
  ["حصلت على شهادة في الهندسة.", "Ho preso la laurea in ingegneria."],
  ["الاختبار غداً.", "L’esame è domani."],
  ["المعلم يشرح الدرس.", "L’insegnante spiega la lezione."]
], [
  ["La mia ___ preferita è la matematica.", ["materia", "scuola", "laurea"], "materia", "المادة."],
  ["La scuola per i bambini:", ["liceo", "elementare", "università"], "elementare", "ابتدائية."],
  ["\"Diploma\" significa:", ["مادة", "اختبار", "شهادة"], "شهادة", "شهادة."],
  ["\"Compiti\" significa:", ["اختبارات", "دروس", "واجبات"], "واجبات", "الواجب."]
]),

L(37, "مفردات: الحياة الجامعية", [
  ["La lezione", "محاضرة"],
  ["Il professore", "أستاذ"],
  ["La biblioteca", "مكتبة"],
  ["L’associazione studentesca", "اتحاد طلابي"],
  ["La borsa di studio", "منحة"],
  ["Il campus", "حرم جامعي"],
  ["La tesi", "أطروحة"],
  ["Il semestre", "فصل دراسي"]
], [
  ["المحاضرة تبدأ في التاسعة.", "La lezione comincia alle nove."],
  ["أدرس في المكتبة.", "Studio in biblioteca."],
  ["حصلت على منحة.", "Ho ottenuto una borsa di studio."],
  ["هذا الفصل صعب.", "Questo semestre è difficile."]
], [
  ["Ogni lunedì seguo una ___.", ["borsa", "biblioteca", "lezione"], "lezione", "محاضرة."],
  ["Un luogo pieno di libri:", ["biblioteca", "mensa", "libreria universitaria chiusa"], "biblioteca", "المكتبة."],
  ["\"Borsa di studio\" significa:", ["حقيبة مدرسية", "منحة", "محاضرة"], "منحة", "منحة."],
  ["\"Semestre\" significa:", ["شهر", "سنة", "فصل دراسي"], "فصل دراسي", "نصف سنة."]
]),

L(38, "مفردات: الصحة والمرض", [
  ["La malattia", "مرض"],
  ["Il sintomo", "عَرَض"],
  ["Il dolore", "ألم"],
  ["La febbre", "حمى"],
  ["La tosse", "سعال"],
  ["Il mal di testa", "صداع"],
  ["La medicina", "دواء"],
  ["Guarire", "يتعافى"]
], [
  ["أشعر بصداع.", "Ho mal di testa."],
  ["أعراضك خطيرة.", "I suoi sintomi sono seri."],
  ["تناول الدواء مرتين يومياً.", "Prenda la medicina due volte al giorno."],
  ["تعافى بعد أسبوع.", "È guarito dopo una settimana."]
], [
  ["Ho il ___.", ["mal di testa", "medico", "medicina"], "mal di testa", "صداع."],
  ["I segni di una malattia sono i:", ["farmaci", "sintomi", "medici"], "sintomi", "الأعراض."],
  ["\"Guarire\" significa:", ["يتعافى", "يعطس", "يمرض"], "يتعافى", "يتعافى."],
  ["\"Tosse\" significa:", ["ألم", "سعال", "حمى"], "سعال", "السعال."]
]),

L(39, "مفردات: عند الطبيب", [
  ["L’appuntamento", "موعد"],
  ["Visitare", "يفحص"],
  ["La ricetta", "وصفة طبية"],
  ["La farmacia", "صيدلية"],
  ["L’allergia", "حساسية"],
  ["La puntura", "حقنة"],
  ["Il paziente", "مريض"],
  ["La clinica", "عيادة"]
], [
  ["لدي موعد مع الطبيب.", "Ho un appuntamento con il medico."],
  ["الطبيب سيفحصك الآن.", "Il medico la visita adesso."],
  ["خذ هذه الوصفة إلى الصيدلية.", "Porti questa ricetta in farmacia."],
  ["هل لديك حساسية من البنسلين؟", "È allergico alla penicillina?"]
], [
  ["Il medico ti ___.", ["invita", "visita", "spiega"], "visita", "يفحص."],
  ["Il foglio per le medicine:", ["appuntamento", "referto d’esame", "ricetta"], "ricetta", "وصفة."],
  ["Le medicine si comprano in:", ["farmacia", "banca", "scuola"], "farmacia", "الصيدلية."],
  ["\"Paziente\" (dal medico) significa:", ["مريض", "ممرض", "طبيب"], "مريض", "المريض."]
]),

L(40, "مفردات: الطعام والطبخ", [
  ["Bollire", "يغلي"],
  ["Friggere", "يقلي"],
  ["Cuocere al forno", "يخبز"],
  ["Grigliare", "يشوي"],
  ["La ricetta", "وصفة طعام"],
  ["L’ingrediente", "مكوّن"],
  ["Il sale", "ملح"],
  ["Il pepe", "فلفل"]
], [
  ["أغلي الماء للشاي.", "Faccio bollire l’acqua per il tè."],
  ["نقلي البيض بالزيت.", "Friggiamo le uova nell’olio."],
  ["أمي تخبز الكعكة.", "Mia madre cuoce la torta al forno."],
  ["أحتاج إلى الوصفة.", "Ho bisogno della ricetta."]
], [
  ["Prima fai ___ l’acqua.", ["bollire", "friggere", "grigliare"], "bollire", "يغلي."],
  ["Il pane si cuoce ___.", ["al forno", "in frigo", "in padella con acqua"], "al forno", "في الفرن."],
  ["\"Ingrediente\" significa:", ["طبق", "وصفة", "مكوّن"], "مكوّن", "مكوّن."],
  ["\"Friggere\" significa:", ["يقلي", "يغلي", "يشوي"], "يقلي", "يقلي."]
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_IT_A2.push(

L(41, "مفردات: المطعم", [
  ["Il menù", "قائمة"],
  ["Il cameriere", "نادل"],
  ["Il conto", "فاتورة"],
  ["Ordinare", "يطلب"],
  ["L’antipasto", "مقبلات"],
  ["Il secondo", "الطبق الرئيسي الثاني"],
  ["Il dolce", "حلوى"],
  ["La mancia", "بقشيش"]
], [
  ["أريد قائمة الطعام.", "Vorrei il menù."],
  ["ماذا تريدون أن تطلبوا؟", "Che cosa volete ordinare?"],
  ["الفاتورة من فضلك.", "Il conto, per favore."],
  ["أريد حلوى بعد الطعام.", "Voglio un dolce dopo il pasto."]
], [
  ["Il ___, per favore!", ["cameriere", "conto", "menù vecchio"], "conto", "الفاتورة."],
  ["La prima portata del pasto:", ["dolce", "caffè", "antipasto"], "antipasto", "المقبلات."],
  ["\"Dolce\" (a tavola) significa:", ["فاتورة", "حلوى", "ملح"], "حلوى", "الحلوى."],
  ["\"Mancia\" significa:", ["قائمة", "فاتورة", "بقشيش"], "بقشيش", "البقشيش."]
]),

L(42, "مفردات: التسوق", [
  ["Il commesso", "بائع"],
  ["Il cliente", "زبون"],
  ["Il carrello", "عربة"],
  ["La cassa", "صندوق الدفع"],
  ["Lo sconto", "خصم"],
  ["Lo scontrino", "إيصال"],
  ["Il rimborso", "استرداد"],
  ["I saldi", "تخفيضات"]
], [
  ["أحتاج إلى عربة تسوق.", "Ho bisogno di un carrello."],
  ["هل يوجد خصم؟", "C’è uno sconto?"],
  ["أريد إيصالاً.", "Vorrei lo scontrino."],
  ["الدفع عند الصندوق.", "Si paga alla cassa."]
], [
  ["Chi compra è un:", ["cameriere", "cliente", "commesso"], "cliente", "زبون."],
  ["\"Sconto\" significa:", ["خصم", "إيصال", "سعر"], "خصم", "الخصم."],
  ["\"Rimborso\" significa:", ["استرداد", "خصم", "دفع"], "استرداد", "الاسترداد."],
  ["Si paga alla ___.", ["vetrina", "carrello", "cassa"], "cassa", "الصندوق."]
]),

L(43, "مفردات: الملابس والموضة", [
  ["La taglia", "مقاس"],
  ["Stare bene", "يليق"],
  ["Lo stile", "نمط"],
  ["La moda", "موضة"],
  ["Adattarsi", "يلائم"],
  ["Abbinare", "ينسّق"],
  ["Provare", "يقيس / يجرّب"],
  ["La tendenza", "اتجاه"]
], [
  ["ما مقاسك؟", "Che taglia porti?"],
  ["هل يليق بي هذا؟", "Mi sta bene questo?"],
  ["هذا القميص يلائمك.", "Questa camicia ti sta bene."],
  ["هل يمكنني تجربته؟", "Posso provarlo?"]
], [
  ["Posso ___ questo vestito?", ["provare", "leggere", "portare via gratis"], "provare", "يقيس."],
  ["Questa gonna ti ___ bene.", ["sta", "è", "ha"], "sta", "stare bene."],
  ["\"Moda\" significa:", ["مقاس", "موضة", "نوع"], "موضة", "الموضة."],
  ["\"Taglia\" significa:", ["سعر", "مقاس", "لون"], "مقاس", "المقاس."]
]),

L(44, "مفردات: المال والبنوك", [
  ["Il conto corrente", "حساب جارٍ"],
  ["I contanti", "نقد"],
  ["Il prestito", "قرض"],
  ["La carta di credito", "بطاقة ائتمان"],
  ["Prelevare", "يسحب"],
  ["Versare", "يودع"],
  ["L’interesse", "فائدة"],
  ["Il saldo", "رصيد"]
], [
  ["أريد فتح حساب.", "Voglio aprire un conto."],
  ["أريد سحب مئة يورو.", "Voglio prelevare cento euro."],
  ["ما رصيدي؟", "Qual è il mio saldo?"],
  ["الدفع بالبطاقة ممكن.", "Si può pagare con la carta."]
], [
  ["Voglio ___ soldi dal bancomat.", ["versare", "saldare un voto", "prelevare"], "prelevare", "سحب."],
  ["Mettere soldi in banca:", ["versare", "spendere", "prelevare"], "versare", "إيداع."],
  ["\"Prestito\" significa:", ["حساب", "قرض", "رصيد"], "قرض", "القرض."],
  ["\"Saldo\" (in banca) significa:", ["فائدة", "رصيد", "قرض"], "رصيد", "الرصيد."]
]),

L(45, "مفردات: المدينة والحي", [
  ["Il quartiere", "حي"],
  ["Il centro", "وسط المدينة"],
  ["La periferia", "ضاحية"],
  ["Il marciapiede", "رصيف"],
  ["Il traffico", "مرور"],
  ["L’incrocio", "تقاطع"],
  ["La fermata dell’autobus", "موقف الحافلة"],
  ["Il grattacielo", "ناطحة سحاب"]
], [
  ["أعيش في حي هادئ.", "Abito in un quartiere tranquillo."],
  ["وسط المدينة مزدحم.", "Il centro è affollato."],
  ["المرور سيئ اليوم.", "Oggi il traffico è brutto."],
  ["الموقف قريب.", "La fermata è vicina."]
], [
  ["Abito in un ___ tranquillo.", ["traffico", "quartiere", "incrocio"], "quartiere", "الحي."],
  ["\"Traffico\" significa:", ["شارع", "سيارة", "مرور"], "مرور", "المرور."],
  ["\"Periferia\" significa:", ["طريق", "وسط", "ضاحية"], "ضاحية", "الضاحية."],
  ["\"Grattacielo\" significa:", ["ناطحة سحاب", "برج ساعة", "جسر"], "ناطحة سحاب", "ناطحة سحاب."]
]),

L(46, "مفردات: المنزل والأثاث", [
  ["I mobili", "أثاث"],
  ["Il divano", "أريكة"],
  ["L’armadio", "خزانة ملابس"],
  ["Lo scaffale", "رف"],
  ["Il tappeto", "سجادة"],
  ["Le tende", "ستائر"],
  ["Il soffitto", "سقف"],
  ["Il pavimento", "أرضية"]
], [
  ["الأثاث جديد.", "I mobili sono nuovi."],
  ["الأريكة في غرفة المعيشة.", "Il divano è in soggiorno."],
  ["الستائر جميلة.", "Le tende sono belle."],
  ["الكتاب على الرف.", "Il libro è sullo scaffale."]
], [
  ["Ci sediamo sul ___.", ["scaffale", "soffitto", "divano"], "divano", "الأريكة."],
  ["I vestiti vanno nell’___.", ["ascensore", "ombrello", "armadio"], "armadio", "الخزانة."],
  ["\"Soffitto\" significa:", ["أرضية", "سقف", "جدار"], "سقف", "السقف."],
  ["\"Tappeto\" significa:", ["ستارة", "رف", "سجادة"], "سجادة", "السجادة."]
]),

L(47, "مفردات: التكنولوجيا والإنترنت", [
  ["Il sito web", "موقع"],
  ["L’applicazione", "تطبيق"],
  ["Scaricare", "ينزّل"],
  ["Caricare", "يرفع"],
  ["La password", "كلمة مرور"],
  ["Il nome utente", "اسم المستخدم"],
  ["Il Wi-Fi", "واي فاي"],
  ["Ricaricare", "يشحن"]
], [
  ["ما اسم المستخدم؟", "Qual è il nome utente?"],
  ["نسيت كلمة المرور.", "Ho dimenticato la password."],
  ["أريد تنزيل التطبيق.", "Voglio scaricare l’applicazione."],
  ["الواي فاي بطيء.", "Il Wi-Fi è lento."]
], [
  ["Devo ___ il file da internet.", ["friggere", "scaricare", "ricaricare"], "scaricare", "تنزيل."],
  ["Per accedere serve la ___.", ["tastiera", "tenda", "password"], "password", "كلمة المرور."],
  ["\"Caricare\" (un file) significa:", ["يحذف", "يرفع", "ينزّل"], "يرفع", "الرفع."],
  ["\"Ricaricare il telefono\" significa:", ["يشحن الهاتف", "يغلق الهاتف", "يبيع الهاتف"], "يشحن الهاتف", "الشحن."]
]),

L(48, "مفردات: وسائل التواصل الاجتماعي", [
  ["Il post", "منشور"],
  ["Il mi piace", "إعجاب"],
  ["Il commento", "تعليق"],
  ["Condividere", "يشارك"],
  ["Il follower", "متابع"],
  ["La bacheca", "صفحة المنشورات"],
  ["Il profilo", "ملف شخصي"],
  ["La notifica", "إشعار"]
], [
  ["أنشر صورة كل يوم.", "Pubblico una foto ogni giorno."],
  ["إعجابات كثيرة على الصورة.", "Molti mi piace sulla foto."],
  ["أضفت تعليقاً.", "Ho aggiunto un commento."],
  ["لدي إشعارات جديدة.", "Ho nuove notifiche."]
], [
  ["Ieri ___ una foto.", ["pubblicherò", "ho pubblicato", "pubblico"], "ho pubblicato", "ماضٍ."],
  ["Lei ha diecimila ___.", ["follower", "profili", "commenti vocali"], "follower", "متابعين."],
  ["\"Profilo\" significa:", ["ملف شخصي", "منشور", "إعجاب"], "ملف شخصي", "الملف."],
  ["\"Condividere\" significa:", ["يحذف", "يعلق", "يشارك"], "يشارك", "المشاركة."]
]),

L(49, "مفردات: الاتصالات", [
  ["La chiamata", "مكالمة"],
  ["Il messaggio", "رسالة"],
  ["L’SMS", "رسالة نصية"],
  ["L’email", "بريد إلكتروني"],
  ["La chat", "دردشة"],
  ["La risposta", "رد"],
  ["Il contatto", "جهة اتصال"],
  ["La rete", "شبكة"]
], [
  ["سأرسل لك رسالة.", "Ti mando un messaggio."],
  ["أرسلت بريداً إلكترونياً.", "Ho mandato un’email."],
  ["الشبكة ضعيفة.", "La rete è debole."],
  ["يرجى الرد قريباً.", "Per favore, rispondi presto."]
], [
  ["Ti mando un’___.", ["contatto", "rete", "email"], "email", "بريد."],
  ["Un breve messaggio sul cellulare:", ["rete", "SMS", "chiamata"], "SMS", "رسالة نصية."],
  ["\"Risposta\" significa:", ["اتصال", "سؤال", "رد"], "رد", "الرد."],
  ["\"Rete\" significa:", ["هاتف", "شبكة", "رسالة"], "شبكة", "الشبكة."]
]),

L(50, "مفردات: الطقس والفصول", [
  ["Le previsioni", "توقعات"],
  ["La temperatura", "درجة الحرارة"],
  ["L’umidità", "رطوبة"],
  ["La brezza", "نسيم"],
  ["La tempesta", "عاصفة"],
  ["Il lampo", "برق"],
  ["Il tuono", "رعد"],
  ["L’arcobaleno", "قوس قزح"]
], [
  ["الجو حار ورطب.", "Fa caldo e c’è umidità."],
  ["هناك عاصفة قادمة.", "Sta arrivando una tempesta."],
  ["درجة الحرارة 30 اليوم.", "Oggi la temperatura è di 30 gradi."],
  ["رأيت قوس قزح.", "Ho visto un arcobaleno."]
], [
  ["La ___ è di 25 gradi.", ["brezza", "temperatura", "tempesta"], "temperatura", "الحرارة."],
  ["La luce forte nel cielo:", ["tuono", "lampo", "arcobaleno"], "lampo", "البرق."],
  ["Il rumore del temporale:", ["umidità", "brezza", "tuono"], "tuono", "الرعد."],
  ["\"Previsioni\" significa:", ["توقعات", "مطر", "رياح"], "توقعات", "التوقعات."]
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_IT_A2.push(

L(51, "مفردات: البيئة", [
  ["L’inquinamento", "تلوث"],
  ["L’ambiente", "بيئة"],
  ["Riciclare", "يعيد التدوير"],
  ["I rifiuti", "نفايات"],
  ["Il cambiamento climatico", "تغير المناخ"],
  ["L’energia", "طاقة"],
  ["Rinnovabile", "متجدد"],
  ["Proteggere", "يحمي"]
], [
  ["يجب أن نحمي البيئة.", "Dobbiamo proteggere l’ambiente."],
  ["التلوث مشكلة كبيرة.", "L’inquinamento è un grande problema."],
  ["يجب إعادة تدوير النفايات.", "Bisogna riciclare i rifiuti."],
  ["الطاقة المتجددة مهمة.", "L’energia rinnovabile è importante."]
], [
  ["Dobbiamo ___ l’ambiente.", ["proteggere", "inquinare", "buttare"], "proteggere", "يحمي."],
  ["___ fa male alla natura.", ["Il riciclo", "La tutela", "L’inquinamento"], "L’inquinamento", "التلوث."],
  ["\"Rinnovabile\" significa:", ["نفايات", "متجدد", "محدود"], "متجدد", "متجدد."],
  ["\"Rifiuti\" significa:", ["نفايات", "مناخ", "طاقة"], "نفايات", "النفايات."]
]),

L(52, "مفردات: الحيوانات والطبيعة", [
  ["L’animale selvatico", "حيوان بري"],
  ["La foresta", "غابة"],
  ["Il deserto", "صحراء"],
  ["L’oceano", "محيط"],
  ["La montagna", "جبل"],
  ["Il fiume", "نهر"],
  ["Il lago", "بحيرة"],
  ["L’isola", "جزيرة"]
], [
  ["الأسد حيوان بري.", "Il leone è un animale selvatico."],
  ["الغابة مليئة بالأشجار.", "La foresta è piena di alberi."],
  ["المحيط مكان جميل.", "L’oceano è un bel posto."],
  ["هناك جزيرة صغيرة.", "C’è una piccola isola."]
], [
  ["Una grande area con molti alberi:", ["oceano", "deserto", "foresta"], "foresta", "الغابة."],
  ["Un’area secca e sabbiosa:", ["lago", "deserto", "foresta"], "deserto", "الصحراء."],
  ["\"Fiume\" significa:", ["جبل", "بحر", "نهر"], "نهر", "النهر."],
  ["\"Isola\" significa:", ["جزيرة", "نهر", "بحيرة"], "جزيرة", "الجزيرة."]
]),

L(53, "مفردات: الرياضة", [
  ["Il calcio", "كرة القدم"],
  ["La pallacanestro", "كرة السلة"],
  ["Il tennis", "تنس"],
  ["Il nuoto", "سباحة"],
  ["La squadra", "فريق"],
  ["L’arbitro", "حكم"],
  ["L’allenatore", "مدرب"],
  ["Il campionato", "بطولة"]
], [
  ["أحب مشاهدة كرة القدم.", "Mi piace guardare il calcio."],
  ["الفريق فاز بالمباراة.", "La squadra ha vinto la partita."],
  ["الحكم أعطى بطاقة حمراء.", "L’arbitro ha dato un cartellino rosso."],
  ["البطولة تبدأ غداً.", "Il campionato comincia domani."]
], [
  ["Un gruppo di giocatori:", ["squadra", "arbitro", "partita"], "squadra", "الفريق."],
  ["Chi dirige la partita:", ["tifoso", "arbitro", "allenatore"], "arbitro", "الحكم."],
  ["\"Allenatore\" significa:", ["مدرب", "لاعب", "حكم"], "مدرب", "المدرب."],
  ["\"Nuoto\" significa:", ["سباحة", "تنس", "جري"], "سباحة", "السباحة."]
]),

L(54, "مفردات: الهوايات ووقت الفراغ", [
  ["Il passatempo", "هواية"],
  ["Collezionare", "يجمع"],
  ["La fotografia", "تصوير"],
  ["Il giardinaggio", "بستنة"],
  ["La pittura", "رسم"],
  ["Il lavoro a maglia", "حياكة"],
  ["Gli scacchi", "شطرنج"],
  ["La pesca", "صيد السمك"]
], [
  ["هوايتي التصوير.", "Il mio passatempo è la fotografia."],
  ["أحب جمع الطوابع.", "Mi piace collezionare francobolli."],
  ["يلعب الشطرنج كل مساء.", "Gioca a scacchi ogni sera."],
  ["البستنة مريحة.", "Il giardinaggio è rilassante."]
], [
  ["Il mio ___ è la pittura.", ["tempo atmosferico", "passatempo", "stipendio"], "passatempo", "الهواية."],
  ["A lei piace ___.", ["dipingere", "dipinto ieri", "dipinge"], "dipingere", "mi piace + مصدر."],
  ["\"Collezionare\" significa:", ["يرسم", "يلعب", "يجمع"], "يجمع", "يجمع."],
  ["\"Scacchi\" significa:", ["شطرنج", "ورق", "كرة"], "شطرنج", "الشطرنج."]
]),

L(55, "مفردات: الترفيه والأفلام", [
  ["Il film", "فيلم"],
  ["Il cinema", "سينما"],
  ["L’attore", "ممثل"],
  ["Il regista", "مخرج"],
  ["La trama", "حبكة"],
  ["Il personaggio", "شخصية"],
  ["Il seguito", "جزء ثانٍ"],
  ["Il trailer", "إعلان الفيلم"]
], [
  ["شاهدت فيلماً رائعاً أمس.", "Ieri ho visto un film stupendo."],
  ["المخرج مشهور.", "Il regista è famoso."],
  ["الحبكة مثيرة.", "La trama è avvincente."],
  ["شخصيتي المفضلة هي البطل.", "Il mio personaggio preferito è l’eroe."]
], [
  ["Chi dirige un film:", ["attore", "regista", "personaggio"], "regista", "المخرج."],
  ["La storia di un film:", ["trama", "cinema", "trailer"], "trama", "الحبكة."],
  ["\"Trailer\" significa:", ["فيلم", "مخرج", "إعلان الفيلم"], "إعلان الفيلم", "الإعلان."],
  ["\"Seguito\" (di un film) significa:", ["نهاية", "جزء ثانٍ", "إعلان"], "جزء ثانٍ", "الجزء الثاني."]
]),

L(56, "مفردات: الموسيقى", [
  ["La canzone", "أغنية"],
  ["Il cantante", "مغنٍ"],
  ["Il gruppo", "فرقة"],
  ["Il concerto", "حفل موسيقي"],
  ["Il testo", "كلمات الأغنية"],
  ["Lo strumento", "آلة موسيقية"],
  ["L’album", "ألبوم"],
  ["La melodia", "لحن"]
], [
  ["هذه أغنيتي المفضلة.", "È la mia canzone preferita."],
  ["المغني مشهور.", "Il cantante è famoso."],
  ["لدينا حفل الليلة.", "Stasera abbiamo un concerto."],
  ["أعزف على الجيتار.", "Suono la chitarra."]
], [
  ["Adoro questa ___.", ["album", "gruppo", "canzone"], "canzone", "الأغنية (مؤنث)."],
  ["Un insieme di musicisti:", ["cantante", "album", "gruppo"], "gruppo", "الفرقة."],
  ["Io ___ il pianoforte.", ["gioco", "suono", "faccio"], "suono", "suonare للآلات."],
  ["\"Strumento\" significa:", ["ألبوم", "أغنية", "آلة موسيقية"], "آلة موسيقية", "الآلة."]
]),

L(57, "مفردات: القراءة والكتب", [
  ["Il romanzo", "رواية"],
  ["L’autore", "مؤلف"],
  ["Il capitolo", "فصل"],
  ["La pagina", "صفحة"],
  ["La trama", "حبكة"],
  ["Il genere", "نوع أدبي"],
  ["La poesia", "قصيدة / شعر"],
  ["L’editore", "ناشر"]
], [
  ["أقرأ رواية جديدة.", "Leggo un nuovo romanzo."],
  ["المؤلف مشهور.", "L’autore è famoso."],
  ["هذا الفصل ممتع.", "Questo capitolo è interessante."],
  ["أحب الشعر.", "Mi piace la poesia."]
], [
  ["Un lungo libro di narrativa:", ["romanzo", "poesia", "pagina"], "romanzo", "رواية."],
  ["Chi scrive un libro:", ["lettore", "editore", "autore"], "autore", "المؤلف."],
  ["\"Capitolo\" significa:", ["غلاف", "صفحة", "فصل"], "فصل", "الفصل."],
  ["\"Editore\" significa:", ["ناشر", "قارئ", "مؤلف"], "ناشر", "الناشر."]
]),

L(58, "مفردات: العلاقات", [
  ["Il rapporto", "علاقة"],
  ["L’amicizia", "صداقة"],
  ["Il matrimonio", "زواج"],
  ["La fiducia", "ثقة"],
  ["Il rispetto", "احترام"],
  ["L’amore", "حب"],
  ["Il partner", "شريك"],
  ["La coppia", "زوجان"]
], [
  ["علاقتنا قوية.", "Il nostro rapporto è forte."],
  ["الصداقة كنز.", "L’amicizia è un tesoro."],
  ["الثقة أساس كل علاقة.", "La fiducia è la base di ogni rapporto."],
  ["هما زوجان سعيدان.", "Sono una coppia felice."]
], [
  ["Abbiamo un buon ___.", ["amicizia", "rapporto", "coppia"], "rapporto", "العلاقة (مذكر)."],
  ["Dovete ___ a vicenda.", ["dimenticarvi", "ignorarvi", "rispettarvi"], "rispettarvi", "الاحترام."],
  ["\"Fiducia\" significa:", ["زواج", "ثقة", "حب"], "ثقة", "الثقة."],
  ["\"Coppia\" significa:", ["عائلة", "فرد", "زوجان"], "زوجان", "الزوجان."]
]),

L(59, "مفردات: العائلة والأصدقاء", [
  ["Il parente", "قريب"],
  ["L’amico intimo", "صديق مقرب"],
  ["Il migliore amico", "أفضل صديق"],
  ["Il vicino", "جار"],
  ["Il padrino", "عرّاب"],
  ["I suoceri", "أهل الزوج أو الزوجة"],
  ["I fratelli", "الإخوة"],
  ["Il gemello", "توأم"]
], [
  ["أخي هو أفضل صديق لي.", "Mio fratello è il mio migliore amico."],
  ["جارنا لطيف.", "Il nostro vicino è gentile."],
  ["لدي ثلاثة إخوة.", "Ho tre fratelli."],
  ["هما توأم.", "Sono gemelli."]
], [
  ["Chi abita accanto a te:", ["gemello", "vicino", "parente"], "vicino", "الجار."],
  ["I genitori di tua moglie:", ["suoceri", "padrini", "cugini"], "suoceri", "الأصهار."],
  ["\"Parenti\" significa:", ["الوالدان فقط", "أقارب", "جيران"], "أقارب", "parenti = أقارب، أما الوالدان فهم genitori."],
  ["\"Gemello\" significa:", ["جار", "توأم", "ابن عم"], "توأم", "التوأم."]
]),

L(60, "مفردات: المشاعر", [
  ["Entusiasta", "متحمس"],
  ["Nervoso", "متوتر"],
  ["Fiero", "فخور"],
  ["Geloso", "غيور"],
  ["Deluso", "محبط"],
  ["Grato", "ممتن"],
  ["Confuso", "مرتبك"],
  ["Preoccupato", "قلق"]
], [
  ["أنا متحمس للرحلة.", "Sono entusiasta per il viaggio."],
  ["أنا قلق بشأن الامتحان.", "Sono preoccupato per l’esame."],
  ["أنا فخور بك.", "Sono fiero di te."],
  ["أنا ممتن لمساعدتك.", "Ti sono grato per l’aiuto."]
], [
  ["Sono ___ per l’esame.", ["preoccupato", "fiero", "grato"], "preoccupato", "قلق."],
  ["Sono ___ di mio figlio.", ["fiero", "nervoso", "confuso"], "fiero", "فخور."],
  ["\"Grato\" significa:", ["ممتن", "غاضب", "قلق"], "ممتن", "ممتن."],
  ["\"Deluso\" significa:", ["غيور", "محبط", "سعيد"], "محبط", "خيبة أمل."]
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_IT_A2.push(

L(61, "مفردات: الشخصية", [
  ["Socievole", "اجتماعي"],
  ["Timido", "خجول"],
  ["Ambizioso", "طموح"],
  ["Affidabile", "موثوق"],
  ["Onesto", "صادق"],
  ["Generoso", "كريم"],
  ["Paziente", "صبور"],
  ["Egoista", "أناني"]
], [
  ["هو شخص اجتماعي.", "È una persona socievole."],
  ["هي طموحة جداً.", "Lei è molto ambiziosa."],
  ["أختي كريمة.", "Mia sorella è generosa."],
  ["صديقي موثوق.", "Il mio amico è affidabile."]
], [
  ["Chi aiuta molto gli altri è ___.", ["egoista", "generoso", "timido"], "generoso", "كريم."],
  ["Una persona di cui ti puoi fidare è ___.", ["affidabile", "timida", "pigra"], "affidabile", "موثوق."],
  ["\"Socievole\" significa:", ["اجتماعي", "خجول", "أناني"], "اجتماعي", "اجتماعي."],
  ["Il contrario di \"egoista\":", ["timido", "generoso", "pigro"], "generoso", "كريم."]
]),

L(62, "مفردات: وصف المظهر", [
  ["I capelli ricci", "شعر مجعد"],
  ["I capelli lisci", "شعر مستقيم"],
  ["Calvo", "أصلع"],
  ["La barba", "لحية"],
  ["I baffi", "شارب"],
  ["Le lentiggini", "نمش"],
  ["Magro", "نحيف"],
  ["In sovrappeso", "زائد الوزن"]
], [
  ["أخي شعره مجعد.", "Mio fratello ha i capelli ricci."],
  ["الرجل أصلع.", "L’uomo è calvo."],
  ["جدي لديه لحية.", "Mio nonno ha la barba."],
  ["هي نحيفة وطويلة.", "Lei è magra e alta."]
], [
  ["Lui ha i capelli ___.", ["riccio", "ricce", "ricci"], "ricci", "جمع مذكر."],
  ["Un uomo senza capelli è ___.", ["calvo", "magro", "biondo"], "calvo", "أصلع."],
  ["I peli sopra la bocca:", ["baffi", "lentiggini", "barba"], "baffi", "الشارب."],
  ["\"Magro\" significa:", ["سمين", "طويل", "نحيف"], "نحيف", "نحيف."]
]),

L(63, "مفردات: وصف الأماكن", [
  ["Affollato", "مزدحم"],
  ["Tranquillo", "هادئ"],
  ["Inquinato", "ملوث"],
  ["Moderno", "حديث"],
  ["Storico", "تاريخي"],
  ["Colorato", "ملوّن"],
  ["Rumoroso", "صاخب"],
  ["Vivace", "حيوي"]
], [
  ["المدينة مزدحمة جداً.", "La città è molto affollata."],
  ["القرية هادئة.", "Il paese è tranquillo."],
  ["هذا حي تاريخي.", "È un quartiere storico."],
  ["السوق حيوي.", "Il mercato è vivace."]
], [
  ["Un posto silenzioso è ___.", ["tranquillo", "rumoroso", "affollato"], "tranquillo", "هادئ."],
  ["Un posto con molta gente è ___.", ["affollato", "vuoto", "tranquillo"], "affollato", "مزدحم."],
  ["\"Storico\" significa:", ["حديث", "تاريخي", "ملوث"], "تاريخي", "تاريخي."],
  ["\"Vivace\" significa:", ["حيوي", "هادئ", "قذر"], "حيوي", "حيوي."]
]),

L(64, "مفردات: وصف الأشياء", [
  ["Morbido", "ناعم / طري"],
  ["Duro", "صلب"],
  ["Pesante", "ثقيل"],
  ["Leggero", "خفيف"],
  ["Liscio", "أملس"],
  ["Ruvido", "خشن"],
  ["Affilato", "حاد"],
  ["Rotto", "مكسور"]
], [
  ["السرير طري.", "Il letto è morbido."],
  ["السكين حادة.", "Il coltello è affilato."],
  ["هذه الحقيبة ثقيلة.", "Questa borsa è pesante."],
  ["الهاتف مكسور.", "Il telefono è rotto."]
], [
  ["Il coltello è molto ___.", ["affilato", "liscio", "morbido"], "affilato", "حاد."],
  ["Il contrario di \"pesante\":", ["leggero", "affilato", "duro"], "leggero", "خفيف."],
  ["\"Ruvido\" significa:", ["حاد", "خشن", "أملس"], "خشن", "خشن."],
  ["\"Rotto\" significa:", ["قوي", "مكسور", "جديد"], "مكسور", "مكسور."]
]),

L(65, "مفردات: النقل والاتجاهات", [
  ["La rotonda", "دوّار"],
  ["Il semaforo", "إشارة مرور"],
  ["L’autostrada", "طريق سريع"],
  ["Il binario", "رصيف القطار"],
  ["L’incrocio", "تقاطع"],
  ["Il ponte", "جسر"],
  ["La galleria", "نفق"],
  ["Andata e ritorno", "ذهاب وعودة"]
], [
  ["انعطف عند الإشارة.", "Giri al semaforo."],
  ["الجسر طويل.", "Il ponte è lungo."],
  ["النفق مظلم.", "La galleria è buia."],
  ["أريد تذكرة ذهاب وعودة.", "Vorrei un biglietto di andata e ritorno."]
], [
  ["Fermati al ___.", ["ponte", "semaforo", "binario"], "semaforo", "الإشارة."],
  ["Una strada sopra l’acqua:", ["ponte", "galleria", "incrocio"], "ponte", "جسر."],
  ["\"Rotonda\" significa:", ["جسر", "نفق", "دوّار"], "دوّار", "الدوّار."],
  ["Il treno parte dal ___ 3.", ["semaforo", "binario", "volante"], "binario", "رصيف القطار."]
]),

L(66, "مفردات: الأعياد والاحتفالات", [
  ["Festeggiare", "يحتفل"],
  ["La tradizione", "تقليد"],
  ["I fuochi d’artificio", "ألعاب نارية"],
  ["La sfilata", "استعراض"],
  ["La candela", "شمعة"],
  ["Il regalo", "هدية"],
  ["La cerimonia", "مراسم"],
  ["L’invitato", "مدعو"]
], [
  ["نحتفل بالعيد غداً.", "Domani festeggiamo la festa."],
  ["هذا تقليد قديم.", "È una vecchia tradizione."],
  ["هناك ألعاب نارية.", "Ci sono i fuochi d’artificio."],
  ["نحن مدعوون إلى الحفل.", "Siamo invitati alla festa."]
], [
  ["Noi ___ il Capodanno.", ["festeggiamo", "festeggia", "festeggiare"], "festeggiamo", "مع noi."],
  ["Luci colorate nel cielo:", ["candele", "fuochi d’artificio", "sfilata"], "fuochi d’artificio", "ألعاب نارية."],
  ["\"Regalo\" significa:", ["هدية", "احتفال", "تقليد"], "هدية", "الهدية."],
  ["\"Sfilata\" significa:", ["استعراض", "مراسم", "هدية"], "استعراض", "الاستعراض."]
]),

L(67, "مفردات: الثقافة والتقاليد", [
  ["La cultura", "ثقافة"],
  ["L’usanza", "عرف"],
  ["Il patrimonio", "تراث"],
  ["La lingua", "لغة"],
  ["La credenza", "معتقد"],
  ["Il festival", "مهرجان"],
  ["Il folclore", "فلكلور"],
  ["La generazione", "جيل"]
], [
  ["الثقافة العربية غنية.", "La cultura araba è ricca."],
  ["هذا عرف قديم.", "È una vecchia usanza."],
  ["اللغة جزء من الثقافة.", "La lingua fa parte della cultura."],
  ["يجب حماية هذا التراث.", "Questo patrimonio va protetto."]
], [
  ["___ fa parte della nostra identità.", ["La cultura", "Lo scontrino", "Il traffico"], "La cultura", "الثقافة."],
  ["Un’abitudine tramandata:", ["lingua", "festival", "usanza"], "usanza", "العرف."],
  ["\"Patrimonio\" significa:", ["لغة", "تراث", "ثقافة"], "تراث", "التراث."],
  ["\"Generazione\" significa:", ["عرف", "مهرجان", "جيل"], "جيل", "الجيل."]
]),

L(68, "مفردات: الأخبار والإعلام", [
  ["Le notizie", "أخبار"],
  ["Il giornale", "صحيفة"],
  ["Il giornalista", "صحفي"],
  ["Il titolo", "عنوان"],
  ["L’articolo", "مقال"],
  ["La trasmissione", "بث / برنامج"],
  ["Il canale", "قناة"],
  ["Il rapporto", "تقرير"]
], [
  ["قرأت الأخبار اليوم.", "Oggi ho letto le notizie."],
  ["الصحفي يكتب مقالاً.", "Il giornalista scrive un articolo."],
  ["ما قناتك المفضلة؟", "Qual è il tuo canale preferito?"],
  ["التقرير مفصل.", "Il rapporto è dettagliato."]
], [
  ["L’intestazione di una notizia:", ["canale", "titolo", "articolo"], "titolo", "العنوان."],
  ["Chi scrive notizie:", ["giornalista", "idraulico", "autista"], "giornalista", "الصحفي."],
  ["\"Trasmissione\" significa:", ["قراءة", "كتابة", "بث"], "بث", "البث."],
  ["\"Giornale\" significa:", ["صحيفة", "يومية شخصية", "قناة"], "صحيفة", "الصحيفة."]
]),

L(69, "مفردات: المجتمع والسياسة", [
  ["Il governo", "حكومة"],
  ["Il cittadino", "مواطن"],
  ["Le elezioni", "انتخابات"],
  ["Il voto", "تصويت"],
  ["La legge", "قانون"],
  ["I diritti", "حقوق"],
  ["La società", "مجتمع"],
  ["Pubblico", "عام"]
], [
  ["الحكومة أعلنت قراراً جديداً.", "Il governo ha annunciato una nuova decisione."],
  ["لكل مواطن حقوق.", "Ogni cittadino ha dei diritti."],
  ["الانتخابات الشهر القادم.", "Le elezioni sono il mese prossimo."],
  ["القانون يطبق على الجميع.", "La legge vale per tutti."]
], [
  ["I rappresentanti si scelgono con le ___.", ["leggi", "elezioni", "società"], "elezioni", "الانتخابات."],
  ["Un membro di uno Stato:", ["cittadino", "turista", "invitato"], "cittadino", "المواطن."],
  ["\"Legge\" (nome) significa:", ["مجتمع", "قانون", "حكومة"], "قانون", "القانون."],
  ["\"Diritti\" significa:", ["قوانين", "حقوق", "مواطنون"], "حقوق", "الحقوق."]
]),

L(70, "مفردات: الطوارئ", [
  ["L’emergenza", "طارئ"],
  ["L’ambulanza", "إسعاف"],
  ["I pompieri", "رجال الإطفاء"],
  ["L’incidente", "حادث"],
  ["Ferito", "مصاب"],
  ["Il soccorso", "إنقاذ"],
  ["L’avvertimento", "تحذير"],
  ["Il pericolo", "خطر"]
], [
  ["اتصل بالإسعاف!", "Chiama un’ambulanza!"],
  ["وقع حادث أمس.", "Ieri c’è stato un incidente."],
  ["رجل مصاب يحتاج مساعدة.", "Un uomo ferito ha bisogno di aiuto."],
  ["هذا تحذير جدي.", "È un avvertimento serio."]
], [
  ["Chiama subito un’___!", ["ambulanza", "agenda", "arancia"], "ambulanza", "الإسعاف."],
  ["Chi si è fatto male è ___.", ["pericoloso", "salvo", "ferito"], "ferito", "مصاب."],
  ["\"Soccorso\" significa:", ["خطر", "إنقاذ", "تحذير"], "إنقاذ", "الإنقاذ."],
  ["\"Pericolo\" significa:", ["إسعاف", "خطر", "حادث"], "خطر", "الخطر."]
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_IT_A2.push(

L(71, "مفردات: الشرطة والأمن", [
  ["La polizia", "شرطة"],
  ["Il ladro", "لص"],
  ["Rubare", "يسرق"],
  ["Il furto", "سرقة"],
  ["Il testimone", "شاهد"],
  ["Il sospettato", "مشتبه به"],
  ["Arrestare", "يعتقل"],
  ["Indagare", "يحقق"]
], [
  ["اتصلوا بالشرطة.", "Chiamate la polizia."],
  ["اللص سرق حقيبتي.", "Il ladro ha rubato la mia borsa."],
  ["الشرطة تحقق في السرقة.", "La polizia indaga sul furto."],
  ["شاهد رأى الحادثة.", "Un testimone ha visto l’accaduto."]
], [
  ["Lui ___ il mio telefono ieri.", ["ruberà", "ruba", "ha rubato"], "ha rubato", "ماضٍ."],
  ["La polizia vuole ___ il ladro.", ["rubare", "testimoniare", "arrestare"], "arrestare", "يعتقل."],
  ["Chi ha visto il reato:", ["testimone", "ladro", "poliziotto"], "testimone", "الشاهد."],
  ["\"Indagare\" significa:", ["يعتقل", "يسرق", "يحقق"], "يحقق", "يحقق."]
]),

L(72, "تعبيرات زمنية", [
  ["Di mattina", "في الصباح"],
  ["Di notte", "في الليل"],
  ["La settimana scorsa", "الأسبوع الماضي"],
  ["L’anno prossimo", "العام القادم"],
  ["In questo momento", "في هذه اللحظة"],
  ["Tra qualche giorno", "بعد أيام قليلة"],
  ["Entro allora", "بحلول ذلك الحين"],
  ["D’ora in poi", "من الآن فصاعداً"]
], [
  ["أذهب إلى العمل في الصباح.", "Di mattina vado al lavoro."],
  ["أقرأ في الليل.", "Leggo di notte."],
  ["زارني الأسبوع الماضي.", "È venuto a trovarmi la settimana scorsa."],
  ["من الآن سأبدأ باكراً.", "D’ora in poi comincerò presto."]
], [
  ["Leggo ___ notte.", ["a la", "di", "su"], "di", "di notte."],
  ["Ci vediamo ___ qualche giorno.", ["da", "tra", "su"], "tra", "tra + مدة."],
  ["\"D’ora in poi\" significa:", ["قبل الآن", "من الآن فصاعداً", "بعد غد"], "من الآن فصاعداً", "من الآن."],
  ["\"In questo momento\" significa:", ["في هذه اللحظة", "لاحقاً", "مؤخراً"], "في هذه اللحظة", "الآن."]
]),

L(73, "الأرقام والقياسات", [
  ["L’altezza", "الطول / الارتفاع"],
  ["Il peso", "وزن"],
  ["La larghezza", "عرض"],
  ["La profondità", "عمق"],
  ["Il chilometro", "كيلومتر"],
  ["Il chilo", "كيلوغرام"],
  ["Il litro", "لتر"],
  ["La percentuale", "نسبة مئوية"]
], [
  ["ما طولك؟", "Quanto sei alto?"],
  ["وزني 70 كيلوغراماً.", "Peso 70 chili."],
  ["المسافة عشرة كيلومترات.", "La distanza è di dieci chilometri."],
  ["خصم عشرين بالمئة.", "Uno sconto del venti per cento."]
], [
  ["Quanto sei ___?", ["altamente", "altezza", "alto"], "alto", "صفة."],
  ["Il peso si misura in ___.", ["litri", "chili", "metri"], "chili", "الوزن."],
  ["Il litro si usa per:", ["il tempo", "la lunghezza", "i liquidi"], "i liquidi", "السوائل."],
  ["\"Percentuale\" significa:", ["وزن", "طول", "نسبة مئوية"], "نسبة مئوية", "النسبة."]
]),

L(74, "تكوين الكلمات: أسماء من أفعال", [
  ["Decidere → Decisione", "يقرر ← قرار"],
  ["Accettare → Accettazione", "يقبل ← قبول"],
  ["Migliorare → Miglioramento", "يحسن ← تحسين"],
  ["Sviluppare → Sviluppo", "يطور ← تطوير"],
  ["Produrre → Produzione", "ينتج ← إنتاج"],
  ["Inventare → Invenzione", "يخترع ← اختراع"],
  ["Riuscire → Riuscita", "ينجح ← نجاح"],
  ["Guadagnare → Guadagno", "يكسب ← ربح"]
], [
  ["اتخذ قراراً مهماً.", "Ha preso una decisione importante."],
  ["تطور المدينة كان سريعاً.", "Lo sviluppo della città è stato rapido."],
  ["هذا اختراع عظيم.", "È una grande invenzione."],
  ["الإنتاج يزداد.", "La produzione aumenta."]
], [
  ["Ha preso la ___ di partire.", ["deciso", "decidere", "decisione"], "decisione", "اسم من decidere."],
  ["Lo ___ del prodotto è finito.", ["sviluppo", "sviluppato", "sviluppare"], "sviluppo", "اسم."],
  ["\"Invenzione\" viene da:", ["investire", "inventare", "invitare"], "inventare", "من inventare."],
  ["\"Miglioramento\" viene da:", ["miliardo", "migliorare", "migliore di tutti i giorni"], "migliorare", "من migliorare."]
]),

L(75, "تكوين الكلمات: الأسماء والصفات", [
  ["Bello → Bellezza", "جميل ← جمال"],
  ["Pericoloso → Pericolo", "خطير ← خطر"],
  ["Utile → Utilità", "مفيد ← فائدة"],
  ["Attento → Attenzione", "منتبه ← انتباه"],
  ["Sano → Salute", "سليم ← صحة"],
  ["Potente → Potenza", "قوي ← قوة"],
  ["Felice → Felicità", "سعيد ← سعادة"],
  ["Comodo → Comodità", "مريح ← راحة"]
], [
  ["الطقس جميل.", "Il tempo è bello."],
  ["الطريق خطير.", "La strada è pericolosa."],
  ["هذا الكتاب مفيد.", "Questo libro è utile."],
  ["الصحة أهم من المال.", "La salute è più importante dei soldi."]
], [
  ["La città è ___.", ["bella", "bellezza", "abbellire"], "bella", "صفة."],
  ["Mangiare bene è importante per la ___.", ["salute", "sanamente", "sano"], "salute", "اسم."],
  ["Il nome di \"felice\" è:", ["felicemente", "felicitare", "felicità"], "felicità", "felicità."],
  ["\"Comodo\" significa:", ["جميل", "قوي", "مريح"], "مريح", "مريح."]
]),

L(76, "البادئات الشائعة (I prefissi)", [
  ["In- (incorretto)", "غير"],
  ["Im- (impossibile)", "غير"],
  ["Dis- (disfare)", "فك / عكس"],
  ["Ri- (rifare)", "إعادة"],
  ["Pre- (prevedere)", "قبل"],
  ["Sovra- (sovraccaricare)", "مفرط"],
  ["Sotto- (sottovalutare)", "تحت"],
  ["Mal- (malcontento)", "سوء"]
], [
  ["هذا غير صحيح.", "È scorretto."],
  ["هذا مستحيل.", "È impossibile."],
  ["أعد قراءة الدرس.", "Rileggi la lezione."],
  ["أنا غير راضٍ.", "Sono malcontento."]
], [
  ["Il contrario di \"possibile\":", ["impossibile", "possibilità", "possibilmente"], "impossibile", "im- نفي."],
  ["Il contrario di \"felice\":", ["felicità", "infelice", "felicemente"], "infelice", "in- نفي."],
  ["\"Ri-\" significa:", ["إعادة", "قبل", "سوء"], "إعادة", "إعادة."],
  ["\"Disfare\" significa:", ["يصنع", "يفكّ / يعكس", "يبني"], "يفكّ / يعكس", "dis- عكس."]
]),

L(77, "اللواحق الشائعة (I suffissi)", [
  ["-tore (cantatore)", "فاعل"],
  ["-ista (artista)", "شخص ممتهن"],
  ["-ezza (ricchezza)", "اسم"],
  ["-mento (movimento)", "اسم"],
  ["-oso (famoso)", "صفة"],
  ["-bile (mangiabile)", "قابل لـ"],
  ["-mente (lentamente)", "ظرف"],
  ["-zione (azione)", "اسم"]
], [
  ["المغني يغني.", "Il cantante canta."],
  ["الثروة مهمة.", "La ricchezza è importante."],
  ["هذا مفيد.", "È utile."],
  ["هذا قابل للأكل.", "È mangiabile."]
], [
  ["Una persona che dipinge:", ["pittura", "dipinto", "pittore"], "pittore", "-tore فاعل."],
  ["\"Ricchezza\" è un:", ["avverbio", "verbo", "nome"], "nome", "-ezza اسم."],
  ["\"Famoso\" significa:", ["مجهول", "مشهور", "سريع"], "مشهور", "-oso صفة."],
  ["\"Mangiabile\" significa:", ["صالح للأكل", "سريع", "غير صالح"], "صالح للأكل", "-bile قابل لـ."]
]),

L(78, "التلازم اللفظي: fare / prendere", [
  ["Fare un errore", "يرتكب خطأ"],
  ["Fare progressi", "يحرز تقدماً"],
  ["Fare soldi", "يكسب مالاً"],
  ["Fare una pausa", "يأخذ استراحة"],
  ["Prendere una decisione", "يتخذ قراراً"],
  ["Fare una foto", "يلتقط صورة"],
  ["Prendere l’autobus", "يستقل الحافلة"],
  ["Prendersi cura di", "يعتني بـ"]
], [
  ["اتخذت قراراً صعباً.", "Ho preso una decisione difficile."],
  ["لا ترتكب خطأً.", "Non fare errori."],
  ["ألتقط صورة.", "Faccio una foto."],
  ["اعتنِ بنفسك.", "Prenditi cura di te."]
], [
  ["Ho ___ una decisione.", ["fatto", "preso", "avuto"], "preso", "prendere una decisione."],
  ["Lei ha ___ un errore.", ["preso", "avuto", "fatto"], "fatto", "fare un errore."],
  ["\"Prendersi cura di\" significa:", ["يأخذ", "يعتني بـ", "يترك"], "يعتني بـ", "يعتني بـ."],
  ["\"Fare progressi\" significa:", ["يرتكب خطأ", "يكسب مالاً", "يحرز تقدماً"], "يحرز تقدماً", "يحرز تقدماً."]
]),

L(79, "التلازم اللفظي: avere / essere", [
  ["Avere fame", "جائع"],
  ["Avere sete", "عطشان"],
  ["Avere ragione", "على حق"],
  ["Avere torto", "مخطئ"],
  ["Avere bisogno di", "يحتاج إلى"],
  ["Avere paura di", "يخاف من"],
  ["Essere in ritardo", "متأخر"],
  ["Essere d’accordo", "موافق"]
], [
  ["أنا جائع.", "Ho fame."],
  ["أنت على حق.", "Hai ragione."],
  ["أحتاج إلى المساعدة.", "Ho bisogno di aiuto."],
  ["أنا موافق معك.", "Sono d’accordo con te."]
], [
  ["Io ___ fame.", ["faccio", "sono", "ho"], "ho", "avere fame."],
  ["Tu ___ ragione.", ["fai", "hai", "sei"], "hai", "avere ragione."],
  ["\"Avere bisogno di\" significa:", ["يريد", "يملك", "يحتاج إلى"], "يحتاج إلى", "يحتاج إلى."],
  ["\"Essere in ritardo\" significa:", ["مبكر", "حاضر", "متأخر"], "متأخر", "متأخر."]
]),

L(80, "التعابير الاصطلاحية (Modi di dire)", [
  ["In bocca al lupo", "بالتوفيق"],
  ["Costare un occhio della testa", "غالٍ جداً"],
  ["Avere un diavolo per capello", "غاضب جداً"],
  ["Chiedere la luna", "يطلب المستحيل"],
  ["Fare un buco nell’acqua", "يفشل"],
  ["Prendere due piccioni con una fava", "عصفوران بحجر"],
  ["Essere al verde", "مفلس"],
  ["Piove sul bagnato", "المصائب لا تأتي فرادى"]
], [
  ["هذا غالٍ جداً.", "Costa un occhio della testa."],
  ["الامتحان كان سهلاً جداً.", "L’esame è stato un gioco da ragazzi."],
  ["أنا مفلس هذا الشهر.", "Questo mese sono al verde."],
  ["بالتوفيق في الامتحان!", "In bocca al lupo per l’esame!"]
], [
  ["\"Costare un occhio della testa\" significa:", ["رخيص", "غالٍ جداً", "مجاني"], "غالٍ جداً", "غالٍ جداً."],
  ["\"Essere al verde\" significa:", ["غني", "سعيد", "مفلس"], "مفلس", "مفلس."],
  ["\"Fare un buco nell’acqua\" significa:", ["يحفر", "يسبح", "يفشل"], "يفشل", "يفشل."],
  ["Risposta a \"In bocca al lupo\":", ["Grazie mille di nuovo", "Crepi!", "Arrivederci"], "Crepi!", "الرد التقليدي."]
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_IT_A2.push(

L(81, "أفعال مركبة: السفر", [
  ["Fare il check-in", "يسجل الوصول"],
  ["Lasciare la camera", "يسجل المغادرة"],
  ["Decollare", "تقلع"],
  ["Atterrare", "تهبط"],
  ["Salire su", "يركب"],
  ["Scendere da", "ينزل من"],
  ["Partire", "ينطلق"],
  ["Prendere", "يلتقط / يستقل"]
], [
  ["تقلع الطائرة في العاشرة.", "L’aereo decolla alle dieci."],
  ["نزل من الحافلة.", "È sceso dall’autobus."],
  ["سننطلق مبكراً غداً.", "Partiremo presto domani."],
  ["سآخذك من المطار.", "Ti vengo a prendere all’aeroporto."]
], [
  ["L’aereo ___ alle nove.", ["decolla", "scende", "prende"], "decolla", "تقلع."],
  ["Lei ___ dal treno.", ["è salita", "è scesa", "è partita"], "è scesa", "تنزل من."],
  ["\"Venire a prendere\" significa:", ["يسجل", "يأتي لاصطحاب", "ينزل"], "يأتي لاصطحاب", "يصطحب."],
  ["\"Atterrare\" significa:", ["يقلع", "يطير", "يهبط"], "يهبط", "يهبط."]
]),

L(82, "أفعال الحياة اليومية", [
  ["Andare d’accordo con", "يتفاهم مع"],
  ["Occuparsi di", "يعتني بـ"],
  ["Abbassare", "يخفض"],
  ["Alzare", "يرفع"],
  ["Crescere", "يربي / ينمو"],
  ["Rimandare", "يؤجل"],
  ["Cominciare a", "يبدأ في"],
  ["Allenarsi", "يتمرن"]
], [
  ["أتفاهم مع أخي.", "Vado d’accordo con mio fratello."],
  ["أعتني بأختي الصغيرة.", "Mi occupo di mia sorella minore."],
  ["أجلنا الاجتماع.", "Abbiamo rimandato la riunione."],
  ["بدأت أتعلم الغيتار.", "Ho cominciato a imparare la chitarra."]
], [
  ["Vado ___ con il mio capo.", ["in accordo da", "a accordo", "d’accordo"], "d’accordo", "andare d’accordo."],
  ["Dobbiamo ___ la riunione.", ["alzare", "abbassare", "rimandare"], "rimandare", "يؤجل."],
  ["\"Occuparsi di\" significa:", ["يعتني بـ", "يبحث عن", "ينظر"], "يعتني بـ", "يعتني بـ."],
  ["\"Cominciare a\" significa:", ["يبدأ في", "يأخذ", "يترك"], "يبدأ في", "يبدأ في."]
]),

L(83, "الطلبات المهذبة", [
  ["Potrebbe", "هل يمكنك (رسمي)"],
  ["Vorrebbe", "هل تود"],
  ["Posso", "هل يمكنني"],
  ["Mi chiedevo se", "كنت أتساءل إن"],
  ["Per favore", "من فضلك"],
  ["Gentilmente", "بلطف"],
  ["Scusi il disturbo", "آسف على الإزعاج"],
  ["Le dispiacerebbe", "هل تمانع"]
], [
  ["هل يمكنك فتح النافذة؟", "Potrebbe aprire la finestra?"],
  ["هل تمانع في إغلاق الباب؟", "Le dispiacerebbe chiudere la porta?"],
  ["هل يمكنني الجلوس هنا؟", "Posso sedermi qui?"],
  ["كنت أتساءل إن كان بإمكانك مساعدتي.", "Mi chiedevo se potesse aiutarmi."]
], [
  ["___ chiudere la finestra?", ["Può mai", "Poteva", "Potrebbe"], "Potrebbe", "طلب مهذب."],
  ["___ sedermi qui?", ["Possiedo", "Puoi", "Posso"], "Posso", "هل يمكنني."],
  ["\"Le dispiacerebbe\" è:", ["un ordine", "molto cortese", "scortese"], "molto cortese", "مهذب جداً."],
  ["\"Mi chiedevo se\" è:", ["cortese", "arrabbiato", "un ordine"], "cortese", "مهذب."]
]),

L(84, "تقديم النصيحة", [
  ["Dovresti", "ينبغي لك"],
  ["Devi", "يجب عليك"],
  ["Bisogna che", "يجب أن"],
  ["Perché non", "لمَ لا"],
  ["Se fossi in te", "لو كنت مكانك"],
  ["Prova a", "حاول أن"],
  ["È una buona idea", "فكرة جيدة"],
  ["Ti consiglio di", "أنصحك بأن"]
], [
  ["ينبغي أن ترتاح.", "Dovresti riposarti."],
  ["من الأفضل أن ترى الطبيب.", "Faresti meglio a vedere un medico."],
  ["لو كنت مكانك، لاعتذرت.", "Se fossi in te, mi scuserei."],
  ["لمَ لا تحاول مرة أخرى؟", "Perché non riprovi?"]
], [
  ["Tu ___ andare dal medico.", ["devo", "devi essere", "dovresti"], "dovresti", "نصيحة: dovresti."],
  ["Se ___ in te, partirei.", ["sono", "fossi", "sarò"], "fossi", "Se fossi in te."],
  ["\"Perché non\" si usa per:", ["negare", "consigliare", "rifiutare"], "consigliare", "للنصيحة."],
  ["Dopo \"ti consiglio\" si usa:", ["che + congiuntivo sempre", "il futuro", "di + infinito"], "di + infinito", "ti consiglio di + infinito."]
]),

L(85, "التعبير عن الرأي", [
  ["Secondo me", "في رأيي"],
  ["Penso che", "أعتقد أن"],
  ["Credo che", "أؤمن أن"],
  ["Personalmente", "شخصياً"],
  ["Per quanto ne so", "حسب علمي"],
  ["Dal mio punto di vista", "من وجهة نظري"],
  ["Mi sembra che", "يبدو لي أن"],
  ["Sono sicuro che", "أنا متأكد أن"]
], [
  ["في رأيي، هذا أفضل.", "Secondo me, è meglio."],
  ["أعتقد أنك على حق.", "Penso che tu abbia ragione."],
  ["شخصياً، لا أوافق.", "Personalmente, non sono d’accordo."],
  ["من وجهة نظري، إنه خيار جيد.", "Dal mio punto di vista, è una buona scelta."]
], [
  ["___ me, è meglio.", ["Per", "Secondo", "Di"], "Secondo", "secondo me."],
  ["Penso che tu ___ ragione.", ["abbia", "hai", "avrai"], "abbia", "penso che + congiuntivo."],
  ["\"Personalmente\" significa:", ["شخصياً", "علناً", "رسمياً"], "شخصياً", "شخصياً."],
  ["\"Dal mio punto di vista\" significa:", ["من وجهة نظري", "من أجلي", "ضدي"], "من وجهة نظري", "من وجهة نظري."]
]),

L(86, "الموافقة والاختلاف", [
  ["Sono d’accordo", "أوافق"],
  ["Non sono d’accordo", "لا أوافق"],
  ["Hai ragione", "أنت على حق"],
  ["Non credo", "لا أعتقد"],
  ["È vero", "هذا صحيح"],
  ["Capisco il tuo punto di vista", "أفهم وجهة نظرك"],
  ["Temo di no", "أخشى أن لا"],
  ["Esatto", "بالضبط"]
], [
  ["أوافقك.", "Sono d’accordo con te."],
  ["لا أوافق.", "Non sono d’accordo."],
  ["أنت محق تماماً.", "Hai proprio ragione."],
  ["أخشى أنني لا أوافق.", "Temo di non essere d’accordo."]
], [
  ["Io ___ d’accordo con te.", ["sono", "faccio", "ho"], "sono", "essere d’accordo."],
  ["Per dire \"بالضبط\":", ["Non credo", "Temo di no", "Esatto"], "Esatto", "بالضبط."],
  ["Per esprimere disaccordo:", ["È vero", "Non credo", "Esatto"], "Non credo", "لا أعتقد."],
  ["\"Capisco il tuo punto di vista\" significa:", ["أفهم وجهة نظرك", "لا أوافق", "أوافق"], "أفهم وجهة نظرك", "أفهم وجهة نظرك."]
]),

L(87, "تقديم الاقتراحات", [
  ["Andiamo", "هيا نذهب"],
  ["E se", "ما رأيك لو"],
  ["Che ne dici di", "ما رأيك في"],
  ["Perché non", "لمَ لا"],
  ["Potremmo", "يمكننا"],
  ["Propongo di", "أقترح أن"],
  ["Ti va di", "هل ترغب في"],
  ["Sembra", "يبدو"]
], [
  ["هيا نذهب إلى السينما الليلة.", "Andiamo al cinema stasera."],
  ["ما رأيك لو شاهدنا فيلماً؟", "E se guardassimo un film?"],
  ["لمَ لا نأكل هنا؟", "Perché non mangiamo qui?"],
  ["يبدو ذلك جميلاً.", "Sembra bello."]
], [
  ["___ al parco!", ["Andiamo", "Vai", "Va"], "Andiamo", "هيا نذهب."],
  ["Che ne dici ___ un caffè?", ["a prendere", "prendere di", "di prendere"], "di prendere", "che ne dici di + مصدر."],
  ["Dopo \"ti va di\" si usa:", ["l’infinito", "il congiuntivo", "il futuro"], "l’infinito", "ti va di + مصدر."],
  ["\"Potremmo\" è:", ["un rifiuto", "un ordine", "un suggerimento"], "un suggerimento", "اقتراح."]
]),

L(88, "التسوق والشكاوى", [
  ["Lamentarsi", "يشتكي"],
  ["Difettoso", "معيب"],
  ["Il rimborso", "استرداد"],
  ["Il cambio", "استبدال"],
  ["La garanzia", "ضمان"],
  ["Il responsabile", "مسؤول"],
  ["Scusi il disturbo", "آسف على الإزعاج"],
  ["Risolvere", "يحل"]
], [
  ["أريد أن أقدم شكوى.", "Vorrei fare un reclamo."],
  ["هذا المنتج معيب.", "Questo prodotto è difettoso."],
  ["أريد استرداد أموالي.", "Vorrei un rimborso."],
  ["هل يمكنني استبداله؟", "Posso cambiarlo?"]
], [
  ["Questo prodotto è ___.", ["utile", "sano", "difettoso"], "difettoso", "معيب."],
  ["Voglio un ___.", ["menù", "chiave", "rimborso"], "rimborso", "استرداد."],
  ["\"Garanzia\" significa:", ["خصم", "فاتورة", "ضمان"], "ضمان", "ضمان."],
  ["\"Lamentarsi\" significa:", ["يشتري", "يشتكي", "يبيع"], "يشتكي", "يشتكي."]
]),

L(89, "المحادثات الهاتفية", [
  ["Parlare con", "يتحدث مع"],
  ["Attendere", "ينتظر"],
  ["Lasciare un messaggio", "يترك رسالة"],
  ["Richiamare", "يعاود الاتصال"],
  ["La linea è occupata", "الخط مشغول"],
  ["Numero sbagliato", "رقم خاطئ"],
  ["Squillare", "يرن"],
  ["Cade la linea", "ينقطع الخط"]
], [
  ["هل يمكنني التحدث مع أحمد؟", "Posso parlare con Ahmed?"],
  ["انتظر لحظة من فضلك.", "Attenda un attimo, per favore."],
  ["سأعاود الاتصال لاحقاً.", "Richiamo più tardi."],
  ["الخط مشغول.", "La linea è occupata."]
], [
  ["Posso ___ con Ali?", ["dire", "raccontare", "parlare"], "parlare", "parlare con."],
  ["Ti ___ più tardi.", ["squillo", "richiamo", "attendo"], "richiamo", "أعاود الاتصال."],
  ["\"La linea è occupata\" significa:", ["الخط خاطئ", "الخط مقطوع", "الخط مشغول"], "الخط مشغول", "مشغول."],
  ["\"Numero sbagliato\" significa:", ["مكالمة", "الرقم صحيح", "رقم خاطئ"], "رقم خاطئ", "رقم خاطئ."]
]),

L(90, "تعابير شائعة", [
  ["Peccato", "يا للأسف"],
  ["Ne vale la pena", "يستحق العناء"],
  ["Dipende", "يعتمد"],
  ["Non importa", "لا يهم"],
  ["Non mi importa", "لا يهمني"],
  ["Mi piace", "يعجبني"],
  ["Mi dà fastidio", "يزعجني"],
  ["Meglio così", "هكذا أفضل"]
], [
  ["يا للأسف أنك لن تأتي.", "Peccato che tu non venga."],
  ["يستحق العناء.", "Ne vale la pena."],
  ["يعتمد على الطقس.", "Dipende dal tempo."],
  ["لا يهمني.", "Non mi importa."]
], [
  ["___ che tu parta.", ["Pietà", "Dolore", "Peccato"], "Peccato", "peccato che."],
  ["Ne ___ la pena.", ["vale", "fa", "è"], "vale", "valere la pena."],
  ["\"Non mi importa\" significa:", ["يزعجني", "يعجبني", "لا يهمني"], "لا يهمني", "لا يهمني."],
  ["\"Mi dà fastidio\" significa:", ["يعجبني", "يساعدني", "يزعجني"], "يزعجني", "يزعجني."]
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_IT_A2.push(

L(91, "التعابير الاصطلاحية 2", [
  ["Colpo di fulmine", "حب من أول نظرة"],
  ["Essere al verde", "مفلس"],
  ["Alzare i tacchi", "يهرب"],
  ["Menare il can per l’aia", "يلف ويدور"],
  ["Dormire fino a tardi", "ينام متأخراً"],
  ["Avere un sacco di lavoro", "لديه عمل كثير"],
  ["Parlare alle spalle", "يغتاب"],
  ["Farsi coraggio", "يتشجع"]
], [
  ["وقع في الحب من أول نظرة.", "È stato un colpo di fulmine."],
  ["أنا مفلس هذا الشهر.", "Questo mese sono al verde."],
  ["لا تلف وتدر، قل الحقيقة.", "Non menare il can per l’aia, di’ la verità."],
  ["أحب النوم متأخراً في العطلة.", "Mi piace dormire fino a tardi nel weekend."]
], [
  ["\"Colpo di fulmine\" significa:", ["خوف", "حب من أول نظرة", "غضب شديد"], "حب من أول نظرة", "حب من أول نظرة."],
  ["\"Essere al verde\" significa:", ["سعيد", "مفلس", "غني"], "مفلس", "مفلس."],
  ["\"Menare il can per l’aia\" significa:", ["يستعجل", "يلف ويدور", "يطبخ"], "يلف ويدور", "يلف ويدور."],
  ["\"Parlare alle spalle\" significa:", ["يصرخ", "يهمس", "يغتاب"], "يغتاب", "يغتاب."]
]),

L(92, "أفعال مع حروف جر مختلفة", [
  ["Pensare a", "يفكر في"],
  ["Pensare di", "يرى / ينوي"],
  ["Parlare a", "يتحدث إلى"],
  ["Parlare di", "يتحدث عن"],
  ["Occuparsi di", "يعتني بـ"],
  ["Interessarsi a", "يهتم بـ"],
  ["Abituarsi a", "يعتاد على"],
  ["Ricordarsi di", "يتذكر"]
], [
  ["أفكر فيك.", "Penso a te."],
  ["ماذا تظن بالفيلم؟", "Che cosa pensi del film?"],
  ["أتحدث عن الكتاب.", "Parlo del libro."],
  ["أتذكر طفولتي.", "Mi ricordo della mia infanzia."]
], [
  ["Penso ___ te.", ["di", "per", "a"], "a", "pensare a."],
  ["Parlo ___ film.", ["al", "sul", "del"], "del", "parlare di."],
  ["\"Ricordarsi di\" significa:", ["يعرف", "ينسى", "يتذكر"], "يتذكر", "يتذكر."],
  ["\"Interessarsi a\" significa:", ["يهتم بـ", "يحب", "يكره"], "يهتم بـ", "يهتم بـ."]
]),

L(93, "الأفعال مع المصدر", [
  ["Cercare di", "يحاول أن"],
  ["Smettere di", "يتوقف عن"],
  ["Continuare a", "يستمر في"],
  ["Finire per", "ينتهي بـ"],
  ["Accettare di", "يوافق على"],
  ["Rifiutare di", "يرفض أن"],
  ["Dimenticare di", "ينسى أن"],
  ["Riuscire a", "ينجح في"]
], [
  ["حاولت أن أفهم.", "Ho cercato di capire."],
  ["توقف عن التدخين.", "Ha smesso di fumare."],
  ["استمر في الكلام.", "Ha continuato a parlare."],
  ["نجح في اجتياز الامتحان.", "È riuscito a superare l’esame."]
], [
  ["Ho cercato ___ capire.", ["a", "per", "di"], "di", "cercare di."],
  ["Ha smesso ___ fumare.", ["per", "a", "di"], "di", "smettere di."],
  ["\"Riuscire a\" significa:", ["يفشل في", "يحاول", "ينجح في"], "ينجح في", "ينجح في."],
  ["\"Dimenticare di\" significa:", ["ينسى أن", "يفعل", "يتذكر"], "ينسى أن", "ينسى أن."]
]),

L(94, "تعبيرات مع avere", [
  ["Avere l’aria", "يبدو"],
  ["Avere voglia di", "يرغب في"],
  ["Avere vergogna", "يخجل"],
  ["Avere fortuna", "محظوظ"],
  ["Avere tempo", "لديه وقت"],
  ["Avere mal di", "يؤلمه"],
  ["Avere paura", "يخاف"],
  ["Avere ragione", "على حق"]
], [
  ["يبدو سعيداً.", "Ha l’aria felice."],
  ["أرغب في السفر.", "Ho voglia di viaggiare."],
  ["لدي صداع.", "Ho mal di testa."],
  ["أنت محظوظ.", "Hai fortuna."]
], [
  ["Lui ___ l’aria felice.", ["è", "ha", "fa"], "ha", "avere l’aria."],
  ["Ho voglia ___ partire.", ["di", "per", "a"], "di", "avere voglia di."],
  ["\"Avere mal di\" significa:", ["ضعيف", "يؤلمه", "مريض"], "يؤلمه", "يؤلمه."],
  ["\"Avere fortuna\" significa:", ["غريب", "سيئ الحظ", "محظوظ"], "محظوظ", "محظوظ."]
]),

L(95, "تعبيرات مع essere", [
  ["Stare per", "على وشك"],
  ["Stare + gerundio", "يفعل الآن"],
  ["Essere in ritardo", "متأخر"],
  ["Essere in orario", "في الموعد"],
  ["Essere d’accordo", "موافق"],
  ["Essere in forma", "بصحة جيدة"],
  ["Essere di moda", "على الموضة"],
  ["Essere fiero di", "فخور بـ"]
], [
  ["أنا أقرأ الآن.", "Sto leggendo."],
  ["هو على وشك الوصول.", "Sta per arrivare."],
  ["أنا متأخر.", "Sono in ritardo."],
  ["أنا فخور بك.", "Sono fiero di te."]
], [
  ["Io ___ leggendo.", ["sto", "sono", "ho"], "sto", "stare + gerundio."],
  ["Lui sta ___ partire.", ["per", "in", "a"], "per", "stare per."],
  ["\"Essere in orario\" significa:", ["مبكر", "متأخر", "في الموعد"], "في الموعد", "في الموعد."],
  ["\"Essere in forma\" significa:", ["بصحة جيدة", "متعب", "مريض"], "بصحة جيدة", "بصحة جيدة."]
]),

L(96, "تعبيرات مع fare", [
  ["Fa bello", "الجو جميل"],
  ["Fa freddo", "الجو بارد"],
  ["Fa caldo", "الجو حار"],
  ["Tira vento", "هناك رياح"],
  ["Fare del proprio meglio", "يبذل قصارى جهده"],
  ["Fare finta", "يتظاهر"],
  ["Fare la fila", "يقف في الصف"],
  ["Fare una passeggiata", "يتنزه"]
], [
  ["الجو جميل اليوم.", "Oggi fa bello."],
  ["الجو بارد في الشتاء.", "D’inverno fa freddo."],
  ["أبذل قصارى جهدي.", "Faccio del mio meglio."],
  ["تظاهر بالنوم.", "Ha fatto finta di dormire."]
], [
  ["Oggi ___ bello.", ["fa", "ha", "è"], "fa", "fare bello."],
  ["Io ___ del mio meglio.", ["ho", "faccio", "sono"], "faccio", "fare del proprio meglio."],
  ["\"Fare la fila\" significa:", ["يستعجل", "يقف في الصف", "يخرج"], "يقف في الصف", "يقف في الصف."],
  ["\"Fare finta\" significa:", ["يكذب", "يحاول", "يتظاهر"], "يتظاهر", "يتظاهر."]
]),

L(97, "تعبيرات مع prendere", [
  ["Prendere freddo", "يصاب بالبرد"],
  ["Prendersela comoda", "يأخذ وقته"],
  ["Prendere una decisione", "يتخذ قراراً"],
  ["Fare colazione", "يتناول الإفطار"],
  ["Fissare un appuntamento", "يحدد موعداً"],
  ["Prendere appunti", "يدوّن ملاحظات"],
  ["Prendere parte a", "يشارك في"],
  ["Prendere un giorno di ferie", "يأخذ يوم إجازة"]
], [
  ["خذ وقتك.", "Prenditela comoda."],
  ["اتخذت قراراً مهماً.", "Ho preso una decisione importante."],
  ["أتناول الإفطار في السابعة.", "Faccio colazione alle sette."],
  ["دوّن ملاحظات أثناء الدرس.", "Ha preso appunti durante la lezione."]
], [
  ["Io ___ una decisione.", ["prendo", "faccio", "metto"], "prendo", "prendere una decisione."],
  ["Di solito ___ colazione alle sette.", ["faccio", "mangio la", "prendo il"], "faccio", "fare colazione."],
  ["\"Prendere appunti\" significa:", ["يدوّن ملاحظات", "يقرأ", "يكتب رسالة"], "يدوّن ملاحظات", "يدوّن."],
  ["\"Prendere parte a\" significa:", ["يشارك في", "يتخلى", "يأخذ"], "يشارك في", "يشارك."]
]),

L(98, "أفعال متعددة المعاني", [
  ["Tenere", "يمسك / يحتفظ"],
  ["Tenerci a", "يهتم جداً بـ"],
  ["Passare", "يمر / يقضي"],
  ["Superare un esame", "يجتاز اختباراً"],
  ["Passare il tempo", "يقضي الوقت"],
  ["Rendere", "يعيد / يجعل"],
  ["Fare visita", "يزور"],
  ["Mettere", "يضع"]
], [
  ["أمسك يدي.", "Tieni la mia mano."],
  ["أهتم كثيراً برأيك.", "Ci tengo alla tua opinione."],
  ["أزور جدتي.", "Faccio visita a mia nonna."],
  ["أجتاز الامتحان غداً.", "Domani sostengo un esame."]
], [
  ["Faccio ___ a mia nonna.", ["passaggio", "resa", "visita"], "visita", "fare visita."],
  ["Domani ___ un esame.", ["passo il", "supero", "sostengo"], "sostengo", "sostenere un esame = يخوض امتحاناً."],
  ["\"Superare un esame\" significa:", ["يرسب", "يجتاز اختباراً", "يؤجل"], "يجتاز اختباراً", "يجتاز."],
  ["\"Passare il tempo\" significa:", ["يضيع الوقت فقط", "يوقف الوقت", "يقضي الوقت"], "يقضي الوقت", "يقضي."]
]),

L(99, "الكلام غير المباشر", [
  ["Ha detto che", "قال إن"],
  ["Ha chiesto se", "سأل إن"],
  ["Ha chiesto dove", "سأل أين"],
  ["Ha risposto che", "أجاب أن"],
  ["Ha promesso di", "وعد أن"],
  ["Ha spiegato che", "شرح أن"],
  ["Ha detto di", "طلب أن"],
  ["Ha raccontato che", "روى أن"]
], [
  ["قال إنه متعب.", "Ha detto che era stanco."],
  ["سألني إن كنت أعرف.", "Mi ha chiesto se sapevo."],
  ["سألني أين أسكن.", "Mi ha chiesto dove abitavo."],
  ["وعد بأن يأتي.", "Ha promesso di venire."]
], [
  ["Ha detto che ___ stanco.", ["è", "sarà", "era"], "era", "بعد ماضٍ: imperfetto."],
  ["Mi ha chiesto ___ abitavo.", ["dove", "chi", "cosa a"], "dove", "dove = أين."],
  ["\"Ha detto di\" è seguito da:", ["futuro", "congiuntivo", "infinito"], "infinito", "di + مصدر."],
  ["\"Ha chiesto se\" significa:", ["قال إن", "أجاب", "سأل إن"], "سأل إن", "سأل إن."]
]),

L(100, "مراجعة نهائية شاملة A2", [
  ["L’esperienza", "خبرة"],
  ["Migliorare", "يحسّن"],
  ["Riuscire", "ينجح"],
  ["L’opportunità", "فرصة"],
  ["La sfida", "تحدٍ"],
  ["Sicuro di sé", "واثق"],
  ["Il successo", "نجاح"],
  ["Il viaggio", "رحلة"]
], [
  ["تعلمت من تجربتي.", "Ho imparato dalla mia esperienza."],
  ["أريد تحسين لغتي.", "Voglio migliorare la mia lingua."],
  ["هذه فرصة رائعة.", "È una bella opportunità."],
  ["التحديات تجعلنا أقوى.", "Le sfide ci rendono più forti."]
], [
  ["Voglio ___ il mio italiano.", ["migliorando", "migliorare", "miglioramento"], "migliorare", "فعل."],
  ["È una bella ___.", ["viaggio", "opportunità", "sicuro"], "opportunità", "فرصة."],
  ["\"Successo\" significa:", ["نجاح", "تحدٍ", "فشل"], "نجاح", "النجاح."],
  ["\"Sicuro di sé\" significa:", ["واثق", "حزين", "خائف"], "واثق", "واثق."]
])

);

/* ===== فحص السلامة ===== */
(function validateItA2() {
  const lessons = window.LESSONS_IT_A2;
  const errors = [];
  if (lessons.length !== 100) errors.push('عدد الدروس غير صحيح: ' + lessons.length);
  lessons.forEach((lesson, index) => {
    const expectedId = 'it-a2-' + String(index + 1).padStart(3, '0');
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
  if (errors.length) console.error('IT A2 validation errors:', errors);
  else console.log('IT A2 loaded successfully: 100 lessons.');
})();

})();
