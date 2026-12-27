import React, { useState } from 'react'
import { Studio } from './Studio.jsx'
import { Arrow } from '../components/Header.jsx'
import { href, label, studyIDs } from './routes.js'
import { csvPath } from './observatoryData.js'
import { studyData, overview, count, studyCSV, studyZIP, matchesSignal } from './studyData.js'
import { findings, hasBothSignals, menuBookingGroups, pairedFinding } from './studyFindings.js'
import { districtAnchor, districtCitation, restaurantChatSummary, restaurantDistrictCSV, studyCitation, studyLimits, studyUsage } from './studyUsage.js'
import './observatory.css'

const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const size=Object.values(studyData).reduce((n,s)=>n+s.rows.length,0)

function Flight({ id, en, step, onSelect, children, story }) {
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
  const s=studyData[id]
  const {h,caption,steps=[0,1,2]}=s||overview
  const key=steps[step]
  const dots=s?.rows.length||40
  const total=s?s.totals[key]:[size,studyIDs.length,studyIDs.length][step]
  return (
    <div className="ob-flight">
      <div className="ob-title">
        <span className="ob-over"><em /> {s?<a href={href('research',en)}>{t('Observatorio BL','BL Observatory')} ↗</a>:t('Observatorio BL','BL Observatory')} · {s? '0'+(studyIDs.indexOf(id)+1):'2026'}</span>
        <h1>{h[en?2:0]}<br/>{h[en?3:1]}<i>{s?'?':'.'}</i></h1>
        <p>{caption[+en]}</p>
        <a className="ob-btn" href="#datos">{t('Explorar los datos','Explore the data')} <span>↓</span></a>
      </div>
      <div className="ob-orbit" aria-hidden="true">
        <div className="ob-globe" />
        <svg viewBox="0 0 400 400" className="ob-sketch">
          <circle cx="200" cy="200" r="167" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".5"/>
          <ellipse cx="200" cy="200" rx="199" ry="115" fill="none" stroke="currentColor" strokeWidth=".8" transform="rotate(-27 200 200)" opacity=".52"/>
          {Array.from({length:dots},(_,n)=>{
            const hit=s?s.rows[n].flags[key]:n%3!==step
            return <circle key={n} cx="200" cy="18" r={dots>50?2.8:hit?5:3}
              transform={'rotate(' + (360*n/dots) + ' 200 200)'} fill={hit?'currentColor':'white'} stroke="currentColor"/>
          })}
        </svg>
        <b className="ob-spark">✦</b><b className="ob-spark">✦</b>
      </div>
      {children}
      <div className="ob-counter" key={key}>
        <div><strong>{total}</strong>{s&&<span>/ {dots}</span>}</div>
        <p>{story[step][1]}</p>
      </div>
      <div className="ob-trail" role="group" aria-label={t('Elegí un indicador', 'Choose an indicator')}>
        {steps.map((x,i) => <button type="button" key={x} aria-pressed={i===step} data-here={i===step}
          onClick={e=>showStage(e.currentTarget,i)}>0{i+1} · {story[i][0]}</button>)}
      </div>
    </div>
  )
}

