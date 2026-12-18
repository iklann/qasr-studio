/* Contenu des 30 démonstrations : 10 secteurs × 3 variantes.
   Tout est fictif : noms, adresses, numéros, prix. Aucun établissement réel. */

export const SECTEURS = [
{
  id: 'restaurant', label: 'Restaurant', scene: 'restaurant', fixe: { a: '#c9683c' }, hues: [18, 78, 188],
  cta: 'Réserver une table', carte: 'La carte', carteSous: 'Quelques plats de la saison',
  points: [['Cuisine maison', 'Tout est préparé sur place, du pain aux pâtisseries.'], ['Produits du marché', 'Légumes et viandes choisis chaque matin chez les mêmes producteurs.'], ['Salle et terrasse', 'Un repas en famille, entre amis, ou un déjeuner d\u2019affaires.']],
  items: [['Tajine d\u2019agneau aux pruneaux', 'Amandes grillées, graines de sésame, pain du four.', '95 DH'], ['Couscous du vendredi', 'Sept légumes, semoule roulée à la main.', '80 DH'], ['Pastilla au poulet', 'Feuilletée, cannelle et sucre glace.', '70 DH'], ['Salade marocaine', 'Tomates, concombre, coriandre, huile d\u2019olive.', '35 DH']],
  infos: [['Horaires', 'Tous les jours, 12 h – 15 h et 19 h – 23 h'], ['Adresse', 'Quartier Maarif, Casablanca'], ['Téléphone', '05 00 00 00 00 (numéro fictif)']],
  champ: ['Date et heure souhaitées', 'Samedi soir, 20 h 30'], choix: ['Convives', ['2 personnes', '3 personnes', '4 personnes', '5 à 8 personnes']],
  v: [
    { nom: 'Dar Zitouna', titre: 'La table de la maison, au cœur de la ville.', about: 'Une cuisine marocaine de tous les jours, faite lentement. Le tajine mijote depuis le matin, le pain sort du four à midi, et la table du fond est toujours gardée pour les familles.' },
    { nom: 'Safran & Sel', titre: 'Le dîner qu\u2019on n\u2019oublie pas.', about: 'Le soir, la salle s\u2019éclaire à la bougie. Une carte courte, des cuissons précises et des vins choisis pour accompagner les épices sans les écraser.' },
    { nom: 'Le Petit Tajine', titre: 'Simple, généreux, et toujours chaud.', about: 'Un restaurant de quartier où l\u2019on vient pour le plat du jour et où l\u2019on reste pour le thé. Les prix sont doux, les assiettes bien remplies.' }
  ]
},
{
  id: 'cafe', label: 'Café', scene: 'cafe', fixe: { c: '#4a2c1a', d: '#d8b48c' }, hues: [28, 152, 340],
  cta: 'Réserver une table', carte: 'Nos boissons', carteSous: 'Du grain à la tasse',
  points: [['Café de spécialité', 'Torréfié en petites quantités, moulu à la commande.'], ['Douceurs du jour', 'Viennoiseries et gâteaux livrés chaque matin.'], ['Wifi et prises', 'Pour travailler tranquillement, ou ne rien faire du tout.']],
  items: [['Espresso', 'Court, intense, crème épaisse.', '16 DH'], ['Flat white', 'Double espresso, lait micro-moussé.', '28 DH'], ['Café glacé vanille', 'Infusé à froid pendant 12 heures.', '30 DH'], ['Thé à la menthe', 'Théière pour deux, menthe fraîche.', '25 DH']],
  infos: [['Horaires', 'Du lundi au dimanche, 7 h 30 – 22 h'], ['Adresse', 'Quartier Gauthier, Casablanca'], ['Téléphone', '05 00 00 00 00 (numéro fictif)']],
  champ: ['Jour et heure', 'Demain, 10 h'], choix: ['Personnes', ['1 personne', '2 personnes', '3 à 4 personnes', 'Groupe']],
  v: [
    { nom: 'Grain & Lumière', titre: 'Le café qui ralentit la journée.', about: 'Un lieu clair, des tables en bois et de grandes fenêtres. On y vient pour un espresso au comptoir ou pour passer l\u2019après-midi avec un livre.' },
    { nom: 'Kahwa Noir', titre: 'Du café, rien que du café.', about: 'Peu de choses à la carte, mais bien faites. Trois origines en rotation, une machine réglée chaque matin et un barista qui vous explique ce que vous buvez.' },
    { nom: 'La Petite Tasse', titre: 'Votre pause, comme chez vous.', about: 'Un salon de thé et de café doux, avec des fauteuils profonds, des gâteaux faits maison et une terrasse protégée du vent.' }
  ]
},
{
  id: 'patisserie', label: 'Pâtisserie', scene: 'patisserie', hues: [340, 160, 270],
  cta: 'Commander un gâteau', carte: 'Nos créations', carteSous: 'Faites le matin, vendues le jour même',
  points: [['Faits chaque jour', 'Rien n\u2019est gardé d\u2019un jour sur l\u2019autre.'], ['Sur commande', 'Anniversaires, mariages, fêtes : dessinés avec vous.'], ['Ingrédients choisis', 'Beurre, chocolat et fruits sélectionnés un par un.']],
  items: [['Gâteau signature', 'Trois étages, crème légère et fruits rouges.', 'dès 320 DH'], ['Assortiment de macarons', 'Boîte de douze, saveurs de la saison.', '140 DH'], ['Tarte au citron meringuée', 'Pâte sablée, crème acidulée.', '38 DH'], ['Cornes de gazelle', 'Amande et eau de fleur d\u2019oranger, la douzaine.', '90 DH']],
  infos: [['Horaires', 'Tous les jours, 8 h – 21 h'], ['Adresse', 'Quartier Racine, Casablanca'], ['Téléphone', '05 00 00 00 00 (numéro fictif)']],
  champ: ['Date de l\u2019événement', 'Samedi 14 du mois prochain'], choix: ['Nombre de parts', ['6 à 8 parts', '10 à 15 parts', '20 à 30 parts', 'Plus de 30 parts']],
  v: [
    { nom: 'Maison Rose', titre: 'Des gâteaux qui font des souvenirs.', about: 'Une petite pâtisserie de quartier où chaque gâteau est monté à la main. On vient pour un anniversaire, on revient pour les cornes de gazelle.' },
    { nom: 'Atelier Sucre', titre: 'La pâtisserie, à l\u2019échelle d\u2019un atelier.', about: 'Une vitrine courte et changeante. Des textures précises, peu de sucre, beaucoup de goût. Les pièces montées se commandent une semaine à l\u2019avance.' },
    { nom: 'Macaron & Co', titre: 'Petits formats, grandes envies.', about: 'Macarons, mini-tartes et verrines, à emporter ou à offrir. Les coffrets se personnalisent aux couleurs de votre événement.' }
  ]
},
{
  id: 'coiffure', label: 'Salon de coiffure', scene: 'coiffure', hues: [300, 38, 176],
  cta: 'Prendre rendez-vous', carte: 'Nos prestations', carteSous: 'Tarifs indicatifs, devis sur place pour les colorations',
  points: [['Sur rendez-vous', 'Pas d\u2019attente : votre créneau est le vôtre.'], ['Produits professionnels', 'Soins adaptés à la nature de vos cheveux.'], ['Conseil avant tout', 'On discute de ce que vous voulez avant de couper.']],
  items: [['Coupe et brushing', 'Diagnostic, shampooing, coupe, coiffage.', '180 DH'], ['Coloration', 'Racines ou longueurs, avec soin.', 'dès 300 DH'], ['Balayage', 'Lumière naturelle, tenue durable.', 'dès 600 DH'], ['Soin profond', 'Masque protéiné, massage du cuir chevelu.', '150 DH']],
  infos: [['Horaires', 'Du mardi au dimanche, 10 h – 20 h'], ['Adresse', 'Quartier Bourgogne, Casablanca'], ['Téléphone', '05 00 00 00 00 (numéro fictif)']],
  champ: ['Jour et heure souhaités', 'Jeudi après-midi'], choix: ['Prestation', ['Coupe et brushing', 'Coloration', 'Balayage', 'Soin profond']],
  v: [
    { nom: 'Atelier Lila', titre: 'Votre style, sans artifice.', about: 'Un salon calme à quatre fauteuils. On prend le temps d\u2019écouter, de regarder vos cheveux, puis de proposer une coupe qui vous ressemble et se coiffe seule.' },
    { nom: 'Ciseaux d\u2019Or', titre: 'L\u2019art de la coupe, à la main.', about: 'Une adresse pour celles et ceux qui veulent une coupe précise. Chaque rendez-vous commence par un diagnostic et se termine par des conseils pour la maison.' },
    { nom: 'Studio Hayat', titre: 'Un moment pour vous, vraiment.', about: 'Couleur, soin et coiffage dans un cadre clair. Les rendez-vous sont espacés pour que personne ne soit pressé.' }
  ]
},
{
  id: 'voiture', credits: 'Modèles 3D (licence CC BY 4.0, Sketchfab) : BMW 7 Series G70 par DEMON_SCARY1235, Audi A8 par everhard, Mercedes G63 AMG par Black Snow. Photos de l’intérieur Audi A8 : Damian B Oh et Vauxford, Wikimedia Commons, CC BY-SA 4.0.', label: 'Location de voitures', scene: 'voiture', hues: [214, 6, 168],
  cta: 'Demander un devis', carte: 'Notre flotte', carteSous: 'Prix par jour, kilométrage et assurance détaillés au devis',
  points: [['Voitures récentes', 'Entretenues et contrôlées avant chaque départ.'], ['Prise en charge', 'Aéroport, gare ou adresse de votre choix.'], ['Tarifs clairs', 'Le prix annoncé est celui que vous payez.']],
  items: [['Dacia Duster', 'SUV économe, famille et routes de montagne.', 'dès 400 DH / jour'], ['Volkswagen Golf', 'Compacte confortable pour la ville et la route.', 'dès 450 DH / jour'], ['Audi A8', 'Grande berline de prestige, avec ou sans chauffeur.', 'dès 1 500 DH / jour'], ['Mercedes Classe G', 'Le tout-terrain de luxe pour les grandes occasions.', 'dès 2 500 DH / jour']],
  infos: [['Horaires', 'Tous les jours, 8 h – 20 h'], ['Adresse', 'Près de la gare Casa-Voyageurs, Casablanca'], ['Téléphone', '05 00 00 00 00 (numéro fictif)']],
  champ: ['Dates de location', 'Du 12 au 16, prise à l\u2019aéroport'], choix: ['Véhicule', ['Dacia Duster', 'Volkswagen Golf', 'Audi A8', 'Mercedes Classe G', 'BMW Série 7']],
  v: [
    { nom: 'Route Libre', titre: 'La bonne voiture, au bon prix.', about: 'Des voitures simples, propres et bien entretenues pour se déplacer à Casablanca ou partir sur la route de Marrakech.' },
    { nom: 'Atlas Prestige', titre: 'Arrivez comme il se doit.', about: 'Une flotte haut de gamme pour vos déplacements professionnels, vos mariages et vos séjours. Chauffeur disponible sur demande.' },
    { nom: 'Casa Drive', titre: 'Réservez en deux minutes.', about: 'Choisissez votre catégorie, indiquez vos dates, recevez un devis. Livraison de la voiture à l\u2019aéroport, à la gare ou à votre hôtel.' }
  ]
},
{
  id: 'dentaire', label: 'Cabinet dentaire', scene: 'dentaire', fixe: { a: '#f6f2ea', b: '#e6d9bf' }, hues: [186, 206, 158],
  cta: 'Prendre rendez-vous', carte: 'Nos soins', carteSous: 'Le détail du traitement et son coût sont donnés lors de la consultation',
  points: [['Consultation claire', 'On vous explique ce qu\u2019on voit, avant de proposer quoi que ce soit.'], ['Soins sans douleur', 'Anesthésie soignée, gestes doux, pauses à la demande.'], ['Matériel stérilisé', 'Protocoles d\u2019hygiène stricts à chaque patient.']],
  items: [['Consultation et bilan', 'Examen complet, radio si nécessaire.', 'dès 200 DH'], ['Détartrage', 'Nettoyage et polissage.', 'dès 300 DH'], ['Soin de carie', 'Réparation de la dent, esthétique.', 'dès 350 DH'], ['Blanchiment', 'Séance au cabinet, résultat visible.', 'sur devis']],
  infos: [['Horaires', 'Du lundi au samedi, 9 h – 18 h'], ['Adresse', 'Quartier Gauthier, Casablanca'], ['Téléphone', '05 00 00 00 00 (numéro fictif)']],
  champ: ['Jour et heure souhaités', 'Mardi matin'], choix: ['Motif', ['Contrôle', 'Douleur', 'Détartrage', 'Esthétique']],
  v: [
    { nom: 'Cabinet Azur', titre: 'Un sourire soigné, sans appréhension.', about: 'Un cabinet lumineux où l\u2019on prend le temps. Le praticien vous présente les options, les durées et les coûts avant chaque soin.' },
    { nom: 'Dentisterie Atlas', titre: 'Des soins précis, des explications simples.', about: 'Équipe de trois praticiens. Les rendez-vous sont planifiés pour limiter l\u2019attente, et les urgences passent le jour même quand c\u2019est possible.' },
    { nom: 'Clinique Menthe', titre: 'La dentisterie qui rassure les enfants aussi.', about: 'Un lieu pensé pour les familles : salle d\u2019attente claire, gestes expliqués avec des mots simples, et un coin dessin pour les petits.' }
  ]
},
{
  id: 'sport', label: 'Salle de sport', scene: 'sport', hues: [20, 88, 262],
  cta: 'Essayer gratuitement', carte: 'Nos formules', carteSous: 'Sans engagement de durée sur la formule mensuelle',
  points: [['Coachs diplômés', 'Un programme adapté à votre niveau, pas un programme copié.'], ['Matériel entretenu', 'Machines nettoyées et vérifiées chaque jour.'], ['Cours collectifs', 'Cardio, renforcement, souplesse : toute la semaine.']],
  items: [['Séance d\u2019essai', 'Visite, bilan et première séance offerte.', 'gratuit'], ['Mensuel', 'Accès libre à la salle.', '300 DH / mois'], ['Trimestriel', 'Salle et cours collectifs.', '750 DH'], ['Coaching personnel', 'Séance individuelle, programme suivi.', '250 DH / séance']],
  infos: [['Horaires', 'Du lundi au samedi, 6 h – 22 h · dimanche 9 h – 14 h'], ['Adresse', 'Quartier Californie, Casablanca'], ['Téléphone', '05 00 00 00 00 (numéro fictif)']],
  champ: ['Jour souhaité pour l\u2019essai', 'Lundi à 18 h'], choix: ['Objectif', ['Perdre du poids', 'Prendre du muscle', 'Se remettre en forme', 'Préparer une compétition']],
  v: [
    { nom: 'Élan Fitness', titre: 'Bougez, à votre rythme.', about: 'Une salle de taille humaine, claire et propre. Les nouveaux sont accompagnés dès la première séance et personne ne se sent perdu.' },
    { nom: 'Iron Atlas', titre: 'Construisez-vous.', about: 'Un plateau de musculation complet, des racks, des haltères jusqu\u2019à 60 kg et des coachs qui connaissent la technique.' },
    { nom: 'Souffle Studio', titre: 'Le sport comme une habitude agréable.', about: 'Petits groupes, ambiance détendue, cours de cardio, pilates et renforcement. Ici, on vient pour durer.' }
  ]
},
{
  id: 'riad', label: 'Riad et hôtel', scene: 'riad', hues: [38, 178, 352],
  cta: 'Vérifier les disponibilités', carte: 'Les chambres', carteSous: 'Petit-déjeuner inclus, tarif par nuit pour deux personnes',
  points: [['Patio et fontaine', 'Un calme que l\u2019on n\u2019attend pas à deux pas de la médina.'], ['Petit-déjeuner maison', 'Msemen, miel, confitures et jus d\u2019orange pressé.'], ['Accueil personnel', 'Conseils, réservations et transferts organisés par l\u2019équipe.']],
  items: [['Chambre Jasmin', 'Lit double, salle de bain en zellige.', '900 DH'], ['Chambre Safran', 'Grand lit, coin salon, vue sur le patio.', '1 200 DH'], ['Suite Atlas', 'Deux pièces, terrasse privée.', '1 800 DH'], ['Dîner au riad', 'Menu du jour sur la terrasse.', '250 DH / personne']],
  infos: [['Réception', 'Ouverte tous les jours, 8 h – 22 h'], ['Adresse', 'Médina, Marrakech'], ['Téléphone', '05 00 00 00 00 (numéro fictif)']],
  champ: ['Dates du séjour', 'Du 3 au 6 mars'], choix: ['Voyageurs', ['2 adultes', '2 adultes et 1 enfant', '3 adultes', 'Groupe']],
  v: [
    { nom: 'Riad Yasmine', titre: 'Une maison dans la médina.', about: 'Six chambres autour d\u2019un patio planté d\u2019orangers. Le matin, le petit-déjeuner est servi près de la fontaine ; le soir, on monte sur la terrasse.' },
    { nom: 'Dar Safran', titre: 'Le calme, juste derrière la porte.', about: 'Un riad de charme décoré de zellige et de bois de cèdre. Chaque chambre a son nom, sa couleur et sa propre histoire.' },
    { nom: 'Hôtel Médina', titre: 'Votre base pour découvrir la ville.', about: 'Un hôtel confortable à cinq minutes à pied de la place principale. Climatisation, wifi, petit-déjeuner et conseils pour vos excursions.' }
  ]
},
{
  id: 'immobilier', label: 'Agence immobilière', scene: 'immobilier', hues: [210, 142, 26],
  cta: 'Estimer mon bien', carte: 'Biens à la une', carteSous: 'Exemples de présentation : aucun bien réel n\u2019est proposé ici',
  points: [['Estimation honnête', 'Basée sur les ventes réelles du quartier, pas sur l\u2019optimisme.'], ['Visites accompagnées', 'On vous prépare, on vous accompagne, on vous répond.'], ['Dossiers suivis', 'De l\u2019offre à la signature, un seul interlocuteur.']],
  items: [['Appartement 3 pièces', '98 m², lumineux, ascenseur, parking.', '1 450 000 DH'], ['Villa avec jardin', '320 m², quatre chambres, piscine.', '4 900 000 DH'], ['Studio meublé', '38 m², idéal investissement.', '4 800 DH / mois'], ['Local commercial', '60 m², angle de rue passante.', '12 000 DH / mois']],
  infos: [['Horaires', 'Du lundi au samedi, 9 h – 18 h'], ['Adresse', 'Boulevard principal, Rabat'], ['Téléphone', '05 00 00 00 00 (numéro fictif)']],
  champ: ['Votre projet', 'Vendre un appartement à Agdal'], choix: ['Type de demande', ['Vendre', 'Acheter', 'Louer', 'Estimer']],
  v: [
    { nom: 'Clé du Quartier', titre: 'On connaît la rue, pas seulement le bien.', about: 'Une agence de proximité spécialisée dans quelques quartiers. Nous visitons chaque bien avant de le présenter et vous disons franchement ce qu\u2019il vaut.' },
    { nom: 'Atlas Immo', titre: 'Acheter, vendre, louer, sans stress.', about: 'Une équipe de quatre conseillers, des annonces vérifiées et des visites groupées pour gagner du temps.' },
    { nom: 'Maison & Horizon', titre: 'Trouvez le lieu où vous voulez vivre.', about: 'Nous cherchons avec vous : budget, quartier, école, trajet. Vous ne visitez que ce qui correspond vraiment à votre liste.' }
  ]
},
{
  id: 'fleuriste', label: 'Fleuriste', scene: 'fleuriste', hues: [335, 8, 282],
  cta: 'Commander un bouquet', carte: 'Nos compositions', carteSous: 'Livraison possible à Casablanca, selon disponibilité',
  points: [['Fleurs du jour', 'Livrées chaque matin, choisies pour leur tenue.'], ['Compositions sur mesure', 'Dites-nous l\u2019occasion, on s\u2019occupe du reste.'], ['Livraison', 'Le jour même pour toute commande avant midi.']],
  items: [['Bouquet de saison', 'Un assortiment frais, emballé à la main.', 'dès 180 DH'], ['Roses', 'Douze tiges, longueur 50 cm.', '240 DH'], ['Composition en boîte', 'Fleurs fraîches en boîte ronde.', 'dès 350 DH'], ['Décoration d\u2019événement', 'Mariage, anniversaire, entreprise.', 'sur devis']],
  infos: [['Horaires', 'Du lundi au samedi, 9 h – 19 h'], ['Adresse', 'Quartier Anfa, Casablanca'], ['Téléphone', '05 00 00 00 00 (numéro fictif)']],
  champ: ['Occasion et date', 'Anniversaire, vendredi'], choix: ['Budget', ['Moins de 200 DH', '200 à 400 DH', '400 à 800 DH', 'Plus de 800 DH']],
  v: [
    { nom: 'Pétale', titre: 'Dire les choses avec des fleurs.', about: 'Une petite boutique qui sent bon dès la porte. Les bouquets sont faits devant vous, ou préparés à l\u2019avance sur commande.' },
    { nom: 'Atelier Bloom', titre: 'Des compositions pensées pour vous.', about: 'Un atelier floral spécialisé dans les mariages et les événements. Palette, forme, saison : tout se décide ensemble.' },
    { nom: 'Fleurs de Jasmin', titre: 'Le jardin, livré chez vous.', about: 'Bouquets et plantes d\u2019intérieur, livrés dans Casablanca. Chaque envoi est accompagné d\u2019un mot manuscrit.' }
  ]
}
];

