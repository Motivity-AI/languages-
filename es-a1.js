(function () {
'use strict';

window.LESSONS_ES_A1 = [];

const L = (n, t, w, s, c) => ({
  id: 'es-a1-' + String(n).padStart(2, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_ES_A1.push(

L(1, 'التحيات والتعارف', [
  ['Hola', 'مرحباً'], ['Buenos días', 'صباح الخير'], ['Buenas tardes', 'مساء الخير'],
  ['Adiós', 'مع السلامة'], ['Por favor', 'من فضلك'], ['Gracias', 'شكراً لك'],
  ['De nada', 'العفو'], ['Mucho gusto', 'سعيد بلقائك']
], [
  ['مرحباً، اسمي أحمد.', 'Hola, me llamo Ahmed.'],
  ['صباح الخير، كيف حالك؟', 'Buenos días, ¿cómo estás?'],
  ['أنا بخير، شكراً لك.', 'Estoy bien, gracias.'],
  ['سعيد بلقائك.', 'Mucho gusto.']
], [
  ['What does Hola mean?', ['مرحباً', 'وداعاً', 'شكراً'], 'مرحباً', 'Hola تعني مرحباً.'],
  ['How do you say صباح الخير?', ['Buenas tardes', 'Buenos días', 'Adiós'], 'Buenos días', 'Buenos días تعني صباح الخير.'],
  ['___ llamo Sara.', ['Me', 'Te', 'Se'], 'Me', 'نستخدم Me قبل llamo للتعبير عن الاسم.'],
  ['How do you respond to Gracias?', ['De nada', 'Adiós', 'Hola'], 'De nada', 'De nada تعني العفو.']
]),

L(2, 'تقديم نفسك', [
  ['Nombre', 'اسم'], ['Edad', 'عمر'], ['País', 'بلد'], ['Ciudad', 'مدينة'],
  ['Estudiante', 'طالب'], ['Profesor', 'معلم'], ['Vivir', 'يسكن'], ['De', 'من']
], [
  ['اسمي سارة.', 'Me llamo Sara.'],
  ['أنا من السودان.', 'Soy de Sudán.'],
  ['أعيش في الخرطوم.', 'Vivo en Jartum.'],
  ['عمري عشرون سنة.', 'Tengo veinte años.']
], [
  ['Mi ___ es Ali.', ['nombre', 'edad', 'ciudad'], 'nombre', 'Nombre تعني الاسم.'],
  ['Soy ___ Sudán.', ['de', 'a', 'en'], 'de', 'نستخدم de للتعبير عن البلد الأصلي.'],
  ['___ en Jartum.', ['Vivo', 'Vives', 'Vive'], 'Vivo', 'مع yo نستخدم Vivo.'],
  ['Tengo veinte años asks about:', ['العمر', 'الاسم', 'المدينة'], 'العمر', 'Tengo … años تعبير عن العمر.']
]),

L(3, 'الضمائر وأفعال الكينونة', [
  ['Yo', 'أنا'], ['Tú', 'أنت'], ['Él', 'هو'], ['Ella', 'هي'],
  ['Nosotros', 'نحن'], ['Vosotros', 'أنتم'], ['Ellos', 'هم'], ['Ser', 'يكون']
], [
  ['أنا طالب.', 'Soy estudiante.'],
  ['هي معلمة.', 'Ella es profesora.'],
  ['نحن أصدقاء.', 'Somos amigos.'],
  ['هم في المنزل.', 'Ellos están en casa.']
], [
  ['Yo ___ feliz.', ['soy', 'eres', 'es'], 'soy', 'نستخدم soy مع yo.'],
  ['Ella ___ médica.', ['es', 'son', 'soy'], 'es', 'نستخدم es مع ella.'],
  ['Nosotros ___ amigos.', ['somos', 'sois', 'son'], 'somos', 'نستخدم somos مع nosotros.'],
  ['Which pronoun means نحن?', ['Nosotros', 'Vosotros', 'Ellos'], 'Nosotros', 'Nosotros تعني نحن.']
]),

L(4, 'العائلة والأقارب', [
  ['Familia', 'عائلة'], ['Madre', 'أم'], ['Padre', 'أب'], ['Hermano', 'أخ'],
  ['Hermana', 'أخت'], ['Hijo', 'ابن'], ['Hija', 'ابنة'], ['Padres', 'الوالدان']
], [
  ['هذه عائلتي.', 'Esta es mi familia.'],
  ['أمي طبيبة.', 'Mi madre es médica.'],
  ['لدي أخ وأخت.', 'Tengo un hermano y una hermana.'],
  ['أبي يعمل في شركة.', 'Mi padre trabaja en una empresa.']
], [
  ['Madre means:', ['أم', 'أخت', 'ابنة'], 'أم', 'Madre تعني أم.'],
  ['Mi padre ___ amable.', ['es', 'son', 'eres'], 'es', 'Padre مفرد فنستخدم es.'],
  ['Tengo dos ___.', ['hermanos', 'hermano', 'un hermano'], 'hermanos', 'بعد dos نستخدم الجمع.'],
  ['Padres means:', ['الوالدان', 'الأصدقاء', 'الأطفال'], 'الوالدان', 'Padres تعني الوالدان.']
]),

L(5, 'الأرقام والعمر', [
  ['Uno', 'واحد'], ['Dos', 'اثنان'], ['Tres', 'ثلاثة'], ['Cuatro', 'أربعة'],
  ['Cinco', 'خمسة'], ['Diez', 'عشرة'], ['Veinte', 'عشرون'], ['Cien', 'مئة']
], [
  ['لدي ثلاثة كتب.', 'Tengo tres libros.'],
  ['أخي عمره عشر سنوات.', 'Mi hermano tiene diez años.'],
  ['أريد خمسة أقلام.', 'Quiero cinco bolígrafos.'],
  ['عمري خمسة وعشرون عاماً.', 'Tengo veinticinco años.']
], [
  ['What is the meaning of Cinco?', ['خمسة', 'أربعة', 'عشرة'], 'خمسة', 'Cinco تعني خمسة.'],
  ['Tengo tres ___.', ['libros', 'libro', 'un libro'], 'libros', 'بعد tres نستخدم الجمع.'],
  ['Veinte means:', ['عشرون', 'اثنا عشر', 'مئة'], 'عشرون', 'Veinte تعني عشرين.'],
  ['How do you say عمري عشر سنوات?', ['Tengo diez años', 'Soy diez años', 'Tengo diez año'], 'Tengo diez años', 'نستخدم tener للتعبير عن العمر.']
]),

L(6, 'الألوان والوصف', [
  ['Rojo', 'أحمر'], ['Azul', 'أزرق'], ['Verde', 'أخضر'], ['Negro', 'أسود'],
  ['Blanco', 'أبيض'], ['Amarillo', 'أصفر'], ['Bonito', 'جميل'], ['Color', 'لون']
], [
  ['السيارة حمراء.', 'El coche es rojo.'],
  ['السماء زرقاء.', 'El cielo es azul.'],
  ['هذا منزل جميل.', 'Esta es una casa bonita.'],
  ['ما لون حقيبتك؟', '¿De qué color es tu mochila?']
], [
  ['El cielo es usually ___.', ['azul', 'rojo', 'negro'], 'azul', 'Azul تعني أزرق.'],
  ['Blanco means:', ['أبيض', 'أسود', 'أصفر'], 'أبيض', 'Blanco تعني أبيض.'],
  ['Es ___ casa bonita.', ['una', 'un', 'el'], 'una', 'نستخدم una قبل الاسم المؤنث المفرد.'],
  ['De qué color asks about:', ['اللون', 'العمر', 'الاسم'], 'اللون', 'De qué color للسؤال عن اللون.']
]),

L(7, 'الطعام والوجبات', [
  ['Comida', 'طعام'], ['Pan', 'خبز'], ['Arroz', 'أرز'], ['Carne', 'لحم'],
  ['Pollo', 'دجاج'], ['Pescado', 'سمك'], ['Desayuno', 'إفطار'], ['Almuerzo', 'غداء']
], [
  ['أنا أحب الأرز.', 'Me gusta el arroz.'],
  ['أتناول الإفطار في الصباح.', 'Desayuno por la mañana.'],
  ['نحن نأكل الدجاج.', 'Comemos pollo.'],
  ['أريد بعض الخبز.', 'Quiero un poco de pan.']
], [
  ['Arroz means:', ['أرز', 'خبز', 'لحم'], 'أرز', 'Arroz تعني أرز.'],
  ['Yo ___ pollo cada semana.', ['como', 'comes', 'comer'], 'como', 'مع yo نستخدم como.'],
  ['Desayuno means:', ['إفطار', 'عشاء', 'غداء'], 'إفطار', 'Desayuno وجبة الصباح.'],
  ['Quiero ___ pan.', ['un poco de', 'muchos', 'dos'], 'un poco de', 'نستخدم un poco de مع غير المعدود.']
]),

L(8, 'المشروبات والطلبات', [
  ['Agua', 'ماء'], ['Leche', 'حليب'], ['Té', 'شاي'], ['Café', 'قهوة'],
  ['Zumo', 'عصير'], ['Beber', 'يشرب'], ['Vaso', 'كوب زجاجي'], ['Botella', 'زجاجة']
], [
  ['أشرب الماء كل يوم.', 'Bebo agua todos los días.'],
  ['أريد كوباً من الشاي.', 'Quiero un vaso de té.'],
  ['هل تريد عصيراً؟', '¿Quieres un zumo?'],
  ['زجاجة الماء على الطاولة.', 'La botella de agua está en la mesa.']
], [
  ['Agua means:', ['ماء', 'حليب', 'عصير'], 'ماء', 'Agua تعني ماء.'],
  ['Ella ___ café cada mañana.', ['bebe', 'bebo', 'beber'], 'bebe', 'مع ella نستخدم bebe.'],
  ['Quiero un vaso ___ té.', ['de', 'a', 'en'], 'de', 'نقول un vaso de té.'],
  ['¿Quieres un zumo? is:', ['عرض مهذب', 'وداع', 'سؤال عن العمر'], 'عرض مهذب', '¿Quieres…؟ صيغة مهذبة لتقديم شيء.']
]),

L(9, 'أيام الأسبوع والوقت', [
  ['Lunes', 'الاثنين'], ['Martes', 'الثلاثاء'], ['Miércoles', 'الأربعاء'], ['Jueves', 'الخميس'],
  ['Viernes', 'الجمعة'], ['Sábado', 'السبت'], ['Domingo', 'الأحد'], ['Hoy', 'اليوم']
], [
  ['اليوم هو الاثنين.', 'Hoy es lunes.'],
  ['أعمل يوم الجمعة.', 'Trabajo el viernes.'],
  ['غداً يوم السبت.', 'Mañana es sábado.'],
  ['أذهب إلى المدرسة كل يوم.', 'Voy a la escuela todos los días.']
], [
  ['Viernes means:', ['الجمعة', 'الأحد', 'الثلاثاء'], 'الجمعة', 'Viernes تعني الجمعة.'],
  ['Hoy ___ domingo.', ['es', 'son', 'eres'], 'es', 'Hoy مفرد فنستخدم es.'],
  ['Trabajo ___ viernes.', ['el', 'a', 'en'], 'el', 'نستخدم el مع أيام الأسبوع.'],
  ['Mañana means:', ['غداً', 'أمس', 'اليوم'], 'غداً', 'Mañana تعني غداً.']
]),

L(10, 'الوقت والساعة والروتين', [
  ['Hora', 'ساعة / وقت'], ['Minuto', 'دقيقة'], ['Mañana', 'صباح'], ['Tarde', 'بعد الظهر'],
  ['Noche', 'ليل'], ['Temprano', 'مبكراً'], ['Tarde', 'متأخراً'], ['Rutina', 'روتين']
], [
  ['الساعة الآن الثالثة.', 'Son las tres.'],
  ['أستيقظ في السادسة صباحاً.', 'Me despierto a las seis de la mañana.'],
  ['أذهب إلى العمل مبكراً.', 'Voy al trabajo temprano.'],
  ['أنام في العاشرة مساءً.', 'Me acuesto a las diez de la noche.']
], [
  ['La clase empieza ___ las nueve.', ['a', 'en', 'el'], 'a', 'نستخدم a مع الساعة المحددة.'],
  ['Mañana means:', ['صباح', 'مساء', 'ليل'], 'صباح', 'Mañana تعني صباح.'],
  ['Me ___ a las seis.', ['despierto', 'despiertas', 'despierta'], 'despierto', 'مع yo نستخدم despierto.'],
  ['Son las diez means:', ['الساعة العاشرة', 'عشرة أيام', 'عشرة كتب'], 'الساعة العاشرة', 'Son las … لقراءة الساعة.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_ES_A1.push(

L(11, 'الملابس والمظهر', [
  ['Camisa', 'قميص'], ['Camiseta', 'قميص قصير'], ['Pantalón', 'بنطال'], ['Zapatos', 'حذاء'],
  ['Vestido', 'فستان'], ['Chaqueta', 'سترة'], ['Sombrero', 'قبعة'], ['Llevar', 'يرتدي']
], [
  ['أرتدي قميصاً أبيض.', 'Llevo una camisa blanca.'],
  ['هي ترتدي فستاناً جميلاً.', 'Ella lleva un vestido bonito.'],
  ['حذائي جديد.', 'Mis zapatos son nuevos.'],
  ['أحتاج إلى سترة في الشتاء.', 'Necesito una chaqueta en invierno.']
], [
  ['What does Zapatos mean?', ['حذاء', 'قميص', 'قبعة'], 'حذاء', 'Zapatos تعني أحذية.'],
  ['Ella ___ un vestido rojo.', ['lleva', 'llevas', 'llevar'], 'lleva', 'مع ella نستخدم lleva.'],
  ['Mis ___ son negros.', ['zapatos', 'camisa', 'sombrero'], 'zapatos', 'نستخدم son مع الجمع.'],
  ['What do you wear in winter?', ['Una chaqueta', 'Un bañador', 'Sandalias'], 'Una chaqueta', 'السترة مناسبة للشتاء.']
]),

L(12, 'أجزاء الجسم والصحة', [
  ['Cabeza', 'رأس'], ['Cara', 'وجه'], ['Ojo', 'عين'], ['Oreja', 'أذن'], ['Nariz', 'أنف'],
  ['Boca', 'فم'], ['Mano', 'يد'], ['Pie', 'قدم'], ['Cuerpo', 'جسم'], ['Estómago', 'معدة']
], [
  ['لدي عينان وأذنان.', 'Tengo dos ojos y dos orejas.'],
  ['رأسي يؤلمني.', 'Me duele la cabeza.'],
  ['أغسل يدي قبل الطعام.', 'Me lavo las manos antes de comer.'],
  ['فمي صغير.', 'Mi boca es pequeña.']
], [
  ['We see with our ___.', ['ojos', 'orejas', 'manos'], 'ojos', 'نرى بأعيننا.'],
  ['I hear with my ___.', ['orejas', 'nariz', 'pies'], 'orejas', 'نسمع بالأذنين.'],
  ['Mi estómago ___.', ['duele', 'duelen', 'duele a'], 'duele', 'Estómago مفرد فنستخدم duele.'],
  ['What does Mano mean?', ['يد', 'قدم', 'وجه'], 'يد', 'Mano تعني يد.']
]),

L(13, 'الحيوانات والطبيعة', [
  ['Gato', 'قطة'], ['Perro', 'كلب'], ['Pájaro', 'طائر'], ['Pez', 'سمكة'], ['Caballo', 'حصان'],
  ['Elefante', 'فيل'], ['León', 'أسد'], ['Conejo', 'أرنب'], ['Animal', 'حيوان'], ['Bosque', 'غابة']
], [
  ['لدي قطة صغيرة.', 'Tengo un gato pequeño.'],
  ['الأسد حيوان قوي.', 'El león es un animal fuerte.'],
  ['الطيور تطير في السماء.', 'Los pájaros vuelan en el cielo.'],
  ['الفيل كبير جداً.', 'El elefante es muy grande.']
], [
  ['Which animal can fly?', ['Pájaro', 'Pez', 'Gato'], 'Pájaro', 'الطائر يطير.'],
  ['El elefante es ___.', ['grande', 'pequeño', 'minúsculo'], 'grande', 'الفيل حيوان كبير.'],
  ['Un pez vive en ___.', ['el agua', 'los árboles', 'las casas'], 'el agua', 'السمكة تعيش في الماء.'],
  ['What does Bosque mean?', ['غابة', 'بحر', 'مدينة'], 'غابة', 'Bosque تعني غابة.']
]),

L(14, 'المنزل والغرف', [
  ['Casa', 'منزل'], ['Hogar', 'بيت'], ['Cocina', 'مطبخ'], ['Dormitorio', 'غرفة نوم'],
  ['Baño', 'حمام'], ['Salón', 'غرفة معيشة'], ['Jardín', 'حديقة'], ['Puerta', 'باب'],
  ['Ventana', 'نافذة'], ['Techo', 'سقف']
], [
  ['منزلي كبير.', 'Mi casa es grande.'],
  ['أمي في المطبخ.', 'Mi madre está en la cocina.'],
  ['أنام في غرفة النوم.', 'Duermo en el dormitorio.'],
  ['لدينا حديقة جميلة.', 'Tenemos un jardín bonito.']
], [
  ['Where do you sleep?', ['En el dormitorio', 'En la cocina', 'En el jardín'], 'En el dormitorio', 'ننام في غرفة النوم.'],
  ['Mi madre está ___ la cocina.', ['en', 'sobre', 'debajo de'], 'en', 'نستخدم en للتعبير عن داخل مكان.'],
  ['What does Ventana mean?', ['نافذة', 'باب', 'سقف'], 'نافذة', 'Ventana تعني نافذة.'],
  ['We cook food in the ___.', ['cocina', 'dormitorio', 'baño'], 'cocina', 'نطبخ في المطبخ.']
]),

L(15, 'الأثاث والأشياء المنزلية', [
  ['Mesa', 'طاولة'], ['Silla', 'كرسي'], ['Cama', 'سرير'], ['Sofá', 'أريكة'], ['Escritorio', 'مكتب'],
  ['Lámpara', 'مصباح'], ['Espejo', 'مرآة'], ['Armario', 'خزانة'], ['Alfombra', 'سجادة'], ['Nevera', 'ثلاجة']
], [
  ['الكتاب على الطاولة.', 'El libro está sobre la mesa.'],
  ['أجلس على الكرسي.', 'Me siento en la silla.'],
  ['الثلاجة في المطبخ.', 'La nevera está en la cocina.'],
  ['هناك مصباح بجانب السرير.', 'Hay una lámpara junto a la cama.']
], [
  ['We sit on a ___.', ['silla', 'lámpara', 'espejo'], 'silla', 'نجلس على الكرسي.'],
  ['The food is in the ___.', ['nevera', 'cama', 'alfombra'], 'nevera', 'نحفظ الطعام في الثلاجة.'],
  ['The book is ___ the table.', ['sobre', 'en', 'debajo de'], 'sobre', 'Sobre تعني على.'],
  ['What does Espejo mean?', ['مرآة', 'مصباح', 'خزانة'], 'مرآة', 'Espejo تعني مرآة.']
]),

L(16, 'الأماكن في المدينة', [
  ['Ciudad', 'مدينة'], ['Calle', 'شارع'], ['Hospital', 'مستشفى'], ['Escuela', 'مدرسة'],
  ['Banco', 'بنك'], ['Mercado', 'سوق'], ['Restaurante', 'مطعم'], ['Parque', 'حديقة عامة'],
  ['Mezquita', 'مسجد'], ['Farmacia', 'صيدلية']
], [
  ['المستشفى قريب من منزلي.', 'El hospital está cerca de mi casa.'],
  ['أذهب إلى السوق كل أسبوع.', 'Voy al mercado cada semana.'],
  ['المسجد بجانب المدرسة.', 'La mezquita está al lado de la escuela.'],
  ['نحن نأكل في المطعم.', 'Comemos en el restaurante.']
], [
  ['Where can you buy medicine?', ['Farmacia', 'Escuela', 'Parque'], 'Farmacia', 'Farmacia تعني صيدلية.'],
  ['We study at a ___.', ['escuela', 'banco', 'restaurante'], 'escuela', 'ندرس في المدرسة.'],
  ['El parque está ___ mi casa.', ['cerca de', 'come', 'bebe'], 'cerca de', 'Cerca de تعني قريب من.'],
  ['What does Hospital mean?', ['مستشفى', 'سوق', 'مطعم'], 'مستشفى', 'Hospital تعني مستشفى.']
]),

L(17, 'وسائل النقل والسفر', [
  ['Coche', 'سيارة'], ['Autobús', 'حافلة'], ['Tren', 'قطار'], ['Avión', 'طائرة'],
  ['Taxi', 'سيارة أجرة'], ['Bicicleta', 'دراجة'], ['Aeropuerto', 'مطار'], ['Estación', 'محطة'],
  ['Billete', 'تذكرة'], ['Viajar', 'يسافر']
], [
  ['أسافر بالطائرة.', 'Viajo en avión.'],
  ['أذهب إلى العمل بالحافلة.', 'Voy al trabajo en autobús.'],
  ['أحتاج إلى تذكرة قطار.', 'Necesito un billete de tren.'],
  ['المطار بعيد عن المدينة.', 'El aeropuerto está lejos de la ciudad.']
], [
  ['I travel ___ airplane.', ['en', 'a', 'sobre'], 'en', 'نستخدم en مع وسيلة النقل.'],
  ['Where do airplanes arrive?', ['Aeropuerto', 'Escuela', 'Hospital'], 'Aeropuerto', 'Aeropuerto تعني مطار.'],
  ['I need a ___ to travel by train.', ['billete', 'ventana', 'silla'], 'billete', 'Billete تعني تذكرة.'],
  ['What does Bicicleta mean?', ['دراجة', 'قطار', 'سيارة'], 'دراجة', 'Bicicleta تعني دراجة.']
]),

L(18, 'المهن والعمل', [
  ['Médico', 'طبيب'], ['Profesor', 'معلم'], ['Ingeniero', 'مهندس'], ['Conductor', 'سائق'],
  ['Enfermero', 'ممرض'], ['Agricultor', 'مزارع'], ['Policía', 'شرطي'], ['Cocinero', 'طاهٍ'],
  ['Trabajo', 'وظيفة'], ['Trabajar', 'يعمل']
], [
  ['أبي مهندس.', 'Mi padre es ingeniero.'],
  ['أمي معلمة.', 'Mi madre es profesora.'],
  ['الطبيب يعمل في المستشفى.', 'El médico trabaja en el hospital.'],
  ['أخي سائق.', 'Mi hermano es conductor.']
], [
  ['A person who teaches is a ___.', ['profesor', 'médico', 'conductor'], 'profesor', 'Profesor تعني معلم.'],
  ['A doctor works in a ___.', ['hospital', 'escuela', 'banco'], 'hospital', 'الطبيب يعمل في المستشفى.'],
  ['Mi padre ___ ingeniero.', ['es', 'son', 'eres'], 'es', 'نستخدم es مع المفرد الغائب.'],
  ['What does Agricultor mean?', ['مزارع', 'شرطي', 'طاهٍ'], 'مزارع', 'Agricultor تعني مزارع.']
]),

L(19, 'الأفعال اليومية والروتين', [
  ['Despertarse', 'يستيقظ'], ['Levantarse', 'ينهض'], ['Lavarse', 'يغسل'], ['Comer', 'يأكل'],
  ['Beber', 'يشرب'], ['Ir', 'يذهب'], ['Estudiar', 'يدرس'], ['Trabajar', 'يعمل'],
  ['Volver', 'يعود'], ['Dormir', 'ينام']
], [
  ['أستيقظ في السادسة صباحاً.', 'Me despierto a las seis de la mañana.'],
  ['أغسل وجهي كل صباح.', 'Me lavo la cara cada mañana.'],
  ['أذهب إلى العمل في الثامنة.', 'Voy al trabajo a las ocho.'],
  ['أعود إلى المنزل مساءً.', 'Vuelvo a casa por la tarde.']
], [
  ['I ___ up at seven.', ['me despierto', 'se despierta', 'te despiertas'], 'me despierto', 'مع yo نستخدم me despierto.'],
  ['Él ___ a la escuela cada día.', ['va', 'voy', 'vas'], 'va', 'مع él نستخدم va.'],
  ['What does Dormir mean?', ['ينام', 'يأكل', 'يستيقظ'], 'ينام', 'Dormir تعني ينام.'],
  ['Yo ___ agua cada mañana.', ['bebo', 'bebe', 'beber'], 'bebo', 'مع yo نستخدم bebo.']
]),

L(20, 'المضارع البسيط والعادات', [
  ['Siempre', 'دائماً'], ['A menudo', 'غالباً'], ['A veces', 'أحياناً'], ['Nunca', 'أبداً'],
  ['Todos los días', 'كل يوم'], ['Cada semana', 'كل أسبوع'], ['Costumbre', 'عادة'],
  ['Gustar', 'يحب'], ['Jugar', 'يلعب'], ['Leer', 'يقرأ']
], [
  ['أنا أقرأ كل يوم.', 'Leo todos los días.'],
  ['هي تشرب القهوة صباحاً.', 'Ella bebe café por la mañana.'],
  ['نحن نلعب كرة القدم يوم الجمعة.', 'Jugamos al fútbol el viernes.'],
  ['هو لا يعمل يوم الأحد.', 'Él no trabaja el domingo.']
], [
  ['Ella ___ inglés cada día.', ['estudia', 'estudias', 'estudiar'], 'estudia', 'مع ella نستخدم estudia.'],
  ['Yo ___ al fútbol el viernes.', ['juego', 'juegas', 'jugar'], 'juego', 'مع yo نستخدم juego.'],
  ['Nunca means:', ['أبداً', 'دائماً', 'غالباً'], 'أبداً', 'Nunca تعني أبداً.'],
  ['Él no ___ café.', ['bebe', 'bebo', 'beber'], 'bebe', 'بعد no نستخدم bebe مع él.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_ES_A1.push(

L(21, 'تكوين الأسئلة الأساسية', [
  ['Qué', 'ماذا / ما'], ['Dónde', 'أين'], ['Quién', 'من'], ['Cuándo', 'متى'], ['Por qué', 'لماذا'],
  ['Cómo', 'كيف'], ['Cuál', 'أي'], ['Pregunta', 'سؤال'], ['Respuesta', 'إجابة'], ['Preguntar', 'يسأل']
], [
  ['ما اسمك؟', '¿Cómo te llamas?'],
  ['أين تعيش؟', '¿Dónde vives?'],
  ['من هذا الرجل؟', '¿Quién es este hombre?'],
  ['كيف حالك اليوم؟', '¿Cómo estás hoy?'],
  ['متى تبدأ المدرسة؟', '¿Cuándo empieza la escuela?']
], [
  ['___ te llamas?', ['Cómo', 'Dónde', 'Quién'], 'Cómo', 'Cómo للسؤال عن الاسم.'],
  ['___ vives?', ['Dónde', 'Cuándo', 'Por qué'], 'Dónde', 'Dónde للسؤال عن المكان.'],
  ['___ es tu hermano?', ['Quién', 'Cómo', 'Qué'], 'Quién', 'Quién للسؤال عن الأشخاص.'],
  ['___ llegas tarde?', ['Por qué', 'Dónde', 'Quién'], 'Por qué', 'Por qué للسؤال عن السبب.']
]),

L(22, 'النفي في اللغة الإسبانية', [
  ['No', 'لا'], ['Nunca', 'أبداً'], ['Nada', 'لا شيء'], ['Nadie', 'لا أحد'],
  ['Tampoco', 'ولا أيضاً'], ['Ni', 'ولا'], ['Imposible', 'مستحيل'], ['Todavía no', 'ليس بعد'],
  ['Ya no', 'لم يعد'], ['Ninguno', 'لا أحد / لا']
], [
  ['أنا لا أحب القهوة.', 'No me gusta el café.'],
  ['هي لا تعمل يوم الجمعة.', 'Ella no trabaja el viernes.'],
  ['نحن لا نعيش في لندن.', 'No vivimos en Londres.'],
  ['هو لا يستطيع السباحة.', 'No puede nadar.'],
  ['ليس لدي سيارة.', 'No tengo coche.']
], [
  ['___ me gusta el té.', ['No', 'Nunca', 'Nada'], 'No', 'النفي في الإسبانية: no + فعل.'],
  ['Ella no habla ___ francés.', ['nada', 'no', 'ni'], 'nada', 'No … nada = لا شيء.'],
  ['Él no ___ fútbol.', ['juega', 'juegas', 'jugar'], 'juega', 'بعد no نستخدم juega مع él.'],
  ['Imposible means:', ['مستحيل', 'ممكن', 'ساهل'], 'مستحيل', 'Imposible تعني مستحيل.']
]),

L(23, 'الملكية والعلاقات', [
  ['Mi', 'لي'], ['Tu', 'لك'], ['Su', 'له / لها'], ['Nuestro', 'لنا'],
  ['Vuestro', 'لكم'], ['Su (ellos)', 'لهم'], ['Mío', 'ملكي'], ['Tuyo', 'ملكك'],
  ['Familia', 'عائلة'], ['Pertenecer', 'ينتمي']
], [
  ['هذا كتابي.', 'Este es mi libro.'],
  ['هذه سيارتها.', 'Este es su coche.'],
  ['منزله كبير.', 'Su casa es grande.'],
  ['هذه مدرستنا.', 'Esta es nuestra escuela.'],
  ['هذا القلم ملكي.', 'Este bolígrafo es mío.']
], [
  ['Este es ___ casa.', ['mi', 'mí', 'me'], 'mi', 'mi قبل الاسم للتعبير عن الملكية.'],
  ['Ahmed quiere a ___ madre.', ['su', 'tu', 'mi'], 'su', 'su = خاصته.'],
  ['Esta es ___ aula.', ['nuestra', 'nosotros', 'nuestras'], 'nuestra', 'Nuestra تعني خاصتنا.'],
  ['Mío means:', ['ملكي', 'ملكك', 'ملكهم'], 'ملكي', 'Mío ضمير ملكية للمذكر.']
]),

L(24, 'أسماء الإشارة والمكان', [
  ['Este', 'هذا (مذكر)'], ['Esta', 'هذه (مؤنث)'], ['Estos', 'هؤلاء (مذكر)'],
  ['Estas', 'هؤلاء (مؤنث)'], ['Ese', 'ذلك'], ['Esa', 'تلك'],
  ['Aquí', 'هنا'], ['Allí', 'هناك'], ['Cerca', 'قريب'], ['Lejos', 'بعيد']
], [
  ['هذا كتابي.', 'Este es mi libro.'],
  ['تلك سيارة جميلة.', 'Ese es un coche bonito.'],
  ['هؤلاء أصدقائي.', 'Estos son mis amigos.'],
  ['المدرسة بجانب المسجد.', 'La escuela está al lado de la mezquita.'],
  ['المتجر بين البنك والمستشفى.', 'La tienda está entre el banco y el hospital.']
], [
  ['___ es mi bolígrafo aquí.', ['Este', 'Ese', 'Estos'], 'Este', 'Este للمفرد المذكر القريب.'],
  ['___ son mis amigos.', ['Estos', 'Este', 'Esa'], 'Estos', 'Estos للجمع المذكر القريب.'],
  ['El banco está ___ el hospital y la escuela.', ['entre', 'debajo de', 'detrás de'], 'entre', 'Entre تعني بين شيئين.'],
  ['Lejos means:', ['بعيد', 'قريب', 'هنا'], 'بعيد', 'Lejos تعني بعيد.']
]),

L(25, 'حروف الجر الأساسية', [
  ['En', 'في / داخل'], ['Sobre', 'على'], ['A', 'عند / في'], ['Debajo de', 'تحت'],
  ['Detrás de', 'خلف'], ['Delante de', 'أمام'], ['Entre', 'بين'], ['Al lado de', 'بجانب'],
  ['Encima de', 'فوق'], ['Dentro de', 'بالداخل']
], [
  ['الكتاب في الحقيبة.', 'El libro está en la mochila.'],
  ['الهاتف على الطاولة.', 'El teléfono está sobre la mesa.'],
  ['القطة تحت الكرسي.', 'El gato está debajo de la silla.'],
  ['السيارة أمام المنزل.', 'El coche está delante de la casa.'],
  ['أنا في المدرسة.', 'Estoy en la escuela.']
], [
  ['Las llaves están ___ la mesa.', ['sobre', 'debajo de', 'detrás de'], 'sobre', 'Sobre تعني على.'],
  ['El gato está ___ la silla.', ['debajo de', 'entre', 'encima de'], 'debajo de', 'Debajo de تعني تحت.'],
  ['Estoy ___ la escuela.', ['en', 'sobre', 'debajo de'], 'en', 'En تستخدم للتعبير عن المكان.'],
  ['El coche está ___ la casa.', ['delante de', 'dentro de', 'debajo de'], 'delante de', 'Delante de تعني أمام.']
]),

L(26, 'الصفات ووصف الأشخاص', [
  ['Alto', 'طويل'], ['Bajo', 'قصير'], ['Joven', 'شاب'], ['Viejo', 'كبير السن'],
  ['Guapo', 'جميل'], ['Amable', 'ودود'], ['Simpático', 'لطيف'], ['Gracioso', 'مضحك'],
  ['Inteligente', 'ذكي'], ['Fuerte', 'قوي']
], [
  ['أخي طويل.', 'Mi hermano es alto.'],
  ['صديقتي لطيفة.', 'Mi amiga es simpática.'],
  ['المعلم ذكي.', 'El profesor es inteligente.'],
  ['هذا الرجل ودود.', 'Este hombre es amable.'],
  ['الطفل مضحك.', 'El niño es gracioso.']
], [
  ['A person who helps others is ___.', ['amable', 'enojado', 'perezoso'], 'amable', 'Amable تعني لطيف.'],
  ['Mi hermano es muy ___.', ['alto', 'bajo', 'viejo'], 'alto', 'Alto تعني طويل.'],
  ['Inteligente means:', ['ذكي', 'حزين', 'غاضب'], 'ذكي', 'Inteligente تعني ذكي.'],
  ['The opposite of viejo is:', ['joven', 'fuerte', 'amable'], 'joven', 'Joven عكس viejo.']
]),

L(27, 'الطقس والفصول', [
  ['Tiempo', 'طقس'], ['Soleado', 'مشمس'], ['Lluvioso', 'ممطر'], ['Nublado', 'غائم'],
  ['Ventoso', 'عاصف'], ['Caluroso', 'حار'], ['Frío', 'بارد'], ['Primavera', 'الربيع'],
  ['Verano', 'الصيف'], ['Invierno', 'الشتاء'], ['Otoño', 'الخريف']
], [
  ['الطقس مشمس اليوم.', 'Hace sol hoy.'],
  ['الجو بارد في الشتاء.', 'Hace frío en invierno.'],
  ['أحب فصل الصيف.', 'Me gusta el verano.'],
  ['إنها تمطر الآن.', 'Está lloviendo ahora.'],
  ['السماء غائمة.', 'El cielo está nublado.']
], [
  ['Hoy ___. Necesito un paraguas.', ['llueve', 'hace sol', 'hace calor'], 'llueve', 'Llueve تعني تمطر.'],
  ['Invierno means:', ['الشتاء', 'الصيف', 'الربيع'], 'الشتاء', 'Invierno تعني الشتاء.'],
  ['The opposite of caluroso is:', ['frío', 'templado', 'soleado'], 'frío', 'Frío عكس caluroso.'],
  ['El cielo está lleno de nubes. Está ___.', ['nublado', 'ventoso', 'caluroso'], 'nublado', 'Nublado تعني غائم.']
]),

L(28, 'في المطعم وطلب الطعام', [
  ['Menú', 'قائمة الطعام'], ['Camarero', 'نادل'], ['Camarera', 'نادلة'], ['Pedir', 'يطلب'],
  ['Cuenta', 'فاتورة'], ['Mesa', 'طاولة'], ['Delicioso', 'لذيذ'], ['Hambriento', 'جائع'],
  ['Sediento', 'عطشان'], ['Agua', 'ماء'], ['Por favor', 'من فضلك']
], [
  ['أريد قائمة الطعام من فضلك.', 'Quisiera el menú, por favor.'],
  ['هل يمكنني طلب الطعام؟', '¿Puedo pedir la comida?'],
  ['هذا الطعام لذيذ جداً.', 'Esta comida está muy deliciosa.'],
  ['أريد الفاتورة من فضلك.', 'Quisiera la cuenta, por favor.'],
  ['أنا عطشان، أريد ماءً.', 'Tengo sed. Quiero agua.']
], [
  ['Tengo mucha ___. Necesito comida.', ['hambre', 'sed', 'sueño'], 'hambre', 'Hambre تعني جوع.'],
  ['¿Puedo ___ una pizza?', ['pedir', 'pido', 'pides'], 'pedir', 'بعد puedo نستخدم المصدر.'],
  ['El ___ trae la comida.', ['camarero', 'médico', 'conductor'], 'camarero', 'Camarero هو النادل.'],
  ['Quisiera la ___, por favor.', ['cuenta', 'ventana', 'silla'], 'cuenta', 'Cuenta تعني الفاتورة.']
]),

L(29, 'التسوق والمال والأسعار', [
  ['Tienda', 'متجر'], ['Mercado', 'سوق'], ['Comprar', 'يشتري'], ['Vender', 'يبيع'],
  ['Precio', 'سعر'], ['Barato', 'رخيص'], ['Caro', 'غالي'], ['Dinero', 'مال'],
  ['Efectivo', 'نقد'], ['Cambio', 'الباقي'], ['Cuánto', 'بكم']
], [
  ['كم سعر هذا القميص؟', '¿Cuánto cuesta esta camisa?'],
  ['أريد شراء حذاء جديد.', 'Quiero comprar zapatos nuevos.'],
  ['هذا الهاتف غالي جداً.', 'Este teléfono es muy caro.'],
  ['هل تقبل الدفع نقداً؟', '¿Aceptan efectivo?'],
  ['هذا المتجر يبيع الملابس.', 'Esta tienda vende ropa.']
], [
  ['Cuánto means:', ['بكم', 'أين', 'متى'], 'بكم', 'Cuánto للسؤال عن السعر.'],
  ['Quiero ___ un teléfono nuevo.', ['comprar', 'compro', 'compras'], 'comprar', 'بعد querer نستخدم المصدر.'],
  ['The opposite of caro is:', ['barato', 'bonito', 'fuerte'], 'barato', 'Barato تعني رخيص.'],
  ['¿Aceptan ___?', ['efectivo', 'tiempo', 'casa'], 'efectivo', 'Efectivo تعني الدفع النقدي.']
]),

L(30, 'الساعة والمواعيد والحياة اليومية', [
  ['Reloj', 'ساعة'], ['Hora', 'وقت'], ['Temprano', 'مبكراً'], ['Tarde', 'متأخراً'],
  ['Cita', 'موعد'], ['Hoy', 'اليوم'], ['Mañana', 'غداً'], ['Ayer', 'أمس'],
  ['Minuto', 'دقيقة'], ['Fin de semana', 'عطلة نهاية الأسبوع'], ['Semana', 'أسبوع']
], [
  ['لدي موعد في الساعة العاشرة.', 'Tengo una cita a las diez.'],
  ['أنا متأخر خمس دقائق.', 'Llego cinco minutos tarde.'],
  ['سأراك غداً.', 'Te veré mañana.'],
  ['أذهب إلى العمل مبكراً.', 'Voy al trabajo temprano.'],
  ['أمس ذهبت إلى السوق.', 'Ayer fui al mercado.']
], [
  ['La reunión empieza ___ las ocho.', ['a', 'en', 'sobre'], 'a', 'نستخدم a مع الساعة المحددة.'],
  ['Mañana means:', ['غداً', 'أمس', 'اليوم'], 'غداً', 'Mañana تعني غداً.'],
  ['Llego cinco minutos ___.', ['tarde', 'temprano', 'hambriento'], 'tarde', 'Tarde تعني متأخر.'],
  ['Fin de semana means:', ['عطلة نهاية الأسبوع', 'بداية الأسبوع', 'منتصف اليوم'], 'عطلة نهاية الأسبوع', 'Fin de semana تعني عطلة نهاية الأسبوع.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_ES_A1.push(

L(31, 'المضارع المستمر', [
  ['Ahora', 'الآن'], ['En este momento', 'في هذه اللحظة'], ['Leer', 'يقرأ'],
  ['Escribir', 'يكتب'], ['Escuchar', 'يستمع'], ['Hablar', 'يتحدث'],
  ['Mirar', 'يشاهد'], ['Jugar', 'يلعب'], ['Estudiar', 'يدرس'], ['Trabajar', 'يعمل']
], [
  ['أنا أقرأ الآن.', 'Estoy leyendo ahora.'],
  ['هي تشاهد التلفاز.', 'Ella está mirando la televisión.'],
  ['هم يلعبون كرة القدم.', 'Ellos están jugando al fútbol.'],
  ['نحن ندرس الإنجليزية حالياً.', 'Estamos estudiando inglés en este momento.'],
  ['ماذا تفعل الآن؟', '¿Qué estás haciendo ahora?']
], [
  ['Ella ___ la televisión ahora.', ['está mirando', 'mira', 'mirará'], 'está mirando', 'المضارع المستمر: estar + gerundio.'],
  ['Ellos ___ jugando.', ['están', 'está', 'estoy'], 'están', 'مع ellos نستخدم están.'],
  ['Estoy ___ (estudiar).', ['estudiando', 'estudio', 'estudiar'], 'estudiando', 'نضيف -ando للفعل في المضارع المستمر.'],
  ['Presente continuo describes:', ['حدث الآن', 'عادة', 'حدث ماضٍ'], 'حدث الآن', 'المضارع المستمر يصف حدثاً يقع الآن.']
]),

L(32, 'القدرة poder / saber', [
  ['Poder', 'يستطيع'], ['No poder', 'لا يستطيع'], ['Nadar', 'يسبح'], ['Conducir', 'يقود'],
  ['Cocinar', 'يطبخ'], ['Hablar', 'يتحدث'], ['Entender', 'يفهم'], ['Jugar', 'يلعب'],
  ['Ayudar', 'يساعد'], ['Capacidad', 'قدرة']
], [
  ['أستطيع السباحة.', 'Puedo nadar.'],
  ['لا أستطيع الطهي.', 'No puedo cocinar.'],
  ['هل تستطيع التحدث بالإسبانية؟', '¿Puedes hablar español?'],
  ['هي تستطيع القيادة.', 'Ella puede conducir.'],
  ['هل يمكنك مساعدتي؟', '¿Puedes ayudarme?']
], [
  ['Yo ___ nadar.', ['puedo', 'puede', 'podemos'], 'puedo', 'مع yo نستخدم puedo.'],
  ['Ella ___ hablar francés.', ['puede', 'puedo', 'puedes'], 'puede', 'مع ella نستخدم puede.'],
  ['¿Puedes…? asks about:', ['القدرة', 'الوقت', 'المكان'], 'القدرة', '¿Puedes…؟ للسؤال عن القدرة.'],
  ['After "poder" we use:', ['المصدر', 'المضارع', 'الماضي'], 'المصدر', 'poder + infinitivo.']
]),

L(33, 'الماضي البسيط: was / were', [
  ['Era', 'كنت'], ['Fui', 'كنت / ذهبت'], ['Estaba', 'كنت (مكان)'], ['Estuve', 'كنت (محدد)'],
  ['Ayer', 'أمس'], ['Anoche', 'الليلة الماضية'], ['Hace', 'منذ'],
  ['Nacido', 'مولود'], ['Cansado', 'متعب'], ['Feliz', 'سعيد'], ['Triste', 'حزين']
], [
  ['كنت في المنزل أمس.', 'Estaba en casa ayer.'],
  ['كان الجو بارداً.', 'Hacía frío.'],
  ['كنا في المدرسة.', 'Estábamos en la escuela.'],
  ['كانوا متعبين.', 'Estaban cansados.'],
  ['أين كنت أمس؟', '¿Dónde estabas ayer?']
], [
  ['Yo ___ en casa ayer.', ['estaba', 'estoy', 'estuve'], 'estaba', 'Estaba = كنت (استمرار).'],
  ['Ellos ___ felices.', ['estaban', 'están', 'estuvieron'], 'estaban', 'Estaban مع ellos.'],
  ['Past of "soy":', ['era', 'fui', 'seré'], 'era', 'Era = past of ser (imperfecto).'],
  ['Past of "están":', ['estaban', 'están', 'estuvieron'], 'estaban', 'Estaban = past of estar (imperfecto).']
]),

L(34, 'الماضي البسيط: الأفعال المنتظمة', [
  ['Jugué', 'لعبت'], ['Trabajé', 'عملت'], ['Estudié', 'درست'], ['Visité', 'زرت'],
  ['Miré', 'شاهدت'], ['Caminé', 'مشيت'], ['Hablé', 'تحدثت'], ['Me gustó', 'أعجبني'],
  ['Quise', 'أردت'], ['La semana pasada', 'الأسبوع الماضي']
], [
  ['لعبت كرة القدم أمس.', 'Jugué al fútbol ayer.'],
  ['زرت جدي الأسبوع الماضي.', 'Visité a mi abuelo la semana pasada.'],
  ['درست الإنجليزية أمس.', 'Estudié inglés ayer.'],
  ['عملت في المكتب.', 'Trabajé en la oficina.'],
  ['شاهدت فيلماً جيداً.', 'Miré una buena película.']
], [
  ['Yo ___ al fútbol ayer.', ['jugué', 'juego', 'jugaré'], 'jugué', 'الماضي: فعل + é.'],
  ['Ella ___ la televisión anoche.', ['miró', 'mira', 'mirará'], 'miró', 'Mirar → miró.'],
  ['Past of "jugar":', ['jugué', 'jugé', 'jugue'], 'jugué', 'Jugué = past of jugar.'],
  ['Past of "estudiar":', ['estudié', 'estudió', 'estudio'], 'estudié', 'Estudié = past of estudiar.']
]),

L(35, 'الماضي البسيط: الأفعال الشاذة', [
  ['Fui', 'ذهبت'], ['Vine', 'جئت'], ['Vi', 'رأيت'], ['Comí', 'أكلت'], ['Bebí', 'شربت'],
  ['Tuve', 'ملكت'], ['Hice', 'فعلت'], ['Tomé', 'أخذت'], ['Dije', 'قلت'], ['Pude', 'استطعت']
], [
  ['ذهبت إلى السوق.', 'Fui al mercado.'],
  ['أكلت الطعام.', 'Comí la comida.'],
  ['رأيت صديقي.', 'Vi a mi amigo.'],
  ['أخذت الحافلة.', 'Tomé el autobús.'],
  ['شربت الماء.', 'Bebí agua.']
], [
  ['Yo ___ a la escuela.', ['fui', 'voy', 'iré'], 'fui', 'الماضي من ir هو fui.'],
  ['Ella ___ un libro.', ['leyó', 'lee', 'leerá'], 'leyó', 'Leer → leyó.'],
  ['Past of "ir":', ['fui', 'voy', 'iba'], 'fui', 'Ir → fui.'],
  ['Past of "comer":', ['comí', 'comiste', 'comió'], 'comí', 'Comer → comí.']
]),

L(36, 'المستقبل مع ir a', [
  ['Ir a', 'سوف'], ['Mañana', 'غداً'], ['La próxima semana', 'الأسبوع القادم'],
  ['El próximo año', 'السنة القادمة'], ['Pronto', 'قريباً'], ['Plan', 'خطة'],
  ['Viajar', 'يسافر'], ['Visitar', 'يزور'], ['Futuro', 'مستقبل'], ['Próximo', 'قادم']
], [
  ['سأسافر غداً.', 'Voy a viajar mañana.'],
  ['هي ستدرس الليلة.', 'Ella va a estudiar esta noche.'],
  ['نحن سنزور جدتي.', 'Vamos a visitar a mi abuela.'],
  ['هل ستأتي معنا؟', '¿Vas a venir con nosotros?'],
  ['سيمطر غداً.', 'Va a llover mañana.']
], [
  ['Yo ___ a viajar.', ['voy', 'va', 'vas'], 'voy', 'ir a + مصدر للمستقبل.'],
  ['Ella ___ a estudiar.', ['va', 'voy', 'vamos'], 'va', 'ella + va.'],
  ['"ir a + infinitivo" expresses:', ['خطة مستقبلية', 'حدث ماضٍ', 'عادة'], 'خطة مستقبلية', 'Ir a + مصدر للمستقبل.'],
  ['After "ir a" we use:', ['المصدر', 'المضارع', 'الماضي'], 'المصدر', 'ir a + infinitivo.']
]),

L(37, 'There is / There are', [
  ['Hay', 'يوجد'], ['Algunos', 'بعض'], ['Un', 'واحد'], ['Mucho', 'كثير'],
  ['Ninguno', 'لا يوجد'], ['Una habitación', 'غرفة'], ['Gente', 'أشخاص'],
  ['Un libro', 'كتاب'], ['Niños', 'أطفال'], ['No hay', 'لا يوجد']
], [
  ['هناك كتاب على الطاولة.', 'Hay un libro sobre la mesa.'],
  ['هناك أطفال في الحديقة.', 'Hay niños en el jardín.'],
  ['هل هناك مطعم قريب؟', '¿Hay un restaurante cerca?'],
  ['لا يوجد ماء.', 'No hay agua.'],
  ['هناك كثير من الناس.', 'Hay mucha gente.']
], [
  ['___ un libro sobre la mesa.', ['Hay', 'Es', 'Está'], 'Hay', 'Hay = يوجد.'],
  ['___ muchos estudiantes.', ['Hay', 'Es', 'Está'], 'Hay', 'Hay مع الجمع أيضاً.'],
  ['"hay" is used with:', ['المفرد والجمع', 'المفرد فقط', 'الجمع فقط'], 'المفرد والجمع', 'Hay مع الاثنين.'],
  ['Negative of "hay":', ['No hay', 'No es', 'No está'], 'No hay', 'النفي: No hay.']
]),

L(38, 'Tener (لدي)', [
  ['Tener', 'لدي'], ['Tengo', 'لدي'], ['Tienes', 'لديك'], ['Tiene', 'لديه'],
  ['Tenemos', 'لدينا'], ['Tenéis', 'لديكم'], ['Tienen', 'لديهم'], ['Mascota', 'حيوان أليف'],
  ['Pelo', 'شعر'], ['Ojos', 'عيون']
], [
  ['لدي أخ.', 'Tengo un hermano.'],
  ['لديها قطة.', 'Ella tiene un gato.'],
  ['لدينا سيارة.', 'Tenemos un coche.'],
  ['ليس لدي سيارة.', 'No tengo coche.'],
  ['هل لديك كلب؟', '¿Tienes un perro?']
], [
  ['Yo ___ un gato.', ['tengo', 'tienes', 'tiene'], 'tengo', 'مع yo نستخدم tengo.'],
  ['Ella ___ pelo largo.', ['tiene', 'tengo', 'tienes'], 'tiene', 'مع ella نستخدم tiene.'],
  ['"tener" means:', ['لدي', 'أنا', 'ليست'], 'لدي', 'Tener تعني الملكية.'],
  ['Negative of "tengo":', ['No tengo', 'No soy', 'No estoy'], 'No tengo', 'النفي: No tengo.']
]),

L(39, 'أدوات التعريف el / la / un / una', [
  ['Un', 'أداة تنكير مذكر'], ['Una', 'أداة تنكير مؤنث'], ['Unos', 'أداة تنكير جمع مذكر'],
  ['Unas', 'أداة تنكير جمع مؤنث'], ['El', 'أداة تعريف مذكر'], ['La', 'أداة تعريف مؤنث'],
  ['Manzana', 'تفاحة'], ['Libro', 'كتاب'], ['Huevo', 'بيضة'], ['Hora', 'ساعة'], ['Universidad', 'جامعة']
], [
  ['أنا طالب.', 'Soy un estudiante.'],
  ['أريد تفاحة.', 'Quiero una manzana.'],
  ['القمر مضيء.', 'La luna es brillante.'],
  ['هذه ساعة.', 'Es una hora.'],
  ['الجامعة قريبة.', 'La universidad está cerca.']
], [
  ['Quiero ___ manzana.', ['una', 'un', 'el'], 'una', 'Manzana مؤنثة فتأخذ una.'],
  ['Ella es ___ profesora.', ['una', 'un', 'el'], 'una', 'Profesora مؤنثة.'],
  ['"una" is used with:', ['المؤنث', 'المذكر', 'الجمع'], 'المؤنث', 'Una قبل المؤنث.'],
  ['"los" is used with:', ['الجمع المذكر', 'المفرد', 'المؤنث'], 'الجمع المذكر', 'Los قبل الجمع المذكر.']
]),

L(40, 'صيغ الجمع', [
  ['Libros', 'كتب'], ['Niños', 'أطفال'], ['Mujeres', 'نساء'], ['Hombres', 'رجال'],
  ['Pies', 'أقدام'], ['Dientes', 'أسنان'], ['Gente', 'أشخاص'], ['Ovejas', 'خراف'],
  ['Peces', 'أسماك'], ['Ratones', 'فئران']
], [
  ['لدي ثلاثة كتب.', 'Tengo tres libros.'],
  ['الأطفال يلعبون.', 'Los niños juegan.'],
  ['النساء يعملن.', 'Las mujeres trabajan.'],
  ['هناك أرجل كثيرة.', 'Hay muchos pies.'],
  ['أسنانك نظيفة.', 'Tus dientes están limpios.']
], [
  ['Plural of "niño":', ['niños', 'niñoes', 'niñoses'], 'niños', 'نضيف s بعد حرف علة.'],
  ['Plural of "ciudad":', ['ciudades', 'ciudads', 'ciudades'], 'ciudades', 'نضيف es بعد ساكن.'],
  ['Plural of "mujer":', ['mujeres', 'mujers', 'mujeres'], 'mujeres', 'Mujer → mujeres.'],
  ['Plural of "lápiz":', ['lápices', 'lápizs', 'lápizes'], 'lápices', 'Lápiz → lápices.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_ES_A1.push(

L(41, 'المعدود وغير المعدود', [
  ['Algún', 'بعض (مذكر)'], ['Alguna', 'بعض (مؤنث)'], ['Algunos', 'بعض (جمع مذكر)'],
  ['Algunas', 'بعض (جمع مؤنث)'], ['Mucho', 'كثير'], ['Poco', 'قليل'],
  ['Cuánto', 'كم'], ['Bastante', 'كفاية'], ['Demasiado', 'أكثر من اللازم'], ['Un poco', 'قليلاً']
], [
  ['عندي بعض الماء.', 'Tengo algo de agua.'],
  ['هل لديك أي أطفال؟', '¿Tienes hijos?'],
  ['ليس لدينا وقت كثير.', 'No tenemos mucho tiempo.'],
  ['هناك أموال كثيرة.', 'Hay mucho dinero.'],
  ['كم عدد الطلاب؟', '¿Cuántos estudiantes hay?']
], [
  ['Tengo ___ agua.', ['algo de', 'muchos', 'unos'], 'algo de', 'algo de مع غير المعدود.'],
  ['¿Tienes ___ preguntas?', ['algunas', 'alguno', 'algo'], 'algunas', 'Algunas قبل جمع مؤنث.'],
  ['"mucho" is used with:', ['غير المعدود والمعدود', 'المعدود فقط', 'غير المعدود فقط'], 'غير المعدود والمعدود', 'Mucho مع الاثنين.'],
  ['"poco" means:', ['قليل', 'كثير', 'كفاية'], 'قليل', 'Poco تعني قليل.']
]),

L(42, 'ظروف التكرار', [
  ['Siempre', 'دائماً'], ['A menudo', 'غالباً'], ['A veces', 'أحياناً'], ['Nunca', 'أبداً'],
  ['Rara vez', 'نادراً'], ['De vez en cuando', 'من حين لآخر'], ['Todos los días', 'كل يوم'],
  ['Una vez', 'مرة'], ['Dos veces', 'مرتين'], ['Normalmente', 'عادةً']
], [
  ['دائماً أستيقظ مبكراً.', 'Siempre me despierto temprano.'],
  ['عادةً أشرب القهوة.', 'Normalmente bebo café.'],
  ['أحياناً أذهب إلى السوق.', 'A veces voy al mercado.'],
  ['لا أذهب أبداً.', 'Nunca voy.'],
  ['أذهب مرتين في الأسبوع.', 'Voy dos veces por semana.']
], [
  ['Yo ___ me despierto temprano.', ['siempre', 'siempre de', 'siempre a'], 'siempre', 'Siempre ظرف تكرار.'],
  ['Nunca means:', ['أبداً', 'دائماً', 'غالباً'], 'أبداً', 'Nunca تعني أبداً.'],
  ['Siempre means:', ['دائماً', 'أبداً', 'أحياناً'], 'دائماً', 'Siempre تعني دائماً.'],
  ['Position of frequency adverb:', ['قبل الفعل', 'بعد الفعل', 'آخر الجملة'], 'قبل الفعل', 'يوضع عادةً قبل الفعل.']
]),

L(43, 'المقارنة (Comparatives)', [
  ['Más alto', 'أطول'], ['Más bajo', 'أقصر'], ['Más viejo', 'أكبر'], ['Más joven', 'أصغر'],
  ['Más grande', 'أكبر حجماً'], ['Más pequeño', 'أصغر'], ['Mejor', 'أفضل'], ['Peor', 'أسوأ'],
  ['Que', 'من'], ['Más', 'أكثر']
], [
  ['أخي أطول مني.', 'Mi hermano es más alto que yo.'],
  ['القاهرة أكبر من أسوان.', 'El Cairo es más grande que Asuán.'],
  ['هذه السيارة أفضل من تلك.', 'Este coche es mejor que ese.'],
  ['هو أصغر من أخته.', 'Él es más joven que su hermana.'],
  ['هذا الكتاب أكثر إثارة.', 'Este libro es más interesante.']
], [
  ['Ella es ___ que yo.', ['más alta', 'alta', 'la más alta'], 'más alta', 'más + صفة + que.'],
  ['Este es ___ que ese.', ['mejor', 'bueno', 'el mejor'], 'mejor', 'مقارنة bueno هي mejor.'],
  ['Comparative of "grande":', ['más grande', 'grande', 'el más grande'], 'más grande', 'más + صفة.'],
  ['Comparative of "caro":', ['más caro', 'caro', 'carísimo'], 'más caro', 'más + صفة.']
]),

L(44, 'التفضيل (Superlatives)', [
  ['El más alto', 'الأطول'], ['El mejor', 'الأفضل'], ['El más grande', 'الأكبر'],
  ['El más bonito', 'الأجمل'], ['El más viejo', 'الأقدم'], ['El peor', 'الأسوأ'],
  ['En el mundo', 'في العالم'], ['De todos', 'من بين الكل'], ['El más', 'الأكثر'],
  ['El menos', 'الأقل']
], [
  ['هو الأطول في الصف.', 'Él es el más alto de la clase.'],
  ['هذه أفضل سيارة.', 'Este es el mejor coche.'],
  ['إنها أجمل مدينة.', 'Es la ciudad más bonita.'],
  ['القاهرة أكبر مدينة في مصر.', 'El Cairo es la ciudad más grande de Egipto.'],
  ['هذا أسوأ فيلم.', 'Esta es la peor película.']
], [
  ['Ella es ___ de la clase.', ['la más alta', 'más alta', 'alta'], 'la más alta', 'el/la más + صفة.'],
  ['Superlative of "bueno":', ['el mejor', 'bueno', 'mejor'], 'el mejor', 'bueno → el mejor.'],
  ['Superlative with long adjectives:', ['el más + adj', 'adj + ísimo', 'más + adj'], 'el más + adj', 'الصفات الطويلة: el más.'],
  ['"el peor" is superlative of:', ['malo', 'peor', 'más malo'], 'malo', 'malo → peor → el peor.']
]),

L(45, 'صيغة الأمر (Imperatives)', [
  ['Siéntate', 'اجلس'], ['Levántate', 'قف'], ['Abre', 'افتح'], ['Cierra', 'أغلق'],
  ['Ven aquí', 'تعال هنا'], ['No', 'لا'], ['Por favor', 'من فضلك'], ['Escucha', 'استمع'],
  ['Para', 'توقف'], ['Mira', 'انظر']
], [
  ['اجلس من فضلك.', 'Siéntate, por favor.'],
  ['افتح الكتاب.', 'Abre el libro.'],
  ['لا تتأخر.', 'No llegues tarde.'],
  ['استمع إليّ.', 'Escúchame.'],
  ['انظر إلى السبورة.', 'Mira la pizarra.']
], [
  ['___ la puerta.', ['Abre', 'Abres', 'Abrir'], 'Abre', 'الأمر بالفعل في الحاضر للأمر.'],
  ['___ fumes aquí.', ['No', 'Nunca', 'Nada'], 'No', 'النفي في الأمر: no + فعل.'],
  ['Imperative of "venir":', ['Ven', 'Viene', 'Venir'], 'Ven', 'Venir → ven.'],
  ['Imperatives are used for:', ['الأوامر والطلبات', 'الماضي', 'المستقبل'], 'الأوامر والطلبات', 'صيغة الأمر للأوامر.']
]),

L(46, 'ضمائر المفعول (Object Pronouns)', [
  ['Me', 'إياي'], ['Te', 'إياك'], ['Lo', 'إياه'], ['La', 'إياها'], ['Le', 'له'],
  ['Nos', 'إيانا'], ['Os', 'إياكم'], ['Los', 'إياهم'], ['Las', 'إياهن'], ['Querer', 'يحب']
], [
  ['أحبك.', 'Te quiero.'],
  ['أعرفه.', 'Lo conozco.'],
  ['ساعدهم.', 'Ayúdalos.'],
  ['شاهدتها.', 'La vi.'],
  ['هل يمكنك مساعدتي؟', '¿Puedes ayudarme?']
], [
  ['Yo ___ quiero.', ['te', 'tú', 'ti'], 'te', 'ضمير مفعول tú هو te.'],
  ['Ella ___ conoce.', ['lo', 'le', 'el'], 'lo', 'lo = إياه.'],
  ['Object of "él":', ['lo', 'le', 'él'], 'lo', 'él → lo.'],
  ['Object of "ellos":', ['los', 'les', 'ellos'], 'los', 'ellos → los.']
]),

L(47, 'الملكية بـ de', [
  ['El libro de Ahmed', 'كتاب أحمد'], ['El coche de mi madre', 'سيارة أمي'],
  ['La casa de mi hermano', 'بيت أخي'], ['La mochila de Sara', 'حقيبة سارة'],
  ['Casa', 'منزل'], ['Coche', 'سيارة'], ['Libro', 'كتاب'],
  ['Amigo', 'صديق'], ['Nombre', 'اسم'], ['Posesión', 'ملكية']
], [
  ['هذا كتاب أحمد.', 'Este es el libro de Ahmed.'],
  ['سيارة أمي جديدة.', 'El coche de mi madre es nuevo.'],
  ['صديق أخي طبيب.', 'El amigo de mi hermano es médico.'],
  ['بيت سارة كبير.', 'La casa de Sara es grande.'],
  ['ما اسم صديقك؟', '¿Cómo se llama tu amigo?']
], [
  ['Este es ___ libro de Ahmed.', ['el', 'de', 'la'], 'el', 'El libro de Ahmed = كتاب أحمد.'],
  ['___ es rojo.', ['El coche de Sara', 'Sara coche', 'Coche Sara'], 'El coche de Sara', 'الملكية: de + اسم.'],
  ['Possession with "de" shows:', ['الملكية', 'الجمع', 'الماضي'], 'الملكية', 'de + اسم للملكية.'],
  ['"la mochila de mi hermano" means:', ['حقيبة أخي', 'أخي وحقيبة', 'حقيبة وأخ'], 'حقيبة أخي', 'de + اسم للملكية.']
]),

L(48, 'أشهر السنة والتواريخ', [
  ['Enero', 'يناير'], ['Febrero', 'فبراير'], ['Marzo', 'مارس'], ['Abril', 'أبريل'],
  ['Mayo', 'مايو'], ['Junio', 'يونيو'], ['Julio', 'يوليو'], ['Agosto', 'أغسطس'],
  ['Septiembre', 'سبتمبر'], ['Octubre', 'أكتوبر'], ['Noviembre', 'نوفمبر'], ['Diciembre', 'ديسمبر']
], [
  ['عيد ميلادي في مارس.', 'Mi cumpleaños es en marzo.'],
  ['الشهر الأول هو يناير.', 'El primer mes es enero.'],
  ['نذهب في يوليو.', 'Nos vamos en julio.'],
  ['أعيادنا في ديسمبر.', 'Nuestras vacaciones son en diciembre.'],
  ['ما تاريخ اليوم؟', '¿Cuál es la fecha de hoy?']
], [
  ['First month of the year:', ['enero', 'febrero', 'diciembre'], 'enero', 'يناير هو الشهر الأول.'],
  ['"marzo" is month number:', ['3', '5', '1'], '3', 'مارس هو الشهر الثالث.'],
  ['We use ___ with months.', ['en', 'el', 'a'], 'en', 'en مع الأشهر.'],
  ['Diciembre is month number:', ['12', '10', '2'], '12', 'ديسمبر هو الشهر الثاني عشر.']
]),

L(49, 'الأرقام الترتيبية', [
  ['Primero', 'الأول'], ['Segundo', 'الثاني'], ['Tercero', 'الثالث'], ['Cuarto', 'الرابع'],
  ['Quinto', 'الخامس'], ['Sexto', 'السادس'], ['Séptimo', 'السابع'], ['Octavo', 'الثامن'],
  ['Noveno', 'التاسع'], ['Décimo', 'العاشر']
], [
  ['هو الأول في الفصل.', 'Él es el primero de la clase.'],
  ['اليوم الثالث من الأسبوع.', 'Es el tercer día de la semana.'],
  ['أخي الثاني.', 'Mi hermano es el segundo.'],
  ['الشهر الخامس هو مايو.', 'El quinto mes es mayo.'],
  ['هذا هو العاشر.', 'Este es el décimo.']
], [
  ['Ordinal of "uno":', ['primero', 'uno', 'unero'], 'primero', 'Uno → primero.'],
  ['"3º" is:', ['tercero', 'tres', 'tercer'], 'tercero', '3º = tercero.'],
  ['"segundo" means:', ['الثاني', 'الأول', 'الثالث'], 'الثاني', 'Segundo تعني الثاني.'],
  ['Ordinal of "cinco":', ['quinto', 'cincero', 'cinco'], 'quinto', 'Cinco → quinto.']
]),

L(50, 'الساعة بالتفصيل', [
  ['En punto', 'تمام الساعة'], ['Y media', 'والنصف'], ['Y cuarto', 'والربع'],
  ['Menos cuarto', 'إلا ربعاً'], ['De la mañana', 'صباحاً'], ['De la tarde', 'مساءً'],
  ['Mediodía', 'الظهر'], ['Medianoche', 'منتصف الليل'], ['Exacto', 'تماماً'], ['Aproximadamente', 'حوالي']
], [
  ['الساعة الآن الثالثة تماماً.', 'Son las tres en punto.'],
  ['الساعة الثالثة والنصف.', 'Son las tres y media.'],
  ['الساعة الثالثة والربع.', 'Son las tres y cuarto.'],
  ['الساعة الرابعة إلا ربعاً.', 'Son las cuatro menos cuarto.'],
  ['الاجتماع في الثانية عشرة ظهراً.', 'La reunión es al mediodía.']
], [
  ['Y media =', ['3:30', '3:15', '2:30'], '3:30', 'y media = والنصف.'],
  ['Menos cuarto =', ['3:45', '4:15', '4:45'], '3:45', 'menos cuarto = إلا ربعاً.'],
  ['12:00 PM is:', ['mediodía', 'medianoche', 'mañana'], 'mediodía', '12:00 PM = الظهر.'],
  ['Y cuarto =', ['2:15', '2:45', '1:45'], '2:15', 'y cuarto = والربع.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_ES_A1.push(

L(51, 'الأرقام الكبيرة والكميات', [
  ['Cien', 'مئة'], ['Mil', 'ألف'], ['Un millón', 'مليون'], ['Un billón', 'مليار'],
  ['Mitad', 'نصف'], ['Cuarto', 'ربع'], ['Par', 'زوج'], ['Docena', 'دستة'],
  ['Doble', 'ضعف'], ['Sencillo', 'فردي / بسيط']
], [
  ['مئة قلم.', 'Cien bolígrafos.'],
  ['ألف شخص.', 'Mil personas.'],
  ['نصف الكعكة.', 'La mitad del pastel.'],
  ['كيلو تفاح.', 'Un kilo de manzanas.'],
  ['اشتريت دستة بيض.', 'Compré una docena de huevos.']
], [
  ['100 =', ['cien', 'mil', 'diez'], 'cien', '100 = cien.'],
  ['1,000 =', ['mil', 'cien', 'un millón'], 'mil', '1,000 = mil.'],
  ['Half of 10 =', ['5', '2', '20'], '5', 'نصف العشرة خمسة.'],
  ['Una docena =', ['12', '10', '20'], '12', 'الدستة 12.']
]),

L(52, 'الاتجاهات', [
  ['Izquierda', 'يسار'], ['Derecha', 'يمين'], ['Recto', 'مستقيم'], ['Girar', 'ينعطف'],
  ['Esquina', 'زاوية'], ['Enfrente', 'مقابل'], ['Entre', 'بين'], ['Cerca', 'قريب'],
  ['Lejos', 'بعيد'], ['Cruzar', 'يعبر']
], [
  ['اذهب إلى اليمين.', 'Ve a la derecha.'],
  ['استمر مستقيماً.', 'Sigue recto.'],
  ['المستشفى على اليسار.', 'El hospital está a la izquierda.'],
  ['البنك مقابل المسجد.', 'El banco está enfrente de la mezquita.'],
  ['انعطف عند الزاوية.', 'Gira en la esquina.']
], [
  ['Gira ___ en la esquina.', ['a la izquierda', 'a la derecha', 'recto'], 'a la izquierda', 'A la izquierda تعني يسار.'],
  ['Sigue ___ .', ['recto', 'a la derecha', 'a la izquierda'], 'recto', 'Recto تعني مستقيم.'],
  ['"enfrente" means:', ['مقابل', 'بجانب', 'خلف'], 'مقابل', 'Enfrente تعني مقابل.'],
  ['"cerca" means:', ['قريب', 'بعيد', 'فوق'], 'قريب', 'Cerca تعني قريب.']
]),

L(53, 'في الفندق', [
  ['Hotel', 'فندق'], ['Habitación', 'غرفة'], ['Llave', 'مفتاح'], ['Llegada', 'تسجيل الوصول'],
  ['Salida', 'تسجيل المغادرة'], ['Recepción', 'استقبال'], ['Habitación individual', 'غرفة مفردة'],
  ['Habitación doble', 'غرفة مزدوجة'], ['Reserva', 'حجز'], ['Desayuno', 'إفطار']
], [
  ['أريد غرفة مفردة.', 'Quisiera una habitación individual.'],
  ['لدي حجز.', 'Tengo una reserva.'],
  ['المفتاح في الاستقبال.', 'La llave está en la recepción.'],
  ['متى الإفطار؟', '¿A qué hora es el desayuno?'],
  ['أريد تسجيل المغادرة.', 'Quiero hacer el check-out.']
], [
  ['"llegada" means:', ['تسجيل الوصول', 'المغادرة', 'الحجز'], 'تسجيل الوصول', 'Llegada = وصول.'],
  ['"recepción" means:', ['استقبال', 'غرفة', 'مفتاح'], 'استقبال', 'Recepción = استقبال.'],
  ['A room for one person:', ['habitación individual', 'habitación doble', 'gran habitación'], 'habitación individual', 'Habitación individual = غرفة مفردة.'],
  ['"reserva" means:', ['حجز', 'فاتورة', 'مفتاح'], 'حجز', 'Reserva = حجز.']
]),

L(54, 'عند الطبيب', [
  ['Médico', 'طبيب'], ['Paciente', 'مريض'], ['Dolor de cabeza', 'صداع'], ['Fiebre', 'حمى'],
  ['Tos', 'سعال'], ['Medicina', 'دواء'], ['Receta', 'وصفة طبية'], ['Dolor', 'ألم'],
  ['Enfermo', 'مريض'], ['Saludable', 'صحي']
], [
  ['أشعر بالصداع.', 'Me duele la cabeza.'],
  ['لدي حمى.', 'Tengo fiebre.'],
  ['أحتاج دواء.', 'Necesito medicina.'],
  ['اشرب الماء وارتاح.', 'Bebe agua y descansa.'],
  ['أين يؤلمك؟', '¿Dónde te duele?']
], [
  ['Tengo un ___.', ['dolor de cabeza', 'médico', 'medicina'], 'dolor de cabeza', 'Dolor de cabeza = صداع.'],
  ['"receta" means:', ['وصفة طبية', 'دواء', 'طبيب'], 'وصفة طبية', 'Receta = وصفة طبية.'],
  ['Un ___ examina a los pacientes.', ['médico', 'conductor', 'profesor'], 'médico', 'الطبيب يفحص المرضى.'],
  ['"saludable" means:', ['صحي', 'مريض', 'متعب'], 'صحي', 'Saludable = صحي.']
]),

L(55, 'في المطار', [
  ['Aeropuerto', 'مطار'], ['Pasaporte', 'جواز سفر'], ['Equipaje', 'أمتعة'], ['Tarjeta de embarque', 'بطاقة صعود'],
  ['Puerta', 'بوابة'], ['Vuelo', 'رحلة جوية'], ['Salida', 'مغادرة'], ['Llegada', 'وصول'],
  ['Retraso', 'تأخير'], ['Asiento', 'مقعد']
], [
  ['أين بوابة الطيران؟', '¿Dónde está la puerta?'],
  ['هذه تذكرتي وجواز سفري.', 'Aquí está mi billete y mi pasaporte.'],
  ['الرحلة متأخرة.', 'El vuelo está retrasado.'],
  ['أين حقيبتي؟', '¿Dónde está mi equipaje?'],
  ['أحتاج بطاقة الصعود.', 'Necesito la tarjeta de embarque.']
], [
  ['You need a ___ to travel abroad.', ['pasaporte', 'menú', 'cuenta'], 'pasaporte', 'جواز السفر للسفر.'],
  ['"equipaje" means:', ['أمتعة', 'طعام', 'تذكرة'], 'أمتعة', 'Equipaje = أمتعة.'],
  ['"retraso" means:', ['تأخير', 'وصول', 'مغادرة'], 'تأخير', 'Retraso = تأخير.'],
  ['You board a plane at the ___.', ['puerta', 'cocina', 'jardín'], 'puerta', 'البوابة = puerta.']
]),

L(56, 'الإعجاب والتفضيل: me gusta / prefiero', [
  ['Me gusta', 'أحب'], ['Me encanta', 'أعشق'], ['Odio', 'أكره'], ['No me gusta', 'لا أحب'],
  ['Prefiero', 'أفضل'], ['Interesado en', 'مهتم بـ'], ['Favorito', 'المفضل'],
  ['Lectura', 'القراءة'], ['Natación', 'السباحة'], ['Cocina', 'الطبخ']
], [
  ['أحب القراءة.', 'Me gusta leer.'],
  ['أكره الرياضيات.', 'Odio las matemáticas.'],
  ['أفضل الشاي.', 'Prefiero el té.'],
  ['أنا مهتم بالموسيقى.', 'Estoy interesado en la música.'],
  ['ما هو طعامك المفضل؟', '¿Cuál es tu comida favorita?']
], [
  ['After "me gusta" we use:', ['المصدر', 'المضارع', 'الماضي'], 'المصدر', 'me gusta + infinitivo.'],
  ['Me ___ leer.', ['gusta', 'gustan', 'gusto'], 'gusta', 'Me gusta = أحب.'],
  ['"prefiero" means:', ['أفضل', 'أكره', 'أحب'], 'أفضل', 'Prefiero = أفضل.'],
  ['"favorito" means:', ['المفضل', 'المكروه', 'الممل'], 'المفضل', 'Favorito = المفضل.']
]),

L(57, 'الهوايات ووقت الفراغ', [
  ['Pasatiempo', 'هواية'], ['Lectura', 'القراءة'], ['Escritura', 'الكتابة'], ['Dibujo', 'الرسم'],
  ['Pintura', 'التلوين'], ['Canto', 'الغناء'], ['Baile', 'الرقص'], ['Cocina', 'الطبخ'],
  ['Natación', 'السباحة'], ['Senderismo', 'المشي الطويل']
], [
  ['هوايتي القراءة.', 'Mi pasatiempo es la lectura.'],
  ['أحب الرسم.', 'Me gusta el dibujo.'],
  ['أطبخ في وقتي الحر.', 'Cocino en mi tiempo libre.'],
  ['ألعب كرة القدم.', 'Juego al fútbol.'],
  ['ما هوايتك؟', '¿Cuál es tu pasatiempo?']
], [
  ['"pasatiempo" means:', ['هواية', 'عمل', 'طعام'], 'هواية', 'Pasatiempo = هواية.'],
  ['A person who paints is interested in:', ['pintura', 'cocina', 'canto'], 'pintura', 'Pintura = التلوين.'],
  ['"baile" means:', ['الرقص', 'الغناء', 'السباحة'], 'الرقص', 'Baile = الرقص.'],
  ['Free time activity:', ['pasatiempo', 'trabajo', 'escuela'], 'pasatiempo', 'الهواية نشاط وقت الفراغ.']
]),

L(58, 'الرياضة', [
  ['Fútbol', 'كرة القدم'], ['Baloncesto', 'كرة السلة'], ['Tenis', 'التنس'], ['Natación', 'السباحة'],
  ['Carrera', 'الجري'], ['Ciclismo', 'ركوب الدراجة'], ['Equipo', 'فريق'], ['Jugador', 'لاعب'],
  ['Partido', 'مباراة'], ['Entrenador', 'مدرب']
], [
  ['أحب كرة القدم.', 'Me encanta el fútbol.'],
  ['هو لاعب ممتاز.', 'Él es un jugador excelente.'],
  ['نلعب التنس.', 'Jugamos al tenis.'],
  ['المباراة اليوم.', 'El partido es hoy.'],
  ['المدرب في الملعب.', 'El entrenador está en el campo.']
], [
  ['A person who plays sport:', ['jugador', 'entrenador', 'árbitro'], 'jugador', 'Jugador = لاعب.'],
  ['A group of players:', ['equipo', 'partido', 'balón'], 'equipo', 'Equipo = فريق.'],
  ['"partido" means:', ['مباراة', 'مدرب', 'لاعب'], 'مباراة', 'Partido = مباراة.'],
  ['A person who trains players:', ['entrenador', 'jugador', 'aficionado'], 'entrenador', 'Entrenador = مدرب.']
]),

L(59, 'التكنولوجيا والهواتف', [
  ['Teléfono', 'هاتف'], ['Ordenador', 'حاسوب'], ['Internet', 'إنترنت'], ['Correo electrónico', 'بريد إلكتروني'],
  ['Mensaje', 'رسالة'], ['Llamada', 'مكالمة'], ['Cámara', 'كاميرا'], ['Pantalla', 'شاشة'],
  ['Batería', 'بطارية'], ['Cargar', 'يشحن']
], [
  ['هاتفي نفدت بطاريته.', 'Mi teléfono está sin batería.'],
  ['أحتاج للاتصال.', 'Necesito llamar.'],
  ['الإنترنت بطيء.', 'El internet está lento.'],
  ['أنا أرسل رسالة.', 'Estoy enviando un mensaje.'],
  ['أحتاج لشحن هاتفي.', 'Necesito cargar mi teléfono.']
], [
  ['"batería" means:', ['بطارية', 'شاشة', 'كاميرا'], 'بطارية', 'Batería = بطارية.'],
  ['To give power to a phone:', ['cargar', 'llamar', 'enviar'], 'cargar', 'Cargar = يشحن.'],
  ['"pantalla" means:', ['شاشة', 'بطارية', 'رسالة'], 'شاشة', 'Pantalla = شاشة.'],
  ['A written message sent online:', ['correo electrónico', 'batería', 'pantalla'], 'correo electrónico', 'Correo electrónico = بريد إلكتروني.']
]),

L(60, 'الأفلام والترفيه', [
  ['Película', 'فيلم'], ['Cine', 'سينما'], ['Teatro', 'مسرح'], ['Actor', 'ممثل'],
  ['Actriz', 'ممثلة'], ['Serie', 'مسلسل'], ['Mirar', 'يشاهد'], ['Gracioso', 'مضحك'],
  ['Aburrido', 'ممل'], ['Interesante', 'ممتع']
], [
  ['أحب الأفلام.', 'Me encantan las películas.'],
  ['الفيلم ممتع.', 'La película es interesante.'],
  ['دعنا نذهب إلى السينما.', 'Vamos al cine.'],
  ['هذا المسلسل ممل.', 'Esta serie es aburrida.'],
  ['من هو ممثلك المفضل؟', '¿Quién es tu actor favorito?']
], [
  ['We watch a movie at the ___.', ['cine', 'cocina', 'mercado'], 'cine', 'السينما = cine.'],
  ['"aburrido" means:', ['ممل', 'ممتع', 'مضحك'], 'ممل', 'Aburrido = ممل.'],
  ['A female actor:', ['actriz', 'actor', 'jugadora'], 'actriz', 'Actriz = ممثلة.'],
  ['"interesante" means:', ['ممتع', 'ممل', 'غريب'], 'ممتع', 'Interesante = ممتع.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_ES_A1.push(

L(61, 'المشاعر والأحاسيس', [
  ['Feliz', 'سعيد'], ['Triste', 'حزين'], ['Enfadado', 'غاضب'], ['Cansado', 'متعب'], ['Hambriento', 'جائع'],
  ['Sediento', 'عطشان'], ['Aburrido', 'مملول'], ['Emocionado', 'متحمس'], ['Asustado', 'خائف'],
  ['Sorprendido', 'متفاجئ']
], [
  ['أنا سعيد.', 'Estoy feliz.'],
  ['هي حزينة.', 'Ella está triste.'],
  ['هم متعبون.', 'Están cansados.'],
  ['أشعر بالبرد.', 'Tengo frío.'],
  ['لماذا أنت غاضب؟', '¿Por qué estás enfadado?']
], [
  ['Me siento ___.', ['triste', 'tristeza', 'tristemente'], 'triste', 'نستخدم الصفة بعد sentir.'],
  ['"asustado" means:', ['خائف', 'سعيد', 'غاضب'], 'خائف', 'Asustado = خائف.'],
  ['"emocionado" means:', ['متحمس', 'متعب', 'حزين'], 'متحمس', 'Emocionado = متحمس.'],
  ['Opposite of feliz:', ['triste', 'contento', 'enfadado'], 'triste', 'Triste عكس feliz.']
]),

L(62, 'صفات الشخصية', [
  ['Amistoso', 'ودود'], ['Amable', 'لطيف'], ['Gracioso', 'مضحك'], ['Inteligente', 'ذكي'], ['Tímido', 'خجول'],
  ['Seguro', 'واثق'], ['Paciente', 'صبور'], ['Generoso', 'كريم'], ['Honesto', 'صادق'],
  ['Perezoso', 'كسول']
], [
  ['صديقي ودود.', 'Mi amigo es amistoso.'],
  ['هي ذكية.', 'Ella es inteligente.'],
  ['هو خجول.', 'Él es tímido.'],
  ['معلمتي صبورة.', 'Mi profesora es paciente.'],
  ['أخي كسول.', 'Mi hermano es perezoso.']
], [
  ['A person who tells the truth is ___.', ['honesto', 'perezoso', 'tímido'], 'honesto', 'Honesto = صادق.'],
  ['A person who shares with others is ___.', ['generoso', 'perezoso', 'tímido'], 'generoso', 'Generoso = كريم.'],
  ['"paciente" means:', ['صبور', 'غاضب', 'ممل'], 'صبور', 'Paciente = صبور.'],
  ['Opposite of trabajador:', ['perezoso', 'inteligente', 'amable'], 'perezoso', 'Perezoso = كسول.']
]),

L(63, 'وصف المظهر', [
  ['Alto', 'طويل'], ['Bajo', 'قصير'], ['Delgado', 'نحيف'], ['Gordo', 'سمين'], ['Joven', 'شاب'],
  ['Viejo', 'كبير'], ['Guapo', 'جميل'], ['Apuesto', 'وسيم'], ['Pelo rizado', 'شعر مجعد'],
  ['Pelo liso', 'شعر مستقيم']
], [
  ['أخي طويل.', 'Mi hermano es alto.'],
  ['صديقتي جميلة.', 'Mi amiga es guapa.'],
  ['جدي كبير السن.', 'Mi abuelo es viejo.'],
  ['شعري مجعد.', 'Mi pelo es rizado.'],
  ['هو وسيم.', 'Él es apuesto.']
], [
  ['Mi pelo es ___.', ['rizado', 'rizo', 'rizada'], 'rizado', 'Pelo مذكر فتأخذ rizado.'],
  ['A man who looks good is ___.', ['apuesto', 'guapa', 'feo'], 'apuesto', 'Apuesto = وسيم.'],
  ['Opposite of delgado:', ['gordo', 'alto', 'bajo'], 'gordo', 'Gordo = سمين.'],
  ['"bajo" means:', ['قصير', 'طويل', 'نحيف'], 'قصير', 'Bajo = قصير.']
]),

L(64, 'وصف الأشياء', [
  ['Grande', 'كبير'], ['Pequeño', 'صغير'], ['Nuevo', 'جديد'], ['Viejo', 'قديم'], ['Pesado', 'ثقيل'],
  ['Ligero', 'خفيف'], ['Caro', 'غالي'], ['Barato', 'رخيص'], ['Bonito', 'جميل'],
  ['Feo', 'قبيح']
], [
  ['هذا كتاب جديد.', 'Este es un libro nuevo.'],
  ['الحقيبة ثقيلة.', 'La mochila es pesada.'],
  ['السيارة غالية.', 'El coche es caro.'],
  ['البيت جميل.', 'La casa es bonita.'],
  ['الهاتف خفيف.', 'El teléfono es ligero.']
], [
  ['La mochila es muy ___. No puedo llevarla.', ['pesada', 'ligera', 'barata'], 'pesada', 'Pesada = ثقيلة.'],
  ['Opposite of nuevo:', ['viejo', 'grande', 'pequeño'], 'viejo', 'Viejo = قديم.'],
  ['"barato" means:', ['رخيص', 'غالي', 'ثقيل'], 'رخيص', 'Barato = رخيص.'],
  ['Opposite of bonito:', ['feo', 'guapo', 'bueno'], 'feo', 'Feo = قبيح.']
]),

L(65, 'وصف الأماكن', [
  ['Concurrido', 'مزدحم'], ['Tranquilo', 'هادئ'], ['Ruidoso', 'صاخب'], ['Limpio', 'نظيف'], ['Sucio', 'متسخ'],
  ['Lleno', 'مزدحم'], ['Pacífico', 'مسالم'], ['Moderno', 'حديث'], ['Bonito', 'جميل'],
  ['Viejo', 'قديم']
], [
  ['المدينة مزدحمة.', 'La ciudad está concurrida.'],
  ['الحديقة هادئة.', 'El parque está tranquilo.'],
  ['الشارع نظيف.', 'La calle está limpia.'],
  ['السوق صاخب.', 'El mercado es ruidoso.'],
  ['المنزل حديث.', 'La casa es moderna.']
], [
  ['A place with many people:', ['concurrido', 'tranquilo', 'limpio'], 'concurrido', 'Concurrido = مزدحم.'],
  ['Opposite of ruidoso:', ['tranquilo', 'concurrido', 'limpio'], 'tranquilo', 'Tranquilo = هادئ.'],
  ['"sucio" means:', ['متسخ', 'نظيف', 'حديث'], 'متسخ', 'Sucio = متسخ.'],
  ['Opposite of moderno:', ['viejo', 'nuevo', 'limpio'], 'viejo', 'Viejo = قديم.']
]),

L(66, 'أدوات الربط', [
  ['Y', 'و'], ['Pero', 'لكن'], ['O', 'أو'], ['Porque', 'لأن'], ['Así que', 'لذلك'],
  ['También', 'أيضاً'], ['Sin embargo', 'لكن'], ['Aunque', 'رغم أن'], ['Si', 'إذا'],
  ['Entonces', 'إذن']
], [
  ['أحب الشاي والقهوة.', 'Me gusta el té y el café.'],
  ['هو ذكي لكنه خجول.', 'Él es inteligente pero tímido.'],
  ['أنا متعب لأنني عملت.', 'Estoy cansado porque trabajé.'],
  ['أذهب أو أبقى.', 'Voy o me quedo.'],
  ['إذا أمطرت، سنبقى.', 'Si llueve, nos quedaremos.']
], [
  ['Estoy cansado ___ trabajé.', ['porque', 'pero', 'o'], 'porque', 'Porque = لأن.'],
  ['Él es inteligente ___ tímido.', ['pero', 'y', 'o'], 'pero', 'Pero = لكن.'],
  ['"así que" means:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'Así que = لذلك.'],
  ['"aunque" means:', ['رغم أن', 'بسبب', 'أيضاً'], 'رغم أن', 'Aunque = رغم أن.']
]),

L(67, 'الطلبات المهذبة', [
  ['¿Podría?', 'هل يمكنك؟'], ['¿Querría?', 'هل تود؟'], ['¿Puede?', 'هل تستطيع؟'],
  ['Por favor', 'من فضلك'], ['¿Puedo?', 'هل يمكنني؟'], ['Disculpe', 'عذراً'],
  ['Lo siento', 'آسف'], ['Perdón', 'عذراً'], ['Amablemente', 'بلطف'], ['Gracias', 'شكراً']
], [
  ['هل يمكنك مساعدتي؟', '¿Podría ayudarme?'],
  ['هل تمانع فتح النافذة؟', '¿Podría abrir la ventana?'],
  ['هل يمكنني الدخول؟', '¿Puedo entrar?'],
  ['من فضلك، أعطني الماء.', 'Por favor, deme agua.'],
  ['عذراً، أين الحمام؟', 'Disculpe, ¿dónde está el baño?']
], [
  ['___ entrar?', ['¿Puedo', '¿Puede', '¿Puedes'], '¿Puedo', '¿Puedo…؟ = هل يمكنني.'],
  ['___ ayudarme, por favor?', ['¿Podría', '¿Es', '¿Tiene'], '¿Podría', '¿Podría…؟ طلب مهذب.'],
  ['A polite way to say "I’m sorry":', ['Disculpe', 'Oye', 'No'], 'Disculpe', 'Disculpe أسلوب مهذب.'],
  ['"por favor" means:', ['من فضلك', 'شكراً', 'عذراً'], 'من فضلك', 'Por favor = من فضلك.']
]),

L(68, 'الدعوات والعروض', [
  ['¿Te gustaría?', 'هل تود؟'], ['Vamos', 'دعنا'], ['¿Qué tal?', 'ما رأيك في؟'], ['Invitar', 'يدعو'],
  ['Fiesta', 'حفلة'], ['Libre', 'متفرغ'], ['Unirse', 'ينضم'], ['Juntos', 'معاً'], ['Oferta', 'عرض'],
  ['Aceptar', 'يقبل']
], [
  ['هل تود الحضور؟', '¿Te gustaría venir?'],
  ['دعنا نذهب.', 'Vamos.'],
  ['ما رأيك في فيلم؟', '¿Qué tal una película?'],
  ['انضم إلينا.', 'Únete a nosotros.'],
  ['أنا متفرغ غداً.', 'Estoy libre mañana.']
], [
  ['___ al parque.', ['Vamos', 'Va', 'Vas'], 'Vamos', 'Vamos = دعنا.'],
  ['¿Te gustaría ___?', ['venir', 'vienes', 'ven'], 'venir', '¿Te gustaría + مصدر.'],
  ['"unirse" means:', ['ينضم', 'يدعو', 'يقبل'], 'ينضم', 'Unirse = ينضم.'],
  ['"libre" means:', ['متفرغ', 'مشغول', 'سعيد'], 'متفرغ', 'Libre = متفرغ.']
]),

L(69, 'الاعتذار', [
  ['Lo siento', 'آسف'], ['Disculparse', 'يعتذر'], ['Perdóname', 'سامحني'], ['Mi culpa', 'خطئي'],
  ['No hay problema', 'لا مشكلة'], ['Está bien', 'لا بأس'], ['No te preocupes', 'لا تقلق'],
  ['Disculpe', 'عذراً'], ['Tarde', 'متأخر'], ['Error', 'خطأ']
], [
  ['أنا آسف.', 'Lo siento.'],
  ['أعتذر عن التأخير.', 'Me disculpo por llegar tarde.'],
  ['لا مشكلة.', 'No hay problema.'],
  ['لا تقلق.', 'No te preocupes.'],
  ['هذا خطئي.', 'Es mi culpa.']
], [
  ['___ por llegar tarde.', ['Me disculpo', 'Lo siento', 'Perdón'], 'Me disculpo', 'Disculparse = يعتذر.'],
  ['"no hay problema" means:', ['لا مشكلة', 'شكراً', 'آسف'], 'لا مشكلة', 'No hay problema = لا مشكلة.'],
  ['A response to an apology:', ['Está bien', 'Gracias', 'Hola'], 'Está bien', 'Está bien = لا بأس.'],
  ['"perdóname" means:', ['سامحني', 'شكراً', 'من فضلك'], 'سامحني', 'Perdóname = سامحني.']
]),

L(70, 'شراء الملابس', [
  ['Talla', 'مقاس'], ['Pequeño', 'صغير'], ['Mediano', 'متوسط'], ['Grande', 'كبير'],
  ['Probarse', 'يقيس'], ['Probador', 'غرفة القياس'], ['Quedar', 'يناسب'], ['Sentar bien', 'يلائم'],
  ['Estilo', 'نمط'], ['Moda', 'موضة']
], [
  ['ما مقاسك؟', '¿Cuál es tu talla?'],
  ['هل يمكنني تجربته؟', '¿Puedo probármelo?'],
  ['هذا كبير جداً.', 'Esto es demasiado grande.'],
  ['إنه يناسبني.', 'Me queda bien.'],
  ['أين غرفة القياس؟', '¿Dónde está el probador?']
], [
  ['¿Puedo ___?', ['probármelo', 'pruebo', 'probado'], 'probármelo', 'Probarse = يقيس.'],
  ['¿Cuál es tu ___?', ['talla', 'moda', 'estilo'], 'talla', 'Talla = مقاس.'],
  ['"me queda bien" means:', ['يناسبني', 'كبير', 'صغير'], 'يناسبني', 'Me queda bien = يناسبني.'],
  ['A room to try clothes:', ['probador', 'dormitorio', 'cocina'], 'probador', 'Probador = غرفة القياس.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_ES_A1.push(

L(71, 'المال والدفع', [
  ['Pagar', 'يدفع'], ['Efectivo', 'نقد'], ['Tarjeta de crédito', 'بطاقة ائتمان'], ['Cambio', 'الباقي'],
  ['Recibo', 'إيصال'], ['Coste', 'تكلفة'], ['Precio', 'سعر'], ['Descuento', 'خصم'],
  ['Gratis', 'مجاني'], ['Total', 'الإجمالي']
], [
  ['كم السعر؟', '¿Cuál es el precio?'],
  ['هل يمكنني الدفع بالبطاقة؟', '¿Puedo pagar con tarjeta?'],
  ['أعطني الإيصال.', 'Deme el recibo.'],
  ['هل هناك خصم؟', '¿Hay descuento?'],
  ['الإجمالي عشرة دولارات.', 'El total es diez dólares.']
], [
  ['¿Puedo ___ con tarjeta?', ['pagar', 'pago', 'pagado'], 'pagar', 'بعد Puedo نستخدم المصدر.'],
  ['"recibo" means:', ['إيصال', 'سعر', 'خصم'], 'إيصال', 'Recibo = إيصال.'],
  ['"descuento" means:', ['خصم', 'دفع', 'سعر'], 'خصم', 'Descuento = خصم.'],
  ['"cambio" here means:', ['الباقي', 'تغيير', 'تبديل'], 'الباقي', 'Cambio = الباقي من النقود.']
]),

L(72, 'الطبخ والطعام', [
  ['Cocinar', 'يطبخ'], ['Hervir', 'يغلي'], ['Freír', 'يقلي'], ['Hornear', 'يخبز'],
  ['Cortar', 'يقطع'], ['Mezclar', 'يخلط'], ['Añadir', 'يضيف'], ['Receta', 'وصفة'],
  ['Ingrediente', 'مكون'], ['Probar', 'يتذوق']
], [
  ['أطبخ العشاء.', 'Cocino la cena.'],
  ['أضف الملح.', 'Añade sal.'],
  ['اخلط المكونات.', 'Mezcla los ingredientes.'],
  ['هذا لذيذ.', 'Esto está delicioso.'],
  ['ما هي وصفة الكعكة؟', '¿Cuál es la receta del pastel?']
], [
  ['___ sal a la sopa.', ['Añade', 'Corta', 'Mezcla'], 'Añade', 'Añadir = يضيف.'],
  ['"hervir" means:', ['يغلي', 'يقلي', 'يخبز'], 'يغلي', 'Hervir = يغلي.'],
  ['"ingrediente" means:', ['مكون', 'وصفة', 'طبق'], 'مكون', 'Ingrediente = مكون.'],
  ['To cook in an oven:', ['hornear', 'hervir', 'freír'], 'hornear', 'Hornear = يخبز.']
]),

L(73, 'العادات الصحية', [
  ['Hacer ejercicio', 'يمارس الرياضة'], ['Dormir', 'ينام'], ['Comer sano', 'يأكل صحياً'],
  ['Beber agua', 'يشرب الماء'], ['Caminar', 'يمشي'], ['Descansar', 'يرتاح'],
  ['Fumar', 'يدخن'], ['Verduras', 'خضروات'], ['Frutas', 'فواكه'], ['Azúcar', 'سكر']
], [
  ['أنام ثماني ساعات.', 'Duermo ocho horas.'],
  ['آكل الفواكه.', 'Como frutas.'],
  ['أتمشى يومياً.', 'Camino todos los días.'],
  ['لا أدخن.', 'No fumo.'],
  ['أشرب الماء كثيراً.', 'Bebo mucha agua.']
], [
  ['Yo ___ todos los días para mantenerme en forma.', ['hago ejercicio', 'fumo', 'duermo'], 'hago ejercicio', 'Hacer ejercicio = يمارس الرياضة.'],
  ['Fumar es malo. Así que no ___.', ['fumes', 'camines', 'descanses'], 'fumes', 'لا تدخن = no fumes.'],
  ['"verduras" means:', ['خضروات', 'فواكه', 'لحوم'], 'خضروات', 'Verduras = خضروات.'],
  ['To stay healthy you should:', ['dormir bien', 'fumar', 'comer azúcar'], 'dormir bien', 'النوم الجيد صحي.']
]),

L(74, 'المواد الدراسية', [
  ['Matemáticas', 'الرياضيات'], ['Ciencias', 'العلوم'], ['Inglés', 'الإنجليزية'], ['Árabe', 'العربية'],
  ['Historia', 'التاريخ'], ['Geografía', 'الجغرافيا'], ['Arte', 'الفن'], ['Música', 'الموسيقى'],
  ['Educación física', 'التربية البدنية'], ['Informática', 'الحاسوب']
], [
  ['أحب الرياضيات.', 'Me gustan las matemáticas.'],
  ['الإنجليزية مفيدة.', 'El inglés es útil.'],
  ['التاريخ ممتع.', 'La historia es interesante.'],
  ['ندرس الفن.', 'Estudiamos arte.'],
  ['ما هي مادتك المفضلة؟', '¿Cuál es tu asignatura favorita?']
], [
  ['We study numbers in ___.', ['matemáticas', 'arte', 'música'], 'matemáticas', 'Matemáticas = الرياضيات.'],
  ['"historia" means:', ['التاريخ', 'الجغرافيا', 'الفن'], 'التاريخ', 'Historia = التاريخ.'],
  ['We sing in ___ class.', ['música', 'matemáticas', 'ciencias'], 'música', 'Música = الموسيقى.'],
  ['"asignatura" means:', ['مادة دراسية', 'مدرسة', 'كتاب'], 'مادة دراسية', 'Asignatura = مادة دراسية.']
]),

L(75, 'العمل وجدول اليوم', [
  ['Reunión', 'اجتماع'], ['Jefe', 'مدير'], ['Colega', 'زميل'], ['Oficina', 'مكتب'],
  ['Fecha límite', 'موعد نهائي'], ['Proyecto', 'مشروع'], ['Pausa del almuerzo', 'استراحة الغداء'],
  ['Horario', 'جدول'], ['Tarea', 'مهمة'], ['Informe', 'تقرير']
], [
  ['لدي اجتماع.', 'Tengo una reunión.'],
  ['المدير في المكتب.', 'El jefe está en la oficina.'],
  ['موعدي في الثالثة.', 'Mi cita es a las tres.'],
  ['استراحة الغداء الساعة الواحدة.', 'La pausa del almuerzo es a la una.'],
  ['أحتاج لكتابة تقرير.', 'Necesito escribir un informe.']
], [
  ['Mi ___ es a las 10.', ['reunión', 'pausa', 'tarea'], 'reunión', 'Reunión = اجتماع.'],
  ['A person you work with:', ['colega', 'jefe', 'profesor'], 'colega', 'Colega = زميل.'],
  ['"fecha límite" means:', ['موعد نهائي', 'استراحة', 'مهمة'], 'موعد نهائي', 'Fecha límite = موعد نهائي.'],
  ['"horario" means:', ['جدول', 'مكتب', 'تقرير'], 'جدول', 'Horario = جدول.']
]),

L(76, 'السفر والعطلات', [
  ['Vacaciones', 'عطلة'], ['Viaje', 'رحلة'], ['Tour', 'جولة'], ['Guía', 'مرشد'],
  ['Visita turística', 'مشاهدة المعالم'], ['Playa', 'شاطئ'], ['Montaña', 'جبال'],
  ['Recuerdo', 'تذكار'], ['Cámara', 'كاميرا'], ['Billete', 'تذكرة']
], [
  ['أنا في عطلة.', 'Estoy de vacaciones.'],
  ['السفر ممتع.', 'Viajar es divertido.'],
  ['نذهب إلى الشاطئ.', 'Vamos a la playa.'],
  ['هذه صورة تذكارية.', 'Esta es una foto de recuerdo.'],
  ['أين المرشد السياحي؟', '¿Dónde está el guía turístico?']
], [
  ['We swim at the ___.', ['playa', 'montaña', 'oficina'], 'playa', 'Playa = شاطئ.'],
  ['"recuerdo" means:', ['تذكار', 'شاطئ', 'رحلة'], 'تذكار', 'Recuerdo = تذكار.'],
  ['A person who shows tourists around:', ['guía', 'jefe', 'jugador'], 'guía', 'Guía = مرشد.'],
  ['"visita turística" means:', ['مشاهدة المعالم', 'النوم', 'الطبخ'], 'مشاهدة المعالم', 'Visita turística = مشاهدة المعالم.']
]),

L(77, 'الطقس والنشرة الجوية', [
  ['Pronóstico', 'توقعات الجو'], ['Grado', 'درجة'], ['Temperatura', 'درجة الحرارة'], ['Lluvia', 'مطر'],
  ['Nieve', 'ثلج'], ['Sol', 'شمس'], ['Viento', 'رياح'], ['Tormenta', 'عاصفة'],
  ['Nublado', 'غائم'], ['Caluroso', 'حار']
], [
  ['الجو حار اليوم.', 'Hace calor hoy.'],
  ['ستمطر غداً.', 'Va a llover mañana.'],
  ['درجة الحرارة ثلاثون.', 'La temperatura es de treinta grados.'],
  ['هناك عاصفة قادمة.', 'Se acerca una tormenta.'],
  ['الجو بارد في الشتاء.', 'Hace frío en invierno.']
], [
  ['El ___ anuncia lluvia mañana.', ['pronóstico', 'grado', 'sol'], 'pronóstico', 'Pronóstico = توقعات.'],
  ['"temperatura" means:', ['درجة الحرارة', 'مطر', 'رياح'], 'درجة الحرارة', 'Temperatura = درجة الحرارة.'],
  ['Water falls from the sky as ___.', ['lluvia', 'viento', 'sol'], 'lluvia', 'Lluvia = مطر.'],
  ['"tormenta" means:', ['عاصفة', 'شمس', 'ثلج'], 'عاصفة', 'Tormenta = عاصفة.']
]),

L(78, 'الاحتفالات والأعياد', [
  ['Cumpleaños', 'عيد ميلاد'], ['Boda', 'حفل زفاف'], ['Fiesta', 'حفلة'], ['Pastel', 'كعكة'],
  ['Regalo', 'هدية'], ['Celebrar', 'يحتفل'], ['Invitados', 'ضيوف'], ['Invitación', 'دعوة'],
  ['Vela', 'شمعة'], ['Feliz', 'سعيد']
], [
  ['عيد ميلادي اليوم.', 'Mi cumpleaños es hoy.'],
  ['حفلة رائعة.', 'Es una fiesta genial.'],
  ['هذه هدية.', 'Este es un regalo.'],
  ['نحتفل معاً.', 'Celebramos juntos.'],
  ['شكراً على الدعوة.', 'Gracias por la invitación.']
], [
  ['We celebrate a birthday with a ___.', ['pastel', 'libro', 'coche'], 'pastel', 'Pastel = كعكة.'],
  ['"regalo" means:', ['هدية', 'دعوة', 'كعكة'], 'هدية', 'Regalo = هدية.'],
  ['"boda" means:', ['زفاف', 'عيد ميلاد', 'حفلة'], 'زفاف', 'Boda = زفاف.'],
  ['People who come to a party:', ['invitados', 'jefes', 'jugadores'], 'invitados', 'Invitados = ضيوف.']
]),

L(79, 'العائلة الممتدة والعلاقات', [
  ['Abuelo', 'جد'], ['Abuela', 'جدة'], ['Tío', 'عم / خال'], ['Tía', 'عمة / خالة'],
  ['Primo', 'ابن عم / خال'], ['Sobrino', 'ابن أخ / أخت'], ['Sobrina', 'ابنة أخ / أخت'],
  ['Marido', 'زوج'], ['Mujer', 'زوجة'], ['Casado', 'متزوج']
], [
  ['جدي كبير السن.', 'Mi abuelo es viejo.'],
  ['عمي في السوق.', 'Mi tío está en el mercado.'],
  ['ابن عمي طالب.', 'Mi primo es estudiante.'],
  ['هي متزوجة.', 'Ella está casada.'],
  ['زوجها طبيب.', 'Su marido es médico.']
], [
  ['My father’s brother is my ___.', ['tío', 'primo', 'sobrino'], 'tío', 'Tío = عم.'],
  ['My mother’s sister is my ___.', ['tía', 'tío', 'sobrina'], 'tía', 'Tía = خالة.'],
  ['A man who is married is a ___.', ['marido', 'mujer', 'primo'], 'marido', 'Marido = زوج.'],
  ['"primo" means:', ['ابن عم/خال', 'جد', 'زوج'], 'ابن عم/خال', 'Primo = ابن عم.']
]),

L(80, 'المعلومات الشخصية', [
  ['Nombre', 'اسم'], ['Edad', 'عمر'], ['Dirección', 'عنوان'], ['Número de teléfono', 'رقم الهاتف'],
  ['Correo electrónico', 'بريد إلكتروني'], ['Nacionalidad', 'جنسية'], ['Casado', 'متزوج'], ['Soltero', 'أعزب'],
  ['Profesión', 'مهنة'], ['Ciudad', 'مدينة']
], [
  ['ما اسمك؟', '¿Cómo te llamas?'],
  ['عمري 25 سنة.', 'Tengo 25 años.'],
  ['أنا من السودان.', 'Soy de Sudán.'],
  ['رقم هاتفي هو 123456.', 'Mi número de teléfono es 123456.'],
  ['أنا طالب.', 'Soy estudiante.']
], [
  ['¿Cuál es tu ___?', ['nombre', 'dirección', 'edad'], 'nombre', 'Nombre = اسم.'],
  ['Tengo ___ 20.', ['20 años', '20', '20 año'], '20 años', 'Edad = عمر.'],
  ['"profesión" means:', ['مهنة', 'عمر', 'مدينة'], 'مهنة', 'Profesión = مهنة.'],
  ['A person who is not married is ___.', ['soltero', 'casado', 'viejo'], 'soltero', 'Soltero = أعزب.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_ES_A1.push(

L(81, 'الإجابات القصيرة', [
  ['Sí', 'نعم'], ['No', 'لا'], ['Yo', 'أنا'], ['Tú', 'أنت'],
  ['Él', 'هو'], ['Ella', 'هي'], ['Ellos', 'هم'], ['Ellas', 'هن'],
  ['También', 'أيضاً'], ['Tampoco', 'ولا أنا']
], [
  ['هل تحب القهوة؟ نعم.', '¿Te gusta el café? Sí.'],
  ['هل هي معلمة؟ لا.', '¿Es profesora? No.'],
  ['هل تستطيع السباحة؟ نعم.', '¿Puedes nadar? Sí.'],
  ['هل لديك سيارة؟ لا.', '¿Tienes coche? No.']
], [
  ['¿Te gusta el té? ___, me gusta.', ['Sí', 'No', 'Nunca'], 'Sí', 'إجابة إيجابية.'],
  ['¿Es doctor? No, no ___ .', ['es', 'está', 'tiene'], 'es', 'النفي: no es.'],
  ['¿Puedes nadar? Sí, ___ .', ['puedo', 'hago', 'soy'], 'puedo', 'Sí, puedo.'],
  ['Short answers start with:', ['Sí / No', 'Qué / Quién', 'Dónde / Cuándo'], 'Sí / No', 'تبدأ بـ Sí/No.']
]),

L(82, 'مراجعة أدوات الاستفهام', [
  ['Qué', 'ماذا'], ['Dónde', 'أين'], ['Quién', 'من'], ['Cuándo', 'متى'], ['Por qué', 'لماذا'],
  ['Cómo', 'كيف'], ['Cuál', 'أي'], ['De quién', 'لمن'], ['Cuánto', 'كم (سعر)'],
  ['Cuántos', 'كم (عدد)']
], [
  ['ما هذا؟', '¿Qué es esto?'],
  ['أين تعيش؟', '¿Dónde vives?'],
  ['من هو؟', '¿Quién es él?'],
  ['كم عمرك؟', '¿Cuántos años tienes?'],
  ['لماذا أنت حزين؟', '¿Por qué estás triste?']
], [
  ['___ es esto? Es un libro.', ['Qué', 'Dónde', 'Quién'], 'Qué', 'Qué = ماذا.'],
  ['___ vives? En El Cairo.', ['Dónde', 'Cuándo', 'Por qué'], 'Dónde', 'Dónde = أين.'],
  ['___ lloras? Porque estoy triste.', ['Por qué', 'Dónde', 'Cómo'], 'Por qué', 'Por qué = لماذا.'],
  ['___ cuesta esta bolsa?', ['Cuánto', 'Cuál', 'Dónde'], 'Cuánto', 'Cuánto للسعر.']
]),

L(83, 'أسئلة نعم/لا', [
  ['¿Tú?', 'هل أنت'], ['¿Él?', 'هل هو'], ['¿Ella?', 'هل هي'],
  ['¿Usted?', 'هل حضرتك'], ['¿Nosotros?', 'هل نحن'], ['¿Ellos?', 'هل هم'],
  ['¿Tienes?', 'هل لديك'], ['¿Tiene?', 'هل لديه'], ['¿Puedes?', 'هل تستطيع'], ['¿Vas a?', 'هل سوف']
], [
  ['هل تعرف أحمد؟', '¿Conoces a Ahmed?'],
  ['هل هي هنا؟', '¿Está ella aquí?'],
  ['هل تستطيع الطهي؟', '¿Sabes cocinar?'],
  ['هل لديك وقت؟', '¿Tienes tiempo?'],
  ['هل ستأتي غداً؟', '¿Vas a venir mañana?']
], [
  ['___ te gusta el té?', ['¿', '¿Te', '¿Tú'], '¿', 'نستخدم ¿ للاستفهام.'],
  ['¿___ ella le gusta el café?', ['A', 'De', 'En'], 'A', 'A ella le gusta = هي تحب.'],
  ['Yes/No questions begin with:', ['فعل', 'اسم', 'ظرف'], 'فعل', 'تبدأ بالفعل.'],
  ['¿___ nadar?', ['Sabes', 'Eres', 'Tienes'], 'Sabes', '¿Sabes nadar? سؤال قدرة.']
]),

L(84, 'حروف جر الزمن', [
  ['En', 'في (شهر/سنة)'], ['El', 'في (يوم)'], ['A', 'في (ساعة)'],
  ['Antes de', 'قبل'], ['Después de', 'بعد'], ['Durante', 'خلال'], ['Hasta', 'حتى'],
  ['Desde', 'منذ'], ['Por', 'لمدة'], ['De', 'من']
], [
  ['في الصباح.', 'Por la mañana.'],
  ['يوم الجمعة.', 'El viernes.'],
  ['الساعة الثالثة.', 'A las tres.'],
  ['قبل الغداء.', 'Antes del almuerzo.'],
  ['بعد المدرسة.', 'Después de la escuela.']
], [
  ['Te veré ___ viernes.', ['el', 'en', 'a'], 'el', 'El مع أيام الأسبوع.'],
  ['Nos vemos ___ las 5.', ['a', 'el', 'en'], 'a', 'A مع الساعة.'],
  ['Hace calor ___ verano.', ['en', 'el', 'a'], 'en', 'En مع الفصول.'],
  ['___ la reunión, almorzamos.', ['Después de', 'A', 'En'], 'Después de', 'Después de = بعد.']
]),

L(85, 'مراجعة حروف جر المكان', [
  ['En', 'في'], ['Sobre', 'على'], ['En', 'عند'], ['Debajo de', 'تحت'],
  ['Encima de', 'فوق'], ['Detrás de', 'خلف'], ['Delante de', 'أمام'], ['Entre', 'بين'],
  ['Entre (varios)', 'بين (أكثر من 2)'], ['Cerca de', 'قريب من']
], [
  ['الكتاب على الطاولة.', 'El libro está sobre la mesa.'],
  ['القطة تحت الكرسي.', 'El gato está debajo de la silla.'],
  ['أنا في المنزل.', 'Estoy en casa.'],
  ['البنك بين المدرسة والمستشفى.', 'El banco está entre la escuela y el hospital.'],
  ['السيارة أمام المنزل.', 'El coche está delante de la casa.']
], [
  ['El bolígrafo está ___ la mesa.', ['sobre', 'en', 'debajo de'], 'sobre', 'Sobre = على.'],
  ['Estoy ___ casa.', ['en', 'sobre', 'debajo de'], 'en', 'En casa تعبير ثابت.'],
  ['Ella está ___ la puerta.', ['detrás de', 'en', 'a'], 'detrás de', 'Detrás de = خلف.'],
  ['Entre is used with:', ['شيئين', 'ثلاثة', 'واحد'], 'شيئين', 'Entre بين شيئين.']
]),

L(86, 'ظروف الكيفية', [
  ['Rápidamente', 'بسرعة'], ['Lentamente', 'ببطء'], ['Cuidadosamente', 'بحذر'], ['Fuerte', 'بقوة'],
  ['Silenciosamente', 'بهدوء'], ['Bien', 'بشكل جيد'], ['Mal', 'بشكل سيئ'], ['Fácilmente', 'بسهولة'],
  ['Duro', 'بجد'], ['Rápido', 'سريعاً']
], [
  ['هو يعمل بسرعة.', 'Él trabaja rápidamente.'],
  ['هي تدرس بجد.', 'Ella estudia duro.'],
  ['اقرأ ببطء.', 'Lee lentamente.'],
  ['تحدث بهدوء.', 'Habla en voz baja.'],
  ['هو يتحدث الإنجليزية بشكل جيد.', 'Él habla bien inglés.']
], [
  ['Él corre ___.', ['rápidamente', 'rápido', 'rapidez'], 'rápidamente', 'Rápidamente = بسرعة.'],
  ['Ella canta ___.', ['bien', 'bueno', 'mejor'], 'bien', 'Bien = ظرف bueno.'],
  ['"bien" is the adverb of:', ['bueno', 'bien', 'mejor'], 'bueno', 'Bien ظرف bueno.'],
  ['"lentamente" means:', ['ببطء', 'بسرعة', 'بهدوء'], 'ببطء', 'Lentamente = ببطء.']
]),

L(87, 'الفرق بين me gusta و quiero', [
  ['Me gusta', 'أحب (عام)'], ['Quiero', 'أريد'], ['Quisiera', 'أود (محدد)'], ['Me encanta', 'أعشق'],
  ['Prefiero', 'أفضل'], ['Odio', 'أكره'], ['Té', 'شاي'],
  ['Café', 'قهوة'], ['Zumo', 'عصير'], ['Agua', 'ماء']
], [
  ['أحب القهوة.', 'Me gusta el café.'],
  ['أود قهوة.', 'Quisiera un café.'],
  ['هل تود الجلوس؟', '¿Quisiera sentarse?'],
  ['أفضل الشاي.', 'Prefiero el té.'],
  ['أريد بعض الماء.', 'Quiero un poco de agua.']
], [
  ['___ un poco de agua ahora.', ['Quisiera', 'Me gusta', 'Me encanta'], 'Quisiera', 'Quisiera = أود (محدد).'],
  ['___ mucho el té.', ['Me gusta', 'Quisiera', 'Soy'], 'Me gusta', 'Me gusta = يحب عام.'],
  ['"quisiera" is more:', ['مهذب', 'وقح', 'غاضب'], 'مهذب', 'Quisiera أكثر تهذيباً.'],
  ['After "quisiera" we use:', ['اسم أو مصدر', 'مضارع', 'ماضٍ'], 'اسم أو مصدر', 'quisiera + اسم/مصدر.']
]),

L(88, 'too / very / really', [
  ['Demasiado', 'أكثر من اللازم'], ['Muy', 'جداً'], ['Realmente', 'حقاً'], ['Tan', 'جداً'],
  ['Bastante', 'كفاية'], ['Mucho', 'كثير'], ['Un poco', 'قليلاً'],
  ['Extremadamente', 'للغاية'], ['Más bien', 'إلى حد ما'], ['Demasiado poco', 'قليل جداً']
], [
  ['هذا كبير جداً.', 'Esto es demasiado grande.'],
  ['أنا متعب جداً.', 'Estoy muy cansado.'],
  ['الفيلم ممتع حقاً.', 'La película es realmente interesante.'],
  ['هذا صعب جداً.', 'Esto es tan difícil.'],
  ['هذا جيد بما يكفي.', 'Esto es bastante bueno.']
], [
  ['El café está ___ caliente para beber.', ['demasiado', 'muy', 'realmente'], 'demasiado', 'Demasiado + صفة = أكثر من اللازم.'],
  ['Estoy ___ contento hoy.', ['muy', 'demasiado', 'bastante'], 'muy', 'Muy = جداً (إيجابي).'],
  ['"realmente" means:', ['حقاً', 'أيضاً', 'فقط'], 'حقاً', 'Realmente = حقاً.'],
  ['Opposite of "demasiado":', ['bastante', 'muy', 'mucho'], 'bastante', 'Bastante = كفاية.']
]),

L(89, 'مراجعة some / any / much / many', [
  ['Algo de', 'بعض'], ['Algunos', 'بعض'], ['Mucho', 'كثير'], ['Muchos', 'كثير (جمع)'],
  ['Poco', 'قليل'], ['Pocos', 'قليل (جمع)'], ['Todo', 'كل'],
  ['Ninguno', 'لا شيء'], ['Bastante', 'كفاية'], ['Cuánto', 'كم']
], [
  ['عندي بعض الماء.', 'Tengo algo de agua.'],
  ['ليس لدي أطفال.', 'No tengo hijos.'],
  ['كم من الوقت؟', '¿Cuánto tiempo?'],
  ['كثير من الناس.', 'Mucha gente.'],
  ['قليل من المال.', 'Poco dinero.']
], [
  ['Tengo ___ dinero.', ['algo de', 'muchos', 'algunos'], 'algo de', 'Algo de مع غير المعدود.'],
  ['¿Tienes ___ hermanos?', ['algunos', 'algo de', 'mucho'], 'algunos', 'Algunos في السؤال.'],
  ['"poco" is used with:', ['غير المعدود', 'المعدود', 'كلاهما'], 'غير المعدود', 'Poco مع غير المعدود.'],
  ['"mucho" is used with:', ['الاثنين', 'المعدود فقط', 'غير المعدود فقط'], 'الاثنين', 'Mucho مع الاثنين.']
]),

L(90, 'الأفعال الناقصة: tener que / deber', [
  ['Tener que', 'يجب'], ['No tener que', 'لا يجب'], ['Deber', 'ينبغي'], ['No deber', 'لا ينبغي'],
  ['Hay que', 'يجب (غير شخصي)'], ['Prohibido', 'ممنوع'], ['Permitido', 'مسموح'],
  ['Aconsejar', 'ينصح'], ['Obligatorio', 'إلزامي'], ['Opcional', 'اختياري']
], [
  ['يجب أن أذهب.', 'Tengo que ir.'],
  ['ممنوع التدخين هنا.', 'Está prohibido fumar aquí.'],
  ['عليّ العمل اليوم.', 'Tengo que trabajar hoy.'],
  ['يجب أن ترتاح.', 'Deberías descansar.'],
  ['يجب أن نذهب.', 'Hay que ir.']
], [
  ['Está ___ fumar aquí.', ['prohibido', 'permitido', 'obligatorio'], 'prohibido', 'Prohibido = ممنوع.'],
  ['Yo ___ que partir.', ['tengo', 'tiene', 'tenemos'], 'tengo', 'Tener que مع yo = tengo.'],
  ['"aconsejar" is used for:', ['النصيحة', 'الأمر القوي', 'الطلب'], 'النصيحة', 'Aconsejar = ينصح.'],
  ['"hay que" means:', ['يجب', 'ممنوع', 'مسموح'], 'يجب', 'Hay que = يجب.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_ES_A1.push(

L(91, 'مراجعة: الأزمنة الحاضرة', [
  ['Presente', 'المضارع البسيط'], ['Gerundio', 'المضارع المستمر'],
  ['Siempre', 'دائماً'], ['Ahora', 'الآن'], ['Todos los días', 'كل يوم'],
  ['En este momento', 'في هذه اللحظة'], ['A menudo', 'غالباً'], ['Actualmente', 'حالياً'],
  ['Hoy', 'اليوم'], ['Esta noche', 'الليلة']
], [
  ['أعمل كل يوم.', 'Trabajo todos los días.'],
  ['أنا أعمل الآن.', 'Estoy trabajando ahora.'],
  ['دائماً أشرب القهوة.', 'Siempre bebo café.'],
  ['أدرس الإسبانية حالياً.', 'Estudio español actualmente.'],
  ['هي تلعب التنس الآن.', 'Ella está jugando al tenis ahora.']
], [
  ['Yo ___ español todos los días.', ['estudio', 'estudiaba', 'estudiaré'], 'estudio', 'عادة يومية = presente.'],
  ['Ella ___ la televisión ahora.', ['está mirando', 'mira', 'mirará'], 'está mirando', 'الآن = presente continuo.'],
  ['Presente simple is used for:', ['العادات', 'الآن', 'الماضي'], 'العادات', 'للعادات والروتين.'],
  ['Presente continuo is used for:', ['الآن', 'كل يوم', 'أمس'], 'الآن', 'للأحداث الحالية.']
]),

L(92, 'مراجعة: الماضي والمستقبل', [
  ['Pretérito', 'الماضي البسيط'], ['Imperfecto', 'الماضي الناقص'], ['Era', 'كنت'],
  ['Éramos', 'كنا'], ['Fui', 'ذهبت'], ['Voy', 'سوف'], ['Voy a ir', 'سأذهب'],
  ['Ayer', 'أمس'], ['Mañana', 'غداً'], ['La semana pasada', 'الأسبوع الماضي']
], [
  ['ذهبت أمس.', 'Fui ayer.'],
  ['سأذهب غداً.', 'Voy a ir mañana.'],
  ['كنت طالباً.', 'Era estudiante.'],
  ['سأدرس.', 'Voy a estudiar.'],
  ['الأسبوع الماضي زرت جدي.', 'La semana pasada visité a mi abuelo.']
], [
  ['Yo ___ al mercado ayer.', ['fui', 'voy', 'iré'], 'fui', 'Ayer = pretérito.'],
  ['Yo ___ viajar mañana.', ['voy', 'soy', 'he'], 'voy', 'Mañana = ir a + مصدر.'],
  ['Past of "soy":', ['era', 'fui', 'seré'], 'era', 'Era = past of ser (imperfecto).'],
  ['Future of "juego":', ['voy a jugar', 'jugué', 'jugaba'], 'voy a jugar', 'المستقبل: ir a + مصدر.']
]),

L(93, 'مراجعة: تكوين الأسئلة', [
  ['¿Sí o no?', 'هل'], ['¿Qué?', 'ماذا'], ['¿Quién?', 'من'],
  ['¿Dónde?', 'أين'], ['¿Cuándo?', 'متى'], ['¿Cómo?', 'كيف'],
  ['Wh-words', 'أدوات الاستفهام'], ['Inversión', 'قلب الفعل'], ['Auxiliar', 'فعل مساعد'],
  ['Pregunta directa', 'سؤال مباشر']
], [
  ['هل تعرف أحمد؟', '¿Conoces a Ahmed?'],
  ['أين ذهبت؟', '¿Dónde fuiste?'],
  ['متى ستأتي؟', '¿Cuándo vas a venir?'],
  ['لماذا تأخرت؟', '¿Por qué llegaste tarde?'],
  ['هل هي في المنزل؟', '¿Está ella en casa?']
], [
  ['___ te gusta el té?', ['¿', '¿Te', '¿Tú'], '¿', 'نستخدم ¿ للاستفهام.'],
  ['¿___ ella fue ayer?', ['Dónde', 'Cuándo', 'Quién'], 'Dónde', 'Dónde = أين.'],
  ['Wh-questions start with:', ['أداة استفهام', 'فعل', 'اسم'], 'أداة استفهام', 'تبدأ بأداة استفهام.'],
  ['Yes/No questions start with:', ['فعل', 'اسم', 'ظرف'], 'فعل', 'تبدأ بالفعل.']
]),

L(94, 'الأرقام والكميات', [
  ['Uno', 'واحد'], ['Diez', 'عشرة'], ['Veinte', 'عشرون'], ['Cien', 'مئة'], ['Mil', 'ألف'],
  ['Mitad', 'نصف'], ['Cuarto', 'ربع'], ['Doble', 'ضعف'], ['Par', 'زوج'],
  ['Docena', 'دستة']
], [
  ['مئة قلم.', 'Cien bolígrafos.'],
  ['ألف شخص.', 'Mil personas.'],
  ['نصف الكعكة.', 'La mitad del pastel.'],
  ['كيلو تفاح.', 'Un kilo de manzanas.'],
  ['اشتريت دستة بيض.', 'Compré una docena de huevos.']
], [
  ['100 =', ['cien', 'mil', 'diez'], 'cien', '100 = cien.'],
  ['1,000 =', ['mil', 'cien', 'un millón'], 'mil', '1,000 = mil.'],
  ['Half of 10 =', ['5', '2', '20'], '5', 'نصف العشرة خمسة.'],
  ['Una docena =', ['12', '10', '20'], '12', 'الدستة 12.']
]),

L(95, 'ظروف الزمن والتعبيرات الزمنية', [
  ['Hoy', 'اليوم'], ['Ayer', 'أمس'], ['Mañana', 'غداً'], ['Ahora', 'الآن'],
  ['Luego', 'ثم'], ['Pronto', 'قريباً'], ['Ya', 'بالفعل'], ['Todavía', 'لا يزال'],
  ['Todavía no', 'ليس بعد'], ['Nunca', 'أبداً']
], [
  ['اليوم هو الاثنين.', 'Hoy es lunes.'],
  ['أمس ذهبت إلى السوق.', 'Ayer fui al mercado.'],
  ['غداً سأدرس.', 'Mañana estudiaré.'],
  ['أنا مشغول الآن.', 'Estoy ocupado ahora.'],
  ['هل انتهيت بعد؟', '¿Ya has terminado?']
], [
  ['Lo vi ___.', ['ayer', 'mañana', 'ahora'], 'ayer', 'Ayer = أمس.'],
  ['Voy a ir ___.', ['mañana', 'ayer', 'la semana pasada'], 'mañana', 'Mañana = غداً.'],
  ['"pronto" means:', ['قريباً', 'أمس', 'الآن'], 'قريباً', 'Pronto = قريباً.'],
  ['"ya" means:', ['بالفعل', 'بعد', 'أبداً'], 'بالفعل', 'Ya = بالفعل.']
]),

L(96, 'الروتين اليومي الموسع', [
  ['Despertarse', 'يستيقظ'], ['Cepillarse', 'يفرش أسنانه'], ['Ducharse', 'يستحم'],
  ['Vestirse', 'يرتدي'], ['Desayuno', 'إفطار'], ['Trabajar', 'عمل'],
  ['Almuerzo', 'غداء'], ['Cena', 'عشاء'], ['Relajarse', 'يسترخي'], ['Dormir', 'ينام']
], [
  ['أستيقظ في السابعة.', 'Me despierto a las siete.'],
  ['أستحم.', 'Me ducho.'],
  ['أرتدي ملابسي.', 'Me visto.'],
  ['أتناول الإفطار.', 'Desayuno.'],
  ['أذهب إلى العمل في الثامنة.', 'Voy al trabajo a las ocho.']
], [
  ['First, I ___ up at 7.', ['me despierto', 'me ducho', 'me visto'], 'me despierto', 'Despertarse = يستيقظ.'],
  ['Then I eat ___.', ['el desayuno', 'la cena', 'el almuerzo'], 'el desayuno', 'Desayuno = إفطار.'],
  ['"relajarse" means:', ['يسترخي', 'يعمل', 'ينام'], 'يسترخي', 'Relajarse = يسترخي.'],
  ['At night I ___.', ['duermo', 'me despierto', 'me ducho'], 'duermo', 'Dormir = ينام.']
]),

L(97, 'أنشطة نهاية الأسبوع', [
  ['Relajarse', 'يسترخي'], ['Visitar', 'يزور'], ['Invitar', 'يدعو'], ['Salir', 'يخرج'],
  ['Cocinar', 'يطبخ'], ['Mirar', 'يشاهد'], ['Jugar', 'يلعب'], ['Leer', 'يقرأ'],
  ['Descansar', 'يرتاح'], ['Disfrutar', 'يستمتع']
], [
  ['في عطلة نهاية الأسبوع أرتاح.', 'El fin de semana me relajo.'],
  ['أزور عائلتي.', 'Visito a mi familia.'],
  ['نشاهد فيلماً.', 'Miramos una película.'],
  ['نطبخ معاً.', 'Cocinamos juntos.'],
  ['أستمتع بالوقت مع أصدقائي.', 'Disfruto del tiempo con mis amigos.']
], [
  ['Yo ___ a mi familia los fines de semana.', ['visito', 'visitas', 'visitar'], 'visito', 'مع yo نستخدم visito.'],
  ['Nosotros ___ la televisión juntos.', ['miramos', 'miráis', 'miran'], 'miramos', 'مع nosotros نستخدم miramos.'],
  ['"relajarse" means:', ['يسترخي', 'يعمل', 'يذهب'], 'يسترخي', 'Relajarse = يسترخي.'],
  ['"salir" means:', ['يخرج', 'يدخل', 'ينام'], 'يخرج', 'Salir = يخرج.']
]),

L(98, 'عمل الخطط والترتيبات', [
  ['Plan', 'خطة'], ['Organizar', 'يرتب'], ['Encontrarse', 'يلتقي'], ['¿Vamos?', 'هل نذهب'],
  ['Vamos', 'دعنا'], ['¿Querría?', 'هل تود'], ['Invitar', 'يدعو'], ['Confirmar', 'يؤكد'],
  ['Cancelar', 'يلغي'], ['Posponer', 'يؤجل']
], [
  ['دعنا نلتقي غداً.', 'Encontrémonos mañana.'],
  ['هل تود الذهاب؟', '¿Querría venir?'],
  ['سنلتقي الساعة 5.', 'Nos encontramos a las 5.'],
  ['ألغيت الموعد.', 'Cancelé la cita.'],
  ['تم تأجيل الاجتماع.', 'La reunión fue pospuesta.']
], [
  ['___ a las 5.', ['Encontrémonos', 'Encontrar', 'Encontrado'], 'Encontrémonos', 'Encontrémonos = دعنا نلتقي.'],
  ['"cancelar" means:', ['يلغي', 'يؤكد', 'يؤجل'], 'يلغي', 'Cancelar = يلغي.'],
  ['"posponer" means:', ['يؤجل', 'يلغي', 'يؤكد'], 'يؤجل', 'Posponer = يؤجل.'],
  ['"confirmar" means:', ['يؤكد', 'يلغي', 'يدعو'], 'يؤكد', 'Confirmar = يؤكد.']
]),

L(99, 'المحادثات الهاتفية', [
  ['Llamada', 'مكالمة'], ['Sonar', 'يرن'], ['Contestar', 'يرد'], ['Esperar', 'انتظر'],
  ['Colgar', 'يغلق الخط'], ['Mensaje', 'رسالة'], ['Buzón de voz', 'بريد صوتي'],
  ['Marcar', 'يتصل'], ['Ocupado', 'مشغول'], ['Corte', 'انقطاع']
], [
  ['مرحباً، من معي؟', '¿Diga? ¿Quién habla?'],
  ['لحظة من فضلك.', 'Espere un momento, por favor.'],
  ['سأعاود الاتصال.', 'Voy a volver a llamar.'],
  ['الخط مشغول.', 'La línea está ocupada.'],
  ['سأترك رسالة.', 'Voy a dejar un mensaje.']
], [
  ['___ un momento, por favor.', ['Espere', 'Cuelgue', 'Llame'], 'Espere', 'Esperar = انتظر.'],
  ['"colgar" means:', ['يغلق الخط', 'يرد', 'يتصل'], 'يغلق الخط', 'Colgar = يغلق الخط.'],
  ['"ocupado" here means:', ['مشغول', 'سعيد', 'جاهز'], 'مشغول', 'Ocupado = مشغول.'],
  ['To make a call:', ['marcar', 'colgar', 'esperar'], 'marcar', 'Marcar = يتصل.']
]),

L(100, 'مراجعة نهائية شاملة', [
  ['Hola', 'مرحباً'], ['Gracias', 'شكراً'], ['Por favor', 'من فضلك'], ['Familia', 'عائلة'],
  ['Comida', 'طعام'], ['Trabajo', 'عمل'], ['Hora', 'وقت'], ['Feliz', 'سعيد'],
  ['Bonito', 'جميل'], ['Adiós', 'مع السلامة']
], [
  ['مرحباً، اسمي علي.', 'Hola, me llamo Ali.'],
  ['أنا من السودان وأعيش في الخرطوم.', 'Soy de Sudán y vivo en Jartum.'],
  ['أعمل في مكتب وأحب القراءة.', 'Trabajo en una oficina y me gusta leer.'],
  ['أستيقظ في السادسة كل صباح.', 'Me despierto a las seis cada mañana.'],
  ['مع السلامة، شكراً لك.', 'Adiós, gracias.']
], [
  ['Me ___ Ahmed.', ['llamo', 'llama', 'soy'], 'llamo', 'Me llamo = اسمي.'],
  ['___ de Sudán.', ['Soy', 'Estoy', 'Tengo'], 'Soy', 'Ser = يكون (أصل).'],
  ['Me ___ leer.', ['gusta', 'gustan', 'gusto'], 'gusta', 'Me gusta = أحب.'],
  ['How do you say "مع السلامة"?', ['Adiós', 'Hola', 'Gracias'], 'Adiós', 'Adiós = مع السلامة.']
])

);

/* ===== فحص السلامة ===== */
(function validateEsA1() {
  const lessons = window.LESSONS_ES_A1;
  const errors = [];
  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }
  lessons.forEach((lesson, index) => {
    const expectedId = 'es-a1-' + String(index + 1).padStart(2, '0');
    if (lesson.id !== expectedId) {
      errors.push('معرّف غير صحيح: ' + lesson.id + ' (المتوقع ' + expectedId + ')');
    }
    if (!lesson.t || !Array.isArray(lesson.w) || !Array.isArray(lesson.s) || !Array.isArray(lesson.c)) {
      errors.push('بنية غير صحيحة في الدرس: ' + lesson.id);
    }
    lesson.w.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) errors.push('مفردة غير مكتملة في: ' + lesson.id);
    });
    lesson.s.forEach(item => {
      if (!Array.isArray(item) || item.length !== 2) errors.push('جملة غير مكتملة في: ' + lesson.id);
    });
    lesson.c.forEach(item => {
      if (!Array.isArray(item) || item.length !== 4 || !Array.isArray(item[1]) || !item[1].includes(item[2])) {
        errors.push('سؤال أو إجابة غير صحيحة في: ' + lesson.id);
      }
    });
  });
  if (errors.length) console.error('ES A1 validation errors:', errors);
  else console.log('ES A1 loaded successfully: 100 lessons.');
})();

})();