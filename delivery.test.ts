import assert from 'node:assert/strict'
import test from 'node:test'
import { deliveryFee } from './delivery.ts'

test('a light parcel costs less', () => {
  assert.equal(deliveryFee({ grams: 200 }), 400)
})

test('a heavy parcel costs more', () => {
  assert.equal(deliveryFee({ grams: 5000 }), 1000)
})
