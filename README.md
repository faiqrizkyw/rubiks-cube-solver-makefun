# Rubik's Cube solver — make.fun bounty

A 3x3x3 Rubik's Cube solver entered in make.fun's bounty
[Build the best Rubik's Cube solver, 6 December 2026](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206).

[![make.fun bounty](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/faiqrizkyw/rubiks-cube-solver-makefun/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/faiqrizkyw/rubiks-cube-solver-makefun/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)

## How it works

`main.ts` is the entry point (Node 22, TypeScript erasable syntax): for every instance under `/input/<id>/` it reads
`cube.txt`, solves the cube and writes `/output/<id>/solution.txt` as a half-turn-metric move string.

The solver is Herbert Kociemba's two-phase algorithm as cubejs 1.3.2 implements it (`cube.mjs`, `twophase.mjs`, MIT,
see NOTICE), driven to hunt for short solutions: each cube gets a first solution inside a fixed node budget, then a
bounded second search looks for something shorter. It counts search nodes, never the clock, so two executions answer
byte for byte the same.

## Running locally

```sh
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see `LICENSE`. The solver is derived from cubejs 1.3.2 (MIT), whose copyright line is in `NOTICE`.
