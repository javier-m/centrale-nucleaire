import { fireEvent, render, screen } from '@testing-library/react'
import { act } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { textes } from '../data/textes'
import { Pilotage } from './Pilotage'

function afficher() {
  render(<Pilotage onRetour={vi.fn()} />)
}

function curseurBarres(): HTMLInputElement {
  return screen.getByRole('slider', { name: textes.pilotage.labelBarres })
}

function sortirBarres(pourcent: number) {
  fireEvent.change(curseurBarres(), { target: { value: String(pourcent) } })
}

function attendre(ms: number) {
  act(() => vi.advanceTimersByTime(ms))
}

function maisonsAllumees(): string {
  return (
    screen.getByText(new RegExp(textes.pilotage.labelMaisons)).textContent ?? ''
  )
}

// fireEvent plutôt que userEvent : userEvent se bloque sous les faux timers.
describe('pilotage du réacteur', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  test('au départ le réacteur est froid : 0 maison, barres rentrées', () => {
    afficher()
    expect(curseurBarres().value).toBe('0')
    expect(maisonsAllumees()).toContain('0 / 10')
    expect(screen.getByText(/0 MW/)).toBeInTheDocument()
  })

  test('au bon réglage, les 10 maisons s’allument et bravo', () => {
    afficher()

    sortirBarres(75)
    attendre(30000)

    expect(maisonsAllumees()).toContain('10 / 10')
    expect(screen.getByText(textes.pilotage.messageBravo)).toBeInTheDocument()
    expect(
      screen.queryByText(textes.pilotage.messageSurchauffe),
    ).not.toBeInTheDocument()
  })

  test('barres sorties à fond : alerte de surchauffe', () => {
    afficher()

    sortirBarres(100)
    attendre(30000)

    expect(
      screen.getByText(textes.pilotage.messageSurchauffe),
    ).toBeInTheDocument()
    expect(
      screen.queryByText(textes.pilotage.messageBravo),
    ).not.toBeInTheDocument()
  })

  test("l'arrêt d'urgence rentre les barres et éteint tout", () => {
    afficher()

    sortirBarres(100)
    attendre(15000)

    fireEvent.click(
      screen.getByRole('button', { name: textes.pilotage.boutonScram }),
    )

    expect(screen.getByText(textes.pilotage.messageScram)).toBeInTheDocument()
    expect(curseurBarres().value).toBe('0')

    attendre(30000)
    expect(maisonsAllumees()).toContain('0 / 10')
  })

  test('bouger les barres après un arrêt d’urgence relance le jeu', () => {
    afficher()

    sortirBarres(100)
    attendre(10000)
    fireEvent.click(
      screen.getByRole('button', { name: textes.pilotage.boutonScram }),
    )

    sortirBarres(75)

    expect(
      screen.queryByText(textes.pilotage.messageScram),
    ).not.toBeInTheDocument()
    attendre(30000)
    expect(maisonsAllumees()).toContain('10 / 10')
  })
})
