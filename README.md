# Punto Norte · Landing

Landing de una sola página para vender las ofi-bodegas de Punto Norte (Acceso Norte, Paraná).
Misma base que la de B&B Fundaciones: Astro, HTML estático, sube a Hostinger.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # sitio estático en /dist (subir el contenido a public_html)
```

## Dirección pública en GitHub Pages
El workflow `.github/workflows/pages.yml` compila y publica cada push a `main`.
Una sola vez: en el repo, Settings > Pages > Source: **GitHub Actions**.
Queda en `https://marcosgainza.github.io/puntonorte-landing/` (con cuenta gratis el repo tiene que ser público).

## Flujo de captación
1. El anuncio de Meta llega con UTMs. Para Capital usar `utm_campaign` con "cap" (o `?c=cap`) y el mensaje sale con `[PN-CAP]`; si no, `[PN-ER]`.
2. Formulario filtro de 3 preguntas (objetivo, pago, plazo) + nombre.
3. Se guarda una fila en Google Sheets (`scripts/google-sheets-leads.gs`) y se dispara `Lead` en el Pixel.
4. Se abre WhatsApp con las respuestas y la etiqueta. Lo atiende una persona.

## Textos a confirmar con Nicolás (supuestos míos)
- Sección "Hub" (src/components/Hub.astro): sale del PDF "PUNTO NORTE SGA". Supuse que SGA, seguimiento,
  seguridad, equipos, personal, frío y servicios compartidos ya están o van a estar para quien compra.
  Falta saber qué funciona hoy, qué se suma con las etapas y si tiene costo aparte (expensas o servicio).
- Ubicación: "Corredor Bioceánico", RN 168/12/18, puertos, aeropuertos y ferrocarril salen del mismo PDF.
- Del chat con Gemini (no verificado, no lo usé): altura 7 m, hormigón alisado, ducha, seguridad 24 hs,
  cerca del Parque Botánico, a ~5 min de Paraná.

## Antes de publicar (todo en `src/data/site.ts`)
- [ ] `whatsapp` y `phoneDisplay`: número real de quien atiende (wa.me sin el 9).
- [ ] `url` + `astro.config.mjs` + `public/robots.txt` + `public/llms.txt`: dominio final.
- [ ] `sheetsWebhook`: URL /exec del Apps Script.
- [ ] `meta.pixelId` y `meta.domainVerification`.
- [ ] `geo`: coordenadas exactas del predio.
- [ ] Fotos en `public/assets/images/` (ver LEEME.txt) y `public/assets/og-image.jpg`.
- [ ] Confirmar con Nicolás: anticipos y textos de ubicación. (Las cuotas van sin cantidad, decisión de Marcos.)