function Directory({ s,en,selection,setSelection }) {
  const t=(a,b)=>en?b:a
  const {filter,zone,term}=selection
  const query=clean(term.trim())
  const sample=zone?s.rows.filter(r=>r.district===zone):s.rows
  const list=sample.filter(r=>
    (filter==='both'?hasBothSignals(s.id,r):matchesSignal(r,filter))&&
    clean(r.name+' '+r.locality+' '+r.district).includes(query))
  const total=s.rows.length
  function reset(){setSelection({filter:'',zone:'',term:''})}
  return <section className="ob-dir" id="fuentes">
    <span className="ob-over">{t('Datos y fuentes','Records and sources')}</span>
    <h2>{t('Explorá las fichas','Explore the records')}<i>.</i></h2>
    <p>{t('Abrí una ficha para ver la observación y la página original. Una raya indica que no pudimos verificar esa opción en la página elegida. WA significa WhatsApp.', 'Open a record for its findings and source. A dash means we could not verify the option on that page. WA stands for WhatsApp.')}</p>
    <div className="ob-tools">
      <label>{t('Nombre o localidad','Name or location')}<input type="search" value={term} onChange={e=>setSelection({...selection,term:e.target.value})} placeholder={t('Buscar en las fichas','Search the records')}/></label>
      <label>{t('Partido','District')}<select value={zone} onChange={e=>setSelection({...selection,zone:e.target.value})}>
        <option value="">{t('Todos','All districts')}</option>
        {s.districts.map(d=><option key={d}>{d}</option>)}
      </select></label>
      <label>{t('Acceso observado','Option observed')}<select value={filter} onChange={e=>setSelection({...selection,filter:e.target.value})}>
        <option value="">{t('Todas las fichas','All entries')}</option>
        {s.labels.map((m,i)=><option key={i} value={i}>{m[+en]}</option>)}
        <option value="both">{pairedFinding(s.id,s.rows,en).label}</option>
        {s.id==='buildStudy'&&<optgroup label={t('Tipo de acceso a WhatsApp','WhatsApp access type')}>
          <option value="link">{t('WhatsApp por enlace','WhatsApp link')}</option>
          <option value="widget">{t('WhatsApp con Joinchat','WhatsApp via Joinchat')}</option>
        </optgroup>}
      </select></label>
      <a href={studyCSV(s.id,en)} download>{t('Descargar las ','Download all ')+total+t(' fichas','')} · CSV ↓</a>
    </div>
    <div className="ob-count"><span role="status">{list.length} {t('de','of')} {sample.length}{zone&&' · '+zone}</span>
      <button onClick={reset}>{t('Quitar filtros','Clear filters')}</button></div>
    <div className="ob-head" aria-hidden="true"><b>{t('Nombre','Name')}</b>
      {s.short.map((m,i)=><span key={i} title={s.labels[i][+en]}>{m[+en]}</span>)}</div>
    <div className="ob-rows" key={zone+'-'+filter}>
      {!list.length&&<p>{t('No encontramos coincidencias. Probá con otra localidad o quitá los filtros.', 'No matches. Try another location or clear the filters.')}</p>}
      {list.map(r=><details key={r.name}><summary>
        <span><b>{r.name}</b><small>{r.locality}</small></span>
        {r.flags.map((hit,i)=><span key={i} className="ob-mark" data-hit={hit}>
          <span className="sr">{s.labels[i][+en]} · {hit?t('Observado','Observed'):t('Sin verificar','Unverified')}</span>
          <span aria-hidden="true">{hit?'✓':'—'}</span>
        </span>)}
        <span aria-hidden="true" className="ob-cross">+</span>
      </summary>
      <div><p>{r.note[+en]}</p>
        {r.evidence && <dl className="ob-evidence">
          {r.evidence.map((item,i) => item && <div key={i}>
            <dt>{s.labels[i][+en]}</dt><dd>{item[+en]}</dd>
          </div>)}
          {r.districtSource && <div>
            <dt>{t('Vínculo territorial','District connection')}</dt>
            <dd><a href={r.districtSource} target="_blank" rel="noopener noreferrer">
              {t('Fuente adicional para ','Additional source for ')}{r.district} ↗
            </a> · {t('sin puntuar','not scored')}</dd>
          </div>}
        </dl>}
        <a href={r.url} target="_blank" rel="noopener noreferrer">{t('Ver página relevada','Visit source')} ↗</a>
      </div></details>)}
    </div>
  </section>
}

