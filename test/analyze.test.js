import { test } from "node:test";
import assert from "node:assert";
import { epley, bestSet, diagnose, analyze } from "../src/analyze.js";

test("epley", () => {
  assert.equal(epley(100, 1), 100);
  assert.ok(Math.abs(epley(100, 10) - 133.33) < 0.1);
  assert.equal(epley(0, 5), 0);
});

test("bestSet skips warmups", () => {
  const b = bestSet([{ weight_kg: 140, reps: 1, type: "warmup" }, { weight_kg: 100, reps: 5, type: "normal" }]);
  assert.equal(b.weight, 100);
});

const series = (e1rms) => e1rms.map((e, i) => ({ date: `2026-01-${String(i + 1).padStart(2, "0")}`, e1rm: e, weight: e * 0.85, reps: 5, volume: 2000 }));

test("progressing", () => assert.equal(diagnose(series([100, 102, 104, 106, 108, 110])).status, "progressing"));
test("plateau", () => assert.equal(diagnose(series([100, 104, 108, 108.2, 107.8, 108.1, 107.9, 108])).status, "plateau"));
test("fatigued", () => assert.equal(diagnose(series([100, 105, 110, 108, 104, 101, 99])).status, "fatigued"));
test("not enough data", () => assert.equal(diagnose(series([100, 101])).status, "not-enough-data"));

test("analyze groups by exercise", () => {
  const w = [{ start_time: "2026-01-01", exercises: [{ title: "Squat", sets: [{ weight_kg: 100, reps: 5, type: "normal" }] }] }];
  const out = analyze(w);
  assert.equal(out[0].title, "Squat");
  assert.equal(out[0].series.length, 1);
});
