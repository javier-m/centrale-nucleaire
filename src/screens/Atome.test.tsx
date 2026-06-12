import { fireEvent, render, screen } from '@testing-library/react'
import { act } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { textes } from '../data/textes'
import { NB_ATOMES } from '../logic/fission'
import { Atome } from './Atome'

function afficher() {
  render(<Atome onRetour={vi.fn()} />)
}

function compteur(): string {
  return screen.getByText(new RegExp(textes.atome.compteur)).textContent ?? ''
}

function cliquer(nom: string) {
  fireEvent.click(screen.getByRole('button', { name: nom }))
}

function attendre(ms: number) {
  act(() => vi.advanceTimersByTime(ms))
}

describe('écran atome', () => {
  test("explique l'atome et la fission", () => {
    afficher()
    expect(screen.getByText(textes.atome.intro)).toBeInTheDocument()
    expect(screen.getByText(textes.atome.fission)).toBeInTheDocument()
  })
})

// fireEvent plutôt que userEvent : userEvent se bloque sous les faux timers.
describe('la réaction en chaîne animée', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  test('« Lance le neutron ! » démarre la réaction', () => {
    afficher()

    cliquer(textes.atome.boutonLancer)
    expect(compteur()).toContain(`0 / ${NB_ATOMES}`)

    attendre(3000)

    expect(compteur()).not.toContain(`0 / ${NB_ATOMES}`)
  })

  test('la réaction se termine avec tous les noyaux cassés et un bravo', () => {
    afficher()

    cliquer(textes.atome.boutonLancer)
    attendre(30000)

    expect(compteur()).toContain(`${NB_ATOMES} / ${NB_ATOMES}`)
    expect(screen.getByText(textes.atome.bravoFini)).toBeInTheDocument()
  })

  test('« Rejouer » remet la réaction à zéro', () => {
    afficher()

    cliquer(textes.atome.boutonLancer)
    attendre(5000)

    cliquer(textes.atome.boutonRejouer)

    expect(compteur()).toContain(`0 / ${NB_ATOMES}`)
  })

  test('le ralenti freine la réaction', () => {
    afficher()

    const ralenti = screen.getByRole('button', {
      name: textes.atome.boutonRalenti,
    })
    expect(ralenti).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(ralenti)
    expect(ralenti).toHaveAttribute('aria-pressed', 'true')

    cliquer(textes.atome.boutonLancer)
    attendre(1500)

    // En ralenti (un pas toutes les 2,4 s), rien n'a encore cassé à 1,5 s.
    expect(compteur()).toContain(`0 / ${NB_ATOMES}`)
  })
})
