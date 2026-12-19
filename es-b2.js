(function () {
'use strict';

window.LESSONS_ES_B2 = [];

const L = (n, t, w, s, c) => ({
  id: 'es-b2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_ES_B2.push(

L(1, 'Condicionales mixtos', [
  ['Si hubiera sabido', 'لو كنت قد عرفت'], ['Habría hecho', 'كنت سأفعل'], ['Estaría', 'كنت سأكون'], ['Habría sido', 'كنت سأكون'],
  ['El pasado', 'الماضي'], ['El presente', 'الحاضر'], ['La hipótesis', 'الفرضية'], ['El arrepentimiento', 'الندم']
], [
  ['لو درست، لكنت في الجامعة الآن.', 'Si hubiera estudiado, estaría en la universidad ahora.'],
  ['لو كنت غنياً، لسافرت العام الماضي.', 'Si fuera rico, habría viajado el año pasado.'],
  ['لو عرفت، لما رحلت.', 'Si ella hubiera sabido, no se habría ido.'],
  ['لو كان عندنا وقت، لكنا ذهبنا.', 'Si hubiéramos tenido tiempo, habríamos ido.']
], [
  ['Si hubiera estudiado, ___ en la universidad ahora.', ['estaría', 'estaré', 'estoy'], 'estaría', 'نتيجة حاضرة = condicional.'],
  ['Si fuera rico, ___ viajado el año pasado.', ['habría', 'he', 'habré'], 'habría', 'نتيجة ماضية = condicional compuesto.'],
  ['Los condicionales mixtos combinan:', ['el pasado y el presente', 'el presente y el futuro', 'el pasado y el futuro'], 'el pasado y el presente', 'يمزجون الأزمنة.'],
  ['« Si + pluscuamperfecto » expresa:', ['un irreal del pasado', 'una certeza', 'un futuro'], 'un irreal del pasado', 'ماضٍ افتراضي.']
]),

L(2, 'La hipótesis con « en caso de que »', [
  ['En caso de que', 'في حال'], ['Subjuntivo', 'الشرط (صيغة)'], ['Eventualidad', 'احتمال'], ['Prever', 'يتوقع'],
  ['Paraguas', 'مظلة'], ['Seguro', 'تأمين'], ['Retraso', 'تأخير'], ['Precaución', 'احتياط']
], [
  ['خذ مظلة في حال أمطرت.', 'Lleva un paraguas en caso de que llueva.'],
  ['سأتصل بك في حال تأخرت.', 'Te llamaré en caso de que llegue tarde.'],
  ['احتفظ بالنسخة في حال فقدت الأصل.', 'Guarda una copia en caso de que pierdas el original.'],
  ['سآخذ تأميناً في حال حدث حادث.', 'Tomaré un seguro en caso de que haya un accidente.']
], [
  ['Lleva un paraguas en caso de que ___', ['llueva', 'llueve', 'lloverá'], 'llueva', 'Subjuntivo بعد en caso de que.'],
  ['« en caso de que » is followed by:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['« en caso de que » means:', ['في حال', 'إذا', 'لكي'], 'في حال', 'في حال.'],
  ['Te llamaré ___ llegue tarde.', ['en caso de que', 'si', 'aunque'], 'en caso de que', 'En caso de que + subjuntivo.']
]),

L(3, '« Con tal de que » + subjuntivo', [
  ['Con tal de que', 'بشرط أن'], ['Subjuntivo', 'الشرط (صيغة)'], ['Esperanza', 'أمل'], ['Deseo', 'رغبة'],
  ['Aprobar', 'ينجح'], ['Salud', 'صحة'], ['Condición', 'شرط'], ['Futuro', 'مستقبل']
], [
  ['بشرط أن تنجح!', '¡Con tal de que apruebes!'],
  ['بشرط أن يكون بصحة جيدة.', 'Con tal de que esté en buena salud.'],
  ['سآتي بشرط ألا تتأخر.', 'Vendré con tal de que no llegues tarde.'],
  ['بشرط أن يساعدنا الجميع.', 'Con tal de que todos nos ayuden.']
], [
  ['Con tal de que ___', ['apruebes', 'apruebas', 'aprobarás'], 'apruebes', 'Subjuntivo بعد con tal de que.'],
  ['« con tal de que » is followed by:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['« con tal de que » expresses:', ['un deseo / una condición', 'una causa', 'una consecuencia'], 'un deseo / una condición', 'رغبة/شرط.'],
  ['Con tal de que ___ en buena salud.', ['esté', 'está', 'estará'], 'esté', 'Subjuntivo من estar.']
]),

L(4, '« A condición de que » + subjuntivo', [
  ['A condición de que', 'بشرط أن'], ['Subjuntivo', 'الشرط (صيغة)'], ['Aceptación', 'قبول'], ['Acuerdo', 'اتفاق'],
  ['Negociación', 'تفاوض'], ['Garantía', 'ضمان'], ['Excepción', 'استثناء'], ['Necesidad', 'ضرورة']
], [
  ['أوافق بشرط أن تشرح.', 'Acepto a condición de que expliques.'],
  ['سأذهب بشرط ألا نتأخر.', 'Iré a condición de que no lleguemos tarde.'],
  ['سنوقع بشرط أن نقرأ العقد.', 'Firmaremos a condición de que leamos el contrato.'],
  ['سأدفع بشرط أن أحصل على إيصال.', 'Pagaré a condición de que obtenga un recibo.']
], [
  ['Acepto a condición de que ___', ['expliques', 'explicas', 'explicarás'], 'expliques', 'Subjuntivo.'],
  ['« a condición de que » is followed by:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['« a condición de que » means:', ['بشرط أن', 'لكي', 'لأن'], 'بشرط أن', 'بشرط أن.'],
  ['Firmaremos a condición de que ___ el contrato.', ['leamos', 'leemos', 'leeremos'], 'leamos', 'Subjuntivo.']
]),

L(5, 'El tercer condicional', [
  ['Si hubiera', 'لو كنت قد'], ['Habría', 'كنت سـ'], ['El arrepentimiento', 'الندم'], ['El pasado', 'الماضي'],
  ['No haber', 'لم يكن'], ['Aprobar', 'ينجح'], ['Disculparse', 'يعتذر'], ['Reaccionar', 'يتفاعل']
], [
  ['لو درست أكثر، لنجحت.', 'Si hubiera estudiado más, habría aprobado.'],
  ['لو عرفت، لكنت اعتذرت.', 'Si hubiera sabido, me habría disculpado.'],
  ['لو لم نتأخر، لما فاتنا القطار.', 'Si no nos hubiéramos retrasado, no habríamos perdido el tren.'],
  ['لو كان عندي وقت، لكنت ذهبت.', 'Si hubiera tenido tiempo, habría ido.']
], [
  ['Si hubiera estudiado más, ___ aprobado.', ['habría', 'he', 'habré'], 'habría', 'النتيجة: condicional compuesto.'],
  ['Si hubiera sabido, ___ disculpado.', ['me habría', 'me he', 'me habré'], 'me habría', 'الفعل الانعكاسي في condicional compuesto.'],
  ['El tercer condicional describe:', ['un irreal del pasado', 'el presente', 'el futuro'], 'un irreal del pasado', 'ماضٍ افتراضي.'],
  ['Si + pluscuamperfecto →', ['condicional compuesto', 'condicional simple', 'futuro'], 'condicional compuesto', 'النتيجة الصحيحة.']
]),

L(6, 'La inversión en preguntas formales', [
  ['¿Habla usted?', 'هل تتحدث؟'], ['¿Puedo yo?', 'هل يمكنني؟'], ['¿Es usted?', 'هل أنت؟'], ['¿Tiene él?', 'هل لديه؟'],
  ['Formal', 'رسمي'], ['Lengua culta', 'لغة فصحى'], ['Sujeto', 'فاعل'], ['Verbo', 'فعل']
], [
  ['هل تتحدث الإنجليزية؟', '¿Habla usted inglés?'],
  ['هل يمكنني الدخول؟', '¿Puedo pasar?'],
  ['هل لديك وقت؟', '¿Tiene usted tiempo?'],
  ['هل هي معلمة؟', '¿Es ella profesora?']
], [
  ['هل تتحدث الإنجليزية؟', '¿___ usted inglés?', ['Habla', 'Hablas', 'Hablando'], 'Habla', 'Inversión: verbo + sujeto.'],
  ['هل يمكنني الدخول؟', '¿___ pasar?', ['Puedo', 'Puede', 'Pueda'], 'Puedo', 'Inversión: puedo + infinitivo.'],
  ['Inversión uses:', ['verbo antes del sujeto', 'sujeto antes del verbo', 'sin sujeto'], 'verbo antes del sujeto', 'الفعل قبل الفاعل.'],
  ['Inversión is used in:', ['la lengua formal', 'la lengua familiar', 'el argot'], 'la lengua formal', 'في اللغة الفصحى.']
]),

L(7, 'La inversión tras adverbios negativos', [
  ['Apenas', 'بالكاد'], ['Rara vez', 'نادراً'], ['Jamás', 'أبداً'], ['En ningún lugar', 'في أي مكان'],
  ['En ningún caso', 'لا بأي حال'], ['A lo sumo', 'على الأكثر'], ['Al menos', 'على الأقل'], ['Inversión', 'قلب']
], [
  ['نادراً ما أذهب إلى هناك.', 'Rara vez voy allí.'],
  ['بالكاد وصل حتى رنّ الهاتف.', 'Apenas había llegado cuando sonó el teléfono.'],
  ['لم أرَ شيئاً كهذا من قبل.', 'Jamás he visto algo así.'],
  ['لا بأي حال يمكنني قبول ذلك.', 'En ningún caso puedo aceptar eso.']
], [
  ['Rara vez ___ allí.', ['voy', 'ir', 'fui'], 'voy', 'Inversión بعد Rara vez.'],
  ['Apenas ___ llegado cuando sonó el teléfono.', ['había', 'ha', 'hubo'], 'había', 'Inversión بعد Apenas.'],
  ['La inversión se usa tras:', ['adverbios negativos en cabeza de frase', 'adverbios positivos', 'sustantivos'], 'adverbios negativos en cabeza de frase', 'بعد الظروف المنفية.'],
  ['« En ningún caso » significa:', ['لا بأي حال', 'دائماً', 'أحياناً'], 'لا بأي حال', 'لا بأي حال.']
]),

L(8, 'El subjuntivo presente: formación', [
  ['Que yo haga', 'أن أفعل'], ['Que tú vayas', 'أن تذهب'], ['Que él sea', 'أن يكون'], ['Que nosotros tengamos', 'أن نملك'],
  ['Que vosotros vengáis', 'أن تأتوا'], ['Que ellos puedan', 'أن يستطيعوا'], ['Raíz verbal', 'الجذر'], ['Irregulares', 'الشواذ']
], [
  ['أريد أن تذهب.', 'Quiero que vayas.'],
  ['يجب أن نكون في الموعد.', 'Es necesario que estemos a tiempo.'],
  ['أتمنى أن تأتي.', 'Espero que vengas.'],
  ['أريدهم أن يستطيعوا المساعدة.', 'Quiero que puedan ayudar.']
], [
  ['Es necesario que yo ___', ['haga', 'hago', 'haré'], 'haga', 'Subjuntivo من hacer.'],
  ['Quiero que tú ___', ['vayas', 'vas', 'irás'], 'vayas', 'Subjuntivo من ir.'],
  ['Subjuntivo de « ser » (yo):', ['que yo sea', 'que yo soy', 'que yo seré'], 'que yo sea', 'Subjuntivo irregular.'],
  ['Subjuntivo se forma generalmente de:', ['ellos en presente + -a/-as/-a/-amos/-áis/-an', 'el infinitivo', 'el futuro'], 'ellos en presente + -a/-as/-a/-amos/-áis/-an', 'القاعدة العامة.']
]),

L(9, 'El subjuntivo tras verbos de voluntad y sentimiento', [
  ['Querer que', 'يريد أن'], ['Desear que', 'يتمنى أن'], ['Lamentar que', 'يأسف أن'], ['Temer que', 'يخاف أن'],
  ['Estar contento de que', 'يسعد أن'], ['Estar triste de que', 'يحزن أن'], ['Tener miedo de que', 'يخاف أن'], ['Dudar que', 'يشك في']
], [
  ['أريد أن تأتي.', 'Quiero que vengas.'],
  ['أخاف أن يتأخر.', 'Temo que llegue tarde.'],
  ['يسعدني أن تنجح.', 'Me alegra que apruebes.'],
  ['أشك في أنه يعرف.', 'Dudo que sepa.']
], [
  ['Quiero que tú ___', ['vengas', 'vienes', 'vendrás'], 'vengas', 'Subjuntivo.'],
  ['Temo que llegue ___.', ['tarde', 'tardes', 'tardará'], 'tarde', 'ظرف بعد que + subjuntivo.'],
  ['Tras verbos de voluntad/emoción usamos:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['Dudo que ___', ['sepa', 'sabe', 'sabrá'], 'sepa', 'Subjuntivo من saber.']
]),

L(10, 'El subjuntivo pasado', [
  ['Que yo haya hecho', 'أن أكون قد فعلت'], ['Que tú hayas venido', 'أن تكون قد جئت'], ['Que él haya terminado', 'أن يكون قد انتهى'], ['Que nosotros hayamos visto', 'أن نكون قد رأينا'],
  ['El pasado', 'الماضي'], ['Haber/estar + participio', 'haber/estar + التصريف الثالث'], ['Es necesario que', 'يجب أن'], ['Aunque', 'رغم أن']
], [
  ['يجب أن تكون قد انتهيت.', 'Es necesario que hayas terminado.'],
  ['رغم أنه جاء متأخراً.', 'Aunque haya venido tarde.'],
  ['أأسف لأنني أخطأت.', 'Lamento que haya cometido un error.'],
  ['أتمنى أن يكون قد نجح.', 'Espero que haya aprobado.']
], [
  ['Es necesario que tú ___ terminado.', ['hayas', 'has', 'habrás'], 'hayas', 'Subjuntivo pasado: haber al subjuntivo + participio.'],
  ['Aunque ___ venido tarde.', ['haya', 'ha', 'habrá'], 'haya', 'Subjuntivo pasado.'],
  ['Estructura del subjuntivo pasado:', ['haber al subjuntivo + participio', 'haber + infinitivo', 'estar + infinitivo'], 'haber al subjuntivo + participio', 'التركيب الصحيح.'],
  ['El subjuntivo pasado expresa:', ['una acción anterior', 'una acción futura', 'una acción presente'], 'una acción anterior', 'حدث أسبق.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_ES_B2.push(

L(11, 'El subjuntivo tras « aunque » y « aun cuando »', [
  ['Aunque', 'رغم أن'], ['Aun cuando', 'حتى لو'], ['Concesión', 'تنازل'], ['Oposición', 'تضاد'],
  ['Subjuntivo', 'الشرط (صيغة)'], ['Diferencia', 'اختلاف'], ['Sin embargo', 'ومع ذلك'], ['A pesar de', 'رغم']
], [
  ['رغم أنه متعب، يعمل.', 'Aunque esté cansado, trabaja.'],
  ['رغم أن الجو بارد، خرج.', 'Aun cuando haga frío, salió.'],
  ['رغم أنها صغيرة، فهي ذكية.', 'Aunque sea joven, es inteligente.'],
  ['رغم الصعوبات، نجحنا.', 'Aunque sea difícil, hemos tenido éxito.']
], [
  ['Aunque ___ cansado, trabaja.', ['esté', 'está', 'estará'], 'esté', 'Subjuntivo بعد Aunque.'],
  ['Aun cuando ___ frío, salió.', ['haga', 'hace', 'hará'], 'haga', 'Subjuntivo بعد Aun cuando.'],
  ['« aunque » is followed by:', ['el subjuntivo o indicativo', 'solo el indicativo', 'solo el infinitivo'], 'el subjuntivo o indicativo', 'Subjuntivo أو indicativo.'],
  ['« a pesar de » is followed by:', ['un sustantivo', 'el subjuntivo', 'una oración'], 'un sustantivo', 'A pesar de + اسم.']
]),

L(12, 'El subjuntivo tras « antes de que » y « hasta que »', [
  ['Antes de que', 'قبل أن'], ['Hasta que', 'حتى'], ['Subjuntivo', 'الشرط (صيغة)'], ['Tiempo', 'وقت'],
  ['Esperar', 'ينتظر'], ['Partir', 'يرحل'], ['Terminar', 'ينتهي'], ['Durar', 'يستمر']
], [
  ['قبل أن ترحل.', 'Antes de que te vayas.'],
  ['انتظر حتى ينتهي.', 'Espera hasta que termine.'],
  ['قبل أن نبدأ، اسمع.', 'Antes de que empecemos, escucha.'],
  ['حتى يعود، سأبقى هنا.', 'Hasta que vuelva, me quedaré aquí.']
], [
  ['Antes de que te ___', ['vayas', 'vas', 'irás'], 'vayas', 'Subjuntivo بعد antes de que.'],
  ['Hasta que ___', ['termine', 'termina', 'terminará'], 'termine', 'Subjuntivo بعد hasta que.'],
  ['« antes de que » is followed by:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['« hasta que » means:', ['حتى', 'قبل أن', 'لكي'], 'حتى', 'حتى.']
]),

L(13, 'Subjuntivo vs indicativo', [
  ['Subjuntivo', 'الشرط (صيغة)'], ['Indicativo', 'الإخبارية'], ['Certeza', 'يقين'], ['Duda', 'شك'],
  ['Voluntad', 'إرادة'], ['Emoción', 'عاطفة'], ['Necesidad', 'ضرورة'], ['Opinión', 'رأي']
], [
  ['أعتقد أنه سيأتي.', 'Creo que vendrá.'],
  ['أشك في أنه سيأتي.', 'Dudo que venga.'],
  ['يجب أن يأتي.', 'Es necesario que venga.'],
  ['من المؤكد أنه سيتأخر.', 'Es cierto que llegará tarde.']
], [
  ['Creo que ___', ['vendrá', 'venga', 'venía'], 'vendrá', 'Indicativo بعد Creo que (إثبات).'],
  ['Dudo que ___', ['venga', 'vendrá', 'viene'], 'venga', 'Subjuntivo بعد Dudo que.'],
  ['Tras « es necesario que » usamos:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['Tras « creo que » (afirmativo) usamos:', ['el indicativo', 'el subjuntivo', 'el infinitivo'], 'el indicativo', 'Indicativo.']
]),

L(14, 'Expresiones impersonales + subjuntivo', [
  ['Es necesario que', 'يجب أن'], ['Es importante que', 'من المهم أن'], ['Es posible que', 'من الممكن أن'], ['Es mejor que', 'من الأفضل أن'],
  ['Es una pena que', 'من المؤسف أن'], ['Parece que', 'يبدو أن'], ['Necesario', 'ضروري'], ['Preferible', 'مفضل']
], [
  ['من المهم أن تدرس.', 'Es importante que estudies.'],
  ['من الممكن أن يأتي.', 'Es posible que venga.'],
  ['من الأفضل أن تنام مبكراً.', 'Es mejor que duermas temprano.'],
  ['من المؤسف أنه مريض.', 'Es una pena que esté enfermo.']
], [
  ['Es importante que tú ___', ['estudies', 'estudias', 'estudiarás'], 'estudies', 'Subjuntivo.'],
  ['Es mejor que tú ___ temprano.', ['duermas', 'duermes', 'dormirás'], 'duermas', 'Subjuntivo.'],
  ['Las expresiones impersonales van seguidas de:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['« es posible que » expresa:', ['una posibilidad', 'una certeza', 'una negación'], 'una posibilidad', 'احتمال.']
]),

L(15, 'El condicional compuesto', [
  ['Habría hecho', 'كنت سأفعل'], ['Habrías debido', 'كان ينبغي أن'], ['Habría podido', 'كان بإمكانه'], ['Habríamos querido', 'كنا نود'],
  ['Arrepentimiento', 'ندم'], ['Crítica', 'انتقاد'], ['Hipótesis', 'فرضية'], ['Oportunidad', 'فرصة']
], [
  ['كان ينبغي أن تدرس أكثر.', 'Habrías debido estudiar más.'],
  ['كان بإمكانك الفوز.', 'Habrías podido ganar.'],
  ['كنت سأساعدك لكنني كنت مشغولاً.', 'Te habría ayudado pero estaba ocupado.'],
  ['كنا نود الحضور.', 'Habríamos querido venir.']
], [
  ['___ debido estudiar más.', ['Habrías', 'Has', 'Habrás'], 'Habrías', 'Condicional compuesto.'],
  ['___ podido ganar.', ['Habrías', 'Has', 'Habrás'], 'Habrías', 'Condicional compuesto.'],
  ['« habría debido » expresa:', ['un arrepentimiento', 'una certeza', 'un futuro'], 'un arrepentimiento', 'ندم.'],
  ['Estructura del condicional compuesto:', ['haber en condicional + participio', 'haber en presente + participio', 'estar en infinitivo'], 'haber en condicional + participio', 'التركيب الصحيح.']
]),

L(16, 'Expresar arrepentimiento', [
  ['Arrepentirse de', 'يندم على'], ['Es una pena que', 'من المؤسف أن'], ['Habría debido', 'كان ينبغي لي'], ['Si tan solo', 'لو فقط'],
  ['Subjuntivo', 'الشرط (صيغة)'], ['Condicional compuesto', 'الماضي الشرطي'], ['Error', 'خطأ'], ['Ocasión', 'فرصة']
], [
  ['أندم على عدم ذهابي.', 'Me arrepiento de no haber ido.'],
  ['من المؤسف أنك رحلت.', 'Es una pena que te hayas ido.'],
  ['كان ينبغي أن أقول الحقيقة.', 'Habría debido decir la verdad.'],
  ['لو فقط درست أكثر.', 'Si tan solo hubiera estudiado más.']
], [
  ['Me arrepiento de no ___ ido.', ['haber', 'he', 'habré'], 'haber', 'Arrepentirse de + infinitivo compuesto.'],
  ['Es una pena que te ___ ido.', ['hayas', 'has', 'habrás'], 'hayas', 'Subjuntivo pasado.'],
  ['« habría debido » expresa:', ['un arrepentimiento', 'una certeza', 'un futuro'], 'un arrepentimiento', 'ندم.'],
  ['« si tan solo » is followed by:', ['el pluscuamperfecto', 'el presente', 'el futuro'], 'el pluscuamperfecto', 'Si tan solo + pluscuamperfecto.']
]),

L(17, '« Por mucho que » + subjuntivo', [
  ['Por mucho que', 'مهما'], ['Subjuntivo', 'الشرط (صيغة)'], ['Esfuerzo', 'جهد'], ['Inútil', 'غير مجدي'],
  ['Intentar', 'يحاول'], ['Repetir', 'يكرر'], ['Gritar', 'يصرخ'], ['Insistir', 'يلح']
], [
  ['مهما حاول، لن ينجح.', 'Por mucho que lo intente, no aprobará.'],
  ['مهما كررت، لن أفهم.', 'Por mucho que repita, no entenderé.'],
  ['مهما صرخت، لن يسمعك.', 'Por mucho que grites, no te oirá.'],
  ['مهما ألححت، لن أوافق.', 'Por mucho que insistas, no cederé.']
], [
  ['Por mucho que lo ___ , no aprobará.', ['intente', 'intenta', 'intentará'], 'intente', 'Subjuntivo بعد Por mucho que.'],
  ['« por mucho que » expresses:', ['una acción inútil', 'una acción útil', 'una causa'], 'una acción inútil', 'فعل غير مجدٍ.'],
  ['Tras « por mucho que » usamos:', ['el subjuntivo', 'el indicativo', 'el condicional'], 'el subjuntivo', 'Subjuntivo.'],
  ['Por mucho que ___ , no cederé.', ['insistas', 'insistes', 'insistirás'], 'insistas', 'Subjuntivo.']
]),

L(18, '« Estar a punto de » + infinitivo', [
  ['Estar a punto de', 'على وشك'], ['A punto de', 'على وشك'], ['Llegar', 'يصل'], ['Salir', 'يرحل'],
  ['Empezar', 'يبدأ'], ['Terminar', 'ينتهي'], ['Caer', 'يسقط'], ['Llorar', 'يبكي']
], [
  ['هو على وشك الوصول.', 'Está a punto de llegar.'],
  ['نحن على وشك البدء.', 'Estamos a punto de empezar.'],
  ['هي على وشك البكاء.', 'Está a punto de llorar.'],
  ['الاجتماع على وشك الانتهاء.', 'La reunión está a punto de terminar.']
], [
  ['Está ___ de llegar.', ['a punto', 'en punto', 'por punto'], 'a punto', 'Estar a punto de.'],
  ['« estar a punto de » expresses:', ['un futuro inmediato', 'un pasado', 'una costumbre'], 'un futuro inmediato', 'مستقبل قريب جداً.'],
  ['Tras « a punto de » usamos:', ['el infinitivo', 'el subjuntivo', 'el participio'], 'el infinitivo', 'Infinitivo.'],
  ['Estamos ___ de empezar.', ['a punto', 'en punto', 'por punto'], 'a punto', 'Estar a punto de.']
]),

L(19, '« Acabar de » + infinitivo (pasado reciente)', [
  ['Acabar de', 'للتو'], ['Pasado reciente', 'ماضٍ قريب'], ['Llegar', 'يصل'], ['Salir', 'يرحل'],
  ['Terminar', 'ينتهي'], ['Empezar', 'يبدأ'], ['Comer', 'يأكل'], ['Dormir', 'ينام']
], [
  ['وصلتُ للتو.', 'Acabo de llegar.'],
  ['انتهيت للتو.', 'Acabo de terminar.'],
  ['بدأنا للتو.', 'Acabamos de empezar.'],
  ['نام للتو.', 'Acaba de dormir.']
], [
  ['___ de llegar.', ['Acabo', 'Acabaré', 'Acabaría'], 'Acabo', 'Acabar de + infinitivo.'],
  ['« acabar de » expresses:', ['un pasado reciente', 'un futuro próximo', 'una costumbre'], 'un pasado reciente', 'ماضٍ قريب.'],
  ['Tras « acabar de » usamos:', ['el infinitivo', 'el subjuntivo', 'el participio'], 'el infinitivo', 'Infinitivo.'],
  ['___ de empezar.', ['Acabamos', 'Acabaremos', 'Acabaríamos'], 'Acabamos', 'Acabar de.']
]),

L(20, '« Ir a » + infinitivo (futuro próximo)', [
  ['Ir a', 'سوف'], ['Futuro próximo', 'مستقبل قريب'], ['Mañana', 'غداً'], ['Pronto', 'قريباً'],
  ['Salir', 'يرحل'], ['Llegar', 'يصل'], ['Empezar', 'يبدأ'], ['Terminar', 'ينتهي']
], [
  ['سأخرج غداً.', 'Voy a salir mañana.'],
  ['سنبدأ قريباً.', 'Vamos a empezar pronto.'],
  ['هي ستصل الليلة.', 'Ella va a llegar esta noche.'],
  ['سأنتهي قريباً.', 'Voy a terminar pronto.']
], [
  ['___ salir mañana.', ['Voy a', 'Voy', 'Iré a'], 'Voy a', 'Ir a + infinitivo.'],
  ['« ir a » expresses:', ['un futuro próximo', 'un pasado', 'una costumbre'], 'un futuro próximo', 'مستقبل قريب.'],
  ['Tras « ir a » usamos:', ['el infinitivo', 'el subjuntivo', 'el participio'], 'el infinitivo', 'Infinitivo.'],
  ['___ a empezar pronto.', ['Vamos', 'Vamos a', 'Iremos'], 'Vamos', 'Ir a.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_ES_B2.push(

L(21, 'La voz pasiva: formas avanzadas', [
  ['Es hecho', 'يُصنع'], ['Ha sido hecho', 'تم'], ['Será hecho', 'سيُصنع'], ['Era hecho', 'كان يُصنع'],
  ['Por', 'بواسطة'], ['Agente', 'الفاعل'], ['De', 'من'], ['Se', 'نحن / المرء']
], [
  ['القهوة تُزرع في البرازيل.', 'El café es cultivado en Brasil.'],
  ['بُني هذا المنزل عام 1900.', 'Esta casa ha sido construida en 1900.'],
  ['سيُفتتح المتجر غداً.', 'La tienda será abierta mañana.'],
  ['كان يُستخدم في الماضي.', 'Se usaba en el pasado.']
], [
  ['El café ___ cultivado en Brasil.', ['es', 'ha sido', 'será'], 'es', 'Pasiva presente.'],
  ['La casa ___ construida en 1900.', ['ha sido', 'es', 'será'], 'ha sido', 'Pasiva pasado compuesto.'],
  ['Estructura de la voz pasiva:', ['ser + participio', 'haber + participio', 'hacer + infinitivo'], 'ser + participio', 'ser + التصريف الثالث.'],
  ['El agente se introduce con:', ['por / de', 'a', 'con'], 'por / de', 'Por / de.']
]),

L(22, 'La voz pasiva con modales', [
  ['Puede ser hecho', 'يمكن فعله'], ['Debe ser hecho', 'يجب فعله'], ['Debería ser hecho', 'ينبغي فعله'], ['Podría ser hecho', 'يمكن فعله'],
  ['Habría sido hecho', 'كان يمكن فعله'], ['Sería hecho', 'سيكون'], ['Será hecho', 'سيُفعل'], ['Está siendo hecho', 'يُفعل الآن']
], [
  ['يمكن رؤية النجوم بالليل.', 'Las estrellas pueden ser vistas de noche.'],
  ['يجب إنهاء العمل اليوم.', 'El trabajo debe ser terminado hoy.'],
  ['ينبغي إرسال التقرير غداً.', 'El informe debería ser enviado mañana.'],
  ['سيُفتتح المتجر غداً.', 'La tienda será abierta mañana.']
], [
  ['El trabajo ___ ser terminado hoy.', ['debe', 'es', 'ha'], 'debe', 'Modal + ser + participio.'],
  ['Las estrellas ___ ser vistas de noche.', ['pueden', 'son', 'han'], 'pueden', 'Modal + ser + participio.'],
  ['Pasiva con modales:', ['modal + ser + participio', 'modal + participio', 'modal + infinitivo'], 'modal + ser + participio', 'التركيب الصحيح.'],
  ['« puede ser hecho » significa:', ['يمكن فعله', 'يُفعل', 'فُعل'], 'يمكن فعله', 'مبني للمجهول.']
]),

L(23, 'El pasivo impersonal y « se »', [
  ['Se dice que', 'يقال إن'], ['Se piensa que', 'يُعتقد أن'], ['Se cree que', 'يُظن أن'], ['Se sabe que', 'يُعرف أن'],
  ['Se dice que', 'يقال إن'], ['Parece que', 'يبدو أن'], ['Se cuenta', 'يُروى'], ['Se comenta', 'يُعلّق']
], [
  ['يقال إنه سينجح.', 'Se dice que va a aprobar.'],
  ['يُعتقد أنه غادر.', 'Se piensa que se ha ido.'],
  ['يبدو أن الجميع يعرف.', 'Parece que todos saben.'],
  ['يُروى أن هناك كنزاً.', 'Se cuenta que hay un tesoro.']
], [
  ['___ dice que va a aprobar.', ['Se', 'Es', 'El'], 'Se', 'Se dice que.'],
  ['___ que todos saben.', ['Parece', 'Se parece', 'Es'], 'Parece', 'Parece que.'],
  ['« se » se usa a menudo para:', ['un pasivo impersonal', 'un futuro', 'un pasado'], 'un pasivo impersonal', 'مبني للمجهول غير شخصي.'],
  ['« parece que » significa:', ['يبدو أن', 'يقال إن', 'يُعرف أن'], 'يبدو أن', 'يبدو أن.']
]),

L(24, 'El estilo indirecto al pasado', [
  ['Dijo que', 'قال إن'], ['Explicó que', 'أوضح أن'], ['Afirmó que', 'أكد أن'], ['Confesó que', 'اعترف أن'],
  ['Negó que', 'أنكر أن'], ['Prometió que', 'وعد أن'], ['Respondió que', 'أجاب أن'], ['Añadió que', 'أضاف أن']
], [
  ['قال إنه سيسافر.', 'Dijo que viajaría.'],
  ['أكد أنه كان مشغولاً.', 'Afirmó que estaba ocupado.'],
  ['اعترف بأنه أخطأ.', 'Confesó que había cometido un error.'],
  ['أنكر أنه قال ذلك.', 'Negó que hubiera dicho eso.']
], [
  ['Dijo que ___ viajar.', ['viajaría', 'viajará', 'viaja'], 'viajaría', 'Futuro → condicional.'],
  ['Confesó que ___ un error.', ['había cometido', 'ha cometido', 'cometió'], 'había cometido', 'Pasado → pluscuamperfecto.'],
  ['En el estilo indirecto al pasado los tiempos:', ['retroceden un paso', 'avanzan', 'no cambian'], 'retroceden un paso', 'خطوة للوراء.'],
  ['« negó que » significa:', ['أنكر أن', 'أكد أن', 'اعترف أن'], 'أنكر أن', 'أنكر.']
]),

L(25, 'Estilo indirecto: preguntas', [
  ['Preguntó si', 'سأل إذا'], ['Preguntó por qué', 'سأل لماذا'], ['Preguntó dónde', 'سأل أين'], ['Preguntó cuándo', 'سأل متى'],
  ['Quiso saber', 'أراد أن يعرف'], ['Se preguntó', 'تساءل'], ['Si', 'إذا'], ['Qué', 'ماذا']
], [
  ['سألني إذا كنت أعرف.', 'Me preguntó si lo conocía.'],
  ['سألني أين أعيش.', 'Me preguntó dónde vivía.'],
  ['أراد أن يعرف ماذا أفعل.', 'Quiso saber qué hacía.'],
  ['تساءل لماذا تأخرت.', 'Se preguntó por qué llegaba tarde.']
], [
  ['Me preguntó ___ lo conocía.', ['si', 'que', 'qué'], 'si', 'Si للسؤال المغلق.'],
  ['Me preguntó ___ vivía.', ['dónde', 'si', 'qué'], 'dónde', 'Dónde للسؤال المفتوح.'],
  ['Las preguntas indirectas usan:', ['el orden de la frase declarativa', 'el orden interrogativo', 'el infinitivo'], 'el orden de la frase declarativa', 'ترتيب الجملة الطبيعية.'],
  ['« qué » significa:', ['ماذا', 'إذا', 'لماذا'], 'ماذا', 'Qué.']
]),

L(26, 'Estilo indirecto: órdenes y consejos', [
  ['Dijo que', 'قال أن'], ['Pidió que', 'طلب أن'], ['Ordenó que', 'أمر أن'], ['Aconsejó que', 'نصح أن'],
  ['Rogó que', 'توسل أن'], ['Advirtió que', 'حذر أن'], ['Recordó que', 'ذكر أن'], ['Prohibió que', 'منع أن']
], [
  ['أخبرني أن أجلس.', 'Me dijo que me sentara.'],
  ['طلب مني ألا أتأخر.', 'Me pidió que no llegara tarde.'],
  ['نصحني أن أدرس.', 'Me aconsejó que estudiara.'],
  ['منعني من التدخين.', 'Me prohibió que fumara.']
], [
  ['Me dijo que me ___', ['sentara', 'siento', 'sentaré'], 'sentara', 'Subjuntivo بعد decir que.'],
  ['Me aconsejó que ___', ['estudiara', 'estudio', 'estudiaré'], 'estudiara', 'Subjuntivo.'],
  ['Las órdenes indirectas usan:', ['que + subjuntivo', 'que + indicativo', 'infinitivo'], 'que + subjuntivo', 'Que + subjuntivo.'],
  ['Las órdenes negativas usan:', ['que no + subjuntivo', 'no + infinitivo', 'que + indicativo'], 'que no + subjuntivo', 'Que no + subjuntivo.']
]),

L(27, 'Estilo indirecto: cambios de tiempo y lugar', [
  ['Ahora → entonces', 'الآن → حينها'], ['Hoy → ese día', 'اليوم → ذلك اليوم'], ['Mañana → al día siguiente', 'غداً → اليوم التالي'],
  ['Ayer → el día anterior', 'أمس → اليوم السابق'], ['Aquí → allí', 'هنا → هناك'], ['Este → ese', 'هذا → ذلك'],
  ['La próxima semana → la semana siguiente', 'الأسبوع القادم → التالي'], ['La semana pasada → la semana anterior', 'الأسبوع الماضي → السابق']
], [
  ['"أنا هنا الآن" → قال إنه كان هناك حينها.', '"Estoy aquí ahora" → Dijo que estaba allí entonces.'],
  ['"سأراك غداً" → قال إنه سيراني في اليوم التالي.', '"Te veré mañana" → Dijo que me vería al día siguiente.'],
  ['"رأيته أمس" → قال إنه رآه في اليوم السابق.', '"Lo vi ayer" → Dijo que lo había visto el día anterior.']
], [
  ['"hoy" becomes:', ['ese día', 'este día', 'mañana'], 'ese día', 'Hoy → ese día.'],
  ['"mañana" becomes:', ['al día siguiente', 'ayer', 'hoy'], 'al día siguiente', 'Mañana → al día siguiente.'],
  ['"aquí" becomes:', ['allí', 'este', 'ese'], 'allí', 'Aquí → allí.'],
  ['"ayer" becomes:', ['el día anterior', 'al día siguiente', 'ahora'], 'el día anterior', 'Ayer → el día anterior.']
]),

L(28, 'Los verbos de habla', [
  ['Decir', 'يقول'], ['Contar', 'يروي'], ['Confesar', 'يعترف'], ['Negar', 'ينكر'],
  ['Prometer', 'يوعد'], ['Explicar', 'يوضح'], ['Añadir', 'يضيف'], ['Repetir', 'يكرر']
], [
  ['قال الحقيقة.', 'Dijo la verdad.'],
  ['روى القصة.', 'Contó la historia.'],
  ['اعترف بخطئه.', 'Confesó su error.'],
  ['وعد بالحضور.', 'Prometió venir.']
], [
  ['___ la historia.', ['Contó', 'Dijo', 'Confesó'], 'Contó', 'Contar.'],
  ['___ su error.', ['Confesó', 'Negó', 'Contó'], 'Confesó', 'Confesar.'],
  ['« decir » + :', ['una frase', 'un objeto', 'un infinitivo solamente'], 'una frase', 'Decir + جملة.'],
  ['« contar » + :', ['un objeto (una historia)', 'una frase', 'un infinitivo'], 'un objeto (una historia)', 'Contar + مفعول.']
]),

L(29, 'Los pronombres relativos compuestos', [
  ['El cual', 'الذي (مذكر)'], ['La cual', 'التي (مؤنث)'], ['Los cuales', 'الذين'], ['Las cuales', 'اللواتي'],
  ['Al cual', 'إلى الذي'], ['A la cual', 'إلى التي'], ['Del cual', 'من الذي'], ['De la cual', 'من التي']
], [
  ['الكتاب الذي أتحدث عنه.', 'El libro sobre el cual hablo.'],
  ['المدرسة التي أذهب إليها.', 'La escuela a la cual voy.'],
  ['الأشخاص الذين أعتمد عليهم.', 'Las personas en las cuales confío.'],
  ['السبب الذي من أجله جئت.', 'La razón por la cual vine.']
], [
  ['El libro sobre ___ hablo.', ['el cual', 'el que', 'cual'], 'el cual', 'Sobre el cual.'],
  ['La escuela a ___ voy.', ['la cual', 'el cual', 'la que'], 'la cual', 'A la cual.'],
  ['« el cual » se usa para:', ['cosas', 'personas solo', 'lugares solo'], 'cosas', 'للأشياء.'],
  ['Después de « de » usamos:', ['del cual / de la cual', 'al cual', 'el cual'], 'del cual / de la cual', 'Del cual / de la cual.']
]),

L(30, '« Cuyo » y las relativas preposicionales', [
  ['Cuyo', 'الذي (ملكية)'], ['Hablar de', 'يتحدث عن'], ['Necesitar', 'يحتاج إلى'], ['Acordarse de', 'يتذكر'],
  ['Tener miedo de', 'يخاف من'], ['Estar orgulloso de', 'فخور بـ'], ['Soñar con', 'يحلم بـ'], ['Desconfiar de', 'يحذر من']
], [
  ['الكتاب الذي تحدثت عنه.', 'El libro del que hablé.'],
  ['الشيء الذي أحتاجه.', 'La cosa que necesito.'],
  ['الشخص الذي أتذكره.', 'La persona de la que me acuerdo.'],
  ['النجاح الذي أنا فخور به.', 'El éxito del que estoy orgulloso.']
], [
  ['El libro ___ hablé.', ['del que', 'que', 'quien'], 'del que', 'Hablar de → del que.'],
  ['La cosa que ___', ['necesito', 'necesito de', 'necesito a'], 'necesito', 'Necesitar + مفعول مباشر.'],
  ['« cuyo » expresa:', ['posesión', 'lugar', 'tiempo'], 'posesión', 'الملكية.'],
  ['« cuyo » concierta con:', ['el sustantivo poseído', 'el poseedor', 'el verbo'], 'el sustantivo poseído', 'مع الاسم المملوك.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_ES_B2.push(

L(31, 'El gerundio', [
  ['Haciendo', 'فاعلاً'], ['Hablando', 'متحدثاً'], ['Comiendo', 'آكلاً'], ['Escribiendo', 'كاتباً'],
  ['Corriendo', 'راكضاً'], ['Leyendo', 'قارئاً'], ['Trabajando', 'عاملاً'], ['Cantando', 'مغنياً']
], [
  ['أكل وأنا أشاهد التلفاز.', 'Como viendo la televisión.'],
  ['تحدث معي مبتسماً.', 'Me habló sonriendo.'],
  ['أستمع إلى الموسيقى أثناء العمل.', 'Escucho música trabajando.'],
  ['تعلمت الفرنسية بالسفر.', 'Aprendí francés viajando.']
], [
  ['Como ___ la televisión.', ['viendo', 'ver', 'visto'], 'viendo', 'Gerundio من ver.'],
  ['Me habló ___.', ['sonriendo', 'sonreír', 'sonreído'], 'sonriendo', 'Gerundio من sonreír.'],
  ['El gerundio expresa:', ['simultaneidad', 'causa solo', 'futuro'], 'simultaneidad', 'حدث متزامن.'],
  ['Gerundio de « comer »:', ['comiendo', 'comido', 'comer'], 'comiendo', 'Comer → comiendo.']
]),

L(32, 'El gerundio: simultaneidad y manera', [
  ['Mientras', 'بينما'], ['Al mismo tiempo', 'في نفس الوقت'], ['Simultaneidad', 'تزامن'], ['Manera', 'طريقة'],
  ['Condición', 'شرط'], ['Causa', 'سبب'], ['Seguir + gerundio', 'يستمر في'], ['Llevar + gerundio', 'يمضي في']
], [
  ['أثناء الحديث، كان يبتسم.', 'Mientras hablaba, sonreía.'],
  ['أثناء الأكل، شاهدنا فيلماً.', 'Comiendo, vimos una película.'],
  ['تعلمت الإنجليزية بالمشاهدة.', 'Aprendí inglés viendo la televisión.'],
  ['بالبحث، ستجد الإجابة.', 'Buscando, encontrarás la respuesta.']
], [
  ['___ hablaba, sonreía.', ['Mientras', 'Al', 'En'], 'Mientras', 'Mientras + imperfecto.'],
  ['Aprendí inglés ___.', ['viendo', 'ver', 'visto'], 'viendo', 'Gerundio.'],
  ['El gerundio expresa:', ['simultaneidad / manera / causa', 'el futuro', 'el pasado'], 'simultaneidad / manera / causa', 'تزامن/طريقة/سبب.'],
  ['« seguir + gerundio » significa:', ['continuar haciendo algo', 'empezar algo', 'terminar algo'], 'continuar haciendo algo', 'الاستمرار.']
]),

L(33, 'El participio pasado compuesto', [
  ['Habiendo hecho', 'بعد أن فعل'], ['Habiendo ido', 'بعد أن ذهب'], ['Después de haber hecho', 'بعد أن فعل'], ['Después de haber ido', 'بعد أن ذهب'],
  ['Una vez', 'بمجرد'], ['Terminado', 'منتهٍ'], ['Acabado', 'منجز'], ['Salido', 'رحل']
], [
  ['بعد أن انتهى، خرج.', 'Habiendo terminado, salió.'],
  ['بعد أن وصل، جلس.', 'Habiendo llegado, se sentó.'],
  ['بعد أن أنهيت، نمت.', 'Después de haber terminado, dormí.'],
  ['بمجرد وصوله، جلس.', 'Una vez llegado, se sentó.']
], [
  ['___ terminado, salió.', ['Habiendo', 'Habido', 'Habiendo de'], 'Habiendo', 'Habiendo + participio.'],
  ['___ llegado, se sentó.', ['Habiendo', 'Habido', 'Habiendo de'], 'Habiendo', 'Habiendo + participio.'],
  ['« después de haber » + :', ['participio', 'infinitivo', 'gerundio'], 'participio', 'Después de haber + participio.'],
  ['« una vez » + :', ['participio', 'infinitivo', 'gerundio'], 'participio', 'Una vez + participio.']
]),

L(34, 'La construcción participio', [
  ['El tren salido', 'بعد رحيل القطار'], ['La sesión terminada', 'بعد انتهاء الجلسة'], ['Los niños dormidos', 'بعد نوم الأطفال'], ['El trabajo terminado', 'بعد إنهاء العمل'],
  ['Una vez', 'بمجرد'], ['Salido', 'رحل'], ['Terminado', 'انتهى'], ['Acabado', 'منتهٍ']
], [
  ['بعد رحيل القطار، ذهبنا.', 'El tren salido, nos fuimos.'],
  ['بعد انتهاء الجلسة، غادرنا.', 'La sesión terminada, nos fuimos.'],
  ['بعد نوم الأطفال، هدأ المنزل.', 'Los niños dormidos, la casa se calmó.'],
  ['بعد إنهاء العمل، خرجنا.', 'El trabajo terminado, salimos.']
], [
  ['El tren ___, nos fuimos.', ['salido', 'sale', 'salía'], 'salido', 'Construcción participio: nom + participio.'],
  ['La sesión ___, nos fuimos.', ['terminada', 'terminar', 'terminó'], 'terminada', 'Construcción participio.'],
  ['La construcción participio reemplaza:', ['una proposición subordinada', 'un infinitivo', 'un adverbio'], 'una proposición subordinada', 'جملة فرعية.'],
  ['Expresa:', ['una acción anterior', 'una acción futura', 'una causa'], 'una acción anterior', 'حدث أسبق.']
]),

L(35, 'El causativo « hacer + infinitivo »', [
  ['Hacer hacer', 'يُرتب فعل شيء'], ['Hacer reparar', 'يصلح'], ['Hacer construir', 'يبني'], ['Hacer pintar', 'يدهن'],
  ['Hacer venir', 'يستدعي'], ['Hacer entrar', 'يُدخل'], ['Hacer salir', 'يُخرج'], ['Hacer sentar', 'يُجلس']
], [
  ['أصلحت سيارتي.', 'Hice reparar mi coche.'],
  ['بنيت منزلاً.', 'Hice construir una casa.'],
  ['دهنت الجدار.', 'Hice pintar la pared.'],
  ['أدخلته.', 'Lo hice entrar.']
], [
  ['___ reparar mi coche.', ['Hice', 'Hago', 'Haré'], 'Hice', 'Hacer + infinitivo (causativo).'],
  ['Hice ___ la pared.', ['pintar', 'pintado', 'pintando'], 'pintar', 'Hacer + infinitivo.'],
  ['Estructura causativa:', ['hacer + infinitivo', 'hacer + participio', 'hacer + nombre'], 'hacer + infinitivo', 'Hacer + infinitivo.'],
  ['Significa:', ['ordenar que algo se haga', 'hacer algo uno mismo', 'negarse a hacer'], 'ordenar que algo se haga', 'ترتيب فعل شيء.']
]),

L(36, '« Hacerse » y « dejar » + infinitivo', [
  ['Hacerse cortar', 'يقص'], ['Hacerse reparar', 'يصلح لنفسه'], ['Hacerse construir', 'يبني لنفسه'], ['Dejar hacer', 'يدع'],
  ['Dejar entrar', 'يسمح بالدخول'], ['Dejar pasar', 'يترك يمر'], ['Dejar caer', 'يترك يسقط'], ['Dejar salir', 'يترك يرحل']
], [
  ['قصصت شعري.', 'Me hice cortar el pelo.'],
  ['أصلحت سيارتي.', 'Me hice reparar el coche.'],
  ['دعه يدخل.', 'Déjalo entrar.'],
  ['دعه يرحل.', 'Déjalo salir.']
], [
  ['Me ___ cortar el pelo.', ['hice', 'hago', 'haré'], 'hice', 'Hacerse + infinitivo.'],
  ['___ entrar.', ['Déjalo', 'Déjale', 'Dejar'], 'Déjalo', 'Dejar + infinitivo.'],
  ['« hacerse + infinitivo »:', ['expresa que el sujeto recibe la acción', 'expresa una acción voluntaria', 'expresa el futuro'], 'expresa que el sujeto recibe la acción', 'الفاعل يتلقى الفعل.'],
  ['« dejar + infinitivo » significa:', ['permitir', 'negar', 'obligar'], 'permitir', 'يسمح.']
]),

L(37, 'La puesta de relieve: « Es... quien / que »', [
  ['Es... quien', 'إنه... الذي'], ['Es... que', 'إنه... الذي'], ['Es él quien', 'إنه هو من'], ['Soy yo quien', 'إنه أنا من'],
  ['Eres tú quien', 'إنه أنت من'], ['Es ella quien', 'إنها هي من'], ['Puesta de relieve', 'إبراز'], ['Insistir', 'يؤكد']
], [
  ['أنا من ساعدك.', 'Soy yo quien te ayudó.'],
  ['أحمد هو من اتصل.', 'Es Ahmed quien llamó.'],
  ['هذا الكتاب الذي أريده.', 'Es este libro que quiero.'],
  ['هي التي قالت ذلك.', 'Es ella quien lo dijo.']
], [
  ['___ yo quien te ayudó.', ['Soy', 'Es', 'Son'], 'Soy', 'Soy yo quien.'],
  ['Es Ahmed ___ llamó.', ['quien', 'que', 'cual'], 'quien', 'Es... quien (فاعل).'],
  ['« es... que » enfatiza:', ['un objeto', 'un sujeto', 'un lugar'], 'un objeto', 'المفعول.'],
  ['« es... quien » enfatiza:', ['un sujeto', 'un objeto', 'un lugar'], 'un sujeto', 'الفاعل.']
]),

L(38, '« Lo que... es » y « Lo que... es »', [
  ['Lo que... es', 'ما... هو'], ['Lo que... es', 'ما... هو'], ['Lo que... es', 'ما... به'], ['Lo que... es', 'ما... إليه'],
  ['Lo esencial', 'الأهم'], ['El problema', 'المشكلة'], ['La prioridad', 'الأولوية'], ['El objetivo', 'الهدف']
], [
  ['ما أحتاجه هو المال.', 'Lo que necesito es dinero.'],
  ['ما يهمني هو النتيجة.', 'Lo que me importa es el resultado.'],
  ['ما أريده هو السلام.', 'Lo que quiero es la paz.'],
  ['الأهم هو النجاح.', 'Lo esencial es tener éxito.']
], [
  ['___ necesito es dinero.', ['Lo que', 'Que', 'Es'], 'Lo que', 'Lo que necesito es…'],
  ['___ me importa es el resultado.', ['Lo que', 'Que', 'Es'], 'Lo que', 'Lo que me importa es…'],
  ['« lo que » se usa para:', ['un objeto directo', 'un sujeto', 'un lugar'], 'un objeto directo', 'المفعول المباشر.'],
  ['« lo que » se usa para:', ['un sujeto', 'un objeto', 'un lugar'], 'un sujeto', 'الفاعل.']
]),

L(39, 'El énfasis con pronombres tónicos', [
  ['Mí', 'أنا'], ['Ti', 'أنت'], ['Él', 'هو'], ['Ella', 'هي'],
  ['Nosotros', 'نحن'], ['Vosotros', 'أنتم'], ['Ellos', 'هم'], ['Ellas', 'هن']
], [
  ['أنا، أوافق.', 'Yo, estoy de acuerdo.'],
  ['هو، لا يعرف.', 'Él, no sabe.'],
  ['نحن، سنذهب.', 'Nosotros, vamos a ir.'],
  ['هم، رفضوا.', 'Ellos, se negaron.']
], [
  ['___, estoy de acuerdo.', ['Yo', 'Me', 'Mi'], 'Yo', 'Pronombre tónico.'],
  ['___, no sabe.', ['Él', 'Lo', 'Su'], 'Él', 'Pronombre tónico.'],
  ['Los pronombres tónicos sirven para:', ['poner de relieve', 'reemplazar un verbo', 'formar el futuro'], 'poner de relieve', 'الإبراز.'],
  ['« ellos » es:', ['un pronombre tónico', 'un pronombre reflexivo', 'un artículo'], 'un pronombre tónico', 'ضمير توكيد.']
]),

L(40, 'Las oraciones escindidas y pseudoescindidas', [
  ['Es... que', 'إنه… الذي'], ['Lo que... es', 'ما… هو'], ['Lo que... es', 'ما… هو'], ['Lo que... es', 'ما… به'],
  ['Es a... que', 'إنه إلى… من'], ['Es por... que', 'إنه من أجل…'], ['Es con... que', 'إنه مع…'], ['Insistir', 'يؤكد']
], [
  ['إنه لأجلك جئت.', 'Es por ti que vine.'],
  ['إنه إليه كتبت.', 'Es a él que escribí.'],
  ['إنه معها تحدثت.', 'Es con ella que hablé.'],
  ['ما أريده هو الحرية.', 'Lo que quiero es la libertad.']
], [
  ['Es por ti ___ vine.', ['que', 'quien', 'cual'], 'que', 'Es… que.'],
  ['Es a él ___ escribí.', ['que', 'quien', 'cual'], 'que', 'Es a… que.'],
  ['La oración escindida sirve para:', ['poner de relieve', 'hacer una pregunta', 'negar'], 'poner de relieve', 'الإبراز.'],
  ['« lo que... es » es:', ['una pseudoescindida', 'una pregunta', 'una negación'], 'una pseudoescindida', 'جملة مشقوقة زائفة.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_ES_B2.push(

L(41, 'Los pronombres dobles (se lo, se la…)', [
  ['Se lo', 'إياه له'], ['Se la', 'إياها له'], ['Se los', 'إياهم له'], ['Se las', 'إياهن له'],
  ['Se lo', 'إياه لهم'], ['Se la', 'إياها لهم'], ['Se lo', 'إياه لي'], ['Se lo', 'إياه لك']
], [
  ['أعطيته الكتاب.', 'Se lo di.'],
  ['أعطيتها الكتب.', 'Se los di.'],
  ['أعطيتهم المال.', 'Se lo di.'],
  ['أعطاني إياه.', 'Me lo dio.']
], [
  ['___ di el libro.', ['Se lo', 'Le lo', 'Lo le'], 'Se lo', 'Se lo: le/les → se قبل lo.'],
  ['___ di los libros.', ['Se los', 'Le los', 'Los le'], 'Se los', 'Se los.'],
  ['Cuando le/les precede a lo/la/los/las:', ['se convierte en « se »', 'se omite', 'se duplica'], 'se convierte en « se »', 'Le/les → se.'],
  ['« se lo » significa:', ['إياه له/لهم', 'إياه لي', 'إياه لك'], 'إياه له/لهم', 'Se lo.']
]),

L(42, '« Y » y « En » avanzados', [
  ['Y', 'فيه / إليه'], ['En', 'منه / بعضه'], ['Ir a', 'يذهب إلى'], ['Pensar en', 'يفكر في'],
  ['Hablar de', 'يتحدث عن'], ['Necesitar', 'يحتاج إلى'], ['Acordarse de', 'يتذكر'], ['Ocuparse de', 'يعتني بـ']
], [
  ['أذهب إلى باريس، أذهب إليها غداً.', 'Voy a París, voy allí mañana.'],
  ['أفكر في الأمر، أفكر فيه.', 'Pienso en eso, pienso en ello.'],
  ['أتحدث عن الكتاب، أتحدث عنه.', 'Hablo del libro, hablo de él.'],
  ['أحتاج الماء، أحتاجه.', 'Necesito agua, la necesito.']
], [
  ['Voy a París, ___ mañana.', ['voy allí', 'voy en', 'lo voy'], 'voy allí', 'Y = allí.'],
  ['Pienso en eso, ___ .', ['pienso en ello', 'pienso lo', 'lo pienso'], 'pienso en ello', 'En = en ello.'],
  ['« y » se usa para:', ['lugar / cosa', 'persona', 'tiempo'], 'lugar / cosa', 'Y = مكان/شيء.'],
  ['« en » se usa con:', ['verbos con « de »', 'verbos con « a »', 'verbos con « en »'], 'verbos con « de »', 'En = de + شيء.']
]),

L(43, 'Los pronombres posesivos', [
  ['El mío', 'ملكي'], ['La mía', 'ملكتي'], ['Los míos', 'ملكيّ'], ['Las mías', 'ملكيّ'],
  ['El tuyo', 'ملكك'], ['La tuya', 'ملكتك'], ['El suyo', 'ملكه'], ['El nuestro', 'ملكنا']
], [
  ['هذا الكتاب ملكي.', 'Este libro es el mío.'],
  ['هذه السيارة ملكها.', 'Este coche es el suyo.'],
  ['هذه الكتب ملكنا.', 'Estos libros son los nuestros.'],
  ['قلمي أفضل من قلمك.', 'Mi bolígrafo es mejor que el tuyo.']
], [
  ['Este libro es ___.', ['el mío', 'mi', 'mí'], 'el mío', 'Pronombre posesivo.'],
  ['Este coche es ___.', ['el suyo', 'su', 'él'], 'el suyo', 'Pronombre posesivo.'],
  ['« el nuestro » significa:', ['ملكنا', 'ملكه', 'ملكك'], 'ملكنا', 'El nuestro.'],
  ['Los pronombres posesivos conciertan con:', ['el sustantivo poseído', 'el poseedor', 'el verbo'], 'el sustantivo poseído', 'مع الاسم المملوك.']
]),

L(44, 'Los pronombres demostrativos', [
  ['Ese', 'ذلك'], ['Esa', 'تلك'], ['Esos', 'أولئك'], ['Esas', 'تلك (جمع مؤنث)'],
  ['Este', 'هذا'], ['Ese', 'ذاك'], ['Esta', 'هذه'], ['Esa', 'تلك']
], [
  ['هذا الكتاب أفضل من ذاك.', 'Este libro es mejor que ese.'],
  ['هذه السيارة أفضل من تلك.', 'Este coche es mejor que ese.'],
  ['هؤلاء أفضل من أولئك.', 'Estos son mejores que esos.'],
  ['أريد هذا، لا ذاك.', 'Quiero este, no ese.']
], [
  ['Este libro es mejor que ___.', ['ese', 'esa', 'esos'], 'ese', 'Ese للمذكر.'],
  ['Este coche es mejor que ___.', ['esa', 'ese', 'esas'], 'esa', 'Esa للمؤنث.'],
  ['« este » significa:', ['هذا', 'ذاك', 'تلك'], 'هذا', 'Este = هذا.'],
  ['Los pronombres demostrativos conciertan con:', ['el sustantivo reemplazado', 'el verbo', 'el sujeto'], 'el sustantivo reemplazado', 'مع الاسم المستبدل.']
]),

L(45, 'Conectores lógicos: causa y consecuencia', [
  ['Porque', 'لأن'], ['Como', 'بما أن'], ['Ya que', 'بما أن'], ['Por lo tanto', 'لذلك'],
  ['En consecuencia', 'وبالتالي'], ['Por eso', 'لهذا السبب'], ['Como resultado', 'نتيجة لذلك'], ['Así', 'هكذا']
], [
  ['أنا متعب لأنني عملت.', 'Estoy cansado porque trabajé.'],
  ['بما أنه مطر، سنبقى.', 'Como llueve, nos quedamos.'],
  ['كان متعباً، لذلك نام.', 'Estaba cansado, por lo tanto se acostó.'],
  ['الجو بارد، وبالتالي سنبقى.', 'Hace frío, en consecuencia nos quedamos.']
], [
  ['Estoy cansado ___ trabajé.', ['porque', 'por lo tanto', 'así'], 'porque', 'Porque = لأن.'],
  ['___ llueve, nos quedamos.', ['Como', 'Por lo tanto', 'Así'], 'Como', 'Como = بما أن.'],
  ['« por lo tanto » significa:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'لذلك.'],
  ['« por eso » significa:', ['لهذا السبب', 'لأن', 'لكن'], 'لهذا السبب', 'لهذا السبب.']
]),

L(46, 'Conectores: oposición y concesión', [
  ['Pero', 'لكن'], ['Sin embargo', 'لكن'], ['No obstante', 'مع ذلك'], ['Aun así', 'ومع ذلك'],
  ['Aunque', 'رغم أن'], ['A pesar de', 'رغم'], ['Mientras que', 'بينما'], ['En cambio', 'في المقابل']
], [
  ['الجو بارد لكنني خرجت.', 'Hace frío, pero salí.'],
  ['كان متعباً ومع ذلك عمل.', 'Estaba cansado, no obstante trabajó.'],
  ['رغم المطر، خرجنا.', 'A pesar de la lluvia, salimos.'],
  ['في المقابل، هو أفضل.', 'En cambio, es mejor.']
], [
  ['Hace frío, ___ salí.', ['pero', 'por lo tanto', 'porque'], 'pero', 'Pero = لكن.'],
  ['___ la lluvia, salimos.', ['A pesar de', 'Aunque', 'No obstante'], 'A pesar de', 'A pesar de + اسم.'],
  ['« en cambio » significa:', ['في المقابل', 'لذلك', 'بالإضافة'], 'في المقابل', 'في المقابل.'],
  ['« aun así » significa:', ['ومع ذلك', 'لذلك', 'بالإضافة'], 'ومع ذلك', 'ومع ذلك.']
]),

L(47, 'Conectores: adición y progresión', [
  ['Además', 'علاوة على ذلك'], ['Asimismo', 'بالإضافة'], ['Por otro lado', 'من ناحية أخرى'], ['Luego', 'ثم'],
  ['Después', 'ثم'], ['Finalmente', 'أخيراً'], ['Por cierto', 'بالمناسبة'], ['Sobre todo', 'فوق كل ذلك']
], [
  ['هو ذكي، علاوة على ذلك فهو مجتهد.', 'Es inteligente, además es trabajador.'],
  ['بالإضافة إلى ذلك، هو لطيف.', 'Asimismo, es amable.'],
  ['أولاً، ثم ثانياً، وأخيراً.', 'Primero, luego después, finalmente.'],
  ['بالمناسبة، هو صديق.', 'Por cierto, es un amigo.']
], [
  ['Es inteligente, ___ es trabajador.', ['además', 'por lo tanto', 'pero'], 'además', 'Además = علاوة على ذلك.'],
  ['___, es amable.', ['Asimismo', 'Por lo tanto', 'Pero'], 'Asimismo', 'Asimismo = بالإضافة.'],
  ['« por otro lado » significa:', ['من ناحية أخرى', 'لذلك', 'لكن'], 'من ناحية أخرى', 'من ناحية أخرى.'],
  ['« por cierto » significa:', ['بالمناسبة', 'أخيراً', 'أولاً'], 'بالمناسبة', 'بالمناسبة.']
]),

L(48, 'Conectores: finalidad e hipótesis', [
  ['Para', 'لـ'], ['Para que', 'لكي'], ['A fin de', 'لكي'], ['A fin de que', 'لكي'],
  ['Si', 'إذا'], ['A condición de que', 'بشرط أن'], ['En caso de que', 'في حال'], ['Con tal de que', 'بشرط أن']
], [
  ['أدرس لأنجح.', 'Estudio para aprobar.'],
  ['أدرس لكي أنجح.', 'Estudio para que yo apruebe.'],
  ['إذا أمطرت، سنبقى.', 'Si llueve, nos quedamos.'],
  ['بشرط أن تنجح.', 'A condición de que apruebes.']
], [
  ['Estudio ___ aprobar.', ['para', 'a fin de que', 'para que'], 'para', 'Para + infinitivo.'],
  ['Estudio ___ apruebe.', ['a fin de que', 'a fin de', 'para'], 'a fin de que', 'A fin de que + subjuntivo.'],
  ['« a fin de » + :', ['infinitivo', 'subjuntivo', 'nombre'], 'infinitivo', 'A fin de + infinitivo.'],
  ['« a condición de que » + :', ['subjuntivo', 'indicativo', 'infinitivo'], 'subjuntivo', 'Subjuntivo.']
]),

L(49, 'Marcadores del discurso', [
  ['Entonces', 'إذن'], ['Pues', 'إذن'], ['De hecho', 'في الحقيقة'], ['En realidad', 'في الواقع'],
  ['Primero', 'أولاً'], ['Luego', 'ثم'], ['Finalmente', 'أخيراً'], ['En resumen', 'باختصار']
], [
  ['إذن، ماذا نفعل؟', 'Entonces, ¿qué hacemos?'],
  ['في الحقيقة، لا أعرف.', 'De hecho, no lo sé.'],
  ['أولاً، ثم ثانياً.', 'Primero, luego después.'],
  ['باختصار، نحن متأخرون.', 'En resumen, estamos tarde.']
], [
  ['___, ¿qué hacemos?', ['Entonces', 'Pues', 'Finalmente'], 'Entonces', 'Entonces = إذن.'],
  ['___, no lo sé.', ['De hecho', 'Entonces', 'Pues'], 'De hecho', 'De hecho = في الحقيقة.'],
  ['« en resumen » significa:', ['باختصار', 'أولاً', 'ثم'], 'باختصار', 'باختصار.'],
  ['« en realidad » significa:', ['في الواقع', 'باختصار', 'أولاً'], 'في الواقع', 'في الواقع.']
]),

L(50, 'La elipsis y la sustitución', [
  ['El mío', 'ملكي'], ['El tuyo', 'ملكك'], ['Ese', 'هذا'], ['Aquel', 'تلك'],
  ['Sobrentendido', 'مفهوم ضمنياً'], ['Implícito', 'ضمني'], ['Omitir', 'يحذف'], ['Evitar la repetición', 'تجنب التكرار']
], [
  ['أريد هذا الكتاب، وأنت تريد ذاك.', 'Quiero este libro, y tú quieres ese.'],
  ['قلمي أفضل من قلمك.', 'Mi bolígrafo es mejor que el tuyo.'],
  ['أنا أحبها، وأنت أيضاً.', 'Yo la quiero, y tú también.'],
  ['هو ذكي، وهي أيضاً.', 'Él es inteligente, y ella también.']
], [
  ['Quiero este libro, y tú quieres ___.', ['ese', 'el tuyo', 'aquel'], 'ese', 'Pronombre demostrativo.'],
  ['Mi bolígrafo es mejor que ___.', ['el tuyo', 'el mío', 'el suyo'], 'el tuyo', 'Pronombre posesivo.'],
  ['La elipsis evita:', ['la repetición', 'el futuro', 'el pasado'], 'la repetición', 'تجنب التكرار.'],
  ['« yo también » significa:', ['وأنا أيضاً', 'أنا لا', 'أنا فقط'], 'وأنا أيضاً', 'وأنا أيضاً.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_ES_B2.push(

L(51, 'El trabajo y la carrera', [
  ['Carrera', 'مسار مهني'], ['Profesión', 'مهنة'], ['Ascenso', 'ترقية'], ['Renuncia', 'استقالة'],
  ['Salario', 'راتب'], ['Beneficios', 'مزايا'], ['Fecha límite', 'موعد نهائي'], ['Colega', 'زميل'],
  ['Empleado', 'موظف'], ['Empleador', 'صاحب العمل']
], [
  ['أريد تحسين مسيرتي المهنية.', 'Quiero mejorar mi carrera.'],
  ['حصلت على ترقية.', 'Conseguí un ascenso.'],
  ['قدمت استقالتي.', 'Presenté mi renuncia.'],
  ['الراتب جيد والمزايا أفضل.', 'El salario es bueno y los beneficios son mejores.']
], [
  ['Consiguió un ___', ['ascenso', 'renuncia', 'fecha'], 'ascenso', 'ترقية.'],
  ['___ su renuncia.', ['Presentó', 'Hizo', 'Dio'], 'Presentó', 'قدم استقالته.'],
  ['« carrera » significa:', ['مسار مهني', 'وظيفة', 'راتب'], 'مسار مهني', 'المسار المهني.'],
  ['« beneficios » significa:', ['مزايا', 'رواتب', 'خصومات'], 'مزايا', 'المزايا.']
]),

L(52, 'La búsqueda de empleo', [
  ['CV', 'سيرة ذاتية'], ['Carta de presentación', 'خطاب تقديم'], ['Referencia', 'توصية'], ['Candidato', 'مرشح'],
  ['Cualificación', 'مؤهل'], ['Experiencia', 'خبرة'], ['Fortalezas', 'نقاط قوة'], ['Debilidades', 'نقاط ضعف'],
  ['Expectativas salariales', 'توقعات الراتب'], ['Contratar', 'يوظف']
], [
  ['أرسلت سيرتي الذاتية.', 'Envié mi CV.'],
  ['أحتاج خطاب تقديم.', 'Necesito una carta de presentación.'],
  ['ما هي توقعاتك للراتب؟', '¿Cuáles son tus expectativas salariales?'],
  ['ما هي نقاط قوتك وضعفك؟', '¿Cuáles son tus fortalezas y debilidades?']
], [
  ['Envié mi ___', ['CV', 'referencia', 'candidato'], 'CV', 'السيرة الذاتية.'],
  ['A person applying for a job:', ['candidato', 'empleador', 'referencia'], 'candidato', 'المرشح.'],
  ['« referencia » significa:', ['توصية', 'سيرة', 'مقابلة'], 'توصية', 'التوصية.'],
  ['« expectativas salariales »:', ['توقعات الراتب', 'الراتب الحالي', 'مزايا'], 'توقعات الراتب', 'توقعات الراتب.']
]),

L(53, 'Las entrevistas de trabajo', [
  ['Entrevista', 'مقابلة'], ['Reclutador', 'مسؤول التوظيف'], ['Puesto', 'منصب'], ['Misión', 'مهمة'],
  ['Responsabilidades', 'مسؤوليات'], ['Competencias', 'كفاءات'], ['Motivación', 'دافع'], ['Disponibilidad', 'تفرغ']
], [
  ['لدي مقابلة عمل غداً.', 'Tengo una entrevista de trabajo mañana.'],
  ['ما هو منصبك؟', '¿Cuál es tu puesto?'],
  ['ما هي مسؤولياتك؟', '¿Cuáles son tus responsabilidades?'],
  ['أنا متفرغ من الاثنين.', 'Estoy disponible a partir del lunes.']
], [
  ['Tengo una ___ de trabajo mañana.', ['entrevista', 'puesto', 'misión'], 'entrevista', 'مقابلة.'],
  ['¿Cuál es tu ___ ?', ['puesto', 'reclutador', 'motivación'], 'puesto', 'المنصب.'],
  ['« competencias » significa:', ['كفاءات', 'مهام', 'دافع'], 'كفاءات', 'الكفاءات.'],
  ['« disponibilidad » significa:', ['تفرغ', 'مقابلة', 'راتب'], 'تفرغ', 'التفرغ.']
]),

L(54, 'El mundo de los negocios', [
  ['Empresa', 'شركة'], ['Sociedad', 'شركة'], ['Cliente', 'عميل'], ['Proveedor', 'مورد'],
  ['Socio', 'شريك'], ['Contrato', 'عقد'], ['Facturación', 'رقم الأعمال'], ['Beneficio', 'ربح']
], [
  ['أعمل في شركة كبيرة.', 'Trabajo en una gran empresa.'],
  ['العميل راضٍ.', 'El cliente está satisfecho.'],
  ['وقعنا عقداً.', 'Firmamos un contrato.'],
  ['رقم الأعمال ارتفع.', 'La facturación ha aumentado.']
], [
  ['Trabajo en una gran ___', ['empresa', 'cliente', 'beneficio'], 'empresa', 'شركة.'],
  ['El ___ está satisfecho.', ['cliente', 'proveedor', 'contrato'], 'cliente', 'العميل.'],
  ['« facturación » significa:', ['رقم الأعمال', 'الربح', 'العقد'], 'رقم الأعمال', 'رقم الأعمال.'],
  ['« beneficio » significa:', ['ربح', 'خسارة', 'راتب'], 'ربح', 'الربح.']
]),

L(55, 'La economía y el comercio', [
  ['Economía', 'اقتصاد'], ['Mercado', 'سوق'], ['Oferta', 'عرض'], ['Demanda', 'طلب'],
  ['Inflación', 'تضخم'], ['Crecimiento', 'نمو'], ['Importación', 'استيراد'], ['Exportación', 'تصدير']
], [
  ['الاقتصاد ينمو.', 'La economía crece.'],
  ['العرض والطلب مهمان.', 'La oferta y la demanda son importantes.'],
  ['التضخم ارتفع.', 'La inflación ha aumentado.'],
  ['الصادرات زادت.', 'Las exportaciones han aumentado.']
], [
  ['La ___ crece.', ['economía', 'oferta', 'inflación'], 'economía', 'الاقتصاد.'],
  ['La oferta y la ___ son importantes.', ['demanda', 'inflación', 'crecimiento'], 'demanda', 'الطلب.'],
  ['« inflación » significa:', ['تضخم', 'نمو', 'سوق'], 'تضخم', 'التضخم.'],
  ['« exportación » significa:', ['تصدير', 'استيراد', 'نمو'], 'تصدير', 'التصدير.']
]),

L(56, 'Las finanzas y la banca', [
  ['Cuenta', 'حساب'], ['Tipo de interés', 'سعر فائدة'], ['Préstamo', 'قرض'], ['Hipoteca', 'رهن عقاري'],
  ['Moneda', 'عملة'], ['Tipo de cambio', 'سعر صرف'], ['Transferencia', 'تحويل'], ['Retirar', 'يسحب'],
  ['Depositar', 'يودع'], ['Ahorros', 'مدخرات']
], [
  ['أريد فتح حساب.', 'Quiero abrir una cuenta.'],
  ['ما هو سعر الفائدة؟', '¿Cuál es el tipo de interés?'],
  ['أحتاج قرضاً.', 'Necesito un préstamo.'],
  ['أريد تحويل الأموال.', 'Quiero hacer una transferencia.']
], [
  ['Quiero abrir una ___', ['cuenta', 'préstamo', 'transferencia'], 'cuenta', 'الحساب.'],
  ['¿Cuál es el tipo de ___ ?', ['interés', 'transferencia', 'cambio'], 'interés', 'سعر الفائدة.'],
  ['« préstamo » significa:', ['قرض', 'حساب', 'عملة'], 'قرض', 'القرض.'],
  ['« retirar » significa:', ['يسحب', 'يودع', 'يحول'], 'يسحب', 'يسحب.']
]),

L(57, 'El marketing y la publicidad', [
  ['Publicidad', 'إعلان'], ['Campaña', 'حملة'], ['Eslogan', 'شعار'], ['Público objetivo', 'جمهور مستهدف'],
  ['Valla publicitaria', 'لوحة إعلانية'], ['Patrocinador', 'راعٍ'], ['Promocionar', 'يروّج'], ['Notoriedad', 'شهرة']
], [
  ['الإعلان مشهور.', 'La publicidad es famosa.'],
  ['الحملة الإعلانية ناجحة.', 'La campaña publicitaria es exitosa.'],
  ['الشعار جذاب.', 'El eslogan es pegadizo.'],
  ['الجمهور المستهدف شباب.', 'El público objetivo es joven.']
], [
  ['La ___ es famosa.', ['publicidad', 'eslogan', 'campaña'], 'publicidad', 'الإعلان.'],
  ['El ___ es pegadizo.', ['eslogan', 'publicidad', 'patrocinador'], 'eslogan', 'الشعار.'],
  ['« campaña » significa:', ['حملة', 'إعلان', 'شعار'], 'حملة', 'الحملة.'],
  ['« público objetivo » significa:', ['الجمهور المستهدف', 'الراعي', 'الشعار'], 'الجمهور المستهدف', 'الجمهور المستهدف.']
]),

L(58, 'El comercio electrónico', [
  ['Sitio web', 'موقع'], ['Cesta', 'سلة'], ['Pedido', 'طلب'], ['Entrega', 'توصيل'],
  ['Pago seguro', 'دفع آمن'], ['Devolución', 'إرجاع'], ['Opinión del cliente', 'تقييم العميل'], ['Seguimiento del pedido', 'تتبع الطلب']
], [
  ['أطلب عبر الإنترنت.', 'Pido en línea.'],
  ['التوصيل سريع.', 'La entrega es rápida.'],
  ['الدفع آمن.', 'El pago es seguro.'],
  ['يمكنني إرجاع المنتج.', 'Puedo devolver el producto.']
], [
  ['___ en línea.', ['Pido', 'Entrega', 'Cesta'], 'Pido', 'أطلب.'],
  ['La ___ es rápida.', ['entrega', 'pedido', 'devolución'], 'entrega', 'التوصيل.'],
  ['« cesta » significa:', ['سلة', 'طلب', 'إرجاع'], 'سلة', 'السلة.'],
  ['« opinión del cliente » significa:', ['تقييم العميل', 'طلب', 'دفع'], 'تقييم العميل', 'تقييم العميل.']
]),

L(59, 'Las reuniones y la gestión', [
  ['Reunión', 'اجتماع'], ['Orden del día', 'جدول الأعمال'], ['Acta', 'محضر'], ['Decisión', 'قرار'],
  ['Fecha límite', 'موعد نهائي'], ['Prioridad', 'أولوية'], ['Presupuesto', 'ميزانية'], ['Objetivo', 'هدف']
], [
  ['لدينا اجتماع غداً.', 'Tenemos una reunión mañana.'],
  ['ما هو جدول الأعمال؟', '¿Cuál es el orden del día?'],
  ['أعد المحضر.', 'Redacta el acta.'],
  ['ما هي الأولويات؟', '¿Cuáles son las prioridades?']
], [
  ['Tenemos una ___ mañana.', ['reunión', 'decisión', 'fecha'], 'reunión', 'اجتماع.'],
  ['¿Cuál es el ___ del día?', ['orden', 'presupuesto', 'objetivo'], 'orden', 'جدول الأعمال.'],
  ['« acta » significa:', ['محضر', 'قرار', 'ميزانية'], 'محضر', 'المحضر.'],
  ['« fecha límite » significa:', ['موعد نهائي', 'أولوية', 'هدف'], 'موعد نهائي', 'الموعد النهائي.']
]),

L(60, 'La negociación', [
  ['Negociar', 'يتفاوض'], ['Oferta', 'عرض'], ['Contraoferta', 'عرض مضاد'], ['Compromiso', 'حل وسط'],
  ['Concesión', 'تنازل'], ['Acuerdo', 'اتفاق'], ['Rechazar', 'يرفض'], ['Aceptar', 'يقبل']
], [
  ['نحن نتفاوض على السعر.', 'Negociamos el precio.'],
  ['هذا عرضي النهائي.', 'Esta es mi última oferta.'],
  ['نحتاج إلى حل وسط.', 'Necesitamos un compromiso.'],
  ['أقبل الاتفاق.', 'Acepto el acuerdo.']
], [
  ['___ el precio.', ['Negociamos', 'Rechazamos', 'Aceptamos'], 'Negociamos', 'نتفاوض.'],
  ['Necesitamos un ___', ['compromiso', 'rechazo', 'concesión'], 'compromiso', 'حل وسط.'],
  ['« contraoferta » significa:', ['عرض مضاد', 'اتفاق', 'تنازل'], 'عرض مضاد', 'العرض المضاد.'],
  ['« concesión » significa:', ['تنازل', 'اتفاق', 'رفض'], 'تنازل', 'التنازل.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_ES_B2.push(

L(61, 'La política y el gobierno', [
  ['Gobierno', 'حكومة'], ['Elecciones', 'انتخابات'], ['Voto', 'تصويت'], ['Parlamento', 'برلمان'],
  ['Presidente', 'رئيس'], ['Ministro', 'وزير'], ['Política', 'سياسة'], ['Democracia', 'ديمقراطية'],
  ['Ciudadano', 'مواطن'], ['Campaña', 'حملة']
], [
  ['الحكومة أعلنت سياسة جديدة.', 'El gobierno anunció una nueva política.'],
  ['الانتخابات الشهر القادم.', 'Las elecciones son el mes próximo.'],
  ['الرئيس زار البلاد.', 'El presidente visitó el país.'],
  ['المواطنون يصوتون.', 'Los ciudadanos votan.']
], [
  ['El ___ anunció una nueva política.', ['gobierno', 'elección', 'voto'], 'gobierno', 'الحكومة.'],
  ['Las ___ son el mes próximo.', ['elecciones', 'campañas', 'políticas'], 'elecciones', 'الانتخابات.'],
  ['« parlamento » significa:', ['برلمان', 'حكومة', 'وزير'], 'برلمان', 'البرلمان.'],
  ['« democracia » significa:', ['ديمقراطية', 'حكومة', 'سياسة'], 'ديمقراطية', 'الديمقراطية.']
]),

L(62, 'Las elecciones y la democracia', [
  ['Candidato', 'مرشح'], ['Partido', 'حزب'], ['Papeleta', 'ورقة تصويت'], ['Urna', 'صندوق اقتراع'],
  ['Sufragio', 'اقتراع'], ['Mayoría', 'أغلبية'], ['Oposición', 'معارضة'], ['Abstención', 'امتناع']
], [
  ['المرشح قدم برنامجه.', 'El candidato presentó su programa.'],
  ['وضعت الورقة في الصندوق.', 'Puse la papeleta en la urna.'],
  ['حصل على الأغلبية.', 'Obtuvo la mayoría.'],
  ['المعارضة انتقدت القرار.', 'La oposición criticó la decisión.']
], [
  ['El ___ presentó su programa.', ['candidato', 'partido', 'sufragio'], 'candidato', 'المرشح.'],
  ['Obtuvo la ___', ['mayoría', 'oposición', 'abstención'], 'mayoría', 'الأغلبية.'],
  ['« urna » significa:', ['صندوق اقتراع', 'ورقة', 'حزب'], 'صندوق اقتراع', 'صندوق الاقتراع.'],
  ['« oposición » significa:', ['معارضة', 'أغلبية', 'حزب'], 'معارضة', 'المعارضة.']
]),

L(63, 'Las cuestiones sociales', [
  ['Sociedad', 'مجتمع'], ['Desigualdad', 'عدم مساواة'], ['Pobreza', 'فقر'], ['Discriminación', 'تمييز'],
  ['Diversidad', 'تنوع'], ['Inclusión', 'شمول'], ['Justicia', 'عدالة'], ['Caridad', 'عمل خيري'],
  ['Bienestar', 'رفاهية'], ['Derechos humanos', 'حقوق الإنسان']
], [
  ['المساواة مهمة.', 'La igualdad es importante.'],
  ['الفقر مشكلة.', 'La pobreza es un problema.'],
  ['التمييز غير مقبول.', 'La discriminación es inaceptable.'],
  ['التنوع قوة.', 'La diversidad es una fuerza.']
], [
  ['La ___ es importante.', ['igualdad', 'pobreza', 'discriminación'], 'igualdad', 'المساواة.'],
  ['La ___ es un problema.', ['pobreza', 'diversidad', 'justicia'], 'pobreza', 'الفقر.'],
  ['« desigualdad » significa:', ['عدم مساواة', 'مساواة', 'تنوع'], 'عدم مساواة', 'عدم المساواة.'],
  ['« derechos humanos » significa:', ['حقوق الإنسان', 'عدالة', 'رفاهية'], 'حقوق الإنسان', 'حقوق الإنسان.']
]),

L(64, 'La inmigración y la diversidad', [
  ['Inmigración', 'هجرة'], ['Inmigrante', 'مهاجر'], ['Integración', 'اندماج'], ['Cultura', 'ثقافة'],
  ['Lengua', 'لغة'], ['Identidad', 'هوية'], ['Tolerancia', 'تسامح'], ['Prejuicio', 'تحيز']
], [
  ['الهجرة موضوع مهم.', 'La inmigración es un tema importante.'],
  ['الاندماج ضروري.', 'La integración es necesaria.'],
  ['الثقافة تتغير.', 'La cultura cambia.'],
  ['التسامح مهم.', 'La tolerancia es importante.']
], [
  ['La ___ es un tema importante.', ['inmigración', 'integración', 'identidad'], 'inmigración', 'الهجرة.'],
  ['La ___ es necesaria.', ['integración', 'inmigración', 'tolerancia'], 'integración', 'الاندماج.'],
  ['« prejuicio » significa:', ['تحيز', 'تسامح', 'هوية'], 'تحيز', 'التحيز.'],
  ['« tolerancia » significa:', ['تسامح', 'تحيز', 'اندماج'], 'تسامح', 'التسامح.']
]),

L(65, 'El medio ambiente y el clima', [
  ['Cambio climático', 'تغير المناخ'], ['Calentamiento global', 'الاحتباس الحراري'], ['Efecto invernadero', 'تأثير الدفيئة'],
  ['Huella de carbono', 'بصمة كربونية'], ['Emisión', 'انبعاث'], ['Sostenible', 'مستدام'],
  ['Renovable', 'متجدد'], ['Deforestación', 'إزالة الغابات'], ['Ecosistema', 'نظام بيئي'], ['Biodiversidad', 'تنوع حيوي']
], [
  ['تغير المناخ مشكلة كبيرة.', 'El cambio climático es un gran problema.'],
  ['يجب تقليل الانبعاثات.', 'Debemos reducir las emisiones.'],
  ['الطاقة المتجددة مهمة.', 'La energía renovable es importante.'],
  ['إزالة الغابات خطيرة.', 'La deforestación es peligrosa.']
], [
  ['El ___ climático es un problema.', ['cambio', 'efecto', 'huella'], 'cambio', 'تغير المناخ.'],
  ['Debemos reducir las ___', ['emisiones', 'ecosistemas', 'huellas'], 'emisiones', 'الانبعاثات.'],
  ['« sostenible » significa:', ['مستدام', 'متجدد', 'خطير'], 'مستدام', 'مستدام.'],
  ['« biodiversidad » significa:', ['تنوع حيوي', 'انبعاث', 'غابات'], 'تنوع حيوي', 'التنوع الحيوي.']
]),

L(66, 'La ecología y la sostenibilidad', [
  ['Ecología', 'إيكولوجيا'], ['Contaminación', 'تلوث'], ['Residuos', 'نفايات'], ['Reciclar', 'يعيد التدوير'],
  ['Reutilizar', 'يعيد الاستخدام'], ['Reducir', 'يقلل'], ['Vertedero', 'مكب نفايات'], ['Plástico', 'بلاستيك'],
  ['Tóxico', 'سام'], ['Eliminar', 'يتخلص']
], [
  ['التلوث يزداد.', 'La contaminación aumenta.'],
  ['يجب إعادة التدوير.', 'Debemos reciclar.'],
  ['البلاستيك خطر.', 'El plástico es peligroso.'],
  ['تخلص من النفايات بشكل صحيح.', 'Elimina los residuos correctamente.']
], [
  ['Debemos ___', ['reciclar', 'contaminar', 'eliminar'], 'reciclar', 'إعادة التدوير.'],
  ['___ es peligroso.', ['El plástico', 'Los residuos', 'Reciclar'], 'El plástico', 'البلاستيك.'],
  ['« tóxico » significa:', ['سام', 'آمن', 'نظيف'], 'سام', 'سام.'],
  ['« vertedero » significa:', ['مكب نفايات', 'مصنع', 'حديقة'], 'مكب نفايات', 'مكب النفايات.']
]),

L(67, 'Los medios y la información', [
  ['Titular', 'عنوان رئيسي'], ['Periodista', 'صحفي'], ['Emisión', 'بث'], ['Medios', 'إعلام'],
  ['Cobertura', 'تغطية'], ['Última hora', 'خبر عاجل'], ['Fuente', 'مصدر'], ['Entrevista', 'مقابلة'],
  ['Artículo', 'مقال'], ['Editorial', 'مقال افتتاحي']
], [
  ['العنوان الرئيسي مثير.', 'El titular es impactante.'],
  ['الصحفي يكتب مقالاً.', 'El periodista escribe un artículo.'],
  ['البث مباشر.', 'La emisión es en directo.'],
  ['المصدر موثوق.', 'La fuente es fiable.']
], [
  ['El ___ es impactante.', ['titular', 'fuente', 'cobertura'], 'titular', 'العنوان.'],
  ['La ___ es fiable.', ['fuente', 'titular', 'artículo'], 'fuente', 'المصدر.'],
  ['« última hora » significa:', ['خبر عاجل', 'مقال', 'مقابلة'], 'خبر عاجل', 'خبر عاجل.'],
  ['« editorial » significa:', ['مقال افتتاحي', 'خبر', 'تغطية'], 'مقال افتتاحي', 'مقال افتتاحي.']
]),

L(68, 'Las redes sociales', [
  ['Publicación', 'منشور'], ['Me gusta', 'إعجاب'], ['Comentario', 'تعليق'], ['Compartir', 'مشاركة'],
  ['Seguidor', 'متابع'], ['Feed', 'تغذية'], ['Perfil', 'ملف شخصي'], ['Notificación', 'إشعار'],
  ['Influencer', 'مؤثر'], ['Viral', 'فيروسي']
], [
  ['أنشر صورة كل يوم.', 'Publico una foto cada día.'],
  ['إعجابات كثيرة على الصورة.', 'Muchos me gusta en la foto.'],
  ['أضفت تعليقاً.', 'Añadí un comentario.'],
  ['لدي إشعارات جديدة.', 'Tengo notificaciones nuevas.']
], [
  ['___ una foto ayer.', ['Publiqué', 'Publico', 'Publicaré'], 'Publiqué', 'الماضي = publiqué.'],
  ['Tiene 10,000 ___', ['seguidores', 'comentarios', 'publicaciones'], 'seguidores', 'متابعين.'],
  ['« perfil » significa:', ['ملف شخصي', 'منشور', 'إعجاب'], 'ملف شخصي', 'الملف الشخصي.'],
  ['« notificación » significa:', ['إشعار', 'تعليق', 'مشاركة'], 'إشعار', 'الإشعار.']
]),

L(69, 'La prensa y la libertad de expresión', [
  ['Prensa', 'صحافة'], ['Libertad de expresión', 'حرية التعبير'], ['Censura', 'رقابة'], ['Periódico', 'صحيفة'],
  ['Suscripción', 'اشتراك'], ['Reportaje', 'تقرير'], ['Investigación', 'تحقيق'], ['Opinión', 'رأي']
], [
  ['حرية التعبير مهمة.', 'La libertad de expresión es importante.'],
  ['الرقابة ممنوعة.', 'La censura está prohibida.'],
  ['قرأت الصحيفة اليوم.', 'Leí el periódico hoy.'],
  ['أنا مشترك في الصحيفة.', 'Estoy suscrito al periódico.']
], [
  ['La libertad de ___ es importante.', ['expresión', 'prensa', 'opinión'], 'expresión', 'حرية التعبير.'],
  ['La ___ está prohibida.', ['censura', 'prensa', 'investigación'], 'censura', 'الرقابة.'],
  ['« investigación » significa:', ['تحقيق', 'تقرير', 'رأي'], 'تحقيق', 'التحقيق.'],
  ['« suscripción » significa:', ['اشتراك', 'صحيفة', 'رأي'], 'اشتراك', 'الاشتراك.']
]),

L(70, 'La tecnología y la IA', [
  ['Inteligencia artificial', 'ذكاء اصطناعي'], ['Aprendizaje automático', 'تعلم آلي'], ['Algoritmo', 'خوارزمية'],
  ['Robot', 'روبوت'], ['Automatización', 'أتمتة'], ['Datos', 'بيانات'], ['Programación', 'برمجة'],
  ['Chatbot', 'روبوت محادثة'], ['Autónomo', 'ذاتي'], ['Virtual', 'افتراضي']
], [
  ['الذكاء الاصطناعي يتطور بسرعة.', 'La IA se desarrolla rápidamente.'],
  ['الخوارزمية تحلل البيانات.', 'El algoritmo analiza los datos.'],
  ['الروبوتات تعمل في المصانع.', 'Los robots trabajan en las fábricas.'],
  ['الأتمتة توفر الوقت.', 'La automatización ahorra tiempo.']
], [
  ['IA means:', ['inteligencia artificial', 'internet automático', 'entrada avanzada'], 'inteligencia artificial', 'الذكاء الاصطناعي.'],
  ['___ analiza los datos.', ['El algoritmo', 'El robot', 'El chatbot'], 'El algoritmo', 'الخوارزمية.'],
  ['« automatización » significa:', ['أتمتة', 'برمجة', 'بيانات'], 'أتمتة', 'الأتمتة.'],
  ['« autónomo » significa:', ['ذاتي', 'افتراضي', 'آلي'], 'ذاتي', 'ذاتي.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_ES_B2.push(

L(71, 'La ciencia y la investigación', [
  ['Investigación', 'بحث'], ['Experimento', 'تجربة'], ['Hipótesis', 'فرضية'], ['Prueba', 'دليل'],
  ['Teoría', 'نظرية'], ['Descubrimiento', 'اكتشاف'], ['Datos', 'بيانات'], ['Laboratorio', 'مختبر'],
  ['Análisis', 'تحليل'], ['Resultados', 'نتائج']
], [
  ['نجري بحثاً.', 'Hacemos investigación.'],
  ['التجربة نجحت.', 'El experimento ha tenido éxito.'],
  ['النظرية مثبتة.', 'La teoría está probada.'],
  ['الاكتشاف مذهل.', 'El descubrimiento es asombroso.']
], [
  ['Hacemos ___', ['investigación', 'teoría', 'descubrimiento'], 'investigación', 'بحث.'],
  ['El ___ ha tenido éxito.', ['experimento', 'hipótesis', 'datos'], 'experimento', 'تجربة.'],
  ['« hipótesis » significa:', ['فرضية', 'نظرية', 'دليل'], 'فرضية', 'الفرضية.'],
  ['« prueba » significa:', ['دليل', 'بيانات', 'تحليل'], 'دليل', 'الدليل.']
]),

L(72, 'Los descubrimientos e inventos', [
  ['Invento', 'اختراع'], ['Inventor', 'مخترع'], ['Descubrimiento', 'اكتشاف'], ['Patente', 'براءة اختراع'],
  ['Innovación', 'ابتكار'], ['Avance', 'تقدم'], ['Hito', 'اختراق'], ['Prototipo', 'نموذج أولي']
], [
  ['الاختراع مذهل.', 'El invento es asombroso.'],
  ['المخترع مشهور.', 'El inventor es famoso.'],
  ['هذا ابتكار مهم.', 'Es una innovación importante.'],
  ['سجلنا براءة اختراع.', 'Registramos una patente.']
], [
  ['El ___ es asombroso.', ['invento', 'patente', 'prototipo'], 'invento', 'الاختراع.'],
  ['El ___ es famoso.', ['inventor', 'invento', 'avance'], 'inventor', 'المخترع.'],
  ['« patente » significa:', ['براءة اختراع', 'اكتشاف', 'ابتكار'], 'براءة اختراع', 'براءة الاختراع.'],
  ['« hito » significa:', ['اختراق', 'ابتكار', 'تقدم'], 'اختراق', 'الاختراق.']
]),

L(73, 'El espacio y la exploración', [
  ['Espacio', 'فضاء'], ['Universo', 'كون'], ['Planeta', 'كوكب'], ['Galaxia', 'مجرة'],
  ['Astronauta', 'رائد فضاء'], ['Satélite', 'قمر صناعي'], ['Nave espacial', 'مركبة فضائية'], ['Órbita', 'مدار'],
  ['Misión', 'مهمة'], ['Lanzamiento', 'إطلاق']
], [
  ['الفضاء واسع.', 'El espacio es vasto.'],
  ['رواد الفضاء يعملون.', 'Los astronautas trabajan.'],
  ['القمر تابع للأرض.', 'La Luna es el satélite de la Tierra.'],
  ['الإطلاق نجح.', 'El lanzamiento ha tenido éxito.']
], [
  ['El ___ es vasto.', ['espacio', 'galaxia', 'órbita'], 'espacio', 'الفضاء.'],
  ['El ___ ha tenido éxito.', ['lanzamiento', 'órbita', 'nave'], 'lanzamiento', 'الإطلاق.'],
  ['« astronauta » significa:', ['رائد فضاء', 'مجرة', 'كوكب'], 'رائد فضاء', 'رائد الفضاء.'],
  ['« galaxia » significa:', ['مجرة', 'كون', 'كوكب'], 'مجرة', 'المجرة.']
]),

L(74, 'La medicina y la salud pública', [
  ['Medicina', 'طب'], ['Salud pública', 'صحة عامة'], ['Vacuna', 'لقاح'], ['Epidemia', 'وباء'],
  ['Hospital', 'مستشفى'], ['Urgencia', 'طوارئ'], ['Diagnóstico', 'تشخيص'], ['Tratamiento', 'علاج']
], [
  ['الطب يتقدم.', 'La medicina avanza.'],
  ['اللقاح مهم.', 'La vacuna es importante.'],
  ['الوباء انتشر.', 'La epidemia se ha propagado.'],
  ['الطوارئ مفتوحة.', 'Las urgencias están abiertas.']
], [
  ['La ___ avanza.', ['medicina', 'epidemia', 'urgencia'], 'medicina', 'الطب.'],
  ['La ___ es importante.', ['vacuna', 'diagnóstico', 'tratamiento'], 'vacuna', 'اللقاح.'],
  ['« epidemia » significa:', ['وباء', 'لقاح', 'تشخيص'], 'وباء', 'الوباء.'],
  ['« tratamiento » significa:', ['علاج', 'تشخيص', 'لقاح'], 'علاج', 'العلاج.']
]),

L(75, 'La psicología y el bienestar', [
  ['Psicología', 'علم النفس'], ['Estrés', 'توتر'], ['Ansiedad', 'قلق'], ['Depresión', 'اكتئاب'],
  ['Terapia', 'علاج'], ['Meditación', 'تأمل'], ['Bienestar', 'رفاهية'], ['Equilibrio', 'توازن']
], [
  ['أعاني من التوتر.', 'Sufro de estrés.'],
  ['أحتاج للاسترخاء.', 'Necesito relajarme.'],
  ['التأمل يساعد.', 'La meditación ayuda.'],
  ['الصحة النفسية مهمة.', 'La salud mental es importante.']
], [
  ['Sufro de ___', ['estrés', 'meditación', 'terapia'], 'estrés', 'التوتر.'],
  ['La ___ ayuda.', ['meditación', 'ansiedad', 'depresión'], 'meditación', 'التأمل.'],
  ['« ansiedad » significa:', ['قلق', 'توتر', 'اكتئاب'], 'قلق', 'القلق.'],
  ['« equilibrio » significa:', ['توازن', 'رفاهية', 'علاج'], 'توازن', 'التوازن.']
]),

L(76, 'La literatura', [
  ['Novela', 'رواية'], ['Poesía', 'شعر'], ['Autor', 'مؤلف'], ['Trama', 'حبكة'],
  ['Personaje', 'شخصية'], ['Ficción', 'خيال'], ['No ficción', 'غير خيالي'], ['Biografía', 'سيرة'],
  ['Autobiografía', 'سيرة ذاتية'], ['Superventas', 'الأكثر مبيعاً']
], [
  ['أقرأ رواية.', 'Estoy leyendo una novela.'],
  ['المؤلف مشهور.', 'El autor es famoso.'],
  ['أحب الشعر.', 'Me encanta la poesía.'],
  ['هذه السيرة الذاتية مؤثرة.', 'Esta autobiografía es conmovedora.']
], [
  ['Estoy leyendo una ___', ['novela', 'autor', 'poesía'], 'novela', 'الرواية.'],
  ['El ___ es famoso.', ['autor', 'novela', 'trama'], 'autor', 'المؤلف.'],
  ['« ficción » significa:', ['خيال', 'واقع', 'شعر'], 'خيال', 'الخيال.'],
  ['« biografía » significa:', ['سيرة', 'رواية', 'شعر'], 'سيرة', 'السيرة.']
]),

L(77, 'El cine y el teatro', [
  ['Película', 'فيلم'], ['Cine', 'سينما'], ['Actor', 'ممثل'], ['Director', 'مخرج'],
  ['Trama', 'حبكة'], ['Personaje', 'شخصية'], ['Secuela', 'جزء ثانٍ'], ['Tráiler', 'إعلان']
], [
  ['شاهدت فيلماً رائعاً أمس.', 'Vi una gran película ayer.'],
  ['المخرج مشهور.', 'El director es famoso.'],
  ['الحبكة مثيرة.', 'La trama es emocionante.'],
  ['شخصيتي المفضلة هي البطل.', 'Mi personaje favorito es el héroe.']
], [
  ['El ___ es famoso.', ['director', 'actor', 'personaje'], 'director', 'المخرج.'],
  ['La ___ es emocionante.', ['trama', 'tráiler', 'secuela'], 'trama', 'الحبكة.'],
  ['« tráiler » significa:', ['إعلان', 'فيلم', 'مخرج'], 'إعلان', 'الإعلان.'],
  ['« secuela » significa:', ['جزء ثانٍ', 'إعلان', 'فيلم أول'], 'جزء ثانٍ', 'الجزء الثاني.']
]),

L(78, 'Las artes y la cultura', [
  ['Arte', 'فن'], ['Pintura', 'رسم'], ['Escultura', 'نحت'], ['Exposición', 'معرض'],
  ['Galería', 'صالة عرض'], ['Obra maestra', 'تحفة فنية'], ['Museo', 'متحف'], ['Artista', 'فنان']
], [
  ['المعرض مثير.', 'La exposición es interesante.'],
  ['النحت تحفة فنية.', 'La escultura es una obra maestra.'],
  ['المتحف كبير.', 'El museo es grande.'],
  ['الفنان مشهور.', 'El artista es famoso.']
], [
  ['La ___ es interesante.', ['exposición', 'galería', 'museo'], 'exposición', 'المعرض.'],
  ['La ___ es una obra maestra.', ['escultura', 'pintura', 'galería'], 'escultura', 'النحت.'],
  ['« obra maestra » significa:', ['تحفة فنية', 'معرض', 'متحف'], 'تحفة فنية', 'تحفة فنية.'],
  ['« galería » significa:', ['صالة عرض', 'متحف', 'رسم'], 'صالة عرض', 'صالة العرض.']
]),

L(79, 'La música', [
  ['Canción', 'أغنية'], ['Cantante', 'مغنٍ'], ['Banda', 'فرقة'], ['Concierto', 'حفل'],
  ['Letra', 'كلمات الأغنية'], ['Instrumento', 'آلة موسيقية'], ['Álbum', 'ألبوم'], ['Melodía', 'لحن']
], [
  ['هذه أغنيتي المفضلة.', 'Esta es mi canción favorita.'],
  ['المغني مشهور.', 'El cantante es famoso.'],
  ['لدينا حفل الليلة.', 'Tenemos un concierto esta noche.'],
  ['أعزف على الجيتار.', 'Toco la guitarra.']
], [
  ['Me encanta esta ___', ['canción', 'banda', 'álbum'], 'canción', 'الأغنية.'],
  ['Un grupo de músicos:', ['banda', 'álbum', 'cantante'], 'banda', 'الفرقة.'],
  ['« letra » significa:', ['كلمات الأغنية', 'لحن', 'آلة'], 'كلمات الأغنية', 'كلمات الأغنية.'],
  ['« instrumento » significa:', ['آلة موسيقية', 'أغنية', 'ألبوم'], 'آلة موسيقية', 'الآلة.']
]),

L(80, 'El patrimonio y las tradiciones', [
  ['Patrimonio', 'تراث'], ['Tradición', 'تقليد'], ['Costumbre', 'عرف'], ['Cultura', 'ثقافة'],
  ['Folclore', 'فلكلور'], ['Generación', 'جيل'], ['Fiesta', 'عيد'], ['Ritual', 'طقس']
], [
  ['الثقافة العربية غنية.', 'La cultura árabe es rica.'],
  ['هذا تقليد قديم.', 'Esta es una vieja tradición.'],
  ['التراث مهم.', 'El patrimonio es importante.'],
  ['نحتفل بالمهرجان.', 'Celebramos la fiesta.']
], [
  ['La ___ es rica.', ['cultura', 'costumbre', 'ritual'], 'cultura', 'الثقافة.'],
  ['Es una vieja ___', ['tradición', 'patrimonio', 'fiesta'], 'tradición', 'التقليد.'],
  ['« patrimonio » significa:', ['تراث', 'ثقافة', 'تقليد'], 'تراث', 'التراث.'],
  ['« ritual » significa:', ['طقس', 'مهرجان', 'عرف'], 'طقس', 'الطقس.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_ES_B2.push(

L(81, 'Los estudios superiores', [
  ['Universidad', 'جامعة'], ['Facultad', 'كلية'], ['Grado', 'إجازة'], ['Máster', 'ماجستير'],
  ['Doctorado', 'دكتوراه'], ['Beca', 'منحة'], ['Matrícula', 'رسوم دراسية'], ['Campus', 'حرم جامعي']
], [
  ['أدرس في الجامعة.', 'Estudio en la universidad.'],
  ['حصلت على منحة.', 'Obtuve una beca.'],
  ['الرسوم مرتفعة.', 'La matrícula es elevada.'],
  ['الجامعة كبيرة.', 'La universidad es grande.']
], [
  ['Estudio en la ___', ['universidad', 'beca', 'facultad'], 'universidad', 'الجامعة.'],
  ['Obtuve una ___', ['beca', 'grado', 'facultad'], 'beca', 'المنحة.'],
  ['« grado » significa:', ['إجازة', 'ماجستير', 'دكتوراه'], 'إجازة', 'الإجازة.'],
  ['« matrícula » significa:', ['رسوم دراسية', 'منحة', 'كلية'], 'رسوم دراسية', 'الرسوم.']
]),

L(82, 'La formación continua', [
  ['Formación', 'تدريب'], ['Prácticas', 'تدريب'], ['Taller', 'ورشة'], ['Seminario', 'ندوة'],
  ['Diploma', 'شهادة'], ['Certificación', 'اعتماد'], ['Competencia', 'كفاءة'], ['Aprendizaje', 'تعلّم']
], [
  ['أتابع تدريباً.', 'Estoy haciendo una formación.'],
  ['أحتاج إلى ورشة.', 'Necesito un taller.'],
  ['حصلت على شهادة.', 'Obtuve un diploma.'],
  ['التعلم المستمر مهم.', 'El aprendizaje continuo es importante.']
], [
  ['Estoy haciendo una ___', ['formación', 'certificación', 'competencia'], 'formación', 'تدريب.'],
  ['Necesito un ___', ['taller', 'diploma', 'aprendizaje'], 'taller', 'ورشة.'],
  ['« certificación » significa:', ['اعتماد', 'ورشة', 'تدريب'], 'اعتماد', 'الاعتماد.'],
  ['« competencia » significa:', ['كفاءة', 'شهادة', 'تدريب'], 'كفاءة', 'الكفاءة.']
]),

L(83, 'El viaje y el turismo', [
  ['Destino', 'وجهة'], ['Itinerario', 'مسار'], ['Alojamiento', 'إقامة'], ['Recuerdo', 'تذكار'],
  ['Atracción turística', 'معلم سياحي'], ['Viaje organizado', 'رحلة منظمة'], ['Cocina local', 'مأكولات محلية'], ['Seguro de viaje', 'تأمين سفر']
], [
  ['ما هي وجهتك؟', '¿Cuál es tu destino?'],
  ['أحتاج مساراً.', 'Necesito un itinerario.'],
  ['الإقامة جيدة.', 'El alojamiento es bueno.'],
  ['أحب المأكولات المحلية.', 'Me encanta la cocina local.']
], [
  ['¿Cuál es tu ___ ?', ['destino', 'recuerdo', 'itinerario'], 'destino', 'الوجهة.'],
  ['Necesito un ___', ['itinerario', 'alojamiento', 'recuerdo'], 'itinerario', 'المسار.'],
  ['« alojamiento » significa:', ['إقامة', 'وجهة', 'تذكار'], 'إقامة', 'الإقامة.'],
  ['« recuerdo » significa:', ['تذكار', 'رحلة', 'وجهة'], 'تذكار', 'التذكار.']
]),

L(84, 'Los transportes', [
  ['Atasco', 'زحام مروري'], ['Hora punta', 'ساعة الذروة'], ['Transporte público', 'نقل عام'],
  ['Tarifa', 'أجرة'], ['Peatón', 'مشاة'], ['Ciclista', 'راكب دراجة'], ['Carril', 'مسار'],
  ['Autopista', 'طريق سريع'], ['Semáforo', 'إشارة مرور'], ['Paso de cebra', 'معبر مشاة']
], [
  ['الزحام المروري فظيع.', 'El atasco es terrible.'],
  ['أستخدم النقل العام.', 'Uso el transporte público.'],
  ['ساعة الذروة مزدحمة.', 'La hora punta está llena.'],
  ['هناك إشارة مرور.', 'Hay un semáforo.']
], [
  ['El ___ es terrible.', ['atasco', 'tarifa', 'carril'], 'atasco', 'الزحام المروري.'],
  ['Uso el transporte ___', ['público', 'peatón', 'tarifa'], 'público', 'النقل العام.'],
  ['« tarifa » significa:', ['أجرة', 'مسار', 'زحام'], 'أجرة', 'الأجرة.'],
  ['« peatón » significa:', ['مشاة', 'سائق', 'راكب دراجة'], 'مشاة', 'المشاة.']
]),

L(85, 'La ciudad y el campo', [
  ['Urbano', 'حضري'], ['Rural', 'ريفي'], ['Campo', 'ريف'], ['Afueras', 'ضاحية'],
  ['Centro de la ciudad', 'وسط المدينة'], ['Desplazamiento', 'تنقل'], ['Contaminación', 'تلوث'], ['Tranquilo', 'هادئ'],
  ['Lleno', 'مزدحم'], ['Instalaciones', 'مرافق']
], [
  ['الحياة في المدينة مزدحمة.', 'La vida urbana está llena.'],
  ['الريف هادئ.', 'El campo es tranquilo.'],
  ['أتنقل يومياً.', 'Hago el desplazamiento a diario.'],
  ['المدينة بها مرافق أكثر.', 'La ciudad tiene más instalaciones.']
], [
  ['La vida ___ está llena.', ['urbana', 'rural', 'campo'], 'urbana', 'الحضرية.'],
  ['El ___ es tranquilo.', ['campo', 'centro', 'afueras'], 'campo', 'الريف.'],
  ['« rural » significa:', ['ريفي', 'حضري', 'ضاحية'], 'ريفي', 'ريفي.'],
  ['« desplazamiento » significa:', ['تنقل', 'سكن', 'عمل'], 'تنقل', 'التنقل.']
]),

L(86, 'La vivienda y el inmobiliario', [
  ['Alquiler', 'إيجار'], ['Hipoteca', 'رهن عقاري'], ['Casero', 'مالك'], ['Inquilino', 'مستأجر'],
  ['Contrato de alquiler', 'عقد إيجار'], ['Servicios', 'خدمات'], ['Amueblado', 'مفروش'], ['Depósito', 'وديعة'],
  ['Barrio', 'حي'], ['Mudarse', 'ينتقل للسكن']
], [
  ['أدفع الإيجار شهرياً.', 'Pago el alquiler mensualmente.'],
  ['المالك لطيف.', 'El casero es amable.'],
  ['الشقة مفروشة.', 'El piso está amueblado.'],
  ['أحتاج وديعة.', 'Necesito un depósito.']
], [
  ['Pago el ___', ['alquiler', 'depósito', 'contrato'], 'alquiler', 'الإيجار.'],
  ['El ___ es amable.', ['casero', 'inquilino', 'depósito'], 'casero', 'المالك.'],
  ['« hipoteca » significa:', ['رهن عقاري', 'إيجار', 'وديعة'], 'رهن عقاري', 'الرهن العقاري.'],
  ['« amueblado » significa:', ['مفروش', 'فارغ', 'جديد'], 'مفروش', 'مفروش.']
]),

L(87, 'Las compras y el consumo', [
  ['Consumidor', 'مستهلك'], ['Marca', 'ماركة'], ['Descuento', 'خصم'], ['Ganga', 'صفقة'],
  ['Reembolso', 'استرداد'], ['Garantía', 'ضمان'], ['Compra', 'شراء'], ['Recibo', 'إيصال'],
  ['Tarjeta de fidelidad', 'بطاقة ولاء'], ['Comprar compulsivamente', 'يشتري باندفاع']
], [
  ['المستهلك يشتري كثيراً.', 'El consumidor compra mucho.'],
  ['هذه ماركة مشهورة.', 'Esta es una marca famosa.'],
  ['كانت صفقة رابحة.', 'Fue una ganga.'],
  ['أريد استرداد أموالي.', 'Quiero un reembolso.']
], [
  ['Es una ___ famosa.', ['marca', 'ganga', 'compra'], 'marca', 'الماركة.'],
  ['Fue una ___', ['ganga', 'marca', 'recibo'], 'ganga', 'الصفقة.'],
  ['« consumidor » significa:', ['مستهلك', 'بائع', 'ماركة'], 'مستهلك', 'المستهلك.'],
  ['« compra » significa:', ['شراء', 'بيع', 'استرداد'], 'شراء', 'الشراء.']
]),

L(88, 'La cocina y la gastronomía', [
  ['Receta', 'وصفة'], ['Ingrediente', 'مكوّن'], ['Cocina', 'مطبخ / طعام'], ['Asar', 'يشوي'],
  ['Hornear', 'يحمّر'], ['Hervir', 'يغلي'], ['Freír', 'يقلي'], ['Cocer al horno', 'يخبز'],
  ['Condimento', 'توابل'], ['Delicioso', 'لذيذ']
], [
  ['الوصفة سهلة.', 'La receta es fácil.'],
  ['ما هي المكونات؟', '¿Cuáles son los ingredientes?'],
  ['الطعام لذيذ.', 'La comida es deliciosa.'],
  ['أحب المأكولات الإيطالية.', 'Me encanta la cocina italiana.']
], [
  ['La ___ es fácil.', ['receta', 'cocina', 'condimento'], 'receta', 'الوصفة.'],
  ['La comida es ___.', ['deliciosa', 'cocina', 'ingrediente'], 'deliciosa', 'لذيذ.'],
  ['« cocina » significa:', ['مطبخ / طعام', 'وصفة', 'مكون'], 'مطبخ / طعام', 'المطبخ.'],
  ['« condimento » significa:', ['توابل', 'مكون', 'وصفة'], 'توابل', 'التوابل.']
]),

L(89, 'El ocio y los pasatiempos', [
  ['Afición', 'هواية'], ['Pasatiempo', 'تسلية'], ['Coleccionar', 'يجمع'], ['Fotografía', 'تصوير'],
  ['Jardinería', 'بستنة'], ['Punto', 'حياكة'], ['Ajedrez', 'شطرنج'], ['Pesca', 'صيد'],
  ['Senderismo', 'مشي طويل'], ['Pintura', 'رسم']
], [
  ['هوايتي التصوير.', 'Mi afición es la fotografía.'],
  ['أحب جمع الطوابع.', 'Me encanta coleccionar sellos.'],
  ['البستنة مريحة.', 'La jardinería es relajante.'],
  ['ألعب الشطرنج.', 'Juego al ajedrez.']
], [
  ['Mi ___ es la fotografía.', ['afición', 'pasatiempo', 'coleccionar'], 'afición', 'الهواية.'],
  ['Me encanta ___ sellos.', ['coleccionar', 'colecciono', 'colección'], 'coleccionar', 'جمع.'],
  ['« pasatiempo » significa:', ['تسلية', 'هواية', 'عمل'], 'تسلية', 'التسلية.'],
  ['« punto » significa:', ['حياكة', 'رسم', 'صيد'], 'حياكة', 'الحياكة.']
]),

L(90, 'El deporte', [
  ['Atleta', 'رياضي'], ['Campeonato', 'بطولة'], ['Torneo', 'دورة'], ['Árbitro', 'حكم'],
  ['Espectador', 'متفرج'], ['Puntuación', 'نتيجة'], ['Entrenador', 'مدرب'], ['Compañero de equipo', 'زميل فريق'],
  ['Adversario', 'خصم'], ['Medalla', 'ميدالية']
], [
  ['الفريق فاز بالمباراة.', 'El equipo ganó el partido.'],
  ['البطولة تبدأ غداً.', 'El campeonato empieza mañana.'],
  ['الحكم أعطى بطاقة حمراء.', 'El árbitro dio una tarjeta roja.'],
  ['فاز بالميدالية الذهبية.', 'Ganó la medalla de oro.']
], [
  ['El ___ empieza mañana.', ['campeonato', 'medalla', 'árbitro'], 'campeonato', 'البطولة.'],
  ['El ___ dio una tarjeta roja.', ['árbitro', 'entrenador', 'espectador'], 'árbitro', 'الحكم.'],
  ['« espectador » significa:', ['متفرج', 'لاعب', 'مدرب'], 'متفرج', 'المتفرج.'],
  ['« adversario » significa:', ['خصم', 'زميل', 'حكم'], 'خصم', 'الخصم.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_ES_B2.push(

L(91, 'La comunicación', [
  ['Comunicación', 'تواصل'], ['Mensaje', 'رسالة'], ['Destinatario', 'مستلم'], ['Remitente', 'مرسل'],
  ['Retorno', 'رد'], ['Intercambio', 'تبادل'], ['Claro', 'واضح'], ['Preciso', 'دقيق']
], [
  ['سأرسل لك رسالة.', 'Te voy a enviar un mensaje.'],
  ['التواصل مهم.', 'La comunicación es importante.'],
  ['الرد واضح.', 'La respuesta es clara.'],
  ['التبادل مفيد.', 'El intercambio es útil.']
], [
  ['Te voy a enviar un ___', ['mensaje', 'destinatario', 'intercambio'], 'mensaje', 'رسالة.'],
  ['La ___ es importante.', ['comunicación', 'destinatario', 'remitente'], 'comunicación', 'التواصل.'],
  ['« remitente » significa:', ['مرسل', 'مستلم', 'رسالة'], 'مرسل', 'المرسل.'],
  ['« destinatario » significa:', ['مستلم', 'مرسل', 'رد'], 'مستلم', 'المستلم.']
]),

L(92, 'Las lenguas y la traducción', [
  ['Lengua', 'لغة'], ['Traducción', 'ترجمة'], ['Traductor', 'مترجم'], ['Intérprete', 'مترجم شفهي'],
  ['Dialecto', 'لهجة'], ['Acento', 'لكنة'], ['Bilingüe', 'ثنائي اللغة'], ['Fluido', 'طليق']
], [
  ['أنا طليق في الإنجليزية.', 'Hablo inglés con fluidez.'],
  ['الترجمة صعبة.', 'La traducción es difícil.'],
  ['أحتاج مترجماً.', 'Necesito un intérprete.'],
  ['هو ثنائي اللغة.', 'Él es bilingüe.']
], [
  ['Hablo inglés con ___', ['fluidez', 'bilingüe', 'traductor'], 'fluidez', 'بطلاقة.'],
  ['Él es ___', ['bilingüe', 'fluido', 'traductor'], 'bilingüe', 'ثنائي اللغة.'],
  ['« acento » significa:', ['لكنة', 'لهجة', 'لغة'], 'لكنة', 'اللكنة.'],
  ['« lengua materna » significa:', ['لغة أم', 'لغة أجنبية', 'لهجة'], 'لغة أم', 'اللغة الأم.']
]),

L(93, 'Las relaciones humanas', [
  ['Relación', 'علاقة'], ['Amistad', 'صداقة'], ['Confianza', 'ثقة'], ['Respeto', 'احترام'],
  ['Amor', 'حب'], ['Pareja', 'شريك'], ['Pareja', 'زوجان'], ['Conflicto', 'صراع']
], [
  ['علاقتنا قوية.', 'Nuestra relación es fuerte.'],
  ['الصداقة كنز.', 'La amistad es un tesoro.'],
  ['الثقة أساس أي علاقة.', 'La confianza es la base de toda relación.'],
  ['هم زوجان سعيدان.', 'Son una pareja feliz.']
], [
  ['Nuestra ___ es fuerte.', ['relación', 'amistad', 'confianza'], 'relación', 'العلاقة.'],
  ['La ___ es la base de toda relación.', ['confianza', 'amistad', 'amor'], 'confianza', 'الثقة.'],
  ['« conflicto » significa:', ['صراع', 'حب', 'صداقة'], 'صراع', 'الصراع.'],
  ['« pareja » significa:', ['زوجان', 'فرد', 'عائلة'], 'زوجان', 'الزوجان.']
]),

L(94, 'La familia y las generaciones', [
  ['Familia', 'عائلة'], ['Pariente', 'قريب'], ['Generación', 'جيل'], ['Abuelos', 'الأجداد'],
  ['Nietos', 'الأحفاد'], ['Suegros', 'أهل الزوج'], ['Hermanos', 'الأشقاء'], ['Gemelo', 'توأم']
], [
  ['عائلتي كبيرة.', 'Mi familia es grande.'],
  ['أشقائي ثلاثة.', 'Tengo tres hermanos.'],
  ['جدي هو الجيل الأكبر.', 'Mi abuelo es la generación mayor.'],
  ['هم توأم.', 'Son gemelos.']
], [
  ['Mi ___ es grande.', ['familia', 'generación', 'gemelo'], 'familia', 'العائلة.'],
  ['Tengo tres ___', ['hermanos', 'abuelos', 'gemelos'], 'hermanos', 'الأشقاء.'],
  ['« generación » significa:', ['جيل', 'عائلة', 'أجداد'], 'جيل', 'الجيل.'],
  ['« gemelo » significa:', ['توأم', 'ابن عم', 'جار'], 'توأم', 'التوأم.']
]),

L(95, 'Las emociones', [
  ['Emocionado', 'متحمس'], ['Orgulloso', 'فخور'], ['Celoso', 'غيور'], ['Decepcionado', 'محبط'],
  ['Agradecido', 'ممتن'], ['Confundido', 'مرتبك'], ['Preocupado', 'قلق'], ['Aliviado', 'مرتاح']
], [
  ['أنا متحمس للرحلة.', 'Estoy emocionado por el viaje.'],
  ['أنا فخور بك.', 'Estoy orgulloso de ti.'],
  ['أنا ممتن لمساعدتك.', 'Estoy agradecido por tu ayuda.'],
  ['أشعر بالقلق.', 'Me siento preocupado.']
], [
  ['Estoy ___ de ti.', ['orgulloso', 'celoso', 'aliviado'], 'orgulloso', 'فخور.'],
  ['Estoy ___ por tu ayuda.', ['agradecido', 'celoso', 'preocupado'], 'agradecido', 'ممتن.'],
  ['« celoso » significa:', ['غيور', 'فخور', 'قلق'], 'غيور', 'غيور.'],
  ['« aliviado » significa:', ['مرتاح', 'قلق', 'محبط'], 'مرتاح', 'مرتاح.']
]),

L(96, 'La personalidad y el carácter', [
  ['Sociable', 'اجتماعي'], ['Introvertido', 'انطوائي'], ['Ambicioso', 'طموح'], ['Confiable', 'موثوق'],
  ['Honesto', 'صادق'], ['Generoso', 'كريم'], ['Paciente', 'صبور'], ['Terco', 'عنيد'],
  ['Optimista', 'متفائل'], ['Pesimista', 'متشائم']
], [
  ['هو شخص اجتماعي.', 'Él es sociable.'],
  ['هي طموحة.', 'Ella es ambiciosa.'],
  ['صديقي موثوق.', 'Mi amigo es confiable.'],
  ['هو متفائل.', 'Él es optimista.']
], [
  ['Él es ___.', ['sociable', 'introvertido', 'terco'], 'sociable', 'اجتماعي.'],
  ['Ella es ___.', ['ambiciosa', 'pesimista', 'introvertida'], 'ambiciosa', 'طموحة.'],
  ['« terco » significa:', ['عنيد', 'صبور', 'كريم'], 'عنيد', 'عنيد.'],
  ['« pesimista » significa:', ['متشائم', 'متفائل', 'طموح'], 'متشائم', 'متشائم.']
]),

L(97, 'La toma de palabra y la argumentación', [
  ['Argumento', 'حجة'], ['Ejemplo', 'مثال'], ['Prueba', 'دليل'], ['Conclusión', 'خلاصة'],
  ['Opinión', 'رأي'], ['Debate', 'نقاش'], ['Refutar', 'يدحض'], ['Convencer', 'يقنع']
], [
  ['حجتي قوية.', 'Mi argumento es fuerte.'],
  ['أعطني مثالاً.', 'Dame un ejemplo.'],
  ['الخلاصة واضحة.', 'La conclusión es clara.'],
  ['أريد أن أقنعك.', 'Quiero convencerte.']
], [
  ['Mi ___ es fuerte.', ['argumento', 'ejemplo', 'debate'], 'argumento', 'حجة.'],
  ['Dame un ___', ['ejemplo', 'argumento', 'prueba'], 'ejemplo', 'مثال.'],
  ['« refutar » significa:', ['يدحض', 'يقنع', 'يناقش'], 'يدحض', 'يدحض.'],
  ['« convencer » significa:', ['يقنع', 'يدحض', 'يناقش'], 'يقنع', 'يقنع.']
]),

L(98, 'La gestión del tiempo', [
  ['Fecha límite', 'موعد نهائي'], ['Prioridad', 'أولوية'], ['Multitarea', 'تعدد المهام'], ['Procrastinar', 'يؤجل'],
  ['Horario', 'جدول'], ['Agenda', 'أجندة'], ['Eficiente', 'فعال'], ['Consume tiempo', 'مستهلك للوقت'],
  ['Organizar', 'ينظم'], ['Concentrarse', 'يركز']
], [
  ['يجب ترتيب أولوياتك.', 'Debes priorizar.'],
  ['لا تؤجل.', 'No procrastines.'],
  ['جدولي مزدحم.', 'Mi horario está lleno.'],
  ['أحتاج للتركيز.', 'Necesito concentrarme.']
], [
  ['Debes ___', ['priorizar', 'procrastinar', 'multitarea'], 'priorizar', 'ترتب أولوياتك.'],
  ['Mi ___ está lleno.', ['horario', 'prioridad', 'concentración'], 'horario', 'جدولي.'],
  ['« procrastinar » significa:', ['يؤجل', 'ينظم', 'يركز'], 'يؤجل', 'التأجيل.'],
  ['« consume tiempo » significa:', ['مستهلك للوقت', 'سريع', 'فعال'], 'مستهلك للوقت', 'مستهلك للوقت.']
]),

L(99, 'El éxito y el fracaso', [
  ['Tener éxito', 'ينجح'], ['Alcanzar', 'يحقق'], ['Cumplir', 'ينجز'], ['Meta', 'هدف'],
  ['Ambición', 'طموح'], ['Fracaso', 'فشل'], ['Superar', 'يتغلب على'], ['Luchar', 'يكافح'],
  ['Perseverancia', 'مثابرة'], ['Potencial', 'إمكانية']
], [
  ['نجحت في الامتحان.', 'Tuve éxito en el examen.'],
  ['حققت هدفي.', 'Alcancé mi meta.'],
  ['تغلبنا على الصعوبات.', 'Superamos las dificultades.'],
  ['المثابرة مهمة.', 'La perseverancia es importante.']
], [
  ['___ en el examen.', ['Tuve éxito', 'Alcancé', 'Superé'], 'Tuve éxito', 'نجحت.'],
  ['___ mi meta.', ['Alcancé', 'Tuve éxito', 'Luché'], 'Alcancé', 'حققت.'],
  ['« superar » significa:', ['يتغلب على', 'ينجح', 'يكافح'], 'يتغلب على', 'يتغلب على.'],
  ['« perseverancia » significa:', ['مثابرة', 'فشل', 'هدف'], 'مثابرة', 'المثابرة.']
]),

L(100, 'Repaso final B2', [
  ['Experiencia', 'خبرة'], ['Mejorar', 'يحسن'], ['Lograr', 'يحقق'], ['Oportunidad', 'فرصة'],
  ['Desafío', 'تحدٍ'], ['Confiado', 'واثق'], ['Éxito', 'نجاح'], ['Viaje', 'رحلة'],
  ['Meta', 'هدف'], ['Perseverancia', 'مثابرة']
], [
  ['تعلمت من تجربتي.', 'Aprendí de mi experiencia.'],
  ['أريد تحسين لغتي.', 'Quiero mejorar mi idioma.'],
  ['هذه فرصة رائعة.', 'Esta es una gran oportunidad.'],
  ['التحديات تجعلنا أقوى.', 'Los desafíos nos hacen más fuertes.']
], [
  ['Quiero ___ mi español.', ['mejorar', 'lograr', 'desafiar'], 'mejorar', 'أحسّن.'],
  ['Esta es una gran ___', ['oportunidad', 'perseverancia', 'meta'], 'oportunidad', 'فرصة.'],
  ['« perseverancia » significa:', ['مثابرة', 'نجاح', 'تحدٍ'], 'مثابرة', 'المثابرة.'],
  ['« confianza » significa:', ['ثقة', 'نجاح', 'خبرة'], 'ثقة', 'الثقة.']
])

);

/* ===== فحص السلامة ===== */
(function validateEsB2() {
  const lessons = window.LESSONS_ES_B2;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'es-b2-' + String(index + 1).padStart(3, '0');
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
    console.error('ES B2 validation errors:', errors);
  } else {
    console.log('ES B2 loaded successfully: 100 lessons.');
  }
})();

})();