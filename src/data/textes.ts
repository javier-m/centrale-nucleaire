// Tout le texte visible par l'enfant vit ici, pour relire facilement
// le vocabulaire (niveau CM1) en un seul endroit.

export type PartieId =
  | 'reacteur'
  | 'generateurVapeur'
  | 'turbine'
  | 'alternateur'
  | 'tourRefroidissement'

export type EtapeChemin = { partie: PartieId; texte: string }

export const textes = {
  app: {
    titre: 'Ma Centrale Nucléaire',
    sousTitre: "Découvre comment on fabrique de l'électricité !",
  },
  nav: {
    retourAccueil: "Retour à l'accueil",
  },
  accueil: {
    boutons: {
      centrale: 'Visite la centrale',
      atome: "C'est quoi un atome ?",
      pilotage: 'Pilote le réacteur',
      quiz: 'Le grand quiz',
    },
  },
  centrale: {
    titre: 'Visite la centrale',
    consigne: 'Touche une partie de la centrale pour découvrir son secret !',
    funFactTitre: 'Le savais-tu ?',
    boutonChemin: "Suis le chemin de l'énergie !",
    boutonSuite: 'Et après ?',
    boutonFermer: "J'ai compris !",
    cheminTermine:
      "Bravo ! Tu connais maintenant tout le chemin de l'énergie, de l'atome jusqu'à la maison !",
    parties: {
      reacteur: {
        nom: 'Le réacteur',
        explication:
          "C'est le cœur de la centrale : des atomes s'y cassent en deux et fabriquent énormément de chaleur.",
        funFact:
          'Les barres de contrôle sont comme des freins : on les descend pour calmer le réacteur, on les remonte pour le réveiller.',
      },
      generateurVapeur: {
        nom: 'Le générateur de vapeur',
        explication:
          "L'eau très chaude du réacteur fait bouillir une autre eau, qui se transforme en vapeur.",
        funFact:
          'Les deux eaux ne se mélangent jamais : ce sont deux circuits bien séparés, comme deux tuyaux de train fantôme !',
      },
      turbine: {
        nom: 'La turbine',
        explication:
          'La vapeur souffle très fort sur les pales de la turbine et la fait tourner, comme le vent fait tourner un moulin.',
        funFact:
          "Elle tourne 1 500 fois par minute : bien plus vite que les roues d'un vélo en pleine descente !",
      },
      alternateur: {
        nom: "L'alternateur",
        explication:
          "Entraîné par la turbine, il transforme le mouvement en électricité, comme une dynamo de vélo géante.",
        funFact:
          "Une seule centrale peut allumer les lumières de plus d'un million de maisons.",
      },
      tourRefroidissement: {
        nom: 'La tour de refroidissement',
        explication:
          "Elle refroidit l'eau devenue tiède. Le grand panache blanc qui s'en échappe, c'est de la vapeur d'eau, pas de la fumée !",
        funFact:
          "Ce nuage est fait de milliards de minuscules gouttes d'eau, comme la buée au-dessus d'une casserole.",
      },
    },
    chemin: [ // étapes dans l'ordre du voyage de l'énergie

      {
        partie: 'reacteur',
        texte: '1. Dans le réacteur, les atomes se cassent et fabriquent de la chaleur.',
      },
      {
        partie: 'generateurVapeur',
        texte: "2. La chaleur fait bouillir de l'eau, qui devient de la vapeur.",
      },
      {
        partie: 'turbine',
        texte: '3. La vapeur fait tourner la turbine à toute vitesse.',
      },
      {
        partie: 'alternateur',
        texte: "4. L'alternateur transforme ce mouvement en électricité.",
      },
      {
        partie: 'tourRefroidissement',
        texte: "5. L'eau est refroidie dans la grande tour, et le voyage recommence !",
      },
    ] as EtapeChemin[],
  },
  atome: {
    titre: "C'est quoi un atome ?",
    intro:
      "Tout autour de toi, chaque chose est faite de briques minuscules : les atomes. Au centre de chaque atome se cache un noyau, comme un petit tas de billes bien serrées.",
    fission:
      "Quand un neutron fonce sur un gros noyau d'uranium, le noyau se casse en deux ! En se cassant, il libère de la chaleur et envoie de nouveaux neutrons, qui cassent les noyaux voisins : c'est la réaction en chaîne.",
    boutonLancer: 'Lance le neutron !',
    boutonRejouer: 'Rejouer',
    boutonRalenti: 'Ralenti',
    compteur: 'Noyaux cassés :',
    bravoFini:
      "Et voilà : toute cette chaleur va servir à fabriquer de l'électricité !",
  },
  pilotage: {
    titre: 'Pilote le réacteur',
    consigne:
      'Fais sortir doucement les barres de contrôle pour chauffer le réacteur et allumer les 10 maisons du village… sans entrer dans la zone rouge !',
    labelBarres: 'Barres de contrôle sorties',
    labelPuissance: 'Puissance',
    labelTemperature: 'Température',
    labelMaisons: 'Maisons allumées',
    boutonScram: "Arrêt d'urgence",
    messageScram:
      "Toutes les barres sont retombées d'un coup : le réacteur s'est mis en sécurité tout seul. Tu peux le redémarrer !",
    messageSurchauffe: 'Trop chaud ! Redescends vite les barres de contrôle !',
    messageBravo: 'Bravo ! Tu allumes les 10 maisons du village !',
  },
  quiz: {
    titre: 'Le grand quiz',
    presque: 'Presque ! La bonne réponse était :',
    boutonSuivant: 'Question suivante',
    boutonVoirScore: 'Voir mon score',
    boutonRejouer: 'Rejoue !',
    scoreTitre: 'Ton score',
    bonnesReponses: 'bonnes réponses sur',
    encouragements: {
      3: 'Tu es un champion de la centrale !',
      2: 'Super ! Tu connais déjà plein de choses !',
      1: 'Bien joué ! Rejoue pour devenir incollable !',
    } as Record<1 | 2 | 3, string>,
  },
}
