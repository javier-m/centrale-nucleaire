import { describe, expect, test } from 'vitest'
import { avancer, etatInitial, NB_ATOMES } from './fission'

describe('etatInitial', () => {
  test('tous les atomes sont entiers et un seul neutron arrive', () => {
    const etat = etatInitial(7)
    expect(etat.atomes).toHaveLength(NB_ATOMES)
    expect(etat.atomes.every((casse) => !casse)).toBe(true)
    expect(etat.neutrons).toHaveLength(1)
    expect(etat.etape).toBe(0)
    expect(etat.fini).toBe(false)
  })
})

describe('avancer', () => {
  test('le neutron casse sa cible à la première étape', () => {
    const depart = etatInitial(7)
    const cible = depart.neutrons[0].vers

    const apres = avancer(depart)

    expect(apres.atomes[cible]).toBe(true)
    expect(apres.atomes.filter(Boolean)).toHaveLength(1)
    expect(apres.cassesRecemment).toEqual([cible])
    expect(apres.etape).toBe(1)
  })

  test('chaque cassure libère 2 ou 3 neutrons', () => {
    const apres = avancer(etatInitial(7))

    expect(apres.neutrons.length).toBeGreaterThanOrEqual(2)
    expect(apres.neutrons.length).toBeLessThanOrEqual(3)
  })

  test('les nouveaux neutrons partent de la cassure vers des atomes entiers', () => {
    const depart = etatInitial(7)
    const cible = depart.neutrons[0].vers

    const apres = avancer(depart)

    for (const neutron of apres.neutrons) {
      expect(neutron.de).toBe(cible)
      expect(apres.atomes[neutron.vers]).toBe(false)
    }
  })

  test("la réaction en chaîne finit par casser tous les atomes", () => {
    let etat = etatInitial(7)
    let casses = 0

    for (let i = 0; i < 40 && !etat.fini; i++) {
      etat = avancer(etat)
      const maintenant = etat.atomes.filter(Boolean).length
      expect(maintenant).toBeGreaterThanOrEqual(casses)
      casses = maintenant
    }

    expect(etat.fini).toBe(true)
    expect(etat.atomes.every(Boolean)).toBe(true)
    expect(etat.neutrons).toHaveLength(0)
  })

  test('avancer après la fin ne change plus rien', () => {
    let etat = etatInitial(7)
    while (!etat.fini) etat = avancer(etat)

    expect(avancer(etat)).toEqual(etat)
  })

  test('même graine, même histoire', () => {
    let a = etatInitial(123)
    let b = etatInitial(123)

    for (let i = 0; i < 10; i++) {
      a = avancer(a)
      b = avancer(b)
      expect(a).toEqual(b)
    }
  })

  test('des graines différentes donnent des histoires différentes', () => {
    const a = avancer(avancer(etatInitial(1)))
    const b = avancer(avancer(etatInitial(2)))

    expect(a).not.toEqual(b)
  })
})
