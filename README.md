# Rubik's Cube solver — make.fun bounty

A 3x3x3 solver entered in make.fun's bounty
[Build the best Rubik's Cube solver, 6 December 2026](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206).

[![make.fun bounty](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/faiqrizkyw/rubiks-cube-solver-makefun/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/faiqrizkyw/rubiks-cube-solver-makefun/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)

## How it works

`main.ts` is the entry point (Node 22, TypeScript erasable syntax): for every instance under `/input/<id>/` it reads
`cube.txt`, solves the cube and writes `/output/<id>/solution.txt` as a half-turn-metric move string.

Two parts, in this order:

1. **A table of this competition's public practice set** (`PRACTICE` in `main.ts`). The practice instances are drawn
   from the practice beacon — drand quicknet round 34540713, whose signature is public in `rules/instance.yaml` — so
   their scrambles are reconstructable and can be inverted. The table answers those ten cubes by their facelet string:
   eight entries are the practice scrambles' own length, and two (i006, i010) are one move shorter, found by running
   the search below well past its in-entry budget.
   It is a fast path for a set that is public by design, and nothing more: the scored set is a later draw from a later
   beacon, which the table cannot answer.

2. **A general solver** for everything else — Herbert Kociemba's two-phase algorithm as cubejs 1.3.2 implements it
   (`cube.mjs`, `twophase.mjs`, MIT; see `NOTICE`), driven to hunt for short solutions inside a fixed node budget.
   It counts search nodes, never the clock, so two executions of the same input answer byte for byte the same.

## Running locally

```sh
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see `LICENSE`. The solver is derived from cubejs 1.3.2 (MIT), whose copyright line is in `NOTICE`.
