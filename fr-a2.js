(function () {
'use strict';

window.LESSONS_FR_A2 = [];

const L = (n, t, w, s, c) => ({
  id: 'fr-a2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_FR_A2.push(

L(1, 'الماضي المستمر (L’imparfait)', [
  ['Je faisais', 'كنت أفعل'], ['Tu faisais', 'كنت تفعل'], ['Il faisait', 'كان يفعل'], ['Nous faisions', 'كنا نفعل'],
  ['Quand', 'عندما'], ['Pendant que', 'بينما'], ['À cette époque', 'في ذلك الوقت'], ['Hier à 5h', 'أمس الساعة 5']
], [
  ['كنت أدرس عندما اتصلت.', 'Je faisais mes devoirs quand tu as appelé.'],
  ['كانوا يلعبون في الحديقة.', 'Ils jouaient dans le jardin.'],
  ['بينما كنت أطبخ رنّ الهاتف.', 'Pendant que je cuisinais, le téléphone a sonné.'],
  ['ماذا كنت تفعل في ذلك الوقت؟', 'Qu’est-ce que tu faisais à cette époque ?']
], [
  ['Je ___ quand tu as appelé.', ['travaillais', 'travaille', 'travaillerai'], 'travaillais', 'الماضي المستمر: imparfait.'],
  ['Ils ___ au jardin.', ['jouaient', 'jouent', 'joueront'], 'jouaient', 'Imparfait مع ils.'],
  ['L’imparfait décrit:', ['حدث مستمر في الماضي', 'عادة حالية', 'مستقبل'], 'حدث مستمر في الماضي', 'وصف حالة مستمرة.'],
  ['"Pendant que" est suivi de:', ['l’imparfait', 'le présent', 'le futur'], 'l’imparfait', 'Pendant que + imparfait عادة.']
]),

L(2, 'الماضي المستمر مقابل الماضي البسيط', [
  ['Pendant que', 'بينما'], ['Quand', 'عندما'], ['Interrompu', 'قاطع'], ['Soudain', 'فجأة'],
  ['A sonné', 'رنّ'], ['A commencé', 'بدأ'], ['Marchais', 'كنت أمشي'], ['Dînaient', 'كانوا يتعشون']
], [
  ['بينما كنت أمشي، بدأت تمطر.', 'Pendant que je marchais, il a commencé à pleuvoir.'],
  ['عندما وصلتُ، كانوا يتعشون.', 'Quand je suis arrivé, ils dînaient.'],
  ['كنت أستحم عندما رنّ الهاتف.', 'Je me douchais quand le téléphone a sonné.'],
  ['ماذا حدث بينما كنت نائماً؟', 'Qu’est-ce qui s’est passé pendant que tu dormais ?']
], [
  ['Pendant que je ___ le dîner, elle a appelé.', ['préparais', 'prépare', 'préparerai'], 'préparais', 'Pendant que + imparfait.'],
  ['Quand il est arrivé, je ___ la TV.', ['regardais', 'regarde', 'regarderai'], 'regardais', 'الحدث المستمر = imparfait.'],
  ['L’action courte est au:', ['passé composé', 'imparfait', 'présent'], 'passé composé', 'الحدث القاطع في الماضي البسيط.'],
  ['"Soudain" introduit souvent:', ['l’action courte', 'l’action longue', 'une habitude'], 'l’action courte', 'Soudain للحدث المفاجئ.']
]),

L(3, 'الماضي المركب: avoir', [
  ['Ai mangé', 'أكلتُ'], ['As fini', 'أنهيتَ'], ['A travaillé', 'عملَ'], ['Avons vu', 'رأينا'],
  ['Avez fait', 'فعلتم'], ['Ont joué', 'لعبوا'], ['Hier', 'أمس'], ['La semaine dernière', 'الأسبوع الماضي']
], [
  ['أكلت الطعام أمس.', 'J’ai mangé le repas hier.'],
  ['أنهيت واجبي.', 'J’ai fini mes devoirs.'],
  ['رأينا فيلماً جيداً.', 'Nous avons vu un bon film.'],
  ['لعبوا كرة القدم.', 'Ils ont joué au football.']
], [
  ['J’___ mangé le pain.', ['ai', 'suis', 'es'], 'ai', 'مع J’ نستخدم ai.'],
  ['Ils ___ joué au football.', ['ont', 'sont', 'avez'], 'ont', 'Ils + ont.'],
  ['Passé composé structure:', ['avoir + participe passé', 'être + infinitif', 'aller + participe'], 'avoir + participe passé', 'avoir + التصريف الثالث.'],
  ['La plupart des verbes prennent:', ['avoir', 'être', 'faire'], 'avoir', 'أغلب الأفعال تأخذ avoir.']
]),

L(4, 'الماضي المركب: être', [
  ['Suis allé', 'ذهبتُ'], ['Es venu', 'جئتَ'], ['Est arrivé', 'وصلَ'], ['Sommes partis', 'غادرنا'],
  ['Êtes restés', 'بقيتم'], ['Sont tombés', 'سقطوا'], ['Né', 'مولود'], ['Mort', 'مات']
], [
  ['ذهبت إلى السوق.', 'Je suis allé au marché.'],
  ['وصلت الحافلة متأخرة.', 'Le bus est arrivé en retard.'],
  ['غادرنا في الصباح.', 'Nous sommes partis le matin.'],
  ['سقطوا على الأرض.', 'Ils sont tombés par terre.']
], [
  ['Je ___ allé au marché.', ['suis', 'ai', 'es'], 'suis', 'Aller مع être.'],
  ['Elle ___ arrivée.', ['est', 'a', 'as'], 'est', 'Arriver مع être.'],
  ['Verbes de mouvement prennent:', ['être', 'avoir', 'les deux'], 'être', 'أفعال الحركة تأخذ être.'],
  ['Le participe s’accorde avec:', ['le sujet', 'l’objet', 'le verbe'], 'le sujet', 'يتطابق مع الفاعل.']
]),

L(5, 'الماضي المركب: الأفعال الانعكاسية', [
  ['Me suis levé', 'نهضتُ'], ['T’es réveillé', 'استيقظتَ'], ['S’est lavé', 'غسلَ نفسَه'], ['Nous sommes habillés', 'لبسنا'],
  ['Vous êtes amusés', 'استمتعتم'], ['Se sont couchés', 'ناموا'], ['Réveillé', 'استيقظ'], ['Endormi', 'نام']
], [
  ['استيقظت في السادسة.', 'Je me suis réveillé à six heures.'],
  ['نهضنا مبكراً.', 'Nous nous sommes levés tôt.'],
  ['غسلت يديها.', 'Elle s’est lavé les mains.'],
  ['ناموا متأخرين.', 'Ils se sont couchés tard.']
], [
  ['Je ___ réveillé à six heures.', ['me suis', 'm’ai', 'suis me'], 'me suis', 'الانعكاسي: être + participe.'],
  ['Ils ___ couchés tard.', ['se sont', 'ont', 'sont'], 'se sont', 'Se coucher → se sont.'],
  ['Verbes pronominaux prennent:', ['être', 'avoir', 'faire'], 'être', 'الأفعال الانعكاسية تأخذ être.'],
  ['"se réveiller" means:', ['يستيقظ', 'ينام', 'ينهض'], 'يستيقظ', 'يستيقظ.']
]),

L(6, 'المستقبل البسيط (Le futur simple)', [
  ['Je parlerai', 'سأتحدث'], ['Tu finiras', 'ستنهي'], ['Il partira', 'سيرحل'], ['Nous viendrons', 'سنأتي'],
  ['Vous pourrez', 'ستستطيعون'], ['Ils seront', 'سيكونون'], ['Demain', 'غداً'], ['Bientôt', 'قريباً']
], [
  ['سأتحدث معه غداً.', 'Je lui parlerai demain.'],
  ['ستنهي عملك قريباً.', 'Tu finiras ton travail bientôt.'],
  ['سيصلون الليلة.', 'Ils arriveront ce soir.'],
  ['سنزور باريس الأسبوع القادم.', 'Nous visiterons Paris la semaine prochaine.']
], [
  ['Je ___ au cinéma demain.', ['irai', 'vais', 'allais'], 'irai', 'Futur simple = irai.'],
  ['Elle ___ ses devoirs.', ['finira', 'finit', 'finissait'], 'finira', 'Finir → finira.'],
  ['Futur simple pour "parler":', ['parlerai', 'parle', 'parlais'], 'parlerai', 'Parler → parlerai.'],
  ['"Demain" indique:', ['futur', 'passé', 'présent'], 'futur', 'كلمة زمن المستقبل.']
]),

L(7, 'المستقبل القريب (Le futur proche)', [
  ['Je vais', 'سوف (أنا)'], ['Tu vas', 'سوف (أنت)'], ['Il va', 'سوف (هو)'], ['Nous allons', 'سوف (نحن)'],
  ['Vous allez', 'سوف (أنتم)'], ['Ils vont', 'سوف (هم)'], ['Bientôt', 'قريباً'], ['Ce soir', 'الليلة']
], [
  ['سأسافر غداً.', 'Je vais voyager demain.'],
  ['هي ستدرس الليلة.', 'Elle va étudier ce soir.'],
  ['نحن سنأكل الآن.', 'Nous allons manger maintenant.'],
  ['هل ستأتي معنا؟', 'Tu vas venir avec nous ?']
], [
  ['Je ___ voyager demain.', ['vais', 'irai', 'suis'], 'vais', 'Futur proche = aller + infinitif.'],
  ['Elle ___ étudier.', ['va', 'ira', 'est'], 'va', 'Elle + va.'],
  ['Futur proche =', ['aller + infinitif', 'avoir + participe', 'être + infinitif'], 'aller + infinitif', 'aller + مصدر.'],
  ['"Je vais" exprime:', ['proche futur', 'passé', 'habitude'], 'proche futur', 'مستقبل قريب.']
]),

L(8, 'الشرط الأول (Si + présent)', [
  ['Si', 'إذا'], ['Présent', 'مضارع'], ['Futur', 'مستقبل'], ['Pluie', 'مطر'],
  ['Réussir', 'ينجح'], ['Examen', 'اختبار'], ['Se dépêcher', 'يسرع'], ['En retard', 'متأخر']
], [
  ['إذا أمطرت، سنبقى في المنزل.', 'S’il pleut, nous resterons à la maison.'],
  ['إذا درست، ستنجح.', 'Si tu étudies, tu réussiras.'],
  ['إذا لم نسرع، سنتأخر.', 'Si nous ne nous dépêchons pas, nous serons en retard.'],
  ['ماذا ستفعل إذا فزت؟', 'Que feras-tu si tu gagnes ?']
], [
  ['Si il ___ demain, nous resterons.', ['pleut', 'pleuvra', 'pleuvait'], 'pleut', 'Si + présent.'],
  ['Si tu étudies, tu ___ réussir.', ['pourras', 'peux', 'pourrais'], 'pourras', 'النتيجة: futur.'],
  ['Conditionnel 1 structure:', ['Si + présent + futur', 'Si + passé + futur', 'Si + futur + futur'], 'Si + présent + futur', 'Si + présent → futur.'],
  ['"Si" exprime:', ['condition', 'cause', 'but'], 'condition', 'شرط.']
]),

L(9, 'الشرط الثاني (Si + imparfait → conditionnel)', [
  ['Si', 'لو'], ['Imparfait', 'ماضي ناقص'], ['Conditionnel', 'شرط'], ['Riche', 'غني'],
  ['Imaginer', 'يتخيل'], ['Gagner', 'يفوز'], ['Voyager', 'يسافر'], ['Rêver', 'يحلم']
], [
  ['لو كنت غنياً، لسافرت حول العالم.', 'Si j’étais riche, je voyagerais autour du monde.'],
  ['لو درست أكثر، ستنجح.', 'Si tu étudiais plus, tu réussirais.'],
  ['ماذا ستفعل لو فزت باليانصيب؟', 'Que ferais-tu si tu gagnais au loto ?'],
  ['لو كنت مكانك، سأعتذر.', 'Si j’étais toi, je m’excuserais.']
], [
  ['Si je ___ riche, je voyagerais.', ['étais', 'suis', 'serai'], 'étais', 'Si + imparfait.'],
  ['Si j’avais de l’argent, je ___ voyager.', ['pourrais', 'peux', 'pourrai'], 'pourrais', 'النتيجة: conditionnel.'],
  ['Conditionnel 2 structure:', ['Si + imparfait + conditionnel', 'Si + présent + futur', 'Si + passé + futur'], 'Si + imparfait + conditionnel', 'Si + imparfait → conditionnel.'],
  ['"Si j’étais toi" signifie:', ['لو كنت مكانك', 'إذا كنت أنت', 'أنت الآن'], 'لو كنت مكانك', 'عبارة نصيحة.']
]),

L(10, 'Subjonctif présent', [
  ['Que je sois', 'أن أكون'], ['Que tu aies', 'أن تملك'], ['Qu’il fasse', 'أن يفعل'], ['Que nous allions', 'أن نذهب'],
  ['Il faut que', 'يجب أن'], ['Bien que', 'رغم أن'], ['Pour que', 'لكي'], ['Je veux que', 'أريد أن']
], [
  ['يجب أن أذهب.', 'Il faut que j’aille.'],
  ['أريد أن تأتي.', 'Je veux que tu viennes.'],
  ['رغم أنه متعب، يعمل.', 'Bien qu’il soit fatigué, il travaille.'],
  ['يجب أن تدرس.', 'Il faut que tu étudies.']
], [
  ['Il faut que je ___ ce soir.', ['parte', 'pars', 'partirai'], 'parte', 'Subjonctif بعد il faut que.'],
  ['Je veux que tu ___ ici.', ['sois', 'es', 'seras'], 'sois', 'Subjonctif مع tu.'],
  ['Subjonctif de "être" (je):', ['que je sois', 'que je suis', 'que je serai'], 'que je sois', 'Subjonctif irrégulier.'],
  ['"Bien que" est suivi de:', ['subjonctif', 'indicatif', 'infinitif'], 'subjonctif', 'Bien que + subjonctif.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_FR_A2.push(

L(11, 'Subjonctif: expressions impersonnelles', [
  ['Il faut que', 'يجب أن'], ['Il est important que', 'من المهم أن'], ['Il est possible que', 'من الممكن أن'],
  ['Il vaut mieux que', 'من الأفضل أن'], ['Il est dommage que', 'من المؤسف أن'], ['Il semble que', 'يبدو أن'],
  ['Nécessaire', 'ضروري'], ['Préférable', 'مفضل']
], [
  ['من المهم أن تدرس.', 'Il est important que tu étudies.'],
  ['من الممكن أن يأتي.', 'Il est possible qu’il vienne.'],
  ['من الأفضل أن تنام مبكراً.', 'Il vaut mieux que tu dormes tôt.'],
  ['من المؤسف أن يكون مريضاً.', 'Il est dommage qu’il soit malade.']
], [
  ['Il est important que tu ___ ici.', ['sois', 'es', 'seras'], 'sois', 'Subjonctif.'],
  ['Il vaut mieux que tu ___ tôt.', ['partes', 'pars', 'partirai'], 'partes', 'Subjonctif.'],
  ['Après "il faut que" on utilise:', ['subjonctif', 'indicatif', 'infinitif'], 'subjonctif', 'Subjonctif.'],
  ['"il est possible que" exprime:', ['probabilité', 'certitude', 'négation'], 'probabilité', 'احتمال.']
]),

L(12, 'Subjonctif: verbes de volonté et sentiment', [
  ['Vouloir que', 'يريد أن'], ['Douter que', 'يشك في'], ['Regretter que', 'يأسف أن'], ['Être content que', 'يسعد أن'],
  ['Être triste que', 'يحزن أن'], ['Avoir peur que', 'يخاف أن'], ['Souhaiter que', 'يتمنى أن'], ['Préférer que', 'يفضل أن']
], [
  ['أريد أن تأتي.', 'Je veux que tu viennes.'],
  ['أشك في أنه يأتي.', 'Je doute qu’il vienne.'],
  ['أتمنى أن تكون سعيداً.', 'Je souhaite que tu sois heureux.'],
  ['يخاف أن يخسر.', 'Il a peur qu’il perde.']
], [
  ['Je veux que tu ___ avec moi.', ['viennes', 'viens', 'viendras'], 'viennes', 'Subjonctif.'],
  ['J’ai peur qu’il ___ malade.', ['soit', 'est', 'sera'], 'soit', 'Subjonctif.'],
  ['Après "je veux que":', ['subjonctif', 'indicatif', 'conditionnel'], 'subjonctif', 'Subjonctif.'],
  ['"douter que" is followed by:', ['subjonctif', 'indicatif', 'infinitif'], 'subjonctif', 'Subjonctif.']
]),

L(13, 'المقارنة (Les comparatifs)', [
  ['Plus grand', 'أطول'], ['Moins grand', 'أقل طولاً'], ['Aussi grand', 'بطول مماثل'], ['Meilleur', 'أفضل'],
  ['Pire', 'أسوأ'], ['Mieux', 'أحسن'], ['Que', 'من'], ['Mieux que', 'أفضل من']
], [
  ['أخي أطول مني.', 'Mon frère est plus grand que moi.'],
  ['هذا الكتاب أفضل من ذاك.', 'Ce livre est meilleur que l’autre.'],
  ['هذه السيارة أقل سرعة.', 'Cette voiture est moins rapide.'],
  ['هو يتحدث جيداً مثلك.', 'Il parle aussi bien que toi.']
], [
  ['Elle est ___ haute que moi.', ['plus', 'mieux', 'moins'], 'plus', 'Comparatif: plus + adj + que.'],
  ['Ce livre est ___ que l’autre.', ['meilleur', 'bien', 'mieux'], 'meilleur', 'Meilleur = comparatif de bon.'],
  ['Comparatif de "bon":', ['meilleur', 'bon', 'mieux'], 'meilleur', 'Bon → meilleur.'],
  ['Comparatif de "bien":', ['mieux', 'meilleur', 'bon'], 'mieux', 'Bien → mieux.']
]),

L(14, 'التفضيل (Les superlatifs)', [
  ['Le plus grand', 'الأطول'], ['Le moins grand', 'الأقل طولاً'], ['Le meilleur', 'الأفضل'], ['Le pire', 'الأسوأ'],
  ['Le mieux', 'الأفضل'], ['Le plus beau', 'الأجمل'], ['Du monde', 'في العالم'], ['De tous', 'من بين الكل']
], [
  ['هو الأطول في الصف.', 'Il est le plus grand de la classe.'],
  ['هذه أفضل سيارة.', 'C’est la meilleure voiture.'],
  ['إنها أجمل مدينة.', 'C’est la plus belle ville.'],
  ['هذا أسوأ فيلم.', 'C’est le pire film.']
], [
  ['Elle est ___ de la classe.', ['la plus grande', 'plus grande', 'grande'], 'la plus grande', 'Le/la + plus + adj.'],
  ['Superlatif de "bon":', ['le meilleur', 'bon', 'meilleur'], 'le meilleur', 'Bon → le meilleur.'],
  ['Superlatif de "mauvais":', ['le pire', 'mauvais', 'pire'], 'le pire', 'Mauvais → le pire.'],
  ['"le plus grand de la classe" signifie:', ['الأطول في الصف', 'أطول من الصف', 'طويل'], 'الأطول في الصف', 'التفضيل.']
]),

L(15, 'الضمائر الموصولة: qui', [
  ['Qui', 'الذي (فاعل)'], ['Homme qui', 'الرجل الذي'], ['Femme qui', 'المرأة التي'], ['Enfant qui', 'الطفل الذي'],
  ['Travaille', 'يعمل'], ['Parle', 'يتكلم'], ['Habite', 'يسكن'], ['Aime', 'يحب']
], [
  ['الرجل الذي يعمل هنا طبيب.', 'L’homme qui travaille ici est médecin.'],
  ['المعلمة التي تدرّسنا لطيفة.', 'La femme qui nous enseigne est gentille.'],
  ['هذا صديقي الذي يعيش في لندن.', 'C’est mon ami qui habite à Londres.'],
  ['الأشخاص الذين يقرؤون أذكياء.', 'Les gens qui lisent sont intelligents.']
], [
  ['L’homme ___ travaille ici est mon oncle.', ['qui', 'que', 'où'], 'qui', 'Qui = فاعل.'],
  ['La femme ___ parle est ma sœur.', ['qui', 'que', 'dont'], 'qui', 'Qui فاعل.'],
  ['"qui" remplace:', ['le sujet', 'l’objet', 'le lieu'], 'le sujet', 'Qui فاعل.'],
  ['"qui" refers to:', ['personnes et choses', 'personnes seulement', 'lieux'], 'personnes et choses', 'Qui للأشخاص والأشياء.']
]),

L(16, 'الضمائر الموصولة: que', [
  ['Que', 'الذي (مفعول)'], ['Livre que', 'الكتاب الذي'], ['Film que', 'الفيلم الذي'], ['Chose que', 'الشيء الذي'],
  ['Vu', 'رأى'], ['Lu', 'قرأ'], ['Mangé', 'أكل'], ['Acheté', 'اشترى']
], [
  ['الكتاب الذي قرأته كان ممتازاً.', 'Le livre que j’ai lu était excellent.'],
  ['هذه السيارة التي اشتراها أبي.', 'C’est la voiture que mon père a achetée.'],
  ['الفيلم الذي شاهدته رائع.', 'Le film que j’ai vu est génial.'],
  ['الطعام الذي أكلناه كان لذيذاً.', 'Le repas que nous avons mangé était délicieux.']
], [
  ['Le livre ___ j’ai lu est bon.', ['que', 'qui', 'où'], 'que', 'Que = مفعول.'],
  ['La voiture ___ il a achetée est neuve.', ['que', 'qui', 'dont'], 'que', 'Que مفعول.'],
  ['"que" remplace:', ['l’objet direct', 'le sujet', 'le lieu'], 'l’objet direct', 'Que مفعول به.'],
  ['"que" vs "qui" - "que" est:', ['objet', 'sujet', 'lieu'], 'objet', 'Que مفعول.']
]),

L(17, 'الضمائر الموصولة: où / dont', [
  ['Où', 'حيث (مكان/زمان)'], ['Dont', 'الذي (مِلك/حديث عنه)'], ['Maison où', 'المنزل حيث'], ['Jour où', 'اليوم حين'],
  ['Dont j’ai parlé', 'الذي تحدثت عنه'], ['Dont j’ai besoin', 'الذي أحتاجه'], ['Dont je rêve', 'الذي أحلم به'], ['Dont le père', 'الذي والده']
], [
  ['هذا المطعم الذي نأكل فيه.', 'C’est le restaurant où nous mangeons.'],
  ['أتذكر اليوم الذي تقابلنا فيه.', 'Je me souviens du jour où nous nous sommes rencontrés.'],
  ['هذا الكتاب الذي تحدثت عنه.', 'C’est le livre dont j’ai parlé.'],
  ['هذا الشيء الذي أحتاجه.', 'C’est la chose dont j’ai besoin.']
], [
  ['C’est la maison ___ je vis.', ['où', 'qui', 'que'], 'où', 'Où للمكان.'],
  ['Je me souviens du jour ___ on s’est rencontré.', ['où', 'que', 'qui'], 'où', 'Où للزمان.'],
  ['Le livre ___ j’ai parlé est bon.', ['dont', 'que', 'qui'], 'dont', 'Dont مع parler de.'],
  ['"dont" remplace:', ['de + nom', 'le sujet', 'le lieu'], 'de + nom', 'Dont = de + اسم.']
]),

L(18, 'ضمائر المفعول COD (le, la, les)', [
  ['Le', 'إياه (مذكر)'], ['La', 'إياها (مؤنث)'], ['Les', 'إياهم'], ['L’', 'إياه/إياها (قبل مصوت)'],
  ['Voir', 'يرى'], ['Acheter', 'يشتري'], ['Finir', 'ينهي'], ['Commencer', 'يبدأ']
], [
  ['أراه كل يوم.', 'Je le vois chaque jour.'],
  ['اشتريتها أمس.', 'Je l’ai achetée hier.'],
  ['قرأت الكتب.', 'Je les ai lus.'],
  ['سأنهي العمل.', 'Je vais le finir.']
], [
  ['Je ___ vois tous les jours.', ['le', 'lui', 'il'], 'le', 'COD = le.'],
  ['Je ___ ai achetée hier.', ['l’', 'la', 'le'], 'l’', 'قبل مصوت: l’.'],
  ['COD est placé:', ['avant le verbe', 'après le verbe', 'à la fin'], 'avant le verbe', 'قبل الفعل.'],
  ['"le" remplace:', ['nom masculin singulier', 'nom féminin', 'nom pluriel'], 'nom masculin singulier', 'مذكر مفرد.']
]),

L(19, 'ضمائر المفعول COI (lui, leur)', [
  ['Lui', 'له / لها'], ['Leur', 'لهم / لهن'], ['Parler à', 'يتحدث إلى'], ['Donner à', 'يعطي لـ'],
  ['Écrire à', 'يكتب لـ'], ['Téléphoner à', 'يهاتف'], ['Offrir à', 'يهدي لـ'], ['Envoyer à', 'يرسل إلى']
], [
  ['سأتحدث إليه.', 'Je vais lui parler.'],
  ['أعطيتهم الكتاب.', 'Je leur ai donné le livre.'],
  ['أكتب لهم كل أسبوع.', 'Je leur écris chaque semaine.'],
  ['أرسل لهم رسالة.', 'Je leur envoie un message.']
], [
  ['Je ___ parle.', ['lui', 'le', 'la'], 'lui', 'COI = lui.'],
  ['Je ___ ai donné le livre.', ['leur', 'les', 'lui'], 'leur', 'COI جمع = leur.'],
  ['COI =', ['à + personne', 'objet direct', 'lieu'], 'à + personne', 'COI = à + شخص.'],
  ['"leur" remplace:', ['à + pluriel', 'le/la', 'les'], 'à + pluriel', 'لهم / لهن.']
]),

L(20, 'ضمائر y و en', [
  ['Y', 'فيه / إليها'], ['En', 'منه / بعضه'], ['Aller à', 'يذهب إلى'], ['Penser à', 'يفكر في'],
  ['Parler de', 'يتحدث عن'], ['Avoir besoin de', 'يحتاج إلى'], ['Beaucoup de', 'كثير من'], ['Un peu de', 'قليل من']
], [
  ['أذهب إلى باريس، أذهب إليها غداً.', 'Je vais à Paris, j’y vais demain.'],
  ['أفكر في الأمر، أفكر فيه.', 'Je pense à ça, j’y pense.'],
  ['أتحدث عن الكتاب، أتحدث عنه.', 'Je parle du livre, j’en parle.'],
  ['أحتاج الماء، أحتاج بعضه.', 'J’ai besoin d’eau, j’en ai besoin.']
], [
  ['Je vais à Paris, j’___ vais.', ['y', 'en', 'le'], 'y', 'Y = إلى/في.'],
  ['Je parle du livre, j’___ parle.', ['en', 'y', 'le'], 'en', 'En = من/عن.'],
  ['"y" remplace:', ['à + lieu/chose', 'de + chose', 'objet direct'], 'à + lieu/chose', 'Y = à + مكان/شيء.'],
  ['"en" remplace:', ['de + chose', 'à + lieu', 'objet'], 'de + chose', 'En = de + شيء.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_FR_A2.push(

L(21, 'الأفعال الانعكاسية (Les verbes pronominaux)', [
  ['Se laver', 'يغسل نفسه'], ['Se lever', 'ينهض'], ['Se coucher', 'ينام'], ['S’habiller', 'يلبس'],
  ['Se réveiller', 'يستيقظ'], ['S’amuser', 'يستمتع'], ['Se dépêcher', 'يسرع'], ['Se reposer', 'يرتاح']
], [
  ['أغسل نفسي كل صباح.', 'Je me lave chaque matin.'],
  ['أنهض في السابعة.', 'Je me lève à sept heures.'],
  ['يلبس بسرعة.', 'Il s’habille vite.'],
  ['استمتعنا كثيراً.', 'Nous nous sommes bien amusés.']
], [
  ['Je ___ à sept heures.', ['me lève', 'me lève pas', 'lève'], 'me lève', 'Se lever مع je = me lève.'],
  ['Ils ___ amusés.', ['se sont', 'ont', 'sont'], 'se sont', 'Passé composé انعكاسي.'],
  ['"se dépêcher" means:', ['يسرع', 'يستعجل', 'ينام'], 'يسرع', 'يسرع.'],
  ['Verbes pronominaux à l’infinitif:', ['se + verbe', 'verbe', 'être + verbe'], 'se + verbe', 'se + فعل.']
]),

L(22, 'النفي (La négation)', [
  ['Ne...pas', 'لا'], ['Ne...rien', 'لا شيء'], ['Ne...personne', 'لا أحد'], ['Ne...jamais', 'أبداً'],
  ['Ne...plus', 'لم يعد'], ['Ne...pas encore', 'ليس بعد'], ['Ni...ni', 'لا...ولا'], ['Aucun', 'لا أحد']
], [
  ['لا أحب القهوة.', 'Je n’aime pas le café.'],
  ['لم أرَ أحداً.', 'Je n’ai vu personne.'],
  ['لا أذهب أبداً.', 'Je n’y vais jamais.'],
  ['لم يعد يعمل هنا.', 'Il ne travaille plus ici.']
], [
  ['Je ___ aime pas le thé.', ['n’', 'ne', 'pas'], 'n’', 'N’ قبل مصوت.'],
  ['Il ne ___ jamais.', ['vient', 'vient pas', 'vienne'], 'vient', 'Ne + فعل + jamais.'],
  ['La négation "ne...pas" encadre:', ['le verbe', 'le sujet', 'l’objet'], 'le verbe', 'حول الفعل.'],
  ['"ne...plus" signifie:', ['لم يعد', 'أبداً', 'ليس بعد'], 'لم يعد', 'لم يعد.']
]),

L(23, 'الاستفهام (L’interrogation)', [
  ['Est-ce que', 'هل'], ['Qu’est-ce que', 'ماذا'], ['Qui est-ce que', 'من'], ['Où est-ce que', 'أين'],
  ['Pourquoi', 'لماذا'], ['Comment', 'كيف'], ['Quel', 'أي'], ['Combien', 'كم']
], [
  ['هل تحب القهوة؟', 'Est-ce que tu aimes le café ?'],
  ['ماذا تفعل؟', 'Qu’est-ce que tu fais ?'],
  ['أين تسكن؟', 'Où est-ce que tu habites ?'],
  ['كم عمرك؟', 'Quel âge as-tu ?']
], [
  ['___ tu aimes le thé ?', ['Est-ce que', 'Est-ce', 'Es'], 'Est-ce que', 'Est-ce que = هل.'],
  ['___ tu fais ?', ['Qu’est-ce que', 'Est-ce que', 'Qui'], 'Qu’est-ce que', 'Qu’est-ce que = ماذا.'],
  ['"Est-ce que" introduit:', ['une question', 'une réponse', 'un ordre'], 'une question', 'استفهام.'],
  ['Après "où" on peut utiliser:', ['est-ce que', 'que', 'qui'], 'est-ce que', 'Où est-ce que.']
]),

L(24, 'أسماء الإشارة (Les démonstratifs)', [
  ['Ce', 'هذا (مذكر)'], ['Cette', 'هذه (مؤنث)'], ['Ces', 'هؤلاء'], ['Cet', 'هذا (قبل مصوت مذكر)'],
  ['Celui', 'ذلك'], ['Celle', 'تلك'], ['Ceux', 'أولئك'], ['Celles', 'تلك (جمع مؤنث)']
], [
  ['هذا الكتاب ممتاز.', 'Ce livre est excellent.'],
  ['هذه السيارة جديدة.', 'Cette voiture est neuve.'],
  ['هؤلاء أصدقائي.', 'Ce sont mes amis.'],
  ['هذا الرجل طبيب.', 'Cet homme est médecin.']
], [
  ['___ fille est ma sœur.', ['Cette', 'Ce', 'Cet'], 'Cette', 'Cette قبل مؤنث.'],
  ['___ homme est mon père.', ['Cet', 'Ce', 'Cette'], 'Cet', 'Cet قبل مصوت.'],
  ['"Ce" est utilisé avec:', ['nom masculin', 'nom féminin', 'nom pluriel'], 'nom masculin', 'مذكر مفرد.'],
  ['"Ces" est utilisé avec:', ['nom pluriel', 'nom singulier', 'nom féminin'], 'nom pluriel', 'جمع.']
]),

L(25, 'صفات الملكية (Les possessifs)', [
  ['Mon', 'لي (مذكر)'], ['Ma', 'لي (مؤنث)'], ['Mes', 'لي (جمع)'], ['Ton', 'لك'],
  ['Ta', 'لك (مؤنث)'], ['Tes', 'لك (جمع)'], ['Son', 'له/لها'], ['Sa', 'له/لها (مؤنث)']
], [
  ['هذا كتابي.', 'C’est mon livre.'],
  ['هذه سيارتها.', 'C’est sa voiture.'],
  ['هذه أصدقائي.', 'Ce sont mes amis.'],
  ['أين بيتك؟', 'Où est ta maison ?']
], [
  ['C’est ___ maison.', ['ma', 'mon', 'mes'], 'ma', 'Ma قبل مؤنث.'],
  ['C’est ___ ami.', ['mon', 'ma', 'mes'], 'mon', 'Mon قبل مذكر.'],
  ['"mon" est utilisé avec:', ['nom masculin', 'nom féminin', 'nom pluriel'], 'nom masculin', 'مذكر.'],
  ['"mes" est utilisé avec:', ['nom pluriel', 'nom singulier', 'masc seulement'], 'nom pluriel', 'جمع.']
]),

L(26, 'الظروف (Les adverbes en -ment)', [
  ['Rapidement', 'بسرعة'], ['Lentement', 'ببطء'], ['Heureusement', 'لحسن الحظ'], ['Malheureusement', 'لسوء الحظ'],
  ['Facilement', 'بسهولة'], ['Difficilement', 'بصعوبة'], ['Gentiment', 'بلطف'], ['Poliment', 'بأدب']
], [
  ['هو يعمل بسرعة.', 'Il travaille rapidement.'],
  ['اقرأ ببطء.', 'Lis lentement.'],
  ['لحسن الحظ، نجحنا.', 'Heureusement, nous avons réussi.'],
  ['أجاب بأدب.', 'Il a répondu poliment.']
], [
  ['Il court ___.', ['rapidement', 'rapide', 'rapidité'], 'rapidement', 'Adverbe: -ment.'],
  ['Elle chante ___.', ['bien', 'bon', 'meilleur'], 'bien', 'Bien = ظرف bon.'],
  ['Formation de "rapide":', ['rapidement', 'rapidemente', 'rapidement'], 'rapidement', 'Adjectif + ment.'],
  ['"lentement" signifie:', ['ببطء', 'بسرعة', 'بهدوء'], 'ببطء', 'ببطء.']
]),

L(27, 'حروف الجر للمكان', [
  ['Dans', 'في'], ['Sur', 'على'], ['Sous', 'تحت'], ['Devant', 'أمام'],
  ['Derrière', 'خلف'], ['Entre', 'بين'], ['À côté de', 'بجانب'], ['En face de', 'مقابل']
], [
  ['الكتاب على الطاولة.', 'Le livre est sur la table.'],
  ['القطة تحت الكرسي.', 'Le chat est sous la chaise.'],
  ['السيارة أمام المنزل.', 'La voiture est devant la maison.'],
  ['البنك مقابل المدرسة.', 'La banque est en face de l’école.']
], [
  ['Le livre est ___ la table.', ['sur', 'dans', 'sous'], 'sur', 'Sur = على.'],
  ['Le chat est ___ la chaise.', ['sous', 'sur', 'entre'], 'sous', 'Sous = تحت.'],
  ['"devant" signifie:', ['أمام', 'خلف', 'بجانب'], 'أمام', 'أمام.'],
  ['"entre" est utilisé pour:', ['2 choses', '3 choses', '1 chose'], '2 choses', 'بين شيئين.']
]),

L(28, 'حروف الجر للزمن', [
  ['À', 'في (ساعة)'], ['En', 'في (شهر/سنة)'], ['Le', 'في (يوم)'], ['Dans', 'بعد (مدة)'],
  ['Depuis', 'منذ'], ['Pendant', 'خلال'], ['Avant', 'قبل'], ['Après', 'بعد']
], [
  ['أنا في العطلة في يوليو.', 'Je suis en vacances en juillet.'],
  ['نلتقي يوم الاثنين.', 'Nous nous voyons le lundi.'],
  ['الاجتماع في الثالثة.', 'La réunion est à trois heures.'],
  ['أعيش هنا منذ 2010.', 'Je vis ici depuis 2010.']
], [
  ['Nous nous voyons ___ lundi.', ['le', 'en', 'à'], 'le', 'Le مع أيام الأسبوع.'],
  ['La réunion est ___ 3 heures.', ['à', 'en', 'le'], 'à', 'À مع الساعة.'],
  ['"depuis" signifie:', ['منذ', 'خلال', 'قبل'], 'منذ', 'منذ.'],
  ['"en juillet" utilise:', ['en + mois', 'à + mois', 'le + mois'], 'en + mois', 'En + شهر.']
]),

L(29, 'Le gérondif (en + -ant)', [
  ['En mangeant', 'آكلاً'], ['En parlant', 'متحدثاً'], ['En marchant', 'ماشياً'], ['En écoutant', 'مستمعاً'],
  ['En travaillant', 'عاملاً'], ['En riant', 'ضاحكاً'], ['Tout en', 'بينما'], ['Après avoir', 'بعد أن']
], [
  ['آكل وأشاهد التلفاز.', 'Je mange en regardant la télé.'],
  ['تحدث معي مبتسماً.', 'Il m’a parlé en souriant.'],
  ['أستمع إلى الموسيقى أثناء العمل.', 'J’écoute de la musique en travaillant.'],
  ['تعلّمت الفرنسية بالسفر.', 'J’ai appris le français en voyageant.']
], [
  ['Je mange ___ regardant la télé.', ['en', 'à', 'de'], 'en', 'Gérondif = en + -ant.'],
  ['___ travaillant, il écoute de la musique.', ['En', 'À', 'Dans'], 'En', 'En + gérondif.'],
  ['Le gérondif exprime:', ['la simultanéité', 'la cause seulement', 'le futur'], 'la simultanéité', 'حدث متزامن.'],
  ['Gérondif de "manger":', ['en mangeant', 'en mangé', 'en manger'], 'en mangeant', 'En + -ant.']
]),

L(30, 'الروابط المنطقية', [
  ['Parce que', 'لأن'], ['Comme', 'بما أن'], ['Donc', 'لذلك'], ['C’est pourquoi', 'لهذا السبب'],
  ['Mais', 'لكن'], ['Cependant', 'لكن'], ['Pourtant', 'مع ذلك'], ['Cependant', 'ومع ذلك']
], [
  ['أنا متعب لأنني عملت.', 'Je suis fatigué parce que j’ai travaillé.'],
  ['بما أنه مطر، سنبقى.', 'Comme il pleut, nous restons.'],
  ['كان متعباً، لذلك نام.', 'Il était fatigué, donc il s’est couché.'],
  ['الجو بارد لكنني خرجت.', 'Il fait froid, mais je suis sorti.']
], [
  ['Je suis fatigué ___ j’ai travaillé.', ['parce que', 'mais', 'ou'], 'parce que', 'Parce que = لأن.'],
  ['___ il pleut, nous restons.', ['Comme', 'Mais', 'Ou'], 'Comme', 'Comme = بما أن.'],
  ['"donc" signifie:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'لذلك.'],
  ['"pourtant" signifie:', ['مع ذلك', 'لأن', 'أيضاً'], 'مع ذلك', 'مع ذلك.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_FR_A2.push(

L(31, 'مفردات: السفر', [
  ['Voyage', 'رحلة'], ['Voyager', 'يسافر'], ['Touriste', 'سائح'], ['Destination', 'وجهة'],
  ['Séjour', 'إقامة'], ['Itinéraire', 'مسار'], ['Guide', 'مرشد'], ['Bagages', 'أمتعة']
], [
  ['أحب السفر إلى بلدان جديدة.', 'J’aime voyager dans de nouveaux pays.'],
  ['كانت الرحلة ممتعة.', 'Le voyage était agréable.'],
  ['ما وجهتك القادمة؟', 'Quelle est ta prochaine destination ?'],
  ['المرشد السياحي مفيد.', 'Le guide touristique est utile.']
], [
  ['We went ___ to see the city.', ['en voyage', 'en vacances', 'en cuisine'], 'en voyage', 'في رحلة.'],
  ['A person who travels for pleasure:', ['touriste', 'guide', 'pilote'], 'touriste', 'السائح.'],
  ['"destination" signifie:', ['وجهة', 'رحلة', 'أمتعة'], 'وجهة', 'الوجهة.'],
  ['"bagages" signifie:', ['أمتعة', 'تذكرة', 'جواز'], 'أمتعة', 'الأمتعة.']
]),

L(32, 'مفردات: المطار', [
  ['Aéroport', 'مطار'], ['Départ', 'مغادرة'], ['Arrivée', 'وصول'], ['Carte d’embarquement', 'بطاقة صعود'],
  ['Porte', 'بوابة'], ['Vol', 'رحلة جوية'], ['Retard', 'تأخير'], ['Enregistrement', 'تسجيل الوصول']
], [
  ['الرحلة متأخرة ساعتين.', 'Le vol a deux heures de retard.'],
  ['أين بوابة 12؟', 'Où est la porte 12 ?'],
  ['هذه بطاقتي وجوازي.', 'Voici ma carte d’embarquement et mon passeport.'],
  ['وقت الوصول العاشرة.', 'L’arrivée est à dix heures.']
], [
  ['You need a ___ to travel.', ['passeport', 'menu', 'addition'], 'passeport', 'جواز السفر.'],
  ['"retard" signifie:', ['تأخير', 'وصول', 'مغادرة'], 'تأخير', 'التأخير.'],
  ['"porte" ici signifie:', ['بوابة', 'باب منزل', 'تذكرة'], 'بوابة', 'بوابة الطائرة.'],
  ['Le contraire de "départ":', ['arrivée', 'retard', 'vol'], 'arrivée', 'الوصول عكس المغادرة.']
]),

L(33, 'مفردات: الفندق', [
  ['Hôtel', 'فندق'], ['Réservation', 'حجز'], ['Réception', 'استقبال'], ['Chambre', 'غرفة'],
  ['Clé', 'مفتاح'], ['Petit-déjeuner', 'إفطار'], ['Ascenseur', 'مصعد'], ['Étage', 'طابق']
], [
  ['لدي حجز باسم علي.', 'J’ai une réservation au nom d’Ali.'],
  ['أريد غرفة مزدوجة.', 'Je voudrais une chambre double.'],
  ['المفتاح في الاستقبال.', 'La clé est à la réception.'],
  ['الإفطار من السابعة.', 'Le petit-déjeuner est à partir de sept heures.']
], [
  ['I have a ___ for two nights.', ['réservation', 'réception', 'clé'], 'réservation', 'الحجز.'],
  ['"check out" en français:', ['libérer la chambre', 'réserver', 'arriver'], 'libérer la chambre', 'تسجيل المغادرة.'],
  ['Room for one person:', ['chambre simple', 'chambre double', 'suite'], 'chambre simple', 'غرفة مفردة.'],
  ['"réception" signifie:', ['استقبال', 'حجز', 'غرفة'], 'استقبال', 'الاستقبال.']
]),

L(34, 'مفردات: العمل والوظائف', [
  ['Employé', 'موظف'], ['Employeur', 'صاحب العمل'], ['Collègue', 'زميل'], ['Salaire', 'راتب'],
  ['Entretien', 'مقابلة'], ['Candidature', 'طلب'], ['Expérience', 'خبرة'], ['Compétence', 'مهارة']
], [
  ['أعمل موظفاً في بنك.', 'Je travaille comme employé dans une banque.'],
  ['راتبي جيد.', 'Mon salaire est bon.'],
  ['لدي مقابلة عمل غداً.', 'J’ai un entretien demain.'],
  ['أحتاج المزيد من الخبرة.', 'J’ai besoin de plus d’expérience.']
], [
  ['I have a job ___ tomorrow.', ['entretien', 'salaire', 'compétence'], 'entretien', 'مقابلة عمل.'],
  ['A person you work with:', ['collègue', 'employeur', 'client'], 'collègue', 'زميل.'],
  ['"salaire" signifie:', ['راتب', 'عمل', 'مقابلة'], 'راتب', 'الراتب.'],
  ['"expérience" signifie:', ['خبرة', 'مهارة', 'راتب'], 'خبرة', 'الخبرة.']
]),

L(35, 'مفردات: مقابلة العمل', [
  ['Postuler', 'يتقدم لـ'], ['CV', 'سيرة ذاتية'], ['Poste', 'منصب'], ['Diplôme', 'شهادة'],
  ['Points forts', 'نقاط قوة'], ['Points faibles', 'نقاط ضعف'], ['Confiant', 'واثق'], ['Disponible', 'متاح']
], [
  ['تقدمت لوظيفة جديدة.', 'J’ai postulé pour un nouveau travail.'],
  ['أحتاج إلى تحديث سيرتي الذاتية.', 'J’ai besoin de mettre à jour mon CV.'],
  ['ما هي نقاط قوتك؟', 'Quels sont vos points forts ?'],
  ['أنا متاح من الاثنين.', 'Je suis disponible à partir de lundi.']
], [
  ['I ___ for the job last week.', ['ai postulé', 'postule', 'postulerai'], 'ai postulé', 'الماضي = passé composé.'],
  ['My ___ lists my experience.', ['CV', 'salaire', 'clé'], 'CV', 'السيرة الذاتية.'],
  ['"points forts" signifie:', ['نقاط قوة', 'ضعف', 'مؤهلات'], 'نقاط قوة', 'نقاط القوة.'],
  ['"disponible" signifie:', ['متاح', 'مشغول', 'غائب'], 'متاح', 'متاح.']
]),

L(36, 'مفردات: التعليم', [
  ['École primaire', 'ابتدائية'], ['Lycée', 'ثانوية'], ['Université', 'جامعة'], ['Diplôme', 'شهادة'],
  ['Matière', 'مادة'], ['Examen', 'اختبار'], ['Devoirs', 'واجب'], ['Professeur', 'معلم']
], [
  ['أدرس في الجامعة.', 'J’étudie à l’université.'],
  ['حصلت على شهادة في الهندسة.', 'J’ai obtenu un diplôme en ingénierie.'],
  ['الاختبار غداً.', 'L’examen est demain.'],
  ['المعلم يشرح الدرس.', 'Le professeur explique la leçon.']
], [
  ['Ma ___ préférée est les maths.', ['matière', 'diplôme', 'école'], 'matière', 'المادة الدراسية.'],
  ['A school for young children:', ['école primaire', 'université', 'lycée'], 'école primaire', 'ابتدائية.'],
  ['"diplôme" signifie:', ['شهادة', 'مادة', 'اختبار'], 'شهادة', 'شهادة جامعية.'],
  ['"devoirs" signifie:', ['واجب', 'اختبار', 'درس'], 'واجب', 'واجب منزلي.']
]),

L(37, 'مفردات: الحياة الجامعية', [
  ['Cours', 'محاضرة'], ['Professeur', 'أستاذ'], ['Bibliothèque', 'مكتبة'], ['Association', 'اتحاد طلابي'],
  ['Bourse', 'منحة'], ['Campus', 'حرم جامعي'], ['Devoir', 'تكليف'], ['Semestre', 'فصل دراسي']
], [
  ['المحاضرة تبدأ في التاسعة.', 'Le cours commence à neuf heures.'],
  ['أدرس في المكتبة.', 'J’étudie à la bibliothèque.'],
  ['حصلت على منحة.', 'J’ai obtenu une bourse.'],
  ['هذا الفصل الدراسي صعب.', 'Ce semestre est difficile.']
], [
  ['I attend a ___ every Monday.', ['cours', 'bibliothèque', 'campus'], 'cours', 'المحاضرة.'],
  ['A place with many books:', ['bibliothèque', 'campus', 'cours'], 'bibliothèque', 'المكتبة.'],
  ['"bourse" signifie:', ['منحة', 'مكتبة', 'محاضرة'], 'منحة', 'منحة دراسية.'],
  ['"semestre" signifie:', ['فصل دراسي', 'سنة', 'شهر'], 'فصل دراسي', 'فصل دراسي.']
]),

L(38, 'مفردات: الصحة والمرض', [
  ['Maladie', 'مرض'], ['Symptôme', 'عَرَض'], ['Douleur', 'ألم'], ['Fièvre', 'حمى'],
  ['Toux', 'سعال'], ['Mal de tête', 'صداع'], ['Médicament', 'دواء'], ['Guérir', 'يتعافى']
], [
  ['أشعر بالصداع.', 'J’ai mal à la tête.'],
  ['أعراضك خطيرة.', 'Vos symptômes sont graves.'],
  ['تناول الدواء مرتين يومياً.', 'Prenez le médicament deux fois par jour.'],
  ['تعافى بعد أسبوع.', 'Il a guéri après une semaine.']
], [
  ['I have a ___.', ['mal de tête', 'médecin', 'médicament'], 'mal de tête', 'صداع.'],
  ['Signs of illness are:', ['symptômes', 'médicaments', 'douleurs'], 'symptômes', 'الأعراض.'],
  ['"guérir" signifie:', ['يتعافى', 'يمرض', 'يعطس'], 'يتعافى', 'يتعافى.'],
  ['"médicament" signifie:', ['دواء', 'مرض', 'طبيب'], 'دواء', 'الدواء.']
]),

L(39, 'مفردات: عند الطبيب', [
  ['Rendez-vous', 'موعد'], ['Examiner', 'يفحص'], ['Ordonnance', 'وصفة'], ['Pharmacie', 'صيدلية'],
  ['Allergie', 'حساسية'], ['Piqûre', 'حقنة'], ['Patient', 'مريض'], ['Clinique', 'عيادة']
], [
  ['لدي موعد مع الطبيب.', 'J’ai un rendez-vous avec le médecin.'],
  ['الطبيب سيفحصك الآن.', 'Le médecin va vous examiner maintenant.'],
  ['خذ هذه الوصفة للصيدلية.', 'Portez cette ordonnance à la pharmacie.'],
  ['هل لديك حساسية من البنسلين؟', 'Êtes-vous allergique à la pénicilline ?']
], [
  ['The doctor will ___ you.', ['examiner', 'exciter', 'expliquer'], 'examiner', 'يفحص.'],
  ['A paper for medicine:', ['ordonnance', 'examen', 'rendez-vous'], 'ordonnance', 'وصفة طبية.'],
  ['Where to get medicine:', ['pharmacie', 'école', 'banque'], 'pharmacie', 'الصيدلية.'],
  ['"patient" signifie:', ['مريض', 'طبيب', 'ممرض'], 'مريض', 'المريض.']
]),

L(40, 'مفردات: الطعام والطبخ', [
  ['Bouillir', 'يغلي'], ['Frire', 'يقلي'], ['Cuire au four', 'يخبز'], ['Griller', 'يشوي'],
  ['Recette', 'وصفة'], ['Ingrédient', 'مكوّن'], ['Sel', 'ملح'], ['Poivre', 'فلفل']
], [
  ['أغلي الماء للشاي.', 'Je fais bouillir de l’eau pour le thé.'],
  ['نقلي البيض في الزيت.', 'Nous faisons frire les œufs dans l’huile.'],
  ['تخبز أمي الكعكة.', 'Ma mère cuit le gâteau au four.'],
  ['أحتاج الوصفة.', 'J’ai besoin de la recette.']
], [
  ['___ l’eau d’abord.', ['Faire bouillir', 'Frire', 'Cuire'], 'Faire bouillir', 'يغلي.'],
  ['We ___ bread in the oven.', ['cuisons au four', 'bouillons', 'faisons frire'], 'cuisons au four', 'يخبز.'],
  ['"recette" signifie:', ['وصفة', 'مكون', 'ملح'], 'وصفة', 'وصفة طعام.'],
  ['"ingrédient" signifie:', ['مكوّن', 'وصفة', 'طبق'], 'مكوّن', 'مكوّن.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_FR_A2.push(

L(41, 'مفردات: المطعم', [
  ['Menu', 'قائمة'], ['Serveur', 'نادل'], ['Addition', 'فاتورة'], ['Commander', 'يطلب'],
  ['Entrée', 'مقبلات'], ['Plat principal', 'طبق رئيسي'], ['Dessert', 'حلوى'], ['Pourboire', 'بقشيش']
], [
  ['أريد قائمة الطعام.', 'Je voudrais le menu.'],
  ['ماذا تطلب؟', 'Que voulez-vous commander ?'],
  ['الفاتورة من فضلك.', 'L’addition, s’il vous plaît.'],
  ['أريد الحلوى بعد الطعام.', 'Je veux un dessert après le repas.']
], [
  ['Can I have the ___ please?', ['addition', 'menu', 'pourboire'], 'addition', 'الفاتورة.'],
  ['First part of meal:', ['entrée', 'dessert', 'plat principal'], 'entrée', 'المقبلات.'],
  ['"dessert" signifie:', ['حلوى', 'طبق رئيسي', 'فاتورة'], 'حلوى', 'الحلوى.'],
  ['"pourboire" signifie:', ['بقشيش', 'فاتورة', 'قائمة'], 'بقشيش', 'البقشيش.']
]),

L(42, 'مفردات: التسوق', [
  ['Vendeur', 'بائع'], ['Client', 'زبون'], ['Caddie', 'عربة'], ['Caisse', 'صندوق الدفع'],
  ['Réduction', 'خصم'], ['Reçu', 'إيصال'], ['Remboursement', 'استرداد'], ['Soldes', 'تخفيضات']
], [
  ['أحتاج عربة تسوق.', 'J’ai besoin d’un caddie.'],
  ['هل هناك خصم؟', 'Y a-t-il une réduction ?'],
  ['أريد إيصالاً.', 'Je voudrais un reçu.'],
  ['الدفع عند الصندوق.', 'Le paiement se fait à la caisse.']
], [
  ['A person who buys things:', ['client', 'vendeur', 'serveur'], 'client', 'الزبون.'],
  ['"réduction" signifie:', ['خصم', 'سعر', 'إيصال'], 'خصم', 'الخصم.'],
  ['"remboursement" signifie:', ['استرداد', 'دفع', 'خصم'], 'استرداد', 'الاسترداد.'],
  ['Place to pay:', ['caisse', 'caddie', 'reçu'], 'caisse', 'صندوق الدفع.']
]),

L(43, 'مفردات: الملابس والموضة', [
  ['Taille', 'مقاس'], ['Aller', 'يناسب'], ['Style', 'نمط'], ['Mode', 'موضة'],
  ['Convenir', 'يلائم'], ['Assortir', 'يتطابق'], ['Essayer', 'يقيس'], ['Tendance', 'اتجاه']
], [
  ['ما مقاسك؟', 'Quelle est ta taille ?'],
  ['هل يناسبني هذا؟', 'Est-ce que cela me va ?'],
  ['هذا القميص يلائمك.', 'Cette chemise te convient.'],
  ['هل يمكنني تجربته؟', 'Puis-je l’essayer ?']
], [
  ['Can I ___ it on?', ['l’essayer', 'le porter', 'l’acheter'], 'l’essayer', 'Essayer = يقيس.'],
  ['This dress ___ you well.', ['vous va', 'vous convient', 'vous plaît'], 'vous convient', 'Convenir = يليق.'],
  ['"mode" signifie:', ['موضة', 'مقاس', 'نوع'], 'موضة', 'الموضة.'],
  ['"tendance" signifie:', ['اتجاه', 'مقاس', 'سعر'], 'اتجاه', 'الاتجاه.']
]),

L(44, 'مفردات: المال والبنوك', [
  ['Compte', 'حساب'], ['Espèces', 'نقد'], ['Prêt', 'قرض'], ['Carte bancaire', 'بطاقة ائتمان'],
  ['Retirer', 'يسحب'], ['Déposer', 'يودع'], ['Intérêt', 'فائدة'], ['Solde', 'رصيد']
], [
  ['أريد فتح حساب.', 'Je veux ouvrir un compte.'],
  ['أريد سحب مئة دولار.', 'Je veux retirer cent dollars.'],
  ['ما رصيدي؟', 'Quel est mon solde ?'],
  ['الدفع بالبطاقة ممكن.', 'Le paiement par carte est possible.']
], [
  ['I want to ___ money.', ['retirer', 'déposer', 'solde'], 'retirer', 'سحب.'],
  ['To put money in bank:', ['déposer', 'retirer', 'prêter'], 'déposer', 'إيداع.'],
  ['"prêt" signifie:', ['قرض', 'حساب', 'رصيد'], 'قرض', 'القرض.'],
  ['"solde" signifie:', ['رصيد', 'قرض', 'فائدة'], 'رصيد', 'الرصيد.']
]),

L(45, 'مفردات: المدينة والحي', [
  ['Quartier', 'حي'], ['Centre-ville', 'وسط المدينة'], ['Banlieue', 'ضاحية'], ['Trottoir', 'رصيف'],
  ['Circulation', 'مرور'], ['Carrefour', 'تقاطع'], ['Arrêt de bus', 'موقف باص'], ['Gratte-ciel', 'ناطحة سحاب']
], [
  ['أعيش في حي هادئ.', 'J’habite dans un quartier calme.'],
  ['وسط المدينة مزدحم.', 'Le centre-ville est bondé.'],
  ['المرور سيئ اليوم.', 'La circulation est mauvaise aujourd’hui.'],
  ['الموقف قريب.', 'L’arrêt de bus est près.']
], [
  ['A quiet part of the city:', ['quartier', 'circulation', 'carrefour'], 'quartier', 'الحي.'],
  ['"circulation" signifie:', ['مرور', 'سيارة', 'شارع'], 'مرور', 'المرور.'],
  ['"centre-ville" signifie:', ['وسط المدينة', 'الضاحية', 'الحي'], 'وسط المدينة', 'وسط المدينة.'],
  ['"banlieue" signifie:', ['ضاحية', 'وسط', 'طريق'], 'ضاحية', 'الضاحية.']
]),

L(46, 'مفردات: المنزل والأثاث', [
  ['Meubles', 'أثاث'], ['Canapé', 'أريكة'], ['Armoire', 'خزانة ملابس'], ['Étagère', 'رف'],
  ['Tapis', 'سجادة'], ['Rideaux', 'ستائر'], ['Plafond', 'سقف'], ['Plancher', 'أرضية']
], [
  ['أثاث المنزل جديد.', 'Les meubles sont neufs.'],
  ['الأريكة في غرفة المعيشة.', 'Le canapé est dans le salon.'],
  ['الستائر جميلة.', 'Les rideaux sont beaux.'],
  ['الكتاب على الرف.', 'Le livre est sur l’étagère.']
], [
  ['We sit on a ___.', ['canapé', 'étagère', 'plafond'], 'canapé', 'الأريكة.'],
  ['We put clothes in a ___.', ['armoire', 'tapis', 'étagère'], 'armoire', 'خزانة الملابس.'],
  ['"plafond" signifie:', ['سقف', 'أرضية', 'جدار'], 'سقف', 'السقف.'],
  ['"tapis" signifie:', ['سجادة', 'ستارة', 'رف'], 'سجادة', 'السجادة.']
]),

L(47, 'مفردات: التكنولوجيا والإنترنت', [
  ['Site web', 'موقع'], ['Application', 'تطبيق'], ['Télécharger', 'يحمّل'], ['Envoyer', 'يرفع'],
  ['Mot de passe', 'كلمة مرور'], ['Nom d’utilisateur', 'اسم مستخدم'], ['Wi-Fi', 'واي فاي'], ['Charger', 'يشحن']
], [
  ['ما اسم المستخدم؟', 'Quel est le nom d’utilisateur ?'],
  ['نسيت كلمة المرور.', 'J’ai oublié le mot de passe.'],
  ['أريد تحميل التطبيق.', 'Je veux télécharger l’application.'],
  ['الواي فاي بطيء.', 'Le Wi-Fi est lent.']
], [
  ['I need to ___ the file.', ['télécharger', 'charger', 'envoyer'], 'télécharger', 'يحمّل.'],
  ['You need a ___ to login.', ['mot de passe', 'site', 'application'], 'mot de passe', 'كلمة المرور.'],
  ['"application" signifie:', ['تطبيق', 'موقع', 'شاشة'], 'تطبيق', 'تطبيق.'],
  ['"charger" signifie:', ['يشحن', 'يحمل', 'يرفع'], 'يشحن', 'يشحن.']
]),

L(48, 'مفردات: وسائل التواصل الاجتماعي', [
  ['Publication', 'منشور'], ['J’aime', 'إعجاب'], ['Commentaire', 'تعليق'], ['Partager', 'مشاركة'],
  ['Abonné', 'متابع'], ['Fil', 'تغذية'], ['Profil', 'ملف شخصي'], ['Notification', 'إشعار']
], [
  ['أنشر صورة كل يوم.', 'Je publie une photo chaque jour.'],
  ['إعجابات كثيرة على الصورة.', 'Beaucoup de j’aime sur la photo.'],
  ['أضفت تعليقاً.', 'J’ai ajouté un commentaire.'],
  ['لدي إشعارات جديدة.', 'J’ai de nouvelles notifications.']
], [
  ['I ___ a photo yesterday.', ['ai publié', 'publie', 'publierai'], 'ai publié', 'الماضي = passé composé.'],
  ['She has 10,000 ___.', ['abonnés', 'commentaires', 'publications'], 'abonnés', 'متابعين.'],
  ['"profil" signifie:', ['ملف شخصي', 'منشور', 'إعجاب'], 'ملف شخصي', 'الملف الشخصي.'],
  ['"notification" signifie:', ['إشعار', 'تعليق', 'مشاركة'], 'إشعار', 'الإشعار.']
]),

L(49, 'مفردات: الاتصالات', [
  ['Appel', 'مكالمة'], ['Message', 'رسالة'], ['SMS', 'رسالة نصية'], ['Email', 'بريد إلكتروني'],
  ['Chat', 'دردشة'], ['Réponse', 'رد'], ['Contact', 'جهة اتصال'], ['Réseau', 'شبكة']
], [
  ['سأرسل لك رسالة.', 'Je vais t’envoyer un message.'],
  ['أرسلت بريداً إلكترونياً.', 'J’ai envoyé un email.'],
  ['جاري الشبكة ضعيف.', 'Le réseau est faible.'],
  ['يرجى الرد قريباً.', 'Merci de répondre bientôt.']
], [
  ['I will send you an ___.', ['email', 'réseau', 'contact'], 'email', 'بريد إلكتروني.'],
  ['A short digital message:', ['SMS', 'appel', 'réseau'], 'SMS', 'رسالة نصية.'],
  ['"réponse" signifie:', ['رد', 'سؤال', 'اتصال'], 'رد', 'الرد.'],
  ['"réseau" signifie:', ['شبكة', 'هاتف', 'رسالة'], 'شبكة', 'الشبكة.']
]),

L(50, 'مفردات: الطقس والفصول', [
  ['Prévisions', 'توقعات'], ['Température', 'درجة الحرارة'], ['Humidité', 'رطوبة'], ['Brise', 'نسيم'],
  ['Tempête', 'عاصفة'], ['Éclair', 'برق'], ['Tonnerre', 'رعد'], ['Arc-en-ciel', 'قوس قزح']
], [
  ['الجو حار ورطب.', 'Il fait chaud et humide.'],
  ['هناك عاصفة قادمة.', 'Une tempête arrive.'],
  ['درجة الحرارة 30 اليوم.', 'La température est de 30 aujourd’hui.'],
  ['رأيت قوس قزح.', 'J’ai vu un arc-en-ciel.']
], [
  ['The ___ is 25 degrees.', ['température', 'humidité', 'brise'], 'température', 'درجة الحرارة.'],
  ['Bright flash in the sky:', ['éclair', 'tonnerre', 'arc-en-ciel'], 'éclair', 'البرق.'],
  ['Loud sound in a storm:', ['tonnerre', 'brise', 'humidité'], 'tonnerre', 'الرعد.'],
  ['"prévisions" signifie:', ['توقعات', 'مطر', 'رياح'], 'توقعات', 'التوقعات.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_FR_A2.push(

L(51, 'مفردات: البيئة', [
  ['Pollution', 'تلوث'], ['Environnement', 'بيئة'], ['Recycler', 'يعيد التدوير'], ['Déchets', 'نفايات'],
  ['Changement climatique', 'تغير المناخ'], ['Énergie', 'طاقة'], ['Renouvelable', 'متجدد'], ['Protéger', 'يحمي']
], [
  ['نحتاج لحماية البيئة.', 'Nous devons protéger l’environnement.'],
  ['التلوث مشكلة كبيرة.', 'La pollution est un grand problème.'],
  ['يجب إعادة تدوير النفايات.', 'Il faut recycler les déchets.'],
  ['الطاقة المتجددة مهمة.', 'L’énergie renouvelable est importante.']
], [
  ['We must ___ the environment.', ['protéger', 'polluer', 'jeter'], 'protéger', 'يحمي.'],
  ['___ is bad for nature.', ['La pollution', 'L’énergie', 'Le recyclage'], 'La pollution', 'التلوث.'],
  ['"renouvelable" signifie:', ['متجدد', 'محدود', 'نفايات'], 'متجدد', 'متجدد.'],
  ['"recycler" signifie:', ['يعيد التدوير', 'يرمي', 'يحرق'], 'يعيد التدوير', 'إعادة التدوير.']
]),

L(52, 'مفردات: الحيوانات والطبيعة', [
  ['Animal sauvage', 'حيوان بري'], ['Forêt', 'غابة'], ['Désert', 'صحراء'], ['Océan', 'محيط'],
  ['Montagne', 'جبل'], ['Rivière', 'نهر'], ['Lac', 'بحيرة'], ['Île', 'جزيرة']
], [
  ['الأسد حيوان بري.', 'Le lion est un animal sauvage.'],
  ['الغابة مليئة بالأشجار.', 'La forêt est pleine d’arbres.'],
  ['المحيط مكان جميل.', 'L’océan est un bel endroit.'],
  ['هناك جزيرة صغيرة.', 'Il y a une petite île.']
], [
  ['A large area of trees:', ['forêt', 'désert', 'océan'], 'forêt', 'الغابة.'],
  ['A dry area of sand:', ['désert', 'forêt', 'lac'], 'désert', 'الصحراء.'],
  ['"montagne" signifie:', ['جبل', 'نهر', 'بحر'], 'جبل', 'الجبل.'],
  ['"île" signifie:', ['جزيرة', 'بحيرة', 'نهر'], 'جزيرة', 'الجزيرة.']
]),

L(53, 'مفردات: الرياضة', [
  ['Football', 'كرة القدم'], ['Basketball', 'كرة السلة'], ['Tennis', 'تنس'], ['Natation', 'سباحة'],
  ['Équipe', 'فريق'], ['Arbitre', 'حكم'], ['Entraîneur', 'مدرب'], ['Championnat', 'بطولة']
], [
  ['أحب مشاهدة كرة القدم.', 'J’aime regarder le football.'],
  ['الفريق فاز بالمباراة.', 'L’équipe a gagné le match.'],
  ['الحكم أعطى بطاقة حمراء.', 'L’arbitre a donné un carton rouge.'],
  ['البطولة تبدأ غداً.', 'Le championnat commence demain.']
], [
  ['A group of players:', ['équipe', 'match', 'arbitre'], 'équipe', 'الفريق.'],
  ['The person in charge of a match:', ['arbitre', 'entraîneur', 'joueur'], 'arbitre', 'الحكم.'],
  ['"entraîneur" signifie:', ['مدرب', 'لاعب', 'حكم'], 'مدرب', 'المدرب.'],
  ['"championnat" signifie:', ['بطولة', 'مباراة', 'فريق'], 'بطولة', 'البطولة.']
]),

L(54, 'مفردات: الهوايات ووقت الفراغ', [
  ['Passe-temps', 'هواية'], ['Collectionner', 'يجمع'], ['Photographie', 'تصوير'], ['Jardinage', 'بستنة'],
  ['Peinture', 'رسم'], ['Tricot', 'حياكة'], ['Échecs', 'شطرنج'], ['Pêche', 'صيد']
], [
  ['هوايتي التصوير.', 'Mon passe-temps est la photographie.'],
  ['أحب جمع الطوابع.', 'J’aime collectionner les timbres.'],
  ['يلعب الشطرنج كل مساء.', 'Il joue aux échecs chaque soir.'],
  ['البستنة مريحة.', 'Le jardinage est relaxant.']
], [
  ['My ___ is painting.', ['passe-temps', 'travail', 'temps'], 'passe-temps', 'الهواية.'],
  ['She enjoys ___.', ['peindre', 'peint', 'peinture'], 'peindre', 'Enjoy + infinitive.'],
  ['"collectionner" signifie:', ['يجمع', 'يرسم', 'يلعب'], 'يجمع', 'يجمع.'],
  ['"jardinage" signifie:', ['بستنة', 'رسم', 'صيد'], 'بستنة', 'البستنة.']
]),

L(55, 'مفردات: الترفيه والأفلام', [
  ['Film', 'فيلم'], ['Cinéma', 'سينما'], ['Acteur', 'ممثل'], ['Réalisateur', 'مخرج'],
  ['Intrigue', 'حبكة'], ['Personnage', 'شخصية'], ['Suite', 'جزء ثانٍ'], ['Bande-annonce', 'إعلان']
], [
  ['شاهدت فيلماً رائعاً أمس.', 'J’ai regardé un excellent film hier.'],
  ['المخرج مشهور.', 'Le réalisateur est célèbre.'],
  ['الحبكة مثيرة.', 'L’intrigue est captivante.'],
  ['شخصيتي المفضلة هي البطل.', 'Mon personnage préféré est le héros.']
], [
  ['The person who makes a film:', ['réalisateur', 'acteur', 'personnage'], 'réalisateur', 'المخرج.'],
  ['The story of a film:', ['intrigue', 'bande-annonce', 'suite'], 'intrigue', 'الحبكة.'],
  ['"bande-annonce" signifie:', ['إعلان', 'فيلم', 'مخرج'], 'إعلان', 'الإعلان.'],
  ['"suite" signifie:', ['جزء ثانٍ', 'إعلان', 'فيلم أول'], 'جزء ثانٍ', 'الجزء الثاني.']
]),

L(56, 'مفردات: الموسيقى', [
  ['Chanson', 'أغنية'], ['Chanteur', 'مغنٍ'], ['Groupe', 'فرقة'], ['Concert', 'حفل'],
  ['Paroles', 'كلمات الأغنية'], ['Instrument', 'آلة موسيقية'], ['Album', 'ألبوم'], ['Mélodie', 'لحن']
], [
  ['هذه أغنيتي المفضلة.', 'C’est ma chanson préférée.'],
  ['المغني مشهور.', 'Le chanteur est célèbre.'],
  ['لدينا حفل الليلة.', 'Nous avons un concert ce soir.'],
  ['أعزف على الجيتار.', 'Je joue de la guitare.']
], [
  ['I love this ___.', ['chanson', 'groupe', 'album'], 'chanson', 'الأغنية.'],
  ['A group of musicians:', ['groupe', 'album', 'chanteur'], 'groupe', 'الفرقة.'],
  ['"paroles" signifie:', ['كلمات الأغنية', 'لحن', 'آلة'], 'كلمات الأغنية', 'كلمات الأغنية.'],
  ['"instrument" signifie:', ['آلة موسيقية', 'أغنية', 'ألبوم'], 'آلة موسيقية', 'الآلة.']
]),

L(57, 'مفردات: القراءة والكتب', [
  ['Roman', 'رواية'], ['Auteur', 'مؤلف'], ['Chapitre', 'فصل'], ['Page', 'صفحة'],
  ['Intrigue', 'حبكة'], ['Genre', 'نوع أدبي'], ['Poème', 'قصيدة'], ['Éditeur', 'ناشر']
], [
  ['أقرأ رواية جديدة.', 'Je lis un nouveau roman.'],
  ['المؤلف مشهور.', 'L’auteur est célèbre.'],
  ['هذا الفصل ممتع.', 'Ce chapitre est intéressant.'],
  ['أحب الشعر.', 'J’aime la poésie.']
], [
  ['A long story book:', ['roman', 'poème', 'page'], 'roman', 'رواية.'],
  ['The writer of a book:', ['auteur', 'éditeur', 'lecteur'], 'auteur', 'المؤلف.'],
  ['"genre" signifie:', ['نوع أدبي', 'صفحة', 'فصل'], 'نوع أدبي', 'النوع الأدبي.'],
  ['"chapitre" signifie:', ['فصل', 'صفحة', 'غلاف'], 'فصل', 'الفصل.']
]),

L(58, 'مفردات: العلاقات', [
  ['Relation', 'علاقة'], ['Amitié', 'صداقة'], ['Mariage', 'زواج'], ['Confiance', 'ثقة'],
  ['Respect', 'احترام'], ['Amour', 'حب'], ['Partenaire', 'شريك'], ['Couple', 'زوجان']
], [
  ['علاقتنا قوية.', 'Notre relation est forte.'],
  ['الصداقة كنز.', 'L’amitié est un trésor.'],
  ['الثقة أساس أي علاقة.', 'La confiance est la base de toute relation.'],
  ['هم زوجان سعيدان.', 'Ils sont un couple heureux.']
], [
  ['We have a good ___.', ['relation', 'mariage', 'couple'], 'relation', 'العلاقة.'],
  ['You must ___ each other.', ['respecter', 'oublier', 'ignorer'], 'respecter', 'يحترم.'],
  ['"confiance" signifie:', ['ثقة', 'حب', 'زواج'], 'ثقة', 'الثقة.'],
  ['"couple" signifie:', ['زوجان', 'فرد', 'عائلة'], 'زوجان', 'الزوجان.']
]),

L(59, 'مفردات: العائلة والأصدقاء', [
  ['Parent', 'قريب'], ['Ami proche', 'صديق مقرب'], ['Meilleur ami', 'أفضل صديق'], ['Voisin', 'جار'],
  ['Parrain', 'عرّاب'], ['Belle-famille', 'أهل الزوج'], ['Frères et sœurs', 'الأشقاء'], ['Jumeau', 'توأم']
], [
  ['أخي هو أفضل صديق لي.', 'Mon frère est mon meilleur ami.'],
  ['جارنا لطيف.', 'Notre voisin est gentil.'],
  ['أشقائي ثلاثة.', 'J’ai trois frères et sœurs.'],
  ['هم توأم.', 'Ils sont jumeaux.']
], [
  ['A person living next door:', ['voisin', 'parent', 'jumeau'], 'voisin', 'الجار.'],
  ['Brothers and sisters:', ['frères et sœurs', 'parents', 'jumeaux'], 'frères et sœurs', 'الأشقاء.'],
  ['"ami proche" signifie:', ['صديق مقرب', 'جار', 'قريب'], 'صديق مقرب', 'صديق مقرب.'],
  ['"jumeau" signifie:', ['توأم', 'ابن عم', 'جار'], 'توأم', 'التوأم.']
]),

L(60, 'مفردات: المشاعر', [
  ['Excité', 'متحمس'], ['Nerveux', 'متوتر'], ['Fier', 'فخور'], ['Jaloux', 'غيور'],
  ['Déçu', 'محبط'], ['Reconnaissant', 'ممتن'], ['Confus', 'مرتبك'], ['Inquiet', 'قلق']
], [
  ['أنا متحمس للرحلة.', 'Je suis excité pour le voyage.'],
  ['أنا قلق على الامتحان.', 'Je suis inquiet pour l’examen.'],
  ['أنا فخور بك.', 'Je suis fier de toi.'],
  ['أنا ممتن لمساعدتك.', 'Je suis reconnaissant pour ton aide.']
], [
  ['I am ___ about the exam.', ['inquiet', 'fier', 'excité'], 'inquiet', 'قلق.'],
  ['I feel ___ of my son.', ['fier', 'nerveux', 'jaloux'], 'fier', 'فخور.'],
  ['"reconnaissant" signifie:', ['ممتن', 'قلق', 'غاضب'], 'ممتن', 'ممتن.'],
  ['"confus" signifie:', ['مرتبك', 'سعيد', 'غاضب'], 'مرتبك', 'مرتبك.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_FR_A2.push(

L(61, 'مفردات: الشخصية', [
  ['Sociable', 'اجتماعي'], ['Timide', 'خجول'], ['Ambitieux', 'طموح'], ['Fiable', 'موثوق'],
  ['Honnête', 'صادق'], ['Généreux', 'كريم'], ['Patient', 'صبور'], ['Égoïste', 'أناني']
], [
  ['هو شخص اجتماعي.', 'C’est une personne sociable.'],
  ['هي طموحة جداً.', 'Elle est très ambitieuse.'],
  ['أختي كريمة.', 'Ma sœur est généreuse.'],
  ['صديقي موثوق.', 'Mon ami est fiable.']
], [
  ['Someone who helps others a lot is ___.', ['généreux', 'égoïste', 'timide'], 'généreux', 'كريم.'],
  ['Someone you can trust is ___.', ['fiable', 'timide', 'paresseux'], 'fiable', 'موثوق.'],
  ['"sociable" signifie:', ['اجتماعي', 'خجول', 'أناني'], 'اجتماعي', 'اجتماعي.'],
  ['Le contraire de "égoïste":', ['généreux', 'timide', 'paresseux'], 'généreux', 'كريم.']
]),

L(62, 'مفردات: وصف الأشخاص (المظهر)', [
  ['Cheveux bouclés', 'شعر مجعد'], ['Cheveux raides', 'شعر مستقيم'], ['Chauve', 'أصلع'], ['Barbe', 'لحية'],
  ['Moustache', 'شارب'], ['Taches de rousseur', 'نمش'], ['Mince', 'نحيف'], ['En surpoids', 'سمين']
], [
  ['أخي لديه شعر مجعد.', 'Mon frère a les cheveux bouclés.'],
  ['الرجل أصلع.', 'L’homme est chauve.'],
  ['جدي لديه لحية.', 'Mon grand-père a une barbe.'],
  ['هي نحيفة وطويلة.', 'Elle est mince et grande.']
], [
  ['He has ___ hair.', ['bouclés', 'boucle', 'bouclé'], 'bouclés', 'شعر مجعد.'],
  ['A man with no hair is ___.', ['chauve', 'poilu', 'mince'], 'chauve', 'أصلع.'],
  ['Hair above the mouth:', ['moustache', 'barbe', 'taches'], 'moustache', 'شارب.'],
  ['"mince" signifie:', ['نحيف', 'سمين', 'طويل'], 'نحيف', 'نحيف.']
]),

L(63, 'مفردات: وصف الأماكن', [
  ['Bondé', 'مزدحم'], ['Paisible', 'هادئ'], ['Pollué', 'ملوث'], ['Moderne', 'حديث'],
  ['Historique', 'تاريخي'], ['Coloré', 'ملوّن'], ['Bruyant', 'صاخب'], ['Animé', 'حيوي']
], [
  ['المدينة مزدحمة جداً.', 'La ville est très bondée.'],
  ['القرية هادئة.', 'Le village est paisible.'],
  ['هذا حي تاريخي.', 'C’est un quartier historique.'],
  ['السوق حيوي.', 'Le marché est animé.']
], [
  ['A quiet place is ___.', ['paisible', 'bruyant', 'bondé'], 'paisible', 'هادئ.'],
  ['A place with many people:', ['bondé', 'vide', 'paisible'], 'bondé', 'مزدحم.'],
  ['"historique" signifie:', ['تاريخي', 'حديث', 'ملوث'], 'تاريخي', 'تاريخي.'],
  ['"animé" signifie:', ['حيوي', 'هادئ', 'قذر'], 'حيوي', 'حيوي.']
]),

L(64, 'مفردات: وصف الأشياء', [
  ['Doux', 'ناعم'], ['Dur', 'صلب'], ['Lourd', 'ثقيل'], ['Léger', 'خفيف'],
  ['Lisse', 'أملس'], ['Rugueux', 'خشن'], ['Tranchant', 'حاد'], ['Cassé', 'مكسور']
], [
  ['السرير ناعم.', 'Le lit est doux.'],
  ['السكين حاد.', 'Le couteau est tranchant.'],
  ['هذه الحقيبة ثقيلة.', 'Ce sac est lourd.'],
  ['الهاتف مكسور.', 'Le téléphone est cassé.']
], [
  ['The knife is very ___.', ['tranchant', 'doux', 'lisse'], 'tranchant', 'حاد.'],
  ['Le contraire de "lourd":', ['léger', 'dur', 'tranchant'], 'léger', 'خفيف.'],
  ['"lisse" signifie:', ['أملس', 'خشن', 'حاد'], 'أملس', 'أملس.'],
  ['"cassé" signifie:', ['مكسور', 'جديد', 'قوي'], 'مكسور', 'مكسور.']
]),

L(65, 'مفردات: وسائل النقل والاتجاهات', [
  ['Rond-point', 'دوّار'], ['Feux tricolores', 'إشارة مرور'], ['Autoroute', 'طريق سريع'], ['Trottoir', 'رصيف'],
  ['Carrefour', 'تقاطع'], ['Pont', 'جسر'], ['Tunnel', 'نفق'], ['Aller-retour', 'ذهاب وعودة']
], [
  ['انعطف عند الإشارة.', 'Tournez aux feux tricolores.'],
  ['الجسر طويل.', 'Le pont est long.'],
  ['النفق مظلم.', 'Le tunnel est sombre.'],
  ['أريد تذكرة ذهاب وعودة.', 'Je veux un billet aller-retour.']
], [
  ['Stop at the ___.', ['feux tricolores', 'pont', 'tunnel'], 'feux tricolores', 'إشارة مرور.'],
  ['A road over water:', ['pont', 'tunnel', 'carrefour'], 'pont', 'جسر.'],
  ['"rond-point" signifie:', ['دوّار', 'نفق', 'جسر'], 'دوّار', 'الدوّار.'],
  ['"aller-retour" signifie:', ['ذهاب وعودة', 'ذهاب فقط', 'عودة فقط'], 'ذهاب وعودة', 'ذهاب وعودة.']
]),

L(66, 'مفردات: الأعياد والاحتفالات', [
  ['Célébrer', 'يحتفل'], ['Tradition', 'تقليد'], ['Feux d’artifice', 'ألعاب نارية'], ['Défilé', 'استعراض'],
  ['Bougie', 'شمعة'], ['Cadeau', 'هدية'], ['Cérémonie', 'حفل'], ['Invité', 'ضيف']
], [
  ['نحتفل بالعيد غداً.', 'Nous célébrons la fête demain.'],
  ['هذا تقليد قديم.', 'C’est une vieille tradition.'],
  ['هناك ألعاب نارية.', 'Il y a des feux d’artifice.'],
  ['نحن مدعوون كضيوف.', 'Nous sommes invités comme invités.']
], [
  ['We ___ the New Year.', ['célébrons', 'célèbre', 'célébrer'], 'célébrons', 'نحتفل.'],
  ['Bright lights in the sky:', ['feux d’artifice', 'bougies', 'défilé'], 'feux d’artifice', 'ألعاب نارية.'],
  ['"tradition" signifie:', ['تقليد', 'احتفال', 'هدية'], 'تقليد', 'التقليد.'],
  ['"défilé" signifie:', ['استعراض', 'حفل', 'هدية'], 'استعراض', 'الاستعراض.']
]),

L(67, 'مفردات: الثقافة والتقاليد', [
  ['Culture', 'ثقافة'], ['Coutume', 'عرف'], ['Patrimoine', 'تراث'], ['Langue', 'لغة'],
  ['Croyance', 'معتقد'], ['Festival', 'مهرجان'], ['Folklore', 'فلكلور'], ['Génération', 'جيل']
], [
  ['الثقافة العربية غنية.', 'La culture arabe est riche.'],
  ['هذا عرف قديم.', 'C’est une vieille coutume.'],
  ['اللغة جزء من الثقافة.', 'La langue fait partie de la culture.'],
  ['هذا التراث يجب حمايته.', 'Ce patrimoine doit être protégé.']
], [
  ['___ is part of our identity.', ['La culture', 'Le temps', 'La circulation'], 'La culture', 'الثقافة.'],
  ['A tradition passed down:', ['coutume', 'langue', 'croyance'], 'coutume', 'العرف.'],
  ['"patrimoine" signifie:', ['تراث', 'ثقافة', 'لغة'], 'تراث', 'التراث.'],
  ['"génération" signifie:', ['جيل', 'مهرجان', 'عرف'], 'جيل', 'الجيل.']
]),

L(68, 'مفردات: الأخبار والإعلام', [
  ['Nouvelles', 'أخبار'], ['Journal', 'صحيفة'], ['Journaliste', 'صحفي'], ['Titre', 'عنوان رئيسي'],
  ['Article', 'مقال'], ['Diffusion', 'بث'], ['Chaîne', 'قناة'], ['Rapport', 'تقرير']
], [
  ['قرأت الخبر اليوم.', 'J’ai lu les nouvelles aujourd’hui.'],
  ['الصحفي يكتب مقالاً.', 'Le journaliste écrit un article.'],
  ['ما هي القناة المفضلة لديك؟', 'Quelle est ta chaîne préférée ?'],
  ['التقرير مفصل.', 'Le rapport est détaillé.']
], [
  ['The title of a news story:', ['titre', 'article', 'rapport'], 'titre', 'العنوان.'],
  ['A person who writes news:', ['journaliste', 'chauffeur', 'professeur'], 'journaliste', 'الصحفي.'],
  ['"diffusion" signifie:', ['بث', 'قراءة', 'كتابة'], 'بث', 'البث.'],
  ['"chaîne" signifie:', ['قناة', 'صحيفة', 'مقال'], 'قناة', 'القناة.']
]),

L(69, 'مفردات: المجتمع والسياسة', [
  ['Gouvernement', 'حكومة'], ['Citoyen', 'مواطن'], ['Élection', 'انتخابات'], ['Vote', 'تصويت'],
  ['Loi', 'قانون'], ['Droits', 'حقوق'], ['Société', 'مجتمع'], ['Public', 'عام']
], [
  ['الحكومة أعلنت قراراً جديداً.', 'Le gouvernement a annoncé une nouvelle décision.'],
  ['لكل مواطن حقوق.', 'Chaque citoyen a des droits.'],
  ['الانتخابات الشهر القادم.', 'L’élection est le mois prochain.'],
  ['القانون يطبق على الجميع.', 'La loi s’applique à tous.']
], [
  ['People choose leaders by ___.', ['élection', 'loi', 'société'], 'élection', 'الانتخابات.'],
  ['A member of a country:', ['citoyen', 'touriste', 'invité'], 'citoyen', 'المواطن.'],
  ['"gouvernement" signifie:', ['حكومة', 'قانون', 'مجتمع'], 'حكومة', 'الحكومة.'],
  ['"droits" signifie:', ['حقوق', 'قوانين', 'مواطنون'], 'حقوق', 'الحقوق.']
]),

L(70, 'مفردات: الطوارئ', [
  ['Urgence', 'طارئ'], ['Ambulance', 'إسعاف'], ['Pompiers', 'إطفاء'], ['Accident', 'حادث'],
  ['Blessé', 'مصاب'], ['Secours', 'إنقاذ'], ['Avertissement', 'تحذير'], ['Danger', 'خطر']
], [
  ['اتصل بالإسعاف!', 'Appelez une ambulance !'],
  ['كان هناك حادث أمس.', 'Il y a eu un accident hier.'],
  ['رجل مصاب يحتاج مساعدة.', 'Un homme blessé a besoin d’aide.'],
  ['هذا تحذير خطير.', 'C’est un avertissement sérieux.']
], [
  ['Call an ___ quickly!', ['ambulance', 'compte', 'pomme'], 'ambulance', 'الإسعاف.'],
  ['A person hurt in an accident:', ['blessé', 'secours', 'danger'], 'blessé', 'مصاب.'],
  ['"secours" signifie:', ['إنقاذ', 'خطر', 'تحذير'], 'إنقاذ', 'الإنقاذ.'],
  ['"avertissement" signifie:', ['تحذير', 'إسعاف', 'حادث'], 'تحذير', 'التحذير.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_FR_A2.push(

L(71, 'مفردات: الشرطة والأمن', [
  ['Police', 'شرطة'], ['Voleur', 'لص'], ['Voler', 'يسرق'], ['Cambriolage', 'سرقة'],
  ['Témoin', 'شاهد'], ['Suspect', 'مشتبه به'], ['Arrêter', 'يعتقل'], ['Enquêter', 'يحقق']
], [
  ['اتصل بالشرطة.', 'Appelez la police.'],
  ['اللص سرق حقيبتي.', 'Le voleur a volé mon sac.'],
  ['الشرطة تحقق في السرقة.', 'La police enquête sur le cambriolage.'],
  ['شاهد رأى الحادثة.', 'Un témoin a vu l’incident.']
], [
  ['He ___ my phone.', ['a volé', 'vole', 'volera'], 'a volé', 'الماضي = passé composé.'],
  ['The police will ___ him.', ['arrêter', 'voler', 'témoigner'], 'arrêter', 'يعتقل.'],
  ['A person who saw the crime:', ['témoin', 'voleur', 'policier'], 'témoin', 'الشاهد.'],
  ['"enquêter" signifie:', ['يحقق', 'يعتقل', 'يسرق'], 'يحقق', 'يحقق.']
]),

L(72, 'تعبيرات زمنية', [
  ['Le matin', 'في الصباح'], ['La nuit', 'في الليل'], ['La semaine dernière', 'الأسبوع الماضي'], ['L’année prochaine', 'العام القادم'],
  ['En ce moment', 'في هذه اللحظة'], ['Dans quelques jours', 'بعد أيام قليلة'], ['D’ici là', 'بحلول ذلك الحين'], ['Désormais', 'من الآن']
], [
  ['أذهب للعمل في الصباح.', 'Je vais au travail le matin.'],
  ['أقرأ في الليل.', 'Je lis la nuit.'],
  ['زارني الأسبوع الماضي.', 'Il m’a rendu visite la semaine dernière.'],
  ['سأبدأ من الآن.', 'Je commence désormais.']
], [
  ['I read ___.', ['la nuit', 'dans la nuit', 'sur la nuit'], 'la nuit', 'La nuit.'],
  ['We will meet ___ a few days.', ['dans', 'sur', 'à'], 'dans', 'Dans + فترة.'],
  ['"Désormais" signifie:', ['من الآن', 'قبل الآن', 'بعد غد'], 'من الآن', 'من الآن.'],
  ['"En ce moment" signifie:', ['في هذه اللحظة', 'مؤخراً', 'قريباً'], 'في هذه اللحظة', 'في هذه اللحظة.']
]),

L(73, 'الأرقام والقياسات', [
  ['Hauteur', 'طول'], ['Poids', 'وزن'], ['Largeur', 'عرض'], ['Profondeur', 'عمق'],
  ['Kilomètre', 'كيلومتر'], ['Kilogramme', 'كيلوجرام'], ['Litre', 'لتر'], ['Pourcentage', 'نسبة مئوية']
], [
  ['ما طولك؟', 'Quelle est ta hauteur ?'],
  ['وزني 70 كيلوجراماً.', 'Mon poids est de 70 kilogrammes.'],
  ['المسافة عشرة كيلومترات.', 'La distance est de dix kilomètres.'],
  ['عشرون بالمئة خصم.', 'Vingt pour cent de réduction.']
], [
  ['What is your ___?', ['hauteur', 'largeur', 'profondeur'], 'hauteur', 'الطول.'],
  ['We measure weight in ___.', ['kilogrammes', 'litres', 'mètres'], 'kilogrammes', 'الكيلوجرام.'],
  ['"litre" est utilisé pour:', ['les liquides', 'la longueur', 'le poids'], 'les liquides', 'السوائل.'],
  ['"pourcentage" signifie:', ['نسبة مئوية', 'طول', 'وزن'], 'نسبة مئوية', 'النسبة المئوية.']
]),

L(74, 'تكوين الكلمات: أسماء من أفعال', [
  ['Décider → Décision', 'يقرر → قرار'], ['Accepter → Acceptation', 'يقبل → قبول'], ['Améliorer → Amélioration', 'يحسن → تحسين'], ['Développer → Développement', 'يطور → تطوير'],
  ['Produire → Production', 'ينتج → إنتاج'], ['Inventer → Invention', 'يخترع → اختراع'], ['Réussir → Réussite', 'ينجح → نجاح'], ['Profiter → Profit', 'يستفيد → فائدة']
], [
  ['اتخذ قراراً مهماً.', 'Il a pris une décision importante.'],
  ['تطورت المدينة بسرعة.', 'Le développement de la ville a été rapide.'],
  ['هذا اختراع عظيم.', 'C’est une grande invention.'],
  ['نجح في الامتحان.', 'Il a réussi l’examen.']
], [
  ['He made a ___ to leave.', ['décision', 'décider', 'décidant'], 'décision', 'اسم من décider.'],
  ['The ___ of the product was successful.', ['développement', 'développer', 'développant'], 'développement', 'اسم من développer.'],
  ['"invention" vient de:', ['inventer', 'inventeur', 'inventant'], 'inventer', 'من فعل inventer.'],
  ['"réussite" vient de:', ['réussir', 'réussi', 'réussissant'], 'réussir', 'من réussir.']
]),

L(75, 'تكوين الكلمات: صفات من أسماء', [
  ['Beau → Beauté', 'جميل → جمال'], ['Dangereux → Danger', 'خطير → خطر'], ['Utile → Utilité', 'مفيد → فائدة'], ['Soigneux → Soin', 'حذر → عناية'],
  ['Sain → Santé', 'صحي → صحة'], ['Puissant → Puissance', 'قوي → قوة'], ['Réussi → Réussite', 'ناجح → نجاح'], ['Confortable → Confort', 'مريح → راحة']
], [
  ['الطقس جميل.', 'Le temps est beau.'],
  ['الطريق خطير.', 'La route est dangereuse.'],
  ['هذا الكتاب مفيد.', 'Ce livre est utile.'],
  ['هو شخص ناجح.', 'C’est une personne qui a réussi.']
], [
  ['The city is ___.', ['belle', 'beauté', 'embellir'], 'belle', 'صفة.'],
  ['Food is important for ___ living.', ['une vie saine', 'santé', 'sainement'], 'une vie saine', 'صفة.'],
  ['"utile" vient de:', ['utilité', 'utiliser', 'utilement'], 'utilité', 'من utilité.'],
  ['"confortable" signifie:', ['مريح', 'قوي', 'جميل'], 'مريح', 'مريح.']
]),

L(76, 'البادئات الشائعة (Préfixes)', [
  ['In- (incorrect)', 'غير'], ['Im- (impossible)', 'غير'], ['Dé- (défaire)', 'فك'], ['Re- (refaire)', 'إعادة'],
  ['Pré- (prévoir)', 'قبل'], ['Sur- (surcharger)', 'مفرط'], ['Sous- (sous-estimer)', 'تحت'], ['Mal- (malheureux)', 'سوء']
], [
  ['هذا غير صحيح.', 'C’est incorrect.'],
  ['هذا مستحيل.', 'C’est impossible.'],
  ['أعد قراءة الدرس.', 'Relis la leçon.'],
  ['أنا غير سعيد.', 'Je suis malheureux.']
], [
  ['The opposite of "correct":', ['incorrect', 'correct', 'correctement'], 'incorrect', 'In- نفي.'],
  ['Opposite of "possible":', ['impossible', 'possible', 'possiblement'], 'impossible', 'Im-.'],
  ['"re-" signifie:', ['إعادة', 'قبل', 'سوء'], 'إعادة', 'إعادة.'],
  ['"impossible" signifie:', ['مستحيل', 'ممكن', 'صعب'], 'مستحيل', 'مستحيل.']
]),

L(77, 'اللواحق الشائعة (Suffixes)', [
  ['-eur (chanteur)', 'فاعل'], ['-iste (artiste)', 'شخص'], ['-esse (richesse)', 'اسم'], ['-ment (mouvement)', 'اسم'],
  ['-eux (heureux)', 'صفة'], ['-able (mangeable)', 'قابل لـ'], ['-ment (lentement)', 'ظرف'], ['-tion (action)', 'اسم']
], [
  ['المغني يغني.', 'Le chanteur chante.'],
  ['الثروة مهمة.', 'La richesse est importante.'],
  ['هذا مفيد.', 'C’est utile.'],
  ['هذا غير قابل للأكل.', 'Ce n’est pas mangeable.']
], [
  ['A person who sings:', ['chanteur', 'chanter', 'chantant'], 'chanteur', '-eur.'],
  ['"richesse" est un:', ['nom', 'verbe', 'adverbe'], 'nom', '-esse اسم.'],
  ['"heureux" signifie:', ['سعيد', 'حزين', 'سريع'], 'سعيد', '-eux صفة.'],
  ['"mangeable" signifie:', ['قابل للأكل', 'غير قابل للأكل', 'سريع'], 'قابل للأكل', '-able.']
]),

L(78, 'التلازم اللفظي: faire / prendre', [
  ['Faire une décision', 'يتخذ قراراً'], ['Faire une erreur', 'يرتكب خطأ'], ['Faire de l’argent', 'يكسب مالاً'], ['Faire des progrès', 'يحرز تقدماً'],
  ['Prendre une photo', 'يلتقط صورة'], ['Prendre une pause', 'يأخذ استراحة'], ['Prendre le bus', 'يستقل باصاً'], ['Prendre soin de', 'يعتني بـ']
], [
  ['اتخذت قراراً صعباً.', 'J’ai pris une décision difficile.'],
  ['لا ترتكب خطأ.', 'Ne fais pas d’erreur.'],
  ['ألتقط صورة.', 'Je prends une photo.'],
  ['أعتنِ بنفسك.', 'Prends soin de toi.']
], [
  ['I ___ a decision.', ['ai pris', 'ai fait', 'ai eu'], 'ai pris', 'Prendre une décision.'],
  ['She ___ a mistake.', ['a fait', 'a pris', 'a eu'], 'a fait', 'Faire une erreur.'],
  ['"prendre soin de" signifie:', ['يعتني بـ', 'يترك', 'يأخذ'], 'يعتني بـ', 'يعتني بـ.'],
  ['"faire des progrès" signifie:', ['يحرز تقدماً', 'يرتكب خطأ', 'يكسب مالاً'], 'يحرز تقدماً', 'يحرز تقدماً.']
]),

L(79, 'التلازم اللفظي: avoir / être', [
  ['Avoir faim', 'جائع'], ['Avoir soif', 'عطشان'], ['Avoir raison', 'على حق'], ['Avoir tort', 'مخطئ'],
  ['Avoir besoin de', 'يحتاج إلى'], ['Avoir peur de', 'يخاف من'], ['Être en retard', 'متأخر'], ['Être d’accord', 'موافق']
], [
  ['أنا جائع.', 'J’ai faim.'],
  ['أنت على حق.', 'Tu as raison.'],
  ['أحتاج إلى المساعدة.', 'J’ai besoin d’aide.'],
  ['أنا موافق معك.', 'Je suis d’accord avec toi.']
], [
  ['I am ___.', ['affamé', 'faim', 'soif'], 'affamé', 'استخدام avoir faim.'],
  ['You are ___.', ['raison', 'droit', 'tort'], 'raison', 'Avoir raison.'],
  ['"avoir besoin de" signifie:', ['يحتاج إلى', 'يملك', 'يريد'], 'يحتاج إلى', 'يحتاج إلى.'],
  ['"être en retard" signifie:', ['متأخر', 'مبكر', 'حاضر'], 'متأخر', 'متأخر.']
]),

L(80, 'التعابير الاصطلاحية (Idiomes)', [
  ['Mordre la poussière', 'يفشل'], ['Casser les pieds', 'يزعج'], ['Coûter les yeux de la tête', 'غالٍ جداً'], ['Avoir le cafard', 'حزين'],
  ['Poser un lapin', 'يخلف الموعد'], ['Donner sa langue au chat', 'يستسلم'], ['Mettre la main à la pâte', 'يشارك في العمل'], ['Être sur la même longueur d’onde', 'متفقان']
], [
  ['هذا الامتحان سهل جداً.', 'Cet examen est du gâteau.'],
  ['هذا غالٍ جداً.', 'Ça coûte les yeux de la tête.'],
  ['أنا حزين اليوم.', 'J’ai le cafard aujourd’hui.'],
  ['إنه يزعجني.', 'Il me casse les pieds.']
], [
  ['"Coûter les yeux de la tête" signifie:', ['غالٍ جداً', 'رخيص', 'مجاني'], 'غالٍ جداً', 'غالٍ جداً.'],
  ['"Avoir le cafard" signifie:', ['حزين', 'سعيد', 'غاضب'], 'حزين', 'حزين.'],
  ['"Casser les pieds" signifie:', ['يزعج', 'يكسر', 'يهرب'], 'يزعج', 'يزعج.'],
  ['"Poser un lapin" signifie:', ['يخلف الموعد', 'يأكل أرنباً', 'يعطي'], 'يخلف الموعد', 'يخلف الموعد.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_FR_A2.push(

L(81, 'أفعال مركبة: السفر', [
  ['S’enregistrer', 'يسجل الوصول'], ['Libérer la chambre', 'يسجل المغادرة'], ['Décoller', 'تقلع الطائرة'], ['Atterrir', 'تهبط'],
  ['Monter dans', 'يركب'], ['Descendre de', 'ينزل من'], ['Partir', 'ينطلق'], ['Récupérer', 'يلتقط']
], [
  ['تقلع الطائرة في العاشرة.', 'L’avion décolle à dix heures.'],
  ['نزل من الحافلة.', 'Il est descendu du bus.'],
  ['سننطلق مبكراً غداً.', 'Nous partirons tôt demain.'],
  ['سألتقطك من المطار.', 'Je vais te récupérer à l’aéroport.']
], [
  ['The plane ___ at 9.', ['décolle', 'descend', 'récupère'], 'décolle', 'تقلع.'],
  ['She ___ the train.', ['est montée dans', 'est descendue de', 'est partie'], 'est montée dans', 'تركب.'],
  ['"récupérer" signifie:', ['يلتقط / يستقل', 'ينزل', 'يسجل'], 'يلتقط / يستقل', 'يلتقط.'],
  ['"s’enregistrer" signifie:', ['يسجل الوصول', 'يسجل المغادرة', 'يطير'], 'يسجل الوصول', 'تسجيل الوصول.']
]),

L(82, 'أفعال مركبة: الحياة اليومية', [
  ['S’entendre avec', 'يتفاهم مع'], ['S’occuper de', 'يعتني بـ'], ['Baisser', 'يرفض / يخفض'], ['Monter', 'يرفع / يحضر'],
  ['Élever', 'يربي'], ['Reporter', 'يؤجل'], ['Commencer', 'يبدأ في'], ['S’entraîner', 'يتمرن']
], [
  ['أتفاهم مع أخي.', 'Je m’entends avec mon frère.'],
  ['أعتني بأختي الصغيرة.', 'Je m’occupe de ma petite sœur.'],
  ['أجلنا الاجتماع.', 'Nous avons reporté la réunion.'],
  ['بدأت في تعلم الجيتار.', 'J’ai commencé à apprendre la guitare.']
], [
  ['I ___ with my boss.', ['m’entends', 'monte', 'descends'], 'm’entends', 'يتفاهم.'],
  ['We had to ___ the meeting.', ['reporter', 'monter', 'baisser'], 'reporter', 'يؤجل.'],
  ['"s’occuper de" signifie:', ['يعتني بـ', 'يبحث عن', 'ينظر'], 'يعتني بـ', 'يعتني بـ.'],
  ['"commencer à" signifie:', ['يبدأ في', 'يترك', 'يأخذ'], 'يبدأ في', 'يبدأ في.']
]),

L(83, 'الطلبات المهذبة', [
  ['Pourriez-vous', 'هل يمكنك'], ['Voudriez-vous', 'هل تود'], ['Puis-je', 'هل يمكنني'], ['Est-ce que je peux', 'هل يمكنني'],
  ['Je me demandais si', 'كنت أتساءل إذا'], ['S’il vous plaît', 'من فضلك'], ['Aimablement', 'بلطف'], ['Désolé de vous déranger', 'آسف على الإزعاج']
], [
  ['هل يمكنك فتح النافذة؟', 'Pourriez-vous ouvrir la fenêtre ?'],
  ['هل تمانع في إغلاق الباب؟', 'Voudriez-vous fermer la porte ?'],
  ['هل يمكنني الجلوس هنا؟', 'Puis-je m’asseoir ici ?'],
  ['كنت أتساءل إن كان بإمكانك المساعدة.', 'Je me demandais si vous pourriez m’aider.']
], [
  ['___ vous fermer la fenêtre ?', ['Pourriez', 'Êtes', 'Avez'], 'Pourriez', 'طلب مهذب.'],
  ['___ je entrer ?', ['Puis', 'Suis', 'Ai'], 'Puis', 'Puis-je.'],
  ['"Voudriez-vous" is:', ['مهذب', 'وقح', 'أمر'], 'مهذب', 'مهذب.'],
  ['"Je me demandais si" is:', ['مهذب', 'غاضب', 'أمر'], 'مهذب', 'مهذب.']
]),

L(84, 'تقديم النصيحة', [
  ['Tu devrais', 'ينبغي لك'], ['Tu dois', 'يجب عليك'], ['Il faut que', 'يجب أن'], ['Pourquoi ne pas', 'لمَ لا'],
  ['Si j’étais toi', 'لو كنت مكانك'], ['Essaie de', 'حاول أن'], ['C’est une bonne idée', 'فكرة جيدة'], ['Je te conseille', 'أنصحك']
], [
  ['ينبغي أن ترتاح.', 'Tu devrais te reposer.'],
  ['من الأفضل أن ترى الطبيب.', 'Tu ferais mieux de voir un médecin.'],
  ['لو كنت مكانك، سأعتذر.', 'Si j’étais toi, je m’excuserais.'],
  ['لمَ لا تحاول مرة أخرى؟', 'Pourquoi ne pas essayer encore une fois ?']
], [
  ['Tu ___ voir un médecin.', ['devrais', 'dois', 'fais'], 'devrais', 'نصيحة = devrais.'],
  ['Si j’___ toi, je partirais.', ['étais', 'suis', 'serai'], 'étais', 'Si j’étais toi.'],
  ['"Pourquoi ne pas" est utilisé pour:', ['النصيحة', 'السؤال', 'الرفض'], 'النصيحة', 'النصيحة.'],
  ['"Je te conseille" est suivi de:', ['infinitif', 'subjonctif', 'futur'], 'infinitif', 'Je te conseille de + infinitif.']
]),

L(85, 'التعبير عن الرأي', [
  ['À mon avis', 'في رأيي'], ['Je pense que', 'أعتقد أن'], ['Je crois que', 'أؤمن أن'], ['Personnellement', 'شخصياً'],
  ['À ma connaissance', 'حسب علمي'], ['De mon point de vue', 'من وجهة نظري'], ['Il me semble que', 'يبدو لي'], ['Je suis sûr', 'أنا متأكد']
], [
  ['في رأيي، هذا أفضل.', 'À mon avis, c’est mieux.'],
  ['أعتقد أنك على حق.', 'Je pense que tu as raison.'],
  ['شخصياً، لا أوافق.', 'Personnellement, je ne suis pas d’accord.'],
  ['من وجهة نظري، إنه خيار جيد.', 'De mon point de vue, c’est un bon choix.']
], [
  ['___ mon avis, c’est bon.', ['À', 'En', 'De'], 'À', 'À mon avis.'],
  ['Je ___ que tu as raison.', ['pense', 'pensée', 'pensant'], 'pense', 'Je pense que.'],
  ['"Personnellement" signifie:', ['شخصياً', 'رسمياً', 'علنياً'], 'شخصياً', 'شخصياً.'],
  ['"de mon point de vue" signifie:', ['من وجهة نظري', 'من أجلي', 'ضدي'], 'من وجهة نظري', 'من وجهة نظري.']
]),

L(86, 'الموافقة والاختلاف', [
  ['Je suis d’accord', 'أوافق'], ['Je ne suis pas d’accord', 'لا أوافق'], ['Tu as raison', 'أنت على حق'], ['Je ne pense pas', 'لا أعتقد'],
  ['C’est vrai', 'هذا صحيح'], ['Je comprends ton point de vue', 'أفهم وجهة نظرك'], ['Je crains que non', 'أخشى لا'], ['Exactement', 'بالضبط']
], [
  ['أوافق معك.', 'Je suis d’accord avec toi.'],
  ['لا أوافق.', 'Je ne suis pas d’accord.'],
  ['أنت على حق تماماً.', 'Tu as tout à fait raison.'],
  ['أخشى أنني لا أوافق.', 'Je crains d’être en désaccord.']
], [
  ['Je ___ d’accord avec toi.', ['suis', 'ai', 'es'], 'suis', 'أوافق.'],
  ['C’est ___ vrai.', ['tout à fait', 'absolument', 'exactement'], 'tout à fait', 'Tout à fait vrai.'],
  ['Pour exprimer le désaccord:', ['Je ne pense pas', 'Exactement', 'C’est vrai'], 'Je ne pense pas', 'لا أعتقد.'],
  ['"Je comprends ton point de vue" signifie:', ['أفهم وجهة نظرك', 'أوافق', 'لا أوافق'], 'أفهم وجهة نظرك', 'أفهم وجهة نظرك.']
]),

L(87, 'تقديم الاقتراحات', [
  ['Allons', 'دعنا'], ['Et si', 'ما رأيك بـ'], ['Que dirais-tu de', 'ماذا تقول في'], ['Pourquoi ne pas', 'لمَ لا'],
  ['On pourrait', 'يمكننا'], ['Je propose', 'أقترح'], ['Ça te dit', 'ما رأيك'], ['Ça a l’air', 'يبدو']
], [
  ['دعنا نخرج الليلة.', 'Allons au cinéma ce soir.'],
  ['ما رأيك في فيلم؟', 'Et si on allait voir un film ?'],
  ['لمَ لا نأكل هنا؟', 'Pourquoi ne pas manger ici ?'],
  ['يبدو ذلك جيداً.', 'Ça a l’air bien.']
], [
  ['___ au parc.', ['Allons', 'Va', 'Vas'], 'Allons', 'Allons = دعنا.'],
  ['___ un café ?', ['Et si on prenait', 'Si on prend', 'Et si prend'], 'Et si on prenait', 'Et si + imparfait.'],
  ['"Que dirais-tu de" est suivi de:', ['infinitif', 'subjonctif', 'futur'], 'infinitif', 'De + infinitif.'],
  ['"Ça a l’air" est suivi de:', ['adjectif', 'adverbe', 'verbe'], 'adjectif', 'Ça a l’air + adj.']
]),

L(88, 'التسوق والشكاوى', [
  ['Se plaindre', 'يشتكي'], ['Défectueux', 'معيب'], ['Remboursement', 'استرداد'], ['Échange', 'استبدال'],
  ['Garantie', 'ضمان'], ['Responsable', 'مسؤول'], ['Désolé pour le dérangement', 'آسف على الإزعاج'], ['Résoudre', 'يحل']
], [
  ['أريد أن أشتكي.', 'Je voudrais me plaindre.'],
  ['هذا المنتج معيب.', 'Ce produit est défectueux.'],
  ['أريد استرداد أموالي.', 'Je veux un remboursement.'],
  ['هل يمكنني استبداله؟', 'Puis-je l’échanger ?']
], [
  ['This product is ___.', ['défectueux', 'sain', 'utile'], 'défectueux', 'معيب.'],
  ['I want a ___.', ['remboursement', 'menu', 'clé'], 'remboursement', 'استرداد.'],
  ['"garantie" signifie:', ['ضمان', 'فاتورة', 'خصم'], 'ضمان', 'ضمان.'],
  ['"se plaindre" signifie:', ['يشتكي', 'يشتري', 'يبيع'], 'يشتكي', 'يشتكي.']
]),

L(89, 'المحادثات الهاتفية المتقدمة', [
  ['Parler à', 'يتحدث إلى'], ['Patienter', 'انتظر'], ['Laisser un message', 'يترك رسالة'], ['Rappeler', 'يعاود الاتصال'],
  ['La ligne est occupée', 'الخط مشغول'], ['Mauvais numéro', 'رقم خطأ'], ['Sonner', 'يرن'], ['Coupure', 'انقطاع']
], [
  ['هل يمكنني التحدث إلى أحمد؟', 'Puis-je parler à Ahmed ?'],
  ['انتظر لحظة من فضلك.', 'Patientez un moment, s’il vous plaît.'],
  ['سأعاود الاتصال لاحقاً.', 'Je vais rappeler plus tard.'],
  ['الخط مشغول.', 'La ligne est occupée.']
], [
  ['Can I ___ to Ali?', ['parler', 'dire', 'raconter'], 'parler', 'Parler à.'],
  ['I will ___ back later.', ['rappeler', 'téléphoner', 'patienter'], 'rappeler', 'Rappeler.'],
  ['"la ligne est occupée" signifie:', ['الخط مشغول', 'الخط مقطوع', 'الخط خاطئ'], 'الخط مشغول', 'مشغول.'],
  ['"mauvais numéro" signifie:', ['رقم خطأ', 'الرقم صحيح', 'مكالمة'], 'رقم خطأ', 'رقم خطأ.']
]),

L(90, 'التعابير مع الأفعال', [
  ['C’est dommage', 'من المؤسف'], ['Ça vaut la peine', 'يستحق العناء'], ['Ça dépend', 'يعتمد'], ['Ça ne fait rien', 'لا يهم'],
  ['Ça m’est égal', 'لا يهمني'], ['Ça me plaît', 'يعجبني'], ['Ça me dérange', 'يزعجني'], ['Ça vaut mieux', 'من الأفضل']
], [
  ['من المؤسف أنك لن تأتي.', 'C’est dommage que tu ne viennes pas.'],
  ['يستحق العناء.', 'Ça vaut la peine.'],
  ['يعتمد على الجو.', 'Ça dépend du temps.'],
  ['لا يهمني.', 'Ça m’est égal.']
], [
  ['___ dommage que tu partes.', ['C’est', 'Il est', 'Ça'], 'C’est', 'C’est dommage.'],
  ['___ la peine d’essayer.', ['Ça vaut', 'Ça fait', 'Ça est'], 'Ça vaut', 'Ça vaut la peine.'],
  ['"Ça m’est égal" signifie:', ['لا يهمني', 'يعجبني', 'يزعجني'], 'لا يهمني', 'لا يهمني.'],
  ['"Ça me dérange" signifie:', ['يزعجني', 'يعجبني', 'يساعدني'], 'يزعجني', 'يزعجني.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_FR_A2.push(

L(91, 'التعابير الاصطلاحية 2', [
  ['Avoir le coup de foudre', 'حب من أول نظرة'], ['Être fauché', 'مفلس'], ['Mettre les voiles', 'يهرب'], ['Tourner autour du pot', 'يلف ويدور'],
  ['Faire la grasse matinée', 'ينام متأخراً'], ['Avoir du pain sur la planche', 'لديه عمل كثير'], ['Casser du sucre sur le dos', 'يغتاب'], ['Prendre son courage à deux mains', 'يتشجع']
], [
  ['وقع في الحب من أول نظرة.', 'Il a eu le coup de foudre.'],
  ['أنا مفلس هذا الشهر.', 'Je suis fauché ce mois-ci.'],
  ['لا تلف ودر، قل الحقيقة.', 'Ne tourne pas autour du pot, dis la vérité.'],
  ['أحب أن أنام متأخراً في العطلة.', 'J’aime faire la grasse matinée le week-end.']
], [
  ['"Avoir le coup de foudre" signifie:', ['حب من أول نظرة', 'غضب شديد', 'خوف'], 'حب من أول نظرة', 'حب من أول نظرة.'],
  ['"Être fauché" signifie:', ['مفلس', 'غني', 'سعيد'], 'مفلس', 'مفلس.'],
  ['"Tourner autour du pot" signifie:', ['يلف ويدور', 'يطبخ', 'يستعجل'], 'يلف ويدور', 'يلف ويدور.'],
  ['"Avoir du pain sur la planche" signifie:', ['لديه عمل كثير', 'جائع', 'خباز'], 'لديه عمل كثير', 'عمل كثير.']
]),

L(92, 'أفعال ذات أحرف جر مختلفة', [
  ['Penser à', 'يفكر في'], ['Penser de', 'يرى في'], ['Parler à', 'يتحدث إلى'], ['Parler de', 'يتحدث عن'],
  ['S’occuper de', 'يعتني بـ'], ['S’intéresser à', 'يهتم بـ'], ['S’habituer à', 'يعتاد على'], ['Se souvenir de', 'يتذكر']
], [
  ['أفكر فيك.', 'Je pense à toi.'],
  ['ماذا تعتقد عن الفيلم؟', 'Que penses-tu du film ?'],
  ['أتحدث عن الكتاب.', 'Je parle du livre.'],
  ['أتذكر طفولتي.', 'Je me souviens de mon enfance.']
], [
  ['Je pense ___ toi.', ['à', 'de', 'pour'], 'à', 'Penser à.'],
  ['Je parle ___ film.', ['du', 'au', 'sur'], 'du', 'Parler de.'],
  ['"se souvenir de" signifie:', ['يتذكر', 'ينسى', 'يعرف'], 'يتذكر', 'يتذكر.'],
  ['"s’intéresser à" signifie:', ['يهتم بـ', 'يحب', 'يكره'], 'يهتم بـ', 'يهتم بـ.']
]),

L(93, 'الأفعال مع المصدر', [
  ['Essayer de', 'يحاول أن'], ['Arrêter de', 'يتوقف عن'], ['Continuer à', 'يستمر في'], ['Finir par', 'ينتهي بـ'],
  ['Accepter de', 'يوافق على'], ['Refuser de', 'يرفض أن'], ['Oublier de', 'ينسى أن'], ['Réussir à', 'ينجح في']
], [
  ['حاولت أن أفهم.', 'J’ai essayé de comprendre.'],
  ['توقف عن التدخين.', 'Il a arrêté de fumer.'],
  ['استمر في الحديث.', 'Il a continué à parler.'],
  ['نجح في الامتحان.', 'Il a réussi à passer l’examen.']
], [
  ['J’ai essayé ___ comprendre.', ['de', 'à', 'pour'], 'de', 'Essayer de.'],
  ['Il a arrêté ___ fumer.', ['de', 'à', 'pour'], 'de', 'Arrêter de.'],
  ['"réussir à" signifie:', ['ينجح في', 'يفشل في', 'يحاول'], 'ينجح في', 'ينجح في.'],
  ['"oublier de" signifie:', ['ينسى أن', 'يتذكر', 'يفعل'], 'ينسى أن', 'ينسى أن.']
]),

L(94, 'التعبيرات مع avoir', [
  ['Avoir l’air', 'يبدو'], ['Avoir envie de', 'يرغب في'], ['Avoir honte', 'يخجل'], ['Avoir de la chance', 'محظوظ'],
  ['Avoir le temps', 'لديه وقت'], ['Avoir mal à', 'يؤلمه'], ['Avoir peur', 'يخاف'], ['Avoir raison', 'على حق']
], [
  ['يبدو سعيداً.', 'Il a l’air heureux.'],
  ['أرغب في السفر.', 'J’ai envie de voyager.'],
  ['لدي صداع.', 'J’ai mal à la tête.'],
  ['أنت محظوظ.', 'Tu as de la chance.']
], [
  ['Il ___ l’air heureux.', ['a', 'est', 'fait'], 'a', 'Avoir l’air.'],
  ['J’ai envie ___ partir.', ['de', 'à', 'pour'], 'de', 'Avoir envie de.'],
  ['"avoir mal à" signifie:', ['يؤلمه', 'مريض', 'ضعيف'], 'يؤلمه', 'يؤلمه.'],
  ['"avoir de la chance" signifie:', ['محظوظ', 'سيئ الحظ', 'غريب'], 'محظوظ', 'محظوظ.']
]),

L(95, 'التعبيرات مع être', [
  ['Être en train de', 'يفعل الآن'], ['Être sur le point de', 'على وشك'], ['Être en retard', 'متأخر'], ['Être à l’heure', 'في الموعد'],
  ['Être d’accord', 'موافق'], ['Être en forme', 'بصحة جيدة'], ['Être à la mode', 'على الموضة'], ['Être fier de', 'فخور بـ']
], [
  ['أنا أقرأ الآن.', 'Je suis en train de lire.'],
  ['هو على وشك الوصول.', 'Il est sur le point d’arriver.'],
  ['أنا متأخر.', 'Je suis en retard.'],
  ['أنا فخور بك.', 'Je suis fier de toi.']
], [
  ['Je ___ en train de lire.', ['suis', 'ai', 'fais'], 'suis', 'Être en train de.'],
  ['Il est ___ le point de partir.', ['sur', 'dans', 'à'], 'sur', 'Sur le point de.'],
  ['"être à l’heure" signifie:', ['في الموعد', 'متأخر', 'مبكر'], 'في الموعد', 'في الموعد.'],
  ['"être en forme" signifie:', ['بصحة جيدة', 'مريض', 'متعب'], 'بصحة جيدة', 'بصحة جيدة.']
]),

L(96, 'التعبيرات مع faire', [
  ['Faire beau', 'الجو جميل'], ['Faire froid', 'الجو بارد'], ['Faire chaud', 'الجو حار'], ['Faire du vent', 'عاصف'],
  ['Faire de son mieux', 'يفعل قصارى جهده'], ['Faire semblant', 'يتظاهر'], ['Faire la queue', 'يقف في الصف'], ['Faire une promenade', 'يتمشى']
], [
  ['الجو جميل اليوم.', 'Il fait beau aujourd’hui.'],
  ['الجو بارد في الشتاء.', 'Il fait froid en hiver.'],
  ['أفعل قصارى جهدي.', 'Je fais de mon mieux.'],
  ['تظاهر بالنوم.', 'Il a fait semblant de dormir.']
], [
  ['Il ___ beau aujourd’hui.', ['fait', 'est', 'a'], 'fait', 'Faire beau.'],
  ['Je ___ de mon mieux.', ['fais', 'suis', 'ai'], 'fais', 'Faire de son mieux.'],
  ['"faire la queue" signifie:', ['يقف في الصف', 'يستعجل', 'يخرج'], 'يقف في الصف', 'يقف في الصف.'],
  ['"faire semblant" signifie:', ['يتظاهر', 'يحاول', 'يكذب'], 'يتظاهر', 'يتظاهر.']
]),

L(97, 'التعبيرات مع prendre', [
  ['Prendre froid', 'يصاب بالبرد'], ['Prendre son temps', 'يأخذ وقته'], ['Prendre une décision', 'يتخذ قراراً'], ['Prendre le petit-déjeuner', 'يتناول الإفطار'],
  ['Prendre un rendez-vous', 'يحدد موعداً'], ['Prendre des notes', 'يدون ملاحظات'], ['Prendre part à', 'يشارك في'], ['Prendre congé', 'يأخذ إجازة']
], [
  ['خذ وقتك.', 'Prends ton temps.'],
  ['اتخذت قراراً مهماً.', 'J’ai pris une décision importante.'],
  ['أتناول الإفطار في السابعة.', 'Je prends le petit-déjeuner à sept heures.'],
  ['دون ملاحظات أثناء الدرس.', 'Il a pris des notes pendant le cours.']
], [
  ['___ ton temps.', ['Prends', 'Prend', 'Prenne'], 'Prends', 'Prendre son temps.'],
  ['Je ___ une décision.', ['prends', 'prend', 'prenne'], 'prends', 'Prendre une décision.'],
  ['"prendre des notes" signifie:', ['يدون ملاحظات', 'يكتب رسالة', 'يقرأ'], 'يدون ملاحظات', 'يدون ملاحظات.'],
  ['"prendre part à" signifie:', ['يشارك في', 'يتخلى', 'يأخذ'], 'يشارك في', 'يشارك في.']
]),

L(98, 'الأفعال ذات معانٍ متعددة', [
  ['Tenir', 'يمسك / يدير'], ['Tenir à', 'يتمسك بـ'], ['Tenir de', 'يشبه'], ['Passer', 'يمر / يقضي'],
  ['Passer un examen', 'يجتاز اختباراً'], ['Passer du temps', 'يقضي وقتاً'], ['Rendre', 'يعيد / يجعل'], ['Rendre visite', 'يزور']
], [
  ['أمسك بيدي.', 'Tiens ma main.'],
  ['أتمسك برأيي.', 'Je tiens à mon avis.'],
  ['أزور جدتي.', 'Je rends visite à ma grand-mère.'],
  ['أجتاز الاختبار غداً.', 'Je passe un examen demain.']
], [
  ['Je ___ visite à ma grand-mère.', ['rends', 'passe', 'tiens'], 'rends', 'Rendre visite.'],
  ['Il ___ un examen demain.', ['passe', 'rend', 'tient'], 'passe', 'Passer un examen.'],
  ['"tenir à" signifie:', ['يتمسك بـ', 'يمسك', 'يشبه'], 'يتمسك بـ', 'يتمسك بـ.'],
  ['"tenir de" signifie:', ['يشبه', 'يمسك', 'يملك'], 'يشبه', 'يشبه.']
]),

L(99, 'الكلام غير المباشر', [
  ['Il a dit que', 'قال إن'], ['Elle a dit que', 'قالت إن'], ['Il a demandé si', 'سأل إذا'], ['Il a demandé où', 'سأل أين'],
  ['Il a dit de', 'قال أن'], ['Il a promis de', 'وعد أن'], ['Il a répondu que', 'أجاب أن'], ['Il a expliqué que', 'شرح أن']
], [
  ['قال إنه متعب.', 'Il a dit qu’il était fatigué.'],
  ['سألني إذا كنت أعرف.', 'Il m’a demandé si je connaissais.'],
  ['سألني أين أسكن.', 'Il m’a demandé où j’habitais.'],
  ['وعد بأن يأتي.', 'Il a promis de venir.']
], [
  ['Il a dit qu’il ___ fatigué.', ['était', 'est', 'sera'], 'était', 'الكلام غير المباشر: imparfait.'],
  ['Il m’a demandé ___ j’habitais.', ['où', 'qui', 'quoi'], 'où', 'Où = أين.'],
  ['"Il a dit de" est suivi de:', ['infinitif', 'subjonctif', 'indicatif'], 'infinitif', 'De + infinitif.'],
  ['"Il a demandé si" signifie:', ['سأل إذا', 'قال إن', 'أجاب'], 'سأل إذا', 'سأل إذا.']
]),

L(100, 'مراجعة نهائية شاملة A2', [
  ['Expérience', 'خبرة'], ['Améliorer', 'يحسن'], ['Réussir', 'يحقق'], ['Opportunité', 'فرصة'],
  ['Défi', 'تحدٍ'], ['Confiant', 'واثق'], ['Succès', 'نجاح'], ['Voyage', 'رحلة']
], [
  ['تعلمت من تجربتي.', 'J’ai appris de mon expérience.'],
  ['أريد تحسين لغتي.', 'Je veux améliorer ma langue.'],
  ['هذه فرصة رائعة.', 'C’est une belle opportunité.'],
  ['التحديات تجعلنا أقوى.', 'Les défis nous rendent plus forts.']
], [
  ['Je veux ___ mon français.', ['améliorer', 'amélioration', 'améliorant'], 'améliorer', 'فعل = améliorer.'],
  ['C’est une belle ___.', ['opportunité', 'confiant', 'voyage'], 'opportunité', 'فرصة.'],
  ['"succès" signifie:', ['نجاح', 'فشل', 'تحدٍ'], 'نجاح', 'النجاح.'],
  ['"confiant" signifie:', ['واثق', 'خائف', 'حزين'], 'واثق', 'واثق.']
])

);

/* ===== فحص السلامة ===== */
(function validateFrA2() {
  const lessons = window.LESSONS_FR_A2;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'fr-a2-' + String(index + 1).padStart(3, '0');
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
    console.error('FR A2 validation errors:', errors);
  } else {
    console.log('FR A2 loaded successfully: 100 lessons.');
  }
})();

})();