import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { questions } from '../data/quiz'
import { textes } from '../data/textes'
import { Quiz } from './Quiz'

function afficher() {
  render(<Quiz onRetour={vi.fn()} />)
}

describe('le grand quiz', () => {
  test('affiche la première question et ses 3 réponses', () => {
    afficher()
    expect(screen.getByText(questions[0].question)).toBeInTheDocument()
    for (const reponse of questions[0].reponses) {
      expect(screen.getByRole('button', { name: reponse })).toBeInTheDocument()
    }
  })

  test('bonne réponse : bravo et explication', async () => {
    const user = userEvent.setup()
    afficher()

    await user.click(
      screen.getByRole('button', {
        name: questions[0].reponses[questions[0].bonne],
      }),
    )

    expect(screen.getByText(questions[0].bravo)).toBeInTheDocument()
    expect(screen.getByText(questions[0].explication)).toBeInTheDocument()
  })

  test('mauvaise réponse : encouragement, bonne réponse montrée, jamais punitif', async () => {
    const user = userEvent.setup()
    const mauvaise = (questions[0].bonne + 1) % 3
    afficher()

    await user.click(
      screen.getByRole('button', { name: questions[0].reponses[mauvaise] }),
    )

    expect(screen.getByText(new RegExp(textes.quiz.presque))).toBeInTheDocument()
    expect(screen.getByText(questions[0].explication)).toBeInTheDocument()
  })

  test('après avoir répondu, les réponses sont verrouillées', async () => {
    const user = userEvent.setup()
    afficher()

    await user.click(
      screen.getByRole('button', { name: questions[0].reponses[0] }),
    )

    for (const reponse of questions[0].reponses) {
      expect(screen.getByRole('button', { name: reponse })).toBeDisabled()
    }
  })

  test('tout bon : 3 étoiles, message de champion, et « Rejoue ! » repart au début', async () => {
    const user = userEvent.setup()
    afficher()

    for (const [i, q] of questions.entries()) {
      await user.click(
        screen.getByRole('button', { name: q.reponses[q.bonne] }),
      )
      const suite =
        i === questions.length - 1
          ? textes.quiz.boutonVoirScore
          : textes.quiz.boutonSuivant
      await user.click(screen.getByRole('button', { name: suite }))
    }

    expect(screen.getByText(textes.quiz.scoreTitre)).toBeInTheDocument()
    expect(
      screen.getByText(
        new RegExp(`${questions.length} ${textes.quiz.bonnesReponses}`),
      ),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('3 étoiles')).toBeInTheDocument()
    expect(
      screen.getByText(textes.quiz.encouragements[3]),
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: textes.quiz.boutonRejouer }),
    )
    expect(screen.getByText(questions[0].question)).toBeInTheDocument()
  })
})
