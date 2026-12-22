const test = require('node:test');
const assert = require('node:assert/strict');
const plan = require('./plan');
test('empty', () => assert.equal(plan.minutes([]), 0));
test('sum', () => assert.equal(plan.minutes([25, 30]), 55));
test('negative', () => assert.throws(() => plan.minutes([-1]), RangeError));
