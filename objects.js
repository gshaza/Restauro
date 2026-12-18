// Restauro : catalogue des objets.
// Les images viennent de modèles 3D photoréalistes CC0 (Poly Haven, polyhaven.com),
// rendus en haute définition, recto et verso (voir assets/CREDITS.md).
(() => {
  const L = (id, model, name, era, tier, price, layers, chip, find, story) => ({ id, model, name, era, tier, price, layers, chip, find, story, hd: true });
  const O = [
    // ----- Le port -----
    L('lantern', 'Lantern_01', 'Lanterne tempête', 'Lanterne de quai, 1921', 0, 22, { dirt: 1, rust: .7 }, '#5a3a22', 'Une allumette de la Ferme des Grèves', "Elle éclairait le quai les nuits de retour de pêche. Elle a tenu toute la grande tempête de 1953."),
    L('oilcan', 'small_oil_can_01', 'Burette à huile', 'Atelier du port, 1950', 0, 18, { grease: 1, rust: .6 }, '#8a1e18', 'Un ticket de la station Le Floc\'h', "La burette du mécanicien du port. Pas un moteur de chalutier ne lui a échappé."),
    L('lifebuoy', 'lifebuoy', 'Bouée de sauvetage', 'Quai des Pêcheurs, 1962', 1, 60, { dirt: 1, chips: .7 }, '#c8301e', 'Une plaque : « Offerte par la Société de sauvetage »', "Elle a été lancée trois fois depuis le quai. Trois fois, elle a ramené quelqu'un."),
    L('compass', 'seadogs_compass', 'Boussole de marin', 'Compas de chalutier, 1948', 1, 70, { tarnish: 1, dirt: .7 }, '#6a4a22', 'Un cap noté au crayon : 270°, « le banc aux maquereaux »', "La boussole du chalutier Ar Mor. Le capitaine jurait qu'elle indiquait toujours le meilleur banc."),
    L('woodlantern', 'wooden_lantern_01', 'Lanterne de bois', 'Chapelle du port, 1905', 1, 55, { dust: 1, dirt: .6 }, '#6a4a2a', 'Un bout de cierge béni', "On la portait en tête de la procession des marins, chaque 15 août."),
    L('binocular', 'vintage_binocular', 'Jumelles marines', 'Capitainerie, 1939', 2, 120, { dust: .8, tarnish: .8, grease: .4 }, '#2a2a28', 'Des initiales gravées : Y. L. G.', "Depuis la capitainerie, on guettait avec elles les voiles qui rentraient avant l'orage."),
    L('megaphone', 'Megaphone_01', 'Mégaphone', 'Régates de Port-Marin, 1978', 2, 95, { dust: 1, grease: .5, chips: .5 }, '#c02a1e', 'Le programme des régates de 1978', "La voix des régates. Le départ se donnait avec, et les disputes à l'arrivée aussi."),
    // ----- La maison -----
    L('jug', 'jug_01', 'Pichet aux tulipes', 'Faïence de cuisine, 1960', 0, 16, { dust: 1, grease: .5 }, '#e8e2d8', 'Un bouchon marqué « Cidre Le Bihan »', "Le pichet du cidre de la ferme Le Bihan, qui passait de table en table pendant les moissons."),
    L('pot', 'pot_enamel_01', 'Faitout émaillé', 'Cuisine des Kervella, 1965', 0, 20, { grease: 1, dirt: .5 }, '#5a2a1a', 'La recette du far, écrite sous le couvercle', "Le faitout du far breton du dimanche. On le reconnaissait à ses flammes peintes."),
    L('milk', 'metal_jug', 'Pot à lait', 'Ferme des Grèves, 1930', 0, 24, { rust: 1, dirt: .6 }, '#c8ccc8', 'Une étiquette : « 12 litres, M. Le Bihan »', "Chaque matin, ce pot faisait le tour du village sur la charrette du laitier."),
    L('watering', 'watering_can_metal_01', 'Arrosoir en zinc', 'Jardin du presbytère, 1931', 0, 22, { dirt: 1, rust: .6 }, '#a8acaa', 'Un sachet de graines de capucines', "L'arrosoir du curé, qui faisait pousser les plus belles capucines du village."),
    L('brasspot', 'brass_pot_01', 'Marmite en laiton', 'Dinanderie du port, 1910', 1, 65, { tarnish: 1, grease: .6 }, '#7a5a22', 'Des initiales gravées : J. & A.', "Un cadeau de mariage pour Jeanne et Antoine. Elle a nourri trois générations."),
    L('kettle', 'vintage_electric_kettle', 'Bouilloire chromée', 'Hôtel de la Plage, 1955', 1, 60, { grease: .8, tarnish: .8 }, '#b0b0aa', 'Un sachet de thé de 1955, encore fermé', "Elle chauffait l'eau du thé des estivants sur la terrasse de l'hôtel de la Plage."),
    L('mantel', 'mantel_clock_01', 'Pendule de cheminée', 'Salon des Morel, 1938', 2, 140, { dust: 1, grease: .4 }, '#4a2a1a', 'La clé de remontage, scotchée dessous', "Elle sonnait l'heure du dîner chez les Morel. Personne n'osait être en retard."),
    L('oillamp', 'vintage_oil_lamp', 'Lampe à pétrole', 'Maison du gardien de phare, 1912', 2, 130, { dust: .8, tarnish: .8, grease: .4 }, '#8a6a2a', 'Une mèche de rechange roulée dans du papier journal', "La lampe de chevet du gardien du phare, allumée chaque soir à la même heure que le grand feu."),
    // ----- Petits trésors -----
    L('glasses', 'round_spectacles', 'Lunettes rondes', 'Bureau du notaire, 1935', 0, 26, { dust: 1, grease: .6 }, '#3a3a38', 'Une ordonnance de l\'opticien de Quimper', "Les lunettes du notaire Morel. Il les posait sur son nez pour lire chaque testament."),
    L('loupe', 'magnifying_glass_01', 'Loupe', 'Bijouterie Le Goff, 1950', 1, 45, { dust: .8, grease: .8 }, '#2a2a28', 'Un minuscule diamant coincé dans le manche', "La loupe du bijoutier. Elle a vu passer toutes les alliances du village."),
    L('lighter', 'vintage_lighter', 'Briquet tempête', 'Poche d\'un marin, 1944', 1, 50, { tarnish: 1, grease: .5 }, '#5a4a3a', 'Une date gravée : 6 juin 1944', "Il a traversé la Manche dans la poche d'un marin de Port-Marin, et il marche encore."),
    L('vase', 'brass_vase_01', 'Vase en laiton', 'Autel de la chapelle, 1920', 2, 110, { tarnish: 1, dust: .5 }, '#8a6a22', 'Un brin de lavande séchée au fond', "Le vase de l'autel de la chapelle des marins, toujours fleuri le dimanche."),
    L('watch2', 'pocket_watch', 'Montre de gousset', 'Montre de chef de gare, 1912', 2, 150, { tarnish: 1, dust: .5 }, '#8a6a22', 'Une photo minuscule cachée dans le boîtier', "La montre du chef de gare. Le premier train partait quand elle le disait."),
    L('watch', 'vintage_pocket_watch', 'Montre ciselée', 'Cadeau de noces, 1898', 3, 280, { tarnish: 1, dust: .6, grease: .4 }, '#7a5a1a', 'Un mot gravé : « Pour toujours, A. »', "La plus belle montre du village. Elle ne quittait le gilet de son propriétaire que le dimanche."),
    // ----- Enfance -----
    L('duck', 'rubber_duck_toy', 'Canard en caoutchouc', 'Jouet de bain, 1970', 0, 12, { dirt: 1, dust: .5 }, '#e8b820', 'Un prénom écrit au feutre : « Lucien »', "Le compagnon de bain de Lucien. Il a fini au fond du port, puis il est revenu avec la marée."),
    L('gnome', 'garden_gnome', 'Nain de jardin', 'Jardin de Mamie Odette, 1975', 0, 20, { dirt: 1, chips: .7 }, '#2a8a3a', 'Une clé cachée sous son chapeau', "Mamie Odette cachait la clé de la maison sous son chapeau. Tout le village le savait."),
    L('elephant', 'carved_wooden_elephant', 'Éléphant sculpté', 'Rapporté d\'un voyage, 1958', 1, 55, { dust: 1, grease: .5 }, '#7a4a2a', 'Un billet de bateau Marseille – Port-Marin', "Rapporté d'Afrique par un matelot, il a trôné quarante ans sur le buffet."),
    L('ukulele', 'Ukulele_01', 'Ukulélé', 'Les Mouettes, 1963', 2, 120, { dust: 1, grease: .5 }, '#8a5a2a', 'Un médiator gravé « Les Mouettes »', "Le premier instrument du groupe Les Mouettes, qui a fait danser le port l'été 1963."),
    L('chest', 'treasure_chest', 'Coffre de marin', 'Coffre de bord, 1880', 3, 300, { dust: 1, dirt: .8, rust: .6 }, '#5a3a22', 'Une carte des Roches Noires, annotée à la main', "Le coffre de bord d'un capitaine au long cours. Les enfants du village juraient qu'il cachait un trésor."),
    // ----- Son et image -----
    L('cassette', 'cassette_player', 'Magnétophone', 'Radio Port-Marin, 1979', 1, 60, { dust: 1, grease: .5 }, '#9a9a96', 'Une cassette : « Interview du capitaine, 1979 »', "Le magnétophone du journaliste de Radio Port-Marin. Il enregistrait les histoires des anciens."),
    L('boombox', 'boombox', 'Radio-cassette', 'Bal de la plage, 1984', 1, 75, { dust: 1, grease: .6 }, '#2a2a28', 'Une compilation enregistrée à la radio', "Il a animé tous les bals de la plage pendant l'été 1984."),
    L('camera', 'Camera_01', 'Appareil photo', 'Télémètre, 1955', 2, 160, { dust: .8, tarnish: .7, grease: .5 }, '#2a2a28', 'Une pellicule jamais développée', "L'appareil de Simone, photographe du journal. La pellicule retrouvée montre le port en fête en 1956."),
    L('tv', 'Television_01', 'Téléviseur', 'Café du Port, 1981', 2, 170, { dust: 1, grease: .6 }, '#5a5a56', 'Le programme TV de la finale de 1982', "Tout le village s'entassait au Café du Port pour les matchs devant ce poste."),
    L('cine', 'vintage_video_camera', 'Caméra 8 mm', 'Films de famille, 1960', 3, 260, { dust: 1, tarnish: .7, grease: .4 }, '#4a5a3a', 'Une bobine : « Mariage de Jeanne, 1960 »', "Elle a filmé tous les mariages du village pendant vingt ans."),
    L('projector', 'filmstrip_projector_8mm', 'Projecteur 8 mm', 'Cinéma de la salle paroissiale, 1962', 3, 240, { dust: 1, grease: .6 }, '#e8e4da', 'Un billet du ciné-club : 1 franc', "Le jeudi soir, la salle paroissiale devenait un cinéma grâce à lui."),
    // ----- L'établi -----
    L('paintcan', 'can_rusted', 'Bidon de graisse', 'Chantier naval, 1950', 0, 14, { rust: 1, dirt: .7 }, '#8a4a1a', 'Un jeton du chantier naval', "Le bidon de graisse du chantier naval, retrouvé sous la cale numéro 2."),
    L('drill', 'vintage_hand_drill', 'Chignole', 'Menuiserie Kervella, 1925', 1, 50, { rust: .8, grease: .6 }, '#8a2a1a', 'Une mèche de 6 gravée « K »', "La chignole du menuisier. Toutes les portes du village sont passées entre ses mains."),
    L('plane', 'hand_plane_no4', 'Rabot', 'Chantier naval, 1930', 1, 55, { rust: 1, dirt: .6 }, '#5a3a22', 'Un copeau de chêne du Marie-Jeanne', "Ce rabot a dressé les bordés du Marie-Jeanne, le plus vieux bateau du port."),
    L('blowtorch', 'brass_blowtorch', 'Lampe à souder', 'Plomberie du port, 1935', 2, 120, { tarnish: 1, grease: .6, dirt: .4 }, '#6a4a22', 'Une facture de 1935 pour la gouttière de l\'église', "Le plombier soudait avec elle les gouttières de tout le village, même celles de l'église."),
    L('flashlight', 'vintage_flashlight', 'Lampe de poche', 'Garde du phare, 1960', 2, 110, { chips: .8, dirt: .6, rust: .4 }, '#b02a1e', 'Des piles de 1960, encore chargées', "La lampe du garde du phare pour ses rondes, par tous les temps."),
    L('multimeter', 'retro_multimeter', 'Multimètre', 'Atelier radio, 1970', 2, 100, { dust: 1, grease: .5 }, '#2a2a28', 'Un schéma de la radio du Café du Port', "Le multimètre du réparateur radio. Il a sauvé des dizaines de postes."),
    // ----- Le cabinet des curiosités -----
    L('whale', 'bronze_whale_statue', 'Baleine en bronze', 'Trophée des régates, 1950', 2, 150, { tarnish: 1, dust: .5 }, '#3a3a30', 'Une gravure : « Vainqueur, 1950 »', "Le trophée des régates de 1950, gagné par un bateau de Port-Marin."),
    L('horse', 'horse_statue_01', 'Cheval en porcelaine', 'Salon de la mairie, 1925', 3, 230, { dust: 1, grease: .6 }, '#e8e4dc', 'Une étiquette : « Manufacture de Quimper »', "Le cheval cabré du salon de la mairie. Il a vu passer tous les mariages."),
    L('microscope', 'vintage_microscope', 'Microscope', 'Cabinet du docteur, 1910', 3, 320, { tarnish: 1, dust: .7, grease: .4 }, '#6a5a2a', 'Une lame de verre : « Eau du port, 1910 »', "Le microscope du docteur du village, qui étudiait l'eau du port par curiosité."),
    L('register', 'CashRegister_01', 'Caisse enregistreuse', 'Épicerie du port, 1955', 3, 360, { dust: 1, grease: .7, rust: .5 }, '#d8d4cc', 'Une pièce de 1 franc coincée dans le tiroir', "La caisse de l'épicerie du port. Son « ding » s'entendait jusqu'au quai."),
    // ----- v14 : nouveaux objets -----
    L('wrench', 'adjustable_wrench', 'Clé à molette', 'Garage du port, 1948', 0, 16, { rust: 1, grease: .6 }, '#4a3a2a', 'Des initiales gravées : « R. L. F. »', "La clé du mécanicien Le Floc'h. Elle a serré tous les moteurs de chalutier du port."),
    L('hammer', 'cross_pein_hammer', 'Marteau de forgeron', 'Forge du village, 1900', 0, 18, { rust: 1, dirt: .6 }, '#5a3a22', 'Un clou de fer à cheval coincé dans le manche', "Le marteau de la forge. Il a ferré tous les chevaux de la ferme des Grèves."),
    L('plate', 'carved_wooden_plate', 'Plat sculpté', 'Cuisine de la ferme, 1920', 0, 14, { dust: 1, grease: .6 }, '#8a6a4a', 'Une gravure au dos : « Noël 1920 »', "Le plat des galettes du dimanche, sculpté à la main par le grand-père Le Bihan."),
    L('stoneware', 'ceramic_pot', 'Pot en grès', 'Cellier des Kervella, 1930', 0, 15, { dirt: 1, grease: .5 }, '#9a8a6a', 'Une étiquette : « Beurre salé, 1930 »', "Le pot du beurre salé. On le gardait au frais dans le cellier, sous un torchon humide."),
    L('mousetrap', 'mousetrap', 'Tapette à souris', 'Grenier de l\'épicerie, 1950', 0, 10, { dust: 1, dirt: .6 }, '#a89a7a', 'Un vieux morceau de fromage fossilisé', "L'épicier jurait qu'elle n'avait jamais rien attrapé. Les souris du grenier non plus."),
    L('oiltin', 'oil_tin', 'Bidon de pétrole', 'Phare de la Pointe, 1925', 0, 16, { rust: 1, dirt: .7 }, '#3a3a30', 'Un bon de livraison du phare', "Le pétrole de la grande lampe du phare arrivait dans ce bidon, par bateau, chaque mois."),
    L('brasspan', 'brass_pan_01', 'Bassine en cuivre', 'Confitures de Mamie Odette, 1935', 1, 55, { tarnish: 1, grease: .6 }, '#8a5a2a', 'Une recette de confiture de mûres', "Chaque été, toute la rue sentait la confiture de mûres de Mamie Odette."),
    L('dartboard', 'dartboard', 'Cible de fléchettes', 'Café du Port, 1972', 1, 45, { dust: 1, grease: .6 }, '#2a2a28', 'Une fléchette plantée dans le 20', "Le tournoi du vendredi soir au Café du Port. Le patron n'a jamais gagné."),
    L('jerrycan', 'metal_jerrycan', 'Jerrican', 'Station du port, 1950', 1, 40, { rust: .8, chips: .7, dirt: .5 }, '#a82a1e', 'Un ticket d\'essence à 1 franc', "Il a dépanné plus d'un pêcheur tombé en panne au large."),
    L('toolbox', 'metal_toolbox', 'Caisse à outils', 'Chantier naval, 1955', 1, 50, { rust: .8, chips: .7 }, '#6a8a7a', 'Un plan de bateau plié au fond', "La caisse du charpentier de marine. Elle a voyagé sur tous les chantiers de la côte."),
    L('ammo', 'ammo_box', 'Caisse métallique', 'Capitainerie, 1944', 1, 45, { rust: 1, chips: .5 }, '#4a4a2a', 'Des cartes postales du port, 1946', "Laissée en 1944, elle a servi ensuite à ranger les cartes postales de la capitainerie."),
    L('thermos', 'modified_thermos', 'Thermos de pêcheur', 'Chalutier Ar Mor, 1958', 1, 40, { chips: .8, dirt: .6 }, '#2a6a5a', 'Un reste de café... de 1958', "Le café chaud des nuits de pêche. Le capitaine ne partait jamais sans."),
    L('vase3', 'brass_vase_03', 'Vase ciselé', 'Salon des Morel, 1910', 2, 120, { tarnish: 1, dust: .5 }, '#7a4a1a', 'Un billet doux roulé à l\'intérieur', "Un cadeau de voyage, ramené d'Orient par un oncle marin."),
    L('vasebleu', 'antique_ceramic_vase_01', 'Vase bleu et blanc', 'Maison du capitaine, 1890', 2, 140, { dust: 1, grease: .5 }, '#d8dce8', 'Une étiquette : « Canton, 1889 »', "Rapporté de Chine par un capitaine au long cours. Il trônait dans l'entrée de sa maison."),
    L('signal', 'signal_flashlight', 'Lampe de signal', 'Sémaphore de la Pointe, 1950', 2, 110, { chips: .8, dust: .6 }, '#2a5a4a', 'Le code morse noté sur un papier', "Le guetteur du sémaphore envoyait avec elle des messages aux bateaux."),
    L('walkman', 'portable_cassette_player', 'Baladeur', 'Plage de Port-Marin, 1985', 2, 90, { dust: 1, grease: .5 }, '#a8b8c0', 'Une cassette « Été 85 »', "Le baladeur de Sophie. Il a passé tout l'été 1985 sur la plage."),
    L('sconce', 'industrial_wall_sconce', 'Applique de bistrot', 'Café du Port, 1930', 2, 100, { tarnish: .9, dust: .7 }, '#3a2a1a', 'Une ampoule d\'origine, qui marche encore', "Elle éclairait le comptoir du Café du Port depuis son ouverture."),
    L('chess', 'chess_set', 'Jeu d\'échecs', 'Club du jeudi, 1960', 2, 120, { dust: 1 }, '#4a4a48', 'Un roi de rechange en bois', "Le docteur et le curé y ont joué chaque jeudi pendant trente ans."),
    L('shark', 'bronze_shark_statue', 'Requin en bronze', 'Trophée de pêche, 1965', 3, 260, { tarnish: 1, dust: .6 }, '#3a4a4a', 'Une plaque : « Plus belle prise, 1965 »', "Le trophée du concours de pêche au gros. Le vrai poisson était beaucoup plus petit."),
    L('ray', 'bronze_ray_statue', 'Raie en bronze', 'Musée de la Marine, 1970', 3, 280, { tarnish: 1, dust: .6 }, '#3a4a4a', 'Le certificat du sculpteur', "Une raie de bronze offerte au village par un sculpteur tombé amoureux du port."),
    L('horsehead', 'horse_head', 'Tête de cheval', 'Haras de la Pointe, 1920', 3, 300, { tarnish: 1, dust: .7 }, '#4a3a2a', 'Le nom du cheval : « Tempête »', "En souvenir de Tempête, le cheval qui tirait la charrette du laitier."),
    L('lion', 'lion_head', 'Tête de lion', 'Mairie de Port-Marin, 1900', 3, 320, { tarnish: 1, dust: .7 }, '#3a3a2a', 'Une pièce glissée dans la gueule', "Il gardait l'entrée de la mairie. Les enfants lui mettaient une pièce dans la gueule pour porter chance."),
  ];
  const IMG = {};
  for (const o of O) for (const s of ['f', 'b']) { const im = new Image(); im.decoding = 'async'; im.src = `assets/obj/${o.model}_${s}.webp`; IMG[o.id + s] = im; }
  for (const o of O) {
    o.imgF = IMG[o.id + 'f']; o.imgB = IMG[o.id + 'b'];
    o.draw = c => c.drawImage(o.imgF, 0, 0, 512, 512);
    o.back = c => c.drawImage(o.imgB, 0, 0, 512, 512);
  }
  window.RESTAURO_OBJECTS = O;
  window.RESTAURO_READY = Promise.all(Object.values(IMG).map(im => im.decode ? im.decode().catch(() => {}) : new Promise(r => { im.onload = im.onerror = r; })));
})();
