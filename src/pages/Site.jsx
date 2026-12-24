import { campaigns } from './campaignData.js'
import { CampaignPage, CampaignShelf } from './CampaignPage.jsx'
import { WebCollection, Website } from './WebShowcase.jsx'
import { webProjects } from './webWork.js'
import { ProductionPage } from './ProductionPage.jsx'
import { productions } from './productionRoutes.js'
import React, { useEffect, useState } from 'react'
import { Footer } from '../components/Footer.jsx'
import { Header, Arrow } from '../components/Header.jsx'
import { Icon } from '../components/Icon.jsx'
import { mail, whatsApp } from '../components/Contact.jsx'
import { Launch, Hotline } from './Launch.jsx'
import { Clients } from './Clients.jsx'
import { CaseDetail, CaseIndex } from './CasePages.jsx'
import { PackageIndex, PackageDetail, useMarket } from './PackagePages.jsx'
import { ServiceIndex, ServiceDetail } from './ServicePages.jsx'
import { href, label, serviceIDs, packageIDs, isCasePage } from './routes.js'
import { clients, logoURL, badgeStyle, caseLabel } from '../components/clients.js'
import './site.css'
import { Enquiries } from './Enquiries.jsx'
import { FieldPage } from './FieldPage.jsx'
import { NextStep, briefText } from './NextStep.jsx'
import { studyIDs, fieldIDs, northIDs, journalIDs, resourceIDs } from './routes.js'
import { NorthPage } from './NorthPage.jsx'
import { Journal, ReadNext } from './Journal.jsx'
import { Studio } from './Studio.jsx'
import { Observatory } from './Observatory.jsx'
import { FieldNote, ClientQuote } from './Evidence.jsx'

