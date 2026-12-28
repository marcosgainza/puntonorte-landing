// Preguntas frecuentes: se muestran en la página y van al JSON-LD FAQPage (SEO + GEO).
export interface FaqItem {
  q: string;
  a: string;
}

export const faqs: FaqItem[] = [
  {
    q: '¿Qué es una ofi-bodega?',
    a: 'Es un galpón con oficina, baño y kitchenette, pensado para empresas que necesitan almacenar y operar mercadería y, a la vez, tener un espacio administrativo. En Punto Norte cada módulo tiene 400 m² cubiertos sobre un lote propio de 800 m².',
  },
  {
    q: '¿Qué tiene Punto Norte como hub logístico y tecnológico?',
    a: 'Además del galpón, el complejo suma un sistema de gestión de almacenes (SGA), seguimiento de mercadería, conectividad, seguridad activa y pasiva con vigilancia presencial y monitoreo, acceso restringido, racks para paletizado, autoelevadores y transpaletas, personal que recibe, controla y despacha la mercadería, frío controlado y servicios compartidos como salas de reuniones y áreas de descanso.',
  },
  {
    q: '¿Dónde está Punto Norte?',
    a: 'Sobre Acceso Norte (RN 168), a 3 minutos de la ciudad de Paraná, Entre Ríos, en el eje del corredor bioceánico, la ruta que conecta Argentina con Brasil, Paraguay y Chile. Tiene fácil acceso a las rutas RN 168, RN 12 y RN 18 y rápida conexión con puertos, aeropuertos y ferrocarril.',
  },
  {
    q: '¿Con cuánto se entra a un galpón en Punto Norte?',
    a: 'Con un anticipo que depende de la etapa: desde US$ 65.400 en los galpones 1 a 4, US$ 87.400 en los 5 a 8 y US$ 98.600 en los 9 a 12. El resto se paga hasta en 24 cuotas mensuales en dólares en los galpones 1 a 4, y hasta en 18 en los 5 a 12. Quien entra en la primera etapa tiene el anticipo y la cuota más bajos.',
  },
  {
    q: '¿Se puede pagar en cuotas?',
    a: 'Sí. El esquema es un anticipo (desde US$ 65.400 en la primera etapa) y el saldo hasta en 24 cuotas mensuales en dólares (18 en los galpones 5 a 12). El plan exacto se confirma por WhatsApp con un asesor.',
  },
  {
    q: '¿Qué renta puede dar un galpón?',
    a: 'La renta proyectada es de US$ 2.200 por mes por módulo. En la primera etapa equivale a cerca de 12% anual bruto en dólares sobre el valor de la unidad.',
  },
  {
    q: '¿Sirve para uso propio o solo para invertir?',
    a: 'Sirve para las dos cosas. Una empresa puede instalar ahí su depósito y oficina, y un inversor puede comprarlo para alquilarlo a empresas de logística, distribución o servicios.',
  },
  {
    q: '¿Cuántas unidades quedan disponibles?',
    a: 'La etapa 1 tiene 12 unidades (4.800 m²) y hoy están todas disponibles, incluido el módulo que ya está construido y se puede visitar. Las etapas 2 y 3 sumarán al menos 12.000 m² más.',
  },
];
