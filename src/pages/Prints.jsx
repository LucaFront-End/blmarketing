import React from 'react'

// Source pixels. Keep the original photos and the live site's labels together.
const cholita = 'm_cholitaigg.jpg'
const gaori = 'm_gaorigg.jpg'
const reels = 'campaigns/rl_gaori.sushi.jpg'
const workshop = 'campaigns/velvet2.jpg'
const frames = {
  cake: [cholita, 276, 884, 265, 289],
  desserts: [cholita, 548, 459, 252, 357],
  brunch: [cholita, 3, 558, 265, 254],
  drink: [cholita, 276, 521, 264, 294],
  box: [reels, 2, 1147, 201, 246],
  pick: [reels, 618, 507, 200, 244],
  roll: [gaori, 3, 870, 265, 242],
  type: [gaori, 277, 432, 264, 354],
  room: ['velvet.jpg', 872, 110, 553, 701],
  quote: ['velvet.jpg', 126, 546, 393, 74],
  sofa: [workshop, 148, 183, 346, 231],
  curtain: [workshop, 542, 183, 346, 231],
  cloth: [workshop, 936, 183, 346, 231],
  kyoto: ['ruta.jpg', 754, 226, 242, 369],
  gates: ['ruta.jpg', 770, 292, 207, 285],
  fuji: ['ruta.jpg', 1011, 334, 166, 237],
  dates: ['ruta.jpg', 145, 483, 256, 50],
  length: ['ruta.jpg', 400, 483, 112, 50],
  seasons: ['cases/ruta2.jpg', 789, 530, 365, 292],
}

export function Cut({ name }) {
  const [file, x, y, w, h] = frames[name]
  const grid = file === cholita || file === gaori
  const width = grid || file === reels ? 820 : 1430
  const height = grid ? 1550 : file === reels ? 1460 : 900
  return (
    <svg className="px-cut" viewBox={[x, y, w, h].join(' ')} preserveAspectRatio="xMidYMid slice">
      <image href={'/assets/' + file} width={width} height={height} />
    </svg>
  )
}
