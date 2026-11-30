import test from 'node:test';
import assert from 'node:assert/strict';
import { validateShotList, shotListToCsv, shotListToMarkdown } from './index.js';

test('validates shot list, rolls up shoot hours, and exports CSV + Markdown', () => {
  const res = validateShotList([
    { scene: 1, shot: 'A', size: 'WS', movement: 'Static', lensMm: 24, durationSec: 6, setupMin: 20, description: 'Exterior studio establishing' },
    { scene: 1, shot: 'B', size: 'MCU', movement: 'Dolly In', lensMm: 50, durationSec: 12, setupMin: 15, description: 'Founder explains workflow' },
  ]);
  assert.equal(res.valid, true);
  assert.equal(res.summary.shotCount, 2);
  assert.equal(res.summary.totalRuntimeSec, 18);
  assert.equal(res.summary.totalSetupMin, 35);
  assert.match(shotListToCsv(res.shots), /"1A","1","WS"/);
  assert.match(shotListToMarkdown(res.shots), /\| 1B \| MCU \| Dolly In \|/);
});
