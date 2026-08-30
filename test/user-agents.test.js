'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { forPlatform } = require('../lib/user-agents');

test('uses Windows Firefox without macOS or Safari claims', () => {
  const presets = forPlatform('win32');
  assert.ok(Object.keys(presets).some((agent) => agent.includes('Windows NT 10.0')));
  assert.ok(!Object.keys(presets).some((agent) => agent.includes('Macintosh')));
  assert.ok(!Object.values(presets).includes('Safari'));
});

test('uses Linux Firefox without macOS or Safari claims', () => {
  const presets = forPlatform('linux');
  assert.ok(Object.keys(presets).some((agent) => agent.includes('X11; Linux x86_64')));
  assert.ok(!Object.keys(presets).some((agent) => agent.includes('Macintosh')));
  assert.ok(!Object.values(presets).includes('Safari'));
});

test('offers Safari only on macOS', () => {
  const presets = forPlatform('darwin');
  assert.ok(Object.keys(presets).some((agent) => agent.includes('Macintosh')));
  assert.ok(Object.values(presets).includes('Safari'));
});
