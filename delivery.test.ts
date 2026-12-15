import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { deliveryFee } from './delivery.ts'

test('Delivery costs 600 cents below $50 and is free from $50', () => {
  assert.equal(deliveryFee(100), 600)
  assert.equal(deliveryFee(4999), 600)
  assert.equal(deliveryFee(5000), 0)
  assert.equal(deliveryFee(5001), 0)
})

test('Delivery still costs 600 cents when discounts reduce the subtotal to zero', () => {
  const subtotal = 5000
  const discount = 5000
  assert.equal(deliveryFee(subtotal - discount), 600)
  assert.equal(deliveryFee(subtotal - 1), 600)
})
