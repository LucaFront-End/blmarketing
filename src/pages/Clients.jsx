import { caseKey } from './productionRoutes.js'
import { href } from './routes.js'
import { Icon } from '../components/Icon.jsx'
import { ClientAlbum } from './ClientAlbum.jsx'
import { albums } from './clientAlbums.js'
import React, { useRef, useState } from 'react'
import { clients, filterClients, sectors } from './socialClients.js'
import './clients.css'
import { FeaturedReels } from './FeaturedReels.jsx'

function Mark({ name = 'instagram' }) {
  return (
    <svg
      className="sc-mark"
      width="22"
      height="22"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === 'instagram' ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.4" cy="6.85" r="1.12" fill="currentColor" stroke="none" />
        </>
      ) : name === 'facebook' ? (
        <path
          d="M14 21V13h3l.6-3.5H14V7c0-1.5.5-1.8 2.4-1.8H18V2h-3c-3 0-5 1.6-5 5v2.5H7V13h3v8z"
          fill="currentColor"
          stroke="none"
        />
      ) : name === 'search' ? (
        <>
          <circle cx="10" cy="10" r="6.8" />
          <path d="m15 15 6 6" />
        </>
      ) : (
        <path d="M7 7l10 10M17 7 7 17" />
      )}
    </svg>
  )
}

export function Clients({ en }) {
  const t = (es, eng) => (en ? eng : es)
  const [group, setGroup] = useState('')
  const [search, setSearch] = useState('')
  const [selected, open] = useState(null)
  const dialog = useRef(null)
  const input = useRef(null)
  const results =
    group === 'reels'
      ? filterClients('', search).filter((b) => {
          const item = albums.get(b.name)
          return item && !item.photoOnly && !item.editorial
        })
      : filterClients(group, search)
  const showAll = () => {
    setGroup('')
    setSearch('')
  }
  const count = results.length + ' ' + (results.length === 1 ? t('marca', 'brand') : t('marcas', 'brands'))
  return (
    <section className="sc-clients" id="clientes" aria-labelledby="sc-title">
      <div className="bk-width">
        <div className="sc-head">
          <h2 id="sc-title">
            {t('Marcas en redes', 'Brands on social')}
            <i>.</i>
          </h2>
          <a href="#marcas" onClick={showAll}>
            {t('Ver las ' + clients.length + ' marcas', 'See all ' + clients.length + ' brands')}
          </a>
        </div>
        <FeaturedReels en={en} Mark={Mark} />

        <div id="marcas" className="sc-directory">
          <div className="sc-head">
            <h3>
              {t('Casos por marca', 'Cases by brand')}
              <i>.</i>
            </h3>
            <a className="ww-shortcut" href="#sitios-web">
              {t('Ver sitios web', 'Browse websites')}
            </a>
            <div className="sc-search">
              <Mark name="search" />
              <input
                value={search}
                ref={input}
                type="search"
                autoComplete="off"
                placeholder={t('Buscar marca o rubro', 'Search brands or sectors')}
                aria-label={t('Buscar marca o rubro', 'Search brands or sectors')}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  aria-label={t('Borrar búsqueda', 'Clear search')}
                  onClick={() => {
                    setSearch('')
                    input.current.focus()
                  }}
                >
                  <Mark name="close" />
                </button>
              )}
            </div>
          </div>
          <div className="sc-choose" role="group" aria-label={t('Filtrar marcas', 'Filter brands')}>
            {Object.entries({ '': ['Todas', 'All'], reels: ['Con reel', 'With a reel'], ...sectors }).map(
              ([k, label]) => (
                <button key={k} type="button" aria-pressed={group === k} onClick={() => setGroup(k)}>
                  {label[+en]}
                </button>
              ),
            )}
            <span role="status" aria-live="polite">
              {count}
            </span>
          </div>
          {results.length ? (
            <ul className="sc-list">
              {results.map((brand) => {
                const album = albums.get(brand.name)
                const label = (
                  <span>
                    <strong>{brand.name}</strong>
                    <span className="sc-role">{brand.role[+en]}</span>
                  </span>
                )
                return (
                  <li key={brand.name}>
                    {album && (
                      <button
                        type="button"
                        className="sc-view"
                        aria-haspopup="dialog"
                        aria-label={t('Ver galería de ', 'View gallery for ') + brand.name}
                        onClick={() => open(album)}
                      >
                        {label}
                        <span className="sc-play">
                          {album.editorial ? (
                            <Icon name="copy" />
                          ) : album.photoOnly ? (
                            <svg
                              aria-hidden="true"
                              width="17"
                              height="17"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <rect x="3" y="3" width="18" height="18" rx="3" />
                              <circle cx="9" cy="9" r="1.5" />
                              <path d="M4 19l5-5 3 2 4-5 5 6" />
                            </svg>
                          ) : (
                            <Icon name="play" />
                          )}
                        </span>
                      </button>
                    )}
                    {album && (
                      <a
                        className="sc-case"
                        href={href(caseKey(album), en)}
                        aria-label={t('Ver caso de ', 'View case for ') + brand.name}
                      >
                        {t('Caso', 'Case')} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {brand.url ? (
                      <a
                        className="sc-social"
                        href={brand.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={
                          brand.name +
                          ' · ' +
                          (brand.network === 'instagram' ? 'Instagram' : 'Facebook') +
                          ' · ' +
                          brand.role[+en]
                        }
                      >
                        {!album && label}
                        <Mark name={brand.network} />
                      </a>
                    ) : (
                      !album && <div>{label}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="sc-empty">
              <p>{t('No hay marcas que coincidan con esta búsqueda.', 'No brands match this search.')}</p>
              <button type="button" onClick={showAll}>
                {t('Ver todas', 'See all')}
              </button>
            </div>
          )}
        </div>
      </div>
      <ClientAlbum dialog={dialog} item={selected} en={en} Mark={Mark} onDismiss={() => open(null)} />
    </section>
  )
}
