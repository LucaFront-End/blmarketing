// The headline test and the later cancellation check follow the same orders.
export const sampleChats = [18, 12]
export const sampleOrders = [3, 5]

// Spend is equal for both ads, so it cancels out in the cost-per-order ratio.
export function afterCancellations(cancelledB) {
  const [deliveredA, confirmedB] = sampleOrders
  const deliveredB = confirmedB - cancelledB
  return {
    deliveredA,
    deliveredB,
    change: deliveredB ? Math.round((deliveredA / deliveredB - 1) * 100) : null,
  }
}
