const assert = require("node:assert");
const { test } = require("node:test");
const { greet, farewell } = require("./greet");

test("greets by name", () => {
  assert.strictEqual(greet("Ada"), "Hello, Ada!");
});

test("says goodbye by name", () => {
  assert.strictEqual(farewell("Ada"), "Goodbye, Ada!");
});
