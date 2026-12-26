import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { LEVEL_4, cellsOf, solve, starsFor, tryMove, validate, verdictFor } from "./level";

const all = () => new Set(LEVEL_4.vehicles.map((v) => v.id));

describe("Level 4", () => {
  it("fits the 6 x 6 board with no overlaps", () => {
    assert.deepEqual(validate(LEVEL_4), []);
  });

  it("places each vehicle where the game does (front cell first)", () => {
    const byId = Object.fromEntries(LEVEL_4.vehicles.map((v) => [v.id, cellsOf(v)]));
    assert.deepEqual(byId["red-top"], [[5, 0], [4, 0]]);
    assert.deepEqual(byId.green, [[1, 2], [1, 1]]);
    assert.deepEqual(byId.red, [[2, 2], [2, 1]]);
    assert.deepEqual(byId.bus, [[3, 3], [2, 3], [1, 3]]);
    assert.deepEqual(byId["yellow-car"], [[4, 2], [4, 3]]);
    assert.deepEqual(byId.van, [[2, 5], [3, 5]]);
  });

  it("is solvable in 6 taps, one per vehicle, with no bumps", () => {
    const taps = solve(LEVEL_4);
    assert.ok(taps, "Level 4 should be solvable");
    assert.equal(taps.length, 6);
    assert.deepEqual([...taps].sort(), [...all()].sort());
  });

  it("clears when played tap by tap in the solver's order", () => {
    const remaining = all();
    for (const id of solve(LEVEL_4)!) {
      assert.equal(tryMove(LEVEL_4, remaining, id).kind, "exit", `${id} should drive out`);
      remaining.delete(id);
    }
    assert.equal(remaining.size, 0);
  });

  it("only lets the top red car and the van leave at the start", () => {
    const exits = [...all()].filter((id) => tryMove(LEVEL_4, all(), id).kind === "exit").sort();
    assert.deepEqual(exits, ["red-top", "van"]);
  });

  it("bumps a blocked car into the first vehicle ahead", () => {
    assert.deepEqual(tryMove(LEVEL_4, all(), "red"), { kind: "bump", id: "red", blockerId: "bus", freeCells: 0 });
    assert.deepEqual(tryMove(LEVEL_4, all(), "yellow-car"), { kind: "bump", id: "yellow-car", blockerId: "red-top", freeCells: 1 });
  });
});

describe("stars", () => {
  it("matches the game: 0 bumps Perfect, 1–2 Great, 3+ Cleared", () => {
    assert.deepEqual([0, 1, 2, 3, 7].map(starsFor), [3, 2, 2, 1, 1]);
    assert.deepEqual(([3, 2, 1] as const).map(verdictFor), ["Perfect!", "Great!", "Cleared!"]);
  });
});
