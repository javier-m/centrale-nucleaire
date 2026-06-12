import type { Question } from '../logic/quiz'

export const questions: Question[] = [
  {
    question: 'Que se passe-t-il quand un neutron casse un noyau d’uranium ?',
    reponses: [
      'Le noyau libère de la chaleur et de nouveaux neutrons',
      'Le noyau devient tout bleu',
      'Le noyau se transforme en eau',
    ],
    bonne: 0,
    bravo: 'Oui ! C’est la fission !',
    explication:
      'La fission libère de la chaleur et des neutrons qui cassent les noyaux voisins : la réaction en chaîne.',
  },
  {
    question: 'À quoi sert la chaleur fabriquée par le réacteur ?',
    reponses: [
      'À chauffer la cantine de la centrale',
      'À transformer de l’eau en vapeur',
      'À faire fondre l’uranium',
    ],
    bonne: 1,
    bravo: 'Exactement !',
    explication:
      'La chaleur fait bouillir de l’eau dans le générateur de vapeur, et cette vapeur file vers la turbine.',
  },
  {
    question: 'Qu’est-ce qui fait tourner la turbine ?',
    reponses: ['Le vent', 'Des pédales géantes', 'La vapeur d’eau'],
    bonne: 2,
    bravo: 'Bien vu !',
    explication:
      'La vapeur souffle très fort sur les pales de la turbine, comme le vent sur un moulin.',
  },
  {
    question: 'Quel est le travail de l’alternateur ?',
    reponses: [
      'Transformer le mouvement en électricité',
      'Refroidir l’eau de la centrale',
      'Surveiller les neutrons',
    ],
    bonne: 0,
    bravo: 'Oui, comme une dynamo !',
    explication:
      'Entraîné par la turbine, l’alternateur transforme le mouvement en électricité, comme une dynamo de vélo géante.',
  },
  {
    question: 'À quoi servent les barres de contrôle ?',
    reponses: [
      'À décorer le réacteur',
      'À calmer ou réveiller la réaction',
      'À remuer l’eau chaude',
    ],
    bonne: 1,
    bravo: 'Tout juste !',
    explication:
      'Les barres de contrôle sont les freins du réacteur : on les descend pour le calmer, on les remonte pour le réveiller.',
  },
  {
    question: 'Que voit-on sortir des grandes tours de refroidissement ?',
    reponses: ['De la fumée noire', 'De la vapeur d’eau', 'Des nuages de sucre'],
    bonne: 1,
    bravo: 'Oui ! Ce n’est pas de la fumée !',
    explication:
      'Le panache blanc est fait de milliards de minuscules gouttes d’eau, comme la buée au-dessus d’une casserole.',
  },
  {
    question: 'Dans quel ordre voyage l’énergie dans la centrale ?',
    reponses: [
      'Fission → chaleur → vapeur → turbine → électricité',
      'Vapeur → fission → électricité → chaleur',
      'Électricité → turbine → vapeur → fission',
    ],
    bonne: 0,
    bravo: 'Parfait, tu connais le chemin !',
    explication:
      'La fission fabrique la chaleur, la chaleur fait la vapeur, la vapeur fait tourner la turbine, et l’alternateur fabrique l’électricité.',
  },
  {
    question: 'Que fait le réacteur si quelque chose ne va pas ?',
    reponses: [
      'Il s’arrête tout seul : les barres tombent d’un coup',
      'Il continue comme si de rien n’était',
      'Il appelle les pompiers',
    ],
    bonne: 0,
    bravo: 'Oui, c’est l’arrêt d’urgence !',
    explication:
      'En cas de souci, toutes les barres de contrôle tombent d’un coup dans le cœur et la réaction s’arrête : la centrale sait se mettre en sécurité toute seule.',
  },
]
