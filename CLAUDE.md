# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the dev server
- `npm test` — run all tests once (`npm run test:watch` for watch mode)
- `npx vitest run src/App.test.tsx` — run a single test file
- `npm run build` — type-check (strict) + production build; must pass before committing
- `npm run lint` — ESLint
- Visual check: `npm run dev -- --port 5180 &`, then `node scripts/captures.mjs <dossier>` (Playwright) screenshots the main screens at laptop and phone sizes

## Development Workflow — red/green TDD

This project is built test-first. For every behavior change:

1. **Red** — write the test, run it, confirm it fails for the right reason
2. **Green** — write the minimal implementation to pass
3. **Refactor** — clean up with tests staying green; commit at green states

All behavior lives in pure logic modules (`src/logic/`) or testable component contracts; SVG visuals are a thin rendering layer. CSS animation aesthetics are not unit-tested (verified in browser via `scripts/captures.mjs`), but their triggers/state are.

Gotchas learned the hard way:
- In fake-timer tests, use `fireEvent` + `act(() => vi.advanceTimersByTime(...))` — `userEvent` deadlocks against the mocked clock, even with `delay: null`.
- In zsh, `npm test 2>&1 | grep ...` reports grep's exit code; use `${pipestatus[1]}` (or run `npm test` bare) before committing, or a red suite can slip through.

## Architecture

- **Stack**: Vite + React + TypeScript; Vitest + React Testing Library (jsdom) for tests; inline SVG + CSS animations for all diagrams — no animation/game/router libraries.
- `src/App.tsx` — top-level `screen` state acts as the router between the 5 screens
- `src/logic/` — pure, fully unit-tested modules: `reacteur.ts` (simulation physics), `fission.ts` (chain-reaction stepper), `quiz.ts` (scoring)
- `src/screens/` — Accueil, Atome, Centrale, Pilotage, Quiz
- `src/components/` — SVG diagram components (PlantDiagram, FissionAnimation, ControlRods)
- `src/data/textes.ts` — ALL user-facing French text lives here (single place to review CM1-level vocabulary); `src/data/quiz.ts` — quiz questions
- Tests are colocated: `src/**/*.test.ts(x)`
- All interactions use pointer events (mouse + touch); no hover-only affordances

## Objective

Build an educational web app, **entirely in French**, that teaches a 9-year-old how a nuclear power plant works — primarily through **animated, interactive diagrams** rather than text.

## Target Audience

- A single primary user: a 9-year-old child (CM1 level), reading in French
- No prior knowledge of physics or energy assumed

## Educational Goals

By the end, the child should be able to explain:

1. What an atom is and what nuclear fission means (at a "marbles that split and release heat" level)
2. The chain of energy transformation: fission → heat → steam → turbine → electricity
3. The main parts of a plant (reactor, steam generator, turbine, alternator, cooling tower) and what each does
4. Why safety matters and how plants are kept safe (control rods, containment building)

## Product Requirements

### Visuals — the heart of the app

- Every concept is taught through a diagram or illustration that **moves**: animated neutrons splitting atoms, water heating and turning to steam, the turbine spinning, electricity flowing along power lines
- Diagrams are **interactive**, not just animated: the child can click on each part of the plant to zoom in and see what happens inside, drag control rods up and down and watch the reaction speed change, press buttons to trigger each step of the energy chain
- Animations loop or replay on demand
- Text plays a supporting role only: short captions and one-sentence explanations attached to the visuals

### Language and tone

- All text, labels, and feedback in French, with vocabulary suited to a 9-year-old (short sentences, analogies, no unexplained jargon)
- Fun and reassuring — curiosity-driven, not scary

### Interactivity beyond the diagrams

- A simple "drive the reactor" simulation where the child controls the plant
- A short quiz to check understanding, with visual feedback

### Design and accessibility

- Colorful, cartoon-like illustrations appropriate for children
- Usable by a child alone: minimal text per screen, large buttons and drag targets
- Works in the browser on a laptop, a smartphone, and a tablet: responsive layout at all three sizes, every interaction usable with both mouse and touch (use pointer events, no hover-only affordances)

## Success Criteria

After one session, the child can describe in their own words how electricity comes out of a nuclear plant — and wants to come back to play with the reactor again.
