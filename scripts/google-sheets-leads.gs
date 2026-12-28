/**
 * Punto Norte · guardar leads de la landing en una planilla de Google.
 *
 * Cómo instalarlo (5 minutos):
 * 1. Crear una planilla nueva en Google Sheets (ej. "Punto Norte · Leads").
 * 2. Extensiones > Apps Script. Borrar lo que haya y pegar este archivo completo.
 * 3. Implementar > Nueva implementación > Tipo: Aplicación web.
 *      Ejecutar como: Yo.   Quién tiene acceso: Cualquier persona.
 * 4. Copiar la URL que termina en /exec y pegarla en src/data/site.ts -> sheetsWebhook.
 * 5. npm run build y volver a subir el sitio.
 *
 * Cada envío del formulario agrega una fila. La columna "Estado" queda para
 * que la persona que atiende WhatsApp marque: Nuevo / Contactado / Visita / Reserva / Descartado.
 */
var HEADERS = [
  'Fecha', 'Nombre', 'Ciudad', 'Unidad', 'Objetivo', 'Pago', 'Plazo', 'Calificado', 'Etiqueta',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'Página', 'Estado', 'Notas'
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var clean = function (v) { return String(v || '').slice(0, 300).replace(/^[=+\-@]/, "'$&"); };
    sheet.appendRow([
      new Date(), clean(d.nombre), clean(d.ciudad), clean(d.unidad), clean(d.objetivo), clean(d.pago), clean(d.plazo),
      clean(d.calificado), clean(d.etiqueta), clean(d.utm_source), clean(d.utm_medium),
      clean(d.utm_campaign), clean(d.utm_content), clean(d.utm_term), clean(d.fbclid),
      clean(d.pagina), 'Nuevo', ''
    ]);
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error');
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Punto Norte leads: OK');
}