function About({ en }) {
  const t = (a, b) => (en ? b : a)
  const steps = [
    [
      'social',
      t('Entendemos el negocio', 'We get to know your business'),
      t(
        'Antes de abrir el calendario de redes, miramos tu carta, tu catálogo o tu agenda. Nos interesa saber qué querés vender más y por qué un cliente vuelve.',
        'Before we open a content calendar, we look at your menu, catalogue or booking diary. We want to know what you want to sell more of and what keeps customers coming back.',
      ),
    ],
    [
      'film',
      t('Buscamos la escena', 'We find the right shot'),
      t(
        'Para Cholita, la vajilla de colores. Para Gaori, el tamaño de cada pieza. Elegimos detalles que permiten reconocer tu marca antes de leer el nombre.',
        'For Cholita, it was the colourful tableware. For Gaori, the size of each piece of sushi. We look for details that identify your brand before a viewer reads the name.',
      ),
    ],
    [
      'web',
      t('Conectamos los canales', 'We link your channels'),
      t(
        'Si el anuncio muestra un producto, la web tiene que mostrarlo también. Revisamos la experiencia desde el primer clic hasta la pregunta que llega por WhatsApp.',
        'When an ad shows a product, the page it leads to should feature it too. We check the experience from the first click through to the enquiry on WhatsApp.',
      ),
    ],
    [
      'meta',
      t('Volvemos a las consultas', 'We follow up on enquiries'),
      t(
        'Revisamos con vos qué preguntó la gente, qué presupuestos avanzaron y dónde se cortó la conversación. Eso nos ayuda a decidir qué cambiar en la próxima campaña.',
        'We review what people asked, which quotes progressed and where conversations ended. Those details shape the next campaign.',
      ),
    ],
  ]
  return (
    <>
      <section className="sp-bound sp-divide sp-about" id="explorar">
        <div className="sp-pin">
          <p className="sp-pre">
            <Icon name="orbit" />
            {t('Nuestro método', 'Our process')}
          </p>
          <h2>
            {t('Desde adentro', 'From the inside')}
            <i>.</i>
          </h2>
          <a className="sp-textlink" href={href('work', en)}>
            {t('Conocé los casos', 'See our work')} <Arrow diagonal />
          </a>
        </div>
        <div>
          {steps.map(([to, title, copy], n) => (
            <article key={to}>
              <span>0{n + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
                <a className="sp-textlink" href={href(to, en)}>
                  {label(to, en)}
                  <Arrow diagonal />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="sp-territory sp-bound">
        <div>
          <b>AR</b>
          <h2>
            Argentina<i>.</i>
          </h2>
          <p>
            {t(
              'Nuestra base está en Pilar. Visitamos San Miguel, Muñiz y otras localidades de Zona Norte. Antes de ir, acordamos el guion, las tomas y los traslados.',
              'We are based in Pilar and visit San Miguel, Muñiz and other towns in northern Buenos Aires. We agree on travel, scripts and shot lists before each shoot.',
            )}
          </p>
          <a className="sp-textlink" href={href('zonaNorte', en)}>
            {t('Dónde filmamos en Zona Norte', 'Where we film in Zona Norte')} <Arrow diagonal />
          </a>
        </div>
        <div>
          <b>MX</b>
          <h2>
            {t('México', 'Mexico')}
            <i>.</i>
          </h2>
          <p>
            {t(
              'Dirigimos las grabaciones a distancia con tu equipo. Recibís instrucciones de luz, encuadre y movimiento. De la edición nos encargamos en BL.',
              'We direct your team remotely. You receive guidance on lighting, framing and camera movement. BL takes care of the edit.',
            )}
          </p>
          <a className="sp-textlink" href={href('mexico', en)}>
            {t('Cómo producimos a distancia', 'How remote shoots work')} <Arrow diagonal />
          </a>
        </div>
      </section>
      <section className="sp-bound sp-wall" aria-labelledby="marcas">
        <h2 id="marcas">
          {t('Marcas con las que trabajamos', 'Brands we’ve worked with')}
          <i>.</i>
        </h2>
        <ul>
          {clients.map((c) => (
            <li key={c.file}>
              <a href={href(c.page, en)} aria-label={caseLabel(c, en)}>
                <span style={{ background: c.base }}>
                  <img src={logoURL(c)} loading="lazy" alt="" style={badgeStyle(c)} />
                </span>
                <b>
                  {c.name}
                  <i aria-hidden="true">↗</i>
                </b>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

const callTips = {
  general: [
    'Pensá en una consulta real. ¿Cómo te encontró esa persona y qué le faltó para comprar?',
    'Think of a recent enquiry. How did that person find you, and what kept them from buying?',
  ],
  social: [
    'Elegí una publicación que te trajo consultas. ¿Qué te preguntaron después de verla?',
    'Pick a post that brought in enquiries. What did people ask after seeing it?',
  ],
  film: [
    'Contanos dónde podríamos filmar y qué parte del trabajo vale la pena mostrar en cámara.',
    'Tell us where you could film and which part of your process customers should see.',
  ],
  meta: [
    'Si ya hacés anuncios, pensá cuántos chats llegaron el último mes y cuántos terminaron en ventas.',
    'If you already run ads, think about how many chats they started last month and how many led to sales.',
  ],
  google: [
    '¿Qué buscaría alguien que hoy necesita tu servicio? Sumá la zona y un trabajo que preferís evitar.',
    'What would a customer search for today? Include your service area and one job you’d turn down.',
  ],
  web: [
    'Elegí una tarea, como pedir un presupuesto. ¿En qué paso se traban tus clientes desde el celular?',
    'Pick a task, like requesting a quote. Where do your customers get stuck on their phones?',
  ],
  seo: [
    'Traé una pregunta frecuente de tus clientes y la página que te gustaría que encontraran al buscarla.',
    'Bring a question your customers often ask and the page you want them to find when they search.',
  ],
  contenido: [
    'Pensá en tu próximo lanzamiento. ¿Qué día sale y qué fotos o videos ya tenés para anunciarlo?',
    'Think of your next launch. When is it, and what photos or videos do you already have?',
  ],
  captacion: [
    'Elegí una oferta concreta. ¿Qué dato tendría que incluir el primer mensaje para que puedas cotizar?',
    'Pick one offer. What would a customer need to include in their first message for you to quote a price?',
  ],
  escala: [
    'Compará dos canales del último mes. ¿Cuál te trajo más consultas y en cuál cerraste más ventas?',
    'Compare two channels from last month. Which brought more enquiries, and which led to more sales?',
  ],
}

function Enquiry({ en }) {
  const t = (a, b) => (en ? b : a)
  const [brand, setBrand] = useState(''),
    [detail, setDetail] = useState(''),
    [topic, setTopic] = useState(''),
    [region, setRegion] = useState('Argentina')
  useEffect(() => {
    const params = new URLSearchParams(location.search),
      id = params.get('servicio')
    if (serviceIDs.includes(id) || packageIDs.includes(id)) setTopic(id)
    const project = params.get('proyecto')
    if (fieldIDs.includes(project)) setDetail(briefText[project][+en])
    if (params.get('pais') === 'mx') setRegion(t('México', 'Mexico'))
  }, [])
  const interested = topic ? label(topic, en) : t('una recomendación', 'a recommendation')
  const lead = brand.trim()
    ? t('Te escribo de ', 'I’m reaching out from ') + brand.trim() + ' (' + region + ').'
    : t('Te escribo desde ', 'I’m in ') + region + '.'
  const msg = [
    t('¡Hola, BL!', 'Hi BL!'),
    lead,
    t('Me interesa ', 'I’m interested in ') + interested + '.',
    detail.trim(),
    t('¿Podemos coordinar una primera charla?', 'Can we schedule a call?'),
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <section id="consulta" className="sp-bound sp-divide sp-contact">
      <div className="sp-pin">
        <Hotline en={en} />
        <h2 className="sr">
          {t('Tu proyecto', 'Your project')}
          <i>.</i>
        </h2>
        <p>
          {t(
            'En la primera charla vemos qué querés vender, en qué zona y cómo te llegan las consultas. Con eso elegimos qué probar primero.',
            'On our first call we’ll talk about what you sell, where your customers are and how they reach you. Then we’ll pick a first step together.',
          )}
        </p>
        <p>
          {mail
            ? t(
                'Elegí un canal para abrir el mensaje. Podés revisarlo y editarlo antes de enviarlo.',
                'Choose a channel to open the message. You can review and edit it before sending.',
              )
            : t(
                'Podés revisar y editar el mensaje en WhatsApp antes de enviarlo.',
                'You can review and edit the message in WhatsApp before sending it.',
              )}
        </p>
        {mail && (
          <>
            <a className="sp-textlink" href={'mailto:' + mail}>
              {mail}
              <Arrow diagonal />
            </a>
            <br />
          </>
        )}
        <a className="sp-textlink" href={whatsApp(en)} target="_blank" rel="noopener noreferrer">
          +54 9 11 2654 7874 <Arrow diagonal />
        </a>
      </div>
      <div className="sp-composer">
        <label>
          {t('Nombre de tu marca', 'Brand name')}
          <input
            value={brand}
            maxLength="80"
            placeholder={t('Tu negocio', 'Your business')}
            autoComplete="organization"
            onChange={(e) => setBrand(e.target.value)}
          />
        </label>
        <label>
          {t('Mercado', 'Market')}
          <select data-region="" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option>Argentina</option>
            <option>{t('México', 'Mexico')}</option>
            <option>{t('Otro país', 'Another country')}</option>
          </select>
        </label>
        <label>
          {t('¿Qué buscás?', 'What do you need?')}
          <select data-topic="" value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="">{t('Quiero que me orienten', 'I’d like a recommendation')}</option>
            {[serviceIDs, packageIDs].map((ids, i) => (
              <optgroup label={label(i ? 'plans' : 'services', en)} key={i}>
                {ids.map((id) => (
                  <option value={id} key={id}>
                    {label(id, en)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <p id="call-tip" className="sp-call-tip" aria-live="polite" aria-atomic="true">
          <strong>{t('Para aprovechar los 20 minutos', 'Make the most of your 20 minutes')}</strong>
          {(callTips[topic] ?? callTips.general)[+en]}
        </p>
        <label>
          {t('¿Qué te gustaría lograr?', 'What would you like to achieve?')}
          <textarea
            aria-describedby="call-tip"
            rows="3"
            maxLength="450"
            value={detail}
            placeholder={t(
              'Por ejemplo, recibir más reservas entre semana.',
              'For example, get more weekday bookings.',
            )}
            onChange={(e) => setDetail(e.target.value)}
          />
        </label>
        <div className="sp-actions">
          <a
            className="btn"
            href={whatsApp(en).split('?')[0] + '?text=' + encodeURIComponent(msg)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="wa" />
            WhatsApp
          </a>
          {mail && (
            <a
              className="sp-textlink"
              href={
                'mailto:' +
                mail +
                '?subject=' +
                encodeURIComponent(t('Consulta sobre ', 'Enquiry about ') + interested) +
                '&body=' +
                encodeURIComponent(msg)
              }
            >
              {t('Por correo', 'Email')}
              <Arrow diagonal />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export function Site({ id, en, Tools }) {
  const market = useMarket()
  const [pick, setPick] = useState(1)
  useEffect(() => {
    // Vite development inserts the target after the browser's initial fragment lookup.
    if (!import.meta.env.DEV || !location.hash) return
    const target = document.getElementById(location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])
  const production = productions[id]
  const website = webProjects[id]
  const isCase = isCasePage(id)
  const journal = journalIDs.includes(id)
  const resource = resourceIDs.includes(id)
  const research = id === 'research' || studyIDs.includes(id)
  const field = fieldIDs.includes(id) || id === 'measure' || research || journal || resource
  let body
  if (research) body = <Observatory key={id} id={id} en={en} />
  else if (id === 'measure') body = <Enquiries en={en} />
  else if (resource) body = <Tools Studio={Studio} key={id} id={id} en={en} />
  else if (journal) body = <Journal key={id} id={id} en={en} />
  else if (northIDs.includes(id)) body = <NorthPage key={id} id={id} en={en} mx={market.mx} />
  else if (field) body = <FieldPage id={id} en={en} />
  else if (id === 'about') body = <About en={en} />
  else if (id === 'contact') body = <Enquiry en={en} />
  else if (id === 'work') body = <CaseIndex en={en} />
  else if (campaigns[id]) body = <CampaignPage key={id} id={id} en={en} />
  else if (website) body = <Website key={id} entry={website} en={en} />
  else if (production) body = <ProductionPage en={en} id={id} item={production} />
  else if (isCase) body = <CaseDetail id={id} en={en} />
  else if (id === 'services') body = <ServiceIndex en={en} />
  else if (serviceIDs.includes(id)) body = <ServiceDetail id={id} en={en} mx={market.mx} />
  else if (id === 'plans') body = <PackageIndex en={en} {...market} selected={packageIDs[pick]} />
  else if (packageIDs.includes(id)) body = <PackageDetail id={id} en={en} {...market} />
  else
    body = (
      <div className="sp-bound sp-error">
        <h1>
          {en ? 'Page not found' : 'Página no encontrada'}
          <i>.</i>
        </h1>
        <a className="btn" href={href('home', en)}>
          {label('home', en)}
        </a>
      </div>
    )
  return (
    <>
      <Header en={en} page={id} mx={market.mx} />
      <main id="home" className="sp-main" data-page={id}>
        {id !== 'missing' && !isCase && !field && (
          <Launch id={id} en={en} mx={market.mx} pick={pick} setPick={setPick} />
        )}
        {id === 'work' && (
          <>
            <Clients en={en} />
            <CampaignShelf en={en} />
            <WebCollection en={en} />
          </>
        )}
        {!field && !isCase && id !== 'contact' && id !== 'missing' && (
          <Studio id={id} en={en} mx={market.mx} />
        )}
        {body}
        {isCase && <ClientQuote id={id} en={en} />}
        <FieldNote id={id} en={en} />
        {!journal && <ReadNext id={id} en={en} />}
        {id === 'contact' && <Studio id={id} en={en} mx={market.mx} />}
        {!field && <NextStep id={id} en={en} mx={market.mx} />}
      </main>

      <Footer en={en} page={id} mx={market.mx} />
    </>
  )
}
