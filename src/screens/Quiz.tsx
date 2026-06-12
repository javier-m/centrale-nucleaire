import { useState } from 'react'
import { BoutonRetour } from '../components/BoutonRetour'
import { questions } from '../data/quiz'
import { textes } from '../data/textes'
import {
  demarrer,
  etoiles,
  repondre,
  suivante,
  type EtatQuiz,
} from '../logic/quiz'

type Props = {
  onRetour: () => void
}

export function Quiz({ onRetour }: Props) {
  const [etat, setEtat] = useState<EtatQuiz>(() => demarrer(questions))

  const question = etat.questions[etat.index]
  const derniere = etat.index === etat.questions.length - 1
  const nbEtoiles = etoiles(etat.score, etat.questions.length)

  return (
    <main className="ecran ecran-quiz">
      <BoutonRetour onRetour={onRetour} />
      <h1>{textes.quiz.titre}</h1>

      {etat.fini ? (
        <div className="carte-quiz score-final">
          <h2>{textes.quiz.scoreTitre}</h2>
          <p className="score-chiffre">
            {etat.score} {textes.quiz.bonnesReponses} {etat.questions.length}
          </p>
          <p className="score-etoiles" aria-label={`${nbEtoiles} étoiles`}>
            {'⭐'.repeat(nbEtoiles)}
          </p>
          <p className="etape-chemin">
            {textes.quiz.encouragements[nbEtoiles]}
          </p>
          <button
            type="button"
            className="bouton-action"
            onClick={() => setEtat(demarrer(questions))}
          >
            {textes.quiz.boutonRejouer}
          </button>
        </div>
      ) : (
        <div className="carte-quiz">
          <p className="progression-quiz">
            Question {etat.index + 1} / {etat.questions.length}
          </p>
          <p className="question">{question.question}</p>

          <div className="reponses">
            {question.reponses.map((reponse, i) => {
              const etatReponse =
                etat.repondu === null
                  ? ''
                  : i === question.bonne
                    ? ' juste'
                    : i === etat.repondu
                      ? ' choisie'
                      : ''
              return (
                <button
                  key={reponse}
                  type="button"
                  className={`bouton-reponse${etatReponse}`}
                  disabled={etat.repondu !== null}
                  onClick={() => setEtat(repondre(etat, i))}
                >
                  {reponse}
                </button>
              )
            })}
          </div>

          {etat.repondu !== null && (
            <div className="retour-quiz" aria-live="polite">
              {etat.repondu === question.bonne ? (
                <p className="message message-bravo">{question.bravo}</p>
              ) : (
                <p className="message message-presque">
                  {textes.quiz.presque}{' '}
                  <strong>{question.reponses[question.bonne]}</strong>
                </p>
              )}
              <p className="explication-quiz">{question.explication}</p>
              <button
                type="button"
                className="bouton-action"
                onClick={() => setEtat(suivante(etat))}
              >
                {derniere
                  ? textes.quiz.boutonVoirScore
                  : textes.quiz.boutonSuivant}
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  )
}
