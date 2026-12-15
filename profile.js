'use strict'
const config = require('polymer-dhozil/config.json')

exports.networks = function networks() {
  return Object.keys(config.deploy).sort()
}

exports.proofMode = function proofMode() {
  return config.proofsEnabled ? 'enabled' : 'disabled'
}
