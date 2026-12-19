(function () {
'use strict';

window.LESSONS_ES_C1 = [];

const L = (n, t, w, s, c) => ({
  id: 'es-c1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_ES_C1.push(

L(1, 'El pretérito indefinido (uso literario)', [
  ['habló', 'تحدثَ'], ['comió', 'أكلَ'], ['vivió', 'عاشَ'], ['nació', 'وُلدَ'],
  ['partió', 'رحلَ'], ['murió', 'ماتَ'], ['llegó', 'وصلَ'], ['decidió', 'قررَ']
], [
  ['تحدث الملك إلى شعبه.', 'El rey habló a su pueblo.'],
  ['أنهى الكتاب في عام 1990.', 'Terminó el libro en 1990.'],
  ['وُلد في باريس.', 'Nació en París.'],
  ['قرر الرحيل فوراً.', 'Decidió partir de inmediato.']
], [
  ['El rey ___ a su pueblo.', ['habló', 'hablaba', 'hablará'], 'habló', 'Pretérito indefinido.'],
  ['___ en París.', ['Nació', 'Nacía', 'Nacerá'], 'Nació', 'Pretérito indefinido.'],
  ['El pretérito indefinido se usa para:', ['acciones completas en el pasado', 'acciones habituales', 'el presente'], 'acciones completas en el pasado', 'الأحداث المكتملة.'],
  ['Pretérito indefinido de « morir » (él):', ['murió', 'moría', 'morirá'], 'murió', 'فعل شاذ.']
]),

L(2, 'El imperfecto de subjuntivo', [
  ['que yo hablara', 'أن أتحدث'], ['que tú comieras', 'أن تأكل'], ['que él viviera', 'أن يعيش'], ['que nosotros tuviéramos', 'أن نملك'],
  ['que yo fuese', 'أن أكون'], ['que tú hicieras', 'أن تفعل'], ['que él pudiera', 'أن يستطيع'], ['que nosotros fuéramos', 'أن نكون']
], [
  ['أردت أن تتحدث معي.', 'Quería que hablaras conmigo.'],
  ['لو كان عندي وقت، لفعلت ذلك.', 'Si tuviera tiempo, lo haría.'],
  ['رغم أنه كان غنياً، عمل.', 'Aunque fuera rico, trabajaba.'],
  ['أرادوا أن نكون هناك.', 'Querían que estuviéramos allí.']
], [
  ['Quería que ___ conmigo.', ['hablaras', 'hablas', 'hablarás'], 'hablaras', 'Imperfecto de subjuntivo.'],
  ['Si ___ tiempo, lo haría.', ['tuviera', 'tengo', 'tendré'], 'tuviera', 'Imperfecto de subjuntivo.'],
  ['Imperfecto de subjuntivo de « ser » (yo):', ['que yo fuera/fuese', 'que yo soy', 'que yo sería'], 'que yo fuera/fuese', 'صيغتان.'],
  ['Aunque ___ rico, trabajaba.', ['fuera', 'es', 'será'], 'fuera', 'Imperfecto de subjuntivo.']
]),

L(3, 'El pluscuamperfecto de subjuntivo', [
  ['que yo hubiera hecho', 'أن أكون قد فعلت'], ['que tú hubieras hecho', 'أن تكون قد فعلت'], ['que él hubiera hecho', 'أن يكون قد فعل'],
  ['que nosotros hubiéramos hecho', 'أن نكون قد فعلنا'], ['que yo hubiera sido', 'أن أكون قد كنت'], ['que él hubiera estado', 'أن يكون قد كان'],
  ['que nosotros hubiéramos estado', 'أن نكون قد كنا'], ['que tú hubieras ido', 'أن تكون قد ذهبت']
], [
  ['أردت أن يكون قد فعل ذلك.', 'Quería que hubiera hecho eso.'],
  ['لو عرفت، لما رحلت.', 'Si hubiera sabido, no se habría ido.'],
  ['أتمنى لو كان قد أخبرني.', 'Ojalá me hubiera avisado.'],
  ['قبل أن يكون قد انتهى، غادرنا.', 'Antes de que hubiera terminado, nos fuimos.']
], [
  ['Quería que ___ hecho eso.', ['hubiera', 'haya', 'había'], 'hubiera', 'Pluscuamperfecto de subjuntivo.'],
  ['Si ___ sabido, no se habría ido.', ['hubiera', 'he', 'había'], 'hubiera', 'Pluscuamperfecto de subjuntivo.'],
  ['Pluscuamperfecto de subjuntivo expresa:', ['acción anterior en el pasado', 'el presente', 'el futuro'], 'acción anterior en el pasado', 'حدث أسبق.'],
  ['Pluscuamperfecto de subjuntivo de « ser » (yo):', ['que yo hubiera sido', 'que yo fuera', 'que yo había sido'], 'que yo hubiera sido', 'التركيب الصحيح.']
]),

L(4, 'El pretérito anterior', [
  ['hube hecho', 'كنت قد فعلت'], ['hubiste hecho', 'كنتَ قد فعلت'], ['hubo hecho', 'كان قد فعل'],
  ['hubimos hecho', 'كنا قد فعلنا'], ['hube ido', 'كنت قد ذهبت'], ['hubo ido', 'كان قد ذهب'],
  ['hubimos llegado', 'كنا قد وصلنا'], ['hubieron partido', 'كانوا قد رحلوا']
], [
  ['بعد أن أنهى، خرج.', 'Cuando hubo terminado, salió.'],
  ['بمجرد أن وصل، جلس.', 'Tan pronto como hubo llegado, se sentó.'],
  ['بعد أن انتهت، غادرت.', 'Después de que hubo terminado, se marchó.'],
  ['بمجرد أن رحلوا، هدأ المكان.', 'En cuanto hubieron partido, todo se calmó.']
], [
  ['Cuando ___ terminado, salió.', ['hubo', 'ha', 'había'], 'hubo', 'Pretérito anterior.'],
  ['Tan pronto como ___ llegado, se sentó.', ['hubo', 'ha', 'había'], 'hubo', 'Pretérito anterior.'],
  ['El pretérito anterior se usa después de:', ['cuando, en cuanto, tan pronto como', 'si', 'porque'], 'cuando, en cuanto, tan pronto como', 'بعد هذه الأدوات.'],
  ['Pretérito anterior de « hacer » (él):', ['hubo hecho', 'ha hecho', 'había hecho'], 'hubo hecho', 'صيغة أدبية.']
]),

L(5, 'El futuro perfecto', [
  ['habré hecho', 'سأكون قد فعلت'], ['habrás hecho', 'ستكون قد فعلت'], ['habrá hecho', 'سيكون قد فعل'],
  ['habremos hecho', 'سنكون قد فعلنا'], ['habré ido', 'سأكون قد ذهبت'], ['habrá ido', 'سيكون قد ذهب'],
  ['habremos llegado', 'سنكون قد وصلنا'], ['habrán partido', 'سيكونون قد رحلوا']
], [
  ['بحلول الغد سأكون قد أنهيت.', 'Mañana habré terminado.'],
  ['بحلول الساعة الخامسة سيكون قد غادر.', 'A las cinco habrá salido.'],
  ['عندما تصل، سأكون قد انتهيت.', 'Cuando llegues, habré terminado.'],
  ['قبل نهاية العام سنكون قد انتقلنا.', 'Antes de fin de año nos habremos mudado.']
], [
  ['Mañana ___ terminado.', ['habré', 'he', 'había'], 'habré', 'Futuro perfecto.'],
  ['A las cinco ___ salido.', ['habrá', 'ha', 'había'], 'habrá', 'Futuro perfecto.'],
  ['El futuro perfecto expresa:', ['acción futura acabada antes de otra', 'el presente', 'el pasado'], 'acción futura acabada antes de otra', 'حدث مستقبلي مكتمل.'],
  ['Futuro perfecto de « hacer » (yo):', ['habré hecho', 'haré', 'he hecho'], 'habré hecho', 'التركيب الصحيح.']
]),

L(6, 'El condicional perfecto (formación)', [
  ['habría hecho', 'كنت سأفعل'], ['habrías hecho', 'كنت ستفعل'], ['habría hecho', 'كان سيفعل'],
  ['habríamos hecho', 'كنا سنفعل'], ['habría ido', 'كنت سأذهب'], ['habría salido', 'كان سيخرج'],
  ['habríamos llegado', 'كنا سنصل'], ['habrían partido', 'كانوا سيذهبون']
], [
  ['كنت سأساعدك لو استطعت.', 'Te habría ayudado si hubiera podido.'],
  ['كانت ستأتي لكنها كانت مريضة.', 'Habría venido pero estaba enferma.'],
  ['كنا سنغادر مبكراً.', 'Habríamos salido temprano.'],
  ['كانوا سينجحون بسهولة.', 'Habrían aprobado fácilmente.']
], [
  ['Te ___ ayudado si hubiera podido.', ['habría', 'he', 'había'], 'habría', 'Condicional perfecto.'],
  ['___ venido pero estaba enferma.', ['Habría', 'Ha', 'Había'], 'Habría', 'Condicional perfecto.'],
  ['El condicional perfecto se forma con:', ['haber en condicional + participio', 'haber en presente + participio', 'ser + participio'], 'haber en condicional + participio', 'التركيب الصحيح.'],
  ['Condicional perfecto de « hacer » (yo):', ['habría hecho', 'haría', 'he hecho'], 'habría hecho', 'التركيب الصحيح.']
]),

L(7, 'El condicional perfecto (usos)', [
  ['arrepentimiento', 'ندم'], ['reproche', 'لوم'], ['hipótesis', 'فرضية'], ['información no confirmada', 'معلومة غير مؤكدة'],
  ['habría debido', 'كان ينبغي لي'], ['habrías podido', 'كان بإمكانك'], ['habría sido', 'كان سيكون'], ['al parecer', 'على ما يبدو']
], [
  ['كان ينبغي أن تدرس أكثر.', 'Habrías debido estudiar más.'],
  ['كان بإمكانك الفوز.', 'Habrías podido ganar.'],
  ['حسب الأخبار، كان سيرحل.', 'Según las noticias, habría partido.'],
  ['كأنه لم يسمع شيئاً.', 'Al parecer, no habría oído nada.']
], [
  ['___ debido estudiar más.', ['Habrías', 'Has', 'Habías'], 'Habrías', 'Condicional perfecto = نصيحة/لوم.'],
  ['___ podido ganar.', ['Habrías', 'Has', 'Habías'], 'Habrías', 'Condicional perfecto = قدرة.'],
  ['« habría debido » expresa:', ['un arrepentimiento', 'una certeza', 'un futuro'], 'un arrepentimiento', 'ندم.'],
  ['El condicional perfecto puede expresar:', ['información no confirmada', 'una certeza', 'un orden'], 'información no confirmada', 'معلومة غير مؤكدة.']
]),

L(8, 'El subjuntivo presente (formación avanzada)', [
  ['que yo haga', 'أن أفعل'], ['que tú vayas', 'أن تذهب'], ['que él sea', 'أن يكون'], ['que nosotros tengamos', 'أن نملك'],
  ['que vosotros vengáis', 'أن تأتوا'], ['que ellos puedan', 'أن يستطيعوا'], ['que yo sepa', 'أن أعرف'], ['que yo haya', 'أن أملك']
], [
  ['يجب أن أفعل ذلك.', 'Es necesario que lo haga.'],
  ['أريد أن تذهب.', 'Quiero que vayas.'],
  ['يجب أن نكون هادئين.', 'Es necesario que estemos tranquilos.'],
  ['أتمنى أن تعرف الحقيقة.', 'Espero que sepas la verdad.']
], [
  ['Es necesario que lo ___', ['haga', 'hago', 'haré'], 'haga', 'Subjuntivo de hacer.'],
  ['Quiero que ___', ['vayas', 'vas', 'irás'], 'vayas', 'Subjuntivo de ir.'],
  ['Subjuntivo de « saber » (yo):', ['que yo sepa', 'que yo sé', 'que yo sabré'], 'que yo sepa', 'Subjuntivo irregular.'],
  ['Subjuntivo de « haber » (yo):', ['que yo haya', 'que yo he', 'que yo habré'], 'que yo haya', 'Subjuntivo irregular.']
]),

L(9, 'El subjuntivo presente (usos)', [
  ['voluntad', 'إرادة'], ['sentimiento', 'عاطفة'], ['duda', 'شك'], ['necesidad', 'ضرورة'],
  ['finalidad', 'هدف'], ['concesión', 'تنازل'], ['tras un superlativo', 'بعد صيغة التفضيل'], ['tras « el único »', 'بعد « الوحيد »']
], [
  ['أريد أن تأتي.', 'Quiero que vengas.'],
  ['أخاف أن يتأخر.', 'Temo que llegue tarde.'],
  ['يجب أن تذهب.', 'Es necesario que te vayas.'],
  ['هو الأفضل بين من رأيت.', 'Es el mejor que haya visto.']
], [
  ['Quiero que ___', ['vengas', 'vienes', 'vendrás'], 'vengas', 'Subjuntivo tras voluntad.'],
  ['Temo que ___ tarde.', ['llegue', 'llega', 'llegará'], 'llegue', 'Subjuntivo tras temor.'],
  ['Tras « el mejor que » se usa:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo tras superlativo.'],
  ['El subjuntivo expresa:', ['voluntad / sentimiento / duda / necesidad', 'certeza', 'realidad'], 'voluntad / sentimiento / duda / necesidad', 'هذه المعاني.']
]),

L(10, 'El subjuntivo pasado', [
  ['que yo haya hecho', 'أن أكون قد فعلت'], ['que tú hayas venido', 'أن تكون قد جئت'], ['que él haya terminado', 'أن يكون قد انتهى'],
  ['que nosotros hayamos visto', 'أن نكون قد رأينا'], ['que yo haya sido', 'أن أكون قد كنت'], ['que él haya estado', 'أن يكون قد كان'],
  ['que nosotros hayamos estado', 'أن نكون قد كنا'], ['que tú hayas ido', 'أن تكون قد ذهبت']
], [
  ['يجب أن تكون قد انتهيت.', 'Es necesario que hayas terminado.'],
  ['رغم أنه جاء متأخراً.', 'Aunque haya venido tarde.'],
  ['أأسف لأنني أخطأت.', 'Lamento que haya cometido un error.'],
  ['أتمنى أن يكون قد نجح.', 'Espero que haya aprobado.']
], [
  ['Es necesario que ___ terminado.', ['hayas', 'has', 'habrás'], 'hayas', 'Subjuntivo pasado.'],
  ['Aunque ___ venido tarde.', ['haya', 'ha', 'habrá'], 'haya', 'Subjuntivo pasado.'],
  ['El subjuntivo pasado expresa:', ['una acción anterior', 'una acción futura', 'una acción presente'], 'una acción anterior', 'حدث أسبق.'],
  ['Subjuntivo pasado de « ser » (yo):', ['que yo haya sido', 'que yo sea', 'que yo sería'], 'que yo haya sido', 'التركيب الصحيح.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_ES_C1.push(

L(11, 'El subjuntivo y las conjunciones', [
  ['aunque', 'رغم أن'], ['aun cuando', 'حتى لو'], ['antes de que', 'قبل أن'], ['hasta que', 'حتى'],
  ['para que', 'لكي'], ['a fin de que', 'لكي'], ['a condición de que', 'بشرط أن'], ['con tal de que', 'بشرط أن']
], [
  ['رغم أنه متعب، يعمل.', 'Aunque esté cansado, trabaja.'],
  ['قبل أن ترحل.', 'Antes de que te vayas.'],
  ['أدرس لكي أنجح.', 'Estudio para que apruebe.'],
  ['سآتي بشرط ألا تتأخر.', 'Vendré a condición de que no llegues tarde.']
], [
  ['Aunque ___ cansado, trabaja.', ['esté', 'está', 'estará'], 'esté', 'Subjuntivo tras Aunque.'],
  ['Antes de que te ___', ['vayas', 'vas', 'irás'], 'vayas', 'Subjuntivo tras Antes de que.'],
  ['Tras « para que » se usa:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['« a fin de que » se usa con:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.']
]),

L(12, 'El subjuntivo tras verbos impersonales', [
  ['es necesario que', 'يجب أن'], ['es importante que', 'من المهم أن'], ['es posible que', 'من الممكن أن'], ['es mejor que', 'من الأفضل أن'],
  ['es una pena que', 'من المؤسف أن'], ['parece que', 'يبدو أن'], ['es imprescindible que', 'من الضروري أن'], ['ya es hora de que', 'حان الوقت أن']
], [
  ['يجب أن تدرس.', 'Es necesario que estudies.'],
  ['من المهم أن نحضر.', 'Es importante que vengamos.'],
  ['من الأفضل أن تنام.', 'Es mejor que duermas.'],
  ['حان الوقت للذهاب.', 'Ya es hora de que te vayas.']
], [
  ['Es necesario que ___', ['estudies', 'estudies no', 'estudiarás'], 'estudies', 'Subjuntivo.'],
  ['Es importante que ___', ['vengamos', 'venimos', 'vendremos'], 'vengamos', 'Subjuntivo.'],
  ['Tras « es mejor que » se usa:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['« ya es hora de que » se usa con:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.']
]),

L(13, 'El subjuntivo tras verbos de sentimiento', [
  ['lamentar que', 'يأسف أن'], ['temer que', 'يخاف أن'], ['tener miedo de que', 'يخاف أن'], ['alegrarse de que', 'يسعد أن'],
  ['estar triste de que', 'يحزن أن'], ['sorprender que', 'يُفاجأ أن'], ['sentir que', 'يأسف أن'], ['estar contento de que', 'يسعد أن']
], [
  ['أأسف أنك رحلت.', 'Lamento que te hayas ido.'],
  ['أخاف أن يتأخر.', 'Temo que llegue tarde.'],
  ['يسعدني أن تنجح.', 'Me alegro de que apruebes.'],
  ['يُفاجئني أنه يعرف.', 'Me sorprende que sepa.']
], [
  ['Lamento que te ___ ido.', ['hayas', 'has', 'habrás'], 'hayas', 'Subjuntivo tras lamentar.'],
  ['Temo que ___ tarde.', ['llegue', 'llega', 'llegará'], 'llegue', 'Subjuntivo tras temer.'],
  ['Tras « me alegro de que » se usa:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['« me sorprende que » se usa con:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.']
]),

L(14, 'El subjuntivo en oraciones de relativo', [
  ['el único que', 'الوحيد الذي'], ['el primero que', 'الأول الذي'], ['el mejor que', 'الأفضل الذي'], ['el más... que', 'الأكثر... الذي'],
  ['nada que', 'لا شيء الذي'], ['nadie que', 'لا أحد الذي'], ['buscar a alguien que', 'يبحث عن شخص الذي'], ['querer algo que', 'يريد شيئاً الذي']
], [
  ['هو الأفضل بين من رأيت.', 'Es el mejor que haya visto.'],
  ['أبحث عن شخص يعرف الإنجليزية.', 'Busco a alguien que sepa inglés.'],
  ['هذا أول كتاب قرأته.', 'Es el primer libro que haya leído.'],
  ['لا يوجد شيء يعجبني.', 'No hay nada que me guste.']
], [
  ['Es el mejor que ___ visto.', ['haya', 'he', 'habré'], 'haya', 'Subjuntivo tras superlativo.'],
  ['Busco a alguien que ___ inglés.', ['sepa', 'sabe', 'sabrá'], 'sepa', 'Subjuntivo tras « buscar a alguien que ».'],
  ['Tras « el único que » se usa:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['Tras « nada que » se usa:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.']
]),

L(15, 'El subjuntivo en oraciones concesivas', [
  ['aunque', 'رغم أن'], ['aun cuando', 'حتى لو'], ['por mucho que', 'مهما'], ['a menos que', 'ما لم'],
  ['quienquiera que', 'من كان'], ['pase lo que pase', 'مهما حدث'], ['dondequiera que', 'حيثما'], ['sea cual sea', 'أياً كان']
], [
  ['رغم أنه متعب، يعمل.', 'Aunque esté cansado, trabaja.'],
  ['مهما حاول، لن ينجح.', 'Por mucho que lo intente, no aprobará.'],
  ['من كان، يجب أن يحترم.', 'Quienquiera que sea, debe respetar.'],
  ['أياً كان القرار، سأقبله.', 'Sea cual sea la decisión, la aceptaré.']
], [
  ['Aunque ___ cansado, trabaja.', ['esté', 'está', 'estará'], 'esté', 'Subjuntivo tras Aunque.'],
  ['Por mucho que lo ___ , no aprobará.', ['intente', 'intenta', 'intentará'], 'intente', 'Subjuntivo tras Por mucho que.'],
  ['Tras « a menos que » se usa:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.'],
  ['« pase lo que pase » se usa con:', ['el subjuntivo', 'el indicativo', 'el infinitivo'], 'el subjuntivo', 'Subjuntivo.']
]),

L(16, 'La concordancia de tiempos', [
  ['presente → presente', 'حاضر → حاضر'], ['presente → pasado', 'حاضر → ماضٍ'], ['pasado → imperfecto', 'ماضٍ → ماضٍ ناقص'], ['pasado → pluscuamperfecto', 'ماضٍ → ماضٍ تام'],
  ['futuro → condicional', 'مستقبل → شرط'], ['subjuntivo presente', 'حاضر الشرط'], ['subjuntivo imperfecto', 'ماضي الشرط'], ['subjuntivo pluscuamperfecto', 'ماضي الشرط التام']
], [
  ['أريد أن تأتي.', 'Quiero que vengas.'],
  ['أردت أن تأتي.', 'Quería que vinieras.'],
  ['أعتقد أنه سيأتي.', 'Creo que vendrá.'],
  ['اعتقدت أنه سيأتي.', 'Creía que vendría.']
], [
  ['Quiero que ___', ['vengas', 'vinieras', 'vendrás'], 'vengas', 'Presente → subjuntivo presente.'],
  ['Quería que ___', ['vinieras', 'vengas', 'vendrías'], 'vinieras', 'Pasado → subjuntivo imperfecto.'],
  ['Tras un verbo en presente, el subjuntivo es:', ['presente', 'imperfecto', 'pasado'], 'presente', 'Presente → presente.'],
  ['Tras un verbo en pasado, el subjuntivo es:', ['imperfecto', 'presente', 'futuro'], 'imperfecto', 'Pasado → imperfecto.']
]),

L(17, 'El condicional en el estilo indirecto', [
  ['dijo que', 'قال إن'], ['prometió que', 'وعد أن'], ['anunció que', 'أعلن أن'], ['afirmó que', 'أكد أن'],
  ['explicó que', 'أوضح أن'], ['añadió que', 'أضاف أن'], ['respondió que', 'أجاب أن'], ['negó que', 'أنكر أن']
], [
  ['قال إنه سيسافر.', 'Dijo que viajaría.'],
  ['وعد بأنه سيساعدني.', 'Prometió que me ayudaría.'],
  ['أكد أنه كان مشغولاً.', 'Afirmó que estaba ocupado.'],
  ['أضاف أنه سيعود.', 'Añadió que volvería.']
], [
  ['Dijo que ___', ['viajaría', 'viajará', 'viaja'], 'viajaría', 'Futuro → condicional.'],
  ['Prometió que me ___', ['ayudaría', 'ayudará', 'ayuda'], 'ayudaría', 'Futuro → condicional.'],
  ['En el estilo indirecto, el futuro se convierte en:', ['condicional', 'presente', 'imperfecto'], 'condicional', 'Futuro → condicional.'],
  ['« afirmó que » se usa con:', ['el indicativo', 'el subjuntivo', 'el infinitivo'], 'el indicativo', 'Indicativo.']
]),

L(18, 'La voz pasiva (formas avanzadas)', [
  ['es hecho', 'يُصنع'], ['ha sido hecho', 'تم'], ['será hecho', 'سيُصنع'], ['era hecho', 'كان يُصنع'],
  ['está siendo hecho', 'يُفعل الآن'], ['acaba de ser hecho', 'تم للتو'], ['va a ser hecho', 'سيُفعل'], ['habría sido hecho', 'كان يمكن فعله']
], [
  ['القهوة تُزرع في البرازيل.', 'El café es cultivado en Brasil.'],
  ['بُني هذا المنزل عام 1900.', 'Esta casa ha sido construida en 1900.'],
  ['سيُفتتح المتجر غداً.', 'La tienda será abierta mañana.'],
  ['تم إرسال التقرير للتو.', 'El informe acaba de ser enviado.']
], [
  ['El café ___ cultivado en Brasil.', ['es', 'ha sido', 'será'], 'es', 'Pasiva presente.'],
  ['La casa ___ construida en 1900.', ['ha sido', 'es', 'será'], 'ha sido', 'Pasiva pasado compuesto.'],
  ['« acaba de ser hecho » expresa:', ['un pasado muy reciente', 'un futuro', 'un presente'], 'un pasado muy reciente', 'ماضٍ قريب.'],
  ['La voz pasiva se forma con:', ['ser + participio pasado', 'haber + participio pasado', 'hacer + infinitivo'], 'ser + participio pasado', 'ser + التصريف الثالث.']
]),

L(19, 'La voz pasiva y los modales', [
  ['puede ser hecho', 'يمكن فعله'], ['debe ser hecho', 'يجب فعله'], ['debería ser hecho', 'ينبغي فعله'], ['podría ser hecho', 'يمكن فعله'],
  ['habría debido ser hecho', 'كان ينبغي فعله'], ['será hecho', 'سيُفعل'], ['ha debido ser hecho', 'كان يجب فعله'], ['parece ser hecho', 'يبدو أنه تم']
], [
  ['يمكن رؤية النجوم بالليل.', 'Las estrellas pueden ser vistas de noche.'],
  ['يجب إنهاء العمل اليوم.', 'El trabajo debe ser terminado hoy.'],
  ['ينبغي إرسال التقرير غداً.', 'El informe debería ser enviado mañana.'],
  ['كان ينبغي إنجاز العمل.', 'El trabajo habría debido ser hecho.']
], [
  ['El trabajo ___ ser terminado hoy.', ['debe', 'es', 'ha'], 'debe', 'Modal + ser + participio.'],
  ['Las estrellas ___ ser vistas de noche.', ['pueden', 'son', 'han'], 'pueden', 'Modal + ser + participio.'],
  ['La voz pasiva con modales es:', ['modal + ser + participio pasado', 'modal + participio', 'modal + infinitivo'], 'modal + ser + participio pasado', 'التركيب الصحيح.'],
  ['« habría debido ser hecho » expresa:', ['un arrepentimiento', 'una certeza', 'un futuro'], 'un arrepentimiento', 'ندم.']
]),

L(20, 'La pasiva refleja', [
  ['se vende', 'يُباع'], ['se dice', 'يُقال'], ['se hace', 'يُفعل'], ['se ve', 'يُرى'],
  ['se bebe', 'يُشرب'], ['se come', 'يُؤكل'], ['se encuentra', 'يوجد'], ['se construye', 'يُبنى']
], [
  ['هذا الكتاب يُباع في كل مكان.', 'Este libro se vende en todas partes.'],
  ['يقال إنه سينجح.', 'Se dice que aprobará.'],
  ['هذا يُشرب بارداً.', 'Esto se bebe frío.'],
  ['هذا يُؤكل باليدين.', 'Esto se come con las manos.']
], [
  ['Este libro ___ en todas partes.', ['se vende', 'vende', 'es vendido'], 'se vende', 'Pasiva refleja.'],
  ['___ que aprobará.', ['Se dice', 'Dice', 'Es dicho'], 'Se dice', 'Se dice = يُقال.'],
  ['La pasiva refleja utiliza:', ['se + verbo en 3ª persona', 'ser + participio', 'haber + participio'], 'se + verbo en 3ª persona', 'se + فعل.'],
  ['« esto se come » significa:', ['يُؤكل', 'يأكل', 'أكل'], 'يُؤكل', 'مبني للمجهول.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_ES_C1.push(

L(21, 'El estilo indirecto: tiempo y lugar', [
  ['ahora → entonces', 'الآن → حينها'], ['hoy → ese día', 'اليوم → ذلك اليوم'], ['mañana → al día siguiente', 'غداً → اليوم التالي'],
  ['ayer → el día anterior', 'أمس → اليوم السابق'], ['aquí → allí', 'هنا → هناك'], ['este → ese', 'هذا → ذلك'],
  ['la próxima semana → la siguiente', 'الأسبوع القادم → التالي'], ['la semana pasada → la anterior', 'الأسبوع الماضي → السابق']
], [
  ['"أنا هنا الآن" → قال إنه كان هناك حينها.', '"Estoy aquí ahora" → Dijo que estaba allí entonces.'],
  ['"سأراك غداً" → قال إنه سيراني في اليوم التالي.', '"Te veré mañana" → Dijo que me vería al día siguiente.'],
  ['"رأيته أمس" → قال إنه رآه في اليوم السابق.', '"Lo vi ayer" → Dijo que lo había visto el día anterior.'],
  ['"الأسبوع القادم سأسافر" → قال إنه سيسافر الأسبوع التالي.', '"La próxima semana viajaré" → Dijo que viajaría la semana siguiente.']
], [
  ['"hoy" se convierte en:', ['ese día', 'este día', 'mañana'], 'ese día', 'Hoy → ese día.'],
  ['"mañana" se convierte en:', ['al día siguiente', 'ayer', 'hoy'], 'al día siguiente', 'Mañana → al día siguiente.'],
  ['"aquí" se convierte en:', ['allí', 'este', 'ese'], 'allí', 'Aquí → allí.'],
  ['"ayer" se convierte en:', ['el día anterior', 'al día siguiente', 'ahora'], 'el día anterior', 'Ayer → el día anterior.']
]),

L(22, 'El estilo indirecto: preguntas', [
  ['preguntó si', 'سأل إذا'], ['preguntó por qué', 'سأل لماذا'], ['preguntó dónde', 'سأل أين'], ['preguntó cuándo', 'سأل متى'],
  ['quiso saber', 'أراد أن يعرف'], ['se preguntó', 'تساءل'], ['si', 'إذا'], ['qué', 'ماذا']
], [
  ['سألني إذا كنت أعرف.', 'Me preguntó si lo conocía.'],
  ['سألني أين أعيش.', 'Me preguntó dónde vivía.'],
  ['أراد أن يعرف ماذا أفعل.', 'Quiso saber qué hacía.'],
  ['تساءل لماذا تأخرت.', 'Se preguntó por qué llegaba tarde.']
], [
  ['Me preguntó ___ lo conocía.', ['si', 'que', 'qué'], 'si', 'Si للسؤال المغلق.'],
  ['Me preguntó ___ vivía.', ['dónde', 'si', 'qué'], 'dónde', 'Dónde للسؤال المفتوح.'],
  ['Las preguntas indirectas usan:', ['el orden de la frase declarativa', 'el orden interrogativo', 'el infinitivo'], 'el orden de la frase declarativa', 'ترتيب الجملة الطبيعية.'],
  ['« qué » significa:', ['ماذا', 'si', 'por qué'], 'ماذا', 'Qué.']
]),

L(23, 'El estilo indirecto: órdenes y consejos', [
  ['dijo que', 'قال أن'], ['pidió que', 'طلب أن'], ['ordenó que', 'أمر أن'], ['aconsejó que', 'نصح أن'],
  ['rogó que', 'توسل أن'], ['advirtió que', 'حذر أن'], ['recordó que', 'ذكر أن'], ['prohibió que', 'منع أن']
], [
  ['أخبرني أن أجلس.', 'Me dijo que me sentara.'],
  ['طلب مني ألا أتأخر.', 'Me pidió que no llegara tarde.'],
  ['نصحني أن أدرس.', 'Me aconsejó que estudiara.'],
  ['منعني من التدخين.', 'Me prohibió que fumara.']
], [
  ['Me dijo que me ___', ['sentara', 'siento', 'sentaré'], 'sentara', 'Subjuntivo tras decir que.'],
  ['Me aconsejó que ___', ['estudiara', 'estudio', 'estudiaré'], 'estudiara', 'Subjuntivo.'],
  ['Las órdenes indirectas usan:', ['que + subjuntivo', 'que + indicativo', 'infinitivo'], 'que + subjuntivo', 'Que + subjuntivo.'],
  ['Las órdenes negativas usan:', ['que no + subjuntivo', 'no + infinitivo', 'que + indicativo'], 'que no + subjuntivo', 'Que no + subjuntivo.']
]),

L(24, 'El estilo indirecto libre', [
  ['estilo indirecto libre', 'كلام منقول حر'], ['estilo literario', 'أسلوب أدبي'], ['pensamiento', 'فكرة'], ['narración', 'سرد'],
  ['sin comillas', 'بدون علامات تنصيص'], ['sin « que »', 'بدون « que »'], ['tiempos del relato', 'أزمنة السرد'], ['punto de vista', 'وجهة نظر']
], [
  ['كان سيرحل. لم يكن يعرف لماذا.', 'Se iría. No sabía por qué.'],
  ['فكرت: لماذا هو غاضب؟', 'Ella pensó: ¿por qué estaba enojado?'],
  ['كان سيعود غداً. هكذا قرر.', 'Volvería al día siguiente. Así lo había decidido.'],
  ['لم يكن يعرف ماذا يفعل.', 'No sabía qué hacer.']
], [
  ['El estilo indirecto libre se usa en:', ['la literatura', 'los SMS', 'la conversación'], 'la literatura', 'الأدب.'],
  ['El estilo indirecto libre prescinde de:', ['comillas y « que »', 'tiempos del relato', 'narración'], 'comillas y « que »', 'بدون علامات تنصيص و que.'],
  ['« Se iría. No sabía por qué. » es:', ['un estilo indirecto libre', 'un estilo directo', 'un estilo indirecto'], 'un estilo indirecto libre', 'كلام منقول حر.'],
  ['El estilo indirecto libre usa:', ['los tiempos del relato', 'el presente', 'el futuro simple'], 'los tiempos del relato', 'أزمنة السرد.']
]),

L(25, 'La inversión (interrogación avanzada)', [
  ['¿habla usted?', 'هل تتحدث؟'], ['¿tiene usted?', 'هل لديكم؟'], ['¿es usted?', 'هل أنتم؟'], ['¿tiene él?', 'هل لديه؟'],
  ['tal vez', 'ربما'], ['inversión', 'قلب'], ['lengua culta', 'لغة فصحى'], ['sujeto', 'فاعل']
], [
  ['هل تتحدث الإنجليزية؟', '¿Habla usted inglés?'],
  ['هل لديك وقت؟', '¿Tiene usted tiempo?'],
  ['هل هو طبيب؟', '¿Es él médico?'],
  ['ربما يأتي.', 'Tal vez venga.']
], [
  ['هل تتحدث الإنجليزية؟', '¿___ usted inglés?', ['Habla', 'Hablas', 'Hablando'], 'Habla', 'Inversión: verbo + sujeto.'],
  ['هل هو طبيب؟', '¿___ él médico?', ['Es', 'Eres', 'Ser'], 'Es', 'Inversión: es + él.'],
  ['La inversión usa:', ['verbo antes del sujeto', 'sujeto antes del verbo', 'sin sujeto'], 'verbo antes del sujeto', 'الفعل قبل الفاعل.'],
  ['La inversión se usa en:', ['la lengua culta', 'la lengua familiar', 'el argot'], 'la lengua culta', 'في اللغة الفصحى.']
]),

L(26, 'La inversión tras adverbios negativos', [
  ['apenas', 'بالكاد'], ['rara vez', 'نادراً'], ['jamás', 'أبداً'], ['en ningún lugar', 'في أي مكان'],
  ['en ningún caso', 'لا بأي حال'], ['a lo sumo', 'على الأكثر'], ['al menos', 'على الأقل'], ['inversión', 'قلب']
], [
  ['نادراً ما أذهب إلى هناك.', 'Rara vez voy allí.'],
  ['بالكاد وصل حتى رنّ الهاتف.', 'Apenas había llegado cuando sonó el teléfono.'],
  ['لم أرَ شيئاً كهذا من قبل.', 'Jamás he visto algo así.'],
  ['لا بأي حال يمكنني قبول ذلك.', 'En ningún caso puedo aceptar eso.']
], [
  ['Rara vez ___ allí.', ['voy', 'ir', 'fui'], 'voy', 'Inversión tras Rara vez.'],
  ['Apenas ___ llegado cuando sonó el teléfono.', ['había', 'ha', 'hubo'], 'había', 'Inversión tras Apenas.'],
  ['La inversión se usa tras:', ['adverbios negativos en cabeza de frase', 'adverbios positivos', 'sustantivos'], 'adverbios negativos en cabeza de frase', 'بعد الظروف المنفية.'],
  ['« en ningún caso » significa:', ['لا بأي حال', 'siempre', 'a veces'], 'لا بأي حال', 'لا بأي حال.']
]),

L(27, 'Las oraciones escindidas', [
  ['es... quien', 'إنه... الذي'], ['es... que', 'إنه... الذي'], ['es... donde', 'إنه... حيث'], ['es... cuando', 'إنه... حين'],
  ['es a... que', 'إنه إلى... من'], ['es por... que', 'إنه من أجل...'], ['es con... que', 'إنه مع...'], ['puesta de relieve', 'إبراز']
], [
  ['أنا من ساعدك.', 'Soy yo quien te ayudó.'],
  ['أحمد هو من اتصل.', 'Es Ahmed quien llamó.'],
  ['هذا الكتاب الذي أريده.', 'Es este libro que quiero.'],
  ['إنه لأجلك جئت.', 'Es por ti que vine.']
], [
  ['___ yo quien te ayudó.', ['Soy', 'Es', 'Son'], 'Soy', 'Soy yo quien.'],
  ['Es Ahmed ___ llamó.', ['quien', 'que', 'cual'], 'quien', 'Es... quien (فاعل).'],
  ['« es... que » enfatiza:', ['un objeto', 'un sujeto', 'un lugar'], 'un objeto', 'المفعول.'],
  ['« es... quien » enfatiza:', ['un sujeto', 'un objeto', 'un lugar'], 'un sujeto', 'الفاعل.']
]),

L(28, 'Las oraciones pseudoescindidas', [
  ['lo que... es', 'ما... هو'], ['lo que... es', 'ما... هو'], ['lo que... es', 'ما... به'], ['lo que... es', 'ما... إليه'],
  ['lo esencial', 'الأهم'], ['el problema', 'المشكلة'], ['la prioridad', 'الأولوية'], ['el objetivo', 'الهدف']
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

L(29, 'El énfasis con pronombres tónicos', [
  ['mí', 'أنا'], ['ti', 'أنت'], ['él', 'هو'], ['ella', 'هي'],
  ['nosotros', 'نحن'], ['vosotros', 'أنتم'], ['ellos', 'هم'], ['ellas', 'هن']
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

L(30, 'Los pronombres relativos compuestos', [
  ['el cual', 'الذي (مذكر)'], ['la cual', 'التي (مؤنث)'], ['los cuales', 'الذين'], ['las cuales', 'اللواتي'],
  ['al cual', 'إلى الذي'], ['a la cual', 'إلى التي'], ['del cual', 'من الذي'], ['de la cual', 'من التي']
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
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_ES_C1.push(

L(31, '« Cuyo » y las relativas preposicionales', [
  ['cuyo', 'الذي (ملكية)'], ['hablar de', 'يتحدث عن'], ['necesitar', 'يحتاج إلى'], ['acordarse de', 'يتذكر'],
  ['tener miedo de', 'يخاف من'], ['estar orgulloso de', 'فخور بـ'], ['soñar con', 'يحلم بـ'], ['desconfiar de', 'يحذر من']
], [
  ['الكتاب الذي تحدثت عنه.', 'El libro del que hablé.'],
  ['الشيء الذي أحتاجه.', 'La cosa que necesito.'],
  ['الشخص الذي أتذكره.', 'La persona de la que me acuerdo.'],
  ['النجاح الذي أنا فخور به.', 'El éxito del que estoy orgulloso.']
], [
  ['El libro ___ hablé.', ['del que', 'que', 'quien'], 'del que', 'Hablar de → del que.'],
  ['La cosa que ___', ['necesito', 'necesito de', 'necesito a'], 'necesito', 'Necesitar + مفعول مباشر.'],
  ['« cuyo » expresa:', ['posesión', 'lugar', 'tiempo'], 'posesión', 'الملكية.'],
  ['« cuyo » concuerda con:', ['el sustantivo poseído', 'el poseedor', 'el verbo'], 'el sustantivo poseído', 'مع الاسم المملوك.']
]),

L(32, 'El gerundio', [
  ['haciendo', 'فاعلاً'], ['hablando', 'متحدثاً'], ['comiendo', 'آكلاً'], ['escribiendo', 'كاتباً'],
  ['corriendo', 'راكضاً'], ['leyendo', 'قارئاً'], ['trabajando', 'عاملاً'], ['cantando', 'مغنياً']
], [
  ['أكل وأنا أشاهد التلفاز.', 'Como viendo la televisión.'],
  ['تحدث معي مبتسماً.', 'Me habló sonriendo.'],
  ['أستمع إلى الموسيقى أثناء العمل.', 'Escucho música trabajando.'],
  ['تعلمت الفرنسية بالسفر.', 'Aprendí francés viajando.']
], [
  ['Como ___ la televisión.', ['viendo', 'ver', 'visto'], 'viendo', 'Gerundio de ver.'],
  ['Me habló ___.', ['sonriendo', 'sonreír', 'sonreído'], 'sonriendo', 'Gerundio de sonreír.'],
  ['El gerundio expresa:', ['simultaneidad / manera / causa', 'el futuro', 'el pasado'], 'simultaneidad / manera / causa', 'تزامن/طريقة/سبب.'],
  ['Gerundio de « comer »:', ['comiendo', 'comido', 'comer'], 'comiendo', 'Comer → comiendo.']
]),

L(33, 'El participio presente', [
  ['haciendo', 'فاعل'], ['hablando', 'متحدث'], ['comiendo', 'آكل'], ['escribiendo', 'كاتب'],
  ['corriendo', 'راكض'], ['leyendo', 'قارئ'], ['trabajando', 'عامل'], ['cantando', 'مغنٍ']
], [
  ['الطالب الذي يعمل بجد ينجح.', 'El estudiante que trabaja duro aprueba.'],
  ['الأشخاص الذين يعيشون هنا سعداء.', 'Las personas que viven aquí son felices.'],
  ['الكتاب الذي يحتوي على الصور مفيد.', 'El libro que contiene imágenes es útil.'],
  ['الرجل الذي يبتسم هو صديقي.', 'El hombre que sonríe es mi amigo.']
], [
  ['El estudiante ___ duro aprueba.', ['trabajando', 'trabaja', 'trabajado'], 'trabajando', 'Participio presente.'],
  ['Las personas ___ aquí son felices.', ['viviendo', 'viven', 'vivido'], 'viviendo', 'Participio presente.'],
  ['El participio presente se forma con:', ['raíz del verbo + -ando/-iendo', 'infinitivo + -ando', 'participio pasado + -ando'], 'raíz del verbo + -ando/-iendo', 'القاعدة.'],
  ['El participio presente puede expresar:', ['la causa / el tiempo / la manera', 'el futuro', 'el condicional'], 'la causa / el tiempo / la manera', 'السبب/الزمن/الطريقة.']
]),

L(34, 'El participio pasado compuesto', [
  ['habiendo hecho', 'بعد أن فعل'], ['habiendo ido', 'بعد أن ذهب'], ['después de haber hecho', 'بعد أن فعل'], ['después de haber ido', 'بعد أن ذهب'],
  ['una vez', 'بمجرد'], ['terminado', 'منتهٍ'], ['acabado', 'منجز'], ['salido', 'رحل']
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

L(35, 'La construcción participial', [
  ['el tren salido', 'بعد رحيل القطار'], ['la sesión terminada', 'بعد انتهاء الجلسة'], ['los niños dormidos', 'بعد نوم الأطفال'], ['el trabajo terminado', 'بعد إنهاء العمل'],
  ['una vez', 'بمجرد'], ['salido', 'رحل'], ['terminado', 'انتهى'], ['acabado', 'منتهٍ']
], [
  ['بعد رحيل القطار، ذهبنا.', 'El tren salido, nos fuimos.'],
  ['بعد انتهاء الجلسة، غادرنا.', 'La sesión terminada, nos fuimos.'],
  ['بعد نوم الأطفال، هدأ المنزل.', 'Los niños dormidos, la casa se calmó.'],
  ['بعد إنهاء العمل، خرجنا.', 'El trabajo terminado, salimos.']
], [
  ['El tren ___, nos fuimos.', ['salido', 'sale', 'salía'], 'salido', 'Construcción participial: nom + participio.'],
  ['La sesión ___, nos fuimos.', ['terminada', 'terminar', 'terminó'], 'terminada', 'Construcción participial.'],
  ['La construcción participial reemplaza:', ['una proposición subordinada', 'un infinitivo', 'un adverbio'], 'una proposición subordinada', 'جملة فرعية.'],
  ['Expresa:', ['una acción anterior', 'una acción futura', 'una causa'], 'una acción anterior', 'حدث أسبق.']
]),

L(36, 'El causativo « hacer + infinitivo »', [
  ['hacer hacer', 'يُرتب فعل شيء'], ['hacer reparar', 'يصلح'], ['hacer construir', 'يبني'], ['hacer pintar', 'يدهن'],
  ['hacer venir', 'يستدعي'], ['hacer entrar', 'يُدخل'], ['hacer salir', 'يُخرج'], ['hacer sentar', 'يُجلس']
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

L(37, '« Hacerse » y « dejar » + infinitivo', [
  ['hacerse cortar', 'يقص'], ['hacerse reparar', 'يصلح لنفسه'], ['hacerse construir', 'يبني لنفسه'], ['dejar hacer', 'يدع'],
  ['dejar entrar', 'يسمح بالدخول'], ['dejar pasar', 'يترك يمر'], ['dejar caer', 'يترك يسقط'], ['dejar salir', 'يترك يرحل']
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

L(38, 'La nominalización', [
  ['decidir → decisión', 'يقرر → قرار'], ['aceptar → aceptación', 'يقبل → قبول'], ['mejorar → mejora', 'يحسن → تحسين'], ['desarrollar → desarrollo', 'يطور → تطوير'],
  ['producir → producción', 'ينتج → إنتاج'], ['inventar → invento', 'يخترع → اختراع'], ['lograr → logro', 'ينجح → إنجاز'], ['disfrutar → disfrute', 'يستمتع → استمتاع']
], [
  ['اتخذ قراراً مهماً.', 'Tomó una decisión importante.'],
  ['تطورت المدينة بسرعة.', 'El desarrollo de la ciudad fue rápido.'],
  ['هذا اختراع عظيم.', 'Este es un gran invento.'],
  ['أنجز هدفه.', 'Logró su objetivo.']
], [
  ['He made a ___ to leave.', ['decisión', 'decidir', 'decidiendo'], 'decisión', 'Nom de decidir.'],
  ['The ___ of the product was successful.', ['desarrollo', 'desarrollar', 'desarrollando'], 'desarrollo', 'Nom de desarrollar.'],
  ['« invento » viene de:', ['inventar', 'inventor', 'inventando'], 'inventar', 'من inventar.'],
  ['« logro » viene de:', ['lograr', 'logrado', 'logrando'], 'lograr', 'من lograr.']
]),

L(39, 'Conectores lógicos: causa y consecuencia', [
  ['porque', 'لأن'], ['como', 'بما أن'], ['ya que', 'بما أن'], ['por lo tanto', 'لذلك'],
  ['en consecuencia', 'وبالتالي'], ['por eso', 'لهذا السبب'], ['como resultado', 'نتيجة لذلك'], ['así', 'هكذا']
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

L(40, 'Conectores: oposición y concesión', [
  ['pero', 'لكن'], ['sin embargo', 'لكن'], ['no obstante', 'مع ذلك'], ['aun así', 'ومع ذلك'],
  ['aunque', 'رغم أن'], ['a pesar de', 'رغم'], ['mientras que', 'بينما'], ['en cambio', 'في المقابل']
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
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_ES_C1.push(

L(41, 'Conectores: finalidad e hipótesis', [
  ['para', 'لـ'], ['para que', 'لكي'], ['a fin de', 'لكي'], ['a fin de que', 'لكي'],
  ['si', 'إذا'], ['a condición de que', 'بشرط أن'], ['en caso de que', 'في حال'], ['con tal de que', 'بشرط أن']
], [
  ['أدرس لأنجح.', 'Estudio para aprobar.'],
  ['أدرس لكي أنجح.', 'Estudio para que apruebe.'],
  ['إذا أمطرت، سنبقى.', 'Si llueve, nos quedamos.'],
  ['بشرط أن تنجح.', 'A condición de que apruebes.']
], [
  ['Estudio ___ aprobar.', ['para', 'a fin de que', 'para que'], 'para', 'Para + infinitivo.'],
  ['Estudio ___ apruebe.', ['a fin de que', 'a fin de', 'para'], 'a fin de que', 'A fin de que + subjuntivo.'],
  ['« a fin de » + :', ['infinitivo', 'subjuntivo', 'nombre'], 'infinitivo', 'A fin de + infinitivo.'],
  ['« a condición de que » + :', ['subjuntivo', 'indicativo', 'infinitivo'], 'subjuntivo', 'Subjuntivo.']
]),

L(42, 'Vocabulario: discurso académico', [
  ['tesis', 'أطروحة'], ['hipótesis', 'فرضية'], ['metodología', 'منهجية'], ['corpus', 'مدونة'],
  ['análisis', 'تحليل'], ['argumento', 'حجة'], ['referencia', 'مرجع'], ['cita', 'اقتباس'],
  ['bibliografía', 'ببليوغرافيا'], ['fuente', 'مصدر']
], [
  ['الفرضية تحتاج إلى تحقق.', 'La hipótesis debe ser verificada.'],
  ['المنهجية واضحة.', 'La metodología es clara.'],
  ['المراجع موثوقة.', 'Las referencias son fiables.'],
  ['هذا الاقتباس من مصدر مهم.', 'Esta cita viene de una fuente importante.']
], [
  ['La ___ debe ser verificada.', ['hipótesis', 'cita', 'fuente'], 'hipótesis', 'الفرضية.'],
  ['La ___ es clara.', ['metodología', 'tesis', 'bibliografía'], 'metodología', 'المنهجية.'],
  ['« corpus » significa:', ['مدونة', 'أطروحة', 'مصدر'], 'مدونة', 'المدونة.'],
  ['« bibliografía » significa:', ['ببليوغرافيا', 'اقتباس', 'مرجع'], 'ببليوغرافيا', 'الببليوغرافيا.']
]),

L(43, 'Vocabulario: argumentación', [
  ['argumento', 'حجة'], ['contraargumento', 'حجة مضادة'], ['prueba', 'دليل'], ['ejemplo', 'مثال'],
  ['tesis', 'أطروحة'], ['antítesis', 'أطروحة مضادة'], ['síntesis', 'تركيب'], ['refutación', 'دحض'],
  ['convencer', 'يقنع'], ['persuadir', 'يقنع']
], [
  ['حجتي قوية.', 'Mi argumento es fuerte.'],
  ['أعطني مثالاً.', 'Dame un ejemplo.'],
  ['هذا دليل قاطع.', 'Esta es una prueba sólida.'],
  ['أريد أن أقنعك.', 'Quiero convencerte.']
], [
  ['Mi ___ es fuerte.', ['argumento', 'ejemplo', 'debate'], 'argumento', 'حجة.'],
  ['Dame un ___', ['ejemplo', 'argumento', 'prueba'], 'ejemplo', 'مثال.'],
  ['« refutación » significa:', ['دحض', 'اقتناع', 'حجة'], 'دحض', 'الدحض.'],
  ['« convencer » significa:', ['يقنع', 'يدحض', 'يناقش'], 'يقنع', 'يقنع.']
]),

L(44, 'Vocabulario: medio ambiente y clima', [
  ['cambio climático', 'تغير المناخ'], ['calentamiento global', 'الاحتباس الحراري'], ['efecto invernadero', 'تأثير الدفيئة'],
  ['huella de carbono', 'بصمة كربونية'], ['emisión', 'انبعاث'], ['sostenible', 'مستدام'],
  ['renovable', 'متجدد'], ['deforestación', 'إزالة الغابات'], ['ecosistema', 'نظام بيئي'], ['biodiversidad', 'تنوع حيوي']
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

L(45, 'Vocabulario: medicina y salud', [
  ['diagnóstico', 'تشخيص'], ['tratamiento', 'علاج'], ['síntoma', 'عَرَض'], ['patología', 'مرض'],
  ['prevención', 'وقاية'], ['vacunación', 'تلقيح'], ['epidemia', 'وباء'], ['pronóstico', 'إنذار'],
  ['receta', 'وصفة طبية'], ['terapia', 'علاج']
], [
  ['التشخيص مبكر.', 'El diagnóstico es precoz.'],
  ['العلاج فعال.', 'El tratamiento es eficaz.'],
  ['الوقاية أفضل من العلاج.', 'La prevención vale más que el tratamiento.'],
  ['الوباء انتشر.', 'La epidemia se ha propagado.']
], [
  ['El ___ es precoz.', ['diagnóstico', 'tratamiento', 'síntoma'], 'diagnóstico', 'التشخيص.'],
  ['El ___ es eficaz.', ['tratamiento', 'diagnóstico', 'pronóstico'], 'tratamiento', 'العلاج.'],
  ['« prevención » significa:', ['وقاية', 'علاج', 'تشخيص'], 'وقاية', 'الوقاية.'],
  ['« receta » significa:', ['وصفة طبية', 'تحليل', 'تشخيص'], 'وصفة طبية', 'الوصفة الطبية.']
]),

L(46, 'Vocabulario: tecnología e innovación', [
  ['innovación', 'ابتكار'], ['invento', 'اختراع'], ['avance', 'تقدم'], ['avance decisivo', 'اختراق'],
  ['prototipo', 'نموذج أولي'], ['patente', 'براءة اختراع'], ['investigación', 'بحث'], ['desarrollo', 'تطوير'],
  ['aplicación', 'تطبيق'], ['algoritmo', 'خوارزمية']
], [
  ['هذا ابتكار مهم.', 'Esta es una innovación importante.'],
  ['الاختراع مذهل.', 'El invento es asombroso.'],
  ['التقدم التكنولوجي سريع.', 'El avance tecnológico es rápido.'],
  ['سجلنا براءة اختراع.', 'Registramos una patente.']
], [
  ['Esta es una ___ importante.', ['innovación', 'patente', 'prototipo'], 'innovación', 'ابتكار.'],
  ['El ___ es asombroso.', ['invento', 'innovación', 'avance'], 'invento', 'اختراع.'],
  ['« patente » significa:', ['براءة اختراع', 'ابتكار', 'اختراق'], 'براءة اختراع', 'براءة الاختراع.'],
  ['« algoritmo » significa:', ['خوارزمية', 'تطبيق', 'برنامج'], 'خوارزمية', 'الخوارزمية.']
]),

L(47, 'Vocabulario: derecho y justicia', [
  ['ley', 'قانون'], ['tribunal', 'محكمة'], ['juez', 'قاضٍ'], ['abogado', 'محامٍ'],
  ['juicio', 'محاكمة'], ['veredicto', 'حكم'], ['sentencia', 'حكم'], ['prueba', 'دليل'],
  ['contrato', 'عقد'], ['jurisprudencia', 'اجتهاد قضائي']
], [
  ['القانون واضح.', 'La ley es clara.'],
  ['المحكمة أصدرت الحكم.', 'El tribunal dictó el veredicto.'],
  ['المحامي يدافع عن موكله.', 'El abogado defiende a su cliente.'],
  ['الدليل قوي.', 'La prueba es sólida.']
], [
  ['La ___ es clara.', ['ley', 'prueba', 'sentencia'], 'ley', 'القانون.'],
  ['El ___ dictó el veredicto.', ['tribunal', 'juez', 'abogado'], 'tribunal', 'المحكمة.'],
  ['« jurisprudencia » significa:', ['اجتهاد قضائي', 'قانون', 'محكمة'], 'اجتهاد قضائي', 'الاجتهاد القضائي.'],
  ['« veredicto » significa:', ['حكم', 'دليل', 'محاكمة'], 'حكم', 'الحكم.']
]),

L(48, 'Vocabulario: política y gobernanza', [
  ['gobierno', 'حكومة'], ['elección', 'انتخابات'], ['voto', 'تصويت'], ['parlamento', 'برلمان'],
  ['presidente', 'رئيس'], ['ministro', 'وزير'], ['política', 'سياسة'], ['democracia', 'ديمقراطية'],
  ['ciudadano', 'مواطن'], ['campaña', 'حملة']
], [
  ['الحكومة أعلنت سياسة جديدة.', 'El gobierno anunció una nueva política.'],
  ['الانتخابات الشهر القادم.', 'La elección es el mes próximo.'],
  ['الرئيس زار البلاد.', 'El presidente visitó el país.'],
  ['المواطنون يصوتون.', 'Los ciudadanos votan.']
], [
  ['El ___ anunció una nueva política.', ['gobierno', 'elección', 'voto'], 'gobierno', 'الحكومة.'],
  ['La ___ es el mes próximo.', ['elección', 'campaña', 'política'], 'elección', 'الانتخابات.'],
  ['« parlamento » significa:', ['برلمان', 'حكومة', 'وزير'], 'برلمان', 'البرلمان.'],
  ['« democracia » significa:', ['ديمقراطية', 'حكومة', 'سياسة'], 'ديمقراطية', 'الديمقراطية.']
]),

L(49, 'Vocabulario: economía y finanzas', [
  ['economía', 'اقتصاد'], ['mercado', 'سوق'], ['oferta', 'عرض'], ['demanda', 'طلب'],
  ['inflación', 'تضخم'], ['crecimiento', 'نمو'], ['importación', 'استيراد'], ['exportación', 'تصدير'],
  ['presupuesto', 'ميزانية'], ['inversión', 'استثمار']
], [
  ['الاقتصاد ينمو.', 'La economía crece.'],
  ['العرض والطلب مهمان.', 'La oferta y la demanda son importantes.'],
  ['التضخم ارتفع.', 'La inflación ha aumentado.'],
  ['الصادرات زادت.', 'Las exportaciones han aumentado.']
], [
  ['La ___ crece.', ['economía', 'oferta', 'inflación'], 'economía', 'الاقتصاد.'],
  ['La oferta y la ___ son importantes.', ['demanda', 'inflación', 'crecimiento'], 'demanda', 'الطلب.'],
  ['« inflación » significa:', ['تضخم', 'نمو', 'سوق'], 'تضخم', 'التضخم.'],
  ['« inversión » significa:', ['استثمار', 'تصدير', 'نمو'], 'استثمار', 'الاستثمار.']
]),

L(50, 'Vocabulario: empresa y management', [
  ['empresa', 'شركة'], ['sociedad', 'شركة'], ['cliente', 'عميل'], ['proveedor', 'مورد'],
  ['socio', 'شريك'], ['contrato', 'عقد'], ['facturación', 'رقم الأعمال'], ['beneficio', 'ربح'],
  ['gestión', 'إدارة'], ['estrategia', 'استراتيجية']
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
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_ES_C1.push(

L(51, 'Vocabulario: cultura y artes', [
  ['cultura', 'ثقافة'], ['arte', 'فن'], ['patrimonio', 'تراث'], ['tradición', 'تقليد'],
  ['costumbre', 'عرف'], ['folclore', 'فلكلور'], ['generación', 'جيل'], ['ceremonia', 'حفل'],
  ['festival', 'مهرجان'], ['ritual', 'طقس']
], [
  ['الثقافة العربية غنية.', 'La cultura árabe es rica.'],
  ['هذا تقليد قديم.', 'Esta es una vieja tradición.'],
  ['التراث مهم.', 'El patrimonio es importante.'],
  ['نحتفل بالمهرجان.', 'Celebramos el festival.']
], [
  ['La ___ es rica.', ['cultura', 'costumbre', 'ritual'], 'cultura', 'الثقافة.'],
  ['Esta es una vieja ___', ['tradición', 'patrimonio', 'festival'], 'tradición', 'التقليد.'],
  ['« patrimonio » significa:', ['تراث', 'ثقافة', 'تقليد'], 'تراث', 'التراث.'],
  ['« ritual » significa:', ['طقس', 'مهرجان', 'عرف'], 'طقس', 'الطقس.']
]),

L(52, 'Vocabulario: historia', [
  ['historia', 'تاريخ'], ['acontecimiento', 'حدث'], ['época', 'عصر'], ['revolución', 'ثورة'],
  ['imperio', 'إمبراطورية'], ['civilización', 'حضارة'], ['siglo', 'قرن'], ['arqueología', 'علم الآثار'],
  ['artefacto', 'قطعة أثرية'], ['historiador', 'مؤرخ']
], [
  ['التاريخ مهم.', 'La historia es importante.'],
  ['الثورة غيرت العالم.', 'La revolución cambió el mundo.'],
  ['الإمبراطورية الرومانية كبيرة.', 'El Imperio Romano era grande.'],
  ['علم الآثار يكتشف الماضي.', 'La arqueología descubre el pasado.']
], [
  ['La ___ es importante.', ['historia', 'época', 'revolución'], 'historia', 'التاريخ.'],
  ['La ___ cambió el mundo.', ['revolución', 'historia', 'civilización'], 'revolución', 'الثورة.'],
  ['« imperio » significa:', ['إمبراطورية', 'ثورة', 'قرن'], 'إمبراطورية', 'الإمبراطورية.'],
  ['« artefacto » significa:', ['قطعة أثرية', 'حضارة', 'قرن'], 'قطعة أثرية', 'القطعة الأثرية.']
]),

L(53, 'Vocabulario: sociedad y sociología', [
  ['sociedad', 'مجتمع'], ['desigualdad', 'عدم مساواة'], ['pobreza', 'فقر'], ['discriminación', 'تمييز'],
  ['diversidad', 'تنوع'], ['inclusión', 'شمول'], ['justicia', 'عدالة'], ['caridad', 'عمل خيري'],
  ['bienestar', 'رفاهية'], ['derechos humanos', 'حقوق الإنسان']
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

L(54, 'Vocabulario: psicología', [
  ['psicología', 'علم النفس'], ['estrés', 'توتر'], ['ansiedad', 'قلق'], ['depresión', 'اكتئاب'],
  ['terapia', 'علاج'], ['meditación', 'تأمل'], ['bienestar', 'رفاهية'], ['equilibrio', 'توازن'],
  ['emoción', 'عاطفة'], ['comportamiento', 'سلوك']
], [
  ['أعاني من التوتر.', 'Sufro de estrés.'],
  ['أحتاج للاسترخاء.', 'Necesito relajarme.'],
  ['التأمل يساعد.', 'La meditación ayuda.'],
  ['الصحة النفسية مهمة.', 'La salud mental es importante.']
], [
  ['Sufro de ___', ['estrés', 'meditación', 'terapia'], 'estrés', 'التوتر.'],
  ['La ___ ayuda.', ['meditación', 'ansiedad', 'depresión'], 'meditación', 'التأمل.'],
  ['« ansiedad » significa:', ['قلق', 'توتر', 'اكتئاب'], 'قلق', 'القلق.'],
  ['« comportamiento » significa:', ['سلوك', 'عاطفة', 'توازن'], 'سلوك', 'السلوك.']
]),

L(55, 'Vocabulario: filosofía', [
  ['filosofía', 'فلسفة'], ['ética', 'أخلاق'], ['moral', 'أخلاق'], ['verdad', 'حقيقة'],
  ['libertad', 'حرية'], ['conciencia', 'وعي'], ['razón', 'عقل'], ['existencia', 'وجود'],
  ['metafísica', 'ميتافيزيقا'], ['dialéctica', 'جدل']
], [
  ['الفلسفة تطرح أسئلة.', 'La filosofía plantea preguntas.'],
  ['الأخلاق مهمة.', 'La ética es importante.'],
  ['الحقيقة نسبية.', 'La verdad es relativa.'],
  ['الحرية أساسية.', 'La libertad es esencial.']
], [
  ['La ___ plantea preguntas.', ['filosofía', 'ética', 'moral'], 'filosofía', 'الفلسفة.'],
  ['La ___ es importante.', ['ética', 'filosofía', 'verdad'], 'ética', 'الأخلاق.'],
  ['« conciencia » significa:', ['وعي', 'عقل', 'وجود'], 'وعي', 'الوعي.'],
  ['« dialéctica » significa:', ['جدل', 'حرية', 'حقيقة'], 'جدل', 'الجدل.']
]),

L(56, 'Vocabulario: lingüística', [
  ['lingüística', 'لسانيات'], ['lengua', 'لغة'], ['lenguaje', 'لغة'], ['gramática', 'نحو'],
  ['sintaxis', 'تركيب'], ['morfología', 'صرف'], ['semántica', 'دلالة'], ['pragmática', 'تداولية'],
  ['dialecto', 'لهجة'], ['acento', 'لكنة']
], [
  ['اللسانيات علم مهم.', 'La lingüística es una ciencia importante.'],
  ['النحو ضروري.', 'La gramática es necesaria.'],
  ['الدلالة تدرس المعنى.', 'La semántica estudia el significado.'],
  ['اللهجة تختلف.', 'El dialecto varía.']
], [
  ['La ___ es una ciencia importante.', ['lingüística', 'gramática', 'sintaxis'], 'lingüística', 'اللسانيات.'],
  ['La ___ es necesaria.', ['gramática', 'lingüística', 'semántica'], 'gramática', 'النحو.'],
  ['« semántica » significa:', ['دلالة', 'تركيب', 'صرف'], 'دلالة', 'الدلالة.'],
  ['« dialecto » significa:', ['لهجة', 'لغة', 'لكنة'], 'لهجة', 'اللهجة.']
]),

L(57, 'Vocabulario: ciencias', [
  ['ciencia', 'علم'], ['investigación', 'بحث'], ['experimento', 'تجربة'], ['hipótesis', 'فرضية'],
  ['teoría', 'نظرية'], ['descubrimiento', 'اكتشاف'], ['datos', 'بيانات'], ['laboratorio', 'مختبر'],
  ['análisis', 'تحليل'], ['resultados', 'نتائج']
], [
  ['نجري بحثاً.', 'Hacemos investigación.'],
  ['التجربة نجحت.', 'El experimento ha tenido éxito.'],
  ['النظرية مثبتة.', 'La teoría está probada.'],
  ['الاكتشاف مذهل.', 'El descubrimiento es asombroso.']
], [
  ['Hacemos ___', ['investigación', 'teoría', 'descubrimiento'], 'investigación', 'بحث.'],
  ['El ___ ha tenido éxito.', ['experimento', 'hipótesis', 'datos'], 'experimento', 'تجربة.'],
  ['« hipótesis » significa:', ['فرضية', 'نظرية', 'دليل'], 'فرضية', 'الفرضية.'],
  ['« resultados » significa:', ['نتائج', 'بيانات', 'تحليل'], 'نتائج', 'النتائج.']
]),

L(58, 'Vocabulario: medios e información', [
  ['titular', 'عنوان رئيسي'], ['periodista', 'صحفي'], ['emisión', 'بث'], ['medios', 'إعلام'],
  ['cobertura', 'تغطية'], ['última hora', 'خبر عاجل'], ['fuente', 'مصدر'], ['entrevista', 'مقابلة'],
  ['artículo', 'مقال'], ['editorial', 'مقال افتتاحي']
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

L(59, 'Vocabulario: educación', [
  ['educación', 'تعليم'], ['enseñanza', 'تعليم'], ['pedagogía', 'بيداغوجيا'], ['aprendizaje', 'تعلّم'],
  ['currículo', 'منهج'], ['diploma', 'شهادة'], ['universidad', 'جامعة'], ['investigación', 'بحث'],
  ['evaluación', 'تقييم'], ['formación', 'تدريب']
], [
  ['التعليم مهم.', 'La educación es importante.'],
  ['المنهج صعب.', 'El currículo es difícil.'],
  ['حصلت على شهادة.', 'Obtuve un diploma.'],
  ['التقييم ضروري.', 'La evaluación es necesaria.']
], [
  ['La ___ es importante.', ['educación', 'evaluación', 'formación'], 'educación', 'التعليم.'],
  ['El ___ es difícil.', ['currículo', 'diploma', 'aprendizaje'], 'currículo', 'المنهج.'],
  ['« aprendizaje » significa:', ['تعلّم', 'تعليم', 'تقييم'], 'تعلّم', 'التعلم.'],
  ['« evaluación » significa:', ['تقييم', 'تدريب', 'شهادة'], 'تقييم', 'التقييم.']
]),

L(60, 'Vocabulario: turismo', [
  ['turismo', 'سياحة'], ['viaje', 'رحلة'], ['destino', 'وجهة'], ['itinerario', 'مسار'],
  ['alojamiento', 'إقامة'], ['recuerdo', 'تذكار'], ['atracción turística', 'معلم سياحي'], ['viaje organizado', 'رحلة منظمة'],
  ['cocina local', 'مأكولات محلية'], ['seguro de viaje', 'تأمين سفر']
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
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_ES_C1.push(

L(61, 'Vocabulario: deportes', [
  ['atleta', 'رياضي'], ['campeonato', 'بطولة'], ['torneo', 'دورة'], ['árbitro', 'حكم'],
  ['espectador', 'متفرج'], ['puntuación', 'نتيجة'], ['entrenador', 'مدرب'], ['compañero de equipo', 'زميل فريق'],
  ['adversario', 'خصم'], ['medalla', 'ميدالية']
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
]),

L(62, 'Vocabulario: gastronomía', [
  ['receta', 'وصفة'], ['ingrediente', 'مكوّن'], ['cocina', 'مطبخ / طعام'], ['asar', 'يشوي'],
  ['hornear', 'يحمّر'], ['hervir', 'يغلي'], ['freír', 'يقلي'], ['cocer al horno', 'يخبز'],
  ['condimento', 'توابل'], ['delicioso', 'لذيذ']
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

L(63, 'Vocabulario: moda y diseño', [
  ['moda', 'موضة'], ['estilo', 'نمط'], ['tendencia', 'اتجاه'], ['elegante', 'أنيق'],
  ['formal', 'رسمي'], ['informal', 'غير رسمي'], ['accesorio', 'إكسسوار'], ['talla', 'مقاس'],
  ['diseñador', 'مصمم'], ['desfile', 'عرض أزياء']
], [
  ['الموضة تتغير.', 'La moda cambia.'],
  ['هذا النمط رائج.', 'Este estilo está de moda.'],
  ['هو أنيق.', 'Es elegante.'],
  ['أحتاج إكسسوار.', 'Necesito un accesorio.']
], [
  ['La ___ cambia.', ['moda', 'talla', 'tendencia'], 'moda', 'الموضة.'],
  ['Este ___ está de moda.', ['estilo', 'diseñador', 'desfile'], 'estilo', 'النمط.'],
  ['« desfile » significa:', ['عرض أزياء', 'مصمم', 'موضة'], 'عرض أزياء', 'عرض الأزياء.'],
  ['« accesorio » significa:', ['إكسسوار', 'زي', 'موضة'], 'إكسسوار', 'الإكسسوار.']
]),

L(64, 'Vocabulario: arquitectura', [
  ['arquitectura', 'عمارة'], ['edificio', 'مبنى'], ['monumento', 'معلم'], ['puente', 'جسر'],
  ['estructura', 'هيكل'], ['fachada', 'واجهة'], ['urbanismo', 'تخطيط عمراني'], ['patrimonio', 'تراث'],
  ['diseño', 'تصميم'], ['maqueta', 'مجسم']
], [
  ['العمارة مهمة.', 'La arquitectura es importante.'],
  ['المبنى جميل.', 'El edificio es bonito.'],
  ['الجسر طويل.', 'El puente es largo.'],
  ['الواجهة رائعة.', 'La fachada es magnífica.']
], [
  ['La ___ es importante.', ['arquitectura', 'edificio', 'estructura'], 'arquitectura', 'العمارة.'],
  ['El ___ es bonito.', ['edificio', 'puente', 'diseño'], 'edificio', 'المبنى.'],
  ['« fachada » significa:', ['واجهة', 'هيكل', 'جسر'], 'واجهة', 'الواجهة.'],
  ['« urbanismo » significa:', ['تخطيط عمراني', 'عمارة', 'تراث'], 'تخطيط عمراني', 'التخطيط العمراني.']
]),

L(65, 'Vocabulario: cine', [
  ['película', 'فيلم'], ['cine', 'سينما'], ['actor', 'ممثل'], ['director', 'مخرج'],
  ['trama', 'حبكة'], ['personaje', 'شخصية'], ['secuela', 'جزء ثانٍ'], ['tráiler', 'إعلان']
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

L(66, 'Vocabulario: música', [
  ['canción', 'أغنية'], ['cantante', 'مغنٍ'], ['banda', 'فرقة'], ['concierto', 'حفل'],
  ['letra', 'كلمات الأغنية'], ['instrumento', 'آلة موسيقية'], ['álbum', 'ألبوم'], ['melodía', 'لحن']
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

L(67, 'Vocabulario: teatro', [
  ['teatro', 'مسرح'], ['obra', 'مسرحية'], ['escenario', 'خشبة'], ['actor', 'ممثل'],
  ['director de escena', 'مخرج مسرحي'], ['diálogo', 'حوار'], ['telón', 'ستارة'], ['público', 'جمهور'],
  ['tragedia', 'مأساة'], ['comedia', 'كوميديا']
], [
  ['المسرح قديم.', 'El teatro es antiguo.'],
  ['المسرحية رائعة.', 'La obra es magnífica.'],
  ['المخرج مشهور.', 'El director de escena es famoso.'],
  ['الجمهور يصفق.', 'El público aplaude.']
], [
  ['El ___ es antiguo.', ['teatro', 'actor', 'telón'], 'teatro', 'المسرح.'],
  ['La ___ es magnífica.', ['obra', 'escenario', 'diálogo'], 'obra', 'المسرحية.'],
  ['« director de escena » significa:', ['مخرج مسرحي', 'ممثل', 'جمهور'], 'مخرج مسرحي', 'المخرج المسرحي.'],
  ['« comedia » significa:', ['كوميديا', 'مأساة', 'مسرح'], 'كوميديا', 'الكوميديا.']
]),

L(68, 'Vocabulario: periodismo', [
  ['periodismo', 'صحافة'], ['prensa', 'صحافة'], ['reportaje', 'تقرير'], ['investigación', 'تحقيق'],
  ['entrevista', 'مقابلة'], ['artículo', 'مقال'], ['titular', 'عنوان'], ['editorial', 'مقال افتتاحي'],
  ['fuente', 'مصدر'], ['redacción', 'تحرير']
], [
  ['الصحافة مهمة.', 'El periodismo es importante.'],
  ['قرأت التقرير.', 'Leí el reportaje.'],
  ['أجريت مقابلة.', 'Hice una entrevista.'],
  ['المصدر موثوق.', 'La fuente es fiable.']
], [
  ['El ___ es importante.', ['periodismo', 'reportaje', 'titular'], 'periodismo', 'الصحافة.'],
  ['Leí el ___', ['reportaje', 'periodismo', 'editorial'], 'reportaje', 'التقرير.'],
  ['« investigación » significa:', ['تحقيق', 'تقرير', 'مقابلة'], 'تحقيق', 'التحقيق.'],
  ['« redacción » significa:', ['تحرير', 'صحافة', 'مقال'], 'تحرير', 'التحرير.']
]),

L(69, 'Vocabulario: literatura', [
  ['literatura', 'أدب'], ['novela', 'رواية'], ['poesía', 'شعر'], ['autor', 'مؤلف'],
  ['trama', 'حبكة'], ['personaje', 'شخصية'], ['ficción', 'خيال'], ['no ficción', 'غير خيالي'],
  ['biografía', 'سيرة'], ['autobiografía', 'سيرة ذاتية'], ['superventas', 'الأكثر مبيعاً']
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

L(70, 'Vocabulario: poesía', [
  ['poesía', 'شعر'], ['poema', 'قصيدة'], ['verso', 'بيت'], ['estrofa', 'مقطع'],
  ['rima', 'قافية'], ['ritmo', 'إيقاع'], ['metáfora', 'استعارة'], ['imagen', 'صورة'],
  ['poeta', 'شاعر'], ['lirismo', 'غنائية']
], [
  ['الشعر جميل.', 'La poesía es bella.'],
  ['القصيدة مؤثرة.', 'El poema es conmovedor.'],
  ['القافية جميلة.', 'La rima es bella.'],
  ['الشاعر مشهور.', 'El poeta es famoso.']
], [
  ['La ___ es bella.', ['poesía', 'rima', 'estrofa'], 'poesía', 'الشعر.'],
  ['El ___ es conmovedor.', ['poema', 'verso', 'poeta'], 'poema', 'القصيدة.'],
  ['« rima » significa:', ['قافية', 'إيقاع', 'بيت'], 'قافية', 'القافية.'],
  ['« metáfora » significa:', ['استعارة', 'قافية', 'إيقاع'], 'استعارة', 'الاستعارة.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_ES_C1.push(

L(71, 'Vocabulario: traducción', [
  ['traducción', 'ترجمة'], ['traductor', 'مترجم'], ['intérprete', 'مترجم شفهي'], ['lengua fuente', 'لغة المصدر'],
  ['lengua meta', 'لغة الهدف'], ['fidelidad', 'أمانة'], ['adaptación', 'تكييف'], ['matiz', 'فارق دقيق'],
  ['contexto', 'سياق'], ['término', 'مصطلح']
], [
  ['الترجمة صعبة.', 'La traducción es difícil.'],
  ['أحتاج مترجماً.', 'Necesito un intérprete.'],
  ['السياق مهم.', 'El contexto es importante.'],
  ['هذا المصطلح صعب.', 'Este término es difícil.']
], [
  ['La ___ es difícil.', ['traducción', 'intérprete', 'matiz'], 'traducción', 'الترجمة.'],
  ['El ___ es importante.', ['contexto', 'término', 'traductor'], 'contexto', 'السياق.'],
  ['« fidelidad » significa:', ['أمانة', 'تكييف', 'سياق'], 'أمانة', 'الأمانة.'],
  ['« matiz » significa:', ['فارق دقيق', 'سياق', 'مصطلح'], 'فارق دقيق', 'الفارق الدقيق.']
]),

L(72, 'Vocabulario: diplomacia', [
  ['diplomacia', 'دبلوماسية'], ['embajador', 'سفير'], ['embajada', 'سفارة'], ['tratado', 'معاهدة'],
  ['negociación', 'تفاوض'], ['acuerdo', 'اتفاق'], ['alianza', 'تحالف'], ['conflicto', 'صراع'],
  ['mediación', 'وساطة'], ['sanción', 'عقوبة']
], [
  ['الدبلوماسية مهمة.', 'La diplomacia es importante.'],
  ['السفير وصل.', 'El embajador llegó.'],
  ['وقعنا معاهدة.', 'Firmamos un tratado.'],
  ['نحتاج إلى وساطة.', 'Necesitamos una mediación.']
], [
  ['La ___ es importante.', ['diplomacia', 'embajada', 'alianza'], 'diplomacia', 'الدبلوماسية.'],
  ['El ___ llegó.', ['embajador', 'embajada', 'acuerdo'], 'embajador', 'السفير.'],
  ['« tratado » significa:', ['معاهدة', 'اتفاق', 'تحالف'], 'معاهدة', 'المعاهدة.'],
  ['« mediación » significa:', ['وساطة', 'عقوبة', 'تحالف'], 'وساطة', 'الوساطة.']
]),

L(73, 'Vocabulario: relaciones internacionales', [
  ['relaciones internacionales', 'علاقات دولية'], ['geopolítica', 'جغرافيا سياسية'], ['soberanía', 'سيادة'],
  ['frontera', 'حدود'], ['cooperación', 'تعاون'], ['organizaciones internacionales', 'منظمات دولية'],
  ['ONU', 'الأمم المتحدة'], ['sanción', 'عقوبة'], ['ayuda humanitaria', 'مساعدة إنسانية'], ['derecho internacional', 'قانون دولي']
], [
  ['العلاقات الدولية معقدة.', 'Las relaciones internacionales son complejas.'],
  ['السيادة مهمة.', 'La soberanía es importante.'],
  ['التعاون ضروري.', 'La cooperación es necesaria.'],
  ['الأمم المتحدة تتدخل.', 'La ONU interviene.']
], [
  ['Las relaciones ___ son complejas.', ['internacionales', 'soberanía', 'frontera'], 'internacionales', 'الدولية.'],
  ['La ___ es importante.', ['soberanía', 'cooperación', 'frontera'], 'soberanía', 'السيادة.'],
  ['« cooperación » significa:', ['تعاون', 'سيادة', 'حدود'], 'تعاون', 'التعاون.'],
  ['« ayuda humanitaria » significa:', ['مساعدة إنسانية', 'سيادة', 'قانون'], 'مساعدة إنسانية', 'المساعدة الإنسانية.']
]),

L(74, 'Vocabulario: inmigración y diversidad', [
  ['inmigración', 'هجرة'], ['inmigrante', 'مهاجر'], ['integración', 'اندماج'], ['cultura', 'ثقافة'],
  ['lengua', 'لغة'], ['identidad', 'هوية'], ['tolerancia', 'تسامح'], ['prejuicio', 'تحيز'],
  ['multiculturalismo', 'تعدد ثقافي'], ['exilio', 'منفى']
], [
  ['الهجرة موضوع مهم.', 'La inmigración es un tema importante.'],
  ['الاندماج ضروري.', 'La integración es necesaria.'],
  ['الثقافة تتغير.', 'La cultura cambia.'],
  ['التسامح مهم.', 'La tolerancia es importante.']
], [
  ['La ___ es un tema importante.', ['inmigración', 'integración', 'identidad'], 'inmigración', 'الهجرة.'],
  ['La ___ es necesaria.', ['integración', 'inmigración', 'tolerancia'], 'integración', 'الاندماج.'],
  ['« prejuicio » significa:', ['تحيز', 'تسامح', 'هوية'], 'تحيز', 'التحيز.'],
  ['« exilio » significa:', ['منفى', 'تسامح', 'هجرة'], 'منفى', 'المنفى.']
]),

L(75, 'Vocabulario: derechos humanos', [
  ['derechos humanos', 'حقوق الإنسان'], ['libertad', 'حرية'], ['igualdad', 'مساواة'], ['dignidad', 'كرامة'],
  ['justicia', 'عدالة'], ['protección', 'حماية'], ['declaración', 'إعلان'], ['convención', 'اتفاقية'],
  ['violación', 'انتهاك'], ['compromiso', 'التزام']
], [
  ['حقوق الإنسان أساسية.', 'Los derechos humanos son fundamentales.'],
  ['الحرية مهمة.', 'La libertad es importante.'],
  ['الكرامة لا تُمس.', 'La dignidad es inalienable.'],
  ['هذا انتهاك لحقوق الإنسان.', 'Esto es una violación de los derechos humanos.']
], [
  ['Los derechos ___ son fundamentales.', ['humanos', 'libertad', 'dignidad'], 'humanos', 'الإنسان.'],
  ['La ___ es importante.', ['libertad', 'violación', 'convención'], 'libertad', 'الحرية.'],
  ['« dignidad » significa:', ['كرامة', 'حرية', 'عدالة'], 'كرامة', 'الكرامة.'],
  ['« violación » significa:', ['انتهاك', 'حماية', 'التزام'], 'انتهاك', 'الانتهاك.']
]),

L(76, 'Vocabulario: ética', [
  ['ética', 'أخلاق'], ['moral', 'أخلاق'], ['valor', 'قيمة'], ['principio', 'مبدأ'],
  ['responsabilidad', 'مسؤولية'], ['integridad', 'نزاهة'], ['honestidad', 'صدق'], ['justo', 'عادل'],
  ['injusto', 'ظالم'], ['dilema', 'معضلة']
], [
  ['الأخلاق مهمة.', 'La ética es importante.'],
  ['القيم أساسية.', 'Los valores son fundamentales.'],
  ['المسؤولية كبيرة.', 'La responsabilidad es grande.'],
  ['هذه معضلة أخلاقية.', 'Este es un dilema ético.']
], [
  ['La ___ es importante.', ['ética', 'valor', 'dilema'], 'ética', 'الأخلاق.'],
  ['Los ___ son fundamentales.', ['valores', 'principios', 'dilemas'], 'valores', 'القيم.'],
  ['« responsabilidad » significa:', ['مسؤولية', 'نزاهة', 'صدق'], 'مسؤولية', 'المسؤولية.'],
  ['« dilema » significa:', ['معضلة', 'قيمة', 'مبدأ'], 'معضلة', 'المعضلة.']
]),

L(77, 'Vocabulario: religión', [
  ['religión', 'دين'], ['fe', 'إيمان'], ['creencia', 'معتقد'], ['dios', 'إله'],
  ['oración', 'صلاة'], ['ritual', 'طقس'], ['sagrado', 'مقدس'], ['espiritual', 'روحاني'],
  ['comunidad', 'مجتمع ديني'], ['tolerancia', 'تسامح']
], [
  ['الدين مهم.', 'La religión es importante.'],
  ['الإيمان شخصي.', 'La fe es personal.'],
  ['الصلاة مهمة.', 'La oración es importante.'],
  ['التسامح الديني ضروري.', 'La tolerancia religiosa es necesaria.']
], [
  ['La ___ es importante.', ['religión', 'oración', 'creencia'], 'religión', 'الدين.'],
  ['La ___ es personal.', ['fe', 'oración', 'comunidad'], 'fe', 'الإيمان.'],
  ['« sagrado » significa:', ['مقدس', 'روحاني', 'ديني'], 'مقدس', 'المقدس.'],
  ['« espiritualidad » significa:', ['روحانية', 'دين', 'إيمان'], 'روحانية', 'الروحانية.']
]),

L(78, 'Vocabulario: ideología', [
  ['ideología', 'أيديولوجيا'], ['doctrina', 'مذهب'], ['teoría', 'نظرية'], ['movimiento', 'حركة'],
  ['partido', 'حزب'], ['opinión', 'رأي'], ['creencia', 'معتقد'], ['valores', 'قيم'],
  ['compromiso', 'التزام'], ['militancia', 'نضال']
], [
  ['الأيديولوجيا تؤثر على السياسة.', 'La ideología influye en la política.'],
  ['هذه الحركة مهمة.', 'Este movimiento es importante.'],
  ['الحزب لديه رأي.', 'El partido tiene una opinión.'],
  ['الالتزام ضروري.', 'El compromiso es necesario.']
], [
  ['La ___ influye en la política.', ['ideología', 'doctrina', 'partido'], 'ideología', 'الأيديولوجيا.'],
  ['Este ___ es importante.', ['movimiento', 'partido', 'compromiso'], 'movimiento', 'الحركة.'],
  ['« doctrina » significa:', ['مذهب', 'حركة', 'رأي'], 'مذهب', 'المذهب.'],
  ['« militancia » significa:', ['نضال', 'التزام', 'حركة'], 'نضال', 'النضال.']
]),

L(79, 'Vocabulario: retórica', [
  ['retórica', 'بلاغة'], ['discurso', 'خطاب'], ['argumento', 'حجة'], ['figura literaria', 'صورة بلاغية'],
  ['metáfora', 'استعارة'], ['comparación', 'تشبيه'], ['hipérbole', 'مبالغة'], ['ironía', 'سخرية'],
  ['persuasión', 'إقناع'], ['elocuencia', 'فصاحة']
], [
  ['البلاغة فن.', 'La retórica es un arte.'],
  ['الخطاب مؤثر.', 'El discurso es conmovedor.'],
  ['الاستعارة جميلة.', 'La metáfora es bella.'],
  ['المبالغة واضحة.', 'La hipérbole es evidente.']
], [
  ['La ___ es un arte.', ['retórica', 'persuasión', 'elocuencia'], 'retórica', 'البلاغة.'],
  ['El ___ es conmovedor.', ['discurso', 'argumento', 'estilo'], 'discurso', 'الخطاب.'],
  ['« metáfora » significa:', ['استعارة', 'تشبيه', 'مبالغة'], 'استعارة', 'الاستعارة.'],
  ['« elocuencia » significa:', ['فصاحة', 'بلاغة', 'إقناع'], 'فصاحة', 'الفصاحة.']
]),

L(80, 'Vocabulario: persuasión', [
  ['persuasión', 'إقناع'], ['convencer', 'يقنع'], ['argumento', 'حجة'], ['prueba', 'دليل'],
  ['ejemplo', 'مثال'], ['llamada', 'نداء'], ['emoción', 'عاطفة'], ['lógica', 'منطق'],
  ['autoridad', 'سلطة'], ['credibilidad', 'مصداقية']
], [
  ['الإقناع مهم.', 'La persuasión es importante.'],
  ['أريد أن أقنعك.', 'Quiero convencerte.'],
  ['حجتي قوية.', 'Mi argumento es fuerte.'],
  ['المصداقية أساسية.', 'La credibilidad es esencial.']
], [
  ['La ___ es importante.', ['persuasión', 'lógica', 'credibilidad'], 'persuasión', 'الإقناع.'],
  ['Quiero ___te.', ['convencer', 'persuadir', 'argumentar'], 'convencer', 'يقنع.'],
  ['« credibilidad » significa:', ['مصداقية', 'سلطة', 'منطق'], 'مصداقية', 'المصداقية.'],
  ['« llamada » significa:', ['نداء', 'حجة', 'دليل'], 'نداء', 'النداء.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_ES_C1.push(

L(81, 'Vocabulario: negociación', [
  ['negociación', 'تفاوض'], ['oferta', 'عرض'], ['contraoferta', 'عرض مضاد'], ['compromiso', 'حل وسط'],
  ['concesión', 'تنازل'], ['acuerdo', 'اتفاق'], ['rechazar', 'يرفض'], ['aceptar', 'يقبل'],
  ['estrategia', 'استراتيجية'], ['objetivo', 'هدف']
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
]),

L(82, 'Vocabulario: liderazgo', [
  ['liderazgo', 'قيادة'], ['líder', 'قائد'], ['equipo', 'فريق'], ['motivación', 'تحفيز'],
  ['decisión', 'قرار'], ['responsabilidad', 'مسؤولية'], ['visión', 'رؤية'], ['estrategia', 'استراتيجية'],
  ['comunicación', 'تواصل'], ['confianza', 'ثقة']
], [
  ['القيادة مهمة.', 'El liderazgo es importante.'],
  ['القائد ملهم.', 'El líder es inspirador.'],
  ['الفريق متحمس.', 'El equipo está motivado.'],
  ['الثقة أساسية.', 'La confianza es esencial.']
], [
  ['El ___ es importante.', ['liderazgo', 'líder', 'equipo'], 'liderazgo', 'القيادة.'],
  ['El ___ es inspirador.', ['líder', 'liderazgo', 'equipo'], 'líder', 'القائد.'],
  ['« visión » significa:', ['رؤية', 'قرار', 'ثقة'], 'رؤية', 'الرؤية.'],
  ['« motivación » significa:', ['تحفيز', 'قيادة', 'تواصل'], 'تحفيز', 'التحفيز.']
]),

L(83, 'Vocabulario: emprendimiento', [
  ['emprendimiento', 'ريادة أعمال'], ['emprendedor', 'رائد أعمال'], ['startup', 'شركة ناشئة'], ['innovación', 'ابتكار'],
  ['inversión', 'استثمار'], ['riesgo', 'مخاطرة'], ['oportunidad', 'فرصة'], ['plan de negocios', 'خطة عمل'],
  ['financiación', 'تمويل'], ['crecimiento', 'نمو']
], [
  ['ريادة الأعمال مهمة.', 'El emprendimiento es importante.'],
  ['رائد الأعمال يخاطر.', 'El emprendedor asume riesgos.'],
  ['الشركة الناشئة تبتكر.', 'La startup innova.'],
  ['نحتاج إلى تمويل.', 'Necesitamos financiación.']
], [
  ['El ___ es importante.', ['emprendimiento', 'emprendedor', 'startup'], 'emprendimiento', 'ريادة الأعمال.'],
  ['El ___ asume riesgos.', ['emprendedor', 'emprendimiento', 'innovación'], 'emprendedor', 'رائد الأعمال.'],
  ['« financiación » significa:', ['تمويل', 'استثمار', 'نمو'], 'تمويل', 'التمويل.'],
  ['« riesgo » significa:', ['مخاطرة', 'فرصة', 'نمو'], 'مخاطرة', 'المخاطرة.']
]),

L(84, 'Vocabulario: marketing', [
  ['marketing', 'تسويق'], ['publicidad', 'إعلان'], ['campaña', 'حملة'], ['eslogan', 'شعار'],
  ['público objetivo', 'جمهور مستهدف'], ['valla publicitaria', 'لوحة إعلانية'], ['patrocinador', 'راعٍ'], ['promocionar', 'يروّج'],
  ['notoriedad', 'شهرة'], ['marca', 'ماركة']
], [
  ['التسويق مهم.', 'El marketing es importante.'],
  ['الإعلان مشهور.', 'La publicidad es famosa.'],
  ['الحملة الإعلانية ناجحة.', 'La campaña publicitaria es exitosa.'],
  ['الجمهور المستهدف شباب.', 'El público objetivo es joven.']
], [
  ['El ___ es importante.', ['marketing', 'eslogan', 'patrocinador'], 'marketing', 'التسويق.'],
  ['La ___ es famosa.', ['publicidad', 'campaña', 'marca'], 'publicidad', 'الإعلان.'],
  ['« público objetivo » significa:', ['الجمهور المستهدف', 'الراعي', 'الشعار'], 'الجمهور المستهدف', 'الجمهور المستهدف.'],
  ['« marca » significa:', ['ماركة', 'شعار', 'إعلان'], 'ماركة', 'الماركة.']
]),

L(85, 'Vocabulario: comunicación', [
  ['comunicación', 'تواصل'], ['mensaje', 'رسالة'], ['destinatario', 'مستلم'], ['remitente', 'مرسل'],
  ['retorno', 'رد'], ['intercambio', 'تبادل'], ['claro', 'واضح'], ['preciso', 'دقيق']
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

L(86, 'Vocabulario: networking', [
  ['networking', 'بناء شبكات'], ['red', 'شبكة'], ['contacto', 'جهة اتصال'], ['relación', 'علاقة'],
  ['socio', 'شريك'], ['colaboración', 'تعاون'], ['encuentro', 'لقاء'], ['intercambio', 'تبادل'],
  ['oportunidad', 'فرصة'], ['profesional', 'مهني']
], [
  ['بناء الشبكات مهم.', 'El networking es importante.'],
  ['لدي شبكة واسعة.', 'Tengo una amplia red.'],
  ['أحتاج إلى جهة اتصال.', 'Necesito un contacto.'],
  ['هذا لقاء مهني.', 'Este es un encuentro profesional.']
], [
  ['El ___ es importante.', ['networking', 'red', 'contacto'], 'networking', 'بناء الشبكات.'],
  ['Tengo una amplia ___', ['red', 'networking', 'contacto'], 'red', 'شبكة.'],
  ['« colaboración » significa:', ['تعاون', 'لقاء', 'فرصة'], 'تعاون', 'التعاون.'],
  ['« profesional » significa:', ['مهني', 'شخصي', 'اجتماعي'], 'مهني', 'المهني.']
]),

L(87, 'Vocabulario: desarrollo personal', [
  ['desarrollo personal', 'تطوير ذاتي'], ['confianza en sí mismo', 'ثقة بالنفس'], ['autoestima', 'تقدير الذات'],
  ['objetivo', 'هدف'], ['motivación', 'تحفيز'], ['hábito', 'عادة'], ['disciplina', 'انضباط'],
  ['éxito', 'نجاح'], ['fracaso', 'فشل'], ['progreso', 'تقدم']
], [
  ['أعمل على تطوير نفسي.', 'Trabajo en mi desarrollo personal.'],
  ['الثقة بالنفس مهمة.', 'La confianza en sí mismo es importante.'],
  ['أحتاج إلى تحفيز.', 'Necesito motivación.'],
  ['الانضباط أساس النجاح.', 'La disciplina es la base del éxito.']
], [
  ['Trabajo en mi ___ personal.', ['desarrollo', 'objetivo', 'progreso'], 'desarrollo', 'تطوير.'],
  ['La ___ en sí mismo es importante.', ['confianza', 'autoestima', 'motivación'], 'confianza', 'الثقة.'],
  ['« hábito » significa:', ['عادة', 'هدف', 'تحفيز'], 'عادة', 'العادة.'],
  ['« fracaso » significa:', ['فشل', 'نجاح', 'تقدم'], 'فشل', 'الفشل.']
]),

L(88, 'Vocabulario: gestión del tiempo', [
  ['gestión del tiempo', 'إدارة الوقت'], ['fecha límite', 'موعد نهائي'], ['prioridad', 'أولوية'], ['multitarea', 'تعدد المهام'],
  ['procrastinar', 'يؤجل'], ['horario', 'جدول'], ['agenda', 'أجندة'], ['eficiente', 'فعال'],
  ['consume tiempo', 'مستهلك للوقت'], ['organizar', 'ينظم'], ['concentrarse', 'يركز']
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

L(89, 'Vocabulario: toma de decisiones', [
  ['decisión', 'قرار'], ['elección', 'خيار'], ['opción', 'خيار متاح'], ['alternativa', 'بديل'],
  ['considerar', 'يفكر في'], ['sopesar', 'يوازن'], ['consecuencia', 'نتيجة'], ['decidirse', 'يتخذ قراره'],
  ['arrepentirse', 'يندم'], ['dilema', 'معضلة']
], [
  ['اتخذت قراري.', 'Tomé mi decisión.'],
  ['لدي خياران.', 'Tengo dos opciones.'],
  ['أفكر في البدائل.', 'Considero las alternativas.'],
  ['اتخذ قرارك.', 'Decídete.']
], [
  ['Tomé mi ___', ['decisión', 'elección', 'dilema'], 'decisión', 'قراري.'],
  ['Tengo dos ___', ['opciones', 'decisiones', 'arrepentimientos'], 'opciones', 'خياران.'],
  ['« dilema » significa:', ['معضلة', 'خيار', 'قرار'], 'معضلة', 'المعضلة.'],
  ['« consecuencia » significa:', ['نتيجة', 'بديل', 'خيار'], 'نتيجة', 'النتيجة.']
]),

L(90, 'Vocabulario: resolución de problemas', [
  ['resolución', 'حل'], ['problema', 'مشكلة'], ['solución', 'حل'], ['análisis', 'تحليل'],
  ['causa', 'سبب'], ['consecuencia', 'نتيجة'], ['enfoque', 'مقاربة'], ['método', 'طريقة'],
  ['creatividad', 'إبداع'], ['obstáculo', 'عقبة']
], [
  ['نحتاج إلى حل.', 'Necesitamos una solución.'],
  ['المشكلة معقدة.', 'El problema es complejo.'],
  ['السبب واضح.', 'La causa es clara.'],
  ['هذه عقبة كبيرة.', 'Este es un gran obstáculo.']
], [
  ['Necesitamos una ___', ['solución', 'causa', 'enfoque'], 'solución', 'حل.'],
  ['El ___ es complejo.', ['problema', 'resolución', 'obstáculo'], 'problema', 'المشكلة.'],
  ['« enfoque » significa:', ['مقاربة', 'طريقة', 'حل'], 'مقاربة', 'المقاربة.'],
  ['« obstáculo » significa:', ['عقبة', 'حل', 'سبب'], 'عقبة', 'العقبة.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_ES_C1.push(

L(91, 'Vocabulario: creatividad', [
  ['creatividad', 'إبداع'], ['idea', 'فكرة'], ['inspiración', 'إلهام'], ['imaginación', 'خيال'],
  ['innovación', 'ابتكار'], ['originalidad', 'أصالة'], ['proceso', 'عملية'], ['lluvia de ideas', 'عصف ذهني'],
  ['artista', 'فنان'], ['crear', 'يبدع']
], [
  ['الإبداع مهم.', 'La creatividad es importante.'],
  ['لدي فكرة.', 'Tengo una idea.'],
  ['الإلهام يأتي فجأة.', 'La inspiración viene de repente.'],
  ['هذا عمل أصيل.', 'Esta es una obra original.']
], [
  ['La ___ es importante.', ['creatividad', 'idea', 'inspiración'], 'creatividad', 'الإبداع.'],
  ['Tengo una ___', ['idea', 'creatividad', 'originalidad'], 'idea', 'فكرة.'],
  ['« inspiración » significa:', ['إلهام', 'فكرة', 'خيال'], 'إلهام', 'الإلهام.'],
  ['« originalidad » significa:', ['أصالة', 'إبداع', 'خيال'], 'أصالة', 'الأصالة.']
]),

L(92, 'Vocabulario: pensamiento crítico', [
  ['pensamiento crítico', 'تفكير نقدي'], ['análisis', 'تحليل'], ['evaluación', 'تقييم'], ['argumento', 'حجة'],
  ['prueba', 'دليل'], ['fuente', 'مصدر'], ['sesgo', 'تحيز'], ['lógica', 'منطق'],
  ['objetivo', 'موضوعي'], ['subjetivo', 'ذاتي']
], [
  ['التفكير النقدي مهم.', 'El pensamiento crítico es importante.'],
  ['حللت المشكلة.', 'Analicé el problema.'],
  ['هذه حجة قوية.', 'Este es un argumento sólido.'],
  ['هذا تحيز واضح.', 'Este es un sesgo evidente.']
], [
  ['El pensamiento ___ es importante.', ['crítico', 'lógica', 'análisis'], 'crítico', 'النقدي.'],
  ['___ el problema.', ['Analicé', 'Evalué', 'Argumenté'], 'Analicé', 'حللت.'],
  ['« sesgo » significa:', ['تحيز', 'منطق', 'دليل'], 'تحيز', 'التحيز.'],
  ['« subjetivo » significa:', ['ذاتي', 'موضوعي', 'منطقي'], 'ذاتي', 'الذاتي.']
]),

L(93, 'Vocabulario: metodología de investigación', [
  ['metodología', 'منهجية'], ['investigación', 'بحث'], ['hipótesis', 'فرضية'], ['muestra', 'عينة'],
  ['datos', 'بيانات'], ['análisis', 'تحليل'], ['resultados', 'نتائج'], ['conclusión', 'خلاصة'],
  ['fuente', 'مصدر'], ['referencia', 'مرجع']
], [
  ['المنهجية واضحة.', 'La metodología es clara.'],
  ['الفرضية تحتاج إلى تحقق.', 'La hipótesis debe ser verificada.'],
  ['العينة صغيرة.', 'La muestra es pequeña.'],
  ['النتائج مهمة.', 'Los resultados son importantes.']
], [
  ['La ___ es clara.', ['metodología', 'hipótesis', 'conclusión'], 'metodología', 'المنهجية.'],
  ['La ___ es pequeña.', ['muestra', 'hipótesis', 'resultados'], 'muestra', 'العينة.'],
  ['« conclusión » significa:', ['خلاصة', 'نتيجة', 'فرضية'], 'خلاصة', 'الخلاصة.'],
  ['« referencia » significa:', ['مرجع', 'مصدر', 'بيانات'], 'مرجع', 'المرجع.']
]),

L(94, 'Vocabulario: redacción académica', [
  ['redacción', 'كتابة'], ['ensayo', 'مقال'], ['tesina', 'أطروحة'], ['introducción', 'مقدمة'],
  ['desarrollo', 'تطوير'], ['conclusión', 'خلاصة'], ['tesis', 'أطروحة'], ['argumento', 'حجة'],
  ['cita', 'اقتباس'], ['bibliografía', 'ببليوغرافيا']
], [
  ['أكتب مقالاً.', 'Escribo un ensayo.'],
  ['المقدمة مهمة.', 'La introducción es importante.'],
  ['الخلاصة واضحة.', 'La conclusión es clara.'],
  ['أضفت اقتباساً.', 'Añadí una cita.']
], [
  ['Escribo un ___', ['ensayo', 'cita', 'desarrollo'], 'ensayo', 'مقال.'],
  ['La ___ es importante.', ['introducción', 'ensayo', 'cita'], 'introducción', 'المقدمة.'],
  ['« tesina » significa:', ['أطروحة', 'مقال', 'خلاصة'], 'أطروحة', 'الأطروحة.'],
  ['« bibliografía » significa:', ['ببليوغرافيا', 'اقتباس', 'مقدمة'], 'ببليوغرافيا', 'الببليوغرافيا.']
]),

L(95, 'Vocabulario: presentaciones', [
  ['presentación', 'عرض'], ['diapositiva', 'شريحة'], ['plan', 'خطة'], ['introducción', 'مقدمة'],
  ['contenido', 'محتوى'], ['conclusión', 'خلاصة'], ['soporte', 'دعم'], ['visual', 'بصري'],
  ['auditorio', 'جمهور'], ['pregunta', 'سؤال']
], [
  ['العرض جاهز.', 'La presentación está lista.'],
  ['المقدمة مهمة.', 'La introducción es importante.'],
  ['الجمهور يطرح أسئلة.', 'El auditorio hace preguntas.'],
  ['العرض واضح.', 'La presentación es clara.']
], [
  ['La ___ está lista.', ['presentación', 'introducción', 'conclusión'], 'presentación', 'العرض.'],
  ['El ___ hace preguntas.', ['auditorio', 'introducción', 'soporte'], 'auditorio', 'الجمهور.'],
  ['« diapositiva » significa:', ['شريحة', 'عرض', 'خطة'], 'شريحة', 'الشريحة.'],
  ['« visual » significa:', ['بصري', 'دعم', 'محتوى'], 'بصري', 'البصري.']
]),

L(96, 'Vocabulario: hablar en público', [
  ['hablar en público', 'إلقاء خطاب'], ['discurso', 'خطاب'], ['público', 'جمهور'], ['voz', 'صوت'],
  ['gesto', 'إيماءة'], ['mirada', 'نظرة'], ['confianza', 'ثقة'], ['elocuencia', 'فصاحة'],
  ['articulación', 'نطق'], ['pausa', 'توقف']
], [
  ['ألقي خطاباً.', 'Hago un discurso.'],
  ['الجمهور كبير.', 'El público es numeroso.'],
  ['الثقة مهمة.', 'La confianza es importante.'],
  ['الفصاحة مهمة.', 'La elocuencia es importante.']
], [
  ['Hago un ___', ['discurso', 'público', 'gesto'], 'discurso', 'خطاب.'],
  ['El ___ es numeroso.', ['público', 'discurso', 'mirada'], 'público', 'الجمهور.'],
  ['« elocuencia » significa:', ['فصاحة', 'ثقة', 'صوت'], 'فصاحة', 'الفصاحة.'],
  ['« articulación » significa:', ['نطق', 'توقف', 'إيماءة'], 'نطق', 'النطق.']
]),

L(97, 'Vocabulario: debate', [
  ['debate', 'نقاش'], ['argumento', 'حجة'], ['contraargumento', 'حجة مضادة'], ['opinión', 'رأي'],
  ['posición', 'موقف'], ['acuerdo', 'اتفاق'], ['desacuerdo', 'خلاف'], ['convencer', 'يقنع'],
  ['defender', 'يدافع'], ['refutar', 'يدحض']
], [
  ['النقاش مثير.', 'El debate es interesante.'],
  ['حجتي قوية.', 'Mi argumento es fuerte.'],
  ['لدينا خلاف.', 'Tenemos un desacuerdo.'],
  ['أريد أن أدافع عن رأيي.', 'Quiero defender mi opinión.']
], [
  ['El ___ es interesante.', ['debate', 'argumento', 'desacuerdo'], 'debate', 'النقاش.'],
  ['Mi ___ es fuerte.', ['argumento', 'debate', 'opinión'], 'argumento', 'حجة.'],
  ['« defender » significa:', ['يدافع', 'يدحض', 'يقنع'], 'يدافع', 'يدافع.'],
  ['« refutar » significa:', ['يدحض', 'يدافع', 'يقنع'], 'يدحض', 'يدحض.']
]),

L(98, 'Vocabulario: ensayo', [
  ['ensayo', 'مقال'], ['tesis', 'أطروحة'], ['argumento', 'حجة'], ['ejemplo', 'مثال'],
  ['contraargumento', 'حجة مضادة'], ['refutación', 'دحض'], ['conclusión', 'خلاصة'], ['introducción', 'مقدمة'],
  ['estructura', 'هيكل'], ['estilo', 'أسلوب']
], [
  ['المقال منظم.', 'El ensayo está estructurado.'],
  ['الأطروحة واضحة.', 'La tesis es clara.'],
  ['أضفت مثالاً.', 'Añadí un ejemplo.'],
  ['الخلاصة قوية.', 'La conclusión es fuerte.']
], [
  ['El ___ está estructurado.', ['ensayo', 'ejemplo', 'estilo'], 'ensayo', 'مقال.'],
  ['La ___ es clara.', ['tesis', 'conclusión', 'introducción'], 'tesis', 'أطروحة.'],
  ['« estructura » significa:', ['هيكل', 'أسلوب', 'خلاصة'], 'هيكل', 'الهيكل.'],
  ['« estilo » significa:', ['أسلوب', 'هيكل', 'أطروحة'], 'أسلوب', 'الأسلوب.']
]),

L(99, 'Vocabulario: comprensión lectora', [
  ['comprensión lectora', 'فهم المقروء'], ['texto', 'نص'], ['idea principal', 'فكرة رئيسية'], ['detalle', 'تفصيل'],
  ['contexto', 'سياق'], ['significado', 'معنى'], ['inferencia', 'استنتاج'], ['vocabulario', 'مفردات'],
  ['estructura', 'هيكل'], ['tema', 'موضوع']
], [
  ['الفكرة الرئيسية واضحة.', 'La idea principal es clara.'],
  ['السياق يساعد على الفهم.', 'El contexto ayuda a comprender.'],
  ['هذا استنتاج صحيح.', 'Esta es una inferencia correcta.'],
  ['المفردات صعبة.', 'El vocabulario es difícil.']
], [
  ['La ___ principal es clara.', ['idea', 'detalle', 'inferencia'], 'idea', 'الفكرة.'],
  ['El ___ ayuda a comprender.', ['contexto', 'significado', 'texto'], 'contexto', 'السياق.'],
  ['« inferencia » significa:', ['استنتاج', 'سياق', 'تفصيل'], 'استنتاج', 'الاستنتاج.'],
  ['« tema » significa:', ['موضوع', 'تفصيل', 'هيكل'], 'موضوع', 'الموضوع.']
]),

L(100, 'Repaso final C1', [
  ['experiencia', 'خبرة'], ['mejorar', 'يحسن'], ['lograr', 'يحقق'], ['oportunidad', 'فرصة'],
  ['desafío', 'تحدٍ'], ['confianza', 'ثقة'], ['éxito', 'نجاح'], ['viaje', 'رحلة'],
  ['meta', 'هدف'], ['perseverancia', 'مثابرة']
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
(function validateEsC1() {
  const lessons = window.LESSONS_ES_C1;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'es-c1-' + String(index + 1).padStart(3, '0');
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
    console.error('ES C1 validation errors:', errors);
  } else {
    console.log('ES C1 loaded successfully: 100 lessons.');
  }
})();

})();
