(function () {
'use strict';

window.LESSONS_B2_ES = window.LESSONS_B2_ES || [];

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
  ['ذهبت إلى باريس (ولم تعد بعد).', 'Ha ido a París.'],
  ['لم أره منذ سنوات.', 'Hace años que no lo veo.'],
  ['قرأت الكتاب الأسبوع الماضي.', 'Leí el libro la semana pasada.']
], [
  ['Ella ___ a París (y sigue allí).', ['ha ido', 'ha estado', 'fue'], 'ha ido', 'ha ido = ذهب ولم يعد.'],
  ['He ___ en París dos veces.', ['estado', 'ido', 'estuve'], 'estado', 'he estado = زرت.'],
  ['Con un tiempo terminado ("la semana pasada") se usa:', ['pretérito indefinido', 'pretérito perfecto', 'presente'], 'pretérito indefinido', 'مع زمن محدد ومنتهٍ.'],
  ['El pretérito perfecto expresa:', ['experiencia / resultado actual', 'fecha concreta', 'secuencia'], 'experiencia / resultado actual', 'الخبرة أو النتيجة الحالية.']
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
  ['El imperfecto describe:', ['acciones habituales / en curso', 'acciones puntuales', 'el futuro'], 'acciones habituales / en curso', 'عادات وأحداث مستمرة.'],
  ['El indefinido expresa:', ['acciones terminadas', 'hábitos', 'descripciones'], 'acciones terminadas', 'أحداث منتهية.']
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
  ['Nunca ___ visto el mar.', ['había', 'he', 'habré'], 'había', 'سياق ماضٍ.'],
  ['El pluscuamperfecto expresa:', ['acción anterior a otra pasada', 'acción futura', 'acción habitual'], 'acción anterior a otra pasada', 'حدث سابق لحدث ماضٍ.'],
  ['"Para entonces" significa:', ['بحلول ذلك الوقت', 'بعد ذلك', 'دائماً'], 'بحلول ذلك الوقت', 'بحلول ذلك الوقت.']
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
  ['Para el año que viene, me ___ graduado.', ['habré', 'he', 'había'], 'habré', 'futuro perfecto.'],
  ['Mañana a las diez ___ trabajando.', ['estaré', 'habré', 'estoy'], 'estaré', 'مستقبل مستمر.'],
  ['El futuro perfecto expresa:', ['acción terminada antes de un momento futuro', 'acción en curso', 'el pasado'], 'acción terminada antes de un momento futuro', 'إنجاز قبل وقت مستقبلي.'],
  ['"Estaré haciendo" expresa:', ['acción en curso en el futuro', 'acción terminada', 'hábito'], 'acción en curso en el futuro', 'حدث مستقبلي مستمر.']
]),

L(5, 'Construcciones impersonales de opinión', [
  ['Se dice que', 'يُقال إن'], ['Se cree que', 'يُعتقد أن'], ['Se piensa que', 'يُظن أن'], ['Se informa de que', 'يُذكر أن'],
  ['Se sabe que', 'من المعروف أن'], ['Se rumorea que', 'تُشاع أن'], ['Supuestamente', 'زعماً'], ['Al parecer', 'ظاهرياً'],
  ['Según', 'وفقاً لـ'], ['Presuntamente', 'يُزعم أن']
], [
  ['يُقال إنه غني.', 'Se dice que es rico.'],
  ['يُعتقد أن الفيلم ناجح.', 'Se cree que la película es un éxito.'],
  ['يُذكر أنه غادر البلاد.', 'Se informa de que ha abandonado el país.'],
  ['من المعروف أنها طبيبة.', 'Se sabe que es médica.']
], [
  ['Se ___ que es rico.', ['dice', 'dicen', 'decir'], 'dice', 'se dice que.'],
  ['Se ___ de que ha abandonado el país.', ['informa', 'informó', 'informar'], 'informa', 'se informa de que.'],
  ['"Se cree que" significa:', ['يُعتقد أن', 'يُقال إن', 'من المعروف'], 'يُعتقد أن', 'يُعتقد أن.'],
  ['Estas construcciones son:', ['impersonales', 'imperativas', 'interrogativas'], 'impersonales', 'غير شخصية.']
]),

L(6, 'Construcciones causativas', [
  ['Hacer + inf.', 'يجعل يفعل'], ['Mandar + inf.', 'يأمر / يرتب أن يُفعل'], ['Dejar + inf.', 'يدع / يسمح'], ['Hacerse + inf.', 'يرتب لنفسه'],
  ['Pedir que', 'يطلب أن'], ['Mandar arreglar', 'يرسل للإصلاح'], ['Hacer reparar', 'يُصلح عند غيره'], ['Me arreglaron', 'أصلحوا لي'],
  ['Me robaron', 'سرقوا مني'], ['Se me rompió', 'انكسر لي (دون قصد)']
], [
  ['أصلحتُ سيارتي (عند الميكانيكي).', 'Mandé arreglar el coche.'],
  ['قصصت شعري (عند الحلاق).', 'Me hice cortar el pelo.'],
  ['سُرقت محفظتي.', 'Me robaron la cartera.'],
  ['انكسر هاتفي.', 'Se me rompió el móvil.']
], [
  ['Mandé ___ el coche.', ['arreglar', 'arreglado', 'arreglando'], 'arreglar', 'mandar + مصدر.'],
  ['Me hice ___ el pelo.', ['cortar', 'cortado', 'corté'], 'cortar', 'hacerse + مصدر.'],
  ['"Me robaron la cartera" significa:', ['سُرقت محفظتي', 'سرقت محفظة', 'أصلحت محفظتي'], 'سُرقت محفظتي', 'حدث لي.'],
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
  ['Admitió ___ cometido un error.', ['haber', 'tener', 'ser'], 'haber', 'admitir + haber + participio.'],
  ['Negó ___ robado el dinero.', ['haber', 'tener', 'estar'], 'haber', 'negar + haber + participio.'],
  ['"Sugirió ir" significa:', ['اقترح', 'رفض', 'أنكر'], 'اقترح', 'اقترح.'],
  ['"Me advirtió que no me acercara" significa:', ['حذّرني من الاقتراب', 'طلب مني الاقتراب', 'منعني بالقوة'], 'حذّرني من الاقتراب', 'حذّرني.']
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
  ['"A menos que" significa:', ['ما لم', 'لأن', 'بينما'], 'ما لم', 'ما لم.'],
  ['"De lo contrario" significa:', ['وإلا', 'بشرط', 'طالما'], 'وإلا', 'وإلا.']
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
  ['Si hubiera estudiado, ahora ___ en la universidad.', ['estaría', 'estaré', 'estoy'], 'estaría', 'ماضٍ → حاضر.'],
  ['Si fuera rico, ___ viajado el año pasado.', ['habría', 'había', 'habré'], 'habría', 'حاضر → ماضٍ.'],
  ['Mixto 1: causa pasada, resultado presente →', ['condicional simple', 'condicional compuesto', 'futuro'], 'condicional simple', 'نتيجة حاضرة.'],
  ['Mixto 2: causa presente, resultado pasado →', ['condicional compuesto', 'condicional simple', 'futuro'], 'condicional compuesto', 'نتيجة ماضية.']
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
  ['"Ojalá hubiera + participio" expresa:', ['arrepentimiento del pasado', 'deseo futuro', 'una orden'], 'arrepentimiento del pasado', 'ندم على الماضي.'],
  ['"Ya es hora de que" significa:', ['حان الوقت لأن', 'مضى الوقت', 'سنذهب'], 'حان الوقت لأن', 'حان الوقت.']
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
  ['Debe ___ haberse olvidado.', ['de', 'que', 'a'], 'de', 'deber de + مصدر = استنتاج.'],
  ['Puede que se ___ olvidado.', ['haya', 'ha', 'había'], 'haya', 'puede que + subjuntivo.'],
  ['"No hacía falta que" significa:', ['لم يكن من الضروري أن', 'كان ينبغي أن', 'يجب أن'], 'لم يكن من الضروري أن', 'لم يكن ضرورياً.'],
  ['"Podría haber" significa:', ['كان يمكن أن', 'لا بد أن', 'يجب أن'], 'كان يمكن أن', 'احتمال في الماضي.']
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
  ['Deberías ___ estudiado más.', ['haber', 'tener', 'ser'], 'haber', 'deber + haber + participio.'],
  ['Más vale que ___ al médico.', ['veas', 'ves', 'verás'], 'veas', 'más vale que + subjuntivo.'],
  ['"Más vale que" expresa:', ['consejo fuerte', 'permiso', 'posibilidad'], 'consejo fuerte', 'نصيحة قوية.'],
  ['"Se espera que" significa:', ['يُتوقع أن', 'يُمنع أن', 'يُطلب أن'], 'يُتوقع أن', 'يُتوقع.']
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
  ['Es capaz ___ resolver el problema.', ['de', 'a', 'en'], 'de', 'ser capaz de.'],
  ['Logró ___ el examen.', ['aprobar', 'aprobando', 'aprobó'], 'aprobar', 'lograr + مصدر.'],
  ['"Podrías haber ganado" significa:', ['كان بإمكانك الفوز', 'لا بد أنك فزت', 'ينبغي أن تفوز'], 'كان بإمكانك الفوز', 'كان بإمكانك.'],
  ['"Saber" + infinitivo expresa:', ['habilidad aprendida', 'posibilidad', 'permiso'], 'habilidad aprendida', 'مهارة متعلمة.']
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
  ['El libro ___ por Mahfuz es famoso.', ['escrito', 'escribiendo', 'escribe'], 'escrito', 'اسم المفعول.'],
  ['___ terminado el trabajo, se fue a casa.', ['Habiendo', 'Haber', 'Habido'], 'Habiendo', 'gerundio compuesto.'],
  ['Una relativa reducida suele usar:', ['participio', 'subjuntivo', 'futuro'], 'participio', 'اسم المفعول.'],
  ['"Habiendo terminado" es:', ['gerundio compuesto', 'infinitivo', 'participio'], 'gerundio compuesto', 'gerundio compuesto.']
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
  ['___ terminado el trabajo, me fui a dormir.', ['Habiendo', 'Haber', 'Habido'], 'Habiendo', 'gerundio compuesto.'],
  ['Para negar una cláusula de gerundio se usa:', ['sin + infinitivo', 'no + participio', 'nunca + futuro'], 'sin + infinitivo', 'sin + مصدر.'],
  ['Las cláusulas de gerundio pueden expresar:', ['tiempo / causa', 'preguntas', 'órdenes'], 'tiempo / causa', 'زمن أو سبب.']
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
  ['Jamás ___ visto algo así.', ['he', 'había', 'haya'], 'he', 'jamás + pretérito perfecto.'],
  ['No solo es inteligente, ___ también trabajador.', ['sino', 'pero', 'aunque'], 'sino', 'no solo... sino también.'],
  ['"En ningún caso" significa:', ['تحت أي ظرف', 'في بعض الحالات', 'دائماً'], 'تحت أي ظرف', 'تحت أي ظرف.'],
  ['"Apenas... cuando" expresa:', ['inmediatez', 'duda', 'obligación'], 'inmediatez', 'فورية.']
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
  ['___ que necesito es dinero.', ['Lo', 'El', 'La'], 'Lo', 'lo que... es.'],
  ['Fue Ahmed ___ llamó.', ['quien', 'donde', 'cuyo'], 'quien', 'fue... quien للأشخاص.'],
  ['Las oraciones hendidas enfatizan:', ['una parte de la oración', 'toda la oración', 'solo el verbo'], 'una parte de la oración', 'جزءاً من الجملة.'],
  ['"Lo que necesito es" es una estructura:', ['hendida', 'interrogativa', 'negativa'], 'hendida', 'بنية مشقوقة.']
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
  ['Me gusta el café. — A mí ___.', ['también', 'tampoco', 'nunca'], 'también', 'للإثبات.'],
  ['No me gusta el té. — A mí ___.', ['tampoco', 'también', 'siempre'], 'tampoco', 'للنفي.'],
  ['"Uno" sustituye a:', ['un nombre contable', 'un verbo', 'un adverbio'], 'un nombre contable', 'اسم معدود.'],
  ['Elipsis significa:', ['omitir palabras', 'repetir palabras', 'añadir palabras'], 'omitir palabras', 'حذف.']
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
  ['Me acordé ___ cerrar la puerta.', ['de', 'a', 'en'], 'de', 'acordarse de.'],
  ['Dejó de ___.', ['fumar', 'fumando', 'fumado'], 'fumar', 'dejar de + مصدر.'],
  ['"Dejar de fumar" significa:', ['أقلع عن التدخين', 'بدأ التدخين', 'يدخن كثيراً'], 'أقلع عن التدخين', 'أقلع.'],
  ['"Seguir + gerundio" significa:', ['يواصل', 'يتوقف', 'يبدأ'], 'يواصل', 'يواصل.']
]),

