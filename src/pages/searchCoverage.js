// Compare the same campaign spend across two denominators. Count distinct
// enquiries, not clicks or separate messages in one conversation.
export function coverageCost(spend, total, outside) {
  if (![spend, total, outside].every(Number.isSafeInteger) ||
      spend < 0 || total < 1 || outside < 0 || outside > total) return null
  const served = total - outside
  return { served, perEnquiry: spend / total, perLocal: served ? spend / served : null }
}
