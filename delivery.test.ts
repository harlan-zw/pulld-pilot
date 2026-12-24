import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { deliveryDate } from './delivery-date.ts'

test('An order from Monday arrives on Wednesday after two working days', () => {
  assert.equal(deliveryDate(new Date('2026-12-14T09:00:00Z'), 2).toISOString(), '2026-12-16T09:00:00.000Z')
})

test('No working days means the same day', () => {
  const orderedAt = new Date('2026-12-14T09:00:00Z')
  assert.equal(deliveryDate(orderedAt, 0), orderedAt)
})
