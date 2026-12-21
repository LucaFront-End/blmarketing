import { createHash } from 'node:crypto'

// Use the primary article, service or tool, excluding shared chrome, animation,
// hydration state and hashed build assets. The exact same check runs at build.
export function contentKey(html = '') {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]
  if (!main) return
  const content = main
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(svg|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<(a|img)\b[^>]*>/gi, (tag, type) => {
      const value = type === 'a' ? tag.match(/\shref="([^"]+)"/)?.[1] : tag.match(/\salt="([^"]+)"/)?.[1]
      return value ? ' ' + value + ' ' : ' '
    })
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (content) return createHash('sha256').update(content).digest('hex').slice(0, 32)
}

// A missing or stale entry is safer than a fabricated deploy timestamp.
export function verifiedLastmod(html, entry) {
  if (!entry || !entry.key || contentKey(html) !== entry.key) return
  const instant = Date.parse(entry.date)
  if (Number.isFinite(instant) && new Date(instant).toISOString() === entry.date) return entry.date
}
