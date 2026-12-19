/* Page principale en 3 langues : le français est dans la page, on remplace les textes. */
import { SECTEURS } from './demos/_lib/data.js';
import './demos/_lib/data2.js';
import { LANG, traduire, selecteur } from './demos/_lib/i18n.js';

const T = [ // [français, arabe, anglais]
['Aller au contenu','انتقل إلى المحتوى','Skip to content'],['Studio','الاستوديو','Studio'],['Réalisations','أعمالنا','Work'],['Services','الخدمات','Services'],['Méthode','الطريقة','Process'],['Contact','تواصل','Contact'],
['Studio de design et de développement web à Casablanca. Nous concevons des sites sur mesure pour les commerces, les cabinets et les marques qui soignent leur métier.','استوديو تصميم وتطوير المواقع في الدار البيضاء. نصمم مواقع على المقاس للمحلات والعيادات والعلامات التي تعتني بمهنتها.','A web design and development studio in Casablanca. We build made-to-measure websites for shops, practices and brands that care about their craft.'],
['Voir nos réalisations','شاهد أعمالنا','See our work'],['Démarrer un projet','ابدأ مشروعك','Start a project'],['Défiler','مرّر','Scroll'],['Le studio','الاستوديو','The studio'],
["Qasr Studio est un studio de design et de développement basé à Casablanca. Nous travaillons sur un nombre volontairement limité de projets, chacun dessiné pour son activité : un cabinet n'a pas les mêmes besoins qu'un restaurant, et ne devrait pas hériter du même gabarit.",'قصر ستوديو استوديو للتصميم والتطوير في الدار البيضاء. نشتغل على عدد محدود من المشاريع، كل واحد مصمم حسب نشاطه: العيادة ليست كالمطعم ولا يجب أن يكون لهما نفس القالب.','Qasr Studio is a design and development studio based in Casablanca. We take on a deliberately small number of projects, each designed for its trade: a clinic does not need what a restaurant needs.'],
["Chaque projet est conçu, écrit et développé ici. Pas de thème acheté, pas de page recyclée d'un client à l'autre.",'كل مشروع يصمم ويكتب ويطور عندنا. لا قوالب جاهزة ولا صفحات معادة.','Every project is designed, written and built here. No bought themes, no pages recycled from one client to the next.'],
['Sur mesure','على المقاس','Made to measure'],['La structure, la typographie et les couleurs sont choisies pour votre activité, pas pour un catalogue.','البنية والخط والألوان مختارة لنشاطك أنت.','Structure, type and colours chosen for your business, not for a catalogue.'],
['Lisible partout','واضح في كل مكان','Readable everywhere'],["Pensé d'abord pour le téléphone, où vos clients vous trouvent réellement.",'مصمم أولا للهاتف، حيث يجدك زبناؤك.','Designed phone-first, where your customers actually find you.'],
['Devis écrit','عرض ثمن مكتوب','Written quote'],["Périmètre, étapes et prix fixés avant de commencer. Rien ne s'ajoute en cours de route sans votre accord.",'المهام والمراحل والثمن محددة قبل البداية. لا شيء يضاف بلا موافقتك.','Scope, steps and price fixed before we start. Nothing is added without your agreement.'],
['Un interlocuteur','مخاطب واحد','One contact'],['La personne qui dessine votre site est celle qui vous répond.','من يصمم موقعك هو من يجيبك.','The person who designs your site is the one who answers you.'],
["Vingt métiers, trois démonstrations chacun : une en 3D, deux avec de vraies photos animées, plus un menu digital ou une carte de visite. Ce sont des sites fictifs, en trois langues, qui s'adaptent au téléphone.",'عشرون نشاطا، ثلاث نسخ لكل واحد: نسخة ثلاثية الأبعاد ونسختان بصور حقيقية متحركة، مع منيو رقمي أو بطاقة زيارة. مواقع خيالية بثلاث لغات ومتوافقة مع الهاتف.','Twenty trades, three demos each: one in 3D, two with animated real photos, plus a digital menu or business card. Fictional sites, in three languages, built for phones.'],
["Aucune de ces démonstrations n'est un client réel : noms, adresses, numéros et prix sont inventés. Un vrai projet part de votre activité, de vos photos et de vos mots, jamais d'un modèle.",'لا واحدة من هذه النسخ زبون حقيقي: الأسماء والعناوين والأرقام والأثمنة خيالية. المشروع الحقيقي ينطلق من نشاطك وصورك وكلماتك.','None of these demos is a real client: names, addresses, numbers and prices are invented. A real project starts from your business, photos and words.'],
['Ouvrir la démonstration →','افتح النسخة ←','Open the demo →'],['Version 3D','نسخة 3D','3D version'],['Version photo','نسخة الصور','Photo version'],['Version immersive','نسخة غامرة','Immersive version'],
["Ce que le studio réalise aujourd'hui. Le reste, nous le disons quand on nous le demande.",'ما ينجزه الاستوديو اليوم. والباقي نقوله بصراحة حين نُسأل.','What the studio does today. For the rest, we say so when asked.'],
['Design de site','تصميم الموقع','Site design'],['La direction visuelle et la structure : ce qu\'on voit en premier, ce qui vient ensuite, et où se trouve le bouton qui compte.','التوجه البصري والبنية: ما يُرى أولا وما يأتي بعده وأين الزر المهم.','Visual direction and structure: what is seen first, what follows, and where the key button sits.'],
['Direction artistique','الإدارة الفنية','Art direction'],['Maquettes ordinateur et mobile','نماذج للحاسوب والهاتف','Desktop and mobile mockups'],['Choix typographiques et palette','الخطوط والألوان','Type and colour palette'],['Textes rédigés avec vous','نصوص نكتبها معك','Copy written with you'],
['Développement','التطوير','Development'],['Le site fonctionnel, écrit à la main, rapide à charger et simple à héberger.','موقع يشتغل، مبرمج يدويا، سريع وسهل الاستضافة.','A working site, hand-written, fast to load and easy to host.'],
['Intégration sur mesure','برمجة على المقاس','Custom build'],['Adapté mobile, tablette, ordinateur','متوافق مع الهاتف واللوحة والحاسوب','Mobile, tablet and desktop'],['Formulaire ou contact WhatsApp','استمارة أو واتساب','Form or WhatsApp contact'],['Mise en ligne et vérifications','النشر والمراجعة','Launch and checks'],
['Refonte','إعادة التصميم','Redesign'],["Un site existant qui ne tient plus : trop lent, illisible sur téléphone, ou qui ne ressemble plus à l'activité.",'موقع لم يعد يصلح: بطيء أو غير واضح على الهاتف أو لا يشبه نشاطك.','A site that no longer works: slow, unreadable on phones, or no longer like the business.'],
["Analyse de l'existant",'تحليل الموقع الحالي','Audit of the current site'],['Nouvelle structure et nouveau design','بنية وتصميم جديدان','New structure and design'],['Reprise des contenus utiles','استرجاع المحتوى المفيد','Keeping useful content'],['Redirections pour ne rien perdre','تحويل الروابط بلا ضياع','Redirects so nothing is lost'],
['Identité et motion','الهوية والحركة','Identity and motion'],['Logo, charte et habillage animé, quand la marque doit être posée avant le site.','شعار وميثاق بصري وحركة، حين يجب بناء العلامة قبل الموقع.','Logo, guidelines and motion, when the brand comes before the site.'],
['Logo et déclinaisons','الشعار ومشتقاته','Logo and variants'],['Charte graphique','الميثاق البصري','Brand guidelines'],['Gabarits réseaux sociaux','قوالب التواصل الاجتماعي','Social media templates'],['Animation de logo','تحريك الشعار','Logo animation'],
['Référencement de base','الأساس في محركات البحث','Basic SEO'],['Les fondations techniques pour que le site soit lisible par Google. Nous ne garantissons aucune position : personne ne le peut.','الأسس التقنية ليقرأ Google موقعك. لا نضمن أي ترتيب: لا أحد يستطيع.','Technical foundations so Google can read the site. We guarantee no ranking: nobody can.'],
['Titres et descriptions','العناوين والأوصاف','Titles and descriptions'],['Structure et URLs','البنية والروابط','Structure and URLs'],['Textes alternatifs des images','نصوص بديلة للصور','Image alt texts'],['Performance et vitesse','السرعة والأداء','Performance and speed'],
['Suivi','المتابعة','Support'],['Après la mise en ligne, les modifications et les corrections, à la demande ou au forfait.','بعد النشر: تعديلات وتصحيحات عند الطلب أو باشتراك.','After launch: changes and fixes, on demand or on a plan.'],
['Modifications de contenu','تعديل المحتوى','Content changes'],['Corrections et ajustements','تصحيحات','Fixes and tweaks'],['Ajout de pages ou de sections','إضافة صفحات أو أقسام','New pages or sections'],['Assistance par WhatsApp ou e-mail','مساعدة بواتساب أو الإيميل','Help by WhatsApp or email'],
['Six étapes. Vous savez à chaque moment où en est le projet et ce qu\'on attend de vous.','ست مراحل. تعرف دائما أين وصل المشروع وما المطلوب منك.','Six steps. You always know where the project stands and what we need from you.'],
['Découverte','التعارف','Discovery'],['On parle de votre activité, de vos clients et de ce que le site doit provoquer.','نتحدث عن نشاطك وزبنائك وما يجب أن يحققه الموقع.','We talk about your business, your customers and what the site should achieve.'],
['Cadrage','التحديد','Scoping'],['Les pages, les contenus et les fonctions sont fixés par écrit, avec le devis.','الصفحات والمحتوى والوظائف مكتوبة مع عرض الثمن.','Pages, content and features put in writing, with the quote.'],
['Design','التصميم','Design'],['La direction visuelle, puis les maquettes des pages sur ordinateur et sur mobile.','التوجه البصري ثم نماذج الصفحات على الحاسوب والهاتف.','Visual direction, then page mockups for desktop and mobile.'],
['Le site est construit et vos contenus y sont intégrés.','نبني الموقع وندمج محتواك.','The site is built and your content added.'],
['Relecture','المراجعة','Review'],['Vous naviguez sur une version complète et nous faisons les ajustements prévus.','تتصفح نسخة كاملة ونقوم بالتعديلات.','You browse a full version and we make the agreed tweaks.'],
['Mise en ligne','النشر','Launch'],['Publication, vérifications finales, et vous repartez avec vos accès.','النشر والمراجعة الأخيرة وتتسلم حساباتك.','Publishing, final checks, and you leave with your access.'],
['Les délais dépendent du périmètre et de la rapidité avec laquelle vos contenus nous parviennent. Ils sont indiqués dans le devis, pas avant.','الآجال حسب حجم المشروع وسرعة توصلنا بالمحتوى، وتُحدد في عرض الثمن.','Timelines depend on scope and how fast your content reaches us. They are stated in the quote.'],
['Questions','أسئلة','Questions'],
['Combien coûte un site ?','كم ثمن الموقع؟','How much does a site cost?'],["Cela dépend du nombre de pages et des fonctions. Nous établissons un devis écrit après un premier échange, avec le périmètre exact. Aucun travail ne commence avant que vous l'ayez validé.",'حسب عدد الصفحات والوظائف. نرسل عرض ثمن مكتوبا بعد أول حديث، ولا نبدأ قبل موافقتك.','It depends on pages and features. We send a written quote after a first talk; no work starts before you approve it.'],
["Le nom de domaine et l'hébergement sont-ils inclus ?",'هل النطاق والاستضافة مشمولان؟','Are domain and hosting included?'],['Ils sont pris au nom de votre entreprise et payés par vous : le site et son adresse restent votre propriété. Nous vous guidons pour l\'achat et nous nous occupons de la configuration technique.','يُشتريان باسم مقاولتك وتؤديهما أنت: الموقع وعنوانه ملكك. نرشدك في الشراء ونتكلف بالإعداد.','They are registered in your company name and paid by you, so they stay yours. We guide the purchase and handle setup.'],
['Le site fonctionnera-t-il sur téléphone ?','هل يشتغل الموقع على الهاتف؟','Will it work on phones?'],['Oui, et il est conçu en commençant par là. La plupart de vos visiteurs arriveront depuis un téléphone.','نعم، ونبدأ التصميم من الهاتف.','Yes, it is designed phone-first. Most visitors come from a phone.'],
['Pourrai-je modifier le contenu moi-même ?','هل أستطيع تعديل المحتوى بنفسي؟','Can I edit the content myself?'],['Cela se décide au cadrage. Un site simple se modifie en nous écrivant. Si vous voulez la main sur les textes et les photos, nous prévoyons une interface d\'administration, ce qui change le périmètre et le prix.','نقرر ذلك في البداية. الموقع البسيط يعدل بمراسلتنا، وإن أردت التحكم نضيف لوحة إدارة بثمن إضافي.','Decided at scoping. A simple site is edited by writing to us; an admin panel changes scope and price.'],
['Comment se passe le paiement ?','كيف يتم الأداء؟','How does payment work?'],['Un acompte à la commande et le solde à la livraison, les montants étant fixés dans le devis.','دفعة عند الطلب والباقي عند التسليم.','A deposit on order and the balance on delivery.'],
['Proposez-vous un suivi après la mise en ligne ?','هل هناك متابعة بعد النشر؟','Do you offer support after launch?'],['Oui, à la demande ou au forfait mensuel. Sans suivi, le site continue de fonctionner : vous n\'êtes pas lié.','نعم، عند الطلب أو شهريا. بدونها يبقى الموقع شغالا.','Yes, on demand or monthly. Without it the site keeps working.'],
['Que faut-il nous fournir pour commencer ?','ماذا يجب أن أقدم للبداية؟','What do you need to start?'],['Votre logo si vous en avez un, vos photos, vos textes ou vos notes, vos horaires et vos coordonnées. Si certains éléments manquent, nous en parlons : la rédaction et les photos peuvent entrer dans le projet.','الشعار إن وجد، صورك ونصوصك وأوقاتك ومعلومات الاتصال. ما ينقص نضيفه للمشروع.','Your logo if any, photos, text or notes, hours and contact details. What is missing can be part of the project.'],
['Garantissez-vous la première place sur Google ?','هل تضمنون المرتبة الأولى في Google؟','Do you guarantee first place on Google?'],['Non, et personne ne devrait le faire. Nous posons les fondations techniques correctement, ce qui est la part réellement maîtrisable.','لا، ولا ينبغي لأحد ذلك. نضع الأسس التقنية الصحيحة.','No, and nobody should. We get the technical foundations right.'],
['Dites-nous en deux lignes ce que vous faites et ce qui vous manque. Nous répondons sous 24 heures ouvrées, avec des questions ou une proposition de rendez-vous.','قل لنا في سطرين ماذا تعمل وماذا ينقصك. نجيب خلال 24 ساعة عمل.','Tell us in two lines what you do and what you lack. We reply within one working day.'],
['E-mail','الإيميل','Email'],['Ville','المدينة','City'],['Casablanca, Maroc','الدار البيضاء، المغرب','Casablanca, Morocco'],['Votre nom','الاسم','Your name'],['Prénom et nom','الاسم الكامل','Full name'],['Téléphone','الهاتف','Phone'],['(facultatif)','(اختياري)','(optional)'],['vous@exemple.ma','you@example.ma','you@example.ma'],
['Votre activité','نشاطك','Your business'],['Café, cabinet, boutique…','مقهى، عيادة، محل…','Café, clinic, shop…'],["Ce qu'il vous faut",'ماذا تحتاج','What you need'],['Un nouveau site','موقع جديد','A new website'],['Refondre un site existant','تجديد موقع','Redesign a site'],['Une page pour une offre','صفحة لعرض','A page for an offer'],['Une boutique en ligne','متجر إلكتروني','An online shop'],['Identité ou logo','هوية أو شعار','Identity or logo'],['Je ne sais pas encore','لا أعرف بعد','Not sure yet'],
['Votre projet','مشروعك','Your project'],["Ce que vous faites, ce que le site doit apporter, et ce qui vous gêne aujourd'hui.",'ماذا تعمل، وماذا تنتظر من الموقع، وما يزعجك اليوم.','What you do, what the site should bring, and what bothers you today.'],['Société','الشركة','Company'],['Envoyer la demande','أرسل الطلب','Send request'],
['Nous répondons sous 24 heures ouvrées. Vous préférez écrire vous-même ?','نجيب خلال 24 ساعة عمل. تفضل الكتابة بنفسك؟','We reply within one working day. Prefer to write yourself?'],['Par e-mail','بالإيميل','By email'],
['Indiquez votre nom.','اكتب اسمك.','Please enter your name.'],['Numéro marocain à 10 chiffres, par exemple 06 12 34 56 78.','رقم مغربي من 10 أرقام، مثلا 06 12 34 56 78.','Moroccan number, 10 digits, e.g. 06 12 34 56 78.'],['Cette adresse e-mail ne semble pas valide.','البريد غير صحيح.','This email looks invalid.'],['Indiquez votre activité.','اكتب نشاطك.','Please enter your business.'],['Décrivez votre projet en une phrase au moins.','صف مشروعك بجملة على الأقل.','Describe your project in at least one sentence.'],
['Envoi…','جاري الإرسال…','Sending…'],['Un instant.','لحظة.','One moment.'],["C'est reçu.",'توصلنا بطلبك.','Received.'],["L'envoi n'a pas abouti.",'لم يتم الإرسال.','Sending failed.'],['Envoyez votre demande sur WhatsApp','أرسل طلبك بواتساب','Send it on WhatsApp'],
["Les projets présentés sur cette page sont des démonstrations et des travaux internes au studio ; aucun n'est un client réel, et le Cabinet Amandier est un établissement fictif. Ce site n'utilise ni cookie ni outil de mesure d'audience. Les informations que vous saisissez dans le formulaire sont transmises au studio, qui les conserve dans sa feuille de suivi pour traiter votre demande, et nulle part ailleurs. Écrivez à contact.qasrstudio@gmail.com pour les consulter, les corriger ou les faire supprimer.",'المشاريع المعروضة نسخ تجريبية وليست زبناء حقيقيين. لا يستعمل الموقع كوكيز ولا أدوات قياس. معلومات الاستمارة تصل إلى الاستوديو ويحتفظ بها لمعالجة طلبك فقط. راسلنا على contact.qasrstudio@gmail.com للاطلاع عليها أو تصحيحها أو حذفها.','The projects shown are demos, not real clients. This site uses no cookies or analytics. Form data goes to the studio and is kept only to handle your request. Write to contact.qasrstudio@gmail.com to view, correct or delete it.']
];

