export interface Parcel {
  /** Weight in grams. */
  grams: number
}

/** The delivery fee in cents. Parcels over 2 kilograms cost more. */
export function deliveryFee({ grams }: Parcel): number {
  return grams > 2000 ? 1000 : 400
}

/**
 * What the customer gets back for a late parcel, in whole cents.
 */
export function refund(parcel: Parcel, daysLate: number): number {
  return Math.min(Math.floor(deliveryFee(parcel) / 3 * daysLate), Number(process.env.REFUND_LIMIT))
}
