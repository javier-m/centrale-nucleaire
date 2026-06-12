import { describe, expect, test } from 'vitest'
import {
  avancer,
  etatInitial,
  regler,
  scram,
  type EtatReacteur,
} from './reacteur'

function avancerN(etat: EtatReacteur, n: number): EtatReacteur {
  let e = etat
  for (let i = 0; i < n; i++) e = avancer(e)
  return e
}

describe('etatInitial', () => {
  test('réacteur froid et arrêté : barres enfoncées, aucune puissance', () => {
    const etat = etatInitial()
    expect(etat.barres).toBe(1)
    expect(etat.puissance).toBe(0)
    expect(etat.maisons).toBe(0)
    expect(etat.surchauffe).toBe(false)
    expect(etat.arrete).toBe(false)
  })
})

describe('regler', () => {
  test('borne la profondeur des barres entre 0 et 1', () => {
    expect(regler(etatInitial(), -0.5).barres).toBe(0)
    expect(regler(etatInitial(), 1.7).barres).toBe(1)
    expect(regler(etatInitial(), 0.4).barres).toBe(0.4)
  })
})

describe('avancer', () => {
  test('barres enfoncées : le réacteur reste froid', () => {
    const etat = avancerN(etatInitial(), 100)
    expect(etat.puissance).toBe(0)
    expect(etat.maisons).toBe(0)
    expect(etat.temperature).toBeLessThan(40)
  })

  test('barres complètement sorties : ça chauffe jusqu’à la surchauffe', () => {
    const etat = regler(etatInitial(), 0)

    const apres20 = avancerN(etat, 20)
    expect(apres20.temperature).toBeGreaterThan(etat.temperature)
    expect(apres20.puissance).toBeGreaterThan(0)

    const apres150 = avancerN(etat, 150)
    expect(apres150.surchauffe).toBe(true)
  })

  test('la montée est progressive : pas de surchauffe instantanée', () => {
    const etat = avancerN(regler(etatInitial(), 0), 10)
    expect(etat.surchauffe).toBe(false)
  })

  test('au bon réglage, les 10 maisons s’allument sans surchauffe', () => {
    const etat = avancerN(regler(etatInitial(), 0.25), 200)
    expect(etat.maisons).toBe(10)
    expect(etat.surchauffe).toBe(false)
  })

  test('redescendre les barres refroidit et éteint la surchauffe', () => {
    const chaud = avancerN(regler(etatInitial(), 0), 150)
    expect(chaud.surchauffe).toBe(true)

    const refroidi = avancerN(regler(chaud, 1), 150)
    expect(refroidi.surchauffe).toBe(false)
    expect(refroidi.puissance).toBe(0)
  })
})

describe('scram (arrêt d’urgence)', () => {
  test('enfonce toutes les barres d’un coup et marque l’arrêt', () => {
    const chaud = avancerN(regler(etatInitial(), 0), 100)
    const arrete = scram(chaud)

    expect(arrete.barres).toBe(1)
    expect(arrete.arrete).toBe(true)

    const apres = avancerN(arrete, 200)
    expect(apres.puissance).toBe(0)
    expect(apres.surchauffe).toBe(false)
  })

  test('bouger les barres après un scram redémarre le réacteur', () => {
    const arrete = scram(avancerN(regler(etatInitial(), 0), 50))
    const relance = regler(arrete, 0.3)

    expect(relance.arrete).toBe(false)
    expect(avancerN(relance, 100).puissance).toBeGreaterThan(0)
  })
})
