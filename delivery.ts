/** Delivery costs 600 cents below $50. All values are in cents. */
export function deliveryFee(subtotalCents: number): number {
  return subtotalCents >= 5000 ? 0 : 600
}