const i = LANG === 'ar' ? 1 : 2;
document.documentElement.lang = LANG;
const nettoyer = s => s.replace(/\s+/g, ' ').trim();
const dico = new Map();
if (LANG !== 'fr') {
  T.forEach(x => dico.set(nettoyer(x[0]), x[i]));
  /* noms des métiers et titres des démos */
  SECTEURS.forEach(s => { const t = traduire(s); dico.set(s.label, t.label); s.v.forEach((v, k) => dico.set(v.titre, t.v[k].titre)); });
}

function texte(n) {
  const k = nettoyer(n.nodeValue), t = k && dico.get(k);
  if (t && t !== k) n.nodeValue = n.nodeValue.replace(/^(\s*)[\s\S]*?(\s*)$/, (m, a, b) => a + t + b);
}
function parcourir(racine) {
  if (racine.nodeType === 3) return texte(racine);
  if (racine.nodeType !== 1 || /^(SCRIPT|STYLE|SVG)$/i.test(racine.tagName)) return;
  for (const a of ['placeholder', 'aria-label']) { const t = dico.get(nettoyer(racine.getAttribute(a) || '')); if (t) racine.setAttribute(a, t); }
  racine.childNodes.forEach(parcourir);
}

if (LANG !== 'fr') {
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  /* phrases coupées par des balises */
  const h1 = document.querySelector('.hero h1'), en = document.querySelector('.enonce');
  if (h1) h1.innerHTML = LANG === 'ar' ? 'موقع بمستوى<br><em>ما تصنعه</em>.' : 'A website worthy<br>of <em>what you do</em>.';
  if (en) en.innerHTML = LANG === 'ar' ? 'أغلب المحلات المتقنة حضورها على الإنترنت لا يشبهها: صفحة اجتماعية ورقم وثلاث صور. نحن نعمل العكس. <em>يجب أن يكون الموقع بمستوى المحل.</em>' : 'Most well-run shops have an online presence that does not look like them: a social page, a number, three photos. We do the opposite. <em>The site should match the place.</em>';
  parcourir(document.body);
  new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(parcourir))).observe(document.body, { childList: true, subtree: true });
}

