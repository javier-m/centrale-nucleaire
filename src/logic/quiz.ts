export type Question = {
  question: string
  reponses: string[] // 3 choix
  bonne: number // index de la bonne réponse
  bravo: string // petit mot quand c'est juste
  explication: string // rappel pédagogique, montré dans tous les cas
}

export type EtatQuiz = {
  questions: Question[]
  index: number
  score: number
  repondu: number | null // choix de l'enfant pour la question en cours
  fini: boolean
}

export function demarrer(questions: Question[]): EtatQuiz {
  return { questions, index: 0, score: 0, repondu: null, fini: false }
}

export function repondre(etat: EtatQuiz, choix: number): EtatQuiz {
  if (etat.repondu !== null || etat.fini) return etat
  const juste = choix === etat.questions[etat.index].bonne
  return { ...etat, repondu: choix, score: etat.score + (juste ? 1 : 0) }
}

export function suivante(etat: EtatQuiz): EtatQuiz {
  if (etat.repondu === null || etat.fini) return etat
  const index = etat.index + 1
  if (index >= etat.questions.length) {
    return { ...etat, fini: true }
  }
  return { ...etat, index, repondu: null }
}

// 3 étoiles dès qu'on frôle le sans-faute, jamais moins de 1 : on encourage.
export function etoiles(score: number, total: number): 1 | 2 | 3 {
  if (score >= total - 1) return 3
  if (score >= total / 2) return 2
  return 1
}
