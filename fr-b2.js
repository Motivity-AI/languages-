(function () {
'use strict';

window.LESSONS_FR_B2 = [];

const L = (n, t, w, s, c) => ({
  id: 'fr-b2-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_FR_B2.push(

L(1, 'Les conditionnels mixtes', [
  ['Si j’avais su', 'لو كنت قد عرفت'], ['J’aurais fait', 'كنت سأفعل'], ['J’étais', 'كنت'], ['J’aurais été', 'كنت سأكون'],
  ['Le passé', 'الماضي'], ['Le présent', 'الحاضر'], ['L’hypothèse', 'الفرضية'], ['Le regret', 'الندم']
], [
  ['لو درست، لكنت في الجامعة الآن.', 'Si j’avais étudié, je serais à l’université maintenant.'],
  ['لو كنت غنياً، لسافرت العام الماضي.', 'Si j’étais riche, j’aurais voyagé l’an dernier.'],
  ['لو عرفت، لما رحلت.', 'Si elle avait su, elle ne serait pas partie.'],
  ['لو كان عندنا وقت، لكنا ذهبنا.', 'Si nous avions eu le temps, nous serions allés.']
], [
  ['Si j’avais étudié, je ___ à l’université maintenant.', ['serais', 'serai', 'suis'], 'serais', 'نتيجة حاضرة = conditionnel présent.'],
  ['Si j’étais riche, j’___ voyagé l’an dernier.', ['aurais', 'ai', 'aurai'], 'aurais', 'نتيجة ماضية = conditionnel passé.'],
  ['Les conditionnels mixtes combinent :', ['le passé et le présent', 'le présent et le futur', 'le passé et le futur'], 'le passé et le présent', 'يمزجون الأزمنة.'],
  ['« Si + plus-que-parfait » exprime :', ['un irréel du passé', 'une certitude', 'un futur'], 'un irréel du passé', 'ماضٍ افتراضي.']
]),

L(2, 'L’hypothèse avec « au cas où »', [
  ['Au cas où', 'في حال'], ['Conditionnel', 'الشرط'], ['Éventualité', 'احتمال'], ['Prévoir', 'يتوقع'],
  ['Parapluie', 'مظلة'], ['Assurance', 'تأمين'], ['Retard', 'تأخير'], ['Précaution', 'احتياط']
], [
  ['خذ مظلة في حال أمطرت.', 'Prends un parapluie au cas où il pleuvrait.'],
  ['سأتصل بك في حال تأخرت.', 'Je t’appellerai au cas où je serais en retard.'],
  ['احتفظ بالنسخة في حال فقدت الأصل.', 'Garde une copie au cas où tu perdrais l’original.'],
  ['سآخذ تأميناً في حال حدث حادث.', 'Je prendrai une assurance au cas où il y aurait un accident.']
], [
  ['Prends un parapluie au cas où il ___', ['pleuvrait', 'pleut', 'pleuvra'], 'pleuvrait', 'Au cas où + conditionnel.'],
  ['« au cas où » is followed by :', ['le conditionnel', 'le présent', 'le futur'], 'le conditionnel', 'يليه الشرط.'],
  ['« au cas où » means :', ['في حال', 'إذا', 'لكي'], 'في حال', 'في حال.'],
  ['Je t’appellerai ___ je serais en retard.', ['au cas où', 'si', 'bien que'], 'au cas où', 'Au cas où + conditionnel.']
]),

L(3, '« Pourvu que » + subjonctif', [
  ['Pourvu que', 'بشرط أن'], ['Subjonctif', 'الشرط (صيغة)'], ['Espoir', 'أمل'], ['Souhait', 'رغبة'],
  ['Réussir', 'ينجح'], ['Santé', 'صحة'], ['Condition', 'شرط'], ['Avenir', 'مستقبل']
], [
  ['بشرط أن تنجح!', 'Pourvu que tu réussisses !'],
  ['بشرط أن يكون بصحة جيدة.', 'Pourvu qu’il soit en bonne santé.'],
  ['سآتي بشرط ألا تتأخر.', 'Je viendrai pourvu que tu ne sois pas en retard.'],
  ['بشرط أن يساعدنا الجميع.', 'Pourvu que tout le monde nous aide.']
], [
  ['Pourvu que tu ___ !', ['réussisses', 'réussis', 'réussiras'], 'réussisses', 'Subjonctif بعد pourvu que.'],
  ['« pourvu que » is followed by :', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['« pourvu que » expresses :', ['un souhait / une condition', 'une cause', 'une conséquence'], 'un souhait / une condition', 'رغبة/شرط.'],
  ['Pourvu qu’il ___ en bonne santé.', ['soit', 'est', 'sera'], 'soit', 'Subjonctif من être.']
]),

L(4, '« À condition que » + subjonctif', [
  ['À condition que', 'بشرط أن'], ['Subjonctif', 'الشرط (صيغة)'], ['Acceptation', 'قبول'], ['Accord', 'اتفاق'],
  ['Négociation', 'تفاوض'], ['Garantie', 'ضمان'], ['Exception', 'استثناء'], ['Nécessité', 'ضرورة']
], [
  ['أوافق بشرط أن تشرح.', 'J’accepte à condition que tu expliques.'],
  ['سأذهب بشرط ألا نتأخر.', 'J’irai à condition que nous ne soyons pas en retard.'],
  ['سنوقع بشرط أن نقرأ العقد.', 'Nous signerons à condition que nous lisions le contrat.'],
  ['سأدفع بشرط أن أحصل على إيصال.', 'Je paierai à condition que j’obtienne un reçu.']
], [
  ['J’accepte à condition que tu ___', ['expliques', 'expliques pas', 'expliqueras'], 'expliques', 'Subjonctif.'],
  ['« à condition que » is followed by :', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['« à condition que » means :', ['بشرط أن', 'لكي', 'لأن'], 'بشرط أن', 'بشرط أن.'],
  ['Nous signerons à condition que nous ___ le contrat.', ['lisions', 'lisons', 'lirons'], 'lisions', 'Subjonctif.']
]),

L(5, 'Le troisième conditionnel (Si + plus-que-parfait)', [
  ['Si j’avais', 'لو كنت قد'], ['J’aurais', 'كنت سـ'], ['Le regret', 'الندم'], ['Le passé', 'الماضي'],
  ['Ne pas avoir', 'لم يكن'], ['Réussir', 'ينجح'], ['S’excuser', 'يعتذر'], ['Réagir', 'يتفاعل']
], [
  ['لو درست أكثر، لنجحت.', 'Si j’avais étudié plus, j’aurais réussi.'],
  ['لو عرفت، لكنت اعتذرت.', 'Si j’avais su, je me serais excusé.'],
  ['لو لم نتأخر، لما فاتنا القطار.', 'Si nous n’avions pas été en retard, nous n’aurions pas raté le train.'],
  ['لو كان عندي وقت، لكنت ذهبت.', 'Si j’avais eu le temps, je serais allé.']
], [
  ['Si j’avais étudié plus, j’___ réussi.', ['aurais', 'ai', 'aurai'], 'aurais', 'النتيجة: conditionnel passé.'],
  ['Si j’avais su, je ___ excusé.', ['me serais', 'me suis', 'me serai'], 'me serais', 'الفعل الانعكاسي في conditionnel passé.'],
  ['Third conditional describes :', ['un irréel du passé', 'le présent', 'le futur'], 'un irréel du passé', 'ماضٍ افتراضي.'],
  ['Si + plus-que-parfait →', ['conditionnel passé', 'conditionnel présent', 'futur'], 'conditionnel passé', 'النتيجة الصحيحة.']
]),

L(6, 'L’inversion dans les questions formelles', [
  ['Avez-vous', 'هل لديكم'], ['Puis-je', 'هل يمكنني'], ['Êtes-vous', 'هل أنتم'], ['A-t-il', 'هل لديه'],
  ['Formel', 'رسمي'], ['Langue soutenue', 'لغة فصحى'], ['Trait d’union', 'شرطة'], ['Sujet', 'فاعل']
], [
  ['هل تتحدث الإنجليزية؟', 'Parlez-vous anglais ?'],
  ['هل يمكنني الدخول؟', 'Puis-je entrer ?'],
  ['هل لديك وقت؟', 'Avez-vous le temps ?'],
  ['هل هي معلمة؟', 'Est-elle professeur ?']
], [
  ['هل تتحدث الإنجليزية؟', '___-vous anglais ?', ['Parlez', 'Parle', 'Parlez-vous'], 'Parlez', 'Inversion: Parlez-vous ?'],
  ['هل يمكنني الدخول؟', '___-je entrer ?', ['Puis', 'Peux', 'Puis-je'], 'Puis', 'Inversion: Puis-je ?'],
  ['Inversion uses :', ['un trait d’union', 'un point-virgule', 'un point'], 'un trait d’union', 'شرطة بين الفعل والفاعل.'],
  ['Inversion is used in :', ['la langue soutenue', 'la langue familière', 'le langage SMS'], 'la langue soutenue', 'في اللغة الفصحى.']
]),

L(7, 'L’inversion après adverbes négatifs', [
  ['À peine', 'بالكاد'], ['Rarement', 'نادراً'], ['Jamais', 'أبداً'], ['Nulle part', 'في أي مكان'],
  ['En aucun cas', 'لا بأي حال'], ['Tout au plus', 'على الأكثر'], ['Du moins', 'على الأقل'], ['Inversion', 'قلب']
], [
  ['نادراً ما أذهب إلى هناك.', 'Rarement vais-je là-bas.'],
  ['بالكاد وصل حتى رنّ الهاتف.', 'À peine était-il arrivé que le téléphone a sonné.'],
  ['لم أرَ شيئاً كهذا من قبل.', 'Jamais je n’ai vu une telle chose.'],
  ['لا بأي حال يمكنني قبول ذلك.', 'En aucun cas je ne peux accepter cela.']
], [
  ['Rarement ___ là-bas.', ['vais-je', 'je vais', 'je vais pas'], 'vais-je', 'Inversion après Rarement.'],
  ['À peine ___ arrivé que le téléphone a sonné.', ['était-il', 'il était', 'était'], 'était-il', 'Inversion après À peine.'],
  ['Inversion is used after :', ['les adverbes négatifs en tête de phrase', 'les adverbes positifs', 'les noms'], 'les adverbes négatifs en tête de phrase', 'بعد الظروف المنفية.'],
  ['« En aucun cas » means :', ['لا بأي حال', 'دائماً', 'أحياناً'], 'لا بأي حال', 'لا بأي حال.']
]),

L(8, 'Le subjonctif présent : formation', [
  ['Que je fasse', 'أن أفعل'], ['Que tu ailles', 'أن تذهب'], ['Qu’il soit', 'أن يكون'], ['Que nous ayons', 'أن نملك'],
  ['Que vous veniez', 'أن تأتوا'], ['Qu’ils puissent', 'أن يستطيعوا'], ['Base verbale', 'الجذر'], ['Irréguliers', 'الشواذ']
], [
  ['أريد أن تذهب.', 'Je veux que tu ailles.'],
  ['يجب أن نكون في الموعد.', 'Il faut que nous soyons à l’heure.'],
  ['أتمنى أن تأتي.', 'Je souhaite que tu viennes.'],
  ['أريدهم أن يستطيعوا المساعدة.', 'Je veux qu’ils puissent aider.']
], [
  ['Il faut que je ___', ['fasse', 'fais', 'ferai'], 'fasse', 'Subjonctif من faire.'],
  ['Je veux que tu ___', ['ailles', 'vas', 'iras'], 'ailles', 'Subjonctif من aller.'],
  ['Subjonctif of « être » (je) :', ['que je sois', 'que je suis', 'que je serai'], 'que je sois', 'Subjonctif irrégulier.'],
  ['Subjonctif is generally formed from :', ['ils au présent + -e/-es/-e/-ions/-iez/-ent', 'l’infinitif', 'le futur'], 'ils au présent + -e/-es/-e/-ions/-iez/-ent', 'القاعدة العامة.']
]),

L(9, 'Le subjonctif après les verbes de volonté et de sentiment', [
  ['Vouloir que', 'يريد أن'], ['Souhaiter que', 'يتمنى أن'], ['Regretter que', 'يأسف أن'], ['Craindre que', 'يخاف أن'],
  ['Être content que', 'يسعد أن'], ['Être triste que', 'يحزن أن'], ['Avoir peur que', 'يخاف أن'], ['Douter que', 'يشك في']
], [
  ['أريد أن تأتي.', 'Je veux que tu viennes.'],
  ['أخاف أن يتأخر.', 'Je crains qu’il soit en retard.'],
  ['يسعدني أن تنجح.', 'Je suis content que tu réussisses.'],
  ['أشك في أنه يعرف.', 'Je doute qu’il sache.']
], [
  ['Je veux que tu ___', ['viennes', 'viens', 'viendras'], 'viennes', 'Subjonctif.'],
  ['Je crains qu’il ___ en retard.', ['soit', 'est', 'sera'], 'soit', 'Subjonctif.'],
  ['After verbs of will/emotion we use :', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['Je doute qu’il ___', ['sache', 'sait', 'saura'], 'sache', 'Subjonctif من savoir.']
]),

L(10, 'Le subjonctif passé', [
  ['Que j’aie fait', 'أن أكون قد فعلت'], ['Que tu sois venu', 'أن تكون قد جئت'], ['Qu’il ait fini', 'أن يكون قد انتهى'], ['Que nous ayons vu', 'أن نكون قد رأينا'],
  ['Le passé', 'الماضي'], ['Avoir / être + p.p.', 'avoir/être + التصريف الثالث'], ['Il faut que', 'يجب أن'], ['Bien que', 'رغم أن']
], [
  ['يجب أن تكون قد انتهيت.', 'Il faut que tu aies fini.'],
  ['رغم أنه جاء متأخراً.', 'Bien qu’il soit venu en retard.'],
  ['أأسف لأنني أخطأت.', 'Je regrette que j’aie fait une erreur.'],
  ['أتمنى أن يكون قد نجح.', 'Je souhaite qu’il ait réussi.']
], [
  ['Il faut que tu ___ fini.', ['aies', 'as', 'auras'], 'aies', 'Subjonctif passé: avoir au subjonctif + p.p.'],
  ['Bien qu’il ___ venu en retard.', ['soit', 'est', 'sera'], 'soit', 'Subjonctif passé: être au subjonctif + p.p.'],
  ['Subjonctif passé structure :', ['avoir/être au subjonctif + participe passé', 'avoir + infinitif', 'être + infinitif'], 'avoir/être au subjonctif + participe passé', 'التركيب الصحيح.'],
  ['Subjonctif passé exprime :', ['une action antérieure', 'une action future', 'une action présente'], 'une action antérieure', 'حدث أسبق.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_FR_B2.push(

L(11, 'Le subjonctif après « bien que » et « quoique »', [
  ['Bien que', 'رغم أن'], ['Quoique', 'رغم أن'], ['Concession', 'تنازل'], ['Opposition', 'تضاد'],
  ['Subjonctif', 'الشرط (صيغة)'], ['Différence', 'اختلاف'], ['Néanmoins', 'ومع ذلك'], ['Malgré', 'رغم']
], [
  ['رغم أنه متعب، يعمل.', 'Bien qu’il soit fatigué, il travaille.'],
  ['رغم أن الجو بارد، خرج.', 'Quoiqu’il fasse froid, il est sorti.'],
  ['رغم أنها صغيرة، فهي ذكية.', 'Bien qu’elle soit jeune, elle est intelligente.'],
  ['رغم الصعوبات، نجحنا.', 'Bien que ce soit difficile, nous avons réussi.']
], [
  ['Bien qu’il ___ fatigué, il travaille.', ['soit', 'est', 'sera'], 'soit', 'Subjonctif بعد Bien que.'],
  ['Quoiqu’il ___ froid, il est sorti.', ['fasse', 'fait', 'fera'], 'fasse', 'Subjonctif بعد Quoique.'],
  ['« bien que » is followed by :', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['« malgré » is followed by :', ['un nom', 'le subjonctif', 'une phrase'], 'un nom', 'Malgré + اسم.']
]),

L(12, 'Le subjonctif après « avant que » et « jusqu’à ce que »', [
  ['Avant que', 'قبل أن'], ['Jusqu’à ce que', 'حتى'], ['Subjonctif', 'الشرط (صيغة)'], ['Temps', 'وقت'],
  ['Attendre', 'ينتظر'], ['Partir', 'يرحل'], ['Terminer', 'ينتهي'], ['Durer', 'يستمر']
], [
  ['قبل أن ترحل.', 'Avant que tu ne partes.'],
  ['انتظر حتى ينتهي.', 'Attends jusqu’à ce qu’il finisse.'],
  ['قبل أن نبدأ، اسمع.', 'Avant que nous commencions, écoute.'],
  ['حتى يعود، سأبقى هنا.', 'Jusqu’à ce qu’il revienne, je resterai ici.']
], [
  ['Avant que tu ne ___', ['partes', 'pars', 'partiras'], 'partes', 'Subjonctif après avant que.'],
  ['Jusqu’à ce qu’il ___', ['finisse', 'finit', 'finira'], 'finisse', 'Subjonctif après jusqu’à ce que.'],
  ['« avant que » is followed by :', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['« jusqu’à ce que » means :', ['حتى', 'قبل أن', 'لكي'], 'حتى', 'حتى.']
]),

L(13, 'Le subjonctif vs l’indicatif', [
  ['Subjonctif', 'الشرط (صيغة)'], ['Indicatif', 'الإخبارية'], ['Certitude', 'يقين'], ['Doute', 'شك'],
  ['Volonté', 'إرادة'], ['Émotion', 'عاطفة'], ['Nécessité', 'ضرورة'], ['Opinion', 'رأي']
], [
  ['أعتقد أنه سيأتي.', 'Je pense qu’il viendra.'],
  ['أشك في أنه سيأتي.', 'Je doute qu’il vienne.'],
  ['يجب أن يأتي.', 'Il faut qu’il vienne.'],
  ['من المؤكد أنه سيتأخر.', 'Il est certain qu’il sera en retard.']
], [
  ['Je pense qu’il ___', ['viendra', 'vienne', 'venait'], 'viendra', 'Indicatif بعد Je pense que (إثبات).'],
  ['Je doute qu’il ___', ['vienne', 'viendra', 'vient'], 'vienne', 'Subjonctif بعد Je doute que.'],
  ['After « il faut que » we use :', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['After « je pense que » (affirmatif) we use :', ['l’indicatif', 'le subjonctif', 'l’infinitif'], 'l’indicatif', 'Indicatif.']
]),

L(14, 'Les expressions impersonnelles + subjonctif', [
  ['Il faut que', 'يجب أن'], ['Il est important que', 'من المهم أن'], ['Il est possible que', 'من الممكن أن'], ['Il vaut mieux que', 'من الأفضل أن'],
  ['Il est dommage que', 'من المؤسف أن'], ['Il semble que', 'يبدو أن'], ['Nécessaire', 'ضروري'], ['Préférable', 'مفضل']
], [
  ['من المهم أن تدرس.', 'Il est important que tu étudies.'],
  ['من الممكن أن يأتي.', 'Il est possible qu’il vienne.'],
  ['من الأفضل أن تنام مبكراً.', 'Il vaut mieux que tu dormes tôt.'],
  ['من المؤسف أنه مريض.', 'Il est dommage qu’il soit malade.']
], [
  ['Il est important que tu ___', ['étudies', 'étudies pas', 'étudieras'], 'étudies', 'Subjonctif.'],
  ['Il vaut mieux que tu ___ tôt.', ['dormes', 'dors', 'dormiras'], 'dormes', 'Subjonctif.'],
  ['Impersonal expressions are followed by :', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['« il est possible que » exprime :', ['une possibilité', 'une certitude', 'une négation'], 'une possibilité', 'احتمال.']
]),

L(15, 'Le conditionnel passé', [
  ['J’aurais fait', 'كنت سأفعل'], ['Tu aurais dû', 'كان ينبغي أن'], ['Il aurait pu', 'كان بإمكانه'], ['Nous aurions voulu', 'كنا نود'],
  ['Regret', 'ندم'], ['Critique', 'انتقاد'], ['Hypothèse', 'فرضية'], ['Opportunité', 'فرصة']
], [
  ['كان ينبغي أن تدرس أكثر.', 'Tu aurais dû étudier plus.'],
  ['كان بإمكانك الفوز.', 'Tu aurais pu gagner.'],
  ['كنت سأساعدك لكنني كنت مشغولاً.', 'Je t’aurais aidé mais j’étais occupé.'],
  ['كنا نود الحضور.', 'Nous aurions voulu venir.']
], [
  ['Tu ___ dû étudier plus.', ['aurais', 'as', 'auras'], 'aurais', 'Conditionnel passé.'],
  ['Tu ___ pu gagner.', ['aurais', 'as', 'auras'], 'aurais', 'Conditionnel passé.'],
  ['« j’aurais dû » exprime :', ['un regret', 'une certitude', 'un futur'], 'un regret', 'ندم.'],
  ['Conditionnel passé structure :', ['avoir/être au conditionnel + participe passé', 'avoir au présent + p.p.', 'être à l’infinitif'], 'avoir/être au conditionnel + participe passé', 'التركيب الصحيح.']
]),

L(16, 'Exprimer le regret', [
  ['Regretter de', 'يندم على'], ['Il est dommage que', 'من المؤسف أن'], ['J’aurais dû', 'كان ينبغي لي'], ['Si seulement', 'لو فقط'],
  ['Subjonctif', 'الشرط (صيغة)'], ['Conditionnel passé', 'الماضي الشرطي'], ['Erreur', 'خطأ'], ['Occasion', 'فرصة']
], [
  ['أندم على عدم ذهابي.', 'Je regrette de ne pas être allé.'],
  ['من المؤسف أنك رحلت.', 'Il est dommage que tu sois parti.'],
  ['كان ينبغي أن أقول الحقيقة.', 'J’aurais dû dire la vérité.'],
  ['لو فقط درست أكثر.', 'Si seulement j’avais étudié plus.']
], [
  ['Je regrette ___ être allé.', ['de ne pas', 'ne pas', 'pas'], 'de ne pas', 'Regretter de + infinitif.'],
  ['Il est dommage que tu ___ parti.', ['sois', 'es', 'seras'], 'sois', 'Subjonctif après Il est dommage que.'],
  ['« j’aurais dû » expresses :', ['un regret', 'une certitude', 'un futur'], 'un regret', 'ندم.'],
  ['« si seulement » is followed by :', ['le plus-que-parfait', 'le présent', 'le futur'], 'le plus-que-parfait', 'Si seulement + plus-que-parfait.']
]),

L(17, '« Avoir beau » + infinitif', [
  ['Avoir beau', 'مهما فعل'], ['Infinitif', 'المصدر'], ['Peine', 'جدوى'], ['Inutile', 'غير مجدي'],
  ['Essayer', 'يحاول'], ['Répéter', 'يكرر'], ['Crier', 'يصرخ'], ['Insister', 'يلح']
], [
  ['مهما حاول، لن ينجح.', 'Il a beau essayer, il ne réussira pas.'],
  ['مهما كررت، لن أفهم.', 'J’ai beau répéter, tu ne comprends pas.'],
  ['مهما صرخت، لن يسمعك.', 'Tu as beau crier, il ne t’entendra pas.'],
  ['مهما ألححت، لن أوافق.', 'Tu as beau insister, je ne céderai pas.']
], [
  ['Il ___ beau essayer, il ne réussira pas.', ['a', 'est', 'fait'], 'a', 'Avoir beau + infinitif.'],
  ['« avoir beau » expresses :', ['une action inutile', 'une action utile', 'une cause'], 'une action inutile', 'فعل غير مجدٍ.'],
  ['After « avoir beau » we use :', ['l’infinitif', 'le subjonctif', 'le conditionnel'], 'l’infinitif', 'Infinitif.'],
  ['Tu ___ beau insister, je ne céderai pas.', ['as', 'es', 'fais'], 'as', 'Avoir beau.']
]),

L(18, '« Faillir » + infinitif', [
  ['Faillir', 'يكاد'], ['J’ai failli', 'كدت'], ['Tomber', 'يسقط'], ['Oublier', 'ينسى'],
  ['Manquer', 'يفقد'], ['Presque', 'تقريباً'], ['Rater', 'يفوّت'], ['Rater le train', 'يفوّت القطار']
], [
  ['كدت أسقط.', 'J’ai failli tomber.'],
  ['كدت أنسى.', 'J’ai failli oublier.'],
  ['كدنا نفوّت القطار.', 'Nous avons failli rater le train.'],
  ['كاد يغادر.', 'Il a failli partir.']
], [
  ['J’ai ___ tomber.', ['failli', 'presque', 'raté'], 'failli', 'Faillir + infinitif.'],
  ['« faillir » means :', ['يكاد', 'يفشل', 'ينجح'], 'يكاد', 'يكاد.'],
  ['Après « faillir » on utilise :', ['l’infinitif', 'le subjonctif', 'le participe'], 'l’infinitif', 'Infinitif.'],
  ['Nous avons ___ rater le train.', ['failli', 'presque', 'raté'], 'failli', 'Faillir + infinitif.']
]),

L(19, '« Venir de » + infinitif (passé récent)', [
  ['Venir de', 'للتو'], ['Passé récent', 'ماضٍ قريب'], ['Arriver', 'يصل'], ['Partir', 'يرحل'],
  ['Finir', 'ينتهي'], ['Commencer', 'يبدأ'], ['Manger', 'يأكل'], ['Dormir', 'ينام']
], [
  ['وصلتُ للتو.', 'Je viens d’arriver.'],
  ['انتهيت للتو.', 'Je viens de finir.'],
  ['بدأنا للتو.', 'Nous venons de commencer.'],
  ['نام للتو.', 'Il vient de dormir.']
], [
  ['Je ___ d’arriver.', ['viens', 'viendrai', 'viendrais'], 'viens', 'Venir de + infinitif.'],
  ['« venir de » expresses :', ['un passé récent', 'un futur proche', 'une habitude'], 'un passé récent', 'ماضٍ قريب.'],
  ['After « venir de » we use :', ['l’infinitif', 'le subjonctif', 'le participe'], 'l’infinitif', 'Infinitif.'],
  ['Nous ___ de commencer.', ['venons', 'viendrons', 'viendrions'], 'venons', 'Venir de.']
]),

L(20, '« Être sur le point de » + infinitif', [
  ['Être sur le point de', 'على وشك'], ['Sur le point', 'على وشك'], ['Arriver', 'يصل'], ['Partir', 'يرحل'],
  ['Commencer', 'يبدأ'], ['Finir', 'ينتهي'], ['Tomber', 'يسقط'], ['Pleurer', 'يبكي']
], [
  ['هو على وشك الوصول.', 'Il est sur le point d’arriver.'],
  ['نحن على وشك البدء.', 'Nous sommes sur le point de commencer.'],
  ['هي على وشك البكاء.', 'Elle est sur le point de pleurer.'],
  ['الاجتماع على وشك الانتهاء.', 'La réunion est sur le point de finir.']
], [
  ['Il est ___ d’arriver.', ['sur le point', 'en train', 'faillir'], 'sur le point', 'Être sur le point de.'],
  ['« être sur le point de » expresses :', ['un futur imminent', 'un passé', 'une habitude'], 'un futur imminent', 'مستقبل قريب جداً.'],
  ['After « sur le point de » we use :', ['l’infinitif', 'le subjonctif', 'le participe'], 'l’infinitif', 'Infinitif.'],
  ['Nous ___ sur le point de commencer.', ['sommes', 'serons', 'serions'], 'sommes', 'Être sur le point de.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_FR_B2.push(

L(21, 'La voix passive : formes avancées', [
  ['Est fait', 'يُصنع'], ['A été fait', 'تم'], ['Sera fait', 'سيُصنع'], ['Était fait', 'كان يُصنع'],
  ['Par', 'بواسطة'], ['Agent', 'الفاعل'], ['De', 'من'], ['On', 'نحن / المرء']
], [
  ['القهوة تُزرع في البرازيل.', 'Le café est cultivé au Brésil.'],
  ['بُني هذا المنزل عام 1900.', 'Cette maison a été construite en 1900.'],
  ['سيُفتتح المتجر غداً.', 'La boutique sera ouverte demain.'],
  ['كان يُستخدم في الماضي.', 'Il était utilisé autrefois.']
], [
  ['Le café ___ cultivé au Brésil.', ['est', 'a été', 'sera'], 'est', 'Passive présent.'],
  ['La maison ___ construite en 1900.', ['a été', 'est', 'sera'], 'a été', 'Passive passé composé.'],
  ['Passive voice structure :', ['être + participe passé', 'avoir + participe passé', 'faire + infinitif'], 'être + participe passé', 'être + التصريف الثالث.'],
  ['The agent is introduced by :', ['par / de', 'à', 'avec'], 'par / de', 'Par / de.']
]),

L(22, 'La voix passive avec les modaux', [
  ['Peut être fait', 'يمكن فعله'], ['Doit être fait', 'يجب فعله'], ['Devrait être fait', 'ينبغي فعله'], ['Pourrait être fait', 'يمكن فعله'],
  ['Aurait été fait', 'كان يمكن فعله'], ['Serait fait', 'سيكون'], ['Sera fait', 'سيُفعل'], ['Est en train d’être fait', 'يُفعل الآن']
], [
  ['يمكن رؤية النجوم بالليل.', 'Les étoiles peuvent être vues la nuit.'],
  ['يجب إنهاء العمل اليوم.', 'Le travail doit être fini aujourd’hui.'],
  ['ينبغي إرسال التقرير غداً.', 'Le rapport devrait être envoyé demain.'],
  ['سيُفتتح المتجر غداً.', 'La boutique sera ouverte demain.']
], [
  ['Le travail ___ être fini aujourd’hui.', ['doit', 'est', 'a'], 'doit', 'Modal + être + p.p.'],
  ['Les étoiles ___ être vues la nuit.', ['peuvent', 'sont', 'ont'], 'peuvent', 'Modal + être + p.p.'],
  ['Passive with modals :', ['modal + être + participe passé', 'modal + participe passé', 'modal + infinitif'], 'modal + être + participe passé', 'التركيب الصحيح.'],
  ['« peut être fait » means :', ['يمكن فعله', 'يُفعل', 'فُعل'], 'يمكن فعله', 'مبني للمجهول.']
]),

L(23, 'Le passif impersonnel et « on »', [
  ['On dit que', 'يقال إن'], ['On pense que', 'يُعتقد أن'], ['On croit que', 'يُظن أن'], ['On sait que', 'يُعرف أن'],
  ['Il est dit que', 'يقال إن'], ['Il paraît que', 'يبدو أن'], ['Il semble que', 'يبدو أن'], ['On raconte', 'يُروى']
], [
  ['يقال إنه سينجح.', 'On dit qu’il va réussir.'],
  ['يُعتقد أنه غادر.', 'On pense qu’il est parti.'],
  ['يبدو أن الجميع يعرف.', 'Il paraît que tout le monde sait.'],
  ['يُروى أن هناك كنزاً.', 'On raconte qu’il y a un trésor.']
], [
  ['___ dit qu’il va réussir.', ['On', 'Il', 'Le'], 'On', 'On dit que.'],
  ['___ paraît que tout le monde sait.', ['Il', 'On', 'C’'], 'Il', 'Il paraît que.'],
  ['« on » is often used for :', ['un passif impersonnel', 'un futur', 'un passé'], 'un passif impersonnel', 'مبني للمجهول غير شخصي.'],
  ['« il paraît que » means :', ['يبدو أن', 'يقال إن', 'يُعرف أن'], 'يبدو أن', 'يبدو أن.']
]),

L(24, 'Le discours indirect au passé', [
  ['Il a dit que', 'قال إن'], ['Il a expliqué que', 'أوضح أن'], ['Il a affirmé que', 'أكد أن'], ['Il a avoué que', 'اعترف أن'],
  ['Il a nié que', 'أنكر أن'], ['Il a promis que', 'وعد أن'], ['Il a répondu que', 'أجاب أن'], ['Il a ajouté que', 'أضاف أن']
], [
  ['قال إنه سيسافر.', 'Il a dit qu’il voyagerait.'],
  ['أكد أنه كان مشغولاً.', 'Il a affirmé qu’il était occupé.'],
  ['اعترف بأنه أخطأ.', 'Il a avoué qu’il avait fait une erreur.'],
  ['أنكر أنه قال ذلك.', 'Il a nié qu’il avait dit cela.']
], [
  ['Il a dit qu’il ___ voyager.', ['voyagerait', 'voyagera', 'voyage'], 'voyagerait', 'Futur → conditionnel.'],
  ['Il a avoué qu’il ___ une erreur.', ['avait fait', 'a fait', 'fera'], 'avait fait', 'Passé composé → plus-que-parfait.'],
  ['In reported speech after past, tenses go :', ['back one step', 'forward', 'same'], 'back one step', 'خطوة للوراء.'],
  ['« il a nié que » means :', ['أنكر أن', 'أكد أن', 'اعترف أن'], 'أنكر أن', 'أنكر.']
]),

L(25, 'Le discours indirect : questions', [
  ['Il a demandé si', 'سأل إذا'], ['Il a demandé pourquoi', 'سأل لماذا'], ['Il a demandé où', 'سأل أين'], ['Il a demandé quand', 'سأل متى'],
  ['Il a voulu savoir', 'أراد أن يعرف'], ['Il s’est demandé', 'تساءل'], ['Si', 'إذا'], ['Ce que', 'ماذا']
], [
  ['سألني إذا كنت أعرف.', 'Il m’a demandé si je connaissais.'],
  ['سألني أين أعيش.', 'Il m’a demandé où j’habitais.'],
  ['أراد أن يعرف ماذا أفعل.', 'Il a voulu savoir ce que je faisais.'],
  ['تساءل لماذا تأخرت.', 'Il s’est demandé pourquoi j’étais en retard.']
], [
  ['Il m’a demandé ___ je connaissais.', ['si', 'que', 'ce que'], 'si', 'Si للسؤال المغلق.'],
  ['Il m’a demandé ___ j’habitais.', ['où', 'si', 'ce que'], 'où', 'Où للسؤال المفتوح.'],
  ['Reported questions use :', ['l’ordre de la phrase déclarative', 'l’ordre interrogatif', 'l’infinitif'], 'l’ordre de la phrase déclarative', 'ترتيب الجملة الطبيعية.'],
  ['« ce que » means :', ['ماذا', 'إذا', 'لماذا'], 'ماذا', 'Ce que.']
]),

L(26, 'Le discours indirect : ordres et conseils', [
  ['Il a dit de', 'قال أن'], ['Il a demandé de', 'طلب أن'], ['Il a ordonné de', 'أمر أن'], ['Il a conseillé de', 'نصح أن'],
  ['Il a prié de', 'توسل أن'], ['Il a averti de', 'حذر أن'], ['Il a rappelé de', 'ذكر أن'], ['Il a interdit de', 'منع أن']
], [
  ['أخبرني أن أجلس.', 'Il m’a dit de m’asseoir.'],
  ['طلب مني ألا أتأخر.', 'Il m’a demandé de ne pas être en retard.'],
  ['نصحني أن أدرس.', 'Il m’a conseillé d’étudier.'],
  ['منعني من التدخين.', 'Il m’a interdit de fumer.']
], [
  ['Il m’a dit ___ m’asseoir.', ['de', 'à', 'pour'], 'de', 'Dire de + infinitif.'],
  ['Il m’a conseillé ___ étudier.', ['d’', 'de', 'à'], 'd’', 'Conseiller de + infinitif.'],
  ['Reported orders use :', ['de + infinitif', 'que + subjonctif', 'to + infinitif'], 'de + infinitif', 'De + infinitif.'],
  ['Negative orders use :', ['de ne pas + infinitif', 'ne pas + infinitif', 'de + infinitif'], 'de ne pas + infinitif', 'De ne pas + infinitif.']
]),

L(27, 'Le discours indirect : changements de temps et de lieux', [
  ['Maintenant → alors', 'الآن → حينها'], ['Aujourd’hui → ce jour-là', 'اليوم → ذلك اليوم'], ['Demain → le lendemain', 'غداً → اليوم التالي'],
  ['Hier → la veille', 'أمس → اليوم السابق'], ['Ici → là-bas', 'هنا → هناك'], ['Ce → cela', 'هذا → ذلك'],
  ['La semaine prochaine → la semaine suivante', 'الأسبوع القادم → التالي'], ['La semaine dernière → la semaine précédente', 'الأسبوع الماضي → السابق']
], [
  ['"أنا هنا الآن" → قال إنه كان هناك حينها.', '"Je suis ici maintenant" → Il a dit qu’il était là-bas alors.'],
  ['"سأراك غداً" → قال إنه سيراني في اليوم التالي.', '"Je te verrai demain" → Il a dit qu’il me verrait le lendemain.'],
  ['"رأيته أمس" → قال إنه رآه في اليوم السابق.', '"Je l’ai vu hier" → Il a dit qu’il l’avait vu la veille.']
], [
  ['"aujourd’hui" becomes :', ['ce jour-là', 'ce jour', 'le lendemain'], 'ce jour-là', 'Aujourd’hui → ce jour-là.'],
  ['"demain" becomes :', ['le lendemain', 'hier', 'aujourd’hui'], 'le lendemain', 'Demain → le lendemain.'],
  ['"ici" becomes :', ['là-bas', 'ce', 'cela'], 'là-bas', 'Ici → là-bas.'],
  ['"hier" becomes :', ['la veille', 'le lendemain', 'ce jour-là'], 'la veille', 'Hier → la veille.']
]),

L(28, 'Les verbes de parole', [
  ['Dire', 'يقول'], ['Raconter', 'يروي'], ['Avouer', 'يعترف'], ['Nier', 'ينكر'],
  ['Promettre', 'يوعد'], ['Expliquer', 'يوضح'], ['Ajouter', 'يضيف'], ['Répéter', 'يكرر']
], [
  ['قال الحقيقة.', 'Il a dit la vérité.'],
  ['روى القصة.', 'Il a raconté l’histoire.'],
  ['اعترف بخطئه.', 'Il a avoué son erreur.'],
  ['وعد بالحضور.', 'Il a promis de venir.']
], [
  ['Il a ___ l’histoire.', ['raconté', 'dit', 'avoué'], 'raconté', 'Raconter.'],
  ['Il a ___ son erreur.', ['avoué', 'nié', 'raconté'], 'avoué', 'Avouer.'],
  ['« dire » + :', ['une phrase', 'un objet', 'un infinitif seulement'], 'une phrase', 'Dire + جملة.'],
  ['« raconter » + :', ['un objet (une histoire)', 'une phrase', 'un infinitif'], 'un objet (une histoire)', 'Raconter + مفعول.']
]),

L(29, 'Les pronoms relatifs composés', [
  ['Lequel', 'الذي (مذكر)'], ['Laquelle', 'التي (مؤنث)'], ['Lesquels', 'الذين'], ['Lesquelles', 'اللواتي'],
  ['Auquel', 'إلى الذي'], ['À laquelle', 'إلى التي'], ['Duquel', 'من الذي'], ['De laquelle', 'من التي']
], [
  ['الكتاب الذي أتحدث عنه.', 'Le livre auquel je pense.'],
  ['المدرسة التي أذهب إليها.', 'L’école à laquelle je vais.'],
  ['الأشخاص الذين أعتمد عليهم.', 'Les personnes sur lesquelles je compte.'],
  ['السبب الذي من أجله جئت.', 'La raison pour laquelle je suis venu.']
], [
  ['Le livre ___ je pense.', ['auquel', 'lequel', 'duquel'], 'auquel', 'Penser à → auquel.'],
  ['L’école ___ je vais.', ['à laquelle', 'auquel', 'duquel'], 'à laquelle', 'Aller à → à laquelle.'],
  ['« lequel » is used for :', ['things', 'people only', 'places only'], 'things', 'للأشياء.'],
  ['After « de » we use :', ['duquel / de laquelle', 'auquel', 'lequel'], 'duquel / de laquelle', 'Duquel / de laquelle.']
]),

L(30, '« Dont » et les relatives prépositionnelles', [
  ['Dont', 'الذي (من)'], ['Parler de', 'يتحدث عن'], ['Avoir besoin de', 'يحتاج إلى'], ['Se souvenir de', 'يتذكر'],
  ['Avoir peur de', 'يخاف من'], ['Être fier de', 'فخور بـ'], ['Rêver de', 'يحلم بـ'], ['Se méfier de', 'يحذر من']
], [
  ['الكتاب الذي تحدثت عنه.', 'Le livre dont j’ai parlé.'],
  ['الشيء الذي أحتاجه.', 'La chose dont j’ai besoin.'],
  ['الشخص الذي أتذكره.', 'La personne dont je me souviens.'],
  ['النجاح الذي أنا فخور به.', 'Le succès dont je suis fier.']
], [
  ['Le livre ___ j’ai parlé.', ['dont', 'que', 'qui'], 'dont', 'Parler de → dont.'],
  ['La chose ___ j’ai besoin.', ['dont', 'que', 'qui'], 'dont', 'Avoir besoin de → dont.'],
  ['« dont » replaces :', ['de + nom', 'à + nom', 'le sujet'], 'de + nom', 'Dont = de + اسم.'],
  ['« dont » is used with :', ['verbes et adjectifs construits avec « de »', 'verbes avec « à »', 'sujets'], 'verbes et adjectifs construits avec « de »', 'مع الأفعال التي تأخذ de.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_FR_B2.push(

L(31, 'Le participe présent', [
  ['En faisant', 'فاعلاً'], ['En parlant', 'متحدثاً'], ['En mangeant', 'آكلاً'], ['En écrivant', 'كاتباً'],
  ['En courant', 'راكضاً'], ['En lisant', 'قارئاً'], ['En travaillant', 'عاملاً'], ['En chantant', 'مغنياً']
], [
  ['أكل وأنا أشاهد التلفاز.', 'Je mange en regardant la télé.'],
  ['تحدث معي مبتسماً.', 'Il m’a parlé en souriant.'],
  ['أستمع إلى الموسيقى أثناء العمل.', 'J’écoute de la musique en travaillant.'],
  ['تعلمت الفرنسية بالسفر.', 'J’ai appris le français en voyageant.']
], [
  ['Je mange ___ regardant la télé.', ['en', 'à', 'de'], 'en', 'Gérondif: en + -ant.'],
  ['Il m’a parlé ___ souriant.', ['en', 'à', 'dans'], 'en', 'Gérondif.'],
  ['Le gérondif exprime :', ['la simultanéité', 'la cause seulement', 'le futur'], 'la simultanéité', 'حدث متزامن.'],
  ['Gérondif of « manger » :', ['en mangeant', 'en mangé', 'en manger'], 'en mangeant', 'En + -ant.']
]),

L(32, 'Le gérondif (en + -ant)', [
  ['Tout en', 'بينما'], ['En même temps', 'في نفس الوقت'], ['Simultanéité', 'تزامن'], ['Manière', 'طريقة'],
  ['Condition', 'شرط'], ['Cause', 'سبب'], ['Tout en parlant', 'أثناء الحديث'], ['Tout en mangeant', 'أثناء الأكل']
], [
  ['أثناء الحديث، كان يبتسم.', 'Tout en parlant, il souriait.'],
  ['أثناء الأكل، شاهدنا فيلماً.', 'Tout en mangeant, nous avons regardé un film.'],
  ['تعلمت الإنجليزية بالمشاهدة.', 'J’ai appris l’anglais en regardant.'],
  ['بالبحث، ستجد الإجابة.', 'En cherchant, tu trouveras la réponse.']
], [
  ['___ parlant, il souriait.', ['Tout en', 'En', 'À'], 'Tout en', 'Tout en + gérondif.'],
  ['J’ai appris l’anglais ___ regardant.', ['en', 'à', 'de'], 'en', 'Gérondif.'],
  ['Le gérondif exprime :', ['simultanéité / manière / cause', 'le futur', 'le passé'], 'simultanéité / manière / cause', 'تزامن/طريقة/سبب.'],
  ['« tout en » + gérondif :', ['insiste sur la simultanéité', 'exprime le futur', 'exprime le passé'], 'insiste sur la simultanéité', 'يؤكد التزامن.']
]),

L(33, 'Le participe passé composé', [
  ['Ayant fait', 'بعد أن فعل'], ['Étant allé', 'بعد أن ذهب'], ['Après avoir fait', 'بعد أن فعل'], ['Après être allé', 'بعد أن ذهب'],
  ['Une fois', 'بمجرد'], ['Terminé', 'منتهٍ'], ['Fini', 'منجز'], ['Parti', 'رحل']
], [
  ['بعد أن انتهى، خرج.', 'Ayant fini, il est sorti.'],
  ['بعد أن وصل، جلس.', 'Étant arrivé, il s’est assis.'],
  ['بعد أن أنهيت، نمت.', 'Après avoir fini, j’ai dormi.'],
  ['بمجرد وصوله، جلس.', 'Une fois arrivé, il s’est assis.']
], [
  ['___ fini, il est sorti.', ['Ayant', 'Étant', 'Après'], 'Ayant', 'Ayant + participe passé.'],
  ['___ arrivé, il s’est assis.', ['Étant', 'Ayant', 'Après'], 'Étant', 'Étant + participe passé.'],
  ['« après avoir » + :', ['participe passé', 'infinitif', 'gérondif'], 'participe passé', 'Après avoir + p.p.'],
  ['« après être » + :', ['participe passé', 'infinitif', 'gérondif'], 'participe passé', 'Après être + p.p.']
]),

L(34, 'La proposition participe', [
  ['Le train parti', 'بعد رحيل القطار'], ['La séance finie', 'بعد انتهاء الجلسة'], ['Les enfants couchés', 'بعد نوم الأطفال'], ['Le travail terminé', 'بعد إنهاء العمل'],
  ['Une fois', 'بمجرد'], ['Parti', 'رحل'], ['Fini', 'انتهى'], ['Terminé', 'منتهٍ']
], [
  ['بعد رحيل القطار، ذهبنا.', 'Le train parti, nous sommes partis.'],
  ['بعد انتهاء الجلسة، غادرنا.', 'La séance finie, nous avons quitté.'],
  ['بعد نوم الأطفال، هدأ المنزل.', 'Les enfants couchés, la maison s’est calmée.'],
  ['بعد إنهاء العمل، خرجنا.', 'Le travail terminé, nous sommes sortis.']
], [
  ['Le train ___, nous sommes partis.', ['parti', 'part', 'partait'], 'parti', 'Proposition participe: nom + participe passé.'],
  ['La séance ___, nous avons quitté.', ['finie', 'finir', 'finit'], 'finie', 'Proposition participe.'],
  ['La proposition participe remplace :', ['une proposition subordonnée', 'un infinitif', 'un adverbe'], 'une proposition subordonnée', 'جملة فرعية.'],
  ['Elle exprime :', ['une action antérieure', 'une action future', 'une cause'], 'une action antérieure', 'حدث أسبق.']
]),

L(35, 'Le causatif « faire + infinitif »', [
  ['Faire faire', 'يُرتب فعل شيء'], ['Faire réparer', 'يصلح'], ['Faire construire', 'يبني'], ['Faire peindre', 'يدهن'],
  ['Faire venir', 'يستدعي'], ['Faire entrer', 'يُدخل'], ['Faire sortir', 'يُخرج'], ['Faire asseoir', 'يُجلس']
], [
  ['أصلحت سيارتي.', 'J’ai fait réparer ma voiture.'],
  ['بنيت منزلاً.', 'J’ai fait construire une maison.'],
  ['دهنت الجدار.', 'J’ai fait peindre le mur.'],
  ['أدخلته.', 'Je l’ai fait entrer.']
], [
  ['J’ai ___ réparer ma voiture.', ['fait', 'fais', 'faisais'], 'fait', 'Faire + infinitif (causatif).'],
  ['J’ai fait ___ le mur.', ['peindre', 'peint', 'peignant'], 'peindre', 'Faire + infinitif.'],
  ['Causative structure :', ['faire + infinitif', 'faire + participe', 'faire + nom'], 'faire + infinitif', 'Faire + infinitif.'],
  ['It means :', ['arrange for something to be done', 'do something yourself', 'refuse to do'], 'arrange for something to be done', 'ترتيب فعل شيء.']
]),

L(36, '« Se faire » et « laisser » + infinitif', [
  ['Se faire couper', 'يقص'], ['Se faire réparer', 'يصلح لنفسه'], ['Se faire construire', 'يبني لنفسه'], ['Laisser faire', 'يدع'],
  ['Laisser entrer', 'يسمح بالدخول'], ['Laisser passer', 'يترك يمر'], ['Laisser tomber', 'يترك يسقط'], ['Laisser partir', 'يترك يرحل']
], [
  ['قصصت شعري.', 'Je me suis fait couper les cheveux.'],
  ['أصلحت سيارتي.', 'Je me suis fait réparer la voiture.'],
  ['دعه يدخل.', 'Laisse-le entrer.'],
  ['دعه يرحل.', 'Laisse-le partir.']
], [
  ['Je ___ fait couper les cheveux.', ['me suis', 'm’ai', 'suis'], 'me suis', 'Se faire + infinitif.'],
  ['___ -le entrer.', ['Laisse', 'Laissez', 'Laisser'], 'Laisse', 'Laisser + infinitif.'],
  ['« se faire + infinitif » :', ['exprime que le sujet subit l’action', 'exprime une action volontaire', 'exprime le futur'], 'exprime que le sujet subit l’action', 'الفاعل يتلقى الفعل.'],
  ['« laisser + infinitif » means :', ['permettre', 'refuser', 'obliger'], 'permettre', 'يسمح.']
]),

L(37, 'La mise en relief : « C’est… qui / que »', [
  ['C’est… qui', 'إنه… الذي'], ['C’est… que', 'إنه… الذي'], ['C’est lui qui', 'إنه هو من'], ['C’est moi qui', 'إنه أنا من'],
  ['C’est toi qui', 'إنه أنت من'], ['C’est elle qui', 'إنها هي من'], ['Mise en relief', 'إبراز'], ['Insister', 'يؤكد']
], [
  ['أنا من ساعدك.', 'C’est moi qui t’ai aidé.'],
  ['أحمد هو من اتصل.', 'C’est Ahmed qui a appelé.'],
  ['هذا الكتاب الذي أريده.', 'C’est ce livre que je veux.'],
  ['هي التي قالت ذلك.', 'C’est elle qui l’a dit.']
], [
  ['___ moi qui t’ai aidé.', ['C’est', 'Il est', 'Ce sont'], 'C’est', 'C’est… qui.'],
  ['C’est Ahmed ___ a appelé.', ['qui', 'que', 'dont'], 'qui', 'C’est… qui (فاعل).'],
  ['« c’est… que » emphasises :', ['un objet', 'un sujet', 'un lieu'], 'un objet', 'المفعول.'],
  ['« c’est… qui » emphasises :', ['un sujet', 'un objet', 'un lieu'], 'un sujet', 'الفاعل.']
]),

L(38, '« Ce qui… c’est » et « Ce que… c’est »', [
  ['Ce qui… c’est', 'ما… هو'], ['Ce que… c’est', 'ما… هو'], ['Ce dont… c’est', 'ما… به'], ['Ce à quoi… c’est', 'ما… إليه'],
  ['L’essentiel', 'الأهم'], ['Le problème', 'المشكلة'], ['La priorité', 'الأولوية'], ['Le but', 'الهدف']
], [
  ['ما أحتاجه هو المال.', 'Ce dont j’ai besoin, c’est de l’argent.'],
  ['ما يهمني هو النتيجة.', 'Ce qui m’importe, c’est le résultat.'],
  ['ما أريده هو السلام.', 'Ce que je veux, c’est la paix.'],
  ['الأهم هو النجاح.', 'L’essentiel, c’est de réussir.']
], [
  ['___ j’ai besoin, c’est de l’argent.', ['Ce dont', 'Ce qui', 'Ce que'], 'Ce dont', 'Ce dont + avoir besoin.'],
  ['___ m’importe, c’est le résultat.', ['Ce qui', 'Ce que', 'Ce dont'], 'Ce qui', 'Ce qui + sujet.'],
  ['« ce que » is used for :', ['un objet direct', 'un sujet', 'un lieu'], 'un objet direct', 'المفعول المباشر.'],
  ['« ce qui » is used for :', ['un sujet', 'un objet', 'un lieu'], 'un sujet', 'الفاعل.']
]),

L(39, 'L’emphase avec les pronoms toniques', [
  ['Moi', 'أنا'], ['Toi', 'أنت'], ['Lui', 'هو'], ['Elle', 'هي'],
  ['Nous', 'نحن'], ['Vous', 'أنتم'], ['Eux', 'هم'], ['Elles', 'هن']
], [
  ['أنا، أوافق.', 'Moi, je suis d’accord.'],
  ['هو، لا يعرف.', 'Lui, il ne sait pas.'],
  ['نحن، سنذهب.', 'Nous, nous allons y aller.'],
  ['هم، رفضوا.', 'Eux, ils ont refusé.']
], [
  ['___, je suis d’accord.', ['Moi', 'Me', 'Mon'], 'Moi', 'Pronom tonique.'],
  ['___, il ne sait pas.', ['Lui', 'Le', 'Son'], 'Lui', 'Pronom tonique.'],
  ['Les pronoms toniques servent à :', ['mettre en relief', 'remplacer un verbe', 'former le futur'], 'mettre en relief', 'الإبراز.'],
  ['« eux » is :', ['un pronom tonique', 'un pronom réfléchi', 'un article'], 'un pronom tonique', 'ضمير توكيد.']
]),

L(40, 'Les phrases clivées et pseudo-clivées', [
  ['C’est… que', 'إنه… الذي'], ['Ce qui… c’est', 'ما… هو'], ['Ce que… c’est', 'ما… هو'], ['Ce dont… c’est', 'ما… به'],
  ['C’est à… que', 'إنه إلى… من'], ['C’est pour… que', 'إنه من أجل…'], ['C’est avec… que', 'إنه مع…'], ['Insister', 'يؤكد']
], [
  ['إنه لأجلك جئت.', 'C’est pour toi que je suis venu.'],
  ['إنه إليه كتبت.', 'C’est à lui que j’ai écrit.'],
  ['إنه معها تحدثت.', 'C’est avec elle que j’ai parlé.'],
  ['ما أريده هو الحرية.', 'Ce que je veux, c’est la liberté.']
], [
  ['C’est pour toi ___ je suis venu.', ['que', 'qui', 'dont'], 'que', 'C’est… que.'],
  ['C’est à lui ___ j’ai écrit.', ['que', 'qui', 'dont'], 'que', 'C’est à… que.'],
  ['La phrase clivée sert à :', ['mettre en relief', 'poser une question', 'nier'], 'mettre en relief', 'الإبراز.'],
  ['« ce que… c’est » is :', ['une pseudo-clivée', 'une question', 'une négation'], 'une pseudo-clivée', 'جملة مشقوقة زائفة.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_FR_B2.push(

L(41, 'Les pronoms doubles (le lui, la leur…)', [
  ['Le lui', 'إياه له'], ['La lui', 'إياها له'], ['Les lui', 'إياهم له'], ['Le leur', 'إياه لهم'],
  ['La leur', 'إياها لهم'], ['Les leur', 'إياهم لهم'], ['Me le', 'إياه لي'], ['Te le', 'إياه لك']
], [
  ['أعطيته الكتاب.', 'Je le lui ai donné.'],
  ['أعطيتها الكتب.', 'Je les lui ai donnés.'],
  ['أعطيتهم المال.', 'Je le leur ai donné.'],
  ['أعطاني إياه.', 'Il me l’a donné.']
], [
  ['Je ___ ai donné le livre.', ['le lui', 'lui le', 'le leur'], 'le lui', 'COD + COI: le lui.'],
  ['Je ___ ai donné les livres.', ['les lui', 'lui les', 'les leur'], 'les lui', 'COD + COI.'],
  ['Pronoms doubles order (3rd person) :', ['le/la/les + lui/leur', 'lui/leur + le/la/les', 'le + la'], 'le/la/les + lui/leur', 'COD قبل COI.'],
  ['« le leur » means :', ['إياه لهم', 'إياه له', 'إياها لهم'], 'إياه لهم', 'Le leur.']
]),

L(42, '« Y » et « en » avancés', [
  ['Y', 'فيه / إليه'], ['En', 'منه / بعضه'], ['Aller à', 'يذهب إلى'], ['Penser à', 'يفكر في'],
  ['Parler de', 'يتحدث عن'], ['Avoir besoin de', 'يحتاج إلى'], ['Se souvenir de', 'يتذكر'], ['S’occuper de', 'يعتني بـ']
], [
  ['أذهب إلى باريس، أذهب إليها غداً.', 'Je vais à Paris, j’y vais demain.'],
  ['أفكر في الأمر، أفكر فيه.', 'Je pense à ça, j’y pense.'],
  ['أتحدث عن الكتاب، أتحدث عنه.', 'Je parle du livre, j’en parle.'],
  ['أحتاج الماء، أحتاجه.', 'J’ai besoin d’eau, j’en ai besoin.']
], [
  ['Je vais à Paris, j’___ vais.', ['y', 'en', 'le'], 'y', 'Y = إلى/في.'],
  ['Je parle du livre, j’___ parle.', ['en', 'y', 'le'], 'en', 'En = من/عن.'],
  ['« y » remplace :', ['à + lieu/chose', 'de + chose', 'objet direct'], 'à + lieu/chose', 'Y = à + مكان/شيء.'],
  ['« en » remplace :', ['de + chose', 'à + lieu', 'objet'], 'de + chose', 'En = de + شيء.']
]),

L(43, 'Les pronoms possessifs', [
  ['Le mien', 'ملكي'], ['La mienne', 'ملكتي'], ['Les miens', 'ملكيّ'], ['Les miennes', 'ملكيّ'],
  ['Le tien', 'ملكك'], ['La tienne', 'ملكتك'], ['Le sien', 'ملكه'], ['Le nôtre', 'ملكنا']
], [
  ['هذا الكتاب ملكي.', 'Ce livre est le mien.'],
  ['هذه السيارة ملكها.', 'Cette voiture est la sienne.'],
  ['هذه الكتب ملكنا.', 'Ces livres sont les nôtres.'],
  ['قلمي أفضل من قلمك.', 'Mon stylo est meilleur que le tien.']
], [
  ['Ce livre est ___.', ['le mien', 'mon', 'moi'], 'le mien', 'Pronom possessif.'],
  ['Cette voiture est ___.', ['la sienne', 'son', 'lui'], 'la sienne', 'Pronom possessif.'],
  ['« le nôtre » means :', ['ملكنا', 'ملكه', 'ملكك'], 'ملكنا', 'Le nôtre.'],
  ['Pronoms possessifs agree with :', ['le nom possédé', 'le possesseur', 'le verbe'], 'le nom possédé', 'مع الاسم المملوك.']
]),

L(44, 'Les pronoms démonstratifs', [
  ['Celui', 'ذلك'], ['Celle', 'تلك'], ['Ceux', 'أولئك'], ['Celles', 'تلك (جمع مؤنث)'],
  ['Celui-ci', 'هذا'], ['Celui-là', 'ذاك'], ['Celle-ci', 'هذه'], ['Celle-là', 'تلك']
], [
  ['هذا الكتاب أفضل من ذاك.', 'Ce livre est meilleur que celui-là.'],
  ['هذه السيارة أفضل من تلك.', 'Cette voiture est meilleure que celle-là.'],
  ['هؤلاء أفضل من أولئك.', 'Ceux-ci sont meilleurs que ceux-là.'],
  ['أريد هذا، لا ذاك.', 'Je veux celui-ci, pas celui-là.']
], [
  ['Ce livre est meilleur que ___.', ['celui-là', 'celle-là', 'ceux-là'], 'celui-là', 'Celui للمذكر.'],
  ['Cette voiture est meilleure que ___.', ['celle-là', 'celui-là', 'celles-là'], 'celle-là', 'Celle للمؤنث.'],
  ['« celui-ci » means :', ['هذا', 'ذاك', 'تلك'], 'هذا', 'Celui-ci = هذا.'],
  ['Pronoms démonstratifs agree with :', ['le nom remplacé', 'le verbe', 'le sujet'], 'le nom remplacé', 'مع الاسم المستبدل.']
]),

L(45, 'Les connecteurs logiques : cause et conséquence', [
  ['Parce que', 'لأن'], ['Comme', 'بما أن'], ['Puisque', 'بما أن'], ['Donc', 'لذلك'],
  ['Par conséquent', 'وبالتالي'], ['C’est pourquoi', 'لهذا السبب'], ['En conséquence', 'نتيجة لذلك'], ['Ainsi', 'هكذا']
], [
  ['أنا متعب لأنني عملت.', 'Je suis fatigué parce que j’ai travaillé.'],
  ['بما أنه مطر، سنبقى.', 'Comme il pleut, nous restons.'],
  ['كان متعباً، لذلك نام.', 'Il était fatigué, donc il s’est couché.'],
  ['الجو بارد، وبالتالي سنبقى.', 'Il fait froid, par conséquent nous restons.']
], [
  ['Je suis fatigué ___ j’ai travaillé.', ['parce que', 'donc', 'ainsi'], 'parce que', 'Parce que = لأن.'],
  ['___ il pleut, nous restons.', ['Comme', 'Donc', 'Ainsi'], 'Comme', 'Comme = بما أن.'],
  ['« par conséquent » means :', ['وبالتالي', 'لأن', 'لكن'], 'وبالتالي', 'وبالتالي.'],
  ['« c’est pourquoi » means :', ['لهذا السبب', 'لأن', 'لكن'], 'لهذا السبب', 'لهذا السبب.']
]),

L(46, 'Les connecteurs : opposition et concession', [
  ['Mais', 'لكن'], ['Cependant', 'لكن'], ['Pourtant', 'مع ذلك'], ['Néanmoins', 'ومع ذلك'],
  ['Toutefois', 'مع ذلك'], ['En revanche', 'في المقابل'], ['Bien que', 'رغم أن'], ['Malgré', 'رغم']
], [
  ['الجو بارد لكنني خرجت.', 'Il fait froid, mais je suis sorti.'],
  ['كان متعباً ومع ذلك عمل.', 'Il était fatigué, pourtant il a travaillé.'],
  ['رغم المطر، خرجنا.', 'Malgré la pluie, nous sommes sortis.'],
  ['في المقابل، هو أفضل.', 'En revanche, il est meilleur.']
], [
  ['Il fait froid, ___ je suis sorti.', ['mais', 'donc', 'parce que'], 'mais', 'Mais = لكن.'],
  ['___ la pluie, nous sommes sortis.', ['Malgré', 'Bien que', 'Pourtant'], 'Malgré', 'Malgré + اسم.'],
  ['« en revanche » means :', ['في المقابل', 'لذلك', 'بالإضافة'], 'في المقابل', 'في المقابل.'],
  ['« toutefois » means :', ['مع ذلك', 'لذلك', 'بالإضافة'], 'مع ذلك', 'مع ذلك.']
]),

L(47, 'Les connecteurs : addition et progression', [
  ['De plus', 'علاوة على ذلك'], ['En outre', 'بالإضافة'], ['Par ailleurs', 'من ناحية أخرى'], ['Ensuite', 'ثم'],
  ['Puis', 'ثم'], ['Enfin', 'أخيراً'], ['D’ailleurs', 'بالمناسبة'], ['Par-dessus tout', 'فوق كل ذلك']
], [
  ['هو ذكي، علاوة على ذلك فهو مجتهد.', 'Il est intelligent, de plus il est travaille.'],
  ['بالإضافة إلى ذلك، هو لطيف.', 'En outre, il est gentil.'],
  ['أولاً، ثم ثانياً، وأخيراً.', 'D’abord, puis ensuite, enfin.'],
  ['بالمناسبة، هو صديق.', 'D’ailleurs, c’est un ami.']
], [
  ['Il est intelligent, ___ il est travaille.', ['de plus', 'donc', 'mais'], 'de plus', 'De plus = علاوة على ذلك.'],
  ['___, il est gentil.', ['En outre', 'Donc', 'Mais'], 'En outre', 'En outre = بالإضافة.'],
  ['« par ailleurs » means :', ['من ناحية أخرى', 'لذلك', 'لكن'], 'من ناحية أخرى', 'من ناحية أخرى.'],
  ['« d’ailleurs » means :', ['بالمناسبة', 'أخيراً', 'أولاً'], 'بالمناسبة', 'بالمناسبة.']
]),

L(48, 'Les connecteurs : but et hypothèse', [
  ['Pour', 'لـ'], ['Pour que', 'لكي'], ['Afin de', 'لكي'], ['Afin que', 'لكي'],
  ['Si', 'إذا'], ['À condition que', 'بشرط أن'], ['Au cas où', 'في حال'], ['Pourvu que', 'بشرط أن']
], [
  ['أدرس لأنجح.', 'J’étudie pour réussir.'],
  ['أدرس لكي أنجح.', 'J’étudie afin que je réussisse.'],
  ['إذا أمطرت، سنبقى.', 'S’il pleut, nous restons.'],
  ['بشرط أن تنجح.', 'À condition que tu réussisses.']
], [
  ['J’étudie ___ réussir.', ['pour', 'afin que', 'pour que'], 'pour', 'Pour + infinitif.'],
  ['J’étudie ___ je réussisse.', ['afin que', 'afin de', 'pour'], 'afin que', 'Afin que + subjonctif.'],
  ['« afin de » + :', ['infinitif', 'subjonctif', 'nom'], 'infinitif', 'Afin de + infinitif.'],
  ['« à condition que » + :', ['subjonctif', 'indicatif', 'infinitif'], 'subjonctif', 'Subjonctif.']
]),

L(49, 'Les marqueurs de discours', [
  ['Alors', 'إذن'], ['Donc', 'إذن'], ['En fait', 'في الحقيقة'], ['En réalité', 'في الواقع'],
  ['D’abord', 'أولاً'], ['Ensuite', 'ثم'], ['Enfin', 'أخيراً'], ['En résumé', 'باختصار']
], [
  ['إذن، ماذا نفعل؟', 'Alors, qu’est-ce qu’on fait ?'],
  ['في الحقيقة، لا أعرف.', 'En fait, je ne sais pas.'],
  ['أولاً، ثم ثانياً.', 'D’abord, puis ensuite.'],
  ['باختصار، نحن متأخرون.', 'En résumé, nous sommes en retard.']
], [
  ['___, qu’est-ce qu’on fait ?', ['Alors', 'Donc', 'Enfin'], 'Alors', 'Alors = إذن.'],
  ['___ , je ne sais pas.', ['En fait', 'Donc', 'Alors'], 'En fait', 'En fait = في الحقيقة.'],
  ['« en résumé » means :', ['باختصار', 'أولاً', 'ثم'], 'باختصار', 'باختصار.'],
  ['« en réalité » means :', ['في الواقع', 'باختصار', 'أولاً'], 'في الواقع', 'في الواقع.']
]),

L(50, 'L’ellipse et la substitution', [
  ['Le mien', 'ملكي'], ['Le tien', 'ملكك'], ['Celui-ci', 'هذا'], ['Celle-là', 'تلك'],
  ['Sous-entendu', 'مفهوم ضمنياً'], ['Implicite', 'ضمني'], ['Omettre', 'يحذف'], ['Éviter la répétition', 'تجنب التكرار']
], [
  ['أريد هذا الكتاب، وأنت تريد ذاك.', 'Je veux ce livre, et toi tu veux celui-là.'],
  ['قلمي أفضل من قلمك.', 'Mon stylo est meilleur que le tien.'],
  ['أنا أحبها، وأنت أيضاً.', 'Moi je l’aime, et toi aussi.'],
  ['هو ذكي، وهي أيضاً.', 'Lui il est intelligent, et elle aussi.']
], [
  ['Je veux ce livre, toi tu veux ___.', ['celui-là', 'le tien', 'celle-là'], 'celui-là', 'Pronom démonstratif.'],
  ['Mon stylo est meilleur que ___.', ['le tien', 'le mien', 'le sien'], 'le tien', 'Pronom possessif.'],
  ['L’ellipse évite :', ['la répétition', 'le futur', 'le passé'], 'la répétition', 'تجنب التكرار.'],
  ['« moi aussi » means :', ['وأنا أيضاً', 'أنا لا', 'أنا فقط'], 'وأنا أيضاً', 'وأنا أيضاً.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_FR_B2.push(

L(51, 'Le travail et la carrière', [
  ['Carrière', 'مسار مهني'], ['Profession', 'مهنة'], ['Promotion', 'ترقية'], ['Démission', 'استقالة'],
  ['Salaire', 'راتب'], ['Avantages', 'مزايا'], ['Échéance', 'موعد نهائي'], ['Collègue', 'زميل'],
  ['Employé', 'موظف'], ['Employeur', 'صاحب العمل']
], [
  ['أريد تحسين مسيرتي المهنية.', 'Je veux améliorer ma carrière.'],
  ['حصلت على ترقية.', 'J’ai obtenu une promotion.'],
  ['قدمت استقالتي.', 'J’ai démissionné.'],
  ['الراتب جيد والمزايا أفضل.', 'Le salaire est bon et les avantages sont meilleurs.']
], [
  ['Il a obtenu une ___', ['promotion', 'démission', 'échéance'], 'promotion', 'ترقية.'],
  ['Il a ___', ['démissionné', 'promu', 'travaillé'], 'démissionné', 'استقال.'],
  ['« carrière » means :', ['مسار مهني', 'وظيفة', 'راتب'], 'مسار مهني', 'المسار المهني.'],
  ['« avantages » means :', ['مزايا', 'رواتب', 'خصومات'], 'مزايا', 'المزايا.']
]),

L(52, 'La recherche d’emploi', [
  ['CV', 'سيرة ذاتية'], ['Lettre de motivation', 'خطاب تقديم'], ['Référence', 'توصية'], ['Candidat', 'مرشح'],
  ['Qualification', 'مؤهل'], ['Expérience', 'خبرة'], ['Points forts', 'نقاط قوة'], ['Points faibles', 'نقاط ضعف'],
  ['Prétentions salariales', 'توقعات الراتب'], ['Recruter', 'يوظف']
], [
  ['أرسلت سيرتي الذاتية.', 'J’ai envoyé mon CV.'],
  ['أحتاج خطاب تقديم.', 'J’ai besoin d’une lettre de motivation.'],
  ['ما هي توقعاتك للراتب؟', 'Quelles sont vos prétentions salariales ?'],
  ['ما هي نقاط قوتك وضعفك؟', 'Quels sont vos points forts et vos points faibles ?']
], [
  ['J’ai envoyé mon ___', ['CV', 'référence', 'candidat'], 'CV', 'السيرة الذاتية.'],
  ['A person applying for a job :', ['candidat', 'employeur', 'référence'], 'candidat', 'المرشح.'],
  ['« référence » means :', ['توصية', 'سيرة', 'مقابلة'], 'توصية', 'التوصية.'],
  ['« prétentions salariales » :', ['توقعات الراتب', 'الراتب الحالي', 'مزايا'], 'توقعات الراتب', 'توقعات الراتب.']
]),

L(53, 'Les entretiens d’embauche', [
  ['Entretien', 'مقابلة'], ['Recruteur', 'مسؤول التوظيف'], ['Poste', 'منصب'], ['Mission', 'مهمة'],
  ['Responsabilités', 'مسؤوليات'], ['Compétences', 'كفاءات'], ['Motivation', 'دافع'], ['Disponibilité', 'تفرغ']
], [
  ['لدي مقابلة عمل غداً.', 'J’ai un entretien d’embauche demain.'],
  ['ما هو منصبك؟', 'Quel est votre poste ?'],
  ['ما هي مسؤولياتك؟', 'Quelles sont vos responsabilités ?'],
  ['أنا متفرغ من الاثنين.', 'Je suis disponible à partir de lundi.']
], [
  ['J’ai un ___ d’embauche demain.', ['entretien', 'poste', 'mission'], 'entretien', 'مقابلة.'],
  ['Quel est votre ___ ?', ['poste', 'recruteur', 'motivation'], 'poste', 'المنصب.'],
  ['« compétences » means :', ['كفاءات', 'مهام', 'دافع'], 'كفاءات', 'الكفاءات.'],
  ['« disponibilité » means :', ['تفرغ', 'مقابلة', 'راتب'], 'تفرغ', 'التفرغ.']
]),

L(54, 'Le monde des affaires', [
  ['Entreprise', 'شركة'], ['Société', 'شركة'], ['Client', 'عميل'], ['Fournisseur', 'مورد'],
  ['Partenaire', 'شريك'], ['Contrat', 'عقد'], ['Chiffre d’affaires', 'رقم الأعمال'], ['Bénéfice', 'ربح']
], [
  ['أعمل في شركة كبيرة.', 'Je travaille dans une grande entreprise.'],
  ['العميل راضٍ.', 'Le client est satisfait.'],
  ['وقعنا عقداً.', 'Nous avons signé un contrat.'],
  ['رقم الأعمال ارتفع.', 'Le chiffre d’affaires a augmenté.']
], [
  ['Je travaille dans une grande ___', ['entreprise', 'client', 'bénéfice'], 'entreprise', 'شركة.'],
  ['Le ___ est satisfait.', ['client', 'fournisseur', 'contrat'], 'client', 'العميل.'],
  ['« chiffre d’affaires » means :', ['رقم الأعمال', 'الربح', 'العقد'], 'رقم الأعمال', 'رقم الأعمال.'],
  ['« bénéfice » means :', ['ربح', 'خسارة', 'راتب'], 'ربح', 'الربح.']
]),

L(55, 'L’économie et le commerce', [
  ['Économie', 'اقتصاد'], ['Marché', 'سوق'], ['Offre', 'عرض'], ['Demande', 'طلب'],
  ['Inflation', 'تضخم'], ['Croissance', 'نمو'], ['Importation', 'استيراد'], ['Exportation', 'تصدير']
], [
  ['الاقتصاد ينمو.', 'L’économie croît.'],
  ['العرض والطلب مهمان.', 'L’offre et la demande sont importantes.'],
  ['التضخم ارتفع.', 'L’inflation a augmenté.'],
  ['الصادرات زادت.', 'Les exportations ont augmenté.']
], [
  ['L’___ croît.', ['économie', 'offre', 'inflation'], 'économie', 'الاقتصاد.'],
  ['L’offre et la ___ sont importantes.', ['demande', 'inflation', 'croissance'], 'demande', 'الطلب.'],
  ['« inflation » means :', ['تضخم', 'نمو', 'سوق'], 'تضخم', 'التضخم.'],
  ['« exportation » means :', ['تصدير', 'استيراد', 'نمو'], 'تصدير', 'التصدير.']
]),

L(56, 'La finance et la banque', [
  ['Compte', 'حساب'], ['Taux d’intérêt', 'سعر فائدة'], ['Prêt', 'قرض'], ['Hypothèque', 'رهن عقاري'],
  ['Devise', 'عملة'], ['Taux de change', 'سعر صرف'], ['Virement', 'تحويل'], ['Retirer', 'يسحب'],
  ['Déposer', 'يودع'], ['Épargne', 'مدخرات']
], [
  ['أريد فتح حساب.', 'Je veux ouvrir un compte.'],
  ['ما هو سعر الفائدة؟', 'Quel est le taux d’intérêt ?'],
  ['أحتاج قرضاً.', 'J’ai besoin d’un prêt.'],
  ['أريد تحويل الأموال.', 'Je veux faire un virement.']
], [
  ['Je veux ouvrir un ___', ['compte', 'prêt', 'virement'], 'compte', 'الحساب.'],
  ['Quel est le ___ d’intérêt ?', ['taux', 'virement', 'change'], 'taux', 'سعر الفائدة.'],
  ['« prêt » means :', ['قرض', 'حساب', 'عملة'], 'قرض', 'القرض.'],
  ['« retirer » means :', ['يسحب', 'يودع', 'يحول'], 'يسحب', 'يسحب.']
]),

L(57, 'Le marketing et la publicité', [
  ['Publicité', 'إعلان'], ['Campagne', 'حملة'], ['Slogan', 'شعار'], ['Public cible', 'جمهور مستهدف'],
  ['Panneau publicitaire', 'لوحة إعلانية'], ['Sponsor', 'راعٍ'], ['Promouvoir', 'يروّج'], ['Notoriété', 'شهرة']
], [
  ['الإعلان مشهور.', 'La publicité est célèbre.'],
  ['الحملة الإعلانية ناجحة.', 'La campagne publicitaire est réussie.'],
  ['الشعار جذاب.', 'Le slogan est accrocheur.'],
  ['الجمهور المستهدف شباب.', 'Le public cible est jeune.']
], [
  ['La ___ est célèbre.', ['publicité', 'slogan', 'campagne'], 'publicité', 'الإعلان.'],
  ['Le ___ est accrocheur.', ['slogan', 'publicité', 'sponsor'], 'slogan', 'الشعار.'],
  ['« campagne » means :', ['حملة', 'إعلان', 'شعار'], 'حملة', 'الحملة.'],
  ['« public cible » means :', ['الجمهور المستهدف', 'الراعي', 'الشعار'], 'الجمهور المستهدف', 'الجمهور المستهدف.']
]),

L(58, 'Le commerce en ligne', [
  ['Site web', 'موقع'], ['Panier', 'سلة'], ['Commande', 'طلب'], ['Livraison', 'توصيل'],
  ['Paiement sécurisé', 'دفع آمن'], ['Retour', 'إرجاع'], ['Avis client', 'تقييم العميل'], ['Suivi de commande', 'تتبع الطلب']
], [
  ['أطلب عبر الإنترنت.', 'Je commande en ligne.'],
  ['التوصيل سريع.', 'La livraison est rapide.'],
  ['الدفع آمن.', 'Le paiement est sécurisé.'],
  ['يمكنني إرجاع المنتج.', 'Je peux retourner le produit.']
], [
  ['Je ___ en ligne.', ['commande', 'livraison', 'panier'], 'commande', 'أطلب.'],
  ['La ___ est rapide.', ['livraison', 'commande', 'retour'], 'livraison', 'التوصيل.'],
  ['« panier » means :', ['سلة', 'طلب', 'إرجاع'], 'سلة', 'السلة.'],
  ['« avis client » means :', ['تقييم العميل', 'طلب', 'دفع'], 'تقييم العميل', 'تقييم العميل.']
]),

L(59, 'Les réunions et la gestion', [
  ['Réunion', 'اجتماع'], ['Ordre du jour', 'جدول الأعمال'], ['Compte rendu', 'محضر'], ['Décision', 'قرار'],
  ['Échéance', 'موعد نهائي'], ['Priorité', 'أولوية'], ['Budget', 'ميزانية'], ['Objectif', 'هدف']
], [
  ['لدينا اجتماع غداً.', 'Nous avons une réunion demain.'],
  ['ما هو جدول الأعمال؟', 'Quel est l’ordre du jour ?'],
  ['أعد المحضر.', 'Rédige le compte rendu.'],
  ['ما هي الأولويات؟', 'Quelles sont les priorités ?']
], [
  ['Nous avons une ___ demain.', ['réunion', 'décision', 'échéance'], 'réunion', 'اجتماع.'],
  ['Quel est l’___ du jour ?', ['ordre', 'budget', 'objectif'], 'ordre', 'جدول الأعمال.'],
  ['« compte rendu » means :', ['محضر', 'قرار', 'ميزانية'], 'محضر', 'المحضر.'],
  ['« échéance » means :', ['موعد نهائي', 'أولوية', 'هدف'], 'موعد نهائي', 'الموعد النهائي.']
]),

L(60, 'La négociation', [
  ['Négocier', 'يتفاوض'], ['Offre', 'عرض'], ['Contre-offre', 'عرض مضاد'], ['Compromis', 'حل وسط'],
  ['Concession', 'تنازل'], ['Accord', 'اتفاق'], ['Refuser', 'يرفض'], ['Accepter', 'يقبل']
], [
  ['نحن نتفاوض على السعر.', 'Nous négocions le prix.'],
  ['هذا عرضي النهائي.', 'Ceci est ma dernière offre.'],
  ['نحتاج إلى حل وسط.', 'Nous avons besoin d’un compromis.'],
  ['أقبل الاتفاق.', 'J’accepte l’accord.']
], [
  ['Nous ___ le prix.', ['négocions', 'refusons', 'acceptons'], 'négocions', 'نتفاوض.'],
  ['Nous avons besoin d’un ___', ['compromis', 'refus', 'concession'], 'compromis', 'حل وسط.'],
  ['« contre-offre » means :', ['عرض مضاد', 'اتفاق', 'تنازل'], 'عرض مضاد', 'العرض المضاد.'],
  ['« concession » means :', ['تنازل', 'اتفاق', 'رفض'], 'تنازل', 'التنازل.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_FR_B2.push(

L(61, 'La politique et le gouvernement', [
  ['Gouvernement', 'حكومة'], ['Élection', 'انتخابات'], ['Vote', 'تصويت'], ['Parlement', 'برلمان'],
  ['Président', 'رئيس'], ['Ministre', 'وزير'], ['Politique', 'سياسة'], ['Démocratie', 'ديمقراطية'],
  ['Citoyen', 'مواطن'], ['Campagne', 'حملة']
], [
  ['الحكومة أعلنت سياسة جديدة.', 'Le gouvernement a annoncé une nouvelle politique.'],
  ['الانتخابات الشهر القادم.', 'L’élection est le mois prochain.'],
  ['الرئيس زار البلاد.', 'Le président a visité le pays.'],
  ['المواطنون يصوتون.', 'Les citoyens votent.']
], [
  ['Le ___ a annoncé une nouvelle politique.', ['gouvernement', 'élection', 'vote'], 'gouvernement', 'الحكومة.'],
  ['L’___ est le mois prochain.', ['élection', 'campagne', 'politique'], 'élection', 'الانتخابات.'],
  ['« parlement » means :', ['برلمان', 'حكومة', 'وزير'], 'برلمان', 'البرلمان.'],
  ['« démocratie » means :', ['ديمقراطية', 'حكومة', 'سياسة'], 'ديمقراطية', 'الديمقراطية.']
]),

L(62, 'Les élections et la démocratie', [
  ['Candidat', 'مرشح'], ['Parti', 'حزب'], ['Bulletin de vote', 'ورقة تصويت'], ['Urne', 'صندوق اقتراع'],
  ['Scrutin', 'اقتراع'], ['Majorité', 'أغلبية'], ['Opposition', 'معارضة'], ['Abstention', 'امتناع']
], [
  ['المرشح قدم برنامجه.', 'Le candidat a présenté son programme.'],
  ['وضعت الورقة في الصندوق.', 'J’ai mis le bulletin dans l’urne.'],
  ['حصل على الأغلبية.', 'Il a obtenu la majorité.'],
  ['المعارضة انتقدت القرار.', 'L’opposition a critiqué la décision.']
], [
  ['Le ___ a présenté son programme.', ['candidat', 'parti', 'scrutin'], 'candidat', 'المرشح.'],
  ['Il a obtenu la ___', ['majorité', 'opposition', 'abstention'], 'majorité', 'الأغلبية.'],
  ['« urne » means :', ['صندوق اقتراع', 'ورقة', 'حزب'], 'صندوق اقتراع', 'صندوق الاقتراع.'],
  ['« opposition » means :', ['معارضة', 'أغلبية', 'حزب'], 'معارضة', 'المعارضة.']
]),

L(63, 'Les questions sociales', [
  ['Société', 'مجتمع'], ['Inégalité', 'عدم مساواة'], ['Pauvreté', 'فقر'], ['Discrimination', 'تمييز'],
  ['Diversité', 'تنوع'], ['Inclusion', 'شمول'], ['Justice', 'عدالة'], ['Charité', 'عمل خيري'],
  ['Bien-être', 'رفاهية'], ['Droits de l’homme', 'حقوق الإنسان']
], [
  ['المساواة مهمة.', 'L’égalité est importante.'],
  ['الفقر مشكلة.', 'La pauvreté est un problème.'],
  ['التمييز غير مقبول.', 'La discrimination est inacceptable.'],
  ['التنوع قوة.', 'La diversité est une force.']
], [
  ['L’___ est importante.', ['égalité', 'pauvreté', 'discrimination'], 'égalité', 'المساواة.'],
  ['La ___ est un problème.', ['pauvreté', 'diversité', 'justice'], 'pauvreté', 'الفقر.'],
  ['« inégalité » means :', ['عدم مساواة', 'مساواة', 'تنوع'], 'عدم مساواة', 'عدم المساواة.'],
  ['« droits de l’homme » means :', ['حقوق الإنسان', 'عدالة', 'رفاهية'], 'حقوق الإنسان', 'حقوق الإنسان.']
]),

L(64, 'L’immigration et la diversité', [
  ['Immigration', 'هجرة'], ['Immigrant', 'مهاجر'], ['Intégration', 'اندماج'], ['Culture', 'ثقافة'],
  ['Langue', 'لغة'], ['Identité', 'هوية'], ['Tolérance', 'تسامح'], ['Préjugé', 'تحيز']
], [
  ['الهجرة موضوع مهم.', 'L’immigration est un sujet important.'],
  ['الاندماج ضروري.', 'L’intégration est nécessaire.'],
  ['الثقافة تتغير.', 'La culture change.'],
  ['التسامح مهم.', 'La tolérance est importante.']
], [
  ['L’___ est un sujet important.', ['immigration', 'intégration', 'identité'], 'immigration', 'الهجرة.'],
  ['L’___ est nécessaire.', ['intégration', 'immigration', 'tolérance'], 'intégration', 'الاندماج.'],
  ['« préjugé » means :', ['تحيز', 'تسامح', 'هوية'], 'تحيز', 'التحيز.'],
  ['« tolérance » means :', ['تسامح', 'تحيز', 'اندماج'], 'تسامح', 'التسامح.']
]),

L(65, 'L’environnement et le climat', [
  ['Changement climatique', 'تغير المناخ'], ['Réchauffement global', 'الاحتباس الحراري'], ['Effet de serre', 'تأثير الدفيئة'],
  ['Empreinte carbone', 'بصمة كربونية'], ['Émission', 'انبعاث'], ['Durable', 'مستدام'],
  ['Renouvelable', 'متجدد'], ['Déforestation', 'إزالة الغابات'], ['Écosystème', 'نظام بيئي'], ['Biodiversité', 'تنوع حيوي']
], [
  ['تغير المناخ مشكلة كبيرة.', 'Le changement climatique est un grand problème.'],
  ['يجب تقليل الانبعاثات.', 'Nous devons réduire les émissions.'],
  ['الطاقة المتجددة مهمة.', 'L’énergie renouvelable est importante.'],
  ['إزالة الغابات خطيرة.', 'La déforestation est dangereuse.']
], [
  ['Le ___ climatique est un problème.', ['changement', 'effet', 'empreinte'], 'changement', 'تغير المناخ.'],
  ['Nous devons réduire les ___', ['émissions', 'écosystèmes', 'empreintes'], 'émissions', 'الانبعاثات.'],
  ['« durable » means :', ['مستدام', 'متجدد', 'خطير'], 'مستدام', 'مستدام.'],
  ['« biodiversité » means :', ['تنوع حيوي', 'انبعاث', 'غابات'], 'تنوع حيوي', 'التنوع الحيوي.']
]),

L(66, 'L’écologie et la durabilité', [
  ['Écologie', 'إيكولوجيا'], ['Pollution', 'تلوث'], ['Déchets', 'نفايات'], ['Recycler', 'يعيد التدوير'],
  ['Réutiliser', 'يعيد الاستخدام'], ['Réduire', 'يقلل'], ['Décharge', 'مكب نفايات'], ['Plastique', 'بلاستيك'],
  ['Toxique', 'سام'], ['Éliminer', 'يتخلص']
], [
  ['التلوث يزداد.', 'La pollution augmente.'],
  ['يجب إعادة التدوير.', 'Nous devons recycler.'],
  ['البلاستيك خطر.', 'Le plastique est dangereux.'],
  ['تخلص من النفايات بشكل صحيح.', 'Élimine les déchets correctement.']
], [
  ['Nous devons ___', ['recycler', 'polluer', 'éliminer'], 'recycler', 'إعادة التدوير.'],
  ['___ est dangereux.', ['Le plastique', 'Les déchets', 'Recycler'], 'Le plastique', 'البلاستيك.'],
  ['« toxique » means :', ['سام', 'آمن', 'نظيف'], 'سام', 'سام.'],
  ['« décharge » means :', ['مكب نفايات', 'مصنع', 'حديقة'], 'مكب نفايات', 'مكب النفايات.']
]),

L(67, 'Les médias et l’information', [
  ['Titre', 'عنوان رئيسي'], ['Journaliste', 'صحفي'], ['Diffusion', 'بث'], ['Médias', 'إعلام'],
  ['Couverture', 'تغطية'], ['Dernière minute', 'خبر عاجل'], ['Source', 'مصدر'], ['Interview', 'مقابلة'],
  ['Article', 'مقال'], ['Éditorial', 'مقال افتتاحي']
], [
  ['العنوان الرئيسي مثير.', 'Le titre est choquant.'],
  ['الصحفي يكتب مقالاً.', 'Le journaliste écrit un article.'],
  ['البث مباشر.', 'La diffusion est en direct.'],
  ['المصدر موثوق.', 'La source est fiable.']
], [
  ['Le ___ est choquant.', ['titre', 'source', 'couverture'], 'titre', 'العنوان.'],
  ['La ___ est fiable.', ['source', 'titre', 'article'], 'source', 'المصدر.'],
  ['« dernière minute » means :', ['خبر عاجل', 'مقال', 'مقابلة'], 'خبر عاجل', 'خبر عاجل.'],
  ['« éditorial » means :', ['مقال افتتاحي', 'خبر', 'تغطية'], 'مقال افتتاحي', 'مقال افتتاحي.']
]),

L(68, 'Les réseaux sociaux', [
  ['Publication', 'منشور'], ['J’aime', 'إعجاب'], ['Commentaire', 'تعليق'], ['Partager', 'مشاركة'],
  ['Abonné', 'متابع'], ['Fil', 'تغذية'], ['Profil', 'ملف شخصي'], ['Notification', 'إشعار'],
  ['Influenceur', 'مؤثر'], ['Viral', 'فيروسي']
], [
  ['أنشر صورة كل يوم.', 'Je publie une photo chaque jour.'],
  ['إعجابات كثيرة على الصورة.', 'Beaucoup de j’aime sur la photo.'],
  ['أضفت تعليقاً.', 'J’ai ajouté un commentaire.'],
  ['لدي إشعارات جديدة.', 'J’ai de nouvelles notifications.']
], [
  ['J’ai ___ une photo hier.', ['publié', 'publie', 'publierai'], 'publié', 'الماضي = passé composé.'],
  ['Elle a 10 000 ___', ['abonnés', 'commentaires', 'publications'], 'abonnés', 'متابعين.'],
  ['« profil » means :', ['ملف شخصي', 'منشور', 'إعجاب'], 'ملف شخصي', 'الملف الشخصي.'],
  ['« notification » means :', ['إشعار', 'تعليق', 'مشاركة'], 'إشعار', 'الإشعار.']
]),

L(69, 'La presse et la liberté d’expression', [
  ['Presse', 'صحافة'], ['Liberté d’expression', 'حرية التعبير'], ['Censure', 'رقابة'], ['Journal', 'صحيفة'],
  ['Abonnement', 'اشتراك'], ['Reportage', 'تقرير'], ['Enquête', 'تحقيق'], ['Opinion', 'رأي']
], [
  ['حرية التعبير مهمة.', 'La liberté d’expression est importante.'],
  ['الرقابة ممنوعة.', 'La censure est interdite.'],
  ['قرأت الصحيفة اليوم.', 'J’ai lu le journal aujourd’hui.'],
  ['أنا مشترك في الصحيفة.', 'Je suis abonné au journal.']
], [
  ['La liberté d’___ est importante.', ['expression', 'presse', 'opinion'], 'expression', 'حرية التعبير.'],
  ['La ___ est interdite.', ['censure', 'presse', 'enquête'], 'censure', 'الرقابة.'],
  ['« enquête » means :', ['تحقيق', 'تقرير', 'رأي'], 'تحقيق', 'التحقيق.'],
  ['« abonnement » means :', ['اشتراك', 'صحيفة', 'رأي'], 'اشتراك', 'الاشتراك.']
]),

L(70, 'La technologie et l’IA', [
  ['Intelligence artificielle', 'ذكاء اصطناعي'], ['Apprentissage automatique', 'تعلم آلي'], ['Algorithme', 'خوارزمية'],
  ['Robot', 'روبوت'], ['Automatisation', 'أتمتة'], ['Données', 'بيانات'], ['Programmation', 'برمجة'],
  ['Chatbot', 'روبوت محادثة'], ['Autonome', 'ذاتي'], ['Virtuel', 'افتراضي']
], [
  ['الذكاء الاصطناعي يتطور بسرعة.', 'L’IA se développe rapidement.'],
  ['الخوارزمية تحلل البيانات.', 'L’algorithme analyse les données.'],
  ['الروبوتات تعمل في المصانع.', 'Les robots travaillent dans les usines.'],
  ['الأتمتة توفر الوقت.', 'L’automatisation fait gagner du temps.']
], [
  ['IA means :', ['intelligence artificielle', 'internet automatique', 'entrée avancée'], 'intelligence artificielle', 'الذكاء الاصطناعي.'],
  ['___ analyse les données.', ['L’algorithme', 'Le robot', 'Le chatbot'], 'L’algorithme', 'الخوارزمية.'],
  ['« automatisation » means :', ['أتمتة', 'برمجة', 'بيانات'], 'أتمتة', 'الأتمتة.'],
  ['« autonome » means :', ['ذاتي', 'افتراضي', 'آلي'], 'ذاتي', 'ذاتي.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_FR_B2.push(

L(71, 'La science et la recherche', [
  ['Recherche', 'بحث'], ['Expérience', 'تجربة'], ['Hypothèse', 'فرضية'], ['Preuve', 'دليل'],
  ['Théorie', 'نظرية'], ['Découverte', 'اكتشاف'], ['Données', 'بيانات'], ['Laboratoire', 'مختبر'],
  ['Analyse', 'تحليل'], ['Résultats', 'نتائج']
], [
  ['نجري بحثاً.', 'Nous faisons de la recherche.'],
  ['التجربة نجحت.', 'L’expérience a réussi.'],
  ['النظرية مثبتة.', 'La théorie est prouvée.'],
  ['الاكتشاف مذهل.', 'La découverte est étonnante.']
], [
  ['Nous faisons de la ___', ['recherche', 'théorie', 'découverte'], 'recherche', 'بحث.'],
  ['L’___ a réussi.', ['expérience', 'hypothèse', 'données'], 'expérience', 'تجربة.'],
  ['« hypothèse » means :', ['فرضية', 'نظرية', 'دليل'], 'فرضية', 'الفرضية.'],
  ['« preuve » means :', ['دليل', 'بيانات', 'تحليل'], 'دليل', 'الدليل.']
]),

L(72, 'Les découvertes et inventions', [
  ['Invention', 'اختراع'], ['Inventeur', 'مخترع'], ['Découverte', 'اكتشاف'], ['Brevet', 'براءة اختراع'],
  ['Innovation', 'ابتكار'], ['Avancée', 'تقدم'], ['Percée', 'اختراق'], ['Prototype', 'نموذج أولي']
], [
  ['الاختراع مذهل.', 'L’invention est étonnante.'],
  ['المخترع مشهور.', 'L’inventeur est célèbre.'],
  ['هذا ابتكار مهم.', 'C’est une innovation importante.'],
  ['سجلنا براءة اختراع.', 'Nous avons déposé un brevet.']
], [
  ['L’___ est étonnante.', ['invention', 'brevet', 'prototype'], 'invention', 'الاختراع.'],
  ['L’___ est célèbre.', ['inventeur', 'invention', 'avancée'], 'inventeur', 'المخترع.'],
  ['« brevet » means :', ['براءة اختراع', 'اكتشاف', 'ابتكار'], 'براءة اختراع', 'براءة الاختراع.'],
  ['« percée » means :', ['اختراق', 'ابتكار', 'تقدم'], 'اختراق', 'الاختراق.']
]),

L(73, 'L’espace et l’exploration', [
  ['Espace', 'فضاء'], ['Univers', 'كون'], ['Planète', 'كوكب'], ['Galaxie', 'مجرة'],
  ['Astronaute', 'رائد فضاء'], ['Satellite', 'قمر صناعي'], ['Vaisseau spatial', 'مركبة فضائية'], ['Orbite', 'مدار'],
  ['Mission', 'مهمة'], ['Lancement', 'إطلاق']
], [
  ['الفضاء واسع.', 'L’espace est vaste.'],
  ['رواد الفضاء يعملون.', 'Les astronautes travaillent.'],
  ['القمر تابع للأرض.', 'La Lune est le satellite de la Terre.'],
  ['الإطلاق نجح.', 'Le lancement a réussi.']
], [
  ['L’___ est vaste.', ['espace', 'galaxie', 'orbite'], 'espace', 'الفضاء.'],
  ['Le ___ a réussi.', ['lancement', 'orbite', 'vaisseau'], 'lancement', 'الإطلاق.'],
  ['« astronaute » means :', ['رائد فضاء', 'مجرة', 'كوكب'], 'رائد فضاء', 'رائد الفضاء.'],
  ['« galaxie » means :', ['مجرة', 'كون', 'كوكب'], 'مجرة', 'المجرة.']
]),

L(74, 'La médecine et la santé publique', [
  ['Médecine', 'طب'], ['Santé publique', 'صحة عامة'], ['Vaccin', 'لقاح'], ['Épidémie', 'وباء'],
  ['Hôpital', 'مستشفى'], ['Urgence', 'طوارئ'], ['Diagnostic', 'تشخيص'], ['Traitement', 'علاج']
], [
  ['الطب يتقدم.', 'La médecine progresse.'],
  ['اللقاح مهم.', 'Le vaccin est important.'],
  ['الوباء انتشر.', 'L’épidémie s’est propagée.'],
  ['الطوارئ مفتوحة.', 'Les urgences sont ouvertes.']
], [
  ['La ___ progresse.', ['médecine', 'épidémie', 'urgence'], 'médecine', 'الطب.'],
  ['Le ___ est important.', ['vaccin', 'diagnostic', 'traitement'], 'vaccin', 'اللقاح.'],
  ['« épidémie » means :', ['وباء', 'لقاح', 'تشخيص'], 'وباء', 'الوباء.'],
  ['« traitement » means :', ['علاج', 'تشخيص', 'لقاح'], 'علاج', 'العلاج.']
]),

L(75, 'La psychologie et le bien-être', [
  ['Psychologie', 'علم النفس'], ['Stress', 'توتر'], ['Anxiété', 'قلق'], ['Dépression', 'اكتئاب'],
  ['Thérapie', 'علاج'], ['Méditation', 'تأمل'], ['Bien-être', 'رفاهية'], ['Équilibre', 'توازن']
], [
  ['أعاني من التوتر.', 'Je souffre de stress.'],
  ['أحتاج للاسترخاء.', 'J’ai besoin de me détendre.'],
  ['التأمل يساعد.', 'La méditation aide.'],
  ['الصحة النفسية مهمة.', 'La santé mentale est importante.']
], [
  ['Je souffre de ___', ['stress', 'méditation', 'thérapie'], 'stress', 'التوتر.'],
  ['La ___ aide.', ['méditation', 'anxiété', 'dépression'], 'méditation', 'التأمل.'],
  ['« anxiété » means :', ['قلق', 'توتر', 'اكتئاب'], 'قلق', 'القلق.'],
  ['« équilibre » means :', ['توازن', 'رفاهية', 'علاج'], 'توازن', 'التوازن.']
]),

L(76, 'La littérature', [
  ['Roman', 'رواية'], ['Poésie', 'شعر'], ['Auteur', 'مؤلف'], ['Intrigue', 'حبكة'],
  ['Personnage', 'شخصية'], ['Fiction', 'خيال'], ['Non-fiction', 'غير خيالي'], ['Biographie', 'سيرة'],
  ['Autobiographie', 'سيرة ذاتية'], ['Best-seller', 'الأكثر مبيعاً']
], [
  ['أقرأ رواية.', 'Je lis un roman.'],
  ['المؤلف مشهور.', 'L’auteur est célèbre.'],
  ['أحب الشعر.', 'J’aime la poésie.'],
  ['هذه السيرة الذاتية مؤثرة.', 'Cette autobiographie est émouvante.']
], [
  ['Je lis un ___', ['roman', 'auteur', 'poésie'], 'roman', 'الرواية.'],
  ['L’___ est célèbre.', ['auteur', 'roman', 'intrigue'], 'auteur', 'المؤلف.'],
  ['« fiction » means :', ['خيال', 'واقع', 'شعر'], 'خيال', 'الخيال.'],
  ['« biographie » means :', ['سيرة', 'رواية', 'شعر'], 'سيرة', 'السيرة.']
]),

L(77, 'Le cinéma et le théâtre', [
  ['Film', 'فيلم'], ['Cinéma', 'سينما'], ['Acteur', 'ممثل'], ['Réalisateur', 'مخرج'],
  ['Intrigue', 'حبكة'], ['Personnage', 'شخصية'], ['Suite', 'جزء ثانٍ'], ['Bande-annonce', 'إعلان']
], [
  ['شاهدت فيلماً رائعاً أمس.', 'J’ai regardé un excellent film hier.'],
  ['المخرج مشهور.', 'Le réalisateur est célèbre.'],
  ['الحبكة مثيرة.', 'L’intrigue est captivante.'],
  ['شخصيتي المفضلة هي البطل.', 'Mon personnage préféré est le héros.']
], [
  ['Le ___ est célèbre.', ['réalisateur', 'acteur', 'personnage'], 'réalisateur', 'المخرج.'],
  ['L’___ est captivante.', ['intrigue', 'bande-annonce', 'suite'], 'intrigue', 'الحبكة.'],
  ['« bande-annonce » means :', ['إعلان', 'فيلم', 'مخرج'], 'إعلان', 'الإعلان.'],
  ['« suite » means :', ['جزء ثانٍ', 'إعلان', 'فيلم أول'], 'جزء ثانٍ', 'الجزء الثاني.']
]),

L(78, 'Les arts et la culture', [
  ['Art', 'فن'], ['Peinture', 'رسم'], ['Sculpture', 'نحت'], ['Exposition', 'معرض'],
  ['Galerie', 'صالة عرض'], ['Chef-d’œuvre', 'تحفة فنية'], ['Musée', 'متحف'], ['Artiste', 'فنان']
], [
  ['المعرض مثير.', 'L’exposition est intéressante.'],
  ['النحت تحفة فنية.', 'La sculpture est un chef-d’œuvre.'],
  ['المتحف كبير.', 'Le musée est grand.'],
  ['الفنان مشهور.', 'L’artiste est célèbre.']
], [
  ['L’___ est intéressante.', ['exposition', 'galerie', 'musée'], 'exposition', 'المعرض.'],
  ['La ___ est un chef-d’œuvre.', ['sculpture', 'peinture', 'galerie'], 'sculpture', 'النحت.'],
  ['« chef-d’œuvre » means :', ['تحفة فنية', 'معرض', 'متحف'], 'تحفة فنية', 'تحفة فنية.'],
  ['« galerie » means :', ['صالة عرض', 'متحف', 'رسم'], 'صالة عرض', 'صالة العرض.']
]),

L(79, 'La musique', [
  ['Chanson', 'أغنية'], ['Chanteur', 'مغنٍ'], ['Groupe', 'فرقة'], ['Concert', 'حفل'],
  ['Paroles', 'كلمات الأغنية'], ['Instrument', 'آلة موسيقية'], ['Album', 'ألبوم'], ['Mélodie', 'لحن']
], [
  ['هذه أغنيتي المفضلة.', 'C’est ma chanson préférée.'],
  ['المغني مشهور.', 'Le chanteur est célèbre.'],
  ['لدينا حفل الليلة.', 'Nous avons un concert ce soir.'],
  ['أعزف على الجيتار.', 'Je joue de la guitare.']
], [
  ['J’aime cette ___', ['chanson', 'groupe', 'album'], 'chanson', 'الأغنية.'],
  ['Un groupe de musiciens :', ['groupe', 'album', 'chanteur'], 'groupe', 'الفرقة.'],
  ['« paroles » means :', ['كلمات الأغنية', 'لحن', 'آلة'], 'كلمات الأغنية', 'كلمات الأغنية.'],
  ['« instrument » means :', ['آلة موسيقية', 'أغنية', 'ألبوم'], 'آلة موسيقية', 'الآلة.']
]),

L(80, 'Le patrimoine et les traditions', [
  ['Patrimoine', 'تراث'], ['Tradition', 'تقليد'], ['Coutume', 'عرف'], ['Culture', 'ثقافة'],
  ['Folklore', 'فلكلور'], ['Génération', 'جيل'], ['Fête', 'عيد'], ['Rituel', 'طقس']
], [
  ['الثقافة العربية غنية.', 'La culture arabe est riche.'],
  ['هذا تقليد قديم.', 'C’est une vieille tradition.'],
  ['التراث مهم.', 'Le patrimoine est important.'],
  ['نحتفل بالمهرجان.', 'Nous célébrons la fête.']
], [
  ['La ___ est riche.', ['culture', 'coutume', 'rituel'], 'culture', 'الثقافة.'],
  ['C’est une vieille ___', ['tradition', 'patrimoine', 'fête'], 'tradition', 'التقليد.'],
  ['« patrimoine » means :', ['تراث', 'ثقافة', 'تقليد'], 'تراث', 'التراث.'],
  ['« rituel » means :', ['طقس', 'مهرجان', 'عرف'], 'طقس', 'الطقس.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_FR_B2.push(

L(81, 'Les études supérieures', [
  ['Université', 'جامعة'], ['Faculté', 'كلية'], ['Licence', 'إجازة'], ['Master', 'ماجستير'],
  ['Doctorat', 'دكتوراه'], ['Bourse', 'منحة'], ['Frais de scolarité', 'رسوم دراسية'], ['Campus', 'حرم جامعي']
], [
  ['أدرس في الجامعة.', 'J’étudie à l’université.'],
  ['حصلت على منحة.', 'J’ai obtenu une bourse.'],
  ['الرسوم مرتفعة.', 'Les frais de scolarité sont élevés.'],
  ['الجامعة كبيرة.', 'L’université est grande.']
], [
  ['J’étudie à l’___', ['université', 'bourse', 'faculté'], 'université', 'الجامعة.'],
  ['J’ai obtenu une ___', ['bourse', 'licence', 'faculté'], 'bourse', 'المنحة.'],
  ['« licence » means :', ['إجازة', 'ماجستير', 'دكتوراه'], 'إجازة', 'الإجازة.'],
  ['« frais de scolarité » means :', ['رسوم دراسية', 'منحة', 'كلية'], 'رسوم دراسية', 'الرسوم.']
]),

L(82, 'La formation continue', [
  ['Formation', 'تدريب'], ['Stage', 'تدريب'], ['Atelier', 'ورشة'], ['Séminaire', 'ندوة'],
  ['Diplôme', 'شهادة'], ['Certification', 'اعتماد'], ['Compétence', 'كفاءة'], ['Apprentissage', 'تعلّم']
], [
  ['أتابع تدريباً.', 'Je suis une formation.'],
  ['أحتاج إلى ورشة.', 'J’ai besoin d’un atelier.'],
  ['حصلت على شهادة.', 'J’ai obtenu un diplôme.'],
  ['التعلم المستمر مهم.', 'L’apprentissage continu est important.']
], [
  ['Je suis une ___', ['formation', 'certification', 'compétence'], 'formation', 'تدريب.'],
  ['J’ai besoin d’un ___', ['atelier', 'diplôme', 'apprentissage'], 'atelier', 'ورشة.'],
  ['« certification » means :', ['اعتماد', 'ورشة', 'تدريب'], 'اعتماد', 'الاعتماد.'],
  ['« compétence » means :', ['كفاءة', 'شهادة', 'تدريب'], 'كفاءة', 'الكفاءة.']
]),

L(83, 'Le voyage et le tourisme', [
  ['Destination', 'وجهة'], ['Itinéraire', 'مسار'], ['Hébergement', 'إقامة'], ['Souvenir', 'تذكار'],
  ['Attraction touristique', 'معلم سياحي'], ['Voyage organisé', 'رحلة منظمة'], ['Cuisine locale', 'مأكولات محلية'], ['Assurance voyage', 'تأمين سفر']
], [
  ['ما هي وجهتك؟', 'Quelle est ta destination ?'],
  ['أحتاج مساراً.', 'J’ai besoin d’un itinéraire.'],
  ['الإقامة جيدة.', 'L’hébergement est bon.'],
  ['أحب المأكولات المحلية.', 'J’aime la cuisine locale.']
], [
  ['Quelle est ta ___ ?', ['destination', 'souvenir', 'itinéraire'], 'destination', 'الوجهة.'],
  ['J’ai besoin d’un ___', ['itinéraire', 'hébergement', 'souvenir'], 'itinéraire', 'المسار.'],
  ['« hébergement » means :', ['إقامة', 'وجهة', 'تذكار'], 'إقامة', 'الإقامة.'],
  ['« souvenir » means :', ['تذكار', 'رحلة', 'وجهة'], 'تذكار', 'التذكار.']
]),

L(84, 'Les transports', [
  ['Embouteillage', 'زحام مروري'], ['Heure de pointe', 'ساعة الذروة'], ['Transports en commun', 'نقل عام'],
  ['Tarif', 'أجرة'], ['Piéton', 'مشاة'], ['Cycliste', 'راكب دراجة'], ['Voie', 'مسار'],
  ['Autoroute', 'طريق سريع'], ['Feu tricolore', 'إشارة مرور'], ['Passage piéton', 'معبر مشاة']
], [
  ['الزحام المروري فظيع.', 'L’embouteillage est terrible.'],
  ['أستخدم النقل العام.', 'J’utilise les transports en commun.'],
  ['ساعة الذروة مزدحمة.', 'L’heure de pointe est bondée.'],
  ['هناك إشارة مرور.', 'Il y a un feu tricolore.']
], [
  ['L’___ est terrible.', ['embouteillage', 'tarif', 'voie'], 'embouteillage', 'الزحام المروري.'],
  ['J’utilise les transports en ___', ['commun', 'piéton', 'tarif'], 'commun', 'النقل العام.'],
  ['« tarif » means :', ['أجرة', 'مسار', 'زحام'], 'أجرة', 'الأجرة.'],
  ['« piéton » means :', ['مشاة', 'سائق', 'راكب دراجة'], 'مشاة', 'المشاة.']
]),

L(85, 'La ville et la campagne', [
  ['Urbain', 'حضري'], ['Rural', 'ريفي'], ['Campagne', 'ريف'], ['Banlieue', 'ضاحية'],
  ['Centre-ville', 'وسط المدينة'], ['Trajet', 'تنقل'], ['Pollution', 'تلوث'], ['Calme', 'هادئ'],
  ['Bondé', 'مزدحم'], ['Équipements', 'مرافق']
], [
  ['الحياة في المدينة مزدحمة.', 'La vie urbaine est bondée.'],
  ['الريف هادئ.', 'La campagne est calme.'],
  ['أتنقل يومياً.', 'Je fais le trajet tous les jours.'],
  ['المدينة بها مرافق أكثر.', 'La ville a plus d’équipements.']
], [
  ['La vie ___ est bondée.', ['urbaine', 'rurale', 'campagne'], 'urbaine', 'الحضرية.'],
  ['La ___ est calme.', ['campagne', 'centre-ville', 'banlieue'], 'campagne', 'الريف.'],
  ['« rural » means :', ['ريفي', 'حضري', 'ضاحية'], 'ريفي', 'ريفي.'],
  ['« trajet » means :', ['تنقل', 'سكن', 'عمل'], 'تنقل', 'التنقل.']
]),

L(86, 'Le logement et l’immobilier', [
  ['Loyer', 'إيجار'], ['Hypothèque', 'رهن عقاري'], ['Propriétaire', 'مالك'], ['Locataire', 'مستأجر'],
  ['Bail', 'عقد إيجار'], ['Charges', 'خدمات'], ['Meublé', 'مفروش'], ['Caution', 'وديعة'],
  ['Quartier', 'حي'], ['Emménager', 'ينتقل للسكن']
], [
  ['أدفع الإيجار شهرياً.', 'Je paie le loyer mensuellement.'],
  ['المالك لطيف.', 'Le propriétaire est gentil.'],
  ['الشقة مفروشة.', 'L’appartement est meublé.'],
  ['أحتاج وديعة.', 'J’ai besoin d’une caution.']
], [
  ['Je paie le ___', ['loyer', 'caution', 'bail'], 'loyer', 'الإيجار.'],
  ['Le ___ est gentil.', ['propriétaire', 'locataire', 'caution'], 'propriétaire', 'المالك.'],
  ['« hypothèque » means :', ['رهن عقاري', 'إيجار', 'وديعة'], 'رهن عقاري', 'الرهن العقاري.'],
  ['« meublé » means :', ['مفروش', 'فارغ', 'جديد'], 'مفروش', 'مفروش.']
]),

L(87, 'Les achats et la consommation', [
  ['Consommateur', 'مستهلك'], ['Marque', 'ماركة'], ['Réduction', 'خصم'], ['Bonne affaire', 'صفقة'],
  ['Remboursement', 'استرداد'], ['Garantie', 'ضمان'], ['Achat', 'شراء'], ['Reçu', 'إيصال'],
  ['Carte de fidélité', 'بطاقة ولاء'], ['Acheter compulsivement', 'يشتري باندفاع']
], [
  ['المستهلك يشتري كثيراً.', 'Le consommateur achète beaucoup.'],
  ['هذه ماركة مشهورة.', 'C’est une marque célèbre.'],
  ['كانت صفقة رابحة.', 'C’était une bonne affaire.'],
  ['أريد استرداد أموالي.', 'Je veux un remboursement.']
], [
  ['C’est une ___ célèbre.', ['marque', 'bonne affaire', 'achat'], 'marque', 'الماركة.'],
  ['C’était une ___', ['bonne affaire', 'marque', 'reçu'], 'bonne affaire', 'الصفقة.'],
  ['« consommateur » means :', ['مستهلك', 'بائع', 'ماركة'], 'مستهلك', 'المستهلك.'],
  ['« achat » means :', ['شراء', 'بيع', 'استرداد'], 'شراء', 'الشراء.']
]),

L(88, 'La cuisine et la gastronomie', [
  ['Recette', 'وصفة'], ['Ingrédient', 'مكوّن'], ['Cuisine', 'مطبخ / طعام'], ['Griller', 'يشوي'],
  ['Rôtir', 'يحمّر'], ['Bouillir', 'يغلي'], ['Frire', 'يقلي'], ['Cuire au four', 'يخبز'],
  ['Assaisonnement', 'توابل'], ['Délicieux', 'لذيذ']
], [
  ['الوصفة سهلة.', 'La recette est facile.'],
  ['ما هي المكونات؟', 'Quels sont les ingrédients ?'],
  ['الطعام لذيذ.', 'La nourriture est délicieuse.'],
  ['أحب المأكولات الإيطالية.', 'J’aime la cuisine italienne.']
], [
  ['La ___ est facile.', ['recette', 'cuisine', 'assaisonnement'], 'recette', 'الوصفة.'],
  ['La nourriture est ___.', ['délicieuse', 'cuisine', 'ingrédient'], 'délicieuse', 'لذيذ.'],
  ['« cuisine » means :', ['مطبخ / طعام', 'وصفة', 'مكون'], 'مطبخ / طعام', 'المطبخ.'],
  ['« assaisonnement » means :', ['توابل', 'مكون', 'وصفة'], 'توابل', 'التوابل.']
]),

L(89, 'Les loisirs et les hobbies', [
  ['Loisir', 'هواية'], ['Passe-temps', 'تسلية'], ['Collectionner', 'يجمع'], ['Photographie', 'تصوير'],
  ['Jardinage', 'بستنة'], ['Tricot', 'حياكة'], ['Échecs', 'شطرنج'], ['Pêche', 'صيد'],
  ['Randonnée', 'مشي طويل'], ['Peinture', 'رسم']
], [
  ['هوايتي التصوير.', 'Mon hobby est la photographie.'],
  ['أحب جمع الطوابع.', 'J’aime collectionner les timbres.'],
  ['البستنة مريحة.', 'Le jardinage est relaxant.'],
  ['ألعب الشطرنج.', 'Je joue aux échecs.']
], [
  ['Mon ___ est la photographie.', ['hobby', 'passe-temps', 'collectionner'], 'hobby', 'الهواية.'],
  ['J’aime ___ les timbres.', ['collectionner', 'collectionne', 'collection'], 'collectionner', 'جمع.'],
  ['« passe-temps » means :', ['تسلية', 'هواية', 'عمل'], 'تسلية', 'التسلية.'],
  ['« tricot » means :', ['حياكة', 'رسم', 'صيد'], 'حياكة', 'الحياكة.']
]),

L(90, 'Le sport', [
  ['Athlète', 'رياضي'], ['Championnat', 'بطولة'], ['Tournoi', 'دورة'], ['Arbitre', 'حكم'],
  ['Spectateur', 'متفرج'], ['Score', 'نتيجة'], ['Entraîneur', 'مدرب'], ['Coéquipier', 'زميل فريق'],
  ['Adversaire', 'خصم'], ['Médaille', 'ميدالية']
], [
  ['الفريق فاز بالمباراة.', 'L’équipe a gagné le match.'],
  ['البطولة تبدأ غداً.', 'Le championnat commence demain.'],
  ['الحكم أعطى بطاقة حمراء.', 'L’arbitre a donné un carton rouge.'],
  ['فاز بالميدالية الذهبية.', 'Il a gagné la médaille d’or.']
], [
  ['Le ___ commence demain.', ['championnat', 'médaille', 'arbitre'], 'championnat', 'البطولة.'],
  ['L’___ a donné un carton rouge.', ['arbitre', 'entraîneur', 'spectateur'], 'arbitre', 'الحكم.'],
  ['« spectateur » means :', ['متفرج', 'لاعب', 'مدرب'], 'متفرج', 'المتفرج.'],
  ['« adversaire » means :', ['خصم', 'زميل', 'حكم'], 'خصم', 'الخصم.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_FR_B2.push(

L(91, 'La communication', [
  ['Communication', 'تواصل'], ['Message', 'رسالة'], ['Destinataire', 'مستلم'], ['Expéditeur', 'مرسل'],
  ['Retour', 'رد'], ['Échange', 'تبادل'], ['Clair', 'واضح'], ['Précis', 'دقيق']
], [
  ['سأرسل لك رسالة.', 'Je vais t’envoyer un message.'],
  ['التواصل مهم.', 'La communication est importante.'],
  ['الرد واضح.', 'La réponse est claire.'],
  ['التبادل مفيد.', 'L’échange est utile.']
], [
  ['Je vais t’envoyer un ___', ['message', 'destinataire', 'échange'], 'message', 'رسالة.'],
  ['La ___ est importante.', ['communication', 'destinataire', 'expéditeur'], 'communication', 'التواصل.'],
  ['« expéditeur » means :', ['مرسل', 'مستلم', 'رسالة'], 'مرسل', 'المرسل.'],
  ['« destinataire » means :', ['مستلم', 'مرسل', 'رد'], 'مستلم', 'المستلم.']
]),

L(92, 'Les langues et la traduction', [
  ['Langue', 'لغة'], ['Traduction', 'ترجمة'], ['Traducteur', 'مترجم'], ['Interprète', 'مترجم شفهي'],
  ['Dialecte', 'لهجة'], ['Accent', 'لكنة'], ['Bilingue', 'ثنائي اللغة'], ['Courant', 'طليق']
], [
  ['أنا طليق في الإنجليزية.', 'Je parle couramment l’anglais.'],
  ['الترجمة صعبة.', 'La traduction est difficile.'],
  ['أحتاج مترجماً.', 'J’ai besoin d’un interprète.'],
  ['هو ثنائي اللغة.', 'Il est bilingue.']
], [
  ['Je parle ___ l’anglais.', ['couramment', 'bilingue', 'traducteur'], 'couramment', 'بطلاقة.'],
  ['Il est ___', ['bilingue', 'courant', 'traducteur'], 'bilingue', 'ثنائي اللغة.'],
  ['« accent » means :', ['لكنة', 'لهجة', 'لغة'], 'لكنة', 'اللكنة.'],
  ['« langue maternelle » means :', ['لغة أم', 'لغة أجنبية', 'لهجة'], 'لغة أم', 'اللغة الأم.']
]),

L(93, 'Les relations humaines', [
  ['Relation', 'علاقة'], ['Amitié', 'صداقة'], ['Confiance', 'ثقة'], ['Respect', 'احترام'],
  ['Amour', 'حب'], ['Partenaire', 'شريك'], ['Couple', 'زوجان'], ['Conflit', 'صراع']
], [
  ['علاقتنا قوية.', 'Notre relation est forte.'],
  ['الصداقة كنز.', 'L’amitié est un trésor.'],
  ['الثقة أساس أي علاقة.', 'La confiance est la base de toute relation.'],
  ['هم زوجان سعيدان.', 'Ils sont un couple heureux.']
], [
  ['Notre ___ est forte.', ['relation', 'amitié', 'confiance'], 'relation', 'العلاقة.'],
  ['La ___ est la base de toute relation.', ['confiance', 'amitié', 'amour'], 'confiance', 'الثقة.'],
  ['« conflit » means :', ['صراع', 'حب', 'صداقة'], 'صراع', 'الصراع.'],
  ['« couple » means :', ['زوجان', 'فرد', 'عائلة'], 'زوجان', 'الزوجان.']
]),

L(94, 'La famille et les générations', [
  ['Famille', 'عائلة'], ['Parent', 'قريب'], ['Génération', 'جيل'], ['Grands-parents', 'الأجداد'],
  ['Petits-enfants', 'الأحفاد'], ['Belle-famille', 'أهل الزوج'], ['Frères et sœurs', 'الأشقاء'], ['Jumeau', 'توأم']
], [
  ['عائلتي كبيرة.', 'Ma famille est grande.'],
  ['أشقائي ثلاثة.', 'J’ai trois frères et sœurs.'],
  ['جدي هو الجيل الأكبر.', 'Mon grand-père est la génération la plus âgée.'],
  ['هم توأم.', 'Ils sont jumeaux.']
], [
  ['Ma ___ est grande.', ['famille', 'génération', 'jumeau'], 'famille', 'العائلة.'],
  ['J’ai trois ___', ['frères et sœurs', 'grands-parents', 'jumeaux'], 'frères et sœurs', 'الأشقاء.'],
  ['« génération » means :', ['جيل', 'عائلة', 'أجداد'], 'جيل', 'الجيل.'],
  ['« jumeau » means :', ['توأم', 'ابن عم', 'جار'], 'توأم', 'التوأم.']
]),

L(95, 'Les émotions', [
  ['Ému', 'متأثر'], ['Fier', 'فخور'], ['Jaloux', 'غيور'], ['Déçu', 'محبط'],
  ['Reconnaissant', 'ممتن'], ['Confus', 'مرتبك'], ['Inquiet', 'قلق'], ['Soulagé', 'مرتاح']
], [
  ['أنا متحمس للرحلة.', 'Je suis ému pour le voyage.'],
  ['أنا فخور بك.', 'Je suis fier de toi.'],
  ['أنا ممتن لمساعدتك.', 'Je suis reconnaissant pour ton aide.'],
  ['أشعر بالقلق.', 'Je me sens inquiet.']
], [
  ['Je suis ___ de toi.', ['fier', 'jaloux', 'soulagé'], 'fier', 'فخور.'],
  ['Je suis ___ pour ton aide.', ['reconnaissant', 'jaloux', 'inquiet'], 'reconnaissant', 'ممتن.'],
  ['« jaloux » means :', ['غيور', 'فخور', 'قلق'], 'غيور', 'غيور.'],
  ['« soulagé » means :', ['مرتاح', 'قلق', 'محبط'], 'مرتاح', 'مرتاح.']
]),

L(96, 'La personnalité et le caractère', [
  ['Sociable', 'اجتماعي'], ['Introverti', 'انطوائي'], ['Ambitieux', 'طموح'], ['Fiable', 'موثوق'],
  ['Honnête', 'صادق'], ['Généreux', 'كريم'], ['Patient', 'صبور'], ['Têtu', 'عنيد'],
  ['Optimiste', 'متفائل'], ['Pessimiste', 'متشائم']
], [
  ['هو شخص اجتماعي.', 'Il est sociable.'],
  ['هي طموحة.', 'Elle est ambitieuse.'],
  ['صديقي موثوق.', 'Mon ami est fiable.'],
  ['هو متفائل.', 'Il est optimiste.']
], [
  ['Il est ___.', ['sociable', 'introverti', 'têtu'], 'sociable', 'اجتماعي.'],
  ['Elle est ___.', ['ambitieuse', 'pessimiste', 'introvertie'], 'ambitieuse', 'طموحة.'],
  ['« têtu » means :', ['عنيد', 'صبور', 'كريم'], 'عنيد', 'عنيد.'],
  ['« pessimiste » means :', ['متشائم', 'متفائل', 'طموح'], 'متشائم', 'متشائم.']
]),

L(97, 'La prise de parole et l’argumentation', [
  ['Argument', 'حجة'], ['Exemple', 'مثال'], ['Preuve', 'دليل'], ['Conclusion', 'خلاصة'],
  ['Opinion', 'رأي'], ['Débat', 'نقاش'], ['Réfuter', 'يدحض'], ['Convaincre', 'يقنع']
], [
  ['حجتي قوية.', 'Mon argument est fort.'],
  ['أعطني مثالاً.', 'Donne-moi un exemple.'],
  ['الخلاصة واضحة.', 'La conclusion est claire.'],
  ['أريد أن أقنعك.', 'Je veux te convaincre.']
], [
  ['Mon ___ est fort.', ['argument', 'exemple', 'débat'], 'argument', 'حجة.'],
  ['Donne-moi un ___', ['exemple', 'argument', 'preuve'], 'exemple', 'مثال.'],
  ['« réfuter » means :', ['يدحض', 'يقنع', 'يناقش'], 'يدحض', 'يدحض.'],
  ['« convaincre » means :', ['يقنع', 'يدحض', 'يناقش'], 'يقنع', 'يقنع.']
]),

L(98, 'La gestion du temps', [
  ['Échéance', 'موعد نهائي'], ['Priorité', 'أولوية'], ['Multitâche', 'تعدد المهام'], ['Procrastiner', 'يؤجل'],
  ['Emploi du temps', 'جدول'], ['Agenda', 'أجندة'], ['Efficace', 'فعال'], ['Chronophage', 'مستهلك للوقت'],
  ['Organiser', 'ينظم'], ['Se concentrer', 'يركز']
], [
  ['يجب ترتيب أولوياتك.', 'Tu dois prioriser.'],
  ['لا تؤجل.', 'Ne procrastine pas.'],
  ['جدولي مزدحم.', 'Mon emploi du temps est chargé.'],
  ['أحتاج للتركيز.', 'J’ai besoin de me concentrer.']
], [
  ['Tu dois ___', ['prioriser', 'procrastiner', 'multitâche'], 'prioriser', 'ترتب أولوياتك.'],
  ['Mon ___ est chargé.', ['emploi du temps', 'priorité', 'concentration'], 'emploi du temps', 'جدولي.'],
  ['« procrastiner » means :', ['يؤجل', 'ينظم', 'يركز'], 'يؤجل', 'التأجيل.'],
  ['« chronophage » means :', ['مستهلك للوقت', 'سريع', 'فعال'], 'مستهلك للوقت', 'مستهلك للوقت.']
]),

L(99, 'Le succès et l’échec', [
  ['Réussir', 'ينجح'], ['Atteindre', 'يحقق'], ['Accomplir', 'ينجز'], ['Objectif', 'هدف'],
  ['Ambition', 'طموح'], ['Échec', 'فشل'], ['Surmonter', 'يتغلب على'], ['Lutter', 'يكافح'],
  ['Persévérance', 'مثابرة'], ['Potentiel', 'إمكانية']
], [
  ['نجحت في الامتحان.', 'J’ai réussi l’examen.'],
  ['حققت هدفي.', 'J’ai atteint mon objectif.'],
  ['تغلبنا على الصعوبات.', 'Nous avons surmonté les difficultés.'],
  ['المثابرة مهمة.', 'La persévérance est importante.']
], [
  ['J’ai ___ l’examen.', ['réussi', 'atteint', 'surmonté'], 'réussi', 'نجحت.'],
  ['J’ai ___ mon objectif.', ['atteint', 'réussi', 'lutté'], 'atteint', 'حققت.'],
  ['« surmonter » means :', ['يتغلب على', 'ينجح', 'يكافح'], 'يتغلب على', 'يتغلب على.'],
  ['« persévérance » means :', ['مثابرة', 'فشل', 'هدف'], 'مثابرة', 'المثابرة.']
]),

L(100, 'Révision finale B2', [
  ['Expérience', 'خبرة'], ['Améliorer', 'يحسن'], ['Réussir', 'يحقق'], ['Opportunité', 'فرصة'],
  ['Défi', 'تحدٍ'], ['Confiant', 'واثق'], ['Succès', 'نجاح'], ['Voyage', 'رحلة'],
  ['Objectif', 'هدف'], ['Persévérance', 'مثابرة']
], [
  ['تعلمت من تجربتي.', 'J’ai appris de mon expérience.'],
  ['أريد تحسين لغتي.', 'Je veux améliorer ma langue.'],
  ['هذه فرصة رائعة.', 'C’est une belle opportunité.'],
  ['التحديات تجعلنا أقوى.', 'Les défis nous rendent plus forts.']
], [
  ['Je veux ___ mon français.', ['améliorer', 'réussir', 'défier'], 'améliorer', 'أحسّن.'],
  ['C’est une belle ___', ['opportunité', 'persévérance', 'objectif'], 'opportunité', 'فرصة.'],
  ['« persévérance » means :', ['مثابرة', 'نجاح', 'تحدٍ'], 'مثابرة', 'المثابرة.'],
  ['« confiance » means :', ['ثقة', 'نجاح', 'خبرة'], 'ثقة', 'الثقة.']
])

);

/* ===== فحص السلامة ===== */
(function validateFrB2() {
  const lessons = window.LESSONS_FR_B2;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'fr-b2-' + String(index + 1).padStart(3, '0');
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
    console.error('FR B2 validation errors:', errors);
  } else {
    console.log('FR B2 loaded successfully: 100 lessons.');
  }
})();

})();