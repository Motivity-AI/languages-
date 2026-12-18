(function () {
'use strict';

window.LESSONS_ES_B2 = [];

const L = (n, t, w, s, c) => ({
  id: 'es-b2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

// توحيد صيغة الاختبارات (c) بحيث تكون الإجابة الصحيحة دائماً فهرساً رقمياً (index)
const normalizeQuiz = (quiz) =>
  quiz.map(([q, opts, ans, exp]) => {
    const idx = typeof ans === 'number' ? ans : opts.indexOf(ans);
    return [q, opts, idx === -1 ? 0 : idx, exp];
  });

const pushLesson = (n, t, w, s, c) => {
  window.LESSONS_ES_B2.push(L(n, t, w, s, normalizeQuiz(c)));
};

/* ===== الدروس 1 - 20: الإسبانية B2 ===== */

pushLesson(1, 'El presente de subjuntivo avanzado – المضارع بصيغة الاحتمال والتمني', [
['Aunque', 'رغم أن'], ['A menos que', 'ما لم'],
['Siempre que', 'بشرط أن'], ['Ojalá', 'ليت'],
['Es imprescindible', 'من الضروري'], ['Es probable', 'من المحتمل'],
['No creo que', 'لا أعتقد أن'], ['A fin de que', 'لكي'],
['Con tal de que', 'بشرط أن'], ['Es dudoso', 'من المشكوك فيه']
], [
['لا أعتقد أنه يعرف الحقيقة.', 'No creo que sepa la verdad.'],
['من الضروري أن نصل مبكراً.', 'Es imprescindible que lleguemos temprano.'],
['ليت الطقس يتحسن غداً.', 'Ojalá mejore el tiempo mañana.'],
['سأساعدك بشرط أن تخبرني بالحقيقة.', 'Te ayudaré con tal de que me digas la verdad.']
], [
['No creo que él ___ razón.', ['tenga', 'tiene', 'tener'], 'tenga', 'بعد No creo que نستخدم صيغة subjuntivo.'],
['Es importante que nosotros ___.', ['estudiemos', 'estudiamos', 'estudiar'], 'estudiemos', 'Es importante que يتبعها subjuntivo.'],
['Ojalá ___ buen tiempo.', ['haga', 'hace', 'hacer'], 'haga', 'Ojalá تعبر عن التمني.'],
['A menos que significa:', ['ما لم', 'لأن', 'بالرغم من'], 'ما لم', 'A menos que = unless.']
]);

pushLesson(2, 'El imperfecto de subjuntivo – الماضي بصيغة الاحتمال', [
['Si pudiera', 'لو استطعت'], ['Si tuviera', 'لو كان لدي'],
['Quisiera', 'أود / أتمنى'], ['Como si', 'كما لو أن'],
['Aunque fuera', 'حتى لو كان'], ['Me gustaría que', 'أود أن'],
['Era necesario que', 'كان من الضروري أن'], ['Dudaba que', 'كنت أشك في أن'],
['Esperaba que', 'كنت آمل أن'], ['Ojalá hubiera', 'ليت كان هناك']
], [
['لو كان لدي وقت لسافرت.', 'Si tuviera tiempo, viajaría.'],
['تحدث كما لو أنه يعرف كل شيء.', 'Habla como si lo supiera todo.'],
['كنت أتمنى أن تأتي.', 'Quisiera que vinieras.'],
['كان من الضروري أن ننتظر.', 'Era necesario que esperáramos.']
], [
['Si yo ___ más dinero, compraría una casa.', ['tuviera', 'tengo', 'tendré'], 'tuviera', 'الشرط الافتراضي يستخدم imperfecto de subjuntivo.'],
['Habla como si lo ___.', ['supiera', 'sabe', 'sabrá'], 'supiera', 'Como si يتبعها subjuntivo.'],
['Quisiera que tú ___.', ['vinieras', 'vienes', 'vendrás'], 'vinieras', 'التمني في الماضي يتطلب imperfecto de subjuntivo.'],
['Dudaba que él ___ la verdad.', ['dijera', 'dice', 'dirá'], 'dijera', 'Dudaba que + imperfecto de subjuntivo.']
]);

pushLesson(3, 'El pluscuamperfecto de subjuntivo – الماضي الأسبق الاحتمالي', [
['Hubiera sabido', 'لو كنت قد علمت'], ['Hubiese llegado', 'لو كان قد وصل'],
['Ojalá hubiera', 'ليتني كنت قد'], ['Me habría gustado', 'كنت سأحب'],
['De haberlo sabido', 'لو كنت قد علمت ذلك'], ['No creía que hubiera', 'لم أكن أعتقد أنه كان'],
['Si me lo hubieras dicho', 'لو كنت قد أخبرتني'], ['Hubiera preferido', 'كنت أفضل'],
['Antes de que hubiera', 'قبل أن يكون قد'], ['Como si hubiera', 'كما لو أنه كان قد']
], [
['لو كنت أعلم، لما جئت.', 'Si lo hubiera sabido, no habría venido.'],
['ليتني كنت قد قبلت العرض.', 'Ojalá hubiera aceptado la oferta.'],
['كنت سأحب لو أخبرتني.', 'Me habría gustado que me lo hubieras dicho.'],
['تصرف كما لو أنه لم يحدث شيء.', 'Actuó como si no hubiera pasado nada.']
], [
['Si lo ___ sabido, habría venido.', ['hubiera', 'habría', 'había'], 'hubiera', 'Si الشرطية في الماضي تتطلب pluscuamperfecto de subjuntivo.'],
['Ojalá ___ aceptado.', ['hubiera', 'habría', 'ha'], 'hubiera', 'Ojalá + pluscuamperfecto de subjuntivo.'],
['Me habría gustado que me lo ___.', ['hubieras dicho', 'dices', 'dirás'], 'hubieras dicho', 'التمني عن حدث لم يقع.'],
['De haberlo sabido equivale a:', ['Si lo hubiera sabido', 'Cuando lo sepa', 'Aunque lo sé'], 'Si lo hubiera sabido', 'مصدر شرطي مختصر.']
]);

pushLesson(4, 'Las oraciones condicionales mixtas – الجمل الشرطية المختلطة', [
['De no ser por', 'لولا'], ['De haber tenido', 'لو كان لدي'],
['Habría podido', 'كان بإمكاني'], ['De lo contrario', 'وإلا'],
['En caso de que', 'في حالة أن'], ['Suponiendo que', 'بافتراض أن'],
['A condición de que', 'بشرط أن'], ['Siempre y cuando', 'طالما'],
['De haberlo sabido', 'لو كنت أعلم ذلك'], ['Si hubiera estudiado', 'لو كنت قد درست']
], [
['لو درست أكثر، لكنت الآن طبيباً.', 'Si hubiera estudiado más, ahora sería médico.'],
['لولا مساعدتك لما نجحت.', 'De no ser por tu ayuda, no habría tenido éxito.'],
['لو كنت أكثر حذراً لما فقدت المال.', 'Si fueras más cuidadoso, no habrías perdido el dinero.'],
['يمكنك المشاركة بشرط أن تسجل مسبقاً.', 'Puedes participar siempre y cuando te inscribas previamente.']
], [
['Si hubiera estudiado, ahora ___ médico.', ['sería', 'habría sido', 'soy'], 'sería', 'سبب ماضٍ ونتيجة حاضرة.'],
['De no ser por ti, no ___ aquí.', ['estaría', 'estuve', 'estaré'], 'estaría', 'De no ser por تعني لولا.'],
['En caso de que ___ problemas, llámame.', ['haya', 'hay', 'habrá'], 'haya', 'En caso de que يتبعها subjuntivo.'],
['Siempre y cuando significa:', ['بشرط أن', 'بالرغم من', 'بسبب'], 'بشرط أن', 'تعبير شرطي.']
]);

pushLesson(5, 'El estilo indirecto – الكلام المنقول', [
['Afirmar', 'يؤكد'], ['Negar', 'ينكر'],
['Asegurar', 'يضمن / يؤكد'], ['Admitir', 'يعترف'],
['Confesar', 'يعترف'], ['Advertir', 'يحذر'],
['Insistir', 'يصر'], ['Sostener', 'يتمسك برأي'],
['Reconocer', 'يقر'], ['Declarar', 'يصرح']
], [
['قال إنه كان متعباً.', 'Dijo que estaba cansado.'],
['أكد أنها ستعود.', 'Aseguró que volvería.'],
['أنكر أنه ارتكب الخطأ.', 'Negó haber cometido el error.'],
['حذرني من الاقتراب.', 'Me advirtió que no me acercara.']
], [
['Dijo que ___ cansado.', ['estaba', 'está', 'estar'], 'estaba', 'يتحول المضارع غالباً إلى الماضي في الكلام المنقول.'],
['Aseguró que ___ al día siguiente.', ['volvería', 'volverá', 'vuelve'], 'volvería', 'المستقبل يتحول إلى الشرطي.'],
['Negó ___ el dinero.', ['haber robado', 'robará', 'roba'], 'haber robado', 'Negar + infinitivo compuesto.'],
['Advertir significa:', ['يحذر', 'يوافق', 'يقترح'], 'يحذر', 'Advertir = warn.']
]);

pushLesson(6, 'La voz pasiva – المبني للمجهول المتقدم', [
['Fue construido', 'تم بناؤه'], ['Había sido aprobado', 'كان قد تمت الموافقة عليه'],
['Se considera', 'يُعتبر'], ['Se supone', 'يُفترض'],
['Fue descubierto', 'تم اكتشافه'], ['Ser llevado a cabo', 'أن يتم تنفيذه'],
['Quedar demostrado', 'ثبت'], ['Ser reconocido', 'يتم الاعتراف به'],
['Fue rechazado', 'تم رفضه'], ['Se ha anunciado', 'أُعلن']
], [
['تم بناء الجسر عام 1990.', 'El puente fue construido en 1990.'],
['يُعتبر القرار ضرورياً.', 'Se considera que la decisión es necesaria.'],
['كان المشروع قد تمت الموافقة عليه.', 'El proyecto había sido aprobado.'],
['تم الإعلان عن النتائج.', 'Se han anunciado los resultados.']
], [
['El edificio fue ___ en 1980.', ['construido', 'construyendo', 'construir'], 'construido', 'Ser + participio.'],
['Se ___ que es necesario.', ['considera', 'consideran', 'considerar'], 'considera', 'Se impersonal.'],
['Había sido aprobado significa:', ['كان قد تمت الموافقة عليه', 'سيتم اعتماده', 'تم رفضه'], 'كان قد تمت الموافقة عليه', 'الماضي الأسبق للمبني للمجهول.'],
['La voz pasiva utiliza:', ['ser + participio', 'estar + infinitivo', 'haber + gerundio'], 'ser + participio', 'التركيب الأساسي للمبني للمجهول.']
]);

pushLesson(7, 'Las construcciones impersonales – التراكيب غير الشخصية', [
['Se dice que', 'يقال إن'], ['Se cree que', 'يُعتقد أن'],
['Se rumorea que', 'تنتشر شائعات بأن'], ['Se recomienda', 'يُنصح'],
['Se prohíbe', 'يُمنع'], ['Se permite', 'يُسمح'],
['Es sabido que', 'من المعروف أن'], ['Conviene', 'من الأفضل'],
['Hace falta', 'هناك حاجة إلى'], ['Resulta necesario', 'يتضح أنه ضروري']
], [
['يقال إن الاقتصاد يتحسن.', 'Se dice que la economía está mejorando.'],
['يُنصح بحجز التذاكر مسبقاً.', 'Se recomienda reservar las entradas con antelación.'],
['يُمنع التدخين هنا.', 'Se prohíbe fumar aquí.'],
['من المعروف أن التعليم مهم.', 'Es sabido que la educación es importante.']
], [
['Se ___ que habrá cambios.', ['dice', 'dicen', 'decir'], 'dice', 'Se dice que تركيب غير شخصي.'],
['Se recomienda ___ con tiempo.', ['reservar', 'reservas', 'reservado'], 'reservar', 'بعد Se recomienda يمكن استخدام المصدر.'],
['Se prohíbe means:', ['يُمنع', 'يُسمح', 'يُشجع'], 'يُمنع', 'Prohibir = يمنع.'],
['Hace falta means:', ['هناك حاجة إلى', 'لا توجد مشكلة', 'من المؤكد'], 'هناك حاجة إلى', 'تعبير عن الضرورة.']
]);

pushLesson(8, 'Los conectores argumentativos – روابط الحجاج والمنطق', [
['Sin embargo', 'ومع ذلك'], ['No obstante', 'على الرغم من ذلك'],
['Por consiguiente', 'وبناءً على ذلك'], ['En consecuencia', 'نتيجة لذلك'],
['Asimismo', 'كذلك'], ['A pesar de', 'بالرغم من'],
['En cambio', 'في المقابل'], ['De hecho', 'في الواقع'],
['En definitiva', 'في نهاية المطاف'], ['Por el contrario', 'على العكس']
], [
['القرار صعب، ومع ذلك فهو ضروري.', 'La decisión es difícil; sin embargo, es necesaria.'],
['لم يدرس، ولذلك لم ينجح.', 'No estudió; por consiguiente, no aprobó.'],
['في الواقع، النتائج أفضل.', 'De hecho, los resultados son mejores.'],
['بالرغم من الصعوبات، استمر.', 'A pesar de las dificultades, continuó.']
], [
['Sin embargo expresa:', ['contraste', 'causa', 'finalidad'], 'contraste', 'تستخدم للتعارض.'],
['Por consiguiente expresa:', ['consecuencia', 'contraste', 'condición'], 'consecuencia', 'تستخدم للنتيجة.'],
['De hecho significa:', ['في الواقع', 'على العكس', 'ربما'], 'في الواقع', 'تضيف حقيقة أو توضيحاً.'],
['A pesar de significa:', ['بالرغم من', 'بسبب', 'لكي'], 'بالرغم من', 'تستخدم للتعبير عن التناقض.']
]);

pushLesson(9, 'Los verbos con preposición – الأفعال وحروف الجر', [
['Depender de', 'يعتمد على'], ['Consistir en', 'يتكون من'],
['Carecer de', 'يفتقر إلى'], ['Contribuir a', 'يساهم في'],
['Insistir en', 'يصر على'], ['Referirse a', 'يشير إلى'],
['Aspirar a', 'يطمح إلى'], ['Renunciar a', 'يتنازل عن'],
['Enfrentarse a', 'يواجه'], ['Contar con', 'يعتمد على / يتوفر لديه']
], [
['يعتمد النجاح على العمل.', 'El éxito depende del trabajo.'],
['يجب أن نواجه التحديات.', 'Debemos enfrentarnos a los desafíos.'],
['أطمح إلى منصب أفضل.', 'Aspiro a un puesto mejor.'],
['تتكون الخطة من ثلاث مراحل.', 'El plan consiste en tres etapas.']
], [
['Depender ___ algo.', ['de', 'a', 'en'], 'de', 'Depender de.'],
['Contribuir ___ el desarrollo.', ['a', 'de', 'por'], 'a', 'Contribuir a.'],
['Aspirar a significa:', ['يطمح إلى', 'يتخلى عن', 'يخاف من'], 'يطمح إلى', 'Aspirar a.'],
['Carecer de significa:', ['يفتقر إلى', 'يعتمد على', 'يشارك في'], 'يفتقر إلى', 'Carecer de.']
]);

pushLesson(10, 'El vocabulario académico – المفردات الأكاديمية', [
['Planteamiento', 'طرح / منهجية'], ['Hipótesis', 'فرضية'],
['Evidencia', 'دليل'], ['Investigación', 'بحث'],
['Hallazgo', 'اكتشاف'], ['Metodología', 'منهجية'],
['Enfoque', 'نهج'], ['Conclusión', 'استنتاج'],
['Argumentación', 'استدلال'], ['Perspectiva', 'وجهة نظر']
], [
['تحتاج الدراسة إلى أدلة إضافية.', 'El estudio necesita más evidencias.'],
['الفرضية تحتاج إلى اختبار.', 'La hipótesis necesita ser comprobada.'],
['توصل الباحث إلى استنتاج مهم.', 'El investigador llegó a una conclusión importante.'],
['تعتمد المنهجية على تحليل البيانات.', 'La metodología se basa en el análisis de datos.']
], [
['Hipótesis significa:', ['فرضية', 'نتيجة', 'منهجية'], 'فرضية', 'Hipótesis = فرضية.'],
['Hallazgo significa:', ['اكتشاف', 'دليل', 'سؤال'], 'اكتشاف', 'Hallazgo = اكتشاف.'],
['Metodología significa:', ['منهجية', 'استنتاج', 'وجهة نظر'], 'منهجية', 'Metodología = منهجية.'],
['Evidencia significa:', ['دليل', 'فرضية', 'مقدمة'], 'دليل', 'Evidencia = دليل.']
]);

pushLesson(11, 'La argumentación – التعبير عن الرأي والإقناع', [
['Desde mi punto de vista', 'من وجهة نظري'], ['Cabe destacar', 'يجدر التأكيد'],
['Conviene señalar', 'من المناسب الإشارة'], ['Estoy convencido de que', 'أنا مقتنع بأن'],
['No cabe duda de que', 'لا شك أن'], ['Resulta evidente', 'من الواضح'],
['Discrepo de', 'أختلف مع'], ['Sostener una postura', 'يتمسك بموقف'],
['Rebatir un argumento', 'يدحض حجة'], ['Llegar a un acuerdo', 'يتوصل إلى اتفاق']
], [
['من وجهة نظري، التعليم أساس التنمية.', 'Desde mi punto de vista, la educación es la base del desarrollo.'],
['يجدر التأكيد على أهمية التعاون.', 'Cabe destacar la importancia de la cooperación.'],
['لا شك أن التكنولوجيا غيرت العالم.', 'No cabe duda de que la tecnología ha cambiado el mundo.'],
['أختلف مع هذا الرأي.', 'Discrepo de esta opinión.']
], [
['Cabe destacar significa:', ['يجدر التأكيد', 'لا أوافق', 'أقترح'], 'يجدر التأكيد', 'تعبير أكاديمي للتأكيد.'],
['Discrepo de significa:', ['أختلف مع', 'أتفق مع', 'أؤكد'], 'أختلف مع', 'التعبير عن الاختلاف.'],
['Rebatir un argumento significa:', ['يدحض حجة', 'يقدم حجة', 'يوافق'], 'يدحض حجة', 'Rebatir = يدحض.'],
['No cabe duda significa:', ['لا شك', 'ربما', 'على الرغم'], 'لا شك', 'تعبير عن اليقين.']
]);

pushLesson(12, 'La comunicación profesional – التواصل المهني', [
['Negociación', 'تفاوض'], ['Liderazgo', 'قيادة'],
['Responsabilidad', 'مسؤولية'], ['Rendimiento', 'أداء'],
['Plazo', 'موعد نهائي'], ['Presupuesto', 'ميزانية'],
['Propuesta', 'مقترح'], ['Acuerdo', 'اتفاق'],
['Socio comercial', 'شريك تجاري'], ['Seguimiento', 'متابعة']
], [
['نحتاج إلى تقديم مقترح جديد.', 'Necesitamos presentar una nueva propuesta.'],
['يجب احترام الموعد النهائي.', 'Hay que respetar el plazo.'],
['توصلنا إلى اتفاق تجاري.', 'Llegamos a un acuerdo comercial.'],
['المتابعة ضرورية لنجاح المشروع.', 'El seguimiento es fundamental para el éxito del proyecto.']
], [
['Propuesta significa:', ['مقترح', 'ميزانية', 'مسؤولية'], 'مقترح', 'Propuesta = مقترح.'],
['Plazo significa:', ['موعد نهائي', 'شريك', 'اتفاق'], 'موعد نهائي', 'Plazo = مهلة أو موعد نهائي.'],
['Rendimiento significa:', ['أداء', 'قيادة', 'متابعة'], 'أداء', 'Rendimiento = أداء.'],
['Seguimiento significa:', ['متابعة', 'تفاوض', 'ميزانية'], 'متابعة', 'Seguimiento = متابعة.']
]);

pushLesson(13, 'Los matices del futuro – الفروق الدقيقة في التعبير عن المستقبل', [
['Estará a punto de', 'على وشك أن'], ['Dentro de poco', 'بعد قليل'],
['A largo plazo', 'على المدى الطويل'], ['Previsiblemente', 'على الأرجح'],
['Es probable que', 'من المحتمل أن'], ['Se espera que', 'من المتوقع أن'],
['Acabará por', 'سينتهي به الأمر إلى'], ['Tarde o temprano', 'عاجلاً أم آجلاً'],
['En un futuro próximo', 'في المستقبل القريب'], ['Para entonces', 'بحلول ذلك الوقت']
], [
['من المتوقع أن ترتفع الأسعار.', 'Se espera que los precios aumenten.'],
['سينتهي به الأمر إلى فهم المشكلة.', 'Acabará por comprender el problema.'],
['على المدى الطويل، سيكون الاستثمار مفيداً.', 'A largo plazo, la inversión será beneficiosa.'],
['من المحتمل أن يصلوا غداً.', 'Es probable que lleguen mañana.']
], [
['A largo plazo significa:', ['على المدى الطويل', 'في الماضي', 'فوراً'], 'على المدى الطويل', 'تعبير زمني.'],
['Se espera que los precios ___.', ['aumenten', 'aumentan', 'aumentar'], 'aumenten', 'Se espera que + subjuntivo.'],
['Tarde o temprano significa:', ['عاجلاً أم آجلاً', 'في الوقت المحدد', 'نادراً'], 'عاجلاً أم آجلاً', 'تعبير عن المستقبل غير المحدد.'],
['Acabará por comprender means:', ['سينتهي به الأمر إلى الفهم', 'فهم بالفعل', 'لن يفهم أبداً'], 'سينتهي به الأمر إلى الفهم', 'Acabar por + infinitivo.']
]);

pushLesson(14, 'Las expresiones idiomáticas – التعابير الاصطلاحية', [
['Echar una mano', 'يقدم المساعدة'], ['Estar en las nubes', 'شارد الذهن'],
['Costar un ojo de la cara', 'باهظ الثمن جداً'], ['Tomar el pelo', 'يسخر من شخص'],
['Meter la pata', 'يرتكب خطأ'], ['Dar en el clavo', 'يصيب الهدف'],
['No tener pelos en la lengua', 'صريح جداً'], ['Estar hecho polvo', 'منهك تماماً'],
['Ponerse las pilas', 'يشد حيله'], ['Tirar la toalla', 'يستسلم']
], [
['هل يمكنك مساعدتي؟', '¿Puedes echarme una mano?'],
['هذا الهاتف باهظ جداً.', 'Este móvil cuesta un ojo de la cara.'],
['لا تستسلم الآن.', 'No tires la toalla ahora.'],
['لقد أصبت الهدف تماماً.', 'Has dado en el clavo.']
], [
['Echar una mano significa:', ['يقدم المساعدة', 'يرفض المساعدة', 'يغادر'], 'يقدم المساعدة', 'تعبير اصطلاحي للمساعدة.'],
['Meter la pata significa:', ['يرتكب خطأ', 'ينجح', 'يسافر'], 'يرتكب خطأ', 'تعبير عن ارتكاب خطأ.'],
['Tirar la toalla significa:', ['يستسلم', 'يبدأ', 'ينتصر'], 'يستسلم', 'تعبير عن الاستسلام.'],
['Estar hecho polvo significa:', ['منهك تماماً', 'سعيد جداً', 'غاضب'], 'منهك تماماً', 'تعبير عن التعب الشديد.']
]);

pushLesson(15, 'La nominalización – تحويل الأفعال والصفات إلى أسماء', [
['El crecimiento', 'النمو'], ['El desarrollo', 'التطور'],
['La aprobación', 'الموافقة'], ['El rechazo', 'الرفض'],
['La investigación', 'البحث'], ['El descubrimiento', 'الاكتشاف'],
['La reducción', 'التخفيض'], ['El fortalecimiento', 'التعزيز'],
['La evaluación', 'التقييم'], ['El cumplimiento', 'الامتثال / التنفيذ']
], [
['أدى النمو الاقتصادي إلى فرص جديدة.', 'El crecimiento económico generó nuevas oportunidades.'],
['تتطلب الخطة تقييماً دقيقاً.', 'El plan requiere una evaluación detallada.'],
['أدى اكتشاف الدواء إلى تغيير كبير.', 'El descubrimiento del medicamento produjo un gran cambio.'],
['يعتمد نجاح المشروع على تنفيذ المراحل.', 'El éxito del proyecto depende del cumplimiento de las etapas.']
], [
['La aprobación viene del verbo:', ['aprobar', 'aparecer', 'aprender'], 'aprobar', 'Aprobación اسم مشتق من aprobar.'],
['El crecimiento significa:', ['النمو', 'الرفض', 'التقييم'], 'النمو', 'Crecimiento = نمو.'],
['Evaluación means:', ['التقييم', 'الاكتشاف', 'التخفيض'], 'التقييم', 'Evaluación = تقييم.'],
['El rechazo means:', ['الرفض', 'الموافقة', 'التطوير'], 'الرفض', 'Rechazo = رفض.']
]);

pushLesson(16, 'Los adjetivos y sus matices – الصفات والفروق الدلالية', [
['Exhaustivo', 'شامل ودقيق'], ['Pertinente', 'ذو صلة'],
['Ambiguo', 'غامض'], ['Contundente', 'حاسم وقوي'],
['Desfavorable', 'غير مواتٍ'], ['Viable', 'قابل للتنفيذ'],
['Sostenible', 'مستدام'], ['Significativo', 'ملحوظ / ذو أهمية'],
['Contradictorio', 'متناقض'], ['Imprescindible', 'لا غنى عنه']
], [
['نحتاج إلى تحليل شامل.', 'Necesitamos un análisis exhaustivo.'],
['هذا الحل قابل للتنفيذ.', 'Esta solución es viable.'],
['التنمية المستدامة ضرورية.', 'El desarrollo sostenible es imprescindible.'],
['كانت النتائج غير مواتية.', 'Los resultados fueron desfavorables.']
], [
['Viable significa:', ['قابل للتنفيذ', 'غامض', 'متناقض'], 'قابل للتنفيذ', 'Viable = قابل للتطبيق.'],
['Exhaustivo significa:', ['شامل ودقيق', 'سطحي', 'متأخر'], 'شامل ودقيق', 'Exhaustivo = شامل.'],
['Ambiguo significa:', ['غامض', 'واضح', 'مفيد'], 'غامض', 'Ambiguo = غير واضح.'],
['Imprescindible significa:', ['لا غنى عنه', 'اختياري', 'مؤقت'], 'لا غنى عنه', 'Imprescindible = ضروري جداً.']
]);

pushLesson(17, 'La concordancia y el orden de las palabras – المطابقة وترتيب الكلمات', [
['Aun así', 'ومع ذلك'], ['Por mucho que', 'مهما يكن'],
['Cuanto más', 'كلما زاد'], ['Cuanto menos', 'كلما قل'],
['Tal y como', 'تماماً كما'], ['De tal manera que', 'بطريقة تجعل'],
['Hasta el punto de que', 'إلى درجة أن'], ['De ahí que', 'ومن هنا فإن'],
['Por poco que', 'مهما قل'], ['No solo... sino también', 'ليس فقط... بل أيضاً']
], [
['كلما درست أكثر، تعلمت أكثر.', 'Cuanto más estudias, más aprendes.'],
['كان التعب شديداً إلى درجة أنه لم يستطع الكلام.', 'Estaba tan cansado, hasta el punto de que no podía hablar.'],
['ليس فقط ذكيّاً، بل مجتهد أيضاً.', 'No solo es inteligente, sino también trabajador.'],
['ومن هنا تأتي أهمية التخطيط.', 'De ahí que sea importante planificar.']
], [
['Cuanto más estudias, ___ aprendes.', ['más', 'muy', 'mucho'], 'más', 'تركيب المقارنة المتوازية.'],
['No solo... sino también expresa:', ['الإضافة', 'السبب', 'الشرط'], 'الإضافة', 'لإضافة عنصر ثانٍ.'],
['De ahí que يتبعها غالباً:', ['subjuntivo', 'imperativo فقط', 'infinitivo دائماً'], 'subjuntivo', 'De ahí que + subjuntivo.'],
['Hasta el punto de que means:', ['إلى درجة أن', 'قبل أن', 'على الرغم من'], 'إلى درجة أن', 'تعبير عن الدرجة والنتيجة.']
]);

pushLesson(18, 'La cultura y la sociedad – الثقافة والمجتمع', [
['Patrimonio', 'تراث'], ['Identidad cultural', 'هوية ثقافية'],
['Diversidad', 'تنوع'], ['Integración', 'اندماج'],
['Desigualdad', 'عدم مساواة'], ['Concienciación', 'رفع الوعي'],
['Tradición', 'تقليد'], ['Colectivo', 'مجموعة / جماعي'],
['Preservar', 'يحافظ على'], ['Transmisión', 'نقل / توريث']
], [
['يجب الحفاظ على التراث الثقافي.', 'Hay que preservar el patrimonio cultural.'],
['التنوع يقوي المجتمع.', 'La diversidad fortalece la sociedad.'],
['التعليم يساعد على الاندماج الاجتماعي.', 'La educación favorece la integración social.'],
['نقل التقاليد بين الأجيال مهم.', 'La transmisión de las tradiciones entre generaciones es importante.']
], [
['Patrimonio significa:', ['تراث', 'تجارة', 'قانون'], 'تراث', 'Patrimonio = تراث.'],
['Desigualdad significa:', ['عدم مساواة', 'اندماج', 'تنوع'], 'عدم مساواة', 'Desigualdad = تفاوت.'],
['Preservar significa:', ['يحافظ على', 'يهدم', 'ينسى'], 'يحافظ على', 'Preservar = يصون.'],
['Concienciación significa:', ['رفع الوعي', 'تجاهل', 'تفاوض'], 'رفع الوعي', 'Concienciación = توعية.']
]);

pushLesson(19, 'El medio ambiente y la sostenibilidad – البيئة والاستدامة', [
['Huella de carbono', 'البصمة الكربونية'], ['Energía renovable', 'طاقة متجددة'],
['Desperdicio', 'هدر'], ['Reciclaje', 'إعادة التدوير'],
['Biodiversidad', 'تنوع حيوي'], ['Cambio climático', 'تغير مناخي'],
['Contaminación', 'تلوث'], ['Recursos naturales', 'موارد طبيعية'],
['Eficiencia energética', 'كفاءة الطاقة'], ['Economía circular', 'اقتصاد دائري']
], [
['يجب تقليل البصمة الكربونية.', 'Hay que reducir la huella de carbono.'],
['الطاقة المتجددة تحمي البيئة.', 'La energía renovable protege el medio ambiente.'],
['إعادة التدوير تقلل الهدر.', 'El reciclaje reduce el desperdicio.'],
['التنوع الحيوي ضروري لتوازن النظام البيئي.', 'La biodiversidad es esencial para el equilibrio del ecosistema.']
], [
['Huella de carbono means:', ['البصمة الكربونية', 'التلوث البحري', 'الطاقة الشمسية'], 'البصمة الكربونية', 'مصطلح بيئي.'],
['Biodiversidad means:', ['التنوع الحيوي', 'الهدر', 'المناخ'], 'التنوع الحيوي', 'Biodiversidad = التنوع البيولوجي.'],
['Energía renovable means:', ['طاقة متجددة', 'طاقة مهدرة', 'طاقة نووية'], 'طاقة متجددة', 'مصطلح الطاقة المستدامة.'],
['Economía circular means:', ['اقتصاد دائري', 'اقتصاد مغلق', 'اقتصاد عشوائي'], 'اقتصاد دائري', 'نموذج اقتصادي يقلل النفايات.']
]);

pushLesson(20, 'La tecnología y la transformación digital – التكنولوجيا والتحول الرقمي', [
['Inteligencia artificial', 'الذكاء الاصطناعي'], ['Aprendizaje automático', 'التعلم الآلي'],
['Ciberseguridad', 'الأمن السيبراني'], ['Protección de datos', 'حماية البيانات'],
['Automatización', 'الأتمتة'], ['Almacenamiento en la nube', 'التخزين السحابي'],
['Brecha digital', 'الفجوة الرقمية'], ['Innovación tecnológica', 'الابتكار التقني'],
['Interfaz', 'واجهة'], ['Procesamiento de datos', 'معالجة البيانات']
], [
['الذكاء الاصطناعي يغير سوق العمل.', 'La inteligencia artificial está transformando el mercado laboral.'],
['يجب حماية البيانات الشخصية.', 'Es necesario proteger los datos personales.'],
['الأتمتة ترفع كفاءة الإنتاج.', 'La automatización aumenta la eficiencia de la producción.'],
['الفجوة الرقمية تحد من فرص بعض المجتمعات.', 'La brecha digital limita las oportunidades de algunas comunidades.']
], [
['Ciberseguridad significa:', ['الأمن السيبراني', 'التخزين السحابي', 'واجهة المستخدم'], 'الأمن السيبراني', 'Ciberseguridad = الأمن السيبراني.'],
['Brecha digital significa:', ['الفجوة الرقمية', 'الابتكار التقني', 'معالجة البيانات'], 'الفجوة الرقمية', 'Brecha digital = الفجوة الرقمية.'],
['Almacenamiento en la nube means:', ['التخزين السحابي', 'الذكاء الاصطناعي', 'الأتمتة'], 'التخزين السحابي', 'مصطلح تقني.'],
['Automatización means:', ['الأتمتة', 'التشفير', 'التواصل'], 'الأتمتة', 'Automatización = الأتمتة.']
]);

/* ===== الدروس 21 - 40: الإسبانية B2 ===== */

window.LESSONS_ES_B2.push(

L(21, 'La educación y el aprendizaje permanente', [
  ['aprendizaje permanente', 'التعلّم مدى الحياة'],
  ['enseñanza personalizada', 'التعليم المخصص'],
  ['rendimiento académico', 'الأداء الأكاديمي'],
  ['pensamiento crítico', 'التفكير النقدي'],
  ['adquirir conocimientos', 'اكتساب المعرفة'],
  ['desarrollar competencias', 'تطوير الكفاءات']
], [
  ['El aprendizaje permanente permite adaptarse a los cambios del mercado laboral.', 'يسمح التعلم مدى الحياة بالتكيف مع تغيرات سوق العمل.'],
  ['Es fundamental que los estudiantes desarrollen un pensamiento crítico.', 'من الضروري أن يطور الطلاب تفكيراً نقدياً.'],
  ['La enseñanza personalizada puede mejorar el rendimiento académico.', 'يمكن للتعليم المخصص تحسين الأداء الأكاديمي.']
], [
  ['¿Qué significa aprendizaje permanente?', [
    'Aprender únicamente durante la infancia',
    'Continuar aprendiendo a lo largo de la vida',
    'Estudiar una sola asignatura',
    'Repetir los mismos contenidos'
  ], 1, 'Se refiere al proceso continuo de adquirir conocimientos y habilidades durante toda la vida.'],
  ['Completa: Es importante que los alumnos ___ competencias digitales.', [
    'desarrollan', 'desarrollen', 'desarrollaron', 'desarrollar'
  ], 1, 'Después de una expresión de valoración como «es importante que», se utiliza el subjuntivo.']
]),

L(22, 'La economía y el mundo empresarial', [
  ['rentabilidad', 'الربحية'],
  ['inversión', 'الاستثمار'],
  ['emprendimiento', 'ريادة الأعمال'],
  ['competitividad', 'القدرة التنافسية'],
  ['gestionar recursos', 'إدارة الموارد'],
  ['crecimiento económico', 'النمو الاقتصادي']
], [
  ['La empresa ha logrado aumentar su rentabilidad durante el último año.', 'تمكنت الشركة من زيادة ربحيتها خلال العام الماضي.'],
  ['Invertir en innovación puede favorecer el crecimiento económico.', 'يمكن للاستثمار في الابتكار أن يعزز النمو الاقتصادي.'],
  ['Un buen empresario debe saber gestionar los recursos disponibles.', 'ينبغي لرجل الأعمال الجيد أن يعرف كيفية إدارة الموارد المتاحة.']
], [
  ['¿Qué significa rentabilidad?', [
    'La capacidad de generar beneficios',
    'La cantidad de empleados',
    'El horario de trabajo',
    'El precio de un producto'
  ], 0, 'La rentabilidad mide la capacidad de una inversión o empresa para generar beneficios.'],
  ['Completa: Si la empresa ___ más recursos, podría expandirse.', [
    'tendrá', 'tuviera', 'tiene', 'ha tenido'
  ], 1, 'En una hipótesis poco probable se utiliza «si» más imperfecto de subjuntivo.']
]),

L(23, 'La política y la participación ciudadana', [
  ['participación ciudadana', 'المشاركة المدنية'],
  ['transparencia', 'الشفافية'],
  ['rendición de cuentas', 'المساءلة'],
  ['representación política', 'التمثيل السياسي'],
  ['derechos fundamentales', 'الحقوق الأساسية'],
  ['tomar decisiones', 'اتخاذ القرارات']
], [
  ['La transparencia es esencial para fortalecer las instituciones públicas.', 'الشفافية ضرورية لتعزيز المؤسسات العامة.'],
  ['Los ciudadanos deberían participar activamente en los asuntos públicos.', 'ينبغي للمواطنين المشاركة بفاعلية في الشؤون العامة.'],
  ['Es necesario que las autoridades rindan cuentas de sus decisiones.', 'من الضروري أن تخضع السلطات للمساءلة عن قراراتها.']
], [
  ['¿Qué significa rendición de cuentas?', [
    'Evitar las responsabilidades',
    'Explicar y asumir la responsabilidad de las decisiones',
    'Delegar todas las funciones',
    'Cancelar las elecciones'
  ], 1, 'La rendición de cuentas implica explicar las acciones y asumir sus consecuencias.'],
  ['Completa: Es imprescindible que las instituciones ___ transparentes.', [
    'son', 'sean', 'serán', 'fueron'
  ], 1, 'La expresión «es imprescindible que» exige subjuntivo.']
]),

L(24, 'La ciencia y la investigación', [
  ['investigación científica', 'البحث العلمي'],
  ['hipótesis', 'فرضية'],
  ['evidencia empírica', 'أدلة تجريبية'],
  ['metodología', 'منهجية'],
  ['hallazgos', 'نتائج مكتشفة'],
  ['publicación científica', 'منشور علمي']
], [
  ['Los investigadores formularon una hipótesis antes de iniciar el experimento.', 'صاغ الباحثون فرضية قبل بدء التجربة.'],
  ['Los hallazgos deben basarse en evidencia empírica.', 'ينبغي أن تستند النتائج إلى أدلة تجريبية.'],
  ['La metodología utilizada influye en la validez del estudio.', 'تؤثر المنهجية المستخدمة في صحة الدراسة.']
], [
  ['¿Qué es una hipótesis?', [
    'Una conclusión definitiva',
    'Una explicación provisional que debe comprobarse',
    'Una opinión sin fundamento',
    'Una lista de resultados'
  ], 1, 'Una hipótesis es una explicación provisional que se somete a comprobación.'],
  ['Completa: Los resultados deben ___ cuidadosamente.', [
    'analizar', 'analizarse', 'analizando', 'analizados'
  ], 1, '«Deben analizarse» es una construcción pasiva refleja con infinitivo.']
]),

L(25, 'La salud pública y el bienestar', [
  ['prevención', 'الوقاية'],
  ['atención sanitaria', 'الرعاية الصحية'],
  ['salud mental', 'الصحة النفسية'],
  ['hábitos saludables', 'العادات الصحية'],
  ['acceso equitativo', 'الوصول العادل'],
  ['calidad de vida', 'جودة الحياة']
], [
  ['La prevención desempeña un papel fundamental en la salud pública.', 'تلعب الوقاية دوراً أساسياً في الصحة العامة.'],
  ['Es importante que todos tengan acceso equitativo a la atención sanitaria.', 'من المهم أن يحصل الجميع على رعاية صحية عادلة.'],
  ['Dormir bien contribuye a mejorar la calidad de vida.', 'يساهم النوم الجيد في تحسين جودة الحياة.']
], [
  ['¿Qué significa prevención?', [
    'Actuar únicamente después de una enfermedad',
    'Adoptar medidas para evitar problemas',
    'Ignorar los síntomas',
    'Suspender los tratamientos'
  ], 1, 'La prevención consiste en tomar medidas anticipadas para reducir riesgos.'],
  ['Completa: Conviene que la población ___ hábitos saludables.', [
    'adopta', 'adopte', 'adoptará', 'adoptó'
  ], 1, '«Conviene que» expresa recomendación y va seguido de subjuntivo.']
]),

L(26, 'Los medios de comunicación y la desinformación', [
  ['desinformación', 'التضليل الإعلامي'],
  ['fuente fiable', 'مصدر موثوق'],
  ['verificar datos', 'التحقق من البيانات'],
  ['libertad de expresión', 'حرية التعبير'],
  ['sesgo informativo', 'التحيز الإعلامي'],
  ['difusión masiva', 'انتشار واسع']
], [
  ['Antes de compartir una noticia, deberíamos verificar su fuente.', 'قبل مشاركة خبر، ينبغي لنا التحقق من مصدره.'],
  ['La desinformación puede influir negativamente en la opinión pública.', 'يمكن للتضليل الإعلامي أن يؤثر سلباً في الرأي العام.'],
  ['No toda la información que circula en internet es fiable.', 'ليست كل المعلومات المتداولة على الإنترنت موثوقة.']
], [
  ['¿Qué significa verificar una fuente?', [
    'Compartirla inmediatamente',
    'Comprobar su credibilidad',
    'Eliminarla sin leerla',
    'Cambiar su contenido'
  ], 1, 'Verificar una fuente significa comprobar si es auténtica y fiable.'],
  ['Completa: No compartas la noticia sin que la ___ primero.', [
    'verificas', 'verifiques', 'verificarás', 'verificaste'
  ], 1, '«Sin que» introduce una subordinada que normalmente requiere subjuntivo.']
]),

L(27, 'La globalización y las relaciones internacionales', [
  ['interdependencia', 'الاعتماد المتبادل'],
  ['comercio internacional', 'التجارة الدولية'],
  ['cooperación bilateral', 'التعاون الثنائي'],
  ['integración regional', 'التكامل الإقليمي'],
  ['intercambio cultural', 'التبادل الثقافي'],
  ['desafíos globales', 'التحديات العالمية']
], [
  ['La globalización ha intensificado la interdependencia entre los países.', 'زادت العولمة من الاعتماد المتبادل بين الدول.'],
  ['La cooperación bilateral puede facilitar el desarrollo económico.', 'يمكن للتعاون الثنائي أن يسهل التنمية الاقتصادية.'],
  ['Los desafíos globales requieren respuestas coordinadas.', 'تتطلب التحديات العالمية استجابات منسقة.']
], [
  ['¿Qué significa interdependencia?', [
    'Independencia absoluta',
    'Dependencia mutua entre diferentes partes',
    'Aislamiento económico',
    'Competencia individual'
  ], 1, 'La interdependencia describe una relación de dependencia mutua.'],
  ['Completa: Es necesario que los países ___ conjuntamente.', [
    'trabajan', 'trabajen', 'trabajarán', 'trabajaron'
  ], 1, '«Es necesario que» exige subjuntivo.']
]),

L(28, 'La cultura, la identidad y el patrimonio', [
  ['patrimonio cultural', 'التراث الثقافي'],
  ['identidad colectiva', 'الهوية الجماعية'],
  ['diversidad cultural', 'التنوع الثقافي'],
  ['transmisión generacional', 'النقل بين الأجيال'],
  ['preservar tradiciones', 'الحفاظ على التقاليد'],
  ['expresión artística', 'التعبير الفني']
], [
  ['El patrimonio cultural debe preservarse para las generaciones futuras.', 'ينبغي الحفاظ على التراث الثقافي للأجيال القادمة.'],
  ['La diversidad cultural enriquece a las sociedades.', 'يثري التنوع الثقافي المجتمعات.'],
  ['Las tradiciones se transmiten de generación en generación.', 'تنتقل التقاليد من جيل إلى جيل.']
], [
  ['¿Qué significa preservar el patrimonio?', [
    'Destruir monumentos antiguos',
    'Proteger los bienes culturales',
    'Eliminar las tradiciones',
    'Sustituir todas las costumbres'
  ], 1, 'Preservar significa proteger algo para evitar su pérdida o deterioro.'],
  ['Completa: Es fundamental que se ___ las tradiciones locales.', [
    'conservan', 'conserven', 'conservarán', 'conservaron'
  ], 1, 'La construcción impersonal «es fundamental que» exige subjuntivo.']
]),

L(29, 'El turismo responsable y sostenible', [
  ['turismo sostenible', 'السياحة المستدامة'],
  ['impacto ambiental', 'الأثر البيئي'],
  ['economía local', 'الاقتصاد المحلي'],
  ['consumo responsable', 'الاستهلاك المسؤول'],
  ['recursos naturales', 'الموارد الطبيعية'],
  ['comunidad anfitriona', 'المجتمع المضيف']
], [
  ['El turismo sostenible busca reducir el impacto ambiental.', 'تهدف السياحة المستدامة إلى تقليل الأثر البيئي.'],
  ['Los visitantes deberían respetar las costumbres de la comunidad anfitriona.', 'ينبغي للزوار احترام عادات المجتمع المضيف.'],
  ['Elegir alojamientos locales puede beneficiar a la economía de la región.', 'يمكن لاختيار أماكن الإقامة المحلية أن يفيد اقتصاد المنطقة.']
], [
  ['¿Cuál es el objetivo del turismo sostenible?', [
    'Aumentar el consumo sin límites',
    'Reducir los impactos negativos y beneficiar a las comunidades',
    'Eliminar las actividades culturales',
    'Evitar cualquier contacto con la población local'
  ], 1, 'El turismo sostenible intenta equilibrar los beneficios económicos, sociales y ambientales.'],
  ['Completa: Los turistas deben evitar ___ residuos en espacios naturales.', [
    'dejar', 'dejan', 'dejando', 'dejaron'
  ], 0, 'Después de «evitar» se utiliza el infinitivo cuando el sujeto es el mismo.']
]),

L(30, 'El cambio climático y sus consecuencias', [
  ['calentamiento global', 'الاحتباس الحراري'],
  ['emisiones de carbono', 'انبعاثات الكربون'],
  ['fenómenos extremos', 'الظواهر المتطرفة'],
  ['adaptación climática', 'التكيف المناخي'],
  ['energías renovables', 'الطاقات المتجددة'],
  ['huella ecológica', 'البصمة البيئية']
], [
  ['El calentamiento global está alterando los patrones meteorológicos.', 'يغير الاحتباس الحراري أنماط الطقس.'],
  ['Reducir las emisiones de carbono es una prioridad internacional.', 'يعد خفض انبعاثات الكربون أولوية دولية.'],
  ['Las ciudades deben prepararse para fenómenos climáticos extremos.', 'ينبغي للمدن الاستعداد للظواهر المناخية المتطرفة.']
], [
  ['¿Qué es la huella ecológica?', [
    'Una medida del impacto humano sobre el medioambiente',
    'Un tipo de energía',
    'Una previsión meteorológica',
    'Una técnica agrícola'
  ], 0, 'La huella ecológica estima la presión que ejerce una persona o actividad sobre los recursos naturales.'],
  ['Completa: Si se invirtiera más en energías renovables, ___ las emisiones.', [
    'disminuirán', 'disminuirían', 'disminuyen', 'disminuyeron'
  ], 1, 'La estructura «si + imperfecto de subjuntivo» se combina con el condicional simple.']
]),

L(31, 'La inteligencia artificial y la ética', [
  ['inteligencia artificial', 'الذكاء الاصطناعي'],
  ['aprendizaje automático', 'التعلم الآلي'],
  ['sesgo algorítmico', 'التحيز الخوارزمي'],
  ['protección de datos', 'حماية البيانات'],
  ['toma de decisiones automatizada', 'اتخاذ القرارات آلياً'],
  ['responsabilidad ética', 'المسؤولية الأخلاقية']
], [
  ['La inteligencia artificial plantea nuevos desafíos éticos.', 'يطرح الذكاء الاصطناعي تحديات أخلاقية جديدة.'],
  ['Los algoritmos deben diseñarse para reducir los sesgos.', 'ينبغي تصميم الخوارزميات للحد من التحيزات.'],
  ['Es imprescindible que se protejan los datos personales.', 'من الضروري حماية البيانات الشخصية.']
], [
  ['¿Qué es un sesgo algorítmico?', [
    'Un error tipográfico',
    'Una tendencia sistemática que puede producir resultados injustos',
    'Una actualización del sistema',
    'Una contraseña segura'
  ], 1, 'El sesgo algorítmico puede generar decisiones desiguales o discriminatorias.'],
  ['Completa: Es fundamental que los sistemas ___ transparentes.', [
    'sean', 'son', 'serán', 'fueron'
  ], 0, 'La expresión «es fundamental que» requiere subjuntivo.']
]),

L(32, 'La comunicación intercultural', [
  ['choque cultural', 'الصدمة الثقافية'],
  ['malentendido', 'سوء الفهم'],
  ['empatía intercultural', 'التعاطف بين الثقافات'],
  ['normas sociales', 'الأعراف الاجتماعية'],
  ['barreras lingüísticas', 'الحواجز اللغوية'],
  ['adaptación cultural', 'التكيف الثقافي']
], [
  ['La empatía intercultural facilita la convivencia en sociedades diversas.', 'يسهل التعاطف بين الثقافات التعايش في المجتمعات المتنوعة.'],
  ['Un malentendido puede surgir por diferencias en las normas sociales.', 'قد ينشأ سوء الفهم بسبب الاختلافات في الأعراف الاجتماعية.'],
  ['Es conveniente que conozcamos las costumbres del país que visitamos.', 'من المناسب أن نتعرف على عادات البلد الذي نزوره.']
], [
  ['¿Qué es un choque cultural?', [
    'Una competición deportiva',
    'La dificultad de adaptarse a una cultura diferente',
    'Una discusión exclusivamente política',
    'Una diferencia de horario'
  ], 1, 'El choque cultural describe la desorientación que puede aparecer al entrar en una cultura distinta.'],
  ['Completa: Es mejor que nosotros ___ con respeto.', [
    'actuamos', 'actuemos', 'actuaremos', 'actuábamos'
  ], 1, '«Es mejor que» introduce una recomendación y requiere subjuntivo.']
]),

L(33, 'La negociación y la resolución de conflictos', [
  ['llegar a un acuerdo', 'التوصل إلى اتفاق'],
  ['ceder terreno', 'تقديم تنازلات'],
  ['punto de vista', 'وجهة نظر'],
  ['intereses comunes', 'المصالح المشتركة'],
  ['resolver un conflicto', 'حل نزاع'],
  ['negociación constructiva', 'التفاوض البنّاء']
], [
  ['Ambas partes intentaron llegar a un acuerdo beneficioso.', 'حاول الطرفان التوصل إلى اتفاق مفيد.'],
  ['Una negociación constructiva exige escuchar distintos puntos de vista.', 'يتطلب التفاوض البنّاء الاستماع إلى وجهات نظر مختلفة.'],
  ['A pesar de las diferencias, consiguieron resolver el conflicto.', 'على الرغم من الاختلافات، تمكنوا من حل النزاع.']
], [
  ['¿Qué significa ceder terreno en una negociación?', [
    'Abandonar toda comunicación',
    'Aceptar ciertas concesiones',
    'Imponer todas las condiciones',
    'Cancelar el acuerdo'
  ], 1, 'Ceder terreno significa aceptar algunas concesiones para facilitar un acuerdo.'],
  ['Completa: Si ambas partes ___ sus intereses, podrían llegar a un acuerdo.', [
    'expusieran', 'exponen', 'expondrán', 'expusieron'
  ], 0, 'La hipótesis se construye con imperfecto de subjuntivo y condicional.']
]),

L(34, 'La gestión del tiempo y la productividad', [
  ['plazo de entrega', 'موعد التسليم'],
  ['priorizar tareas', 'ترتيب المهام حسب الأولوية'],
  ['gestión del tiempo', 'إدارة الوقت'],
  ['carga de trabajo', 'عبء العمل'],
  ['cumplir objetivos', 'تحقيق الأهداف'],
  ['procrastinación', 'التسويف']
], [
  ['Priorizar las tareas ayuda a cumplir los plazos de entrega.', 'يساعد ترتيب المهام حسب الأولوية على الالتزام بمواعيد التسليم.'],
  ['Una carga de trabajo excesiva puede reducir la productividad.', 'قد يقلل عبء العمل المفرط من الإنتاجية.'],
  ['Conviene que planifiquemos la semana con antelación.', 'من الأفضل أن نخطط للأسبوع مسبقاً.']
], [
  ['¿Qué significa procrastinación?', [
    'Organizar las tareas',
    'Retrasar innecesariamente una actividad',
    'Terminar un trabajo antes de tiempo',
    'Delegar responsabilidades'
  ], 1, 'La procrastinación consiste en posponer tareas que deberían realizarse.'],
  ['Completa: Para ser más productivos, debemos ___ las tareas.', [
    'priorizar', 'priorizamos', 'priorizando', 'priorizado'
  ], 0, 'Después de «debemos» se utiliza el infinitivo.']
]),

L(35, 'El empleo y el desarrollo profesional', [
  ['mercado laboral', 'سوق العمل'],
  ['desarrollo profesional', 'التطور المهني'],
  ['experiencia laboral', 'الخبرة العملية'],
  ['competencias transferibles', 'المهارات القابلة للنقل'],
  ['ascenso profesional', 'الترقية المهنية'],
  ['entrevista de trabajo', 'مقابلة العمل']
], [
  ['Las competencias transferibles pueden facilitar un cambio de carrera.', 'يمكن للمهارات القابلة للنقل تسهيل تغيير المسار المهني.'],
  ['La experiencia laboral no siempre sustituye la formación especializada.', 'لا تحل الخبرة العملية دائماً محل التدريب المتخصص.'],
  ['Me gustaría que mi próximo empleo ofreciera oportunidades de crecimiento.', 'أود أن توفر وظيفتي القادمة فرصاً للنمو.']
], [
  ['¿Qué son las competencias transferibles?', [
    'Habilidades útiles en diferentes puestos o sectores',
    'Conocimientos que solo sirven para un examen',
    'Tareas administrativas repetitivas',
    'Contratos temporales'
  ], 0, 'Son habilidades que pueden aplicarse en diferentes contextos profesionales.'],
  ['Completa: Me gustaría que la empresa me ___ formación continua.', [
    'ofrece', 'ofreciera', 'ofrecerá', 'ofreció'
  ], 1, '«Me gustaría que» expresa deseo y va seguido de imperfecto de subjuntivo.']
]),

L(36, 'La vivienda y los problemas urbanos', [
  ['crisis de vivienda', 'أزمة السكن'],
  ['alquiler asequible', 'إيجار مناسب التكلفة'],
  ['planificación urbana', 'التخطيط الحضري'],
  ['transporte público', 'النقل العام'],
  ['espacios verdes', 'المساحات الخضراء'],
  ['densidad de población', 'الكثافة السكانية']
], [
  ['La falta de alquileres asequibles afecta especialmente a los jóvenes.', 'يؤثر نقص الإيجارات المناسبة التكلفة بصورة خاصة على الشباب.'],
  ['Una buena planificación urbana mejora la calidad de vida.', 'يحسن التخطيط الحضري الجيد جودة الحياة.'],
  ['Las ciudades deberían ampliar sus espacios verdes.', 'ينبغي للمدن توسيع مساحاتها الخضراء.']
], [
  ['¿Qué significa alquiler asequible?', [
    'Una vivienda de lujo',
    'Un alquiler cuyo coste resulta razonable',
    'Una propiedad sin contrato',
    'Un alojamiento exclusivamente turístico'
  ], 1, 'Asequible significa que su precio puede ser asumido económicamente.'],
  ['Completa: Es necesario que las ciudades ___ el transporte público.', [
    'mejoran', 'mejoren', 'mejorarán', 'mejoraron'
  ], 1, 'La expresión «es necesario que» requiere subjuntivo.']
]),

L(37, 'La literatura y el análisis de textos', [
  ['narrador omnisciente', 'الراوي العليم'],
  ['trama narrativa', 'الحبكة السردية'],
  ['personaje secundario', 'شخصية ثانوية'],
  ['recurso literario', 'أسلوب أدبي'],
  ['interpretación crítica', 'قراءة نقدية'],
  ['contexto histórico', 'السياق التاريخي']
], [
  ['El narrador omnisciente conoce los pensamientos de los personajes.', 'يعرف الراوي العليم أفكار الشخصيات.'],
  ['La trama narrativa presenta varios conflictos entre los protagonistas.', 'تعرض الحبكة السردية عدة صراعات بين الشخصيات الرئيسية.'],
  ['Una interpretación crítica debe tener en cuenta el contexto histórico.', 'ينبغي للقراءة النقدية أن تأخذ السياق التاريخي في الحسبان.']
], [
  ['¿Qué caracteriza a un narrador omnisciente?', [
    'Solo conoce sus propias acciones',
    'Conoce los pensamientos y acontecimientos de la historia',
    'Participa siempre como protagonista',
    'No describe ningún acontecimiento'
  ], 1, 'El narrador omnisciente conoce la información de todos los personajes y acontecimientos.'],
  ['Completa: El autor utiliza metáforas para que el texto ___ más expresivo.', [
    'sea', 'es', 'será', 'fue'
  ], 0, 'La estructura «para que» expresa finalidad y requiere subjuntivo.']
]),

L(38, 'Las emociones y las relaciones personales', [
  ['gestionar emociones', 'إدارة المشاعر'],
  ['inteligencia emocional', 'الذكاء العاطفي'],
  ['establecer límites', 'وضع حدود'],
  ['resolver malentendidos', 'حل سوء الفهم'],
  ['mostrar comprensión', 'إظهار التفهم'],
  ['relaciones saludables', 'العلاقات الصحية']
], [
  ['La inteligencia emocional ayuda a gestionar situaciones difíciles.', 'يساعد الذكاء العاطفي على إدارة المواقف الصعبة.'],
  ['Es importante establecer límites claros en las relaciones personales.', 'من المهم وضع حدود واضحة في العلاقات الشخصية.'],
  ['Una comunicación sincera puede evitar muchos malentendidos.', 'يمكن للتواصل الصادق تجنب الكثير من حالات سوء الفهم.']
], [
  ['¿Qué significa establecer límites?', [
    'Aceptar cualquier comportamiento',
    'Definir lo que resulta aceptable en una relación',
    'Evitar todas las conversaciones',
    'Imponer opiniones sin escuchar'
  ], 1, 'Establecer límites significa comunicar necesidades y condiciones personales.'],
  ['Completa: Aunque ___ enfadado, intentó mantener la calma.', [
    'estaba', 'estuviera', 'estará', 'estuvo'
  ], 1, '«Aunque» con subjuntivo puede presentar una circunstancia hipotética o no confirmada.']
]),

L(39, 'La publicidad y el comportamiento del consumidor', [
  ['público objetivo', 'الجمهور المستهدف'],
  ['campaña publicitaria', 'حملة إعلانية'],
  ['decisión de compra', 'قرار الشراء'],
  ['imagen de marca', 'صورة العلامة التجارية'],
  ['fidelización del cliente', 'ولاء العملاء'],
  ['estrategia de marketing', 'استراتيجية التسويق']
], [
  ['Una campaña publicitaria eficaz debe conocer a su público objetivo.', 'ينبغي للحملة الإعلانية الفعالة معرفة جمهورها المستهدف.'],
  ['La imagen de marca influye en la decisión de compra.', 'تؤثر صورة العلامة التجارية في قرار الشراء.'],
  ['Las empresas desarrollan estrategias para fidelizar a sus clientes.', 'تطور الشركات استراتيجيات لتعزيز ولاء عملائها.']
], [
  ['¿Qué significa fidelización del cliente?', [
    'Conseguir que los clientes vuelvan y mantengan su relación con la marca',
    'Aumentar los precios constantemente',
    'Eliminar el servicio posventa',
    'Cambiar el nombre de la empresa'
  ], 0, 'La fidelización busca mantener una relación duradera con los clientes.'],
  ['Completa: Una buena campaña permite que la marca ___ nuevos clientes.', [
    'atrae', 'atraiga', 'atraerá', 'atrajo'
  ], 1, '«Permitir que» introduce una subordinada con subjuntivo.']
]),

L(40, 'La argumentación avanzada y el debate', [
  ['tesis principal', 'الأطروحة الرئيسية'],
  ['argumento sólido', 'حجة قوية'],
  ['contraargumento', 'حجة مضادة'],
  ['evidencia convincente', 'دليل مقنع'],
  ['refutar una afirmación', 'دحض ادعاء'],
  ['conclusión fundamentada', 'خلاصة قائمة على الأدلة']
], [
  ['La tesis principal debe presentarse de manera clara y coherente.', 'ينبغي عرض الأطروحة الرئيسية بوضوح واتساق.'],
  ['Un argumento sólido necesita evidencia convincente.', 'تحتاج الحجة القوية إلى دليل مقنع.'],
  ['Para refutar una afirmación, es necesario analizar sus fundamentos.', 'لدحض ادعاء، من الضروري تحليل أسسه.']
], [
  ['¿Qué es un contraargumento?', [
    'Una repetición de la tesis',
    'Un argumento que cuestiona o contradice otro argumento',
    'Una conclusión sin pruebas',
    'Una introducción narrativa'
  ], 1, 'El contraargumento presenta una perspectiva que cuestiona la posición inicial.'],
  ['Completa: Aunque el argumento ___ convincente, faltan pruebas.', [
    'parece', 'parezca', 'parecerá', 'pareció'
  ], 1, '«Aunque» con subjuntivo presenta una valoración no afirmada como hecho.']
])

);

/* ===== الدروس 41 - 60: الإسبانية B2 ===== */

window.LESSONS_ES_B2.push(

L(41, 'La escritura formal y académica', [
  ['redacción formal', 'الكتابة الرسمية'],
  ['registro académico', 'الأسلوب الأكاديمي'],
  ['planteamiento inicial', 'الطرح الأولي'],
  ['desarrollo argumentativo', 'التطوير الحجاجي'],
  ['conclusión coherente', 'خاتمة متماسكة'],
  ['revisión lingüística', 'المراجعة اللغوية']
], [
  ['La redacción formal exige claridad, precisión y coherencia.', 'تتطلب الكتابة الرسمية الوضوح والدقة والترابط.'],
  ['El planteamiento inicial debe presentar el tema con claridad.', 'ينبغي أن يطرح التقديم الأولي الموضوع بوضوح.'],
  ['Antes de entregar el trabajo, conviene realizar una revisión lingüística.', 'قبل تسليم العمل، من الأفضل إجراء مراجعة لغوية.']
], [
  ['¿Qué caracteriza a un registro académico?', [
    'El uso de expresiones informales',
    'La precisión y el lenguaje estructurado',
    'La ausencia de argumentos',
    'La repetición constante de palabras'
  ], 1, 'El registro académico se caracteriza por la precisión, la claridad y la organización de las ideas.'],
  ['Completa: El informe debe estar redactado de manera que ___ comprensible.', [
    'es', 'sea', 'será', 'fue'
  ], 1, 'La expresión «de manera que» puede introducir una finalidad y requiere subjuntivo.']
]),

L(42, 'Las expresiones de causa y consecuencia', [
  ['debido a', 'بسبب'],
  ['a causa de', 'نتيجة لـ'],
  ['por consiguiente', 'وبناءً على ذلك'],
  ['de ahí que', 'ومن هنا فإن'],
  ['como consecuencia', 'ونتيجة لذلك'],
  ['por este motivo', 'لهذا السبب']
], [
  ['Debido a la falta de recursos, el proyecto tuvo que aplazarse.', 'بسبب نقص الموارد، اضطر المشروع إلى التأجيل.'],
  ['La demanda aumentó considerablemente; por consiguiente, los precios subieron.', 'ارتفع الطلب بشكل ملحوظ، وبالتالي ارتفعت الأسعار.'],
  ['La situación es compleja, de ahí que necesitemos una solución urgente.', 'الوضع معقد، ومن هنا نحتاج إلى حل عاجل.']
], [
  ['¿Cuál de estas expresiones introduce una consecuencia?', [
    'A pesar de',
    'Por consiguiente',
    'Aunque',
    'En lugar de'
  ], 1, '«Por consiguiente» introduce una consecuencia lógica.'],
  ['Completa: La situación es preocupante, de ahí que ___ medidas inmediatas.', [
    'tomamos', 'tomemos', 'tomaremos', 'tomamos ayer'
  ], 1, '«De ahí que» requiere subjuntivo.']
]),

L(43, 'Las concesiones y las contradicciones', [
  ['a pesar de', 'على الرغم من'],
  ['no obstante', 'ومع ذلك'],
  ['sin embargo', 'لكن'],
  ['por mucho que', 'مهما'],
  ['aun cuando', 'حتى وإن'],
  ['contrariamente a', 'على خلاف']
], [
  ['A pesar de las dificultades, el equipo consiguió terminar el proyecto.', 'على الرغم من الصعوبات، تمكن الفريق من إكمال المشروع.'],
  ['El plan parecía adecuado; sin embargo, no obtuvo los resultados esperados.', 'بدت الخطة مناسبة، ومع ذلك لم تحقق النتائج المتوقعة.'],
  ['Por mucho que lo intentes, no podrás convencer a todo el mundo.', 'مهما حاولت، لن تستطيع إقناع الجميع.']
], [
  ['¿Qué expresa «no obstante»?', [
    'Una causa',
    'Una consecuencia',
    'Una oposición o contraste',
    'Una finalidad'
  ], 2, '«No obstante» introduce una idea que contrasta con lo anterior.'],
  ['Completa: Por mucho que ___, no cambiaré de opinión.', [
    'insistes', 'insistas', 'insistirás', 'insististe'
  ], 1, '«Por mucho que» con sentido concesivo suele utilizar subjuntivo.']
]),

L(44, 'Las oraciones de relativo avanzadas', [
  ['antecedente', 'الاسم السابق الذي يعود عليه الضمير'],
  ['pronombre relativo', 'ضمير الوصل'],
  ['cuyo / cuya', 'الذي يملك / التي تملك'],
  ['el cual', 'الذي'],
  ['lo que', 'ما الذي / الشيء الذي'],
  ['referencia contextual', 'الإحالة السياقية']
], [
  ['La investigadora cuyo trabajo fue premiado publicó otro estudio.', 'نشرت الباحثة التي حاز عملها على جائزة دراسة أخرى.'],
  ['No entiendo lo que quieres decir con esa afirmación.', 'لا أفهم ما الذي تقصده بهذا التصريح.'],
  ['El informe, el cual fue publicado ayer, contiene datos relevantes.', 'يحتوي التقرير، الذي نُشر أمس، على بيانات مهمة.']
], [
  ['Completa: La empresa ___ director dimitió ha anunciado cambios.', [
    'que', 'cuyo', 'quien', 'donde'
  ], 1, '«Cuyo» expresa posesión y concuerda con el nombre que le sigue.'],
  ['¿Qué expresa «lo que» en esta oración: «No comprendo lo que dices»?', [
    'Posesión',
    'Una idea o cosa no especificada',
    'Lugar',
    'Tiempo'
  ], 1, '«Lo que» introduce una referencia neutra a una idea o contenido.']
]),

L(45, 'El uso avanzado de ser y estar', [
  ['ser consciente', 'أن يكون واعياً'],
  ['estar dispuesto', 'أن يكون مستعداً'],
  ['ser responsable', 'أن يكون مسؤولاً'],
  ['estar pendiente', 'أن يكون منتبهاً / مترقباً'],
  ['ser propio de', 'أن يكون من سمات'],
  ['estar sujeto a', 'أن يكون خاضعاً لـ']
], [
  ['Es importante ser consciente de las consecuencias.', 'من المهم أن يكون الإنسان واعياً بالعواقب.'],
  ['Estamos dispuestos a colaborar con otras organizaciones.', 'نحن مستعدون للتعاون مع منظمات أخرى.'],
  ['El contrato está sujeto a determinadas condiciones.', 'يخضع العقد لشروط محددة.']
], [
  ['Completa: La decisión ___ sujeta a la aprobación del consejo.', [
    'es', 'está', 'sea', 'esté'
  ], 1, '«Estar sujeto a» es una expresión fija que indica dependencia de una condición.'],
  ['Completa: Ese comportamiento ___ propio de una persona responsable.', [
    'está', 'es', 'esté', 'estaba'
  ], 1, '«Ser propio de» expresa una característica o cualidad.']
]),

L(46, 'El subjuntivo en contextos avanzados', [
  ['dudar que', 'يشك في أن'],
  ['negar que', 'ينكر أن'],
  ['no es seguro que', 'ليس مؤكداً أن'],
  ['es probable que', 'من المحتمل أن'],
  ['temer que', 'يخشى أن'],
  ['no cabe duda de que', 'لا شك في أن']
], [
  ['Dudo que esa propuesta resuelva todos los problemas.', 'أشك في أن هذا المقترح سيحل جميع المشكلات.'],
  ['No es seguro que lleguen a tiempo.', 'ليس مؤكداً أنهم سيصلون في الوقت المحدد.'],
  ['No cabe duda de que la educación transforma las sociedades.', 'لا شك في أن التعليم يغير المجتمعات.']
], [
  ['Completa: Dudo que ellos ___ toda la información.', [
    'conocen', 'conozcan', 'conocerán', 'conocieron'
  ], 1, '«Dudar que» expresa incertidumbre y requiere subjuntivo.'],
  ['¿Qué modo se utiliza normalmente después de «no cabe duda de que» cuando se afirma un hecho?', [
    'Subjuntivo',
    'Indicativo',
    'Imperativo',
    'Infinitivo'
  ], 1, 'Cuando se presenta una información como cierta, se utiliza el indicativo.']
]),

L(47, 'El condicional compuesto y los arrepentimientos', [
  ['habría hecho', 'كان سيفعل'],
  ['debería haber', 'كان ينبغي أن'],
  ['podría haber', 'كان من الممكن أن'],
  ['me habría gustado', 'كنت أود'],
  ['arrepentirse de', 'يندم على'],
  ['oportunidad perdida', 'فرصة ضائعة']
], [
  ['Habría aceptado la oferta si hubiera conocido las condiciones.', 'كنت سأقبل العرض لو عرفت الشروط.'],
  ['Deberías haber informado al equipo con antelación.', 'كان ينبغي أن تبلغ الفريق مسبقاً.'],
  ['Me habría gustado participar en aquella conferencia.', 'كنت أود المشاركة في ذلك المؤتمر.']
], [
  ['Completa: Si me lo hubieras explicado, lo ___ comprendido.', [
    'habría', 'habré', 'había', 'hubiera'
  ], 0, 'La estructura irreal del pasado utiliza pluscuamperfecto de subjuntivo y condicional compuesto.'],
  ['¿Qué expresa «deberías haber estudiado»?', [
    'Una obligación futura',
    'Un consejo o reproche sobre el pasado',
    'Una acción habitual',
    'Una posibilidad presente'
  ], 1, '«Deberías haber + participio» expresa una acción pasada que habría sido conveniente realizar.']
]),

L(48, 'Las perífrasis verbales', [
  ['llevar + gerundio', 'استمرار الفعل منذ مدة'],
  ['seguir + gerundio', 'مواصلة الفعل'],
  ['acabar de + infinitivo', 'الانتهاء للتو من فعل'],
  ['dejar de + infinitivo', 'التوقف عن فعل'],
  ['ponerse a + infinitivo', 'الشروع في فعل'],
  ['venir + gerundio', 'استمرار الفعل خلال فترة سابقة']
], [
  ['Llevo tres años trabajando en esta empresa.', 'أعمل في هذه الشركة منذ ثلاث سنوات.'],
  ['A pesar de las dificultades, seguimos avanzando.', 'على الرغم من الصعوبات، نواصل التقدم.'],
  ['Acabo de recibir un mensaje del director.', 'تلقيت للتو رسالة من المدير.']
], [
  ['Completa: Llevo dos horas ___ este informe.', [
    'revisar', 'revisando', 'revisado', 'reviso'
  ], 1, '«Llevar + مدة + gerundio» expresa una acción que continúa desde un tiempo determinado.'],
  ['¿Qué significa «dejar de fumar»?', [
    'Empezar a fumar',
    'Continuar fumando',
    'Abandonar el hábito de fumar',
    'Fumar ocasionalmente'
  ], 2, '«Dejar de + infinitivo» indica el abandono de una actividad.']
]),

L(49, 'Los verbos con preposición y sus matices', [
  ['contar con', 'يعتمد على / يتوفر لديه'],
  ['carecer de', 'يفتقر إلى'],
  ['aspirar a', 'يطمح إلى'],
  ['insistir en', 'يصر على'],
  ['contribuir a', 'يساهم في'],
  ['responsabilizarse de', 'يتحمل مسؤولية']
], [
  ['El proyecto cuenta con el apoyo de varias instituciones.', 'يحظى المشروع بدعم عدة مؤسسات.'],
  ['La organización carece de recursos suficientes.', 'تفتقر المنظمة إلى الموارد الكافية.'],
  ['Todos debemos contribuir a mejorar la situación.', 'يجب علينا جميعاً المساهمة في تحسين الوضع.']
], [
  ['Completa: La candidata aspira ___ un puesto directivo.', [
    'en', 'a', 'de', 'con'
  ], 1, 'El verbo «aspirar» lleva la preposición «a» cuando significa desear alcanzar algo.'],
  ['Completa: Debemos responsabilizarnos ___ nuestras decisiones.', [
    'a', 'de', 'en', 'por'
  ], 1, 'La construcción correcta es «responsabilizarse de algo».']
]),

L(50, 'Los modismos y las expresiones coloquiales', [
  ['dar en el clavo', 'يصيب كبد الحقيقة'],
  ['estar al tanto', 'يكون على اطلاع'],
  ['echar una mano', 'يقدم المساعدة'],
  ['no tener pelos en la lengua', 'يتحدث بصراحة شديدة'],
  ['costar un ojo de la cara', 'يكلف كثيراً جداً'],
  ['ponerse las pilas', 'يشد حيله ويبذل جهداً']
], [
  ['Con tu comentario has dado en el clavo.', 'لقد أصبت كبد الحقيقة بتعليقك.'],
  ['Estoy al tanto de los últimos cambios del proyecto.', 'أنا على اطلاع بآخر التغييرات في المشروع.'],
  ['Necesitamos que todos se pongan las pilas para terminar a tiempo.', 'نحتاج إلى أن يشد الجميع حيلهم لإنهاء العمل في الوقت المحدد.']
], [
  ['¿Qué significa «echar una mano»?', [
    'Criticar a alguien',
    'Ayudar a alguien',
    'Ignorar un problema',
    'Abandonar un trabajo'
  ], 1, '«Echar una mano» es una expresión coloquial que significa ayudar.'],
  ['Si algo «cuesta un ojo de la cara», significa que...', [
    'Es gratuito',
    'Es muy barato',
    'Es extremadamente caro',
    'Es fácil de conseguir'
  ], 2, 'La expresión indica que algo tiene un precio muy elevado.']
]),

L(51, 'La voz pasiva y las construcciones impersonales', [
  ['fue aprobado', 'تمت الموافقة عليه'],
  ['se considera', 'يُعتبر'],
  ['se ha anunciado', 'تم الإعلان'],
  ['ser llevado a cabo', 'أن يتم تنفيذه'],
  ['sujeto de la oración', 'فاعل الجملة النحوي'],
  ['agente de la acción', 'القائم بالفعل']
], [
  ['El proyecto fue aprobado por unanimidad.', 'تمت الموافقة على المشروع بالإجماع.'],
  ['Se considera que la medida tendrá efectos positivos.', 'يُعتقد أن الإجراء سيكون له آثار إيجابية.'],
  ['Las nuevas normas serán aplicadas a partir del próximo mes.', 'سيتم تطبيق القواعد الجديدة اعتباراً من الشهر المقبل.']
], [
  ['Transforma: «La comisión aprobó el informe».', [
    'El informe aprobó la comisión.',
    'El informe fue aprobado por la comisión.',
    'La comisión fue aprobada.',
    'Se aprobaron la comisión.'
  ], 1, 'La pasiva utiliza «ser + participio» y puede incluir el agente introducido por «por».'],
  ['¿Qué expresa «Se trabaja mucho aquí»?', [
    'Una acción reflexiva',
    'Una construcción impersonal',
    'Una orden directa',
    'Una acción futura'
  ], 1, 'La oración presenta una actividad sin identificar un sujeto concreto.']
]),

L(52, 'Los tiempos del pasado y la narración', [
  ['pretérito indefinido', 'الماضي البسيط'],
  ['pretérito imperfecto', 'الماضي المستمر أو الاعتيادي'],
  ['pluscuamperfecto', 'الماضي الأسبق'],
  ['acción puntual', 'حدث محدد'],
  ['acción habitual', 'حدث متكرر أو اعتيادي'],
  ['marco narrativo', 'الإطار السردي']
], [
  ['Cuando llegué, todos estaban esperando.', 'عندما وصلت، كان الجميع ينتظرون.'],
  ['Nunca había visto una ciudad tan impresionante.', 'لم أكن قد رأيت مدينة مبهرة كهذه من قبل.'],
  ['Mientras trabajaba, recibió una llamada inesperada.', 'بينما كان يعمل، تلقى مكالمة غير متوقعة.']
], [
  ['Completa: Cuando era niño, ___ al fútbol todos los días.', [
    'jugué', 'jugaba', 'había jugado', 'jugaré'
  ], 1, 'El imperfecto expresa hábitos y acciones repetidas en el pasado.'],
  ['Completa: Cuando llegamos, la película ya ___.', [
    'empezó', 'empezaba', 'había empezado', 'empezará'
  ], 2, 'El pluscuamperfecto expresa una acción anterior a otra acción pasada.']
]),

L(53, 'La precisión léxica y los falsos amigos', [
  ['actualmente', 'في الوقت الحالي'],
  ['realizar', 'ينفذ / ينجز'],
  ['asistir', 'يحضر'],
  ['éxito', 'نجاح'],
  ['constipado', 'مصاب بالزكام'],
  ['embarazada', 'حامل']
], [
  ['Actualmente trabajo en una empresa internacional.', 'أعمل حالياً في شركة دولية.'],
  ['El equipo logró realizar todas las tareas previstas.', 'تمكن الفريق من إنجاز جميع المهام المخطط لها.'],
  ['Ayer asistí a una conferencia sobre innovación.', 'حضرت أمس مؤتمراً عن الابتكار.']
], [
  ['¿Qué significa «actualmente»?', [
    'Eventualmente',
    'En la actualidad',
    'Antiguamente',
    'En el futuro'
  ], 1, '«Actualmente» significa en este momento o en la época presente.'],
  ['En español, «asistir a una reunión» significa...', [
    'Ayudar a organizarla',
    'Estar presente en ella',
    'Cancelar la reunión',
    'Dirigirla necesariamente'
  ], 1, '«Asistir a» significa acudir o estar presente en un acontecimiento.']
]),

L(54, 'La descripción precisa de personas y situaciones', [
  ['aspecto físico', 'المظهر الجسدي'],
  ['rasgos de personalidad', 'سمات الشخصية'],
  ['comportamiento habitual', 'السلوك المعتاد'],
  ['actitud conciliadora', 'موقف توفيقي'],
  ['carácter reservado', 'طبع متحفظ'],
  ['descripción detallada', 'وصف تفصيلي']
], [
  ['Aunque parece reservado, es una persona muy sociable.', 'على الرغم من أنه يبدو متحفظاً، فإنه شخص اجتماعي جداً.'],
  ['Su actitud conciliadora facilitó la resolución del conflicto.', 'ساهم موقفه التوفيقي في حل النزاع.'],
  ['La descripción detallada permitió identificar al responsable.', 'سمح الوصف التفصيلي بتحديد الشخص المسؤول.']
], [
  ['¿Qué significa tener un carácter reservado?', [
    'Ser muy hablador',
    'Ser discreto y poco abierto al principio',
    'Ser agresivo',
    'Ser irresponsable'
  ], 1, 'Una persona reservada suele mostrar prudencia al expresar sus sentimientos u opiniones.'],
  ['Completa: Aunque ___ serio, tiene un gran sentido del humor.', [
    'parece', 'parezca', 'parecerá', 'pareció'
  ], 0, 'Con «aunque» y una característica presentada como real, se utiliza indicativo.']
]),

L(55, 'Las hipótesis y las situaciones imaginarias', [
  ['en caso de que', 'في حالة أن'],
  ['siempre que', 'بشرط أن'],
  ['a condición de que', 'بشرط أن'],
  ['suponiendo que', 'بافتراض أن'],
  ['salvo que', 'ما لم'],
  ['con tal de que', 'شريطة أن']
], [
  ['En caso de que surja algún problema, avísame inmediatamente.', 'في حالة ظهور أي مشكلة، أبلغني فوراً.'],
  ['Podremos continuar siempre que tengamos los recursos necesarios.', 'يمكننا الاستمرار بشرط توفر الموارد اللازمة.'],
  ['Te prestaré el coche a condición de que conduzcas con cuidado.', 'سأعيرك السيارة بشرط أن تقود بحذر.']
], [
  ['Completa: En caso de que ___ algún cambio, te llamaré.', [
    'hay', 'haya', 'habrá', 'hubo'
  ], 1, '«En caso de que» expresa una condición y requiere subjuntivo.'],
  ['Completa: Aceptaremos la propuesta siempre que ___ razonable.', [
    'es', 'sea', 'será', 'fue'
  ], 1, '«Siempre que» con sentido de condición exige subjuntivo.']
]),

L(56, 'La comunicación diplomática y las fórmulas de cortesía', [
  ['quisiera plantear', 'أود أن أطرح'],
  ['tendría la amabilidad', 'هل تتكرم'],
  ['agradecería que', 'سأكون ممتناً لو'],
  ['permítame señalar', 'اسمح لي أن أشير'],
  ['con el debido respeto', 'مع كامل الاحترام'],
  ['quedo a su disposición', 'أبقى رهن إشارتكم']
], [
  ['Quisiera plantear una cuestión relacionada con el acuerdo.', 'أود طرح مسألة تتعلق بالاتفاق.'],
  ['Agradecería que nos enviaran la documentación pendiente.', 'سأكون ممتناً لو أرسلتم إلينا الوثائق المتبقية.'],
  ['Quedo a su disposición para cualquier aclaración adicional.', 'أبقى رهن إشارتكم لأي توضيح إضافي.']
], [
  ['¿Cuál es la función de «agradecería que»?', [
    'Dar una orden directa',
    'Formular una petición cortés',
    'Expresar una prohibición',
    'Describir una costumbre'
  ], 1, 'Es una fórmula diplomática y cortés para solicitar algo.'],
  ['Completa: Agradecería que me ___ una respuesta cuanto antes.', [
    'envían', 'enviaran', 'enviarán', 'enviaron'
  ], 1, '«Agradecería que» suele ir seguido de imperfecto de subjuntivo cuando se formula una petición cortés.']
]),

L(57, 'Las reuniones y las presentaciones profesionales', [
  ['orden del día', 'جدول الأعمال'],
  ['tomar la palabra', 'أخذ الكلمة'],
  ['ceder la palabra', 'إعطاء الكلمة'],
  ['resumir los puntos clave', 'تلخيص النقاط الرئيسية'],
  ['llegar a una conclusión', 'الوصول إلى نتيجة'],
  ['acta de la reunión', 'محضر الاجتماع']
], [
  ['Antes de empezar, revisaremos el orden del día.', 'قبل البدء، سنراجع جدول الأعمال.'],
  ['Si alguien desea intervenir, puede tomar la palabra.', 'إذا رغب أحد في المداخلة، يمكنه أخذ الكلمة.'],
  ['Al final de la reunión, se redactará el acta correspondiente.', 'في نهاية الاجتماع، سيُحرر محضر الاجتماع المناسب.']
], [
  ['¿Qué significa «tomar la palabra»?', [
    'Abandonar una reunión',
    'Empezar a hablar en una reunión',
    'Escribir un informe',
    'Cambiar el tema'
  ], 1, 'La expresión significa intervenir oralmente en una conversación o reunión.'],
  ['¿Qué documento recoge los temas tratados y los acuerdos?', [
    'El orden del día',
    'El acta de la reunión',
    'La invitación',
    'El presupuesto'
  ], 1, 'El acta registra los puntos tratados, las decisiones y los acuerdos.']
]),

L(58, 'La innovación y el pensamiento creativo', [
  ['pensamiento divergente', 'التفكير التباعدي'],
  ['generación de ideas', 'توليد الأفكار'],
  ['solución innovadora', 'حل مبتكر'],
  ['romper esquemas', 'كسر الأنماط التقليدية'],
  ['proceso creativo', 'العملية الإبداعية'],
  ['mejora continua', 'التحسين المستمر']
], [
  ['El pensamiento divergente permite explorar distintas soluciones.', 'يسمح التفكير التباعدي باستكشاف حلول مختلفة.'],
  ['La innovación requiere un entorno abierto a nuevas ideas.', 'يتطلب الابتكار بيئة منفتحة على الأفكار الجديدة.'],
  ['La mejora continua es esencial para mantener la competitividad.', 'التحسين المستمر ضروري للحفاظ على القدرة التنافسية.']
], [
  ['¿Qué caracteriza al pensamiento divergente?', [
    'Buscar una única respuesta inmediata',
    'Explorar múltiples posibilidades',
    'Evitar cualquier cambio',
    'Repetir procedimientos sin analizarlos'
  ], 1, 'El pensamiento divergente genera diferentes alternativas ante un problema.'],
  ['Completa: Es necesario que la organización ___ nuevas ideas.', [
    'promueve', 'promueva', 'promoverá', 'promovió'
  ], 1, '«Es necesario que» requiere subjuntivo.']
]),

L(59, 'La ética profesional y la responsabilidad social', [
  ['código de conducta', 'مدونة السلوك'],
  ['conflicto de intereses', 'تضارب المصالح'],
  ['integridad profesional', 'النزاهة المهنية'],
  ['responsabilidad social', 'المسؤولية الاجتماعية'],
  ['prácticas transparentes', 'الممارسات الشفافة'],
  ['compromiso ético', 'الالتزام الأخلاقي']
], [
  ['La integridad profesional debe orientar todas nuestras decisiones.', 'ينبغي أن توجه النزاهة المهنية جميع قراراتنا.'],
  ['Las organizaciones necesitan políticas para evitar conflictos de intereses.', 'تحتاج المنظمات إلى سياسات لتجنب تضارب المصالح.'],
  ['La responsabilidad social implica tener en cuenta el impacto de nuestras acciones.', 'تتضمن المسؤولية الاجتماعية مراعاة أثر أفعالنا.']
], [
  ['¿Qué es un conflicto de intereses?', [
    'Una diferencia de horario',
    'Una situación en la que intereses personales pueden afectar decisiones profesionales',
    'Una reunión de equipo',
    'Una estrategia publicitaria'
  ], 1, 'Existe cuando los intereses personales pueden comprometer la imparcialidad profesional.'],
  ['Completa: Es fundamental que los empleados ___ el código de conducta.', [
    'respetan', 'respeten', 'respetarán', 'respetaron'
  ], 1, 'La expresión «es fundamental que» exige subjuntivo.']
]),

L(60, 'La síntesis y la comprensión de textos complejos', [
  ['idea central', 'الفكرة المحورية'],
  ['información implícita', 'المعلومات الضمنية'],
  ['deducir el significado', 'استنتاج المعنى'],
  ['resumir argumentos', 'تلخيص الحجج'],
  ['coherencia textual', 'ترابط النص'],
  ['interpretación global', 'الفهم الشامل']
], [
  ['Para comprender un texto complejo, es necesario identificar su idea central.', 'لفهم نص معقد، من الضروري تحديد فكرته المحورية.'],
  ['El lector debe ser capaz de deducir información que no aparece explícitamente.', 'ينبغي للقارئ أن يكون قادراً على استنتاج معلومات غير مذكورة صراحة.'],
  ['Una buena síntesis conserva los argumentos esenciales sin repetir todo el contenido.', 'يحافظ التلخيص الجيد على الحجج الأساسية دون تكرار المحتوى كاملاً.']
], [
  ['¿Qué significa información implícita?', [
    'Información expresada directamente',
    'Información que se puede inferir aunque no se diga explícitamente',
    'Información irrelevante',
    'Información presentada en una tabla'
  ], 1, 'La información implícita no se expresa directamente, pero puede deducirse del contexto.'],
  ['¿Cuál es el objetivo principal de una síntesis?', [
    'Reproducir cada frase del texto',
    'Presentar las ideas esenciales de forma breve y coherente',
    'Añadir opiniones sin fundamento',
    'Eliminar la idea central'
  ], 1, 'Una síntesis reúne las ideas fundamentales y las presenta de forma organizada y concisa.']
])

);

/* ===== الدروس 61 - 80: الإسبانية B2 ===== */

window.LESSONS_ES_B2.push(

L(61, 'Los registros lingüísticos y la adaptación del discurso', [
  ['registro formal', 'الأسلوب الرسمي'],
  ['registro coloquial', 'الأسلوب العامي'],
  ['adecuación lingüística', 'ملاءمة اللغة للسياق'],
  ['tono persuasivo', 'النبرة الإقناعية'],
  ['lenguaje especializado', 'اللغة المتخصصة'],
  ['adaptar el discurso', 'تكييف الخطاب']
], [
  ['Es importante adaptar el discurso al público al que nos dirigimos.', 'من المهم تكييف الخطاب مع الجمهور الذي نخاطبه.'],
  ['En una entrevista de trabajo conviene utilizar un registro formal.', 'من الأفضل استخدام أسلوب رسمي في مقابلة العمل.'],
  ['El tono persuasivo debe resultar convincente, pero no agresivo.', 'ينبغي أن تكون النبرة الإقناعية مقنعة دون أن تكون عدوانية.']
], [
  ['¿Qué significa adecuación lingüística?', [
    'Utilizar siempre las mismas palabras',
    'Adaptar el lenguaje al contexto y al destinatario',
    'Evitar los términos especializados',
    'Hablar exclusivamente de manera informal'
  ], 1, 'La adecuación lingüística consiste en elegir el lenguaje apropiado para cada situación.'],
  ['Completa: Es conveniente que el ponente ___ su discurso al público.', [
    'adapta', 'adapte', 'adaptará', 'adaptó'
  ], 1, '«Es conveniente que» expresa recomendación y requiere subjuntivo.']
]),

L(62, 'La ironía, el sarcasmo y el sentido figurado', [
  ['ironía', 'السخرية غير المباشرة'],
  ['sarcasmo', 'التهكم اللاذع'],
  ['doble sentido', 'المعنى المزدوج'],
  ['sentido figurado', 'المعنى المجازي'],
  ['comentario mordaz', 'تعليق لاذع'],
  ['interpretar el contexto', 'تفسير السياق']
], [
  ['Su comentario parecía un elogio, pero en realidad contenía cierta ironía.', 'بدا تعليقه كأنه مديح، لكنه في الحقيقة كان يحمل شيئاً من السخرية.'],
  ['El sarcasmo puede resultar ofensivo si no existe confianza entre los interlocutores.', 'قد يكون التهكم جارحاً إذا لم تكن هناك ثقة بين المتحدثين.'],
  ['Para comprender el doble sentido, es necesario interpretar el contexto.', 'لفهم المعنى المزدوج، من الضروري تفسير السياق.']
], [
  ['¿Qué caracteriza a la ironía?', [
    'Decir siempre exactamente lo que se piensa',
    'Expresar algo cuyo significado puede ser distinto del literal',
    'Utilizar únicamente vocabulario técnico',
    'Repetir una información'
  ], 1, 'La ironía consiste en expresar algo cuyo sentido real puede diferir del significado literal.'],
  ['¿Qué elemento ayuda a interpretar el sarcasmo?', [
    'El contexto y el tono',
    'Únicamente la ortografía',
    'El número de palabras',
    'La velocidad de lectura'
  ], 0, 'El tono y el contexto son fundamentales para reconocer el sarcasmo.']
]),

L(63, 'La causa, la finalidad y la condición', [
  ['con el fin de que', 'بهدف أن'],
  ['dado que', 'نظراً إلى أن'],
  ['puesto que', 'بما أن'],
  ['a menos que', 'ما لم'],
  ['para que', 'لكي'],
  ['siempre y cuando', 'طالما أن / بشرط أن']
], [
  ['Hemos reorganizado el equipo con el fin de que el trabajo sea más eficiente.', 'أعدنا تنظيم الفريق لكي يصبح العمل أكثر كفاءة.'],
  ['Dado que faltan algunos documentos, tendremos que aplazar la reunión.', 'نظراً إلى نقص بعض المستندات، سنضطر إلى تأجيل الاجتماع.'],
  ['Puedes participar siempre y cuando cumplas los requisitos.', 'يمكنك المشاركة بشرط أن تستوفي المتطلبات.']
], [
  ['Completa: Te explicaré el procedimiento para que lo ___ correctamente.', [
    'comprendes', 'comprendas', 'comprenderás', 'comprendiste'
  ], 1, '«Para que» expresa finalidad y exige subjuntivo.'],
  ['¿Cuál de estas expresiones introduce una causa?', [
    'A menos que',
    'Dado que',
    'Con el fin de que',
    'Siempre y cuando'
  ], 1, '«Dado que» introduce una explicación causal.']
]),

L(64, 'Los pronombres y las referencias dentro del discurso', [
  ['referencia anafórica', 'الإحالة إلى عنصر سابق'],
  ['referencia catafórica', 'الإحالة إلى عنصر لاحق'],
  ['pronombre demostrativo', 'ضمير الإشارة'],
  ['pronombre indefinido', 'ضمير النكرة'],
  ['evitar repeticiones', 'تجنب التكرار'],
  ['cohesión gramatical', 'الترابط النحوي']
], [
  ['María presentó una propuesta y esta fue aceptada por unanimidad.', 'قدمت ماريا مقترحاً وتمت الموافقة عليه بالإجماع.'],
  ['Algunos participantes llegaron tarde; otros no asistieron.', 'وصل بعض المشاركين متأخرين، بينما لم يحضر آخرون.'],
  ['La cohesión gramatical permite relacionar las distintas partes de un texto.', 'يسمح الترابط النحوي بربط الأجزاء المختلفة للنص.']
], [
  ['¿Cuál es la función de un pronombre?', [
    'Sustituir o hacer referencia a un nombre',
    'Indicar exclusivamente el tiempo',
    'Describir una acción',
    'Modificar siempre un adverbio'
  ], 0, 'Los pronombres pueden sustituir a los nombres o hacer referencia a ellos.'],
  ['En «Juan compró un libro y lo leyó», ¿a qué se refiere «lo»?', [
    'A Juan',
    'A compró',
    'Al libro',
    'A una persona desconocida'
  ], 2, 'El pronombre «lo» sustituye al complemento directo «un libro».']
]),

L(65, 'La formación de palabras y la derivación', [
  ['prefijo', 'سابقة'],
  ['sufijo', 'لاحقة'],
  ['derivación', 'الاشتقاق'],
  ['composición', 'التركيب'],
  ['familia léxica', 'عائلة الكلمات'],
  ['cambio de categoría', 'تغيير الفئة النحوية']
], [
  ['La palabra «desconocido» se forma mediante un prefijo.', 'تتكون كلمة «مجهول» بإضافة سابقة.'],
  ['El sufijo «-mente» permite formar muchos adverbios.', 'تتيح اللاحقة «-mente» تكوين العديد من الظروف.'],
  ['Conocer una familia léxica facilita la ampliación del vocabulario.', 'يسهل التعرف على عائلة الكلمات توسيع المفردات.']
], [
  ['¿Qué es un prefijo?', [
    'Un elemento que se añade al principio de una palabra',
    'Una palabra que siempre aparece al final',
    'Una forma verbal',
    'Un signo de puntuación'
  ], 0, 'El prefijo se coloca antes de la base léxica.'],
  ['¿Cómo se forma normalmente «rápidamente»?', [
    'Con un prefijo',
    'Con el sufijo -mente',
    'Mediante una contracción',
    'Con un pronombre'
  ], 1, 'El sufijo «-mente» se añade a la forma femenina del adjetivo para formar adverbios.']
]),

L(66, 'La comunicación digital y la netiqueta', [
  ['netiqueta', 'آداب التواصل عبر الإنترنت'],
  ['huella digital', 'البصمة الرقمية'],
  ['ciberacoso', 'التنمر الإلكتروني'],
  ['privacidad en línea', 'الخصوصية على الإنترنت'],
  ['comunicación asincrónica', 'التواصل غير المتزامن'],
  ['identidad digital', 'الهوية الرقمية']
], [
  ['La netiqueta establece normas de respeto en los espacios digitales.', 'تحدد آداب التواصل عبر الإنترنت قواعد الاحترام في المساحات الرقمية.'],
  ['Debemos proteger nuestra privacidad en línea.', 'ينبغي لنا حماية خصوصيتنا على الإنترنت.'],
  ['La huella digital puede permanecer durante muchos años.', 'قد تبقى البصمة الرقمية لسنوات عديدة.']
], [
  ['¿Qué significa comunicación asincrónica?', [
    'Comunicación que ocurre necesariamente en tiempo real',
    'Comunicación en la que los participantes no responden al mismo tiempo',
    'Comunicación exclusivamente presencial',
    'Comunicación sin palabras'
  ], 1, 'La comunicación asincrónica permite que los participantes respondan en momentos diferentes.'],
  ['¿Qué es la netiqueta?', [
    'Un programa informático',
    'Un conjunto de normas de comportamiento en internet',
    'Una red social',
    'Una contraseña'
  ], 1, 'La netiqueta reúne normas de cortesía y respeto en la comunicación digital.']
]),

L(67, 'La migración y la integración social', [
  ['movimiento migratorio', 'حركة الهجرة'],
  ['integración social', 'الاندماج الاجتماعي'],
  ['país de acogida', 'البلد المضيف'],
  ['comunidad de origen', 'مجتمع المنشأ'],
  ['reagrupación familiar', 'لمّ شمل الأسرة'],
  ['diversidad demográfica', 'التنوع السكاني']
], [
  ['La integración social requiere oportunidades de participación.', 'يتطلب الاندماج الاجتماعي فرصاً للمشاركة.'],
  ['Muchas personas mantienen vínculos con su comunidad de origen.', 'يحافظ كثير من الأشخاص على روابطهم مع مجتمعهم الأصلي.'],
  ['La reagrupación familiar puede facilitar el proceso de adaptación.', 'يمكن للمّ شمل الأسرة أن يسهل عملية التكيف.']
], [
  ['¿Qué significa país de acogida?', [
    'El país del que una persona sale',
    'El país que recibe a personas procedentes de otros lugares',
    'El país donde nació una persona',
    'Un país sin población extranjera'
  ], 1, 'El país de acogida es aquel que recibe a personas migrantes.'],
  ['Completa: Es importante que las comunidades ___ espacios de integración.', [
    'crean', 'creen', 'crearán', 'crearon'
  ], 1, '«Es importante que» exige subjuntivo.']
]),

L(68, 'La desigualdad y la inclusión social', [
  ['desigualdad económica', 'التفاوت الاقتصادي'],
  ['inclusión social', 'الإدماج الاجتماعي'],
  ['igualdad de oportunidades', 'تكافؤ الفرص'],
  ['cohesión social', 'التماسك الاجتماعي'],
  ['grupos vulnerables', 'الفئات الأكثر هشاشة'],
  ['movilidad social', 'الحراك الاجتماعي']
], [
  ['La igualdad de oportunidades debe ser una prioridad de las políticas públicas.', 'ينبغي أن يكون تكافؤ الفرص أولوية للسياسات العامة.'],
  ['La inclusión social fortalece la cohesión de una comunidad.', 'يعزز الإدماج الاجتماعي تماسك المجتمع.'],
  ['Las políticas educativas pueden favorecer la movilidad social.', 'يمكن للسياسات التعليمية تعزيز الحراك الاجتماعي.']
], [
  ['¿Qué significa movilidad social?', [
    'El desplazamiento físico entre ciudades',
    'El cambio de posición socioeconómica de una persona o grupo',
    'El movimiento de mercancías',
    'La migración internacional exclusivamente'
  ], 1, 'La movilidad social describe los cambios en la posición social o económica.'],
  ['Completa: Es necesario que todos ___ las mismas oportunidades.', [
    'tienen', 'tengan', 'tendrán', 'tuvieron'
  ], 1, 'La expresión «es necesario que» requiere subjuntivo.']
]),

L(69, 'La energía y la transición energética', [
  ['transición energética', 'التحول في مجال الطاقة'],
  ['eficiencia energética', 'كفاءة الطاقة'],
  ['combustibles fósiles', 'الوقود الأحفوري'],
  ['energía solar', 'الطاقة الشمسية'],
  ['almacenamiento energético', 'تخزين الطاقة'],
  ['red eléctrica', 'شبكة الكهرباء']
], [
  ['La transición energética exige inversiones a largo plazo.', 'يتطلب التحول في مجال الطاقة استثمارات طويلة الأجل.'],
  ['La eficiencia energética permite reducir el consumo.', 'تسمح كفاءة الطاقة بخفض الاستهلاك.'],
  ['El almacenamiento energético es esencial para aprovechar algunas fuentes renovables.', 'يعد تخزين الطاقة ضرورياً للاستفادة من بعض مصادر الطاقة المتجددة.']
], [
  ['¿Qué significa eficiencia energética?', [
    'Utilizar más energía para obtener el mismo resultado',
    'Obtener el mismo resultado utilizando menos energía',
    'Eliminar todas las fuentes de energía',
    'Aumentar el desperdicio energético'
  ], 1, 'La eficiencia energética consiste en aprovechar mejor la energía disponible.'],
  ['Completa: Si se modernizara la red eléctrica, se ___ las pérdidas.', [
    'reducen', 'reducirían', 'reducirán', 'redujeron'
  ], 1, 'La estructura hipotética utiliza imperfecto de subjuntivo y condicional.']
]),

L(70, 'La agricultura y la seguridad alimentaria', [
  ['seguridad alimentaria', 'الأمن الغذائي'],
  ['producción agrícola', 'الإنتاج الزراعي'],
  ['cadena de suministro', 'سلسلة الإمداد'],
  ['cultivos resistentes', 'المحاصيل المقاومة'],
  ['gestión del agua', 'إدارة المياه'],
  ['soberanía alimentaria', 'السيادة الغذائية']
], [
  ['La seguridad alimentaria depende de diversos factores económicos y ambientales.', 'يعتمد الأمن الغذائي على عوامل اقتصادية وبيئية متعددة.'],
  ['Los agricultores necesitan cultivos resistentes a las condiciones climáticas extremas.', 'يحتاج المزارعون إلى محاصيل مقاومة للظروف المناخية القاسية.'],
  ['Una gestión eficiente del agua mejora la producción agrícola.', 'تحسن الإدارة الفعالة للمياه الإنتاج الزراعي.']
], [
  ['¿Qué es la seguridad alimentaria?', [
    'La disponibilidad y el acceso a alimentos suficientes y adecuados',
    'La exportación exclusiva de productos agrícolas',
    'El almacenamiento de productos industriales',
    'La producción de alimentos sin control'
  ], 0, 'La seguridad alimentaria se relaciona con la disponibilidad y el acceso a alimentos adecuados.'],
  ['Completa: Es fundamental que los agricultores ___ el agua responsablemente.', [
    'utilizan', 'utilicen', 'utilizarán', 'utilizaron'
  ], 1, '«Es fundamental que» requiere subjuntivo.']
]),

L(71, 'La gestión de proyectos y el liderazgo', [
  ['gestión de proyectos', 'إدارة المشاريع'],
  ['liderazgo participativo', 'القيادة التشاركية'],
  ['asignación de recursos', 'تخصيص الموارد'],
  ['evaluación de riesgos', 'تقييم المخاطر'],
  ['indicadores de rendimiento', 'مؤشرات الأداء'],
  ['objetivos estratégicos', 'الأهداف الاستراتيجية']
], [
  ['Una gestión eficaz de proyectos requiere una planificación detallada.', 'تتطلب الإدارة الفعالة للمشاريع تخطيطاً تفصيلياً.'],
  ['El liderazgo participativo fomenta la colaboración entre los miembros del equipo.', 'تشجع القيادة التشاركية التعاون بين أعضاء الفريق.'],
  ['La evaluación de riesgos permite anticipar posibles dificultades.', 'يسمح تقييم المخاطر باستباق الصعوبات المحتملة.']
], [
  ['¿Qué es un indicador de rendimiento?', [
    'Una medida utilizada para evaluar resultados',
    'Una opinión personal',
    'Una descripción informal',
    'Un gasto administrativo'
  ], 0, 'Los indicadores de rendimiento permiten medir el progreso y los resultados.'],
  ['Completa: El director pidió que el equipo ___ un informe mensual.', [
    'prepara', 'preparara', 'preparará', 'preparó'
  ], 1, 'Después de «pidió que», en un contexto pasado, se utiliza imperfecto de subjuntivo.']
]),

L(72, 'La planificación estratégica y la toma de decisiones', [
  ['análisis DAFO', 'تحليل نقاط القوة والضعف والفرص والتهديدات'],
  ['ventaja competitiva', 'الميزة التنافسية'],
  ['objetivo a largo plazo', 'هدف طويل الأجل'],
  ['toma de decisiones', 'اتخاذ القرارات'],
  ['plan de contingencia', 'خطة الطوارئ'],
  ['evaluación de resultados', 'تقييم النتائج']
], [
  ['El análisis DAFO ayuda a identificar fortalezas y debilidades.', 'يساعد تحليل نقاط القوة والضعف والفرص والتهديدات على تحديد عناصر القوة والضعف.'],
  ['Toda organización necesita objetivos estratégicos claros.', 'تحتاج كل منظمة إلى أهداف استراتيجية واضحة.'],
  ['Un plan de contingencia permite responder ante situaciones imprevistas.', 'تتيح خطة الطوارئ الاستجابة للمواقف غير المتوقعة.']
], [
  ['¿Qué analiza el modelo DAFO?', [
    'Únicamente los ingresos',
    'Fortalezas, debilidades, oportunidades y amenazas',
    'Solo la competencia',
    'El número de empleados'
  ], 1, 'DAFO corresponde a debilidades, amenazas, fortalezas y oportunidades.'],
  ['Completa: Es recomendable que la empresa ___ sus resultados periódicamente.', [
    'evalúa', 'evalúe', 'evaluará', 'evaluó'
  ], 1, '«Es recomendable que» requiere subjuntivo.']
]),

L(73, 'La inversión y los riesgos financieros', [
  ['riesgo financiero', 'المخاطر المالية'],
  ['diversificación', 'التنويع'],
  ['capital inicial', 'رأس المال الأولي'],
  ['flujo de caja', 'التدفق النقدي'],
  ['rentabilidad a largo plazo', 'الربحية على المدى الطويل'],
  ['pérdida potencial', 'الخسارة المحتملة']
], [
  ['La diversificación puede reducir la exposición a determinados riesgos.', 'يمكن للتنويع أن يقلل التعرض لبعض المخاطر.'],
  ['El flujo de caja es un indicador importante de la salud financiera.', 'يعد التدفق النقدي مؤشراً مهماً على السلامة المالية.'],
  ['Antes de invertir, conviene evaluar la pérdida potencial.', 'قبل الاستثمار، من الأفضل تقييم الخسارة المحتملة.']
], [
  ['¿Qué significa diversificación financiera?', [
    'Concentrar todo el capital en una sola opción',
    'Distribuir las inversiones entre diferentes activos',
    'Eliminar cualquier análisis',
    'Gastar todo el capital inicial'
  ], 1, 'La diversificación distribuye las inversiones para reducir la concentración del riesgo.'],
  ['Completa: Antes de invertir, es importante que ___ los riesgos.', [
    'analizas', 'analices', 'analizarás', 'analizaste'
  ], 1, '«Es importante que» requiere subjuntivo.']
]),

L(74, 'La innovación educativa y las nuevas metodologías', [
  ['aprendizaje colaborativo', 'التعلم التعاوني'],
  ['aula invertida', 'الفصل المقلوب'],
  ['evaluación continua', 'التقييم المستمر'],
  ['competencia digital', 'الكفاءة الرقمية'],
  ['aprendizaje basado en proyectos', 'التعلم القائم على المشاريع'],
  ['autonomía del estudiante', 'استقلالية الطالب']
], [
  ['El aprendizaje colaborativo favorece el intercambio de conocimientos.', 'يعزز التعلم التعاوني تبادل المعرفة.'],
  ['La evaluación continua permite detectar dificultades a tiempo.', 'يسمح التقييم المستمر باكتشاف الصعوبات في وقت مبكر.'],
  ['La autonomía del estudiante es uno de los objetivos de la educación moderna.', 'تعد استقلالية الطالب أحد أهداف التعليم الحديث.']
], [
  ['¿Qué caracteriza al aula invertida?', [
    'Los alumnos solo escuchan explicaciones en clase',
    'Parte del contenido se estudia antes de la clase y el tiempo presencial se dedica a actividades',
    'Se eliminan todas las tareas',
    'No existe interacción entre alumnos'
  ], 1, 'En el aula invertida, el estudiante prepara contenidos antes y aprovecha la clase para practicar y debatir.'],
  ['Completa: Es importante que los alumnos ___ de forma autónoma.', [
    'trabajan', 'trabajen', 'trabajarán', 'trabajaron'
  ], 1, '«Es importante que» exige subjuntivo.']
]),

L(75, 'La salud mental y la gestión del estrés', [
  ['agotamiento emocional', 'الإرهاق العاطفي'],
  ['bienestar psicológico', 'الرفاه النفسي'],
  ['mecanismos de afrontamiento', 'آليات التكيف'],
  ['presión laboral', 'ضغط العمل'],
  ['equilibrio emocional', 'التوازن العاطفي'],
  ['apoyo psicológico', 'الدعم النفسي']
], [
  ['El agotamiento emocional puede afectar al rendimiento profesional.', 'قد يؤثر الإرهاق العاطفي في الأداء المهني.'],
  ['Mantener un equilibrio emocional contribuye al bienestar psicológico.', 'يساهم الحفاظ على التوازن العاطفي في الرفاه النفسي.'],
  ['Es importante que las organizaciones promuevan entornos laborales saludables.', 'من المهم أن تعزز المؤسسات بيئات عمل صحية.']
], [
  ['¿Qué significa agotamiento emocional?', [
    'Un estado de cansancio psicológico intenso',
    'Una mejora de la memoria',
    'Una habilidad profesional',
    'Una forma de entretenimiento'
  ], 0, 'El agotamiento emocional se refiere a un estado de desgaste psicológico.'],
  ['Completa: Es conveniente que las personas ___ tiempo para descansar.', [
    'reservan', 'reserven', 'reservarán', 'reservaron'
  ], 1, '«Es conveniente que» requiere subjuntivo.']
]),

L(76, 'Los derechos humanos y la justicia social', [
  ['dignidad humana', 'الكرامة الإنسانية'],
  ['acceso a la justicia', 'الوصول إلى العدالة'],
  ['debido proceso', 'الإجراءات القانونية الواجبة'],
  ['igualdad ante la ley', 'المساواة أمام القانون'],
  ['libertades individuales', 'الحريات الفردية'],
  ['protección jurídica', 'الحماية القانونية']
], [
  ['La dignidad humana debe respetarse en cualquier circunstancia.', 'يجب احترام الكرامة الإنسانية في جميع الظروف.'],
  ['El acceso a la justicia es un derecho fundamental.', 'الوصول إلى العدالة حق أساسي.'],
  ['La igualdad ante la ley constituye un principio esencial de una sociedad justa.', 'تشكل المساواة أمام القانون مبدأ أساسياً في المجتمع العادل.']
], [
  ['¿Qué significa debido proceso?', [
    'Una decisión sin investigación',
    'Un conjunto de garantías legales durante un procedimiento',
    'Una sanción automática',
    'Una negociación comercial'
  ], 1, 'El debido proceso protege los derechos de las personas durante los procedimientos legales.'],
  ['Completa: Es imprescindible que se ___ los derechos fundamentales.', [
    'respetan', 'respeten', 'respetarán', 'respetaron'
  ], 1, '«Es imprescindible que» requiere subjuntivo.']
]),

L(77, 'La cooperación internacional y el desarrollo', [
  ['ayuda humanitaria', 'المساعدات الإنسانية'],
  ['desarrollo sostenible', 'التنمية المستدامة'],
  ['cooperación multilateral', 'التعاون متعدد الأطراف'],
  ['asistencia técnica', 'المساعدة الفنية'],
  ['fortalecimiento institucional', 'تعزيز المؤسسات'],
  ['alianza estratégica', 'شراكة استراتيجية']
], [
  ['La cooperación multilateral facilita la coordinación entre distintos países.', 'يسهل التعاون متعدد الأطراف التنسيق بين الدول المختلفة.'],
  ['La asistencia técnica puede mejorar la capacidad de las instituciones.', 'يمكن للمساعدة الفنية تحسين قدرات المؤسسات.'],
  ['Las alianzas estratégicas contribuyen al desarrollo sostenible.', 'تساهم الشراكات الاستراتيجية في التنمية المستدامة.']
], [
  ['¿Qué significa cooperación multilateral?', [
    'Colaboración entre varios países o actores',
    'Un acuerdo exclusivamente individual',
    'Una relación comercial local',
    'Una competencia deportiva'
  ], 0, 'La cooperación multilateral implica la participación de varios países o instituciones.'],
  ['Completa: Es necesario que los socios ___ sus esfuerzos.', [
    'coordinan', 'coordinen', 'coordinarán', 'coordinaron'
  ], 1, '«Es necesario que» requiere subjuntivo.']
]),

L(78, 'La argumentación oral y las técnicas de debate', [
  ['sostener una postura', 'الدفاع عن موقف'],
  ['matizar una opinión', 'توضيح الرأي وتقييده'],
  ['intervenir oportunamente', 'التدخل في الوقت المناسب'],
  ['aportar pruebas', 'تقديم الأدلة'],
  ['cuestionar una premisa', 'التشكيك في مقدمة حجاجية'],
  ['mantener la coherencia', 'الحفاظ على الاتساق']
], [
  ['Es fundamental sostener una postura con argumentos bien fundamentados.', 'من الضروري الدفاع عن موقف بحجج قائمة على أسس قوية.'],
  ['Conviene matizar una opinión cuando existen excepciones relevantes.', 'من الأفضل تقييد الرأي عندما توجد استثناءات مهمة.'],
  ['Durante el debate, cada participante debe aportar pruebas pertinentes.', 'أثناء النقاش، ينبغي لكل مشارك تقديم أدلة مناسبة.']
], [
  ['¿Qué significa matizar una opinión?', [
    'Rechazar cualquier argumento',
    'Introducir precisiones o límites en una afirmación',
    'Cambiar de tema sin explicación',
    'Repetir una opinión literalmente'
  ], 1, 'Matizar consiste en precisar una afirmación para evitar generalizaciones.'],
  ['Completa: Aunque no ___ de acuerdo, respeto tu argumento.', [
    'estoy', 'esté', 'estaré', 'estuve'
  ], 1, 'Con «aunque» y una situación no afirmada o presentada como concesión hipotética, puede utilizarse subjuntivo.']
]),

L(79, 'La lectura crítica y la detección de falacias', [
  ['falacia lógica', 'مغالطة منطقية'],
  ['generalización apresurada', 'تعميم متسرع'],
  ['falsa dicotomía', 'ثنائية زائفة'],
  ['argumento de autoridad', 'الاحتجاج بالسلطة'],
  ['evidencia insuficiente', 'أدلة غير كافية'],
  ['pensamiento analítico', 'التفكير التحليلي']
], [
  ['Una generalización apresurada se basa en una muestra insuficiente.', 'يعتمد التعميم المتسرع على عينة غير كافية.'],
  ['La falsa dicotomía presenta dos opciones como si fueran las únicas posibles.', 'تعرض الثنائية الزائفة خيارين كما لو أنهما الخياران الوحيدان الممكنان.'],
  ['El pensamiento analítico ayuda a detectar errores de razonamiento.', 'يساعد التفكير التحليلي على اكتشاف أخطاء الاستدلال.']
], [
  ['¿Qué es una falacia lógica?', [
    'Un razonamiento aparentemente convincente pero defectuoso',
    'Una conclusión siempre correcta',
    'Un dato estadístico verificado',
    'Una pregunta abierta'
  ], 0, 'Una falacia es un error de razonamiento que puede parecer válido.'],
  ['¿Qué caracteriza a una generalización apresurada?', [
    'Se basa en muchas investigaciones rigurosas',
    'Extrae una conclusión amplia a partir de pocos casos',
    'Evita formular conclusiones',
    'Utiliza únicamente datos oficiales'
  ], 1, 'La generalización apresurada extrapola conclusiones sin suficiente evidencia.']
]),

L(80, 'La comprensión de matices y la inferencia avanzada', [
  ['insinuar', 'يلمح'],
  ['dar a entender', 'يوحي بأن'],
  ['implícitamente', 'ضمناً'],
  ['connotación', 'الدلالة الإيحائية'],
  ['ambigüedad', 'الغموض'],
  ['intención comunicativa', 'القصد التواصلي']
], [
  ['El autor insinúa que la decisión no fue completamente acertada.', 'يلمح الكاتب إلى أن القرار لم يكن صائباً تماماً.'],
  ['Su respuesta da a entender que existen otros motivos.', 'يوحي رده بوجود أسباب أخرى.'],
  ['La connotación de una palabra puede cambiar según el contexto.', 'قد تتغير الدلالة الإيحائية للكلمة حسب السياق.']
], [
  ['¿Qué significa insinuar?', [
    'Expresar algo de forma completamente directa',
    'Sugerir una idea sin afirmarla explícitamente',
    'Repetir una información',
    'Negar cualquier posibilidad'
  ], 1, 'Insinuar significa comunicar una idea indirectamente.'],
  ['¿Qué es una connotación?', [
    'El significado exclusivamente gramatical',
    'Un matiz o asociación adicional de una palabra',
    'Una regla ortográfica',
    'Una conjugación verbal'
  ], 1, 'La connotación es el significado adicional o emocional asociado a una palabra.']
])

);

/* ===== الدروس 81 - 100: الإسبانية B2 ===== */

window.LESSONS_ES_B2.push(

L(81, 'La redacción de informes profesionales', [
  ['informe ejecutivo', 'تقرير تنفيذي'],
  ['resumen de resultados', 'ملخص النتائج'],
  ['datos relevantes', 'بيانات ذات صلة'],
  ['conclusiones principales', 'الاستنتاجات الرئيسية'],
  ['recomendaciones prácticas', 'توصيات عملية'],
  ['análisis comparativo', 'تحليل مقارن']
], [
  ['El informe ejecutivo presenta los resultados más relevantes del proyecto.', 'يعرض التقرير التنفيذي أهم نتائج المشروع.'],
  ['Las recomendaciones deben basarse en datos verificables.', 'ينبغي أن تستند التوصيات إلى بيانات قابلة للتحقق.'],
  ['El análisis comparativo permitió identificar varias diferencias.', 'سمح التحليل المقارن بتحديد عدة اختلافات.']
], [
  ['¿Cuál es el objetivo de un informe ejecutivo?', [
    'Presentar información esencial para facilitar decisiones',
    'Incluir conversaciones informales',
    'Sustituir todos los documentos administrativos',
    'Evitar presentar resultados'
  ], 0, 'El informe ejecutivo resume los aspectos esenciales para facilitar la toma de decisiones.'],
  ['Completa: Las conclusiones deben ___ en los resultados obtenidos.', [
    'basarse', 'basan', 'basando', 'basado'
  ], 0, 'La construcción correcta es «deben basarse en».']
]),

L(82, 'La correspondencia comercial y administrativa', [
  ['a quien corresponda', 'إلى من يهمه الأمر'],
  ['por medio de la presente', 'بموجب هذه الرسالة'],
  ['solicitud formal', 'طلب رسمي'],
  ['acuse de recibo', 'إشعار بالاستلام'],
  ['plazo establecido', 'المهلة المحددة'],
  ['sin otro particular', 'دون أمر آخر']
], [
  ['Por medio de la presente, solicitamos una copia del contrato.', 'بموجب هذه الرسالة، نطلب نسخة من العقد.'],
  ['Le agradeceríamos que confirmara la recepción del documento.', 'نرجو منكم تأكيد استلام المستند.'],
  ['Quedamos a la espera de su respuesta dentro del plazo establecido.', 'ننتظر ردكم خلال المهلة المحددة.']
], [
  ['¿Qué significa «acuse de recibo»?', [
    'Una solicitud de empleo',
    'Una confirmación de que algo ha sido recibido',
    'Una factura pendiente',
    'Una cancelación contractual'
  ], 1, 'El acuse de recibo confirma que un documento o mensaje ha llegado a su destinatario.'],
  ['Completa: Le agradeceríamos que nos ___ una respuesta.', [
    'envía', 'enviara', 'enviará', 'envió'
  ], 1, '«Le agradeceríamos que» introduce una petición cortés con imperfecto de subjuntivo.']
]),

L(83, 'Las entrevistas y las competencias profesionales', [
  ['perfil profesional', 'الملف المهني'],
  ['capacidad de liderazgo', 'القدرة القيادية'],
  ['trabajo bajo presión', 'العمل تحت الضغط'],
  ['resolución de problemas', 'حل المشكلات'],
  ['experiencia demostrable', 'خبرة مثبتة'],
  ['expectativas salariales', 'التوقعات المتعلقة بالراتب']
], [
  ['Mi experiencia me ha permitido desarrollar una gran capacidad de liderazgo.', 'سمحت لي خبرتي بتطوير قدرة قيادية كبيرة.'],
  ['Estoy acostumbrado a trabajar bajo presión y cumplir los plazos.', 'اعتدت العمل تحت الضغط والالتزام بالمواعيد.'],
  ['Mis expectativas salariales dependen de las responsabilidades del puesto.', 'تعتمد توقعاتي المتعلقة بالراتب على مسؤوليات الوظيفة.']
], [
  ['¿Qué significa trabajar bajo presión?', [
    'Trabajar sin responsabilidades',
    'Desempeñar tareas en situaciones exigentes o con poco tiempo',
    'Evitar cualquier decisión',
    'Trabajar exclusivamente desde casa'
  ], 1, 'La expresión se refiere a trabajar eficazmente en circunstancias exigentes.'],
  ['Completa: Estoy acostumbrado a ___ con equipos internacionales.', [
    'colaborar', 'colaboro', 'colaborando', 'colaborado'
  ], 0, 'La estructura «estar acostumbrado a» va seguida de un sustantivo o infinitivo.']
]),

L(84, 'La presentación de propuestas y proyectos', [
  ['propuesta de valor', 'عرض القيمة'],
  ['viabilidad del proyecto', 'جدوى المشروع'],
  ['presupuesto estimado', 'الميزانية التقديرية'],
  ['resultados esperados', 'النتائج المتوقعة'],
  ['plan de implementación', 'خطة التنفيذ'],
  ['beneficios potenciales', 'الفوائد المحتملة']
], [
  ['La propuesta de valor debe explicar claramente qué beneficios ofrece.', 'ينبغي أن يوضح عرض القيمة الفوائد التي يقدمها بوضوح.'],
  ['Antes de aprobar el proyecto, debemos estudiar su viabilidad.', 'قبل اعتماد المشروع، يجب دراسة جدواه.'],
  ['El plan de implementación contempla varias fases.', 'تتضمن خطة التنفيذ عدة مراحل.']
], [
  ['¿Qué significa viabilidad?', [
    'La posibilidad real de llevar algo a cabo',
    'El coste histórico de un producto',
    'La cantidad de personas contratadas',
    'La duración de una reunión'
  ], 0, 'La viabilidad indica si un proyecto puede realizarse de forma práctica.'],
  ['Completa: La dirección exige que el proyecto ___ viable.', [
    'es', 'sea', 'será', 'fue'
  ], 1, '«Exigir que» introduce una subordinada en subjuntivo.']
]),

L(85, 'La expresión de opiniones y desacuerdos diplomáticos', [
  ['desde mi punto de vista', 'من وجهة نظري'],
  ['discrepar respetuosamente', 'الاختلاف باحترام'],
  ['comparto parcialmente', 'أتفق جزئياً'],
  ['no necesariamente', 'ليس بالضرورة'],
  ['convendría considerar', 'من الأفضل أخذ ذلك في الاعتبار'],
  ['plantear una objeción', 'طرح اعتراض']
], [
  ['Desde mi punto de vista, esta medida podría mejorarse.', 'من وجهة نظري، يمكن تحسين هذا الإجراء.'],
  ['Comparto parcialmente tu argumento, aunque discrepo en algunos aspectos.', 'أتفق جزئياً مع حجتك، رغم اختلافي معك في بعض الجوانب.'],
  ['Conviene considerar otras alternativas antes de tomar una decisión.', 'من الأفضل النظر في بدائل أخرى قبل اتخاذ القرار.']
], [
  ['¿Cuál es una forma diplomática de expresar desacuerdo?', [
    'Estás completamente equivocado',
    'Comprendo tu postura, aunque discrepo en algunos aspectos',
    'No voy a escucharte',
    'Tu opinión no tiene valor'
  ], 1, 'La segunda expresión reconoce la postura del interlocutor y presenta el desacuerdo respetuosamente.'],
  ['Completa: Desde mi punto de vista, ___ necesario revisar el acuerdo.', [
    'está', 'sería', 'sean', 'fueron'
  ], 1, 'El condicional «sería» permite formular una opinión de manera moderada.']
]),

L(86, 'Las noticias, las fuentes y la credibilidad', [
  ['noticia contrastada', 'خبر تم التحقق منه'],
  ['fuente primaria', 'مصدر أولي'],
  ['fuente secundaria', 'مصدر ثانوي'],
  ['información sesgada', 'معلومات متحيزة'],
  ['periodismo de investigación', 'الصحافة الاستقصائية'],
  ['veracidad informativa', 'مصداقية المعلومات']
], [
  ['Una noticia contrastada debe apoyarse en fuentes fiables.', 'ينبغي أن يستند الخبر الذي تم التحقق منه إلى مصادر موثوقة.'],
  ['Las fuentes primarias ofrecen información de primera mano.', 'تقدم المصادر الأولية معلومات مباشرة من مصدرها.'],
  ['El periodismo de investigación requiere tiempo y rigor.', 'تتطلب الصحافة الاستقصائية وقتاً ودقة.']
], [
  ['¿Qué es una fuente primaria?', [
    'Un comentario publicado en un foro',
    'Un documento o testimonio original de primera mano',
    'Una opinión sin referencias',
    'Un resumen de otro artículo'
  ], 1, 'Una fuente primaria proporciona información original o directa sobre un hecho.'],
  ['¿Qué significa información sesgada?', [
    'Información completamente neutral',
    'Información presentada desde una perspectiva parcial',
    'Información siempre falsa',
    'Información sin fecha'
  ], 1, 'El sesgo implica una presentación parcial que puede influir en la interpretación.']
]),

L(87, 'La evolución social y los cambios generacionales', [
  ['brecha generacional', 'الفجوة بين الأجيال'],
  ['cambio demográfico', 'التغير الديموغرافي'],
  ['valores compartidos', 'القيم المشتركة'],
  ['transformación social', 'التحول الاجتماعي'],
  ['envejecimiento de la población', 'شيخوخة السكان'],
  ['movimientos sociales', 'الحركات الاجتماعية']
], [
  ['La brecha generacional puede reflejarse en las formas de comunicación.', 'قد تظهر الفجوة بين الأجيال في طرق التواصل.'],
  ['El envejecimiento de la población plantea nuevos desafíos sociales.', 'تطرح شيخوخة السكان تحديات اجتماعية جديدة.'],
  ['Los movimientos sociales pueden impulsar transformaciones importantes.', 'يمكن للحركات الاجتماعية أن تدفع نحو تحولات مهمة.']
], [
  ['¿Qué significa brecha generacional?', [
    'Una diferencia de edad entre dos personas',
    'Diferencias de valores, experiencias o perspectivas entre generaciones',
    'Un cambio de residencia',
    'Una diferencia salarial exclusivamente'
  ], 1, 'La brecha generacional describe diferencias entre grupos de distintas generaciones.'],
  ['Completa: Es probable que las nuevas tecnologías ___ las relaciones sociales.', [
    'transforman', 'transformen', 'transformarán', 'transformaron'
  ], 1, '«Es probable que» expresa posibilidad y requiere subjuntivo.']
]),

L(88, 'La ciencia, los descubrimientos y sus implicaciones', [
  ['avance científico', 'تقدم علمي'],
  ['descubrimiento revolucionario', 'اكتشاف ثوري'],
  ['aplicación práctica', 'تطبيق عملي'],
  ['ensayo clínico', 'تجربة سريرية'],
  ['impacto potencial', 'الأثر المحتمل'],
  ['consenso científico', 'الإجماع العلمي']
], [
  ['El avance científico ha permitido desarrollar nuevos tratamientos.', 'أدى التقدم العلمي إلى تطوير علاجات جديدة.'],
  ['Todo descubrimiento debe evaluarse antes de su aplicación práctica.', 'ينبغي تقييم كل اكتشاف قبل تطبيقه عملياً.'],
  ['El consenso científico se basa en la revisión de numerosas investigaciones.', 'يستند الإجماع العلمي إلى مراجعة العديد من الأبحاث.']
], [
  ['¿Qué es un ensayo clínico?', [
    'Una campaña publicitaria',
    'Un estudio realizado para evaluar una intervención médica',
    'Una encuesta política',
    'Un informe financiero'
  ], 1, 'Un ensayo clínico investiga la seguridad o eficacia de intervenciones médicas.'],
  ['Completa: Es importante que los resultados ___ revisados por especialistas.', [
    'son', 'sean', 'serán', 'fueron'
  ], 1, '«Es importante que» requiere subjuntivo.']
]),

L(89, 'La resolución de problemas complejos', [
  ['identificar la causa raíz', 'تحديد السبب الجذري'],
  ['evaluar alternativas', 'تقييم البدائل'],
  ['solución sostenible', 'حل مستدام'],
  ['pensamiento sistémico', 'التفكير المنظومي'],
  ['medida correctiva', 'إجراء تصحيحي'],
  ['seguimiento de resultados', 'متابعة النتائج']
], [
  ['Antes de actuar, debemos identificar la causa raíz del problema.', 'قبل التصرف، يجب تحديد السبب الجذري للمشكلة.'],
  ['El pensamiento sistémico permite comprender las relaciones entre distintos factores.', 'يسمح التفكير المنظومي بفهم العلاقات بين العوامل المختلفة.'],
  ['Después de aplicar la medida correctiva, es necesario realizar un seguimiento.', 'بعد تطبيق الإجراء التصحيحي، من الضروري إجراء متابعة.']
], [
  ['¿Qué significa identificar la causa raíz?', [
    'Tratar únicamente los síntomas',
    'Encontrar el origen fundamental de un problema',
    'Ignorar las consecuencias',
    'Cambiar el nombre del problema'
  ], 1, 'La causa raíz es el factor fundamental que origina un problema.'],
  ['Completa: Si hubiéramos identificado el problema antes, ___ evitado algunos errores.', [
    'habríamos', 'habremos', 'habíamos', 'hayamos'
  ], 0, 'La condición irreal del pasado se construye con pluscuamperfecto de subjuntivo y condicional compuesto.']
]),

L(90, 'La sostenibilidad empresarial y la responsabilidad ambiental', [
  ['responsabilidad ambiental', 'المسؤولية البيئية'],
  ['economía circular', 'الاقتصاد الدائري'],
  ['reducción de residuos', 'تقليل النفايات'],
  ['cadena de valor sostenible', 'سلسلة قيمة مستدامة'],
  ['consumo eficiente', 'الاستهلاك الكفؤ'],
  ['informe de sostenibilidad', 'تقرير الاستدامة']
], [
  ['La economía circular busca aprovechar los recursos durante más tiempo.', 'يسعى الاقتصاد الدائري إلى الاستفادة من الموارد لأطول فترة ممكنة.'],
  ['Las empresas deben integrar la responsabilidad ambiental en su estrategia.', 'ينبغي للشركات دمج المسؤولية البيئية في استراتيجيتها.'],
  ['El informe de sostenibilidad presenta los impactos sociales y ambientales.', 'يعرض تقرير الاستدامة الآثار الاجتماعية والبيئية.']
], [
  ['¿Qué caracteriza a la economía circular?', [
    'Producir y desechar sin límites',
    'Reducir residuos y mantener los recursos en uso',
    'Eliminar el reciclaje',
    'Aumentar el consumo de materias primas'
  ], 1, 'La economía circular intenta reducir residuos y prolongar el uso de materiales y productos.'],
  ['Completa: Es esencial que las empresas ___ sus residuos.', [
    'reducen', 'reduzcan', 'reducirán', 'redujeron'
  ], 1, '«Es esencial que» exige subjuntivo.']
]),

L(91, 'Las expresiones idiomáticas en contextos profesionales', [
  ['estar en la misma línea', 'أن يكون على نفس التوجه'],
  ['poner sobre la mesa', 'يطرح للنقاش'],
  ['ir al grano', 'يدخل في صلب الموضوع'],
  ['tener en cuenta', 'يأخذ في الاعتبار'],
  ['llegar a buen puerto', 'يصل إلى نتيجة ناجحة'],
  ['estar en juego', 'يكون على المحك']
], [
  ['Todos los departamentos deben estar en la misma línea.', 'ينبغي أن تكون جميع الإدارات على نفس التوجه.'],
  ['Me gustaría poner sobre la mesa una cuestión importante.', 'أود طرح مسألة مهمة للنقاش.'],
  ['Si mantenemos la cooperación, el proyecto llegará a buen puerto.', 'إذا حافظنا على التعاون، سيصل المشروع إلى نتيجة ناجحة.']
], [
  ['¿Qué significa «ir al grano»?', [
    'Evitar hablar del tema',
    'Hablar directamente de lo importante',
    'Repetir todos los detalles',
    'Cambiar de opinión'
  ], 1, '«Ir al grano» significa centrarse directamente en el asunto principal.'],
  ['¿Qué significa «tener en cuenta»?', [
    'Ignorar',
    'Considerar',
    'Rechazar',
    'Olvidar'
  ], 1, 'La expresión significa considerar algo antes de decidir o actuar.']
]),

L(92, 'La argumentación escrita y el ensayo', [
  ['introducción temática', 'مقدمة الموضوع'],
  ['hipótesis central', 'الفرضية المحورية'],
  ['argumentación estructurada', 'حجج منظمة'],
  ['párrafo de transición', 'فقرة انتقالية'],
  ['conclusión razonada', 'خاتمة منطقية'],
  ['cohesión argumentativa', 'ترابط الحجج']
], [
  ['La introducción debe presentar el tema y delimitar el problema.', 'ينبغي أن تقدم المقدمة الموضوع وتحدد المشكلة.'],
  ['Cada párrafo debe desarrollar una idea relacionada con la hipótesis central.', 'ينبغي لكل فقرة تطوير فكرة مرتبطة بالفرضية المحورية.'],
  ['Una conclusión razonada sintetiza los argumentos principales.', 'تلخص الخاتمة المنطقية الحجج الرئيسية.']
], [
  ['¿Cuál es la función de un párrafo de transición?', [
    'Introducir una idea sin relación con el tema',
    'Conectar dos partes del texto',
    'Repetir la introducción',
    'Eliminar los argumentos'
  ], 1, 'El párrafo de transición conecta ideas y facilita la continuidad del texto.'],
  ['¿Qué debe contener una conclusión razonada?', [
    'Nuevas ideas sin explicación',
    'Una síntesis lógica de los argumentos',
    'Una lista de palabras desconocidas',
    'Una repetición literal de todo el ensayo'
  ], 1, 'La conclusión debe recoger y relacionar los argumentos esenciales.']
]),

L(93, 'Los matices del futuro y las predicciones', [
  ['es probable que ocurra', 'من المحتمل أن يحدث'],
  ['todo apunta a que', 'كل المؤشرات تدل على أن'],
  ['a largo plazo', 'على المدى الطويل'],
  ['previsión razonable', 'توقع معقول'],
  ['escenario posible', 'سيناريو محتمل'],
  ['incertidumbre futura', 'عدم اليقين المستقبلي']
], [
  ['Todo apunta a que la demanda seguirá creciendo.', 'كل المؤشرات تدل على أن الطلب سيواصل النمو.'],
  ['Es probable que surjan nuevas oportunidades.', 'من المحتمل أن تظهر فرص جديدة.'],
  ['A largo plazo, estas inversiones podrían generar beneficios.', 'على المدى الطويل، قد تحقق هذه الاستثمارات فوائد.']
], [
  ['¿Qué expresa «todo apunta a que»?', [
    'Una prohibición',
    'Una predicción basada en indicios',
    'Una condición imposible',
    'Una orden'
  ], 1, 'La expresión introduce una conclusión o predicción basada en señales disponibles.'],
  ['Completa: Es posible que mañana ___ cambios importantes.', [
    'habrá', 'haya', 'hay', 'hubo'
  ], 1, '«Es posible que» requiere subjuntivo.']
]),

L(94, 'La comprensión de conversaciones rápidas y naturales', [
  ['hablar con fluidez', 'التحدث بطلاقة'],
  ['interrumpir educadamente', 'المقاطعة بأدب'],
  ['retomar el hilo', 'استعادة تسلسل الحديث'],
  ['aclarar una expresión', 'توضيح تعبير'],
  ['seguir una conversación', 'متابعة محادثة'],
  ['captar una indirecta', 'فهم تلميح']
], [
  ['Perdona que te interrumpa, pero quisiera añadir algo.', 'اعذرني على المقاطعة، لكن أود إضافة شيء.'],
  ['Después de la interrupción, le costó retomar el hilo de la conversación.', 'بعد المقاطعة، وجد صعوبة في استعادة تسلسل الحديث.'],
  ['No capté la indirecta que me estabas dando.', 'لم أفهم التلميح الذي كنت توجهه إليّ.']
], [
  ['¿Qué significa «retomar el hilo»?', [
    'Empezar una conversación nueva',
    'Continuar el tema después de una interrupción',
    'Terminar una discusión',
    'Cambiar de idioma'
  ], 1, 'La expresión significa recuperar el tema o la secuencia de una conversación.'],
  ['¿Cuál es una forma educada de interrumpir?', [
    'Cállate inmediatamente',
    'Perdona que te interrumpa un momento',
    'No tienes razón',
    'Deja de hablar'
  ], 1, 'La fórmula reconoce la interrupción y mantiene un tono cortés.']
]),

L(95, 'La traducción y la mediación lingüística', [
  ['equivalencia lingüística', 'التكافؤ اللغوي'],
  ['traducción contextual', 'الترجمة السياقية'],
  ['matiz semántico', 'الدلالة الدقيقة'],
  ['adaptación cultural', 'التكييف الثقافي'],
  ['expresión idiomática', 'تعبير اصطلاحي'],
  ['mediación intercultural', 'الوساطة بين الثقافات']
], [
  ['Una traducción precisa debe respetar el contexto y la intención del texto.', 'ينبغي للترجمة الدقيقة احترام السياق والقصد من النص.'],
  ['Algunas expresiones idiomáticas no tienen equivalentes directos.', 'لا توجد لبعض التعبيرات الاصطلاحية مقابلات مباشرة.'],
  ['La mediación intercultural facilita la comunicación entre comunidades.', 'تسهل الوساطة بين الثقافات التواصل بين المجتمعات.']
], [
  ['¿Qué significa equivalencia lingüística?', [
    'Traducir siempre palabra por palabra',
    'Encontrar una expresión que transmita un significado equivalente',
    'Eliminar las referencias culturales',
    'Cambiar el tema del texto'
  ], 1, 'La equivalencia busca transmitir el sentido de forma adecuada en la lengua de destino.'],
  ['¿Por qué es importante el contexto en la traducción?', [
    'Porque las palabras pueden tener distintos sentidos según la situación',
    'Porque elimina la gramática',
    'Porque todas las palabras tienen un único significado',
    'Porque permite ignorar el texto original'
  ], 0, 'El contexto permite interpretar correctamente el significado y la intención.']
]),

L(96, 'La comunicación en situaciones de crisis', [
  ['gestión de crisis', 'إدارة الأزمات'],
  ['mensaje institucional', 'رسالة مؤسسية'],
  ['información verificada', 'معلومات موثقة'],
  ['respuesta coordinada', 'استجابة منسقة'],
  ['transmitir tranquilidad', 'بث الطمأنينة'],
  ['protocolo de emergencia', 'بروتوكول الطوارئ']
], [
  ['Durante una crisis, la comunicación debe ser clara y transparente.', 'أثناء الأزمة، ينبغي أن يكون التواصل واضحاً وشفافاً.'],
  ['Es fundamental que las instituciones transmitan información verificada.', 'من الضروري أن تنقل المؤسسات معلومات موثقة.'],
  ['Una respuesta coordinada puede reducir la confusión.', 'يمكن للاستجابة المنسقة تقليل الارتباك.']
], [
  ['¿Cuál es una prioridad en la comunicación de crisis?', [
    'Difundir rumores',
    'Transmitir información clara y verificada',
    'Ocultar todos los datos',
    'Evitar cualquier coordinación'
  ], 1, 'La información verificada y clara es esencial para mantener la confianza pública.'],
  ['Completa: Es imprescindible que las autoridades ___ con rapidez.', [
    'actúan', 'actúen', 'actuarán', 'actuaron'
  ], 1, '«Es imprescindible que» requiere subjuntivo.']
]),

L(97, 'La revisión gramatical y los errores frecuentes', [
  ['concordancia verbal', 'مطابقة الفعل'],
  ['concordancia nominal', 'مطابقة الاسم والصفة'],
  ['dequeísmo', 'الاستخدام الخاطئ لحرف de قبل que'],
  ['queísmo', 'حذف de في موضع وجوبه'],
  ['uso de preposiciones', 'استخدام حروف الجر'],
  ['corrección sintáctica', 'التصحيح النحوي التركيبي']
], [
  ['La concordancia verbal exige que el verbo coincida con su sujeto.', 'تتطلب مطابقة الفعل توافقه مع الفاعل.'],
  ['Es importante revisar el uso de las preposiciones.', 'من المهم مراجعة استخدام حروف الجر.'],
  ['La corrección sintáctica mejora la claridad de un texto.', 'يحسن التصحيح التركيبي وضوح النص.']
], [
  ['¿Cuál es la forma correcta?', [
    'Pienso de que tienes razón.',
    'Pienso que tienes razón.',
    'Pienso en que tienes razón siempre.',
    'Pienso por que tienes razón.'
  ], 1, 'El verbo «pensar» con el sentido de opinar se construye directamente con «que».'],
  ['¿Cuál es la forma correcta?', [
    'Me di cuenta que faltaba un documento.',
    'Me di cuenta de que faltaba un documento.',
    'Me di cuenta en que faltaba un documento.',
    'Me di cuenta por que faltaba un documento.'
  ], 1, 'La expresión correcta es «darse cuenta de que».']
]),

L(98, 'La producción oral: fluidez, precisión y coherencia', [
  ['fluidez verbal', 'الطلاقة اللفظية'],
  ['precisión gramatical', 'الدقة النحوية'],
  ['coherencia discursiva', 'اتساق الخطاب'],
  ['desarrollar una idea', 'تطوير فكرة'],
  ['reformular una afirmación', 'إعادة صياغة تصريح'],
  ['ampliar una respuesta', 'توسيع الإجابة']
], [
  ['La fluidez verbal mejora con la práctica constante.', 'تتحسن الطلاقة اللفظية بالممارسة المستمرة.'],
  ['Es conveniente desarrollar una idea antes de cambiar de tema.', 'من الأفضل تطوير الفكرة قبل الانتقال إلى موضوع آخر.'],
  ['Reformular una afirmación puede facilitar su comprensión.', 'يمكن لإعادة صياغة التصريح أن تسهل فهمه.']
], [
  ['¿Qué significa reformular una afirmación?', [
    'Repetirla sin ningún cambio',
    'Expresarla de otra manera conservando su sentido',
    'Contradecirla siempre',
    'Eliminar toda la información'
  ], 1, 'Reformular consiste en expresar una idea con palabras diferentes.'],
  ['¿Qué favorece la coherencia discursiva?', [
    'Cambiar de tema constantemente',
    'Organizar las ideas de forma lógica',
    'Utilizar frases sin relación',
    'Evitar conectores'
  ], 1, 'La coherencia requiere una organización lógica y relacionada de las ideas.']
]),

L(99, 'Simulación B2: situaciones académicas y profesionales', [
  ['defender una propuesta', 'الدفاع عن مقترح'],
  ['presentar argumentos', 'عرض الحجج'],
  ['responder a objeciones', 'الرد على الاعتراضات'],
  ['negociar condiciones', 'التفاوض حول الشروط'],
  ['elaborar una síntesis', 'إعداد خلاصة'],
  ['justificar una decisión', 'تبرير قرار']
], [
  ['Durante la presentación, tendrás que defender tu propuesta con argumentos sólidos.', 'أثناء العرض، سيتعين عليك الدفاع عن مقترحك بحجج قوية.'],
  ['Es importante responder a las objeciones sin perder la calma.', 'من المهم الرد على الاعتراضات دون فقدان الهدوء.'],
  ['Al finalizar, deberás elaborar una síntesis de los puntos principales.', 'في النهاية، سيكون عليك إعداد خلاصة للنقاط الرئيسية.']
], [
  ['En una negociación profesional, ¿qué es lo más adecuado?', [
    'Ignorar las objeciones',
    'Escuchar, argumentar y buscar puntos de acuerdo',
    'Imponer todas las condiciones',
    'Evitar explicar las propuestas'
  ], 1, 'Una negociación eficaz requiere escucha activa, argumentos y búsqueda de acuerdos.'],
  ['Completa: El director pidió que nosotros ___ la decisión.', [
    'justificamos', 'justificáramos', 'justificaremos', 'justificamos ayer'
  ], 1, 'Después de «pidió que», en contexto pasado, se utiliza imperfecto de subjuntivo.']
]),

L(100, 'Evaluación final: dominio del nivel B2', [
  ['comprensión auditiva', 'فهم المسموع'],
  ['comprensión lectora', 'فهم المقروء'],
  ['expresión escrita', 'التعبير الكتابي'],
  ['expresión oral', 'التعبير الشفهي'],
  ['interacción comunicativa', 'التفاعل التواصلي'],
  ['competencia lingüística', 'الكفاءة اللغوية']
], [
  ['Un estudiante de nivel B2 puede comprender textos complejos sobre temas concretos y abstractos.', 'يستطيع طالب مستوى B2 فهم النصوص المعقدة حول موضوعات ملموسة ومجردة.'],
  ['También puede expresar opiniones con claridad y justificar sus puntos de vista.', 'كما يستطيع التعبير عن آرائه بوضوح وتبرير وجهات نظره.'],
  ['El dominio del idioma requiere práctica constante en distintas situaciones comunicativas.', 'يتطلب إتقان اللغة ممارسة مستمرة في مواقف تواصلية مختلفة.']
], [
  ['¿Qué caracteriza principalmente al nivel B2?', [
    'Comprender únicamente frases básicas',
    'Comunicarse con bastante fluidez y comprender textos complejos',
    'Utilizar solamente expresiones memorizadas',
    'No poder expresar opiniones'
  ], 1, 'El nivel B2 permite interactuar con fluidez y comprender ideas principales de textos complejos.'],
  ['Completa: Si hubiera estudiado más, ___ mejores resultados.', [
    'obtendría', 'habría obtenido', 'obtengo', 'obtendré'
  ], 1, 'La condición irreal del pasado utiliza pluscuamperfecto de subjuntivo y condicional compuesto.']
])

);

/* ===== VALIDACIÓN FINAL: 100 LECCIONES ===== */

(function validateESB2() {
  const lessons = window.LESSONS_ES_B2;
  const errors = [];

  if (!Array.isArray(lessons)) {
    console.error('ES B2: La colección no es válida.');
    return;
  }

  if (lessons.length !== 100) {
    errors.push('Número incorrecto de lecciones: ' + lessons.length + '/100');
  }

  const ids = new Set();

  lessons.forEach((lesson, index) => {
    const expectedId = 'es-b2-' + String(index + 1).padStart(3, '0');

    if (lesson.id !== expectedId) {
      errors.push('Identificador incorrecto en la lección ' + (index + 1));
    }

    if (ids.has(lesson.id)) {
      errors.push('Identificador duplicado: ' + lesson.id);
    }

    ids.add(lesson.id);

    if (
      typeof lesson.t !== 'string' ||
      !Array.isArray(lesson.w) ||
      !Array.isArray(lesson.s) ||
      !Array.isArray(lesson.c)
    ) {
      errors.push('Estructura incorrecta: ' + lesson.id);
      return;
    }

    if (lesson.w.length < 4) {
      errors.push('Vocabulario insuficiente: ' + lesson.id);
    }

    if (lesson.s.length < 3) {
      errors.push('Ejemplos insuficientes: ' + lesson.id);
    }

    if (lesson.c.length < 2) {
      errors.push('Ejercicios insuficientes: ' + lesson.id);
    }

    lesson.w.forEach((item, i) => {
      if (!Array.isArray(item) || item.length !== 2) {
        errors.push('Vocabulario incorrecto: ' + lesson.id + ' / ' + i);
      }
    });

    lesson.s.forEach((item, i) => {
      if (!Array.isArray(item) || item.length !== 2) {
        errors.push('Ejemplo incorrecto: ' + lesson.id + ' / ' + i);
      }
    });

    lesson.c.forEach((item, i) => {
      if (
        !Array.isArray(item) ||
        item.length !== 4 ||
        !Array.isArray(item[1]) ||
        !Number.isInteger(item[2]) ||
        item[2] < 0 ||
        item[2] >= item[1].length ||
        typeof item[0] !== 'string' ||
        typeof item[3] !== 'string'
      ) {
        errors.push('Ejercicio incorrecto: ' + lesson.id + ' / ' + i);
      }
    });
  });

  if (errors.length) {
    console.error('ES B2: Se encontraron errores:', errors);
  } else {
    console.info('ES B2: Validación correcta. 100 lecciones disponibles.');
  }
})();

})();
