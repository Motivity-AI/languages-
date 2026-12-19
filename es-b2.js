(function () {
'use strict';

// تصفير المصفوفة أو التحقق من عدم تضاعف الدروس عند إعادة تحميل الملف
if (Array.isArray(window.LESSONS_B2_ES) && window.LESSONS_B2_ES.length >= 100) {
  console.warn('B2-ES: تم تحميل الدروس مسبقاً، تم تجنب التكرار.');
  return;
}
window.LESSONS_B2_ES = [];

const L = (n, t, w, s, c) => ({
  id: 'es-b2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 30: قواعد (إسبانية) ===== */
window.LESSONS_B2_ES.push(

L(1, 'Pretérito perfecto e indefinido: matices', [
  ['He estado', 'كنت (تجربة)'], ['Ha ido', 'ذهب (ولم يعد)'], ['He visitado', 'زرت'], ['Alguna vez', 'يوماً ما'],
  ['Nunca', 'أبداً'], ['Ya', 'بالفعل'], ['Todavía no', 'ليس بعد'], ['Hace poco', 'منذ وقت قصير'],
  ['Últimamente', 'مؤخراً'], ['Hasta ahora', 'حتى الآن']
], [
  ['زرت باريس مرتين.', 'He estado en París dos veces.'],
  ['ذهب إلى باريس (ولم يعد بعد).', 'Ha ido a París.'],
  ['لم أره منذ سنوات.', 'Hace años que no lo veo.'],
  ['قرأت الكتاب الأسبوع الماضي.', 'Leí el libro la semana pasada.']
], [
  ['Ella ___ a París (y sigue allí).', ['ha ido', 'ha estado', 'fue'], 'ha ido', 'ha ido = ذهب/ذهبت ولم يعد/تعد بعد.'],
  ['He ___ en París dos veces.', ['estado', 'ido', 'estuve'], 'estado', 'he estado = زرت (تجربة وانتهت بالعودة).'],
  ['Con un tiempo terminado ("la semana pasada") se usa:', ['pretérito indefinido', 'pretérito perfecto', 'presente'], 'pretérito indefinido', 'يُستخدم الماضي البسيط مع زمن محدد ومنتهٍ.'],
  ['El pretérito perfecto expresa:', ['experiencia / resultado actual', 'fecha concreta', 'secuencia'], 'experiencia / resultado actual', 'يعبّر عن الخبرة أو النتيجة المرتبطة بالحاضر.']
]),

L(2, 'Imperfecto e indefinido en la narración', [
  ['Mientras', 'بينما'], ['De repente', 'فجأة'], ['Siempre', 'دائماً'], ['Cada día', 'كل يوم'],
  ['Entonces', 'حينئذ'], ['Ayer', 'أمس'], ['En aquella época', 'في تلك الفترة'], ['Solía', 'اعتاد'],
  ['Estaba + gerundio', 'كان يفعل (مستمر)'], ['Érase una vez', 'كان يا ما كان']
], [
  ['بينما كنت أمشي، رأيت صديقاً.', 'Mientras caminaba, vi a un amigo.'],
  ['كنت أسكن في القاهرة وأنا طفل.', 'Vivía en El Cairo cuando era niño.'],
  ['فجأة بدأت تمطر.', 'De repente empezó a llover.'],
  ['كنا نلعب عندما رنّ الهاتف.', 'Jugábamos cuando sonó el teléfono.']
], [
  ['Mientras ___, vi a un amigo.', ['caminaba', 'caminé', 'caminaré'], 'caminaba', 'فعل مستمر في الخلفية = imperfecto.'],
  ['De repente ___ a llover.', ['empezó', 'empezaba', 'empezaría'], 'empezó', 'حدث مفاجئ = indefinido.'],
  ['El imperfecto describe:', ['acciones habituales / en curso', 'acciones puntuales', 'el futuro'], 'acciones habituales / en curso', 'يصف عادات وأحداثاً مستمرة في الماضي.'],
  ['El indefinido expresa:', ['acciones terminadas', 'hábitos', 'descripciones'], 'acciones terminadas', 'يعبّر عن أحداث منتهية ومحددة.']
]),

L(3, 'Pretérito pluscuamperfecto', [
  ['Había hecho', 'كنت قد فعلت'], ['Antes de', 'قبل'], ['Ya había', 'كان قد بالفعل'], ['Cuando llegué', 'عندما وصلت'],
  ['Todavía no había', 'لم يكن قد بعد'], ['Después de', 'بعد'], ['Nunca había', 'لم يكن قد أبداً'], ['Para entonces', 'بحلول ذلك الوقت'],
  ['Hasta entonces', 'حتى ذلك الحين'], ['Previamente', 'سابقاً']
], [
  ['كان قد غادر عندما وصلت.', 'Ya se había ido cuando llegué.'],
  ['لم أكن قد رأيت البحر من قبل.', 'Nunca había visto el mar.'],
  ['كان متعباً لأنه كان قد عمل طوال اليوم.', 'Estaba cansado porque había trabajado todo el día.'],
  ['بحلول ذلك الوقت كانوا قد انتهوا.', 'Para entonces ya habían terminado.']
], [
  ['Ya se ___ ido cuando llegué.', ['había', 'ha', 'hubo'], 'había', 'pluscuamperfecto: había + participio.'],
  ['Nunca ___ visto el mar.', ['había', 'he', 'habré'], 'había', 'سياق ماضٍ أسبق من غيره.'],
  ['El pluscuamperfecto expresa:', ['acción anterior a otra pasada', 'acción futura', 'acción habitual'], 'acción anterior a otra pasada', 'حدث سابق لحدث ماضٍ آخر.'],
  ['"Para entonces" significa:', ['بحلول ذلك الوقت', 'بعد ذلك', 'دائماً'], 'بحلول ذلك الوقت', 'تُستخدم للإشارة إلى نقطة زمنية في الماضي.']
]),

L(4, 'Futuro perfecto y futuro simple', [
  ['Habré hecho', 'سأكون قد فعلت'], ['Estaré haciendo', 'سأكون أفعل'], ['Para', 'بحلول'], ['Para cuando', 'بحلول الوقت الذي'],
  ['El año que viene', 'العام القادم'], ['Mañana a esta hora', 'غداً في هذا الوقت'], ['A finales de', 'بحلول نهاية'], ['Ya habré', 'سأكون قد بالفعل'],
  ['Dentro de', 'بعد (مدة)'], ['Seguramente', 'على الأرجح']
], [
  ['بحلول نهاية العام سأكون قد أنهيت المشروع.', 'A finales de año habré terminado el proyecto.'],
  ['غداً في هذا الوقت سأكون أعمل.', 'Mañana a esta hora estaré trabajando.'],
  ['بحلول الوقت الذي تصل فيه سأكون قد انتهيت.', 'Para cuando llegues, habré terminado.'],
  ['الشهر القادم سأكون قد أمضيت سنة أعمل هنا.', 'El mes que viene llevaré un año trabajando aquí.']
], [
  ['Para el año que viene, me ___ graduado.', ['habré', 'he', 'había'], 'habré', 'futuro perfecto لإنجاز قبل وقت مستقبلي.'],
  ['Mañana a las diez ___ trabajando.', ['estaré', 'habré', 'estoy'], 'estaré', 'مستقبل مستمر لوصف حدث جارٍ غداً.'],
  ['El futuro perfecto expresa:', ['acción terminada antes de un momento futuro', 'acción en curso', 'el pasado'], 'acción terminada antes de un momento futuro', 'إنجاز قبل وقت مستقبلي محدد.'],
  ['"Estaré haciendo" expresa:', ['acción en curso en el futuro', 'acción terminada', 'hábito'], 'acción en curso en el futuro', 'حدث مستقبلي مستمر.']
]),

L(5, 'Construcciones impersonales de opinión', [
  ['Se dice que', 'يُقال إن'], ['Se cree que', 'يُعتقد أن'], ['Se piensa que', 'يُظن أن'], ['Se informa de que', 'يُذكر أن'],
  ['Se sabe que', 'من المعروف أن'], ['Se rumorea que', 'يُشاع أن'], ['Supuestamente', 'زعماً'], ['Al parecer', 'ظاهرياً'],
  ['Según', 'وفقاً لـ'], ['Presuntamente', 'يُزعم أن']
], [
  ['يُقال إنه غني.', 'Se dice que es rico.'],
  ['يُعتقد أن الفيلم ناجح.', 'Se cree que la película es un éxito.'],
  ['يُذكر أنه غادر البلاد.', 'Se informa de que ha abandonado el país.'],
  ['من المعروف أنها طبيبة.', 'Se sabe que es médica.']
], [
  ['Se ___ que es rico.', ['dice', 'dicen', 'decir'], 'dice', 'صيغة غير شخصية: se dice que.'],
  ['Se ___ de que ha abandonado el país.', ['informa', 'informó', 'informar'], 'informa', 'se informa de que لنقل الأخبار.'],
  ['"Se cree que" significa:', ['يُعتقد أن', 'يُقال إن', 'من المعروف'], 'يُعتقد أن', 'تعبير عن اعتقاد عام.'],
  ['Estas construcciones son:', ['impersonales', 'imperativas', 'interrogativas'], 'impersonales', 'تراكيب غير شخصية (بدون فاعل محدد).']
]),

L(6, 'Construcciones causativas', [
  ['Hacer + inf.', 'يجعل يفعل'], ['Mandar + inf.', 'يأمر / يرتب أن يُفعل'], ['Dejar + inf.', 'يدع / يسمح'], ['Hacerse + inf.', 'يرتب لنفسه'],
  ['Pedir que', 'يطلب أن'], ['Mandar arreglar', 'يرسل للإصلاح'], ['Hacer reparar', 'يُصلح عند غيره'], ['Me arreglaron', 'أصلحوا لي'],
  ['Me robaron', 'سرقوا مني'], ['Se me rompió', 'انكسر لي (دون قصد)']
], [
  ['أصلحتُ سيارتي (عند الميكانيكي).', 'Mandé arreglar el coche (o me mandé arreglar el coche).'],
  ['قصصت شعري (عند الحلاق).', 'Me hice cortar el pelo.'],
  ['سُرقت محفظتي.', 'Me robaron la cartera.'],
  ['انكسر هاتفي.', 'Se me rompió el móvil.']
], [
  ['Mandé ___ el coche.', ['arreglar', 'arreglado', 'arreglando'], 'arreglar', 'mandar + مصدر (قد تعني أيضاً «أمر بإصلاح» حسب السياق).'],
  ['Me hice ___ el pelo.', ['cortar', 'cortado', 'corté'], 'cortar', 'hacerse + مصدر لطلب خدمة لنفسك.'],
  ['"Me robaron la cartera" significa:', ['سُرقت محفظتي', 'سرقت محفظة', 'أصلحت محفظتي'], 'سُرقت محفظتي', 'حدث وقع عليك بصيغة الفاعل المجهول.'],
  ['"Se me rompió" expresa:', ['accidente involuntario', 'acción deliberada', 'una orden'], 'accidente involuntario', 'حدث غير مقصود.']
]),

L(7, 'Estilo indirecto: verbos de habla', [
  ['Admitió', 'اعترف'], ['Negó', 'أنكر'], ['Sugirió', 'اقترح'], ['Insistió en', 'أصر على'],
  ['Se quejó de', 'اشتكى من'], ['Advirtió', 'حذّر'], ['Amenazó con', 'هدد بـ'], ['Se negó a', 'رفض أن'],
  ['Se ofreció a', 'عرض أن'], ['Prometió', 'وعد']
], [
  ['اعترف بأنه ارتكب خطأ.', 'Admitió haber cometido un error.'],
  ['أنكر أنه سرق المال.', 'Negó haber robado el dinero.'],
  ['اقترح الذهاب إلى السينما.', 'Sugirió ir al cine.'],
  ['حذّرني من الاقتراب.', 'Me advirtió que no me acercara.']
], [
  ['Admitió ___ cometido un error.', ['haber', 'tener', 'ser'], 'haber', 'admitir + haber + participio للحديث عن فعل سابق.'],
  ['Negó ___ robado el dinero.', ['haber', 'tener', 'estar'], 'haber', 'negar + haber + participio.'],
  ['"Sugirió ir" significa:', ['اقترح', 'رفض', 'أنكر'], 'اقترح', 'من أفعال الاقتراح.'],
  ['"Me advirtió que no me acercara" significa:', ['حذّرني من الاقتراب', 'طلب مني الاقتراب', 'منعني بالقوة'], 'حذّرني من الاقتراب', 'تحذير غير مباشر.']
]),

L(8, 'Condicionales: alternativas', [
  ['A menos que', 'ما لم'], ['Siempre que', 'بشرط أن'], ['Con tal de que', 'بشرط أن'], ['En caso de que', 'تحسباً لأن'],
  ['Siempre y cuando', 'شريطة أن'], ['De lo contrario', 'وإلا'], ['Aunque', 'حتى لو'], ['Solo si', 'فقط إذا'],
  ['Supongamos que', 'لنفترض أن'], ['¿Y si...?', 'ماذا لو؟']
], [
  ['سأذهب بشرط أن تأتي.', 'Iré siempre que vengas.'],
  ['خذ مظلة تحسباً لأن تمطر.', 'Lleva un paraguas en caso de que llueva.'],
  ['أسرع، وإلا ستتأخر.', 'Date prisa; de lo contrario, llegarás tarde.'],
  ['لن أذهب ما لم تأتِ.', 'No iré a menos que vengas.']
], [
  ['Iré siempre que ___.', ['vengas', 'vienes', 'vendrás'], 'vengas', 'siempre que + subjuntivo.'],
  ['Lleva un paraguas en caso de que ___.', ['llueva', 'llueve', 'lloverá'], 'llueva', 'en caso de que + subjuntivo.'],
  ['"A menos que" significa:', ['ما لم', 'لأن', 'بينما'], 'ما لم', 'تعبير عن شرط سلبي.'],
  ['"De lo contrario" significa:', ['وإلا', 'بشرط', 'طالما'], 'وإلا', 'لبيان النتيجة العكسية.']
]),

L(9, 'Condicionales mixtos', [
  ['Habría', 'كان سـ'], ['Hubiera', 'كان قد'], ['Fuera', 'كنت'], ['Mixto', 'مختلط'],
  ['Pasado → presente', 'ماضٍ → حاضر'], ['Presente → pasado', 'حاضر → ماضٍ'], ['Ahora', 'الآن'], ['Entonces', 'حينها'],
  ['Consecuencia', 'نتيجة'], ['Imaginar', 'يتخيل']
], [
  ['لو درست بجد، لكنت الآن في الجامعة.', 'Si hubiera estudiado mucho, ahora estaría en la universidad.'],
  ['لو كنت غنياً، لسافرت العام الماضي.', 'Si fuera rico, habría viajado el año pasado.'],
  ['لو لم تمطر أمس، لكنا ذهبنا.', 'Si no hubiera llovido ayer, habríamos ido.'],
  ['لو كنت مكانك، لما فعلت ذلك.', 'Yo, en tu lugar, no lo habría hecho.']
], [
  ['Si hubiera estudiado, ahora ___ en la universidad.', ['estaría', 'estaré', 'estoy'], 'estaría', 'شرط ماضٍ ← نتيجة حاضرة.'],
  ['Si fuera rico, ___ viajado el año pasado.', ['habría', 'había', 'habré'], 'habría', 'شرط حاضر ← نتيجة ماضية.'],
  ['Mixto 1: causa pasada, resultado presente →', ['condicional simple', 'condicional compuesto', 'futuro'], 'condicional simple', 'نتيجة حاضرة في الشرط المختلط.'],
  ['Mixto 2: causa presente, resultado pasado →', ['condicional compuesto', 'condicional simple', 'futuro'], 'condicional compuesto', 'نتيجة ماضية في الشرط المختلط.']
]),

L(10, 'Deseos y arrepentimiento', [
  ['Ojalá', 'ليت'], ['Ojalá hubiera', 'ليتني كنت قد'], ['¡Quién pudiera...!', 'ليتني أستطيع'], ['Ya es hora de que', 'حان الوقت لأن'],
  ['Preferiría que', 'أفضل أن'], ['Más vale que', 'من الأفضل أن'], ['Me gustaría que', 'أود لو'], ['Lamento haber', 'آسف لأنني'],
  ['Si al menos', 'لو فقط'], ['Debería haber', 'كان ينبغي']
], [
  ['حان الوقت لأن نذهب.', 'Ya es hora de que nos vayamos.'],
  ['أفضل أن تبقى.', 'Preferiría que te quedaras.'],
  ['ليتني لم أقل ذلك.', 'Ojalá no hubiera dicho eso.'],
  ['ليت عندي المزيد من الوقت.', 'Ojalá tuviera más tiempo.']
], [
  ['Ya es hora de que nos ___.', ['vayamos', 'vamos', 'iremos'], 'vayamos', 'ya es hora de que + subjuntivo.'],
  ['Preferiría que te ___.', ['quedaras', 'quedas', 'quedarás'], 'quedaras', 'condicional + imperfecto de subjuntivo.'],
  ['"Ojalá hubiera + participio" expresa:', ['arrepentimiento del pasado', 'deseo futuro', 'una orden'], 'arrepentimiento del pasado', 'ندم على حدث في الماضي.'],
  ['"Ya es hora de que" significa:', ['حان الوقت لأن', 'مضى الوقت', 'سنذهب'], 'حان الوقت لأن', 'للحث على فعل متأخر.']
]),

L(11, 'Conjeturas sobre el pasado', [
  ['Debe de haber', 'لا بد أنه'], ['No puede haber', 'لا يمكن أن يكون'], ['Puede que haya', 'ربما'], ['Podría haber', 'كان يمكن أن'],
  ['Debería haber', 'كان ينبغي'], ['No hacía falta que', 'لم يكن من الضروري أن'], ['Habría', 'كان سـ'], ['Probablemente', 'على الأرجح'],
  ['Quizá', 'ربما'], ['Seguramente', 'من المؤكد']
], [
  ['لا بد أنه نسي.', 'Debe de haberse olvidado.'],
  ['لا يمكن أن يكون قد قال ذلك.', 'No puede haber dicho eso.'],
  ['ربما نسي.', 'Puede que se haya olvidado.'],
  ['لم يكن من الضروري أن تنفق كل هذا.', 'No hacía falta que gastaras tanto.']
], [
  ['Debe ___ haberse olvidado.', ['de', 'que', 'a'], 'de', 'deber de + مصدر = استنتاج أو احتمال قوي.'],
  ['Puede que se ___ olvidado.', ['haya', 'ha', 'había'], 'haya', 'puede que + subjuntivo.'],
  ['"No hacía falta que" significa:', ['لم يكن من الضروري أن', 'كان ينبغي أن', 'يجب أن'], 'لم يكن من الضروري أن', 'نفي الضرورة في الماضي.'],
  ['"Podría haber" significa:', ['كان يمكن أن', 'لا بد أن', 'يجب أن'], 'كان يمكن أن', 'احتمال أو فرصة ضائعة في الماضي.']
]),

L(12, 'Obligación y consejo', [
  ['Deber', 'يجب'], ['Tener que', 'عليه أن'], ['Haber de', 'ينبغي (رسمي)'], ['Convenir', 'يُستحسن'],
  ['Más vale que', 'الأفضل أن'], ['Debería', 'ينبغي'], ['Habría que', 'كان ينبغي'], ['Estar obligado a', 'ملزم بـ'],
  ['Se espera que', 'يُتوقع أن'], ['Se requiere', 'يُطلب']
], [
  ['كان ينبغي أن تدرس أكثر.', 'Deberías haber estudiado más.'],
  ['من الأفضل أن ترى الطبيب.', 'Más vale que veas al médico.'],
  ['يُتوقع أن تصل في التاسعة.', 'Se espera que llegues a las nueve.'],
  ['يُتوقع أن تنجح.', 'Se espera que apruebes.']
], [
  ['Deberías ___ estudiado más.', ['haber', 'tener', 'ser'], 'haber', 'deber + haber + participio للعتاب أو الندم.'],
  ['Más vale que ___ al médico.', ['veas', 'ves', 'verás'], 'veas', 'más vale que + subjuntivo.'],
  ['"Más vale que" expresa:', ['consejo fuerte', 'permiso', 'posibilidad'], 'consejo fuerte', 'نصيحة قوية أو تحذير مهذب.'],
  ['"Se espera que" significa:', ['يُتوقع أن', 'يُمنع أن', 'يُطلب أن'], 'يُتوقع أن', 'للتعبير عن التوقعات.']
]),

L(13, 'Capacidad y logro', [
  ['Poder', 'يستطيع'], ['Saber', 'يعرف (مهارة)'], ['Lograr', 'ينجح في'], ['Conseguir', 'يتمكن من'],
  ['Ser capaz de', 'قادر على'], ['Pudo', 'استطاع (مرة)'], ['Podía', 'كان يستطيع (عموماً)'], ['Podría haber', 'كان بإمكانه'],
  ['Tener éxito en', 'ينجح في'], ['Alcanzar', 'يحقق']
], [
  ['تمكنت من الفوز بالمباراة.', 'Conseguí ganar el partido.'],
  ['كان بإمكانك الفوز.', 'Podrías haber ganado.'],
  ['هو قادر على حل المشكلة.', 'Es capaz de resolver el problema.'],
  ['نجح في اجتياز الامتحان.', 'Logró aprobar el examen.']
], [
  ['Es capaz ___ resolver el problema.', ['de', 'a', 'en'], 'de', 'التعبير الثابت: ser capaz de.'],
  ['Logró ___ el examen.', ['aprobar', 'aprobando', 'aprobó'], 'aprobar', 'lograr + مصدر.'],
  ['"Podrías haber ganado" significa:', ['كان بإمكانك الفوز', 'لا بد أنك فزت', 'ينبغي أن تفوز'], 'كان بإمكانك الفوز', 'إمكانية لم تتحقق في الماضي.'],
  ['"Saber" + infinitivo expresa:', ['habilidad aprendida', 'posibilidad', 'permiso'], 'habilidad aprendida', 'تُستخدم للمهارات المكتسبة كالسباحة أو العزف.']
]),

L(14, 'Oraciones de relativo reducidas', [
  ['El hombre de pie', 'الرجل الواقف'], ['El libro escrito', 'الكتاب المكتوب'], ['Las personas que viven', 'الأشخاص الذين يعيشون'], ['Participio', 'اسم المفعول'],
  ['Reducida', 'مختصرة'], ['Aposición', 'بدل'], ['Explicativa', 'توضيحية'], ['Especificativa', 'تحديدية'],
  ['Siendo', 'كونه'], ['Habiendo terminado', 'بعد أن أنهى']
], [
  ['الرجل الواقف هناك هو مديري.', 'El hombre que está allí de pie es mi jefe.'],
  ['الكتاب الذي كتبه نجيب محفوظ مشهور.', 'El libro escrito por Naguib Mahfuz es famoso.'],
  ['الأشخاص الذين يعيشون هنا لطفاء.', 'Las personas que viven aquí son amables.'],
  ['بعد أن أنهى العمل، ذهب إلى البيت.', 'Habiendo terminado el trabajo, se fue a casa.']
], [
  ['El libro ___ por Mahfuz es famoso.', ['escrito', 'escribiendo', 'escribe'], 'escrito', 'اسم المفعول لاختصار المبني للمجهول.'],
  ['___ terminado el trabajo, se fue a casa.', ['Habiendo', 'Haber', 'Habido'], 'Habiendo', 'gerundio compuesto للدلالة على أسبقية الحدث.'],
  ['Una relativa reducida suele usar:', ['participio', 'subjuntivo', 'futuro'], 'participio', 'اسم المفعول يحل محل الذي + فعل مبني للمجهول.'],
  ['"Habiendo terminado" es:', ['gerundio compuesto', 'infinitivo', 'participio'], 'gerundio compuesto', 'صيغة مركبة من gerundio.']
]),

L(15, 'Cláusulas de gerundio y participio', [
  ['Caminando', 'بينما أمشي'], ['Habiendo caminado', 'بعد أن مشيت'], ['Sin saber', 'دون أن أعرف'], ['Sintiéndose', 'وهو يشعر'],
  ['Viendo', 'برؤية'], ['Siendo', 'كونه'], ['Cansado', 'متعباً'], ['Aunque', 'رغم أن'],
  ['Porque', 'لأن'], ['Al + infinitivo', 'عند أن']
], [
  ['بينما كنت أمشي في الشارع، رأيت صديقاً.', 'Caminando por la calle, vi a un amigo.'],
  ['بعد أن أنهيت العمل، ذهبت للنوم.', 'Habiendo terminado el trabajo, me fui a dormir.'],
  ['لعدم معرفتي بالإجابة، سألت المعلم.', 'Sin saber la respuesta, le pregunté al profesor.'],
  ['لأنه كان متعباً، نام مبكراً.', 'Cansado, se acostó temprano.']
], [
  ['___ por la calle, vi a un amigo.', ['Caminando', 'Caminado', 'Caminar'], 'Caminando', 'gerundio للحدث المتزامن.'],
  ['___ terminado el trabajo, me fui a dormir.', ['Habiendo', 'Haber', 'Habido'], 'Habiendo', 'gerundio compuesto لحدث سابق.'],
  ['Para negar una cláusula de gerundio se usa:', ['sin + infinitivo', 'no + participio', 'nunca + futuro'], 'sin + infinitivo', 'في الإسبانية لا يُنفى الـ gerundio بـ no بل بـ sin + مصدر.'],
  ['Las cláusulas de gerundio pueden expresar:', ['tiempo / causa', 'preguntas', 'órdenes'], 'tiempo / causa', 'تُستخدم لبيان الزمن أو السبب أو الحال.']
]),

L(16, 'Énfasis y orden de palabras', [
  ['Jamás', 'أبداً'], ['Apenas', 'ما إن'], ['Ni siquiera', 'ولا حتى'], ['No solo... sino también', 'ليس فقط بل أيضاً'],
  ['Solo cuando', 'فقط عندما'], ['Nunca', 'أبداً'], ['En ningún caso', 'تحت أي ظرف'], ['Rara vez', 'نادراً'],
  ['Tan... que', 'لدرجة أن'], ['Tal fue', 'كان إلى درجة']
], [
  ['لم أرَ شيئاً كهذا من قبل.', 'Jamás he visto algo así.'],
  ['نادراً ما أذهب إلى هناك.', 'Rara vez voy allí.'],
  ['هو ليس ذكياً فقط، بل مجتهد أيضاً.', 'No solo es inteligente, sino también trabajador.'],
  ['فقط عندما وصلت أدركت الحقيقة.', 'Solo cuando llegué comprendí la verdad.']
], [
  ['Jamás ___ visto algo así.', ['he', 'había', 'haya'], 'he', 'jamás + pretérito perfecto للتأكيد.'],
  ['No solo es inteligente, ___ también trabajador.', ['sino', 'pero', 'aunque'], 'sino', 'الترابط الثابت: no solo... sino también.'],
  ['"En ningún caso" significa:', ['تحت أي ظرف', 'في بعض الحالات', 'دائماً'], 'تحت أي ظرف', 'تعبير نفي قاطع.'],
  ['"Apenas... cuando" expresa:', ['inmediatez', 'duda', 'obligación'], 'inmediatez', 'يدل على الفورية بين حدثين.']
]),

L(17, 'Oraciones hendidas', [
  ['Es... el que / quien', 'هو الذي'], ['Fue... quien', 'كان هو من'], ['Lo que', 'ما'], ['Lo que necesito es', 'ما أحتاجه هو'],
  ['Fue en 1990 cuando', 'كان ذلك في 1990'], ['Es porque', 'إنه لأن'], ['La razón es que', 'السبب هو'], ['Todo lo que quiero', 'كل ما أريده'],
  ['Donde', 'حيث'], ['Fue entonces cuando', 'عندها']
], [
  ['ما أحتاجه هو المال.', 'Lo que necesito es dinero.'],
  ['كان أحمد هو من اتصل.', 'Fue Ahmed quien llamó.'],
  ['كان ذلك في عام 1990.', 'Fue en 1990 cuando ocurrió.'],
  ['كل ما أريده هو السلام.', 'Todo lo que quiero es paz.']
], [
  ['___ que necesito es dinero.', ['Lo', 'El', 'La'], 'Lo', 'lo que... es للتأكيد على المفعول.'],
  ['Fue Ahmed ___ llamó.', ['quien', 'donde', 'cuyo'], 'quien', 'fue... quien للأشخاص.'],
  ['Las oraciones hendidas enfatizan:', ['una parte de la oración', 'toda la oración', 'solo el verbo'], 'una parte de la oración', 'تُستخدم لإبراز عنصر محدد في الجملة.'],
  ['"Lo que necesito es" es una estructura:', ['hendida', 'interrogativa', 'negativa'], 'hendida', 'بنية مشقوقة (تركيب توكيدي).']
]),

L(18, 'Elipsis y sustitución', [
  ['Yo también', 'وأنا أيضاً'], ['Yo tampoco', 'وأنا أيضاً (نفي)'], ['Uno / una', 'واحد'], ['Otro', 'آخر'],
  ['Lo mismo', 'نفس الشيء'], ['Hacerlo', 'يفعل ذلك'], ['Sí', 'نعم'], ['No', 'لا'],
  ['También', 'أيضاً'], ['Tampoco', 'ولا أيضاً']
], [
  ['أحب القهوة. - وأنا أيضاً.', 'Me gusta el café. — A mí también.'],
  ['لا أحب الشاي. - وأنا أيضاً.', 'No me gusta el té. — A mí tampoco.'],
  ['هل تريد الكتاب؟ - نعم.', '¿Quieres el libro? — Sí, lo quiero.'],
  ['أحتاج قلماً جديداً. أعطني واحداً.', 'Necesito un bolígrafo nuevo. Dame uno.']
], [
  ['Me gusta el café. — A mí ___.', ['también', 'tampoco', 'nunca'], 'también', 'للموافقة مع الجملة المثبتة.'],
  ['No me gusta el té. — A mí ___.', ['tampoco', 'también', 'siempre'], 'tampoco', 'للموافقة مع الجملة المنفية.'],
  ['"Uno" sustituye a:', ['un nombre contable', 'un verbo', 'un adverbio'], 'un nombre contable', 'يحل محل اسم معدود لتجنب التكرار.'],
  ['Elipsis significa:', ['omitir palabras', 'repetir palabras', 'añadir palabras'], 'omitir palabras', 'الحذف البلاغي أو النحوي للاختصار.']
]),

L(19, 'Verbos y perífrasis: cambio de significado', [
  ['Dejar de + inf.', 'يتوقف عن'], ['Dejar + inf.', 'يدع / يسمح'], ['Acordarse de + inf.', 'يتذكر أن'], ['Olvidarse de + inf.', 'ينسى أن'],
  ['Tratar de + inf.', 'يحاول'], ['Probar a + inf.', 'يجرب أن'], ['Parar de + inf.', 'يتوقف عن'], ['Seguir + gerundio', 'يواصل'],
  ['Ir a + inf.', 'سوف'], ['Acabar de + inf.', 'لتوّه']
], [
  ['تذكرت أن أغلق الباب.', 'Me acordé de cerrar la puerta.'],
  ['توقف عن التدخين.', 'Dejó de fumar.'],
  ['حاول أن يفتح النافذة.', 'Trató de abrir la ventana.'],
  ['واصلت الدراسة.', 'Siguió estudiando.']
], [
  ['Me acordé ___ cerrar la puerta.', ['de', 'a', 'en'], 'de', 'الفعل يأخذ حرف الجر: acordarse de.'],
  ['Dejó de ___.', ['fumar', 'fumando', 'fumado'], 'fumar', 'dejar de + مصدر.'],
  ['"Dejar de fumar" significa:', ['أقلع عن التدخين', 'بدأ التدخين', 'يدخن كثيراً'], 'أقلع عن التدخين', 'التوقف التام عن عادة.'],
  ['"Seguir + gerundio" significa:', ['يواصل', 'يتوقف', 'يبدأ'], 'يواصل', 'للدلالة على الاستمرارية.']
]),

L(20, 'Artículos: usos especiales', [
  ['El / la', 'أداة التعريف'], ['Un / una', 'أداة التنكير'], ['Sin artículo', 'بدون أداة'], ['Los ricos', 'الأغنياء'],
  ['Los jóvenes', 'الشباب'], ['Lo + adjetivo', 'ما هو (صفة)'], ['Ir a clase', 'يذهب إلى الدرس'], ['Ir al colegio', 'يذهب إلى المدرسة (مبنى)'],
  ['El agua', 'الماء (مفرد فقط؛ الجمع las aguas)'], ['Lo bueno', 'الجيد / ما هو جيد']
], [
  ['الأغنياء يجب أن يساعدوا الفقراء.', 'Los ricos deben ayudar a los pobres.'],
  ['أذهب إلى الدرس كل يوم.', 'Voy a clase todos los días.'],
  ['ما هو جيد أنه نجح.', 'Lo bueno es que aprobó.'],
  ['الماء بارد.', 'El agua está fría.']
], [
  ['___ ricos deben ayudar a los pobres.', ['Los', 'Unos', 'Lo'], 'Los', 'الجمع المعرّف لتحويل الصفة إلى فئة.'],
  ['___ bueno es que aprobó.', ['Lo', 'El', 'Un'], 'Lo', 'lo + صفة للحديث عن المفهوم المجرد.'],
  ['"El agua" lleva "el" porque:', ['empieza por a tónica', 'es masculino', 'es plural'], 'empieza por a tónica', 'تبدأ بـ a منبورة (تظل مؤنثة وفي الجمع las aguas).'],
  ['"Ir a clase" significa:', ['يذهب إلى الدرس', 'يذهب إلى مبنى', 'يغادر'], 'يذهب إلى الدرس', 'الذهاب لغرض الدراسة بدون أداة.']
]),

L(21, 'Cuantificadores avanzados', [
  ['Todo / toda', 'كل'], ['Ambos / ambas', 'كلاهما'], ['Ninguno / ninguna', 'لا أحد'], ['Cualquiera', 'أي'],
  ['Cada', 'كل واحد'], ['Todo el', 'كل (الكامل)'], ['Un gran número de', 'عدد كبير من'], ['Una gran cantidad de', 'كمية كبيرة من'],
  ['La mayoría de', 'معظم'], ['Varios', 'عدة']
], [
  ['نجح كل الطلاب.', 'Todos los estudiantes aprobaron.'],
  ['فاز كلا الفريقين.', 'Ambos equipos ganaron.'],
  ['لم يأتِ أي منهم.', 'Ninguno de ellos vino.'],
  ['يجب على كل طالب أن يقرأ.', 'Cada estudiante debe leer.']
], [
  ['___ los estudiantes aprobaron.', ['Todos', 'Cada', 'Ambos'], 'Todos', 'كل (للجمع المعرّف).'],
  ['___ de ellos vino.', ['Ninguno', 'Ambos', 'Cada'], 'Ninguno', 'لا أحد مع فعل مفرد.'],
  ['"Un gran número de" se usa con:', ['contables', 'solo incontables', 'verbos'], 'contables', 'تُستخدم مع الأسماء المعدودة في الجمع.'],
  ['"Cada" va seguido de:', ['singular', 'plural', 'infinitivo'], 'singular', 'تأتي متبوعة باسم مفرد دائماً.']
]),

L(22, 'Conectores textuales', [
  ['Sin embargo', 'لكن'], ['Por lo tanto', 'لذلك'], ['Además', 'علاوة على ذلك'], ['Asimismo', 'بالإضافة'],
  ['No obstante', 'ومع ذلك'], ['En consecuencia', 'وبالتالي'], ['En cambio', 'على النقيض'], ['Del mismo modo', 'بالمثل'],
  ['Es más', 'بل إن'], ['Así pues', 'وهكذا']
], [
  ['الجو بارد؛ لكنه خرج.', 'Hace frío; sin embargo, salió.'],
  ['كان متعباً؛ لذلك نام.', 'Estaba cansado; por lo tanto, durmió.'],
  ['علاوة على ذلك، هو ذكي.', 'Además, es inteligente.'],
  ['ومع ذلك، لم يستسلم.', 'No obstante, no se rindió.']
], [
  ['Hace frío; ___, salió.', ['sin embargo', 'por lo tanto', 'además'], 'sin embargo', 'للاستدراك والتناقض.'],
  ['Estaba cansado; ___, durmió.', ['por lo tanto', 'sin embargo', 'en cambio'], 'por lo tanto', 'لبيان النتيجة المنطقية.'],
  ['"Además" significa:', ['علاوة على ذلك', 'ومع ذلك', 'لذلك'], 'علاوة على ذلك', 'لإضافة فكرة جديدة.'],
  ['"En cambio" significa:', ['على النقيض', 'بالإضافة', 'بالمثل'], 'على النقيض', 'للمقارنة المتناقضة.']
]),

L(23, 'Causa, consecuencia y finalidad', [
  ['Debido a', 'بسبب'], ['A causa de', 'بسبب'], ['Por culpa de', 'بسبب (سلبي)'], ['Como resultado', 'نتيجة لذلك'],
  ['En consecuencia', 'وبالتالي'], ['Para que', 'كي'], ['Con el fin de', 'لكي'], ['Con el objetivo de', 'بهدف'],
  ['A fin de', 'كي'], ['Por eso', 'لهذا السبب']
], [
  ['بسبب الطقس السيئ أُلغيت الرحلة.', 'Debido al mal tiempo, se canceló el viaje.'],
  ['كنت متعباً، ونتيجة لذلك نمت.', 'Estaba cansado; como resultado, dormí.'],
  ['أدرس لكي أنجح.', 'Estudio para aprobar.'],
  ['أشرح لك كي تفهم.', 'Te lo explico para que lo entiendas.']
], [
  ['___ al mal tiempo, se canceló el viaje.', ['Debido', 'Para', 'A fin'], 'Debido', 'debido a + اسم لبيان السبب.'],
  ['Te lo explico para que lo ___.', ['entiendas', 'entiendes', 'entenderás'], 'entiendas', 'para que + subjuntivo عند اختلاف الفاعل.'],
  ['"Debido a" va seguido de:', ['sustantivo', 'subjuntivo', 'gerundio'], 'sustantivo', 'يتبعه اسم (أو عبارة اسمية).'],
  ['Si el sujeto es el mismo, "para" + ___.', ['infinitivo', 'subjuntivo', 'gerundio'], 'infinitivo', 'عند اتحاد الفاعل نستخدم المصدر.']
]),

L(24, 'Verbos con preposición', [
  ['Soñar con', 'يحلم بـ'], ['Depender de', 'يعتمد على'], ['Confiar en', 'يثق بـ'], ['Insistir en', 'يصر على'],
  ['Contar con', 'يعتمد على'], ['Acostumbrarse a', 'يعتاد على'], ['Renunciar a', 'يتخلى عن'], ['Fijarse en', 'ينتبه إلى'],
  ['Quejarse de', 'يشتكي من'], ['Ocuparse de', 'يتولى']
], [
  ['أحلم بالسفر.', 'Sueño con viajar.'],
  ['يعتمد الأمر عليك.', 'Depende de ti.'],
  ['أثق بك.', 'Confío en ti.'],
  ['اعتدت على العيش هنا.', 'Me he acostumbrado a vivir aquí.']
], [
  ['Sueño ___ viajar.', ['con', 'de', 'en'], 'con', 'التلازم: soñar con.'],
  ['Depende ___ ti.', ['de', 'con', 'a'], 'de', 'التلازم: depender de.'],
  ['"Acostumbrarse a" significa:', ['يعتاد على', 'يتخلى عن', 'يشتكي من'], 'يعتاد على', 'للتعود على أمر ما.'],
  ['"Renunciar a" significa:', ['يتخلى عن', 'يعتاد على', 'يثق بـ'], 'يتخلى عن', 'للتنازل أو الاستقالة.']
]),

L(25, 'Colocaciones', [
  ['Tomar una decisión', 'يتخذ قراراً'], ['Asumir la responsabilidad', 'يتحمل المسؤولية'], ['Tener un impacto', 'يؤثر'], ['Prestar atención', 'ينتبه'],
  ['Dar prioridad', 'يعطي أولوية'], ['Llegar a un acuerdo', 'يتوصل لاتفاق'], ['Sensibilizar', 'يرفع الوعي'], ['Cumplir las expectativas', 'يلبي التوقعات'],
  ['Afrontar un reto', 'يواجه تحدياً'], ['Superar dificultades', 'يتغلب على الصعوبات']
], [
  ['اتخذت قراراً صعباً.', 'Tomé una decisión difícil.'],
  ['أتحمل المسؤولية.', 'Asumo la responsabilidad.'],
  ['الأمر يؤثر فيّ.', 'Tiene un impacto en mí.'],
  ['يرفع وعي السكان.', 'Sensibiliza a la población.']
], [
  ['___ una decisión difícil.', ['Tomé', 'Hice', 'Tuve'], 'Tomé', 'المتلازمة اللفظية: tomar una decisión.'],
  ['___ la responsabilidad.', ['Asumo', 'Hago', 'Tomo'], 'Asumo', 'المتلازمة اللفظية: asumir la responsabilidad.'],
  ['"Tener un impacto" significa:', ['يؤثر', 'يتخذ قراراً', 'ينتبه'], 'يؤثر', 'يترك أثراً.'],
  ['"Llegar a un acuerdo" significa:', ['يتوصل لاتفاق', 'يتخذ قراراً', 'يبتكر'], 'يتوصل لاتفاق', 'يصل إلى تسوية أو اتفاق.']
]),

L(26, 'Modismos', [
  ['Romper el hielo', 'يكسر الجليد'], ['Dar en el clavo', 'يصيب كبد الحقيقة'], ['Meter la pata', 'يرتكب زلة'], ['Irse de la lengua', 'يفشي السر'],
  ['Estar pachucho', 'متعب / مريض قليلاً'], ['Estar en las nubes', 'شارد الذهن'], ['Costar un ojo de la cara', 'غالٍ جداً'], ['Pan comido', 'أمر سهل'],
  ['De higos a brevas', 'نادراً'], ['Hablando del rey de Roma', 'عند ذكر الشخص يحضر']
], [
  ['هذا المطعم غالٍ جداً.', 'Este restaurante cuesta un ojo de la cara.'],
  ['الامتحان كان سهلاً جداً.', 'El examen fue pan comido.'],
  ['أنا متعب اليوم.', 'Estoy pachucho hoy.'],
  ['أفشى السر.', 'Se fue de la lengua.']
], [
  ['"Pan comido" significa:', ['سهل جداً', 'طعام', 'صعب'], 'سهل جداً', 'مثل شائع لسهولة الأمر.'],
  ['"Estar pachucho" significa:', ['متعباً / مريضاً قليلاً', 'سعيداً', 'غاضباً'], 'متعباً / مريضاً قليلاً', 'تعبير عامي شائع في إسبانيا.'],
  ['"Costar un ojo de la cara" significa:', ['غالٍ جداً', 'رخيص جداً', 'مجاني'], 'غالٍ جداً', 'كناية عن ارتفاع السعر.'],
  ['"De higos a brevas" significa:', ['نادراً', 'كثيراً', 'أبداً'], 'نادراً', 'يُستخدم للأحداث المتباعدة جداً.']
]),

L(27, 'Formación de palabras: prefijos y sufijos', [
  ['In-', 'نفي (inútil)'], ['Des-', 'عكس (desacuerdo)'], ['Re-', 'إعادة (rehacer)'], ['Sobre-', 'مفرط (sobrecarga)'],
  ['Sub-', 'تحت (subestimar)'], ['Mal-', 'سوء (malentender)'], ['Pre-', 'قبل (previsto)'], ['-dad', 'اسم (felicidad)'],
  ['-miento', 'اسم (movimiento)'], ['-eza', 'اسم (belleza)']
], [
  ['هو غير سعيد.', 'Es infeliz.'],
  ['لا أوافق.', 'Estoy en desacuerdo.'],
  ['السعادة مهمة.', 'La felicidad es importante.'],
  ['أعد كتابة المقال.', 'Reescribe el ensayo.']
], [
  ['Lo contrario de feliz:', ['infeliz', 'felizmente', 'felicidad'], 'infeliz', 'السابقة in- تفيد النفي.'],
  ['"felicidad" es un:', ['sustantivo', 'verbo', 'adverbio'], 'sustantivo', 'اللاحقة -dad تكوّن أسماء مجردة.'],
  ['"re-" significa:', ['إعادة', 'قبل', 'خطأ'], 'إعادة', 'السابقة re- تفيد التكرار.'],
  ['"malentender" significa:', ['يفهم خطأ', 'يفهم جيداً', 'يفهم'], 'يفهم خطأ', 'السابقة mal- تفيد السوء أو الخطأ.']
]),

L(28, 'Adjetivos y expresiones compuestas', [
  ['Conocido', 'معروف'], ['Trabajador', 'مجتهد'], ['Actualizado', 'حديث'], ['De vanguardia', 'عصري'],
  ['Anticuado', 'قديم الطراز'], ['Tranquilo', 'هادئ'], ['De mente cerrada', 'ضيق الأفق'], ['De mente abierta', 'منفتح'],
  ['De alta calidad', 'عالي الجودة'], ['De bajo coste', 'منخفض التكلفة']
], [
  ['هو فنان معروف.', 'Es un artista conocido.'],
  ['هي مجتهدة.', 'Es trabajadora.'],
  ['هذا حاسوب حديث.', 'Este es un ordenador actualizado.'],
  ['هو منفتح.', 'Es de mente abierta.']
], [
  ['Es un artista ___.', ['conocido', 'conocer', 'conociendo'], 'conocido', 'اسم المفعول هنا يعمل كصفة.'],
  ['Ella es ___.', ['trabajadora', 'trabajador', 'trabajar'], 'trabajadora', 'تطابق الصفة مع المؤنث.'],
  ['"De mente cerrada" significa:', ['ضيق الأفق', 'منفتح', 'هادئ'], 'ضيق الأفق', 'تعبير وصفي مركب.'],
  ['"De vanguardia" significa:', ['عصري', 'قديم', 'حديث نسبياً'], 'عصري', 'أي في الطليعة أو الأكثر تطوراً.']
]),

L(29, 'Posición del adjetivo y cambio de significado', [
  ['Un gran hombre', 'رجل عظيم'], ['Un hombre grande', 'رجل ضخم'], ['Un viejo amigo', 'صديق قديم العلاقة'], ['Un amigo viejo', 'صديق مسنّ'],
  ['Pobre hombre', 'مسكين'], ['Hombre pobre', 'رجل فقير'], ['Nuevo', 'جديد / آخر'], ['Antiguo', 'سابق / قديم'],
  ['Mismo', 'نفسه'], ['Cierto', 'معيّن / مؤكد']
], [
  ['هو رجل عظيم.', 'Es un gran hombre.'],
  ['هو رجل ضخم.', 'Es un hombre grande.'],
  ['هو صديق قديم.', 'Es un viejo amigo.'],
  ['مسكين، فقد وظيفته.', 'Pobre hombre, perdió su trabajo.']
], [
  ['"Un gran hombre" significa:', ['رجل عظيم', 'رجل ضخم', 'رجل مسنّ'], 'رجل عظيم', 'قبل الاسم تعطي معنى معنوياً/تقييمياً.'],
  ['"Un hombre grande" significa:', ['رجل ضخم', 'رجل عظيم', 'رجل مسنّ'], 'رجل ضخم', 'بعد الاسم تعطي وصفاً مادياً.'],
  ['Antes del sustantivo, el adjetivo suele ser:', ['valorativo / subjetivo', 'descriptivo objetivo', 'de color'], 'valorativo / subjetivo', 'يغلب عليه الطابع التقييمي.'],
  ['"Un amigo viejo" significa:', ['صديق مسنّ', 'صديق قديم العلاقة', 'صديق عزيز'], 'صديق مسنّ', 'بعد الاسم تدل على العمر.']
]),

L(30, 'Adverbios y locuciones de actitud', [
  ['Afortunadamente', 'لحسن الحظ'], ['Desgraciadamente', 'لسوء الحظ'], ['Obviamente', 'من الواضح'], ['Aparentemente', 'ظاهرياً'],
  ['Básicamente', 'أساساً'], ['En realidad', 'في الواقع'], ['De hecho', 'في الحقيقة'], ['Por supuesto', 'بالطبع'],
  ['Por cierto', 'بالمناسبة'], ['Es decir', 'بعبارة أخرى']
], [
  ['لحسن الحظ، نجحنا.', 'Afortunadamente, aprobamos.'],
  ['في الواقع، لا أوافق.', 'En realidad, no estoy de acuerdo.'],
  ['بعبارة أخرى، هو مخطئ.', 'Es decir, está equivocado.'],
  ['بالمناسبة، إلى أين ذهبت؟', 'Por cierto, ¿adónde fuiste?']
], [
  ['___, aprobamos. (حظ)', ['Afortunadamente', 'Desgraciadamente', 'Obviamente'], 'Afortunadamente', 'لحسن الحظ.'],
  ['___, está equivocado. (إعادة صياغة)', ['Es decir', 'Por cierto', 'Por supuesto'], 'Es decir', 'بعبارة أخرى.'],
  ['"En realidad" significa:', ['في الواقع', 'بالطبع', 'لحسن الحظ'], 'في الواقع', 'لتوضيح الحقيقة الفعلية.'],
  ['"Aparentemente" significa:', ['ظاهرياً', 'بالتأكيد', 'من الواضح'], 'ظاهرياً', 'حسب ما يبدو.']
])

);

/* ===== الدروس 31 - 65: مفردات موضوعية (إسبانية) ===== */
window.LESSONS_B2_ES.push(

L(31, 'Vocabulario: trabajo y contratación', [
  ['Contratar', 'يوظف'], ['Solicitante', 'متقدم'], ['Preselección', 'قائمة مختصرة'], ['Captar talento', 'يستقطب'],
  ['Despido colectivo', 'تسريح'], ['Periodo de prueba', 'فترة تجريبية'], ['Evaluación', 'تقييم'], ['Incentivo', 'حافز'],
  ['Carga de trabajo', 'عبء العمل'], ['Horas extra', 'ساعات إضافية']
], [
  ['الشركة توظف مهندسين.', 'La empresa está contratando ingenieros.'],
  ['لدي تقييم غداً.', 'Mañana tengo una evaluación.'],
  ['التسريح صعب.', 'El despido colectivo es difícil.'],
  ['أعمل ساعات إضافية.', 'Hago horas extra.']
], [
  ['La empresa está ___ ingenieros.', ['contratando', 'evaluación', 'incentivo'], 'contratando', 'الفعل contratar بمعنى التوظيف.'],
  ['Hago ___.', ['horas extra', 'carga', 'preselección'], 'horas extra', 'ساعات عمل إضافية.'],
  ['"periodo de prueba" significa:', ['فترة تجريبية', 'تقييم', 'تسريح'], 'فترة تجريبية', 'المدة الأولى في الوظيفة.'],
  ['"incentivo" significa:', ['حافز', 'عبء', 'تقييم'], 'حافز', 'ما يشجع الموظف على الأداء.']
]),

L(32, 'Vocabulario: emprendimiento', [
  ['Emprendedor', 'رائد أعمال'], ['Empresa emergente', 'شركة ناشئة'], ['Inversor', 'مستثمر'], ['Financiación', 'تمويل'],
  ['Presentación (pitch)', 'عرض تقديمي'], ['Ingresos', 'إيرادات'], ['Margen de beneficio', 'هامش ربح'], ['Escalabilidad', 'قابلية التوسع'],
  ['Giro estratégico', 'تغيير اتجاه'], ['Punto de equilibrio', 'التعادل']
], [
  ['رائد الأعمال يؤسس شركة.', 'El emprendedor crea una empresa.'],
  ['الشركة الناشئة تحتاج تمويلاً.', 'La empresa emergente necesita financiación.'],
  ['الإيرادات تزداد.', 'Los ingresos aumentan.'],
  ['وصلنا إلى نقطة التعادل.', 'Alcanzamos el punto de equilibrio.']
], [
  ['La empresa ___ necesita financiación.', ['emergente', 'emprendedor', 'inversor'], 'emergente', 'شركة ناشئة (startup).'],
  ['Alcanzamos el punto de ___.', ['equilibrio', 'giro', 'margen'], 'equilibrio', 'تساوي الإيرادات مع التكاليف.'],
  ['"emprendedor" significa:', ['رائد أعمال', 'مستثمر', 'موظف'], 'رائد أعمال', 'مؤسس مشروع مبتكر.'],
  ['"ingresos" significa:', ['إيرادات', 'أرباح', 'تكاليف'], 'إيرادات', 'إجمالي الدخل قبل الخصم.']
]),

L(33, 'Vocabulario: economía y negocios', [
  ['Economía', 'اقتصاد'], ['Inflación', 'تضخم'], ['Recesión', 'كساد'], ['PIB', 'الناتج المحلي'],
  ['Comercio', 'تجارة'], ['Exportación', 'تصدير'], ['Importación', 'استيراد'], ['Mercado', 'سوق'],
  ['Oferta', 'عرض'], ['Demanda', 'طلب']
], [
  ['الاقتصاد ينمو.', 'La economía crece.'],
  ['التضخم مرتفع.', 'La inflación es alta.'],
  ['نصدّر النفط.', 'Exportamos petróleo.'],
  ['العرض والطلب مهمان.', 'La oferta y la demanda son importantes.']
], [
  ['La ___ es alta.', ['inflación', 'exportación', 'oferta'], 'inflación', 'ارتفاع مستوى الأسعار العام.'],
  ['___ petróleo (vendemos al extranjero).', ['Exportamos', 'Importamos', 'Demandamos'], 'Exportamos', 'التصدير هو البيع للخارج.'],
  ['"recesión" significa:', ['كساد', 'نمو', 'تضخم'], 'كساد', 'تراجع النشاط الاقتصادي.'],
  ['"demanda" significa:', ['طلب', 'عرض', 'سوق'], 'طلب', 'حاجة السوق للسلع.']
]),

L(34, 'Vocabulario: dinero e inversión', [
  ['Inversión', 'استثمار'], ['Cartera', 'محفظة'], ['Dividendo', 'أرباح موزعة'], ['Acción', 'سهم'],
  ['Bono', 'سند'], ['Activo', 'أصل'], ['Pasivo', 'خصوم'], ['Tipo de interés', 'سعر فائدة'],
  ['Interés compuesto', 'فائدة مركبة'], ['Especular', 'يضارب']
], [
  ['أستثمر في الأسهم.', 'Invierto en acciones.'],
  ['سعر الفائدة مرتفع.', 'El tipo de interés es alto.'],
  ['الفائدة المركبة تزيد الدخل.', 'El interés compuesto aumenta los ingresos.'],
  ['الأصول أكبر من الخصوم.', 'Los activos superan a los pasivos.']
], [
  ['El ___ de interés es alto.', ['tipo', 'bono', 'pasivo'], 'tipo', 'المصطلح هو tipo de interés.'],
  ['El interés ___ crece sobre el interés acumulado.', ['compuesto', 'simple', 'fijo'], 'compuesto', 'فائدة مركبة.'],
  ['"cartera" (de inversión) significa:', ['محفظة', 'سهم', 'سند'], 'محفظة', 'مجموعة الأصول المالية.'],
  ['"activo" significa:', ['أصل', 'خصم', 'دين'], 'أصل', 'ما تملكه الشركة أو الفرد.']
]),

L(35, 'Vocabulario: derecho y justicia', [
  ['Jurisprudencia', 'فقه قضائي / سوابق'], ['Veredicto', 'حكم'], ['Apelación', 'استئناف'], ['Testimonio', 'شهادة'],
  ['Prueba', 'دليل'], ['Fiscalía', 'نيابة'], ['Defensa', 'دفاع'], ['Pena', 'عقوبة'],
  ['Absolver', 'يبرّئ'], ['Condenar', 'يدين']
], [
  ['المحكمة أصدرت الحكم.', 'El tribunal dictó el veredicto.'],
  ['النيابة قدمت الأدلة.', 'La fiscalía presentó pruebas.'],
  ['تمت تبرئته.', 'Fue absuelto.'],
  ['تمت إدانته.', 'Fue condenado.']
], [
  ['El tribunal dictó el ___.', ['veredicto', 'testimonio', 'recurso'], 'veredicto', 'قرار المحكمة أو هيئة المحلفين.'],
  ['Fue ___ (declarado inocente).', ['absuelto', 'condenado', 'apelado'], 'absuelto', 'تمت تبرئته.'],
  ['"testimonio" significa:', ['شهادة', 'دليل', 'استئناف'], 'شهادة', 'إفادة الشاهد.'],
  ['"fiscalía" significa:', ['نيابة', 'دفاع', 'محكمة'], 'نيابة', 'الادعاء العام.']
]),

L(36, 'Vocabulario: política y gobierno', [
  ['Legislación', 'تشريع'], ['Política', 'سياسة'], ['Referéndum', 'استفتاء'], ['Coalición', 'تحالف'],
  ['Oposición', 'معارضة'], ['Golpe de Estado', 'انقلاب'], ['Sanción', 'عقوبة'], ['Diplomacia', 'دبلوماسية'],
  ['Tratado', 'معاهدة'], ['Cumbre', 'قمة']
], [
  ['الحكومة أقرّت قانوناً.', 'El gobierno aprobó una ley.'],
  ['التحالف فاز.', 'La coalición ganó.'],
  ['وقّعت الدول معاهدة.', 'Los países firmaron un tratado.'],
  ['القمة الأسبوع القادم.', 'La cumbre es la semana próxima.']
], [
  ['El gobierno aprobó una ___.', ['ley', 'cumbre', 'sanción'], 'ley', 'تشريع أو قانون.'],
  ['Los países firmaron un ___.', ['tratado', 'referéndum', 'golpe'], 'tratado', 'اتفاقية رسمية بين دول.'],
  ['"coalición" significa:', ['تحالف', 'معارضة', 'انقلاب'], 'تحالف', 'اتحاد أحزاب للحكم.'],
  ['"referéndum" significa:', ['استفتاء', 'انتخابات', 'سياسة'], 'استفتاء', 'تصويت شعبي مباشر.']
]),

L(37, 'Vocabulario: relaciones internacionales', [
  ['Embajador', 'سفير'], ['Embajada', 'سفارة'], ['Sanción económica', 'عقوبة اقتصادية'], ['Alianza', 'تحالف'],
  ['Negociación', 'مفاوضات'], ['Mediación', 'وساطة'], ['Conflicto', 'صراع'], ['Resolución', 'قرار'],
  ['Bilateral', 'ثنائي'], ['Multilateral', 'متعدد الأطراف']
], [
  ['الدبلوماسية مهمة.', 'La diplomacia es importante.'],
  ['الوساطة حلّت النزاع.', 'La mediación resolvió el conflicto.'],
  ['المفاوضات مستمرة.', 'Las negociaciones continúan.'],
  ['العلاقات الثنائية قوية.', 'Las relaciones bilaterales son sólidas.']
], [
  ['La ___ es importante.', ['diplomacia', 'embajada', 'sanción'], 'diplomacia', 'إدارة العلاقات الدولية سلمياً.'],
  ['La ___ resolvió el conflicto.', ['mediación', 'alianza', 'sanción'], 'mediación', 'تدخل طرف ثالث للحل.'],
  ['"sanción económica" significa:', ['عقوبة اقتصادية', 'تحالف', 'معاهدة'], 'عقوبة اقتصادية', 'إجراءات تقييدية ضد دولة.'],
  ['"alianza" significa:', ['تحالف', 'صراع', 'وساطة'], 'تحالف', 'شراكة دفاعية أو سياسية.']
]),

L(38, 'Vocabulario: delincuencia y seguridad', [
  ['Fraude', 'احتيال'], ['Corrupción', 'فساد'], ['Contrabando', 'تهريب'], ['Secuestro', 'اختطاف'],
  ['Terrorismo', 'إرهاب'], ['Ciberdelito', 'جريمة إلكترونية'], ['Piratería', 'قرصنة'], ['Soborno', 'رشوة'],
  ['Blanqueo de capitales', 'غسيل أموال'], ['Trata de personas', 'اتجار بالبشر']
], [
  ['الاحتيال جريمة.', 'El fraude es un delito.'],
  ['الفساد منتشر.', 'La corrupción está extendida.'],
  ['الجرائم الإلكترونية تزداد.', 'Los ciberdelitos aumentan.'],
  ['الرشوة ممنوعة.', 'El soborno está prohibido.']
], [
  ['El ___ consiste en ofrecer dinero a un funcionario.', ['soborno', 'fraude', 'secuestro'], 'soborno', 'رشوة.'],
  ['El ___ consiste en retener a alguien contra su voluntad.', ['secuestro', 'contrabando', 'fraude'], 'secuestro', 'اختطاف.'],
  ['"blanqueo de capitales" significa:', ['غسيل أموال', 'احتيال', 'رشوة'], 'غسيل أموال', 'إخفاء مصدر أموال غير مشروعة.'],
  ['"contrabando" significa:', ['تهريب', 'اختطاف', 'اتجار'], 'تهريب', 'إدخال أو إخراج سلع بصورة غير قانونية.']
]),

L(39, 'Vocabulario: salud pública', [
  ['Epidemia', 'وباء'], ['Pandemia', 'جائحة'], ['Vacuna', 'لقاح'], ['Inmunidad', 'مناعة'],
  ['Brote', 'تفشٍّ'], ['Cuarentena', 'حجر صحي'], ['Síntoma', 'عَرَض'], ['Diagnóstico', 'تشخيص'],
  ['Tratamiento', 'علاج'], ['Prevención', 'وقاية']
], [
  ['الوباء انتشر.', 'La epidemia se extendió.'],
  ['اللقاح مهم.', 'La vacuna es importante.'],
  ['الوقاية خير من العلاج.', 'Más vale prevenir que curar.'],
  ['التشخيص مبكر.', 'El diagnóstico es temprano.']
], [
  ['La ___ se extendió.', ['epidemia', 'vacuna', 'inmunidad'], 'epidemia', 'انتشار مرض في منطقة.'],
  ['La ___ es importante.', ['vacuna', 'epidemia', 'cuarentena'], 'vacuna', 'تمنح الجسم مناعة.'],
  ['"inmunidad" significa:', ['مناعة', 'لقاح', 'وباء'], 'مناعة', 'مقاومة الجسم للأمراض.'],
  ['"cuarentena" significa:', ['حجر صحي', 'علاج', 'تشخيص'], 'حجر صحي', 'عزل احترازي.']
]),

L(40, 'Vocabulario: medicina avanzada', [
  ['Cirugía', 'جراحة'], ['Trasplante', 'زرع'], ['Pronóstico', 'توقع تطور المرض'], ['Receta', 'وصفة'],
  ['Efectos secundarios', 'آثار جانبية'], ['Crónico', 'مزمن'], ['Agudo', 'حاد'], ['Terminal', 'في مرحلة نهائية'],
  ['Recuperación', 'تعافٍ'], ['Recaída', 'انتكاسة']
], [
  ['الجراحة نجحت.', 'La cirugía fue exitosa.'],
  ['عملية الزرع نجحت.', 'El trasplante fue exitoso.'],
  ['لدي آثار جانبية.', 'Tengo efectos secundarios.'],
  ['المرض مزمن.', 'La enfermedad es crónica.']
], [
  ['La ___ fue exitosa.', ['cirugía', 'recaída', 'receta'], 'cirugía', 'عملية جراحية.'],
  ['Tengo ___.', ['efectos secundarios', 'trasplante', 'cirugía'], 'efectos secundarios', 'أعراض غير مرغوبة للدواء.'],
  ['"crónico" significa:', ['مزمن', 'حاد', 'نهائي'], 'مزمن', 'يستمر فترة طويلة.'],
  ['"recaída" significa:', ['انتكاسة', 'تعافٍ', 'تشخيص'], 'انتكاسة', 'عودة المرض بعد تحسن.']
]),

L(41, 'Vocabulario: tecnología avanzada', [
  ['Inteligencia artificial', 'ذكاء اصطناعي'], ['Cadena de bloques', 'بلوك تشين'], ['Computación en la nube', 'حوسبة سحابية'],
  ['Cifrado', 'تشفير'], ['Algoritmo', 'خوارزمية'], ['Automatización', 'أتمتة'], ['Realidad virtual', 'واقع افتراضي'],
  ['Realidad aumentada', 'واقع معزز'], ['Minería de datos', 'تنقيب بيانات'], ['Aprendizaje automático', 'تعلم آلي']
], [
  ['الذكاء الاصطناعي يتطور.', 'La inteligencia artificial evoluciona.'],
  ['التشفير مهم للأمان.', 'El cifrado es importante para la seguridad.'],
  ['الحوسبة السحابية شائعة.', 'La computación en la nube es común.'],
  ['الواقع الافتراضي ممتع.', 'La realidad virtual es divertida.']
], [
  ['La inteligencia ___ evoluciona.', ['artificial', 'virtual', 'aumentada'], 'artificial', 'ذكاء اصطناعي.'],
  ['El ___ es importante para la seguridad.', ['cifrado', 'algoritmo', 'minería'], 'cifrado', 'حماية البيانات بتحويلها لرموز.'],
  ['"cadena de bloques" significa:', ['بلوك تشين', 'تشفير', 'أتمتة'], 'بلوك تشين', 'سلسلة الكتل.'],
  ['"automatización" significa:', ['أتمتة', 'خوارزمية', 'تعلم آلي'], 'أتمتة', 'تشغيل العمليات آلياً.']
]),

L(42, 'Vocabulario: redes sociales', [
  ['Plataforma', 'منصة'], ['Tendencia', 'اتجاه شائع (ترند)'], ['Viral', 'فيروسي'], ['Interacción', 'تفاعل'],
  ['Influencer', 'مؤثر'], ['Creador de contenido', 'صانع محتوى'], ['Privacidad', 'خصوصية'], ['Desinformación', 'معلومات مضللة'],
  ['Noticias falsas', 'أخبار كاذبة'], ['Trol', 'مستفز']
], [
  ['الفيديو أصبح فيروسياً.', 'El vídeo se hizo viral.'],
  ['التفاعل عالٍ.', 'La interacción es alta.'],
  ['المعلومات المضللة مشكلة.', 'La desinformación es un problema.'],
  ['الخصوصية مهمة.', 'La privacidad es importante.']
], [
  ['El vídeo se hizo ___.', ['viral', 'trol', 'plataforma'], 'viral', 'انتشر بسرعة كبيرة.'],
  ['La ___ es alta.', ['interacción', 'privacidad', 'desinformación'], 'interacción', 'المشاركة والتعليقات والإعجابات.'],
  ['"desinformación" significa:', ['معلومات مضللة', 'أخبار صحيحة', 'تفاعل'], 'معلومات مضللة', 'نشر معلومات خاطئة عمداً.'],
  ['"creador de contenido" significa:', ['صانع محتوى', 'مؤثر', 'مستفز'], 'صانع محتوى', 'من ينتج مقاطع أو مقالات للمنصات.']
]),

L(43, 'Vocabulario: medios y periodismo', [
  ['Periodismo', 'صحافة'], ['Titular', 'عنوان'], ['Editorial', 'مقال افتتاحي'], ['Sesgo', 'تحيز'],
  ['Objetividad', 'موضوعية'], ['Censura', 'رقابة'], ['Propaganda', 'دعاية'], ['Fuente', 'مصدر'],
  ['Filtración', 'تسريب'], ['Exclusiva', 'سبق صحفي']
], [
  ['الصحافة مهمة.', 'El periodismo es importante.'],
  ['العنوان صادم.', 'El titular es impactante.'],
  ['التحيز مشكلة.', 'El sesgo es un problema.'],
  ['الرقابة خطيرة.', 'La censura es peligrosa.']
], [
  ['El ___ es impactante.', ['titular', 'sesgo', 'editorial'], 'titular', 'العنوان الرئيسي للخبر.'],
  ['La ___ es peligrosa.', ['censura', 'objetividad', 'fuente'], 'censura', 'منع نشر المعلومات.'],
  ['"propaganda" significa:', ['دعاية', 'صحافة', 'رقابة'], 'دعاية', 'نشر أفكار لتوجيه الرأي.'],
  ['"filtración" (de información) significa:', ['تسريب', 'سبق', 'مصدر'], 'تسريب', 'نشر وثائق سرية.']
]),

L(44, 'Vocabulario: artes y cultura', [
  ['Estético', 'جمالي'], ['Contemporáneo', 'معاصر'], ['Abstracto', 'تجريدي'], ['Realismo', 'واقعية'],
  ['Cubismo', 'تكعيبية'], ['Obra maestra', 'تحفة'], ['Exposición', 'معرض'], ['Comisario', 'قيّم'],
  ['Instalación', 'عمل تركيبي'], ['Actuación', 'أداء']
], [
  ['الفن التجريدي جميل.', 'El arte abstracto es hermoso.'],
  ['المعرض مثير للاهتمام.', 'La exposición es interesante.'],
  ['التحفة الفنية رائعة.', 'La obra maestra es asombrosa.'],
  ['الأداء مبهر.', 'La actuación es deslumbrante.']
], [
  ['El arte ___ es hermoso.', ['abstracto', 'cubismo', 'realismo'], 'abstracto', 'فن غير تصويري.'],
  ['El ___ organiza la exposición.', ['comisario', 'cubismo', 'realismo'], 'comisario', 'قيّم المعرض الفني.'],
  ['"contemporáneo" significa:', ['معاصر', 'قديم', 'تجريدي'], 'معاصر', 'ينتمي للعصر الحديث.'],
  ['"obra maestra" significa:', ['تحفة', 'معرض', 'أداء'], 'تحفة', 'أعظم عمل فني.']
]),

L(45, 'Vocabulario: literatura', [
  ['Protagonista', 'بطل'], ['Antagonista', 'خصم'], ['Narrativa', 'سرد'], ['Metáfora', 'استعارة'],
  ['Simbolismo', 'رمزية'], ['Presagio', 'تمهيد'], ['Ironía', 'سخرية'], ['Sátira', 'هجاء'],
  ['Género', 'نوع أدبي'], ['Crítica', 'نقد']
], [
  ['البطل شجاع.', 'El protagonista es valiente.'],
  ['السرد جميل.', 'La narrativa es hermosa.'],
  ['الاستعارة قوية.', 'La metáfora es poderosa.'],
  ['النوع الأدبي مثير للاهتمام.', 'El género literario es interesante.']
], [
  ['El ___ se opone al protagonista.', ['antagonista', 'simbolismo', 'género'], 'antagonista', 'الشخصية المناوئة للبطل.'],
  ['La ___ es poderosa.', ['metáfora', 'ironía', 'sátira'], 'metáfora', 'صورة بلاغية.'],
  ['"ironía" significa:', ['سخرية', 'نقد', 'رمزية'], 'سخرية', 'قول الشيء بقصد عكسه.'],
  ['"sátira" significa:', ['هجاء', 'سخرية', 'نقد'], 'هجاء', 'انتقاد لاذع بأسلوب ساخر.']
]),

L(46, 'Vocabulario: filosofía y ética', [
  ['Ética', 'أخلاق'], ['Moral', 'أخلاقيات'], ['Dilema', 'معضلة'], ['Principio', 'مبدأ'],
  ['Justicia', 'عدالة'], ['Virtud', 'فضيلة'], ['Conciencia', 'ضمير'], ['Utilitarismo', 'نفعية'],
  ['Existencialismo', 'وجودية'], ['Racional', 'عقلاني']
], [
  ['الأخلاق مهمة.', 'La ética es importante.'],
  ['أواجه معضلة أخلاقية.', 'Enfrento un dilema moral.'],
  ['الضمير يرشدنا.', 'La conciencia nos guía.'],
  ['القرار عقلاني.', 'La decisión es racional.']
], [
  ['Enfrento un ___ moral.', ['dilema', 'principio', 'virtud'], 'dilema', 'موقف صعب بين خيارين.'],
  ['La ___ nos guía.', ['conciencia', 'justicia', 'ética'], 'conciencia', 'الشعور الداخلي بالصواب والخطأ.'],
  ['"virtud" significa:', ['فضيلة', 'مبدأ', 'عدالة'], 'فضيلة', 'خُلُق حسن.'],
  ['"racional" significa:', ['عقلاني', 'عاطفي', 'أخلاقي'], 'عقلاني', 'مبني على المنطق والعقل.']
]),

L(47, 'Vocabulario: psicología', [
  ['Conducta', 'سلوك'], ['Cognición', 'إدراك'], ['Percepción', 'إدراك حسي'], ['Emoción', 'عاطفة'],
  ['Personalidad', 'شخصية'], ['Motivación', 'دافع'], ['Trauma', 'صدمة'], ['Terapia', 'علاج نفسي'],
  ['Condicionamiento', 'تكييف'], ['Sesgo cognitivo', 'تحيز معرفي']
], [
  ['سلوكه غريب.', 'Su conducta es extraña.'],
  ['الإدراك الحسي مهم.', 'La percepción es importante.'],
  ['الدافع قوي.', 'La motivación es fuerte.'],
  ['العلاج النفسي مهم.', 'La terapia es importante.']
], [
  ['Su ___ es extraña.', ['conducta', 'cognición', 'trauma'], 'conducta', 'التصرفات الظاهرة.'],
  ['La ___ es fuerte.', ['motivación', 'percepción', 'terapia'], 'motivación', 'ما يدفع الإنسان للعمل.'],
  ['"trauma" significa:', ['صدمة', 'علاج', 'دافع'], 'صدمة', 'أثر نفسي عميق لحادثة.'],
  ['"cognición" significa:', ['إدراك', 'سلوك', 'عاطفة'], 'إدراك', 'العمليات العقلية للفهم.']
]),

L(48, 'Vocabulario: sociología', [
  ['Sociedad', 'مجتمع'], ['Cultura', 'ثقافة'], ['Desigualdad', 'عدم مساواة'], ['Estratificación', 'طبقية'],
  ['Normas', 'معايير'], ['Valores', 'قيم'], ['Institución', 'مؤسسة'], ['Cohesión social', 'تماسك اجتماعي'],
  ['Movilidad social', 'حراك اجتماعي'], ['Integración', 'اندماج']
], [
  ['المجتمع يتغير.', 'La sociedad cambia.'],
  ['الطبقية مشكلة.', 'La estratificación es un problema.'],
  ['القيم مهمة.', 'Los valores son importantes.'],
  ['التماسك الاجتماعي ضروري.', 'La cohesión social es necesaria.']
], [
  ['La ___ cambia.', ['sociedad', 'norma', 'institución'], 'sociedad', 'مجموع الأفراد والعلاقات.'],
  ['La ___ social es necesaria.', ['cohesión', 'estratificación', 'cultura'], 'cohesión', 'ترابط أفراد المجتمع.'],
  ['"normas" (sociales) significa:', ['معايير', 'قيم', 'مؤسسات'], 'معايير', 'قواعد السلوك المتعارف عليها.'],
  ['"integración" significa:', ['اندماج', 'عولمة', 'تحضر'], 'اندماج', 'انخراط الجميع في المجتمع.']
]),

L(49, 'Vocabulario: medio ambiente y sostenibilidad', [
  ['Sostenibilidad', 'استدامة'], ['Huella de carbono', 'بصمة كربونية'], ['Renovable', 'متجدد'], ['Biodiversidad', 'تنوع حيوي'],
  ['Ecosistema', 'نظام بيئي'], ['Emisión', 'انبعاث'], ['Deforestación', 'إزالة الغابات'], ['Conservación', 'حفظ'],
  ['Contaminación', 'تلوث'], ['Cambio climático', 'تغير المناخ']
], [
  ['الاستدامة مهمة.', 'La sostenibilidad es importante.'],
  ['البصمة الكربونية كبيرة.', 'La huella de carbono es grande.'],
  ['الحفظ ضروري.', 'La conservación es esencial.'],
  ['تغير المناخ مشكلة.', 'El cambio climático es un problema.']
], [
  ['La ___ de carbono es grande.', ['huella', 'emisión', 'nube'], 'huella', 'أثر النشاط البشري على الكربون.'],
  ['La ___ es esencial.', ['conservación', 'emisión', 'deforestación'], 'conservación', 'حماية البيئة والموارد.'],
  ['"biodiversidad" significa:', ['تنوع حيوي', 'تلوث', 'استدامة'], 'تنوع حيوي', 'تعدد الكائنات الحية.'],
  ['"ecosistema" significa:', ['نظام بيئي', 'بيئة', 'تنوع'], 'نظام بيئي', 'تفاعل الكائنات مع بيئتها.']
]),

L(50, 'Vocabulario: energía y recursos', [
  ['Combustible fósil', 'وقود أحفوري'], ['Energía limpia', 'طاقة نظيفة'], ['Solar', 'شمسي'], ['Eólica', 'رياح'],
  ['Nuclear', 'نووي'], ['Hidroeléctrica', 'مائية'], ['Geotérmica', 'حرارية أرضية'], ['Almacenamiento', 'تخزين'],
  ['Eficiencia', 'كفاءة'], ['Consumo', 'استهلاك']
], [
  ['الوقود الأحفوري يلوّث.', 'El combustible fósil contamina.'],
  ['الطاقة الشمسية نظيفة.', 'La energía solar es limpia.'],
  ['الكفاءة مهمة.', 'La eficiencia es importante.'],
  ['الاستهلاك يزداد.', 'El consumo aumenta.']
], [
  ['El combustible ___ contamina.', ['fósil', 'solar', 'eólico'], 'fósil', 'مثل النفط والفحم.'],
  ['La energía ___ es limpia.', ['solar', 'fósil', 'contaminante'], 'solar', 'مصدر متجدد وغير ملوّث.'],
  ['"eficiencia" significa:', ['كفاءة', 'استهلاك', 'طاقة'], 'كفاءة', 'أفضل أداء بأقل هدر.'],
  ['"consumo" significa:', ['استهلاك', 'كفاءة', 'موارد'], 'استهلاك', 'مقدار الاستخدام.']
]),

L(51, 'Vocabulario: globalización', [
  ['Globalización', 'عولمة'], ['Multinacional', 'متعددة الجنسيات'], ['Externalización', 'استعانة بمصادر خارجية'], ['Deslocalización', 'نقل الإنتاج'],
  ['Barrera comercial', 'حاجز تجاري'], ['Libre comercio', 'تجارة حرة'], ['Mercado emergente', 'سوق ناشئ'], ['Cadena de suministro', 'سلسلة التوريد'],
  ['Interdependencia', 'ترابط'], ['Intercambio cultural', 'تبادل ثقافي']
], [
  ['العولمة تؤثر على الاقتصاد.', 'La globalización afecta a la economía.'],
  ['الشركات متعددة الجنسيات قوية.', 'Las multinacionales son poderosas.'],
  ['التجارة الحرة مهمة.', 'El libre comercio es importante.'],
  ['سلسلة التوريد معقدة.', 'La cadena de suministro es compleja.']
], [
  ['La ___ afecta a la economía.', ['globalización', 'deslocalización', 'barrera'], 'globalización', 'ترابط الأسواق والثقافات عالمياً.'],
  ['Las ___ son poderosas.', ['multinacionales', 'barreras', 'cadenas'], 'multinacionales', 'شركات تعمل في عدة دول.'],
  ['"externalización" significa:', ['استعانة بمصادر خارجية', 'نقل إنتاج', 'تجارة حرة'], 'استعانة بمصادر خارجية', 'إسناد مهام لجهات خارجية.'],
  ['"cadena de suministro" significa:', ['سلسلة توريد', 'سوق ناشئ', 'تجارة'], 'سلسلة توريد', 'مراحل انتقال المنتج للمستهلك.']
]),

L(52, 'Vocabulario: migración y diversidad', [
  ['Migración', 'هجرة'], ['Inmigrante', 'مهاجر'], ['Refugiado', 'لاجئ'], ['Asilo', 'لجوء'],
  ['Diversidad', 'تنوع'], ['Convivencia', 'تعايش'], ['Asimilación', 'انصهار'], ['Discriminación', 'تمييز'],
  ['Tolerancia', 'تسامح'], ['Multicultural', 'متعدد الثقافات']
], [
  ['الهجرة تزداد.', 'La migración aumenta.'],
  ['اللاجئون يحتاجون مساعدة.', 'Los refugiados necesitan ayuda.'],
  ['التنوع قوة.', 'La diversidad es una fortaleza.'],
  ['التسامح مهم.', 'La tolerancia es importante.']
], [
  ['La ___ aumenta.', ['migración', 'diversidad', 'tolerancia'], 'migración', 'انتقال السكان من بلد لآخر.'],
  ['Los ___ huyen de la guerra.', ['refugiados', 'turistas', 'inversores'], 'refugiados', 'لاجئون بحثاً عن الأمان.'],
  ['"diversidad" significa:', ['تنوع', 'اندماج', 'لجوء'], 'تنوع', 'تعدد الثقافات أو الخلفيات.'],
  ['"asilo" significa:', ['لجوء', 'هجرة', 'تمييز'], 'لجوء', 'حماية قانونية في دولة أخرى.']
]),

L(53, 'Vocabulario: desarrollo y ayuda', [
  ['Desarrollo', 'تنمية'], ['Ayuda humanitaria', 'مساعدات إنسانية'], ['Caridad', 'عمل خيري'], ['Pobreza', 'فقر'],
  ['Hambruna', 'مجاعة'], ['Cooperación', 'تعاون دولي'], ['Autosuficiencia', 'اكتفاء ذاتي'], ['Empoderamiento', 'تمكين'],
  ['Alfabetización', 'محو الأمية'], ['Bienestar', 'رفاهية']
], [
  ['التنمية مهمة.', 'El desarrollo es importante.'],
  ['المساعدات الإنسانية تصل.', 'La ayuda humanitaria está llegando.'],
  ['الاكتفاء الذاتي هدف مهم.', 'La autosuficiencia es una meta importante.'],
  ['التمكين مهم.', 'El empoderamiento es importante.']
], [
  ['La ___ es una meta importante.', ['autosuficiencia', 'hambruna', 'caridad'], 'autosuficiencia', 'قدرة المجتمع على تلبية حاجاته.'],
  ['La ayuda ___ está llegando.', ['humanitaria', 'pobreza', 'hambruna'], 'humanitaria', 'إغاثة المتضررين.'],
  ['"hambruna" significa:', ['مجاعة', 'فقر', 'مساعدات'], 'مجاعة', 'نقص حاد في الغذاء.'],
  ['"alfabetización" significa:', ['محو الأمية', 'رفاهية', 'تمكين'], 'محو الأمية', 'تعليم القراءة والكتابة.']
]),

L(54, 'Vocabulario: ciudad y urbanismo', [
  ['Urbanización', 'تحضر'], ['Infraestructura', 'بنية تحتية'], ['Transporte', 'نقل'], ['Vivienda', 'إسكان'],
  ['Congestión', 'ازدحام'], ['Planificación urbana', 'تخطيط عمراني'], ['Zona verde', 'مساحة خضراء'], ['Periferia', 'ضاحية'],
  ['Metrópoli', 'مدينة كبرى'], ['Ciudad inteligente', 'مدينة ذكية']
], [
  ['التحضر يزداد.', 'La urbanización aumenta.'],
  ['الازدحام مشكلة.', 'La congestión es un problema.'],
  ['المساحات الخضراء مهمة.', 'Las zonas verdes son importantes.'],
  ['المدن الذكية هي المستقبل.', 'Las ciudades inteligentes son el futuro.']
], [
  ['La ___ es un problema.', ['congestión', 'vivienda', 'metrópoli'], 'congestión', 'الازدحام المروري أو السكاني.'],
  ['Las ciudades ___ son el futuro.', ['inteligentes', 'verdes', 'periféricas'], 'inteligentes', 'تعتمد على التقنية في إدارتها.'],
  ['"infraestructura" significa:', ['بنية تحتية', 'إسكان', 'نقل'], 'بنية تحتية', 'الطرق والجسور والشبكات الأساسية.'],
  ['"metrópoli" significa:', ['مدينة كبرى', 'ضاحية', 'مدينة ذكية'], 'مدينة كبرى', 'مدينة رئيسية واسعة.']
]),

L(55, 'Vocabulario: viajes avanzados', [
  ['Itinerario', 'خطة رحلة'], ['Destino', 'وجهة'], ['Alojamiento', 'إقامة'], ['Excursión', 'رحلة قصيرة'],
  ['Mochilero', 'مسافر بالحقيبة'], ['Viaje organizado', 'رحلة منظمة'], ['Guía turístico', 'مرشد سياحي'], ['Recuerdo', 'تذكار'],
  ['Aduana', 'جمارك'], ['Visado', 'تأشيرة']
], [
  ['أحتاج إلى خطة رحلة.', 'Necesito un itinerario.'],
  ['الإقامة جيدة.', 'El alojamiento es bueno.'],
  ['الرحلة القصيرة ممتعة.', 'La excursión es agradable.'],
  ['أحتاج إلى تأشيرة.', 'Necesito un visado.']
], [
  ['Necesito un ___ para entrar en el país.', ['visado', 'recuerdo', 'itinerario'], 'visado', 'تأشيرة دخول.'],
  ['El ___ es bueno.', ['alojamiento', 'recuerdo', 'visado'], 'alojamiento', 'مكان الإقامة كالفندق.'],
  ['"excursión" significa:', ['رحلة قصيرة', 'وجهة', 'إقامة'], 'رحلة قصيرة', 'جولة ليوم أو بضع ساعات.'],
  ['"aduana" significa:', ['جمارك', 'تأشيرة', 'تذكار'], 'جمارك', 'مكتب التفتيش على الحدود والمطارات.']
]),

L(56, 'Vocabulario: gastronomía', [
  ['Cocina', 'مطبخ'], ['Gourmet', 'ذواقة'], ['Especialidad', 'تخصص'], ['Entrante', 'مقبلات'],
  ['Plato principal', 'طبق رئيسي'], ['Postre', 'حلوى'], ['Bebida', 'مشروب'], ['Condimento', 'توابل'],
  ['Ecológico', 'عضوي'], ['Vegano', 'نباتي صرف']
], [
  ['المطبخ الإيطالي لذيذ.', 'La cocina italiana es deliciosa.'],
  ['أنا ذواقة.', 'Soy gourmet.'],
  ['الطبق الرئيسي لذيذ.', 'El plato principal es delicioso.'],
  ['أنا نباتي.', 'Soy vegano.']
], [
  ['La ___ italiana es deliciosa.', ['cocina', 'postre', 'bebida'], 'cocina', 'المطبخ أو فن الطهي.'],
  ['El plato ___ es delicioso.', ['principal', 'gourmet', 'vegano'], 'principal', 'الوجبة الأساسية.'],
  ['"gourmet" significa:', ['ذواقة', 'نباتي', 'عضوي'], 'ذواقة', 'يقدّر الطعام الفاخر.'],
  ['"ecológico" (alimento) significa:', ['عضوي', 'نباتي', 'توابل'], 'عضوي', 'خالي من المبيدات الكيميائية.']
]),

L(57, 'Vocabulario: deporte y competición', [
  ['Campeonato', 'بطولة'], ['Torneo', 'دورة'], ['Clasificarse', 'يتأهل'], ['Eliminar', 'يستبعد'],
  ['Árbitro', 'حكم'], ['Espectador', 'متفرج'], ['Patrocinio', 'رعاية'], ['Respaldo', 'تأييد'],
  ['Rendimiento', 'أداء'], ['Logro', 'إنجاز']
], [
  ['تأهل الفريق.', 'El equipo se clasificó.'],
  ['البطولة تبدأ غداً.', 'El campeonato empieza mañana.'],
  ['الرعاية مهمة.', 'El patrocinio es importante.'],
  ['إنجاز عظيم.', 'Un gran logro.']
], [
  ['El equipo se ___.', ['clasificó', 'eliminó', 'arbitró'], 'clasificó', 'تأهل للدور القادم.'],
  ['El ___ es importante.', ['patrocinio', 'árbitro', 'espectador'], 'patrocinio', 'الدعم المادي للفرق والبطولات.'],
  ['"eliminar" significa:', ['يستبعد', 'يتأهل', 'يفوز'], 'يستبعد', 'إخراج فريق من المنافسة.'],
  ['"respaldo" significa:', ['تأييد', 'رعاية', 'أداء'], 'تأييد', 'دعم معنوي أو جماهيري.']
]),

L(58, 'Vocabulario: artes escénicas', [
  ['Orquesta', 'أوركسترا'], ['Director', 'قائد'], ['Compositor', 'ملحن'], ['Sinfonía', 'سيمفونية'],
  ['Coreografía', 'تصميم رقصات'], ['Audición', 'اختبار أداء'], ['Ensayo', 'بروفة'], ['Escenario', 'مسرح'],
  ['Bastidores', 'خلف الكواليس'], ['Aplauso', 'تصفيق']
], [
  ['الأوركسترا تعزف.', 'La orquesta toca.'],
  ['الملحن مشهور.', 'El compositor es famoso.'],
  ['البروفة غداً.', 'El ensayo es mañana.'],
  ['تصفيق حار.', 'Un fuerte aplauso.']
], [
  ['La ___ toca.', ['orquesta', 'coreografía', 'audición'], 'orquesta', 'فرقة موسيقية كبيرة.'],
  ['El ___ es mañana.', ['ensayo', 'aplauso', 'escenario'], 'ensayo', 'التدريب قبل العرض.'],
  ['"compositor" significa:', ['ملحن', 'قائد', 'مؤلف'], 'ملحن', 'مؤلف الموسيقى.'],
  ['"audición" (prueba) significa:', ['اختبار أداء', 'بروفة', 'تصفيق'], 'اختبار أداء', 'مقابلة لاختيار الممثلين أو العازفين.']
]),

L(59, 'Vocabulario: educación superior', [
  ['Estudiante de grado', 'طالب بكالوريوس'], ['Estudiante de posgrado', 'طالب دراسات عليا'], ['Tesis', 'أطروحة'], ['Tesina', 'رسالة'],
  ['Seminario', 'ندوة'], ['Clase magistral', 'محاضرة'], ['Facultad', 'كلية'], ['Exalumnos', 'خريجون'],
  ['Beca', 'منحة'], ['Plan de estudios', 'منهج']
], [
  ['أنا طالب دراسات عليا.', 'Soy estudiante de posgrado.'],
  ['أكتب أطروحة.', 'Escribo una tesis.'],
  ['المنحة الدراسية مهمة.', 'La beca es importante.'],
  ['الخريجون ناجحون.', 'Los exalumnos tienen éxito.']
], [
  ['Soy estudiante de ___.', ['posgrado', 'facultad', 'beca'], 'posgrado', 'ماجستير أو دكتوراه.'],
  ['Escribo una ___.', ['tesis', 'facultad', 'beca'], 'tesis', 'بحث علمي مطوّل.'],
  ['"tesina" significa:', ['رسالة', 'أطروحة', 'ندوة'], 'رسالة', 'بحث أصغر من أطروحة الدكتوراه.'],
  ['"plan de estudios" significa:', ['منهج', 'محاضرة', 'كلية'], 'منهج', 'المقررات الدراسية.']
]),

L(60, 'Vocabulario: investigación científica', [
  ['Investigación', 'بحث'], ['Experimento', 'تجربة'], ['Hipótesis', 'فرضية'], ['Datos', 'بيانات'],
  ['Metodología', 'منهجية'], ['Análisis', 'تحليل'], ['Revisión por pares', 'مراجعة الأقران'], ['Cita', 'اقتباس'],
  ['Publicación', 'نشر'], ['Resultados', 'نتائج']
], [
  ['أُجري بحثاً.', 'Llevo a cabo una investigación.'],
  ['المنهجية دقيقة.', 'La metodología es rigurosa.'],
  ['التحليل مهم.', 'El análisis es importante.'],
  ['النشر العلمي مهم.', 'La publicación científica es importante.']
], [
  ['Llevo a cabo una ___.', ['investigación', 'análisis', 'cita'], 'investigación', 'دراسة علمية منظمة.'],
  ['La ___ es rigurosa.', ['metodología', 'cita', 'publicación'], 'metodología', 'طريقة إجراء البحث.'],
  ['"hipótesis" significa:', ['فرضية', 'تجربة', 'بيانات'], 'فرضية', 'تفسير مبدئي يحتاج لاختبار.'],
  ['"cita" (bibliográfica) significa:', ['اقتباس', 'نشر', 'تحليل'], 'اقتباس', 'الإشارة إلى مصدر علمي.']
]),

L(61, 'Vocabulario: gestión y liderazgo', [
  ['Liderazgo', 'قيادة'], ['Gestión', 'إدارة'], ['Estrategia', 'استراتيجية'], ['Delegar', 'يفوّض'],
  ['Motivar', 'يحفّز'], ['Visión', 'رؤية'], ['Empoderar', 'يمكّن'], ['Rendición de cuentas', 'مساءلة'],
  ['Transparencia', 'شفافية'], ['Eficiencia', 'كفاءة']
], [
  ['القيادة مهمة.', 'El liderazgo es importante.'],
  ['الاستراتيجية واضحة.', 'La estrategia es clara.'],
  ['الإدارة فعّالة.', 'La gestión es eficiente.'],
  ['الشفافية ضرورية.', 'La transparencia es esencial.']
], [
  ['El ___ es importante.', ['liderazgo', 'delegar', 'visión'], 'liderazgo', 'القدرة على توجيه الفريق.'],
  ['La ___ es clara.', ['estrategia', 'rendición', 'eficiencia'], 'estrategia', 'الخطة بعيدة المدى.'],
  ['"delegar" significa:', ['يفوّض', 'يقود', 'يحفّز'], 'يفوّض', 'إسناد المهام للآخرين.'],
  ['"rendición de cuentas" significa:', ['مساءلة', 'شفافية', 'كفاءة'], 'مساءلة', 'تحمّل مسؤولية النتائج.']
]),

L(62, 'Vocabulario: negociación y persuasión', [
  ['Negociar', 'يتفاوض'], ['Compromiso', 'حل وسط'], ['Concesión', 'تنازل'], ['Influencia', 'نفوذ'],
  ['Persuadir', 'يقنع'], ['Regateo', 'مساومة'], ['Consenso', 'توافق'], ['Punto muerto', 'جمود'],
  ['Condiciones', 'شروط'], ['Acuerdo', 'اتفاق']
], [
  ['نتفاوض على السعر.', 'Negociamos el precio.'],
  ['نحتاج إلى حل وسط.', 'Necesitamos un compromiso.'],
  ['أقنعته.', 'Lo persuadí.'],
  ['توصلنا إلى اتفاق.', 'Llegamos a un acuerdo.']
], [
  ['Necesitamos un ___.', ['compromiso', 'punto muerto', 'regateo'], 'compromiso', 'اتفاق يرضي الطرفين جزئياً.'],
  ['Llegamos a un ___.', ['acuerdo', 'concesión', 'regateo'], 'acuerdo', 'اتفاق نهائي.'],
  ['"influencia" (poder de presión) significa:', ['نفوذ', 'تنازل', 'توافق'], 'نفوذ', 'قدرة على التأثير.'],
  ['"punto muerto" significa:', ['جمود', 'اتفاق', 'تنازل'], 'جمود', 'توقف المفاوضات دون تقدم.']
]),

L(63, 'Vocabulario: gestión de proyectos', [
  ['Hito', 'مرحلة'], ['Entregable', 'مخرج'], ['Alcance', 'نطاق'], ['Parte interesada', 'صاحب مصلحة'],
  ['Cronograma', 'جدول زمني'], ['Riesgo', 'مخاطرة'], ['Recurso', 'مورد'], ['Presupuesto', 'ميزانية'],
  ['Lanzamiento', 'انطلاق'], ['Cierre', 'إنهاء']
], [
  ['المشروع وصل إلى مرحلة مهمة.', 'El proyecto alcanzó un hito.'],
  ['النطاق واضح.', 'El alcance es claro.'],
  ['الميزانية محدودة.', 'El presupuesto es limitado.'],
  ['يجب أن ننهي المشروع.', 'Debemos cerrar el proyecto.']
], [
  ['El proyecto alcanzó un ___.', ['hito', 'alcance', 'presupuesto'], 'hito', 'نقطة إنجاز مهمة.'],
  ['El ___ es limitado.', ['presupuesto', 'riesgo', 'alcance'], 'presupuesto', 'المال المخصص للمشروع.'],
  ['"parte interesada" significa:', ['صاحب مصلحة', 'مدير', 'عميل'], 'صاحب مصلحة', 'stakeholder.'],
  ['"entregable" significa:', ['مخرج', 'جدول', 'مورد'], 'مخرج', 'منتج أو وثيقة يتم تسليمها.']
]),

L(64, 'Vocabulario: emprendimiento social', [
  ['Empresa social', 'مؤسسة اجتماعية'], ['Impacto', 'أثر'], ['Misión', 'مهمة'], ['Viabilidad', 'جدوى'],
  ['Innovación', 'ابتكار'], ['Sin ánimo de lucro', 'غير ربحي'], ['Capital semilla', 'رأس مال تأسيسي'], ['Voluntario', 'متطوع'],
  ['Comunidad', 'مجتمع محلي'], ['Inclusión social', 'إدماج اجتماعي']
], [
  ['المؤسسة الاجتماعية تسعى إلى التغيير.', 'La empresa social busca el cambio.'],
  ['الأثر الاجتماعي مهم.', 'El impacto social es importante.'],
  ['الجدوى المالية أساسية.', 'La viabilidad financiera es fundamental.'],
  ['الإدماج الاجتماعي ضروري.', 'La inclusión social es esencial.']
], [
  ['La empresa social busca generar ___.', ['impacto', 'lucro', 'riesgo'], 'impacto', 'أثراً إيجابياً في المجتمع.'],
  ['La ___ financiera es fundamental.', ['viabilidad', 'misión', 'comunidad'], 'viabilidad', 'القدرة على الاستمرار اقتصادياً.'],
  ['"empresa social" significa:', ['مؤسسة اجتماعية', 'شركة تجارية', 'منظمة حكومية'], 'مؤسسة اجتماعية', 'تجمع بين العمل والأثر الاجتماعي.'],
  ['"inclusión social" significa:', ['إدماج اجتماعي', 'تمويل', 'مهمة'], 'إدماج اجتماعي', 'إشراك الفئات المهمشة.']
]),

L(65, 'Vocabulario: responsabilidad social corporativa', [
  ['RSC', 'مسؤولية اجتماعية للشركات'], ['Informe de sostenibilidad', 'تقرير استدامة'], ['Filantropía', 'عمل خيري'], ['Código ético', 'مدونة أخلاقية'],
  ['Gobernanza', 'حوكمة'], ['Comercio justo', 'تجارة عادلة'], ['Participación comunitaria', 'مشاركة مجتمعية'], ['Neutro en carbono', 'محايد كربونياً'],
  ['Gestión de residuos', 'إدارة النفايات'], ['Abastecimiento ético', 'توريد أخلاقي']
], [
  ['الشركة ملتزمة بالمسؤولية الاجتماعية.', 'La empresa está comprometida con la RSC.'],
  ['الحوكمة الرشيدة مهمة.', 'La buena gobernanza es importante.'],
  ['التجارة العادلة تدعم المزارعين.', 'El comercio justo apoya a los agricultores.'],
  ['الشركة محايدة كربونياً.', 'La empresa es neutra en carbono.']
], [
  ['La empresa está comprometida con la ___.', ['RSC', 'filantropía', 'ética'], 'RSC', 'المسؤولية الاجتماعية للشركات.'],
  ['El ___ justo apoya a los agricultores.', ['comercio', 'abastecimiento', 'informe'], 'comercio', 'التجارة العادلة.'],
  ['"filantropía" significa:', ['عمل خيري', 'شفافية', 'أخلاقيات'], 'عمل خيري', 'دعم المبادرات الإنسانية.'],
  ['"neutro en carbono" significa:', ['محايد كربونياً', 'ملوث', 'مستدام'], 'محايد كربونياً', 'يعوض انبعاثاته الكربونية بالكامل.']
])

);

/* ===== الدروس 66 - 100: مهارات ومراجعة (إسبانية) ===== */
window.LESSONS_B2_ES.push(

L(66, 'Vocabulario: cambio y transformación', [
  ['Transformación', 'تحول'], ['Reforma', 'إصلاح'], ['Innovación', 'ابتكار'], ['Evolución', 'تطور'],
  ['Revolución', 'ثورة'], ['Adaptarse', 'يتكيف'], ['Resiliencia', 'مرونة'], ['Cambio de paradigma', 'تحول جذري'],
  ['Disrupción', 'ابتكار مزعزع'], ['Progreso', 'تقدم']
], [
  ['التحول الرقمي مهم.', 'La transformación digital es importante.'],
  ['نحتاج إلى إصلاح.', 'Necesitamos una reforma.'],
  ['المرونة مفتاح النجاح.', 'La resiliencia es la clave del éxito.'],
  ['الابتكار المزعزع يغير الأسواق.', 'La innovación disruptiva cambia los mercados.']
], [
  ['La ___ digital es importante.', ['transformación', 'reforma', 'resiliencia'], 'transformación', 'تحول شامل.'],
  ['La ___ es la clave del éxito.', ['resiliencia', 'revolución', 'disrupción'], 'resiliencia', 'القدرة على التكيف والتعافي.'],
  ['"cambio de paradigma" significa:', ['تحول جذري', 'إصلاح', 'تقدم'], 'تحول جذري', 'تغيير كامل في طريقة التفكير.'],
  ['"disrupción" significa:', ['ابتكار مزعزع', 'استقرار', 'تطور'], 'ابتكار مزعزع', 'إرباك النماذج التقليدية.']
]),

L(67, 'Vocabulario: crisis y gestión', [
  ['Crisis', 'أزمة'], ['Emergencia', 'طارئ'], ['Plan de contingencia', 'خطة طوارئ'], ['Recuperación rápida', 'تعافٍ سريع'],
  ['Mitigar', 'يخفف'], ['Evaluación de riesgos', 'تقييم المخاطر'], ['Respuesta', 'استجابة'], ['Recuperación', 'تعافٍ'],
  ['Preparación', 'جاهزية'], ['Coordinación', 'تنسيق']
], [
  ['نواجه أزمة.', 'Enfrentamos una crisis.'],
  ['خطة الطوارئ جاهزة.', 'El plan de contingencia está listo.'],
  ['يجب أن نخفف المخاطر.', 'Debemos mitigar los riesgos.'],
  ['الجاهزية مهمة.', 'La preparación es importante.']
], [
  ['Enfrentamos una ___.', ['crisis', 'respuesta', 'recuperación'], 'crisis', 'أزمة.'],
  ['Debemos ___ los riesgos.', ['mitigar', 'coordinar', 'recuperar'], 'mitigar', 'التقليل من حدة الخطر.'],
  ['"plan de contingencia" significa:', ['خطة طوارئ', 'خطة عمل', 'استجابة'], 'خطة طوارئ', 'خطة بديلة للأزمات.'],
  ['"preparación" (ante emergencias) significa:', ['جاهزية', 'استجابة', 'تنسيق'], 'جاهزية', 'الاستعداد المسبق.']
]),

L(68, 'Vocabulario: comunicación eficaz', [
  ['Comunicación', 'اتصال'], ['Expresarse con claridad', 'يعبّر بوضوح'], ['Claridad', 'وضوح'], ['Conciso', 'موجز'],
  ['Persuasivo', 'مقنع'], ['Empatía', 'تعاطف'], ['Retroalimentación', 'تغذية راجعة'], ['Escucha activa', 'إنصات فعّال'],
  ['No verbal', 'غير لفظي'], ['Asertivo', 'حازم']
], [
  ['التواصل الفعّال مهم.', 'La comunicación eficaz es importante.'],
  ['كن واضحاً وموجزاً.', 'Sé claro y conciso.'],
  ['الإنصات الفعّال هو المفتاح.', 'La escucha activa es la clave.'],
  ['كن حازماً لا عدوانياً.', 'Sé asertivo, no agresivo.']
], [
  ['La ___ eficaz es importante.', ['comunicación', 'empatía', 'claridad'], 'comunicación', 'تواصل.'],
  ['Sé claro y ___.', ['conciso', 'empatía', 'asertivo'], 'conciso', 'موجز ودقيق.'],
  ['"empatía" significa:', ['تعاطف', 'وضوح', 'حزم'], 'تعاطف', 'فهم مشاعر الآخر.'],
  ['"asertivo" significa:', ['حازم', 'عدواني', 'سلبي'], 'حازم', 'يعبر عن رأيه باحترام وثقة.']
]),

L(69, 'Vocabulario: oratoria y presentaciones', [
  ['Oratoria', 'خطابة'], ['Público', 'جمهور'], ['Presentación', 'عرض'], ['Diapositiva', 'شريحة'],
  ['Lenguaje corporal', 'لغة الجسد'], ['Confianza', 'ثقة'], ['Captar', 'يجذب'], ['Persuadir', 'يقنع'],
  ['Estructura', 'هيكل'], ['Ensayar', 'يتدرب']
], [
  ['الخطابة مهارة.', 'La oratoria es una habilidad.'],
  ['الجمهور كبير.', 'El público es numeroso.'],
  ['لغة الجسد مهمة.', 'El lenguaje corporal es importante.'],
  ['تدرّب على العرض.', 'Ensaya la presentación.']
], [
  ['La ___ es una habilidad.', ['oratoria', 'diapositiva', 'estructura'], 'oratoria', 'فن التحدث أمام الجمهور.'],
  ['El ___ corporal es importante.', ['lenguaje', 'público', 'ensayo'], 'lenguaje', 'لغة الجسد.'],
  ['"público" (audiencia) significa:', ['جمهور', 'خطابة', 'عرض'], 'جمهور', 'المستمعون والمشاهدون.'],
  ['"captar" (la atención) significa:', ['يجذب', 'يقنع', 'يتدرب'], 'يجذب', 'شد الانتباه.']
]),

L(70, 'Vocabulario: escritura académica', [
  ['Ensayo', 'مقال'], ['Enunciado de tesis', 'جملة أطروحة'], ['Argumento', 'حجة'], ['Evidencia', 'دليل'],
  ['Contraargumento', 'حجة مضادة'], ['Conclusión', 'خاتمة'], ['Introducción', 'مقدمة'], ['Cita', 'اقتباس'],
  ['Plagio', 'انتحال'], ['Paráfrasis', 'إعادة صياغة']
], [
  ['أكتب مقالاً.', 'Escribo un ensayo.'],
  ['الحجة قوية.', 'El argumento es sólido.'],
  ['الدليل مهم.', 'La evidencia es importante.'],
  ['الاقتباس ضروري.', 'La cita es esencial.']
], [
  ['Escribo un ___.', ['ensayo', 'argumento', 'plagio'], 'ensayo', 'مقال أكاديمي.'],
  ['El ___ es sólido.', ['argumento', 'ensayo', 'plagio'], 'argumento', 'الحجة المنطقية.'],
  ['"plagio" significa:', ['انتحال', 'اقتباس', 'إعادة صياغة'], 'انتحال', 'نقل عمل الآخرين دون نسبته إليهم.'],
  ['"paráfrasis" significa:', ['إعادة صياغة', 'اقتباس', 'نقد'], 'إعادة صياغة', 'التعبير عن المعنى بأسلوبك.']
]),

L(71, 'Expresar opiniones', [
  ['Desde mi punto de vista', 'من وجهة نظري'], ['En lo que a mí respecta', 'بقدر ما يخصني'], ['Sostengo que', 'أؤكد أن'],
  ['Me parece que', 'يبدو لي أن'], ['Tiendo a pensar que', 'أميل إلى الاعتقاد أن'], ['Estoy convencido de que', 'أنا مقتنع بأن'],
  ['No cabe duda de que', 'لا شك أن'], ['Soy de la opinión de que', 'أنا أرى أن'], ['En mi opinión', 'في رأيي'], ['A mi juicio', 'في تقديري']
], [
  ['من وجهة نظري، القرار صحيح.', 'Desde mi punto de vista, la decisión es correcta.'],
  ['بقدر ما يخصني، لا توجد مشكلة.', 'En lo que a mí respecta, no hay problema.'],
  ['أنا مقتنع بأنك على حق.', 'Estoy convencido de que tienes razón.'],
  ['لا شك أن هذا أفضل.', 'No cabe duda de que esto es mejor.']
], [
  ['___ mi punto de vista, esto es correcto.', ['Desde', 'En', 'Por'], 'Desde', 'التعبير الصحيح: desde mi punto de vista.'],
  ['Estoy ___ de que tienes razón.', ['convencido', 'convencer', 'convencía'], 'convencido', 'اسم المفعول كصفة.'],
  ['"en lo que a mí respecta" significa:', ['بقدر ما يخصني', 'في رأيي', 'لا شك'], 'بقدر ما يخصني', 'بالنسبة لي.'],
  ['"no cabe duda de que" significa:', ['لا شك أن', 'ربما', 'لا أعتقد'], 'لا شك أن', 'تعبير عن اليقين.']
]),

L(72, 'Acuerdo y desacuerdo', [
  ['Estoy totalmente de acuerdo', 'أوافق تماماً'], ['Entiendo tu punto, pero...', 'أفهم وجهة نظرك لكن...'], ['Tomo nota de tu punto', 'أفهم وجهة نظرك'],
  ['Es un buen argumento', 'هذه حجة وجيهة'], ['Permíteme discrepar', 'اسمح لي أن أختلف'], ['Al contrario', 'على العكس'],
  ['No es del todo cierto', 'هذا ليس صحيحاً تماماً'], ['Me temo que no estoy de acuerdo', 'أخشى أنني لا أوافق'],
  ['Tienes razón en eso', 'معك حق في ذلك'], ['Es justo lo que pienso', 'هذا بالضبط ما أفكر فيه']
], [
  ['أوافق تماماً.', 'Estoy totalmente de acuerdo.'],
  ['أفهم وجهة نظرك لكنني لا أوافق.', 'Entiendo tu punto, pero no estoy de acuerdo.'],
  ['أخشى أنني لا أوافق.', 'Me temo que no estoy de acuerdo.'],
  ['هذه حجة وجيهة.', 'Es un buen argumento.']
], [
  ['Estoy totalmente de ___.', ['acuerdo', 'razón', 'opinión'], 'acuerdo', 'التعبير الثابت: estar de acuerdo.'],
  ['___ lo contrario.', ['Al', 'En', 'Por'], 'Al', 'al contrario = على العكس.'],
  ['"tomo nota de tu punto" significa:', ['أفهم وجهة نظرك', 'لا أوافق', 'أوافق'], 'أفهم وجهة نظرك', 'إقرار بفهم رأي المحاور.'],
  ['"permíteme discrepar" significa:', ['اسمح لي أن أختلف', 'أوافق', 'لا أعرف'], 'اسمح لي أن أختلف', 'طريقة مهذبة للاختلاف.']
]),

L(73, 'Organizar el discurso', [
  ['En primer lugar', 'أولاً'], ['En segundo lugar', 'ثانياً'], ['Por último', 'أخيراً'], ['Para empezar', 'للبدء'],
  ['Además', 'بالإضافة'], ['Asimismo', 'كذلك'], ['Por si fuera poco', 'وفوق ذلك'], ['En resumen', 'خلاصة القول'],
  ['En conclusión', 'في الختام'], ['Para terminar', 'ولكي أنهي']
], [
  ['أولاً، دعني أشرح.', 'En primer lugar, déjame explicar.'],
  ['بالإضافة إلى ذلك، هذا مهم.', 'Además, esto es importante.'],
  ['في الختام، النتيجة واضحة.', 'En conclusión, el resultado es claro.'],
  ['خلاصة القول، نجحنا.', 'En resumen, tuvimos éxito.']
], [
  ['___ primer lugar, déjame explicar.', ['En', 'Por', 'A'], 'En', 'en primer lugar.'],
  ['En ___, el resultado es claro.', ['conclusión', 'primero', 'empezar'], 'conclusión', 'في الختام.'],
  ['"además" significa:', ['بالإضافة', 'أخيراً', 'أولاً'], 'بالإضافة', 'لإضافة نقطة أخرى.'],
  ['"en resumen" significa:', ['خلاصة القول', 'للبدء', 'أخيراً'], 'خلاصة القول', 'لتلخيص الأفكار.']
]),

L(74, 'Aclarar y reformular', [
  ['Es decir', 'أي'], ['O sea', 'يعني'], ['Dicho de otro modo', 'بعبارة أخرى'], ['Lo que quiero decir es que', 'ما أعنيه هو أن'],
  ['Para aclarar', 'للتوضيح'], ['Déjame explicar', 'دعني أشرح'], ['Básicamente', 'أساساً'], ['En esencia', 'جوهرياً'],
  ['En términos sencillos', 'ببساطة'], ['Para ser más específico', 'لأكون أكثر تحديداً']
], [
  ['بعبارة أخرى، هو مخطئ.', 'Dicho de otro modo, está equivocado.'],
  ['ما أعنيه هو أنني لا أوافق.', 'Lo que quiero decir es que no estoy de acuerdo.'],
  ['للتوضيح، هذا مثال.', 'Para aclarar, aquí tienes un ejemplo.'],
  ['ببساطة، نحتاج إلى المال.', 'En términos sencillos, necesitamos dinero.']
], [
  ['Lo que quiero ___ es que no estoy de acuerdo.', ['decir', 'hablar', 'pensar'], 'decir', 'lo que quiero decir = ما أعنيه.'],
  ['___ decir, está equivocado.', ['Es', 'Eso', 'Esto'], 'Es', 'es decir = أي.'],
  ['"para aclarar" significa:', ['للتوضيح', 'بعبارة أخرى', 'أساساً'], 'للتوضيح', 'لإزالة اللبس.'],
  ['"en esencia" significa:', ['جوهرياً', 'ببساطة', 'للتوضيح'], 'جوهرياً', 'في الجوهر والأساس.']
]),

L(75, 'Advertir y aconsejar', [
  ['Ten cuidado', 'كن حذراً'], ['Cuidado', 'انتبه'], ['Atención', 'تنبّه'], ['Ojo', 'احذر'],
  ['Asegúrate de', 'تأكد من'], ['Garantizar', 'يضمن'], ['Evitar', 'يتجنب'], ['Te aconsejo que', 'أنصحك بأن'],
  ['Más te vale', 'من الأفضل لك'], ['No olvides', 'لا تنسَ']
], [
  ['كن حذراً على الطريق.', 'Ten cuidado en la carretera.'],
  ['احذر الكلب.', 'Cuidado con el perro.'],
  ['تأكد من إغلاق الباب.', 'Asegúrate de cerrar la puerta.'],
  ['أنصحك بأن ترتاح.', 'Te aconsejo que descanses.']
], [
  ['___ con el perro.', ['Cuidado', 'Asegúrate', 'Evita'], 'Cuidado', 'cuidado con للتحذير.'],
  ['Asegúrate ___ cerrar la puerta.', ['de', 'a', 'en'], 'de', 'asegurarse de.'],
  ['"ojo" (aviso) significa:', ['احذر', 'تأكد', 'تجنب'], 'احذر', 'تعبير تحذيري شائع.'],
  ['"garantizar" significa:', ['يضمن', 'يحذر', 'يتجنب'], 'يضمن', 'التأكيد على حدوث شيء.']
]),

L(76, 'Gestión de quejas', [
  ['Quejarse', 'يشتكي'], ['Queja', 'شكوى'], ['Disculparse', 'يعتذر'], ['Compensar', 'يعوّض'],
  ['Resolver', 'يحل'], ['Investigar', 'يحقق'], ['Tomar medidas', 'يتخذ إجراءات'], ['Tratar con', 'يتعامل مع'],
  ['Abordar el problema', 'يعالج المشكلة'], ['Dar seguimiento', 'يتابع']
], [
  ['أريد تقديم شكوى.', 'Quiero presentar una queja.'],
  ['أعتذر عن الإزعاج.', 'Me disculpo por las molestias.'],
  ['سنحقق في الأمر.', 'Vamos a investigar el asunto.'],
  ['سنحل المشكلة.', 'Resolveremos el problema.']
], [
  ['Quiero presentar una ___.', ['queja', 'disculpa', 'medida'], 'queja', 'شكوى رسمية.'],
  ['Vamos a ___ el asunto.', ['investigar', 'quejarse', 'compensar'], 'investigar', 'التحقيق في المشكلة.'],
  ['"compensar" significa:', ['يعوّض', 'يعتذر', 'يحل'], 'يعوّض', 'تقديم تعويض عن ضرر.'],
  ['"dar seguimiento" significa:', ['يتابع', 'يعالج', 'يشتكي'], 'يتابع', 'متابعة الحالة حتى الحل.']
]),

L(77, 'Negociar en el trabajo', [
  ['Negociar', 'يتفاوض'], ['Propuesta', 'اقتراح'], ['Contraoferta', 'عرض مضاد'], ['Beneficio mutuo', 'مربح للطرفين'],
  ['Contrapartida', 'مقايضة'], ['Llegar a un punto medio', 'يلتقي في المنتصف'], ['Flexible', 'مرن'], ['Firme', 'حازم'],
  ['Compromiso', 'حل وسط'], ['Concesión', 'تنازل']
], [
  ['أريد التفاوض على الراتب.', 'Quiero negociar el sueldo.'],
  ['الاقتراح عادل.', 'La propuesta es justa.'],
  ['نريد حلاً يربح فيه الجميع.', 'Queremos una solución en la que todos ganemos.'],
  ['أنا مرن بشأن الموعد.', 'Soy flexible con la fecha.']
], [
  ['Quiero ___ el sueldo.', ['negociar', 'proponer', 'conceder'], 'negociar', 'مناقشة الشروط.'],
  ['Soy ___ con la fecha.', ['flexible', 'firme', 'contraoferta'], 'flexible', 'قابل للتعديل.'],
  ['"contrapartida" significa:', ['مقايضة', 'تنازل', 'اقتراح'], 'مقايضة', 'مقابل شيء آخر.'],
  ['"llegar a un punto medio" significa:', ['يلتقي في المنتصف', 'يرفض', 'يوافق كلياً'], 'يلتقي في المنتصف', 'التقارب نحو حل وسط.']
]),

L(78, 'Entrevistas de trabajo', [
  ['Háblame de ti', 'حدثني عن نفسك'], ['Puntos fuertes', 'نقاط قوة'], ['Puntos débiles', 'نقاط ضعف'], ['Metas profesionales', 'أهداف مهنية'],
  ['¿Por qué deberíamos contratarte?', 'لماذا نوظفك؟'], ['Trabajo en equipo', 'عمل جماعي'], ['Liderazgo', 'قيادة'], ['Resolución de problemas', 'حل مشكلات'],
  ['Adaptabilidad', 'تكيف'], ['Iniciativa', 'مبادرة']
], [
  ['حدثني عن نفسك.', 'Háblame de ti.'],
  ['ما هي نقاط قوتك؟', '¿Cuáles son tus puntos fuertes?'],
  ['لماذا يجب أن نوظفك؟', '¿Por qué deberíamos contratarte?'],
  ['لدي مبادرة.', 'Tengo iniciativa.']
], [
  ['Háblame ___ ti.', ['de', 'con', 'por'], 'de', 'hablar de.'],
  ['¿Cuáles son tus puntos ___?', ['fuertes', 'altos', 'duros'], 'fuertes', 'نقاط القوة.'],
  ['"iniciativa" significa:', ['مبادرة', 'تكيف', 'قيادة'], 'مبادرة', 'البدء بالعمل دون انتظار الأوامر.'],
  ['"adaptabilidad" significa:', ['تكيف', 'مبادرة', 'حل مشكلات'], 'تكيف', 'التأقلم مع المتغيرات.']
]),

L(79, 'Correo electrónico formal', [
  ['Estimado señor / Estimada señora', 'عزيزي السيد / السيدة'], ['Le escribo para', 'أكتب إليكم لـ'], ['En relación con', 'بخصوص'], ['Le agradecería', 'سأكون ممتناً'],
  ['Quedo a la espera de', 'أنتظر'], ['Atentamente', 'مع خالص التحية'], ['Adjunto', 'مرفق'], ['Se adjunta', 'يُرفق'],
  ['Saludos cordiales', 'أطيب التحيات'], ['Cordialmente', 'بكل ود']
], [
  ['أكتب إليكم لطلب معلومات.', 'Le escribo para solicitar información.'],
  ['بخصوص اجتماعنا.', 'En relación con nuestra reunión.'],
  ['أنتظر ردكم.', 'Quedo a la espera de su respuesta.'],
  ['يُرفق الملف.', 'Se adjunta el archivo.']
], [
  ['Le escribo ___ solicitar información.', ['para', 'por', 'de'], 'para', 'le escribo para لبيان الغرض.'],
  ['Quedo a la ___ de su respuesta.', ['espera', 'esperar', 'esperando'], 'espera', 'عبارة ختامية رسمية.'],
  ['"en relación con" significa:', ['بخصوص', 'بعد', 'قبل'], 'بخصوص', 'للإشارة إلى موضوع الرسالة.'],
  ['"adjunto" (en un correo) significa:', ['مرفق', 'مفقود', 'مكتوب'], 'مرفق', 'ملف مرسل مع البريد.']
]),

L(80, 'Escritura creativa', [
  ['Narrativo', 'سردي'], ['Descriptivo', 'وصفي'], ['Persuasivo', 'إقناعي'], ['Expositivo', 'توضيحي'],
  ['Imágenes', 'صور بلاغية'], ['Metáfora', 'استعارة'], ['Símil', 'تشبيه'], ['Personificación', 'تجسيد'],
  ['Tema', 'موضوع'], ['Tono', 'نبرة']
], [
  ['السرد مهم.', 'La narrativa es importante.'],
  ['الاستعارة قوية.', 'La metáfora es poderosa.'],
  ['موضوع القصة هو الصداقة.', 'El tema de la historia es la amistad.'],
  ['نبرة الحكاية حزينة.', 'El tono del relato es triste.']
], [
  ['El ___ del relato es triste.', ['tono', 'símil', 'tema'], 'tono', 'النبرة العاطفية للنص.'],
  ['El ___ compara usando "como".', ['símil', 'tema', 'tono'], 'símil', 'التشبيه بأداة مثل como.'],
  ['"personificación" significa:', ['تجسيد', 'تشبيه', 'صور'], 'تجسيد', 'إضفاء صفات بشرية على غير البشر.'],
  ['"imágenes" (literarias) significa:', ['صور بلاغية', 'نبرة', 'موضوع'], 'صور بلاغية', 'وصف يثير الخيال والحواس.']
]),

L(81, 'Resumen y síntesis', [
  ['Resumir', 'يلخص'], ['Resumen', 'ملخص'], ['Conciso', 'موجز'], ['Puntos principales', 'نقاط رئيسية'],
  ['Ideas clave', 'أفكار رئيسية'], ['En resumen', 'خلاصة القول'], ['En pocas palabras', 'باختصار'], ['En esencia', 'جوهرياً'],
  ['Abreviado', 'مختصر'], ['Condensar', 'يكثف']
], [
  ['لخّص النص في فقرة.', 'Resume el texto en un párrafo.'],
  ['الملخص موجز.', 'El resumen es conciso.'],
  ['ما هي النقاط الرئيسية؟', '¿Cuáles son los puntos principales?'],
  ['باختصار، نجحنا.', 'En pocas palabras, tuvimos éxito.']
], [
  ['___ el texto en un párrafo.', ['Resume', 'Resumen', 'Resumo'], 'Resume', 'فعل أمر: لخّص.'],
  ['En ___ palabras, tuvimos éxito.', ['pocas', 'muchas', 'otras'], 'pocas', 'باختصار.'],
  ['"conciso" significa:', ['موجز', 'طويل', 'معقد'], 'موجز', 'مختصر ووافٍ.'],
  ['"condensar" significa:', ['يكثف', 'يطيل', 'ينسخ'], 'يكثف', 'جمع الأفكار في مساحة أقل.']
]),

L(82, 'Pensamiento crítico', [
  ['Pensamiento crítico', 'تفكير ناقد'], ['Analizar', 'يحلل'], ['Evaluar', 'يقيّم'], ['Valorar', 'يقدّر'],
  ['Evidencia', 'دليل'], ['Supuesto', 'افتراض'], ['Sesgo', 'تحيز'], ['Lógica', 'منطق'],
  ['Conclusión', 'نتيجة'], ['Argumento', 'حجة']
], [
  ['التفكير الناقد مهم.', 'El pensamiento crítico es importante.'],
  ['نحتاج إلى تحليل المشكلة.', 'Necesitamos analizar el problema.'],
  ['تقييم الأدلة ضروري.', 'Evaluar la evidencia es esencial.'],
  ['الافتراضات خطيرة.', 'Los supuestos son peligrosos.']
], [
  ['El pensamiento ___ es importante.', ['crítico', 'lógico', 'sesgado'], 'crítico', 'التفكير الناقد.'],
  ['Necesitamos ___ el problema.', ['analizar', 'supuesto', 'concluir'], 'analizar', 'دراسة عناصر المشكلة.'],
  ['"supuesto" significa:', ['افتراض', 'دليل', 'تحيز'], 'افتراض', 'فكرة تُؤخذ دون برهان.'],
  ['"sesgo" significa:', ['تحيز', 'منطق', 'حجة'], 'تحيز', 'ميل غير موضوعي.']
]),

L(83, 'Resolución de problemas', [
  ['Resolución de problemas', 'حل مشكلات'], ['Enfoque', 'نهج'], ['Estrategia', 'استراتيجية'], ['Solución', 'حل'],
  ['Lluvia de ideas', 'عصف ذهني'], ['Analizar', 'يحلل'], ['Evaluar', 'يقيّم'], ['Implementar', 'ينفذ'],
  ['Retroalimentación', 'تغذية راجعة'], ['Resultado', 'نتيجة']
], [
  ['نحتاج إلى نهج جديد.', 'Necesitamos un nuevo enfoque.'],
  ['لنقم بعصف ذهني.', 'Hagamos una lluvia de ideas.'],
  ['نفّذنا الحل.', 'Implementamos la solución.'],
  ['النتيجة إيجابية.', 'El resultado es positivo.']
], [
  ['Necesitamos un nuevo ___.', ['enfoque', 'resultado', 'solución'], 'enfoque', 'طريقة تعامل جديدة.'],
  ['Hagamos una ___ de ideas.', ['lluvia', 'tormenta', 'nube'], 'lluvia', 'عصف ذهني (brainstorming).'],
  ['"implementar" significa:', ['ينفذ', 'يحلل', 'يقيّم'], 'ينفذ', 'تطبيق الحل عملياً.'],
  ['"resultado" significa:', ['نتيجة', 'حل', 'استراتيجية'], 'نتيجة', 'ما يتم التوصل إليه.']
]),

L(84, 'Trabajo en equipo', [
  ['Trabajo en equipo', 'عمل جماعي'], ['Colaborar', 'يتعاون'], ['Coordinar', 'ينسق'], ['Contribuir', 'يساهم'],
  ['Delegar', 'يفوّض'], ['Apoyo', 'دعم'], ['Sinergia', 'تآزر'], ['Rol', 'دور'],
  ['Responsabilidad', 'مسؤولية'], ['Consenso', 'توافق']
], [
  ['العمل الجماعي مهم.', 'El trabajo en equipo es importante.'],
  ['نتعاون في المشروع.', 'Colaboramos en el proyecto.'],
  ['دوري في الفريق.', 'Mi rol en el equipo.'],
  ['نحتاج إلى توافق.', 'Necesitamos consenso.']
], [
  ['El ___ en equipo es importante.', ['trabajo', 'rol', 'apoyo'], 'trabajo', 'العمل الجماعي.'],
  ['Nosotros ___ en el proyecto.', ['colaboramos', 'delegamos', 'consenso'], 'colaboramos', 'نتعاون.'],
  ['"sinergia" significa:', ['تآزر', 'تعاون', 'تنسيق'], 'تآزر', 'أثر جماعي أكبر من مجموع الجهود الفردية.'],
  ['"consenso" significa:', ['توافق', 'تعاون', 'تنسيق'], 'توافق', 'اتفاق عام بين أعضاء الفريق.']
]),

L(85, 'Gestión del tiempo', [
  ['Gestión del tiempo', 'إدارة الوقت'], ['Prioridad', 'أولوية'], ['Fecha límite', 'موعد نهائي'], ['Procrastinar', 'يؤجل'],
  ['Multitarea', 'تعدد المهام'], ['Horario', 'جدول'], ['Eficiente', 'فعّال'], ['Productivo', 'منتج'],
  ['Distracción', 'تشتت'], ['Concentración', 'تركيز']
], [
  ['إدارة الوقت مهمة.', 'La gestión del tiempo es importante.'],
  ['حدد أولوياتك.', 'Establece tus prioridades.'],
  ['لا تؤجل.', 'No procrastines.'],
  ['التركيز ضروري.', 'La concentración es esencial.']
], [
  ['La gestión del ___ es importante.', ['tiempo', 'horario', 'plazo'], 'tiempo', 'إدارة الوقت.'],
  ['No ___ (dejar para después).', ['procrastines', 'multitarea', 'concentres'], 'procrastines', 'التسويف أو التأجيل.'],
  ['"multitarea" significa:', ['تعدد المهام', 'تركيز', 'تأجيل'], 'تعدد المهام', 'إنجاز عدة مهام في آنٍ واحد.'],
  ['"distracción" significa:', ['تشتت', 'تركيز', 'جدول'], 'تشتت', 'ما يشتت الانتباه.']
]),

L(86, 'Toma de decisiones', [
  ['Toma de decisiones', 'اتخاذ القرارات'], ['Sopesar opciones', 'يوازن الخيارات'], ['Pros y contras', 'إيجابيات وسلبيات'], ['Consecuencia', 'نتيجة'],
  ['Racional', 'عقلاني'], ['Intuición', 'حدس'], ['Riesgo', 'مخاطرة'], ['Considerar', 'يفكر في'],
  ['Evaluar', 'يقيّم'], ['Resultado', 'حصيلة']
], [
  ['اتخاذ القرارات صعب.', 'Tomar decisiones es difícil.'],
  ['نوازن بين الخيارات.', 'Sopesamos las opciones.'],
  ['ننظر في الإيجابيات والسلبيات.', 'Consideramos los pros y los contras.'],
  ['الحدس مهم أحياناً.', 'La intuición es importante a veces.']
], [
  ['Sopesamos las ___.', ['opciones', 'consecuencias', 'riesgos'], 'opciones', 'الموازنة بين البدائل.'],
  ['Consideramos los pros y los ___.', ['contras', 'riesgos', 'opciones'], 'contras', 'السلبيات مقابل الإيجابيات.'],
  ['"intuición" significa:', ['حدس', 'عقل', 'تفكير'], 'حدس', 'إدراك سريع دون تحليل مطوّل.'],
  ['"consecuencia" significa:', ['نتيجة', 'خيار', 'مخاطرة'], 'نتيجة', 'ما يترتب على القرار.']
]),

L(87, 'Innovación y creatividad', [
  ['Innovación', 'ابتكار'], ['Creatividad', 'إبداع'], ['Generación de ideas', 'توليد أفكار'], ['Avance', 'اختراق'],
  ['Lluvia de ideas', 'عصف ذهني'], ['Prototipo', 'نموذج أولي'], ['Iterar', 'يكرر التحسين'], ['Experimento', 'تجربة'],
  ['Original', 'أصلي'], ['Novedoso', 'جديد']
], [
  ['الابتكار مهم.', 'La innovación es importante.'],
  ['نحتاج إلى الإبداع.', 'Necesitamos creatividad.'],
  ['نطوّر نموذجاً أولياً.', 'Desarrollamos un prototipo.'],
  ['الفكرة أصلية.', 'La idea es original.']
], [
  ['La ___ es importante.', ['innovación', 'prototipo', 'idea'], 'innovación', 'الابتكار.'],
  ['Desarrollamos un ___.', ['prototipo', 'avance', 'experimento'], 'prototipo', 'نموذج تجريبي أولي.'],
  ['"avance" (descubrimiento importante) significa:', ['اختراق', 'ابتكار', 'إبداع'], 'اختراق', 'تقدم كبير في مجال ما.'],
  ['"novedoso" significa:', ['جديد', 'أصلي', 'قديم'], 'جديد', 'حديث وغير مألوف.']
]),

L(88, 'Planificación estratégica', [
  ['Estrategia', 'استراتيجية'], ['Objetivo', 'هدف'], ['Visión', 'رؤية'], ['Misión', 'مهمة'],
  ['Metas', 'أهداف'], ['Plan de acción', 'خطة عمل'], ['Hito', 'مرحلة'], ['Indicador clave (KPI)', 'مؤشر أداء'],
  ['Previsión', 'توقع'], ['Asignación de recursos', 'تخصيص الموارد']
], [
  ['لدينا استراتيجية.', 'Tenemos una estrategia.'],
  ['الرؤية واضحة.', 'La visión es clara.'],
  ['نحتاج إلى خطة عمل.', 'Necesitamos un plan de acción.'],
  ['التوقعات جيدة.', 'Las previsiones son buenas.']
], [
  ['Tenemos una ___.', ['estrategia', 'visión', 'previsión'], 'estrategia', 'خطة طويلة المدى.'],
  ['Necesitamos un plan de ___.', ['acción', 'visión', 'meta'], 'acción', 'خطة تنفيذية.'],
  ['"KPI" significa:', ['مؤشر أداء', 'هدف', 'مرحلة'], 'مؤشر أداء', 'مقياس رئيسي للأداء.'],
  ['"previsión" significa:', ['توقع', 'مهمة', 'رؤية'], 'توقع', 'تقدير المستقبل بناءً على معطيات.']
]),

L(89, 'Evaluación del desempeño', [
  ['Evaluación', 'تقييم'], ['Desempeño', 'أداء'], ['Retroalimentación', 'تغذية راجعة'], ['Constructivo', 'بنّاء'],
  ['Meta', 'هدف'], ['Logro', 'إنجاز'], ['Puntos fuertes', 'نقاط قوة'], ['Áreas de mejora', 'مجالات تحسين'],
  ['Revisión', 'مراجعة'], ['Valoración', 'تقدير']
], [
  ['لدي تقييم أداء.', 'Tengo una evaluación de desempeño.'],
  ['التغذية الراجعة مهمة.', 'La retroalimentación es importante.'],
  ['أحتاج إلى ملاحظات بنّاءة.', 'Necesito retroalimentación constructiva.'],
  ['ما هي مجالات التحسين؟', '¿Cuáles son las áreas de mejora?']
], [
  ['Tengo una ___ de desempeño.', ['evaluación', 'meta', 'logro'], 'evaluación', 'تقييم الأداء الدوري.'],
  ['Necesito retroalimentación ___.', ['constructiva', 'constructivo', 'construir'], 'constructiva', 'تطابق الصفة مع الاسم المؤنث.'],
  ['"logro" significa:', ['إنجاز', 'هدف', 'تقييم'], 'إنجاز', 'نتيجة ناجحة محققة.'],
  ['"áreas de mejora" significa:', ['مجالات تحسين', 'نقاط قوة', 'أهداف'], 'مجالات تحسين', 'الجوانب التي تحتاج تطويراً.']
]),

L(90, 'Desarrollo profesional', [
  ['Desarrollo profesional', 'تطوير مهني'], ['Formación', 'تدريب'], ['Certificación', 'شهادة'], ['Habilidad', 'مهارة'],
  ['Mentor', 'موجّه'], ['Red de contactos', 'شبكة علاقات'], ['Aprendizaje continuo', 'تعلم مستمر'], ['Trayectoria profesional', 'مسار مهني'],
  ['Ascenso', 'ترقية'], ['Pericia', 'خبرة']
], [
  ['التطوير المهني مهم.', 'El desarrollo profesional es importante.'],
  ['أحتاج إلى تدريب.', 'Necesito formación.'],
  ['التعلم المستمر ضروري.', 'El aprendizaje continuo es esencial.'],
  ['أريد ترقية.', 'Quiero un ascenso.']
], [
  ['El desarrollo ___ es importante.', ['profesional', 'formación', 'habilidad'], 'profesional', 'تطوير المهارات الوظيفية.'],
  ['Quiero un ___ (subir de puesto).', ['ascenso', 'mentor', 'certificado'], 'ascenso', 'ترقية وظيفية.'],
  ['"red de contactos" significa:', ['شبكة علاقات', 'تدريب', 'توجيه'], 'شبكة علاقات', 'networking.'],
  ['"pericia" significa:', ['خبرة', 'مهارة', 'شهادة'], 'خبرة', 'إتقان ناتج عن ممارسة طويلة.']
]),

L(91, 'Situaciones sociales', [
  ['Etiqueta', 'آداب السلوك'], ['Cortesía', 'لباقة'], ['Choque cultural', 'صدمة ثقافية'], ['Conversación trivial', 'حديث جانبي'],
  ['Presentar', 'يعرّف'], ['Cumplido', 'مجاملة'], ['Diplomático', 'دبلوماسي'], ['Reservado', 'متحفظ'],
  ['Extrovertido', 'اجتماعي'], ['Incómodo', 'محرج']
], [
  ['آداب السلوك مهمة.', 'La etiqueta es importante.'],
  ['اللباقة مطلوبة.', 'Se requiere cortesía.'],
  ['الحديث الجانبي مفيد.', 'La conversación trivial es útil.'],
  ['الموقف كان محرجاً.', 'La situación fue incómoda.']
], [
  ['La situación fue ___.', ['incómoda', 'reservada', 'diplomática'], 'incómoda', 'موقف يسبب الإحراج.'],
  ['La ___ son las normas de conducta social.', ['etiqueta', 'cumplido', 'conversación'], 'etiqueta', 'آداب السلوك (الإتيكيت).'],
  ['"choque cultural" significa:', ['صدمة ثقافية', 'آداب', 'لباقة'], 'صدمة ثقافية', 'الارتباك عند مواجهة ثقافة مختلفة.'],
  ['"conversación trivial" significa:', ['حديث جانبي', 'محادثة رسمية', 'خطاب'], 'حديث جانبي', 'small talk.']
]),

L(92, 'Afrontar dificultades', [
  ['Desafíos', 'تحديات'], ['Obstáculo', 'عائق'], ['Superar', 'يتغلب على'], ['Perseverancia', 'مثابرة'],
  ['Resiliencia', 'مرونة'], ['Contratiempo', 'انتكاسة'], ['Estrategia de afrontamiento', 'استراتيجية تعامل'], ['Perspectiva', 'منظور'],
  ['Red de apoyo', 'شبكة دعم'], ['Mentalidad', 'عقلية']
], [
  ['نتغلب على العقبات.', 'Superamos obstáculos.'],
  ['المثابرة مهمة.', 'La perseverancia es importante.'],
  ['المرونة تساعد.', 'La resiliencia ayuda.'],
  ['العقلية الإيجابية مهمة.', 'Una mentalidad positiva es importante.']
], [
  ['Nosotros ___ obstáculos.', ['superamos', 'desafiamos', 'contratiempos'], 'superamos', 'نتجاوز الصعوبات.'],
  ['La ___ ayuda.', ['resiliencia', 'perspectiva', 'contratiempo'], 'resiliencia', 'القدرة على الصمود.'],
  ['"perseverancia" significa:', ['مثابرة', 'مرونة', 'انتكاسة'], 'مثابرة', 'الاستمرار رغم الصعاب.'],
  ['"mentalidad" significa:', ['عقلية', 'منظور', 'مرونة'], 'عقلية', 'طريقة التفكير والتعامل.']
]),

L(93, 'Expresar empatía', [
  ['Empatía', 'تعاطف'], ['Compasión', 'رحمة'], ['Comprensión', 'تفهم'], ['Siento oír eso', 'آسف لسماع ذلك'],
  ['Qué terrible', 'هذا فظيع'], ['Sé cómo te sientes', 'أعرف شعورك'], ['No estás solo', 'لست وحدك'], ['Cuídate', 'اعتنِ بنفسك'],
  ['Mi más sentido pésame', 'خالص التعازي'], ['Solidaridad', 'تضامن']
], [
  ['آسف لسماع ذلك.', 'Siento oír eso.'],
  ['هذا فظيع.', 'Qué terrible.'],
  ['أعرف شعورك.', 'Sé cómo te sientes.'],
  ['لست وحدك.', 'No estás solo.']
], [
  ['Siento ___ eso.', ['oír', 'oído', 'oyendo'], 'oír', 'siento + مصدر.'],
  ['Sé cómo te ___.', ['sientes', 'sientas', 'sentías'], 'sientes', 'مضارع إخباري.'],
  ['"empatía" significa:', ['تعاطف', 'رحمة', 'تضامن'], 'تعاطف', 'القدرة على استشعار حال الآخر.'],
  ['"pésame" significa:', ['تعازٍ', 'تهانٍ', 'تحيات'], 'تعازٍ', 'تُقال عند المصيبة أو الفقد.']
]),

L(94, 'Motivar y animar', [
  ['Motivar', 'يحفّز'], ['Animar', 'يشجّع'], ['Inspirar', 'يلهم'], ['Apoyar', 'يدعم'],
  ['Creer en', 'يؤمن بـ'], ['Tú puedes', 'تستطيع فعلها'], ['Sigue adelante', 'استمر'], ['Bien hecho', 'أحسنت'],
  ['No te rindas', 'لا تستسلم'], ['Lo estás haciendo genial', 'أنت رائع']
], [
  ['أشجعك.', 'Te animo.'],
  ['أنت تستطيع فعلها.', 'Tú puedes.'],
  ['استمر.', 'Sigue adelante.'],
  ['لا تستسلم.', 'No te rindas.']
], [
  ['Te ___.', ['animo', 'animar', 'animado'], 'animo', 'فعل مضارع: أشجعك.'],
  ['No te ___.', ['rindas', 'rindes', 'rendir'], 'rindas', 'أمر منفي في صيغة subjuntivo.'],
  ['"inspirar" significa:', ['يلهم', 'يشجّع', 'يحفّز'], 'يلهم', 'يبث الإبداع والدافع.'],
  ['"creer en" significa:', ['يؤمن بـ', 'يشجّع', 'يدعم'], 'يؤمن بـ', 'يثق بقدرات شخص ما.']
]),

L(95, 'Descripción literaria', [
  ['Vívido', 'حيوي'], ['Detallado', 'مفصل'], ['Atmosférico', 'مشبع بالأجواء'], ['Evocador', 'مثير للذكريات'],
  ['Descriptivo', 'وصفي'], ['Imágenes', 'صور'], ['Sensorial', 'حسي'], ['Preciso', 'دقيق'],
  ['Metáfora', 'استعارة'], ['Imágenes vívidas', 'صور حية']
], [
  ['الوصف حيوي.', 'La descripción es vívida.'],
  ['الوصف مفصل.', 'La descripción es detallada.'],
  ['الصور حية.', 'Las imágenes son vívidas.'],
  ['الكتابة دقيقة.', 'La escritura es precisa.']
], [
  ['La descripción es ___.', ['vívida', 'vívido', 'vivir'], 'vívida', 'تطابق مع المؤنث.'],
  ['Las ___ son vívidas.', ['imágenes', 'metáforas', 'atmósferas'], 'imágenes', 'الصور البلاغية الحية.'],
  ['"evocador" significa:', ['مثير للذكريات', 'دقيق', 'حيوي'], 'مثير للذكريات', 'يستدعي مشاعر أو ذكريات.'],
  ['"sensorial" significa:', ['حسي', 'دقيق', 'حيوي'], 'حسي', 'يتعلق بالحواس الخمس.']
]),

L(96, 'Crítica literaria', [
  ['Crítica', 'نقد'], ['Análisis', 'تحليل'], ['Interpretación', 'تفسير'], ['Tema', 'موضوع'],
  ['Simbolismo', 'رمزية'], ['Tono', 'نبرة'], ['Estilo', 'أسلوب'], ['Estructura', 'هيكل'],
  ['Voz narrativa', 'صوت سردي'], ['Contexto', 'سياق']
], [
  ['النقد مهم.', 'La crítica es importante.'],
  ['التحليل الأدبي مفيد.', 'El análisis literario es útil.'],
  ['التفسير ذاتي.', 'La interpretación es subjetiva.'],
  ['السياق مهم.', 'El contexto es importante.']
], [
  ['El análisis ___ es útil.', ['literario', 'tono', 'contexto'], 'literario', 'تحليل النصوص الأدبية.'],
  ['El ___ es importante.', ['contexto', 'análisis', 'estilo'], 'contexto', 'الظروف المحيطة بالنص.'],
  ['"interpretación" significa:', ['تفسير', 'تحليل', 'نقد'], 'تفسير', 'استنباط المعنى من النص.'],
  ['"voz narrativa" significa:', ['صوت سردي', 'أسلوب', 'نبرة'], 'صوت سردي', 'منظور الراوي في القصة.']
]),

L(97, 'Repaso: tiempos avanzados', [
  ['Pretérito perfecto', 'الماضي القريب التام'], ['Pluscuamperfecto', 'الماضي البعيد'], ['Futuro perfecto', 'المستقبل التام'], ['Condicional compuesto', 'الشرطي التام'],
  ['Imperfecto de subjuntivo', 'الماضي الناقص الشرطي'], ['Pluscuamperfecto de subjuntivo', 'الماضي التام الشرطي'], ['Estilo indirecto', 'كلام منقول'], ['Pasiva', 'مبني للمجهول'],
  ['Gerundio', 'اسم الفعل / الصيغة الجروندية'], ['Perífrasis', 'أفعال مركبة']
], [
  ['أعمل منذ الصباح.', 'He estado trabajando desde la mañana.'],
  ['كان قد أنهى العمل قبل أن أصل.', 'Ya había terminado el trabajo antes de que llegara.'],
  ['بحلول الغد سأكون قد انتهيت.', 'Para mañana habré terminado.'],
  ['لو درست لكنت نجحت.', 'Si hubiera estudiado, habría aprobado.']
], [
  ['He estado ___ desde la mañana.', ['trabajando', 'trabajar', 'trabajado'], 'trabajando', 'estar + gerundio للاستمرار.'],
  ['Ya había ___ el trabajo.', ['terminado', 'terminar', 'terminando'], 'terminado', 'pluscuamperfecto.'],
  ['Si hubiera estudiado, ___ aprobado.', ['habría', 'había', 'habré'], 'habría', 'شرط غير واقعي في الماضي.'],
  ['Para mañana ___ terminado.', ['habré', 'habría', 'he'], 'habré', 'futuro perfecto.']
]),

L(98, 'Repaso: vocabulario avanzado', [
  ['Sostenibilidad', 'استدامة'], ['Innovación', 'ابتكار'], ['Resiliencia', 'مرونة'], ['Globalización', 'عولمة'],
  ['Emprendimiento', 'ريادة أعمال'], ['Rendición de cuentas', 'مساءلة'], ['Transparencia', 'شفافية'], ['Empoderamiento', 'تمكين'],
  ['Diversidad', 'تنوع'], ['Inclusión', 'شمول']
], [
  ['الاستدامة مهمة.', 'La sostenibilidad es importante.'],
  ['الابتكار مفتاح النجاح.', 'La innovación es la clave del éxito.'],
  ['المرونة ضرورية.', 'La resiliencia es esencial.'],
  ['الشمول مهم.', 'La inclusión es importante.']
], [
  ['La ___ es la capacidad de recuperarse de las dificultades.', ['resiliencia', 'transparencia', 'diversidad'], 'resiliencia', 'المرونة النفسية أو المؤسسية.'],
  ['La ___ consiste en crear algo nuevo.', ['innovación', 'inclusión', 'transparencia'], 'innovación', 'الابتكار.'],
  ['"rendición de cuentas" significa:', ['مساءلة', 'شفافية', 'تمكين'], 'مساءلة', 'المساءلة والمحاسبة.'],
  ['"inclusión" significa:', ['شمول', 'تنوع', 'تمكين'], 'شمول', 'إدماج الجميع دون إقصاء.']
]),

L(99, 'Repaso: habilidades de comunicación', [
  ['Comunicación', 'اتصال'], ['Negociación', 'تفاوض'], ['Persuasión', 'إقناع'], ['Empatía', 'تعاطف'],
  ['Claridad', 'وضوح'], ['Escucha activa', 'إنصات فعّال'], ['Retroalimentación', 'تغذية راجعة'], ['Asertividad', 'حزم'],
  ['Oratoria', 'خطابة'], ['Escritura', 'كتابة']
], [
  ['التواصل الفعّال مهم.', 'La comunicación eficaz es importante.'],
  ['التفاوض مهارة.', 'La negociación es una habilidad.'],
  ['الإقناع يتطلب وضوحاً.', 'La persuasión requiere claridad.'],
  ['الإنصات الفعّال هو المفتاح.', 'La escucha activa es la clave.']
], [
  ['La ___ activa es la clave.', ['escucha', 'negociación', 'empatía'], 'escucha', 'الإنصات الفعّال.'],
  ['Hablar con ___ es decir las cosas de forma clara.', ['claridad', 'empatía', 'asertividad'], 'claridad', 'الوضوح في التعبير.'],
  ['"asertividad" significa:', ['حزم', 'تعاطف', 'وضوح'], 'حزم', 'الحزم المهذب.'],
  ['"oratoria" significa:', ['خطابة', 'كتابة', 'إقناع'], 'خطابة', 'فن الإلقاء والخطابة.']
]),

L(100, 'Repaso final B2', [
  ['Fluidez', 'طلاقة'], ['Precisión', 'دقة'], ['Comprensión', 'فهم'], ['Vocabulario', 'مفردات'],
  ['Gramática', 'قواعد'], ['Pronunciación', 'نطق'], ['Confianza', 'ثقة'], ['Motivación', 'حافز'],
  ['Progreso', 'تقدم'], ['Logro', 'إنجاز']
], [
  ['أريد تحسين طلاقتي.', 'Quiero mejorar mi fluidez.'],
  ['أتدرب على الدقة.', 'Practico la precisión.'],
  ['مفرداتي تتحسن.', 'Mi vocabulario mejora.'],
  ['تقدمي واضح.', 'Mi progreso es claro.']
], [
  ['Quiero mejorar mi ___.', ['fluidez', 'progreso', 'logro'], 'fluidez', 'الطلاقة في الحديث.'],
  ['Mi ___ es claro.', ['progreso', 'fluidez', 'confianza'], 'progreso', 'التقدم في التعلم.'],
  ['"precisión" significa:', ['دقة', 'طلاقة', 'فهم'], 'دقة', 'الدقة اللغوية.'],
  ['"comprensión" significa:', ['فهم', 'إنجاز', 'حافز'], 'فهم', 'الفهم والاستيعاب.']
])

);

/* ===== فحص السلامة وتفرد المعرفات ===== */
(function validateB2ES() {
  const lessons = window.LESSONS_B2_ES;
  const errors = [];
  const seenIds = new Set();

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'es-b2-' + String(index + 1).padStart(3, '0');
    if (lesson.id !== expectedId) {
      errors.push('معرّف غير صحيح: ' + lesson.id + ' (المتوقع ' + expectedId + ')');
    }
    if (seenIds.has(lesson.id)) {
      errors.push('معرّف مكرر: ' + lesson.id);
    } else {
      seenIds.add(lesson.id);
    }

    if (!lesson.t || !Array.isArray(lesson.w) ||
        !Array.isArray(lesson.s) || !Array.isArray(lesson.c)) {
      errors.push('بنية غير صحيحة في الدرس: ' + lesson.id);
      return;
    }

    lesson.w.forEach((item, wIdx) => {
      if (!Array.isArray(item) || item.length !== 2 || !item[0] || !item[1]) {
        errors.push('مفردة غير مكتملة في: ' + lesson.id + ' [#' + (wIdx + 1) + ']');
      }
    });

    lesson.s.forEach((item, sIdx) => {
      if (!Array.isArray(item) || item.length !== 2 || !item[0] || !item[1]) {
        errors.push('جملة غير مكتملة في: ' + lesson.id + ' [#' + (sIdx + 1) + ']');
      }
    });

    lesson.c.forEach((item, cIdx) => {
      if (!Array.isArray(item) || item.length !== 4) {
        errors.push('بنية سؤال غير مكتملة في: ' + lesson.id + ' [#' + (cIdx + 1) + ']');
        return;
      }
      const [prompt, options, answer, explanation] = item;
      if (!prompt || !Array.isArray(options) || options.length < 2) {
        errors.push('خيارات غير صالحة في: ' + lesson.id + ' [#' + (cIdx + 1) + ']');
      } else {
        if (new Set(options).size !== options.length) {
          errors.push('خيارات مكررة في السؤال #' + (cIdx + 1) + ' من الدرس: ' + lesson.id);
        }
        if (!options.includes(answer)) {
          errors.push('الإجابة الصحيحة غير موجودة ضمن الخيارات في: ' + lesson.id + ' [#' + (cIdx + 1) + ']');
        }
      }
      if (!explanation || !String(explanation).trim()) {
        errors.push('التفسير مفقود في السؤال #' + (cIdx + 1) + ' من الدرس: ' + lesson.id);
      }
    });
  });

  if (errors.length) {
    console.error('B2-ES validation errors:', errors);
  } else {
    console.log('B2-ES loaded successfully: 100 unique lessons verified.');
  }
})();

})();
