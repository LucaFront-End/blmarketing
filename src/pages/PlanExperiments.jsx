import React, { useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import { href } from './routes.js'

// The photographs are crops of Cholita's public Instagram grid. All captions are new examples.
const frames = [
  [549, 192, 265, 259],
  [276, 521, 264, 294],
  [277, 871, 264, 307],
  [548, 515, 265, 299],
  [3, 558, 265, 254],
]
function PhotoWindow({ n }) {
  const [left, top, width, height] = frames[n]
  return (
    <span className="px-photo" style={{ aspectRatio: width + '/' + height }}>
      <img
        alt=""
        loading="lazy"
        decoding="async"
        src="/assets/m_cholitaigg.jpg"
        style={{
          width: (820 / width) * 100 + '%',
          height: (1550 / height) * 100 + '%',
          left: (-left / width) * 100 + '%',
          top: (-top / height) * 100 + '%',
        }}
      />
    </span>
  )
}
export function Week({ en }) {
  const [day, setDay] = useState(2)
  const t = (es, eng) => (en ? eng : es)
  const items = [
    [
      t('Lunes', 'Monday'),
      t('Historia con encuesta', 'Story poll'),
      t('¿Café frío o caliente para arrancar la semana?', 'Starting the week with iced or hot coffee?'),
      t(
        'Usamos la encuesta para saber qué bebida conviene mostrar en el próximo video.',
        'Use the poll to decide which drink to show in the next video.',
      ),
    ],
    [
      t('Martes', 'Tuesday'),
      t('Reel e historia', 'Reel and story'),
      t(
        'Primero el hielo. Después, el café. El chocolate lo dejamos para el final.',
        'Ice first. Then coffee. Save the chocolate for last.',
      ),
      t(
        'Reel con tres tomas verticales de la preparación. En la historia, compartimos el video y preguntamos con qué lo acompañarías.',
        'A reel with three vertical shots of the drink being made. The story shares the video and asks what you’d pair with it.',
      ),
    ],
    [
      t('Miércoles', 'Wednesday'),
      t('Historia con preguntas', 'Story question'),
      t(
        'Si te guardamos la última porción, ¿con quién la compartís?',
        'If we save you the last slice, who are you sharing it with?',
      ),
      t(
        'Una foto de la vitrina y espacio para responder. Revisamos cuánta gente participa antes de repetir el formato.',
        'A photo from the pastry counter and space to reply. We check how many people responded before repeating the format.',
      ),
    ],
    [
      t('Jueves', 'Thursday'),
      t('Carrusel e historia', 'Carousel and story'),
      t(
        'Tres opciones dulces para la misma mesa. ¿Cuál pedirías primero?',
        'Three sweet picks for one table. Which would you order first?',
      ),
      t(
        'Carrusel con un primer plano por postre. La historia muestra la mesa completa y lleva al posteo.',
        'A carousel with one close-up per dessert. The story shows the whole table and links to the post.',
      ),
    ],
    [
      t('Viernes', 'Friday'),
      t('Historia con enlace', 'Story link'),
      t(
        '¿Ya armaron el plan del sábado? Miren lo que trae el brunch.',
        'Saturday plans? Take a look at what comes with brunch.',
      ),
      t(
        'Sumamos un enlace a la carta y medimos cuántas personas lo abren antes del fin de semana.',
        'Link to the menu and track how many people open it before the weekend.',
      ),
    ],
  ]
  const [date, format, caption, note] = items[day]
  return (
    <section className="px-week" aria-labelledby="px-week-title">
      <p className="pk-kicker">
        <Icon name="schedule" />
        {t('Calendario de ejemplo', 'Sample calendar')}
      </p>
      <h2 className="pk-heading" id="px-week-title">
        {t('Una semana en Cholita', 'A week at Cholita')}
        <i>.</i>
      </h2>
      <p>
        {t(
          'Elegí un día para ver qué publicaríamos. Esta semana usamos uno de los dos reels del mes.',
          'Pick a day to see what we’d post. This week uses one of the two monthly reels.',
        )}
      </p>
      <div className="px-fan" role="group" aria-label={t('Día de la semana', 'Day of the week')}>
        {items.map(([name], i) => (
          <button
            type="button"
            key={name}
            aria-pressed={day === i}
            aria-label={name}
            onClick={() => setDay(i)}
            style={{ '--arc': (i - 2) * 5 + 'deg', '--dip': (i - 2) ** 2 * 2.5 + '%' }}
          >
            <PhotoWindow n={i} />
            <b>
              <span>{name.slice(0, 3)}</span>
              <span>{name.slice(3)}</span>
            </b>
          </button>
        ))}
      </div>
      <div className="px-sheet" aria-live="polite" aria-atomic="true">
        <div key={day}>
          <div>
            <p className="pk-kicker">
              <Icon name={day === 1 ? 'video' : 'chat'} />
              {date} · {format}
            </p>
            <blockquote>“{caption}”</blockquote>
          </div>
          <div>
            <p>{note}</p>
            <a className="pk-textlink" href={href('cho', en)}>
              {t('Ver el caso de Cholita Café', 'See the Cholita Café case study')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
export function Booking({ en }) {
  const t = (es, eng) => (en ? eng : es)
  const [choice, change] = useState(0)
  const scenarios = [
    [
      t('Menú para dos', 'Dinner for two'),
      t('¿Cenamos sushi?', 'Sushi tonight?'),
      t('Una selección de rolls y nigiris para compartir.', 'A selection of rolls and nigiri to share.'),
      t(
        '¡Hola! Vi el menú para dos. ¿Podemos pedirlo sin salmón?',
        'Hi! I saw the dinner for two. Can we order it without salmon?',
      ),
      t(
        '¡Sí! Podemos cambiarlo por langostinos. ¿Para qué día quieren reservar?',
        'Yes! We can swap it for prawns. What day would you like to book?',
      ),
      t('El viernes, ¿tienen mesa a las 21?', 'Friday. Do you have a table at 9 pm?'),
      t(
        'Si la misma duda se repite, probamos una versión del menú que muestre las opciones de cambio antes de abrir el chat.',
        'If the question keeps coming up, we test a menu that shows substitutions before visitors open the chat.',
      ),
    ],
    [
      t('Reserva de grupo', 'Group booking'),
      t('La mesa más larga', 'A longer table'),
      t(
        'Cumplí años con sushi y elegí el horario de tu cena.',
        'Celebrate with sushi and choose your dinner time.',
      ),
      t(
        'Quiero festejar mi cumple. ¿Entran ocho?',
        'I’d like to celebrate my birthday. Can you fit eight people?',
      ),
      t(
        '¡Sí! Para ocho podemos armar una mesa en el salón. ¿Qué día tenías en mente?',
        'Yes! We can set up a table for eight inside. Do you have a date in mind?',
      ),
      t('El sábado. ¿Cómo dejo la seña?', 'Saturday. How do I pay a deposit?'),
      t(
        'Si las consultas se frenan en la seña, aclaramos las condiciones de reserva en la web y medimos cuántas mesas se confirman.',
        'If enquiries stall at the deposit, we clarify the booking policy online and track confirmed tables.',
      ),
    ],
  ]
  const [name, title, description, lead, reply, request, next] = scenarios[choice]
  return (
    <section className="px-booking" aria-labelledby="px-chat-title">
      <div className="px-brief">
        <p className="pk-kicker">
          <Icon name="target" />
          {t('Campaña simulada · Restaurante', 'Simulated campaign · Restaurant')}
        </p>
        <h2 id="px-chat-title" className="pk-heading">
          {t('Dos motivos para reservar', 'Two reasons to book')}
          <i>.</i>
        </h2>
        <p>
          {t(
            'Elegí qué ofrecer. Cambian el anuncio, la consulta y lo que revisaríamos en la reunión semanal.',
            'Choose an offer to change the ad, the conversation and what we’d review during our weekly call.',
          )}
        </p>
        <div className="px-options" role="group" aria-label={t('Tipo de reserva', 'Booking type')}>
          {scenarios.map(([label], i) => (
            <button key={label} type="button" aria-pressed={i === choice} onClick={() => change(i)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="px-journey" aria-live="polite" aria-atomic="true">
        <div key={name} className="px-ad" data-variant={choice}>
          <img src="/assets/captacion.webp" width="760" height="507" alt="" loading="lazy" />
          <div>
            <span>{t('Publicidad · Instagram', 'Sponsored · Instagram')}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </div>
        <div key={'chat' + choice} className="px-chat">
          <p className="pk-kicker">
            <Icon name="wa" /> {t('WhatsApp · Ejemplo', 'WhatsApp · Sample')}
          </p>
          {[lead, reply, request].map((line, i) => (
            <p className="px-bubble" key={i}>
              <span className="pk-hidden">
                {i === 1 ? t('Restaurante. ', 'Restaurant. ') : t('Cliente. ', 'Customer. ')}
              </span>
              {line}
            </p>
          ))}
        </div>
        <div className="px-follow">
          <p>
            <strong>{t('Tu equipo responde. ', 'Your team replies. ')}</strong>
            {t(
              'Nos cuenta si hubo reserva, cancelación o solo una pregunta. Registramos una reserva cuando el local la confirma.',
              'Tell us whether it was a booking, cancellation or just a question. We count bookings once your team confirms them.',
            )}
          </p>
          <p>
            <strong>{t('BL ajusta la campaña. ', 'BL adjusts the campaign. ')}</strong>
            {next}
          </p>
        </div>
      </div>
    </section>
  )
}
export function ChannelTest({ en, sample }) {
  const t = (es, eng) => (en ? eng : es)
  const [meta, setMeta] = useState(100)
  const a = sample.bars[0][1] * 100
  const b = sample.bars[1][1] * meta
  const fmt = (n) => n.toLocaleString(en ? 'en-US' : 'es-AR', { maximumFractionDigits: 1 })
  const share = (b / (a + b)) * 100
  const relative = (Math.max(a, b) / Math.min(a, b) - 1) * 100
  const lead = a > b ? 'Google' : 'Meta'
  return (
    <section className="px-channels pk-section" id="informe">
      <div className="px-channelintro">
        <p className="pk-kicker">
          <Icon name="report" />
          {t('Informe mensual · Datos simulados', 'Monthly report · Simulated data')}
        </p>
        <h2 className="pk-heading">{sample.title}</h2>
        <p>
          {sample.context} {sample.insight}
        </p>
      </div>
      <div className="px-balance">
        <div className="px-graphic">
          <svg className="px-ring" aria-hidden="true" viewBox="0 0 300 300">
            <ellipse
              cx="150"
              cy="150"
              rx="146"
              ry="71"
              transform="rotate(-42,150,150)"
              fill="none"
              stroke="#8f80cf"
              strokeOpacity=".44"
            />
            <g fill="none" strokeWidth="25" transform="rotate(-90,150,150)">
              <circle cx="150" cy="150" r="112" stroke="#7761bb" pathLength="100" />
              <circle
                className="px-segment"
                cx="150"
                cy="150"
                r="112"
                pathLength="100"
                stroke="#ff9964"
                strokeDasharray={share + ' 100'}
              />
            </g>
          </svg>
          <div className="px-center" aria-hidden="true">
            <b>{lead}</b>
            <strong>+{fmt(relative)}%</strong>
          </div>
          <div className="px-legend">
            <span>
              {sample.bars[0][0]} <b>{fmt(100 - share)}%</b>
            </span>
            <span>
              {sample.bars[1][0]} <b>{fmt(share)}%</b>
            </span>
          </div>
          <p>
            {t('Participación en el margen total antes de pauta', 'Share of total margin before ad spend')}
          </p>
        </div>
        <div className="px-console">
          <h3>{t('¿Y si cada venta deja un margen distinto?', 'What if margins differ by channel?')}</h3>
          <p>
            {t(
              'Tomamos como base 100 puntos de margen por venta en Google. Mové el control para cambiar cuánto deja una venta en Meta.',
              'We use 100 margin points for each sale on Google. Adjust the slider to change the margin on a Meta sale.',
            )}
          </p>
          <label htmlFor="px-margin">
            {t('Margen por venta en Meta', 'Margin per Meta sale')} <b>{meta}</b>
          </label>
          <input
            id="px-margin"
            type="range"
            step="5"
            min="50"
            max="200"
            value={meta}
            onChange={(e) => setMeta(Number(e.target.value))}
            aria-valuetext={meta + t(' puntos', ' points')}
          />
          <div className="px-scale">
            <span>50</span>
            <button type="button" disabled={meta === 100} onClick={() => setMeta(100)}>
              {t('Igualar márgenes', 'Set equal margins')}
            </button>
            <span>200</span>
          </div>
          <div aria-live="polite" aria-atomic="true" className="px-result">
            <b>
              {lead}
              {t(' aporta un ', ' contributes ')}
              {fmt(relative)}
              {t(' % más de margen total.', '% more total margin.')}
            </b>{' '}
            {t('Con las mismas ventas, Google suma ', 'Holding sales constant, Google contributes ')}
            {a}
            {t(' puntos y Meta, ', ' points and Meta contributes ')}
            {b}.
          </div>
        </div>
      </div>
      <p className="px-testnote">
        <strong>
          {t('Qué probaríamos con los datos iniciales. ', 'What we’d test with the original data. ')}
        </strong>
        {sample.next}
      </p>
    </section>
  )
}