L(20, 'Artículos: usos especiales', [
  ['El / la', 'أداة التعريف'], ['Un / una', 'أداة التنكير'], ['Sin artículo', 'بدون أداة'], ['Los ricos', 'الأغنياء'],
  ['Los jóvenes', 'الشباب'], ['Lo + adjetivo', 'ما هو (صفة)'], ['Ir a clase', 'يذهب إلى الدرس'], ['Ir al colegio', 'يذهب إلى المدرسة (مبنى)'],
  ['El agua', 'الماء (el مع مؤنث)'], ['Lo bueno', 'الجيد / ما هو جيد']
], [
  ['الأغنياء يجب أن يساعدوا الفقراء.', 'Los ricos deben ayudar a los pobres.'],
  ['أذهب إلى الدرس كل يوم.', 'Voy a clase todos los días.'],
  ['ما هو جيد أنه نجح.', 'Lo bueno es que aprobó.'],
  ['الماء بارد.', 'El agua está fría.']
], [
  ['___ ricos deben ayudar a los pobres.', ['Los', 'Unos', 'Lo'], 'Los', 'الجمع المعرّف.'],
  ['___ bueno es que aprobó.', ['Lo', 'El', 'Un'], 'Lo', 'lo + صفة.'],
  ['"El agua" lleva "el" porque:', ['empieza por a tónica', 'es masculino', 'es plural'], 'empieza por a tónica', 'تبدأ بـ a منبورة.'],
  ['"Ir a clase" significa:', ['يذهب إلى الدرس', 'يذهب إلى مبنى', 'يغادر'], 'يذهب إلى الدرس', 'الذهاب للدراسة.']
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
  ['___ los estudiantes aprobaron.', ['Todos', 'Cada', 'Ambos'], 'Todos', 'كل.'],
  ['___ de ellos vino.', ['Ninguno', 'Ambos', 'Cada'], 'Ninguno', 'لا أحد.'],
  ['"Un gran número de" se usa con:', ['contables', 'solo incontables', 'verbos'], 'contables', 'المعدود.'],
  ['"Cada" va seguido de:', ['singular', 'plural', 'infinitivo'], 'singular', 'مفرد.']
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
  ['Hace frío; ___, salió.', ['sin embargo', 'por lo tanto', 'además'], 'sin embargo', 'لكن.'],
  ['Estaba cansado; ___, durmió.', ['por lo tanto', 'sin embargo', 'en cambio'], 'por lo tanto', 'لذلك.'],
  ['"Además" significa:', ['علاوة على ذلك', 'ومع ذلك', 'لذلك'], 'علاوة على ذلك', 'إضافة.'],
  ['"En cambio" significa:', ['على النقيض', 'بالإضافة', 'بالمثل'], 'على النقيض', 'تناقض.']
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
  ['___ al mal tiempo, se canceló el viaje.', ['Debido', 'Para', 'A fin'], 'Debido', 'debido a + اسم.'],
  ['Te lo explico para que lo ___.', ['entiendas', 'entiendes', 'entenderás'], 'entiendas', 'para que + subjuntivo.'],
  ['"Debido a" va seguido de:', ['sustantivo', 'subjuntivo', 'gerundio'], 'sustantivo', 'اسم.'],
  ['Si el sujeto es el mismo, "para" + ___.', ['infinitivo', 'subjuntivo', 'gerundio'], 'infinitivo', 'نفس الفاعل = مصدر.']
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
  ['Sueño ___ viajar.', ['con', 'de', 'en'], 'con', 'soñar con.'],
  ['Depende ___ ti.', ['de', 'con', 'a'], 'de', 'depender de.'],
  ['"Acostumbrarse a" significa:', ['يعتاد على', 'يتخلى عن', 'يشتكي من'], 'يعتاد على', 'يعتاد.'],
  ['"Renunciar a" significa:', ['يتخلى عن', 'يعتاد على', 'يثق بـ'], 'يتخلى عن', 'يتخلى.']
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
  ['___ una decisión difícil.', ['Tomé', 'Hice', 'Tuve'], 'Tomé', 'tomar una decisión.'],
  ['___ la responsabilidad.', ['Asumo', 'Hago', 'Tomo'], 'Asumo', 'asumir la responsabilidad.'],
  ['"Tener un impacto" significa:', ['يؤثر', 'يتخذ قراراً', 'ينتبه'], 'يؤثر', 'يؤثر.'],
  ['"Llegar a un acuerdo" significa:', ['يتوصل لاتفاق', 'يتخذ قراراً', 'يبتكر'], 'يتوصل لاتفاق', 'يتفق.']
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
  ['"Pan comido" significa:', ['سهل جداً', 'طعام', 'صعب'], 'سهل جداً', 'سهل.'],
  ['"Estar pachucho" significa:', ['متعباً / مريضاً قليلاً', 'سعيداً', 'غاضباً'], 'متعباً / مريضاً قليلاً', 'متعب.'],
  ['"Costar un ojo de la cara" significa:', ['غالٍ جداً', 'رخيص جداً', 'مجاني'], 'غالٍ جداً', 'غالٍ جداً.'],
  ['"De higos a brevas" significa:', ['نادراً', 'كثيراً', 'أبداً'], 'نادراً', 'نادراً.']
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
  ['Lo contrario de feliz:', ['infeliz', 'felizmente', 'felicidad'], 'infeliz', 'in- نفي.'],
  ['"felicidad" es un:', ['sustantivo', 'verbo', 'adverbio'], 'sustantivo', 'اسم.'],
  ['"re-" significa:', ['إعادة', 'قبل', 'خطأ'], 'إعادة', 'إعادة.'],
  ['"malentender" significa:', ['يفهم خطأ', 'يفهم جيداً', 'يفهم'], 'يفهم خطأ', 'يفهم خطأ.']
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
  ['Es un artista ___.', ['conocido', 'conocer', 'conociendo'], 'conocido', 'اسم مفعول كصفة.'],
  ['Ella es ___.', ['trabajadora', 'trabajador', 'trabajar'], 'trabajadora', 'تطابق في المؤنث.'],
  ['"De mente cerrada" significa:', ['ضيق الأفق', 'منفتح', 'هادئ'], 'ضيق الأفق', 'ضيق الأفق.'],
  ['"De vanguardia" significa:', ['عصري', 'قديم', 'حديث نسبياً'], 'عصري', 'عصري.']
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
  ['"Un gran hombre" significa:', ['رجل عظيم', 'رجل ضخم', 'رجل مسنّ'], 'رجل عظيم', 'قبل الاسم = تقييم.'],
  ['"Un hombre grande" significa:', ['رجل ضخم', 'رجل عظيم', 'رجل مسنّ'], 'رجل ضخم', 'بعد الاسم = وصف مادي.'],
  ['Antes del sustantivo, el adjetivo suele ser:', ['valorativo / subjetivo', 'descriptivo objetivo', 'de color'], 'valorativo / subjetivo', 'تقييمي.'],
  ['"Un amigo viejo" significa:', ['صديق مسنّ', 'صديق قديم العلاقة', 'صديق عزيز'], 'صديق مسنّ', 'بعد الاسم = السن.']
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
  ['"En realidad" significa:', ['في الواقع', 'بالطبع', 'لحسن الحظ'], 'في الواقع', 'في الواقع.'],
  ['"Aparentemente" significa:', ['ظاهرياً', 'بالتأكيد', 'من الواضح'], 'ظاهرياً', 'ظاهرياً.']
])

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
  ['La empresa está ___ ingenieros.', ['contratando', 'evaluación', 'incentivo'], 'contratando', 'توظف.'],
  ['Hago ___.', ['horas extra', 'carga', 'preselección'], 'horas extra', 'ساعات إضافية.'],
  ['"periodo de prueba" significa:', ['فترة تجريبية', 'تقييم', 'تسريح'], 'فترة تجريبية', 'فترة تجريبية.'],
  ['"incentivo" significa:', ['حافز', 'عبء', 'تقييم'], 'حافز', 'حافز.']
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
  ['La empresa ___ necesita financiación.', ['emergente', 'emprendedor', 'inversor'], 'emergente', 'شركة ناشئة.'],
  ['Alcanzamos el punto de ___.', ['equilibrio', 'giro', 'margen'], 'equilibrio', 'نقطة التعادل.'],
  ['"emprendedor" significa:', ['رائد أعمال', 'مستثمر', 'موظف'], 'رائد أعمال', 'رائد أعمال.'],
  ['"ingresos" significa:', ['إيرادات', 'أرباح', 'تكاليف'], 'إيرادات', 'إيرادات.']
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
  ['La ___ es alta.', ['inflación', 'exportación', 'oferta'], 'inflación', 'التضخم.'],
  ['___ petróleo (vendemos al extranjero).', ['Exportamos', 'Importamos', 'Demandamos'], 'Exportamos', 'نصدّر.'],
  ['"recesión" significa:', ['كساد', 'نمو', 'تضخم'], 'كساد', 'كساد.'],
  ['"demanda" significa:', ['طلب', 'عرض', 'سوق'], 'طلب', 'طلب.']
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
  ['El ___ de interés es alto.', ['tipo', 'bono', 'pasivo'], 'tipo', 'سعر الفائدة.'],
  ['El interés ___ crece sobre el interés acumulado.', ['compuesto', 'simple', 'fijo'], 'compuesto', 'فائدة مركبة.'],
  ['"cartera" (de inversión) significa:', ['محفظة', 'سهم', 'سند'], 'محفظة', 'محفظة.'],
  ['"activo" significa:', ['أصل', 'خصم', 'دين'], 'أصل', 'أصل.']
]),

