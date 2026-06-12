# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Status

This project is at the planning stage — no code exists yet. The sections below define what is being built. Once a tech stack is chosen and code exists, update this file with build/run/test commands and architecture notes.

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
- Usable by a child alone: minimal text per screen, large buttons and drag targets, works on a family computer or tablet

## Success Criteria

After one session, the child can describe in their own words how electricity comes out of a nuclear plant — and wants to come back to play with the reactor again.
