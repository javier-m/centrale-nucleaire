import { describe, expect, test } from 'vitest'
import { questions } from '../data/quiz'
import {
  demarrer,
  etoiles,
  repondre,
  suivante,
  type EtatQuiz,
} from './quiz'

const QUESTIONS_TEST = [
  {
    question: 'Q1 ?',
    reponses: ['A', 'B', 'C'],
    bonne: 1,
    bravo: 'Oui !',
    explication: 'Parce que B.',
  },
  {
    question: 'Q2 ?',
    reponses: ['D', 'E', 'F'],
    bonne: 0,
    bravo: 'Exact !',
    explication: 'Parce que D.',
  },
]

describe('demarrer', () => {
  test('commence à la première question avec un score nul', () => {
    const etat = demarrer(QUESTIONS_TEST)
    expect(etat.index).toBe(0)
    expect(etat.score).toBe(0)
    expect(etat.repondu).toBe(null)
    expect(etat.fini).toBe(false)
  })
})

describe('repondre', () => {
  test('une bonne réponse marque le point et mémorise le choix', () => {
    const etat = repondre(demarrer(QUESTIONS_TEST), 1)
    expect(etat.score).toBe(1)
    expect(etat.repondu).toBe(1)
  })

  test('une mauvaise réponse ne marque pas de point', () => {
    const etat = repondre(demarrer(QUESTIONS_TEST), 2)
    expect(etat.score).toBe(0)
    expect(etat.repondu).toBe(2)
  })

  test('on ne peut pas répondre deux fois à la même question', () => {
    const une = repondre(demarrer(QUESTIONS_TEST), 2)
    const deux = repondre(une, 1)
    expect(deux).toEqual(une)
  })
})

describe('suivante', () => {
  test('passe à la question suivante, choix effacé', () => {
    const etat = suivante(repondre(demarrer(QUESTIONS_TEST), 1))
    expect(etat.index).toBe(1)
    expect(etat.repondu).toBe(null)
    expect(etat.fini).toBe(false)
  })

  test('après la dernière question, le quiz est fini et le score complet', () => {
    let etat: EtatQuiz = demarrer(QUESTIONS_TEST)
    etat = suivante(repondre(etat, 1))
    etat = suivante(repondre(etat, 0))
    expect(etat.fini).toBe(true)
    expect(etat.score).toBe(2)
  })

  test('sans réponse, on ne passe pas à la suite', () => {
    const etat = demarrer(QUESTIONS_TEST)
    expect(suivante(etat)).toEqual(etat)
  })
})

describe('etoiles', () => {
  test('score parfait = 3 étoiles, moitié = 2, moins = 1', () => {
    expect(etoiles(8, 8)).toBe(3)
    expect(etoiles(7, 8)).toBe(3)
    expect(etoiles(4, 8)).toBe(2)
    expect(etoiles(6, 8)).toBe(2)
    expect(etoiles(3, 8)).toBe(1)
    expect(etoiles(0, 8)).toBe(1)
  })
})

describe('les vraies questions', () => {
  test('au moins 8 questions, chacune avec 3 réponses et une bonne valide', () => {
    expect(questions.length).toBeGreaterThanOrEqual(8)
    for (const q of questions) {
      expect(q.reponses).toHaveLength(3)
      expect(q.bonne).toBeGreaterThanOrEqual(0)
      expect(q.bonne).toBeLessThan(3)
      expect(q.question.length).toBeGreaterThan(0)
      expect(q.explication.length).toBeGreaterThan(0)
    }
  })
})
