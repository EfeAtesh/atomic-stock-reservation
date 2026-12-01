const { test } = require('node:test');
const assert = require('node:assert/strict');
const { demo } = require('./app.cjs');

test('two processes reserve the last unit exactly once', async () => {
  const { results, remaining } = await demo();
  assert.deepEqual(results.sort(), ['reserved', 'sold out']);
  assert.equal(remaining, 0);
});
