import { test } from 'node:test'
import assert from 'node:assert/strict'
import { watchChapterMedia } from '../src/components/chapterMedia.js'

function leg(lazy) {
  return {
    attributes: new Set(),
    querySelector(selector) {
      return selector === 'img[loading="lazy"]' && lazy
    },
    setAttribute(name) {
      this.attributes.add(name)
    },
    removeAttribute(name) {
      this.attributes.delete(name)
    },
  }
}

test('the flight warms lazy media once from the scrolling landmark, never the fixed frame', () => {
  const hero = leg(false), gallery = leg(true), phone = leg(true)
  const watching = new Set()
  let update
  class Observer {
    constructor(callback, { rootMargin }) {
      assert.ok(parseInt(rootMargin, 10) > 0)
      update = callback
    }
    observe(target) {
      watching.add(target)
    }
    unobserve(target) {
      watching.delete(target)
    }
    disconnect() {
      watching.clear()
    }
  }
  const leave = watchChapterMedia([hero, gallery, phone], Observer)
  assert.equal(hero.attributes.size, 0)
  assert.equal(watching.size, 2)
  assert.ok(gallery.attributes.has('data-media-pending'))
  update([{ target: gallery, isIntersecting: true }, { target: phone, isIntersecting: false }])
  assert.equal(gallery.attributes.size, 0)
  assert.ok(!watching.has(gallery))
  assert.ok(phone.attributes.has('data-media-pending'))
  update([{ target: gallery, isIntersecting: false }])
  assert.equal(gallery.attributes.size, 0)
  leave()
  assert.equal(phone.attributes.size, 0)
  assert.equal(watching.size, 0)
})

test('without an observer the site keeps native image loading', () => {
  const project = leg(true)
  watchChapterMedia([project], null)
  assert.equal(project.attributes.size, 0)
})