L(35, 'Vocabulario: derecho y justicia', [
  ['Legislación', 'تشريع'], ['Veredicto', 'حكم'], ['Apelación', 'استئناف'], ['Testimonio', 'شهادة'],
  ['Prueba', 'دليل'], ['Fiscalía', 'نيابة'], ['Defensa', 'دفاع'], ['Pena', 'عقوبة'],
  ['Absolver', 'يبرّئ'], ['Condenar', 'يدين']
], [
  ['المحكمة أصدرت الحكم.', 'El tribunal dictó el veredicto.'],
  ['النيابة قدمت الأدلة.', 'La fiscalía presentó pruebas.'],
  ['تمت تبرئته.', 'Fue absuelto.'],
  ['تمت إدانته.', 'Fue condenado.']
], [
  ['El tribunal dictó el ___.', ['veredicto', 'testimonio', 'recurso'], 'veredicto', 'الحكم.'],
  ['Fue ___ (declarado inocente).', ['absuelto', 'condenado', 'apelado'], 'absuelto', 'تمت تبرئته.'],
  ['"testimonio" significa:', ['شهادة', 'دليل', 'استئناف'], 'شهادة', 'شهادة.'],
  ['"fiscalía" significa:', ['نيابة', 'دفاع', 'محكمة'], 'نيابة', 'نيابة.']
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
  ['El gobierno aprobó una ___.', ['ley', 'cumbre', 'sanción'], 'ley', 'قانون.'],
  ['Los países firmaron un ___.', ['tratado', 'referéndum', 'golpe'], 'tratado', 'معاهدة.'],
  ['"coalición" significa:', ['تحالف', 'معارضة', 'انقلاب'], 'تحالف', 'تحالف.'],
  ['"referéndum" significa:', ['استفتاء', 'انتخابات', 'سياسة'], 'استفتاء', 'استفتاء.']
]),

L(37, 'Vocabulario: relaciones internacionales', [
  ['Diplomacia', 'دبلوماسية'], ['Embajada', 'سفارة'], ['Sanción', 'عقوبة'], ['Alianza', 'تحالف'],
  ['Negociación', 'مفاوضات'], ['Mediación', 'وساطة'], ['Conflicto', 'صراع'], ['Resolución', 'قرار'],
  ['Bilateral', 'ثنائي'], ['Multilateral', 'متعدد الأطراف']
], [
  ['الدبلوماسية مهمة.', 'La diplomacia es importante.'],
  ['الوساطة حلّت النزاع.', 'La mediación resolvió el conflicto.'],
  ['المفاوضات مستمرة.', 'Las negociaciones continúan.'],
  ['العلاقات الثنائية قوية.', 'Las relaciones bilaterales son sólidas.']
], [
  ['La ___ es importante.', ['diplomacia', 'embajada', 'sanción'], 'diplomacia', 'الدبلوماسية.'],
  ['La ___ resolvió el conflicto.', ['mediación', 'alianza', 'sanción'], 'mediación', 'الوساطة.'],
  ['"sanción" significa:', ['عقوبة', 'تحالف', 'معاهدة'], 'عقوبة', 'عقوبة.'],
  ['"alianza" significa:', ['تحالف', 'صراع', 'وساطة'], 'تحالف', 'تحالف.']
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
  ['"blanqueo de capitales" significa:', ['غسيل أموال', 'احتيال', 'رشوة'], 'غسيل أموال', 'غسيل أموال.'],
  ['"contrabando" significa:', ['تهريب', 'اختطاف', 'اتجار'], 'تهريب', 'تهريب.']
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
  ['La ___ se extendió.', ['epidemia', 'vacuna', 'inmunidad'], 'epidemia', 'الوباء.'],
  ['La ___ es importante.', ['vacuna', 'epidemia', 'cuarentena'], 'vacuna', 'اللقاح.'],
  ['"inmunidad" significa:', ['مناعة', 'لقاح', 'وباء'], 'مناعة', 'مناعة.'],
  ['"cuarentena" significa:', ['حجر صحي', 'علاج', 'تشخيص'], 'حجر صحي', 'حجر صحي.']
]),

