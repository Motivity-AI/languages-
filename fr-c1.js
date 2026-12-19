(function () {
'use strict';

window.LESSONS_FR_C1 = [];

const L = (n, t, w, s, c) => ({
  id: 'fr-c1-' + String(n).padStart(3, '0'),
  t, w, s, c
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_FR_C1.push(

L(1, 'Le passé simple', [
  ['je parlai', 'تحدثتُ'], ['il parla', 'تحدثَ'], ['je finis', 'أنهيتُ'], ['il finit', 'أنهى'],
  ['je vendis', 'بعتُ'], ['il vendit', 'باعَ'], ['nous fûmes', 'كنا'], ['ils eurent', 'كان لديهم']
], [
  ['تحدث الملك إلى شعبه.', 'Le roi parla à son peuple.'],
  ['أنهى الكتاب في عام 1990.', 'Il finit le livre en 1990.'],
  ['ولدت في باريس.', 'Je naquis à Paris.'],
  ['عاشوا في القاهرة.', 'Ils vécurent au Caire.']
], [
  ['Le roi ___ à son peuple.', ['parla', 'parlait', 'parlera'], 'parla', 'Passé simple.'],
  ['Il ___ le livre en 1990.', ['finit', 'finissait', 'finira'], 'finit', 'Passé simple من finir.'],
  ['Le passé simple est utilisé dans:', ['le récit littéraire', 'la conversation', 'les emails'], 'le récit littéraire', 'السرد الأدبي.'],
  ['Passé simple de « être » (nous):', ['nous fûmes', 'nous étions', 'nous serons'], 'nous fûmes', 'Passé simple.']
]),

L(2, 'L’imparfait du subjonctif', [
  ['que je fusse', 'أن أكون'], ['que tu fusses', 'أن تكون'], ['qu’il fût', 'أن يكون'], ['que nous fussions', 'أن نكون'],
  ['que j’eusse', 'أن أملك'], ['que tu eusses', 'أن تملك'], ['qu’il eût', 'أن يملك'], ['que nous eussions', 'أن نملك']
], [
  ['أردت أن يكون حاضراً.', 'Je voulus qu’il fût présent.'],
  ['رغم أنه كان غنياً، عمل.', 'Bien qu’il eût été riche, il travailla.'],
  ['قبل أن نبدأ، سكت.', 'Avant que nous eussions commencé, il se tut.'],
  ['أرادوا أن نكون هناك.', 'Ils voulurent que nous fussions là.']
], [
  ['Je voulus qu’il ___ présent.', ['fût', 'est', 'sera'], 'fût', 'Imparfait du subjonctif من être.'],
  ['Bien qu’il ___ riche, il travailla.', ['eût', 'a', 'aura'], 'eût', 'Imparfait du subjonctif من avoir.'],
  ['L’imparfait du subjonctif est utilisé dans:', ['la langue littéraire', 'la conversation', 'les SMS'], 'la langue littéraire', 'اللغة الأدبية.'],
  ['Imparfait du subjonctif de « être » (je):', ['que je fusse', 'que je sois', 'que je serais'], 'que je fusse', 'الصيغة الأدبية.']
]),

L(3, 'Le plus-que-parfait du subjonctif', [
  ['que j’eusse fait', 'أن أكون قد فعلت'], ['que tu eusses fait', 'أن تكون قد فعلت'], ['qu’il eût fait', 'أن يكون قد فعل'],
  ['que nous eussions fait', 'أن نكون قد فعلنا'], ['que j’eusse été', 'أن أكون قد كنت'], ['qu’il eût été', 'أن يكون قد كان'],
  ['que nous eussions été', 'أن نكون قد كنا'], ['que tu eusses été', 'أن تكون قد كنت']
], [
  ['أردت أن يكون قد فعل ذلك.', 'Je voulus qu’il eût fait cela.'],
  ['رغم أنه كان قد ذهب، عدنا.', 'Bien qu’il fût parti, nous revînmes.'],
  ['أتمنى لو كان قد أخبرني.', 'Je souhaitai qu’il m’eût prévenu.'],
  ['قبل أن يكون قد انتهى، غادرنا.', 'Avant qu’il eût fini, nous partîmes.']
], [
  ['Je voulus qu’il ___ fait cela.', ['eût', 'a', 'avait'], 'eût', 'Plus-que-parfait du subjonctif.'],
  ['Bien qu’il ___ parti, nous revînmes.', ['fût', 'est', 'était'], 'fût', 'Plus-que-parfait du subjonctif من partir.'],
  ['Plus-que-parfait du subjonctif exprime:', ['une action antérieure dans le passé littéraire', 'le présent', 'le futur'], 'une action antérieure dans le passé littéraire', 'حدث أسبق في الأدب.'],
  ['Plus-que-parfait du subjonctif de « être » (je):', ['que j’eusse été', 'que je sois', 'que je serais'], 'que j’eusse été', 'الصيغة الأدبية.']
]),

L(4, 'Le passé antérieur', [
  ['j’eus fait', 'كنت قد فعلت'], ['tu eus fait', 'كنتَ قد فعلت'], ['il eut fait', 'كان قد فعل'],
  ['nous eûmes fait', 'كنا قد فعلنا'], ['je fus allé', 'كنت قد ذهبت'], ['il fut allé', 'كان قد ذهب'],
  ['nous fûmes allés', 'كنا قد ذهبنا'], ['ils furent partis', 'كانوا قد رحلوا']
], [
  ['بعد أن أنهى، خرج.', 'Quand il eut fini, il sortit.'],
  ['بمجرد أن وصل، جلس.', 'Dès qu’il fut arrivé, il s’assit.'],
  ['بعد أن انتهت، غادرت.', 'Après qu’elle eut terminé, elle partit.'],
  ['بمجرد أن رحلوا، هدأ المكان.', 'Dès qu’ils furent partis, tout se calma.']
], [
  ['Quand il ___ fini, il sortit.', ['eut', 'a', 'avait'], 'eut', 'Passé antérieur.'],
  ['Dès qu’il ___ arrivé, il s’assit.', ['fut', 'est', 'était'], 'fut', 'Passé antérieur من arriver.'],
  ['Le passé antérieur est utilisé après:', ['quand, dès que, après que', 'si', 'parce que'], 'quand, dès que, après que', 'بعد quand/dès que.'],
  ['Passé antérieur de « faire » (il):', ['il eut fait', 'il a fait', 'il avait fait'], 'il eut fait', 'الصيغة الأدبية.']
]),

L(5, 'Le futur antérieur', [
  ['j’aurai fait', 'سأكون قد فعلت'], ['tu auras fait', 'ستكون قد فعلت'], ['il aura fait', 'سيكون قد فعل'],
  ['nous aurons fait', 'سنكون قد فعلنا'], ['je serai allé', 'سأكون قد ذهبت'], ['il sera allé', 'سيكون قد ذهب'],
  ['nous serons allés', 'سنكون قد ذهبنا'], ['ils seront partis', 'سيكونون قد رحلوا']
], [
  ['بحلول الغد سأكون قد أنهيت.', 'Demain, j’aurai fini.'],
  ['بحلول الساعة الخامسة سيكون قد غادر.', 'À cinq heures, il sera parti.'],
  ['عندما تصل، سأكون قد انتهيت.', 'Quand tu arriveras, j’aurai fini.'],
  ['قبل نهاية العام سنكون قد انتقلنا.', 'Avant la fin de l’année, nous aurons déménagé.']
], [
  ['Demain, j’___ fini.', ['aurai', 'ai', 'avais'], 'aurai', 'Futur antérieur.'],
  ['À cinq heures, il ___ parti.', ['sera', 'est', 'était'], 'sera', 'Futur antérieur من partir.'],
  ['Le futur antérieur exprime:', ['une action future accomplie avant une autre', 'le présent', 'le passé'], 'une action future accomplie avant une autre', 'حدث مستقبلي مكتمل قبل آخر.'],
  ['Futur antérieur de « faire » (je):', ['j’aurai fait', 'je ferai', 'j’ai fait'], 'j’aurai fait', 'التركيب.']
]),

L(6, 'Le conditionnel passé (formation)', [
  ['j’aurais fait', 'كنت سأفعل'], ['tu aurais fait', 'كنت ستفعل'], ['il aurait fait', 'كان سيفعل'],
  ['nous aurions fait', 'كنا سنفعل'], ['je serais allé', 'كنت سأذهب'], ['il serait allé', 'كان سيذهب'],
  ['nous serions allés', 'كنا سنذهب'], ['ils seraient partis', 'كانوا سيذهبون']
], [
  ['كنت سأساعدك لو استطعت.', 'Je t’aurais aidé si j’avais pu.'],
  ['كانت ستأتي لكنها كانت مريضة.', 'Elle serait venue mais elle était malade.'],
  ['كنا سنغادر مبكراً.', 'Nous serions partis tôt.'],
  ['كانوا سينجحون بسهولة.', 'Ils auraient réussi facilement.']
], [
  ['Je t’___ aidé si j’avais pu.', ['aurais', 'ai', 'avais'], 'aurais', 'Conditionnel passé.'],
  ['Elle ___ venue mais elle était malade.', ['serait', 'est', 'était'], 'serait', 'Conditionnel passé من venir.'],
  ['Le conditionnel passé est formé de:', ['avoir/être au conditionnel présent + participe passé', 'avoir au présent + participe', 'être à l’infinitif'], 'avoir/être au conditionnel présent + participe passé', 'التركيب الصحيح.'],
  ['Conditionnel passé de « faire » (je):', ['j’aurais fait', 'je ferais', 'j’ai fait'], 'j’aurais fait', 'التركيب.']
]),

L(7, 'Le conditionnel passé (emplois)', [
  ['regret', 'ندم'], ['reproche', 'لوم'], ['hypothèse', 'فرضية'], ['information non confirmée', 'معلومة غير مؤكدة'],
  ['j’aurais dû', 'كان ينبغي لي'], ['tu aurais pu', 'كان بإمكانك'], ['il aurait fallu', 'كان ينبغي'], ['on aurait dit', 'كأن']
], [
  ['كان ينبغي أن تدرس أكثر.', 'Tu aurais dû étudier plus.'],
  ['كان بإمكانك الفوز.', 'Tu aurais pu gagner.'],
  ['حسب الأخبار، كان سيرحل.', 'Selon les informations, il serait parti.'],
  ['كأنه لم يسمع شيئاً.', 'On aurait dit qu’il n’avait rien entendu.']
], [
  ['Tu ___ dû étudier plus.', ['aurais', 'as', 'avais'], 'aurais', 'Conditionnel passé = نصيحة/لوم.'],
  ['Tu ___ pu gagner.', ['aurais', 'as', 'avais'], 'aurais', 'Conditionnel passé = قدرة.'],
  ['« il aurait fallu » exprime:', ['un regret', 'une certitude', 'un futur'], 'un regret', 'ندم.'],
  ['Le conditionnel passé peut exprimer:', ['une information non confirmée', 'une certitude', 'un ordre'], 'une information non confirmée', 'معلومة غير مؤكدة.']
]),

L(8, 'Le subjonctif présent (formation avancée)', [
  ['que je fasse', 'أن أفعل'], ['que tu ailles', 'أن تذهب'], ['qu’il soit', 'أن يكون'], ['que nous ayons', 'أن نملك'],
  ['que vous veniez', 'أن تأتوا'], ['qu’ils puissent', 'أن يستطيعوا'], ['que je sache', 'أن أعرف'], ['qu’il faille', 'أن يجب']
], [
  ['يجب أن أفعل ذلك.', 'Il faut que je le fasse.'],
  ['أريد أن تذهب.', 'Je veux que tu ailles.'],
  ['يجب أن نكون هادئين.', 'Il faut que nous soyons calmes.'],
  ['أتمنى أن تعرف الحقيقة.', 'Je souhaite que tu saches la vérité.']
], [
  ['Il faut que je le ___', ['fasse', 'fais', 'ferai'], 'fasse', 'Subjonctif من faire.'],
  ['Je veux que tu ___', ['ailles', 'vas', 'iras'], 'ailles', 'Subjonctif من aller.'],
  ['Subjonctif de « savoir » (je):', ['que je sache', 'que je sais', 'que je saurai'], 'que je sache', 'Subjonctif irrégulier.'],
  ['Subjonctif de « falloir » (il):', ['qu’il faille', 'qu’il faut', 'qu’il faudra'], 'qu’il faille', 'Subjonctif irrégulier.']
]),

L(9, 'Le subjonctif présent (usages)', [
  ['volonté', 'إرادة'], ['sentiment', 'عاطفة'], ['doute', 'شك'], ['nécessité', 'ضرورة'],
  ['but', 'هدف'], ['concession', 'تنازل'], ['après un superlatif', 'بعد صيغة التفضيل'], ['après « le seul »', 'بعد « الوحيد »']
], [
  ['أريد أن تأتي.', 'Je veux que tu viennes.'],
  ['أخاف أن يتأخر.', 'Je crains qu’il soit en retard.'],
  ['يجب أن تذهب.', 'Il faut que tu partes.'],
  ['هو أفضل من رأيته.', 'C’est le meilleur que j’aie vu.']
], [
  ['Je veux que tu ___', ['viennes', 'viens', 'viendras'], 'viennes', 'Subjonctif بعد volonté.'],
  ['Je crains qu’il ___ en retard.', ['soit', 'est', 'sera'], 'soit', 'Subjonctif بعد crainte.'],
  ['Après « le meilleur que » on utilise:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif après superlatif.'],
  ['Le subjonctif exprime:', ['volonté / sentiment / doute / nécessité', 'certitude', 'réalité'], 'volonté / sentiment / doute / nécessité', 'هذه المعاني.']
]),

L(10, 'Le subjonctif passé', [
  ['que j’aie fait', 'أن أكون قد فعلت'], ['que tu sois venu', 'أن تكون قد جئت'], ['qu’il ait fini', 'أن يكون قد انتهى'],
  ['que nous ayons vu', 'أن نكون قد رأينا'], ['que j’aie été', 'أن أكون قد كنت'], ['qu’il ait été', 'أن يكون قد كان'],
  ['que nous ayons été', 'أن نكون قد كنا'], ['que tu aies été', 'أن تكون قد كنت']
], [
  ['يجب أن تكون قد انتهيت.', 'Il faut que tu aies fini.'],
  ['رغم أنه جاء متأخراً.', 'Bien qu’il soit venu en retard.'],
  ['أأسف لأنني أخطأت.', 'Je regrette que j’aie fait une erreur.'],
  ['أتمنى أن يكون قد نجح.', 'Je souhaite qu’il ait réussi.']
], [
  ['Il faut que tu ___ fini.', ['aies', 'as', 'auras'], 'aies', 'Subjonctif passé.'],
  ['Bien qu’il ___ venu en retard.', ['soit', 'est', 'sera'], 'soit', 'Subjonctif passé من venir.'],
  ['Le subjonctif passé exprime:', ['une action antérieure', 'une action future', 'une action présente'], 'une action antérieure', 'حدث أسبق.'],
  ['Subjonctif passé de « être » (je):', ['que j’aie été', 'que je sois', 'que je serais'], 'que j’aie été', 'التركيب الصحيح.']
])

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_FR_C1.push(

L(11, 'Le subjonctif et les conjonctions', [
  ['bien que', 'رغم أن'], ['quoique', 'رغم أن'], ['avant que', 'قبل أن'], ['jusqu’à ce que', 'حتى'],
  ['pour que', 'لكي'], ['afin que', 'لكي'], ['à condition que', 'بشرط أن'], ['pourvu que', 'بشرط أن']
], [
  ['رغم أنه متعب، يعمل.', 'Bien qu’il soit fatigué, il travaille.'],
  ['قبل أن ترحل.', 'Avant que tu ne partes.'],
  ['أدرس لكي أنجح.', 'J’étudie pour que je réussisse.'],
  ['سآتي بشرط ألا تتأخر.', 'Je viendrai à condition que tu ne sois pas en retard.']
], [
  ['Bien qu’il ___ fatigué, il travaille.', ['soit', 'est', 'sera'], 'soit', 'Subjonctif بعد Bien que.'],
  ['Avant que tu ne ___', ['partes', 'pars', 'partiras'], 'partes', 'Subjonctif بعد Avant que.'],
  ['Après « pour que » on utilise:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['« afin que » est suivi de:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.']
]),

L(12, 'Le subjonctif après verbes impersonnels', [
  ['il faut que', 'يجب أن'], ['il est important que', 'من المهم أن'], ['il est possible que', 'من الممكن أن'], ['il vaut mieux que', 'من الأفضل أن'],
  ['il est dommage que', 'من المؤسف أن'], ['il semble que', 'يبدو أن'], ['il est nécessaire que', 'من الضروري أن'], ['il est temps que', 'حان الوقت أن']
], [
  ['يجب أن تدرس.', 'Il faut que tu étudies.'],
  ['من المهم أن نحضر.', 'Il est important que nous venions.'],
  ['من الأفضل أن تنام.', 'Il vaut mieux que tu dormes.'],
  ['حان الوقت للذهاب.', 'Il est temps que tu partes.']
], [
  ['Il faut que tu ___', ['étudies', 'étudies pas', 'étudieras'], 'étudies', 'Subjonctif.'],
  ['Il est important que nous ___', ['venions', 'venons', 'viendrons'], 'venions', 'Subjonctif.'],
  ['Après « il vaut mieux que » on utilise:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['« il est temps que » est suivi de:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.']
]),

L(13, 'Le subjonctif après les verbes de sentiment', [
  ['regretter que', 'يأسف أن'], ['craindre que', 'يخاف أن'], ['avoir peur que', 'يخاف أن'], ['être content que', 'يسعد أن'],
  ['être triste que', 'يحزن أن'], ['être étonné que', 'يُفاجأ أن'], ['être désolé que', 'يأسف أن'], ['se réjouir que', 'يفرح أن']
], [
  ['أأسف أنك رحلت.', 'Je regrette que tu sois parti.'],
  ['أخاف أن يتأخر.', 'Je crains qu’il soit en retard.'],
  ['يسعدني أن تنجح.', 'Je suis content que tu réussisses.'],
  ['يُفاجئني أنه يعرف.', 'Je suis étonné qu’il sache.']
], [
  ['Je regrette que tu ___ parti.', ['sois', 'es', 'seras'], 'sois', 'Subjonctif après regretter.'],
  ['Je crains qu’il ___ en retard.', ['soit', 'est', 'sera'], 'soit', 'Subjonctif après craindre.'],
  ['Après « être content que » on utilise:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['« être étonné que » est suivi de:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.']
]),

L(14, 'Le subjonctif dans les relatives', [
  ['le seul que', 'الوحيد الذي'], ['le premier que', 'الأول الذي'], ['le meilleur que', 'الأفضل الذي'], ['le plus... que', 'الأكثر... الذي'],
  ['rien qui', 'لا شيء الذي'], ['personne qui', 'لا أحد الذي'], ['chercher quelqu’un qui', 'يبحث عن شخص الذي'], ['vouloir quelque chose qui', 'يريد شيئاً الذي']
], [
  ['هو أفضل من رأيته.', 'C’est le meilleur que j’aie vu.'],
  ['أبحث عن شخص يعرف الإنجليزية.', 'Je cherche quelqu’un qui sache l’anglais.'],
  ['هذا أول كتاب قرأته.', 'C’est le premier livre que j’aie lu.'],
  ['لا يوجد شيء يعجبني.', 'Il n’y a rien qui me plaise.']
], [
  ['C’est le meilleur que j’___ vu.', ['aie', 'ai', 'aurais'], 'aie', 'Subjonctif après superlatif.'],
  ['Je cherche quelqu’un qui ___ l’anglais.', ['sache', 'sait', 'saura'], 'sache', 'Subjonctif après « chercher quelqu’un qui ».'],
  ['Après « le seul que » on utilise:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['Après « rien qui » on utilise:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.']
]),

L(15, 'Le subjonctif dans les concessives', [
  ['bien que', 'رغم أن'], ['quoique', 'رغم أن'], ['sans que', 'بدون أن'], ['à moins que', 'ما لم'],
  ['qui que', 'من كان'], ['quoi que', 'مهما'], ['où que', 'حيثما'], ['quel que soit', 'أياً كان']
], [
  ['رغم أنه متعب، يعمل.', 'Bien qu’il soit fatigué, il travaille.'],
  ['ذهب دون أن يقول شيئاً.', 'Il est parti sans qu’il dise rien.'],
  ['مهما فعلت، سأدعمك.', 'Quoi que tu fasses, je te soutiendrai.'],
  ['أياً كان القرار، سأقبله.', 'Quel que soit la décision, je l’accepterai.']
], [
  ['Bien qu’il ___ fatigué, il travaille.', ['soit', 'est', 'sera'], 'soit', 'Subjonctif après Bien que.'],
  ['Il est parti sans qu’il ___ rien.', ['dise', 'dit', 'dira'], 'dise', 'Subjonctif après sans que.'],
  ['Après « quoique » on utilise:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.'],
  ['« quoi que » est suivi de:', ['le subjonctif', 'l’indicatif', 'l’infinitif'], 'le subjonctif', 'Subjonctif.']
]),

L(16, 'La concordance des temps', [
  ['présent → présent', 'حاضر → حاضر'], ['présent → passé', 'حاضر → ماضٍ'], ['passé → imparfait', 'ماضٍ → ماضٍ ناقص'], ['passé → plus-que-parfait', 'ماضٍ → ماضٍ تام'],
  ['futur → conditionnel', 'مستقبل → شرط'], ['présent du subjonctif', 'حاضر الشرط'], ['imparfait du subjonctif', 'ماضي الشرط'], ['plus-que-parfait du subjonctif', 'ماضي الشرط التام']
], [
  ['أريد أن تأتي.', 'Je veux que tu viennes.'],
  ['أردت أن تأتي.', 'Je voulais que tu vinsses.'],
  ['أعتقد أنه سيأتي.', 'Je pense qu’il viendra.'],
  ['اعتقدت أنه سيأتي.', 'Je pensais qu’il viendrait.']
], [
  ['Je veux que tu ___', ['viennes', 'venais', 'viendras'], 'viennes', 'Présent → subjonctif présent.'],
  ['Je voulais que tu ___', ['vinsses', 'viennes', 'viendrais'], 'vinsses', 'Passé → subjonctif imparfait.'],
  ['Après un verbe au présent, le subjonctif est:', ['présent', 'imparfait', 'passé'], 'présent', 'Présent → présent.'],
  ['Après un verbe au passé, le subjonctif est:', ['imparfait', 'présent', 'futur'], 'imparfait', 'Passé → imparfait.']
]),

L(17, 'Le conditionnel dans le discours indirect', [
  ['il a dit que', 'قال إن'], ['il a promis que', 'وعد أن'], ['il a annoncé que', 'أعلن أن'], ['il a affirmé que', 'أكد أن'],
  ['il a expliqué que', 'أوضح أن'], ['il a ajouté que', 'أضاف أن'], ['il a répondu que', 'أجاب أن'], ['il a nié que', 'أنكر أن']
], [
  ['قال إنه سيسافر.', 'Il a dit qu’il voyagerait.'],
  ['وعد بأنه سيساعدني.', 'Il a promis qu’il m’aiderait.'],
  ['أكد أنه كان مشغولاً.', 'Il a affirmé qu’il était occupé.'],
  ['أضاف أنه سيعود.', 'Il a ajouté qu’il reviendrait.']
], [
  ['Il a dit qu’il ___', ['voyagerait', 'voyagera', 'voyage'], 'voyagerait', 'Futur → conditionnel.'],
  ['Il a promis qu’il m’___', ['aiderait', 'aidera', 'aide'], 'aiderait', 'Futur → conditionnel.'],
  ['Dans le discours indirect, le futur devient:', ['le conditionnel', 'le présent', 'l’imparfait'], 'le conditionnel', 'Futur → conditionnel.'],
  ['« il a affirmé que » est suivi de:', ['l’indicatif', 'le subjonctif', 'l’infinitif'], 'l’indicatif', 'Indicatif.']
]),

L(18, 'La voix passive (formes avancées)', [
  ['est fait', 'يُصنع'], ['a été fait', 'تم'], ['sera fait', 'سيُصنع'], ['était fait', 'كان يُصنع'],
  ['est en train d’être fait', 'يُفعل الآن'], ['vient d’être fait', 'تم للتو'], ['va être fait', 'سيُفعل'], ['aurait été fait', 'كان يمكن فعله']
], [
  ['القهوة تُزرع في البرازيل.', 'Le café est cultivé au Brésil.'],
  ['بُني هذا المنزل عام 1900.', 'Cette maison a été construite en 1900.'],
  ['سيُفتتح المتجر غداً.', 'La boutique sera ouverte demain.'],
  ['تم إرسال التقرير للتو.', 'Le rapport vient d’être envoyé.']
], [
  ['Le café ___ cultivé au Brésil.', ['est', 'a été', 'sera'], 'est', 'Passive présent.'],
  ['La maison ___ construite en 1900.', ['a été', 'est', 'sera'], 'a été', 'Passive passé composé.'],
  ['« vient d’être fait » exprime:', ['un passé très récent', 'un futur', 'un présent'], 'un passé très récent', 'ماضٍ قريب.'],
  ['La voix passive est formée de:', ['être + participe passé', 'avoir + participe passé', 'faire + infinitif'], 'être + participe passé', 'être + التصريف الثالث.']
]),

L(19, 'La voix passive et les modaux', [
  ['peut être fait', 'يمكن فعله'], ['doit être fait', 'يجب فعله'], ['devrait être fait', 'ينبغي فعله'], ['pourrait être fait', 'يمكن فعله'],
  ['aurait dû être fait', 'كان ينبغي فعله'], ['sera fait', 'سيُفعل'], ['a dû être fait', 'كان يجب فعله'], ['semble être fait', 'يبدو أنه تم']
], [
  ['يمكن رؤية النجوم بالليل.', 'Les étoiles peuvent être vues la nuit.'],
  ['يجب إنهاء العمل اليوم.', 'Le travail doit être fini aujourd’hui.'],
  ['ينبغي إرسال التقرير غداً.', 'Le rapport devrait être envoyé demain.'],
  ['كان ينبغي إنجاز العمل.', 'Le travail aurait dû être fait.']
], [
  ['Le travail ___ être fini aujourd’hui.', ['doit', 'est', 'a'], 'doit', 'Modal + être + participe.'],
  ['Les étoiles ___ être vues la nuit.', ['peuvent', 'sont', 'ont'], 'peuvent', 'Modal + être + participe.'],
  ['La voix passive avec modaux est:', ['modal + être + participe passé', 'modal + participe', 'modal + infinitif'], 'modal + être + participe passé', 'التركيب الصحيح.'],
  ['« aurait dû être fait » exprime:', ['un regret', 'une certitude', 'un futur'], 'un regret', 'ندم.']
]),

L(20, 'La voix pronominale passive', [
  ['se vend', 'يُباع'], ['se dit', 'يُقال'], ['se fait', 'يُفعل'], ['se voit', 'يُرى'],
  ['se boit', 'يُشرب'], ['se mange', 'يُؤكل'], ['se trouve', 'يوجد'], ['se construit', 'يُبنى']
], [
  ['هذا الكتاب يُباع في كل مكان.', 'Ce livre se vend partout.'],
  ['يقال إنه سينجح.', 'Il se dit qu’il va réussir.'],
  ['هذا يُشرب بارداً.', 'Cela se boit froid.'],
  ['هذا يُؤكل باليدين.', 'Cela se mange avec les mains.']
], [
  ['Ce livre ___ partout.', ['se vend', 'vend', 'est vendu'], 'se vend', 'Voix pronominale passive.'],
  ['Il ___ qu’il va réussir.', ['se dit', 'dit', 'est dit'], 'se dit', 'Se dit = يُقال.'],
  ['La voix pronominale passive utilise:', ['se + verbe à la 3e personne', 'être + participe', 'avoir + participe'], 'se + verbe à la 3e personne', 'se + فعل.'],
  ['« cela se mange » signifie:', ['يُؤكل', 'يأكل', 'أكل'], 'يُؤكل', 'مبني للمجهول.']
])

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_FR_C1.push(

L(21, 'Le discours indirect : temps et lieux', [
  ['maintenant → alors', 'الآن → حينها'], ['aujourd’hui → ce jour-là', 'اليوم → ذلك اليوم'], ['demain → le lendemain', 'غداً → اليوم التالي'],
  ['hier → la veille', 'أمس → اليوم السابق'], ['ici → là-bas', 'هنا → هناك'], ['ce → cela', 'هذا → ذلك'],
  ['la semaine prochaine → la suivante', 'الأسبوع القادم → التالي'], ['la semaine dernière → la précédente', 'الأسبوع الماضي → السابق']
], [
  ['"أنا هنا الآن" → قال إنه كان هناك حينها.', '"Je suis ici maintenant" → Il a dit qu’il était là-bas alors.'],
  ['"سأراك غداً" → قال إنه سيراني في اليوم التالي.', '"Je te verrai demain" → Il a dit qu’il me verrait le lendemain.'],
  ['"رأيته أمس" → قال إنه رآه في اليوم السابق.', '"Je l’ai vu hier" → Il a dit qu’il l’avait vu la veille.'],
  ['"الأسبوع القادم سأسافر" → قال إنه سيسافر الأسبوع التالي.', '"La semaine prochaine je voyagerai" → Il a dit qu’il voyagerait la semaine suivante.']
], [
  ['"aujourd’hui" devient:', ['ce jour-là', 'ce jour', 'le lendemain'], 'ce jour-là', 'Aujourd’hui → ce jour-là.'],
  ['"demain" devient:', ['le lendemain', 'hier', 'aujourd’hui'], 'le lendemain', 'Demain → le lendemain.'],
  ['"ici" devient:', ['là-bas', 'ce', 'cela'], 'là-bas', 'Ici → là-bas.'],
  ['"hier" devient:', ['la veille', 'le lendemain', 'ce jour-là'], 'la veille', 'Hier → la veille.']
]),

L(22, 'Le discours indirect : questions', [
  ['il a demandé si', 'سأل إذا'], ['il a demandé pourquoi', 'سأل لماذا'], ['il a demandé où', 'سأل أين'], ['il a demandé quand', 'سأل متى'],
  ['il a voulu savoir', 'أراد أن يعرف'], ['il s’est demandé', 'تساءل'], ['si', 'إذا'], ['ce que', 'ماذا']
], [
  ['سألني إذا كنت أعرف.', 'Il m’a demandé si je connaissais.'],
  ['سألني أين أعيش.', 'Il m’a demandé où j’habitais.'],
  ['أراد أن يعرف ماذا أفعل.', 'Il a voulu savoir ce que je faisais.'],
  ['تساءل لماذا تأخرت.', 'Il s’est demandé pourquoi j’étais en retard.']
], [
  ['Il m’a demandé ___ je connaissais.', ['si', 'que', 'ce que'], 'si', 'Si للسؤال المغلق.'],
  ['Il m’a demandé ___ j’habitais.', ['où', 'si', 'ce que'], 'où', 'Où للسؤال المفتوح.'],
  ['Les questions indirectes utilisent:', ['l’ordre de la phrase déclarative', 'l’ordre interrogatif', 'l’infinitif'], 'l’ordre de la phrase déclarative', 'ترتيب الجملة الطبيعية.'],
  ['« ce que » signifie:', ['ماذا', 'si', 'pourquoi'], 'ماذا', 'Ce que.']
]),

L(23, 'Le discours indirect : ordres et conseils', [
  ['il a dit de', 'قال أن'], ['il a demandé de', 'طلب أن'], ['il a ordonné de', 'أمر أن'], ['il a conseillé de', 'نصح أن'],
  ['il a prié de', 'توسل أن'], ['il a averti de', 'حذر أن'], ['il a rappelé de', 'ذكر أن'], ['il a interdit de', 'منع أن']
], [
  ['أخبرني أن أجلس.', 'Il m’a dit de m’asseoir.'],
  ['طلب مني ألا أتأخر.', 'Il m’a demandé de ne pas être en retard.'],
  ['نصحني أن أدرس.', 'Il m’a conseillé d’étudier.'],
  ['منعني من التدخين.', 'Il m’a interdit de fumer.']
], [
  ['Il m’a dit ___ m’asseoir.', ['de', 'à', 'pour'], 'de', 'Dire de + infinitif.'],
  ['Il m’a conseillé ___ étudier.', ['d’', 'de', 'à'], 'd’', 'Conseiller de + infinitif.'],
  ['Les ordres indirects utilisent:', ['de + infinitif', 'que + subjonctif', 'to + infinitif'], 'de + infinitif', 'De + infinitif.'],
  ['Les ordres négatifs utilisent:', ['de ne pas + infinitif', 'ne pas + infinitif', 'de + infinitif'], 'de ne pas + infinitif', 'De ne pas + infinitif.']
]),

L(24, 'Le discours indirect libre', [
  ['discours indirect libre', 'كلام منقول حر'], ['style littéraire', 'أسلوب أدبي'], ['pensée', 'فكرة'], ['narration', 'سرد'],
  ['sans guillemets', 'بدون علامات تنصيص'], ['sans « que »', 'بدون « que »'], ['temps du récit', 'أزمنة السرد'], ['point de vue', 'وجهة نظر']
], [
  ['كان سيرحل. لم يكن يعرف لماذا.', 'Il partirait. Il ne savait pas pourquoi.'],
  ['فكرت: لماذا هو غاضب؟', 'Elle pensa : pourquoi était-il en colère ?'],
  ['كان سيعود غداً. هكذا قرر.', 'Il reviendrait le lendemain. Ainsi l’avait-il décidé.'],
  ['لم يكن يعرف ماذا يفعل.', 'Il ne savait pas quoi faire.']
], [
  ['Le discours indirect libre est utilisé dans:', ['la littérature', 'les SMS', 'la conversation'], 'la littérature', 'الأدب.'],
  ['Le discours indirect libre se passe de:', ['guillemets et « que »', 'temps du récit', 'narration'], 'guillemets et « que »', 'بدون علامات تنصيص و que.'],
  ['« Il partirait. Il ne savait pas pourquoi. » est:', ['un discours indirect libre', 'un discours direct', 'un discours indirect'], 'un discours indirect libre', 'كلام منقول حر.'],
  ['Le discours indirect libre utilise:', ['les temps du récit', 'le présent', 'le futur simple'], 'les temps du récit', 'أزمنة السرد.']
]),

L(25, 'L’inversion (interrogation avancée)', [
  ['parlez-vous', 'هل تتحدثون'], ['avez-vous', 'هل لديكم'], ['êtes-vous', 'هل أنتم'], ['a-t-il', 'هل لديه'],
  ['peut-être', 'ربما'], ['inversion', 'قلب'], ['langue soutenue', 'لغة فصحى'], ['trait d’union', 'شرطة']
], [
  ['هل تتحدث الإنجليزية؟', 'Parlez-vous anglais ?'],
  ['هل لديك وقت؟', 'Avez-vous le temps ?'],
  ['هل هو طبيب؟', 'Est-il médecin ?'],
  ['ربما يأتي.', 'Peut-être viendra-t-il.']
], [
  ['هل تتحدث الإنجليزية؟', '___-vous anglais ?', ['Parlez', 'Parle', 'Parlez-vous'], 'Parlez', 'Inversion: Parlez-vous ?'],
  ['هل هو طبيب؟', '___-il médecin ?', ['Est', 'Es', 'Être'], 'Est', 'Inversion: Est-il ?'],
  ['L’inversion utilise:', ['un trait d’union', 'un point-virgule', 'un point'], 'un trait d’union', 'شرطة بين الفعل والفاعل.'],
  ['L’inversion est utilisée dans:', ['la langue soutenue', 'la langue familière', 'le langage SMS'], 'la langue soutenue', 'في اللغة الفصحى.']
]),

L(26, 'L’inversion après adverbes négatifs', [
  ['à peine', 'بالكاد'], ['rarement', 'نادراً'], ['jamais', 'أبداً'], ['nulle part', 'في أي مكان'],
  ['en aucun cas', 'لا بأي حال'], ['tout au plus', 'على الأكثر'], ['du moins', 'على الأقل'], ['inversion', 'قلب']
], [
  ['نادراً ما أذهب إلى هناك.', 'Rarement vais-je là-bas.'],
  ['بالكاد وصل حتى رنّ الهاتف.', 'À peine était-il arrivé que le téléphone a sonné.'],
  ['لم أرَ شيئاً كهذا من قبل.', 'Jamais je n’ai vu une telle chose.'],
  ['لا بأي حال يمكنني قبول ذلك.', 'En aucun cas je ne peux accepter cela.']
], [
  ['Rarement ___ là-bas.', ['vais-je', 'je vais', 'je vais pas'], 'vais-je', 'Inversion après Rarement.'],
  ['À peine ___ arrivé que le téléphone a sonné.', ['était-il', 'il était', 'était'], 'était-il', 'Inversion après À peine.'],
  ['L’inversion est utilisée après:', ['les adverbes négatifs en tête de phrase', 'les adverbes positifs', 'les noms'], 'les adverbes négatifs en tête de phrase', 'بعد الظروف المنفية.'],
  ['« en aucun cas » signifie:', ['لا بأي حال', 'toujours', 'parfois'], 'لا بأي حال', 'لا بأي حال.']
]),

L(27, 'Les phrases clivées', [
  ['c’est... qui', 'إنه... الذي'], ['c’est... que', 'إنه... الذي'], ['c’est... dont', 'إنه... به'], ['c’est... où', 'إنه... حيث'],
  ['c’est à... que', 'إنه إلى... من'], ['c’est pour... que', 'إنه من أجل...'], ['c’est avec... que', 'إنه مع...'], ['mise en relief', 'إبراز']
], [
  ['أنا من ساعدك.', 'C’est moi qui t’ai aidé.'],
  ['أحمد هو من اتصل.', 'C’est Ahmed qui a appelé.'],
  ['هذا الكتاب الذي أريده.', 'C’est ce livre que je veux.'],
  ['إنه لأجلك جئت.', 'C’est pour toi que je suis venu.']
], [
  ['___ moi qui t’ai aidé.', ['C’est', 'Il est', 'Ce sont'], 'C’est', 'C’est… qui.'],
  ['C’est Ahmed ___ a appelé.', ['qui', 'que', 'dont'], 'qui', 'C’est… qui (فاعل).'],
  ['« c’est… que » emphasises:', ['un objet', 'un sujet', 'un lieu'], 'un objet', 'المفعول.'],
  ['« c’est… qui » emphasises:', ['un sujet', 'un objet', 'un lieu'], 'un sujet', 'الفاعل.']
]),

L(28, 'Les phrases pseudo-clivées', [
  ['ce qui... c’est', 'ما... هو'], ['ce que... c’est', 'ما... هو'], ['ce dont... c’est', 'ما... به'], ['ce à quoi... c’est', 'ما... إليه'],
  ['l’essentiel', 'الأهم'], ['le problème', 'المشكلة'], ['la priorité', 'الأولوية'], ['le but', 'الهدف']
], [
  ['ما أحتاجه هو المال.', 'Ce dont j’ai besoin, c’est de l’argent.'],
  ['ما يهمني هو النتيجة.', 'Ce qui m’importe, c’est le résultat.'],
  ['ما أريده هو السلام.', 'Ce que je veux, c’est la paix.'],
  ['الأهم هو النجاح.', 'L’essentiel, c’est de réussir.']
], [
  ['___ j’ai besoin, c’est de l’argent.', ['Ce dont', 'Ce qui', 'Ce que'], 'Ce dont', 'Ce dont + avoir besoin.'],
  ['___ m’importe, c’est le résultat.', ['Ce qui', 'Ce que', 'Ce dont'], 'Ce qui', 'Ce qui + sujet.'],
  ['« ce que » est utilisé pour:', ['un objet direct', 'un sujet', 'un lieu'], 'un objet direct', 'المفعول المباشر.'],
  ['« ce qui » est utilisé pour:', ['un sujet', 'un objet', 'un lieu'], 'un sujet', 'الفاعل.']
]),

L(29, 'La mise en relief avec pronoms toniques', [
  ['moi', 'أنا'], ['toi', 'أنت'], ['lui', 'هو'], ['elle', 'هي'],
  ['nous', 'نحن'], ['vous', 'أنتم'], ['eux', 'هم'], ['elles', 'هن']
], [
  ['أنا، أوافق.', 'Moi, je suis d’accord.'],
  ['هو، لا يعرف.', 'Lui, il ne sait pas.'],
  ['نحن، سنذهب.', 'Nous, nous allons y aller.'],
  ['هم، رفضوا.', 'Eux, ils ont refusé.']
], [
  ['___, je suis d’accord.', ['Moi', 'Me', 'Mon'], 'Moi', 'Pronom tonique.'],
  ['___, il ne sait pas.', ['Lui', 'Le', 'Son'], 'Lui', 'Pronom tonique.'],
  ['Les pronoms toniques servent à:', ['mettre en relief', 'remplacer un verbe', 'former le futur'], 'mettre en relief', 'الإبراز.'],
  ['« eux » est:', ['un pronom tonique', 'un pronom réfléchi', 'un article'], 'un pronom tonique', 'ضمير توكيد.']
]),

L(30, 'Les pronoms relatifs composés', [
  ['lequel', 'الذي (مذكر)'], ['laquelle', 'التي (مؤنث)'], ['lesquels', 'الذين'], ['lesquelles', 'اللواتي'],
  ['auquel', 'إلى الذي'], ['à laquelle', 'إلى التي'], ['duquel', 'من الذي'], ['de laquelle', 'من التي']
], [
  ['الكتاب الذي أتحدث عنه.', 'Le livre auquel je pense.'],
  ['المدرسة التي أذهب إليها.', 'L’école à laquelle je vais.'],
  ['الأشخاص الذين أعتمد عليهم.', 'Les personnes sur lesquelles je compte.'],
  ['السبب الذي من أجله جئت.', 'La raison pour laquelle je suis venu.']
], [
  ['Le livre ___ je pense.', ['auquel', 'lequel', 'duquel'], 'auquel', 'Penser à → auquel.'],
  ['L’école ___ je vais.', ['à laquelle', 'auquel', 'duquel'], 'à laquelle', 'Aller à → à laquelle.'],
  ['« lequel » est utilisé pour:', ['les choses', 'les personnes seulement', 'les lieux seulement'], 'les choses', 'للأشياء.'],
  ['Après « de » on utilise:', ['duquel / de laquelle', 'auquel', 'lequel'], 'duquel / de laquelle', 'Duquel / de laquelle.']
])

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_FR_C1.push(

L(31, '« Dont » et les relatives prépositionnelles', [
  ['dont', 'الذي (من)'], ['parler de', 'يتحدث عن'], ['avoir besoin de', 'يحتاج إلى'], ['se souvenir de', 'يتذكر'],
  ['avoir peur de', 'يخاف من'], ['être fier de', 'فخور بـ'], ['rêver de', 'يحلم بـ'], ['se méfier de', 'يحذر من']
], [
  ['الكتاب الذي تحدثت عنه.', 'Le livre dont j’ai parlé.'],
  ['الشيء الذي أحتاجه.', 'La chose dont j’ai besoin.'],
  ['الشخص الذي أتذكره.', 'La personne dont je me souviens.'],
  ['النجاح الذي أنا فخور به.', 'Le succès dont je suis fier.']
], [
  ['Le livre ___ j’ai parlé.', ['dont', 'que', 'qui'], 'dont', 'Parler de → dont.'],
  ['La chose ___ j’ai besoin.', ['dont', 'que', 'qui'], 'dont', 'Avoir besoin de → dont.'],
  ['« dont » remplace:', ['de + nom', 'à + nom', 'le sujet'], 'de + nom', 'Dont = de + اسم.'],
  ['« dont » est utilisé avec:', ['verbes et adjectifs construits avec « de »', 'verbes avec « à »', 'sujets'], 'verbes et adjectifs construits avec « de »', 'مع الأفعال التي تأخذ de.']
]),

L(32, 'Le gérondif', [
  ['en faisant', 'فاعلاً'], ['en parlant', 'متحدثاً'], ['en mangeant', 'آكلاً'], ['en écrivant', 'كاتباً'],
  ['en courant', 'راكضاً'], ['en lisant', 'قارئاً'], ['en travaillant', 'عاملاً'], ['en chantant', 'مغنياً']
], [
  ['آكل وأشاهد التلفاز.', 'Je mange en regardant la télé.'],
  ['تحدث معي مبتسماً.', 'Il m’a parlé en souriant.'],
  ['أستمع إلى الموسيقى أثناء العمل.', 'J’écoute de la musique en travaillant.'],
  ['تعلمت الفرنسية بالسفر.', 'J’ai appris le français en voyageant.']
], [
  ['Je mange ___ regardant la télé.', ['en', 'à', 'de'], 'en', 'Gérondif: en + -ant.'],
  ['Il m’a parlé ___ souriant.', ['en', 'à', 'dans'], 'en', 'Gérondif.'],
  ['Le gérondif exprime:', ['simultanéité / manière / cause', 'le futur', 'le passé'], 'simultanéité / manière / cause', 'تزامن/طريقة/سبب.'],
  ['Gérondif de « manger »:', ['en mangeant', 'en mangé', 'en manger'], 'en mangeant', 'En + -ant.']
]),

L(33, 'Le participe présent', [
  ['faisant', 'فاعل'], ['parlant', 'متحدث'], ['mangeant', 'آكل'], ['écrivant', 'كاتب'],
  ['courant', 'راكض'], ['lisant', 'قارئ'], ['travaillant', 'عامل'], ['chantant', 'مغنٍ']
], [
  ['الطالب الذي يعمل بجد ينجح.', 'L’étudiant travaillant dur réussit.'],
  ['الأشخاص الذين يعيشون هنا سعداء.', 'Les personnes vivant ici sont heureuses.'],
  ['الكتاب الذي يحتوي على الصور مفيد.', 'Le livre contenant des images est utile.'],
  ['الرجل الذي يبتسم هو صديقي.', 'L’homme souriant est mon ami.']
], [
  ['L’étudiant ___ dur réussit.', ['travaillant', 'travaille', 'travaillé'], 'travaillant', 'Participe présent.'],
  ['Les personnes ___ ici sont heureuses.', ['vivant', 'vivent', 'vécu'], 'vivant', 'Participe présent.'],
  ['Le participe présent est formé de:', ['radical du verbe + -ant', 'infinitif + -ant', 'participe passé + -ant'], 'radical du verbe + -ant', 'القاعدة.'],
  ['Le participe présent peut exprimer:', ['la cause / le temps / la manière', 'le futur', 'le conditionnel'], 'la cause / le temps / la manière', 'السبب/الزمن/الطريقة.']
]),

L(34, 'Le participe passé composé', [
  ['ayant fait', 'بعد أن فعل'], ['étant allé', 'بعد أن ذهب'], ['après avoir fait', 'بعد أن فعل'], ['après être allé', 'بعد أن ذهب'],
  ['une fois', 'بمجرد'], ['terminé', 'منتهٍ'], ['fini', 'منجز'], ['parti', 'رحل']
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

L(35, 'La proposition participiale', [
  ['le train parti', 'بعد رحيل القطار'], ['la séance finie', 'بعد انتهاء الجلسة'], ['les enfants couchés', 'بعد نوم الأطفال'], ['le travail terminé', 'بعد إنهاء العمل'],
  ['une fois', 'بمجرد'], ['parti', 'رحل'], ['fini', 'انتهى'], ['terminé', 'منتهٍ']
], [
  ['بعد رحيل القطار، ذهبنا.', 'Le train parti, nous sommes partis.'],
  ['بعد انتهاء الجلسة، غادرنا.', 'La séance finie, nous avons quitté.'],
  ['بعد نوم الأطفال، هدأ المنزل.', 'Les enfants couchés, la maison s’est calmée.'],
  ['بعد إنهاء العمل، خرجنا.', 'Le travail terminé, nous sommes sortis.']
], [
  ['Le train ___, nous sommes partis.', ['parti', 'part', 'partait'], 'parti', 'Proposition participiale: nom + participe passé.'],
  ['La séance ___, nous avons quitté.', ['finie', 'finir', 'finit'], 'finie', 'Proposition participiale.'],
  ['La proposition participiale remplace:', ['une proposition subordonnée', 'un infinitif', 'un adverbe'], 'une proposition subordonnée', 'جملة فرعية.'],
  ['Elle exprime:', ['une action antérieure', 'une action future', 'une cause'], 'une action antérieure', 'حدث أسبق.']
]),

L(36, 'Le causatif « faire + infinitif »', [
  ['faire faire', 'يُرتب فعل شيء'], ['faire réparer', 'يصلح'], ['faire construire', 'يبني'], ['faire peindre', 'يدهن'],
  ['faire venir', 'يستدعي'], ['faire entrer', 'يُدخل'], ['faire sortir', 'يُخرج'], ['faire asseoir', 'يُجلس']
], [
  ['أصلحت سيارتي.', 'J’ai fait réparer ma voiture.'],
  ['بنيت منزلاً.', 'J’ai fait construire une maison.'],
  ['دهنت الجدار.', 'J’ai fait peindre le mur.'],
  ['أدخلته.', 'Je l’ai fait entrer.']
], [
  ['J’ai ___ réparer ma voiture.', ['fait', 'fais', 'faisais'], 'fait', 'Faire + infinitif (causatif).'],
  ['J’ai fait ___ le mur.', ['peindre', 'peint', 'peignant'], 'peindre', 'Faire + infinitif.'],
  ['Structure causative:', ['faire + infinitif', 'faire + participe', 'faire + nom'], 'faire + infinitif', 'Faire + infinitif.'],
  ['Elle signifie:', ['arranger pour que quelque chose soit fait', 'faire quelque chose soi-même', 'refuser de faire'], 'arranger pour que quelque chose soit fait', 'ترتيب فعل شيء.']
]),

L(37, '« Se faire » et « laisser » + infinitif', [
  ['se faire couper', 'يقص'], ['se faire réparer', 'يصلح لنفسه'], ['se faire construire', 'يبني لنفسه'], ['laisser faire', 'يدع'],
  ['laisser entrer', 'يسمح بالدخول'], ['laisser passer', 'يترك يمر'], ['laisser tomber', 'يترك يسقط'], ['laisser partir', 'يترك يرحل']
], [
  ['قصصت شعري.', 'Je me suis fait couper les cheveux.'],
  ['أصلحت سيارتي.', 'Je me suis fait réparer la voiture.'],
  ['دعه يدخل.', 'Laisse-le entrer.'],
  ['دعه يرحل.', 'Laisse-le partir.']
], [
  ['Je ___ fait couper les cheveux.', ['me suis', 'm’ai', 'suis'], 'me suis', 'Se faire + infinitif.'],
  ['___ -le entrer.', ['Laisse', 'Laissez', 'Laisser'], 'Laisse', 'Laisser + infinitif.'],
  ['« se faire + infinitif » :', ['exprime que le sujet subit l’action', 'exprime une action volontaire', 'exprime le futur'], 'exprime que le sujet subit l’action', 'الفاعل يتلقى الفعل.'],
  ['« laisser + infinitif » signifie:', ['permettre', 'refuser', 'obliger'], 'permettre', 'يسمح.']
]),

L(38, 'La nominalisation', [
  ['décider → décision', 'يقرر → قرار'], ['accepter → acceptation', 'يقبل → قبول'], ['améliorer → amélioration', 'يحسن → تحسين'], ['développer → développement', 'يطور → تطوير'],
  ['produire → production', 'ينتج → إنتاج'], ['inventer → invention', 'يخترع → اختراع'], ['réussir → réussite', 'ينجح → نجاح'], ['profiter → profit', 'يستفيد → فائدة']
], [
  ['اتخذ قراراً مهماً.', 'Il a pris une décision importante.'],
  ['تطورت المدينة بسرعة.', 'Le développement de la ville a été rapide.'],
  ['هذا اختراع عظيم.', 'C’est une grande invention.'],
  ['نجح في الامتحان.', 'Il a réussi l’examen.']
], [
  ['He made a ___ to leave.', ['decision', 'decide', 'deciding'], 'decision', 'Nom de décider.'],
  ['The ___ of the product was successful.', ['development', 'develop', 'developing'], 'development', 'Nom de développer.'],
  ['« invention » vient de:', ['inventer', 'inventeur', 'inventant'], 'inventer', 'من inventer.'],
  ['« réussite » vient de:', ['réussir', 'réussi', 'réussissant'], 'réussir', 'من réussir.']
]),

L(39, 'Connecteurs logiques : cause et conséquence', [
  ['parce que', 'لأن'], ['comme', 'بما أن'], ['puisque', 'بما أن'], ['donc', 'لذلك'],
  ['par conséquent', 'وبالتالي'], ['c’est pourquoi', 'لهذا السبب'], ['en conséquence', 'نتيجة لذلك'], ['ainsi', 'هكذا']
], [
  ['أنا متعب لأنني عملت.', 'Je suis fatigué parce que j’ai travaillé.'],
  ['بما أنه مطر، سنبقى.', 'Comme il pleut, nous restons.'],
  ['كان متعباً، لذلك نام.', 'Il était fatigué, donc il s’est couché.'],
  ['الجو بارد، وبالتالي سنبقى.', 'Il fait froid, par conséquent nous restons.']
], [
  ['Je suis fatigué ___ j’ai travaillé.', ['parce que', 'donc', 'ainsi'], 'parce que', 'Parce que = لأن.'],
  ['___ il pleut, nous restons.', ['Comme', 'Donc', 'Ainsi'], 'Comme', 'Comme = بما أن.'],
  ['« par conséquent » signifie:', ['وبالتالي', 'لأن', 'لكن'], 'وبالتالي', 'وبالتالي.'],
  ['« c’est pourquoi » signifie:', ['لهذا السبب', 'لأن', 'لكن'], 'لهذا السبب', 'لهذا السبب.']
]),

L(40, 'Connecteurs logiques : opposition et concession', [
  ['mais', 'لكن'], ['cependant', 'لكن'], ['pourtant', 'مع ذلك'], ['néanmoins', 'ومع ذلك'],
  ['toutefois', 'مع ذلك'], ['en revanche', 'في المقابل'], ['bien que', 'رغم أن'], ['malgré', 'رغم']
], [
  ['الجو بارد لكنني خرجت.', 'Il fait froid, mais je suis sorti.'],
  ['كان متعباً ومع ذلك عمل.', 'Il était fatigué, pourtant il a travaillé.'],
  ['رغم المطر، خرجنا.', 'Malgré la pluie, nous sommes sortis.'],
  ['في المقابل، هو أفضل.', 'En revanche, il est meilleur.']
], [
  ['Il fait froid, ___ je suis sorti.', ['mais', 'donc', 'parce que'], 'mais', 'Mais = لكن.'],
  ['___ la pluie, nous sommes sortis.', ['Malgré', 'Bien que', 'Pourtant'], 'Malgré', 'Malgré + nom.'],
  ['« en revanche » signifie:', ['في المقابل', 'لذلك', 'بالإضافة'], 'في المقابل', 'في المقابل.'],
  ['« toutefois » signifie:', ['مع ذلك', 'لذلك', 'بالإضافة'], 'مع ذلك', 'مع ذلك.']
])

);

/* ===== الدروس 41 - 50 ===== */
window.LESSONS_FR_C1.push(

L(41, 'Connecteurs logiques : but et hypothèse', [
  ['pour', 'لـ'], ['pour que', 'لكي'], ['afin de', 'لكي'], ['afin que', 'لكي'],
  ['si', 'إذا'], ['à condition que', 'بشرط أن'], ['au cas où', 'في حال'], ['pourvu que', 'بشرط أن']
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

L(42, 'Vocabulaire : discours académique', [
  ['thèse', 'أطروحة'], ['hypothèse', 'فرضية'], ['méthodologie', 'منهجية'], ['corpus', 'مدونة'],
  ['analyse', 'تحليل'], ['argument', 'حجة'], ['référence', 'مرجع'], ['citation', 'اقتباس'],
  ['bibliographie', 'ببليوغرافيا'], ['source', 'مصدر']
], [
  ['الفرضية تحتاج إلى تحقق.', 'L’hypothèse doit être vérifiée.'],
  ['المنهجية واضحة.', 'La méthodologie est claire.'],
  ['المراجع موثوقة.', 'Les références sont fiables.'],
  ['هذا الاقتباس من مصدر مهم.', 'Cette citation vient d’une source importante.']
], [
  ['L’___ doit être vérifiée.', ['hypothèse', 'citation', 'source'], 'hypothèse', 'الفرضية.'],
  ['La ___ est claire.', ['méthodologie', 'thèse', 'bibliographie'], 'méthodologie', 'المنهجية.'],
  ['« corpus » signifie:', ['مدونة', 'أطروحة', 'مصدر'], 'مدونة', 'المدونة.'],
  ['« bibliographie » signifie:', ['ببليوغرافيا', 'اقتباس', 'مرجع'], 'ببليوغرافيا', 'الببليوغرافيا.']
]),

L(43, 'Vocabulaire : argumentation', [
  ['argument', 'حجة'], ['contre-argument', 'حجة مضادة'], ['preuve', 'دليل'], ['exemple', 'مثال'],
  ['thèse', 'أطروحة'], ['antithèse', 'أطروحة مضادة'], ['synthèse', 'تركيب'], ['réfutation', 'دحض'],
  ['convaincre', 'يقنع'], ['persuader', 'يقنع']
], [
  ['حجتي قوية.', 'Mon argument est fort.'],
  ['أعطني مثالاً.', 'Donne-moi un exemple.'],
  ['هذا دليل قاطع.', 'C’est une preuve solide.'],
  ['أريد أن أقنعك.', 'Je veux te convaincre.']
], [
  ['Mon ___ est fort.', ['argument', 'exemple', 'débat'], 'argument', 'حجة.'],
  ['Donne-moi un ___', ['exemple', 'argument', 'preuve'], 'exemple', 'مثال.'],
  ['« réfutation » signifie:', ['دحض', 'اقتناع', 'حجة'], 'دحض', 'الدحض.'],
  ['« convaincre » signifie:', ['يقنع', 'يدحض', 'يناقش'], 'يقنع', 'يقنع.']
]),

L(44, 'Vocabulaire : environnement et climat', [
  ['changement climatique', 'تغير المناخ'], ['réchauffement global', 'الاحتباس الحراري'], ['effet de serre', 'تأثير الدفيئة'],
  ['empreinte carbone', 'بصمة كربونية'], ['émission', 'انبعاث'], ['durable', 'مستدام'],
  ['renouvelable', 'متجدد'], ['déforestation', 'إزالة الغابات'], ['écosystème', 'نظام بيئي'], ['biodiversité', 'تنوع حيوي']
], [
  ['تغير المناخ مشكلة كبيرة.', 'Le changement climatique est un grand problème.'],
  ['يجب تقليل الانبعاثات.', 'Nous devons réduire les émissions.'],
  ['الطاقة المتجددة مهمة.', 'L’énergie renouvelable est importante.'],
  ['إزالة الغابات خطيرة.', 'La déforestation est dangereuse.']
], [
  ['Le ___ climatique est un problème.', ['changement', 'effet', 'empreinte'], 'changement', 'تغير المناخ.'],
  ['Nous devons réduire les ___', ['émissions', 'écosystèmes', 'empreintes'], 'émissions', 'الانبعاثات.'],
  ['« durable » signifie:', ['مستدام', 'متجدد', 'خطير'], 'مستدام', 'مستدام.'],
  ['« biodiversité » signifie:', ['تنوع حيوي', 'انبعاث', 'غابات'], 'تنوع حيوي', 'التنوع الحيوي.']
]),

L(45, 'Vocabulaire : médecine et santé', [
  ['diagnostic', 'تشخيص'], ['traitement', 'علاج'], ['symptôme', 'عَرَض'], ['pathologie', 'مرض'],
  ['prévention', 'وقاية'], ['vaccination', 'تلقيح'], ['épidémie', 'وباء'], ['pronostic', 'إنذار'],
  ['ordonnance', 'وصفة طبية'], ['thérapie', 'علاج']
], [
  ['التشخيص مبكر.', 'Le diagnostic est précoce.'],
  ['العلاج فعال.', 'Le traitement est efficace.'],
  ['الوقاية أفضل من العلاج.', 'La prévention vaut mieux que le traitement.'],
  ['الوباء انتشر.', 'L’épidémie s’est propagée.']
], [
  ['Le ___ est précoce.', ['diagnostic', 'traitement', 'symptôme'], 'diagnostic', 'التشخيص.'],
  ['Le ___ est efficace.', ['traitement', 'diagnostic', 'pronostic'], 'traitement', 'العلاج.'],
  ['« prévention » signifie:', ['وقاية', 'علاج', 'تشخيص'], 'وقاية', 'الوقاية.'],
  ['« ordonnance » signifie:', ['وصفة طبية', 'تحليل', 'تشخيص'], 'وصفة طبية', 'الوصفة الطبية.']
]),

L(46, 'Vocabulaire : technologie et innovation', [
  ['innovation', 'ابتكار'], ['invention', 'اختراع'], ['avancée', 'تقدم'], ['percée', 'اختراق'],
  ['prototype', 'نموذج أولي'], ['brevet', 'براءة اختراع'], ['recherche', 'بحث'], ['développement', 'تطوير'],
  ['application', 'تطبيق'], ['algorithme', 'خوارزمية']
], [
  ['هذا ابتكار مهم.', 'C’est une innovation importante.'],
  ['الاختراع مذهل.', 'L’invention est étonnante.'],
  ['التقدم التكنولوجي سريع.', 'L’avancée technologique est rapide.'],
  ['سجلنا براءة اختراع.', 'Nous avons déposé un brevet.']
], [
  ['C’est une ___ importante.', ['innovation', 'brevet', 'prototype'], 'innovation', 'ابتكار.'],
  ['L’___ est étonnante.', ['invention', 'innovation', 'percée'], 'invention', 'اختراع.'],
  ['« brevet » signifie:', ['براءة اختراع', 'ابتكار', 'اختراق'], 'براءة اختراع', 'براءة الاختراع.'],
  ['« algorithme » signifie:', ['خوارزمية', 'تطبيق', 'برنامج'], 'خوارزمية', 'الخوارزمية.']
]),

L(47, 'Vocabulaire : droit et justice', [
  ['loi', 'قانون'], ['tribunal', 'محكمة'], ['juge', 'قاضٍ'], ['avocat', 'محامٍ'],
  ['procès', 'محاكمة'], ['verdict', 'حكم'], ['sentence', 'حكم'], ['preuve', 'دليل'],
  ['contrat', 'عقد'], ['jurisprudence', 'اجتهاد قضائي']
], [
  ['القانون واضح.', 'La loi est claire.'],
  ['المحكمة أصدرت الحكم.', 'Le tribunal a rendu le verdict.'],
  ['المحامي يدافع عن موكله.', 'L’avocat défend son client.'],
  ['الدليل قوي.', 'La preuve est solide.']
], [
  ['La ___ est claire.', ['loi', 'preuve', 'sentence'], 'loi', 'القانون.'],
  ['Le ___ a rendu le verdict.', ['tribunal', 'juge', 'avocat'], 'tribunal', 'المحكمة.'],
  ['« jurisprudence » signifie:', ['اجتهاد قضائي', 'قانون', 'محكمة'], 'اجتهاد قضائي', 'الاجتهاد القضائي.'],
  ['« verdict » signifie:', ['حكم', 'دليل', 'محاكمة'], 'حكم', 'الحكم.']
]),

L(48, 'Vocabulaire : politique et gouvernance', [
  ['gouvernement', 'حكومة'], ['élection', 'انتخابات'], ['vote', 'تصويت'], ['parlement', 'برلمان'],
  ['président', 'رئيس'], ['ministre', 'وزير'], ['politique', 'سياسة'], ['démocratie', 'ديمقراطية'],
  ['citoyen', 'مواطن'], ['campagne', 'حملة']
], [
  ['الحكومة أعلنت سياسة جديدة.', 'Le gouvernement a annoncé une nouvelle politique.'],
  ['الانتخابات الشهر القادم.', 'L’élection est le mois prochain.'],
  ['الرئيس زار البلاد.', 'Le président a visité le pays.'],
  ['المواطنون يصوتون.', 'Les citoyens votent.']
], [
  ['Le ___ a annoncé une nouvelle politique.', ['gouvernement', 'élection', 'vote'], 'gouvernement', 'الحكومة.'],
  ['L’___ est le mois prochain.', ['élection', 'campagne', 'politique'], 'élection', 'الانتخابات.'],
  ['« parlement » signifie:', ['برلمان', 'حكومة', 'وزير'], 'برلمان', 'البرلمان.'],
  ['« démocratie » signifie:', ['ديمقراطية', 'حكومة', 'سياسة'], 'ديمقراطية', 'الديمقراطية.']
]),

L(49, 'Vocabulaire : économie et finance', [
  ['économie', 'اقتصاد'], ['marché', 'سوق'], ['offre', 'عرض'], ['demande', 'طلب'],
  ['inflation', 'تضخم'], ['croissance', 'نمو'], ['importation', 'استيراد'], ['exportation', 'تصدير'],
  ['budget', 'ميزانية'], ['investissement', 'استثمار']
], [
  ['الاقتصاد ينمو.', 'L’économie croît.'],
  ['العرض والطلب مهمان.', 'L’offre et la demande sont importantes.'],
  ['التضخم ارتفع.', 'L’inflation a augmenté.'],
  ['الصادرات زادت.', 'Les exportations ont augmenté.']
], [
  ['L’___ croît.', ['économie', 'offre', 'inflation'], 'économie', 'الاقتصاد.'],
  ['L’offre et la ___ sont importantes.', ['demande', 'inflation', 'croissance'], 'demande', 'الطلب.'],
  ['« inflation » signifie:', ['تضخم', 'نمو', 'سوق'], 'تضخم', 'التضخم.'],
  ['« investissement » signifie:', ['استثمار', 'تصدير', 'نمو'], 'استثمار', 'الاستثمار.']
]),

L(50, 'Vocabulaire : entreprise et management', [
  ['entreprise', 'شركة'], ['société', 'شركة'], ['client', 'عميل'], ['fournisseur', 'مورد'],
  ['partenaire', 'شريك'], ['contrat', 'عقد'], ['chiffre d’affaires', 'رقم الأعمال'], ['bénéfice', 'ربح'],
  ['gestion', 'إدارة'], ['stratégie', 'استراتيجية']
], [
  ['أعمل في شركة كبيرة.', 'Je travaille dans une grande entreprise.'],
  ['العميل راضٍ.', 'Le client est satisfait.'],
  ['وقعنا عقداً.', 'Nous avons signé un contrat.'],
  ['رقم الأعمال ارتفع.', 'Le chiffre d’affaires a augmenté.']
], [
  ['Je travaille dans une grande ___', ['entreprise', 'client', 'bénéfice'], 'entreprise', 'شركة.'],
  ['Le ___ est satisfait.', ['client', 'fournisseur', 'contrat'], 'client', 'العميل.'],
  ['« chiffre d’affaires » signifie:', ['رقم الأعمال', 'الربح', 'العقد'], 'رقم الأعمال', 'رقم الأعمال.'],
  ['« bénéfice » signifie:', ['ربح', 'خسارة', 'راتب'], 'ربح', 'الربح.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_FR_C1.push(

L(51, 'Vocabulaire : culture et arts', [
  ['culture', 'ثقافة'], ['art', 'فن'], ['patrimoine', 'تراث'], ['tradition', 'تقليد'],
  ['coutume', 'عرف'], ['folklore', 'فلكلور'], ['génération', 'جيل'], ['cérémonie', 'حفل'],
  ['festival', 'مهرجان'], ['rituel', 'طقس']
], [
  ['الثقافة العربية غنية.', 'La culture arabe est riche.'],
  ['هذا تقليد قديم.', 'C’est une vieille tradition.'],
  ['التراث مهم.', 'Le patrimoine est important.'],
  ['نحتفل بالمهرجان.', 'Nous célébrons le festival.']
], [
  ['La ___ est riche.', ['culture', 'coutume', 'rituel'], 'culture', 'الثقافة.'],
  ['C’est une vieille ___', ['tradition', 'patrimoine', 'festival'], 'tradition', 'التقليد.'],
  ['« patrimoine » signifie:', ['تراث', 'ثقافة', 'تقليد'], 'تراث', 'التراث.'],
  ['« rituel » signifie:', ['طقس', 'مهرجان', 'عرف'], 'طقس', 'الطقس.']
]),

L(52, 'Vocabulaire : histoire', [
  ['histoire', 'تاريخ'], ['événement', 'حدث'], ['époque', 'عصر'], ['révolution', 'ثورة'],
  ['empire', 'إمبراطورية'], ['civilisation', 'حضارة'], ['siècle', 'قرن'], ['archéologie', 'علم الآثار'],
  ['artefact', 'قطعة أثرية'], ['historien', 'مؤرخ']
], [
  ['التاريخ مهم.', 'L’histoire est importante.'],
  ['الثورة غيرت العالم.', 'La révolution a changé le monde.'],
  ['الإمبراطورية الرومانية كبيرة.', 'L’Empire romain était grand.'],
  ['علم الآثار يكتشف الماضي.', 'L’archéologie découvre le passé.']
], [
  ['L’___ est importante.', ['histoire', 'époque', 'révolution'], 'histoire', 'التاريخ.'],
  ['La ___ a changé le monde.', ['révolution', 'histoire', 'civilisation'], 'révolution', 'الثورة.'],
  ['« empire » signifie:', ['إمبراطورية', 'ثورة', 'قرن'], 'إمبراطورية', 'الإمبراطورية.'],
  ['« artefact » signifie:', ['قطعة أثرية', 'حضارة', 'قرن'], 'قطعة أثرية', 'القطعة الأثرية.']
]),

L(53, 'Vocabulaire : société et sociologie', [
  ['société', 'مجتمع'], ['inégalité', 'عدم مساواة'], ['pauvreté', 'فقر'], ['discrimination', 'تمييز'],
  ['diversité', 'تنوع'], ['inclusion', 'شمول'], ['justice', 'عدالة'], ['charité', 'عمل خيري'],
  ['bien-être', 'رفاهية'], ['droits de l’homme', 'حقوق الإنسان']
], [
  ['المساواة مهمة.', 'L’égalité est importante.'],
  ['الفقر مشكلة.', 'La pauvreté est un problème.'],
  ['التمييز غير مقبول.', 'La discrimination est inacceptable.'],
  ['التنوع قوة.', 'La diversité est une force.']
], [
  ['L’___ est importante.', ['égalité', 'pauvreté', 'discrimination'], 'égalité', 'المساواة.'],
  ['La ___ est un problème.', ['pauvreté', 'diversité', 'justice'], 'pauvreté', 'الفقر.'],
  ['« inégalité » signifie:', ['عدم مساواة', 'مساواة', 'تنوع'], 'عدم مساواة', 'عدم المساواة.'],
  ['« droits de l’homme » signifie:', ['حقوق الإنسان', 'عدالة', 'رفاهية'], 'حقوق الإنسان', 'حقوق الإنسان.']
]),

L(54, 'Vocabulaire : psychologie', [
  ['psychologie', 'علم النفس'], ['stress', 'توتر'], ['anxiété', 'قلق'], ['dépression', 'اكتئاب'],
  ['thérapie', 'علاج'], ['méditation', 'تأمل'], ['bien-être', 'رفاهية'], ['équilibre', 'توازن'],
  ['émotion', 'عاطفة'], ['comportement', 'سلوك']
], [
  ['أعاني من التوتر.', 'Je souffre de stress.'],
  ['أحتاج للاسترخاء.', 'J’ai besoin de me détendre.'],
  ['التأمل يساعد.', 'La méditation aide.'],
  ['الصحة النفسية مهمة.', 'La santé mentale est importante.']
], [
  ['Je souffre de ___', ['stress', 'méditation', 'thérapie'], 'stress', 'التوتر.'],
  ['La ___ aide.', ['méditation', 'anxiété', 'dépression'], 'méditation', 'التأمل.'],
  ['« anxiété » signifie:', ['قلق', 'توتر', 'اكتئاب'], 'قلق', 'القلق.'],
  ['« comportement » signifie:', ['سلوك', 'عاطفة', 'توازن'], 'سلوك', 'السلوك.']
]),

L(55, 'Vocabulaire : philosophie', [
  ['philosophie', 'فلسفة'], ['éthique', 'أخلاق'], ['morale', 'أخلاق'], ['vérité', 'حقيقة'],
  ['liberté', 'حرية'], ['conscience', 'وعي'], ['raison', 'عقل'], ['existence', 'وجود'],
  ['métaphysique', 'ميتافيزيقا'], ['dialectique', 'جدل']
], [
  ['الفلسفة تطرح أسئلة.', 'La philosophie pose des questions.'],
  ['الأخلاق مهمة.', 'L’éthique est importante.'],
  ['الحقيقة نسبية.', 'La vérité est relative.'],
  ['الحرية أساسية.', 'La liberté est essentielle.']
], [
  ['La ___ pose des questions.', ['philosophie', 'éthique', 'morale'], 'philosophie', 'الفلسفة.'],
  ['L’___ est importante.', ['éthique', 'philosophie', 'vérité'], 'éthique', 'الأخلاق.'],
  ['« conscience » signifie:', ['وعي', 'عقل', 'وجود'], 'وعي', 'الوعي.'],
  ['« dialectique » signifie:', ['جدل', 'حرية', 'حقيقة'], 'جدل', 'الجدل.']
]),

L(56, 'Vocabulaire : linguistique', [
  ['linguistique', 'لسانيات'], ['langue', 'لغة'], ['langage', 'لغة'], ['grammaire', 'نحو'],
  ['syntaxe', 'تركيب'], ['morphologie', 'صرف'], ['sémantique', 'دلالة'], ['pragmatique', 'تداولية'],
  ['dialecte', 'لهجة'], ['accent', 'لكنة']
], [
  ['اللسانيات علم مهم.', 'La linguistique est une science importante.'],
  ['النحو ضروري.', 'La grammaire est nécessaire.'],
  ['الدلالة تدرس المعنى.', 'La sémantique étudie le sens.'],
  ['اللهجة تختلف.', 'Le dialecte varie.']
], [
  ['La ___ est une science importante.', ['linguistique', 'grammaire', 'syntaxe'], 'linguistique', 'اللسانيات.'],
  ['La ___ est nécessaire.', ['grammaire', 'linguistique', 'sémantique'], 'grammaire', 'النحو.'],
  ['« sémantique » signifie:', ['دلالة', 'تركيب', 'صرف'], 'دلالة', 'الدلالة.'],
  ['« dialecte » signifie:', ['لهجة', 'لغة', 'لكنة'], 'لهجة', 'اللهجة.']
]),

L(57, 'Vocabulaire : sciences', [
  ['science', 'علم'], ['recherche', 'بحث'], ['expérience', 'تجربة'], ['hypothèse', 'فرضية'],
  ['théorie', 'نظرية'], ['découverte', 'اكتشاف'], ['données', 'بيانات'], ['laboratoire', 'مختبر'],
  ['analyse', 'تحليل'], ['résultats', 'نتائج']
], [
  ['نجري بحثاً.', 'Nous faisons de la recherche.'],
  ['التجربة نجحت.', 'L’expérience a réussi.'],
  ['النظرية مثبتة.', 'La théorie est prouvée.'],
  ['الاكتشاف مذهل.', 'La découverte est étonnante.']
], [
  ['Nous faisons de la ___', ['recherche', 'théorie', 'découverte'], 'recherche', 'بحث.'],
  ['L’___ a réussi.', ['expérience', 'hypothèse', 'données'], 'expérience', 'تجربة.'],
  ['« hypothèse » signifie:', ['فرضية', 'نظرية', 'دليل'], 'فرضية', 'الفرضية.'],
  ['« résultats » signifie:', ['نتائج', 'بيانات', 'تحليل'], 'نتائج', 'النتائج.']
]),

L(58, 'Vocabulaire : médias et information', [
  ['titre', 'عنوان رئيسي'], ['journaliste', 'صحفي'], ['diffusion', 'بث'], ['médias', 'إعلام'],
  ['couverture', 'تغطية'], ['dernière minute', 'خبر عاجل'], ['source', 'مصدر'], ['interview', 'مقابلة'],
  ['article', 'مقال'], ['éditorial', 'مقال افتتاحي']
], [
  ['العنوان الرئيسي مثير.', 'Le titre est choquant.'],
  ['الصحفي يكتب مقالاً.', 'Le journaliste écrit un article.'],
  ['البث مباشر.', 'La diffusion est en direct.'],
  ['المصدر موثوق.', 'La source est fiable.']
], [
  ['Le ___ est choquant.', ['titre', 'source', 'couverture'], 'titre', 'العنوان.'],
  ['La ___ est fiable.', ['source', 'titre', 'article'], 'source', 'المصدر.'],
  ['« dernière minute » signifie:', ['خبر عاجل', 'مقال', 'مقابلة'], 'خبر عاجل', 'خبر عاجل.'],
  ['« éditorial » signifie:', ['مقال افتتاحي', 'خبر', 'تغطية'], 'مقال افتتاحي', 'مقال افتتاحي.']
]),

L(59, 'Vocabulaire : éducation', [
  ['éducation', 'تعليم'], ['enseignement', 'تعليم'], ['pédagogie', 'بيداغوجيا'], ['apprentissage', 'تعلّم'],
  ['curriculum', 'منهج'], ['diplôme', 'شهادة'], ['université', 'جامعة'], ['recherche', 'بحث'],
  ['évaluation', 'تقييم'], ['formation', 'تدريب']
], [
  ['التعليم مهم.', 'L’éducation est importante.'],
  ['المنهج صعب.', 'Le curriculum est difficile.'],
  ['حصلت على شهادة.', 'J’ai obtenu un diplôme.'],
  ['التقييم ضروري.', 'L’évaluation est nécessaire.']
], [
  ['L’___ est importante.', ['éducation', 'évaluation', 'formation'], 'éducation', 'التعليم.'],
  ['Le ___ est difficile.', ['curriculum', 'diplôme', 'apprentissage'], 'curriculum', 'المنهج.'],
  ['« apprentissage » signifie:', ['تعلّم', 'تعليم', 'تقييم'], 'تعلّم', 'التعلم.'],
  ['« évaluation » signifie:', ['تقييم', 'تدريب', 'شهادة'], 'تقييم', 'التقييم.']
]),

L(60, 'Vocabulaire : tourisme', [
  ['tourisme', 'سياحة'], ['voyage', 'رحلة'], ['destination', 'وجهة'], ['itinéraire', 'مسار'],
  ['hébergement', 'إقامة'], ['souvenir', 'تذكار'], ['attraction touristique', 'معلم سياحي'], ['voyage organisé', 'رحلة منظمة'],
  ['cuisine locale', 'مأكولات محلية'], ['assurance voyage', 'تأمين سفر']
], [
  ['ما هي وجهتك؟', 'Quelle est ta destination ?'],
  ['أحتاج مساراً.', 'J’ai besoin d’un itinéraire.'],
  ['الإقامة جيدة.', 'L’hébergement est bon.'],
  ['أحب المأكولات المحلية.', 'J’aime la cuisine locale.']
], [
  ['Quelle est ta ___ ?', ['destination', 'souvenir', 'itinéraire'], 'destination', 'الوجهة.'],
  ['J’ai besoin d’un ___', ['itinéraire', 'hébergement', 'souvenir'], 'itinéraire', 'المسار.'],
  ['« hébergement » signifie:', ['إقامة', 'وجهة', 'تذكار'], 'إقامة', 'الإقامة.'],
  ['« souvenir » signifie:', ['تذكار', 'رحلة', 'وجهة'], 'تذكار', 'التذكار.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_FR_C1.push(

L(61, 'Vocabulaire : sports', [
  ['athlète', 'رياضي'], ['championnat', 'بطولة'], ['tournoi', 'دورة'], ['arbitre', 'حكم'],
  ['spectateur', 'متفرج'], ['score', 'نتيجة'], ['entraîneur', 'مدرب'], ['coéquipier', 'زميل فريق'],
  ['adversaire', 'خصم'], ['médaille', 'ميدالية']
], [
  ['الفريق فاز بالمباراة.', 'L’équipe a gagné le match.'],
  ['البطولة تبدأ غداً.', 'Le championnat commence demain.'],
  ['الحكم أعطى بطاقة حمراء.', 'L’arbitre a donné un carton rouge.'],
  ['فاز بالميدالية الذهبية.', 'Il a gagné la médaille d’or.']
], [
  ['Le ___ commence demain.', ['championnat', 'médaille', 'arbitre'], 'championnat', 'البطولة.'],
  ['L’___ a donné un carton rouge.', ['arbitre', 'entraîneur', 'spectateur'], 'arbitre', 'الحكم.'],
  ['« spectateur » signifie:', ['متفرج', 'لاعب', 'مدرب'], 'متفرج', 'المتفرج.'],
  ['« adversaire » signifie:', ['خصم', 'زميل', 'حكم'], 'خصم', 'الخصم.']
]),

L(62, 'Vocabulaire : gastronomie', [
  ['recette', 'وصفة'], ['ingrédient', 'مكوّن'], ['cuisine', 'مطبخ / طعام'], ['griller', 'يشوي'],
  ['rôtir', 'يحمّر'], ['bouillir', 'يغلي'], ['frire', 'يقلي'], ['cuire au four', 'يخبز'],
  ['assaisonnement', 'توابل'], ['délicieux', 'لذيذ']
], [
  ['الوصفة سهلة.', 'La recette est facile.'],
  ['ما هي المكونات؟', 'Quels sont les ingrédients ?'],
  ['الطعام لذيذ.', 'La nourriture est délicieuse.'],
  ['أحب المأكولات الإيطالية.', 'J’aime la cuisine italienne.']
], [
  ['La ___ est facile.', ['recette', 'cuisine', 'assaisonnement'], 'recette', 'الوصفة.'],
  ['La nourriture est ___.', ['délicieuse', 'cuisine', 'ingrédient'], 'délicieuse', 'لذيذ.'],
  ['« cuisine » signifie:', ['مطبخ / طعام', 'وصفة', 'مكون'], 'مطبخ / طعام', 'المطبخ.'],
  ['« assaisonnement » signifie:', ['توابل', 'مكون', 'وصفة'], 'توابل', 'التوابل.']
]),

L(63, 'Vocabulaire : mode et design', [
  ['mode', 'موضة'], ['style', 'نمط'], ['tendance', 'اتجاه'], ['élégant', 'أنيق'],
  ['formel', 'رسمي'], ['décontracté', 'غير رسمي'], ['accessoire', 'إكسسوار'], ['taille', 'مقاس'],
  ['créateur', 'مصمم'], ['défilé', 'عرض أزياء']
], [
  ['الموضة تتغير.', 'La mode change.'],
  ['هذا النمط رائج.', 'Ce style est tendance.'],
  ['هو أنيق.', 'Il est élégant.'],
  ['أحتاج إكسسوار.', 'J’ai besoin d’un accessoire.']
], [
  ['La ___ change.', ['mode', 'taille', 'tendance'], 'mode', 'الموضة.'],
  ['Ce ___ est tendance.', ['style', 'créateur', 'défilé'], 'style', 'النمط.'],
  ['« défilé » signifie:', ['عرض أزياء', 'مصمم', 'موضة'], 'عرض أزياء', 'عرض الأزياء.'],
  ['« accessoire » signifie:', ['إكسسوار', 'زي', 'موضة'], 'إكسسوار', 'الإكسسوار.']
]),

L(64, 'Vocabulaire : architecture', [
  ['architecture', 'عمارة'], ['bâtiment', 'مبنى'], ['monument', 'معلم'], ['pont', 'جسر'],
  ['structure', 'هيكل'], ['façade', 'واجهة'], ['urbanisme', 'تخطيط عمراني'], ['patrimoine', 'تراث'],
  ['dessin', 'تصميم'], ['maquette', 'مجسم']
], [
  ['العمارة مهمة.', 'L’architecture est importante.'],
  ['المبنى جميل.', 'Le bâtiment est beau.'],
  ['الجسر طويل.', 'Le pont est long.'],
  ['الواجهة رائعة.', 'La façade est magnifique.']
], [
  ['L’___ est importante.', ['architecture', 'bâtiment', 'structure'], 'architecture', 'العمارة.'],
  ['Le ___ est beau.', ['bâtiment', 'pont', 'dessin'], 'bâtiment', 'المبنى.'],
  ['« façade » signifie:', ['واجهة', 'هيكل', 'جسر'], 'واجهة', 'الواجهة.'],
  ['« urbanisme » signifie:', ['تخطيط عمراني', 'عمارة', 'تراث'], 'تخطيط عمراني', 'التخطيط العمراني.']
]),

L(65, 'Vocabulaire : cinéma', [
  ['film', 'فيلم'], ['cinéma', 'سينما'], ['acteur', 'ممثل'], ['réalisateur', 'مخرج'],
  ['intrigue', 'حبكة'], ['personnage', 'شخصية'], ['suite', 'جزء ثانٍ'], ['bande-annonce', 'إعلان']
], [
  ['شاهدت فيلماً رائعاً أمس.', 'J’ai regardé un excellent film hier.'],
  ['المخرج مشهور.', 'Le réalisateur est célèbre.'],
  ['الحبكة مثيرة.', 'L’intrigue est captivante.'],
  ['شخصيتي المفضلة هي البطل.', 'Mon personnage préféré est le héros.']
], [
  ['Le ___ est célèbre.', ['réalisateur', 'acteur', 'personnage'], 'réalisateur', 'المخرج.'],
  ['L’___ est captivante.', ['intrigue', 'bande-annonce', 'suite'], 'intrigue', 'الحبكة.'],
  ['« bande-annonce » signifie:', ['إعلان', 'فيلم', 'مخرج'], 'إعلان', 'الإعلان.'],
  ['« suite » signifie:', ['جزء ثانٍ', 'إعلان', 'فيلم أول'], 'جزء ثانٍ', 'الجزء الثاني.']
]),

L(66, 'Vocabulaire : musique', [
  ['chanson', 'أغنية'], ['chanteur', 'مغنٍ'], ['groupe', 'فرقة'], ['concert', 'حفل'],
  ['paroles', 'كلمات الأغنية'], ['instrument', 'آلة موسيقية'], ['album', 'ألبوم'], ['mélodie', 'لحن']
], [
  ['هذه أغنيتي المفضلة.', 'C’est ma chanson préférée.'],
  ['المغني مشهور.', 'Le chanteur est célèbre.'],
  ['لدينا حفل الليلة.', 'Nous avons un concert ce soir.'],
  ['أعزف على الجيتار.', 'Je joue de la guitare.']
], [
  ['J’aime cette ___', ['chanson', 'groupe', 'album'], 'chanson', 'الأغنية.'],
  ['Un groupe de musiciens:', ['groupe', 'album', 'chanteur'], 'groupe', 'الفرقة.'],
  ['« paroles » signifie:', ['كلمات الأغنية', 'لحن', 'آلة'], 'كلمات الأغنية', 'كلمات الأغنية.'],
  ['« instrument » signifie:', ['آلة موسيقية', 'أغنية', 'ألبوم'], 'آلة موسيقية', 'الآلة.']
]),

L(67, 'Vocabulaire : théâtre', [
  ['théâtre', 'مسرح'], ['pièce', 'مسرحية'], ['scène', 'خشبة'], ['acteur', 'ممثل'],
  ['metteur en scène', 'مخرج مسرحي'], ['réplique', 'حوار'], ['rideau', 'ستارة'], ['public', 'جمهور'],
  ['tragédie', 'مأساة'], ['comédie', 'كوميديا']
], [
  ['المسرح قديم.', 'Le théâtre est ancien.'],
  ['المسرحية رائعة.', 'La pièce est magnifique.'],
  ['المخرج مشهور.', 'Le metteur en scène est célèbre.'],
  ['الجمهور يصفق.', 'Le public applaudit.']
], [
  ['Le ___ est ancien.', ['théâtre', 'acteur', 'rideau'], 'théâtre', 'المسرح.'],
  ['La ___ est magnifique.', ['pièce', 'scène', 'réplique'], 'pièce', 'المسرحية.'],
  ['« metteur en scène » signifie:', ['مخرج مسرحي', 'ممثل', 'جمهور'], 'مخرج مسرحي', 'المخرج المسرحي.'],
  ['« comédie » signifie:', ['كوميديا', 'مأساة', 'مسرح'], 'كوميديا', 'الكوميديا.']
]),

L(68, 'Vocabulaire : journalisme', [
  ['journalisme', 'صحافة'], ['presse', 'صحافة'], ['reportage', 'تقرير'], ['enquête', 'تحقيق'],
  ['interview', 'مقابلة'], ['article', 'مقال'], ['titre', 'عنوان'], ['éditorial', 'مقال افتتاحي'],
  ['source', 'مصدر'], ['rédaction', 'تحرير']
], [
  ['الصحافة مهمة.', 'Le journalisme est important.'],
  ['قرأت التقرير.', 'J’ai lu le reportage.'],
  ['أجريت مقابلة.', 'J’ai fait une interview.'],
  ['المصدر موثوق.', 'La source est fiable.']
], [
  ['Le ___ est important.', ['journalisme', 'reportage', 'titre'], 'journalisme', 'الصحافة.'],
  ['J’ai lu le ___', ['reportage', 'journalisme', 'éditorial'], 'reportage', 'التقرير.'],
  ['« enquête » signifie:', ['تحقيق', 'تقرير', 'مقابلة'], 'تحقيق', 'التحقيق.'],
  ['« rédaction » signifie:', ['تحرير', 'صحافة', 'مقال'], 'تحرير', 'التحرير.']
]),

L(69, 'Vocabulaire : littérature', [
  ['littérature', 'أدب'], ['roman', 'رواية'], ['poésie', 'شعر'], ['auteur', 'مؤلف'],
  ['intrigue', 'حبكة'], ['personnage', 'شخصية'], ['fiction', 'خيال'], ['non-fiction', 'غير خيالي'],
  ['biographie', 'سيرة'], ['autobiographie', 'سيرة ذاتية'], ['best-seller', 'الأكثر مبيعاً']
], [
  ['أقرأ رواية.', 'Je lis un roman.'],
  ['المؤلف مشهور.', 'L’auteur est célèbre.'],
  ['أحب الشعر.', 'J’aime la poésie.'],
  ['هذه السيرة الذاتية مؤثرة.', 'Cette autobiographie est émouvante.']
], [
  ['Je lis un ___', ['roman', 'auteur', 'poésie'], 'roman', 'الرواية.'],
  ['L’___ est célèbre.', ['auteur', 'roman', 'intrigue'], 'auteur', 'المؤلف.'],
  ['« fiction » signifie:', ['خيال', 'واقع', 'شعر'], 'خيال', 'الخيال.'],
  ['« biographie » signifie:', ['سيرة', 'رواية', 'شعر'], 'سيرة', 'السيرة.']
]),

L(70, 'Vocabulaire : poésie', [
  ['poésie', 'شعر'], ['poème', 'قصيدة'], ['vers', 'بيت'], ['strophe', 'مقطع'],
  ['rime', 'قافية'], ['rythme', 'إيقاع'], ['métaphore', 'استعارة'], ['image', 'صورة'],
  ['poète', 'شاعر'], ['lyrisme', 'غنائية']
], [
  ['الشعر جميل.', 'La poésie est belle.'],
  ['القصيدة مؤثرة.', 'Le poème est émouvant.'],
  ['القافية جميلة.', 'La rime est belle.'],
  ['الشاعر مشهور.', 'Le poète est célèbre.']
], [
  ['La ___ est belle.', ['poésie', 'rime', 'strophe'], 'poésie', 'الشعر.'],
  ['Le ___ est émouvant.', ['poème', 'vers', 'poète'], 'poème', 'القصيدة.'],
  ['« rime » signifie:', ['قافية', 'إيقاع', 'بيت'], 'قافية', 'القافية.'],
  ['« métaphore » signifie:', ['استعارة', 'قافية', 'إيقاع'], 'استعارة', 'الاستعارة.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_FR_C1.push(

L(71, 'Vocabulaire : traduction', [
  ['traduction', 'ترجمة'], ['traducteur', 'مترجم'], ['interprète', 'مترجم شفهي'], ['langue source', 'لغة المصدر'],
  ['langue cible', 'لغة الهدف'], ['fidélité', 'أمانة'], ['adaptation', 'تكييف'], ['nuance', 'فارق دقيق'],
  ['contexte', 'سياق'], ['terme', 'مصطلح']
], [
  ['الترجمة صعبة.', 'La traduction est difficile.'],
  ['أحتاج مترجماً.', 'J’ai besoin d’un interprète.'],
  ['السياق مهم.', 'Le contexte est important.'],
  ['هذا المصطلح صعب.', 'Ce terme est difficile.']
], [
  ['La ___ est difficile.', ['traduction', 'interprète', 'nuance'], 'traduction', 'الترجمة.'],
  ['Le ___ est important.', ['contexte', 'terme', 'traducteur'], 'contexte', 'السياق.'],
  ['« fidélité » signifie:', ['أمانة', 'تكييف', 'سياق'], 'أمانة', 'الأمانة.'],
  ['« nuance » signifie:', ['فارق دقيق', 'سياق', 'مصطلح'], 'فارق دقيق', 'الفارق الدقيق.']
]),

L(72, 'Vocabulaire : diplomatie', [
  ['diplomatie', 'دبلوماسية'], ['ambassadeur', 'سفير'], ['ambassade', 'سفارة'], ['traité', 'معاهدة'],
  ['négociation', 'تفاوض'], ['accord', 'اتفاق'], ['alliance', 'تحالف'], ['conflit', 'صراع'],
  ['médiation', 'وساطة'], ['sanction', 'عقوبة']
], [
  ['الدبلوماسية مهمة.', 'La diplomatie est importante.'],
  ['السفير وصل.', 'L’ambassadeur est arrivé.'],
  ['وقعنا معاهدة.', 'Nous avons signé un traité.'],
  ['نحتاج إلى وساطة.', 'Nous avons besoin d’une médiation.']
], [
  ['La ___ est importante.', ['diplomatie', 'ambassade', 'alliance'], 'diplomatie', 'الدبلوماسية.'],
  ['L’___ est arrivé.', ['ambassadeur', 'ambassade', 'accord'], 'ambassadeur', 'السفير.'],
  ['« traité » signifie:', ['معاهدة', 'اتفاق', 'تحالف'], 'معاهدة', 'المعاهدة.'],
  ['« médiation » signifie:', ['وساطة', 'عقوبة', 'تحالف'], 'وساطة', 'الوساطة.']
]),

L(73, 'Vocabulaire : relations internationales', [
  ['relations internationales', 'علاقات دولية'], ['géopolitique', 'جغرافيا سياسية'], ['souveraineté', 'سيادة'],
  ['frontière', 'حدود'], ['coopération', 'تعاون'], ['organisations internationales', 'منظمات دولية'],
  ['ONU', 'الأمم المتحدة'], ['sanction', 'عقوبة'], ['aide humanitaire', 'مساعدة إنسانية'], ['droit international', 'قانون دولي']
], [
  ['العلاقات الدولية معقدة.', 'Les relations internationales sont complexes.'],
  ['السيادة مهمة.', 'La souveraineté est importante.'],
  ['التعاون ضروري.', 'La coopération est nécessaire.'],
  ['الأمم المتحدة تتدخل.', 'L’ONU intervient.']
], [
  ['Les relations ___ sont complexes.', ['internationales', 'souveraineté', 'frontière'], 'internationales', 'الدولية.'],
  ['La ___ est importante.', ['souveraineté', 'coopération', 'frontière'], 'souveraineté', 'السيادة.'],
  ['« coopération » signifie:', ['تعاون', 'سيادة', 'حدود'], 'تعاون', 'التعاون.'],
  ['« aide humanitaire » signifie:', ['مساعدة إنسانية', 'سيادة', 'قانون'], 'مساعدة إنسانية', 'المساعدة الإنسانية.']
]),

L(74, 'Vocabulaire : immigration et diversité', [
  ['immigration', 'هجرة'], ['immigrant', 'مهاجر'], ['intégration', 'اندماج'], ['culture', 'ثقافة'],
  ['langue', 'لغة'], ['identité', 'هوية'], ['tolérance', 'تسامح'], ['préjugé', 'تحيز'],
  ['multiculturalisme', 'تعدد ثقافي'], ['exil', 'منفى']
], [
  ['الهجرة موضوع مهم.', 'L’immigration est un sujet important.'],
  ['الاندماج ضروري.', 'L’intégration est nécessaire.'],
  ['الثقافة تتغير.', 'La culture change.'],
  ['التسامح مهم.', 'La tolérance est importante.']
], [
  ['L’___ est un sujet important.', ['immigration', 'intégration', 'identité'], 'immigration', 'الهجرة.'],
  ['L’___ est nécessaire.', ['intégration', 'immigration', 'tolérance'], 'intégration', 'الاندماج.'],
  ['« préjugé » signifie:', ['تحيز', 'تسامح', 'هوية'], 'تحيز', 'التحيز.'],
  ['« exil » signifie:', ['منفى', 'تسامح', 'هجرة'], 'منفى', 'المنفى.']
]),

L(75, 'Vocabulaire : droits humains', [
  ['droits humains', 'حقوق الإنسان'], ['liberté', 'حرية'], ['égalité', 'مساواة'], ['dignité', 'كرامة'],
  ['justice', 'عدالة'], ['protection', 'حماية'], ['déclaration', 'إعلان'], ['convention', 'اتفاقية'],
  ['violation', 'انتهاك'], ['engagement', 'التزام']
], [
  ['حقوق الإنسان أساسية.', 'Les droits humains sont fondamentaux.'],
  ['الحرية مهمة.', 'La liberté est importante.'],
  ['الكرامة لا تُمس.', 'La dignité est inaliénable.'],
  ['هذا انتهاك لحقوق الإنسان.', 'C’est une violation des droits humains.']
], [
  ['Les droits ___ sont fondamentaux.', ['humains', 'liberté', 'dignité'], 'humains', 'الإنسان.'],
  ['La ___ est importante.', ['liberté', 'violation', 'convention'], 'liberté', 'الحرية.'],
  ['« dignité » signifie:', ['كرامة', 'حرية', 'عدالة'], 'كرامة', 'الكرامة.'],
  ['« violation » signifie:', ['انتهاك', 'حماية', 'التزام'], 'انتهاك', 'الانتهاك.']
]),

L(76, 'Vocabulaire : éthique', [
  ['éthique', 'أخلاق'], ['morale', 'أخلاق'], ['valeur', 'قيمة'], ['principe', 'مبدأ'],
  ['responsabilité', 'مسؤولية'], ['intégrité', 'نزاهة'], ['honnêteté', 'صدق'], ['juste', 'عادل'],
  ['injuste', 'ظالم'], ['dilemme', 'معضلة']
], [
  ['الأخلاق مهمة.', 'L’éthique est importante.'],
  ['القيم أساسية.', 'Les valeurs sont fondamentales.'],
  ['المسؤولية كبيرة.', 'La responsabilité est grande.'],
  ['هذه معضلة أخلاقية.', 'C’est un dilemme éthique.']
], [
  ['L’___ est importante.', ['éthique', 'valeur', 'dilemme'], 'éthique', 'الأخلاق.'],
  ['Les ___ sont fondamentales.', ['valeurs', 'principes', 'dilemmes'], 'valeurs', 'القيم.'],
  ['« responsabilité » signifie:', ['مسؤولية', 'نزاهة', 'صدق'], 'مسؤولية', 'المسؤولية.'],
  ['« dilemme » signifie:', ['معضلة', 'قيمة', 'مبدأ'], 'معضلة', 'المعضلة.']
]),

L(77, 'Vocabulaire : religion', [
  ['religion', 'دين'], ['foi', 'إيمان'], ['croyance', 'معتقد'], ['dieu', 'إله'],
  ['prière', 'صلاة'], ['rituel', 'طقس'], ['sacré', 'مقدس'], ['spirituel', 'روحاني'],
  ['communauté', 'مجتمع ديني'], ['tolérance', 'تسامح']
], [
  ['الدين مهم.', 'La religion est importante.'],
  ['الإيمان شخصي.', 'La foi est personnelle.'],
  ['الصلاة مهمة.', 'La prière est importante.'],
  ['التسامح الديني ضروري.', 'La tolérance religieuse est nécessaire.']
], [
  ['La ___ est importante.', ['religion', 'prière', 'croyance'], 'religion', 'الدين.'],
  ['La ___ est personnelle.', ['foi', 'prière', 'communauté'], 'foi', 'الإيمان.'],
  ['« sacré » signifie:', ['مقدس', 'روحاني', 'ديني'], 'مقدس', 'المقدس.'],
  ['« spiritualité » signifie:', ['روحانية', 'دين', 'إيمان'], 'روحانية', 'الروحانية.']
]),

L(78, 'Vocabulaire : idéologie', [
  ['idéologie', 'أيديولوجيا'], ['doctrine', 'مذهب'], ['théorie', 'نظرية'], ['mouvement', 'حركة'],
  ['parti', 'حزب'], ['opinion', 'رأي'], ['croyance', 'معتقد'], ['valeurs', 'قيم'],
  ['engagement', 'التزام'], ['militantisme', 'نضال']
], [
  ['الأيديولوجيا تؤثر على السياسة.', 'L’idéologie influence la politique.'],
  ['هذه الحركة مهمة.', 'Ce mouvement est important.'],
  ['الحزب لديه رأي.', 'Le parti a une opinion.'],
  ['الالتزام ضروري.', 'L’engagement est nécessaire.']
], [
  ['L’___ influence la politique.', ['idéologie', 'doctrine', 'parti'], 'idéologie', 'الأيديولوجيا.'],
  ['Ce ___ est important.', ['mouvement', 'parti', 'engagement'], 'mouvement', 'الحركة.'],
  ['« doctrine » signifie:', ['مذهب', 'حركة', 'رأي'], 'مذهب', 'المذهب.'],
  ['« militantisme » signifie:', ['نضال', 'التزام', 'حركة'], 'نضال', 'النضال.']
]),

L(79, 'Vocabulaire : rhétorique', [
  ['rhétorique', 'بلاغة'], ['discours', 'خطاب'], ['argument', 'حجة'], ['figure de style', 'صورة بلاغية'],
  ['métaphore', 'استعارة'], ['comparaison', 'تشبيه'], ['hyperbole', 'مبالغة'], ['ironie', 'سخرية'],
  ['persuasion', 'إقناع'], ['éloquence', 'فصاحة']
], [
  ['البلاغة فن.', 'La rhétorique est un art.'],
  ['الخطاب مؤثر.', 'Le discours est émouvant.'],
  ['الاستعارة جميلة.', 'La métaphore est belle.'],
  ['المبالغة واضحة.', 'L’hyperbole est évidente.']
], [
  ['La ___ est un art.', ['rhétorique', 'persuasion', 'éloquence'], 'rhétorique', 'البلاغة.'],
  ['Le ___ est émouvant.', ['discours', 'argument', 'style'], 'discours', 'الخطاب.'],
  ['« métaphore » signifie:', ['استعارة', 'تشبيه', 'مبالغة'], 'استعارة', 'الاستعارة.'],
  ['« éloquence » signifie:', ['فصاحة', 'بلاغة', 'إقناع'], 'فصاحة', 'الفصاحة.']
]),

L(80, 'Vocabulaire : persuasion', [
  ['persuasion', 'إقناع'], ['convaincre', 'يقنع'], ['argument', 'حجة'], ['preuve', 'دليل'],
  ['exemple', 'مثال'], ['appel', 'نداء'], ['émotion', 'عاطفة'], ['logique', 'منطق'],
  ['autorité', 'سلطة'], ['crédibilité', 'مصداقية']
], [
  ['الإقناع مهم.', 'La persuasion est importante.'],
  ['أريد أن أقنعك.', 'Je veux te convaincre.'],
  ['حجتي قوية.', 'Mon argument est fort.'],
  ['المصداقية أساسية.', 'La crédibilité est essentielle.']
], [
  ['La ___ est importante.', ['persuasion', 'logique', 'crédibilité'], 'persuasion', 'الإقناع.'],
  ['Je veux te ___', ['convaincre', 'persuader', 'argumenter'], 'convaincre', 'يقنع.'],
  ['« crédibilité » signifie:', ['مصداقية', 'سلطة', 'منطق'], 'مصداقية', 'المصداقية.'],
  ['« appel » signifie:', ['نداء', 'حجة', 'دليل'], 'نداء', 'النداء.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_FR_C1.push(

L(81, 'Vocabulaire : négociation', [
  ['négociation', 'تفاوض'], ['offre', 'عرض'], ['contre-offre', 'عرض مضاد'], ['compromis', 'حل وسط'],
  ['concession', 'تنازل'], ['accord', 'اتفاق'], ['refuser', 'يرفض'], ['accepter', 'يقبل'],
  ['stratégie', 'استراتيجية'], ['objectif', 'هدف']
], [
  ['نحن نتفاوض على السعر.', 'Nous négocions le prix.'],
  ['هذا عرضي النهائي.', 'Ceci est ma dernière offre.'],
  ['نحتاج إلى حل وسط.', 'Nous avons besoin d’un compromis.'],
  ['أقبل الاتفاق.', 'J’accepte l’accord.']
], [
  ['Nous ___ le prix.', ['négocions', 'refusons', 'acceptons'], 'négocions', 'نتفاوض.'],
  ['Nous avons besoin d’un ___', ['compromis', 'refus', 'concession'], 'compromis', 'حل وسط.'],
  ['« contre-offre » signifie:', ['عرض مضاد', 'اتفاق', 'تنازل'], 'عرض مضاد', 'العرض المضاد.'],
  ['« concession » signifie:', ['تنازل', 'اتفاق', 'رفض'], 'تنازل', 'التنازل.']
]),

L(82, 'Vocabulaire : leadership', [
  ['leadership', 'قيادة'], ['leader', 'قائد'], ['équipe', 'فريق'], ['motivation', 'تحفيز'],
  ['décision', 'قرار'], ['responsabilité', 'مسؤولية'], ['vision', 'رؤية'], ['stratégie', 'استراتيجية'],
  ['communication', 'تواصل'], ['confiance', 'ثقة']
], [
  ['القيادة مهمة.', 'Le leadership est important.'],
  ['القائد ملهم.', 'Le leader est inspirant.'],
  ['الفريق متحمس.', 'L’équipe est motivée.'],
  ['الثقة أساسية.', 'La confiance est essentielle.']
], [
  ['Le ___ est important.', ['leadership', 'leader', 'équipe'], 'leadership', 'القيادة.'],
  ['Le ___ est inspirant.', ['leader', 'leadership', 'équipe'], 'leader', 'القائد.'],
  ['« vision » signifie:', ['رؤية', 'قرار', 'ثقة'], 'رؤية', 'الرؤية.'],
  ['« motivation » signifie:', ['تحفيز', 'قيادة', 'تواصل'], 'تحفيز', 'التحفيز.']
]),

L(83, 'Vocabulaire : entrepreneuriat', [
  ['entrepreneuriat', 'ريادة أعمال'], ['entrepreneur', 'رائد أعمال'], ['startup', 'شركة ناشئة'], ['innovation', 'ابتكار'],
  ['investissement', 'استثمار'], ['risque', 'مخاطرة'], ['opportunité', 'فرصة'], ['business plan', 'خطة عمل'],
  ['financement', 'تمويل'], ['croissance', 'نمو']
], [
  ['ريادة الأعمال مهمة.', 'L’entrepreneuriat est important.'],
  ['رائد الأعمال يخاطر.', 'L’entrepreneur prend des risques.'],
  ['الشركة الناشئة تبتكر.', 'La startup innove.'],
  ['نحتاج إلى تمويل.', 'Nous avons besoin de financement.']
], [
  ['L’___ est important.', ['entrepreneuriat', 'entrepreneur', 'startup'], 'entrepreneuriat', 'ريادة الأعمال.'],
  ['L’___ prend des risques.', ['entrepreneur', 'entrepreneuriat', 'innovation'], 'entrepreneur', 'رائد الأعمال.'],
  ['« financement » signifie:', ['تمويل', 'استثمار', 'نمو'], 'تمويل', 'التمويل.'],
  ['« risque » signifie:', ['مخاطرة', 'فرصة', 'نمو'], 'مخاطرة', 'المخاطرة.']
]),

L(84, 'Vocabulaire : marketing', [
  ['marketing', 'تسويق'], ['publicité', 'إعلان'], ['campagne', 'حملة'], ['slogan', 'شعار'],
  ['public cible', 'جمهور مستهدف'], ['panneau publicitaire', 'لوحة إعلانية'], ['sponsor', 'راعٍ'], ['promouvoir', 'يروّج'],
  ['notoriété', 'شهرة'], ['marque', 'ماركة']
], [
  ['التسويق مهم.', 'Le marketing est important.'],
  ['الإعلان مشهور.', 'La publicité est célèbre.'],
  ['الحملة الإعلانية ناجحة.', 'La campagne publicitaire est réussie.'],
  ['الجمهور المستهدف شباب.', 'Le public cible est jeune.']
], [
  ['Le ___ est important.', ['marketing', 'slogan', 'sponsor'], 'marketing', 'التسويق.'],
  ['La ___ est célèbre.', ['publicité', 'campagne', 'marque'], 'publicité', 'الإعلان.'],
  ['« public cible » signifie:', ['الجمهور المستهدف', 'الراعي', 'الشعار'], 'الجمهور المستهدف', 'الجمهور المستهدف.'],
  ['« marque » signifie:', ['ماركة', 'شعار', 'إعلان'], 'ماركة', 'الماركة.']
]),

L(85, 'Vocabulaire : communication', [
  ['communication', 'تواصل'], ['message', 'رسالة'], ['destinataire', 'مستلم'], ['expéditeur', 'مرسل'],
  ['retour', 'رد'], ['échange', 'تبادل'], ['clair', 'واضح'], ['précis', 'دقيق']
], [
  ['سأرسل لك رسالة.', 'Je vais t’envoyer un message.'],
  ['التواصل مهم.', 'La communication est importante.'],
  ['الرد واضح.', 'La réponse est claire.'],
  ['التبادل مفيد.', 'L’échange est utile.']
], [
  ['Je vais t’envoyer un ___', ['message', 'destinataire', 'échange'], 'message', 'رسالة.'],
  ['La ___ est importante.', ['communication', 'destinataire', 'expéditeur'], 'communication', 'التواصل.'],
  ['« expéditeur » signifie:', ['مرسل', 'مستلم', 'رسالة'], 'مرسل', 'المرسل.'],
  ['« destinataire » signifie:', ['مستلم', 'مرسل', 'رد'], 'مستلم', 'المستلم.']
]),

L(86, 'Vocabulaire : réseautage', [
  ['réseautage', 'بناء شبكات'], ['réseau', 'شبكة'], ['contact', 'جهة اتصال'], ['relation', 'علاقة'],
  ['partenaire', 'شريك'], ['collaboration', 'تعاون'], ['rencontre', 'لقاء'], ['échange', 'تبادل'],
  ['opportunité', 'فرصة'], ['professionnel', 'مهني']
], [
  ['بناء الشبكات مهم.', 'Le réseautage est important.'],
  ['لدي شبكة واسعة.', 'J’ai un large réseau.'],
  ['أحتاج إلى جهة اتصال.', 'J’ai besoin d’un contact.'],
  ['هذا لقاء مهني.', 'C’est une rencontre professionnelle.']
], [
  ['Le ___ est important.', ['réseautage', 'réseau', 'contact'], 'réseautage', 'بناء الشبكات.'],
  ['J’ai un large ___', ['réseau', 'réseautage', 'contact'], 'réseau', 'شبكة.'],
  ['« collaboration » signifie:', ['تعاون', 'لقاء', 'فرصة'], 'تعاون', 'التعاون.'],
  ['« professionnel » signifie:', ['مهني', 'شخصي', 'اجتماعي'], 'مهني', 'المهني.']
]),

L(87, 'Vocabulaire : développement personnel', [
  ['développement personnel', 'تطوير ذاتي'], ['confiance en soi', 'ثقة بالنفس'], ['estime de soi', 'تقدير الذات'],
  ['objectif', 'هدف'], ['motivation', 'تحفيز'], ['habitude', 'عادة'], ['discipline', 'انضباط'],
  ['réussite', 'نجاح'], ['échec', 'فشل'], ['progrès', 'تقدم']
], [
  ['أعمل على تطوير نفسي.', 'Je travaille sur mon développement personnel.'],
  ['الثقة بالنفس مهمة.', 'La confiance en soi est importante.'],
  ['أحتاج إلى تحفيز.', 'J’ai besoin de motivation.'],
  ['الانضباط أساس النجاح.', 'La discipline est la base du succès.']
], [
  ['Je travaille sur mon ___ personnel.', ['développement', 'objectif', 'progrès'], 'développement', 'تطوير.'],
  ['La ___ en soi est importante.', ['confiance', 'estime', 'motivation'], 'confiance', 'الثقة.'],
  ['« habitude » signifie:', ['عادة', 'هدف', 'تحفيز'], 'عادة', 'العادة.'],
  ['« échec » signifie:', ['فشل', 'نجاح', 'تقدم'], 'فشل', 'الفشل.']
]),

L(88, 'Vocabulaire : gestion du temps', [
  ['gestion du temps', 'إدارة الوقت'], ['échéance', 'موعد نهائي'], ['priorité', 'أولوية'], ['multitâche', 'تعدد المهام'],
  ['procrastiner', 'يؤجل'], ['emploi du temps', 'جدول'], ['agenda', 'أجندة'], ['efficace', 'فعال'],
  ['chronophage', 'مستهلك للوقت'], ['organiser', 'ينظم'], ['se concentrer', 'يركز']
], [
  ['يجب ترتيب أولوياتك.', 'Tu dois prioriser.'],
  ['لا تؤجل.', 'Ne procrastine pas.'],
  ['جدولي مزدحم.', 'Mon emploi du temps est chargé.'],
  ['أحتاج للتركيز.', 'J’ai besoin de me concentrer.']
], [
  ['Tu dois ___', ['prioriser', 'procrastiner', 'multitâche'], 'prioriser', 'ترتب أولوياتك.'],
  ['Mon ___ est chargé.', ['emploi du temps', 'priorité', 'concentration'], 'emploi du temps', 'جدولي.'],
  ['« procrastiner » signifie:', ['يؤجل', 'ينظم', 'يركز'], 'يؤجل', 'التأجيل.'],
  ['« chronophage » signifie:', ['مستهلك للوقت', 'سريع', 'فعال'], 'مستهلك للوقت', 'مستهلك للوقت.']
]),

L(89, 'Vocabulaire : prise de décision', [
  ['décision', 'قرار'], ['choix', 'خيار'], ['option', 'خيار متاح'], ['alternative', 'بديل'],
  ['considérer', 'يفكر في'], ['peser', 'يوازن'], ['conséquence', 'نتيجة'], ['se décider', 'يتخذ قراره'],
  ['regretter', 'يندم'], ['dilemme', 'معضلة']
], [
  ['اتخذت قراري.', 'J’ai pris ma décision.'],
  ['لدي خياران.', 'J’ai deux options.'],
  ['أفكر في البدائل.', 'Je considère les alternatives.'],
  ['اتخذ قرارك.', 'Décide-toi.']
], [
  ['J’ai pris ma ___', ['décision', 'choix', 'dilemme'], 'décision', 'قراري.'],
  ['J’ai deux ___', ['options', 'décisions', 'regrets'], 'options', 'خياران.'],
  ['« dilemme » signifie:', ['معضلة', 'خيار', 'قرار'], 'معضلة', 'المعضلة.'],
  ['« conséquence » signifie:', ['نتيجة', 'بديل', 'خيار'], 'نتيجة', 'النتيجة.']
]),

L(90, 'Vocabulaire : résolution de problèmes', [
  ['résolution', 'حل'], ['problème', 'مشكلة'], ['solution', 'حل'], ['analyse', 'تحليل'],
  ['cause', 'سبب'], ['conséquence', 'نتيجة'], ['approche', 'مقاربة'], ['méthode', 'طريقة'],
  ['créativité', 'إبداع'], ['obstacle', 'عقبة']
], [
  ['نحتاج إلى حل.', 'Nous avons besoin d’une solution.'],
  ['المشكلة معقدة.', 'Le problème est complexe.'],
  ['السبب واضح.', 'La cause est claire.'],
  ['هذه عقبة كبيرة.', 'C’est un grand obstacle.']
], [
  ['Nous avons besoin d’une ___', ['solution', 'cause', 'approche'], 'solution', 'حل.'],
  ['Le ___ est complexe.', ['problème', 'résolution', 'obstacle'], 'problème', 'المشكلة.'],
  ['« approche » signifie:', ['مقاربة', 'طريقة', 'حل'], 'مقاربة', 'المقاربة.'],
  ['« obstacle » signifie:', ['عقبة', 'حل', 'سبب'], 'عقبة', 'العقبة.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_FR_C1.push(

L(91, 'Vocabulaire : créativité', [
  ['créativité', 'إبداع'], ['idée', 'فكرة'], ['inspiration', 'إلهام'], ['imagination', 'خيال'],
  ['innovation', 'ابتكار'], ['originalité', 'أصالة'], ['processus', 'عملية'], ['brainstorming', 'عصف ذهني'],
  ['artiste', 'فنان'], ['créer', 'يبدع']
], [
  ['الإبداع مهم.', 'La créativité est importante.'],
  ['لدي فكرة.', 'J’ai une idée.'],
  ['الإلهام يأتي فجأة.', 'L’inspiration vient soudainement.'],
  ['هذا عمل أصيل.', 'C’est une œuvre originale.']
], [
  ['La ___ est importante.', ['créativité', 'idée', 'inspiration'], 'créativité', 'الإبداع.'],
  ['J’ai une ___', ['idée', 'créativité', 'originalité'], 'idée', 'فكرة.'],
  ['« inspiration » signifie:', ['إلهام', 'فكرة', 'خيال'], 'إلهام', 'الإلهام.'],
  ['« originalité » signifie:', ['أصالة', 'إبداع', 'خيال'], 'أصالة', 'الأصالة.']
]),

L(92, 'Vocabulaire : pensée critique', [
  ['pensée critique', 'تفكير نقدي'], ['analyse', 'تحليل'], ['évaluation', 'تقييم'], ['argument', 'حجة'],
  ['preuve', 'دليل'], ['source', 'مصدر'], ['biais', 'تحيز'], ['logique', 'منطق'],
  ['objectif', 'موضوعي'], ['subjectif', 'ذاتي']
], [
  ['التفكير النقدي مهم.', 'La pensée critique est importante.'],
  ['حللت المشكلة.', 'J’ai analysé le problème.'],
  ['هذه حجة قوية.', 'C’est un argument solide.'],
  ['هذا تحيز واضح.', 'C’est un biais évident.']
], [
  ['La pensée ___ est importante.', ['critique', 'logique', 'analyse'], 'critique', 'النقدي.'],
  ['J’ai ___ le problème.', ['analysé', 'évalué', 'argumenté'], 'analysé', 'حللت.'],
  ['« biais » signifie:', ['تحيز', 'منطق', 'دليل'], 'تحيز', 'التحيز.'],
  ['« subjectif » signifie:', ['ذاتي', 'موضوعي', 'منطقي'], 'ذاتي', 'الذاتي.']
]),

L(93, 'Vocabulaire : méthodologie de recherche', [
  ['méthodologie', 'منهجية'], ['recherche', 'بحث'], ['hypothèse', 'فرضية'], ['échantillon', 'عينة'],
  ['données', 'بيانات'], ['analyse', 'تحليل'], ['résultats', 'نتائج'], ['conclusion', 'خلاصة'],
  ['source', 'مصدر'], ['référence', 'مرجع']
], [
  ['المنهجية واضحة.', 'La méthodologie est claire.'],
  ['الفرضية تحتاج إلى تحقق.', 'L’hypothèse doit être vérifiée.'],
  ['العينة صغيرة.', 'L’échantillon est petit.'],
  ['النتائج مهمة.', 'Les résultats sont importants.']
], [
  ['La ___ est claire.', ['méthodologie', 'hypothèse', 'conclusion'], 'méthodologie', 'المنهجية.'],
  ['L’___ est petit.', ['échantillon', 'hypothèse', 'résultat'], 'échantillon', 'العينة.'],
  ['« conclusion » signifie:', ['خلاصة', 'نتيجة', 'فرضية'], 'خلاصة', 'الخلاصة.'],
  ['« référence » signifie:', ['مرجع', 'مصدر', 'بيانات'], 'مرجع', 'المرجع.']
]),

L(94, 'Vocabulaire : rédaction académique', [
  ['rédaction', 'كتابة'], ['essai', 'مقال'], ['dissertation', 'أطروحة'], ['introduction', 'مقدمة'],
  ['développement', 'تطوير'], ['conclusion', 'خلاصة'], ['thèse', 'أطروحة'], ['argument', 'حجة'],
  ['citation', 'اقتباس'], ['bibliographie', 'ببليوغرافيا']
], [
  ['أكتب مقالاً.', 'J’écris un essai.'],
  ['المقدمة مهمة.', 'L’introduction est importante.'],
  ['الخلاصة واضحة.', 'La conclusion est claire.'],
  ['أضفت اقتباساً.', 'J’ai ajouté une citation.']
], [
  ['J’écris un ___', ['essai', 'citation', 'développement'], 'essai', 'مقال.'],
  ['L’___ est importante.', ['introduction', 'essai', 'citation'], 'introduction', 'المقدمة.'],
  ['« dissertation » signifie:', ['أطروحة', 'مقال', 'خلاصة'], 'أطروحة', 'الأطروحة.'],
  ['« bibliographie » signifie:', ['ببليوغرافيا', 'اقتباس', 'مقدمة'], 'ببليوغرافيا', 'الببليوغرافيا.']
]),

L(95, 'Vocabulaire : présentations', [
  ['présentation', 'عرض'], ['diapositive', 'شريحة'], ['plan', 'خطة'], ['introduction', 'مقدمة'],
  ['contenu', 'محتوى'], ['conclusion', 'خلاصة'], ['support', 'دعم'], ['visuel', 'بصري'],
  ['auditoire', 'جمهور'], ['question', 'سؤال']
], [
  ['العرض جاهز.', 'La présentation est prête.'],
  ['المقدمة مهمة.', 'L’introduction est importante.'],
  ['الجمهور يطرح أسئلة.', 'L’auditoire pose des questions.'],
  ['العرض واضح.', 'La présentation est claire.']
], [
  ['La ___ est prête.', ['présentation', 'introduction', 'conclusion'], 'présentation', 'العرض.'],
  ['L’___ pose des questions.', ['auditoire', 'introduction', 'support'], 'auditoire', 'الجمهور.'],
  ['« diapositive » signifie:', ['شريحة', 'عرض', 'خطة'], 'شريحة', 'الشريحة.'],
  ['« visuel » signifie:', ['بصري', 'دعم', 'محتوى'], 'بصري', 'البصري.']
]),

L(96, 'Vocabulaire : prise de parole en public', [
  ['prise de parole', 'إلقاء خطاب'], ['discours', 'خطاب'], ['public', 'جمهور'], ['voix', 'صوت'],
  ['geste', 'إيماءة'], ['regard', 'نظرة'], ['confiance', 'ثقة'], ['éloquence', 'فصاحة'],
  ['articulation', 'نطق'], ['pause', 'توقف']
], [
  ['ألقي خطاباً.', 'Je fais un discours.'],
  ['الجمهور كبير.', 'Le public est nombreux.'],
  ['الثقة مهمة.', 'La confiance est importante.'],
  ['الفصاحة مهمة.', 'L’éloquence est importante.']
], [
  ['Je fais un ___', ['discours', 'public', 'geste'], 'discours', 'خطاب.'],
  ['Le ___ est nombreux.', ['public', 'discours', 'regard'], 'public', 'الجمهور.'],
  ['« éloquence » signifie:', ['فصاحة', 'ثقة', 'صوت'], 'فصاحة', 'الفصاحة.'],
  ['« articulation » signifie:', ['نطق', 'توقف', 'إيماءة'], 'نطق', 'النطق.']
]),

L(97, 'Vocabulaire : débat', [
  ['débat', 'نقاش'], ['argument', 'حجة'], ['contre-argument', 'حجة مضادة'], ['opinion', 'رأي'],
  ['position', 'موقف'], ['accord', 'اتفاق'], ['désaccord', 'خلاف'], ['convaincre', 'يقنع'],
  ['défendre', 'يدافع'], ['réfuter', 'يدحض']
], [
  ['النقاش مثير.', 'Le débat est intéressant.'],
  ['حجتي قوية.', 'Mon argument est fort.'],
  ['لدينا خلاف.', 'Nous avons un désaccord.'],
  ['أريد أن أدافع عن رأيي.', 'Je veux défendre mon opinion.']
], [
  ['Le ___ est intéressant.', ['débat', 'argument', 'désaccord'], 'débat', 'النقاش.'],
  ['Mon ___ est fort.', ['argument', 'débat', 'opinion'], 'argument', 'حجة.'],
  ['« défendre » signifie:', ['يدافع', 'يدحض', 'يقنع'], 'يدافع', 'يدافع.'],
  ['« réfuter » signifie:', ['يدحض', 'يدافع', 'يقنع'], 'يدحض', 'يدحض.']
]),

L(98, 'Vocabulaire : essai', [
  ['essai', 'مقال'], ['thèse', 'أطروحة'], ['argument', 'حجة'], ['exemple', 'مثال'],
  ['contre-argument', 'حجة مضادة'], ['réfutation', 'دحض'], ['conclusion', 'خلاصة'], ['introduction', 'مقدمة'],
  ['structure', 'هيكل'], ['style', 'أسلوب']
], [
  ['المقال منظم.', 'L’essai est structuré.'],
  ['الأطروحة واضحة.', 'La thèse est claire.'],
  ['أضفت مثالاً.', 'J’ai ajouté un exemple.'],
  ['الخلاصة قوية.', 'La conclusion est forte.']
], [
  ['L’___ est structuré.', ['essai', 'exemple', 'style'], 'essai', 'مقال.'],
  ['La ___ est claire.', ['thèse', 'conclusion', 'introduction'], 'thèse', 'أطروحة.'],
  ['« structure » signifie:', ['هيكل', 'أسلوب', 'خلاصة'], 'هيكل', 'الهيكل.'],
  ['« style » signifie:', ['أسلوب', 'هيكل', 'أطروحة'], 'أسلوب', 'الأسلوب.']
]),

L(99, 'Vocabulaire : compréhension écrite', [
  ['compréhension écrite', 'فهم المقروء'], ['texte', 'نص'], ['idée principale', 'فكرة رئيسية'], ['détail', 'تفصيل'],
  ['contexte', 'سياق'], ['sens', 'معنى'], ['inférence', 'استنتاج'], ['vocabulaire', 'مفردات'],
  ['structure', 'هيكل'], ['thème', 'موضوع']
], [
  ['الفكرة الرئيسية واضحة.', 'L’idée principale est claire.'],
  ['السياق يساعد على الفهم.', 'Le contexte aide à comprendre.'],
  ['هذا استنتاج صحيح.', 'C’est une inférence correcte.'],
  ['المفردات صعبة.', 'Le vocabulaire est difficile.']
], [
  ['L’___ principale est claire.', ['idée', 'détail', 'inférence'], 'idée', 'الفكرة.'],
  ['Le ___ aide à comprendre.', ['contexte', 'sens', 'texte'], 'contexte', 'السياق.'],
  ['« inférence » signifie:', ['استنتاج', 'سياق', 'تفصيل'], 'استنتاج', 'الاستنتاج.'],
  ['« thème » signifie:', ['موضوع', 'تفصيل', 'هيكل'], 'موضوع', 'الموضوع.']
]),

L(100, 'Révision finale C1', [
  ['expérience', 'خبرة'], ['améliorer', 'يحسن'], ['réussir', 'يحقق'], ['opportunité', 'فرصة'],
  ['défi', 'تحدٍ'], ['confiance', 'ثقة'], ['succès', 'نجاح'], ['voyage', 'رحلة'],
  ['objectif', 'هدف'], ['persévérance', 'مثابرة']
], [
  ['تعلمت من تجربتي.', 'J’ai appris de mon expérience.'],
  ['أريد تحسين لغتي.', 'Je veux améliorer ma langue.'],
  ['هذه فرصة رائعة.', 'C’est une belle opportunité.'],
  ['التحديات تجعلنا أقوى.', 'Les défis nous rendent plus forts.']
], [
  ['Je veux ___ mon français.', ['améliorer', 'réussir', 'défier'], 'améliorer', 'أحسّن.'],
  ['C’est une belle ___', ['opportunité', 'persévérance', 'objectif'], 'opportunité', 'فرصة.'],
  ['« persévérance » signifie:', ['مثابرة', 'نجاح', 'تحدٍ'], 'مثابرة', 'المثابرة.'],
  ['« confiance » signifie:', ['ثقة', 'نجاح', 'خبرة'], 'ثقة', 'الثقة.']
])

);

/* ===== فحص السلامة ===== */
(function validateFrC1() {
  const lessons = window.LESSONS_FR_C1;
  const errors = [];

  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }

  lessons.forEach((lesson, index) => {
    const expectedId = 'fr-c1-' + String(index + 1).padStart(3, '0');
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
    console.error('FR C1 validation errors:', errors);
  } else {
    console.log('FR C1 loaded successfully: 100 lessons.');
  }
})();

})();
