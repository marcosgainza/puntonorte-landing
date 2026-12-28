// =============================================================
// Datos centrales de Punto Norte. Fuente única de verdad para la UI
// y para el SEO/GEO (meta tags, Open Graph y JSON-LD).
// Los campos marcados PENDIENTE hay que completarlos antes de publicar.
// =============================================================

export const site = {
  name: 'Punto Norte',
  tagline: 'Complejo de galpones en el Acceso Norte de Paraná.',
  description:
    'Hub logístico y tecnológico en Acceso Norte (RN 168), Paraná, Entre Ríos: ofi-bodegas de 400 m² en lotes de 800 m² con gestión de almacenes (SGA), seguimiento de mercadería, seguridad y personal. Financiado: anticipo desde US$ 65.400 y saldo hasta en 24 cuotas mensuales en dólares, con renta proyectada de US$ 2.200 por mes.',
  // PENDIENTE: dominio final (también en astro.config.mjs).
  url: 'https://puntonorteparana.com.ar',
  locale: 'es-AR',

  // --- Contacto ---
  // PENDIENTE: número de WhatsApp de la persona que atiende.
  // Formato wa.me para Argentina: 54 + característica + número, SIN el 9 (igual que en B&B).
  whatsapp: '5434300000000',
  phoneDisplay: '+54 9 343 000-0000',

  // --- Ubicación (SEO local + GEO) ---
  address: 'Acceso Norte (RN 168)',
  city: 'Paraná',
  region: 'Entre Ríos',
  regionCode: 'AR-E',
  country: 'AR',
  // PENDIENTE: coordenadas exactas del predio. Por ahora, Acceso Norte aprox.
  geo: { lat: -31.7032, lng: -60.5196 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Acceso+Norte+RN+168+Paran%C3%A1+Entre+R%C3%ADos',

  social: {
    instagram: 'https://www.instagram.com/puntonorteparana/',
  },

  // --- Captación ---
  // URL del Web App de Google Apps Script que guarda cada lead en la planilla
  // (ver scripts/google-sheets-leads.gs). Vacío = el formulario igual abre WhatsApp.
  sheetsWebhook: '',

  // Etiqueta que viaja en el primer mensaje de WhatsApp para saber de qué campaña vino.
  // Se elige por URL: ?c=cap o utm_campaign que contenga "cap" -> PN-CAP; si no, PN-ER.
  campaignTags: { default: 'PN-ER', cap: 'PN-CAP' },

  meta: {
    // PENDIENTE: ID del Pixel / conjunto de datos de Meta para Punto Norte.
    pixelId: '',
    domainVerification: '',
  },
};

// Escalera de precios (Ejecutivo PN / Brochure PN).
export const stages = [
  {
    id: 'maduracion',
    name: 'Etapa Maduración',
    units: 'Galpones 1 a 4',
    price: 219000,
    downPayment: 65400,
    cuotas: 24,
    balance: 153600,
    gain: 110000,
    yieldPct: '12%',
    highlight: true,
  },
  {
    id: 'consolidacion',
    name: 'Etapa Consolidación',
    units: 'Galpones 5 a 8',
    price: 289000,
    downPayment: 87400,
    cuotas: 18,
    balance: 201600,
    gain: 40000,
    yieldPct: '9,1%',
    highlight: false,
  },
  {
    id: 'final',
    name: 'Etapa Final',
    units: 'Galpones 9 a 12',
    price: 329000,
    downPayment: 98600,
    cuotas: 18,
    balance: 230400,
    gain: 0,
    yieldPct: '8%',
    highlight: false,
  },
];

export const rentMonthly = 2200;

// Decisión de Marcos: en la página va "anticipo + saldo hasta en N cuotas mensuales", sin total ni valor de cuota.
// Cuotas según el brochure (pág. 2): 24 en galpones 1 a 4, 18 en galpones 5 a 12.
// El precio final (price) NO se muestra en la página por decisión de Marcos: solo anticipo y cuotas.

export const specs = [
  { k: '400 m²', v: 'cubiertos por módulo' },
  { k: '800 m²', v: 'de lote propio' },
  { k: '12', v: 'unidades en etapa 1' },
  { k: 'RN 168', v: 'frente a Acceso Norte' },
];

export const usd = (n: number) => 'US$ ' + n.toLocaleString('es-AR');
