import test from 'node:test';
import assert from 'node:assert/strict';
import {flipRGBGridHorizontal} from '../../utils/cnnUtils';
test('horizontal flip preserves RGB channels and input', () => {
  const row = [[1,0,0],[0,0,1]];
  assert.deepEqual(flipRGBGridHorizontal([row]), [[[0,0,1],[1,0,0]]]);
  assert.equal(row[0][0],1);
});
