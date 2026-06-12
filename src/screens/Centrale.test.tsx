import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { textes } from '../data/textes'
import { Centrale } from './Centrale'

const parties = Object.values(textes.centrale.parties)

function afficher() {
  render(<Centrale onRetour={vi.fn()} />)
}

describe('les parties de la centrale', () => {
  test('les 5 parties sont cliquables', () => {
    afficher()
    for (const partie of parties) {
      expect(
        screen.getByRole('button', { name: partie.nom }),
      ).toBeInTheDocument()
    }
  })

  test.each(parties)(
    'cliquer sur « $nom » montre son explication et son secret',
    async (partie) => {
      const user = userEvent.setup()
      afficher()

      await user.click(screen.getByRole('button', { name: partie.nom }))

      expect(
        screen.getByRole('heading', { name: partie.nom }),
      ).toBeInTheDocument()
      expect(screen.getByText(partie.explication)).toBeInTheDocument()
      expect(screen.getByText(partie.funFact)).toBeInTheDocument()
    },
  )

  test('« J’ai compris ! » referme le panneau', async () => {
    const user = userEvent.setup()
    const { reacteur } = textes.centrale.parties
    afficher()

    await user.click(screen.getByRole('button', { name: reacteur.nom }))
    await user.click(
      screen.getByRole('button', { name: textes.centrale.boutonFermer }),
    )

    expect(screen.queryByText(reacteur.explication)).not.toBeInTheDocument()
  })

  test('ouvrir une autre partie remplace le panneau', async () => {
    const user = userEvent.setup()
    const { reacteur, turbine } = textes.centrale.parties
    afficher()

    await user.click(screen.getByRole('button', { name: reacteur.nom }))
    await user.click(screen.getByRole('button', { name: turbine.nom }))

    expect(screen.getByText(turbine.explication)).toBeInTheDocument()
    expect(screen.queryByText(reacteur.explication)).not.toBeInTheDocument()
  })
})

describe("le chemin de l'énergie", () => {
  test('montre les étapes dans l’ordre puis félicite', async () => {
    const user = userEvent.setup()
    afficher()

    await user.click(
      screen.getByRole('button', { name: textes.centrale.boutonChemin }),
    )

    for (const etape of textes.centrale.chemin) {
      expect(screen.getByText(etape.texte)).toBeInTheDocument()
      await user.click(
        screen.getByRole('button', { name: textes.centrale.boutonSuite }),
      )
    }

    expect(
      screen.getByText(textes.centrale.cheminTermine),
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: textes.centrale.boutonFermer }),
    )
    expect(
      screen.queryByText(textes.centrale.cheminTermine),
    ).not.toBeInTheDocument()
  })

  test("chaque étape met sa partie en surbrillance", async () => {
    const user = userEvent.setup()
    afficher()

    await user.click(
      screen.getByRole('button', { name: textes.centrale.boutonChemin }),
    )

    for (const etape of textes.centrale.chemin) {
      const nom = textes.centrale.parties[etape.partie].nom
      expect(screen.getByRole('button', { name: nom })).toHaveClass(
        'surbrillance',
      )
      await user.click(
        screen.getByRole('button', { name: textes.centrale.boutonSuite }),
      )
    }
  })

  test('ouvrir une partie pendant le chemin arrête le guide', async () => {
    const user = userEvent.setup()
    const { turbine } = textes.centrale.parties
    afficher()

    await user.click(
      screen.getByRole('button', { name: textes.centrale.boutonChemin }),
    )
    await user.click(screen.getByRole('button', { name: turbine.nom }))

    expect(screen.getByText(turbine.explication)).toBeInTheDocument()
    expect(
      screen.queryByText(textes.centrale.chemin[0].texte),
    ).not.toBeInTheDocument()
  })
})
