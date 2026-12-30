import { test } from "node:test";
import assert from "node:assert/strict";

import { briefLines, briefMessage, briefWhatsapp, emptyBrief, parseBrief } from "../lib/brief.ts";

const brief = {
  ...emptyBrief,
  type: "Bed or headboard",
  collection: "upholstered-beds",
  pattern: "Chevron",
  sizes: [
    { label: "Mattress size", value: "Queen (152 x 188 cm)" },
    { label: "Wall width", value: "" },
  ],
  colour: "Green",
  spaceType: "Residential",
  budgetRange: "Not sure yet",
};

test("only filled-in choices are listed, in order", () => {
  assert.deepEqual(briefLines(brief).map(([label]) => label), [
    "Piece", "Pattern", "Mattress size", "Colour", "For", "Budget",
  ]);
});

test("the form message leaves out what the form asks for itself", () => {
  const message = briefMessage(brief);
  assert.ok(message.includes("Pattern: Chevron"));
  assert.ok(!message.includes("Budget"));
  assert.ok(!message.includes("Residential"));
  assert.ok(message.length >= 10, "long enough for the form's minimum");
});

test("messages stay inside the form and link limits", () => {
  const long = { ...brief, notes: "x".repeat(5000) };
  assert.equal(briefMessage(long).length, 2000);
  assert.equal(briefWhatsapp(long).length, 1800);
});

test("parseBrief survives bad storage", () => {
  assert.equal(parseBrief(null), null);
  assert.equal(parseBrief("{not json"), null);
  assert.equal(parseBrief("[]"), null);
  assert.equal(parseBrief(JSON.stringify({ type: 5 })), null);
  assert.deepEqual(parseBrief(JSON.stringify({ ...brief, sizes: [{ label: "a" }, ...brief.sizes], extra: 1 })), brief);
});
