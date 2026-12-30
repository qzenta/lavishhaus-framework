import { test } from "node:test";
import assert from "node:assert/strict";

import { doorCheck, planRoom, readCm } from "../lib/fit.ts";

const levels = (plan) => plan.checks.map((c) => c.level);

test("bed centred on the wall, 75 cm guide", () => {
  const plan = planRoom({ type: "bed", roomWidth: 302, roomLength: 263, width: 152, depth: 188 });
  assert.deepEqual([plan.left, plan.right, plan.bottom], [75, 75, 75]);
  assert.equal(plan.level, "good");
  assert.equal(planRoom({ type: "bed", roomWidth: 300, roomLength: 263, width: 152, depth: 188 }).level, "tight");
});

test("bed in the corner has one open side", () => {
  const plan = planRoom({ type: "bed", roomWidth: 200, roomLength: 300, width: 91, depth: 188, corner: true });
  assert.equal(plan.x, 0);
  assert.equal(plan.checks[0].gap, 109);
  assert.equal(plan.level, "good");
});

test("a piece bigger than the room is a no", () => {
  const plan = planRoom({ type: "bed", roomWidth: 150, roomLength: 400, width: 183, depth: 188 });
  assert.equal(plan.level, "no");
  assert.equal(planRoom({ type: "tv", roomWidth: 200, roomLength: 400, width: 240, depth: 40 }).checks[0].text, "40 cm wider than the wall.");
});

test("dining thresholds", () => {
  const at = (gap) => planRoom({ type: "dining", roomWidth: 100 + gap * 2, roomLength: 1000, width: 100, depth: 100 }).checks[0];
  assert.equal(at(80).level, "tight");
  assert.match(at(81).text, /not to pass/);
  assert.match(at(91).text, /edge past/);
  assert.match(at(112).text, /walk past/);
});

test("sofa walkway counts what stands opposite", () => {
  const base = { type: "sofa", roomWidth: 400, roomLength: 250, width: 220, depth: 95 };
  assert.deepEqual(levels(planRoom(base)), ["good", "good"]);
  assert.deepEqual(levels(planRoom({ ...base, opposite: 65 })), ["good", "tight"]);
});

test("island aisles", () => {
  const at = (gap) => planRoom({ type: "island", roomWidth: 200 + gap * 2, roomLength: 1000, width: 200, depth: 90 }).checks[0].level;
  assert.deepEqual([90, 100, 107, 122].map(at), ["tight", "tight", "good", "good"]);
});

test("door and input reading", () => {
  assert.equal(doorCheck(81, [220, 95, 80]).level, "good");
  assert.equal(doorCheck(81, [220, 95, 85]).level, "tight");
  assert.deepEqual(["350", " 80", "", "0", "-5", "3.5", "2001", "abc"].map(readCm), [350, 80, null, null, null, null, null, null]);
});
