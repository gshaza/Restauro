# Restauro

Jeu mobile de restauration d'objets anciens. Tu reprends l'atelier de **Port-Marin**, un village de bord de mer. Chaque objet que tu nettoies raconte l'histoire d'un habitant et cache parfois une trouvaille.

## Jouer

Le jeu tourne dans un navigateur, sans installation : ouvre `index.html` (ou sers le dossier avec `npx serve .`). Il est pensé pour un téléphone en mode portrait.

## Ce qu'il y a dedans

- **Atelier** : on frotte du doigt couche par couche (boue, poussière, graisse, rouille, peinture écaillée, ternissure), on zoome à deux doigts et on retourne l'objet pour nettoyer le verso. Les outils conseillés pour l'objet s'affichent en haut.
- **11 outils** : soufflette, brosse, mousse, spray d'eau, ponceuse, pinceau et chiffon, plus 4 outils pro à débloquer (karcher, aérographe, ponceuse orbitale, polisseuse), chacun améliorable sur 3 niveaux.
- **Brocante** : on achète des objets de 1 à 3 étoiles.
- **Commandes** : des clients du village paient mieux que le marché.
- **Musée** : une étagère par collection (9 collections, 34 objets) qu'on fait défiler, des bonus permanents et des visiteurs qui laissent des pourboires.
- **Réglages** : son, vibrations, recommencer la partie.
- **Progression** : le niveau d'atelier débloque les objets rares et les outils pro. La sauvegarde est automatique (localStorage).

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Écrans (menu, atelier, brocante, commandes, musée, outils) |
| `style.css` | Thème clair |
| `objects.js` | Les 34 objets dessinés en canvas (recto et verso), leurs histoires, trouvailles et saletés |
| `game.js` | Boucle de jeu : génération des saletés, outils, économie, musée, sauvegarde |

Tout est en JavaScript sans dépendance ni étape de build.

## Suite prévue

Sons enregistrés par outil et musique douce, 20 objets puis plus, des lieux du village qui rouvrent avec les collections, puis l'emballage Android avec Capacitor.

## Nouveautés v13

- Objets en HD : 42 objets photoréalistes (modèles 3D CC0 de Poly Haven, rendus recto et verso). Nouveau catalogue et 7 collections.
- Accueil et atelier : vraie photo d'atelier en fond, objets posés sur un vrai établi en bois.
- Outils simples : Plumeau, Brosse, Savon, Eau, Éponge, Pinceau, Chiffon, puis Jet d'eau, Ponceuse et Polisseuse. L'aérographe est retiré.
- Nettoyage un peu plus facile : un reste très pâle ne compte plus comme sale.
- Nouvelle sauvegarde (restauro-v4), car le catalogue d'objets a changé.
- Crédits : assets/CREDITS.md

## Nouveautés v7
- Accueil : la façade de l'atelier (enseigne, store, vitrine animée).
- Finition des objets : contour, volume et liseré de lumière.
- Un son par outil (moteurs, souffle, bulles, grincement).
- Arrivage du jour à la brocante, courrier du jour (série de 7 jours), carnet des trouvailles.
- Confettis en fin de restauration, compteur de pièces animé.
- Musée épuré : une collection à la fois, en onglets.

## Nouveautés v8
- Outils dessinés qui apparaissent sous le doigt et s'animent ; nouvelles icônes.
- Ambiance sonore d'atelier (horloge, mouettes), clics d'interface, jingle de fin.
- Interface plus soignée (barre du haut, cartes, transitions, fenêtres).
- Brocante : jamais deux fois le même objet, priorité aux objets jamais restaurés.
- 6 objets : boîte à biscuits, barre de bateau, machine à coudre, accordéon, téléviseur, lentille de phare ; 2 collections.

## Nouveautés v9
- Objets redessinés : pièce de 5 francs (voilier en relief, légende en arc), théière, cloche, voiture, robot ; grain de matière et ombre de contact sur tous.
- Nettoyage plus satisfaisant : éclats, étiquette « Rouille ✓ » à chaque saleté terminée, notes montantes par palier de propreté.
- Ponceuses et outils électriques : moteur doux, grain modulé, plus grave.
- 4 objets : arrosoir, lampe de bureau, locomotive, corne de brume.

## Nouveautés v10
- Accueil : l'établi la nuit sous une lampe d'atelier, une lanterne à moitié restaurée, titre sobre.
- Plus de phrases d'explication sous les onglets.
- Nettoyage plus exigeant, selon la rareté de l'objet (constante TOUGH dans game.js).

## Nouveautés v11
- Accueil : montre à gousset en laiton dessinée de façon réaliste (boîtier, chaîne, cadran émaillé, verre), à moitié patinée.
- Difficulté de nettoyage intermédiaire (TOUGH [.3, .26, .22, .19]).
- Passé 80 % d'une saleté, les restes brillent en doré et partent plus vite (pinceau 1,2x plus large, 1,5x plus efficace).

## Nouveautés v12
- Réglages : « Mode test : niveau max » (niveau 10, 50 000 pièces, tout débloqué).
- Nettoyage un peu plus facile (TOUGH [.42, .36, .31, .27]).
- Accueil animé : une peau de chamois nettoie la montre en boucle, éclats, titre doré qui miroite.
- Atelier redessiné : mur en plâtre patiné, lambris, fenêtre à carreaux, panneau perforé avec les vrais outils, bocaux, établi en bois veiné, lampe suspendue et lumière chaude.

## Nouveautés v14

- Accueil et atelier entièrement en 3D réaliste, rendus d'un seul tenant : mur de briques, étagère garnie d'objets, lampe d'atelier, établi en bois (plus de mélange photo et dessin).
- 22 nouveaux objets 3D en HD (64 au total) : statues en bronze, vase bleu et blanc, jeu d'échecs, baladeur, lampe de signal, caisse à outils, etc.

## Nouveautés v15

- Avancement clair : une barre « Propre à X % » pour tout l'objet, avec Recto et Verso, et une mini-barre par saleté qui atteint pile 100 %.
- Outils en 3D réaliste à la place des icônes : Brosse, Éponge, Savon, Eau, Pinceau, Chiffon, puis Perceuse brosse, Dégraissant et Pâte à polir. Le plumeau est retiré.

## Nouveautés v16

- Mousse réaliste : bulles fines et serrées, en volume avec une ombre douce, qui respirent et éclatent par petites bulles.
- Eau réaliste : jet de gouttelettes depuis la bouteille, éclaboussures, coulures qui descendent le long de l'objet, surface mouillée et brillante qui sèche en quelques secondes.

## Nouveautés v17

- Surbrillance des dernières traces dès 70 % nettoyé.
- Savon : décolle aussi la graisse et la boue en frottant, et dissout deux fois plus vite. Eau : rince la mousse plus vite et emporte la boue, la poussière et un peu de graisse.
- Éponge, brosse et chiffon un peu plus efficaces.
