import test from "node:test";
import assert from "node:assert/strict";
import { compute } from "../src/lib/math.ts";
for (const [k, v, out] of [
  ["compound-interest", [100, 10, 2, 2], 121.550625],
  ["compound-interest", [5000, 0, 5, 12], 5000],
  ["sip", [100, 0, 1], 1200],
  ["sip", [100, 12, 1], 1280.93],
  ["lumpsum", [100, 10, 2], 121],
  ["cagr", [100, 81, 2], -10],
  ["stock-average", [10, 2, 20, 3], 16],
])
  test(k + v, () => assert.ok(Math.abs(compute(k, v) - out) < 0.01));
