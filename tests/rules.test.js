"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const trailing = require("../src/rules/no-trailing-space");
const heading = require("../src/rules/heading-increment");

test("no-trailing-space flags padded line", () => {
  const problems = trailing.check(["alpha   ", "beta"]);
  assert.equal(problems.length, 1);
  assert.equal(problems[0].line, 1);
});

test("no-trailing-space ignores blank lines", () => {
  const problems = trailing.check(["alpha", "   ", "beta"]);
  assert.deepEqual(problems, []);
});

test("heading-increment allows h1 -> h2 -> h3", () => {
  const problems = heading.check(["# a", "## b", "### c"]);
  assert.deepEqual(problems, []);
});

test("heading-increment flags skipped level", () => {
  const problems = heading.check(["# a", "### c"]);
  assert.equal(problems.length, 1);
  assert.match(problems[0].message, /h1 to h3/);
});
