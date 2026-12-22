import React, { useState } from 'react'
import { Studio } from './Studio.jsx'
import { Arrow } from '../components/Header.jsx'
import { href } from './routes.js'
import { restaurants, zones, metrics, tally, csvPath } from './observatoryData.js'
import './observatory.css'

const stats = tally(restaurants)
const steps = ['menu', 'book', 'via']
const allThree = restaurants.filter(r => r.menu && r.book && r.wa).length
const districts = Object.entries(zones).map(([id, name]) => {
  const rows = restaurants.filter(r => r.district === id)
  return { id, name, rows, totals: tally(rows) }
})

function Flight({ en, step, onSelect, children, story }) {
  function showStage(button, index) {
    const root = button.closest('.studio')
    const span = root.offsetHeight - root.firstElementChild.offsetHeight
    if (span <= 1) return onSelect(index)
    window.scrollTo({
      top: window.scrollY + root.getBoundingClientRect().top + (index ? span * (index + .5) / 3 : 0),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  const t = (es, eng) => en ? eng : es
  const key = steps[step]
  return (
    <div className="ob-flight">
      <div className="ob-title">
        <span className="ob-over"><em /> {t('Observatorio BL', 'BL Observatory')} · 01</span>
        <h1>{t('¿Hay mesa','A table')}<br/>{t('para dos','for two')}<i>?</i></h1>
        <p>{t('Cómo se llega de la carta a la reserva en 30 restaurantes de Zona Norte.', 'From menu to booking at 30 restaurants in northern Buenos Aires.')}</p>
        <a className="ob-btn" href="#datos">{t('Explorar los datos','Explore the data')} <span>↓</span></a>
      </div>
      <div className="ob-orbit" aria-hidden="true">
        <div className="ob-globe" />
        <svg viewBox="0 0 400 400" className="ob-sketch">
          <circle cx="200" cy="200" r="167" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".5"/>
          <ellipse cx="200" cy="200" rx="199" ry="115" fill="none" stroke="currentColor" strokeWidth=".8" transform="rotate(-27 200 200)" opacity=".52"/>
          {restaurants.map((r,n) => <circle key={r.name} cx="200" cy="18" r={r[key] ? 5 : 3}
            transform={'rotate(' + (12*n) + ' 200 200)'} fill={r[key] ? 'currentColor' : 'white'} stroke="currentColor"/>)}
        </svg>
        <b className="ob-spark">✦</b><b className="ob-spark">✦</b>
      </div>
      {children}
      <div className="ob-counter" key={key}>
        <div><strong>{stats[key]}</strong><span>/ 30</span></div>
        <p>{story[step][1]}</p>
      </div>
      <div className="ob-trail" role="group" aria-label={t('Elegí un indicador', 'Choose an indicator')}>
        {steps.map((x,i) => <button type="button" key={x} aria-pressed={i===step} data-here={i===step}
          onClick={e=>showStage(e.currentTarget,i)}>0{i+1} · {story[i][0]}</button>)}
      </div>
    </div>
  )
}

function Directory({ en }) {
  const t = (es, eng) => en ? eng : es
  const [filter, setFilter] = useState('')
  const [zone, setZone] = useState('')
  const list = restaurants.filter(r => (!filter || r[filter]) && (!zone || r.district===zone))
  return (
    <section className="ob-dir" id="fuentes">
      <span className="ob-over">{t('Datos y fuentes','Records and sources')}</span>
      <h2>{t('Restaurante por restaurante','Restaurant by restaurant')}<i>.</i></h2>
      <p>{t('Abrí cada ficha para ver qué encontramos y consultar la fuente. Un guion indica que no pudimos verificar esa opción en la página observada.', 'Open a record for notes and the original page. A dash means we could not verify the option on the page we reviewed.')}</p>
      <div className="ob-tools">
        <label>{t('Partido','District')}
          <select value={zone} onChange={e=>setZone(e.target.value)}>
            <option value="">{t('Todos','All districts')}</option>
            {districts.map(d=><option value={d.id} key={d.id}>{d.name}</option>)}
          </select>
        </label>
        <label>{t('Acceso observado','Option observed')}
          <select value={filter} onChange={e=>setFilter(e.target.value)}>
            <option value="">{t('Todas las fichas','All entries')}</option>
            {Object.entries(metrics).map(([k,v])=><option key={k} value={k}>{v[+en]}</option>)}
          </select>
        </label>
        <a href={csvPath(en)} download>{t('Descargar las 30 fichas','Download all 30')} · CSV ↓</a>
      </div>
      <div className="ob-head" aria-hidden="true">
        <b>{t('Local','Place')}</b>
        {Object.keys(metrics).map(k=><span key={k}>{k==='via' ? t('Reserva por WA','Book via WA') : k==='wa' ? 'WA' : metrics[k][+en]}</span>)}
      </div>
      <div className="ob-rows" role="region" aria-label={t('Fichas de restaurantes', 'Restaurant records')}>
        {list.map(r=><details key={r.name}>
          <summary>
            <span><b>{r.name}</b><small>{r.locality}</small></span>
            {Object.entries(metrics).map(([k,v])=><span key={k} className="ob-mark" data-hit={r[k]}>
              <span className="sr">{v[+en]} · {r[k] ? t('Observado','Observed') : t('Sin verificar','Unverified')}</span>
              <span aria-hidden="true">{r[k]?'✓':'—'}</span>
            </span>)}
            <span aria-hidden="true" className="ob-cross">+</span>
          </summary>
          <div><p>{r.note[+en]}</p>
            <a href={r.url} target="_blank" rel="noopener noreferrer">{t('Ver página relevada','Visit source')} ↗</a></div>
        </details>)}
      </div>
      <div className="ob-count"><span role="status">{list.length} {t('de','of')} 30</span>
        <span>{t('WA significa WhatsApp.','WA stands for WhatsApp.')}</span>
        <button onClick={()=>{setFilter('');setZone('')}}>{t('Quitar filtros','Clear filters')}</button>
      </div>
    </section>
  )
}

export function Observatory({ en }) {
  const t = (es, eng) => en ? eng : es
  return (
    <div className="ob-page">
      <Studio id="observatory" en={en} stage={Flight} scene="services"/>
      <div className="ob-bound">
        <section id="datos">
          <span className="ob-over"><em /> {t('Buenos Aires · 22 de diciembre de 2026','Buenos Aires · 22 December 2026')}</span>
          <h2>{t('Un chat, ¿para qué?', 'What is the chat for?')}</h2>
          <p>{t(
            'En BL Marketing revisamos 30 páginas de restaurantes de Pilar, San Miguel y Tigre. Encontramos WhatsApp en ' + stats.wa + '. En ' + stats.via + ' el botón o el mensaje inicial del chat mencionaba la reserva de mesa. En las otras ' + (stats.wa-stats.via) + ' con WhatsApp, el enlace por sí solo no aclaraba si se podía reservar.',
            'BL Marketing reviewed 30 restaurant pages in Pilar, San Miguel and Tigre. We found WhatsApp on ' + stats.wa + '. Of those, ' + stats.via + ' mentioned table bookings on the chat button or in its prefilled message. The other ' + (stats.wa-stats.via) + ' did not specify table bookings on the link itself.'
          )}</p>
          <p>{t(
            'En ' + allThree + ' páginas coincidieron las tres opciones que buscamos primero. Había carta, una vía para iniciar una reserva y acceso a WhatsApp, aunque cada una podía llevar a un canal distinto.',
            'On ' + allThree + ' pages we found all three options together. There was a menu, a way to start a reservation and access to WhatsApp, sometimes through different channels.'
          )}</p>
          <div className="ob-districts">
            {districts.map(({id,name,rows,totals},index)=><article id={id} key={id}>
              <small>0{index+1} / {rows.length} {t('locales','venues')}</small>
              <h3>{name}</h3>
              {Object.entries(metrics).map(([k,names])=><div className="ob-stat" key={k}>
                <div>{names[+en]} <b>{totals[k]}/{rows.length}</b></div>
                <div aria-hidden="true">{rows.map(r=><span key={r.name} data-hit={r[k]} />)}</div>
              </div>)}
            </article>)}
          </div>
          <p className="ob-fine">{t('Cada marca representa un local. Las categorías se superponen. La muestra es intencional y describe solo las páginas elegidas.', 'Each mark represents a venue. Categories overlap. This purposive sample describes only the pages selected.')}</p>
          <div className="ob-links"><a className="ob-btn" href="#fuentes">{t('Ver los 30 locales','See all 30 venues')} ↓</a>
          <a href="#metodo">{t('Cómo lo medimos','How we measured it')} ↘</a></div>
        </section>
        <section className="ob-lessons">
          <span className="ob-over">{t('Tres decisiones de diseño','Three design decisions')}</span>
          <h2>{t('Antes de pedir la mesa','Before booking')}<i>.</i></h2>
          {[
            ['María Luján Ristorante',t('Separá pedidos y reservas','Separate orders from bookings'),t('María Luján usa mensajes de WhatsApp diferentes según la intención. Si usás el mismo número, prepará dos textos, uno con fecha y cantidad de personas, otro con el detalle del pedido.', 'María Luján uses different WhatsApp messages for orders and bookings. If you share a number, prepare one message with a date and party size and another with the order.')],
            ['Alma de Barrio',t('Conservá la sucursal elegida','Keep the chosen location'),t('Alma de Barrio identifica a Muñiz en la carta y permite seleccionar el local al reservar. Para probar tu recorrido, abrí el enlace de una sucursal y revisá en qué momento tenés que volver a elegirla.', 'Alma de Barrio identifies Muñiz on its menu and allows branch selection when booking. Open a link for one branch and note when customers need to select it again.')],
            ['Don Giovanni Ristorante',t('Dale un lugar propio al restaurante','Make the restaurant easy to find'),t('En el Sheraton Pilar, Don Giovanni tiene una página con carta y reserva de mesa. Si compartís edificio o sitio con otro negocio, aclarar qué se reserva ayuda a elegir el botón correcto.', 'Don Giovanni has its own menu and table reservation page at Sheraton Pilar. If your venue shares a site with another business, label exactly what each button books.')],
          ].map(([name,title,copy],i)=><article key={name}><strong>0{i+1}</strong><div><h3>{title}</h3><p>{copy}</p>
            <a href={restaurants.find(r=>r.name===name).url} target="_blank" rel="noopener noreferrer">{name} ↗</a></div></article>)}
        </section>
        <Directory en={en}/>
        <section id="metodo">
          <span className="ob-over">{t('Ficha técnica · Edición 01','Method · Edition 01')}</span>
          <h2>{t('Cómo lo medimos','How we measured it')}<i>.</i></h2>
          <p>{t('El 22 de diciembre de 2026 elegimos diez restaurantes con atención en mesa por partido. Buscamos variedad de barrios y propuestas, con una página pública identificable para la sede. Incluimos páginas propias, perfiles de enlaces y cartas digitales. Los negocios sin una entrada pública verificable quedan fuera de la muestra.', 'On 22 December 2026 we selected ten table-service restaurants per district across different areas and types of cuisine. Each had an identifiable public entry page, such as a website, link hub or digital menu. Venues without a verifiable entry page were excluded.')}</p>
          <ul>
            <li><b>{t('Carta. ','Menu. ')}</b>{t('Listado de platos en la página o acceso identificado a una carta, incluso en PDF. Excluimos enlaces que devolvieron un error y pantallas que exigían un ingreso adicional.', 'A list of dishes on the page or an identifiable menu link, including PDFs. Broken links and additional sign-in gates were excluded.')}</li>
            <li><b>{t('Reservas. ','Bookings. ')}</b>{t('Botón, enlace o formulario para iniciar una reserva de mesa. También contamos una instrucción de reserva junto al enlace al canal indicado. Excluimos números sin enlace y botones de delivery.', 'A table booking button, link or form. We included booking instructions next to a link to that channel. Plain phone numbers and delivery buttons were excluded.')}</li>
            <li><b>WhatsApp. </b>{t('Acceso identificado al canal. En la última columna exigimos además que el enlace al chat indique reserva en su rótulo o mensaje inicial. Incluimos enlaces cortos y opciones alternativas. Excluimos formularios que piden completar datos antes de abrir el chat.', 'An identifiable WhatsApp option. The final column requires an explicit booking label or prefilled booking text on a chat link. Short links and alternate options count. Forms that require data entry first do not.')}</li>
          </ul>
          <p>{t('Revisamos las páginas públicas y sus enlaces. No realizamos pedidos, reservas ni envíos de mensajes. El recorrido cambia según el dispositivo y la sesión. No cronometramos tiempos ni medimos toques, disponibilidad, ventas o calidad de atención.', 'We reviewed public pages and links. We did not place orders, book tables or send messages. Journeys depend on device and login state. We did not measure elapsed time, taps, availability, sales or service quality.')}</p>
          <p>{t('Alma de Barrio y Varvarco integran el portafolio de BL. Aplicamos el mismo criterio a las 30 páginas. Los datos son una fotografía de la fecha indicada y los accesos pueden cambiar.', 'Alma de Barrio and Varvarco are part of BL’s portfolio. We used the same criteria for all 30 pages. These results are a dated snapshot and links may change.')}</p>
          <a href={csvPath(en)} download>{t('Descargar la base con las fuentes','Download the data with sources')} · CSV ↓</a>
        </section>
        <section className="ob-next">
          <h2>{t('¿Cuántas mesas se ocuparon?', 'How many tables were filled?')}</h2>
          <p>{t('Durante una semana anotá por separado consultas, reservas confirmadas y mesas que llegaron al salón. Compará el costo por mesa con la inversión de ese mismo período.', 'For one week, count enquiries, confirmed reservations and seated parties separately. Use ad spend from the same period to calculate cost per seated party.')}</p>
          <div className="ob-links"><a className="ob-btn" href={href('gastro',en) + '#costo-mesa'}>{t('Calcular el costo por mesa','Calculate cost per table')} <Arrow diagonal/></a>
            <a href={href('zonaNorte',en)}>{t('Explorar Zona Norte','Explore Zona Norte')} ↗</a>
            <a href={href('gao',en)}>{t('Ver el caso Gaori','See the Gaori case')} ↗</a></div>
        </section>
      </div>
    </div>
  )
}
