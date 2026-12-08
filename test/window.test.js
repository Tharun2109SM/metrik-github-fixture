import assert from 'node:assert/strict';
import test from 'node:test';
import { countInWindow } from '../src/window.js';

test('counts both endpoints and repeated readings', () => {
  assert.equal(countInWindow([0, 1, 2, 2, 4], 1, 2), 3);
});
test('an empty series has zero matches', () => {
  assert.equal(countInWindow([], 1, 2), 0);
});
test('reversed bounds are rejected', () => {
  assert.throws(() => countInWindow([2], 3, 1), RangeError);
});

test('a zero-width interval counts exact matches only', () => {
  assert.equal(countInWindow([1, 2, 2, 3], 2, 2), 2);
});
