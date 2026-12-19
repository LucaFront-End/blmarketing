// Shared by the home orbit, the agency flight and the client wall.
// The order is also the order in which the astronaut presents the marks.
export const clients = [
  { name: 'Devré', page: 'story-devre', file: 'devre.png', width: 0.88, ratio: 480 / 103 },
  {
    name: 'Cool Tejidos',
    page: 'story-cool',
    file: 'cool.webp',
    width: 0.666,
    ratio: 248 / 256,
    crop: [116, 120, 248, 256].map((n) => n / 480),
  },
  { name: 'Nataclor', page: 'story-nataclor', file: 'nataclor.png', width: 0.89, ratio: 480 / 85 },
  {
    name: 'Varvarco',
    page: 'story-varvarco',
    file: 'varvarco.png',
    width: 0.82,
    ratio: 432 / 269,
    base: '#153443',
  },
  { name: 'Cholita Café', page: 'cho', file: 'cholita.jpg', width: 1.01, ratio: 1 },
  { name: 'Jasman', page: 'site-jasman', file: 'jasman.png', width: 0.87, ratio: 480 / 124 },
  { name: 'Alma de Barrio', page: 'story-alma', file: 'alma.png', width: 1, ratio: 1 },
  { name: 'Susana Gatti', page: 'story-gatti', file: 'gatti.webp', width: 0.72, ratio: 440 / 427 },
]

export const logoURL = (client) => '/assets/clientes/' + client.file

// Use the same crop and aspect ratio as the canvas texture in brandOrbit.
export function badgeStyle({ width, ratio, crop }) {
  const [x, y, w, h] = crop ?? [0, 0, 1, 1]
  const dx = width / w
  const dy = width / ratio / h
  return {
    width: dx * 100 + '%',
    height: dy * 100 + '%',
    left: (0.5 - (x + w / 2) * dx) * 100 + '%',
    top: (0.5 - (y + h / 2) * dy) * 100 + '%',
  }
}

export const caseLabel = (client, en) => (en ? 'View case study for ' : 'Ver caso de ') + client.name
