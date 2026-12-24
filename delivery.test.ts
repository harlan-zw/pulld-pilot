import assert from 'node:assert/strict'
import test from 'node:test'
import { deliveryFee } from './delivery.ts'

test('a heavy parcel costs more', () => {
  assert.equal(deliveryFee({ grams: 5000 }), 1000)
})