function Collection({en,current}) {
  const t=(a,b)=>en?b:a
  return <section id={current?'estudios':'datos'}>
    <span className="ob-over"><em/>{t('Zona Norte · Buenos Aires · Diciembre 2026','Zona Norte · Buenos Aires · December 2026')}</span>
    <h2>{current?t('Otros estudios','More studies'):t('Cuatro recorridos','Four journeys')}<i>.</i></h2>
    {!current&&<p>{t('¿Qué puede hacer alguien que entra a una página con una consulta concreta? En BL Marketing revisamos 190 páginas públicas. Elegí un rubro para ver el desglose por partido, abrir las fuentes o descargar los datos.', 'What can visitors do when they arrive with a specific question? BL Marketing reviewed 190 public pages. Choose a sector to see district totals, open sources or download the data.')}</p>}
    <div className="ob-shelf">
      {studyIDs.map((id,i)=>{
        if(id===current)return null
        const s=studyData[id]
        const m=id==='observatory'?3:id==='buildStudy'?3:id==='healthStudy'?3:1
        const last=s.totals[m]
        return <a className="ob-edition" key={id} href={href(id,en)} style={{'--tint':s.color}}>
          <small>0{i+1} / {s.first[+en]}</small>
          <h3>{label(id,en)}</h3>
          <div className="ob-mini"><strong>{last}</strong> / {s.rows.length}</div>
          <p>{[t('indican la reserva en el enlace de WhatsApp.','label WhatsApp for bookings.'),t('muestran el horario de la sede.','publish branch hours.'),t('permiten filtrar la búsqueda.','offer property search filters.'),t('invitan a pedir un presupuesto.','invite a quote request.')][i]}</p>
          <b>{t('Leer el estudio','Read the study')} <Arrow diagonal/></b>
        </a>
      })}
    </div>
    {current&&<div className="ob-links"><a href={href('research',en)}>{t('Volver al Observatorio','Back to the observatory')} ↗</a></div>}
  </section>
}

function Overview({en}){
  const t=(a,b)=>en?b:a
  const usage=studyUsage(en)
  return <><Collection en={en}/>
    <section id="metodo"><span className="ob-over">{t('Para lectores y medios','For readers and journalists')}</span>
      <h2>{t('Cómo leer los datos','Reading the data')}<i>.</i></h2>
      <p>{t('El 22 de diciembre de 2026 revisamos 100 páginas de restaurantes y 30 de cada uno de los otros tres rubros. Elegimos páginas públicas identificables y registramos cuatro señales por sector. Las muestras son intencionales. Los resultados describen las páginas elegidas y no representan a todos los comercios de la región.', 'On 22 December 2026 we reviewed 100 restaurant pages and 30 in each other sector. We selected identifiable public pages and recorded four signals per sector. These purposive samples describe only the chosen pages and do not represent all businesses in the region.')}</p>
      <p>{t('Las definiciones cambian por sector. Un enlace de contacto no demuestra una venta, un turno ni una reserva confirmada.', 'Definitions vary by sector. A contact link is not evidence of a sale or confirmed booking.')}</p>
      <div className="ob-downloads">{studyIDs.map(id=><a key={id} href={studyCSV(id,en)} download>{label(id,en)} · CSV ↓</a>)}</div>
    </section>
    <section id={usage.id} className="ob-usage">
      <span className="ob-over">{usage.name}</span>
      <h2>{t('Cómo citar los datos','How to cite the data')}<i>.</i></h2>
      <p>{t('Podés consultar y descargar las cuatro bases sin costo, analizar las fichas y citar cifras en una nota, un informe o una presentación. Indicá el rubro, la fecha del relevamiento y el tamaño de la muestra. Si usás un dato de un partido, contá solo las páginas de ese partido.',
        'You can access and download all four datasets free of charge, analyse the records and cite figures in an article, report or presentation. Include the sector, review date and sample size. For district figures, use only the pages reviewed in that district.')}</p>
      <p>{t('Por ejemplo, en 12 de las 24 páginas de restaurantes del partido de Pilar que revisamos el 22 de diciembre de 2026 encontramos la carta y una vía para reservar.',
        'For example, 12 of the 24 restaurant pages reviewed in Pilar district on 22 December 2026 showed both a menu and a way to book.')}{' '}
        <a href={href('observatory',en)+'#pilar'}>{t('Ver el desglose de Pilar','See the Pilar breakdown')} ↗</a>
      </p>
      <p>{t('Mencioná al Observatorio de BL Marketing como fuente. En cada estudio podés copiar la referencia con su enlace. Para reproducir una base completa o consultar otros usos, ',
        'Credit the BL Marketing Observatory. Each study includes a reference you can copy with its URL. To republish a full dataset or ask about other uses, ')}
        <a href={href('contact',en)}>{t('consultanos','contact us')}</a>.
      </p>
      <p className="ob-fine">{t('Estas condiciones se aplican a las fichas de BL de esta edición. Los textos, marcas e imágenes de las páginas relevadas pertenecen a sus respectivos titulares.',
        'These terms apply to BL’s records for this edition. Text, brands and images on the sites reviewed belong to their respective owners.')}</p>
    </section>
    <section className="ob-next"><h2>{t('¿Viste un cambio?', 'Spotted a change?')}</h2><p>{t('Si una página cambió o querés consultar cómo contamos un dato, escribinos con el nombre de la ficha y la URL.', 'If a page has changed or you have a question about a record, tell us the name and URL.')}</p><a className="ob-btn" href={href('contact',en)}>{t('Hablar con BL','Talk to BL')} <Arrow diagonal/></a></section>
  </>
}