L(40, 'Vocabulario: medicina avanzada', [
  ['Cirugía', 'جراحة'], ['Trasplante', 'زرع'], ['Diagnóstico', 'تشخيص'], ['Receta', 'وصفة'],
  ['Efectos secundarios', 'آثار جانبية'], ['Crónico', 'مزمن'], ['Agudo', 'حاد'], ['Terminal', 'في مرحلة نهائية'],
  ['Recuperación', 'تعافٍ'], ['Recaída', 'انتكاسة']
], [
  ['الجراحة نجحت.', 'La cirugía fue exitosa.'],
  ['عملية الزرع نجحت.', 'El trasplante fue exitoso.'],
  ['لدي آثار جانبية.', 'Tengo efectos secundarios.'],
  ['المرض مزمن.', 'La enfermedad es crónica.']
], [
  ['La ___ fue exitosa.', ['cirugía', 'recaída', 'receta'], 'cirugía', 'الجراحة.'],
  ['Tengo ___.', ['efectos secundarios', 'trasplante', 'cirugía'], 'efectos secundarios', 'آثار جانبية.'],
  ['"crónico" significa:', ['مزمن', 'حاد', 'نهائي'], 'مزمن', 'مزمن.'],
  ['"recaída" significa:', ['انتكاسة', 'تعافٍ', 'تشخيص'], 'انتكاسة', 'انتكاسة.']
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
  ['El ___ es importante para la seguridad.', ['cifrado', 'algoritmo', 'minería'], 'cifrado', 'تشفير.'],
  ['"cadena de bloques" significa:', ['بلوك تشين', 'تشفير', 'أتمتة'], 'بلوك تشين', 'بلوك تشين.'],
  ['"automatización" significa:', ['أتمتة', 'خوارزمية', 'تعلم آلي'], 'أتمتة', 'أتمتة.']
]),

L(42, 'Vocabulario: redes sociales', [
  ['Plataforma', 'منصة'], ['Algoritmo', 'خوارزمية'], ['Viral', 'فيروسي'], ['Interacción', 'تفاعل'],
  ['Influencer', 'مؤثر'], ['Creador de contenido', 'صانع محتوى'], ['Privacidad', 'خصوصية'], ['Desinformación', 'معلومات مضللة'],
  ['Noticias falsas', 'أخبار كاذبة'], ['Trol', 'مستفز']
], [
  ['الفيديو أصبح فيروسياً.', 'El vídeo se hizo viral.'],
  ['التفاعل عالٍ.', 'La interacción es alta.'],
  ['المعلومات المضللة مشكلة.', 'La desinformación es un problema.'],
  ['الخصوصية مهمة.', 'La privacidad es importante.']
], [
  ['El vídeo se hizo ___.', ['viral', 'trol', 'plataforma'], 'viral', 'فيروسي.'],
  ['La ___ es alta.', ['interacción', 'privacidad', 'desinformación'], 'interacción', 'تفاعل.'],
  ['"desinformación" significa:', ['معلومات مضللة', 'أخبار صحيحة', 'تفاعل'], 'معلومات مضللة', 'معلومات مضللة.'],
  ['"creador de contenido" significa:', ['صانع محتوى', 'مؤثر', 'مستفز'], 'صانع محتوى', 'صانع محتوى.']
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
  ['El ___ es impactante.', ['titular', 'sesgo', 'editorial'], 'titular', 'العنوان.'],
  ['La ___ es peligrosa.', ['censura', 'objetividad', 'fuente'], 'censura', 'الرقابة.'],
  ['"propaganda" significa:', ['دعاية', 'صحافة', 'رقابة'], 'دعاية', 'دعاية.'],
  ['"filtración" (de información) significa:', ['تسريب', 'سبق', 'مصدر'], 'تسريب', 'تسريب.']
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
  ['El arte ___ es hermoso.', ['abstracto', 'cubismo', 'realismo'], 'abstracto', 'تجريدي.'],
  ['El ___ organiza la exposición.', ['comisario', 'cubismo', 'realismo'], 'comisario', 'قيّم.'],
  ['"contemporáneo" significa:', ['معاصر', 'قديم', 'تجريدي'], 'معاصر', 'معاصر.'],
  ['"obra maestra" significa:', ['تحفة', 'معرض', 'أداء'], 'تحفة', 'تحفة.']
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
  ['El ___ se opone al protagonista.', ['antagonista', 'simbolismo', 'género'], 'antagonista', 'الخصم.'],
  ['La ___ es poderosa.', ['metáfora', 'ironía', 'sátira'], 'metáfora', 'الاستعارة.'],
  ['"ironía" significa:', ['سخرية', 'نقد', 'رمزية'], 'سخرية', 'سخرية.'],
  ['"sátira" significa:', ['هجاء', 'سخرية', 'نقد'], 'هجاء', 'هجاء.']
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
  ['Enfrento un ___ moral.', ['dilema', 'principio', 'virtud'], 'dilema', 'معضلة.'],
  ['La ___ nos guía.', ['conciencia', 'justicia', 'ética'], 'conciencia', 'الضمير.'],
  ['"virtud" significa:', ['فضيلة', 'مبدأ', 'عدالة'], 'فضيلة', 'فضيلة.'],
  ['"racional" significa:', ['عقلاني', 'عاطفي', 'أخلاقي'], 'عقلاني', 'عقلاني.']
]),

L(47, 'Vocabulario: psicología', [
  ['Conducta', 'سلوك'], ['Cognición', 'إدراك'], ['Percepción', 'إدراك حسي'], ['Emoción', 'عاطفة'],
  ['Personalidad', 'شخصية'], ['Motivación', 'دافع'], ['Trauma', 'صدمة'], ['Terapia', 'علاج نفسي'],
  ['Condicionamiento', 'تكييف'], ['Sesgo', 'تحيز']
], [
  ['سلوكه غريب.', 'Su conducta es extraña.'],
  ['الإدراك الحسي مهم.', 'La percepción es importante.'],
  ['الدافع قوي.', 'La motivación es fuerte.'],
  ['العلاج النفسي مهم.', 'La terapia es importante.']
], [
  ['Su ___ es extraña.', ['conducta', 'cognición', 'trauma'], 'conducta', 'سلوك.'],
  ['La ___ es fuerte.', ['motivación', 'percepción', 'terapia'], 'motivación', 'دافع.'],
  ['"trauma" significa:', ['صدمة', 'علاج', 'دافع'], 'صدمة', 'صدمة.'],
  ['"cognición" significa:', ['إدراك', 'سلوك', 'عاطفة'], 'إدراك', 'إدراك.']
]),

L(48, 'Vocabulario: sociología', [
  ['Sociedad', 'مجتمع'], ['Cultura', 'ثقافة'], ['Desigualdad', 'عدم مساواة'], ['Estratificación', 'طبقية'],
  ['Normas', 'معايير'], ['Valores', 'قيم'], ['Institución', 'مؤسسة'], ['Globalización', 'عولمة'],
  ['Urbanización', 'تحضر'], ['Integración', 'اندماج']
], [
  ['المجتمع يتغير.', 'La sociedad cambia.'],
  ['الطبقية مشكلة.', 'La estratificación es un problema.'],
  ['القيم مهمة.', 'Los valores son importantes.'],
  ['العولمة تؤثر فينا.', 'La globalización nos afecta.']
], [
  ['La ___ cambia.', ['sociedad', 'norma', 'institución'], 'sociedad', 'المجتمع.'],
  ['La ___ nos afecta.', ['globalización', 'estratificación', 'cultura'], 'globalización', 'العولمة.'],
  ['"normas" (sociales) significa:', ['معايير', 'قيم', 'مؤسسات'], 'معايير', 'معايير.'],
  ['"integración" significa:', ['اندماج', 'عولمة', 'تحضر'], 'اندماج', 'اندماج.']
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
  ['La ___ de carbono es grande.', ['huella', 'emisión', 'nube'], 'huella', 'بصمة.'],
  ['La ___ es esencial.', ['conservación', 'emisión', 'deforestación'], 'conservación', 'حفظ.'],
  ['"biodiversidad" significa:', ['تنوع حيوي', 'تلوث', 'استدامة'], 'تنوع حيوي', 'تنوع حيوي.'],
  ['"ecosistema" significa:', ['نظام بيئي', 'بيئة', 'تنوع'], 'نظام بيئي', 'نظام بيئي.']
]),