/* bouton de langue dans l'en-tête */
const s = document.createElement('style');
s.textContent = `.langues{display:flex;gap:2px;border:1px solid var(--trait-fort);border-radius:999px;padding:3px;flex:none}
.langues button{border:0;background:transparent;color:var(--ivoire);border-radius:999px;padding:8px 10px;min-width:32px;font:600 12px system-ui,'Segoe UI',sans-serif;cursor:pointer}
.langues button[aria-pressed=true]{background:var(--or);color:var(--noir)}
html[lang=ar] body,html[lang=ar] h1,html[lang=ar] h2,html[lang=ar] h3,html[lang=ar] nav,html[lang=ar] button,html[lang=ar] .bouton,html[lang=ar] input,html[lang=ar] select,html[lang=ar] textarea{font-family:'Segoe UI',Tahoma,system-ui,sans-serif!important;letter-spacing:0!important}
html[lang=ar] em{font-style:normal}
html[lang=ar] .piege,html[lang=ar] .saut:not(:focus){position:absolute!important;left:auto!important;right:0!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
html[lang=ar] body{overflow-x:clip}
@media(max-width:760px){header .bouton{display:none}}`;
document.head.appendChild(s);
const entete = document.getElementById('entete');
entete.insertBefore(selecteur(), entete.querySelector('.bouton'));
