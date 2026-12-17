(function () {
'use strict';

window.LESSONS_ES_A2 = [];

const L = (n, t, w, s, c) => ({
  id: 'es-a2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_ES_A2.push(

L(1, 'الماضي المستمر (Pretérito imperfecto)', [
  ['Estaba haciendo', 'كان يفعل'], ['Estaban haciendo', 'كانوا يفعلون'], ['Mientras', 'بينما'], ['Cuando', 'عندما'],
  ['En ese momento', 'في ذلك الوقت'], ['Ayer a las 5', 'أمس الساعة 5'], ['Durmiendo', 'نائم'], ['Estudiando', 'يدرس']
], [
  ['كنت أدرس عندما اتصلت.', 'Estaba estudiando cuando llamaste.'],
  ['كانوا يلعبون في الحديقة.', 'Estaban jugando en el jardín.'],
  ['بينما كنت أطبخ رنّ الهاتف.', 'Mientras cocinaba, sonó el teléfono.'],
  ['ماذا كنت تفعل في ذلك الوقت؟', '¿Qué estabas haciendo en ese momento?']
], [
  ['Yo ___ la tele cuando él llegó.', ['estaba viendo', 'vi', 'veo'], 'estaba viendo', 'حدث مستمر في الماضي = estaba + gerundio.'],
  ['Ellos ___ al fútbol ayer a las 5.', ['estaban jugando', 'jugaron', 'juegan'], 'estaban jugando', 'مع ellos نستخدم estaban + gerundio.'],
  ['Pretérito imperfecto describes:', ['حدث مستمر في الماضي', 'عادة حالية', 'مستقبل'], 'حدث مستمر في الماضي', 'وصف حدث مستمر في الماضي.'],
  ['"Mientras" is usually followed by:', ['الماضي المستمر', 'المضارع', 'المستقبل'], 'الماضي المستمر', 'Mientras + imperfecto عادة.']
]),

L(2, 'الماضي المستمر مقابل الماضي البسيط', [
  ['Mientras', 'بينما'], ['Cuando', 'عندما'], ['Interrumpió', 'قاطع'], ['Empezó', 'بدأ'],
  ['Sonó', 'رنّ'], ['Caminando', 'يمشي'], ['Cenando', 'يتعشون'], ['De repente', 'فجأة']
], [
  ['بينما كنت أمشي، بدأت تمطر.', 'Mientras caminaba, empezó a llover.'],
  ['عندما وصلتُ، كانوا يتعشون.', 'Cuando llegué, estaban cenando.'],
  ['كنت أستحم عندما رنّ الهاتف.', 'Me estaba duchando cuando sonó el teléfono.'],
  ['ماذا حدث بينما كنت نائماً؟', '¿Qué pasó mientras dormías?']
], [
  ['Mientras ___ la cena, ella llamó.', ['preparaba', 'preparé', 'preparo'], 'preparaba', 'Mientras + imperfecto.'],
  ['Cuando él llegó, yo ___ la tele.', ['estaba viendo', 'vi', 'veo'], 'estaba viendo', 'حدث مستمر = estaba + gerundio.'],
  ['The shorter action is usually in:', ['pretérito indefinido', 'imperfecto', 'presente'], 'pretérito indefinido', 'الحدث القاطع = الماضي البسيط.'],
  ['"De repente" often introduces:', ['الحدث القاطع', 'حدث مستمر', 'عادة'], 'الحدث القاطع', 'De repente للحدث المفاجئ.']
]),

L(3, 'المضارع التام: alguna vez / nunca', [
  ['Alguna vez', 'أبداً (للسؤال)'], ['Nunca', 'أبداً (للنفي)'], ['Has estado en', 'زرت'], ['Has comido', 'أكلت'],
  ['Has visto', 'رأيت'], ['Has probado', 'جرّبت'], ['Antes', 'من قبل'], ['¿Has... alguna vez?', 'هل سبق لك']
], [
  ['هل زرت لندن من قبل؟', '¿Alguna vez has estado en Londres?'],
  ['لم آكل السوشي من قبل.', 'Nunca he comido sushi.'],
  ['هل جرّبت السباحة؟', '¿Alguna vez has probado nadar?'],
  ['لم أرَ هذا الفيلم من قبل.', 'Nunca he visto esta película antes.']
], [
  ['¿___ has estado en París?', ['Alguna vez', 'Nunca', 'Ya'], 'Alguna vez', 'Alguna vez في السؤال.'],
  ['Nunca he ___ sushi.', ['comido', 'como', 'comeré'], 'comido', 'Participio مع he.'],
  ['"alguna vez" is used in:', ['الأسئلة', 'الإثبات فقط', 'النفي فقط'], 'الأسئلة', 'Alguna vez في الأسئلة.'],
  ['Structure of pretérito perfecto:', ['he/has/ha + participio', 'he + gerundio', 'era + participio'], 'he/has/ha + participio', 'he/has/ha + التصريف الثالث.']
]),

L(4, 'المضارع التام: ya / todavía / acabar de', [
  ['Ya', 'بالفعل'], ['Todavía no', 'ليس بعد'], ['Acabar de', 'للتو'], ['Recientemente', 'مؤخراً'],
  ['Últimamente', 'حديثاً'], ['Aún', 'لا يزال'], ['Terminado', 'انتهى'], ['Llegado', 'وصل']
], [
  ['وصلتُ للتو.', 'Acabo de llegar.'],
  ['انتهيت من واجبي بالفعل.', 'Ya he terminado mis deberes.'],
  ['لم ينتهِ بعد.', 'Todavía no ha terminado.'],
  ['هل وصلت بعد؟', '¿Ya has llegado?']
], [
  ['He ___ terminado.', ['ya', 'todavía', 'alguna vez'], 'ya', 'Ya = بالفعل.'],
  ['___ no ha llegado.', ['Todavía', 'Ya', 'Nunca'], 'Todavía', 'Todavía no = ليس بعد.'],
  ['¿___ has comido?', ['Ya', 'Todavía', 'Nunca'], 'Ya', 'Ya في السؤال = هل ... بعد.'],
  ['"acabar de" means:', ['للتو', 'غداً', 'أمس'], 'للتو', 'Acabar de + مصدر = للتو.']
]),

L(5, 'المضارع التام: por / desde', [
  ['Por', 'لمدة'], ['Desde', 'منذ'], ['Años', 'سنوات'], ['Meses', 'أشهر'],
  ['Hace', 'مضى'], ['Conocido', 'عرف'], ['Vivido', 'عاش'], ['Trabajado', 'عمل']
], [
  ['أعيش هنا منذ 2010.', 'Vivo aquí desde 2010.'],
  ['أعمل هناك لمدة خمس سنوات.', 'He trabajado allí durante cinco años.'],
  ['أعرفه منذ الطفولة.', 'Lo conozco desde la infancia.'],
  ['هل تعيش هنا منذ وقت طويل؟', '¿Vives aquí desde hace mucho tiempo?']
], [
  ['Vivo aquí ___ 2015.', ['desde', 'por', 'hace'], 'desde', 'Desde مع نقطة زمنية.'],
  ['He trabajado aquí ___ 3 años.', ['durante', 'desde', 'hace'], 'durante', 'Durante مع فترة زمنية.'],
  ['"desde" is used with:', ['نقطة زمنية', 'فترة زمنية', 'عدد'], 'نقطة زمنية', 'Desde + نقطة بداية.'],
  ['"hace" + time means:', ['منذ', 'خلال', 'قبل'], 'منذ', 'Hace + فترة = منذ.']
]),

L(6, 'المضارع التام مقابل الماضي البسيط', [
  ['Ya', 'بالفعل'], ['Ayer', 'أمس'], ['El año pasado', 'العام الماضي'], ['Alguna vez', 'أبداً'],
  ['Nunca', 'أبداً'], ['Recientemente', 'مؤخراً'], ['Hace', 'مضى'], ['Experiencia', 'خبرة']
], [
  ['زرت لندن العام الماضي.', 'Visité Londres el año pasado.'],
  ['لقد زرت لندن مرتين.', 'He visitado Londres dos veces.'],
  ['أكلت منذ ساعة.', 'Comí hace una hora.'],
  ['هل أكلت منذ قليل؟', '¿Has comido recientemente?']
], [
  ['___ Londres el año pasado.', ['Visité', 'He visitado', 'Visito'], 'Visité', 'زمن محدد → pretérito indefinido.'],
  ['___ Londres dos veces.', ['He visitado', 'Visité', 'Visito'], 'He visitado', 'تجربة غير محددة → pretérito perfecto.'],
  ['Pretérito perfecto is used with:', ['وقت غير محدد', 'ayer', 'la semana pasada'], 'وقت غير محدد', 'مع وقت غير محدد.'],
  ['Pretérito indefinido is used with:', ['وقت محدد في الماضي', 'alguna vez', 'nunca'], 'وقت محدد في الماضي', 'مع وقت محدد.']
]),

L(7, 'المستقبل البسيط (Futuro simple)', [
  ['Hablaré', 'سأتحدث'], ['Comerás', 'ستأكل'], ['Vivirá', 'سيعيش'], ['Iremos', 'سنذهب'],
  ['Podréis', 'ستستطيعون'], ['Serán', 'سيكونون'], ['Mañana', 'غداً'], ['Pronto', 'قريباً']
], [
  ['سأتحدث معه غداً.', 'Hablaré con él mañana.'],
  ['ستأكل في المطعم.', 'Comerás en el restaurante.'],
  ['سيعيش في مدريد.', 'Vivirá en Madrid.'],
  ['سنذهب إلى الحفلة.', 'Iremos a la fiesta.']
], [
  ['Yo ___ al cine mañana.', ['iré', 'voy', 'iba'], 'iré', 'Futuro simple = iré.'],
  ['Ella ___ sus deberes.', ['terminará', 'termina', 'terminaba'], 'terminará', 'Terminar → terminará.'],
  ['Futuro simple of "hablar":', ['hablaré', 'hablo', 'hablaba'], 'hablaré', 'Hablar → hablaré.'],
  ['"Mañana" indicates:', ['futuro', 'pasado', 'presente'], 'futuro', 'كلمة زمن المستقبل.']
]),

L(8, 'المستقبل القريب (Ir a + infinitivo)', [
  ['Voy a', 'سوف (أنا)'], ['Vas a', 'سوف (أنت)'], ['Va a', 'سوف (هو)'], ['Vamos a', 'سوف (نحن)'],
  ['Vais a', 'سوف (أنتم)'], ['Van a', 'سوف (هم)'], ['Esta noche', 'الليلة'], ['Mañana', 'غداً']
], [
  ['سأسافر غداً.', 'Voy a viajar mañana.'],
  ['هي ستدرس الليلة.', 'Ella va a estudiar esta noche.'],
  ['نحن سنأكل الآن.', 'Vamos a comer ahora.'],
  ['هل ستأتي معنا؟', '¿Vas a venir con nosotros?']
], [
  ['Yo ___ viajar mañana.', ['voy', 'iré', 'soy'], 'voy', 'Futuro próximo = ir + infinitivo.'],
  ['Ella ___ estudiar.', ['va', 'irá', 'es'], 'va', 'Ella + va.'],
  ['Futuro próximo =', ['ir + infinitivo', 'tener + participio', 'ser + infinitivo'], 'ir + infinitivo', 'ir + مصدر.'],
  ['"Voy a" expresses:', ['proche futur', 'pasado', 'hábito'], 'proche futur', 'مستقبل قريب.']
]),

L(9, 'المستقبل مع المضارع المستمر (ترتيبات)', [
  ['Reunión', 'اجتماع'], ['Arreglo', 'ترتيب'], ['Cita', 'موعد'], ['Mañana', 'غداً'],
  ['Esta noche', 'الليلة'], ['Próxima semana', 'الأسبوع القادم'], ['Vuelo', 'رحلة'], ['Cena', 'عشاء']
], [
  ['ألتقي أحمد غداً.', 'Me veo con Ahmed mañana.'],
  ['نحن نتناول العشاء الليلة.', 'Cenamos esta noche.'],
  ['موعدي عند الطبيب غداً.', 'Veo al médico mañana.'],
  ['ماذا تفعل غداً مساءً؟', '¿Qué haces mañana por la tarde?']
], [
  ['___ a mi amigo mañana.', ['Veo', 'Veré', 'Vi'], 'Veo', 'ترتيب مؤكد → مضارع.'],
  ['___ la cena esta noche.', ['Tenemos', 'Tendremos', 'Tuvimos'], 'Tenemos', 'ترتيب مسبق.'],
  ['Present continuous for future shows:', ['ترتيبات مؤكدة', 'توقعات', 'قرار فوري'], 'ترتيبات مؤكدة', 'ترتيبات مؤكدة.'],
  ['We usually use future time words like:', ['mañana / próxima semana', 'ayer', 'hace'], 'mañana / próxima semana', 'كلمات زمن المستقبل.']
]),

L(10, 'الشرط الأول (Si + presente → futuro)', [
  ['Si', 'إذا'], ['Futuro', 'سوف'], ['A menos que', 'ما لم'], ['Llover', 'مطر'],
  ['Aprobar', 'ينجح'], ['Examen', 'اختبار'], ['Apurarse', 'يسرع'], ['Tarde', 'متأخر']
], [
  ['إذا أمطرت، سنبقى في المنزل.', 'Si llueve, nos quedaremos en casa.'],
  ['إذا درست، ستنجح.', 'Si estudias, aprobarás.'],
  ['إن لم نسرع، سنتأخر.', 'A menos que nos apuremos, llegaremos tarde.'],
  ['ماذا ستفعل إذا فزت؟', '¿Qué harás si ganas?']
], [
  ['Si ___ mañana, nos quedaremos.', ['llueve', 'lloverá', 'llovía'], 'llueve', 'Si + presente.'],
  ['Si estudias, ___ aprobar.', ['podrás', 'puedes', 'podrías'], 'podrás', 'النتيجة: futuro.'],
  ['First conditional structure:', ['Si + presente + futuro', 'Si + pasado + futuro', 'Si + futuro + futuro'], 'Si + presente + futuro', 'Si + مضارع → مستقبل.'],
  ['"Si" expresses:', ['condición', 'causa', 'objetivo'], 'condición', 'شرط.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_ES_A2.push(

L(11, 'الشرط الصفري (Condicional cero)', [
  ['Si', 'إذا / عندما'], ['Agua', 'ماء'], ['Hervir', 'يغلي'], ['Congelarse', 'يتجمد'],
  ['Hielo', 'جليد'], ['Causar', 'يسبب'], ['Resultado', 'نتيجة'], ['Siempre', 'دائماً']
], [
  ['إذا غلى الماء، يتبخر.', 'Si el agua hierve, se evapora.'],
  ['إذا تجمد الماء، يصبح جليداً.', 'Si el agua se congela, se convierte en hielo.'],
  ['إذا لم أنم جيداً، أشعر بالتعب.', 'Si no duermo bien, me siento cansado.'],
  ['ماذا يحدث إذا سخّنت الجليد؟', '¿Qué pasa si calientas hielo?']
], [
  ['Si calientas hielo, ___.', ['se derrite', 'se derretirá', 'se derritió'], 'se derrite', 'حقيقة عامة = مضارع في الجملتين.'],
  ['Condicional cero structure:', ['Si + presente, presente', 'Si + pasado, condicional', 'Si + futuro, futuro'], 'Si + presente, presente', 'مضارع في الجملتين.'],
  ['Condicional cero expresses:', ['حقائق عامة', 'احتمالات', 'أوامر'], 'حقائق عامة', 'للحقائق العامة.'],
  ['"Si" here means:', ['عندما / كلما', 'ربما', 'لو'], 'عندما / كلما', 'Si هنا = cuando.']
]),

L(12, 'الشرط الثاني (Condicional tipo 2)', [
  ['Sería', 'سيكون'], ['Podría', 'كان يستطيع'], ['Fuera', 'كان'], ['Rico', 'غني'],
  ['Imaginar', 'يتخيل'], ['Desear', 'يتمنى'], ['Soñar', 'يحلم'], ['Ganar', 'يفوز']
], [
  ['لو كنت غنياً، لسافرت حول العالم.', 'Si fuera rico, viajaría por el mundo.'],
  ['لو درست أكثر، ستنجح.', 'Si estudiaras más, aprobarías.'],
  ['ماذا ستفعل إذا فزت باليانصيب؟', '¿Qué harías si ganaras la lotería?'],
  ['أتمنى لو كنت طائراً.', 'Desearía ser un pájaro.']
], [
  ['Si ___ tú, me disculparía.', ['fuera', 'soy', 'seré'], 'fuera', 'Si + imperfecto de subjuntivo → condicional.'],
  ['Si tuviera dinero, ___ viajar.', ['podría', 'puedo', 'podré'], 'podría', 'النتيجة: condicional.'],
  ['Second conditional expresses:', ['مواقف غير واقعية', 'حقائق', 'خطط'], 'مواقف غير واقعية', 'مواقف خيالية.'],
  ['We often use "fuera" instead of:', ['era', 'es', 'será'], 'era', 'Fuera = forma subjuntiva.']
]),

L(13, 'الأفعال الناقصة: deber / debería', [
  ['Debería', 'ينبغي'], ['No debería', 'لا ينبغي'], ['Consejo', 'نصيحة'], ['Descansar', 'يرتاح'],
  ['Médico', 'طبيب'], ['Sano', 'صحي'], ['Fumar', 'يدخن'], ['Dormir', 'ينام']
], [
  ['يجب أن ترتاح.', 'Deberías descansar.'],
  ['لا ينبغي أن تدخن.', 'No deberías fumar.'],
  ['ينبغي أن تأكل أكثر.', 'Deberías comer más.'],
  ['ماذا تنصحني أن أفعل؟', '¿Qué debería hacer?']
], [
  ['___ ver a un médico.', ['Deberías', 'Deberías a', 'Debes que'], 'Deberías', 'Deberías + مصدر.'],
  ['___ fumar aquí.', ['No deberías', 'No debes a', 'No deber'], 'No deberías', 'النفي: no deberías.'],
  ['Deberías is used for:', ['النصيحة', 'القدرة', 'الطلب'], 'النصيحة', 'للنصيحة.'],
  ['After "deberías" we use:', ['المصدر', 'gerundio', 'participio'], 'المصدر', 'Deberías + infinitivo.']
]),

L(14, 'الأفعال الناقصة: quizás / puede que', [
  ['Quizás', 'ربما'], ['Tal vez', 'ربما'], ['Puede que', 'قد'], ['Probablemente', 'على الأرجح'],
  ['Posiblemente', 'ممكن'], ['Seguro', 'مؤكد'], ['Futuro', 'مستقبل'], ['Llover', 'مطر']
], [
  ['قد تمطر غداً.', 'Quizás llueva mañana.'],
  ['ربما أذهب إلى الحفلة.', 'Puede que vaya a la fiesta.'],
  ['قد يكون في المنزل.', 'Puede que esté en casa.'],
  ['ربما نحتاج المزيد من الوقت.', 'Quizás necesitemos más tiempo.']
], [
  ['___ llueva mañana.', ['Quizás', 'Debe', 'Tiene'], 'Quizás', 'Quizás + subjuntivo.'],
  ['___ que venga.', ['Puede', 'Debe', 'Quiere'], 'Puede', 'Puede que + subjuntivo.'],
  ['Quizás/puede que express:', ['احتمال', 'إلزام', 'نصيحة'], 'احتمال', 'للتعبير عن الاحتمال.'],
  ['After "puede que" we use:', ['subjuntivo', 'indicativo', 'infinitivo'], 'subjuntivo', 'Puede que + subjuntivo.']
]),

L(15, 'الأفعال الناقصة: poder (قدرة/طلب مهذب)', [
  ['Podría', 'كان يستطيع / هل يمكن'], ['Podía', 'كان قادراً على'], ['Cortésmente', 'بلطف'], ['Pedir', 'يطلب'],
  ['Ayudar', 'يساعد'], ['Abrir', 'يفتح'], ['Niño', 'طفل'], ['Nadar', 'يسبح']
], [
  ['كان يستطيع السباحة عندما كان طفلاً.', 'Podía nadar cuando era niño.'],
  ['هل يمكنك مساعدتي؟', '¿Podrías ayudarme?'],
  ['هل يمكنك فتح النافذة؟', '¿Podrías abrir la ventana?'],
  ['لم أستطع الحضور أمس.', 'No pude venir ayer.']
], [
  ['___ ayudarme, por favor?', ['¿Podrías', '¿Debes', '¿Deberías'], '¿Podrías', 'Podrías للطلب المهذب.'],
  ['Él ___ nadar a los 5.', ['podía', 'puede', 'podrá'], 'podía', 'الماضي = podía.'],
  ['Podrías for polite requests is followed by:', ['infinitivo', 'gerundio', 'participio'], 'infinitivo', 'Podrías + مصدر.'],
  ['Past of "puedo" is:', ['podía', 'pude', 'podré'], 'podía', 'Poder → podía.']
]),

L(16, 'الأفعال الناقصة: tener que / deber / prohibido / no tener que', [
  ['Tener que', 'يجب'], ['Prohibido', 'ممنوع'], ['Deber', 'يجب (إلزام)'], ['No tener que', 'غير لازم'],
  ['Regla', 'قاعدة'], ['Ley', 'قانون'], ['Permitido', 'مسموح'], ['Obligatorio', 'إلزامي']
], [
  ['يجب أن أذهب الآن.', 'Tengo que irme ahora.'],
  ['ممنوع التدخين هنا.', 'Está prohibido fumar aquí.'],
  ['عليّ ارتداء الزي الرسمي.', 'Tengo que llevar uniforme.'],
  ['لا يجب أن تأتي مبكراً.', 'No tienes que venir temprano.']
], [
  ['___ fumar aquí.', ['Está prohibido', 'Está permitido', 'Es obligatorio'], 'Está prohibido', 'Prohibido = ممنوع.'],
  ['Yo ___ que trabajar el sábado.', ['tengo', 'debo', 'debería'], 'tengo', 'Tener que مع yo.'],
  ['"no tener que" means:', ['غير لازم', 'ممنوع', 'يجب'], 'غير لازم', 'غير لازم.'],
  ['"prohibido" means:', ['ممنوع', 'غير لازم', 'يجب'], 'ممنوع', 'ممنوع.']
]),

L(17, 'التعبير عن العادات في الماضي: solía', [
  ['Solía', 'كان يعتاد'], ['No solía', 'لم يكن يعتاد'], ['Pasado', 'ماضي'], ['Hábito', 'عادة'],
  ['Niño', 'طفل'], ['Ahora', 'الآن'], ['Jugar', 'يلعب'], ['Vivir', 'يعيش']
], [
  ['كنت ألعب كرة القدم عندما كنت صغيراً.', 'Solía jugar al fútbol cuando era niño.'],
  ['لم أكن أستيقظ مبكراً.', 'No solía despertarme temprano.'],
  ['كان يعيش في القاهرة.', 'Solía vivir en El Cairo.'],
  ['هل كنت تلعب التنس؟', '¿Solías jugar al tenis?']
], [
  ['___ jugar al fútbol de niño.', ['Solía', 'Suelo', 'Soleré'], 'Solía', 'Solía + مصدر.'],
  ['Ella ___ vivir aquí.', ['solía', 'suele', 'solerá'], 'solía', 'Solía + مصدر.'],
  ['Negative form:', ['no solía', 'no solé', 'no suelo'], 'no solía', 'No solía + مصدر.'],
  ['"solía" expresses:', ['عادة في الماضي', 'عادة الآن', 'مستقبل'], 'عادة في الماضي', 'عادة في الماضي.']
]),

L(18, 'المقارنة المتقدمة: tan...como / menos...que', [
  ['Tan...como', 'مثل...مثل'], ['No tan...como', 'ليس مثل'], ['Menos', 'أقل'], ['Más', 'أكثر'],
  ['Igual', 'متساوٍ'], ['Mismo', 'نفس'], ['Diferente', 'مختلف'], ['Un poco', 'قليلاً']
], [
  ['أحمد طويل مثل علي.', 'Ahmed es tan alto como Ali.'],
  ['هذا الكتاب ليس ممتعاً مثل ذاك.', 'Este libro no es tan interesante como ese.'],
  ['هذه السيارة أقل سرعة من تلك.', 'Este coche es menos rápido que ese.'],
  ['أنا أكثر انشغالاً منك.', 'Estoy más ocupado que tú.']
], [
  ['Ahmed es ___ alto como Ali.', ['tan', 'más', 'menos'], 'tan', 'Tan...como للمساواة.'],
  ['Este no es tan ___ como ese.', ['bueno', 'mejor', 'bien'], 'bueno', 'No tan bueno como.'],
  ['Menos is the opposite of:', ['más', 'tan', 'que'], 'más', 'Menos عكس más.'],
  ['Tan...como expresses:', ['المساواة', 'التفضيل', 'النقص'], 'المساواة', 'المساواة.']
]),

L(19, 'التفضيل المتقدم: uno de los / el menos', [
  ['El más', 'الأكثر'], ['El menos', 'الأقل'], ['Uno de los', 'من بين'], ['En el mundo', 'في العالم'],
  ['Mejor', 'الأفضل'], ['Peor', 'الأسوأ'], ['Alguna vez', 'أبداً'], ['Mucho', 'بكثير']
], [
  ['هو أحد أفضل اللاعبين في العالم.', 'Es uno de los mejores jugadores del mundo.'],
  ['هذا أسوأ فيلم شاهدته.', 'Es la peor película que he visto.'],
  ['هي الأقل تحدثاً.', 'Ella es la menos habladora.'],
  ['هذه المدينة أجمل بكثير.', 'Esta ciudad es mucho más bonita.']
], [
  ['Es uno de ___ cantantes.', ['los mejores', 'mejor', 'los mejor'], 'los mejores', 'Uno de los + أفضل صفة + جمع.'],
  ['Es la ___ película que he visto.', ['peor', 'mala', 'peor de'], 'peor', 'Peor = الأسوأ.'],
  ['"el menos" means:', ['الأقل', 'الأكثر', 'الأفضل'], 'الأقل', 'الأقل.'],
  ['"uno de" is followed by:', ['اسم جمع', 'اسم مفرد', 'فعل'], 'اسم جمع', 'Uno de + جمع.']
]),

L(20, 'too / enough (demasiado / suficiente)', [
  ['Demasiado', 'أكثر من اللازم'], ['Suficiente', 'كفاية'], ['No suficiente', 'غير كافٍ'], ['Demasiado', 'كثير جداً'],
  ['Demasiados', 'عدد كبير جداً'], ['Mayor', 'كبير بما يكفي'], ['Rico', 'غني بما يكفي'], ['Quedar', 'يناسب']
], [
  ['هذا القميص كبير جداً.', 'Esta camisa es demasiado grande.'],
  ['هذا ليس كبيراً بما يكفي.', 'Esto no es lo suficientemente grande.'],
  ['عندي وقت كافٍ.', 'Tengo tiempo suficiente.'],
  ['هو صغير جداً على القيادة.', 'Es demasiado joven para conducir.']
], [
  ['Esta bolsa es ___ pesada.', ['demasiado', 'suficiente', 'muy'], 'demasiado', 'Demasiado = أكثر من اللازم.'],
  ['Esto no es lo suficientemente ___.', ['grande', 'grandemente', 'grandor'], 'grande', 'Suficientemente + صفة.'],
  ['"demasiado" means:', ['أكثر من اللازم', 'كافٍ', 'قليل'], 'أكثر من اللازم', 'أكثر من اللازم.'],
  ['Structure with suficiente:', ['adj + suficiente', 'suficiente + adj', 'demasiado + adj'], 'adj + suficiente', 'صفة + suficiente.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_ES_A2.push(

L(21, 'tan / tanto ... que', [
  ['Tan', 'جداً (صفة/ظرف)'], ['Tanto', 'كثير جداً'], ['Tanta', 'كثيرة جداً'], ['Tantos', 'عدد كبير جداً'],
  ['Tan...que', 'جداً لدرجة أن'], ['Tanto...que', 'كثير لدرجة أن'], ['Resultado', 'نتيجة'], ['Que', 'ذلك']
], [
  ['الفيلم ممتع جداً لدرجة أنني شاهدته مرتين.', 'La película era tan interesante que la vi dos veces.'],
  ['كان يوماً جميلاً.', 'Era un día tan bonito.'],
  ['الناس كانوا لطفاء جداً.', 'La gente era tan amable.'],
  ['هذا كتاب مثير جداً.', 'Es un libro tan emocionante.']
], [
  ['La película era ___ interesante que...', ['tan', 'tanto', 'tal'], 'tan', 'Tan + صفة.'],
  ['Era ___ día bonito.', ['un', 'tan un', 'tan'], 'un', 'Un día tan bonito.'],
  ['Tan is followed by:', ['صفة / ظرف', 'اسم', 'فعل'], 'صفة / ظرف', 'Tan + adj/adv.'],
  ['Tanto is followed by:', ['اسم', 'صفة فقط', 'فعل'], 'اسم', 'Tanto + اسم.']
]),

L(22, 'الجمل الوصلية: que (للأشخاص)', [
  ['Que', 'الذي (للأشخاص)'], ['Cláusula relativa', 'جملة وصلية'], ['Persona', 'شخص'], ['Médico', 'طبيب'],
  ['Profesor', 'معلم'], ['Amigo', 'صديق'], ['Hombre', 'رجل'], ['Mujer', 'امرأة']
], [
  ['الرجل الذي يعمل هنا طبيب.', 'El hombre que trabaja aquí es médico.'],
  ['المعلمة التي تدرّسنا لطيفة.', 'La profesora que nos enseña es amable.'],
  ['هذا صديقي الذي يعيش في لندن.', 'Este es mi amigo que vive en Londres.'],
  ['الأشخاص الذين يقرأون أذكياء.', 'Las personas que leen son inteligentes.']
], [
  ['El hombre ___ trabaja aquí es mi tío.', ['que', 'quien', 'cual'], 'que', 'Que للأشخاص.'],
  ['La mujer ___ llamó es mi hermana.', ['que', 'quien', 'cual'], 'que', 'Que للأشخاص.'],
  ['Relative clauses give:', ['معلومات إضافية', 'أمراً', 'سؤالاً'], 'معلومات إضافية', 'معلومة إضافية.'],
  ['"que" refers to:', ['الأشخاص والأشياء', 'الأشخاص فقط', 'الأماكن'], 'الأشخاص والأشياء', 'Que للأشخاص والأشياء.']
]),

L(23, 'الجمل الوصلية: el que / el cual / que', [
  ['El que', 'الذي (مذكر)'], ['La que', 'التي (مؤنث)'], ['Los que', 'الذين'], ['El cual', 'الذي (مذكر)'],
  ['La cual', 'التي (مؤنث)'], ['Cosa', 'شيء'], ['Libro', 'كتاب'], ['Coche', 'سيارة']
], [
  ['الكتاب الذي قرأته كان ممتازاً.', 'El libro que leí era excelente.'],
  ['هذه السيارة التي اشتراها أبي.', 'Este es el coche que compró mi padre.'],
  ['المنزل الذي نعيش فيه قديم.', 'La casa en la que vivimos es vieja.'],
  ['الطعام الذي أكلناه كان لذيذاً.', 'La comida que comimos estaba deliciosa.']
], [
  ['El libro ___ leí era bueno.', ['que', 'quien', 'quienes'], 'que', 'Que للأشياء.'],
  ['El coche ___ compró es nuevo.', ['que', 'quien', 'cual'], 'que', 'Que للأشياء.'],
  ['After prepositions we use:', ['el que / el cual', 'que', 'quien'], 'el que / el cual', 'El que / el cual بعد حروف الجر.'],
  ['"el cual" means:', ['الذي', 'من', 'أين'], 'الذي', 'El cual = الذي.']
]),

L(24, 'الجمل الوصلية: donde / cuando', [
  ['Donde', 'حيث (للمكان)'], ['Cuando', 'حين (للزمن)'], ['Lugar', 'مكان'], ['Tiempo', 'وقت'],
  ['Restaurante', 'مطعم'], ['Momento', 'لحظة'], ['Ciudad', 'مدينة'], ['Día', 'يوم']
], [
  ['هذا المطعم الذي نأكل فيه.', 'Este es el restaurante donde comemos.'],
  ['أتذكر اليوم الذي تقابلنا فيه.', 'Recuerdo el día cuando nos conocimos.'],
  ['القاهرة مدينة أعيش فيها.', 'El Cairo es la ciudad donde vivo.'],
  ['تلك كانت اللحظة التي تغير فيها كل شيء.', 'Ese fue el momento cuando todo cambió.']
], [
  ['Esta es la casa ___ vivo.', ['donde', 'que', 'quien'], 'donde', 'Donde للمكان.'],
  ['Recuerdo el día ___ nos conocimos.', ['cuando', 'donde', 'que'], 'cuando', 'Cuando للزمن.'],
  ['Donde refers to:', ['المكان', 'الزمان', 'الأشخاص'], 'المكان', 'Donde للمكان.'],
  ['Cuando refers to:', ['الزمان', 'المكان', 'الأشياء'], 'الزمان', 'Cuando للزمان.']
]),

L(25, 'المصدر Gerundio (-ando / -iendo)', [
  ['Nadar', 'السباحة'], ['Leer', 'القراءة'], ['Cocinar', 'الطبخ'], ['Disfrutar', 'يستمتع'],
  ['Encantar', 'يحب'], ['Odiar', 'يكره'], ['Preferir', 'يفضل'], ['Bueno en', 'جيد في']
], [
  ['السباحة رياضة رائعة.', 'Nadar es un deporte genial.'],
  ['أحب القراءة.', 'Me encanta leer.'],
  ['أنا جيد في الطبخ.', 'Soy bueno cocinando.'],
  ['التعلم ممتع.', 'Aprender es divertido.']
], [
  ['___ es mi hobby.', ['Leer', 'Leo', 'Leyendo'], 'Leer', 'مصدر كفاعل.'],
  ['Disfruto ___.', ['nadando', 'nadar', 'nado'], 'nadando', 'Disfrutar + gerundio.'],
  ['After prepositions we use:', ['gerundio', 'infinitivo', 'participio'], 'gerundio', 'بعد حروف الجر: gerundio.'],
  ['"bueno en" is followed by:', ['gerundio', 'infinitivo', 'sustantivo'], 'gerundio', 'Bueno en + gerundio.']
]),

L(26, 'المصدر Infinitivo', [
  ['Querer', 'يريد'], ['Necesitar', 'يحتاج'], ['Decidir', 'يقرر'], ['Esperar', 'يأمل'],
  ['Planear', 'يخطط'], ['Intentar', 'يحاول'], ['Aprender', 'يتعلم'], ['Aceptar', 'يوافق']
], [
  ['أريد أن أتعلم الإسبانية.', 'Quiero aprender español.'],
  ['قررت أن أذهب.', 'Decidí ir.'],
  ['أتمنى أن أراك.', 'Espero verte.'],
  ['نحتاج أن نتحدث.', 'Necesitamos hablar.']
], [
  ['Quiero ___ español.', ['aprender', 'aprendo', 'aprendiendo'], 'aprender', 'Querer + infinitivo.'],
  ['Ella decidió ___.', ['irse', 'se va', 'yendo'], 'irse', 'Decidir + infinitivo.'],
  ['After "querer" we use:', ['infinitivo', 'gerundio', 'subjuntivo'], 'infinitivo', 'Querer + مصدر.'],
  ['After "disfrutar" we use:', ['gerundio', 'infinitivo', 'participio'], 'gerundio', 'Disfrutar + gerundio.']
]),

L(27, 'المصدر: Gerundio مقابل Infinitivo', [
  ['Recordar', 'يتذكر'], ['Olvidar', 'ينسى'], ['Dejar de', 'يتوقف عن'], ['Intentar', 'يحاول/يجرب'],
  ['Gustar', 'يحب'], ['Querer', 'يود'], ['Empezar a', 'يبدأ'], ['Comenzar a', 'يبدأ']
], [
  ['تذكرت أن أغلق الباب.', 'Recordé cerrar la puerta.'],
  ['أتذكر إغلاق الباب.', 'Recuerdo haber cerrado la puerta.'],
  ['توقف عن التدخين.', 'Dejó de fumar.'],
  ['توقف ليدخن سيجارة.', 'Se detuvo para fumar un cigarrillo.']
], [
  ['Quiero ___ descansar.', ['poder', 'puedo', 'pudiendo'], 'poder', 'Querer + infinitivo.'],
  ['Ella disfruta ___.', ['leyendo', 'leer', 'lee'], 'leyendo', 'Disfrutar + gerundio.'],
  ['"Recordar cerrar" means:', ['تذكر أن يغلق', 'يتذكر إغلاق'], 'تذكر أن يغلق', 'Recordar + مصدر = تذكر أن يفعل.'],
  ['"Dejar de fumar" means:', ['التوقف عن التدخين', 'التوقف ليدخن'], 'التوقف عن التدخين', 'Dejar de + مصدر = توقف عن.']
]),

L(28, 'الأفعال المركبة (Locuciones verbales) 1', [
  ['Levantarse', 'ينهض'], ['Despertarse', 'يستيقظ'], ['Encender', 'يشغل'], ['Apagar', 'يطفئ'],
  ['Ponerse', 'يرتدي'], ['Quitarse', 'يخلع'], ['Buscar', 'يبحث عن'], ['Descubrir', 'يكتشف']
], [
  ['أستيقظ في السادسة.', 'Me despierto a las seis.'],
  ['أنهض من السرير.', 'Me levanto de la cama.'],
  ['أشغل التلفاز.', 'Enciendo la televisión.'],
  ['أبحث عن مفاتيحي.', 'Busco mis llaves.']
], [
  ['Por favor, ___ la luz.', ['enciende', 'levanta', 'pone'], 'enciende', 'Encender = يشغل.'],
  ['Necesito ___ mis zapatos.', ['ponerme', 'quitarme', 'levantarme'], 'ponerme', 'Ponerse = يرتدي.'],
  ['"buscar" means:', ['يبحث عن', 'يشاهد', 'ينظر'], 'يبحث عن', 'Buscar = يبحث عن.'],
  ['"levantarse" means:', ['ينهض', 'ينام', 'يجلس'], 'ينهض', 'Levantarse = ينهض.']
]),

L(29, 'الأفعال المركبة (Locuciones verbales) 2', [
  ['Rendirse', 'يستسلم'], ['Descubrir', 'يكتشف'], ['Volver', 'يعود'], ['Seguir', 'يستمر'],
  ['Cuidar de', 'يعتني بـ'], ['Quedarse sin', 'ينفد منه'], ['Averiarse', 'يتعطل'], ['Fundar', 'يؤسس']
], [
  ['لا تستسلم!', '¡No te rindas!'],
  ['اكتشفت الحقيقة.', 'Descubrí la verdad.'],
  ['سأعود قريباً.', 'Volveré pronto.'],
  ['نفد منا الوقت.', 'Nos quedamos sin tiempo.']
], [
  ['No te ___!', ['rindas', 'vayas', 'quedes'], 'rindas', 'Rendirse = يستسلم.'],
  ['Nos ___ sin gasolina.', ['quedamos', 'tomamos', 'rompemos'], 'quedamos', 'Quedarse sin = ينفد.'],
  ['"cuidar de" means:', ['يعتني بـ', 'يترك', 'يجد'], 'يعتني بـ', 'Cuidar de = يعتني بـ.'],
  ['"descubrir" means:', ['يكتشف', 'يبحث', 'يجد'], 'يكتشف', 'Descubrir = يكتشف.']
]),

L(30, 'المبني للمجهول: الحاضر (Pasiva refleja)', [
  ['Se hace', 'يُصنع'], ['Se hacen', 'تُصنع'], ['Se usa', 'يُستخدم'], ['Se usan', 'تُستخدم'],
  ['Se habla', 'يُتحدَّث به'], ['Se come', 'يُؤكل'], ['Se produce', 'يُنتج'], ['Se cultiva', 'يُزرع']
], [
  ['السيارات تُصنع في اليابان.', 'Los coches se hacen en Japón.'],
  ['الإنجليزية تُتحدث في العديد من البلدان.', 'El inglés se habla en muchos países.'],
  ['القهوة تُزرع في البرازيل.', 'El café se cultiva en Brasil.'],
  ['هذا التطبيق يُستخدم كثيراً.', 'Esta aplicación se usa mucho.']
], [
  ['Los coches ___ en Japón.', ['se hacen', 'se hace', 'son'], 'se hacen', 'جمع + se hacen.'],
  ['El inglés ___ en muchos países.', ['se habla', 'se hablan', 'es'], 'se habla', 'مفرد + se habla.'],
  ['Pasiva refleja structure:', ['se + verbo', 'ser + participio', 'estar + gerundio'], 'se + verbo', 'Se + فعل.'],
  ['"se habla" means:', ['يُتحدَّث به', 'يتحدث', 'تحدث'], 'يُتحدَّث به', 'مبني للمجهول.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_ES_A2.push(

L(31, 'المبني للمجهول: الماضي (Pasiva con ser)', [
  ['Fue construido', 'بُني'], ['Fueron construidos', 'بُنيت'], ['Fue escrito', 'كُتب'], ['Fueron escritas', 'كُتبت'],
  ['Fue descubierto', 'اكتُشف'], ['Fue inventado', 'اختُرع'], ['Fue fundado', 'أُسس'], ['Fue hecho', 'صُنع']
], [
  ['بُني هذا المنزل عام 1990.', 'Esta casa fue construida en 1990.'],
  ['كُتبت الرواية بالعربية.', 'La novela fue escrita en árabe.'],
  ['اكتُشفت أمريكا عام 1492.', 'América fue descubierta en 1492.'],
  ['اختُرع الهاتف عام 1876.', 'El teléfono fue inventado en 1876.']
], [
  ['La casa ___ construida en 1900.', ['fue', 'fueron', 'es'], 'fue', 'مفرد → fue + participio.'],
  ['Las pirámides ___ construidas hace mucho.', ['fueron', 'fue', 'son'], 'fueron', 'جمع → fueron + participio.'],
  ['Pasiva pasada =', ['fue/fueron + participio', 'es + participio', 'ha + participio'], 'fue/fueron + participio', 'مبني للمجهول الماضي.'],
  ['"fue escrito" means:', ['كُتب', 'يكتب', 'سيكتب'], 'كُتب', 'الماضي المبني للمجهول.']
]),

L(32, 'الكلام المنقول: الجمل (Estilo indirecto)', [
  ['Dijo', 'قال'], ['Me dijo', 'أخبرني'], ['Que', 'أن'], ['Estilo indirecto', 'الكلام المنقول'],
  ['Cambiar', 'يغير'], ['Tiempo', 'زمن'], ['Pronombre', 'ضمير'], ['Palabra de tiempo', 'كلمة زمن']
], [
  ['قال إنه متعب.', 'Dijo que estaba cansado.'],
  ['أخبرتني أنها ستأتي.', 'Me dijo que vendría.'],
  ['قال إنه يعيش في القاهرة.', 'Dijo que vivía en El Cairo.'],
  ['قالوا إنهم سعداء.', 'Dijeron que estaban felices.']
], [
  ['"Estoy cansado" → Dijo que ___ cansado.', ['estaba', 'está', 'estará'], 'estaba', 'نرجع الزمن خطوة للوراء.'],
  ['"Vendré" → Dijo que ___ vendría.', ['vendría', 'vendrá', 'vino'], 'vendría', 'Futuro → condicional.'],
  ['Decir +', ['que + جملة'], 'que + جملة', 'Decir + que + جملة.'],
  ['Contar +', ['persona + que + جملة'], 'persona + que + جملة', 'Contar + مفعول + جملة.']
]),

L(33, 'الكلام المنقول: الأسئلة', [
  ['Preguntó', 'سأل'], ['Quería saber', 'أراد أن يعرف'], ['Si', 'إذا'], ['Palabra interrogativa', 'أداة استفهام'],
  ['Orden', 'ترتيب'], ['Pregunta indirecta', 'سؤال غير مباشر'], ['Cambiar', 'يغير'], ['Tiempo', 'زمن']
], [
  ['سألني إذا كنت أعرف أحمد.', 'Me preguntó si conocía a Ahmed.'],
  ['سألتني أين أعيش.', 'Me preguntó dónde vivía.'],
  ['أراد أن يعرف ماذا أفعل.', 'Quería saber qué estaba haciendo.'],
  ['سألني إن كنت أستطيع المساعدة.', 'Me preguntó si podía ayudar.']
], [
  ['Me preguntó ___ estaba cansado.', ['si', 'que', 'qué'], 'si', 'Si للسؤال المغلق.'],
  ['Me preguntó dónde ___.', ['vivía', 'vivo', 'viviré'], 'vivía', 'نرجع الزمن خطوة.'],
  ['Pregunta indirecta structure:', ['verbo + sujeto', 'sujeto + verbo', 'orden de pregunta'], 'sujeto + verbo', 'ترتيب الجملة الطبيعية.'],
  ['Yes/No questions in reported speech use:', ['si', 'que', 'quién'], 'si', 'Si = إذا.']
]),

L(34, 'Question Tags (¿verdad? / ¿no?)', [
  ['¿Verdad?', 'أليس كذلك؟'], ['¿No?', 'أليس كذلك؟'], ['¿Cierto?', 'صحيح؟'], ['¿Eh?', 'أليس كذلك؟'],
  ['Tag', 'علامة استفهامية'], ['Opuesto', 'عكس'], ['Auxiliar', 'فعل مساعد'], ['Confirmar', 'يؤكد']
], [
  ['أنت طالب، أليس كذلك؟', 'Eres estudiante, ¿verdad?'],
  ['هي معلمة، أليس كذلك؟', 'Es profesora, ¿no?'],
  ['هم ذهبوا، أليس كذلك؟', 'Ellos fueron, ¿no?'],
  ['لا تحب القهوة، أليس كذلك؟', 'No te gusta el café, ¿verdad?']
], [
  ['Eres estudiante, ___?', ['¿verdad?', '¿no es?', '¿sí?'], '¿verdad?', 'Tag مع الجملة الإيجابية = ¿verdad?'],
  ['No eres médico, ___?', ['¿verdad?', '¿eres?', '¿sí?'], '¿verdad?', 'Tag للتأكيد.'],
  ['Question tags use:', ['¿verdad? / ¿no?', 'nada', 'sí'], '¿verdad? / ¿no?', '¿Verdad? / ¿no?'],
  ['Positive sentence →', ['tag للسؤال عن التأكيد', 'tag نفي', 'no tag'], 'tag للسؤال عن التأكيد', '¿Verdad? / ¿no? للتأكيد.']
]),

L(35, 'حروف الجر للزمن (متقدم)', [
  ['En', 'في (شهر/سنة)'], ['El', 'في (يوم)'], ['A', 'في (ساعة)'], ['Durante', 'خلال'],
  ['Hasta', 'حتى'], ['Para', 'بحلول'], ['Por', 'لمدة'], ['Desde', 'منذ']
], [
  ['أنا في العطلة في يوليو.', 'Estoy de vacaciones en julio.'],
  ['نلتقي يوم الاثنين.', 'Nos vemos el lunes.'],
  ['الاجتماع في الساعة الثالثة.', 'La reunión es a las tres.'],
  ['سأنتهي بحلول الغد.', 'Terminaré para mañana.']
], [
  ['Nos vemos ___ lunes.', ['el', 'en', 'a'], 'el', 'El مع الأيام.'],
  ['Terminaré ___ las 5.', ['para', 'hasta', 'en'], 'para', 'Para = بحلول.'],
  ['"durante" means:', ['خلال', 'قبل', 'بعد'], 'خلال', 'خلال.'],
  ['"hasta" means:', ['حتى', 'منذ', 'خلال'], 'حتى', 'حتى.']
]),

L(36, 'حروف الجر للمكان (متقدم)', [
  ['Enfrente de', 'مقابل'], ['A lo largo de', 'على طول'], ['A través de', 'عبر'], ['Alrededor de', 'حول'],
  ['Detrás de', 'خلف'], ['Delante de', 'أمام'], ['Al lado de', 'بجانب'], ['Entre', 'بين'],
  ['Encima de', 'فوق'], ['Debajo de', 'تحت']
], [
  ['البنك مقابل المدرسة.', 'El banco está enfrente de la escuela.'],
  ['نمشي على طول النهر.', 'Caminamos a lo largo del río.'],
  ['القطة تحت الطاولة.', 'El gato está debajo de la mesa.'],
  ['مشينا عبر الحديقة.', 'Caminamos a través del parque.']
], [
  ['La tienda está ___ el banco.', ['enfrente de', 'en', 'a'], 'enfrente de', 'مقابل.'],
  ['Caminamos ___ el bosque.', ['a través de', 'en', 'a'], 'a través de', 'عبر.'],
  ['"entre" is used for:', ['أكثر من شيئين', 'شيئين فقط', 'المكان'], 'أكثر من شيئين', 'بين أكثر من شيئين.'],
  ['"al lado de" means:', ['بجانب', 'تحت', 'خلف'], 'بجانب', 'بجانب.']
]),

L(37, 'حروف الجر بعد الأفعال والصفات', [
  ['Depender de', 'يعتمد على'], ['Bueno en', 'جيد في'], ['Interesado en', 'مهتم بـ'], ['Tener miedo de', 'خائف من'],
  ['Escuchar a', 'يستمع إلى'], ['Mirar a', 'ينظر إلى'], ['Esperar a', 'ينتظر'], ['Llegar a', 'يصل إلى']
], [
  ['أنا جيد في الرياضيات.', 'Soy bueno en matemáticas.'],
  ['أنا مهتم بالموسيقى.', 'Estoy interesado en la música.'],
  ['يعتمد الأمر عليك.', 'Depende de ti.'],
  ['أنا خائف من الظلام.', 'Tengo miedo de la oscuridad.']
], [
  ['Soy bueno ___ inglés.', ['en', 'a', 'de'], 'en', 'Bueno en.'],
  ['Estoy interesado ___ arte.', ['en', 'a', 'de'], 'en', 'Interesado en.'],
  ['Depende ___ ti.', ['de', 'en', 'a'], 'de', 'Depender de.'],
  ['Tengo miedo ___ perros.', ['de', 'a', 'en'], 'de', 'Tener miedo de.']
]),

L(38, 'ظروف الدرجة', [
  ['Muy', 'جداً'], ['Bastante', 'إلى حد ما'], ['Algo', 'إلى حد ما'], ['Demasiado', 'أكثر من اللازم'],
  ['Extremadamente', 'للغاية'], ['Totalmente', 'تماماً'], ['Realmente', 'حقاً'], ['Tan', 'جداً']
], [
  ['هذا صعب جداً.', 'Esto es muy difícil.'],
  ['الفيلم ممتع حقاً.', 'La película es realmente interesante.'],
  ['الطقس بارد جداً.', 'Hace un frío extremo.'],
  ['الكتاب جيد إلى حد ما.', 'El libro es bastante bueno.']
], [
  ['Esto es ___ difícil.', ['muy', 'mucho', 'un'], 'muy', 'Muy + صفة.'],
  ['Ella es ___ amable.', ['extremadamente', 'mucho', 'tan'], 'extremadamente', 'Extremadamente + صفة.'],
  ['Muy is followed by:', ['صفة / ظرف', 'اسم', 'فعل'], 'صفة / ظرف', 'Muy + adj/adv.'],
  ['"bastante" means:', ['إلى حد ما', 'جداً', 'قليلاً'], 'إلى حد ما', 'إلى حد ما.']
]),

L(39, 'ظروف الكيفية', [
  ['Rápidamente', 'بسرعة'], ['Lentamente', 'ببطء'], ['Cuidadosamente', 'بحذر'], ['En voz alta', 'بصوت عالٍ'],
  ['En silencio', 'بهدوء'], ['Bien', 'بشكل جيد'], ['Mal', 'بشكل سيئ'], ['Fácilmente', 'بسهولة']
], [
  ['هو يعمل بسرعة.', 'Trabaja rápidamente.'],
  ['هي تدرس بجد.', 'Estudia mucho.'],
  ['اقرأ ببطء.', 'Lee lentamente.'],
  ['هو يتحدث الإنجليزية بشكل جيد.', 'Habla inglés bien.']
], [
  ['Él corre ___.', ['rápidamente', 'rápido', 'rapidez'], 'rápidamente', 'Rápidamente ظرف.'],
  ['Ella canta ___.', ['bien', 'bueno', 'mejor'], 'bien', 'Bien = ظرف bueno.'],
  ['"bien" is the adverb of:', ['bueno', 'bien', 'mejor'], 'bueno', 'Bien = ظرف bueno.'],
  ['"lentamente" means:', ['ببطء', 'بسرعة', 'بهدوء'], 'ببطء', 'Lentamente = ببطء.']
]),

L(40, 'روابط الجمل المتقدمة', [
  ['Aunque', 'رغم أن'], ['Sin embargo', 'لكن'], ['Por lo tanto', 'لذلك'], ['Porque', 'لأن'],
  ['Así que', 'لذلك'], ['Mientras que', 'بينما'], ['A pesar de', 'على الرغم من'], ['Además', 'بالإضافة']
], [
  ['رغم أنه متعب، فهو يعمل.', 'Aunque está cansado, trabaja.'],
  ['الجو بارد، ومع ذلك خرج.', 'Hace frío; sin embargo, salió.'],
  ['كان متعباً، لذلك نام.', 'Estaba cansado, por lo tanto se acostó.'],
  ['أحب الشاي، بينما تفضل هي القهوة.', 'Me gusta el té, mientras que ella prefiere el café.']
], [
  ['___ está cansado, trabaja.', ['Aunque', 'Porque', 'Así que'], 'Aunque', 'Aunque = رغم أن.'],
  ['Estaba cansado; ___, se acostó.', ['por lo tanto', 'aunque', 'pero'], 'por lo tanto', 'Por lo tanto = لذلك.'],
  ['"sin embargo" is used to:', ['تضاد', 'إضافة', 'سبب'], 'تضاد', 'لكن / على أي حال.'],
  ['"a pesar de" is followed by:', ['اسم / infinitivo', 'جملة كاملة', 'فعل'], 'اسم / infinitivo', 'A pesar de + اسم.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_ES_A2.push(

L(41, 'مفردات: السفر والسياحة', [
  ['Viajar', 'يسافر'], ['Viaje', 'رحلة'], ['Turista', 'سائح'], ['Destino', 'وجهة'],
  ['Estancia', 'إقامة'], ['Itinerario', 'مسار'], ['Guía', 'مرشد'], ['Equipaje', 'أمتعة']
], [
  ['أحب السفر إلى بلدان جديدة.', 'Me encanta viajar a países nuevos.'],
  ['كانت الرحلة ممتعة.', 'El viaje fue agradable.'],
  ['ما وجهتك القادمة؟', '¿Cuál es tu próximo destino?'],
  ['المرشد السياحي مفيد.', 'El guía turístico es útil.']
], [
  ['We went ___ to see the city.', ['de viaje', 'de vacaciones', 'de cocina'], 'de viaje', 'في رحلة.'],
  ['A person who travels for pleasure:', ['turista', 'guía', 'piloto'], 'turista', 'السائح.'],
  ['"destino" means:', ['وجهة', 'رحلة', 'أمتعة'], 'وجهة', 'الوجهة.'],
  ['"equipaje" means:', ['أمتعة', 'تذكرة', 'جواز'], 'أمتعة', 'الأمتعة.']
]),

L(42, 'مفردات: المطار', [
  ['Aeropuerto', 'مطار'], ['Salida', 'مغادرة'], ['Llegada', 'وصول'], ['Tarjeta de embarque', 'بطاقة صعود'],
  ['Puerta', 'بوابة'], ['Vuelo', 'رحلة جوية'], ['Retraso', 'تأخير'], ['Registro', 'تسجيل الوصول']
], [
  ['الرحلة متأخرة ساعتين.', 'El vuelo tiene dos horas de retraso.'],
  ['أين بوابة 12؟', '¿Dónde está la puerta 12?'],
  ['هذه بطاقتي وجوازي.', 'Aquí está mi tarjeta de embarque y mi pasaporte.'],
  ['وقت الوصول العاشرة.', 'La llegada es a las diez.']
], [
  ['You need a ___ to travel.', ['pasaporte', 'menú', 'cuenta'], 'pasaporte', 'جواز السفر.'],
  ['"retraso" means:', ['تأخير', 'وصول', 'مغادرة'], 'تأخير', 'التأخير.'],
  ['"puerta" here means:', ['بوابة', 'باب منزل', 'تذكرة'], 'بوابة', 'بوابة الطائرة.'],
  ['The opposite of "salida":', ['llegada', 'retraso', 'vuelo'], 'llegada', 'الوصول عكس المغادرة.']
]),

L(43, 'مفردات: الفندق', [
  ['Hotel', 'فندق'], ['Reserva', 'حجز'], ['Recepción', 'استقبال'], ['Habitación', 'غرفة'],
  ['Llave', 'مفتاح'], ['Desayuno', 'إفطار'], ['Ascensor', 'مصعد'], ['Piso', 'طابق']
], [
  ['لدي حجز باسم علي.', 'Tengo una reserva a nombre de Ali.'],
  ['أريد غرفة مزدوجة.', 'Quiero una habitación doble.'],
  ['المفتاح في الاستقبال.', 'La llave está en la recepción.'],
  ['الإفطار من السابعة.', 'El desayuno es a partir de las siete.']
], [
  ['I have a ___ for two nights.', ['reserva', 'recepción', 'llave'], 'reserva', 'الحجز.'],
  ['"check out" in Spanish:', ['dejar la habitación', 'reservar', 'llegar'], 'dejar la habitación', 'تسجيل المغادرة.'],
  ['Room for one person:', ['habitación individual', 'habitación doble', 'suite'], 'habitación individual', 'غرفة مفردة.'],
  ['"recepción" means:', ['استقبال', 'حجز', 'غرفة'], 'استقبال', 'الاستقبال.']
]),

L(44, 'مفردات: العمل والوظائف', [
  ['Empleado', 'موظف'], ['Empleador', 'صاحب العمل'], ['Colega', 'زميل'], ['Salario', 'راتب'],
  ['Entrevista', 'مقابلة'], ['Solicitud', 'طلب'], ['Experiencia', 'خبرة'], ['Habilidad', 'مهارة']
], [
  ['أعمل موظفاً في بنك.', 'Trabajo como empleado en un banco.'],
  ['راتبي جيد.', 'Mi salario es bueno.'],
  ['لدي مقابلة عمل غداً.', 'Tengo una entrevista de trabajo mañana.'],
  ['أحتاج المزيد من الخبرة.', 'Necesito más experiencia.']
], [
  ['I have a job ___ tomorrow.', ['entrevista', 'salario', 'habilidad'], 'entrevista', 'مقابلة عمل.'],
  ['A person you work with:', ['colega', 'empleador', 'cliente'], 'colega', 'زميل.'],
  ['"salario" means:', ['راتب', 'عمل', 'مقابلة'], 'راتب', 'الراتب.'],
  ['"experiencia" means:', ['خبرة', 'مهارة', 'راتب'], 'خبرة', 'الخبرة.']
]),

L(45, 'مفردات: مقابلة العمل', [
  ['Postularse', 'يتقدم لـ'], ['CV', 'سيرة ذاتية'], ['Puesto', 'منصب'], ['Título', 'شهادة'],
  ['Fortalezas', 'نقاط قوة'], ['Debilidades', 'نقاط ضعف'], ['Confiado', 'واثق'], ['Disponible', 'متاح']
], [
  ['تقدمت لوظيفة جديدة.', 'Me postulé para un nuevo trabajo.'],
  ['أحتاج إلى تحديث سيرتي الذاتية.', 'Necesito actualizar mi CV.'],
  ['ما هي نقاط قوتك؟', '¿Cuáles son tus fortalezas?'],
  ['أنا متاح من الاثنين.', 'Estoy disponible a partir del lunes.']
], [
  ['I ___ for the job last week.', ['me postulé', 'postulo', 'postularé'], 'me postulé', 'الماضي = me postulé.'],
  ['My ___ lists my experience.', ['CV', 'salario', 'llave'], 'CV', 'السيرة الذاتية.'],
  ['"fortalezas" means:', ['نقاط قوة', 'ضعف', 'مؤهلات'], 'نقاط قوة', 'نقاط القوة.'],
  ['"disponible" means:', ['متاح', 'مشغول', 'غائب'], 'متاح', 'متاح.']
]),

L(46, 'مفردات: التعليم', [
  ['Escuela primaria', 'ابتدائية'], ['Instituto', 'ثانوية'], ['Universidad', 'جامعة'], ['Título', 'شهادة'],
  ['Asignatura', 'مادة'], ['Examen', 'اختبار'], ['Deberes', 'واجب'], ['Profesor', 'معلم']
], [
  ['أدرس في الجامعة.', 'Estudio en la universidad.'],
  ['حصلت على شهادة في الهندسة.', 'Obtuve un título en ingeniería.'],
  ['الاختبار غداً.', 'El examen es mañana.'],
  ['المعلم يشرح الدرس.', 'El profesor explica la lección.']
], [
  ['Mi ___ favorita es matemáticas.', ['asignatura', 'título', 'escuela'], 'asignatura', 'المادة الدراسية.'],
  ['A school for young children:', ['escuela primaria', 'universidad', 'instituto'], 'escuela primaria', 'ابتدائية.'],
  ['"título" means:', ['شهادة', 'مادة', 'اختبار'], 'شهادة', 'شهادة جامعية.'],
  ['"deberes" means:', ['واجب', 'اختبار', 'درس'], 'واجب', 'واجب منزلي.']
]),

L(47, 'مفردات: الحياة الجامعية', [
  ['Clase', 'محاضرة'], ['Profesor', 'أستاذ'], ['Biblioteca', 'مكتبة'], ['Asociación', 'اتحاد طلابي'],
  ['Beca', 'منحة'], ['Campus', 'حرم جامعي'], ['Trabajo', 'تكليف'], ['Semestre', 'فصل دراسي']
], [
  ['المحاضرة تبدأ في التاسعة.', 'La clase empieza a las nueve.'],
  ['أدرس في المكتبة.', 'Estudio en la biblioteca.'],
  ['حصلت على منحة.', 'Obtuve una beca.'],
  ['هذا الفصل الدراسي صعب.', 'Este semestre es difícil.']
], [
  ['I attend a ___ every Monday.', ['clase', 'biblioteca', 'campus'], 'clase', 'المحاضرة.'],
  ['A place with many books:', ['biblioteca', 'campus', 'clase'], 'biblioteca', 'المكتبة.'],
  ['"beca" means:', ['منحة', 'مكتبة', 'محاضرة'], 'منحة', 'منحة دراسية.'],
  ['"semestre" means:', ['فصل دراسي', 'سنة', 'شهر'], 'فصل دراسي', 'فصل دراسي.']
]),

L(48, 'مفردات: الصحة والمرض', [
  ['Enfermedad', 'مرض'], ['Síntoma', 'عَرَض'], ['Dolor', 'ألم'], ['Fiebre', 'حمى'],
  ['Tos', 'سعال'], ['Dolor de cabeza', 'صداع'], ['Medicina', 'دواء'], ['Recuperarse', 'يتعافى']
], [
  ['أشعر بالصداع.', 'Tengo dolor de cabeza.'],
  ['أعراضك خطيرة.', 'Tus síntomas son graves.'],
  ['تناول الدواء مرتين يومياً.', 'Toma la medicina dos veces al día.'],
  ['تعافى بعد أسبوع.', 'Se recuperó después de una semana.']
], [
  ['I have a ___.', ['dolor de cabeza', 'médico', 'medicina'], 'dolor de cabeza', 'صداع.'],
  ['Signs of illness are:', ['síntomas', 'medicinas', 'dolores'], 'síntomas', 'الأعراض.'],
  ['"recuperarse" means:', ['يتعافى', 'يمرض', 'يعطس'], 'يتعافى', 'يتعافى.'],
  ['"medicina" means:', ['دواء', 'مرض', 'طبيب'], 'دواء', 'الدواء.']
]),

L(49, 'مفردات: عند الطبيب', [
  ['Cita', 'موعد'], ['Examinar', 'يفحص'], ['Receta', 'وصفة'], ['Farmacia', 'صيدلية'],
  ['Alergia', 'حساسية'], ['Inyección', 'حقنة'], ['Paciente', 'مريض'], ['Clínica', 'عيادة']
], [
  ['لدي موعد مع الطبيب.', 'Tengo una cita con el médico.'],
  ['الطبيب سيفحصك الآن.', 'El médico te examinará ahora.'],
  ['خذ هذه الوصفة للصيدلية.', 'Lleva esta receta a la farmacia.'],
  ['هل لديك حساسية من البنسلين؟', '¿Eres alérgico a la penicilina?']
], [
  ['The doctor will ___ you.', ['examinar', 'excitar', 'explicar'], 'examinar', 'يفحص.'],
  ['A paper for medicine:', ['receta', 'examen', 'cita'], 'receta', 'وصفة طبية.'],
  ['Where to get medicine:', ['farmacia', 'escuela', 'banco'], 'farmacia', 'الصيدلية.'],
  ['"paciente" means:', ['مريض', 'طبيب', 'ممرض'], 'مريض', 'المريض.']
]),

L(50, 'مفردات: الطعام والطبخ', [
  ['Hervir', 'يغلي'], ['Freír', 'يقلي'], ['Hornear', 'يخبز'], ['Asar', 'يشوي'],
  ['Receta', 'وصفة'], ['Ingrediente', 'مكوّن'], ['Sal', 'ملح'], ['Pimienta', 'فلفل']
], [
  ['أغلي الماء للشاي.', 'Hervir agua para el té.'],
  ['نقلي البيض في الزيت.', 'Freímos los huevos en aceite.'],
  ['تخبز أمي الكعكة.', 'Mi madre hornea el pastel.'],
  ['أحتاج الوصفة.', 'Necesito la receta.']
], [
  ['___ el agua primero.', ['Hierve', 'Fríe', 'Hornea'], 'Hierve', 'يغلي.'],
  ['We ___ bread in the oven.', ['horneamos', 'hervimos', 'freímos'], 'horneamos', 'يخبز.'],
  ['"receta" means:', ['وصفة', 'مكون', 'ملح'], 'وصفة', 'وصفة طعام.'],
  ['"ingrediente" means:', ['مكوّن', 'وصفة', 'طبق'], 'مكوّن', 'مكوّن.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_ES_A2.push(

L(51, 'مفردات: المطعم', [
  ['Menú', 'قائمة'], ['Camarero', 'نادل'], ['Cuenta', 'فاتورة'], ['Pedir', 'يطلب'],
  ['Entrante', 'مقبلات'], ['Plato principal', 'طبق رئيسي'], ['Postre', 'حلوى'], ['Propina', 'بقشيش']
], [
  ['أريد قائمة الطعام.', 'Quisiera el menú.'],
  ['ماذا تطلب؟', '¿Qué desea pedir?'],
  ['الفاتورة من فضلك.', 'La cuenta, por favor.'],
  ['أريد الحلوى بعد الطعام.', 'Quiero postre después de la comida.']
], [
  ['Can I have the ___ please?', ['cuenta', 'menú', 'propina'], 'cuenta', 'الفاتورة.'],
  ['First part of meal:', ['entrante', 'postre', 'plato principal'], 'entrante', 'المقبلات.'],
  ['"postre" means:', ['حلوى', 'طبق رئيسي', 'فاتورة'], 'حلوى', 'الحلوى.'],
  ['"propina" means:', ['بقشيش', 'فاتورة', 'قائمة'], 'بقشيش', 'البقشيش.']
]),

L(52, 'مفردات: التسوق', [
  ['Vendedor', 'بائع'], ['Cliente', 'زبون'], ['Carrito', 'عربة'], ['Caja', 'صندوق الدفع'],
  ['Descuento', 'خصم'], ['Recibo', 'إيصال'], ['Reembolso', 'استرداد'], ['Rebajas', 'تخفيضات']
], [
  ['أحتاج عربة تسوق.', 'Necesito un carrito.'],
  ['هل هناك خصم؟', '¿Hay descuento?'],
  ['أريد إيصالاً.', 'Quiero un recibo.'],
  ['الدفع عند الصندوق.', 'El pago se hace en la caja.']
], [
  ['A person who buys things:', ['cliente', 'vendedor', 'camarero'], 'cliente', 'الزبون.'],
  ['"descuento" means:', ['خصم', 'سعر', 'إيصال'], 'خصم', 'الخصم.'],
  ['"reembolso" means:', ['استرداد', 'دفع', 'خصم'], 'استرداد', 'الاسترداد.'],
  ['Place to pay:', ['caja', 'carrito', 'recibo'], 'caja', 'صندوق الدفع.']
]),

L(53, 'مفردات: الملابس والموضة', [
  ['Talla', 'مقاس'], ['Quedar', 'يناسب'], ['Estilo', 'نمط'], ['Moda', 'موضة'],
  ['Convenir', 'يلائم'], ['Combinar', 'يتطابق'], ['Probarse', 'يقيس'], ['Tendencia', 'اتجاه']
], [
  ['ما مقاسك؟', '¿Cuál es tu talla?'],
  ['هل يناسبني هذا؟', '¿Me queda bien esto?'],
  ['هذا القميص يلائمك.', 'Esta camisa te conviene.'],
  ['هل يمكنني تجربته؟', '¿Puedo probármelo?']
], [
  ['Can I ___ it on?', ['probármelo', 'llevarlo', 'comprarlo'], 'probármelo', 'Probarse = يقيس.'],
  ['This dress ___ you well.', ['te queda bien', 'te conviene', 'te gusta'], 'te queda bien', 'Quedar bien = يليق.'],
  ['"moda" means:', ['موضة', 'مقاس', 'نوع'], 'موضة', 'الموضة.'],
  ['"tendencia" means:', ['اتجاه', 'مقاس', 'سعر'], 'اتجاه', 'الاتجاه.']
]),

L(54, 'مفردات: المال والبنوك', [
  ['Cuenta', 'حساب'], ['Efectivo', 'نقد'], ['Préstamo', 'قرض'], ['Tarjeta de crédito', 'بطاقة ائتمان'],
  ['Retirar', 'يسحب'], ['Depositar', 'يودع'], ['Interés', 'فائدة'], ['Saldo', 'رصيد']
], [
  ['أريد فتح حساب.', 'Quiero abrir una cuenta.'],
  ['أريد سحب مئة دولار.', 'Quiero retirar cien dólares.'],
  ['ما رصيدي؟', '¿Cuál es mi saldo?'],
  ['الدفع بالبطاقة ممكن.', 'El pago con tarjeta es posible.']
], [
  ['I want to ___ money.', ['retirar', 'depositar', 'saldo'], 'retirar', 'سحب.'],
  ['To put money in bank:', ['depositar', 'retirar', 'prestar'], 'depositar', 'إيداع.'],
  ['"préstamo" means:', ['قرض', 'حساب', 'رصيد'], 'قرض', 'القرض.'],
  ['"saldo" means:', ['رصيد', 'قرض', 'فائدة'], 'رصيد', 'الرصيد.']
]),

L(55, 'مفردات: المدينة والحي', [
  ['Barrio', 'حي'], ['Centro', 'وسط المدينة'], ['Afueras', 'ضاحية'], ['Acera', 'رصيف'],
  ['Tráfico', 'مرور'], ['Cruce', 'تقاطع'], ['Parada de autobús', 'موقف باص'], ['Rascacielos', 'ناطحة سحاب']
], [
  ['أعيش في حي هادئ.', 'Vivo en un barrio tranquilo.'],
  ['وسط المدينة مزدحم.', 'El centro está lleno.'],
  ['المرور سيئ اليوم.', 'El tráfico es malo hoy.'],
  ['الموقف قريب.', 'La parada de autobús está cerca.']
], [
  ['A quiet part of the city:', ['barrio', 'tráfico', 'cruce'], 'barrio', 'الحي.'],
  ['"tráfico" means:', ['مرور', 'سيارة', 'شارع'], 'مرور', 'المرور.'],
  ['"centro" means:', ['وسط المدينة', 'الضاحية', 'الحي'], 'وسط المدينة', 'وسط المدينة.'],
  ['"afueras" means:', ['ضاحية', 'وسط', 'طريق'], 'ضاحية', 'الضاحية.']
]),

L(56, 'مفردات: المنزل والأثاث', [
  ['Muebles', 'أثاث'], ['Sofá', 'أريكة'], ['Armario', 'خزانة ملابس'], ['Estante', 'رف'],
  ['Alfombra', 'سجادة'], ['Cortinas', 'ستائر'], ['Techo', 'سقف'], ['Suelo', 'أرضية']
], [
  ['أثاث المنزل جديد.', 'Los muebles son nuevos.'],
  ['الأريكة في غرفة المعيشة.', 'El sofá está en el salón.'],
  ['الستائر جميلة.', 'Las cortinas son bonitas.'],
  ['الكتاب على الرف.', 'El libro está en el estante.']
], [
  ['We sit on a ___.', ['sofá', 'estante', 'techo'], 'sofá', 'الأريكة.'],
  ['We put clothes in a ___.', ['armario', 'alfombra', 'estante'], 'armario', 'خزانة الملابس.'],
  ['"techo" means:', ['سقف', 'أرضية', 'جدار'], 'سقف', 'السقف.'],
  ['"alfombra" means:', ['سجادة', 'ستارة', 'رف'], 'سجادة', 'السجادة.']
]),

L(57, 'مفردات: التكنولوجيا والإنترنت', [
  ['Sitio web', 'موقع'], ['Aplicación', 'تطبيق'], ['Descargar', 'يحمّل'], ['Subir', 'يرفع'],
  ['Contraseña', 'كلمة مرور'], ['Usuario', 'اسم مستخدم'], ['Wi-Fi', 'واي فاي'], ['Cargar', 'يشحن']
], [
  ['ما اسم المستخدم؟', '¿Cuál es el nombre de usuario?'],
  ['نسيت كلمة المرور.', 'Olvidé la contraseña.'],
  ['أريد تحميل التطبيق.', 'Quiero descargar la aplicación.'],
  ['الواي فاي بطيء.', 'El Wi-Fi está lento.']
], [
  ['I need to ___ the file.', ['descargar', 'cargar', 'subir'], 'descargar', 'يحمّل.'],
  ['You need a ___ to login.', ['contraseña', 'sitio', 'aplicación'], 'contraseña', 'كلمة المرور.'],
  ['"aplicación" means:', ['تطبيق', 'موقع', 'شاشة'], 'تطبيق', 'تطبيق.'],
  ['"cargar" means:', ['يشحن', 'يحمل', 'يرفع'], 'يشحن', 'يشحن.']
]),

L(58, 'مفردات: وسائل التواصل الاجتماعي', [
  ['Publicación', 'منشور'], ['Me gusta', 'إعجاب'], ['Comentario', 'تعليق'], ['Compartir', 'مشاركة'],
  ['Seguidor', 'متابع'], ['Feed', 'تغذية'], ['Perfil', 'ملف شخصي'], ['Notificación', 'إشعار']
], [
  ['أنشر صورة كل يوم.', 'Publico una foto cada día.'],
  ['إعجابات كثيرة على الصورة.', 'Muchos me gusta en la foto.'],
  ['أضفت تعليقاً.', 'Añadí un comentario.'],
  ['لدي إشعارات جديدة.', 'Tengo notificaciones nuevas.']
], [
  ['I ___ a photo yesterday.', ['publiqué', 'publico', 'publicaré'], 'publiqué', 'الماضي = publiqué.'],
  ['She has 10,000 ___.', ['seguidores', 'comentarios', 'publicaciones'], 'seguidores', 'متابعين.'],
  ['"perfil" means:', ['ملف شخصي', 'منشور', 'إعجاب'], 'ملف شخصي', 'الملف الشخصي.'],
  ['"notificación" means:', ['إشعار', 'تعليق', 'مشاركة'], 'إشعار', 'الإشعار.']
]),

L(59, 'مفردات: الاتصالات', [
  ['Llamada', 'مكالمة'], ['Mensaje', 'رسالة'], ['SMS', 'رسالة نصية'], ['Correo electrónico', 'بريد إلكتروني'],
  ['Chat', 'دردشة'], ['Respuesta', 'رد'], ['Contacto', 'جهة اتصال'], ['Red', 'شبكة']
], [
  ['سأرسل لك رسالة.', 'Te voy a enviar un mensaje.'],
  ['أرسلت بريداً إلكترونياً.', 'Envié un correo electrónico.'],
  ['جاري الشبكة ضعيف.', 'La red está débil.'],
  ['يرجى الرد قريباً.', 'Por favor responde pronto.']
], [
  ['I will send you an ___.', ['email', 'red', 'contacto'], 'email', 'بريد إلكتروني.'],
  ['A short digital message:', ['SMS', 'llamada', 'red'], 'SMS', 'رسالة نصية.'],
  ['"respuesta" means:', ['رد', 'سؤال', 'اتصال'], 'رد', 'الرد.'],
  ['"red" means:', ['شبكة', 'هاتف', 'رسالة'], 'شبكة', 'الشبكة.']
]),

L(60, 'مفردات: الطقس والفصول', [
  ['Pronóstico', 'توقعات'], ['Temperatura', 'درجة الحرارة'], ['Humedad', 'رطوبة'], ['Brisa', 'نسيم'],
  ['Tormenta', 'عاصفة'], ['Relámpago', 'برق'], ['Trueno', 'رعد'], ['Arcoíris', 'قوس قزح']
], [
  ['الجو حار ورطب.', 'Hace calor y hay humedad.'],
  ['هناك عاصفة قادمة.', 'Se acerca una tormenta.'],
  ['درجة الحرارة 30 اليوم.', 'La temperatura es de 30 hoy.'],
  ['رأيت قوس قزح.', 'Vi un arcoíris.']
], [
  ['The ___ is 25 degrees.', ['temperatura', 'humedad', 'brisa'], 'temperatura', 'درجة الحرارة.'],
  ['Bright flash in the sky:', ['relámpago', 'trueno', 'arcoíris'], 'relámpago', 'البرق.'],
  ['Loud sound in a storm:', ['trueno', 'brisa', 'humedad'], 'trueno', 'الرعد.'],
  ['"pronóstico" means:', ['توقعات', 'مطر', 'رياح'], 'توقعات', 'التوقعات.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_ES_A2.push(

L(61, 'مفردات: البيئة', [
  ['Contaminación', 'تلوث'], ['Medio ambiente', 'بيئة'], ['Reciclar', 'يعيد التدوير'], ['Residuos', 'نفايات'],
  ['Cambio climático', 'تغير المناخ'], ['Energía', 'طاقة'], ['Renovable', 'متجدد'], ['Proteger', 'يحمي']
], [
  ['نحتاج لحماية البيئة.', 'Necesitamos proteger el medio ambiente.'],
  ['التلوث مشكلة كبيرة.', 'La contaminación es un gran problema.'],
  ['يجب إعادة تدوير النفايات.', 'Debemos reciclar los residuos.'],
  ['الطاقة المتجددة مهمة.', 'La energía renovable es importante.']
], [
  ['We must ___ the environment.', ['proteger', 'contaminar', 'tirar'], 'proteger', 'يحمي.'],
  ['___ is bad for nature.', ['La contaminación', 'La energía', 'El reciclaje'], 'La contaminación', 'التلوث.'],
  ['"renovable" means:', ['متجدد', 'محدود', 'نفايات'], 'متجدد', 'متجدد.'],
  ['"reciclar" means:', ['يعيد التدوير', 'يرمي', 'يحرق'], 'يعيد التدوير', 'إعادة التدوير.']
]),

L(62, 'مفردات: الحيوانات والطبيعة', [
  ['Animal salvaje', 'حيوان بري'], ['Bosque', 'غابة'], ['Desierto', 'صحراء'], ['Océano', 'محيط'],
  ['Montaña', 'جبل'], ['Río', 'نهر'], ['Lago', 'بحيرة'], ['Isla', 'جزيرة']
], [
  ['الأسد حيوان بري.', 'El león es un animal salvaje.'],
  ['الغابة مليئة بالأشجار.', 'El bosque está lleno de árboles.'],
  ['المحيط مكان جميل.', 'El océano es un lugar hermoso.'],
  ['هناك جزيرة صغيرة.', 'Hay una isla pequeña.']
], [
  ['A large area of trees:', ['bosque', 'desierto', 'océano'], 'bosque', 'الغابة.'],
  ['A dry area of sand:', ['desierto', 'bosque', 'lago'], 'desierto', 'الصحراء.'],
  ['"montaña" means:', ['جبل', 'نهر', 'بحر'], 'جبل', 'الجبل.'],
  ['"isla" means:', ['جزيرة', 'بحيرة', 'نهر'], 'جزيرة', 'الجزيرة.']
]),

L(63, 'مفردات: الرياضة', [
  ['Fútbol', 'كرة القدم'], ['Baloncesto', 'كرة السلة'], ['Tenis', 'تنس'], ['Natación', 'سباحة'],
  ['Equipo', 'فريق'], ['Árbitro', 'حكم'], ['Entrenador', 'مدرب'], ['Campeonato', 'بطولة']
], [
  ['أحب مشاهدة كرة القدم.', 'Me encanta ver fútbol.'],
  ['الفريق فاز بالمباراة.', 'El equipo ganó el partido.'],
  ['الحكم أعطى بطاقة حمراء.', 'El árbitro dio una tarjeta roja.'],
  ['البطولة تبدأ غداً.', 'El campeonato empieza mañana.']
], [
  ['A group of players:', ['equipo', 'partido', 'árbitro'], 'equipo', 'الفريق.'],
  ['The person in charge of a match:', ['árbitro', 'entrenador', 'jugador'], 'árbitro', 'الحكم.'],
  ['"entrenador" means:', ['مدرب', 'لاعب', 'حكم'], 'مدرب', 'المدرب.'],
  ['"campeonato" means:', ['بطولة', 'مباراة', 'فريق'], 'بطولة', 'البطولة.']
]),

L(64, 'مفردات: الهوايات ووقت الفراغ', [
  ['Pasatiempo', 'هواية'], ['Coleccionar', 'يجمع'], ['Fotografía', 'تصوير'], ['Jardinería', 'بستنة'],
  ['Pintura', 'رسم'], ['Punto', 'حياكة'], ['Ajedrez', 'شطرنج'], ['Pesca', 'صيد']
], [
  ['هوايتي التصوير.', 'Mi pasatiempo es la fotografía.'],
  ['أحب جمع الطوابع.', 'Me encanta coleccionar sellos.'],
  ['يلعب الشطرنج كل مساء.', 'Juega al ajedrez cada noche.'],
  ['البستنة مريحة.', 'La jardinería es relajante.']
], [
  ['My ___ is painting.', ['pasatiempo', 'trabajo', 'tiempo'], 'pasatiempo', 'الهواية.'],
  ['She enjoys ___.', ['pintar', 'pinta', 'pintura'], 'pintar', 'Enjoy + مصدر.'],
  ['"coleccionar" means:', ['يجمع', 'يرسم', 'يلعب'], 'يجمع', 'يجمع.'],
  ['"jardinería" means:', ['بستنة', 'رسم', 'صيد'], 'بستنة', 'البستنة.']
]),

L(65, 'مفردات: الترفيه والأفلام', [
  ['Película', 'فيلم'], ['Cine', 'سينما'], ['Actor', 'ممثل'], ['Director', 'مخرج'],
  ['Trama', 'حبكة'], ['Personaje', 'شخصية'], ['Secuela', 'جزء ثانٍ'], ['Tráiler', 'إعلان']
], [
  ['شاهدت فيلماً رائعاً أمس.', 'Vi una gran película ayer.'],
  ['المخرج مشهور.', 'El director es famoso.'],
  ['الحبكة مثيرة.', 'La trama es interesante.'],
  ['شخصيتي المفضلة هي البطل.', 'Mi personaje favorito es el héroe.']
], [
  ['The person who makes a film:', ['director', 'actor', 'personaje'], 'director', 'المخرج.'],
  ['The story of a film:', ['trama', 'tráiler', 'secuela'], 'trama', 'الحبكة.'],
  ['"tráiler" means:', ['إعلان', 'فيلم', 'مخرج'], 'إعلان', 'الإعلان.'],
  ['"secuela" means:', ['جزء ثانٍ', 'إعلان', 'فيلم أول'], 'جزء ثانٍ', 'الجزء الثاني.']
]),

L(66, 'مفردات: الموسيقى', [
  ['Canción', 'أغنية'], ['Cantante', 'مغنٍ'], ['Banda', 'فرقة'], ['Concierto', 'حفل'],
  ['Letra', 'كلمات الأغنية'], ['Instrumento', 'آلة موسيقية'], ['Álbum', 'ألبوم'], ['Melodía', 'لحن']
], [
  ['هذه أغنيتي المفضلة.', 'Esta es mi canción favorita.'],
  ['المغني مشهور.', 'El cantante es famoso.'],
  ['لدينا حفل الليلة.', 'Tenemos un concierto esta noche.'],
  ['أعزف على الجيتار.', 'Toco la guitarra.']
], [
  ['I love this ___.', ['canción', 'banda', 'álbum'], 'canción', 'الأغنية.'],
  ['A group of musicians:', ['banda', 'álbum', 'cantante'], 'banda', 'الفرقة.'],
  ['"letra" means:', ['كلمات الأغنية', 'لحن', 'آلة'], 'كلمات الأغنية', 'كلمات الأغنية.'],
  ['"instrumento" means:', ['آلة موسيقية', 'أغنية', 'ألبوم'], 'آلة موسيقية', 'الآلة.']
]),

L(67, 'مفردات: القراءة والكتب', [
  ['Novela', 'رواية'], ['Autor', 'مؤلف'], ['Capítulo', 'فصل'], ['Página', 'صفحة'],
  ['Trama', 'حبكة'], ['Género', 'نوع أدبي'], ['Poema', 'قصيدة'], ['Editorial', 'ناشر']
], [
  ['أقرأ رواية جديدة.', 'Leo una novela nueva.'],
  ['المؤلف مشهور.', 'El autor es famoso.'],
  ['هذا الفصل ممتع.', 'Este capítulo es interesante.'],
  ['أحب الشعر.', 'Me gusta la poesía.']
], [
  ['A long story book:', ['novela', 'poema', 'página'], 'novela', 'رواية.'],
  ['The writer of a book:', ['autor', 'editorial', 'lector'], 'autor', 'المؤلف.'],
  ['"género" means:', ['نوع أدبي', 'صفحة', 'فصل'], 'نوع أدبي', 'النوع الأدبي.'],
  ['"capítulo" means:', ['فصل', 'صفحة', 'غلاف'], 'فصل', 'الفصل.']
]),

L(68, 'مفردات: العلاقات', [
  ['Relación', 'علاقة'], ['Amistad', 'صداقة'], ['Matrimonio', 'زواج'], ['Confianza', 'ثقة'],
  ['Respeto', 'احترام'], ['Amor', 'حب'], ['Pareja', 'شريك'], ['Pareja', 'زوجان']
], [
  ['علاقتنا قوية.', 'Nuestra relación es fuerte.'],
  ['الصداقة كنز.', 'La amistad es un tesoro.'],
  ['الثقة أساس أي علاقة.', 'La confianza es la base de toda relación.'],
  ['هم زوجان سعيدان.', 'Son una pareja feliz.']
], [
  ['We have a good ___.', ['relación', 'matrimonio', 'pareja'], 'relación', 'العلاقة.'],
  ['You must ___ each other.', ['respetar', 'olvidar', 'ignorar'], 'respetar', 'يحترم.'],
  ['"confianza" means:', ['ثقة', 'حب', 'زواج'], 'ثقة', 'الثقة.'],
  ['"pareja" means:', ['زوجان', 'فرد', 'عائلة'], 'زوجان', 'الزوجان.']
]),

L(69, 'مفردات: العائلة والأصدقاء', [
  ['Pariente', 'قريب'], ['Amigo cercano', 'صديق مقرب'], ['Mejor amigo', 'أفضل صديق'], ['Vecino', 'جار'],
  ['Padrino', 'عرّاب'], ['Suegros', 'أهل الزوج'], ['Hermanos', 'الأشقاء'], ['Gemelo', 'توأم']
], [
  ['أخي هو أفضل صديق لي.', 'Mi hermano es mi mejor amigo.'],
  ['جارنا لطيف.', 'Nuestro vecino es amable.'],
  ['أشقائي ثلاثة.', 'Tengo tres hermanos.'],
  ['هم توأم.', 'Son gemelos.']
], [
  ['A person living next door:', ['vecino', 'pariente', 'gemelo'], 'vecino', 'الجار.'],
  ['Brothers and sisters:', ['hermanos', 'parientes', 'gemelos'], 'hermanos', 'الأشقاء.'],
  ['"amigo cercano" means:', ['صديق مقرب', 'جار', 'قريب'], 'صديق مقرب', 'صديق مقرب.'],
  ['"gemelo" means:', ['توأم', 'ابن عم', 'جار'], 'توأم', 'التوأم.']
]),

L(70, 'مفردات: المشاعر', [
  ['Emocionado', 'متحمس'], ['Nervioso', 'متوتر'], ['Orgulloso', 'فخور'], ['Celoso', 'غيور'],
  ['Decepcionado', 'محبط'], ['Agradecido', 'ممتن'], ['Confundido', 'مرتبك'], ['Preocupado', 'قلق']
], [
  ['أنا متحمس للرحلة.', 'Estoy emocionado por el viaje.'],
  ['أنا قلق على الامتحان.', 'Estoy preocupado por el examen.'],
  ['أنا فخور بك.', 'Estoy orgulloso de ti.'],
  ['أنا ممتن لمساعدتك.', 'Estoy agradecido por tu ayuda.']
], [
  ['I am ___ about the exam.', ['preocupado', 'orgulloso', 'emocionado'], 'preocupado', 'قلق.'],
  ['I feel ___ of my son.', ['orgulloso', 'nervioso', 'celoso'], 'orgulloso', 'فخور.'],
  ['"agradecido" means:', ['ممتن', 'قلق', 'غاضب'], 'ممتن', 'ممتن.'],
  ['"confundido" means:', ['مرتبك', 'سعيد', 'غاضب'], 'مرتبك', 'مرتبك.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_ES_A2.push(

L(71, 'مفردات: الشخصية', [
  ['Sociable', 'اجتماعي'], ['Tímido', 'خجول'], ['Ambicioso', 'طموح'], ['Confiable', 'موثوق'],
  ['Honesto', 'صادق'], ['Generoso', 'كريم'], ['Paciente', 'صبور'], ['Egoísta', 'أناني']
], [
  ['هو شخص اجتماعي.', 'Es una persona sociable.'],
  ['هي طموحة جداً.', 'Es muy ambiciosa.'],
  ['أختي كريمة.', 'Mi hermana es generosa.'],
  ['صديقي موثوق.', 'Mi amigo es confiable.']
], [
  ['Someone who helps others a lot is ___.', ['generoso', 'egoísta', 'tímido'], 'generoso', 'كريم.'],
  ['Someone you can trust is ___.', ['confiable', 'tímido', 'perezoso'], 'confiable', 'موثوق.'],
  ['"sociable" means:', ['اجتماعي', 'خجول', 'أناني'], 'اجتماعي', 'اجتماعي.'],
  ['Opposite of egoísta:', ['generoso', 'tímido', 'perezoso'], 'generoso', 'كريم.']
]),

L(72, 'مفردات: وصف الأشخاص (المظهر)', [
  ['Pelo rizado', 'شعر مجعد'], ['Pelo liso', 'شعر مستقيم'], ['Calvo', 'أصلع'], ['Barba', 'لحية'],
  ['Bigote', 'شارب'], ['Pecas', 'نمش'], ['Delgado', 'نحيف'], ['Gordito', 'سمين']
], [
  ['أخي لديه شعر مجعد.', 'Mi hermano tiene el pelo rizado.'],
  ['الرجل أصلع.', 'El hombre es calvo.'],
  ['جدي لديه لحية.', 'Mi abuelo tiene barba.'],
  ['هي نحيفة وطويلة.', 'Ella es delgada y alta.']
], [
  ['He has ___ hair.', ['rizado', 'rizo', 'rizada'], 'rizado', 'شعر مجعد.'],
  ['A man with no hair is ___.', ['calvo', 'peludo', 'delgado'], 'calvo', 'أصلع.'],
  ['Hair above the mouth:', ['bigote', 'barba', 'pecas'], 'bigote', 'شارب.'],
  ['"delgado" means:', ['نحيف', 'سمين', 'طويل'], 'نحيف', 'نحيف.']
]),

L(73, 'مفردات: وصف الأماكن', [
  ['Lleno', 'مزدحم'], ['Tranquilo', 'هادئ'], ['Contaminado', 'ملوث'], ['Moderno', 'حديث'],
  ['Histórico', 'تاريخي'], ['Colorido', 'ملوّن'], ['Ruidoso', 'صاخب'], ['Animado', 'حيوي']
], [
  ['المدينة مزدحمة جداً.', 'La ciudad está muy llena.'],
  ['القرية هادئة.', 'El pueblo es tranquilo.'],
  ['هذا حي تاريخي.', 'Este es un barrio histórico.'],
  ['السوق حيوي.', 'El mercado está animado.']
], [
  ['A quiet place is ___.', ['tranquilo', 'ruidoso', 'lleno'], 'tranquilo', 'هادئ.'],
  ['A place with many people:', ['lleno', 'vacío', 'tranquilo'], 'lleno', 'مزدحم.'],
  ['"histórico" means:', ['تاريخي', 'حديث', 'ملوث'], 'تاريخي', 'تاريخي.'],
  ['"animado" means:', ['حيوي', 'هادئ', 'قذر'], 'حيوي', 'حيوي.']
]),

L(74, 'مفردات: وصف الأشياء', [
  ['Suave', 'ناعم'], ['Duro', 'صلب'], ['Pesado', 'ثقيل'], ['Ligero', 'خفيف'],
  ['Liso', 'أملس'], ['Áspero', 'خشن'], ['Afilado', 'حاد'], ['Roto', 'مكسور']
], [
  ['السرير ناعم.', 'La cama es suave.'],
  ['السكين حاد.', 'El cuchillo está afilado.'],
  ['هذه الحقيبة ثقيلة.', 'Esta bolsa es pesada.'],
  ['الهاتف مكسور.', 'El teléfono está roto.']
], [
  ['The knife is very ___.', ['afilado', 'suave', 'liso'], 'afilado', 'حاد.'],
  ['Opposite of pesado:', ['ligero', 'duro', 'afilado'], 'ligero', 'خفيف.'],
  ['"liso" means:', ['أملس', 'خشن', 'حاد'], 'أملس', 'أملس.'],
  ['"roto" means:', ['مكسور', 'جديد', 'قوي'], 'مكسور', 'مكسور.']
]),

L(75, 'مفردات: وسائل النقل والاتجاهات', [
  ['Rotonda', 'دوّار'], ['Semáforo', 'إشارة مرور'], ['Autopista', 'طريق سريع'], ['Acera', 'رصيف'],
  ['Cruce', 'تقاطع'], ['Puente', 'جسر'], ['Túnel', 'نفق'], ['Ida y vuelta', 'ذهاب وعودة']
], [
  ['انعطف عند الإشارة.', 'Gira en el semáforo.'],
  ['الجسر طويل.', 'El puente es largo.'],
  ['النفق مظلم.', 'El túnel está oscuro.'],
  ['أريد تذكرة ذهاب وعودة.', 'Quiero un billete de ida y vuelta.']
], [
  ['Stop at the ___.', ['semáforo', 'puente', 'túnel'], 'semáforo', 'إشارة مرور.'],
  ['A road over water:', ['puente', 'túnel', 'cruce'], 'puente', 'جسر.'],
  ['"rotonda" means:', ['دوّار', 'نفق', 'جسر'], 'دوّار', 'الدوّار.'],
  ['"ida y vuelta" means:', ['ذهاب وعودة', 'ذهاب فقط', 'عودة فقط'], 'ذهاب وعودة', 'ذهاب وعودة.']
]),

L(76, 'مفردات: الأعياد والاحتفالات', [
  ['Celebrar', 'يحتفل'], ['Tradición', 'تقليد'], ['Fuegos artificiales', 'ألعاب نارية'], ['Desfile', 'استعراض'],
  ['Vela', 'شمعة'], ['Regalo', 'هدية'], ['Ceremonia', 'حفل'], ['Invitado', 'ضيف']
], [
  ['نحتفل بالعيد غداً.', 'Celebramos la fiesta mañana.'],
  ['هذا تقليد قديم.', 'Esta es una tradición antigua.'],
  ['هناك ألعاب نارية.', 'Hay fuegos artificiales.'],
  ['نحن مدعوون كضيوف.', 'Estamos invitados como invitados.']
], [
  ['We ___ the New Year.', ['celebramos', 'celebra', 'celebrar'], 'celebramos', 'نحتفل.'],
  ['Bright lights in the sky:', ['fuegos artificiales', 'velas', 'desfile'], 'fuegos artificiales', 'ألعاب نارية.'],
  ['"tradición" means:', ['تقليد', 'احتفال', 'هدية'], 'تقليد', 'التقليد.'],
  ['"desfile" means:', ['استعراض', 'حفل', 'هدية'], 'استعراض', 'الاستعراض.']
]),

L(77, 'مفردات: الثقافة والتقاليد', [
  ['Cultura', 'ثقافة'], ['Costumbre', 'عرف'], ['Patrimonio', 'تراث'], ['Idioma', 'لغة'],
  ['Creencia', 'معتقد'], ['Festival', 'مهرجان'], ['Folclore', 'فلكلور'], ['Generación', 'جيل']
], [
  ['الثقافة العربية غنية.', 'La cultura árabe es rica.'],
  ['هذا عرف قديم.', 'Esta es una costumbre antigua.'],
  ['اللغة جزء من الثقافة.', 'El idioma es parte de la cultura.'],
  ['هذا التراث يجب حمايته.', 'Este patrimonio debe ser protegido.']
], [
  ['___ is part of our identity.', ['La cultura', 'El tiempo', 'El tráfico'], 'La cultura', 'الثقافة.'],
  ['A tradition passed down:', ['costumbre', 'idioma', 'creencia'], 'costumbre', 'العرف.'],
  ['"patrimonio" means:', ['تراث', 'ثقافة', 'لغة'], 'تراث', 'التراث.'],
  ['"generación" means:', ['جيل', 'مهرجان', 'عرف'], 'جيل', 'الجيل.']
]),

L(78, 'مفردات: الأخبار والإعلام', [
  ['Noticias', 'أخبار'], ['Periódico', 'صحيفة'], ['Periodista', 'صحفي'], ['Titular', 'عنوان رئيسي'],
  ['Artículo', 'مقال'], ['Emisión', 'بث'], ['Canal', 'قناة'], ['Informe', 'تقرير']
], [
  ['قرأت الخبر اليوم.', 'Leí las noticias hoy.'],
  ['الصحفي يكتب مقالاً.', 'El periodista escribe un artículo.'],
  ['ما هي القناة المفضلة لديك؟', '¿Cuál es tu canal favorito?'],
  ['التقرير مفصل.', 'El informe es detallado.']
], [
  ['The title of a news story:', ['titular', 'artículo', 'informe'], 'titular', 'العنوان.'],
  ['A person who writes news:', ['periodista', 'conductor', 'profesor'], 'periodista', 'الصحفي.'],
  ['"emisión" means:', ['بث', 'قراءة', 'كتابة'], 'بث', 'البث.'],
  ['"canal" means:', ['قناة', 'صحيفة', 'مقال'], 'قناة', 'القناة.']
]),

L(79, 'مفردات: المجتمع والسياسة', [
  ['Gobierno', 'حكومة'], ['Ciudadano', 'مواطن'], ['Elección', 'انتخابات'], ['Voto', 'تصويت'],
  ['Ley', 'قانون'], ['Derechos', 'حقوق'], ['Sociedad', 'مجتمع'], ['Público', 'عام']
], [
  ['الحكومة أعلنت قراراً جديداً.', 'El gobierno anunció una nueva decisión.'],
  ['لكل مواطن حقوق.', 'Cada ciudadano tiene derechos.'],
  ['الانتخابات الشهر القادم.', 'La elección es el próximo mes.'],
  ['القانون يطبق على الجميع.', 'La ley se aplica a todos.']
], [
  ['People choose leaders by ___.', ['elección', 'ley', 'sociedad'], 'elección', 'الانتخابات.'],
  ['A member of a country:', ['ciudadano', 'turista', 'invitado'], 'ciudadano', 'المواطن.'],
  ['"gobierno" means:', ['حكومة', 'قانون', 'مجتمع'], 'حكومة', 'الحكومة.'],
  ['"derechos" means:', ['حقوق', 'قوانين', 'مواطنون'], 'حقوق', 'الحقوق.']
]),

L(80, 'مفردات: الطوارئ', [
  ['Emergencia', 'طارئ'], ['Ambulancia', 'إسعاف'], ['Bomberos', 'إطفاء'], ['Accidente', 'حادث'],
  ['Herido', 'مصاب'], ['Rescate', 'إنقاذ'], ['Advertencia', 'تحذير'], ['Peligro', 'خطر']
], [
  ['اتصل بالإسعاف!', '¡Llama a una ambulancia!'],
  ['كان هناك حادث أمس.', 'Hubo un accidente ayer.'],
  ['رجل مصاب يحتاج مساعدة.', 'Un hombre herido necesita ayuda.'],
  ['هذا تحذير خطير.', 'Esta es una advertencia seria.']
], [
  ['Call an ___ quickly!', ['ambulancia', 'cuenta', 'manzana'], 'ambulancia', 'الإسعاف.'],
  ['A person hurt in an accident:', ['herido', 'rescate', 'peligro'], 'herido', 'مصاب.'],
  ['"rescate" means:', ['إنقاذ', 'خطر', 'تحذير'], 'إنقاذ', 'الإنقاذ.'],
  ['"advertencia" means:', ['تحذير', 'إسعاف', 'حادث'], 'تحذير', 'التحذير.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_ES_A2.push(

L(81, 'مفردات: الشرطة والأمن', [
  ['Policía', 'شرطة'], ['Ladrón', 'لص'], ['Robar', 'يسرق'], ['Robo', 'سرقة'],
  ['Testigo', 'شاهد'], ['Sospechoso', 'مشتبه به'], ['Arrestar', 'يعتقل'], ['Investigar', 'يحقق']
], [
  ['اتصل بالشرطة.', 'Llama a la policía.'],
  ['اللص سرق حقيبتي.', 'El ladrón robó mi bolsa.'],
  ['الشرطة تحقق في السرقة.', 'La policía investiga el robo.'],
  ['شاهد رأى الحادثة.', 'Un testigo vio el incidente.']
], [
  ['He ___ my phone.', ['robó', 'roba', 'robará'], 'robó', 'الماضي = robó.'],
  ['The police will ___ him.', ['arrestar', 'robar', 'testificar'], 'arrestar', 'يعتقل.'],
  ['A person who saw the crime:', ['testigo', 'ladrón', 'policía'], 'testigo', 'الشاهد.'],
  ['"investigar" means:', ['يحقق', 'يعتقل', 'يسرق'], 'يحقق', 'يحقق.']
]),

L(82, 'تعبيرات زمنية', [
  ['Por la mañana', 'في الصباح'], ['Por la noche', 'في الليل'], ['La semana pasada', 'الأسبوع الماضي'], ['El próximo año', 'العام القادم'],
  ['En este momento', 'في هذه اللحظة'], ['En unos días', 'بعد أيام قليلة'], ['Para entonces', 'بحلول ذلك الحين'], ['De ahora en adelante', 'من الآن']
], [
  ['أذهب للعمل في الصباح.', 'Voy al trabajo por la mañana.'],
  ['أقرأ في الليل.', 'Leo por la noche.'],
  ['زارني الأسبوع الماضي.', 'Me visitó la semana pasada.'],
  ['سأبدأ من الآن.', 'Empezaré de ahora en adelante.']
], [
  ['I read ___.', ['por la noche', 'en la noche', 'a la noche'], 'por la noche', 'Por la noche.'],
  ['We will meet ___ a few days.', ['en', 'por', 'a'], 'en', 'En + فترة.'],
  ['"de ahora en adelante" means:', ['من الآن', 'قبل الآن', 'بعد غد'], 'من الآن', 'من الآن.'],
  ['"en este momento" means:', ['في هذه اللحظة', 'مؤخراً', 'قريباً'], 'في هذه اللحظة', 'في هذه اللحظة.']
]),

L(83, 'الأرقام والقياسات', [
  ['Altura', 'طول'], ['Peso', 'وزن'], ['Anchura', 'عرض'], ['Profundidad', 'عمق'],
  ['Kilómetro', 'كيلومتر'], ['Kilogramo', 'كيلوجرام'], ['Litro', 'لتر'], ['Porcentaje', 'نسبة مئوية']
], [
  ['ما طولك؟', '¿Cuál es tu altura?'],
  ['وزني 70 كيلوجراماً.', 'Mi peso es de 70 kilogramos.'],
  ['المسافة عشرة كيلومترات.', 'La distancia es de diez kilómetros.'],
  ['عشرون بالمئة خصم.', 'Veinte por ciento de descuento.']
], [
  ['What is your ___?', ['altura', 'anchura', 'profundidad'], 'altura', 'الطول.'],
  ['We measure weight in ___.', ['kilogramos', 'litros', 'metros'], 'kilogramos', 'الكيلوجرام.'],
  ['"litro" is used for:', ['السوائل', 'الطول', 'الوزن'], 'السوائل', 'السوائل.'],
  ['"porcentaje" means:', ['نسبة مئوية', 'طول', 'وزن'], 'نسبة مئوية', 'النسبة المئوية.']
]),

L(84, 'تكوين الكلمات: أسماء من أفعال', [
  ['Decidir → Decisión', 'يقرر → قرار'], ['Aceptar → Aceptación', 'يقبل → قبول'], ['Mejorar → Mejora', 'يحسن → تحسين'], ['Desarrollar → Desarrollo', 'يطور → تطوير'],
  ['Producir → Producción', 'ينتج → إنتاج'], ['Inventar → Invento', 'يخترع → اختراع'], ['Lograr → Logro', 'ينجح → إنجاز'], ['Disfrutar → Disfrute', 'يستمتع → استمتاع']
], [
  ['اتخذ قراراً مهماً.', 'Tomó una decisión importante.'],
  ['تطورت المدينة بسرعة.', 'El desarrollo de la ciudad fue rápido.'],
  ['هذا اختراع عظيم.', 'Este es un gran invento.'],
  ['أنجز هدفه.', 'Logró su objetivo.']
], [
  ['He made a ___ to leave.', ['decisión', 'decidir', 'decidiendo'], 'decisión', 'اسم من decidir.'],
  ['The ___ of the product was successful.', ['desarrollo', 'desarrollar', 'desarrollando'], 'desarrollo', 'اسم من desarrollar.'],
  ['"invento" comes from:', ['inventar', 'inventor', 'inventando'], 'inventar', 'من فعل inventar.'],
  ['"logro" comes from:', ['lograr', 'logrado', 'logrando'], 'lograr', 'من lograr.']
]),

L(85, 'تكوين الكلمات: صفات من أسماء', [
  ['Belleza → Hermoso', 'جمال → جميل'], ['Peligro → Peligroso', 'خطر → خطير'], ['Ayuda → Útil', 'مساعدة → مفيد'], ['Cuidado → Cuidadoso', 'عناية → حذر'],
  ['Salud → Saludable', 'صحة → صحي'], ['Poder → Poderoso', 'قوة → قوي'], ['Éxito → Exitoso', 'نجاح → ناجح'], ['Comodidad → Cómodo', 'راحة → مريح']
], [
  ['الطقس جميل.', 'El tiempo es hermoso.'],
  ['الطريق خطير.', 'La carretera es peligrosa.'],
  ['هذا الكتاب مفيد.', 'Este libro es útil.'],
  ['هو شخص ناجح.', 'Es una persona exitosa.']
], [
  ['The city is ___.', ['hermosa', 'belleza', 'embellecer'], 'hermosa', 'صفة.'],
  ['Food is important for ___ living.', ['una vida saludable', 'salud', 'saludablemente'], 'una vida saludable', 'صفة.'],
  ['"útil" comes from:', ['utilidad', 'usar', 'útilmente'], 'utilidad', 'من utilidad.'],
  ['"cómodo" means:', ['مريح', 'قوي', 'جميل'], 'مريح', 'مريح.']
]),

L(86, 'البادئات الشائعة (Prefijos)', [
  ['In- (incorrecto)', 'غير'], ['Im- (imposible)', 'غير'], ['Des- (deshacer)', 'فك'], ['Re- (rehacer)', 'إعادة'],
  ['Pre- (prever)', 'قبل'], ['Sobre- (sobrecargar)', 'مفرط'], ['Sub- (subestimar)', 'تحت'], ['Mal- (malhumorado)', 'سوء']
], [
  ['هذا غير صحيح.', 'Esto es incorrecto.'],
  ['هذا مستحيل.', 'Esto es imposible.'],
  ['أعد قراءة الدرس.', 'Relee la lección.'],
  ['أنا سيئ المزاج.', 'Estoy malhumorado.']
], [
  ['The opposite of "correcto":', ['incorrecto', 'correcto', 'correctamente'], 'incorrecto', 'In- نفي.'],
  ['Opposite of "posible":', ['imposible', 'posible', 'posiblemente'], 'imposible', 'Im-.'],
  ['"re-" means:', ['إعادة', 'قبل', 'سوء'], 'إعادة', 'إعادة.'],
  ['"imposible" means:', ['مستحيل', 'ممكن', 'صعب'], 'مستحيل', 'مستحيل.']
]),

L(87, 'اللواحق الشائعة (Sufijos)', [
  ['-dor (cantante)', 'فاعل'], ['-ista (artista)', 'شخص'], ['-eza (riqueza)', 'اسم'], ['-miento (movimiento)', 'اسم'],
  ['-oso (hermoso)', 'صفة'], ['-able (agradable)', 'قابل لـ'], ['-mente (rápidamente)', 'ظرف'], ['-ción (acción)', 'اسم']
], [
  ['المغني يغني.', 'El cantante canta.'],
  ['الثروة مهمة.', 'La riqueza es importante.'],
  ['هذا مفيد.', 'Esto es útil.'],
  ['هذا لطيف.', 'Esto es agradable.']
], [
  ['A person who sings:', ['cantante', 'cantar', 'cantando'], 'cantante', '-ante.'],
  ['"riqueza" is a:', ['اسم', 'فعل', 'ظرف'], 'اسم', '-eza اسم.'],
  ['"hermoso" means:', ['جميل', 'قبيح', 'سريع'], 'جميل', '-oso صفة.'],
  ['"agradable" means:', ['لطيف', 'غير لطيف', 'سريع'], 'لطيف', '-able.']
]),

L(88, 'التلازم اللفظي: hacer / tomar', [
  ['Tomar una decisión', 'يتخذ قراراً'], ['Cometer un error', 'يرتكب خطأ'], ['Ganar dinero', 'يكسب مالاً'], ['Hacer progresos', 'يحرز تقدماً'],
  ['Hacer los deberes', 'يعمل واجباً'], ['Hacer negocios', 'يمارس تجارة'], ['Hacer un favor', 'يقدم خدمة'], ['Hacer ejercicio', 'يمارس تمارين']
], [
  ['اتخذت قراراً صعباً.', 'Tomé una decisión difícil.'],
  ['لا ترتكب خطأ.', 'No cometas un error.'],
  ['أعمل واجبي كل مساء.', 'Hago mis deberes cada noche.'],
  ['هل يمكنك أن تقدم لي خدمة؟', '¿Puedes hacerme un favor?']
], [
  ['I ___ a decision.', ['tomé', 'hice', 'tuve'], 'tomé', 'Tomar una decisión.'],
  ['She ___ her homework.', ['hizo', 'tomó', 'cometió'], 'hizo', 'Hacer los deberes.'],
  ['"cometer un error" means:', ['يرتكب خطأ', 'يصحح خطأ', 'ينسى'], 'يرتكب خطأ', 'يرتكب خطأ.'],
  ['"hacer un favor" means:', ['يقدم خدمة', 'يأخذ خدمة', 'يرفض'], 'يقدم خدمة', 'يقدم خدمة.']
]),

L(89, 'التلازم اللفظي: tener / dar', [
  ['Tener hambre', 'جائع'], ['Tener sed', 'عطشان'], ['Tener razón', 'على حق'], ['Tener sueño', 'نعسان'],
  ['Dar las gracias', 'يشكر'], ['Dar un paseo', 'يتمشى'], ['Dar miedo', 'يخيف'], ['Dar la bienvenida', 'يرحب']
], [
  ['أنا جائع.', 'Tengo hambre.'],
  ['أنت على حق.', 'Tienes razón.'],
  ['شكرته.', 'Le di las gracias.'],
  ['أتمشى في الحديقة.', 'Doy un paseo por el parque.']
], [
  ['I am ___.', ['hambriento', 'hambre', 'sed'], 'hambriento', 'تعبير: tener hambre.'],
  ['You are ___.', ['razón', 'derecho', 'tort'], 'razón', 'Tener razón.'],
  ['"tener sueño" means:', ['نعسان', 'نائم', 'حالم'], 'نعسان', 'نعسان.'],
  ['"dar las gracias" means:', ['يشكر', 'يعطي', 'يرحب'], 'يشكر', 'يشكر.']
]),

L(90, 'التعابير الاصطلاحية (Modismos)', [
  ['Ser pan comido', 'أمر سهل'], ['Romper el hielo', 'يكسر الجليد'], ['De vez en cuando', 'من حين لآخر'], ['Costar un ojo de la cara', 'غالٍ جداً'],
  ['Estar en las nubes', 'شارد الذهن'], ['Estar mal del coco', 'مجنون'], ['Dar en el clavo', 'يخيب التوقع'], ['Estar como una cabra', 'مجنون']
], [
  ['هذا الامتحان سهل جداً.', 'Este examen es pan comido.'],
  ['هذا غالٍ جداً.', 'Cuesta un ojo de la cara.'],
  ['أحياناً أزوره.', 'Lo visito de vez en cuando.'],
  ['هو شارد الذهن.', 'Está en las nubes.']
], [
  ['"Pan comido" means:', ['أمر سهل', 'طعام', 'خبز حقيقي'], 'أمر سهل', 'سهل جداً.'],
  ['"Costar un ojo de la cara" means:', ['غالٍ جداً', 'رخيص', 'مجاني'], 'غالٍ جداً', 'غالٍ جداً.'],
  ['"De vez en cuando" means:', ['من حين لآخر', 'دائماً', 'كل يوم'], 'من حين لآخر', 'من حين لآخر.'],
  ['"Estar en las nubes" means:', ['شارد الذهن', 'في السماء', 'سعيد'], 'شارد الذهن', 'شارد الذهن.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_ES_A2.push(

L(91, 'تعبيرات السفر', [
  ['¿Cuánto cuesta?', 'كم السعر؟'], ['¿Dónde está?', 'أين يوجد؟'], ['¿Cómo llego a?', 'كيف أصل إلى؟'], ['¿Está lejos?', 'هل هو بعيد؟'],
  ['Buen viaje', 'رحلة سعيدة'], ['Equipaje de mano', 'أمتعة يد'], ['Sala de espera', 'قاعة انتظار'], ['Facturar', 'يسجل الأمتعة']
], [
  ['كم سعر التذكرة؟', '¿Cuánto cuesta el billete?'],
  ['أين المحطة؟', '¿Dónde está la estación?'],
  ['كيف أصل إلى الفندق؟', '¿Cómo llego al hotel?'],
  ['رحلة سعيدة!', '¡Buen viaje!']
], [
  ['___ cuesta el billete?', ['¿Cuánto', '¿Cómo', '¿Dónde'], '¿Cuánto', 'كم السعر.'],
  ['___ llego al hotel?', ['¿Cómo', '¿Cuánto', '¿Dónde'], '¿Cómo', 'كيف أصل.'],
  ['"equipaje de mano" means:', ['أمتعة يد', 'حقيبة كبيرة', 'حقيبة ظهر'], 'أمتعة يد', 'أمتعة يد.'],
  ['"facturar" means:', ['يسجل الأمتعة', 'يحمل', 'يطير'], 'يسجل الأمتعة', 'تسجيل الأمتعة.']
]),

L(92, 'تعبيرات الحياة اليومية', [
  ['Ir de compras', 'يذهب للتسوق'], ['Hacer la compra', 'يشتري حاجات'], ['Pasar la aspiradora', 'يكنس'], ['Poner la mesa', 'يجهز الطاولة'],
  ['Hacer la cama', 'يرتب السرير'], ['Lavar los platos', 'يغسل الصحون'], ['Sacar la basura', 'يرمي القمامة'], ['Pasar la noche', 'يسهر']
], [
  ['أذهب للتسوق يوم السبت.', 'Voy de compras los sábados.'],
  ['أشتري الحاجات كل أسبوع.', 'Hago la compra cada semana.'],
  ['أرتب السرير كل صباح.', 'Hago la cama cada mañana.'],
  ['أرمي القمامة مساءً.', 'Saco la basura por la noche.']
], [
  ['I ___ the bed every morning.', ['hago', 'pongo', 'saco'], 'hago', 'Hacer la cama.'],
  ['She ___ the dishes.', ['lava', 'hace', 'saca'], 'lava', 'Lavar los platos.'],
  ['"ir de compras" means:', ['يذهب للتسوق', 'يشتري', 'يبيع'], 'يذهب للتسوق', 'يذهب للتسوق.'],
  ['"sacar la basura" means:', ['يرمي القمامة', 'يحمل القمامة', 'يشتري'], 'يرمي القمامة', 'يرمي القمامة.']
]),

L(93, 'الطلبات المهذبة', [
  ['¿Podría?', 'هل يمكنك؟'], ['¿Querría?', 'هل تود؟'], ['¿Puede?', 'هل تستطيع؟'], ['Por favor', 'من فضلك'],
  ['¿Me puede?', 'هل يمكنك لي؟'], ['Disculpe', 'عذراً'], ['Lo siento', 'آسف'], ['Perdón', 'عذراً']
], [
  ['هل يمكنك فتح النافذة؟', '¿Podría abrir la ventana?'],
  ['هل تمانع في إغلاق الباب؟', '¿Podría cerrar la puerta?'],
  ['هل يمكنني الجلوس هنا؟', '¿Puedo sentarme aquí?'],
  ['عذراً، أين الحمام؟', 'Disculpe, ¿dónde está el baño?']
], [
  ['___ cerrar la ventana?', ['¿Podría', '¿Es', '¿Tiene'], '¿Podría', 'طلب مهذب.'],
  ['___ sentarme aquí?', ['¿Puedo', '¿Soy', '¿Tengo'], '¿Puedo', '¿Puedo…؟ = هل يمكنني.'],
  ['"¿Podría?" is:', ['مهذب', 'وقح', 'أمر'], 'مهذب', 'مهذب.'],
  ['"Disculpe" means:', ['عذراً', 'شكراً', 'من فضلك'], 'عذراً', 'عذراً.']
]),

L(94, 'تقديم النصيحة', [
  ['Deberías', 'ينبغي لك'], ['Tienes que', 'يجب عليك'], ['Hay que', 'يجب أن'], ['¿Por qué no?', 'لمَ لا'],
  ['Si yo fuera tú', 'لو كنت مكانك'], ['Intenta', 'حاول أن'], ['Es buena idea', 'فكرة جيدة'], ['Te aconsejo', 'أنصحك']
], [
  ['ينبغي أن ترتاح.', 'Deberías descansar.'],
  ['من الأفضل أن ترى الطبيب.', 'Sería mejor que vieras a un médico.'],
  ['لو كنت مكانك، سأعتذر.', 'Si yo fuera tú, me disculparía.'],
  ['لمَ لا تحاول مرة أخرى؟', '¿Por qué no intentas otra vez?']
], [
  ['___ ver a un médico.', ['Deberías', 'Deber', 'Debes a'], 'Deberías', 'نصيحة = deberías.'],
  ['Si yo ___ tú, me iría.', ['fuera', 'soy', 'seré'], 'fuera', 'Si yo fuera tú.'],
  ['"¿Por qué no?" is used for:', ['النصيحة', 'السؤال', 'الرفض'], 'النصيحة', 'النصيحة.'],
  ['"Te aconsejo" is followed by:', ['infinitivo', 'subjuntivo', 'futuro'], 'infinitivo', 'Te aconsejo + مصدر.']
]),

L(95, 'التعبير عن الرأي', [
  ['En mi opinión', 'في رأيي'], ['Creo que', 'أعتقد أن'], ['Pienso que', 'أفكر أن'], ['Personalmente', 'شخصياً'],
  ['Que yo sepa', 'حسب علمي'], ['Desde mi punto de vista', 'من وجهة نظري'], ['Me parece que', 'يبدو لي'], ['Estoy seguro', 'أنا متأكد']
], [
  ['في رأيي، هذا أفضل.', 'En mi opinión, esto es mejor.'],
  ['أعتقد أنك على حق.', 'Creo que tienes razón.'],
  ['شخصياً، لا أوافق.', 'Personalmente, no estoy de acuerdo.'],
  ['من وجهة نظري، إنه خيار جيد.', 'Desde mi punto de vista, es una buena opción.']
], [
  ['___ mi opinión, es bueno.', ['En', 'Por', 'A'], 'En', 'En mi opinión.'],
  ['___ que tienes razón.', ['Creo', 'Crea', 'Creyendo'], 'Creo', 'Creo que.'],
  ['"Personalmente" means:', ['شخصياً', 'رسمياً', 'علنياً'], 'شخصياً', 'شخصياً.'],
  ['"desde mi punto de vista" means:', ['من وجهة نظري', 'من أجلي', 'ضدي'], 'من وجهة نظري', 'من وجهة نظري.']
]),

L(96, 'الموافقة والاختلاف', [
  ['Estoy de acuerdo', 'أوافق'], ['No estoy de acuerdo', 'لا أوافق'], ['Tienes razón', 'أنت على حق'], ['No creo', 'لا أعتقد'],
  ['Es verdad', 'هذا صحيح'], ['Entiendo tu punto', 'أفهم وجهة نظرك'], ['Me temo que no', 'أخشى لا'], ['Exacto', 'بالضبط']
], [
  ['أوافق معك.', 'Estoy de acuerdo contigo.'],
  ['لا أوافق.', 'No estoy de acuerdo.'],
  ['أنت على حق تماماً.', 'Tienes toda la razón.'],
  ['أخشى أنني لا أوافق.', 'Me temo que no estoy de acuerdo.']
], [
  ['___ de acuerdo contigo.', ['Estoy', 'Soy', 'Tengo'], 'Estoy', 'أوافق.'],
  ['Es ___ verdad.', ['totalmente', 'total', 'totalidad'], 'totalmente', 'Totalmente verdad.'],
  ['To express disagreement:', ['No creo', 'Exacto', 'Es verdad'], 'No creo', 'لا أعتقد.'],
  ['"Entiendo tu punto" means:', ['أفهم وجهة نظرك', 'أوافق', 'لا أوافق'], 'أفهم وجهة نظرك', 'أفهم وجهة نظرك.']
]),

L(97, 'تقديم الاقتراحات', [
  ['Vamos', 'دعنا'], ['¿Qué tal si?', 'ما رأيك لو'], ['¿Y si?', 'ماذا لو'], ['¿Por qué no?', 'لمَ لا'],
  ['Podríamos', 'يمكننا'], ['Sugiero', 'أقترح'], ['Te parece', 'ما رأيك'], ['Suena', 'يبدو']
], [
  ['دعنا نخرج الليلة.', 'Vamos a salir esta noche.'],
  ['ما رأيك في فيلم؟', '¿Qué tal si vemos una película?'],
  ['لمَ لا نأكل هنا؟', '¿Por qué no comemos aquí?'],
  ['يبدو ذلك جيداً.', 'Eso suena bien.']
], [
  ['___ al parque.', ['Vamos', 'Va', 'Vas'], 'Vamos', 'Vamos = دعنا.'],
  ['¿Qué tal si ___ un café?', ['tomamos', 'tomar', 'tomando'], 'tomamos', '¿Qué tal si + presente.'],
  ['"¿Y si?" is used for:', ['الاقتراح', 'الأمر', 'الرفض'], 'الاقتراح', 'الاقتراح.'],
  ['"Suena" is followed by:', ['adjetivo', 'sustantivo', 'verbo'], 'adjetivo', 'Suena + صفة.']
]),

L(98, 'التسوق والشكاوى', [
  ['Quejarse', 'يشتكي'], ['Defectuoso', 'معيب'], ['Reembolso', 'استرداد'], ['Cambio', 'استبدال'],
  ['Garantía', 'ضمان'], ['Gerente', 'مدير'], ['Lo siento por las molestias', 'آسف على الإزعاج'], ['Resolver', 'يحل']
], [
  ['أريد أن أشتكي.', 'Quiero quejarme.'],
  ['هذا المنتج معيب.', 'Este producto es defectuoso.'],
  ['أريد استرداد أموالي.', 'Quiero un reembolso.'],
  ['هل يمكنني استبداله؟', '¿Puedo cambiarlo?']
], [
  ['This product is ___.', ['defectuoso', 'sano', 'útil'], 'defectuoso', 'معيب.'],
  ['I want a ___.', ['reembolso', 'menú', 'llave'], 'reembolso', 'استرداد.'],
  ['"garantía" means:', ['ضمان', 'فاتورة', 'خصم'], 'ضمان', 'ضمان.'],
  ['"quejarse" means:', ['يشتكي', 'يشتري', 'يبيع'], 'يشتكي', 'يشتكي.']
]),

L(99, 'المحادثات الهاتفية المتقدمة', [
  ['Hablar con', 'يتحدث مع'], ['Esperar', 'انتظر'], ['Dejar un mensaje', 'يترك رسالة'], ['Devolver la llamada', 'يعاود الاتصال'],
  ['La línea está ocupada', 'الخط مشغول'], ['Número equivocado', 'رقم خطأ'], ['Sonar', 'يرن'], ['Corte', 'انقطاع']
], [
  ['هل يمكنني التحدث إلى أحمد؟', '¿Puedo hablar con Ahmed?'],
  ['انتظر لحظة من فضلك.', 'Espere un momento, por favor.'],
  ['سأعاود الاتصال لاحقاً.', 'Devolveré la llamada más tarde.'],
  ['الخط مشغول.', 'La línea está ocupada.']
], [
  ['Can I ___ to Ali?', ['hablar', 'decir', 'contar'], 'hablar', 'Hablar con.'],
  ['I will ___ the call later.', ['devolver', 'llamar', 'esperar'], 'devolver', 'Devolver la llamada.'],
  ['"la línea está ocupada" means:', ['الخط مشغول', 'الخط مقطوع', 'الخط خاطئ'], 'الخط مشغول', 'مشغول.'],
  ['"número equivocado" means:', ['رقم خطأ', 'الرقم صحيح', 'مكالمة'], 'رقم خطأ', 'رقم خطأ.']
]),

L(100, 'مراجعة نهائية شاملة A2', [
  ['Experiencia', 'خبرة'], ['Mejorar', 'يحسن'], ['Lograr', 'يحقق'], ['Oportunidad', 'فرصة'],
  ['Desafío', 'تحدٍ'], ['Confiado', 'واثق'], ['Éxito', 'نجاح'], ['Viaje', 'رحلة']
], [
  ['تعلمت من تجربتي.', 'Aprendí de mi experiencia.'],
  ['أريد تحسين لغتي.', 'Quiero mejorar mi idioma.'],
  ['هذه فرصة رائعة.', 'Esta es una gran oportunidad.'],
  ['التحديات تجعلنا أقوى.', 'Los desafíos nos hacen más fuertes.']
], [
  ['Quiero ___ mi español.', ['mejorar', 'mejora', 'mejorando'], 'mejorar', 'فعل = mejorar.'],
  ['Esta es una gran ___.', ['oportunidad', 'confiado', 'viaje'], 'oportunidad', 'فرصة.'],
  ['"éxito" means:', ['نجاح', 'فشل', 'تحدٍ'], 'نجاح', 'النجاح.'],
  ['"confiado" means:', ['واثق', 'خائف', 'حزين'], 'واثق', 'واثق.']
])

);

/* ===== فحص السلامة ===== */
(function validateEsA2() {
  const lessons = window.LESSONS_ES_A2;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'es-a2-' + String(index + 1).padStart(3, '0');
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
    console.error('ES A2 validation errors:', errors);
  } else {
    console.log('ES A2 loaded successfully: 100 lessons.');
  }
})();

})();