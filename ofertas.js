// BANNERS DE OFERTAS
// Para cambiar las ofertas, edita esta lista. Cada banner se muestra solo entre "desde" y "hasta".
// Campos: titulo, texto, boton (texto del botón), mensaje (lo que se escribe en WhatsApp al tocarlo),
//         enlace (opcional: si se pone, el botón abre esa parte de la página en vez de WhatsApp, por ejemplo '#morros-922'),
//         imagen (opcional: ruta de una foto, por ejemplo 'fotos/banners/navidad.jpg'), desde, hasta (AAAA-MM-DD).
window.OFERTAS = [
  {
    titulo: 'Diciembre frente al mar desde $380.000 la noche',
    texto: 'Del 13 al 21 de diciembre: Portovento (2 alcobas) a $380.000 y Morros 922 (1 alcoba) a $390.000. IVA incluido.',
    boton: 'Separar mis fechas',
    mensaje: 'Hola, vi la oferta de diciembre frente al mar. ¿Qué fechas tienen disponibles?',
    imagen: 'fotos/portovento/07.jpg',
    desde: '2026-12-01', hasta: '2026-12-20'
  },
  {
    titulo: 'Quédate una semana y te damos 10%',
    texto: 'Por 7 noches o más, 10% de descuento. Por un mes o más, 20%.',
    boton: 'Cotizar una semana',
    mensaje: 'Hola, quiero cotizar una semana o más con el descuento.',
    imagen: 'fotos/morros-922/05.jpg',
    desde: '2026-12-01', hasta: '2027-12-31'
  },
  {
    titulo: 'Vacaciones de mitad de año: separa con una noche',
    texto: 'Del 14 de junio al 18 de julio, desde $430.000 la noche. Asegura tus fechas con el valor de una noche.',
    boton: 'Separar vacaciones',
    mensaje: 'Hola, quiero separar fechas para las vacaciones de mitad de año.',
    imagen: 'fotos/portovento/03.jpg',
    desde: '2026-12-01', hasta: '2027-07-10'
  },
  {
    titulo: 'Nuevo: Morros 922, vista al amanecer',
    texto: '1 alcoba con balcón frente a la playa, para hasta 4 personas, desde $320.000 la noche.',
    boton: 'Ver Morros 922',
    mensaje: 'Hola, quiero información de Morros 922.',
    enlace: '#morros-922',
    imagen: 'fotos/morros-922/04.jpg',
    desde: '2026-12-01', hasta: '2027-03-31'
  },
  {
    titulo: 'Reserva directo y ahórrate la comisión',
    texto: 'Mismo apartamento, mismas fotos, mismo precio por noche… pero sin la tarifa de servicio de las plataformas. Te atendemos nosotros por WhatsApp.',
    boton: 'Quiero reservar directo',
    mensaje: 'Hola, quiero reservar directo sin comisiones. ¿Qué tienen disponible?',
    imagen: 'fotos/morros-922/18.jpg',
    desde: '2026-12-01', hasta: '2027-12-31'
  },
  {
    // Entra cuando se acaba el de diciembre, para que siempre haya 5
    titulo: 'Escápate entre semana: desde 1 noche',
    texto: 'Llega de domingo a jueves y quédate solo una noche si quieres. Playa tranquila, piscina y cero trancones.',
    boton: 'Ver fechas entre semana',
    mensaje: 'Hola, quiero una escapada entre semana. ¿Qué fechas tienen?',
    imagen: 'fotos/portovento/12.jpg',
    desde: '2026-12-21', hasta: '2027-12-31'
  }
];

// REDES SOCIALES: pega aquí los enlaces cuando estén creadas. Si quedan vacíos, no se muestran.
window.REDES = {
  facebook: 'https://www.facebook.com/profile.php?id=61597612083444',
  instagram: 'https://www.instagram.com/tuapartamento.cartagena/'
};
