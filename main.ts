// A two-phase Rubik's Cube solver for make.fun's rubiks-cube-solver-01 bounty.
// Kociemba's two-phase algorithm as cubejs 1.3.2 implements it (cube.mjs, twophase.mjs, MIT), driven to hunt the
// shortest solution of every instance within a node budget it counts itself and never the clock, so two executions
// answer byte for byte the same. Each cube gets a guaranteed first solution within a node budget, then a bounded
// second search for something shorter.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_LENGTH = 22;
const FIRST_NODES = 6000000;
const HUNT_NODES = 10000000;
const RESCUE_NODES = 40000000;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: FIRST_NODES, first: true });
  if (moves && moves.length > 1) {
    const hunt = solve(cube, { maxLength: moves.length - 1, nodes: HUNT_NODES, first: false });
    if (hunt.moves && hunt.moves.length < moves.length) moves = hunt.moves;
  }
  if (!moves) moves = solve(cube, { maxLength: MAX_LENGTH, nodes: RESCUE_NODES, first: true }).moves;
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
