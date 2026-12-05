const assert = require("node:assert");
const { test } = require("node:test");
const { greet, shout } = require("./greet");

test("greets by name", () => {
  assert.strictEqual(greet("Ada"), "Hello, Ada!");
});

test("shouts upper-cased with trailing bang", () => {
  assert.strictEqual(shout("hello"), "HELLO!");
});
