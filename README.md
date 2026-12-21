# BL Marketing

Sitio de BL Marketing en React, Vite y Three.js. Las páginas se generan en español e inglés, con un archivo HTML por ruta. Cada una conserva sus etiquetas de idioma, enlaces y metadatos al navegar con React.

## Herramientas gratuitas para lanzar una campaña

La biblioteca de BL reúne 100 herramientas en [español](https://blmarketing.com.ar/herramientas/) y [inglés](https://blmarketing.com.ar/en/tools/). Podés usarlas desde el navegador sin crear una cuenta.

| Etapa | Qué probar |
| --- | --- |
| Antes de publicar | Corré el [checklist de la landing](https://blmarketing.com.ar/herramientas/checklist-landing-page-captacion/) desde un celular. Enviá una consulta de prueba y verificá que llegue al equipo que la va a responder. |
| Accesibilidad | Tomá los colores reales del botón y de su texto. Revisá la combinación en el [comprobador de contraste](https://blmarketing.com.ar/herramientas/comprobar-contraste-colores-wcag/) antes de incorporarla al diseño. |
| Imágenes | Usá el [conversor por lotes a WebP](https://blmarketing.com.ar/herramientas/convertir-jpg-png-webp/) y compará el tamaño y la calidad de las fotos con los originales. |
| Medición | Armá dos enlaces con el [generador UTM](https://blmarketing.com.ar/herramientas/generador-utm/). Mantené la campaña y cambiá la fuente para separar el tráfico de un boletín y de una publicación en redes. |
| Ventas | Compará las campañas con la [calculadora de costo por lead calificado](https://blmarketing.com.ar/herramientas/costo-por-lead-calificado/). Dos anuncios con el mismo gasto pueden generar cantidades muy distintas de consultas útiles. |

Si vendés productos físicos, verificá el [punto de pedido](https://blmarketing.com.ar/herramientas/stock-seguridad-punto-pedido/) antes de impulsar una promoción. Con una demanda máxima de 15 unidades por día y hasta seis días de reposición, necesitás prever 90 unidades para cubrir esa espera.

## Desarrollo

Usá Node.js 22 o 24 y npm. Desde la raíz ejecutá `npm ci`, `npm test` y `npm run dev`. Para revisar el sitio de producción, ejecutá `npm run build` y luego `npm run preview`.

## Alojamiento

Vercel utiliza la rama principal y la configuración de `vercel.json`. La salida es `dist/`. El dominio canónico es [blmarketing.com.ar](https://blmarketing.com.ar/). El alojamiento debe servir las rutas con barra final y las páginas inexistentes con código 404. El mapa del sitio se genera al compilar.

## Contenido

Las rutas están en `src/pages/routes.js` y los metadatos en `src/navigation/head.js`. Las historias de las páginas interiores usan `Studio.jsx`, `flight.js` y `stories.json`. Las postales muestran consejos del equipo hasta que haya reseñas aprobadas con firma. Los textos y enlaces de cada caso usan la versión de idioma seleccionada.

## Contacto

WhatsApp es el único canal publicado al lanzar el sitio. Cuando esté verificada la recepción de correo, configurá `VITE_CONTACT_EMAIL` en Vercel con la dirección pública y volvé a desplegar. Si se omite, las páginas en ambos idiomas ocultan las opciones de correo.

## Medición

Configurá `VITE_GA_MEASUREMENT_ID` en el entorno de producción de Vercel y volvé a compilar. Desactivá la medición mejorada del flujo web en Google Analytics para evitar duplicar vistas y registrar enlaces salientes con mensajes. La etiqueta sólo se carga si el visitante lo acepta en el dominio definitivo. La preferencia se puede cambiar al pie del sitio.

Los eventos de contacto son `preparar_mensaje`, `click_whatsapp` y `click_email`. Se miden como acciones de interés. Una consulta o venta se cuenta únicamente cuando el negocio la confirma.
