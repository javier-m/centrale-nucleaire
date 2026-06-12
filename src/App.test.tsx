import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import App from './App'
import { textes } from './data/textes'

describe('accueil', () => {
  test("affiche le titre de l'application", () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: textes.app.titre }),
    ).toBeInTheDocument()
  })

  test('propose les 4 activités', () => {
    render(<App />)
    for (const label of Object.values(textes.accueil.boutons)) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument()
    }
  })
})

describe('navigation', () => {
  const cas = [
    { bouton: textes.accueil.boutons.centrale, titre: textes.centrale.titre },
    { bouton: textes.accueil.boutons.atome, titre: textes.atome.titre },
    { bouton: textes.accueil.boutons.pilotage, titre: textes.pilotage.titre },
    { bouton: textes.accueil.boutons.quiz, titre: textes.quiz.titre },
  ]

  test.each(cas)('« $bouton » ouvre son écran', async ({ bouton, titre }) => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: bouton }))

    expect(
      screen.getByRole('heading', { level: 1, name: titre }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: textes.app.titre }),
    ).not.toBeInTheDocument()
  })

  test.each(cas)(
    "depuis « $bouton », le bouton retour ramène à l'accueil",
    async ({ bouton }) => {
      const user = userEvent.setup()
      render(<App />)

      await user.click(screen.getByRole('button', { name: bouton }))
      await user.click(
        screen.getByRole('button', { name: textes.nav.retourAccueil }),
      )

      expect(
        screen.getByRole('heading', { name: textes.app.titre }),
      ).toBeInTheDocument()
    },
  )
})
