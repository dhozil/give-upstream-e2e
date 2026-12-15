'use strict'
const { networks, proofMode } = require('./profile')
console.log('Deployment networks', networks().join(', '))
console.log('Proofs', proofMode())