function Reference({study,en}) {
  const [copied,setCopied]=useState('')
  const t=(a,b)=>en?b:a
  const citation=studyCitation(study,en)
  async function copy() {
    try {
      await navigator.clipboard.writeText(citation)
      setCopied(t('Referencia copiada','Reference copied'))
    } catch {
      setCopied(t('Seleccioná el texto de arriba para copiarlo.','Select the text above to copy it.'))
    }
  }
  return <aside id={en?'press':'prensa'} className="ob-ref" aria-label={t('Referencia y descarga del estudio','Citation and study download')}>
    <h3>{t('Para descargar y citar','Download and cite')}</h3>
    <p dir="ltr">{citation}</p>
    <div className="ob-links">
      <a className="ob-btn" href={studyZIP(study.id,en)} download>
        <span>{t('Descargar informe y fichas','Download report and records')}</span>
        <span>ZIP <span aria-hidden="true">↓</span></span>
      </a>
      <button type="button" onClick={copy}>{t('Copiar referencia','Copy reference')}</button>
      <a href={studyUsage(en).path}>{t('Cómo usar los datos','How to use the data')} ↗</a>
    </div>
    <small className="ob-files">{t('El ZIP incluye las '+study.rows.length+' fichas en CSV y un informe en TXT con resultados, método y fuentes.', 'The ZIP includes all '+study.rows.length+' records as a CSV and a text report with results, methods and sources.')}</small>
    <span role="status">{copied}</span>
  </aside>
}

function RestaurantGraphic({rows,en}) {
  const [both,menu,book,neither] = menuBookingGroups(rows)
  const png = '/recursos/carta-reserva-zona-norte-2026-' + (en ? 'en' : 'es') + '.png'
  const t = (es,eng) => en ? eng : es
  return <details className="ob-archive ob-graphic">
    <summary>{t('¿Cuántas páginas permiten ver la carta y pedir mesa?', 'How many pages offer both a menu and a booking option?')}</summary>
    <p>{t(
      `En ${both} de las ${rows.length} páginas encontramos ambas opciones. En ${menu} verificamos solo la carta y en ${book} solo una vía para iniciar una reserva. En las ${neither} restantes no pudimos verificar ninguna de las dos.`,
      `We found both options on ${both} of the ${rows.length} pages. We could verify only a menu on ${menu} pages and only a booking option on ${book}. We could verify neither on the remaining ${neither}.`,
    )}</p>
    <img src={png} width="2480" height="1420" alt="" loading="lazy" decoding="async" />
    <p className="ob-fine">{t(
      'Cada marca representa una página de la muestra. No hicimos reservas. Podés usar la infografía en tu nota o presentación.',
      'Each mark represents one page in the sample. We did not make bookings. You can use the chart in your article or presentation.',
    )}</p>
    <a href={png} download>{t('Descargar infografía','Download chart')} · PNG ↓</a>
  </details>
}

