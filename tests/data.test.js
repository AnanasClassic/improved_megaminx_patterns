import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { Alg } from "cubing/alg";
import { puzzles } from "cubing/puzzles";

const patterns = JSON.parse(
  await readFile(new URL("../public/patterns.json", import.meta.url), "utf8")
);

test("contains 334 uniquely-addressable patterns", () => {
  assert.equal(patterns.length, 334);
  assert.equal(new Set(patterns.map(({ code }) => code)).size, patterns.length);
  assert.ok(patterns.every(({ code }) => /^[A-Z]\d{3}\.\d{2}$/.test(code)));
});

test("contains all three comparison states", () => {
  const states = new Set(
    patterns.map((pattern) => Math.sign(pattern.new_solution_length - pattern.old_solution_length))
  );
  assert.deepEqual([...states].sort(), [-1, 0, 1]);
});

test("all displayed Alpha Twizzle links are complete", () => {
  for (const pattern of patterns) {
    for (const field of [
      "old_alpha_twizzle_link",
      "alpha_twizzle_link",
      "minimal_ftm_alpha_twizzle_link"
    ]) {
      const link = new URL(pattern[field]);
      assert.equal(link.origin, "https://alpha.twizzle.net", `${pattern.code}: ${field}`);
      assert.equal(link.searchParams.get("puzzle"), "megaminx", `${pattern.code}: ${field}`);
      assert.ok(link.searchParams.get("alg"), `${pattern.code}: ${field}`);
      if (field === "old_alpha_twizzle_link") {
        assert.equal(link.searchParams.get("setup-anchor"), "start", `${pattern.code}: ${field}`);
      }
    }
  }
});

test("all preview and editor algorithms are valid for Megaminx", async () => {
  const kpuzzle = await puzzles.megaminx.kpuzzle();

  for (const pattern of patterns) {
    for (const field of [
      "old_twizzle_solution",
      "new_solution",
      "minimal_ftm_solution"
    ]) {
      assert.doesNotThrow(
        () => kpuzzle.algToTransformation(new Alg(pattern[field])),
        `${pattern.code}: ${field}`
      );
    }
  }
});

test("the published catalogue preserves every source record", async () => {
  const source = JSON.parse(
    await readFile(new URL("../data/patterns-source.json", import.meta.url), "utf8")
  );
  const records = patterns.map(({ old_twizzle_solution, old_alpha_twizzle_link, ...row }) => row);
  assert.deepEqual(records, source);
});

test("personal algorithms reproduce each visible pattern at the stated move count", async () => {
  const kpuzzle = await puzzles.megaminx.kpuzzle();
  // Centre stickers have no orientation marks on a standard Megaminx.
  function visibleState(algorithm) {
    const { CORNERS, EDGES, CENTERS } = kpuzzle.algToTransformation(algorithm).transformationData;
    return { CORNERS, EDGES, centers: CENTERS.permutation };
  }

  for (const pattern of patterns) {
    const expected = visibleState(pattern.old_twizzle_solution);
    const solutions = [
      ["new_solution", "alpha_twizzle_link"],
      ["minimal_ftm_solution", "minimal_ftm_alpha_twizzle_link"]
    ];
    if (pattern.minimal_qtm_solution) {
      solutions.push(["minimal_qtm_solution", "minimal_qtm_alpha_twizzle_link"]);
    }
    for (const [field, linkField] of solutions) {
      const algorithm = pattern[field];
      const label = pattern.code + " " + field;
      assert.deepEqual(visibleState(algorithm), expected, label);
      const moves = algorithm.trim().split(/\s+/).filter(move => !move.includes("v"));
      assert.equal(moves.length, pattern[field + "_length"], label);
      const link = new URL(pattern[linkField]);
      assert.equal(link.origin, "https://alpha.twizzle.net", label);
      assert.equal(link.searchParams.get("puzzle"), "megaminx", label);
      const editorAlg = link.searchParams.get("alg");
      assert.equal(editorAlg.trim().replace(/\s+/g, " "), algorithm.trim().replace(/\s+/g, " "), label);
    }
  }
});

test("the raw paths and Twizzle notation agree on the move metrics", () => {
  for (const p of patterns) {
    for (const field of ["new_solution", "minimal_ftm_solution"]) {
      const raw = p["raw_" + field].split(".");
      const turns = p[field].trim().split(/\s+/).filter(m => !m.includes("v"));
      const label = p.code + " " + field;
      assert.equal(raw.length, turns.length, label);
      const inner = raw.filter(m => m.includes("_")).length;
      assert.equal(inner, turns.filter(m => m.startsWith("2")).length, label);
      if (field === "minimal_ftm_solution") assert.equal(inner, 0, label);
    }
    assert.ok(p.new_solution_length <= p.minimal_ftm_solution_length, p.code);
  }
});

test("Superflip flips every edge in place and leaves the corners solved", async () => {
  const puzzle = await puzzles.megaminx.kpuzzle();
  const superflip = patterns.find(p => p.code === "U300.01");
  const { EDGES, CORNERS, CENTERS } = puzzle.algToTransformation(superflip.new_solution).transformationData;
  assert.ok(superflip.new_solution_length <= 42);
  assert.ok(superflip.minimal_ftm_solution_length <= 46);
  assert.ok(superflip.minimal_qtm_solution_length <= 51);
  const singleTurns = superflip.minimal_qtm_solution.split(/\s+/);
  assert.ok(singleTurns.every(move => /^(U|D|L|R|F|B|BL|BR|FL|FR|DL|DR)'?$/.test(move)));
  assert.deepEqual(
    superflip.raw_minimal_qtm_solution.split("."),
    singleTurns.map(move => move.endsWith("'") ? move.slice(0, -1) : move + "'")
  );
  for (const orbit of [EDGES, CORNERS, CENTERS]) {
    assert.ok(orbit.permutation.every((x, i) => x === i));
  }
  assert.deepEqual(EDGES.orientationDelta, Array(30).fill(1));
  assert.deepEqual(CORNERS.orientationDelta, Array(20).fill(0));
});
