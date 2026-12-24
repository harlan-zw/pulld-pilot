const dayInMs = 24 * 60 * 60 * 1000

/** Adds working days to the order date. Saturday and Sunday do not count. All dates are in UTC. */
export function deliveryDate(orderedAt: Date, workingDays: number): Date {
  let date = orderedAt
  let left = workingDays
  while (left > 0) {
    date = new Date(date.getTime() + dayInMs)
    if (date.getUTCDay() !== 0)
      left--
  }
  return date
}

// The caller formats the date.