L(50, 'Vocabulario: energía y recursos', [
  ['Combustible fósil', 'وقود أحفوري'], ['Renovable', 'متجدد'], ['Solar', 'شمسي'], ['Eólica', 'رياح'],
  ['Nuclear', 'نووي'], ['Hidroeléctrica', 'مائية'], ['Geotérmica', 'حرارية أرضية'], ['Sostenible', 'مستدام'],
  ['Eficiencia', 'كفاءة'], ['Consumo', 'استهلاك']
], [
  ['الوقود الأحفوري يلوّث.', 'El combustible fósil contamina.'],
  ['الطاقة الشمسية نظيفة.', 'La energía solar es limpia.'],
  ['الكفاءة مهمة.', 'La eficiencia es importante.'],
  ['الاستهلاك يزداد.', 'El consumo aumenta.']
], [
  ['El combustible ___ contamina.', ['fósil', 'solar', 'eólico'], 'fósil', 'أحفوري.'],
  ['La energía ___ es limpia.', ['solar', 'fósil', 'contaminante'], 'solar', 'شمسية.'],
  ['"eficiencia" significa:', ['كفاءة', 'استهلاك', 'طاقة'], 'كفاءة', 'كفاءة.'],
  ['"consumo" significa:', ['استهلاك', 'كفاءة', 'موارد'], 'استهلاك', 'استهلاك.']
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
  ['La ___ afecta a la economía.', ['globalización', 'deslocalización', 'barrera'], 'globalización', 'العولمة.'],
  ['Las ___ son poderosas.', ['multinacionales', 'barreras', 'cadenas'], 'multinacionales', 'متعددة الجنسيات.'],
  ['"externalización" significa:', ['استعانة بمصادر خارجية', 'نقل إنتاج', 'تجارة حرة'], 'استعانة بمصادر خارجية', 'استعانة بمصادر خارجية.'],
  ['"cadena de suministro" significa:', ['سلسلة توريد', 'سوق ناشئ', 'تجارة'], 'سلسلة توريد', 'سلسلة التوريد.']
]),

L(52, 'Vocabulario: migración y diversidad', [
  ['Migración', 'هجرة'], ['Inmigrante', 'مهاجر'], ['Refugiado', 'لاجئ'], ['Asilo', 'لجوء'],
  ['Diversidad', 'تنوع'], ['Integración', 'اندماج'], ['Asimilación', 'انصهار'], ['Discriminación', 'تمييز'],
  ['Tolerancia', 'تسامح'], ['Multicultural', 'متعدد الثقافات']
], [
  ['الهجرة تزداد.', 'La migración aumenta.'],
  ['اللاجئون يحتاجون مساعدة.', 'Los refugiados necesitan ayuda.'],
  ['التنوع قوة.', 'La diversidad es una fortaleza.'],
  ['التسامح مهم.', 'La tolerancia es importante.']
], [
  ['La ___ aumenta.', ['migración', 'diversidad', 'tolerancia'], 'migración', 'الهجرة.'],
  ['Los ___ huyen de la guerra.', ['refugiados', 'turistas', 'inversores'], 'refugiados', 'لاجئون.'],
  ['"diversidad" significa:', ['تنوع', 'اندماج', 'لجوء'], 'تنوع', 'تنوع.'],
  ['"asilo" significa:', ['لجوء', 'هجرة', 'تمييز'], 'لجوء', 'لجوء.']
]),

L(53, 'Vocabulario: desarrollo y ayuda', [
  ['Desarrollo', 'تنمية'], ['Ayuda', 'مساعدات'], ['Caridad', 'عمل خيري'], ['Pobreza', 'فقر'],
  ['Hambruna', 'مجاعة'], ['Infraestructura', 'بنية تحتية'], ['Sostenibilidad', 'استدامة'], ['Empoderamiento', 'تمكين'],
  ['Alfabetización', 'محو الأمية'], ['Bienestar', 'رفاهية']
], [
  ['التنمية مهمة.', 'El desarrollo es importante.'],
  ['المساعدات تصل.', 'La ayuda está llegando.'],
  ['البنية التحتية تحتاج إلى تحسين.', 'La infraestructura necesita mejoras.'],
  ['التمكين مهم.', 'El empoderamiento es importante.']
], [
  ['La ___ necesita mejoras.', ['infraestructura', 'hambruna', 'caridad'], 'infraestructura', 'بنية تحتية.'],
  ['La ___ está llegando.', ['ayuda', 'pobreza', 'hambruna'], 'ayuda', 'المساعدات.'],
  ['"hambruna" significa:', ['مجاعة', 'فقر', 'مساعدات'], 'مجاعة', 'مجاعة.'],
  ['"alfabetización" significa:', ['محو الأمية', 'رفاهية', 'تمكين'], 'محو الأمية', 'محو الأمية.']
]),

L(54, 'Vocabulario: ciudad y urbanismo', [
  ['Urbanización', 'تحضر'], ['Infraestructura', 'بنية تحتية'], ['Transporte', 'نقل'], ['Vivienda', 'إسكان'],
  ['Congestión', 'ازدحام'], ['Sostenibilidad', 'استدامة'], ['Zona verde', 'مساحة خضراء'], ['Periferia', 'ضاحية'],
  ['Metrópoli', 'مدينة كبرى'], ['Ciudad inteligente', 'مدينة ذكية']
], [
  ['التحضر يزداد.', 'La urbanización aumenta.'],
  ['الازدحام مشكلة.', 'La congestión es un problema.'],
  ['المساحات الخضراء مهمة.', 'Las zonas verdes son importantes.'],
  ['المدن الذكية هي المستقبل.', 'Las ciudades inteligentes son el futuro.']
], [
  ['La ___ es un problema.', ['congestión', 'vivienda', 'metrópoli'], 'congestión', 'الازدحام.'],
  ['Las ciudades ___ son el futuro.', ['inteligentes', 'verdes', 'periféricas'], 'inteligentes', 'ذكية.'],
  ['"infraestructura" significa:', ['بنية تحتية', 'إسكان', 'نقل'], 'بنية تحتية', 'بنية تحتية.'],
  ['"metrópoli" significa:', ['مدينة كبرى', 'ضاحية', 'مدينة ذكية'], 'مدينة كبرى', 'مدينة كبرى.']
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
  ['Necesito un ___ para entrar en el país.', ['visado', 'recuerdo', 'itinerario'], 'visado', 'تأشيرة.'],
  ['El ___ es bueno.', ['alojamiento', 'recuerdo', 'visado'], 'alojamiento', 'الإقامة.'],
  ['"excursión" significa:', ['رحلة قصيرة', 'وجهة', 'إقامة'], 'رحلة قصيرة', 'رحلة قصيرة.'],
  ['"aduana" significa:', ['جمارك', 'تأشيرة', 'تذكار'], 'جمارك', 'جمارك.']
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
  ['La ___ italiana es deliciosa.', ['cocina', 'postre', 'bebida'], 'cocina', 'المطبخ.'],
  ['El plato ___ es delicioso.', ['principal', 'gourmet', 'vegano'], 'principal', 'رئيسي.'],
  ['"gourmet" significa:', ['ذواقة', 'نباتي', 'عضوي'], 'ذواقة', 'ذواقة.'],
  ['"ecológico" (alimento) significa:', ['عضوي', 'نباتي', 'توابل'], 'عضوي', 'عضوي.']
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
  ['El equipo se ___.', ['clasificó', 'eliminó', 'arbitró'], 'clasificó', 'تأهل.'],
  ['El ___ es importante.', ['patrocinio', 'árbitro', 'espectador'], 'patrocinio', 'الرعاية.'],
  ['"eliminar" significa:', ['يستبعد', 'يتأهل', 'يفوز'], 'يستبعد', 'يستبعد.'],
  ['"respaldo" significa:', ['تأييد', 'رعاية', 'أداء'], 'تأييد', 'تأييد.']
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
  ['La ___ toca.', ['orquesta', 'coreografía', 'audición'], 'orquesta', 'الأوركسترا.'],
  ['El ___ es mañana.', ['ensayo', 'aplauso', 'escenario'], 'ensayo', 'البروفة.'],
  ['"compositor" significa:', ['ملحن', 'قائد', 'مؤلف'], 'ملحن', 'ملحن.'],
  ['"audición" (prueba) significa:', ['اختبار أداء', 'بروفة', 'تصفيق'], 'اختبار أداء', 'اختبار أداء.']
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
  ['Soy estudiante de ___.', ['posgrado', 'facultad', 'beca'], 'posgrado', 'دراسات عليا.'],
  ['Escribo una ___.', ['tesis', 'facultad', 'beca'], 'tesis', 'أطروحة.'],
  ['"tesina" significa:', ['رسالة', 'أطروحة', 'ندوة'], 'رسالة', 'رسالة.'],
  ['"plan de estudios" significa:', ['منهج', 'محاضرة', 'كلية'], 'منهج', 'منهج.']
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
  ['Llevo a cabo una ___.', ['investigación', 'análisis', 'cita'], 'investigación', 'بحث.'],
  ['La ___ es rigurosa.', ['metodología', 'cita', 'publicación'], 'metodología', 'المنهجية.'],
  ['"hipótesis" significa:', ['فرضية', 'تجربة', 'بيانات'], 'فرضية', 'فرضية.'],
  ['"cita" (bibliográfica) significa:', ['اقتباس', 'نشر', 'تحليل'], 'اقتباس', 'اقتباس.']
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
  ['El ___ es importante.', ['liderazgo', 'delegar', 'visión'], 'liderazgo', 'القيادة.'],
  ['La ___ es clara.', ['estrategia', 'rendición', 'eficiencia'], 'estrategia', 'الاستراتيجية.'],
  ['"delegar" significa:', ['يفوّض', 'يقود', 'يحفّز'], 'يفوّض', 'يفوّض.'],
  ['"rendición de cuentas" significa:', ['مساءلة', 'شفافية', 'كفاءة'], 'مساءلة', 'مساءلة.']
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
  ['Necesitamos un ___.', ['compromiso', 'punto muerto', 'regateo'], 'compromiso', 'حل وسط.'],
  ['Llegamos a un ___.', ['acuerdo', 'concesión', 'regateo'], 'acuerdo', 'اتفاق.'],
  ['"influencia" (poder de presión) significa:', ['نفوذ', 'تنازل', 'توافق'], 'نفوذ', 'نفوذ.'],
  ['"punto muerto" significa:', ['جمود', 'اتفاق', 'تنازل'], 'جمود', 'جمود.']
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
  ['El proyecto alcanzó un ___.', ['hito', 'alcance', 'presupuesto'], 'hito', 'مرحلة.'],
  ['El ___ es limitado.', ['presupuesto', 'riesgo', 'alcance'], 'presupuesto', 'الميزانية.'],
  ['"parte interesada" significa:', ['صاحب مصلحة', 'مدير', 'عميل'], 'صاحب مصلحة', 'صاحب مصلحة.'],
  ['"entregable" significa:', ['مخرج', 'جدول', 'مورد'], 'مخرج', 'مخرج.']
]),

