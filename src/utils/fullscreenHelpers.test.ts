import assert from 'node:assert/strict';
import test from 'node:test';
import {
  canUseNativeFullscreen,
  exitNativeFullscreen,
  getNativeFullscreenElement,
  requestNativeFullscreen,
} from './fullscreenHelpers';

test('getNativeFullscreenElement returns standard or webkit fullscreen element', () => {
  const fakeEl = {} as Element;
  assert.equal(getNativeFullscreenElement({ fullscreenElement: fakeEl }), fakeEl);
  assert.equal(
    getNativeFullscreenElement({ webkitFullscreenElement: fakeEl }),
    fakeEl
  );
  assert.equal(getNativeFullscreenElement({}), null);
  assert.equal(getNativeFullscreenElement(null), null);
});

test('canUseNativeFullscreen detects standard and webkit APIs', () => {
  assert.equal(canUseNativeFullscreen({ requestFullscreen: async () => {} }), true);
  assert.equal(
    canUseNativeFullscreen({ webkitRequestFullscreen: () => {} }),
    true
  );
  assert.equal(canUseNativeFullscreen({}), false);
  assert.equal(canUseNativeFullscreen(null), false);
});

test('requestNativeFullscreen returns true on success and false when rejected', async () => {
  let called = false;
  const ok = await requestNativeFullscreen({
    requestFullscreen: async () => {
      called = true;
    },
  });
  assert.equal(ok, true);
  assert.equal(called, true);

  const denied = await requestNativeFullscreen({
    requestFullscreen: async () => {
      throw new Error('Permissions policy blocked');
    },
  });
  assert.equal(denied, false);
});

test('exitNativeFullscreen exits cleanly and handles errors safely', async () => {
  let exited = false;
  const ok = await exitNativeFullscreen({
    exitFullscreen: async () => {
      exited = true;
    },
  });
  assert.equal(ok, true);
  assert.equal(exited, true);

  const failed = await exitNativeFullscreen({
    webkitExitFullscreen: () => {
      throw new Error('Not active');
    },
  });
  assert.equal(failed, false);
});
