// Compare the same campaign spend across two denominators. Count distinct
// enquiries, not clicks or separate messages in one conversation.
export function coverageCost(spend, total, outside) {
  if (![spend, total, outside].every(Number.isSafeInteger) ||
      spend < 0 || total < 1 || outside < 0 || outside > total) return null
  const served = total - outside
  return { served, perEnquiry: spend / total, perLocal: served ? spend / served : null }
}

// One decision per in-area opportunity. The best case is a bound, not a forecast.
export function quoteCost(spend, served, quoted, pending) {
  if (![spend, served, quoted, pending].every(Number.isSafeInteger) ||
      spend < 0 || served < 0 || quoted < 0 || pending < 0 || quoted + pending > served) return null
  return {
    other: served - quoted - pending,
    current: quoted ? spend / quoted : null,
    ifAllQuoted: quoted + pending ? spend / (quoted + pending) : null,
  }
}