/* Trois styles par secteur. Les teintes viennent du secteur ; le style
   fixe la lumière (clair, sombre, pastel), la typo et la mise en page. */
const hsl = (h, s, l) => {
  h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const x = v => Math.round(v * 255).toString(16).padStart(2, '0');
  return '#' + x(f(0)) + x(f(8)) + x(f(4));
};

export function theme(h, style) {
  if (style === 1) return {
    bg: hsl(h, 38, 96), bg2: hsl(h, 32, 91), ink: hsl(h, 32, 13), mute: hsl(h, 12, 36),
    acc: hsl(h, 56, 37), acc2: hsl(h + 22, 62, 55), line: hsl(h, 20, 82), onAcc: '#ffffff',
    scene: { a: hsl(h, 58, 56), b: hsl(h + 30, 42, 88), c: hsl(h - 8, 48, 24), d: hsl(h + 6, 72, 46), e: hsl(42, 52, 62) },
    fonts: ['Fraunces', 'DM Sans'], layout: 1
  };
  if (style === 2) return {
    bg: hsl(h, 30, 10), bg2: hsl(h, 26, 15), ink: hsl(h, 24, 93), mute: hsl(h, 14, 68),
    acc: hsl(h + 12, 64, 64), acc2: hsl(h - 22, 56, 56), line: hsl(h, 20, 24), onAcc: hsl(h, 40, 10),
    scene: { a: hsl(h + 4, 60, 58), b: hsl(h + 24, 38, 84), c: hsl(h - 6, 52, 28), d: hsl(h + 8, 74, 50), e: hsl(42, 58, 66) },
    fonts: ['Cormorant', 'Inter'], layout: 2
  };
  return {
    bg: hsl(h + 8, 66, 92), bg2: hsl(h + 8, 58, 86), ink: hsl(h, 38, 18), mute: hsl(h, 20, 36),
    acc: hsl(h + 26, 64, 50), acc2: hsl(h - 16, 70, 60), line: hsl(h + 8, 40, 76), onAcc: '#ffffff',
    scene: { a: hsl(h + 18, 62, 66), b: hsl(h - 14, 54, 86), c: hsl(h, 44, 30), d: hsl(h + 4, 78, 52), e: hsl(40, 60, 70) },
    fonts: ['Outfit', 'Outfit'], layout: 3
  };
}
