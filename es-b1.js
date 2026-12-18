(function () {
'use strict';

window.LESSONS_ES_B1 = [];

const L = (n, t, w, s, c) => ({
  id: 'es-b1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_ES_B1.push(

L(1, 'المضارع التام المستمر (Pretérito perfecto continuo)', [
  ['He estado haciendo', 'كنت أفعل (مستمر)'], ['Has estado haciendo', 'كنت تفعل'], ['Últimamente', 'مؤخراً'], ['Recientemente', 'حديثاً'],
  ['Cuánto tiempo', 'كم من الوقت'], ['Todo el día', 'طوال اليوم'], ['Desde', 'منذ'], ['Durante', 'لمدة']
], [
  ['لقد كنت أعمل هنا منذ ساعتين.', 'He estado trabajando aquí durante dos horas.'],
  ['لقد كنت أدرس الإسبانية مؤخراً.', 'Últimamente he estado estudiando español.'],
  ['كم من الوقت كنت تنتظر؟', '¿Cuánto tiempo has estado esperando?'],
  ['لقد كنت أعيش هنا منذ 2010.', 'He estado viviendo aquí desde 2010.']
], [
  ['Yo ___ estado estudiando durante 2 horas.', ['he', 'has', 'había'], 'he', 'مع yo نستخدم he estado + gerundio.'],
  ['Ella ___ estado trabajando todo el día.', ['ha', 'he', 'había'], 'ha', 'مع ella نستخدم ha estado.'],
  ['Pretérito perfecto continuo structure:', ['he/has/ha + estado + gerundio', 'he + participio', 'estaba + gerundio'], 'he/has/ha + estado + gerundio', 'التركيب الصحيح.'],
  ['"¿Cuánto tiempo?" asks about:', ['المدة', 'المكان', 'السبب'], 'المدة', 'يسأل عن المدة.']
]),

L(2, 'المضارع التام البسيط مقابل المستمر', [
  ['Terminado', 'انتهى'], ['Estado haciendo', 'كنت أفعل'], ['Justo', 'للتو'], ['Ya', 'بالفعل'],
  ['Durante', 'لمدة'], ['Desde', 'منذ'], ['Cuántos', 'كم عدد'], ['Cuánto tiempo', 'كم من الوقت'],
  ['Recientemente', 'مؤخراً'], ['Últimamente', 'حديثاً']
], [
  ['لقد قرأت هذا الكتاب.', 'He leído este libro.'],
  ['لقد كنت أقرأ لمدة ساعتين.', 'He estado leyendo durante dos horas.'],
  ['لقد انتهيت للتو.', 'Acabo de terminar.'],
  ['كم صفحة قرأت؟', '¿Cuántas páginas has leído?']
], [
  ['Yo he ___ este libro.', ['leído', 'leyendo', 'estado leyendo'], 'leído', 'عمل مكتمل = participio.'],
  ['He ___ leyendo durante una hora.', ['estado', 'sido', 'tenido'], 'estado', 'استمرار = estado + gerundio.'],
  ['Present perfect simple for:', ['أعمال مكتملة', 'أعمال مستمرة', 'الماضي'], 'أعمال مكتملة', 'للعمل المكتمل.'],
  ['Present perfect continuous for:', ['أعمال مستمرة', 'أعمال مكتملة', 'المستقبل'], 'أعمال مستمرة', 'للاستمرار.']
]),

L(3, 'الماضي التام (Pluscuamperfecto)', [
  ['Había hecho', 'كان قد فعل'], ['Había ido', 'كان قد ذهب'], ['Había visto', 'كان قد رأى'], ['Antes', 'قبل'],
  ['Después', 'بعد'], ['Ya', 'بالفعل'], ['Cuando', 'عندما'], ['Nunca', 'أبداً'],
  ['Para cuando', 'بحلول الوقت'], ['Justo', 'للتو']
], [
  ['عندما وصلت، كان قد غادر بالفعل.', 'Cuando llegué, ya se había ido.'],
  ['لم أكن قد رأيته من قبل.', 'Nunca lo había visto antes.'],
  ['كان قد أنهى عمله قبل السادسة.', 'Había terminado su trabajo antes de las seis.'],
  ['بحلول الوقت الذي وصلنا، كانوا قد أكلوا.', 'Para cuando llegamos, ya habían comido.']
], [
  ['Cuando llegué, ya ___ ido.', ['se había', 'se ha', 'se fue'], 'se había', 'Pluscuamperfecto = había + participio.'],
  ['Nunca lo ___ visto antes.', ['había', 'he', 'fue'], 'había', 'الماضي التام.'],
  ['Pluscuamperfecto structure:', ['había + participio', 'he + participio', 'estaba + gerundio'], 'había + participio', 'había + التصريف الثالث.'],
  ['"Para cuando" usually goes with:', ['الماضي التام', 'المضارع', 'المستقبل'], 'الماضي التام', 'مع الماضي التام.']
]),

L(4, 'الماضي التام المستمر (Pluscuamperfecto continuo)', [
  ['Había estado trabajando', 'كان يعمل (مستمر)'], ['Había estado esperando', 'كان ينتظر'], ['Había estado estudiando', 'كان يدرس'],
  ['Durante', 'لمدة'], ['Desde', 'منذ'], ['Todo el día', 'طوال اليوم'], ['Cuando', 'عندما'], ['Antes', 'قبل'],
  ['Cuánto tiempo', 'كم من الوقت'], ['Ya', 'بالفعل']
], [
  ['كان يعمل لمدة ساعتين عندما وصلت.', 'Había estado trabajando durante dos horas cuando llegué.'],
  ['كنت أنتظر منذ الصباح.', 'Había estado esperando desde la mañana.'],
  ['كانت تدرس طوال اليوم.', 'Había estado estudiando todo el día.'],
  ['كم من الوقت كنت تعمل هناك قبل أن تستقيل؟', '¿Cuánto tiempo habías estado trabajando allí antes de renunciar?']
], [
  ['Él ___ estado trabajando durante 2 horas.', ['había', 'ha', 'he'], 'había', 'الماضي التام المستمر.'],
  ['Habían estado esperando ___ la mañana.', ['desde', 'durante', 'hace'], 'desde', 'Desde + نقطة زمنية.'],
  ['Pluscuamperfecto continuo structure:', ['había estado + gerundio', 'he estado + gerundio', 'estaba + gerundio'], 'había estado + gerundio', 'التركيب الصحيح.'],
  ['It emphasizes:', ['مدة قبل حدث ماضٍ', 'حدث مستقبلي', 'عادة'], 'مدة قبل حدث ماضٍ', 'مدة قبل حدث ماضي.']
]),

L(5, 'الماضي التام مقابل الماضي البسيط', [
  ['Había hecho', 'كان قد فعل'], ['Hizo', 'فعل'], ['Antes', 'قبل'], ['Después', 'بعد'],
  ['Luego', 'ثم'], ['Cuando', 'عندما'], ['Ya', 'بالفعل'], ['Para cuando', 'بحلول الوقت'],
  ['Primero', 'أولاً'], ['Después de', 'بعد أن']
], [
  ['بعد أن أكل، ذهب للنوم.', 'Después de haber comido, se fue a dormir.'],
  ['عندما وصلت، كان قد رحل.', 'Cuando llegué, ya se había ido.'],
  ['أولاً أنهيت العمل، ثم خرجت.', 'Primero terminé el trabajo, luego salí.'],
  ['بحلول الوقت الذي وصلت فيه، كان قد انتهى.', 'Para cuando llegué, había terminado.']
], [
  ['Después de haber ___, se fue.', ['comido', 'come', 'comer'], 'comido', 'Después de haber + participio.'],
  ['Cuando llegué, ya ___.', ['se había ido', 'se va', 'se irá'], 'se había ido', 'حدث أسبق = pluscuamperfecto.'],
  ['Pluscuamperfecto shows:', ['الماضي الأسبق', 'الماضي اللاحق', 'الحاضر'], 'الماضي الأسبق', 'الحدث الأسبق.'],
  ['Indefinido shows:', ['الماضي اللاحق', 'الماضي الأسبق', 'الحاضر'], 'الماضي اللاحق', 'الحدث اللاحق.']
]),

L(6, 'المستقبل المستمر (Futuro continuo)', [
  ['Estaré haciendo', 'سأكون أفعل'], ['Estaré trabajando', 'سأكون أعمل'], ['Mañana a esta hora', 'غداً في هذا الوقت'],
  ['La próxima semana a esta hora', 'الأسبوع القادم في هذا الوقت'], ['Cuando', 'عندما'], ['Mientras', 'بينما'], ['Todavía', 'لا يزال'],
  ['Para', 'بحلول'], ['En', 'خلال'], ['El año que viene', 'العام القادم']
], [
  ['غداً في هذا الوقت سأكون أعمل.', 'Mañana a esta hora estaré trabajando.'],
  ['الأسبوع القادم في هذا الوقت سأكون أدرس.', 'La próxima semana a esta hora estaré estudiando.'],
  ['عندما تصل، سأكون أنتظرك.', 'Cuando llegues, estaré esperándote.'],
  ['سأكون أعيش في القاهرة العام القادم.', 'El año que viene estaré viviendo en El Cairo.']
], [
  ['Mañana a esta hora ___ trabajando.', ['estaré', 'estoy', 'estaba'], 'estaré', 'المستقبل المستمر.'],
  ['Ella ___ estudiando la próxima semana.', ['estará', 'está', 'estaba'], 'estará', 'estará + gerundio.'],
  ['Futuro continuo structure:', ['estaré + gerundio', 'habré + participio', 'habré estado + gerundio'], 'estaré + gerundio', 'التركيب الصحيح.'],
  ['It describes:', ['حدث مستمر في المستقبل', 'حدث ماضٍ', 'عادة'], 'حدث مستمر في المستقبل', 'حدث مستمر مستقبلي.']
]),

L(7, 'المستقبل التام (Futuro perfecto)', [
  ['Habré hecho', 'سأكون قد فعلت'], ['Habré terminado', 'سأكون قد انتهيت'], ['Para', 'بحلول'],
  ['Para cuando', 'بحلول الوقت'], ['Para entonces', 'بحلول ذلك الحين'], ['Antes', 'قبل'],
  ['Ya', 'بالفعل'], ['Para el año que viene', 'بحلول العام القادم'], ['Completado', 'مكتمل'], ['Terminado', 'منتهٍ']
], [
  ['بحلول الساعة الخامسة سأكون قد أنهيت.', 'Para las cinco, habré terminado.'],
  ['بحلول العام القادم سأكون قد تخرجت.', 'Para el año que viene, me habré graduado.'],
  ['بحلول الوقت الذي تصل فيه، سأكون قد انتهيت.', 'Para cuando llegues, habré terminado.'],
  ['سأكون قد قرأت الكتاب قبل الامتحان.', 'Habré leído el libro antes del examen.']
], [
  ['Para las 5, ___ terminado.', ['habré', 'estaré', 'he'], 'habré', 'Futuro perfecto.'],
  ['Futuro perfecto structure:', ['habré + participio', 'estaré + gerundio', 'he + participio'], 'habré + participio', 'التركيب الصحيح.'],
  ['It describes:', ['حدث مكتمل قبل وقت مستقبلي', 'حدث مستمر', 'عادة'], 'حدث مكتمل قبل وقت مستقبلي', 'مكتمل قبل مستقبل.'],
  ['"Para" in futuro perfecto means:', ['بحلول', 'بعد', 'خلال'], 'بحلول', 'بحلول.']
]),

L(8, 'المستقبل التام المستمر (Futuro perfecto continuo)', [
  ['Habré estado haciendo', 'سأكون قد كنت أفعل'], ['Habré estado trabajando', 'سأكون قد عملت'], ['Durante', 'لمدة'],
  ['Para', 'بحلول'], ['El mes que viene', 'الشهر القادم'], ['Para entonces', 'بحلول ذلك الحين'], ['Todo el día', 'طوال اليوم'],
  ['Horas', 'ساعات'], ['Cuando', 'عندما'], ['Años', 'سنوات']
], [
  ['بحلول الشهر القادم سأكون قد عملت هنا لمدة 5 سنوات.', 'Para el mes que viene, habré estado trabajando aquí durante 5 años.'],
  ['بحلول الوقت الذي تصل فيه، سأكون قد درست لمدة ساعتين.', 'Para cuando llegues, habré estado estudiando durante 2 horas.'],
  ['بحلول نهاية اليوم سأكون قد عملت 8 ساعات.', 'Para el final del día, habré estado trabajando durante 8 horas.']
], [
  ['Para el mes que viene, ___ estado trabajando aquí.', ['habré', 'estaré', 'he'], 'habré', 'Futuro perfecto continuo.'],
  ['Futuro perfecto continuo structure:', ['habré estado + gerundio', 'estaré + gerundio', 'habré + participio'], 'habré estado + gerundio', 'التركيب الصحيح.'],
  ['It emphasizes:', ['مدة قبل وقت مستقبلي', 'حدث ماضٍ', 'عادة'], 'مدة قبل وقت مستقبلي', 'المدة قبل المستقبل.'],
  ['"durante 5 años" shows:', ['المدة', 'النقطة', 'السبب'], 'المدة', 'المدة الزمنية.']
]),

L(9, 'الشرط الثالث (Tercer condicional)', [
  ['Habría', 'كان سـ'], ['Hubiera', 'كان قد'], ['Si', 'لو'], ['Pluscuamperfecto', 'الماضي التام'],
  ['Arrepentimiento', 'ندم'], ['Imaginar', 'يتخيل'], ['Ojalá', 'لو فقط'], ['No habría', 'ما كان سـ'],
  ['Podría haber', 'كان بإمكانه'], ['Habría hecho', 'كان سيفعل']
], [
  ['لو درست أكثر، لنجحت.', 'Si hubiera estudiado más, habría aprobado.'],
  ['لو عرفت، لكنت ساعدتك.', 'Si lo hubiera sabido, te habría ayudado.'],
  ['لو لم نتأخر، لما فاتنا القطار.', 'Si no nos hubiéramos retrasado, no habríamos perdido el tren.'],
  ['لو كان عندي وقت، لكنت ذهبت.', 'Si hubiera tenido tiempo, habría ido.']
], [
  ['Si ___ estudiado, habría aprobado.', ['hubiera', 'he', 'has'], 'hubiera', 'Si + hubiera + participio.'],
  ['Si lo hubiera sabido, te ___ ayudado.', ['habría', 'habrá', 'he'], 'habría', 'النتيجة: habría + participio.'],
  ['Tercer condicional structure:', ['Si + hubiera + participio, habría + participio', 'Si + presente, futuro', 'Si + imperfecto, condicional'], 'Si + hubiera + participio, habría + participio', 'التركيب الصحيح.'],
  ['It describes:', ['ماضٍ غير واقعي', 'حاضر', 'مستقبل'], 'ماضٍ غير واقعي', 'ماضٍ افتراضي.']
]),

L(10, 'Condicionales mixtos', [
  ['Habría', 'كان سـ'], ['Hubiera', 'كان قد'], ['Si', 'لو'], ['Estaría', 'سيكون'],
  ['Habría estado', 'كان سيكون'], ['Ahora', 'الآن'], ['Entonces', 'حينها'], ['Resultado presente', 'نتيجة حاضرة'],
  ['Resultado pasado', 'نتيجة ماضية'], ['Imaginar', 'يتخيل']
], [
  ['لو درست بجد، لكنت الآن في الجامعة.', 'Si hubiera estudiado mucho, ahora estaría en la universidad.'],
  ['لو كنت غنياً، لسافرت العام الماضي.', 'Si fuera rico, habría viajado el año pasado.'],
  ['لو لم تمطر أمس، لكنا ذهبنا.', 'Si no hubiera llovido ayer, habríamos ido.'],
  ['لو كنت مكانك، لما فعلت ذلك.', 'Si yo fuera tú, no habría hecho eso.']
], [
  ['Si hubiera estudiado, ___ en la universidad ahora.', ['estaría', 'estaré', 'estoy'], 'estaría', 'نتيجة حاضرة = condicional.'],
  ['Mixed conditional combines:', ['ماضي + حاضر', 'ماضي + ماضي', 'حاضر + حاضر'], 'ماضي + حاضر', 'يمزج الأزمنة.'],
  ['Si + pluscuamperfecto →', ['condicional (ahora)', 'futuro', 'presente'], 'condicional (ahora)', 'نتيجة حاضرة.'],
  ['Si + imperfecto →', ['habría + participio', 'futuro', 'presente'], 'habría + participio', 'نتيجة ماضية.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_ES_B1.push(

L(11, 'التمني مع ojalá (الحاضر)', [
  ['Ojalá', 'يا ليت'], ['Fuera', 'كان'], ['Tuviera', 'ملك'], ['Pudiera', 'استطاع'],
  ['Ojalá + subjuntivo', 'يا ليت + subjuntivo'], ['Presente', 'حاضر'], ['Arrepentimiento', 'ندم'], ['Querer', 'يريد'],
  ['Ahora', 'الآن'], ['Realidad', 'واقع']
], [
  ['أتمنى لو كنت طويلاً.', 'Ojalá fuera alto.'],
  ['أتمنى لو كان عندي سيارة.', 'Ojalá tuviera un coche.'],
  ['أتمنى لو أستطيع الطيران.', 'Ojalá pudiera volar.'],
  ['لو فقط أعرف الجواب.', 'Ojalá supiera la respuesta.']
], [
  ['Ojalá ___ más alto.', ['fuera', 'soy', 'seré'], 'fuera', 'Ojalá + imperfecto de subjuntivo.'],
  ['Ojalá ___ un coche.', ['tuviera', 'tengo', 'tendré'], 'tuviera', 'Ojalá + imperfecto de subjuntivo.'],
  ['Ojalá + imperfecto describes:', ['حاضر غير واقعي', 'ماضٍ', 'مستقبل'], 'حاضر غير واقعي', 'حاضر افتراضي.'],
  ['"Ojalá" means:', ['يا ليت', 'إذا', 'لأن'], 'يا ليت', 'يا ليت.']
]),

L(12, 'التمني مع ojalá (الماضي)', [
  ['Ojalá', 'يا ليت'], ['Hubiera hecho', 'كان قد فعل'], ['No hubiera hecho', 'لم يكن قد فعل'], ['Arrepentimiento', 'ندم'],
  ['Pasado', 'ماضٍ'], ['Ojalá + pluscuamperfecto', 'يا ليت + past perfect'], ['Ahora', 'الآن'], ['Entonces', 'حينها'],
  ['Ya', 'بالفعل'], ['Debería haber', 'كان ينبغي']
], [
  ['أتمنى لو درست أكثر.', 'Ojalá hubiera estudiado más.'],
  ['أتمنى لو لم أقل ذلك.', 'Ojalá no hubiera dicho eso.'],
  ['لو فقط ذهبت معك.', 'Ojalá hubiera ido contigo.'],
  ['أتمنى لو اشتريت تلك السيارة.', 'Ojalá hubiera comprado ese coche.']
], [
  ['Ojalá ___ estudiado más.', ['hubiera', 'he', 'has'], 'hubiera', 'Ojalá + pluscuamperfecto de subjuntivo.'],
  ['Ojalá + pluscuamperfecto describes:', ['ماضٍ غير واقعي', 'حاضر', 'مستقبل'], 'ماضٍ غير واقعي', 'ندم على الماضي.'],
  ['"arrepentimiento" means:', ['ندم', 'فرح', 'أمل'], 'ندم', 'الندم.'],
  ['Ojalá + pluscuamperfecto expresses:', ['ندم على الماضي', 'أمل', 'حاضر'], 'ندم على الماضي', 'ندم.']
]),

L(13, 'المبني للمجهول: الحاضر والماضي', [
  ['Se hace', 'يُصنع'], ['Se hizo', 'صُنع'], ['Se usan', 'تُستخدم'], ['Se usaron', 'استُخدمت'],
  ['Se habla', 'يُتحدَّث به'], ['Fue construido', 'بُني'], ['Se conoce', 'يُعرف'], ['Fue escrito', 'كُتب'],
  ['Por', 'بواسطة'], ['Agente', 'الفاعل']
], [
  ['القهوة تُزرع في البرازيل.', 'El café se cultiva en Brasil.'],
  ['بُني هذا المنزل عام 1900.', 'Esta casa fue construida en 1900.'],
  ['الإسبانية تُتحدث في كل مكان.', 'El español se habla en todas partes.'],
  ['كُتبت هذه الرواية بواسطة...', 'Esta novela fue escrita por...']
], [
  ['El café ___ en Brasil.', ['se cultiva', 'cultiva', 'es cultivado'], 'se cultiva', 'مبني للمجهول: se + فعل.'],
  ['La casa ___ construida en 1900.', ['fue', 'es', 'era'], 'fue', 'ماضٍ مبني للمجهول.'],
  ['Pasiva refleja structure:', ['se + verbo', 'ser + participio', 'estar + gerundio'], 'se + verbo', 'se + فعل.'],
  ['The agent is introduced by:', ['por', 'con', 'de'], 'por', 'Por + الفاعل.']
]),

L(14, 'المبني للمجهول: المستقبل والأفعال الناقصة', [
  ['Será hecho', 'سيُفعل'], ['Puede ser hecho', 'يمكن فعله'], ['Debe ser hecho', 'يجب فعله'], ['Debería ser hecho', 'ينبغي فعله'],
  ['Será construido', 'سيُبنى'], ['Pueden ser vistos', 'يمكن رؤيتها'], ['Debe ser terminado', 'يجب إنهاؤه'],
  ['Podría ser hecho', 'كان يمكن فعله'], ['Puede que sea', 'قد يكون'], ['Por', 'بواسطة']
], [
  ['سيُفتتح المتجر غداً.', 'La tienda será abierta mañana.'],
  ['يمكن رؤية النجوم بالليل.', 'Las estrellas pueden ser vistas por la noche.'],
  ['يجب إنهاء العمل اليوم.', 'El trabajo debe ser terminado hoy.'],
  ['ينبغي إرسال التقرير غداً.', 'El informe debería ser enviado mañana.']
], [
  ['La tienda ___ abierta mañana.', ['será', 'es', 'fue'], 'será', 'será + participio.'],
  ['El trabajo debe ___ terminado.', ['ser', 'estar', 'haber'], 'ser', 'modal + ser + participio.'],
  ['Pasiva with modals:', ['modal + ser + participio', 'modal + participio', 'modal + gerundio'], 'modal + ser + participio', 'التركيب الصحيح.'],
  ['"pueden ser vistos" means:', ['يمكن رؤيتها', 'تُرى', 'رأى'], 'يمكن رؤيتها', 'مبني للمجهول.']
]),

L(15, 'المبني للمجهول: الأزمنة التامة', [
  ['Se ha hecho', 'تم فعله'], ['Se había hecho', 'كان قد تم'], ['Ha sido construido', 'تم بناؤه'],
  ['Había sido escrito', 'كان قد كُتب'], ['Se han vendido', 'تم بيعها'], ['Había sido encontrado', 'كان قد وُجد'],
  ['Ya', 'بالفعل'], ['Justo', 'للتو'], ['Para cuando', 'بحلول الوقت'], ['Desde', 'منذ']
], [
  ['تم بيع كل التذاكر.', 'Se han vendido todas las entradas.'],
  ['كان قد تم بناء الجسر قبل عام 2000.', 'El puente había sido construido antes del año 2000.'],
  ['تم إرسال التقرير للتو.', 'El informe acaba de ser enviado.'],
  ['تم العثور على المفتاح أخيراً.', 'La llave ha sido encontrada finalmente.']
], [
  ['Todas las entradas ___ vendido.', ['se han', 'ha', 'habían'], 'se han', 'جمع + se han + participio.'],
  ['El puente ___ sido construido antes de 2000.', ['había', 'ha', 'se ha'], 'había', 'الماضي التام المبني للمجهول.'],
  ['Present perfect passive:', ['ha/han sido + participio', 'había sido + participio', 'es + participio'], 'ha/han sido + participio', 'التركيب الصحيح.'],
  ['Past perfect passive:', ['había sido + participio', 'ha sido + participio', 'es + participio'], 'había sido + participio', 'التركيب الصحيح.']
]),

L(16, 'Estilo indirecto: afirmaciones (avanzado)', [
  ['Dijo', 'قال'], ['Me dijo', 'أخبر'], ['Que', 'أن'], ['Afirmó', 'ادّعى'],
  ['Explicó', 'أوضح'], ['Admitió', 'اعترف'], ['Negó', 'أنكر'], ['Prometió', 'وعد'],
  ['Aceptó', 'وافق'], ['Sugirió', 'اقترح']
], [
  ['قال إنه سيسافر في اليوم التالي.', 'Dijo que viajaría al día siguiente.'],
  ['اعترف بأنه أخطأ.', 'Admitió que había cometido un error.'],
  ['وعد بأنه سيساعدني.', 'Prometió que me ayudaría.'],
  ['أوضح أنه كان مشغولاً.', 'Explicó que había estado ocupado.']
], [
  ['Dijo que ___ al día siguiente.', ['viajaría', 'viajará', 'viaja'], 'viajaría', 'Futuro → condicional.'],
  ['Admitió que ___ un error.', ['había cometido', 'ha cometido', 'cometió'], 'había cometido', 'Past → pluscuamperfecto.'],
  ['"decir" is followed by:', ['que + clause', 'object', 'to + V'], 'que + clause', 'Decir + que + جملة.'],
  ['"contar" requires:', ['object', 'que', 'to'], 'object', 'Contar + شخص.']
]),

L(17, 'Estilo indirecto: preguntas (avanzado)', [
  ['Preguntó', 'سأل'], ['Se preguntaba', 'تساءل'], ['Quería saber', 'أراد أن يعرف'], ['Si', 'إذا'],
  ['Por qué', 'لماذا'], ['Dónde', 'أين'], ['Cuándo', 'متى'], ['Cómo', 'كيف'],
  ['Palabra interrogativa', 'أداة استفهام'], ['Indirecta', 'غير مباشر']
], [
  ['سألني إذا كنت أعرف.', 'Me preguntó si lo conocía.'],
  ['أراد أن يعرف أين أعيش.', 'Quería saber dónde vivía.'],
  ['تساءلت لماذا تأخر.', 'Me pregunté por qué llegaba tarde.'],
  ['سألتني إن كنت أستطيع المساعدة.', 'Me preguntó si podía ayudar.']
], [
  ['Me preguntó ___ lo conocía.', ['si', 'que', 'qué'], 'si', 'Si للسؤال المغلق.'],
  ['Quería saber ___ vivía.', ['dónde', 'si', 'que'], 'dónde', 'Dónde للسؤال المفتوح.'],
  ['Reported questions use:', ['statement word order', 'question order', 'auxiliary'], 'statement word order', 'ترتيب الجملة الطبيعية.'],
  ['"si" is similar to:', ['if', 'that', 'what'], 'if', 'Si ≈ if.']
]),

L(18, 'Estilo indirecto: órdenes y peticiones', [
  ['Dijo', 'أخبر'], ['Pidió', 'طلب'], ['Ordenó', 'أمر'], ['Solicitó', 'طلب رسمياً'],
  ['Aconsejó', 'نصح'], ['Advirtió', 'حذر'], ['Recordó', 'ذكّر'], ['Rogó', 'توسل'],
  ['Que', 'أن'], ['Que no', 'ألا']
], [
  ['أخبرني أن أجلس.', 'Me dijo que me sentara.'],
  ['طلب مني ألا أتأخر.', 'Me pidió que no llegara tarde.'],
  ['نصحني أن أدرس أكثر.', 'Me aconsejó que estudiara más.'],
  ['حذرني من الاقتراب.', 'Me advirtió que no me acercara.']
], [
  ['Me dijo que ___ sentara.', ['me', 'se', 'te'], 'me', 'Dijo que + subjuntivo.'],
  ['Me pidió que no ___ tarde.', ['llegara', 'llego', 'llegaré'], 'llegara', 'Que no + subjuntivo.'],
  ['Reported orders use:', ['que + subjuntivo', 'que + indicativo', 'to + V'], 'que + subjuntivo', 'que + subjuntivo.'],
  ['Negative commands use:', ['que no + subjuntivo', 'no + V', 'que + indicativo'], 'que no + subjuntivo', 'que no + subjuntivo.']
]),

L(19, 'Estilo indirecto: cambios de tiempo y lugar', [
  ['Ahora → entonces', 'الآن → حينها'], ['Hoy → ese día', 'اليوم → ذلك اليوم'], ['Mañana → al día siguiente', 'غداً → اليوم التالي'],
  ['Ayer → el día anterior', 'أمس → اليوم السابق'], ['Aquí → allí', 'هنا → هناك'], ['Este → ese', 'هذا → ذلك'],
  ['Estos → esos', 'هذه → تلك'], ['Hace... → antes', 'مضى → قبل'], ['Próximo → el siguiente', 'القادم → التالي'],
  ['Pasado → el anterior', 'الماضي → السابق']
], [
  ['"Estoy aquí ahora" → dijo que estaba allí entonces.', '"أنا هنا الآن" → قال إنه كان هناك حينها.'],
  ['"Te veré mañana" → dijo que me vería al día siguiente.', '"سأراك غداً" → قال إنه سيراني في اليوم التالي.'],
  ['"Lo vi ayer" → dijo que lo había visto el día anterior.', '"التقيت به أمس" → قال إنه التقى به في اليوم السابق.']
], [
  ['"hoy" in reported speech becomes:', ['ese día', 'este día', 'mañana'], 'ese día', 'Hoy → ese día.'],
  ['"mañana" becomes:', ['al día siguiente', 'ayer', 'hoy'], 'al día siguiente', 'Mañana → al día siguiente.'],
  ['"aquí" becomes:', ['allí', 'este', 'ese'], 'allí', 'Aquí → allí.'],
  ['"ayer" becomes:', ['el día anterior', 'al día siguiente', 'ahora'], 'el día anterior', 'Ayer → el día anterior.']
]),

L(20, 'Oraciones de relativo: especificativas y explicativas', [
  ['Que', 'الذي (للأشخاص والأشياء)'], ['Quien', 'الذي (للأشخاص)'], ['El cual', 'الذي'], ['Cuyo', 'الذي (ملكية)'],
  ['Donde', 'حيث'], ['Cuando', 'حين'], ['Especificativa', 'تحديدية'], ['Explicativa', 'غير تحديدية'],
  ['Coma', 'فاصلة'], ['Información extra', 'معلومة إضافية']
], [
  ['الرجل الذي يعمل هنا هو مديري.', 'El hombre que trabaja aquí es mi jefe.'],
  ['أحمد، الذي هو طبيب، صديقي.', 'Ahmed, que es médico, es mi amigo.'],
  ['الكتاب الذي قرأته كان جيداً.', 'El libro que leí era bueno.'],
  ['القاهرة، التي هي عاصمة مصر، كبيرة.', 'El Cairo, que es la capital de Egipto, es grande.']
], [
  ['El hombre ___ trabaja aquí es mi jefe.', ['que', 'quien', 'donde'], 'que', 'Que للأشخاص.'],
  ['Ahmed, ___ es médico, es mi amigo.', ['que', 'quien', 'donde'], 'que', 'Explicativa تستخدم الفواصل.'],
  ['Explicativas use:', ['commas', 'que + clause', 'sin comas'], 'commas', 'تستخدم الفواصل.'],
  ['"cuyo" shows:', ['possession', 'place', 'time'], 'possession', 'الملكية.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_ES_B1.push(

L(21, 'Oraciones de relativo: cuyo', [
  ['Cuyo', 'الذي (ملكية)'], ['Cuya', 'التي (ملكية)'], ['Cuyos', 'الذين (ملكية)'], ['Cuyas', 'اللواتي (ملكية)'],
  ['El cual', 'الذي'], ['Del cual', 'الذي (من)'], ['Posesión', 'ملكية'], ['Coche', 'سيارة'],
  ['Libro', 'كتاب'], ['Nombre', 'اسم']
], [
  ['الرجل الذي سيارته حمراء هو جاري.', 'El hombre cuyo coche es rojo es mi vecino.'],
  ['الكتاب الذي غلافه ممزق قديم.', 'El libro cuya portada está rota es viejo.'],
  ['الفتاة التي اسمها سارة صديقتي.', 'La chica cuyo nombre es Sara es mi amiga.'],
  ['المنزل الذي بابه مفتوح فارغ.', 'La casa cuya puerta está abierta está vacía.']
], [
  ['El hombre ___ coche es rojo es mi vecino.', ['cuyo', 'que', 'quien'], 'cuyo', 'Cuyo للملكية.'],
  ['"cuyo" indicates:', ['possession', 'place', 'time'], 'possession', 'الملكية.'],
  ['La chica ___ nombre es Sara es mi amiga.', ['cuyo', 'que', 'quien'], 'cuyo', 'Cuyo للملكية.'],
  ['"del cual" is used for:', ['things', 'people', 'places'], 'things', 'للأشياء.']
]),

L(22, 'أفعال الاستنتاج (الحاضر)', [
  ['Debe de ser', 'لا بد أن يكون'], ['No puede ser', 'لا يمكن أن يكون'], ['Puede que sea', 'قد يكون'], ['Tal vez', 'ربما'],
  ['Probablemente', 'على الأرجح'], ['Seguro que', 'بالتأكيد'], ['Parece', 'يبدو'], ['Debe de estar', 'لا بد أنه']
], [
  ['هو لا بد أن يكون في المنزل لأن النور مضاء.', 'Debe de estar en casa porque la luz está encendida.'],
  ['هي لا يمكن أن تكون طبيبة، إنها صغيرة جداً.', 'No puede ser médico, es demasiado joven.'],
  ['ربما يكون في العمل.', 'Puede que esté en el trabajo.'],
  ['يبدو متعباً.', 'Parece cansado.']
], [
  ['Él ___ estar en casa, la luz está encendida.', ['debe de', 'no puede', 'puede que'], 'debe de', 'Debe de = استنتاج قوي.'],
  ['Ella ___ ser médico, es demasiado joven.', ['no puede', 'debe de', 'tal vez'], 'no puede', 'No puede = استنتاج نفي.'],
  ['"debe de estar" means:', ['لا بد أن يكون', 'لا يمكن', 'ربما'], 'لا بد أن يكون', 'استنتاج قوي.'],
  ['"no puede ser" means:', ['لا يمكن أن يكون', 'لا بد أن', 'ربما'], 'لا يمكن أن يكون', 'استنتاج نفي.']
]),

L(23, 'أفعال الاستنتاج (الماضي)', [
  ['Debe de haber hecho', 'لا بد أنه فعل'], ['No puede haber hecho', 'لا يمكن أنه فعل'], ['Puede que haya hecho', 'ربما فعل'],
  ['Tal vez', 'ربما'], ['Probablemente', 'على الأرجح'], ['Seguro que', 'بالتأكيد'], ['Parece que', 'يبدو أن'], ['Debe de haber estado', 'لا بد أنه كان']
], [
  ['لا بد أنه نسي.', 'Debe de haber olvidado.'],
  ['لا يمكن أن يكون قد قال ذلك.', 'No puede haber dicho eso.'],
  ['ربما نسي.', 'Puede que haya olvidado.'],
  ['لا بد أنه كان مريضاً.', 'Debe de haber estado enfermo.']
], [
  ['Él ___ olvidado.', ['debe de haber', 'no puede haber', 'puede que haya'], 'debe de haber', 'Debe de haber + participio.'],
  ['Él ___ dicho eso.', ['no puede haber', 'debe de haber', 'tal vez'], 'no puede haber', 'No puede haber + participio.'],
  ['"debe de haber hecho" means:', ['لا بد أنه فعل', 'لا يمكن أنه فعل', 'ربما'], 'لا بد أنه فعل', 'استنتاج ماضي.'],
  ['"puede que haya hecho" means:', ['ربما فعل', 'لا بد أنه فعل', 'لا يمكن'], 'ربما فعل', 'احتمال ماضي.']
]),

L(24, 'الأفعال الناقصة في الماضي: debería/podría/habría', [
  ['Debería haber', 'كان ينبغي'], ['No debería haber', 'ما كان ينبغي'], ['Podría haber', 'كان بإمكانه'], ['No podría haber', 'ما كان بإمكانه'],
  ['Habría', 'كان سـ'], ['No habría', 'ما كان سـ'], ['Arrepentimiento', 'ندم'], ['Crítica', 'انتقاد'],
  ['Pasado', 'ماضٍ'], ['Oportunidad', 'فرصة']
], [
  ['كان ينبغي أن تدرس أكثر.', 'Deberías haber estudiado más.'],
  ['ما كان ينبغي أن تقول ذلك.', 'No deberías haber dicho eso.'],
  ['كان بإمكانك الفوز.', 'Podrías haber ganado.'],
  ['كنت سأساعدك لكنني كنت مشغولاً.', 'Te habría ayudado pero estaba ocupado.']
], [
  ['___ haber estudiado más.', ['Deberías', 'Habrías', 'Podrías'], 'Deberías', 'Deberías haber + participio = نصيحة ماضية.'],
  ['___ haber dicho eso.', ['No deberías', 'No habrías', 'No podrías'], 'No deberías', 'No deberías haber = انتقاد.'],
  ['"debería haber" expresses:', ['arrepentimiento / crítica', 'habilidad', 'permiso'], 'arrepentimiento / crítica', 'ندم/انتقاد.'],
  ['"podría haber" expresses:', ['posibilidad pasada', 'obligación', 'hábito'], 'posibilidad pasada', 'إمكانية ماضية.']
]),

L(25, 'soler / estar acostumbrado a / acostumbrarse a', [
  ['Solía', 'كان يعتاد'], ['Estar acostumbrado a', 'معتاد على'], ['Acostumbrarse a', 'يتعوّد على'], ['Acostumbrado', 'معتاد'],
  ['Hábito', 'عادة'], ['Pasado', 'ماضٍ'], ['Ahora', 'الآن'], ['Gradualmente', 'تدريجياً'],
  ['Familiar', 'مألوف'], ['Normalmente', 'عادةً']
], [
  ['كنت ألعب التنس cuando era joven.', 'Solía jugar al tenis cuando era joven.'],
  ['أنا معتاد على الاستيقاظ مبكراً.', 'Estoy acostumbrado a despertarme temprano.'],
  ['تعوّدت على الحياة aquí.', 'Me acostumbré a vivir aquí.'],
  ['هي معتادة على العمل تحت الضغط.', 'Está acostumbrada a trabajar bajo presión.']
], [
  ['___ jugar al tenis cuando era joven.', ['Solía', 'Estaba acostumbrado a', 'Me acostumbré a'], 'Solía', 'Solía + infinitivo = عادة ماضية.'],
  ['Estoy acostumbrado a ___ temprano.', ['despertarme', 'despertar', 'despierto'], 'despertarme', 'Estar acostumbrado a + infinitivo.'],
  ['"estar acostumbrado a" is followed by:', ['infinitivo', 'gerundio', 'participio'], 'infinitivo', 'Estar acostumbrado a + infinitivo.'],
  ['"soler" expresses:', ['hábito pasado', 'hábito presente', 'futuro'], 'hábito pasado', 'عادة ماضية.']
]),

L(26, 'المصدر: أفعال تتبعها gerundio', [
  ['Disfrutar', 'يستمتع'], ['Importar', 'يهتم / يمانع'], ['Evitar', 'يتجنب'], ['Sugerir', 'يقترح'],
  ['Recomendar', 'يوصي'], ['Considerar', 'يفكر في'], ['Posponer', 'يؤجل'], ['Terminar de', 'ينتهي من'],
  ['Seguir', 'يستمر في'], ['Admitir', 'يعترف بـ']
], [
  ['أستمتع بالقراءة.', 'Disfruto leyendo.'],
  ['هل تمانع فتح النافذة؟', '¿Te importa abrir la ventana?'],
  ['تجنب الكذب.', 'Evita mentir.'],
  ['أقترح الذهاب.', 'Sugiero ir.']
], [
  ['Disfruto ___.', ['leyendo', 'leer', 'leído'], 'leyendo', 'Disfrutar + gerundio.'],
  ['¿Te importa ___ la ventana?', ['abrir', 'abriendo', 'abierto'], 'abrir', 'Importar + infinitivo.'],
  ['"sugerir" is followed by:', ['infinitivo', 'gerundio', 'participio'], 'infinitivo', 'Sugerir + infinitivo.'],
  ['"evitar" is followed by:', ['infinitivo', 'gerundio', 'participio'], 'infinitivo', 'Evitar + infinitivo.']
]),

L(27, 'المصدر: أفعال تتبعها infinitivo', [
  ['Decidir', 'يقرر'], ['Esperar', 'يأمل'], ['Planear', 'يخطط'], ['Prometer', 'يوعد'],
  ['Aceptar', 'يوافق'], ['Negarse a', 'يرفض'], ['Ofrecer', 'يعرض'], ['Querer', 'يريد'],
  ['Necesitar', 'يحتاج'], ['Lograr', 'يتمكن من']
], [
  ['قررت أن أذهب.', 'Decidí ir.'],
  ['أتمنى أن أراك.', 'Espero verte.'],
  ['وعد بأن يساعدني.', 'Prometió ayudarme.'],
  ['رفض أن يذهب.', 'Se negó a ir.']
], [
  ['___ ir.', ['Decidí', 'Decidí a', 'Decidí de'], 'Decidí', 'Decidir + infinitivo.'],
  ['Prometió ___ ayudar.', ['', 'a', 'de'], 'a', 'Prometer + infinitivo.'],
  ['"esperar" is followed by:', ['infinitivo', 'gerundio', 'que + indicativo'], 'infinitivo', 'Esperar + infinitivo.'],
  ['"negarse" is followed by:', ['a + infinitivo', 'infinitivo', 'de + infinitivo'], 'a + infinitivo', 'Negarse a + infinitivo.']
]),

L(28, 'المصدر: تغير المعنى (recordar/olvidar/dejar de)', [
  ['Recordar', 'يتذكر'], ['Olvidar', 'ينسى'], ['Dejar de', 'يتوقف عن'], ['Intentar', 'يحاول / يجرب'],
  ['Arrepentirse de', 'يندم على'], ['Significar', 'يعني'], ['Necesitar', 'يحتاج'], ['Seguir', 'يستمر'],
  ['Gustar', 'يحب'], ['Querer', 'يود']
], [
  ['تذكرت أن أغلق الباب.', 'Recordé cerrar la puerta.'],
  ['أتذكر إغلاق الباب.', 'Recuerdo haber cerrado la puerta.'],
  ['توقف عن التدخين.', 'Dejó de fumar.'],
  ['توقف ليدخن سيجارة.', 'Se detuvo para fumar.']
], [
  ['Recuerdo ___ la puerta (already locked).', ['haber cerrado', 'cerrar', 'cerrando'], 'haber cerrado', 'Recordar + haber + participio = يتذكر حدثاً ماضياً.'],
  ['Dejó ___ fumar.', ['de', 'a', 'para'], 'de', 'Dejar de + infinitivo = يتوقف عن.'],
  ['Se detuvo ___ fumar.', ['para', 'de', 'a'], 'para', 'Se detuvo para = يتوقف لـ.'],
  ['"arrepentirse de + infinitivo" means:', ['يندم على', 'يحاول', 'يتوقف'], 'يندم على', 'ندم على.']
]),

L(29, 'التسبب: hacerse algo', [
  ['Hacerse', 'يُرتب لفعل شيء'], ['Mandarse', 'يأمر بفعل شيء'], ['Cortarse el pelo', 'يقص شعره'], ['Reparar el coche', 'يصلح سيارته'],
  ['Pintar la casa', 'يدهن منزله'], ['Mantenimiento', 'صيانة'], ['Organizar', 'يرتب'], ['Contratar', 'يستأجر'],
  ['Arreglar', 'يصلح'], ['Hecho', 'منتهٍ']
], [
  ['قصصت شعري.', 'Me corté el pelo.'],
  ['أصلحت سيارتي.', 'Mandé reparar mi coche.'],
  ['دهنت منزلي.', 'Mandé pintar mi casa.'],
  ['نظفت الحديقة.', 'Limpié el jardín.']
], [
  ['Me ___ el pelo.', ['corté', 'corté a', 'hice'], 'corté', 'Cortarse el pelo = يقص شعره.'],
  ['Mandé ___ mi coche.', ['reparar', 'reparo', 'reparado'], 'reparar', 'Mandar + infinitivo.'],
  ['Causative structure:', ['hacerse / mandar + infinitivo', 'hacerse + participio', 'tener + participio'], 'hacerse / mandar + infinitivo', 'التركيب الصحيح.'],
  ['It means:', ['arrange for something to be done', 'do something yourself', 'refuse to do'], 'arrange for something to be done', 'ترتيب فعل شيء.']
]),

L(30, 'الأسئلة: الفاعل مقابل المفعول', [
  ['Quién', 'من'], ['Qué', 'ماذا'], ['Pregunta de sujeto', 'سؤال الفاعل'], ['Pregunta de objeto', 'سؤال المفعول'],
  ['Auxiliar', 'فعل مساعد'], ['Do / does', 'فعل مساعد'], ['Did', 'فعل مساعد'], ['Palabra interrogativa', 'أداة استفهام'],
  ['Respuesta', 'إجابة'], ['Sujeto', 'فاعل']
], [
  ['من اتصل؟', '¿Quién llamó?'],
  ['من اتصلت به؟', '¿A quién llamaste?'],
  ['ماذا حدث؟', '¿Qué pasó?'],
  ['ماذا فعلت؟', '¿Qué hiciste?']
], [
  ['___ llamó?', ['Quién', 'A quién', 'Quién a'], 'Quién', 'سؤال فاعل بدون مساعد.'],
  ['¿A quién ___?', ['llamaste', 'llamó', 'llamas'], 'llamaste', 'سؤال مفعول يحتاج مفعولاً.'],
  ['Subject questions don’t use:', ['auxiliary', 'question word', 'verb'], 'auxiliary', 'لا تستخدم المساعد.'],
  ['Object questions use:', ['auxiliary', 'no auxiliary', 'that'], 'auxiliary', 'تستخدم المساعد.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_ES_B1.push(

L(31, 'Question Tags المتقدمة', [
  ['¿Verdad?', 'أليس كذلك؟'], ['¿No?', 'أليس كذلك؟'], ['¿Cierto?', 'صحيح؟'], ['¿Eh?', 'أليس كذلك؟'],
  ['¿Vamos?', 'دعنا؟'], ['¿Y yo?', 'وأنا؟'], ['¿Tú también?', 'أنت أيضاً؟'], ['¿O no?', 'أم لا؟']
], [
  ['أنت طالب، أليس كذلك؟', 'Eres estudiante, ¿verdad?'],
  ['هي لن تأتي، أليس كذلك؟', 'Ella no vendrá, ¿verdad?'],
  ['دعنا نذهب، أليس كذلك؟', 'Vamos, ¿no?'],
  ['هو لم ينهِ، أليس كذلك؟', 'Él no ha terminado, ¿verdad?']
], [
  ['Eres estudiante, ___?', ['¿verdad?', '¿eres?', '¿sí?'], '¿verdad?', 'Tag للتأكيد.'],
  ['Vamos, ___?', ['¿no?', '¿vamos?', '¿sí?'], '¿no?', 'Tag مع دعنا.'],
  ['After "Vamos", tag is:', ['¿no?', '¿sí?', '¿verdad?'], '¿no?', '¿No? للتأكيد.'],
  ['With negative statement, tag is:', ['positive question', 'negative', 'same'], 'positive question', 'Tag عكس الجملة.']
]),

L(32, 'أدوات التعريف (متقدم)', [
  ['El', 'أداة تعريف مذكر'], ['La', 'أداة تعريف مؤنث'], ['Los', 'أداة تعريف جمع مذكر'], ['Las', 'أداة تعريف جمع مؤنث'],
  ['Un', 'أداة تنكير مذكر'], ['Una', 'أداة تنكير مؤنث'], ['Unos', 'أداة تنكير جمع مذكر'], ['Unas', 'أداة تنكير جمع مؤنث'],
  ['Definido', 'معرف'], ['Indefinido', 'نكرة']
], [
  ['رأيت كلباً. الكلب كان كبيراً.', 'Vi un perro. El perro era grande.'],
  ['الشمس مشرقة.', 'El sol brilla.'],
  ['أحب الموسيقى.', 'Me gusta la música.'],
  ['هو الأفضل.', 'Él es el mejor.']
], [
  ['Vi ___ perro.', ['un', 'una', 'el'], 'un', 'الذكر الأول = un.'],
  ['___ sol brilla.', ['El', 'Un', 'Una'], 'El', 'فريد = el.'],
  ['We use "el" for:', ['specific / unique', 'general', 'first mention'], 'specific / unique', 'المحدد/الفريد.'],
  ['Zero article is used with:', ['general plural / uncountable', 'specific', 'unique'], 'general plural / uncountable', 'الجمع العام/غير المعدود.']
]),

L(33, 'المحددات الكمية (متقدم)', [
  ['Ambos', 'كلا'], ['Cualquiera', 'أي من'], ['Ninguno', 'لا هذا ولا ذاك'], ['Todos', 'كل'],
  ['Ninguno', 'لا شيء'], ['Cada', 'كل واحد'], ['Todo', 'كل'], ['Pocos', 'قليل (معدود)'],
  ['Poco', 'قليل (غير معدود)'], ['Mucho', 'الكثير من']
], [
  ['كلا الفريقين فاز.', 'Ambos equipos ganaron.'],
  ['أي من الكتابين جيد.', 'Cualquiera de los dos libros es bueno.'],
  ['لا أحد منهم جاء.', 'Ninguno de ellos vino.'],
  ['كل طالب يجب أن يقرأ.', 'Cada estudiante debe leer.']
], [
  ['___ equipos ganaron.', ['Ambos', 'Todos', 'Cualquiera'], 'Ambos', 'Ambos للاثنين.'],
  ['___ de ellos vino.', ['Ninguno', 'Cualquiera', 'Ambos'], 'Ninguno', 'Ninguno = لا أحد.'],
  ['"ambos" is used for:', ['اثنين', 'أكثر من اثنين', 'واحد'], 'اثنين', 'للاثنين.'],
  ['"ninguno" means:', ['لا هذا ولا ذاك', 'كلاهما', 'أحدهما'], 'لا هذا ولا ذاك', 'لا هذا ولا ذاك.']
]),

L(34, 'tan / tal / demasiado / suficiente (متقدم)', [
  ['Tan...que', 'لدرجة أن'], ['Tal...que', 'لدرجة أن'], ['Demasiado...para', 'أكثر من اللازم لـ'], ['Suficiente para', 'بما يكفي لـ'],
  ['Tanto', 'كثير جداً'], ['Tantos', 'عدد كبير جداً'], ['Tal', 'مثل هذا'], ['Demasiado', 'كثير جداً'],
  ['Demasiados', 'عدد كبير جداً'], ['Muy poco', 'قليل جداً']
], [
  ['كان الجو حاراً جداً لدرجة أننا لم نخرج.', 'Hacía tanto calor que no salimos.'],
  ['كان يوماً جميلاً لدرجة أننا خرجنا.', 'Fue un día tan bonito que salimos.'],
  ['هو صغير جداً على القيادة.', 'Es demasiado joven para conducir.'],
  ['هو كبير بما يكفي للقيادة.', 'Es lo suficientemente mayor para conducir.']
], [
  ['___ calor que no salimos.', ['Hacía tanto', 'Hacía tan', 'Hacía tal'], 'Hacía tanto', 'Tanto + اسم.'],
  ['Fue un día ___ bonito que salimos.', ['tan', 'tanto', 'tal'], 'tan', 'Tan + صفة.'],
  ['"demasiado" + adjective + "para":', ['demasiado joven para conducir', 'demasiado joven por conducir', 'demasiado joven a conducir'], 'demasiado joven para conducir', 'التركيب الصحيح.'],
  ['"suficiente" comes:', ['after adjective', 'before adjective', 'before verb'], 'after adjective', 'بعد الصفة.']
]),

L(35, 'أدوات الربط: التناقض', [
  ['Aunque', 'رغم أن'], ['A pesar de', 'رغم'], ['Sin embargo', 'لكن'], ['No obstante', 'ومع ذلك'],
  ['Mientras que', 'بينما'], ['Pero', 'لكن'], ['Aun así', 'حتى مع ذلك'], ['De todas formas', 'على أي حال']
], [
  ['رغم أنه متعب، فهو يعمل.', 'Aunque está cansado, trabaja.'],
  ['رغم التعب، فهو يعمل.', 'A pesar del cansancio, trabaja.'],
  ['الجو بارد، لكنه خرج.', 'Hace frío; sin embargo, salió.'],
  ['أحب الشاي بينما تفضل هي القهوة.', 'Me gusta el té, mientras que ella prefiere el café.']
], [
  ['___ está cansado, trabaja.', ['Aunque', 'A pesar de', 'Sin embargo'], 'Aunque', 'Aunque + جملة.'],
  ['___ del cansancio, trabaja.', ['A pesar', 'Aunque', 'Sin embargo'], 'A pesar', 'A pesar de + اسم.'],
  ['"a pesar de" is followed by:', ['noun / infinitive', 'clause', 'verb'], 'noun / infinitive', 'اسم أو infinitivo.'],
  ['"sin embargo" is a:', ['conjunction adverb', 'preposition', 'conjunction'], 'conjunction adverb', 'ظرف ربط.']
]),

L(36, 'أدوات الربط: السبب والنتيجة', [
  ['Porque', 'لأن'], ['Como', 'بما أن'], ['Ya que', 'بما أن'], ['Por lo tanto', 'لذلك'],
  ['Así que', 'لذلك'], ['En consecuencia', 'وبالتالي'], ['Debido a', 'بسبب'], ['Gracias a', 'بفضل'],
  ['Como resultado', 'نتيجة لذلك'], ['Por eso', 'لهذا السبب']
], [
  ['تأخرت لأن الباص كان متأخراً.', 'Llegué tarde porque el autobús llegó tarde.'],
  ['كان المطر غزيراً، لذلك لم نخرج.', 'Llovía mucho; por lo tanto, no salimos.'],
  ['بسبب الطقس، ألغي الرحلة.', 'Debido al tiempo, el viaje fue cancelado.'],
  ['كنت متعباً، لهذا السبب نمت.', 'Estaba cansado, por eso dormí.']
], [
  ['Llegué tarde ___ el autobús llegó tarde.', ['porque', 'debido a', 'por lo tanto'], 'porque', 'Porque + جملة.'],
  ['___ el tiempo, el viaje fue cancelado.', ['Debido al', 'Porque', 'Por lo tanto'], 'Debido al', 'Debido a + اسم.'],
  ['"por lo tanto" means:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'لذلك.'],
  ['"debido a" is followed by:', ['noun', 'clause', 'verb'], 'noun', 'اسم.']
]),

L(37, 'أدوات الربط: الهدف والنتيجة', [
  ['Para', 'لـ'], ['Para que', 'لكي'], ['A fin de', 'لكي'], ['Con el fin de', 'كي'],
  ['Así que', 'لذلك'], ['De modo que', 'لذلك'], ['De manera que', 'بحيث'], ['Por', 'لـ'],
  ['Con', 'بـ'], ['Sin', 'بدون']
], [
  ['أدرس لأنجح.', 'Estudio para aprobar.'],
  ['أدرس لكي أنجح.', 'Estudio para que apruebe.'],
  ['أنا هنا للتعلم.', 'Estoy aquí para aprender.']
], [
  ['Estudio ___ aprobar.', ['para', 'por', 'con'], 'para', 'Para + infinitivo.'],
  ['Estudio ___ que apruebe.', ['para', 'por', 'con'], 'para', 'Para que + subjuntivo.'],
  ['"para que" is followed by:', ['subjuntivo', 'indicativo', 'infinitivo'], 'subjuntivo', 'Para que + subjuntivo.'],
  ['"para" + infinitive is:', ['purpose', 'cause', 'contrast'], 'purpose', 'الهدف.']
]),

L(38, 'القلب (Inversión) - أساسي', [
  ['Nunca', 'أبداً'], ['Rara vez', 'نادراً'], ['Apenas', 'بالكاد'], ['Tan pronto como', 'ما إن'],
  ['No solo', 'ليس فقط'], ['Bajo ninguna circunstancia', 'تحت أي ظرف'], ['En ningún caso', 'لأي سبب'], ['Jamás', 'أبداً']
], [
  ['لم أرَ شيئاً كهذا من قبل.', 'Nunca he visto algo así.'],
  ['نادراً ما أذهب إلى هناك.', 'Rara vez voy allí.'],
  ['ليس فقط هو ذكي، بل أيضاً مجتهد.', 'No solo es inteligente, sino también trabajador.']
], [
  ['Nunca ___ visto algo así.', ['he', 'vi', 'había'], 'he', 'بعد Nunca نستخدم المضارع التام.'],
  ['Rara vez ___ allí.', ['voy', 'ir', 'fui'], 'voy', 'بعد Rara vez نقلب.'],
  ['Inversion means:', ['auxiliary before subject', 'subject before auxiliary', 'no subject'], 'auxiliary before subject', 'المساعد قبل الفاعل.'],
  ['After "nunca" at the beginning:', ['invert subject/verb', 'normal order', 'no inversion'], 'invert subject/verb', 'نقلب.']
]),

L(39, 'الجمل المشقوقة (Cleft Sentences)', [
  ['Es...que', 'إنه...الذي'], ['Fue...que', 'كان...الذي'], ['Lo que...es', 'ما...هو'], ['Lo que necesito es', 'ما أحتاجه هو'],
  ['Es porque', 'إنه بسبب'], ['La razón es', 'السبب هو'], ['Todo lo que quiero', 'كل ما أريده'], ['La cosa que', 'الشيء الذي']
], [
  ['ما أحتاجه هو المال.', 'Lo que necesito es dinero.'],
  ['كان أحمد هو من اتصل.', 'Fue Ahmed quien llamó.'],
  ['كان ذلك في عام 1990.', 'Fue en 1990 cuando ocurrió.'],
  ['كل ما أريده هو السلام.', 'Todo lo que quiero es paz.']
], [
  ['___ necesito es dinero.', ['Lo que', 'Que', 'Es'], 'Lo que', 'Lo que necesito es…'],
  ['Fue Ahmed ___ llamó.', ['quien', 'que', 'cual'], 'quien', 'Fue… quien للأشخاص.'],
  ['Cleft sentences emphasize:', ['part of sentence', 'whole sentence', 'nothing'], 'part of sentence', 'جزءاً من الجملة.'],
  ['"Lo que necesito es":', ['structure of cleft', 'question', 'negative'], 'structure of cleft', 'تركيب مشقوق.']
]),

L(40, 'الحذف والاستبدال (Yo también / Yo tampoco)', [
  ['Yo también', 'وأنا أيضاً'], ['Yo tampoco', 'وأنا أيضاً (نفي)'], ['A mí también', 'وأنا أيضاً'], ['A mí tampoco', 'وأنا أيضاً (نفي)'],
  ['Yo sí', 'أنا نعم'], ['Yo no', 'أنا لا'], ['También', 'أيضاً'], ['Tampoco', 'ولا أنا']
], [
  ['أحب القهوة. - وأنا أيضاً.', 'Me gusta el café. - A mí también.'],
  ['لا أحب الشاي. - وأنا أيضاً.', 'No me gusta el té. - A mí tampoco.'],
  ['أنا متعب. - وأنا أيضاً.', 'Estoy cansado. - Yo también.'],
  ['لا أستطيع السباحة. - وأنا أيضاً.', 'No puedo nadar. - Yo tampoco.']
], [
  ['Me gusta el café. - ___ también.', ['A mí', 'Yo', 'Mí'], 'A mí', 'A mí también للإثبات.'],
  ['No me gusta el té. - ___ tampoco.', ['A mí', 'Yo', 'Mí'], 'A mí', 'A mí tampoco للنفي.'],
  ['"A mí también" means:', ['وأنا أيضاً', 'أنا لا', 'ربما'], 'وأنا أيضاً', 'اتفاق إيجابي.'],
  ['"A mí tampoco" means:', ['وأنا أيضاً (نفي)', 'وأنا أيضاً (إيجاب)', 'لا أعرف'], 'وأنا أيضاً (نفي)', 'اتفاق نفي.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_ES_B1.push(

L(41, 'مفردات: العمل والحياة المهنية', [
  ['Carrera', 'مسار مهني'], ['Profesión', 'مهنة'], ['Ascenso', 'ترقية'], ['Renuncia', 'استقالة'],
  ['Salario', 'راتب'], ['Beneficios', 'مزايا'], ['Fecha límite', 'موعد نهائي'], ['Colega', 'زميل'],
  ['Empleado', 'موظف'], ['Empleador', 'صاحب العمل']
], [
  ['أريد تحسين مسيرتي المهنية.', 'Quiero mejorar mi carrera.'],
  ['حصلت على ترقية.', 'Conseguí un ascenso.'],
  ['قدمت استقالتي.', 'Presenté mi renuncia.'],
  ['الراتب جيد والمزايا أفضل.', 'El salario es bueno y los beneficios son mejores.']
], [
  ['Consiguió un ___.', ['ascenso', 'renuncia', 'fecha'], 'ascenso', 'ترقية.'],
  ['Presentó su ___.', ['renuncia', 'ascenso', 'salario'], 'renuncia', 'استقالة.'],
  ['"carrera" means:', ['مسار مهني', 'وظيفة', 'راتب'], 'مسار مهني', 'المسار المهني.'],
  ['"beneficios" means:', ['مزايا', 'رواتب', 'خصومات'], 'مزايا', 'المزايا.']
]),

L(42, 'مفردات: مقابلات العمل', [
  ['CV', 'سيرة ذاتية'], ['Carta de presentación', 'خطاب تقديم'], ['Referencia', 'توصية'], ['Candidato', 'مرشح'],
  ['Cualificación', 'مؤهل'], ['Experiencia', 'خبرة'], ['Fortalezas', 'نقاط قوة'], ['Debilidades', 'نقاط ضعف'],
  ['Expectativas salariales', 'توقعات الراتب'], ['Contratar', 'يوظف']
], [
  ['أرسلت سيرتي الذاتية.', 'Envié mi CV.'],
  ['أحتاج خطاب تقديم.', 'Necesito una carta de presentación.'],
  ['ما هي توقعاتك للراتب؟', '¿Cuáles son tus expectativas salariales?'],
  ['ما هي نقاط قوتك وضعفك؟', '¿Cuáles son tus fortalezas y debilidades?']
], [
  ['Envié mi ___.', ['CV', 'referencia', 'candidato'], 'CV', 'السيرة الذاتية.'],
  ['A person applying for a job:', ['candidato', 'empleador', 'referencia'], 'candidato', 'المرشح.'],
  ['"referencia" means:', ['توصية', 'سيرة', 'مقابلة'], 'توصية', 'التوصية.'],
  ['"expectativas salariales":', ['توقعات الراتب', 'الراتب الحالي', 'مزايا'], 'توقعات الراتب', 'توقعات الراتب.']
]),

L(43, 'مفردات: التعليم والتعلم', [
  ['Plan de estudios', 'منهج'], ['Programa', 'مقرر'], ['Conferencia', 'محاضرة'], ['Seminario', 'ندوة'],
  ['Tutoría', 'درس تعليمي'], ['Tarea', 'تكليف'], ['Plazo', 'موعد نهائي'], ['Nota', 'درجة'],
  ['Certificado', 'شهادة'], ['Título', 'مؤهل']
], [
  ['المنهج صعب هذا العام.', 'El plan de estudios es difícil este año.'],
  ['لدي محاضرة غداً.', 'Tengo una conferencia mañana.'],
  ['سلمت التكليف قبل الموعد النهائي.', 'Entregué la tarea antes del plazo.'],
  ['حصلت على شهادة.', 'Obtuve un certificado.']
], [
  ['El ___ es difícil.', ['plan de estudios', 'conferencia', 'nota'], 'plan de estudios', 'المنهج.'],
  ['Tengo una ___ mañana.', ['conferencia', 'certificado', 'plazo'], 'conferencia', 'المحاضرة.'],
  ['"plazo" means:', ['موعد نهائي', 'محاضرة', 'درجة'], 'موعد نهائي', 'الموعد النهائي.'],
  ['"título" means:', ['مؤهل', 'شهادة', 'منهج'], 'مؤهل', 'المؤهل.']
]),

L(44, 'مفردات: الحياة الجامعية', [
  ['Campus', 'حرم جامعي'], ['Residencia', 'سكن جامعي'], ['Facultad', 'كلية'], ['Semestre', 'فصل دراسي'],
  ['Beca', 'منحة'], ['Matrícula', 'رسوم دراسية'], ['Graduación', 'تخرج'], ['Alumno', 'خريج'],
  ['Sindicato estudiantil', 'اتحاد الطلاب'], ['Profesor', 'أستاذ جامعي']
], [
  ['الحرم الجامعي كبير.', 'El campus es grande.'],
  ['أعيش في السكن الجامعي.', 'Vivo en la residencia.'],
  ['حصلت على منحة دراسية.', 'Obtuve una beca.'],
  ['التخرج في يونيو.', 'La graduación es en junio.']
], [
  ['Vivo en la ___.', ['residencia', 'campus', 'facultad'], 'residencia', 'السكن الجامعي.'],
  ['Obtuve una ___.', ['beca', 'matrícula', 'graduación'], 'beca', 'المنحة.'],
  ['"matrícula" means:', ['رسوم دراسية', 'منحة', 'فصل'], 'رسوم دراسية', 'الرسوم.'],
  ['"campus" means:', ['حرم جامعي', 'سكن', 'كلية'], 'حرم جامعي', 'الحرم الجامعي.']
]),

L(45, 'مفردات: الصحة واللياقة', [
  ['Aptitud física', 'لياقة'], ['Entrenamiento', 'تمرين'], ['Gimnasio', 'نادٍ رياضي'], ['Ejercicio', 'تمرين'],
  ['Músculo', 'عضلة'], ['Resistencia', 'تحمل'], ['Lesión', 'إصابة'], ['Calentamiento', 'إحماء'],
  ['Estirar', 'يتمدد'], ['Entrenador', 'مدرب']
], [
  ['أذهب إلى النادي كل يوم.', 'Voy al gimnasio todos los días.'],
  ['أحتاج لتمرين.', 'Necesito un entrenamiento.'],
  ['أصبت في المباراة.', 'Me lesioné en el partido.'],
  ['الإحماء مهم.', 'El calentamiento es importante.']
], [
  ['Voy al ___.', ['gimnasio', 'aptitud', 'músculo'], 'gimnasio', 'النادي.'],
  ['Me ___ en el partido.', ['lesioné', 'entrené', 'estiré'], 'lesioné', 'أصبت.'],
  ['"resistencia" means:', ['تحمل', 'عضلة', 'إحماء'], 'تحمل', 'التحمل.'],
  ['"entrenamiento" means:', ['تمرين', 'عضلة', 'نادٍ'], 'تمرين', 'التمرين.']
]),

L(46, 'مفردات: الغذاء والتغذية', [
  ['Nutrición', 'تغذية'], ['Dieta', 'نظام غذائي'], ['Calorías', 'سعرات حرارية'], ['Proteína', 'بروتين'],
  ['Carbohidratos', 'كربوهيدرات'], ['Vitaminas', 'فيتامينات'], ['Dieta equilibrada', 'نظام متوازن'],
  ['Comida basura', 'طعام غير صحي'], ['Orgánico', 'عضوي'], ['Vegetariano', 'نباتي']
], [
  ['تحتاج نظاماً غذائياً متوازناً.', 'Necesitas una dieta equilibrada.'],
  ['كم عدد السعرات؟', '¿Cuántas calorías?'],
  ['البروتين مهم للعضلات.', 'La proteína es importante para los músculos.'],
  ['الأكل الصحي أفضل.', 'La comida sana es mejor.']
], [
  ['Necesitas una ___ equilibrada.', ['dieta', 'calorías', 'proteína'], 'dieta', 'النظام الغذائي.'],
  ['La proteína es importante para los ___.', ['músculos', 'calorías', 'vitaminas'], 'músculos', 'العضلات.'],
  ['"calorías" means:', ['سعرات حرارية', 'بروتين', 'فيتامينات'], 'سعرات حرارية', 'السعرات.'],
  ['"vegetariano" means:', ['نباتي', 'لحوم', 'عضوي'], 'نباتي', 'نباتي.']
]),

L(47, 'مفردات: النوم والراحة', [
  ['Insomnio', 'أرق'], ['Siesta', 'قيلولة'], ['Privación del sueño', 'حرمان من النوم'], ['Hora de dormir', 'وقت النوم'],
  ['Alarma', 'منبه'], ['Agotado', 'منهك'], ['Refrescar', 'ينعش'], ['Descanso', 'راحة'],
  ['Sueño', 'حلم'], ['Roncar', 'يشخر']
], [
  ['أعاني من الأرق.', 'Sufro de insomnio.'],
  ['آخذ قيلولة قصيرة.', 'Tomo una siesta corta.'],
  ['أنا منهك.', 'Estoy agotado.'],
  ['أحتاج للراحة.', 'Necesito descansar.']
], [
  ['Sufro de ___.', ['insomnio', 'siesta', 'alarma'], 'insomnio', 'الأرق.'],
  ['Tomo una ___ corta.', ['siesta', 'sueño', 'descanso'], 'siesta', 'قيلولة.'],
  ['"agotado" means:', ['منهك', 'منعش', 'نائم'], 'منهك', 'منهك.'],
  ['"refrescar" means:', ['ينعش', 'ينام', 'يحلم'], 'ينعش', 'ينعش.']
]),

L(48, 'مفردات: التوتر والصحة النفسية', [
  ['Estrés', 'توتر'], ['Ansiedad', 'قلق'], ['Depresión', 'اكتئاب'], ['Terapia', 'علاج'],
  ['Relajarse', 'يسترخي'], ['Meditación', 'تأمل'], ['Bienestar', 'رفاهية'], ['Afrontar', 'يتعامل'],
  ['Presión', 'ضغط'], ['Apoyo', 'دعم']
], [
  ['أعاني من التوتر.', 'Sufro de estrés.'],
  ['أحتاج للاسترخاء.', 'Necesito relajarme.'],
  ['التأمل يساعد.', 'La meditación ayuda.'],
  ['الصحة النفسية مهمة.', 'La salud mental es importante.']
], [
  ['Sufro de ___.', ['estrés', 'apoyo', 'terapia'], 'estrés', 'التوتر.'],
  ['___ ayuda.', ['La meditación', 'La presión', 'La ansiedad'], 'La meditación', 'التأمل.'],
  ['"ansiedad" means:', ['قلق', 'توتر', 'اكتئاب'], 'قلق', 'القلق.'],
  ['"afrontar" means:', ['يتعامل', 'يسترخي', 'ينام'], 'يتعامل', 'يتعامل.']
]),

L(49, 'مفردات: البيئة والمناخ', [
  ['Cambio climático', 'تغير المناخ'], ['Calentamiento global', 'الاحتباس الحراري'], ['Efecto invernadero', 'تأثير الدفيئة'],
  ['Huella de carbono', 'بصمة كربونية'], ['Emisión', 'انبعاث'], ['Sostenible', 'مستدام'],
  ['Renovable', 'متجدد'], ['Deforestación', 'إزالة الغابات'], ['Ecosistema', 'نظام بيئي'], ['Biodiversidad', 'تنوع حيوي']
], [
  ['تغير المناخ مشكلة كبيرة.', 'El cambio climático es un gran problema.'],
  ['يجب تقليل الانبعاثات.', 'Debemos reducir las emisiones.'],
  ['الطاقة المتجددة مهمة.', 'La energía renovable es importante.'],
  ['إزالة الغابات خطيرة.', 'La deforestación es peligrosa.']
], [
  ['___ climático es un problema.', ['El cambio', 'La huella', 'El efecto'], 'El cambio', 'تغير المناخ.'],
  ['Debemos reducir las ___.', ['emisiones', 'ecosistemas', 'huellas'], 'emisiones', 'الانبعاثات.'],
  ['"sostenible" means:', ['مستدام', 'متجدد', 'خطير'], 'مستدام', 'مستدام.'],
  ['"biodiversidad" means:', ['تنوع حيوي', 'انبعاث', 'غابات'], 'تنوع حيوي', 'التنوع الحيوي.']
]),

L(50, 'مفردات: التلوث وإعادة التدوير', [
  ['Contaminación', 'تلوث'], ['Residuos', 'نفايات'], ['Reciclar', 'يعيد التدوير'], ['Reutilizar', 'يعيد الاستخدام'],
  ['Reducir', 'يقلل'], ['Vertedero', 'مكب نفايات'], ['Plástico', 'بلاستيك'], ['Tóxico', 'سام'],
  ['Contaminar', 'يلوث'], ['Desechar', 'يتخلص']
], [
  ['التلوث يزداد.', 'La contaminación aumenta.'],
  ['يجب إعادة التدوير.', 'Debemos reciclar.'],
  ['البلاستيك خطر.', 'El plástico es peligroso.'],
  ['تخلص من النفايات بشكل صحيح.', 'Desecha los residuos correctamente.']
], [
  ['Debemos ___.', ['reciclar', 'contaminar', 'desechar'], 'reciclar', 'إعادة التدوير.'],
  ['___ es peligroso.', ['El plástico', 'Los residuos', 'Reciclar'], 'El plástico', 'البلاستيك.'],
  ['"tóxico" means:', ['سام', 'آمن', 'نظيف'], 'سام', 'سام.'],
  ['"vertedero" means:', ['مكب نفايات', 'مصنع', 'حديقة'], 'مكب نفايات', 'مكب النفايات.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_ES_B1.push(

L(51, 'مفردات: الطاقة المتجددة', [
  ['Solar', 'شمسي'], ['Eólica', 'رياح'], ['Hidráulica', 'مائي'], ['Geotérmica', 'حراري أرضي'],
  ['Renovable', 'متجدد'], ['Sostenible', 'مستدام'], ['Combustible fósil', 'وقود أحفوري'], ['Carbono', 'كربون'],
  ['Emisión', 'انبعاث'], ['Fuente', 'مصدر']
], [
  ['الطاقة الشمسية نظيفة.', 'La energía solar es limpia.'],
  ['طاقة الرياح متجددة.', 'La energía eólica es renovable.'],
  ['يجب التوقف عن الوقود الأحفوري.', 'Debemos dejar los combustibles fósiles.'],
  ['يمكن استخدام مصادر متجددة.', 'Podemos usar fuentes renovables.']
], [
  ['___ energía es limpia.', ['La solar', 'El fósil', 'El carbono'], 'La solar', 'الشمسية.'],
  ['La energía eólica es ___.', ['renovable', 'fósil', 'tóxica'], 'renovable', 'متجددة.'],
  ['"combustible fósil" means:', ['وقود أحفوري', 'طاقة شمسية', 'رياح'], 'وقود أحفوري', 'الوقود الأحفوري.'],
  ['"emisión" means:', ['انبعاثات', 'مصادر', 'كربون'], 'انبعاثات', 'الانبعاثات.']
]),

L(52, 'مفردات: التكنولوجيا والابتكار', [
  ['Innovación', 'ابتكار'], ['Invento', 'اختراع'], ['Avance', 'اختراق'], ['Dispositivo', 'أداة'],
  ['Aparato', 'جهاز'], ['Alta tecnología', 'عالي التقنية'], ['Actualización', 'ترقية'], ['Obsoleto', 'متقادم'],
  ['Vanguardista', 'رائد'], ['Prototipo', 'نموذج أولي']
], [
  ['هذه تقنية رائدة.', 'Esta es tecnología vanguardista.'],
  ['يحتاج الجهاز لتحديث.', 'El dispositivo necesita una actualización.'],
  ['الاختراع مذهل.', 'El invento es asombroso.'],
  ['الطرق التقليدية أصبحت متقادمة.', 'Los métodos tradicionales se han vuelto obsoletos.']
], [
  ['Esta es tecnología ___.', ['vanguardista', 'obsoleta', 'fósil'], 'vanguardista', 'رائد.'],
  ['El dispositivo necesita una ___.', ['actualización', 'invención', 'aparato'], 'actualización', 'ترقية.'],
  ['"innovación" means:', ['ابتكار', 'اختراع', 'تقنية'], 'ابتكار', 'الابتكار.'],
  ['"obsoleto" means:', ['متقادم', 'رائد', 'جديد'], 'متقادم', 'متقادم.']
]),

L(53, 'مفردات: الإنترنت والتواصل الاجتماعي', [
  ['Plataforma', 'منصة'], ['Viral', 'فيروسي'], ['Influencer', 'مؤثر'], ['Contenido', 'محتوى'],
  ['Privacidad', 'خصوصية'], ['Ciberseguridad', 'أمن سيبراني'], ['Huella digital', 'بصمة رقمية'], ['En línea', 'عبر الإنترنت'],
  ['Subir', 'يرفع'], ['Descargar', 'يحمّل']
], [
  ['الفيديو أصبح فيروسياً.', 'El vídeo se hizo viral.'],
  ['المؤثر مشهور.', 'El influencer es famoso.'],
  ['الخصوصية مهمة.', 'La privacidad es importante.'],
  ['لدي بصمة رقمية.', 'Tengo una huella digital.']
], [
  ['El vídeo se hizo ___.', ['viral', 'en línea', 'contenido'], 'viral', 'فيروسي.'],
  ['___ es importante.', ['La privacidad', 'El contenido', 'La plataforma'], 'La privacidad', 'الخصوصية.'],
  ['"influencer" means:', ['مؤثر', 'منصة', 'محتوى'], 'مؤثر', 'المؤثر.'],
  ['"ciberseguridad" means:', ['أمن سيبراني', 'خصوصية', 'إنترنت'], 'أمن سيبراني', 'الأمن السيبراني.']
]),

L(54, 'مفردات: الذكاء الاصطناعي', [
  ['Inteligencia artificial', 'ذكاء اصطناعي'], ['Aprendizaje automático', 'تعلم آلي'], ['Algoritmo', 'خوارزمية'], ['Robot', 'روبوت'],
  ['Automatización', 'أتمتة'], ['Datos', 'بيانات'], ['Programación', 'برمجة'], ['Chatbot', 'روبوت محادثة'],
  ['Autónomo', 'ذاتي'], ['Virtual', 'افتراضي']
], [
  ['الذكاء الاصطناعي يتطور بسرعة.', 'La IA se desarrolla rápidamente.'],
  ['الخوارزمية تحلل البيانات.', 'El algoritmo analiza los datos.'],
  ['الروبوتات تعمل في المصانع.', 'Los robots trabajan en las fábricas.'],
  ['الأتمتة توفر الوقت.', 'La automatización ahorra tiempo.']
], [
  ['IA means:', ['inteligencia artificial', 'internet automático', 'entrada avanzada'], 'inteligencia artificial', 'الذكاء الاصطناعي.'],
  ['___ analiza los datos.', ['El algoritmo', 'El robot', 'El chatbot'], 'El algoritmo', 'الخوارزمية.'],
  ['"automatización" means:', ['أتمتة', 'برمجة', 'بيانات'], 'أتمتة', 'الأتمتة.'],
  ['"autónomo" means:', ['ذاتي', 'افتراضي', 'آلي'], 'ذاتي', 'ذاتي.']
]),

L(55, 'مفردات: السفر والسياحة', [
  ['Destino', 'وجهة'], ['Itinerario', 'خطة رحلة'], ['Alojamiento', 'إقامة'], ['Turismo', 'مشاهدة المعالم'],
  ['Recuerdo', 'تذكار'], ['Atracción turística', 'معلم سياحي'], ['Viaje organizado', 'رحلة منظمة'],
  ['Mochilero', 'سفر بالحقيبة'], ['Cocina local', 'مأكولات محلية'], ['Seguro de viaje', 'تأمين سفر']
], [
  ['ما هي وجهتك؟', '¿Cuál es tu destino?'],
  ['أحتاج خطة رحلة.', 'Necesito un itinerario.'],
  ['الإقامة جيدة.', 'El alojamiento es bueno.'],
  ['أحب المأكولات المحلية.', 'Me encanta la cocina local.']
], [
  ['¿Cuál es tu ___?', ['destino', 'recuerdo', 'itinerario'], 'destino', 'الوجهة.'],
  ['Necesito un ___.', ['itinerario', 'alojamiento', 'recuerdo'], 'itinerario', 'خطة الرحلة.'],
  ['"alojamiento" means:', ['إقامة', 'وجهة', 'تذكار'], 'إقامة', 'الإقامة.'],
  ['"recuerdo" means:', ['تذكار', 'رحلة', 'وجهة'], 'تذكار', 'التذكار.']
]),

L(56, 'مفردات: النقل والمرور', [
  ['Atasco', 'زحام مروري'], ['Hora punta', 'ساعة الذروة'], ['Transporte público', 'نقل عام'], ['Tarifa', 'أجرة'],
  ['Peatón', 'مشاة'], ['Ciclista', 'راكب دراجة'], ['Carril', 'مسار'], ['Autopista', 'طريق سريع'],
  ['Semáforo', 'إشارة مرور'], ['Paso de cebra', 'معبر مشاة']
], [
  ['الزحام المروري فظيع.', 'El atasco es terrible.'],
  ['أستخدم النقل العام.', 'Uso el transporte público.'],
  ['ساعة الذروة مزدحمة.', 'La hora punta está llena.'],
  ['هناك إشارة مرور.', 'Hay un semáforo.']
], [
  ['El ___ es terrible.', ['atasco', 'tarifa', 'carril'], 'atasco', 'الزحام المروري.'],
  ['Uso el transporte ___.', ['público', 'peatón', 'tarifa'], 'público', 'النقل العام.'],
  ['"tarifa" means:', ['أجرة', 'مسار', 'زحام'], 'أجرة', 'الأجرة.'],
  ['"peatón" means:', ['مشاة', 'سائق', 'راكب دراجة'], 'مشاة', 'المشاة.']
]),

L(57, 'مفردات: الإقامة والسكن', [
  ['Alquiler', 'إيجار'], ['Hipoteca', 'رهن عقاري'], ['Casero', 'مالك'], ['Inquilino', 'مستأجر'],
  ['Contrato de alquiler', 'عقد إيجار'], ['Servicios', 'خدمات'], ['Amueblado', 'مفروش'], ['Depósito', 'وديعة'],
  ['Barrio', 'حي'], ['Mudarse', 'ينتقل للسكن']
], [
  ['أدفع الإيجار شهرياً.', 'Pago el alquiler mensualmente.'],
  ['المالك لطيف.', 'El casero es amable.'],
  ['الشقة مفروشة.', 'El piso está amueblado.'],
  ['أحتاج وديعة.', 'Necesito un depósito.']
], [
  ['Pago el ___.', ['alquiler', 'depósito', 'contrato'], 'alquiler', 'الإيجار.'],
  ['El ___ es amable.', ['casero', 'inquilino', 'depósito'], 'casero', 'المالك.'],
  ['"hipoteca" means:', ['رهن عقاري', 'إيجار', 'وديعة'], 'رهن عقاري', 'الرهن العقاري.'],
  ['"amueblado" means:', ['مفروش', 'فارغ', 'جديد'], 'مفروش', 'مفروش.']
]),

L(58, 'مفردات: المال والبنوك', [
  ['Cuenta', 'حساب'], ['Tipo de interés', 'سعر فائدة'], ['Préstamo', 'قرض'], ['Hipoteca', 'رهن عقاري'],
  ['Moneda', 'عملة'], ['Tipo de cambio', 'سعر صرف'], ['Transferencia', 'تحويل'], ['Retirar', 'يسحب'],
  ['Depositar', 'يودع'], ['Ahorros', 'مدخرات']
], [
  ['أريد فتح حساب.', 'Quiero abrir una cuenta.'],
  ['ما سعر الفائدة؟', '¿Cuál es el tipo de interés?'],
  ['أحتاج قرضاً.', 'Necesito un préstamo.'],
  ['أريد تحويل الأموال.', 'Quiero hacer una transferencia.']
], [
  ['Quiero abrir una ___.', ['cuenta', 'préstamo', 'transferencia'], 'cuenta', 'الحساب.'],
  ['¿Cuál es el tipo de ___?', ['interés', 'transferencia', 'cambio'], 'interés', 'سعر الفائدة.'],
  ['"préstamo" means:', ['قرض', 'حساب', 'عملة'], 'قرض', 'القرض.'],
  ['"retirar" means:', ['يسحب', 'يودع', 'يحول'], 'يسحب', 'يسحب.']
]),

L(59, 'مفردات: التسوق والاستهلاكية', [
  ['Consumidor', 'مستهلك'], ['Marca', 'ماركة'], ['Descuento', 'خصم'], ['Ganga', 'صفقة'],
  ['Reembolso', 'استرداد'], ['Garantía', 'ضمان'], ['Compra', 'شراء'], ['Recibo', 'إيصال'],
  ['Tarjeta de fidelidad', 'بطاقة ولاء'], ['Compra compulsiva', 'جولة تسوق']
], [
  ['المستهلك يشتري كثيراً.', 'El consumidor compra mucho.'],
  ['هذه ماركة مشهورة.', 'Esta es una marca famosa.'],
  ['كانت صفقة رابحة.', 'Fue una ganga.'],
  ['أريد استرداد أموالي.', 'Quiero un reembolso.']
], [
  ['Esta es una ___ famosa.', ['marca', 'ganga', 'compra'], 'marca', 'الماركة.'],
  ['Fue una ___.', ['ganga', 'marca', 'recibo'], 'ganga', 'الصفقة.'],
  ['"consumidor" means:', ['مستهلك', 'بائع', 'ماركة'], 'مستهلك', 'المستهلك.'],
  ['"compra" means:', ['شراء', 'بيع', 'استرداد'], 'شراء', 'الشراء.']
]),

L(60, 'مفردات: الإعلانات', [
  ['Anuncio', 'إعلان'], ['Comercial', 'إعلان تجاري'], ['Campaña', 'حملة'], ['Eslogan', 'شعار'],
  ['Público objetivo', 'جمهور مستهدف'], ['Valla publicitaria', 'لوحة إعلانية'], ['Patrocinador', 'راعٍ'], ['Promocionar', 'يروّج'],
  ['Conciencia de marca', 'وعي بالعلامة'], ['Avalar', 'يؤيد']
], [
  ['الإعلان مشهور.', 'El anuncio es famoso.'],
  ['الحملة الإعلانية ناجحة.', 'La campaña publicitaria es exitosa.'],
  ['الشعار جذاب.', 'El eslogan es pegadizo.'],
  ['الجمهور المستهدف شباب.', 'El público objetivo son los jóvenes.']
], [
  ['El ___ es famoso.', ['anuncio', 'eslogan', 'campaña'], 'anuncio', 'الإعلان.'],
  ['El ___ es pegadizo.', ['eslogan', 'campaña', 'marca'], 'eslogan', 'الشعار.'],
  ['"campaña" means:', ['حملة', 'إعلان', 'شعار'], 'حملة', 'الحملة.'],
  ['"público objetivo" means:', ['الجمهور المستهدف', 'الراعي', 'الشعار'], 'الجمهور المستهدف', 'الجمهور المستهدف.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_ES_B1.push(

L(61, 'مفردات: الإعلام والأخبار', [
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
  ['"última hora" means:', ['خبر عاجل', 'مقال', 'مقابلة'], 'خبر عاجل', 'خبر عاجل.'],
  ['"editorial" means:', ['مقال افتتاحي', 'خبر', 'تغطية'], 'مقال افتتاحي', 'مقال افتتاحي.']
]),

L(62, 'مفردات: التلفاز والبث', [
  ['Canal', 'قناة'], ['Plataforma de streaming', 'خدمة بث'], ['Serie', 'مسلسل'], ['Episodio', 'حلقة'],
  ['Temporada', 'موسم'], ['Documental', 'وثائقي'], ['Reality show', 'برنامج واقعي'], ['Comedia', 'مسلسل كوميدي'],
  ['Subtítulos', 'ترجمة'], ['Ver de un tirón', 'مشاهدة متواصلة']
], [
  ['المسلسل رائع.', 'La serie es genial.'],
  ['شاهدت الحلقة الأخيرة.', 'Vi el último episodio.'],
  ['الوثائقي مفيد.', 'El documental es útil.'],
  ['أشاهد مع الترجمة.', 'Veo con subtítulos.']
], [
  ['Vi el último ___.', ['episodio', 'temporada', 'serie'], 'episodio', 'الحلقة.'],
  ['El ___ es útil.', ['documental', 'comedia', 'canal'], 'documental', 'الوثائقي.'],
  ['"ver de un tirón" means:', ['مشاهدة متواصلة', 'بث', 'ترجمة'], 'مشاهدة متواصلة', 'المشاهدة المتواصلة.'],
  ['"plataforma de streaming" means:', ['خدمة بث', 'قناة', 'مسلسل'], 'خدمة بث', 'خدمة البث.']
]),

L(63, 'مفردات: السينما والأفلام', [
  ['Trama', 'حبكة'], ['Personaje', 'شخصية'], ['Director', 'مخرج'], ['Banda sonora', 'موسيقى تصويرية'],
  ['Secuela', 'جزء ثانٍ'], ['Precuela', 'جزء سابق'], ['Efectos especiales', 'مؤثرات خاصة'], ['Reparto', 'طاقم الممثلين'],
  ['Taquilla', 'شباك التذاكر'], ['Guion', 'سيناريو']
], [
  ['الحبكة مثيرة.', 'La trama es emocionante.'],
  ['الشخصية الرئيسية رائعة.', 'El personaje principal es genial.'],
  ['الموسيقى التصويرية جميلة.', 'La banda sonora es hermosa.'],
  ['المخرج مشهور.', 'El director es famoso.']
], [
  ['La ___ es emocionante.', ['trama', 'reparto', 'secuela'], 'trama', 'الحبكة.'],
  ['La ___ es hermosa.', ['banda sonora', 'trama', 'reparto'], 'banda sonora', 'الموسيقى.'],
  ['"secuela" means:', ['جزء ثانٍ', 'جزء سابق', 'حبكة'], 'جزء ثانٍ', 'الجزء الثاني.'],
  ['"reparto" means:', ['طاقم الممثلين', 'مخرج', 'مؤثرات'], 'طاقم الممثلين', 'طاقم الممثلين.']
]),

L(64, 'مفردات: الموسيقى والفنون', [
  ['Género', 'نوع فني'], ['Melodía', 'لحن'], ['Letra', 'كلمات الأغنية'], ['Ritmo', 'إيقاع'],
  ['Orquesta', 'أوركسترا'], ['Director de orquesta', 'قائد أوركسترا'], ['Exposición', 'معرض'], ['Galería', 'صالة عرض'],
  ['Obra maestra', 'تحفة فنية'], ['Escultura', 'نحت']
], [
  ['هذه الأغنية جميلة.', 'Esta canción es hermosa.'],
  ['كلمات الأغنية رائعة.', 'La letra es hermosa.'],
  ['المعرض مثير.', 'La exposición es interesante.'],
  ['النحت تحفة فنية.', 'La escultura es una obra maestra.']
], [
  ['La ___ es hermosa.', ['letra', 'melodía', 'ritmo'], 'letra', 'الكلمات.'],
  ['La ___ es una obra maestra.', ['escultura', 'letra', 'género'], 'escultura', 'النحت.'],
  ['"género" means:', ['نوع فني', 'لحن', 'إيقاع'], 'نوع فني', 'النوع الفني.'],
  ['"galería" means:', ['صالة عرض', 'أوركسترا', 'نحت'], 'صالة عرض', 'صالة العرض.']
]),

L(65, 'مفردات: الأدب والقراءة', [
  ['Novela', 'رواية'], ['Poesía', 'شعر'], ['Autor', 'مؤلف'], ['Trama', 'حبكة'],
  ['Personaje', 'شخصية'], ['Ficción', 'خيال'], ['No ficción', 'غير خيالي'], ['Biografía', 'سيرة'],
  ['Autobiografía', 'سيرة ذاتية'], ['Best seller', 'الأكثر مبيعاً']
], [
  ['أقرأ رواية.', 'Estoy leyendo una novela.'],
  ['المؤلف مشهور.', 'El autor es famoso.'],
  ['أحب الشعر.', 'Me encanta la poesía.'],
  ['هذه السيرة الذاتية مؤثرة.', 'Esta autobiografía es conmovedora.']
], [
  ['Estoy leyendo una ___.', ['novela', 'autor', 'poesía'], 'novela', 'الرواية.'],
  ['El ___ es famoso.', ['autor', 'novela', 'trama'], 'autor', 'المؤلف.'],
  ['"ficción" means:', ['خيال', 'واقع', 'شعر'], 'خيال', 'الخيال.'],
  ['"biografía" means:', ['سيرة', 'رواية', 'شعر'], 'سيرة', 'السيرة.']
]),

L(66, 'مفردات: الرياضة والتمارين', [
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
  ['"espectador" means:', ['متفرج', 'لاعب', 'مدرب'], 'متفرج', 'المتفرج.'],
  ['"adversario" means:', ['خصم', 'زميل', 'حكم'], 'خصم', 'الخصم.']
]),

L(67, 'مفردات: الهوايات ووقت الفراغ', [
  ['Hobby', 'هواية'], ['Pasatiempo', 'تسلية'], ['Coleccionar', 'يجمع'], ['Fotografía', 'تصوير'],
  ['Jardinería', 'بستنة'], ['Punto', 'حياكة'], ['Ajedrez', 'شطرنج'], ['Pesca', 'صيد'],
  ['Senderismo', 'مشي طويل'], ['Pintura', 'رسم']
], [
  ['هوايتي التصوير.', 'Mi hobby es la fotografía.'],
  ['أحب جمع الطوابع.', 'Me encanta coleccionar sellos.'],
  ['البستنة مريحة.', 'La jardinería es relajante.'],
  ['ألعب الشطرنج.', 'Juego al ajedrez.']
], [
  ['Mi ___ es la fotografía.', ['hobby', 'pasatiempo', 'coleccionar'], 'hobby', 'الهواية.'],
  ['Me encanta ___ sellos.', ['coleccionar', 'colecciono', 'colección'], 'coleccionar', 'جمع.'],
  ['"pasatiempo" means:', ['تسلية', 'هواية', 'عمل'], 'تسلية', 'التسلية.'],
  ['"punto" means:', ['حياكة', 'رسم', 'صيد'], 'حياكة', 'الحياكة.']
]),

L(68, 'مفردات: الطعام والطبخ', [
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
  ['"cocina" means:', ['مطبخ / طعام', 'وصفة', 'مكون'], 'مطبخ / طعام', 'المطبخ.'],
  ['"condimento" means:', ['توابل', 'مكون', 'وصفة'], 'توابل', 'التوابل.']
]),

L(69, 'مفردات: المطاعم وتناول الطعام خارجاً', [
  ['Reserva', 'حجز'], ['Menú', 'قائمة'], ['Camarero', 'نادل'], ['Cuenta', 'فاتورة'],
  ['Propina', 'بقشيش'], ['Entrante', 'مقبلات'], ['Plato principal', 'طبق رئيسي'], ['Postre', 'حلوى'],
  ['Para llevar', 'طلب خارجي'], ['Vegetariano', 'نباتي']
], [
  ['لدي حجز.', 'Tengo una reserva.'],
  ['القائمة متنوعة.', 'El menú es variado.'],
  ['أريد الفاتورة.', 'Quiero la cuenta.'],
  ['سأطلب طبقاً رئيسياً.', 'Voy a pedir un plato principal.']
], [
  ['Tengo una ___.', ['reserva', 'cuenta', 'propina'], 'reserva', 'الحجز.'],
  ['Quiero la ___.', ['cuenta', 'menú', 'propina'], 'cuenta', 'الفاتورة.'],
  ['"propina" means:', ['بقشيش', 'فاتورة', 'حجز'], 'بقشيش', 'البقشيش.'],
  ['"para llevar" means:', ['طلب خارجي', 'مقبلات', 'حلوى'], 'طلب خارجي', 'الطلب الخارجي.']
]),

L(70, 'مفردات: الثقافة والتقاليد', [
  ['Cultura', 'ثقافة'], ['Costumbre', 'عرف'], ['Tradición', 'تقليد'], ['Patrimonio', 'تراث'],
  ['Creencia', 'معتقد'], ['Festival', 'مهرجان'], ['Folclore', 'فلكلور'], ['Generación', 'جيل'],
  ['Ritual', 'طقس'], ['Celebrar', 'يحتفل']
], [
  ['الثقافة العربية غنية.', 'La cultura árabe es rica.'],
  ['هذا تقليد قديم.', 'Esta es una tradición antigua.'],
  ['التراث مهم.', 'El patrimonio es importante.'],
  ['نحتفل بالمهرجان.', 'Celebramos el festival.']
], [
  ['La ___ es rica.', ['cultura', 'costumbre', 'ritual'], 'cultura', 'الثقافة.'],
  ['Esta es una antigua ___.', ['tradición', 'patrimonio', 'festival'], 'tradición', 'التقليد.'],
  ['"patrimonio" means:', ['تراث', 'ثقافة', 'تقليد'], 'تراث', 'التراث.'],
  ['"ritual" means:', ['طقس', 'مهرجان', 'عرف'], 'طقس', 'الطقس.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_ES_B1.push(

L(71, 'مفردات: الأعياد والاحتفالات', [
  ['Celebrar', 'يحتفل'], ['Festival', 'مهرجان'], ['Aniversario', 'ذكرى سنوية'], ['Ceremonia', 'حفل'],
  ['Desfile', 'استعراض'], ['Fuegos artificiales', 'ألعاب نارية'], ['Decoración', 'زينة'], ['Regalo', 'هدية'],
  ['Invitado', 'ضيف'], ['Tradicional', 'تقليدي']
], [
  ['نحتفل بالعيد.', 'Celebramos la fiesta.'],
  ['الحفل رائع.', 'La ceremonia es maravillosa.'],
  ['هناك ألعاب نارية.', 'Hay fuegos artificiales.'],
  ['الهدايا جميلة.', 'Los regalos son hermosos.']
], [
  ['___ la fiesta.', ['Celebramos', 'Celebra', 'Celebrando'], 'Celebramos', 'نحتفل.'],
  ['Hay ___.', ['fuegos artificiales', 'regalos', 'invitados'], 'fuegos artificiales', 'الألعاب النارية.'],
  ['"aniversario" means:', ['ذكرى سنوية', 'حفل', 'استعراض'], 'ذكرى سنوية', 'الذكرى السنوية.'],
  ['"ceremonia" means:', ['حفل', 'عيد', 'هدية'], 'حفل', 'الحفل.']
]),

L(72, 'مفردات: العلاقات الأسرية', [
  ['Pariente', 'قريب'], ['Hermano', 'شقيق'], ['Suegros', 'أهل الزوج/الزوجة'], ['Generación', 'جيل'],
  ['Educación', 'تربية'], ['Familia nuclear', 'أسرة نووية'], ['Familia extensa', 'أسرة ممتدة'], ['Antepasado', 'سلف'],
  ['Descendiente', 'سليل'], ['Tutor', 'ولي أمر']
], [
  ['عائلتي كبيرة.', 'Mi familia es grande.'],
  ['لدي ثلاثة أشقاء.', 'Tengo tres hermanos.'],
  ['جدي هو الجيل الأكبر.', 'Mi abuelo es la generación mayor.'],
  ['تربيتي كانت صارمة.', 'Mi educación fue estricta.']
], [
  ['Tengo tres ___.', ['hermanos', 'antepasados', 'parientes'], 'hermanos', 'الأشقاء.'],
  ['Mi ___ fue estricta.', ['educación', 'generación', 'tutor'], 'educación', 'التربية.'],
  ['"antepasado" means:', ['سلف', 'سليل', 'قريب'], 'سلف', 'السلف.'],
  ['"descendiente" means:', ['سليل', 'سلف', 'جد'], 'سليل', 'السليل.']
]),

L(73, 'مفردات: الصداقة', [
  ['Amistad', 'صداقة'], ['Leal', 'مخلص'], ['De confianza', 'موثوق'], ['Solidario', 'داعم'],
  ['Compañero', 'رفيق'], ['Conocido', 'معرفة'], ['Vínculo', 'رابطة'], ['Mantener el contacto', 'يتواصل'],
  ['Enfadarse', 'يتشاجر'], ['Hacer las paces', 'يتصالح']
], [
  ['الصداقة كنز.', 'La amistad es un tesoro.'],
  ['صديقي مخلص.', 'Mi amigo es leal.'],
  ['نحن على تواصل دائم.', 'Mantenemos el contacto regularmente.'],
  ['تشاجرنا ثم تصالحنا.', 'Nos enfadamos y luego hicimos las paces.']
], [
  ['La amistad es un ___.', ['tesoro', 'vínculo', 'compañero'], 'tesoro', 'كنز.'],
  ['Mi amigo es ___.', ['leal', 'conocido', 'vínculo'], 'leal', 'مخلص.'],
  ['"conocido" means:', ['معرفة', 'صديق', 'رفيق'], 'معرفة', 'المعرفة.'],
  ['"mantener el contacto" means:', ['يتواصل', 'يتشاجر', 'يتصالح'], 'يتواصل', 'يتواصل.']
]),

L(74, 'مفردات: الحب والزواج', [
  ['Romance', 'رومانسية'], ['Relación', 'علاقة'], ['Cita', 'موعد'], ['Compromiso', 'خطوبة'],
  ['Boda', 'زفاف'], ['Matrimonio', 'زواج'], ['Divorcio', 'طلاق'], ['Pareja', 'زوجان'],
  ['Cónyuge', 'زوج/زوجة'], ['Pareja', 'شريك']
], [
  ['علاقتنا قوية.', 'Nuestra relación es fuerte.'],
  ['خطوبتنا في الصيف.', 'Nuestro compromiso es en verano.'],
  ['الزفاف في يونيو.', 'La boda es en junio.'],
  ['هم زوجان سعيدان.', 'Son una pareja feliz.']
], [
  ['Nuestra ___ es fuerte.', ['relación', 'compromiso', 'boda'], 'relación', 'العلاقة.'],
  ['La ___ es en junio.', ['boda', 'compromiso', 'cita'], 'boda', 'الزفاف.'],
  ['"compromiso" means:', ['خطوبة', 'زواج', 'طلاق'], 'خطوبة', 'الخطوبة.'],
  ['"cónyuge" means:', ['زوج/زوجة', 'شريك', 'زوجان'], 'زوج/زوجة', 'الزوج/الزوجة.']
]),

L(75, 'مفردات: المشاعر والأحاسيس', [
  ['Emocionado', 'متحمس'], ['Nervioso', 'متوتر'], ['Ansioso', 'قلق'], ['Decepcionado', 'محبط'],
  ['Agradecido', 'ممتن'], ['Celoso', 'غيور'], ['Avergonzado', 'محرج'], ['Frustrado', 'محبط'],
  ['Aliviado', 'مرتاح'], ['Abrumado', 'مثقل']
], [
  ['أنا متحمس للرحلة.', 'Estoy emocionado por el viaje.'],
  ['أشعر بالقلق.', 'Me siento ansioso.'],
  ['أنا ممتن لمساعدتك.', 'Estoy agradecido por tu ayuda.'],
  ['شعرت بالإحراج.', 'Me sentí avergonzado.']
], [
  ['Estoy ___ por el viaje.', ['emocionado', 'agradecido', 'aliviado'], 'emocionado', 'متحمس.'],
  ['Estoy ___ por tu ayuda.', ['agradecido', 'celoso', 'nervioso'], 'agradecido', 'ممتن.'],
  ['"celoso" means:', ['غيور', 'متحمس', 'قلق'], 'غيور', 'غيور.'],
  ['"aliviado" means:', ['مرتاح', 'قلق', 'محبط'], 'مرتاح', 'مرتاح.']
]),

L(76, 'مفردات: الشخصية والطبع', [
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
  ['"terco" means:', ['عنيد', 'صبور', 'كريم'], 'عنيد', 'عنيد.'],
  ['"pesimista" means:', ['متشائم', 'متفائل', 'طموح'], 'متشائم', 'متشائم.']
]),

L(77, 'مفردات: المظهر والموضة', [
  ['De moda', 'عصري'], ['Elegante', 'أنيق'], ['Formal', 'رسمي'], ['Casual', 'غير رسمي'],
  ['Con estilo', 'أنيق'], ['Conjunto', 'ملابس كاملة'], ['Accesorio', 'إكسسوار'], ['Arreglado', 'مهندم'],
  ['Bien vestido', 'أنيق'], ['Tendencia', 'اتجاه']
], [
  ['ملابسه أنيقة.', 'Su ropa es elegante.'],
  ['الزي غير رسمي.', 'El conjunto es casual.'],
  ['هو أنيق.', 'Él está bien vestido.'],
  ['الموضة تتغير.', 'La moda cambia.']
], [
  ['Su ropa es ___.', ['elegante', 'casual', 'de moda'], 'elegante', 'أنيقة.'],
  ['Él está ___.', ['bien vestido', 'casual', 'con estilo'], 'bien vestido', 'أنيق.'],
  ['"accesorio" means:', ['إكسسوار', 'زي', 'موضة'], 'إكسسوار', 'الإكسسوار.'],
  ['"de moda" means:', ['عصري', 'رسمي', 'أنيق'], 'عصري', 'عصري.']
]),

L(78, 'مفردات: الحياة في المدينة مقابل الريف', [
  ['Urbano', 'حضري'], ['Rural', 'ريفي'], ['Campo', 'ريف'], ['Afueras', 'ضاحية'],
  ['Centro de la ciudad', 'وسط المدينة'], ['Desplazamiento', 'تنقل'], ['Contaminación', 'تلوث'], ['Tranquilo', 'هادئ'],
  ['Lleno', 'مزدحم'], ['Servicios', 'مرافق']
], [
  ['الحياة في المدينة مزدحمة.', 'La vida urbana está llena.'],
  ['الريف هادئ.', 'El campo es tranquilo.'],
  ['أتنقل يومياً.', 'Me desplazo a diario.'],
  ['المدينة بها مرافق أكثر.', 'La ciudad tiene más servicios.']
], [
  ['La vida ___ está llena.', ['urbana', 'rural', 'campo'], 'urbana', 'الحضرية.'],
  ['El ___ es tranquilo.', ['campo', 'centro', 'afueras'], 'campo', 'الريف.'],
  ['"rural" means:', ['ريفي', 'حضري', 'ضاحية'], 'ريفي', 'ريفي.'],
  ['"desplazamiento" means:', ['تنقل', 'سكن', 'عمل'], 'تنقل', 'التنقل.']
]),

L(79, 'مفردات: الجيرة والمجتمع', [
  ['Barrio', 'حي'], ['Comunidad', 'مجتمع'], ['Residente', 'مقيم'], ['Local', 'محلي'],
  ['Voluntario', 'متطوع'], ['Caridad', 'عمل خيري'], ['Evento', 'حدث'], ['Participar', 'يشارك'],
  ['Apoyo', 'دعم'], ['Llevarse bien', 'يتفاهم']
], [
  ['الجيرة هادئة.', 'El barrio es tranquilo.'],
  ['أنا متطوع.', 'Soy voluntario.'],
  ['نشارك في الأنشطة.', 'Participamos en eventos.'],
  ['أتفق مع جيراني.', 'Me llevo bien con mis vecinos.']
], [
  ['El ___ es tranquilo.', ['barrio', 'comunidad', 'residente'], 'barrio', 'الحي.'],
  ['Soy ___.', ['voluntario', 'residente', 'local'], 'voluntario', 'متطوع.'],
  ['"residente" means:', ['مقيم', 'متطوع', 'محلي'], 'مقيم', 'المقيم.'],
  ['"llevarse bien" means:', ['يتفاهم', 'يتشاجر', 'يشارك'], 'يتفاهم', 'يتفاهم.']
]),

L(80, 'مفردات: الجريمة والقانون', [
  ['Crimen', 'جريمة'], ['Criminal', 'مجرم'], ['Robo', 'سرقة'], ['Atraco', 'سطو'],
  ['Asesinato', 'قتل'], ['Castigo', 'عقاب'], ['Tribunal', 'محكمة'], ['Juez', 'قاضٍ'],
  ['Abogado', 'محامٍ'], ['Sentencia', 'حكم']
], [
  ['الجريمة تزداد.', 'El crimen aumenta.'],
  ['الشرطة تحقق.', 'La policía investiga.'],
  ['المحكمة أصدرت الحكم.', 'El tribunal dictó la sentencia.'],
  ['المحامي يدافع عن موكله.', 'El abogado defiende a su cliente.']
], [
  ['___ aumenta.', ['El crimen', 'El tribunal', 'El castigo'], 'El crimen', 'الجريمة.'],
  ['La ___ investiga.', ['policía', 'juez', 'abogado'], 'policía', 'الشرطة.'],
  ['"castigo" means:', ['عقاب', 'حكم', 'محكمة'], 'عقاب', 'العقاب.'],
  ['"abogado" means:', ['محامٍ', 'قاضٍ', 'مجرم'], 'محامٍ', 'المحامي.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_ES_B1.push(

L(81, 'مفردات: السياسة والحكومة', [
  ['Gobierno', 'حكومة'], ['Elecciones', 'انتخابات'], ['Voto', 'تصويت'], ['Parlamento', 'برلمان'],
  ['Presidente', 'رئيس'], ['Ministro', 'وزير'], ['Política', 'سياسة'], ['Democracia', 'ديمقراطية'],
  ['Ciudadano', 'مواطن'], ['Campaña', 'حملة']
], [
  ['الحكومة أعلنت سياسة جديدة.', 'El gobierno anunció una nueva política.'],
  ['الانتخابات الشهر القادم.', 'Las elecciones son el mes que viene.'],
  ['الرئيس زار البلاد.', 'El presidente visitó el país.'],
  ['المواطنون يصوتون.', 'Los ciudadanos votan.']
], [
  ['El ___ anunció una nueva política.', ['gobierno', 'elección', 'voto'], 'gobierno', 'الحكومة.'],
  ['Las ___ son el mes que viene.', ['elecciones', 'campañas', 'políticas'], 'elecciones', 'الانتخابات.'],
  ['"parlamento" means:', ['برلمان', 'حكومة', 'وزير'], 'برلمان', 'البرلمان.'],
  ['"democracia" means:', ['ديمقراطية', 'حكومة', 'سياسة'], 'ديمقراطية', 'الديمقراطية.']
]),

L(82, 'مفردات: المجتمع والقضايا الاجتماعية', [
  ['Sociedad', 'مجتمع'], ['Desigualdad', 'عدم مساواة'], ['Pobreza', 'فقر'], ['Discriminación', 'تمييز'],
  ['Diversidad', 'تنوع'], ['Inclusión', 'شمول'], ['Justicia', 'عدالة'], ['Caridad', 'عمل خيري'],
  ['Bienestar', 'رفاهية'], ['Derechos humanos', 'حقوق الإنسان']
], [
  ['المساواة مهمة.', 'La igualdad es importante.'],
  ['الفقر مشكلة.', 'La pobreza es un problema.'],
  ['التمييز غير مقبول.', 'La discriminación es inaceptable.'],
  ['التنوع قوة.', 'La diversidad es una fortaleza.']
], [
  ['La ___ es importante.', ['igualdad', 'pobreza', 'discriminación'], 'igualdad', 'المساواة.'],
  ['La ___ es un problema.', ['pobreza', 'diversidad', 'justicia'], 'pobreza', 'الفقر.'],
  ['"desigualdad" means:', ['عدم مساواة', 'مساواة', 'تنوع'], 'عدم مساواة', 'عدم المساواة.'],
  ['"derechos humanos" means:', ['حقوق الإنسان', 'عدالة', 'رفاهية'], 'حقوق الإنسان', 'حقوق الإنسان.']
]),

L(83, 'مفردات: التطوع والعمل الخيري', [
  ['Voluntario', 'متطوع'], ['Caridad', 'عمل خيري'], ['Donación', 'تبرع'], ['Recaudación de fondos', 'جمع تبرعات'],
  ['Sin ánimo de lucro', 'غير ربحي'], ['Servicio comunitario', 'خدمة مجتمعية'], ['Ayudar', 'يساعد'], ['Contribuir', 'يساهم'],
  ['Causa', 'قضية'], ['Concienciación', 'وعي']
], [
  ['أنا أتطوع.', 'Soy voluntario.'],
  ['تبرعنا للمؤسسة الخيرية.', 'Donamos a la caridad.'],
  ['ننظم حملة لجمع التبرعات.', 'Organizamos una recaudación de fondos.'],
  ['أساعد في المجتمع.', 'Ayudo en la comunidad.']
], [
  ['Soy ___.', ['voluntario', 'donación', 'caridad'], 'voluntario', 'متطوع.'],
  ['___ a la caridad.', ['Donamos', 'Voluntario', 'Concienciación'], 'Donamos', 'تبرعنا.'],
  ['"caridad" means:', ['عمل خيري', 'تبرع', 'قضية'], 'عمل خيري', 'العمل الخيري.'],
  ['"concienciación" means:', ['وعي', 'تبرع', 'حملة'], 'وعي', 'الوعي.']
]),

L(84, 'مفردات: العلوم والبحث', [
  ['Investigación', 'بحث'], ['Experimento', 'تجربة'], ['Hipótesis', 'فرضية'], ['Evidencia', 'دليل'],
  ['Teoría', 'نظرية'], ['Descubrimiento', 'اكتشاف'], ['Datos', 'بيانات'], ['Laboratorio', 'مختبر'],
  ['Análisis', 'تحليل'], ['Hallazgos', 'نتائج']
], [
  ['نجري بحثاً.', 'Estamos haciendo una investigación.'],
  ['التجربة نجحت.', 'El experimento tuvo éxito.'],
  ['النظرية مثبتة.', 'La teoría está probada.'],
  ['الاكتشاف مذهل.', 'El descubrimiento es asombroso.']
], [
  ['Estamos haciendo una ___.', ['investigación', 'teoría', 'descubrimiento'], 'investigación', 'بحث.'],
  ['El ___ tuvo éxito.', ['experimento', 'hipótesis', 'datos'], 'experimento', 'تجربة.'],
  ['"hipótesis" means:', ['فرضية', 'نظرية', 'دليل'], 'فرضية', 'الفرضية.'],
  ['"evidencia" means:', ['دليل', 'بيانات', 'تحليل'], 'دليل', 'الدليل.']
]),

L(85, 'مفردات: الفضاء والاستكشاف', [
  ['Espacio', 'فضاء'], ['Universo', 'كون'], ['Planeta', 'كوكب'], ['Galaxia', 'مجرة'],
  ['Astronauta', 'رائد فضاء'], ['Satélite', 'قمر صناعي'], ['Nave espacial', 'مركبة فضائية'], ['Órbita', 'مدار'],
  ['Misión', 'مهمة'], ['Lanzamiento', 'إطلاق']
], [
  ['الفضاء واسع.', 'El espacio es vasto.'],
  ['رواد الفضاء يعملون.', 'Los astronautas trabajan.'],
  ['القمر تابع للأرض.', 'La luna es el satélite de la Tierra.'],
  ['الإطلاق نجح.', 'El lanzamiento tuvo éxito.']
], [
  ['El ___ es vasto.', ['espacio', 'galaxia', 'órbita'], 'espacio', 'الفضاء.'],
  ['El ___ tuvo éxito.', ['lanzamiento', 'órbita', 'nave'], 'lanzamiento', 'الإطلاق.'],
  ['"astronauta" means:', ['رائد فضاء', 'مجرة', 'كوكب'], 'رائد فضاء', 'رائد الفضاء.'],
  ['"galaxia" means:', ['مجرة', 'كون', 'كوكب'], 'مجرة', 'المجرة.']
]),

L(86, 'مفردات: التاريخ والماضي', [
  ['Antiguo', 'قديم'], ['Medieval', 'قروسطي'], ['Moderno', 'حديث'], ['Revolución', 'ثورة'],
  ['Imperio', 'إمبراطورية'], ['Civilización', 'حضارة'], ['Siglo', 'قرن'], ['Arqueología', 'علم الآثار'],
  ['Artefacto', 'قطعة أثرية'], ['Histórico', 'تاريخي']
], [
  ['مصر القديمة عظيمة.', 'El antiguo Egipto fue grande.'],
  ['الثورة غيرت التاريخ.', 'La revolución cambió la historia.'],
  ['الإمبراطورية الرومانية كبيرة.', 'El Imperio Romano fue grande.'],
  ['علم الآثار يكتشف الماضي.', 'La arqueología descubre el pasado.']
], [
  ['El ___ Egipto fue grande.', ['antiguo', 'moderno', 'medieval'], 'antiguo', 'القديمة.'],
  ['El Imperio ___ fue grande.', ['Romano', 'Revolución', 'Siglo'], 'Romano', 'الإمبراطورية.'],
  ['"medieval" means:', ['قروسطي', 'حديث', 'قديم'], 'قروسطي', 'قروسطي.'],
  ['"artefacto" means:', ['قطعة أثرية', 'حضارة', 'قرن'], 'قطعة أثرية', 'القطعة الأثرية.']
]),

L(87, 'مفردات: اللغات والتواصل', [
  ['Fluido', 'طليق'], ['Bilingüe', 'ثنائي اللغة'], ['Nativo', 'أصلي'], ['Acento', 'لكنة'],
  ['Dialecto', 'لهجة'], ['Traducir', 'يترجم'], ['Interpretar', 'يترجم شفهياً'], ['Lengua materna', 'لغة أم'],
  ['Lengua extranjera', 'لغة أجنبية'], ['Comunicarse', 'يتواصل']
], [
  ['أنا طليق في الإنجليزية.', 'Hablo inglés con fluidez.'],
  ['هو ثنائي اللغة.', 'Él es bilingüe.'],
  ['الترجمة صعبة.', 'La traducción es difícil.'],
  ['أحتاج مترجماً.', 'Necesito un intérprete.']
], [
  ['Hablo inglés con ___.', ['fluidez', 'bilingüe', 'nativo'], 'fluidez', 'طليق.'],
  ['Él es ___.', ['bilingüe', 'fluido', 'nativo'], 'bilingüe', 'ثنائي اللغة.'],
  ['"acento" means:', ['لكنة', 'لهجة', 'لغة'], 'لكنة', 'اللكنة.'],
  ['"lengua materna" means:', ['لغة أم', 'لغة أجنبية', 'لهجة'], 'لغة أم', 'اللغة الأم.']
]),

L(88, 'مفردات: إدارة الوقت', [
  ['Plazo', 'موعد نهائي'], ['Prioridad', 'أولوية'], ['Multitarea', 'تعدد المهام'], ['Procrastinar', 'يؤجل'],
  ['Horario', 'جدول'], ['Agenda', 'أجندة'], ['Eficiente', 'فعال'], ['Que consume tiempo', 'مستهلك للوقت'],
  ['Organizar', 'ينظم'], ['Concentrarse', 'يركز']
], [
  ['يجب ترتيب أولوياتك.', 'Debes priorizar.'],
  ['لا تؤجل.', 'No procrastines.'],
  ['جدولي مزدحم.', 'Mi horario está lleno.'],
  ['أحتاج للتركيز.', 'Necesito concentrarme.']
], [
  ['Debes ___.', ['priorizar', 'procrastinar', 'multitarea'], 'priorizar', 'ترتب أولوياتك.'],
  ['Mi ___ está lleno.', ['horario', 'prioridad', 'concentrarse'], 'horario', 'جدولي.'],
  ['"procrastinar" means:', ['يؤجل', 'ينظم', 'يركز'], 'يؤجل', 'التأجيل.'],
  ['"que consume tiempo" means:', ['مستهلك للوقت', 'سريع', 'فعال'], 'مستهلك للوقت', 'مستهلك للوقت.']
]),

L(89, 'مفردات: القرارات والاختيارات', [
  ['Decidir', 'يقرر'], ['Elección', 'خيار'], ['Opción', 'خيار متاح'], ['Alternativa', 'بديل'],
  ['Considerar', 'يفكر في'], ['Sopesar', 'يوازن'], ['Consecuencia', 'نتيجة'], ['Decidirse', 'يتخذ قراره'],
  ['Arrepentirse', 'ندم'], ['Dilema', 'معضلة']
], [
  ['اتخذت قراري.', 'Tomé mi decisión.'],
  ['لدي خياران.', 'Tengo dos opciones.'],
  ['أفكر في البدائل.', 'Estoy considerando alternativas.'],
  ['اتخذ قرارك.', 'Decídete.']
], [
  ['Tomé mi ___.', ['decisión', 'elección', 'dilema'], 'decisión', 'قراري.'],
  ['Tengo dos ___.', ['opciones', 'decisiones', 'arrepentimientos'], 'opciones', 'خياران.'],
  ['"dilema" means:', ['معضلة', 'خيار', 'قرار'], 'معضلة', 'المعضلة.'],
  ['"consecuencia" means:', ['نتيجة', 'بديل', 'خيار'], 'نتيجة', 'النتيجة.']
]),

L(90, 'مفردات: النجاح والفشل', [
  ['Tener éxito', 'ينجح'], ['Lograr', 'يحقق'], ['Cumplir', 'ينجز'], ['Meta', 'هدف'],
  ['Ambición', 'طموح'], ['Fracaso', 'فشل'], ['Superar', 'يتغلب على'], ['Luchar', 'يكافح'],
  ['Perseverancia', 'مثابرة'], ['Potencial', 'إمكانية']
], [
  ['نجحت في الامتحان.', 'Tuve éxito en el examen.'],
  ['حققت هدفي.', 'Logré mi meta.'],
  ['تغلبنا على الصعوبات.', 'Superamos las dificultades.'],
  ['المثابرة مهمة.', 'La perseverancia es importante.']
], [
  ['___ en el examen.', ['Tuve éxito', 'Logré', 'Superé'], 'Tuve éxito', 'نجحت.'],
  ['___ mi meta.', ['Logré', 'Tuve éxito', 'Luché'], 'Logré', 'حققت.'],
  ['"superar" means:', ['يتغلب على', 'ينجح', 'يكافح'], 'يتغلب على', 'يتغلب على.'],
  ['"perseverancia" means:', ['مثابرة', 'فشل', 'هدف'], 'مثابرة', 'المثابرة.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_ES_B1.push(

L(91, 'إبداء الرأي والاتفاق والاختلاف', [
  ['En mi opinión', 'في رأيي'], ['Creo que', 'أعتقد'], ['Personalmente', 'شخصياً'], ['Desde mi punto de vista', 'من وجهة نظري'],
  ['Estoy de acuerdo', 'أوافق'], ['No estoy de acuerdo', 'لا أوافق'], ['Veo tu punto', 'أرى وجهة نظرك'], ['Es verdad', 'هذا صحيح'],
  ['Exacto', 'بالضبط'], ['Me temo que', 'أخشى']
], [
  ['في رأيي، هذا أفضل.', 'En mi opinión, esto es mejor.'],
  ['أعتقد أنك على حق.', 'Creo que tienes razón.'],
  ['شخصياً، لا أوافق.', 'Personalmente, no estoy de acuerdo.'],
  ['أرى وجهة نظرك.', 'Veo tu punto.']
], [
  ['___ mi opinión, esto es mejor.', ['En', 'Por', 'A'], 'En', 'En mi opinión.'],
  ['___ de acuerdo contigo.', ['Estoy', 'Soy', 'Tengo'], 'Estoy', 'أوافق.'],
  ['"personalmente" means:', ['شخصياً', 'رسمياً', 'علنياً'], 'شخصياً', 'شخصياً.'],
  ['"veo tu punto" means:', ['أرى وجهة نظرك', 'أوافق', 'أرفض'], 'أرى وجهة نظرك', 'أرى وجهة نظرك.']
]),

L(92, 'الاقتراحات والتوصيات', [
  ['Sugerir', 'يقترح'], ['Recomendar', 'يوصي'], ['¿Qué tal?', 'ما رأيك'], ['¿Por qué no?', 'لمَ لا'],
  ['Vamos', 'دعنا'], ['¿Y si?', 'ماذا لو'], ['Podría ser buena idea', 'قد تكون فكرة جيدة'], ['Podrías', 'يمكنك'],
  ['Considerar', 'يفكر في'], ['Intentar', 'يحاول']
], [
  ['أقترح الذهاب.', 'Sugiero ir.'],
  ['أوصي بهذا المطعم.', 'Recomiendo este restaurante.'],
  ['ما رأيك في فيلم؟', '¿Qué tal una película?'],
  ['لمَ لا نجرب؟', '¿Por qué no intentamos?']
], [
  ['___ ir.', ['Sugiero', 'Recomiendo', 'Considero'], 'Sugiero', 'أقترح.'],
  ['¿Qué tal ___ una película?', ['ver', 'veo', 'visto'], 'ver', '¿Qué tal + infinitivo?'],
  ['"recomendar" means:', ['يوصي', 'يقترح', 'يحاول'], 'يوصي', 'يوصي.'],
  ['"¿Por qué no?" is used for:', ['الاقتراح', 'الأمر', 'الرفض'], 'الاقتراح', 'الاقتراح.']
]),

L(93, 'تقديم النصيحة', [
  ['Deberías', 'ينبغي'], ['Tienes que', 'يجب عليك'], ['Sería mejor', 'من الأفضل'], ['¿Por qué no?', 'لمَ لا'],
  ['Si yo fuera tú', 'لو كنت مكانك'], ['Consejo', 'نصيحة'], ['Recomendar', 'يوصي'], ['Sugerir', 'يقترح'],
  ['Considerar', 'يفكر في'], ['Buena idea', 'فكرة جيدة']
], [
  ['يجب أن ترتاح.', 'Deberías descansar.'],
  ['من الأفضل أن ترى الطبيب.', 'Sería mejor que vieras a un médico.'],
  ['لو كنت مكانك، سأعتذر.', 'Si yo fuera tú, me disculparía.'],
  ['أنصحك بالدراسة.', 'Te aconsejo que estudies.']
], [
  ['___ descansar.', ['Deberías', 'Debes a', 'Deberías a'], 'Deberías', 'Deberías + infinitivo.'],
  ['Si yo ___ tú, me iría.', ['fuera', 'soy', 'seré'], 'fuera', 'Si yo fuera tú.'],
  ['"consejo" means:', ['نصيحة', 'أمر', 'طلب'], 'نصيحة', 'النصيحة.'],
  ['"sería mejor" +', ['subjuntivo', 'infinitivo', 'indicativo'], 'subjuntivo', 'Sería mejor que + subjuntivo.']
]),

L(94, 'الشكاوى والاعتذار', [
  ['Quejarse', 'يشتكي'], ['Disculparse', 'يعتذر'], ['Presentar una queja', 'يقدم شكوى'], ['Lo siento', 'أنا آسف'],
  ['Me disculpo', 'أعتذر'], ['Disculpe', 'عذراً'], ['No volverá a pasar', 'لن يتكرر'], ['Reembolso', 'استرداد'],
  ['Culpa', 'خطأ'], ['Resolver', 'يحل']
], [
  ['أريد أن أشتكي.', 'Quiero quejarme.'],
  ['أعتذر عن التأخير.', 'Me disculpo por llegar tarde.'],
  ['هذا خطئي.', 'Es mi culpa.'],
  ['سأحل المشكلة.', 'Resolveré el problema.']
], [
  ['Quiero ___.', ['quejarme', 'disculparme', 'resolver'], 'quejarme', 'أشتكي.'],
  ['___ por llegar tarde.', ['Me disculpo', 'Me quejo', 'Reembolso'], 'Me disculpo', 'أعتذر.'],
  ['"culpa" means:', ['خطأ', 'شكوى', 'اعتذار'], 'خطأ', 'الخطأ.'],
  ['"reembolso" means:', ['استرداد', 'شكوى', 'اعتذار'], 'استرداد', 'الاسترداد.']
]),

L(95, 'وصف الأشخاص والأشياء', [
  ['Alto', 'طويل'], ['Delgado', 'نحيف'], ['Rizado', 'مجعد'], ['Barba', 'لحية'],
  ['Amable', 'ودود'], ['Generoso', 'كريم'], ['Confiable', 'موثوق'], ['Moderno', 'حديث'],
  ['Espacioso', 'واسع'], ['Cómodo', 'مريح']
], [
  ['هو طويل ونحيف.', 'Es alto y delgado.'],
  ['شعره مجعد.', 'Su pelo es rizado.'],
  ['هي ودودة.', 'Ella es amable.'],
  ['المنزل واسع.', 'La casa es espaciosa.']
], [
  ['Es alto y ___.', ['delgado', 'rizado', 'moderno'], 'delgado', 'نحيف.'],
  ['Ella es ___.', ['amable', 'espaciosa', 'moderna'], 'amable', 'ودودة.'],
  ['"espacioso" means:', ['واسع', 'مريح', 'حديث'], 'واسع', 'واسع.'],
  ['"confiable" means:', ['موثوق', 'ودود', 'كريم'], 'موثوق', 'موثوق.']
]),

L(96, 'سرد القصص والطرائف', [
  ['Había una vez', 'كان يا ما كان'], ['Un día', 'في يوم من الأيام'], ['De repente', 'فجأة'], ['Al final', 'في النهاية'],
  ['Entonces', 'ثم'], ['Después', 'بعد ذلك'], ['Finalmente', 'أخيراً'], ['Por suerte', 'لحسن الحظ'],
  ['Desafortunadamente', 'لسوء الحظ'], ['En resumen', 'باختصار']
], [
  ['كان يا ما كان.', 'Había una vez.'],
  ['في يوم من الأيام.', 'Un día.'],
  ['فجأة.', 'De repente.'],
  ['في النهاية.', 'Al final.']
], [
  ['___ una vez.', ['Había', 'Era', 'Fue'], 'Había', 'Había una vez.'],
  ['___ día.', ['Un', 'Una', 'Uno'], 'Un', 'Un día.'],
  ['"de repente" means:', ['فجأة', 'أخيراً', 'ثم'], 'فجأة', 'فجأة.'],
  ['"al final" means:', ['في النهاية', 'في البداية', 'فجأة'], 'في النهاية', 'في النهاية.']
]),

L(97, 'التعبير عن الأمنيات والندم', [
  ['Ojalá', 'يا ليت'], ['Si tan solo', 'لو فقط'], ['Arrepentirse', 'ندم'], ['Debería haber', 'كان ينبغي'],
  ['Podría haber', 'كان بإمكانه'], ['Ojalá hubiera', 'أتمنى لو كنت قد'], ['Ojalá pudiera', 'أتمنى لو كنت أستطيع'],
  ['Si hubiera', 'لو كنت قد'], ['Me arrepiento', 'أندم على'], ['Ojalá fuera', 'أتمنى لو كنت']
], [
  ['أتمنى لو كنت أستطيع.', 'Ojalá pudiera.'],
  ['أتمنى لو درست.', 'Ojalá hubiera estudiado.'],
  ['أندم على ذلك.', 'Me arrepiento de eso.'],
  ['كان ينبغي أن أذهب.', 'Debería haber ido.']
], [
  ['Ojalá ___ estudiado.', ['hubiera', 'he', 'has'], 'hubiera', 'Ojalá + pluscuamperfecto de subjuntivo.'],
  ['Me ___ de eso.', ['arrepiento', 'ojalá', 'si'], 'arrepiento', 'أندم.'],
  ['"si tan solo" means:', ['لو فقط', 'إذا', 'لأن'], 'لو فقط', 'لو فقط.'],
  ['"debería haber" +', ['participio', 'infinitivo', 'gerundio'], 'participio', 'Debería haber + participio.']
]),

L(98, 'التنبؤات', [
  ['Predecir', 'يتنبأ'], ['Pronóstico', 'توقعات'], ['Será', 'سوف'], ['Va a', 'سوف'],
  ['Podría', 'قد'], ['Probablemente', 'على الأرجح'], ['Definitivamente', 'بالتأكيد'], ['Probable', 'محتمل'],
  ['Improbable', 'غير محتمل'], ['Esperar', 'يتوقع']
], [
  ['أتوقع أن تمطر.', 'Espero que llueva.'],
  ['من المحتمل أن يفوز.', 'Es probable que gane.'],
  ['ربما يحدث.', 'Podría pasar.'],
  ['بالتأكيد سأذهب.', 'Definitivamente iré.']
], [
  ['Es ___ que llueva.', ['probable', 'definitivamente', 'probablemente'], 'probable', 'محتمل.'],
  ['___ pasar.', ['Podría', 'Debe', 'Debería'], 'Podría', 'قد.'],
  ['"pronóstico" means:', ['توقعات', 'تنبؤ', 'احتمال'], 'توقعات', 'التوقعات.'],
  ['"predecir" means:', ['يتنبأ', 'يتوقع', 'يعرف'], 'يتنبأ', 'يتنبأ.']
]),

L(99, 'المقارنة والتباين', [
  ['En comparación con', 'مقارنة بـ'], ['En contraste', 'على النقيض'], ['Mientras que', 'بينما'], ['Mientras', 'بينما'],
  ['Por otro lado', 'من ناحية أخرى'], ['De manera similar', 'بالمثل'], ['Asimismo', 'كذلك'], ['Ambos', 'كلا'],
  ['Ninguno', 'لا هذا ولا ذاك'], ['Lo mismo que', 'نفس']
], [
  ['مقارنة بالأمس، الجو أفضل.', 'En comparación con ayer, el tiempo es mejor.'],
  ['على النقيض.', 'En contraste.'],
  ['بينما هو يحب الشاي، هي تفضل القهوة.', 'Mientras que a él le gusta el té, ella prefiere el café.'],
  ['من ناحية أخرى.', 'Por otro lado.']
], [
  ['___ con ayer, el tiempo es mejor.', ['En comparación', 'En contraste', 'De manera similar'], 'En comparación', 'En comparación con.'],
  ['___ a él le gusta el té, ella prefiere el café.', ['Mientras que', 'En comparación', 'De manera similar'], 'Mientras que', 'Mientras que = بينما.'],
  ['"por otro lado" means:', ['من ناحية أخرى', 'بالمثل', 'على النقيض'], 'من ناحية أخرى', 'من ناحية أخرى.'],
  ['"de manera similar" means:', ['بالمثل', 'على النقيض', 'بينما'], 'بالمثل', 'بالمثل.']
]),

L(100, 'مراجعة نهائية شاملة B1', [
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
  ['Esta es una gran ___.', ['oportunidad', 'perseverancia', 'meta'], 'oportunidad', 'فرصة.'],
  ['"perseverancia" means:', ['مثابرة', 'نجاح', 'تحدٍ'], 'مثابرة', 'المثابرة.'],
  ['"confianza" means:', ['ثقة', 'نجاح', 'خبرة'], 'ثقة', 'الثقة.']
])

);

/* ===== فحص السلامة ===== */
(function validateEsB1() {
  const lessons = window.LESSONS_ES_B1;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'es-b1-' + String(index + 1).padStart(3, '0');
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
    console.error('ES B1 validation errors:', errors);
  } else {
    console.log('ES B1 loaded successfully: 100 lessons.');
  }
})();

})();