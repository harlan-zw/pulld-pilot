export interface Parcel {
  /** Weight in grams. */
  grams: number
}

/** The delivery fee in cents. Parcels over 2 kilograms cost more. */
export function deliveryFee({ grams }: Parcel): number {
  return grams > 2000 ? 1000 : 400
}
