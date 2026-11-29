const assert = require("node:assert/strict");
const { test } = require("node:test");
const { drawError, drawWarning, drawInfo, default: drawLog } = require("../dist/index.js");
function capture(fn) {
  const lines = [];
  const original = console.log;
  console.log = line => lines.push(line);
  try { fn(); } finally { console.log = original; }
  return lines.join("\n").replace(/\x1b\[\d+m/g, "");
}

test("all entry points handle arbitrary thrown values", () => {
  for (const draw of [drawLog, drawError, drawWarning, drawInfo]) {
    for (const error of [null, undefined, 42, "plain error", Symbol("x"), Object.create(null), { get message() { throw Error("getter"); } }]) {
      assert.doesNotThrow(() => capture(() => draw(error)));
    }
    assert.match(capture(() => draw("plain error")), /plain error/);
  }
});

test("untrusted codes and messages cannot inject terminal controls or new log lines", () => {
  const result = capture(() => drawLog({ code: "\x1b[2J\nFAKE", message: "bad\r\n\x1b]52;payload\x07\u202e", severity: "warning" }));
  assert.match(result, /WARNING CODE/);
  assert.ok(!/[\x00-\x09\x0b-\x1f\x7f-\x9f\u202e]/.test(result));
  assert.ok(!result.includes("\nFAKE"));
  assert.ok(result.includes("\\u001b"));
});

test("severity, native errors, zero codes and length bound", () => {
  assert.match(capture(() => drawLog(new Error("ordinary"))), /ordinary/);
  assert.match(capture(() => drawLog({code: 0, message: "ok", severity: "info"})), /INFO CODE 0/);
  assert.match(capture(() => drawLog({message: "x".repeat(4000)})), /x{2048}…/);
  assert.ok(!capture(() => drawLog({message: "x".repeat(4000)})).includes("x".repeat(2049)));
});
