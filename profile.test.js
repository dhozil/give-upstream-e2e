const test = require('node:test')
const assert = require('node:assert/strict')
const { networks, proofMode } = require('./profile')

test('reads deployment profiles from the published package', () => {
  assert.deepEqual(networks(), ['base', 'optimism'])
  assert.ok(['enabled', 'disabled'].includes(proofMode()))
})
