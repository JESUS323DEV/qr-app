/* En qué pestaña abre una miniweb según la dirección: mostraq.es/aroma?p=menu abre directamente el menú (para un segundo QR, por ejemplo en las mesas).
   Sin ?p, o con uno que no corresponde a ninguna pestaña de esa miniweb, abre en la primera, como siempre. */

// Las palabras que se pueden poner en la dirección y los tipos de pestaña que abre cada una (el primero que tenga la miniweb)
const TIPOS = {
  inicio: ['inicio'],
  menu: ['menu', 'servicios'],
  carta: ['menu', 'servicios'],
  ofertas: ['menu', 'servicios'],
  servicios: ['servicios', 'menu'],
  horario: ['horario'],
  reservar: ['reservar', 'cita'],
  cita: ['cita', 'reservar'],
}

// "Menú" y "menu" valen igual
const limpiar = texto => String(texto ?? '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export function pestanaDeEntrada(pestanas = [], pedido = null) {
  const palabra = limpiar(pedido)
  if (!palabra) return 0
  for (const tipo of TIPOS[palabra] ?? [palabra]) {
    const i = pestanas.findIndex(p => p?.tipo === tipo)
    if (i !== -1) return i
  }
  return 0
}
