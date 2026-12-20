// The 3D director fixes every .act in the viewport. Native lazy loading alone
// can then start every image, even when its slide is several screens away.
// Observe the scroll landmarks instead. Once warmed, a slide stays available
// when scrolling back or changing between the static and 3D layouts.
export function watchChapterMedia(landmarks, Observer = globalThis.IntersectionObserver) {
  if (!Observer) return
  const pending = new Set()
  const observer = new Observer(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !pending.delete(target)) continue
        target.removeAttribute('data-media-pending')
        observer.unobserve(target)
      }
    },
    { rootMargin: '1400px 0px' },
  )
  for (const leg of landmarks) {
    if (!leg.querySelector('img[loading="lazy"]')) continue
    leg.setAttribute('data-media-pending', '')
    pending.add(leg)
    observer.observe(leg)
  }
  return () => {
    observer.disconnect()
    for (const leg of pending) leg.removeAttribute('data-media-pending')
    pending.clear()
  }
}
