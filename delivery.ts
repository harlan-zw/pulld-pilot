const freeDeliveryThresholdCents = 5000
const deliveryFeeCents = 600

/** Delivery costs 600 cents below $50. All values are in cents. */
export function deliveryFee(subtotalCents: number): number {
  return subtotalCents >= freeDeliveryThresholdCents ? 0 : deliveryFeeCents
}