L(64, 'Vocabulario: emprendimiento social', [
  ['Empresa social', 'مؤسسة اجتماعية'], ['Impacto', 'أثر'], ['Misión', 'مهمة'], ['Sostenibilidad', 'استدامة'],
  ['Innovación', 'ابتكار'], ['Sin ánimo de lucro', 'غير ربحي'], ['Financiación', 'تمويل'], ['Voluntario', 'متطوع'],
  ['Comunidad', 'مجتمع محلي'], ['Empoderamiento', 'تمكين']
], [
  ['المؤسسة الاجتماعية تسعى إلى التغيير.', 'La empresa social busca el cambio.'],
  ['الأثر الاجتماعي مهم.', 'El impacto social es importante.'],
  ['الاستدامة أساسية.', 'La sostenibilidad es fundamental.'],
  ['التمكين المجتمعي ضروري.', 'El empoderamiento comunitario es esencial.']
], [
  ['La empresa social busca generar ___.', ['impacto', 'lucro', 'riesgo'], 'impacto', 'أثر.'],
  ['La ___ es fundamental.', ['sostenibilidad', 'misión', 'financiación'], 'sostenibilidad', 'الاستدامة.'],
  ['"empresa social" significa:', ['مؤسسة اجتماعية', 'شركة تجارية', 'منظمة حكومية'], 'مؤسسة اجتماعية', 'مؤسسة اجتماعية.'],
  ['"empoderamiento" significa:', ['تمكين', 'تمويل', 'مهمة'], 'تمكين', 'تمكين.']
]),

L(65, 'Vocabulario: responsabilidad social corporativa', [
  ['RSC', 'مسؤولية اجتماعية للشركات'], ['Informe de sostenibilidad', 'تقرير استدامة'], ['Filantropía', 'عمل خيري'], ['Ética', 'أخلاقيات'],
  ['Transparencia', 'شفافية'], ['Comercio justo', 'تجارة عادلة'], ['Participación comunitaria', 'مشاركة مجتمعية'], ['Neutro en carbono', 'محايد كربونياً'],
  ['Gestión de residuos', 'إدارة النفايات'], ['Abastecimiento ético', 'توريد أخلاقي']
], [
  ['الشركة ملتزمة بالمسؤولية الاجتماعية.', 'La empresa está comprometida con la RSC.'],
  ['الشفافية مهمة.', 'La transparencia es importante.'],
  ['التجارة العادلة تدعم المزارعين.', 'El comercio justo apoya a los agricultores.'],
  ['الشركة محايدة كربونياً.', 'La empresa es neutra en carbono.']
], [
  ['La empresa está comprometida con la ___.', ['RSC', 'filantropía', 'ética'], 'RSC', 'المسؤولية الاجتماعية.'],
  ['El ___ justo apoya a los agricultores.', ['comercio', 'abastecimiento', 'informe'], 'comercio', 'التجارة العادلة.'],
  ['"filantropía" significa:', ['عمل خيري', 'شفافية', 'أخلاقيات'], 'عمل خيري', 'عمل خيري.'],
  ['"neutro en carbono" significa:', ['محايد كربونياً', 'ملوث', 'مستدام'], 'محايد كربونياً', 'محايد كربونياً.']
])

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
  ['La ___ digital es importante.', ['transformación', 'reforma', 'resiliencia'], 'transformación', 'تحول.'],
  ['La ___ es la clave del éxito.', ['resiliencia', 'revolución', 'disrupción'], 'resiliencia', 'مرونة.'],
  ['"cambio de paradigma" significa:', ['تحول جذري', 'إصلاح', 'تقدم'], 'تحول جذري', 'تحول جذري.'],
  ['"disrupción" significa:', ['ابتكار مزعزع', 'استقرار', 'تطور'], 'ابتكار مزعزع', 'إرباك.']
]),

