const freeDeliveryThresholdCents = 5000
const deliveryFeeCents = 600

/** The caller supplies the final subtotal in cents after discounts. */
export function deliveryFee(finalSubtotalCents: number): number {
  return finalSubtotalCents >= freeDeliveryThresholdCents ? 0 : deliveryFeeCents
}