function DistrictActions({study,en,district,hits,setSelection}) {
  const [status,setStatus]=useState('')
  const t=(a,b)=>en?b:a
  const citation=districtCitation(study,district,en)
  async function copy() {
    try {
      await navigator.clipboard.writeText(citation)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }
  return <div className="ob-actions">
    <a href="#fuentes" onClick={()=>setSelection({term:'',zone:district,filter:hits?'both':''})}>
      {hits ? t('Ver coincidencias','See matches') : t('Ver muestra','See sample')}
      <span className="sr"> · {district}</span> ↓
    </a>
    <button type="button" onClick={copy}>{t('Copiar dato','Copy figure')}<span className="sr"> · {district}</span></button>
    <span role="status">
      {status==='copied'&&t('Dato y fuente copiados','Figure and source copied')}
      {status==='manual'&&<>{t('Seleccioná el texto para copiarlo.','Select the text to copy it.')} <span className="ob-select">{citation}</span></>}
    </span>
  </div>
}

function Study({s,en}){
  const [selection,setSelection]=useState({filter:'',zone:'',term:''})
  const t=(a,b)=>en?b:a
  const c=findings(s,en)
  const total=s.rows.length
  const pair=pairedFinding(s.id,s.rows,en)
  return <>
    <section id="datos">
      <span className="ob-over"><em/>{t('Buenos Aires · 22 de diciembre de 2026','Buenos Aires · 22 December 2026')}</span>
      <h2>{c.question}{!c.question.endsWith('?')&&<i>.</i>}</h2>
      <p>{c.finding}</p>
      <p>
        {c.takeaway}
        {s.id === 'observatory' && <> <a className="bl-text-link" href={href('meta', en) + '#anuncio-whatsapp'}>
          {t('Probá mensajes de Meta Ads para reservas, retiros y envíos', 'Try Meta Ads messages for table bookings, pickup and delivery')}
        </a>.</>}
      </p>
      <div className="ob-totals">{s.labels.map((v,i)=><div key={i}><strong>{s.totals[i]}<small> / {total}</small></strong>{v[+en]}</div>)}</div>
      <p>{c.highlight||t('En '+s.all+' de estas '+total+' páginas verificamos las cuatro señales juntas.','We verified all four signals on '+s.all+' of these '+total+' pages.')}</p>
      <div className="ob-links"><a className="ob-btn" href="#fuentes">{t('Explorar las fichas','Explore the records')} ↓</a><a href="#metodo">{t('Cómo lo medimos','Our method')} ↘</a><a href={studyCSV(s.id,en)} download>{t('Descargar datos','Get data')} · CSV ↓</a></div>
      {s.id==='observatory' && <RestaurantGraphic rows={s.rows} en={en} />}
      <Reference key={s.id + en} study={s} en={en}/>
    </section>
    <section><span className="ob-over">{t('Desglose territorial','District breakdown')}</span>
      <h2>{t('Por partido','By district')}<i>.</i></h2>
      <p>{t('En la misma página','On the same page')} · <b>{pair.hits}/{total}</b> · {pair.label}</p>
      <p className="ob-fine">{t('Cada marca representa una ficha. Las categorías se superponen. La última fila cuenta las páginas donde verificamos ambas señales juntas.', 'Each mark represents one record. Categories overlap. The last row counts pages where we verified both signals together.')}</p>
      {s.id==='observatory' && <a href={restaurantDistrictCSV(en)} download>
        {t('Descargar cuadro por partido','Download district breakdown')} · CSV ↓
      </a>}
      <div className="ob-districts">{s.districts.map(d=>{
        const rows=s.rows.filter(r=>r.district===d)
        const localPair=pairedFinding(s.id,rows,en)
        return <article key={d} id={districtAnchor(d)}><small>{rows.length} {t('fichas','records')}</small><h3>{d}</h3>
          {count(rows).map((n,i)=><div className="ob-stat" key={i}><div>{s.labels[i][+en]} <b>{n}/{rows.length}</b></div>
            <div aria-hidden="true">{rows.map((r,j)=><span key={r.name} data-hit={j<n}/>)}</div></div>)}
          <div className="ob-stat ob-pair"><div>{localPair.label} <b>{localPair.hits}/{rows.length}</b></div></div>
          {s.id==='observatory' && <p className="ob-fine">{restaurantChatSummary(rows,en)}</p>}
          <DistrictActions study={s} en={en} district={d} hits={localPair.hits} setSelection={setSelection}/>
        </article>
      })}</div>
    </section>
    <section className="ob-lessons">
      <span className="ob-over">{t('Tres ejemplos reales','Three real examples')}</span><h2>{t('Qué podés probar','Ideas to try')}<i>.</i></h2>
      {c.examples.map(([name,title,lesson],i)=>{
        const example=s.rows.find(r=>r.name===name)
        return <article key={name}><strong>0{i+1}</strong><div><h3>{title}</h3>
          <p>{example.note[+en]} {lesson}</p><a href={example.url} target="_blank" rel="noopener noreferrer">{name} ↗</a>
        </div></article>
      })}
    </section>
    <section id="metodo">
      <span className="ob-over">{t('Ficha técnica · BL Marketing','Method · BL Marketing')}</span>
      <h2>{t('Cómo lo medimos','How we measured it')}<i>.</i></h2>
      <p>{c.method}</p><ul>{s.labels.map((v,i)=><li key={i}><b>{v[+en]}. </b>{c.rules[i]}</li>)}</ul>
      <p>{studyLimits(en)}</p>
      {c.disclosure&&<p>{c.disclosure}</p>}
      {s.id==='observatory'&&<details className="ob-archive" id="edicion-01"><summary>{t('Muestra inicial de 30 restaurantes','Original 30-venue sample')}</summary>
        <p>{t('En la muestra inicial de diez locales de Pilar, diez de San Miguel y diez de Tigre encontramos 25 cartas, 25 opciones de reserva y 25 accesos a WhatsApp. Diez enlaces de chat mencionaban la reserva. La ampliación suma 70 locales en la misma fecha. No es una comparación temporal.', 'Our initial ten venues each in Pilar, San Miguel and Tigre had 25 menus, 25 booking options and 25 WhatsApp links. Ten chats mentioned bookings. The extension adds 70 venues on the same date. This is not a time comparison.')}</p>
        <a href={csvPath(en)} download>{t('Base inicial de 30 locales','Original 30 venues')} · CSV ↓</a>
      </details>}
    </section>
    <Directory s={s} en={en} selection={selection} setSelection={setSelection}/>
    <section className="ob-next"><h2>{c.next}</h2>
      <p>{c.action}</p><div className="ob-links"><a className="ob-btn" href={href(c.to,en)+(c.anchor||'')}>{c.cta} <Arrow diagonal/></a>
        <a href={href('zonaNorte',en)}>{t('Explorar Zona Norte','Explore Zona Norte')} ↗</a></div>
    </section>
    <Collection en={en} current={s.id}/>
  </>
}

export function Observatory({id,en}){
  const study=studyData[id]
  return <div className="ob-page" style={{'--tint':study?.color||'#c4f2e0'}}>
    <Studio id={id} en={en} stage={Flight} scene="services"/>
    <div className="ob-bound">{study?<Study key={id} s={study} en={en}/>:<Overview en={en}/>}</div>
  </div>
}