L(67, 'Vocabulario: crisis y gestión', [
  ['Crisis', 'أزمة'], ['Emergencia', 'طارئ'], ['Plan de contingencia', 'خطة طوارئ'], ['Resiliencia', 'مرونة'],
  ['Mitigar', 'يخفف'], ['Evaluación de riesgos', 'تقييم المخاطر'], ['Respuesta', 'استجابة'], ['Recuperación', 'تعافٍ'],
  ['Preparación', 'جاهزية'], ['Coordinación', 'تنسيق']
], [
  ['نواجه أزمة.', 'Enfrentamos una crisis.'],
  ['خطة الطوارئ جاهزة.', 'El plan de contingencia está listo.'],
  ['يجب أن نخفف المخاطر.', 'Debemos mitigar los riesgos.'],
  ['الجاهزية مهمة.', 'La preparación es importante.']
], [
  ['Enfrentamos una ___.', ['crisis', 'respuesta', 'recuperación'], 'crisis', 'أزمة.'],
  ['Debemos ___ los riesgos.', ['mitigar', 'coordinar', 'recuperar'], 'mitigar', 'يخفف.'],
  ['"plan de contingencia" significa:', ['خطة طوارئ', 'خطة عمل', 'استجابة'], 'خطة طوارئ', 'خطة طوارئ.'],
  ['"preparación" (ante emergencias) significa:', ['جاهزية', 'استجابة', 'تنسيق'], 'جاهزية', 'جاهزية.']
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
  ['Sé claro y ___.', ['conciso', 'empatía', 'asertivo'], 'conciso', 'موجز.'],
  ['"empatía" significa:', ['تعاطف', 'وضوح', 'حزم'], 'تعاطف', 'تعاطف.'],
  ['"asertivo" significa:', ['حازم', 'عدواني', 'سلبي'], 'حازم', 'حازم.']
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
  ['La ___ es una habilidad.', ['oratoria', 'diapositiva', 'estructura'], 'oratoria', 'الخطابة.'],
  ['El ___ corporal es importante.', ['lenguaje', 'público', 'ensayo'], 'lenguaje', 'لغة الجسد.'],
  ['"público" (audiencia) significa:', ['جمهور', 'خطابة', 'عرض'], 'جمهور', 'جمهور.'],
  ['"captar" (la atención) significa:', ['يجذب', 'يقنع', 'يتدرب'], 'يجذب', 'يجذب.']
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
  ['Escribo un ___.', ['ensayo', 'argumento', 'plagio'], 'ensayo', 'مقال.'],
  ['El ___ es sólido.', ['argumento', 'ensayo', 'plagio'], 'argumento', 'حجة.'],
  ['"plagio" significa:', ['انتحال', 'اقتباس', 'إعادة صياغة'], 'انتحال', 'انتحال.'],
  ['"paráfrasis" significa:', ['إعادة صياغة', 'اقتباس', 'نقد'], 'إعادة صياغة', 'إعادة صياغة.']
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
  ['___ mi punto de vista, esto es correcto.', ['Desde', 'En', 'Por'], 'Desde', 'desde mi punto de vista.'],
  ['Estoy ___ de que tienes razón.', ['convencido', 'convencer', 'convencía'], 'convencido', 'اسم المفعول.'],
  ['"en lo que a mí respecta" significa:', ['بقدر ما يخصني', 'في رأيي', 'لا شك'], 'بقدر ما يخصني', 'بقدر ما يخصني.'],
  ['"no cabe duda de que" significa:', ['لا شك أن', 'ربما', 'لا أعتقد'], 'لا شك أن', 'لا شك.']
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
  ['Estoy totalmente de ___.', ['acuerdo', 'razón', 'opinión'], 'acuerdo', 'estar de acuerdo.'],
  ['___ lo contrario.', ['Al', 'En', 'Por'], 'Al', 'al contrario.'],
  ['"tomo nota de tu punto" significa:', ['أفهم وجهة نظرك', 'لا أوافق', 'أوافق'], 'أفهم وجهة نظرك', 'أفهم وجهة نظرك.'],
  ['"permíteme discrepar" significa:', ['اسمح لي أن أختلف', 'أوافق', 'لا أعرف'], 'اسمح لي أن أختلف', 'أختلف.']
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
  ['"además" significa:', ['بالإضافة', 'أخيراً', 'أولاً'], 'بالإضافة', 'بالإضافة.'],
  ['"en resumen" significa:', ['خلاصة القول', 'للبدء', 'أخيراً'], 'خلاصة القول', 'خلاصة القول.']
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
  ['Lo que quiero ___ es que no estoy de acuerdo.', ['decir', 'hablar', 'pensar'], 'decir', 'lo que quiero decir.'],
  ['___ decir, está equivocado.', ['Es', 'Eso', 'Esto'], 'Es', 'es decir.'],
  ['"para aclarar" significa:', ['للتوضيح', 'بعبارة أخرى', 'أساساً'], 'للتوضيح', 'للتوضيح.'],
  ['"en esencia" significa:', ['جوهرياً', 'ببساطة', 'للتوضيح'], 'جوهرياً', 'جوهرياً.']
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
  ['___ con el perro.', ['Cuidado', 'Asegúrate', 'Evita'], 'Cuidado', 'cuidado con.'],
  ['Asegúrate ___ cerrar la puerta.', ['de', 'a', 'en'], 'de', 'asegurarse de.'],
  ['"ojo" (aviso) significa:', ['احذر', 'تأكد', 'تجنب'], 'احذر', 'احذر.'],
  ['"garantizar" significa:', ['يضمن', 'يحذر', 'يتجنب'], 'يضمن', 'يضمن.']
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
  ['Quiero presentar una ___.', ['queja', 'disculpa', 'medida'], 'queja', 'شكوى.'],
  ['Vamos a ___ el asunto.', ['investigar', 'quejarse', 'compensar'], 'investigar', 'يحقق.'],
  ['"compensar" significa:', ['يعوّض', 'يعتذر', 'يحل'], 'يعوّض', 'يعوّض.'],
  ['"dar seguimiento" significa:', ['يتابع', 'يعالج', 'يشتكي'], 'يتابع', 'يتابع.']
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
  ['Quiero ___ el sueldo.', ['negociar', 'proponer', 'conceder'], 'negociar', 'أتفاوض.'],
  ['Soy ___ con la fecha.', ['flexible', 'firme', 'contraoferta'], 'flexible', 'مرن.'],
  ['"contrapartida" significa:', ['مقايضة', 'تنازل', 'اقتراح'], 'مقايضة', 'مقايضة.'],
  ['"llegar a un punto medio" significa:', ['يلتقي في المنتصف', 'يرفض', 'يوافق كلياً'], 'يلتقي في المنتصف', 'يلتقي في المنتصف.']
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
  ['¿Cuáles son tus puntos ___?', ['fuertes', 'altos', 'duros'], 'fuertes', 'نقاط قوة.'],
  ['"iniciativa" significa:', ['مبادرة', 'تكيف', 'قيادة'], 'مبادرة', 'مبادرة.'],
  ['"adaptabilidad" significa:', ['تكيف', 'مبادرة', 'حل مشكلات'], 'تكيف', 'تكيف.']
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
  ['Le escribo ___ solicitar información.', ['para', 'por', 'de'], 'para', 'le escribo para.'],
  ['Quedo a la ___ de su respuesta.', ['espera', 'esperar', 'esperando'], 'espera', 'quedo a la espera.'],
  ['"en relación con" significa:', ['بخصوص', 'بعد', 'قبل'], 'بخصوص', 'بخصوص.'],
  ['"adjunto" (en un correo) significa:', ['مرفق', 'مفقود', 'مكتوب'], 'مرفق', 'مرفق.']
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
  ['El ___ del relato es triste.', ['tono', 'símil', 'tema'], 'tono', 'نبرة.'],
  ['El ___ compara usando "como".', ['símil', 'tema', 'tono'], 'símil', 'تشبيه.'],
  ['"personificación" significa:', ['تجسيد', 'تشبيه', 'صور'], 'تجسيد', 'تجسيد.'],
  ['"imágenes" (literarias) significa:', ['صور بلاغية', 'نبرة', 'موضوع'], 'صور بلاغية', 'صور بلاغية.']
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
  ['___ el texto en un párrafo.', ['Resume', 'Resumen', 'Resumo'], 'Resume', 'أمر: لخّص.'],
  ['En ___ palabras, tuvimos éxito.', ['pocas', 'muchas', 'otras'], 'pocas', 'باختصار.'],
  ['"conciso" significa:', ['موجز', 'طويل', 'معقد'], 'موجز', 'موجز.'],
  ['"condensar" significa:', ['يكثف', 'يطيل', 'ينسخ'], 'يكثف', 'يكثف.']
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
  ['El pensamiento ___ es importante.', ['crítico', 'lógico', 'sesgado'], 'crítico', 'ناقد.'],
  ['Necesitamos ___ el problema.', ['analizar', 'supuesto', 'concluir'], 'analizar', 'يحلل.'],
  ['"supuesto" significa:', ['افتراض', 'دليل', 'تحيز'], 'افتراض', 'افتراض.'],
  ['"sesgo" significa:', ['تحيز', 'منطق', 'حجة'], 'تحيز', 'تحيز.']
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
  ['Necesitamos un nuevo ___.', ['enfoque', 'resultado', 'solución'], 'enfoque', 'نهج.'],
  ['Hagamos una ___ de ideas.', ['lluvia', 'tormenta', 'nube'], 'lluvia', 'عصف ذهني.'],
  ['"implementar" significa:', ['ينفذ', 'يحلل', 'يقيّم'], 'ينفذ', 'ينفذ.'],
  ['"resultado" significa:', ['نتيجة', 'حل', 'استراتيجية'], 'نتيجة', 'نتيجة.']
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
  ['"sinergia" significa:', ['تآزر', 'تعاون', 'تنسيق'], 'تآزر', 'تآزر.'],
  ['"consenso" significa:', ['توافق', 'تعاون', 'تنسيق'], 'توافق', 'توافق.']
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
  ['La gestión del ___ es importante.', ['tiempo', 'horario', 'plazo'], 'tiempo', 'الوقت.'],
  ['No ___ (dejar para después).', ['procrastines', 'multitarea', 'concentres'], 'procrastines', 'لا تؤجل.'],
  ['"multitarea" significa:', ['تعدد المهام', 'تركيز', 'تأجيل'], 'تعدد المهام', 'تعدد المهام.'],
  ['"distracción" significa:', ['تشتت', 'تركيز', 'جدول'], 'تشتت', 'تشتت.']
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
  ['Sopesamos las ___.', ['opciones', 'consecuencias', 'riesgos'], 'opciones', 'الخيارات.'],
  ['Consideramos los pros y los ___.', ['contras', 'riesgos', 'opciones'], 'contras', 'السلبيات.'],
  ['"intuición" significa:', ['حدس', 'عقل', 'تفكير'], 'حدس', 'حدس.'],
  ['"consecuencia" significa:', ['نتيجة', 'خيار', 'مخاطرة'], 'نتيجة', 'نتيجة.']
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
  ['Desarrollamos un ___.', ['prototipo', 'avance', 'experimento'], 'prototipo', 'نموذج أولي.'],
  ['"avance" (descubrimiento importante) significa:', ['اختراق', 'ابتكار', 'إبداع'], 'اختراق', 'اختراق.'],
  ['"novedoso" significa:', ['جديد', 'أصلي', 'قديم'], 'جديد', 'جديد.']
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
  ['Tenemos una ___.', ['estrategia', 'visión', 'previsión'], 'estrategia', 'استراتيجية.'],
  ['Necesitamos un plan de ___.', ['acción', 'visión', 'meta'], 'acción', 'خطة عمل.'],
  ['"KPI" significa:', ['مؤشر أداء', 'هدف', 'مرحلة'], 'مؤشر أداء', 'مؤشر أداء.'],
  ['"previsión" significa:', ['توقع', 'مهمة', 'رؤية'], 'توقع', 'توقع.']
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
  ['Tengo una ___ de desempeño.', ['evaluación', 'meta', 'logro'], 'evaluación', 'تقييم.'],
  ['Necesito retroalimentación ___.', ['constructiva', 'constructivo', 'construir'], 'constructiva', 'تطابق مع المؤنث.'],
  ['"logro" significa:', ['إنجاز', 'هدف', 'تقييم'], 'إنجاز', 'إنجاز.'],
  ['"áreas de mejora" significa:', ['مجالات تحسين', 'نقاط قوة', 'أهداف'], 'مجالات تحسين', 'مجالات تحسين.']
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
  ['El desarrollo ___ es importante.', ['profesional', 'formación', 'habilidad'], 'profesional', 'مهني.'],
  ['Quiero un ___ (subir de puesto).', ['ascenso', 'mentor', 'certificado'], 'ascenso', 'ترقية.'],
  ['"red de contactos" significa:', ['شبكة علاقات', 'تدريب', 'توجيه'], 'شبكة علاقات', 'شبكة علاقات.'],
  ['"pericia" significa:', ['خبرة', 'مهارة', 'شهادة'], 'خبرة', 'خبرة.']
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
  ['La situación fue ___.', ['incómoda', 'reservada', 'diplomática'], 'incómoda', 'محرج.'],
  ['La ___ son las normas de conducta social.', ['etiqueta', 'cumplido', 'conversación'], 'etiqueta', 'آداب السلوك.'],
  ['"choque cultural" significa:', ['صدمة ثقافية', 'آداب', 'لباقة'], 'صدمة ثقافية', 'صدمة ثقافية.'],
  ['"conversación trivial" significa:', ['حديث جانبي', 'محادثة رسمية', 'خطاب'], 'حديث جانبي', 'حديث جانبي.']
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
  ['Nosotros ___ obstáculos.', ['superamos', 'desafiamos', 'contratiempos'], 'superamos', 'نتغلب.'],
  ['La ___ ayuda.', ['resiliencia', 'perspectiva', 'contratiempo'], 'resiliencia', 'المرونة.'],
  ['"perseverancia" significa:', ['مثابرة', 'مرونة', 'انتكاسة'], 'مثابرة', 'مثابرة.'],
  ['"mentalidad" significa:', ['عقلية', 'منظور', 'مرونة'], 'عقلية', 'عقلية.']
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
  ['Sé cómo te ___.', ['sientes', 'sientas', 'sentías'], 'sientes', 'مضارع.'],
  ['"empatía" significa:', ['تعاطف', 'رحمة', 'تضامن'], 'تعاطف', 'تعاطف.'],
  ['"pésame" significa:', ['تعازٍ', 'تهانٍ', 'تحيات'], 'تعازٍ', 'تعازٍ.']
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
  ['Te ___.', ['animo', 'animar', 'animado'], 'animo', 'أشجعك.'],
  ['No te ___.', ['rindas', 'rindes', 'rendir'], 'rindas', 'أمر منفي.'],
  ['"inspirar" significa:', ['يلهم', 'يشجّع', 'يحفّز'], 'يلهم', 'يلهم.'],
  ['"creer en" significa:', ['يؤمن بـ', 'يشجّع', 'يدعم'], 'يؤمن بـ', 'يؤمن بـ.']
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
  ['Las ___ son vívidas.', ['imágenes', 'metáforas', 'atmósferas'], 'imágenes', 'الصور.'],
  ['"evocador" significa:', ['مثير للذكريات', 'دقيق', 'حيوي'], 'مثير للذكريات', 'مثير للذكريات.'],
  ['"sensorial" significa:', ['حسي', 'دقيق', 'حيوي'], 'حسي', 'حسي.']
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
  ['El análisis ___ es útil.', ['literario', 'tono', 'contexto'], 'literario', 'أدبي.'],
  ['El ___ es importante.', ['contexto', 'análisis', 'estilo'], 'contexto', 'السياق.'],
  ['"interpretación" significa:', ['تفسير', 'تحليل', 'نقد'], 'تفسير', 'تفسير.'],
  ['"voz narrativa" significa:', ['صوت سردي', 'أسلوب', 'نبرة'], 'صوت سردي', 'صوت سردي.']
]),

