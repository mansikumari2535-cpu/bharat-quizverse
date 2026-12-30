import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isStreakMilestoneCount,
  playBadgeUnlockSound,
  playCheckInSound,
  playClickSound,
  playCorrectSound,
  playStreakMilestoneSound,
  playVictorySound,
  playWrongSound,
} from './soundEffects.ts';

test('isStreakMilestoneCount flags standard streak milestones and rejects non-milestones', () => {
  for (const milestone of [3, 5, 7, 10, 14, 21, 30, 50, 100]) {
    assert.equal(isStreakMilestoneCount(milestone), true, `Expected ${milestone} to be a milestone`);
  }
  for (const other of [0, 1, 2, 4, 6, 8, -3, Number.NaN]) {
    assert.equal(isStreakMilestoneCount(other), false, `Expected ${other} not to be a milestone`);
  }
});

test('sound effect helpers safely no-op outside browser AudioContext', () => {
  assert.doesNotThrow(() => {
    playClickSound();
    playCorrectSound(1);
    playCorrectSound(2);
    playWrongSound();
    playStreakMilestoneSound();
    playVictorySound();
    playCheckInSound();
    playBadgeUnlockSound();
  });
});
