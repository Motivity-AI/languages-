(function () {
'use strict';

window.LESSONS_FR_A1 = [];

const L = (n, t, w, s, c, extra) => ({
  id: 'fr-a1-' + String(n).padStart(3, '0'),
  t, w, s, c,
  ...(extra || {})
});

/* ===== الدروس 1 - 10 ===== */
window.LESSONS_FR_A1.push(

L(1,'التحيات والتعارف',
[['Bonjour','مرحباً'],['Salut','أهلاً'],['Bonsoir','مساء الخير'],['Au revoir','مع السلامة'],["S'il vous plaît",'من فضلك'],['Merci','شكراً لك'],['De rien','العفو'],['Enchanté','سعيد بلقائك']],
[['مرحباً، اسمي أحمد.','Bonjour, je m’appelle Ahmed.'],['صباح الخير، كيف حالك؟','Bonjour, comment allez-vous ?'],['أنا بخير، شكراً لك.','Je vais bien, merci.'],['سعيد بلقائك.','Enchanté.']],
[['What does Bonjour mean?',['مرحباً','وداعاً','شكراً'],'مرحباً','Bonjour تعني مرحباً.'],['How do you say صباح الخير?',['Bonsoir','Bonjour','Au revoir'],'Bonjour','Bonjour تعني صباح الخير.'],['___ m’appelle Sara.',['Je','Tu','Il'],'Je','نستخدم Je قبل m’appelle.'],['How do you respond to Merci?',['De rien','Au revoir','Bonsoir'],'De rien','De rien تعني العفو.']],
{grammarPoint:'الفعل être (يكون)',grammarNote:'الفعل être هو أهم فعل في الفرنسية. تصريفه: Je suis, Tu es, Il/Elle est, Nous sommes, Vous êtes, Ils/Elles sont. نستخدمه للتعبير عن الهوية (Je suis étudiant) والحالة (Je suis fatigué).',canDo:'أُحيّي، أقدّم نفسي، وأرد على التحية',dialogue:[['Ahmed','Bonjour !','صباح الخير!'],['Sara','Bonjour ! Comment allez-vous ?','صباح الخير! كيف حالك؟'],['Ahmed','Je vais bien, merci. Et vous ?','أنا بخير، شكراً. وأنتِ؟'],['Sara','Très bien, merci.','بخير جداً، شكراً.']]}),

L(2,'تقديم نفسك',
[['Nom','اسم'],['Âge','عمر'],['Pays','بلد'],['Ville','مدينة'],['Étudiant','طالب'],['Professeur','معلم'],['Habiter','يسكن'],['De','من']],
[['اسمي سارة.','Je m’appelle Sara.'],['أنا من السودان.','Je viens du Soudan.'],['أعيش في الخرطوم.','J’habite à Khartoum.'],['عمري عشرون سنة.','J’ai vingt ans.']],
[['Mon ___ est Ali.',['nom','âge','ville'],'nom','Nom تعني الاسم.'],['Je viens ___ Soudan.',['du','de','au'],'du','نستخدم du مع البلدان المذكرة.'],['J’___ à Khartoum.',['habite','habites','habitons'],'habite','مع Je نستخدم habite.'],['J’ai vingt ans asks about:',['العمر','الاسم','المدينة'],'العمر','J’ai … ans تعبير عن العمر.']],
{grammarPoint:'الفعل s’appeler (يُسمّى)',grammarNote:'للتقديم: Je m’appelle + الاسم. للسكن: J’habite à + المدينة. للأصل: Je viens de + البلد. للعمر: J’ai + العدد + ans. الفعل s’appeler انعكاسي (يحتاج me/te/se قبل الفعل).',canDo:'أُقدّم نفسي (اسمي، عمري، بلدي، مدينتي)',dialogue:[['Sara','Bonjour ! Je m’appelle Sara.','صباح الخير! اسمي سارة.'],['Ahmed','Enchanté, Sara. Moi, c’est Ahmed.','سعيد بلقائك يا سارة. أنا أحمد.'],['Sara','D’où venez-vous ?','من أين أنت؟'],['Ahmed','Je viens du Soudan. Et vous ?','أنا من السودان. وأنتِ؟']]}),

L(3,'الضمائر وأفعال الكينونة',
[['Je','أنا'],['Tu','أنت'],['Il','هو'],['Elle','هي'],['Nous','نحن'],['Vous','أنتم'],['Ils','هم'],['Être','يكون']],
[['أنا طالب.','Je suis étudiant.'],['هي معلمة.','Elle est professeur.'],['نحن أصدقاء.','Nous sommes amis.'],['هم في المنزل.','Ils sont à la maison.']],
[['Je ___ heureux.',['suis','es','est'],'suis','نستخدم suis مع Je.'],['Elle ___ médecin.',['est','sont','suis'],'est','نستخدم est مع elle.'],['Nous ___ amis.',['sommes','êtes','sont'],'sommes','نستخدم sommes مع nous.'],['Which pronoun means نحن?',['Nous','Vous','Ils'],'Nous','Nous تعني نحن.']],
{grammarPoint:'الضمائر + être',grammarNote:'الضمائر الفرنسية: Je, Tu, Il, Elle, Nous, Vous, Ils, Elles. كل ضمير له تصريف مختلف لـ être. ملاحظة: Vous يُستخدم للمفرد الرسمي أيضاً (احتراماً).',canDo:'أُكوّن جملاً بسيطة مع être وأصف الحالات',dialogue:[['Ahmed','Tu es étudiant ?','هل أنت طالب؟'],['Sara','Oui, je suis étudiante. Et toi ?','نعم، أنا طالبة. وأنت؟'],['Ahmed','Moi aussi. Nous sommes étudiants.','أنا أيضاً. نحن طلاب.'],['Sara','Ils sont étudiants aussi.','هم طلاب أيضاً.']]}),

L(4,'العائلة والأقارب',
[['Famille','عائلة'],['Mère','أم'],['Père','أب'],['Frère','أخ'],['Sœur','أخت'],['Fils','ابن'],['Fille','ابنة'],['Parents','الوالدان']],
[['هذه عائلتي.','C’est ma famille.'],['أمي طبيبة.','Ma mère est médecin.'],['لدي أخ وأخت.','J’ai un frère et une sœur.'],['أبي يعمل في شركة.','Mon père travaille dans une entreprise.']],
[['Mère means:',['أم','أخت','ابنة'],'أم','Mère تعني أم.'],['Mon père ___ gentil.',['est','sont','es'],'est','Père مفرد فنستخدم est.'],['J’ai deux ___.',['frères','frère','un frère'],'frères','بعد deux نستخدم الجمع.'],['Parents means:',['الوالدان','الأصدقاء','الأطفال'],'الوالدان','Parents تعني الوالدان.']],
{grammarPoint:'أدوات الملكية: mon / ma / mes',grammarNote:'أدوات الملكية تتبع جنس الاسم الذي يليها. Mon للمذكر (mon père), Ma للمؤنث (ma mère), Mes للجمع (mes parents). قبل حرف متحرك تُستخدم mon حتى للمؤنث (mon amie).',canDo:'أُعرّف بأفراد عائلتي وأصفهم',dialogue:[['Sara','Voici ma famille.','هذه عائلتي.'],['Ahmed','Qui est-ce ?','من هذه؟'],['Sara','C’est ma mère. Elle est médecin.','هذه أمي. هي طبيبة.'],['Ahmed','Et ce monsieur ?','وهذا السيد؟']]}),

L(5,'الأرقام والعمر',
[['Un','واحد'],['Deux','اثنان'],['Trois','ثلاثة'],['Quatre','أربعة'],['Cinq','خمسة'],['Dix','عشرة'],['Vingt','عشرون'],['Cent','مئة']],
[['لدي ثلاثة كتب.','J’ai trois livres.'],['أخي عمره عشر سنوات.','Mon frère a dix ans.'],['أريد خمسة أقلام.','Je veux cinq stylos.'],['عمري خمسة وعشرون عاماً.','J’ai vingt-cinq ans.']],
[['What is the meaning of Cinq?',['خمسة','أربعة','عشرة'],'خمسة','Cinq تعني خمسة.'],['J’ai trois ___.',['livres','livre','un livre'],'livres','بعد trois نستخدم الجمع.'],['Vingt means:',['عشرون','اثنا عشر','مئة'],'عشرون','Vingt تعني عشرين.'],['How do you say عمري عشر سنوات?',['J’ai dix ans','Je suis dix ans','J’ai dix année'],'J’ai dix ans','نستخدم avoir للتعبير عن العمر.']],
{grammarPoint:'التعبير عن العمر',grammarNote:'للتعبير عن العمر نستخدم avoir (وليس être): J’ai 20 ans (حرفياً: عندي 20 سنة). لا تقل « Je suis 20 ans » — خطأ شائع. الأرقام من 17-19 مركبة: dix-sept, dix-huit, dix-neuf.',canDo:'أَعدّ من 1 إلى 20 وأتحدث عن عمري وعمر عائلتي',dialogue:[['Sara','Quel âge as-tu ?','كم عمرك؟'],['Ahmed','J’ai vingt ans. Et toi ?','عمري عشرون سنة. وأنتِ؟'],['Sara','J’ai vingt-deux ans.','عمري اثنتان وعشرون سنة.'],['Ahmed','Mon frère a dix ans.','أخي عمره عشر سنوات.']]}),

L(6,'الألوان والوصف',
[['Rouge','أحمر'],['Bleu','أزرق'],['Vert','أخضر'],['Noir','أسود'],['Blanc','أبيض'],['Jaune','أصفر'],['Beau','جميل'],['Couleur','لون']],
[['السيارة حمراء.','La voiture est rouge.'],['السماء زرقاء.','Le ciel est bleu.'],['هذا منزل جميل.','C’est une belle maison.'],['ما لون حقيبتك؟','Quelle est la couleur de ton sac ?']],
[['Le ciel est usually ___.',['bleu','rouge','noir'],'bleu','Bleu تعني أزرق.'],['Blanc means:',['أبيض','أسود','أصفر'],'أبيض','Blanc تعني أبيض.'],['C’est ___ belle maison.',['une','un','le'],'une','نستخدم une قبل المؤنث المفرد.'],['Quelle couleur asks about:',['اللون','العمر','الاسم'],'اللون','Quelle couleur للسؤال عن اللون.']],
{grammarPoint:'الصفات: الجنس والعدد',grammarNote:'الصفة تتبع الاسم في الجنس والعدد. Rouge → rouge (لا يتغير). Beau → belle (مؤنث). Blanc → blanche. Vert → verte. بعض الصفات القصيرة تتقدم الاسم: un beau garçon.',canDo:'أَصِف الأشياء والأشخاص بألوانها وصفاتها',dialogue:[['Sara','De quelle couleur est ta voiture ?','ما لون سيارتك؟'],['Ahmed','Ma voiture est bleue.','سيارتي زرقاء.'],['Sara','Et ta maison ?','وبيتك؟'],['Ahmed','Ma maison est blanche.','بيتي أبيض.']]}),

L(7,'الطعام والوجبات',
[['Nourriture','طعام'],['Pain','خبز'],['Riz','أرز'],['Viande','لحم'],['Poulet','دجاج'],['Poisson','سمك'],['Petit-déjeuner','إفطار'],['Déjeuner','غداء']],
[['أنا أحب الأرز.','J’aime le riz.'],['أتناول الإفطار في الصباح.','Je prends le petit-déjeuner le matin.'],['نحن نأكل الدجاج.','Nous mangeons du poulet.'],['أريد بعض الخبز.','Je voudrais du pain.']],
[['Riz means:',['أرز','خبز','لحم'],'أرز','Riz تعني أرز.'],['Je ___ du poulet chaque semaine.',['mange','manges','manger'],'mange','مع Je نستخدم mange.'],['Petit-déjeuner means:',['إفطار','عشاء','غداء'],'إفطار','Petit-déjeuner وجبة الصباح.'],['Je voudrais ___ pain.',['du','des','le'],'du','نستخدم du مع غير المعدود.']],
{grammarPoint:'أفعال manger و prendre',grammarNote:'Manger (يأكل): Je mange, Tu manges, Il mange, Nous mangeons. Prendre (يأخذ) يُستخدم للوجبات: Je prends le petit-déjeuner (أتناول الفطور). للرغبة المهذبة: Je voudrais (أود) أفضل من Je veux (أريد).',canDo:'أطلب الطعام وأتحدث عن الوجبات',dialogue:[['Serveur','Bonjour ! Vous désirez ?','صباح الخير! ماذا تريدون؟'],['Ahmed','Je voudrais du pain et du fromage.','أريد بعض الخبز والجبن.'],['Sara','Moi, je prends un café.','أنا، آخذ قهوة.'],['Serveur','Très bien, merci.','حسناً جداً، شكراً.']]}),

L(8,'المشروبات والطلبات',
[['Eau','ماء'],['Lait','حليب'],['Thé','شاي'],['Café','قهوة'],['Jus','عصير'],['Boire','يشرب'],['Verre','كوب زجاجي'],['Bouteille','زجاجة']],
[['أشرب الماء كل يوم.','Je bois de l’eau chaque jour.'],['أريد كوباً من الشاي.','Je voudrais une tasse de thé.'],['هل تريد عصيراً؟','Voulez-vous du jus ?'],['زجاجة الماء على الطاولة.','La bouteille d’eau est sur la table.']],
[['Eau means:',['ماء','حليب','عصير'],'ماء','Eau تعني ماء.'],['Elle ___ du café chaque matin.',['boit','bois','boire'],'boit','مع elle نستخدم boit.'],['Je voudrais une tasse ___ thé.',['de','à','dans'],'de','نقول une tasse de thé.'],['Voulez-vous du jus ? is:',['عرض مهذب','وداع','سؤال عن العمر'],'عرض مهذب','Voulez-vous صيغة مهذبة.']],
{grammarPoint:'التعبير عن الكمية: du / de la / de l’ / des',grammarNote:'للتعبير عن كمية غير محددة: du (مذكر: du café), de la (مؤنث: de la limonade), de l’ (قبل متحرك: de l’eau), des (جمع: des boissons). هذه أدوات التنكير الجزئي (partitifs).',canDo:'أطلب المشروبات وأعبّر عمّا أحب',dialogue:[['Serveur','Vous voulez boire quelque chose ?','هل تريدون شرب شيء؟'],['Ahmed','Je voudrais de l’eau, s’il vous plaît.','أريد ماءً، من فضلك.'],['Sara','Et moi, un thé au lait.','وأنا، شاي بالحليب.'],['Serveur','Tout de suite.','فوراً.']]}),

L(9,'أيام الأسبوع والوقت',
[['Lundi','الاثنين'],['Mardi','الثلاثاء'],['Mercredi','الأربعاء'],['Jeudi','الخميس'],['Vendredi','الجمعة'],['Samedi','السبت'],['Dimanche','الأحد'],['Aujourd’hui','اليوم']],
[['اليوم هو الاثنين.','Aujourd’hui, c’est lundi.'],['أعمل يوم الجمعة.','Je travaille le vendredi.'],['غداً يوم السبت.','Demain, c’est samedi.'],['أذهب إلى المدرسة كل يوم.','Je vais à l’école chaque jour.']],
[['Vendredi means:',['الجمعة','الأحد','الثلاثاء'],'الجمعة','Vendredi تعني الجمعة.'],['Aujourd’hui ___ dimanche.',['est','sont','es'],'est','Aujourd’hui مفرد فنستخدم est.'],['Je travaille ___ vendredi.',['le','à','en'],'le','نستخدم le مع أيام الأسبوع.'],['Demain means:',['غداً','أمس','اليوم'],'غداً','Demain تعني غداً.']],
{grammarPoint:'حروف الجر مع أيام الأسبوع',grammarNote:'Le lundi = كل يوم اثنين (عادة متكررة). Lundi بدون أداة = يوم الاثنين القادم. للتعبير عن «يوم محدد»: le + اليوم.',canDo:'أتحدث عن جدولي الأسبوعي',dialogue:[['Sara','Tu travailles le samedi ?','هل تعمل يوم السبت؟'],['Ahmed','Oui, je travaille le lundi et le mardi.','نعم، أعمل يوم الاثنين والثلاثاء.'],['Sara','Et le week-end ?','وعطلة نهاية الأسبوع؟'],['Ahmed','Le week-end, je me repose.','في عطلة نهاية الأسبوع، أرتاح.']]}),

L(10,'الوقت والساعة والروتين',
[['Heure','ساعة / وقت'],['Minute','دقيقة'],['Matin','صباح'],['Après-midi','بعد الظهر'],['Soir','مساء'],['Nuit','ليل'],['Tôt','مبكراً'],['Tard','متأخراً']],
[['الساعة الآن الثالثة.','Il est trois heures.'],['أستيقظ في السادسة صباحاً.','Je me réveille à six heures du matin.'],['أذهب إلى العمل مبكراً.','Je vais au travail tôt.'],['أنام في العاشرة مساءً.','Je me couche à dix heures du soir.']],
[['Le cours commence ___ neuf heures.',['à','en','le'],'à','نستخدم à مع الساعة المحددة.'],['Matin means:',['صباح','مساء','ليل'],'صباح','Matin تعني صباح.'],['Je ___ à six heures.',['me réveille','te réveilles','se réveille'],'me réveille','مع Je نستخدم me réveille.'],['Il est dix heures means:',['الساعة العاشرة','عشرة أيام','عشرة كتب'],'الساعة العاشرة','Il est … heures لقراءة الساعة.']],
{grammarPoint:'قراءة الساعة',grammarNote:'Il est + العدد + heures. للساعة الكاملة: Il est trois heures. للنصف: et demie (3h30). للربع: et quart (3h15). للنقص: moins le quart (4h45). لصباحاً/مساءً: du matin / du soir.',canDo:'أقرأ الساعة وأتحدث عن روتيني اليومي',dialogue:[['Sara','Quelle heure est-il ?','كم الساعة؟'],['Ahmed','Il est huit heures et demie.','الساعة الثامنة والنصف.'],['Sara','À quelle heure commence le cours ?','متى تبدأ الحصة؟'],['Ahmed','Le cours commence à neuf heures.','تبدأ الحصة في التاسعة.']]})

);

/* ===== الدروس 11 - 20 ===== */
window.LESSONS_FR_A1.push(

L(11,'الملابس والمظهر',
[['Chemise','قميص'],['T-shirt','قميص قصير'],['Pantalon','بنطال'],['Chaussures','حذاء'],['Robe','فستان'],['Veste','سترة'],['Chapeau','قبعة'],['Porter','يرتدي']],
[['أرتدي قميصاً أبيض.','Je porte une chemise blanche.'],['هي ترتدي فستاناً جميلاً.','Elle porte une belle robe.'],['حذائي جديد.','Mes chaussures sont neuves.'],['أحتاج إلى سترة في الشتاء.','J’ai besoin d’une veste en hiver.']],
[['What does Chaussures mean?',['حذاء','قميص','قبعة'],'حذاء','Chaussures تعني أحذية.'],['Elle ___ une robe rouge.',['porte','portes','porter'],'porte','مع elle نستخدم porte.'],['Mes ___ sont noires.',['chaussures','chemise','chapeau'],'chaussures','نستخدم sont مع الجمع.'],['What do you wear in winter?',['Une veste','Un maillot','Des sandales'],'Une veste','السترة مناسبة للشتاء.']],
{grammarPoint:'porter مقابل mettre',grammarNote:'Porter (يرتدي) = حالة مستمرة: «Je porte une chemise» (أرتدي قميصاً الآن). Mettre (يلبس) = حدث لحظي: «Je mets une chemise» (ألبس قميصاً الآن).',canDo:'أَصِف ملابسي وما يرتديه الآخرون',dialogue:[['Sara','Tu portes une très belle robe !','ترتدين فستاناً جميلاً جداً!'],['Ahmed','Merci ! C’est ma robe préférée.','شكراً! إنه فستاني المفضل.'],['Sara','Et tes chaussures ? Elles sont neuves ?','وأحذيتك؟ هل هي جديدة؟'],['Ahmed','Oui, je les ai achetées hier.','نعم، اشتريتها أمس.']]}),

L(12,'أجزاء الجسم والصحة',
[['Tête','رأس'],['Visage','وجه'],['Œil','عين'],['Oreille','أذن'],['Nez','أنف'],['Bouche','فم'],['Main','يد'],['Pied','قدم'],['Corps','جسم'],['Ventre','بطن']],
[['لدي عينان وأذنان.','J’ai deux yeux et deux oreilles.'],['رأسي يؤلمني.','J’ai mal à la tête.'],['أغسل يدي قبل الطعام.','Je me lave les mains avant de manger.'],['فمي صغير.','Ma bouche est petite.']],
[['We see with our ___.',['yeux','oreilles','mains'],'yeux','نرى بأعيننا.'],['I hear with my ___.',['oreilles','nez','pieds'],'oreilles','نسمع بالأذنين.'],['Mon ventre ___.',['fait mal','fais mal','font mal'],'fait mal','Ventre مفرد فنستخدم fait mal.'],['What does Main mean?',['يد','قدم','وجه'],'يد','Main تعني يد.']],
{grammarPoint:'avoir mal à (يؤلم)',grammarNote:'للتعبير عن الألم: avoir mal à + عضو الجسم. «J’ai mal à la tête» (رأسي يؤلمني). «J’ai mal au ventre» (بطني يؤلمني). لاحظ: à + le = au، à + les = aux.',canDo:'أَصِف أجزاء جسمي وأعبّر عن الألم',dialogue:[['Sara','Tu vas bien ?','هل أنت بخير؟'],['Ahmed','Non, j’ai mal à la tête.','لا، رأسي يؤلمني.'],['Sara','Tu as pris un médicament ?','هل تناولت دواءً؟'],['Ahmed','Pas encore. Je vais me reposer.','ليس بعد. سأرتاح.']]}),

L(13,'الحيوانات والطبيعة',
[['Chat','قطة'],['Chien','كلب'],['Oiseau','طائر'],['Poisson','سمكة'],['Cheval','حصان'],['Éléphant','فيل'],['Lion','أسد'],['Lapin','أرنب'],['Animal','حيوان'],['Forêt','غابة']],
[['لدي قطة صغيرة.','J’ai un petit chat.'],['الأسد حيوان قوي.','Le lion est un animal fort.'],['الطيور تطير في السماء.','Les oiseaux volent dans le ciel.'],['الفيل كبير جداً.','L’éléphant est très grand.']],
[['Which animal can fly?',['Oiseau','Poisson','Chat'],'Oiseau','الطائر يطير.'],['L’éléphant est ___.',['grand','petit','minuscule'],'grand','الفيل حيوان كبير.'],['Un poisson vit dans ___.',['l’eau','les arbres','les maisons'],'l’eau','السمكة تعيش في الماء.'],['What does Forêt mean?',['غابة','بحر','مدينة'],'غابة','Forêt تعني غابة.']],
{grammarPoint:'جمع الكلمات (جمع شاذ)',grammarNote:'بعض الكلمات لها جمع شاذ: œil → yeux (عين → عيون), animal → animaux (حيوان → حيوانات), cheval → chevaux (حصان → خيول). القاعدة: نضيف s، لكن -al تصبح -aux.',canDo:'أَذكر أسماء الحيوانات وأَصِفها',dialogue:[['Sara','Tu as un animal à la maison ?','هل لديك حيوان في المنزل؟'],['Ahmed','Oui, j’ai un petit chat.','نعم، لدي قطة صغيرة.'],['Sara','Moi, j’ai un chien. Il est très fidèle.','أنا، لدي كلب. هو وفي جداً.'],['Ahmed','Les animaux sont adorables !','الحيوانات لطيفة جداً!']]}),

L(14,'المنزل والغرف',
[['Maison','منزل'],['Chez-soi','بيت'],['Cuisine','مطبخ'],['Chambre','غرفة نوم'],['Salle de bain','حمام'],['Salon','غرفة معيشة'],['Jardin','حديقة'],['Porte','باب'],['Fenêtre','نافذة'],['Toit','سقف']],
[['منزلي كبير.','Ma maison est grande.'],['أمي في المطبخ.','Ma mère est dans la cuisine.'],['أنام في غرفة النوم.','Je dors dans la chambre.'],['لدينا حديقة جميلة.','Nous avons un beau jardin.']],
[['Where do you sleep?',['Dans la chambre','Dans la cuisine','Dans le jardin'],'Dans la chambre','ننام في غرفة النوم.'],['Ma mère est ___ la cuisine.',['dans','sur','sous'],'dans','dans للتعبير عن داخل مكان.'],['What does Fenêtre mean?',['نافذة','باب','سقف'],'نافذة','Fenêtre تعني نافذة.'],['We cook food in the ___.',['cuisine','chambre','salle de bain'],'cuisine','نطبخ في المطبخ.']],
{grammarPoint:'حروف الجر المكانية: dans, sur, sous',grammarNote:'dans = في/داخل (dans la cuisine), sur = على (sur la table), sous = تحت (sous la chaise), devant = أمام, derrière = خلف. هذه أهم 6 حروف للمكان.',canDo:'أَصِف منزلي وغرفه وأماكن الأشياء',dialogue:[['Sara','Ta maison est grande ?','هل منزلك كبير؟'],['Ahmed','Oui, elle a trois chambres.','نعم، فيه ثلاث غرف نوم.'],['Sara','Il y a un jardin ?','هل هناك حديقة؟'],['Ahmed','Oui, un beau jardin derrière la maison.','نعم، حديقة جميلة خلف المنزل.']]}),

L(15,'الأثاث والأشياء المنزلية',
[['Table','طاولة'],['Chaise','كرسي'],['Lit','سرير'],['Canapé','أريكة'],['Bureau','مكتب'],['Lampe','مصباح'],['Miroir','مرآة'],['Armoire','خزانة'],['Tapis','سجادة'],['Réfrigérateur','ثلاجة']],
[['الكتاب على الطاولة.','Le livre est sur la table.'],['أجلس على الكرسي.','Je m’assois sur la chaise.'],['الثلاجة في المطبخ.','Le réfrigérateur est dans la cuisine.'],['هناك مصباح بجانب السرير.','Il y a une lampe à côté du lit.']],
[['We sit on a ___.',['chaise','lampe','miroir'],'chaise','نجلس على الكرسي.'],['The food is in the ___.',['réfrigérateur','lit','tapis'],'réfrigérateur','نحفظ الطعام في الثلاجة.'],['The book is ___ the table.',['sur','dans','sous'],'sur','Sur تعني على.'],['What does Miroir mean?',['مرآة','مصباح','خزانة'],'مرآة','Miroir تعني مرآة.']],
{grammarPoint:'il y a (يوجد)',grammarNote:'il y a = يوجد (للمفرد والجمع). «Il y a un livre sur la table» (هناك كتاب). «Il y a des livres» (هناك كتب). النفي: «Il n’y a pas de livre» (لا يوجد كتاب).',canDo:'أَصِف أثاث منزلي وأماكن الأشياء',dialogue:[['Sara','Où est mon livre ?','أين كتابي؟'],['Ahmed','Il est sur la table.','إنه على الطاولة.'],['Sara','Et mon téléphone ?','وهاتفي؟'],['Ahmed','Il y a un téléphone sur le canapé.','هناك هاتف على الأريكة.']]}),

L(16,'الأماكن في المدينة',
[['Ville','مدينة'],['Rue','شارع'],['Hôpital','مستشفى'],['École','مدرسة'],['Banque','بنك'],['Marché','سوق'],['Restaurant','مطعم'],['Parc','حديقة عامة'],['Mosquée','مسجد'],['Pharmacie','صيدلية']],
[['المستشفى قريب من منزلي.','L’hôpital est près de ma maison.'],['أذهب إلى السوق كل أسبوع.','Je vais au marché chaque semaine.'],['المسجد بجانب المدرسة.','La mosquée est à côté de l’école.'],['نحن نأكل في المطعم.','Nous mangeons au restaurant.']],
[['Where can you buy medicine?',['Pharmacie','École','Parc'],'Pharmacie','Pharmacie تعني صيدلية.'],['We study at a ___.',['école','banque','restaurant'],'école','ندرس في المدرسة.'],['Le parc est ___ ma maison.',['près de','mange','boit'],'près de','Près de تعني قريب من.'],['What does Hôpital mean?',['مستشفى','سوق','مطعم'],'مستشفى','Hôpital تعني مستشفى.']],
{grammarPoint:'aller à + مكان (يذهب إلى)',grammarNote:'aller à + مكان: Je vais à l’école (أذهب إلى المدرسة). Je vais au marché (au = à + le). Je vais aux toilettes (aux = à + les). للقريب/البعيد: près de (قريب من), loin de (بعيد عن), à côté de (بجانب).',canDo:'أَسأل عن الأماكن في المدينة وأَستخدمها',dialogue:[['Sara','Excusez-moi, où est la pharmacie ?','عذراً، أين الصيدلية؟'],['Ahmed','Elle est à côté de la banque.','إنها بجانب البنك.'],['Sara','C’est loin d’ici ?','هل هي بعيدة من هنا؟'],['Ahmed','Non, c’est près. Cinq minutes à pied.','لا، إنها قريبة. خمس دقائق سيراً.']]}),

L(17,'وسائل النقل والسفر',
[['Voiture','سيارة'],['Bus','حافلة'],['Train','قطار'],['Avion','طائرة'],['Taxi','سيارة أجرة'],['Vélo','دراجة'],['Aéroport','مطار'],['Gare','محطة'],['Billet','تذكرة'],['Voyager','يسافر']],
[['أسافر بالطائرة.','Je voyage en avion.'],['أذهب إلى العمل بالحافلة.','Je vais au travail en bus.'],['أحتاج إلى تذكرة قطار.','J’ai besoin d’un billet de train.'],['المطار بعيد عن المدينة.','L’aéroport est loin de la ville.']],
[['I travel ___ airplane.',['en','à','sur'],'en','نستخدم en مع وسيلة النقل.'],['Where do airplanes arrive?',['Aéroport','École','Hôpital'],'Aéroport','Aéroport تعني مطار.'],['I need a ___ to travel by train.',['billet','fenêtre','chaise'],'billet','Billet تعني تذكرة.'],['What does Vélo mean?',['دراجة','قطار','سيارة'],'دراجة','Vélo تعني دراجة.']],
{grammarPoint:'وسائل النقل: en مقابل à',grammarNote:'وسائل النقل: en voiture, en bus, en train, en avion, en vélo. لكن: à pied (سيراً - استثناء). مع وسيلة محددة: dans le train (داخل القطار المحدد).',canDo:'أَتَحدث عن وسائل النقل وكيف أتنقل',dialogue:[['Sara','Comment tu vas au travail ?','كيف تذهب إلى العمل؟'],['Ahmed','Je vais au travail en bus.','أذهب إلى العمل بالحافلة.'],['Sara','Et toi, tu prends le train ?','وأنتِ، هل تأخذين القطار؟'],['Ahmed','Non, je vais à pied. C’est près.','لا، أذهب سيراً. إنه قريب.']]}),

L(18,'المهن والعمل',
[['Médecin','طبيب'],['Professeur','معلم'],['Ingénieur','مهندس'],['Chauffeur','سائق'],['Infirmier','ممرض'],['Fermier','مزارع'],['Policier','شرطي'],['Cuisinier','طاهٍ'],['Métier','وظيفة'],['Travail','عمل']],
[['أبي مهندس.','Mon père est ingénieur.'],['أمي معلمة.','Ma mère est professeur.'],['الطبيب يعمل في المستشفى.','Le médecin travaille à l’hôpital.'],['أخي سائق.','Mon frère est chauffeur.']],
[['A person who teaches is a ___.',['professeur','médecin','chauffeur'],'professeur','Professeur تعني معلم.'],['A doctor works in a ___.',['hôpital','école','banque'],'hôpital','الطبيب يعمل في المستشفى.'],['Mon père ___ ingénieur.',['est','sont','es'],'est','نستخدم est مع المفرد الغائب.'],['What does Fermier mean?',['مزارع','شرطي','طاهٍ'],'مزارع','Fermier تعني مزارع.']],
{grammarPoint:'المهن بدون أداة',grammarNote:'في الفرنسية، المهنة تأتي بدون أداة: «Il est médecin» (هو طبيب) - لا نقول «Il est un médecin». لكن مع الصفة: «C’est un bon médecin».',canDo:'أَتَحدث عن مهنة عائلتي ومهنتي المستقبلية',dialogue:[['Sara','Quel est le métier de ton père ?','ما هي مهنة أبيك؟'],['Ahmed','Il est ingénieur. Et ta mère ?','هو مهندس. وأمك؟'],['Sara','Elle est médecin à l’hôpital.','هي طبيبة في المستشفى.'],['Ahmed','Ce sont de beaux métiers !','إنها مهن جميلة!']]}),

L(19,'الأفعال اليومية والروتين',
[['Se réveiller','يستيقظ'],['Se lever','ينهض'],['Se laver','يغسل'],['Manger','يأكل'],['Boire','يشرب'],['Aller','يذهب'],['Étudier','يدرس'],['Travailler','يعمل'],['Rentrer','يعود'],['Dormir','ينام']],
[['أستيقظ في السادسة صباحاً.','Je me réveille à six heures du matin.'],['أغسل وجهي كل صباح.','Je me lave le visage chaque matin.'],['أذهب إلى العمل في الثامنة.','Je vais au travail à huit heures.'],['أعود إلى المنزل مساءً.','Je rentre à la maison le soir.']],
[['I ___ up at seven.',['me réveille','se réveille','te réveilles'],'me réveille','مع Je نستخدم me réveille.'],['Il ___ à l’école chaque jour.',['va','vais','vas'],'va','مع il نستخدم va.'],['What does Dormir mean?',['ينام','يأكل','يستيقظ'],'ينام','Dormir تعني ينام.'],['Je ___ de l’eau chaque matin.',['bois','boit','boire'],'bois','مع Je نستخدم bois.']],
{grammarPoint:'الأفعال الانعكاسية',grammarNote:'الفعل الانعكاسي يحتاج ضميراً قبل الفعل: Je me lave (أغتسل), Tu te laves, Il se lave, Nous nous lavons, Vous vous lavez, Ils se lavent. الضمير يتبع الفاعل: me, te, se, nous, vous, se.',canDo:'أَتَحدث عن روتيني اليومي كاملاً',dialogue:[['Sara','À quelle heure tu te réveilles ?','في أي ساعة تستيقظ؟'],['Ahmed','Je me réveille à six heures.','أستيقظ في السادسة.'],['Sara','Et après ?','وماذا بعد؟'],['Ahmed','Je me lave, puis je prends le petit-déjeuner.','أغتسل، ثم أتناول الإفطار.']]}),

L(20,'المضارع البسيط والعادات',
[['Toujours','دائماً'],['Souvent','غالباً'],['Parfois','أحياناً'],['Jamais','أبداً'],['Chaque jour','كل يوم'],['Chaque semaine','كل أسبوع'],['Habitude','عادة'],['Aimer','يحب'],['Jouer','يلعب'],['Lire','يقرأ']],
[['أقرأ كل يوم.','Je lis chaque jour.'],['هي تشرب القهوة صباحاً.','Elle boit du café le matin.'],['نحن نلعب كرة القدم يوم الجمعة.','Nous jouons au football le vendredi.'],['هو لا يعمل يوم الأحد.','Il ne travaille pas le dimanche.']],
[['Elle ___ anglais chaque jour.',['étudie','étudies','étudier'],'étudie','مع elle نستخدم étudie.'],['Je ___ au football le vendredi.',['joue','joues','jouer'],'joue','مع Je نستخدم joue.'],['Jamais means:',['أبداً','دائماً','غالباً'],'أبداً','Jamais تعني أبداً.'],['Il ne ___ pas de café.',['boit','bois','boire'],'boit','بعد ne…pas نستخدم boit مع il.']],
{grammarPoint:'ظروف التكرار',grammarNote:'ظروف التكرار توضع بعد الفعل المصرف: «Je lis toujours» (أقرأ دائماً). «Il ne travaille jamais» (لا يعمل أبداً). الترتيب: sujet + verbe + adverbe.',canDo:'أَتَحدث عن عاداتي وما أفعله كل يوم',dialogue:[['Sara','Tu lis souvent ?','هل تقرأ غالباً؟'],['Ahmed','Oui, je lis toujours avant de dormir.','نعم، أقرأ دائماً قبل النوم.'],['Sara','Moi, je ne lis jamais le soir.','أنا، لا أقرأ أبداً في المساء.'],['Ahmed','C’est dommage !','هذا مؤسف!']]})

);

/* ===== الدروس 21 - 30 ===== */
window.LESSONS_FR_A1.push(

L(21,'تكوين الأسئلة الأساسية',
[['Quoi','ماذا'],['Où','أين'],['Qui','من'],['Quand','متى'],['Pourquoi','لماذا'],['Comment','كيف'],['Quel','أي'],['Question','سؤال'],['Réponse','إجابة'],['Demander','يسأل']],
[['ما اسمك؟','Quel est ton nom ?'],['أين تعيش؟','Où habites-tu ?'],['من هذا الرجل؟','Qui est cet homme ?'],['كيف حالك اليوم؟','Comment vas-tu aujourd’hui ?'],['متى تبدأ المدرسة؟','Quand commence l’école ?']],
[['___ est ton nom ?',['Quel','Où','Qui'],'Quel','Quel للسؤال عن الاسم.'],['___ habites-tu ?',['Où','Quand','Pourquoi'],'Où','Où للسؤال عن المكان.'],['___ est ton frère ?',['Qui','Comment','Quoi'],'Qui','Qui للسؤال عن الأشخاص.'],['___ es-tu en retard ?',['Pourquoi','Où','Qui'],'Pourquoi','Pourquoi للسؤال عن السبب.']],
{grammarPoint:'أدوات الاستفهام',grammarNote:'أدوات الاستفهام: Qui (من), Que/Quoi (ماذا), Où (أين), Quand (متى), Pourquoi (لماذا), Comment (كيف), Combien (كم), Quel/Quelle (أي). كل أداة لسؤال محدد.',canDo:'أَطرح أسئلة أساسية وأَفهم الإجابات',dialogue:[['Sara','Quel est ton nom ?','ما اسمك؟'],['Ahmed','Je m’appelle Ahmed.','اسمي أحمد.'],['Sara','Où habites-tu ?','أين تسكن؟'],['Ahmed','J’habite à Khartoum.','أسكن في الخرطوم.']]}),

L(22,'النفي في اللغة الفرنسية',
[['Ne…pas','لا'],['Non','لا'],['Ne…jamais','أبداً'],['Ne…rien','لا شيء'],['Ne…personne','لا أحد'],['Ne…pas encore','ليس بعد'],['Impossible','مستحيل'],['Ne…plus','لم يعد'],['Ne…ni…ni','لا … ولا'],['Aucun','لا أحد / لا']],
[['أنا لا أحب القهوة.','Je n’aime pas le café.'],['هي لا تعمل يوم الجمعة.','Elle ne travaille pas le vendredi.'],['نحن لا نعيش في لندن.','Nous n’habitons pas à Londres.'],['هو لا يستطيع السباحة.','Il ne peut pas nager.'],['ليس لدي سيارة.','Je n’ai pas de voiture.']],
[['Je ___ aime pas le thé.',['n’','ne','pas'],'n’','النفي: ne…pas حول الفعل.'],['Elle ne parle ___ français.',['pas','non','rien'],'pas','pas بعد الفعل.'],['Il ne ___ pas de football.',['joue','joues','jouer'],'joue','بعد ne…pas نستخدم joue.'],['Impossible means:',['مستحيل','ممكن','ساهل'],'مستحيل','Impossible تعني مستحيل.']],
{grammarPoint:'النفي: ne…pas',grammarNote:'النفي: sujet + ne + verbe + pas. «Je ne parle pas». قبل حرف متحرك ne ← n’: «Je n’aime pas». نفي آخر: ne…jamais (أبداً), ne…rien (لا شيء), ne…personne (لا أحد).',canDo:'أَنفي الجمل وأَستخدم أنواع النفي المختلفة',dialogue:[['Sara','Tu aimes le café ?','هل تحب القهوة؟'],['Ahmed','Non, je n’aime pas le café.','لا، لا أحب القهوة.'],['Sara','Tu bois du thé alors ?','هل تشرب الشاي إذن؟'],['Ahmed','Oui, j’en bois chaque matin.','نعم، أشربه كل صباح.']]}),

L(23,'الملكية والعلاقات',
[['Mon','لي'],['Ton','لك'],['Son','له / لها'],['Notre','لنا'],['Votre','لكم'],['Leur','لهم'],['Le mien','ملكي'],['Le tien','ملكك'],['Famille','عائلة'],['Appartenir','ينتمي']],
[['هذا كتابي.','C’est mon livre.'],['هذه سيارتها.','C’est sa voiture.'],['منزله كبير.','Sa maison est grande.'],['هذه مدرستنا.','C’est notre école.'],['هذا القلم ملكي.','Ce stylo est le mien.']],
[['C’est ___ maison.',['ma','mon','mes'],'ma','ma قبل المؤنث المفرد.'],['Ahmed aime ___ mère.',['sa','son','ses'],'sa','sa mère = أمه.'],['C’est ___ salle de classe.',['notre','nous','nos'],'notre','Notre تعني خاصتنا.'],['Le mien means:',['ملكي','ملكك','ملكهم'],'ملكي','Le mien ضمير ملكية للمذكر.']],
{grammarPoint:'صفات الملكية',grammarNote:'صفات الملكية تتبع جنس الشيء المملوك لا جنس المالك: mon livre (كتابي - مذكر), ma voiture (سيارتي - مؤنث), mes amis (أصدقائي - جمع). «son» تُستخدم له ولها معاً!',canDo:'أَتَحدث عن أشيائي وعلاقاتي بالآخرين',dialogue:[['Sara','C’est ton sac ?','هل هذه حقيبتك؟'],['Ahmed','Non, c’est son sac à elle.','لا، إنها حقيبتها هي.'],['Sara','Et ce stylo ?','وهذا القلم؟'],['Ahmed','C’est le mien.','إنه لي.']]}),

L(24,'أسماء الإشارة والمكان',
[['Ce','هذا (مذكر)'],['Cette','هذه (مؤنث)'],['Ces','هؤلاء'],['Celui-là','ذلك'],['Ici','هنا'],['Là-bas','هناك'],['Près','قريب'],['Loin','بعيد'],['À côté de','بجانب'],['Entre','بين']],
[['هذا كتابي.','Ceci est mon livre.'],['تلك سيارة جميلة.','Cette voiture est belle.'],['هؤلاء أصدقائي.','Ce sont mes amis.'],['المدرسة بجانب المسجد.','L’école est à côté de la mosquée.'],['المتجر بين البنك والمستشفى.','Le magasin est entre la banque et l’hôpital.']],
[['___ est mon stylo ici.',['Ce','Ces','Cette'],'Ce','Ce للمفرد المذكر.'],['___ sont mes amis.',['Ce','Cette','Ces'],'Ce','Ce sont للمقدمات.'],['La banque est ___ l’hôpital et l’école.',['entre','sous','derrière'],'entre','Entre تعني بين شيئين.'],['Loin means:',['بعيد','قريب','هنا'],'بعيد','Loin تعني بعيد.']],
{grammarPoint:'أسماء الإشارة',grammarNote:'أسماء الإشارة: ce (مذكر: ce livre), cette (مؤنث: cette maison), ces (جمع: ces amis). للتأكيد: -ci (قريب: ce livre-ci) أو -là (بعيد: ce livre-là).',canDo:'أَستخدم أسماء الإشارة لتحديد الأشياء والأماكن',dialogue:[['Sara','Ce livre est à toi ?','هل هذا الكتاب لك؟'],['Ahmed','Non, celui-là est à moi.','لا، ذاك لي.'],['Sara','Et cette chaise ?','وهذا الكرسي؟'],['Ahmed','Elle est à côté de la table.','إنه بجانب الطاولة.']]}),

L(25,'حروف الجر الأساسية',
[['Dans','في / داخل'],['Sur','على'],['À','عند / في'],['Sous','تحت'],['Derrière','خلف'],['Devant','أمام'],['Entre','بين'],['À côté de','بجانب'],['Au-dessus de','فوق'],['À l’intérieur','بالداخل']],
[['الكتاب في الحقيبة.','Le livre est dans le sac.'],['الهاتف على الطاولة.','Le téléphone est sur la table.'],['القطة تحت الكرسي.','Le chat est sous la chaise.'],['السيارة أمام المنزل.','La voiture est devant la maison.'],['أنا في المدرسة.','Je suis à l’école.']],
[['Les clés sont ___ la table.',['sur','sous','derrière'],'sur','Sur تعني على.'],['Le chat est ___ la chaise.',['sous','entre','au-dessus'],'sous','Sous تعني تحت.'],['Je suis ___ l’école.',['à','sur','sous'],'à','À تستخدم في تعبيرات مثل à l’école.'],['La voiture est ___ la maison.',['devant','dans','sous'],'devant','Devant تعني أمام.']],
{grammarPoint:'حروف الجر المكانية',grammarNote:'الفرق: dans = داخل (dans la boîte), sur = على سطح (sur la table), sous = تحت (sous le lit). للاتجاه: à droite (يمين), à gauche (يسار). للمكان المحدد: à + مكان (à l’école).',canDo:'أَستخدم حروف الجر لوصف مكان الأشياء بدقة',dialogue:[['Sara','Où sont mes clés ?','أين مفاتيحي؟'],['Ahmed','Elles sont sur la table.','إنها على الطاولة.'],['Sara','Et mon sac ?','وحقيبتي؟'],['Ahmed','Ton sac est sous la chaise.','حقيبتك تحت الكرسي.']]}),

L(26,'الصفات ووصف الأشخاص',
[['Grand','طويل'],['Petit','قصير'],['Jeune','شاب'],['Vieux','كبير السن'],['Beau','جميل'],['Amical','ودود'],['Gentil','لطيف'],['Drôle','مضحك'],['Intelligent','ذكي'],['Fort','قوي']],
[['أخي طويل.','Mon frère est grand.'],['صديقتي لطيفة.','Mon amie est gentille.'],['المعلم ذكي.','Le professeur est intelligent.'],['هذا الرجل ودود.','Cet homme est amical.'],['الطفل مضحك.','L’enfant est drôle.']],
[['A person who helps others is ___.',['gentil','en colère','paresseux'],'gentil','Gentil تعني لطيف.'],['Mon frère est très ___.',['grand','petit','vieux'],'grand','Grand تعني طويل.'],['Intelligent means:',['ذكي','حزين','غاضب'],'ذكي','Intelligent تعني ذكي.'],['The opposite of vieux is:',['jeune','fort','amical'],'jeune','Jeune عكس vieux.']],
{grammarPoint:'الصفات: الجنس والعدد',grammarNote:'الصفة تتبع الاسم في الجنس والعدد: grand/grande/grands/grandes. استثناء: beau → belle, vieux → vieille, gentil → gentille.',canDo:'أَصِف الأشخاص (شكلهم وشخصيتهم)',dialogue:[['Sara','Comment est ton frère ?','كيف هو أخوك؟'],['Ahmed','Il est grand et intelligent.','هو طويل وذكي.'],['Sara','Et il est gentil ?','وهل هو لطيف؟'],['Ahmed','Oui, très gentil et drôle !','نعم، لطيف جداً ومضحك!']]}),

L(27,'الطقس والفصول',
[['Temps','طقس'],['Ensoleillé','مشمس'],['Pluvieux','ممطر'],['Nuageux','غائم'],['Venteux','عاصف'],['Chaud','حار'],['Froid','بارد'],['Printemps','الربيع'],['Été','الصيف'],['Hiver','الشتاء'],['Automne','الخريف']],
[['الطقس مشمس اليوم.','Il fait beau aujourd’hui.'],['الجو بارد في الشتاء.','Il fait froid en hiver.'],['أحب فصل الصيف.','J’aime l’été.'],['إنها تمطر الآن.','Il pleut maintenant.'],['السماء غائمة.','Le ciel est nuageux.']],
[['Il fait ___ aujourd’hui. Prends un parapluie.',['mauvais','beau','chaud'],'mauvais','Mauvais temps = طقس سيئ.'],['Hiver means:',['الشتاء','الصيف','الربيع'],'الشتاء','Hiver تعني الشتاء.'],['The opposite of chaud is:',['froid','tiède','doux'],'froid','Froid عكس chaud.'],['Le ciel est plein de nuages. Il est ___.',['nuageux','venteux','chaud'],'nuageux','Nuageux تعني غائم.']],
{grammarPoint:'il fait + طقس',grammarNote:'للتعبير عن الطقس نستخدم il fait: il fait beau (جميل), il fait froid (بارد), il fait chaud (حار). للمطر: il pleut. للثلج: il neige. للرياح: il y a du vent.',canDo:'أَتَحدث عن الطقس والفصول',dialogue:[['Sara','Quel temps fait-il aujourd’hui ?','كيف الطقس اليوم؟'],['Ahmed','Il fait beau et chaud.','الجو جميل وحار.'],['Sara','Parfait pour sortir !','مثالي للخروج!'],['Ahmed','Oui, allons au parc !','نعم، لنذهب إلى الحديقة!']]}),

L(28,'في المطعم وطلب الطعام',
[['Menu','قائمة الطعام'],['Serveur','نادل'],['Serveuse','نادلة'],['Commander','يطلب'],['Addition','فاتورة'],['Table','طاولة'],['Délicieux','لذيذ'],['Affamé','جائع'],['Assoiffé','عطشان'],['Eau','ماء'],['S’il vous plaît','من فضلك']],
[['أريد قائمة الطعام من فضلك.','Je voudrais le menu, s’il vous plaît.'],['هل يمكنني طلب الطعام؟','Puis-je commander ?'],['هذا الطعام لذيذ جداً.','Ce plat est très délicieux.'],['أريد الفاتورة من فضلك.','Je voudrais l’addition, s’il vous plaît.'],['أنا عطشان، أريد ماءً.','Je suis assoiffé. Je voudrais de l’eau.']],
[['Je suis très ___. J’ai besoin de nourriture.',['affamé','assoiffé','fatigué'],'affamé','Affamé تعني جائع.'],['Puis-je ___ une pizza ?',['commander','commandes','commande'],'commander','بعد puis-je نستخدم المصدر.'],['Le ___ apporte la nourriture.',['serveur','médecin','chauffeur'],'serveur','Serveur هو النادل.'],['Je voudrais l’___, s’il vous plaît.',['addition','fenêtre','crayon'],'addition','Addition تعني الفاتورة.']],
{grammarPoint:'الطلب المهذب: je voudrais',grammarNote:'Je voudrais (أود) أكثر تهذيباً من Je veux (أريد). في المطعم: «Je voudrais le menu», «Je voudrais commander», «L’addition, s’il vous plaît».',canDo:'أَطلب الطعام بلطف في المطعم',dialogue:[['Serveur','Bonjour, vous avez choisi ?','صباح الخير، اخترتم؟'],['Sara','Oui, je voudrais un steak frites.','نعم، أريد ستيك بالبطاطس.'],['Serveur','Et comme boisson ?','وما هو المشروب؟'],['Sara','De l’eau, s’il vous plaît.','ماء، من فضلك.']]}),

L(29,'التسوق والمال والأسعار',
[['Magasin','متجر'],['Marché','سوق'],['Acheter','يشتري'],['Vendre','يبيع'],['Prix','سعر'],['Bon marché','رخيص'],['Cher','غالي'],['Argent','مال'],['Espèces','نقد'],['Monnaie','الباقي'],['Combien','بكم']],
[['كم سعر هذا القميص؟','Combien coûte cette chemise ?'],['أريد شراء حذاء جديد.','Je veux acheter de nouvelles chaussures.'],['هذا الهاتف غالي جداً.','Ce téléphone est très cher.'],['هل تقبل الدفع نقداً؟','Acceptez-vous les espèces ?'],['هذا المتجر يبيع الملابس.','Ce magasin vend des vêtements.']],
[['Combien means:',['بكم','أين','متى'],'بكم','Combien للسؤال عن السعر.'],['Je veux ___ un nouveau téléphone.',['acheter','achètes','achète'],'acheter','بعد vouloir نستخدم المصدر.'],['The opposite of cher is:',['bon marché','grand','fort'],'bon marché','Bon marché تعني رخيص.'],['Acceptez-vous les ___ ?',['espèces','temps','maison'],'espèces','Espèces تعني الدفع النقدي.']],
{grammarPoint:'السؤال عن السعر',grammarNote:'«Combien ça coûte ?» (كم السعر؟) أو «Combien coûte + اسم؟». للإجابة: «Ça coûte 10 euros». للرخص: «C’est bon marché». للغالي: «C’est cher».',canDo:'أَتسوق وأَسأل عن الأسعار وأَدفع',dialogue:[['Sara','Combien coûte cette robe ?','كم سعر هذا الفستان؟'],['Ahmed','Elle coûte 50 euros.','سعره 50 يورو.'],['Sara','C’est trop cher pour moi.','إنه غالٍ جداً بالنسبة لي.'],['Ahmed','Regardez, il y a une réduction.','انظري، هناك خصم.']]}),

L(30,'الساعة والمواعيد والحياة اليومية',
[['Montre','ساعة يد'],['Horloge','ساعة حائط'],['Heure','وقت'],['Tôt','مبكراً'],['Tard','متأخراً'],['Rendez-vous','موعد'],['Aujourd’hui','اليوم'],['Demain','غداً'],['Hier','أمس'],['Minute','دقيقة'],['Week-end','عطلة نهاية الأسبوع']],
[['لدي موعد في الساعة العاشرة.','J’ai un rendez-vous à dix heures.'],['أنا متأخر خمس دقائق.','Je suis en retard de cinq minutes.'],['سأراك غداً.','Je te verrai demain.'],['أذهب إلى العمل مبكراً.','Je vais au travail tôt.'],['أمس ذهبت إلى السوق.','Hier, je suis allé au marché.']],
[['La réunion commence ___ huit heures.',['à','sur','sous'],'à','نستخدم à مع الساعة المحددة.'],['Demain means:',['غداً','أمس','اليوم'],'غداً','Demain تعني غداً.'],['Je suis cinq minutes ___.',['en retard','tôt','affamé'],'en retard','En retard تعني متأخر.'],['Week-end means:',['عطلة نهاية الأسبوع','بداية الأسبوع','منتصف اليوم'],'عطلة نهاية الأسبوع','Week-end تعني عطلة نهاية الأسبوع.']],
{grammarPoint:'الساعة والمواعيد',grammarNote:'Il est + العدد + heures. للنصف: et demie (3h30). للربع: et quart (3h15). للنقص: moins le quart (4h45). الساعة المحددة: à + heure. «Je suis en retard» (متأخر), «Je suis à l’heure» (في الموعد).',canDo:'أَقرأ الساعة وأَتَحدث عن مواعيدي',dialogue:[['Sara','Quelle heure est-il ?','كم الساعة؟'],['Ahmed','Il est dix heures et quart.','الساعة العاشرة والربع.'],['Sara','À quelle heure est le rendez-vous ?','متى الموعد؟'],['Ahmed','À dix heures et demie.','في العاشرة والنصف.']]})

);

/* ===== الدروس 31 - 40 ===== */
window.LESSONS_FR_A1.push(

L(31,'المضارع المستمر',
[['Maintenant','الآن'],['En ce moment','في هذه اللحظة'],['Lire','يقرأ'],['Écrire','يكتب'],['Écouter','يستمع'],['Parler','يتحدث'],['Regarder','يشاهد'],['Jouer','يلعب'],['Étudier','يدرس'],['Travailler','يعمل']],
[['أنا أقرأ الآن.','Je suis en train de lire.'],['هي تشاهد التلفاز.','Elle regarde la télé.'],['هم يلعبون كرة القدم.','Ils jouent au football.'],['نحن ندرس الإنجليزية حالياً.','Nous étudions l’anglais en ce moment.'],['ماذا تفعل الآن؟','Qu’est-ce que tu fais maintenant ?']],
[['Elle ___ maintenant.',['regarde','regardait','regardera'],'regarde','الآن = مضارع.'],['Ils ___ en train de jouer.',['sont','est','sommes'],'sont','ils + sont.'],['Je suis en train de ___ (étudier).',['étudier','étudie','étudié'],'étudier','en train de + infinitif.'],['Présent progressif décrit :',['حدث الآن','عادة','حدث ماضٍ'],'حدث الآن','المضارع المستمر يصف حدثاً يقع الآن.']],
{grammarPoint:'المضارع المستمر: être en train de',grammarNote:'للتعبير عن الحدث الجاري الآن: être en train de + infinitif. «Je suis en train de lire». ملاحظة: الفرنسية تفضّل المضارع البسيط للحدث الآني: «Je lis» تعني «أقرأ الآن» أيضاً.',canDo:'أَصِف ما يحدث الآن بلحظته',dialogue:[['Sara','Qu’est-ce que tu fais ?','ماذا تفعل؟'],['Ahmed','Je suis en train de lire un livre.','أنا أقرأ كتاباً.'],['Sara','Et ta sœur ?','وأختك؟'],['Ahmed','Elle regarde la télé.','هي تشاهد التلفاز.']]}),

L(32,'القدرة pouvoir / savoir',
[['Pouvoir','يستطيع'],['Ne pas pouvoir','لا يستطيع'],['Nager','يسبح'],['Conduire','يقود'],['Cuisiner','يطبخ'],['Parler','يتحدث'],['Comprendre','يفهم'],['Jouer','يلعب'],['Aider','يساعد'],['Capacité','قدرة']],
[['أستطيع السباحة.','Je peux nager.'],['لا أستطيع الطهي.','Je ne peux pas cuisiner.'],['هل تستطيع التحدث بالفرنسية؟','Peux-tu parler français ?'],['هي تستطيع القيادة.','Elle peut conduire.'],['هل يمكنك مساعدتي؟','Peux-tu m’aider ?']],
[['Je ___ nager.',['peux','peut','pouvons'],'peux','مع Je نستخدم peux.'],['Elle ___ parler français.',['peut','peux','pouvons'],'peut','مع elle نستخدم peut.'],['Peux-tu…? asks about:',['القدرة','الوقت','المكان'],'القدرة','Peux-tu للسؤال عن القدرة.'],['After "pouvoir" we use:',['المصدر','المضارع','الماضي'],'المصدر','pouvoir + infinitif.']],
{grammarPoint:'pouvoir مقابل savoir',grammarNote:'Pouvoir = يستطيع/يمكن (إمكانية): «Je peux nager» (أستطيع - عندي القدرة). Savoir = يعرف كيف (مهارة مكتسبة): «Je sais nager» (أعرف السباحة - تعلمتها).',canDo:'أَتحدث عن قدراتي وطلباتي المهذبة',dialogue:[['Sara','Tu sais cuisiner ?','هل تعرف الطبخ؟'],['Ahmed','Oui, je sais cuisiner le couscous.','نعم، أعرف طبخ الكسكس.'],['Sara','Tu peux m’apprendre ?','هل يمكنك أن تعلمني؟'],['Ahmed','Bien sûr !','بالطبع!']]}),

L(33,'الماضي البسيط: was / were',
[['Étais','كنت'],['Était','كان'],['Étions','كنا'],['Étiez','كنتم'],['Étaient','كانوا'],['Hier','أمس'],['Hier soir','الليلة الماضية'],['Il y a','منذ'],['Né','مولود'],['Fatigué','متعب'],['Content','سعيد'],['Triste','حزين']],
[['كنت في المنزل أمس.','J’étais à la maison hier.'],['كان الجو بارداً.','Il faisait froid.'],['كنا في المدرسة.','Nous étions à l’école.'],['كانوا متعبين.','Ils étaient fatigués.'],['أين كنت أمس؟','Où étais-tu hier ?']],
[['Je ___ à la maison hier.',['étais','était','étions'],'étais','مع Je نستخدم étais.'],['Ils ___ contents.',['étaient','était','étais'],'étaient','مع ils نستخدم étaient.'],['Past of "je suis":',['j’étais','j’ai été','je serai'],'j’étais','Imparfait de être.'],['Past of "ils sont":',['ils étaient','ils ont été','ils seront'],'ils étaient','Imparfait de être.']],
{grammarPoint:'l’imparfait (الماضي الناقص)',grammarNote:'l’imparfait يصف حالة أو وصفاً في الماضي: «J’étais fatigué» (كنت متعباً). للتصريف: نحذف -ons من المضارع مع nous ونضيف: -ais, -ais, -ait, -ions, -iez, -aient. être شاذ: ét- + النهايات.',canDo:'أَتَحدث عن حالاتي في الماضي',dialogue:[['Sara','Où étais-tu hier ?','أين كنت أمس؟'],['Ahmed','J’étais à la maison.','كنت في المنزل.'],['Sara','Tu étais fatigué ?','هل كنت متعباً؟'],['Ahmed','Oui, j’étais très fatigué.','نعم، كنت متعباً جداً.']]}),

L(34,'الماضي البسيط: الأفعال المنتظمة',
[['Joué','لعب'],['Travaillé','عمل'],['Étudié','درس'],['Visité','زار'],['Regardé','شاهد'],['Marché','مشى'],['Parlé','تحدث'],['Aimé','أحب'],['Voulu','أراد'],['La semaine dernière','الأسبوع الماضي']],
[['لعبت كرة القدم أمس.','J’ai joué au football hier.'],['زرت جدي الأسبوع الماضي.','J’ai visité mon grand-père la semaine dernière.'],['درست الإنجليزية أمس.','J’ai étudié l’anglais hier.'],['عملت في المكتب.','J’ai travaillé au bureau.'],['شاهدت فيلماً جيداً.','J’ai regardé un bon film.']],
[['J’___ au football hier.',['ai joué','joue','jouais'],'ai joué','Passé composé: avoir + participe.'],['Elle ___ la télé hier soir.',['a regardé','regarde','regardera'],'a regardé','Passé composé.'],['Past of "jouer":',['joué','jouer','jouais'],'joué','Participe passé.'],['Past of "étudier":',['étudié','étudier','étudiais'],'étudié','Participe passé en -é.']],
{grammarPoint:'passé composé مع avoir',grammarNote:'passé composé: avoir + participe passé. الأفعال المنتظمة (er) → participe passé = -é: jouer → joué, manger → mangé, travailler → travaillé. نستخدمه لحدث مكتمل في الماضي.',canDo:'أَتحدث عن أحداث ماضية مكتملة',dialogue:[['Sara','Qu’est-ce que tu as fait hier ?','ماذا فعلت أمس؟'],['Ahmed','J’ai joué au football.','لعبت كرة القدم.'],['Sara','Tu as aimé ?','هل أحببت؟'],['Ahmed','Oui, j’ai beaucoup aimé !','نعم، أحببت كثيراً!']]}),

L(35,'الماضي البسيط: الأفعال الشاذة',
[['Allé','ذهب'],['Venu','جاء'],['Vu','رأى'],['Mangé','أكل'],['Bu','شرب'],['Pris','أخذ'],['Fait','فعل'],['Dit','قال'],['Eu','حصل على'],['Été','كان']],
[['ذهبت إلى السوق.','Je suis allé au marché.'],['أكلت الطعام.','J’ai mangé la nourriture.'],['رأيت صديقي.','J’ai vu mon ami.'],['أخذت الحافلة.','J’ai pris le bus.'],['شربت الماء.','J’ai bu de l’eau.']],
[['Je ___ à l’école.',['suis allé','ai allé','allais'],'suis allé','Aller يأخذ être في passé composé.'],['Elle ___ un livre.',['a lu','lit','lisait'],'a lu','Lire → lu.'],['Past of "aller":',['allé','allais','va'],'allé','Aller → allé.'],['Past of "manger":',['mangé','mangeais','mange'],'mangé','Manger → mangé.']],
{grammarPoint:'passé composé مع être',grammarNote:'أفعال الحركة (aller, venir, arriver, partir, entrer, sortir, naître, mourir, rester, tomber) تأخذ être: «Je suis allé». الأفعال الانعكاسية أيضاً: «Je me suis levé».',canDo:'أَتحدث عن أحداث ماضية بأفعال شاذة',dialogue:[['Sara','Où es-tu allé hier ?','أين ذهبت أمس؟'],['Ahmed','Je suis allé au marché.','ذهبت إلى السوق.'],['Sara','Qu’est-ce que tu as acheté ?','وماذا اشتريت؟'],['Ahmed','J’ai acheté du pain et du fromage.','اشتريت خبزاً وجبناً.']]}),

L(36,'المستقبل مع going to',
[['Aller','سوف'],['Demain','غداً'],['La semaine prochaine','الأسبوع القادم'],['L’année prochaine','السنة القادمة'],['Bientôt','قريباً'],['Plan','خطة'],['Voyager','يسافر'],['Visiter','يزور'],['Avenir','مستقبل'],['Futur','مستقبل']],
[['سأسافر غداً.','Je vais voyager demain.'],['هي ستدرس الليلة.','Elle va étudier ce soir.'],['نحن سنزور جدتي.','Nous allons visiter ma grand-mère.'],['هل ستأتي معنا؟','Vas-tu venir avec nous ?'],['سيمطر غداً.','Il va pleuvoir demain.']],
[['Je ___ voyager.',['vais','va','vas'],'vais','aller + infinitif للمستقبل.'],['Elle ___ étudier.',['va','vas','allons'],'va','elle + va.'],['"aller + infinitif" exprime :',['خطة مستقبلية','حدث ماضٍ','عادة'],'خطة مستقبلية','المستقبل القريب.'],['Après "aller" on utilise :',['المصدر','المضارع','الماضي'],'المصدر','aller + infinitif.']],
{grammarPoint:'futur proche (المستقبل القريب)',grammarNote:'aller في المضارع + infinitif: «Je vais voyager» (سأسافر). هذا المستقبل القريب، للخطط المؤكدة. مقابل futur simple (المستقبل البعيد): «Je voyagerai» - أكثر رسمية.',canDo:'أَتحدث عن خططي المستقبلية القريبة',dialogue:[['Sara','Qu’est-ce que tu vas faire demain ?','ماذا ستفعل غداً؟'],['Ahmed','Je vais étudier le français.','سأدرس الفرنسية.'],['Sara','Tu vas sortir ce soir ?','هل ستخرج الليلة؟'],['Ahmed','Non, je vais rester à la maison.','لا، سأبقى في المنزل.']]}),

L(37,'There is / There are',
[['Il y a','يوجد'],['Quelques','بعض'],['Un','واحد'],['Beaucoup','كثير'],['Aucun','لا يوجد'],['Une chambre','غرفة'],['Des gens','أشخاص'],['Un livre','كتاب'],['Des enfants','أطفال'],['Il n’y a pas','لا يوجد']],
[['هناك كتاب على الطاولة.','Il y a un livre sur la table.'],['هناك أطفال في الحديقة.','Il y a des enfants dans le jardin.'],['هل هناك مطعم قريب؟','Y a-t-il un restaurant près d’ici ?'],['لا يوجد ماء.','Il n’y a pas d’eau.'],['هناك كثير من الناس.','Il y a beaucoup de gens.']],
[['___ un livre sur la table.',['Il y a','Il est','Il a'],'Il y a','Il y a = يوجد.'],['___ beaucoup d’étudiants.',['Il y a','Il est','Il a'],'Il y a','Il y a مع الجمع أيضاً.'],['"Il y a" is used with:',['المفرد والجمع','المفرد فقط','الجمع فقط'],'المفرد والجمع','Il y a مع الاثنين.'],['Negative of "Il y a":',['Il n’y a pas','Il n’a pas','Il n’est pas'],'Il n’y a pas','النفي: Il n’y a pas.']],
{grammarPoint:'il y a (يوجد)',grammarNote:'il y a = يوجد (للمفرد والجمع). «Il y a un livre» / «Il y a des livres». النفي: «Il n’y a pas de…». السؤال: «Y a-t-il…?».',canDo:'أَصِف وجود الأشياء والأماكن',dialogue:[['Sara','Il y a un restaurant près d’ici ?','هل هناك مطعم قريب من هنا؟'],['Ahmed','Oui, il y a un bon restaurant.','نعم، هناك مطعم جيد.'],['Sara','Il y a beaucoup de monde ?','هل هناك أناس كثيرون؟'],['Ahmed','Non, il n’y a pas beaucoup de monde.','لا، ليس هناك أناس كثيرون.']]}),

L(38,'Have got / Has got',
[['Avoir','لدي'],['J’ai','لدي'],['Tu as','لديك'],['Il a','لديه'],['Elle a','لديها'],['Nous avons','لدينا'],['Vous avez','لديكم'],['Ils ont','لديهم'],['Un animal','حيوان أليف'],['Des cheveux','شعر']],
[['لدي أخ.','J’ai un frère.'],['لديها قطة.','Elle a un chat.'],['لدينا سيارة.','Nous avons une voiture.'],['ليس لدي سيارة.','Je n’ai pas de voiture.'],['هل لديك كلب؟','As-tu un chien ?']],
[['J’___ un chat.',['ai','as','a'],'ai','مع Je نستخدم ai.'],['Elle ___ de longs cheveux.',['a','ai','as'],'a','مع elle نستخدم a.'],['"avoir" means:',['لدي','أنا','ليست'],'لدي','Avoir تعني الملكية.'],['Negative of "J’ai":',['Je n’ai pas','Je n’ai point','Je n’ai rien'],'Je n’ai pas','النفي: Je n’ai pas.']],
{grammarPoint:'avoir (يملك)',grammarNote:'avoir فعل الملكية: J’ai, Tu as, Il a, Nous avons, Vous avez, Ils ont. يُستخدم للعمر (J’ai 20 ans) والاحتياجات (J’ai faim). النفي: «Je n’ai pas de + nom».',canDo:'أَتَحدث عن أشيائي وأفعالي اليومية',dialogue:[['Sara','Tu as un animal ?','هل لديك حيوان؟'],['Ahmed','Oui, j’ai un chat et un chien.','نعم، لدي قطة وكلب.'],['Sara','Tu as une voiture ?','هل لديك سيارة؟'],['Ahmed','Non, je n’ai pas de voiture.','لا، ليس لدي سيارة.']]}),

L(39,'أدوات التعريف a / an / the',
[['Un','أداة تنكير مذكر'],['Une','أداة تنكير مؤنث'],['Des','أداة تنكير جمع'],['Le','أداة تعريف مذكر'],['La','أداة تعريف مؤنث'],['Les','أداة تعريف جمع'],['Pomme','تفاحة'],['Livre','كتاب'],['Œuf','بيضة'],['Heure','ساعة'],['Université','جامعة']],
[['أنا طالب.','Je suis un étudiant.'],['أريد تفاحة.','Je veux une pomme.'],['القمر مضيء.','La lune est brillante.'],['هذه ساعة.','C’est une heure.'],['الجامعة قريبة.','L’université est proche.']],
[['Je veux ___ pomme.',['une','un','le'],'une','Pomme مؤنثة فتأخذ une.'],['Elle est ___ professeur.',['un','une','le'],'un','Professeur مذكر.'],['"une" is used with:',['المؤنث','المذكر','الجمع'],'المؤنث','Une قبل المؤنث.'],['"des" is used with:',['الجمع','المفرد','المؤنث'],'الجمع','Des قبل الجمع.']],
{grammarPoint:'أدوات التنكير والتعريف',grammarNote:'أدوات التنكير: un (مذكر), une (مؤنث), des (جمع). التعريف: le (مذكر), la (مؤنث), les (جمع). قبل حرف متحرك: le/la ← l’ (l’heure, l’université).',canDo:'أَستخدم الأدوات بدقة حسب جنس الاسم وعدده',dialogue:[['Sara','C’est un livre ?','هل هذا كتاب؟'],['Ahmed','Oui, c’est le livre de français.','نعم، إنه كتاب الفرنسية.'],['Sara','Et ce sont des cahiers ?','وهل هذه دفاتر؟'],['Ahmed','Oui, ce sont les cahiers de l’étudiant.','نعم، إنها دفاتر الطالب.']]}),

L(40,'صيغ الجمع',
[['Livres','كتب'],['Enfants','أطفال'],['Femmes','نساء'],['Hommes','رجال'],['Pieds','أقدام'],['Dents','أسنان'],['Gens','أشخاص'],['Moutons','خراف'],['Poissons','أسماك'],['Souris','فئران']],
[['لدي ثلاثة كتب.','J’ai trois livres.'],['الأطفال يلعبون.','Les enfants jouent.'],['النساء يعملن.','Les femmes travaillent.'],['هناك أرجل كثيرة.','Il y a beaucoup de pieds.'],['أسنانك نظيفة.','Tes dents sont propres.']],
[['Plural of "enfant":',['enfants','enfantes','enfant'],'enfants','نضيف s.'],['Plural of "cheval":',['chevaux','chevals','chevales'],'chevaux','-al → -aux.'],['Plural of "œil":',['yeux','œils','œiles'],'yeux','جمع شاذ.'],['Plural of "souris":',['souris','souris','sourises'],'souris','لا يتغير.']],
{grammarPoint:'جمع الكلمات',grammarNote:'القاعدة العامة: نضيف s. -al → -aux (cheval → chevaux, animal → animaux). -eau → -eaux (bateau → bateaux). كلمات لا تتغير: souris, fils. جمع شاذ: œil → yeux.',canDo:'أَستخدم الجمع الصحيح في الحديث',dialogue:[['Sara','Tu as combien de livres ?','كم كتاباً لديك؟'],['Ahmed','J’ai trois livres.','لدي ثلاثة كتب.'],['Sara','Et des enfants ?','وأطفال؟'],['Ahmed','Non, je n’ai pas d’enfants.','لا، ليس لدي أطفال.']]})

);


/* ===== الدروس 41 - 50 ===== */
window.LESSONS_FR_A1.push(

L(41, 'المعدود وغير المعدود', [
  ['Du', 'بعض (مذكر)'], ['De la', 'بعض (مؤنث)'], ['De l’', 'بعض (قبل مصوت)'],
  ['Des', 'بعض (جمع)'], ['Beaucoup', 'كثير'], ['Peu', 'قليل'],
  ['Combien', 'كم'], ['Assez', 'كفاية'], ['Trop', 'أكثر من اللازم'], ['Un peu', 'قليلاً']
], [
  ['عندي بعض الماء.', 'J’ai de l’eau.'],
  ['هل لديك أي أطفال؟', 'As-tu des enfants ?'],
  ['ليس لدينا وقت كثير.', 'Nous n’avons pas beaucoup de temps.'],
  ['هناك أموال كثيرة.', 'Il y a beaucoup d’argent.'],
  ['كم عدد الطلاب؟', 'Combien d’étudiants y a-t-il ?']
], [
  ['J’ai ___ eau.', ['de l’', 'du', 'des'], 'de l’', 'de l’ قبل الكلمات المبدوءة بمصوت.'],
  ['As-tu ___ questions ?', ['des', 'du', 'de la'], 'des', 'Des قبل الجمع.'],
  ['"beaucoup" means:', ['كثير', 'قليل', 'كفاية'], 'كثير', 'Beaucoup = كثير.'],
  ['"peu" means:', ['قليل', 'كثير', 'كفاية'], 'قليل', 'Peu = قليل.']
]),

L(42, 'ظروف التكرار', [
  ['Toujours', 'دائماً'], ['Souvent', 'غالباً'], ['Parfois', 'أحياناً'], ['Jamais', 'أبداً'],
  ['Rarement', 'نادراً'], ['De temps en temps', 'من حين لآخر'], ['Chaque jour', 'كل يوم'],
  ['Une fois', 'مرة'], ['Deux fois', 'مرتين'], ['Habituellement', 'عادةً']
], [
  ['دائماً أستيقظ مبكراً.', 'Je me réveille toujours tôt.'],
  ['عادةً أشرب القهوة.', 'Je bois habituellement du café.'],
  ['أحياناً أذهب إلى السوق.', 'Je vais parfois au marché.'],
  ['لا أذهب أبداً.', 'Je n’y vais jamais.'],
  ['أذهب مرتين في الأسبوع.', 'Je vais deux fois par semaine.']
], [
  ['Je ___ me réveille tôt.', ['toujours', 'toujours de', 'toujours à'], 'toujours', 'toujours ظرف تكرار.'],
  ['Jamais means:', ['أبداً', 'دائماً', 'غالباً'], 'أبداً', 'Jamais تعني أبداً.'],
  ['Toujours means:', ['دائماً', 'أبداً', 'أحياناً'], 'دائماً', 'Toujours تعني دائماً.'],
  ['Position of frequency adverb:', ['قبل الفعل', 'بعد الفعل', 'آخر الجملة'], 'قبل الفعل', 'يوضع عادةً قبل الفعل.']
]),

L(43, 'المقارنة (Comparatives)', [
  ['Plus grand', 'أطول'], ['Plus petit', 'أقصر'], ['Plus vieux', 'أكبر'], ['Plus jeune', 'أصغر'],
  ['Plus gros', 'أكبر حجماً'], ['Plus petit', 'أصغر'], ['Meilleur', 'أفضل'], ['Pire', 'أسوأ'],
  ['Que', 'من'], ['Plus', 'أكثر']
], [
  ['أخي أطول مني.', 'Mon frère est plus grand que moi.'],
  ['القاهرة أكبر من أسيوط.', 'Le Caire est plus grand qu’Assiout.'],
  ['هذه السيارة أفضل من تلك.', 'Cette voiture est meilleure que celle-là.'],
  ['هو أصغر من أخته.', 'Il est plus jeune que sa sœur.'],
  ['هذا الكتاب أكثر إثارة.', 'Ce livre est plus intéressant.']
], [
  ['Elle est ___ que moi.', ['plus grande', 'grande', 'la plus grande'], 'plus grande', 'plus + adj + que.'],
  ['C’est ___ que ça.', ['meilleur', 'bon', 'le meilleur'], 'meilleur', 'comparatif de bon.'],
  ['Comparative of "grand":', ['plus grand', 'grand', 'le plus grand'], 'plus grand', 'plus + adj.'],
  ['Comparative of "intéressant":', ['plus intéressant', 'intéressant', 'intéressanter'], 'plus intéressant', 'الصفات الطويلة تأخذ plus.']
]),

L(44, 'التفضيل (Superlatives)', [
  ['Le plus grand', 'الأطول'], ['Le meilleur', 'الأفضل'], ['Le plus gros', 'الأكبر'],
  ['Le plus beau', 'الأجمل'], ['Le plus vieux', 'الأقدم'], ['Le pire', 'الأسوأ'],
  ['Dans le monde', 'في العالم'], ['De tous', 'من بين الكل'], ['Le plus', 'الأكثر'],
  ['Le moins', 'الأقل']
], [
  ['هو الأطول في الصف.', 'Il est le plus grand de la classe.'],
  ['هذه أفضل سيارة.', 'C’est la meilleure voiture.'],
  ['إنها أجمل مدينة.', 'C’est la plus belle ville.'],
  ['القاهرة أكبر مدينة في مصر.', 'Le Caire est la plus grande ville d’Égypte.'],
  ['هذا أسوأ فيلم.', 'C’est le pire film.']
], [
  ['Elle est ___ de la classe.', ['la plus grande', 'plus grande', 'grande'], 'la plus grande', 'le/la plus + adj.'],
  ['Superlative of "bon":', ['le meilleur', 'bon', 'meilleur'], 'le meilleur', 'bon → le meilleur.'],
  ['Superlative with long adjectives:', ['le plus + adj', 'adj + issime', 'plus + adj'], 'le plus + adj', 'الصفات الطويلة: le plus.'],
  ['"le pire" is superlative of:', ['mauvais', 'pire', 'plus mauvais'], 'mauvais', 'mauvais → pire → le pire.']
]),

L(45, 'صيغة الأمر (Imperatives)', [
  ['Assieds-toi', 'اجلس'], ['Lève-toi', 'قف'], ['Ouvre', 'افتح'], ['Ferme', 'أغلق'],
  ['Viens ici', 'تعال هنا'], ['Ne…pas', 'لا'], ['S’il te plaît', 'من فضلك'], ['Écoute', 'استمع'],
  ['Arrête', 'توقف'], ['Regarde', 'انظر']
], [
  ['اجلس من فضلك.', 'Assieds-toi, s’il te plaît.'],
  ['افتح الكتاب.', 'Ouvre le livre.'],
  ['لا تتأخر.', 'Ne sois pas en retard.'],
  ['استمع إليّ.', 'Écoute-moi.'],
  ['انظر إلى السبورة.', 'Regarde le tableau.']
], [
  ['___ la porte.', ['Ouvre', 'Ouvres', 'Ouvrir'], 'Ouvre', 'الأمر بالفعل الأساسي.'],
  ['___ pas ici.', ['Ne fume', 'Fume', 'Pas fume'], 'Ne fume', 'النفي: ne + أمر + pas.'],
  ['Imperative of "venir":', ['Viens', 'Vient', 'Venir'], 'Viens', 'Venir → viens.'],
  ['Imperatives are used for:', ['الأوامر والطلبات', 'الماضي', 'المستقبل'], 'الأوامر والطلبات', 'صيغة الأمر للأوامر.']
]),

L(46, 'ضمائر المفعول (Object Pronouns)', [
  ['Me', 'إياي'], ['Te', 'إياك'], ['Le', 'إياه'], ['La', 'إياها'], ['L’', 'إياه/إياها'],
  ['Nous', 'إيانا'], ['Vous', 'إياكم'], ['Les', 'إياهم'], ['Aimer', 'يحب'], ['Connaître', 'يعرف']
], [
  ['أحبك.', 'Je t’aime.'],
  ['أعرفه.', 'Je le connais.'],
  ['ساعدهم.', 'Aide-les.'],
  ['شاهدتها.', 'Je l’ai vue.'],
  ['هل يمكنك مساعدتي؟', 'Peux-tu m’aider ?']
], [
  ['Je ___ aime.', ['t’', 'te', 'tu'], 't’', 'ضمير مفعول tu هو te / t’.'],
  ['Elle ___ connaît.', ['le', 'lui', 'il'], 'le', 'le = إياه.'],
  ['Object of "il":', ['le', 'lui', 'il'], 'le', 'il → le.'],
  ['Object of "ils":', ['les', 'ils', 'leur'], 'les', 'ils → les.']
]),

L(47, 'الملكية بـ de', [
  ['Le livre de Ahmed', 'كتاب أحمد'], ['La voiture de ma mère', 'سيارة أمي'],
  ['La maison de mon frère', 'بيت أخي'], ['Le sac de Sara', 'حقيبة سارة'],
  ['Maison', 'منزل'], ['Voiture', 'سيارة'], ['Livre', 'كتاب'],
  ['Ami', 'صديق'], ['Nom', 'اسم'], ['Possession', 'ملكية']
], [
  ['هذا كتاب أحمد.', 'C’est le livre d’Ahmed.'],
  ['سيارة أمي جديدة.', 'La voiture de ma mère est neuve.'],
  ['صديق أخي طبيب.', 'L’ami de mon frère est médecin.'],
  ['بيت سارة كبير.', 'La maison de Sara est grande.'],
  ['ما اسم صديقك؟', 'Quel est le nom de ton ami ?']
], [
  ['C’est ___ livre d’Ahmed.', ['le', 'de', 'la'], 'le', 'Le livre d’Ahmed = كتاب أحمد.'],
  ['___ voiture est rouge.', ['La voiture de Sara', 'Sara voiture', 'Sara’s voiture'], 'La voiture de Sara', 'الملكية: de + اسم.'],
  ['Possession with "de" shows:', ['الملكية', 'الجمع', 'الماضي'], 'الملكية', 'de + اسم للملكية.'],
  ['"le sac de mon frère" means:', ['حقيبة أخي', 'أخي وحقيبة', 'حقيبة وأخ'], 'حقيبة أخي', 'de + اسم للملكية.']
]),

L(48, 'أشهر السنة والتواريخ', [
  ['Janvier', 'يناير'], ['Février', 'فبراير'], ['Mars', 'مارس'], ['Avril', 'أبريل'],
  ['Mai', 'مايو'], ['Juin', 'يونيو'], ['Juillet', 'يوليو'], ['Août', 'أغسطس'],
  ['Septembre', 'سبتمبر'], ['Octobre', 'أكتوبر'], ['Novembre', 'نوفمبر'], ['Décembre', 'ديسمبر']
], [
  ['عيد ميلادي في مارس.', 'Mon anniversaire est en mars.'],
  ['الشهر الأول هو يناير.', 'Le premier mois est janvier.'],
  ['نذهب في يوليو.', 'Nous partons en juillet.'],
  ['أعيادنا في ديسمبر.', 'Nos vacances sont en décembre.'],
  ['ما تاريخ اليوم؟', 'Quelle est la date d’aujourd’hui ?']
], [
  ['First month of the year:', ['janvier', 'février', 'décembre'], 'janvier', 'يناير هو الشهر الأول.'],
  ['"mars" is month number:', ['3', '5', '1'], '3', 'مارس هو الشهر الثالث.'],
  ['We use ___ with months.', ['en', 'le', 'à'], 'en', 'en مع الأشهر.'],
  ['Décembre is month number:', ['12', '10', '2'], '12', 'ديسمبر هو الشهر الثاني عشر.']
]),

L(49, 'الأرقام الترتيبية', [
  ['Premier', 'الأول'], ['Deuxième', 'الثاني'], ['Troisième', 'الثالث'], ['Quatrième', 'الرابع'],
  ['Cinquième', 'الخامس'], ['Sixième', 'السادس'], ['Septième', 'السابع'], ['Huitième', 'الثامن'],
  ['Neuvième', 'التاسع'], ['Dixième', 'العاشر']
], [
  ['هو الأول في الفصل.', 'Il est le premier de la classe.'],
  ['اليوم الثالث من الأسبوع.', 'C’est le troisième jour de la semaine.'],
  ['أخي الثاني.', 'Mon frère est le deuxième.'],
  ['الشهر الخامس هو مايو.', 'Le cinquième mois est mai.'],
  ['هذا هو العاشر.', 'C’est le dixième.']
], [
  ['Ordinal of "un":', ['premier', 'unème', 'unième'], 'premier', 'Un → premier.'],
  ['"3ème" is:', ['troisième', 'trois', 'tiers'], 'troisième', '3ème = troisième.'],
  ['"deuxième" means:', ['الثاني', 'الأول', 'الثالث'], 'الثاني', 'Deuxième تعني الثاني.'],
  ['Ordinal of "cinq":', ['cinquième', 'cinqème', 'cinq'], 'cinquième', 'Cinq → cinquième.']
]),

L(50, 'الساعة بالتفصيل', [
  ['Heure', 'تمام الساعة'], ['Et demie', 'والنصف'], ['Et quart', 'والربع'],
  ['Moins le quart', 'إلا ربعاً'], ['Du matin', 'صباحاً'], ['Du soir', 'مساءً'],
  ['Midi', 'الظهر'], ['Minuit', 'منتصف الليل'], ['Pile', 'تماماً'], ['Environ', 'حوالي']
], [
  ['الساعة الآن الثالثة تماماً.', 'Il est trois heures pile.'],
  ['الساعة الثالثة والنصف.', 'Il est trois heures et demie.'],
  ['الساعة الثالثة والربع.', 'Il est trois heures et quart.'],
  ['الساعة الرابعة إلا ربعاً.', 'Il est quatre heures moins le quart.'],
  ['الاجتماع في الثانية عشرة ظهراً.', 'La réunion est à midi.']
], [
  ['"et demie" =', ['3:30', '3:15', '2:30'], '3:30', 'et demie = والنصف.'],
  ['"moins le quart" =', ['3:45', '4:15', '4:45'], '3:45', 'moins le quart = إلا ربعاً.'],
  ['12:00 PM is:', ['midi', 'minuit', 'matin'], 'midi', '12:00 PM = الظهر.'],
  ['"et quart" =', ['2:15', '2:45', '1:45'], '2:15', 'et quart = والربع.']
])

);

/* ===== الدروس 51 - 60 ===== */
window.LESSONS_FR_A1.push(

L(51, 'الأرقام الكبيرة والكميات', [
  ['Cent', 'مئة'], ['Mille', 'ألف'], ['Un million', 'مليون'], ['Un milliard', 'مليار'],
  ['Moitié', 'نصف'], ['Quart', 'ربع'], ['Paire', 'زوج'], ['Douzaine', 'دستة'],
  ['Double', 'ضعف'], ['Simple', 'فردي / بسيط']
], [
  ['مئة قلم.', 'Cent stylos.'],
  ['ألف شخص.', 'Mille personnes.'],
  ['نصف الكعكة.', 'La moitié du gâteau.'],
  ['كيلو تفاح.', 'Un kilo de pommes.'],
  ['اشتريت دستة بيض.', 'J’ai acheté une douzaine d’œufs.']
], [
  ['100 =', ['cent', 'mille', 'dix'], 'cent', '100 = cent.'],
  ['1,000 =', ['mille', 'cent', 'un million'], 'mille', '1,000 = mille.'],
  ['Half of 10 =', ['5', '2', '20'], '5', 'نصف العشرة خمسة.'],
  ['Une douzaine =', ['12', '10', '20'], '12', 'الدستة 12.']
]),

L(52, 'الاتجاهات', [
  ['Gauche', 'يسار'], ['Droite', 'يمين'], ['Tout droit', 'مستقيم'], ['Tourner', 'ينعطف'],
  ['Coin', 'زاوية'], ['En face', 'مقابل'], ['Entre', 'بين'], ['Près', 'قريب'],
  ['Loin', 'بعيد'], ['Traverser', 'يعبر']
], [
  ['اذهب إلى اليمين.', 'Allez à droite.'],
  ['استمر مستقيماً.', 'Continuez tout droit.'],
  ['المستشفى على اليسار.', 'L’hôpital est à gauche.'],
  ['البنك مقابل المسجد.', 'La banque est en face de la mosquée.'],
  ['انعطف عند الزاوية.', 'Tournez au coin.']
], [
  ['Tournez ___ au coin.', ['à gauche', 'à droite', 'tout droit'], 'à gauche', 'À gauche تعني يسار.'],
  ['Continuez ___ droit.', ['tout', 'à', 'en'], 'tout', 'Tout droit تعني مستقيم.'],
  ['"en face" means:', ['مقابل', 'بجانب', 'خلف'], 'مقابل', 'En face تعني مقابل.'],
  ['"près" means:', ['قريب', 'بعيد', 'فوق'], 'قريب', 'Près تعني قريب.']
]),

L(53, 'في الفندق', [
  ['Hôtel', 'فندق'], ['Chambre', 'غرفة'], ['Clé', 'مفتاح'], ['Arrivée', 'تسجيل الوصول'],
  ['Départ', 'تسجيل المغادرة'], ['Réception', 'استقبال'], ['Chambre simple', 'غرفة مفردة'],
  ['Chambre double', 'غرفة مزدوجة'], ['Réservation', 'حجز'], ['Petit-déjeuner', 'إفطار']
], [
  ['أريد غرفة مفردة.', 'Je voudrais une chambre simple.'],
  ['لدي حجز.', 'J’ai une réservation.'],
  ['المفتاح في الاستقبال.', 'La clé est à la réception.'],
  ['متى الإفطار؟', 'À quelle heure est le petit-déjeuner ?'],
  ['أريد تسجيل المغادرة.', 'Je voudrais partir.']
], [
  ['"arrivée" means:', ['تسجيل الوصول', 'المغادرة', 'الحجز'], 'تسجيل الوصول', 'Arrivée = وصول.'],
  ['"réception" means:', ['استقبال', 'غرفة', 'مفتاح'], 'استقبال', 'Réception = استقبال.'],
  ['A room for one person:', ['chambre simple', 'chambre double', 'grande chambre'], 'chambre simple', 'Chambre simple = غرفة مفردة.'],
  ['"réservation" means:', ['حجز', 'فاتورة', 'مفتاح'], 'حجز', 'Réservation = حجز.']
]),

L(54, 'عند الطبيب', [
  ['Médecin', 'طبيب'], ['Patient', 'مريض'], ['Mal de tête', 'صداع'], ['Fièvre', 'حمى'],
  ['Toux', 'سعال'], ['Médicament', 'دواء'], ['Ordonnance', 'وصفة طبية'], ['Douleur', 'ألم'],
  ['Malade', 'مريض'], ['En bonne santé', 'صحي']
], [
  ['أشعر بالصداع.', 'J’ai mal à la tête.'],
  ['لدي حمى.', 'J’ai de la fièvre.'],
  ['أحتاج دواء.', 'J’ai besoin de médicaments.'],
  ['اشرب الماء وارتاح.', 'Bois de l’eau et repose-toi.'],
  ['أين يؤلمك؟', 'Où as-tu mal ?']
], [
  ['J’ai un ___.', ['mal de tête', 'médecin', 'médicament'], 'mal de tête', 'Mal de tête = صداع.'],
  ['"ordonnance" means:', ['وصفة طبية', 'دواء', 'طبيب'], 'وصفة طبية', 'Ordonnance = وصفة طبية.'],
  ['Un ___ examine les patients.', ['médecin', 'chauffeur', 'professeur'], 'médecin', 'الطبيب يفحص المرضى.'],
  ['"en bonne santé" means:', ['صحي', 'مريض', 'متعب'], 'صحي', 'En bonne santé = صحي.']
]),

L(55, 'في المطار', [
  ['Aéroport', 'مطار'], ['Passeport', 'جواز سفر'], ['Bagages', 'أمتعة'], ['Carte d’embarquement', 'بطاقة صعود'],
  ['Porte', 'بوابة'], ['Vol', 'رحلة جوية'], ['Départ', 'مغادرة'], ['Arrivée', 'وصول'],
  ['Retard', 'تأخير'], ['Siège', 'مقعد']
], [
  ['أين بوابة الطيران؟', 'Où est la porte ?'],
  ['هذه تذكرتي وجواز سفري.', 'Voici mon billet et mon passeport.'],
  ['الرحلة متأخرة.', 'Le vol est retardé.'],
  ['أين حقيبتي؟', 'Où sont mes bagages ?'],
  ['أحتاج بطاقة الصعود.', 'J’ai besoin de la carte d’embarquement.']
], [
  ['You need a ___ to travel abroad.', ['passeport', 'menu', 'addition'], 'passeport', 'جواز السفر للسفر.'],
  ['"bagages" means:', ['أمتعة', 'طعام', 'تذكرة'], 'أمتعة', 'Bagages = أمتعة.'],
  ['"retard" means:', ['تأخير', 'وصول', 'مغادرة'], 'تأخير', 'Retard = تأخير.'],
  ['You board a plane at the ___.', ['porte', 'cuisine', 'jardin'], 'porte', 'البوابة = porte.']
]),

L(56, 'الإعجاب والتفضيل: aimer / adorer / détester', [
  ['Aimer', 'يحب'], ['Adorer', 'يعشق'], ['Détester', 'يكره'], ['Ne pas aimer', 'لا يحب'],
  ['Préférer', 'يفضل'], ['Intéressé par', 'مهتم بـ'], ['Favori', 'المفضل'],
  ['Lecture', 'القراءة'], ['Natation', 'السباحة'], ['Cuisine', 'الطبخ']
], [
  ['أحب القراءة.', 'J’aime lire.'],
  ['أكره الرياضيات.', 'Je déteste les maths.'],
  ['أفضل الشاي.', 'Je préfère le thé.'],
  ['أنا مهتم بالموسيقى.', 'Je suis intéressé par la musique.'],
  ['ما هو طعامك المفضل؟', 'Quel est ton plat favori ?']
], [
  ['After "aimer" we use:', ['المصدر', 'المضارع', 'الماضي'], 'المصدر', 'aimer + infinitif.'],
  ['J’adore ___.', ['lire', 'lis', 'lisais'], 'lire', 'Adorer + infinitif.'],
  ['"préférer" means:', ['يفضل', 'يكره', 'يحب'], 'يفضل', 'Préférer = يفضل.'],
  ['"favori" means:', ['المفضل', 'المكروه', 'الممل'], 'المفضل', 'Favori = المفضل.']
]),

L(57, 'الهوايات ووقت الفراغ', [
  ['Loisir', 'هواية'], ['Lecture', 'القراءة'], ['Écriture', 'الكتابة'], ['Dessin', 'الرسم'],
  ['Peinture', 'التلوين'], ['Chant', 'الغناء'], ['Danse', 'الرقص'], ['Cuisine', 'الطبخ'],
  ['Natation', 'السباحة'], ['Randonnée', 'المشي الطويل']
], [
  ['هوايتي القراءة.', 'Mon passe-temps est la lecture.'],
  ['أحب الرسم.', 'J’aime le dessin.'],
  ['أطبخ في وقتي الحر.', 'Je cuisine pendant mon temps libre.'],
  ['ألعب كرة القدم.', 'Je joue au football.'],
  ['ما هوايتك؟', 'Quel est ton passe-temps ?']
], [
  ['"loisir" means:', ['هواية', 'عمل', 'طعام'], 'هواية', 'Loisir = هواية.'],
  ['A person who paints is interested in:', ['peinture', 'cuisine', 'chant'], 'peinture', 'Peinture = التلوين.'],
  ['"danse" means:', ['الرقص', 'الغناء', 'السباحة'], 'الرقص', 'Danse = الرقص.'],
  ['Free time activity:', ['loisir', 'travail', 'école'], 'loisir', 'الهواية نشاط وقت الفراغ.']
]),

L(58, 'الرياضة', [
  ['Football', 'كرة القدم'], ['Basket', 'كرة السلة'], ['Tennis', 'التنس'], ['Natation', 'السباحة'],
  ['Course', 'الجري'], ['Vélo', 'ركوب الدراجة'], ['Équipe', 'فريق'], ['Joueur', 'لاعب'],
  ['Match', 'مباراة'], ['Entraîneur', 'مدرب']
], [
  ['أحب كرة القدم.', 'J’aime le football.'],
  ['هو لاعب ممتاز.', 'Il est un excellent joueur.'],
  ['نلعب التنس.', 'Nous jouons au tennis.'],
  ['المباراة اليوم.', 'Le match est aujourd’hui.'],
  ['المدرب في الملعب.', 'L’entraîneur est sur le terrain.']
], [
  ['A person who plays sport:', ['joueur', 'entraîneur', 'arbitre'], 'joueur', 'Joueur = لاعب.'],
  ['A group of players:', ['équipe', 'match', 'ballon'], 'équipe', 'Équipe = فريق.'],
  ['"match" means:', ['مباراة', 'مدرب', 'لاعب'], 'مباراة', 'Match = مباراة.'],
  ['A person who trains players:', ['entraîneur', 'joueur', 'fan'], 'entraîneur', 'Entraîneur = مدرب.']
]),

L(59, 'التكنولوجيا والهواتف', [
  ['Téléphone', 'هاتف'], ['Ordinateur', 'حاسوب'], ['Internet', 'إنترنت'], ['Email', 'بريد إلكتروني'],
  ['Message', 'رسالة'], ['Appel', 'مكالمة'], ['Caméra', 'كاميرا'], ['Écran', 'شاشة'],
  ['Batterie', 'بطارية'], ['Charger', 'يشحن']
], [
  ['هاتفي نفدت بطاريته.', 'Mon téléphone est déchargé.'],
  ['أحتاج للاتصال.', 'J’ai besoin d’appeler.'],
  ['الإنترنت بطيء.', 'L’internet est lent.'],
  ['أنا أرسل رسالة.', 'J’envoie un message.'],
  ['أحتاج لشحن هاتفي.', 'J’ai besoin de charger mon téléphone.']
], [
  ['"batterie" means:', ['بطارية', 'شاشة', 'كاميرا'], 'بطارية', 'Batterie = بطارية.'],
  ['To give power to a phone:', ['charger', 'appeler', 'envoyer'], 'charger', 'Charger = يشحن.'],
  ['"écran" means:', ['شاشة', 'بطارية', 'رسالة'], 'شاشة', 'Écran = شاشة.'],
  ['A written message sent online:', ['email', 'batterie', 'écran'], 'email', 'Email = بريد إلكتروني.']
]),

L(60, 'الأفلام والترفيه', [
  ['Film', 'فيلم'], ['Cinéma', 'سينما'], ['Théâtre', 'مسرح'], ['Acteur', 'ممثل'],
  ['Actrice', 'ممثلة'], ['Série', 'مسلسل'], ['Regarder', 'يشاهد'], ['Drôle', 'مضحك'],
  ['Ennuyeux', 'ممل'], ['Intéressant', 'ممتع']
], [
  ['أحب الأفلام.', 'J’aime les films.'],
  ['الفيلم ممتع.', 'Le film est intéressant.'],
  ['دعنا نذهب إلى السينما.', 'Allons au cinéma.'],
  ['هذا المسلسل ممل.', 'Cette série est ennuyeuse.'],
  ['من هو ممثلك المفضل؟', 'Quel est ton acteur favori ?']
], [
  ['We watch a movie at the ___.', ['cinéma', 'cuisine', 'marché'], 'cinéma', 'السينما = cinéma.'],
  ['"ennuyeux" means:', ['ممل', 'ممتع', 'مضحك'], 'ممل', 'Ennuyeux = ممل.'],
  ['A female actor:', ['actrice', 'acteur', 'joueuse'], 'actrice', 'Actrice = ممثلة.'],
  ['"intéressant" means:', ['ممتع', 'ممل', 'غريب'], 'ممتع', 'Intéressant = ممتع.']
])

);

/* ===== الدروس 61 - 70 ===== */
window.LESSONS_FR_A1.push(

L(61, 'المشاعر والأحاسيس', [
  ['Heureux', 'سعيد'], ['Triste', 'حزين'], ['En colère', 'غاضب'], ['Fatigué', 'متعب'], ['Affamé', 'جائع'],
  ['Assoiffé', 'عطشان'], ['Ennuyé', 'مملول'], ['Excité', 'متحمس'], ['Effrayé', 'خائف'],
  ['Surpris', 'متفاجئ']
], [
  ['أنا سعيد.', 'Je suis heureux.'],
  ['هي حزينة.', 'Elle est triste.'],
  ['هم متعبون.', 'Ils sont fatigués.'],
  ['أشعر بالبرد.', 'J’ai froid.'],
  ['لماذا أنت غاضب؟', 'Pourquoi es-tu en colère ?']
], [
  ['Je me sens ___.', ['triste', 'tristesse', 'tristement'], 'triste', 'نستخدم الصفة بعد sentir.'],
  ['"effrayé" means:', ['خائف', 'سعيد', 'غاضب'], 'خائف', 'Effrayé = خائف.'],
  ['"excité" means:', ['متحمس', 'متعب', 'حزين'], 'متحمس', 'Excité = متحمس.'],
  ['Opposite of heureux:', ['triste', 'content', 'en colère'], 'triste', 'Triste عكس heureux.']
]),

L(62, 'صفات الشخصية', [
  ['Amical', 'ودود'], ['Gentil', 'لطيف'], ['Drôle', 'مضحك'], ['Intelligent', 'ذكي'], ['Timide', 'خجول'],
  ['Confiant', 'واثق'], ['Patient', 'صبور'], ['Généreux', 'كريم'], ['Honnête', 'صادق'],
  ['Paresseux', 'كسول']
], [
  ['صديقي ودود.', 'Mon ami est amical.'],
  ['هي ذكية.', 'Elle est intelligente.'],
  ['هو خجول.', 'Il est timide.'],
  ['معلمتي صبورة.', 'Mon professeur est patient.'],
  ['أخي كسول.', 'Mon frère est paresseux.']
], [
  ['A person who tells the truth is ___.', ['honnête', 'paresseux', 'timide'], 'honnête', 'Honnête = صادق.'],
  ['A person who shares with others is ___.', ['généreux', 'paresseux', 'timide'], 'généreux', 'Généreux = كريم.'],
  ['"patient" means:', ['صبور', 'غاضب', 'ممل'], 'صبور', 'Patient = صبور.'],
  ['Opposite of travailleur:', ['paresseux', 'intelligent', 'gentil'], 'paresseux', 'Paresseux = كسول.']
]),

L(63, 'وصف المظهر', [
  ['Grand', 'طويل'], ['Petit', 'قصير'], ['Mince', 'نحيف'], ['Gros', 'سمين'], ['Jeune', 'شاب'],
  ['Vieux', 'كبير'], ['Beau', 'جميل'], ['Bel homme', 'وسيم'], ['Cheveux bouclés', 'شعر مجعد'],
  ['Cheveux raides', 'شعر مستقيم']
], [
  ['أخي طويل.', 'Mon frère est grand.'],
  ['صديقتي جميلة.', 'Mon amie est belle.'],
  ['جدي كبير السن.', 'Mon grand-père est vieux.'],
  ['شعري مجعد.', 'Mes cheveux sont bouclés.'],
  ['هو وسيم.', 'Il est bel homme.']
], [
  ['Mes cheveux sont ___.', ['bouclés', 'boucle', 'bouclé'], 'bouclés', 'Cheveux جمع فتأخذ bouclés.'],
  ['A man who looks good is ___.', ['beau', 'belle', 'laid'], 'beau', 'Beau = جميل / وسيم.'],
  ['Opposite of mince:', ['gros', 'grand', 'petit'], 'gros', 'Gros = سمين.'],
  ['"petit" means:', ['قصير', 'طويل', 'نحيف'], 'قصير', 'Petit = قصير.']
]),

L(64, 'وصف الأشياء', [
  ['Grand', 'كبير'], ['Petit', 'صغير'], ['Nouveau', 'جديد'], ['Vieux', 'قديم'], ['Lourd', 'ثقيل'],
  ['Léger', 'خفيف'], ['Cher', 'غالي'], ['Bon marché', 'رخيص'], ['Beau', 'جميل'],
  ['Laid', 'قبيح']
], [
  ['هذا كتاب جديد.', 'C’est un nouveau livre.'],
  ['الحقيبة ثقيلة.', 'Le sac est lourd.'],
  ['السيارة غالية.', 'La voiture est chère.'],
  ['البيت جميل.', 'La maison est belle.'],
  ['الهاتف خفيف.', 'Le téléphone est léger.']
], [
  ['Le sac est très ___. Je ne peux pas le porter.', ['lourd', 'léger', 'bon marché'], 'lourd', 'Lourd = ثقيل.'],
  ['Opposite of nouveau:', ['vieux', 'grand', 'petit'], 'vieux', 'Vieux = قديم.'],
  ['"bon marché" means:', ['رخيص', 'غالي', 'ثقيل'], 'رخيص', 'Bon marché = رخيص.'],
  ['Opposite of beau:', ['laid', 'joli', 'bon'], 'laid', 'Laid = قبيح.']
]),

L(65, 'وصف الأماكن', [
  ['Animé', 'مزدحم'], ['Calme', 'هادئ'], ['Bruyant', 'صاخب'], ['Propre', 'نظيف'], ['Sale', 'متسخ'],
  ['Bondé', 'مزدحم'], ['Paisible', 'مسالم'], ['Moderne', 'حديث'], ['Beau', 'جميل'],
  ['Vieux', 'قديم']
], [
  ['المدينة مزدحمة.', 'La ville est animée.'],
  ['الحديقة هادئة.', 'Le parc est calme.'],
  ['الشارع نظيف.', 'La rue est propre.'],
  ['السوق صاخب.', 'Le marché est bruyant.'],
  ['المنزل حديث.', 'La maison est moderne.']
], [
  ['A place with many people:', ['bondé', 'calme', 'propre'], 'bondé', 'Bondé = مزدحم.'],
  ['Opposite of bruyant:', ['calme', 'animé', 'propre'], 'calme', 'Calme = هادئ.'],
  ['"sale" means:', ['متسخ', 'نظيف', 'حديث'], 'متسخ', 'Sale = متسخ.'],
  ['Opposite of moderne:', ['vieux', 'nouveau', 'propre'], 'vieux', 'Vieux = قديم.']
]),

L(66, 'أدوات الربط', [
  ['Et', 'و'], ['Mais', 'لكن'], ['Ou', 'أو'], ['Parce que', 'لأن'], ['Donc', 'لذلك'],
  ['Aussi', 'أيضاً'], ['Cependant', 'لكن'], ['Bien que', 'رغم أن'], ['Si', 'إذا'],
  ['Alors', 'إذن']
], [
  ['أحب الشاي والقهوة.', 'J’aime le thé et le café.'],
  ['هو ذكي لكنه خجول.', 'Il est intelligent mais timide.'],
  ['أنا متعب لأنني عملت.', 'Je suis fatigué parce que j’ai travaillé.'],
  ['أذهب أو أبقى.', 'Je vais ou je reste.'],
  ['إذا أمطرت، سنبقى.', 'S’il pleut, nous resterons.']
], [
  ['Je suis fatigué ___ j’ai travaillé.', ['parce que', 'mais', 'ou'], 'parce que', 'Parce que = لأن.'],
  ['Il est intelligent ___ timide.', ['mais', 'et', 'ou'], 'mais', 'Mais = لكن.'],
  ['"donc" means:', ['لذلك', 'لأن', 'لكن'], 'لذلك', 'Donc = لذلك.'],
  ['"bien que" means:', ['رغم أن', 'بسبب', 'أيضاً'], 'رغم أن', 'Bien que = رغم أن.']
]),

L(67, 'الطلبات المهذبة', [
  ['Pourriez-vous', 'هل يمكنك'], ['Voudriez-vous', 'هل تود'], ['Pouvez-vous', 'هل تستطيع'],
  ['S’il vous plaît', 'من فضلك'], ['Puis-je', 'هل يمكنني'], ['Excusez-moi', 'عذراً'],
  ['Désolé', 'آسف'], ['Pardon', 'عذراً'], ['Aimablement', 'بلطف'], ['Merci', 'شكراً']
], [
  ['هل يمكنك مساعدتي؟', 'Pourriez-vous m’aider ?'],
  ['هل تمانع فتح النافذة؟', 'Voudriez-vous ouvrir la fenêtre ?'],
  ['هل يمكنني الدخول؟', 'Puis-je entrer ?'],
  ['من فضلك، أعطني الماء.', 'S’il vous plaît, donnez-moi de l’eau.'],
  ['عذراً، أين الحمام؟', 'Excusez-moi, où sont les toilettes ?']
], [
  ['___ je entrer ?', ['Puis', 'Dois', 'Suis'], 'Puis', 'Puis-je = هل يمكنني.'],
  ['___ vous m’aider, s’il vous plaît ?', ['Pourriez', 'Êtes', 'Avez'], 'Pourriez', 'Pourriez-vous = طلب مهذب.'],
  ['A polite way to say "I’m sorry":', ['Excusez-moi', 'Hé', 'Non'], 'Excusez-moi', 'Excusez-moi أسلوب مهذب.'],
  ['"s’il vous plaît" means:', ['من فضلك', 'شكراً', 'عذراً'], 'من فضلك', 'S’il vous plaît = من فضلك.']
]),

L(68, 'الدعوات والعروض', [
  ['Voudriez-vous', 'هل تود'], ['Allons', 'دعنا'], ['Et si', 'ما رأيك في'], ['Inviter', 'يدعو'],
  ['Fête', 'حفلة'], ['Libre', 'متفرغ'], ['Rejoindre', 'ينضم'], ['Ensemble', 'معاً'], ['Offre', 'عرض'],
  ['Accepter', 'يقبل']
], [
  ['هل تود الحضور؟', 'Voudriez-vous venir ?'],
  ['دعنا نذهب.', 'Allons-y.'],
  ['ما رأيك في فيلم؟', 'Et si on regardait un film ?'],
  ['انضم إلينا.', 'Rejoins-nous.'],
  ['أنا متفرغ غداً.', 'Je suis libre demain.']
], [
  ['___ au parc.', ['Allons', 'Aller', 'Nous'], 'Allons', 'Allons = دعنا.'],
  ['Voudriez-vous ___ ?', ['venir', 'viens', 'venu'], 'venir', 'Voudriez-vous + infinitif.'],
  ['"rejoindre" means:', ['ينضم', 'يدعو', 'يقبل'], 'ينضم', 'Rejoindre = ينضم.'],
  ['"libre" means:', ['متفرغ', 'مشغول', 'سعيد'], 'متفرغ', 'Libre = متفرغ.']
]),

L(69, 'الاعتذار', [
  ['Désolé', 'آسف'], ['S’excuser', 'يعتذر'], ['Pardonne-moi', 'سامحني'], ['Ma faute', 'خطئي'],
  ['Pas de problème', 'لا مشكلة'], ['Ce n’est pas grave', 'لا بأس'], ['Ne t’inquiète pas', 'لا تقلق'],
  ['Excusez-moi', 'عذراً'], ['En retard', 'متأخر'], ['Erreur', 'خطأ']
], [
  ['أنا آسف.', 'Je suis désolé.'],
  ['أعتذر عن التأخير.', 'Je m’excuse d’être en retard.'],
  ['لا مشكلة.', 'Pas de problème.'],
  ['لا تقلق.', 'Ne t’inquiète pas.'],
  ['هذا خطئي.', 'C’est ma faute.']
], [
  ['Je ___ d’être en retard.', ['m’excuse', 'désolé', 'pardon'], 'm’excuse', 'S’excuser = يعتذر.'],
  ['"pas de problème" means:', ['لا مشكلة', 'شكراً', 'آسف'], 'لا مشكلة', 'Pas de problème = لا مشكلة.'],
  ['A response to an apology:', ['Ce n’est pas grave', 'Merci', 'Bonjour'], 'Ce n’est pas grave', 'Ce n’est pas grave = لا بأس.'],
  ['"pardonne-moi" means:', ['سامحني', 'شكراً', 'من فضلك'], 'سامحني', 'Pardonne-moi = سامحني.']
]),

L(70, 'شراء الملابس', [
  ['Taille', 'مقاس'], ['Petit', 'صغير'], ['Moyen', 'متوسط'], ['Grand', 'كبير'],
  ['Essayer', 'يقيس'], ['Cabine d’essayage', 'غرفة القياس'], ['Aller', 'يناسب'], ['Convenir', 'يلائم'],
  ['Style', 'نمط'], ['Mode', 'موضة']
], [
  ['ما مقاسك؟', 'Quelle est votre taille ?'],
  ['هل يمكنني تجربته؟', 'Puis-je l’essayer ?'],
  ['هذا كبير جداً.', 'C’est trop grand.'],
  ['إنه يناسبني.', 'Cela me va.'],
  ['أين غرفة القياس؟', 'Où est la cabine d’essayage ?']
], [
  ['Puis-je ___ ?', ['l’essayer', 'essaye', 'essayé'], 'l’essayer', 'Essayer = يقيس.'],
  ['Quelle est votre ___ ?', ['taille', 'mode', 'style'], 'taille', 'Taille = مقاس.'],
  ['"cela me va" means:', ['يناسبني', 'كبير', 'صغير'], 'يناسبني', 'Cela me va = يناسبني.'],
  ['A room to try clothes:', ['cabine d’essayage', 'chambre', 'cuisine'], 'cabine d’essayage', 'Cabine d’essayage = غرفة القياس.']
])

);

/* ===== الدروس 71 - 80 ===== */
window.LESSONS_FR_A1.push(

L(71, 'المال والدفع', [
  ['Payer', 'يدفع'], ['Espèces', 'نقد'], ['Carte bancaire', 'بطاقة ائتمان'], ['Monnaie', 'الباقي'],
  ['Reçu', 'إيصال'], ['Coût', 'تكلفة'], ['Prix', 'سعر'], ['Réduction', 'خصم'],
  ['Gratuit', 'مجاني'], ['Total', 'الإجمالي']
], [
  ['كم السعر؟', 'Quel est le prix ?'],
  ['هل يمكنني الدفع بالبطاقة؟', 'Puis-je payer par carte ?'],
  ['أعطني الإيصال.', 'Donnez-moi le reçu.'],
  ['هل هناك خصم؟', 'Y a-t-il une réduction ?'],
  ['الإجمالي عشرة دولارات.', 'Le total est de dix dollars.']
], [
  ['Puis-je ___ par carte ?', ['payer', 'paie', 'payé'], 'payer', 'بعد Puis-je نستخدم المصدر.'],
  ['"reçu" means:', ['إيصال', 'سعر', 'خصم'], 'إيصال', 'Reçu = إيصال.'],
  ['"réduction" means:', ['خصم', 'دفع', 'سعر'], 'خصم', 'Réduction = خصم.'],
  ['"monnaie" here means:', ['الباقي', 'تغيير', 'تبديل'], 'الباقي', 'Monnaie = الباقي من النقود.']
]),

L(72, 'الطبخ والطعام', [
  ['Cuisiner', 'يطبخ'], ['Bouillir', 'يغلي'], ['Frire', 'يقلي'], ['Cuire au four', 'يخبز'],
  ['Couper', 'يقطع'], ['Mélanger', 'يخلط'], ['Ajouter', 'يضيف'], ['Recette', 'وصفة'],
  ['Ingrédient', 'مكون'], ['Goûter', 'يتذوق']
], [
  ['أطبخ العشاء.', 'Je cuisine le dîner.'],
  ['أضف الملح.', 'Ajoute du sel.'],
  ['اخلط المكونات.', 'Mélange les ingrédients.'],
  ['هذا لذيذ.', 'Cela a bon goût.'],
  ['ما هي وصفة الكعكة؟', 'Quelle est la recette du gâteau ?']
], [
  ['___ du sel à la soupe.', ['Ajoute', 'Coupe', 'Mélange'], 'Ajoute', 'Ajouter = يضيف.'],
  ['"bouillir" means:', ['يغلي', 'يقلي', 'يخبز'], 'يغلي', 'Bouillir = يغلي.'],
  ['"ingrédient" means:', ['مكون', 'وصفة', 'طبق'], 'مكون', 'Ingrédient = مكون.'],
  ['To cook in an oven:', ['cuire au four', 'bouillir', 'frire'], 'cuire au four', 'Cuire au four = يخبز.']
]),

L(73, 'العادات الصحية', [
  ['Faire du sport', 'يمارس الرياضة'], ['Dormir', 'ينام'], ['Manger sainement', 'يأكل صحياً'],
  ['Boire de l’eau', 'يشرب الماء'], ['Marcher', 'يمشي'], ['Se reposer', 'يرتاح'],
  ['Fumer', 'يدخن'], ['Légumes', 'خضروات'], ['Fruits', 'فواكه'], ['Sucre', 'سكر']
], [
  ['أنام ثماني ساعات.', 'Je dors huit heures.'],
  ['آكل الفواكه.', 'Je mange des fruits.'],
  ['أتمشى يومياً.', 'Je marche chaque jour.'],
  ['لا أدخن.', 'Je ne fume pas.'],
  ['أشرب الماء كثيراً.', 'Je bois beaucoup d’eau.']
], [
  ['Je ___ chaque jour pour rester en forme.', ['fais du sport', 'fume', 'dors'], 'fais du sport', 'Faire du sport = يمارس الرياضة.'],
  ['Fumer est mauvais. Donc, ne ___ pas.', ['fume', 'marche', 'repose'], 'fume', 'لا تدخن = ne fume pas.'],
  ['"légumes" means:', ['خضروات', 'فواكه', 'لحوم'], 'خضروات', 'Légumes = خضروات.'],
  ['To stay healthy you should:', ['bien dormir', 'fumer', 'manger du sucre'], 'bien dormir', 'النوم الجيد صحي.']
]),

L(74, 'المواد الدراسية', [
  ['Maths', 'الرياضيات'], ['Sciences', 'العلوم'], ['Anglais', 'الإنجليزية'], ['Arabe', 'العربية'],
  ['Histoire', 'التاريخ'], ['Géographie', 'الجغرافيا'], ['Art', 'الفن'], ['Musique', 'الموسيقى'],
  ['EPS', 'التربية البدنية'], ['Informatique', 'الحاسوب']
], [
  ['أحب الرياضيات.', 'J’aime les maths.'],
  ['الإنجليزية مفيدة.', 'L’anglais est utile.'],
  ['التاريخ ممتع.', 'L’histoire est intéressante.'],
  ['ندرس الفن.', 'Nous étudions l’art.'],
  ['ما هي مادتك المفضلة؟', 'Quelle est ta matière préférée ?']
], [
  ['We study numbers in ___.', ['maths', 'art', 'musique'], 'maths', 'Maths = الرياضيات.'],
  ['"histoire" means:', ['التاريخ', 'الجغرافيا', 'الفن'], 'التاريخ', 'Histoire = التاريخ.'],
  ['We sing in ___ class.', ['musique', 'maths', 'sciences'], 'musique', 'Musique = الموسيقى.'],
  ['"matière" means:', ['مادة دراسية', 'مدرسة', 'كتاب'], 'مادة دراسية', 'Matière = مادة دراسية.']
]),

L(75, 'العمل وجدول اليوم', [
  ['Réunion', 'اجتماع'], ['Chef', 'مدير'], ['Collègue', 'زميل'], ['Bureau', 'مكتب'],
  ['Délai', 'موعد نهائي'], ['Projet', 'مشروع'], ['Pause déjeuner', 'استراحة الغداء'],
  ['Emploi du temps', 'جدول'], ['Tâche', 'مهمة'], ['Rapport', 'تقرير']
], [
  ['لدي اجتماع.', 'J’ai une réunion.'],
  ['المدير في المكتب.', 'Le chef est au bureau.'],
  ['موعدي في الثالثة.', 'Mon rendez-vous est à trois heures.'],
  ['استراحة الغداء الساعة الواحدة.', 'La pause déjeuner est à une heure.'],
  ['أحتاج لكتابة تقرير.', 'J’ai besoin d’écrire un rapport.']
], [
  ['Ma ___ est à 10h.', ['réunion', 'pause', 'tâche'], 'réunion', 'Réunion = اجتماع.'],
  ['A person you work with:', ['collègue', 'chef', 'professeur'], 'collègue', 'Collègue = زميل.'],
  ['"délai" means:', ['موعد نهائي', 'استراحة', 'مهمة'], 'موعد نهائي', 'Délai = موعد نهائي.'],
  ['"emploi du temps" means:', ['جدول', 'مكتب', 'تقرير'], 'جدول', 'Emploi du temps = جدول.']
]),

L(76, 'السفر والعطلات', [
  ['Vacances', 'عطلة'], ['Voyage', 'رحلة'], ['Tour', 'جولة'], ['Guide', 'مرشد'],
  ['Visite', 'مشاهدة المعالم'], ['Plage', 'شاطئ'], ['Montagne', 'جبال'],
  ['Souvenir', 'تذكار'], ['Appareil photo', 'كاميرا'], ['Billet', 'تذكرة']
], [
  ['أنا في عطلة.', 'Je suis en vacances.'],
  ['السفر ممتع.', 'Voyager est amusant.'],
  ['نذهب إلى الشاطئ.', 'Nous allons à la plage.'],
  ['هذه صورة تذكارية.', 'C’est une photo souvenir.'],
  ['أين المرشد السياحي؟', 'Où est le guide touristique ?']
], [
  ['We swim at the ___.', ['plage', 'montagne', 'bureau'], 'plage', 'Plage = شاطئ.'],
  ['"souvenir" means:', ['تذكار', 'شاطئ', 'رحلة'], 'تذكار', 'Souvenir = تذكار.'],
  ['A person who shows tourists around:', ['guide', 'chef', 'joueur'], 'guide', 'Guide = مرشد.'],
  ['"visite" means:', ['مشاهدة المعالم', 'النوم', 'الطبخ'], 'مشاهدة المعالم', 'Visite = مشاهدة المعالم.']
]),

L(77, 'الطقس والنشرة الجوية', [
  ['Prévisions', 'توقعات الجو'], ['Degré', 'درجة'], ['Température', 'درجة الحرارة'], ['Pluie', 'مطر'],
  ['Neige', 'ثلج'], ['Soleil', 'شمس'], ['Vent', 'رياح'], ['Tempête', 'عاصفة'],
  ['Nuageux', 'غائم'], ['Chaud', 'حار']
], [
  ['الجو حار اليوم.', 'Il fait chaud aujourd’hui.'],
  ['ستمطر غداً.', 'Il va pleuvoir demain.'],
  ['درجة الحرارة ثلاثون.', 'La température est de trente degrés.'],
  ['هناك عاصفة قادمة.', 'Une tempête arrive.'],
  ['الجو بارد في الشتاء.', 'Il fait froid en hiver.']
], [
  ['Les ___ annoncent de la pluie.', ['prévisions', 'degrés', 'soleils'], 'prévisions', 'Prévisions = توقعات.'],
  ['"température" means:', ['درجة الحرارة', 'مطر', 'رياح'], 'درجة الحرارة', 'Température = درجة الحرارة.'],
  ['Water falls from the sky as ___.', ['pluie', 'vent', 'soleil'], 'pluie', 'Pluie = مطر.'],
  ['"tempête" means:', ['عاصفة', 'شمس', 'ثلج'], 'عاصفة', 'Tempête = عاصفة.']
]),

L(78, 'الاحتفالات والأعياد', [
  ['Anniversaire', 'عيد ميلاد'], ['Mariage', 'حفل زفاف'], ['Fête', 'حفلة'], ['Gâteau', 'كعكة'],
  ['Cadeau', 'هدية'], ['Célébrer', 'يحتفل'], ['Invités', 'ضيوف'], ['Invitation', 'دعوة'],
  ['Bougie', 'شمعة'], ['Heureux', 'سعيد']
], [
  ['عيد ميلادي اليوم.', 'Mon anniversaire est aujourd’hui.'],
  ['حفلة رائعة.', 'C’est une belle fête.'],
  ['هذه هدية.', 'C’est un cadeau.'],
  ['نحتفل معاً.', 'Nous célébrons ensemble.'],
  ['شكراً على الدعوة.', 'Merci pour l’invitation.']
], [
  ['We celebrate a birthday with a ___.', ['gâteau', 'livre', 'voiture'], 'gâteau', 'Gâteau = كعكة.'],
  ['"cadeau" means:', ['هدية', 'دعوة', 'كعكة'], 'هدية', 'Cadeau = هدية.'],
  ['"mariage" means:', ['زفاف', 'عيد ميلاد', 'حفلة'], 'زفاف', 'Mariage = زفاف.'],
  ['People who come to a party:', ['invités', 'chefs', 'joueurs'], 'invités', 'Invités = ضيوف.']
]),

L(79, 'العائلة الممتدة والعلاقات', [
  ['Grand-père', 'جد'], ['Grand-mère', 'جدة'], ['Oncle', 'عم / خال'], ['Tante', 'عمة / خالة'],
  ['Cousin', 'ابن عم / خال'], ['Neveu', 'ابن أخ / أخت'], ['Nièce', 'ابنة أخ / أخت'],
  ['Mari', 'زوج'], ['Femme', 'زوجة'], ['Marié', 'متزوج']
], [
  ['جدي كبير السن.', 'Mon grand-père est vieux.'],
  ['عمي في السوق.', 'Mon oncle est au marché.'],
  ['ابن عمي طالب.', 'Mon cousin est étudiant.'],
  ['هي متزوجة.', 'Elle est mariée.'],
  ['زوجها طبيب.', 'Son mari est médecin.']
], [
  ['My father’s brother is my ___.', ['oncle', 'cousin', 'neveu'], 'oncle', 'Oncle = عم.'],
  ['My mother’s sister is my ___.', ['tante', 'oncle', 'nièce'], 'tante', 'Tante = خالة.'],
  ['A man who is married is a ___.', ['mari', 'femme', 'cousin'], 'mari', 'Mari = زوج.'],
  ['"cousin" means:', ['ابن عم/خال', 'جد', 'زوج'], 'ابن عم/خال', 'Cousin = ابن عم.']
]),

L(80, 'المعلومات الشخصية', [
  ['Nom', 'اسم'], ['Âge', 'عمر'], ['Adresse', 'عنوان'], ['Numéro de téléphone', 'رقم الهاتف'],
  ['Email', 'بريد إلكتروني'], ['Nationalité', 'جنسية'], ['Marié', 'متزوج'], ['Célibataire', 'أعزب'],
  ['Profession', 'مهنة'], ['Ville', 'مدينة']
], [
  ['ما اسمك؟', 'Quel est ton nom ?'],
  ['عمري 25 سنة.', 'J’ai 25 ans.'],
  ['أنا من السودان.', 'Je viens du Soudan.'],
  ['رقم هاتفي هو 123456.', 'Mon numéro de téléphone est 123456.'],
  ['أنا طالب.', 'Je suis étudiant.']
], [
  ['Quel est ton ___ ?', ['nom', 'adresse', 'âge'], 'nom', 'Nom = اسم.'],
  ['J’ai ___ 20.', ['20 ans', '20', '20 années'], '20 ans', 'Âge = عمر.'],
  ['"profession" means:', ['مهنة', 'عمر', 'مدينة'], 'مهنة', 'Profession = مهنة.'],
  ['A person who is not married is ___.', ['célibataire', 'marié', 'vieux'], 'célibataire', 'Célibataire = أعزب.']
])

);

/* ===== الدروس 81 - 90 ===== */
window.LESSONS_FR_A1.push(

L(81, 'الإجابات القصيرة', [
  ['Oui', 'نعم'], ['Non', 'لا'], ['Moi', 'أنا'], ['Toi', 'أنت'],
  ['Lui', 'هو'], ['Elle', 'هي'], ['Eux', 'هم'], ['Elles', 'هن'],
  ['Aussi', 'أيضاً'], ['Non plus', 'ولا أنا']
], [
  ['هل تحب القهوة؟ نعم.', 'Tu aimes le café ? Oui.'],
  ['هل هي معلمة؟ لا.', 'Elle est professeur ? Non.'],
  ['هل تستطيع السباحة؟ نعم.', 'Tu sais nager ? Oui.'],
  ['هل لديك سيارة؟ لا.', 'As-tu une voiture ? Non.']
], [
  ['Tu aimes le thé ? ___, j’aime.', ['Oui', 'Non', 'Pas'], 'Oui', 'إجابة إيجابية.'],
  ['Il est docteur ? Non, il ___ .', ['n’est pas', 'n’a pas', 'ne fait pas'], 'n’est pas', 'النفي مع est = n’est pas.'],
  ['Tu peux nager ? Oui, je ___.', ['peux', 'fais', 'suis'], 'peux', 'Oui, je peux.'],
  ['Short answers start with:', ['Oui / Non', 'Qui / Quoi', 'Où / Quand'], 'Oui / Non', 'تبدأ بـ Oui/Non.']
]),

L(82, 'مراجعة أدوات الاستفهام', [
  ['Quoi', 'ماذا'], ['Où', 'أين'], ['Qui', 'من'], ['Quand', 'متى'], ['Pourquoi', 'لماذا'],
  ['Comment', 'كيف'], ['Quel', 'أي'], ['À qui', 'لمن'], ['Combien', 'كم (سعر)'],
  ['Combien de', 'كم (عدد)']
], [
  ['ما هذا؟', 'Qu’est-ce que c’est ?'],
  ['أين تعيش؟', 'Où habites-tu ?'],
  ['من هو؟', 'Qui est-il ?'],
  ['كم عمرك؟', 'Quel âge as-tu ?'],
  ['لماذا أنت حزين؟', 'Pourquoi es-tu triste ?']
], [
  ['___ est-ce ? C’est un livre.', ['Qu’', 'Où', 'Qui'], 'Qu’', 'Qu’est-ce que = ماذا.'],
  ['___ habites-tu ? Au Caire.', ['Où', 'Quand', 'Pourquoi'], 'Où', 'Où = أين.'],
  ['___ pleures-tu ? Parce que je suis triste.', ['Pourquoi', 'Où', 'Comment'], 'Pourquoi', 'Pourquoi = لماذا.'],
  ['___ coûte ce sac ?', ['Combien', 'Quel', 'Où'], 'Combien', 'Combien للسعر.']
]),

L(83, 'أسئلة نعم/لا', [
  ['Est-ce que', 'هل (فعل)'], ['Est-ce qu’il', 'هل هو'], ['Est-ce qu’elle', 'هل هي'],
  ['Est-ce que tu', 'هل أنت'], ['Est-ce que vous', 'هل أنتم'], ['Puis-je', 'هل يمكنني'],
  ['As-tu', 'هل لديك'], ['Avez-vous', 'هل لديكم'], ['Vas-tu', 'هل ستذهب'], ['A-t-il', 'هل لديه']
], [
  ['هل تعرف أحمد؟', 'Connais-tu Ahmed ?'],
  ['هل هي هنا؟', 'Est-elle ici ?'],
  ['هل تستطيع الطهي؟', 'Sais-tu cuisiner ?'],
  ['هل لديك وقت؟', 'As-tu du temps ?'],
  ['هل ستأتي غداً؟', 'Vas-tu venir demain ?']
], [
  ['___ tu aimes le thé ?', ['Est-ce que', 'Est-ce', 'Es'], 'Est-ce que', 'Est-ce que = هل.'],
  ['___ elle aime le café ?', ['Est-ce qu’', 'Est-ce que', 'Est-ce'], 'Est-ce qu’', 'Est-ce qu’ قبل مصوت.'],
  ['Yes/No questions begin with:', ['فعل مساعد أو est-ce que', 'اسم', 'ظرف'], 'فعل مساعد أو est-ce que', 'تبدأ بفعل مساعد.'],
  ['___ tu sais nager ?', ['Est-ce que', 'Est', 'A'], 'Est-ce que', 'Est-ce que tu sais nager?']
]),

L(84, 'حروف جر الزمن', [
  ['En', 'في (شهر/سنة)'], ['Le', 'في (يوم)'], ['À', 'في (ساعة)'],
  ['Avant', 'قبل'], ['Après', 'بعد'], ['Pendant', 'خلال'], ['Jusqu’à', 'حتى'],
  ['Depuis', 'منذ'], ['Pour', 'لمدة'], ['De', 'من']
], [
  ['في الصباح.', 'Le matin.'],
  ['يوم الجمعة.', 'Le vendredi.'],
  ['الساعة الثالثة.', 'À trois heures.'],
  ['قبل الغداء.', 'Avant le déjeuner.'],
  ['بعد المدرسة.', 'Après l’école.']
], [
  ['Je te verrai ___ vendredi.', ['le', 'en', 'à'], 'le', 'Le مع أيام الأسبوع.'],
  ['On se rencontre ___ 5h.', ['à', 'en', 'le'], 'à', 'À مع الساعة.'],
  ['Il fait chaud ___ été.', ['en', 'le', 'à'], 'en', 'En مع الفصول.'],
  ['___ la réunion, nous avons déjeuné.', ['Après', 'À', 'En'], 'Après', 'Après = بعد.']
]),

L(85, 'مراجعة حروف جر المكان', [
  ['Dans', 'في'], ['Sur', 'على'], ['À', 'عند'], ['Sous', 'تحت'],
  ['Au-dessus de', 'فوق'], ['Derrière', 'خلف'], ['Devant', 'أمام'], ['Entre', 'بين'],
  ['Parmi', 'بين (أكثر من 2)'], ['Près de', 'قريب من']
], [
  ['الكتاب على الطاولة.', 'Le livre est sur la table.'],
  ['القطة تحت الكرسي.', 'Le chat est sous la chaise.'],
  ['أنا في المنزل.', 'Je suis à la maison.'],
  ['البنك بين المدرسة والمستشفى.', 'La banque est entre l’école et l’hôpital.'],
  ['السيارة أمام المنزل.', 'La voiture est devant la maison.']
], [
  ['Le stylo est ___ le bureau.', ['sur', 'dans', 'sous'], 'sur', 'Sur = على.'],
  ['Je suis ___ maison.', ['à la', 'dans', 'sur'], 'à la', 'À la maison تعبير ثابت.'],
  ['Elle est ___ la porte.', ['derrière', 'dans', 'à'], 'derrière', 'Derrière = خلف.'],
  ['Entre is used with:', ['شيئين', 'ثلاثة', 'واحد'], 'شيئين', 'Entre بين شيئين.']
]),

L(86, 'ظروف الكيفية', [
  ['Rapidement', 'بسرعة'], ['Lentement', 'ببطء'], ['Soigneusement', 'بحذر'], ['Fort', 'بقوة'],
  ['Doucement', 'بهدوء'], ['Bien', 'بشكل جيد'], ['Mal', 'بشكل سيئ'], ['Facilement', 'بسهولة'],
  ['Sérieusement', 'بجد'], ['Vite', 'سريعاً']
], [
  ['هو يعمل بسرعة.', 'Il travaille rapidement.'],
  ['هي تدرس بجد.', 'Elle étudie sérieusement.'],
  ['اقرأ ببطء.', 'Lis lentement.'],
  ['تحدث بهدوء.', 'Parle doucement.'],
  ['هو يتحدث الفرنسية بشكل جيد.', 'Il parle bien français.']
], [
  ['Il court ___.', ['rapidement', 'rapide', 'rapidité'], 'rapidement', 'Rapidement = بسرعة.'],
  ['Elle chante ___.', ['bien', 'bon', 'meilleur'], 'bien', 'Bien = ظرف bon.'],
  ['"bien" is the adverb of:', ['bon', 'bien', 'meilleur'], 'bon', 'Bien ظرف bon.'],
  ['"lentement" means:', ['ببطء', 'بسرعة', 'بهدوء'], 'ببطء', 'Lentement = ببطء.']
]),

L(87, 'الفرق بين aimer و voudrais', [
  ['Aimer', 'يحب (عام)'], ['Vouloir', 'يريد'], ['Voudrais', 'أود (محدد)'], ['Adorer', 'يعشق'],
  ['Préférer', 'يفضل'], ['Détester', 'يكره'], ['Thé', 'شاي'],
  ['Café', 'قهوة'], ['Jus', 'عصير'], ['Eau', 'ماء']
], [
  ['أحب القهوة.', 'J’aime le café.'],
  ['أود قهوة.', 'Je voudrais un café.'],
  ['هل تود الجلوس؟', 'Voudriez-vous vous asseoir ?'],
  ['أفضل الشاي.', 'Je préfère le thé.'],
  ['أريد بعض الماء.', 'Je veux de l’eau.']
], [
  ['Je ___ de l’eau maintenant.', ['voudrais', 'aime', 'adore'], 'voudrais', 'Voudrais = أود (محدد).'],
  ['J’___ beaucoup le thé.', ['aime', 'voudrais', 'suis'], 'aime', 'Aimer = يحب عام.'],
  ['"voudrais" is more:', ['مهذب', 'وقح', 'غاضب'], 'مهذب', 'Voudrais أكثر تهذيباً.'],
  ['Après "voudrais" we use:', ['اسم أو مصدر', 'مضارع', 'ماضٍ'], 'اسم أو مصدر', 'voudrais + اسم/مصدر.']
]),

L(88, 'too / very / really', [
  ['Trop', 'أكثر من اللازم'], ['Très', 'جداً'], ['Vraiment', 'حقاً'], ['Tellement', 'جداً'],
  ['Assez', 'كفاية'], ['Beaucoup', 'كثير'], ['Un peu', 'قليلاً'],
  ['Extrêmement', 'للغاية'], ['Plutôt', 'إلى حد ما'], ['Trop peu', 'قليل جداً']
], [
  ['هذا كبير جداً.', 'C’est trop grand.'],
  ['أنا متعب جداً.', 'Je suis très fatigué.'],
  ['الفيلم ممتع حقاً.', 'Le film est vraiment intéressant.'],
  ['هذا صعب جداً.', 'C’est tellement difficile.'],
  ['هذا جيد بما يكفي.', 'C’est assez bien.']
], [
  ['Le café est ___ chaud pour boire.', ['trop', 'très', 'vraiment'], 'trop', 'Trop + صفة = أكثر من اللازم.'],
  ['Je suis ___ content aujourd’hui.', ['très', 'trop', 'assez'], 'très', 'Très = جداً (إيجابي).'],
  ['"vraiment" means:', ['حقاً', 'أيضاً', 'فقط'], 'حقاً', 'Vraiment = حقاً.'],
  ['Opposite of "trop":', ['assez', 'très', 'beaucoup'], 'assez', 'Assez = كفاية.']
]),

L(89, 'مراجعة some / any / much / many', [
  ['Du', 'بعض'], ['De la', 'بعض'], ['De l’', 'بعض'], ['Beaucoup de', 'كثير'],
  ['Peu de', 'قليل'], ['Quelques', 'بعض'], ['Tout', 'كل'],
  ['Aucun', 'لا شيء'], ['Assez de', 'كفاية'], ['Combien de', 'كم']
], [
  ['عندي بعض الماء.', 'J’ai de l’eau.'],
  ['ليس لدي أطفال.', 'Je n’ai pas d’enfants.'],
  ['كم من الوقت؟', 'Combien de temps ?'],
  ['كثير من الناس.', 'Beaucoup de gens.'],
  ['قليل من المال.', 'Peu d’argent.']
], [
  ['J’ai ___ argent.', ['de l’', 'beaucoup', 'des'], 'de l’', 'De l’ + مصوت.'],
  ['As-tu ___ frères ?', ['des', 'du', 'de la'], 'des', 'Des في السؤال.'],
  ['"peu" is used with:', ['غير المعدود', 'المعدود', 'كلاهما'], 'غير المعدود', 'Peu مع غير المعدود.'],
  ['"beaucoup de" is used with:', ['الاثنين', 'المعدود فقط', 'غير المعدود فقط'], 'الاثنين', 'Beaucoup de مع الاثنين.']
]),

L(90, 'الأفعال الناقصة: devoir / falloir', [
  ['Devoir', 'يجب'], ['Ne pas devoir', 'لا يجب'], ['Falloir', 'يجب (غير شخصي)'],
  ['Il faut', 'يجب'], ['Interdit', 'ممنوع'], ['Permis', 'مسموح'],
  ['Conseiller', 'ينصح'], ['Obligatoire', 'إلزامي'], ['Facultatif', 'اختياري'], ['Autorisé', 'مسموح']
], [
  ['يجب أن أذهب.', 'Je dois partir.'],
  ['ممنوع التدخين هنا.', 'Il est interdit de fumer ici.'],
  ['عليّ العمل اليوم.', 'Je dois travailler aujourd’hui.'],
  ['يجب أن ترتاح.', 'Tu devrais te reposer.'],
  ['يجب أن نذهب.', 'Il faut partir.']
], [
  ['Il est ___ de fumer ici.', ['interdit', 'permis', 'obligatoire'], 'interdit', 'Interdit = ممنوع.'],
  ['Je ___ partir.', ['dois', 'doit', 'devons'], 'dois', 'Devoir مع Je = dois.'],
  ['"conseiller" is used for:', ['النصيحة', 'الأمر القوي', 'الطلب'], 'النصيحة', 'Conseiller = ينصح.'],
  ['"il faut" means:', ['يجب', 'ممنوع', 'مسموح'], 'يجب', 'Il faut = يجب.']
])

);

/* ===== الدروس 91 - 100 ===== */
window.LESSONS_FR_A1.push(

L(91, 'مراجعة: الأزمنة الحاضرة', [
  ['Présent', 'المضارع البسيط'], ['Présent progressif', 'المضارع المستمر'],
  ['Toujours', 'دائماً'], ['Maintenant', 'الآن'], ['Chaque jour', 'كل يوم'],
  ['En ce moment', 'في هذه اللحظة'], ['Souvent', 'غالباً'], ['Actuellement', 'حالياً'],
  ['Aujourd’hui', 'اليوم'], ['Ce soir', 'الليلة']
], [
  ['أعمل كل يوم.', 'Je travaille chaque jour.'],
  ['أنا أعمل الآن.', 'Je travaille maintenant.'],
  ['دائماً أشرب القهوة.', 'Je bois toujours du café.'],
  ['أدرس الفرنسية حالياً.', 'J’étudie le français actuellement.'],
  ['هي تلعب التنس الآن.', 'Elle joue au tennis maintenant.']
], [
  ['J’___ français chaque jour.', ['étudie', 'étudiais', 'étudierai'], 'étudie', 'عادة يومية = présent.'],
  ['Elle ___ la télé maintenant.', ['regarde', 'regardait', 'regardera'], 'regarde', 'الآن = présent.'],
  ['Présent simple is used for:', ['العادات', 'الآن', 'الماضي'], 'العادات', 'للعادات والروتين.'],
  ['Présent progressif is used for:', ['الآن', 'كل يوم', 'أمس'], 'الآن', 'للأحداث الحالية.']
]),

L(92, 'مراجعة: الماضي والمستقبل', [
  ['Passé composé', 'الماضي المركب'], ['Imparfait', 'الماضي الناقص'], ['Étais', 'كنت'],
  ['Étions', 'كنا'], ['Allé', 'ذهب'], ['Vais', 'سوف'], ['Vais aller', 'سأذهب'],
  ['Hier', 'أمس'], ['Demain', 'غداً'], ['La semaine dernière', 'الأسبوع الماضي']
], [
  ['ذهبت أمس.', 'Je suis allé hier.'],
  ['سأذهب غداً.', 'Je vais aller demain.'],
  ['كنت طالباً.', 'J’étais étudiant.'],
  ['سأدرس.', 'Je vais étudier.'],
  ['الأسبوع الماضي زرت جدي.', 'La semaine dernière, j’ai visité mon grand-père.']
], [
  ['Je ___ au marché hier.', ['suis allé', 'vais', 'irai'], 'suis allé', 'Hier = passé composé.'],
  ['Je ___ voyager demain.', ['vais', 'suis', 'ai'], 'vais', 'Demain = aller + infinitif.'],
  ['Past of "je suis":', ['j’étais', 'j’ai été', 'je serai'], 'j’étais', 'Imparfait de être.'],
  ['Future of "je joue":', ['je vais jouer', 'j’ai joué', 'je jouais'], 'je vais jouer', 'المستقبل: aller + infinitif.']
]),

L(93, 'مراجعة: تكوين الأسئلة', [
  ['Est-ce que', 'هل'], ['Est-ce qu’il', 'هل هو'], ['A-t-il', 'هل لديه'],
  ['A-t-elle', 'هل لديها'], ['Puis-je', 'هل يمكنني'], ['As-tu', 'هل لديك'],
  ['Wh-words', 'أدوات الاستفهام'], ['Inversion', 'قلب الفعل'], ['Auxiliaire', 'فعل مساعد'],
  ['Question directe', 'سؤال مباشر']
], [
  ['هل تعرف أحمد؟', 'Connais-tu Ahmed ?'],
  ['أين ذهبت؟', 'Où es-tu allé ?'],
  ['متى ستأتي؟', 'Quand viendras-tu ?'],
  ['لماذا تأخرت؟', 'Pourquoi es-tu en retard ?'],
  ['هل هي في المنزل؟', 'Est-elle à la maison ?']
], [
  ['___ tu aimes le thé ?', ['Est-ce que', 'Est-ce', 'Es'], 'Est-ce que', 'Est-ce que = هل.'],
  ['___ elle est allée hier ?', ['Où', 'Quand', 'Qui'], 'Où', 'Où = أين.'],
  ['Wh-questions start with:', ['أداة استفهام', 'فعل', 'اسم'], 'أداة استفهام', 'تبدأ بأداة استفهام.'],
  ['Yes/No questions start with:', ['فعل مساعد', 'اسم', 'ظرف'], 'فعل مساعد', 'تبدأ بفعل مساعد.']
]),

L(94, 'الأرقام والكميات', [
  ['Un', 'واحد'], ['Dix', 'عشرة'], ['Vingt', 'عشرون'], ['Cent', 'مئة'], ['Mille', 'ألف'],
  ['Moitié', 'نصف'], ['Quart', 'ربع'], ['Double', 'ضعف'], ['Paire', 'زوج'],
  ['Douzaine', 'دستة']
], [
  ['مئة قلم.', 'Cent stylos.'],
  ['ألف شخص.', 'Mille personnes.'],
  ['نصف الكعكة.', 'La moitié du gâteau.'],
  ['كيلو تفاح.', 'Un kilo de pommes.'],
  ['اشتريت دستة بيض.', 'J’ai acheté une douzaine d’œufs.']
], [
  ['100 =', ['cent', 'mille', 'dix'], 'cent', '100 = cent.'],
  ['1,000 =', ['mille', 'cent', 'un million'], 'mille', '1,000 = mille.'],
  ['Half of 10 =', ['5', '2', '20'], '5', 'نصف العشرة خمسة.'],
  ['Une douzaine =', ['12', '10', '20'], '12', 'الدستة 12.']
]),

L(95, 'ظروف الزمن والتعبيرات الزمنية', [
  ['Aujourd’hui', 'اليوم'], ['Hier', 'أمس'], ['Demain', 'غداً'], ['Maintenant', 'الآن'],
  ['Puis', 'ثم'], ['Bientôt', 'قريباً'], ['Déjà', 'بالفعل'], ['Encore', 'لا يزال'],
  ['Pas encore', 'ليس بعد'], ['Jamais', 'أبداً']
], [
  ['اليوم هو الاثنين.', 'Aujourd’hui, c’est lundi.'],
  ['أمس ذهبت إلى السوق.', 'Hier, je suis allé au marché.'],
  ['غداً سأدرس.', 'Demain, j’étudierai.'],
  ['أنا مشغول الآن.', 'Je suis occupé maintenant.'],
  ['هل انتهيت بعد؟', 'As-tu déjà fini ?']
], [
  ['Je l’ai vu ___.', ['hier', 'demain', 'maintenant'], 'hier', 'Hier = أمس.'],
  ['Je vais partir ___.', ['demain', 'hier', 'la semaine dernière'], 'demain', 'Demain = غداً.'],
  ['"bientôt" means:', ['قريباً', 'أمس', 'الآن'], 'قريباً', 'Bientôt = قريباً.'],
  ['"déjà" means:', ['بالفعل', 'بعد', 'أبداً'], 'بالفعل', 'Déjà = بالفعل.']
]),

L(96, 'الروتين اليومي الموسع', [
  ['Se réveiller', 'يستيقظ'], ['Se laver les dents', 'يفرش أسنانه'], ['Se doucher', 'يستحم'],
  ['S’habiller', 'يرتدي'], ['Petit-déjeuner', 'إفطار'], ['Travailler', 'عمل'],
  ['Déjeuner', 'غداء'], ['Dîner', 'عشاء'], ['Se détendre', 'يسترخي'], ['Se coucher', 'ينام']
], [
  ['أستيقظ في السابعة.', 'Je me réveille à sept heures.'],
  ['أستحم.', 'Je prends une douche.'],
  ['أرتدي ملابسي.', 'Je m’habille.'],
  ['أتناول الإفطار.', 'Je prends le petit-déjeuner.'],
  ['أذهب إلى العمل في الثامنة.', 'Je vais au travail à huit heures.']
], [
  ['First, I ___ up at 7.', ['me réveille', 'se réveille', 'te réveilles'], 'me réveille', 'Se réveiller = يستيقظ.'],
  ['Then I eat ___.', ['le petit-déjeuner', 'le dîner', 'le déjeuner'], 'le petit-déjeuner', 'Petit-déjeuner = إفطار.'],
  ['"se détendre" means:', ['يسترخي', 'يعمل', 'ينام'], 'يسترخي', 'Se détendre = يسترخي.'],
  ['At night I ___.', ['me couche', 'me réveille', 'me lève'], 'me couche', 'Se coucher = ينام.']
]),

L(97, 'أنشطة نهاية الأسبوع', [
  ['Se détendre', 'يسترخي'], ['Visiter', 'يزور'], ['Inviter', 'يدعو'], ['Sortir', 'يخرج'],
  ['Cuisiner', 'يطبخ'], ['Regarder', 'يشاهد'], ['Jouer', 'يلعب'], ['Lire', 'يقرأ'],
  ['Se reposer', 'يرتاح'], ['Profiter', 'يستمتع']
], [
  ['في عطلة نهاية الأسبوع أرتاح.', 'Le week-end, je me détends.'],
  ['أزور عائلتي.', 'Je visite ma famille.'],
  ['نشاهد فيلماً.', 'Nous regardons un film.'],
  ['نطبخ معاً.', 'Nous cuisinons ensemble.'],
  ['أستمتع بالوقت مع أصدقائي.', 'Je profite du temps avec mes amis.']
], [
  ['Je ___ ma famille le week-end.', ['visite', 'visites', 'visiter'], 'visite', 'مع Je نستخدم visite.'],
  ['Nous ___ la télé ensemble.', ['regardons', 'regardez', 'regardent'], 'regardons', 'مع nous نستخدم regardons.'],
  ['"se détendre" means:', ['يسترخي', 'يعمل', 'يذهب'], 'يسترخي', 'Se détendre = يسترخي.'],
  ['"sortir" means:', ['يخرج', 'يدخل', 'ينام'], 'يخرج', 'Sortir = يخرج.']
]),

L(98, 'عمل الخطط والترتيبات', [
  ['Plan', 'خطة'], ['Organiser', 'يرتب'], ['Rencontrer', 'يلتقي'], ['On y va', 'هل نذهب'],
  ['Allons', 'دعنا'], ['Voudriez-vous', 'هل تود'], ['Inviter', 'يدعو'], ['Confirmer', 'يؤكد'],
  ['Annuler', 'يلغي'], ['Reporter', 'يؤجل']
], [
  ['دعنا نلتقي غداً.', 'Rencontrons-nous demain.'],
  ['هل تود الذهاب؟', 'Voudriez-vous venir ?'],
  ['سنلتقي الساعة 5.', 'Nous nous rencontrons à 5 heures.'],
  ['ألغيت الموعد.', 'J’ai annulé le rendez-vous.'],
  ['تم تأجيل الاجتماع.', 'La réunion a été reportée.']
], [
  ['___ à 5 heures.', ['Rencontrons-nous', 'Rencontrer', 'Rencontré'], 'Rencontrons-nous', 'Rencontrons-nous = دعنا نلتقي.'],
  ['"annuler" means:', ['يلغي', 'يؤكد', 'يؤجل'], 'يلغي', 'Annuler = يلغي.'],
  ['"reporter" means:', ['يؤجل', 'يلغي', 'يؤكد'], 'يؤجل', 'Reporter = يؤجل.'],
  ['"confirmer" means:', ['يؤكد', 'يلغي', 'يدعو'], 'يؤكد', 'Confirmer = يؤكد.']
]),

L(99, 'المحادثات الهاتفية', [
  ['Appel', 'مكالمة'], ['Sonner', 'يرن'], ['Répondre', 'يرد'], ['Patienter', 'انتظر'],
  ['Raccrocher', 'يغلق الخط'], ['Message', 'رسالة'], ['Répondeur', 'بريد صوتي'],
  ['Composer', 'يتصل'], ['Occupé', 'مشغول'], ['Coupure', 'انقطاع']
], [
  ['مرحباً، من معي؟', 'Allô, qui est à l’appareil ?'],
  ['لحظة من فضلك.', 'Patientez, s’il vous plaît.'],
  ['سأعاود الاتصال.', 'Je vais rappeler.'],
  ['الخط مشغول.', 'La ligne est occupée.'],
  ['سأترك رسالة.', 'Je vais laisser un message.']
], [
  ['___ s’il vous plaît.', ['Patientez', 'Raccrochez', 'Appelez'], 'Patientez', 'Patienter = انتظر.'],
  ['"raccrocher" means:', ['يغلق الخط', 'يرد', 'يتصل'], 'يغلق الخط', 'Raccrocher = يغلق الخط.'],
  ['"occupé" here means:', ['مشغول', 'سعيد', 'جاهز'], 'مشغول', 'Occupé = مشغول.'],
  ['To make a call:', ['composer', 'raccrocher', 'patienter'], 'composer', 'Composer = يتصل.']
]),

L(100, 'مراجعة نهائية شاملة', [
  ['Bonjour', 'مرحباً'], ['Merci', 'شكراً'], ['S’il vous plaît', 'من فضلك'], ['Famille', 'عائلة'],
  ['Nourriture', 'طعام'], ['Travail', 'عمل'], ['Heure', 'وقت'], ['Heureux', 'سعيد'],
  ['Beau', 'جميل'], ['Au revoir', 'مع السلامة']
], [
  ['مرحباً، اسمي علي.', 'Bonjour, je m’appelle Ali.'],
  ['أنا من السودان وأعيش في الخرطوم.', 'Je viens du Soudan et j’habite à Khartoum.'],
  ['أعمل في مكتب وأحب القراءة.', 'Je travaille dans un bureau et j’aime lire.'],
  ['أستيقظ في السادسة كل صباح.', 'Je me réveille à six heures chaque matin.'],
  ['مع السلامة، شكراً لك.', 'Au revoir, merci.']
], [
  ['Je ___ Ahmed.', ['m’appelle', 'appelle', 'suis'], 'm’appelle', 'Je m’appelle = اسمي.'],
  ['Je ___ du Soudan.', ['viens', 'vais', 'suis'], 'viens', 'Venir = يأتي.'],
  ['J’___ lire.', ['aime', 'aimes', 'aiment'], 'aime', 'مع Je نستخدم aime.'],
  ['How do you say "مع السلامة"?', ['Au revoir', 'Bonjour', 'Merci'], 'Au revoir', 'Au revoir = مع السلامة.']
])

);

/* ===== فحص السلامة ===== */
(function validateFrA1() {
  const lessons = window.LESSONS_FR_A1;
  const errors = [];
  if (lessons.length !== 100) {
    errors.push('عدد الدروس غير صحيح. المتوقع 100، الموجود ' + lessons.length);
  }
  lessons.forEach((lesson, index) => {
    const expectedId = 'fr-a1-' + String(index + 1).padStart(2, '0');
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
  if (errors.length) console.error('FR A1 validation errors:', errors);
  else console.log('FR A1 loaded successfully: 100 lessons.');
})();

})();