L(97, 'Repaso: tiempos avanzados', [
  ['Pretérito perfecto', 'الماضي القريب التام'], ['Pluscuamperfecto', 'الماضي البعيد'], ['Futuro perfecto', 'المستقبل التام'], ['Condicional compuesto', 'الشرطي التام'],
  ['Imperfecto de subjuntivo', 'الماضي الناقص الشرطي'], ['Pluscuamperfecto de subjuntivo', 'الماضي التام الشرطي'], ['Estilo indirecto', 'كلام منقول'], ['Pasiva', 'مبني للمجهول'],
  ['Gerundio', 'المصدر الحالي'], ['Perífrasis', 'أفعال مركبة']
], [
  ['أعمل منذ الصباح.', 'He estado trabajando desde la mañana.'],
  ['كان قد أنهى العمل قبل أن أصل.', 'Ya había terminado el trabajo antes de que llegara.'],
  ['بحلول الغد سأكون قد انتهيت.', 'Para mañana habré terminado.'],
  ['لو درست لكنت نجحت.', 'Si hubiera estudiado, habría aprobado.']
], [
  ['He estado ___ desde la mañana.', ['trabajando', 'trabajar', 'trabajado'], 'trabajando', 'estar + gerundio.'],
  ['Ya había ___ el trabajo.', ['terminado', 'terminar', 'terminando'], 'terminado', 'pluscuamperfecto.'],
  ['Si hubiera estudiado, ___ aprobado.', ['habría', 'había', 'habré'], 'habría', 'شرط غير واقعي ماضٍ.'],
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
  ['La ___ es la capacidad de recuperarse de las dificultades.', ['resiliencia', 'transparencia', 'diversidad'], 'resiliencia', 'مرونة.'],
  ['La ___ consiste en crear algo nuevo.', ['innovación', 'inclusión', 'transparencia'], 'innovación', 'ابتكار.'],
  ['"rendición de cuentas" significa:', ['مساءلة', 'شفافية', 'تمكين'], 'مساءلة', 'مساءلة.'],
  ['"inclusión" significa:', ['شمول', 'تنوع', 'تمكين'], 'شمول', 'شمول.']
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
  ['La ___ activa es la clave.', ['escucha', 'negociación', 'empatía'], 'escucha', 'إنصات.'],
  ['Hablar con ___ es decir las cosas de forma clara.', ['claridad', 'empatía', 'asertividad'], 'claridad', 'وضوح.'],
  ['"asertividad" significa:', ['حزم', 'تعاطف', 'وضوح'], 'حزم', 'حزم.'],
  ['"oratoria" significa:', ['خطابة', 'كتابة', 'إقناع'], 'خطابة', 'خطابة.']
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
  ['Quiero mejorar mi ___.', ['fluidez', 'progreso', 'logro'], 'fluidez', 'طلاقة.'],
  ['Mi ___ es claro.', ['progreso', 'fluidez', 'confianza'], 'progreso', 'تقدم.'],
  ['"precisión" significa:', ['دقة', 'طلاقة', 'فهم'], 'دقة', 'دقة.'],
  ['"comprensión" significa:', ['فهم', 'إنجاز', 'حافز'], 'فهم', 'فهم.']
])

);

/* ===== فحص السلامة ===== */
(function validateB2ES() {
  const lessons = window.LESSONS_B2_ES;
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
    console.error('B2-ES validation errors:', errors);
  } else {
    console.log('B2-ES loaded successfully: 100 lessons.');
  }
})();

})();

