// Firma de integridad de Wompi (Netlify Function). Mismo trabajo que wompi-firma.js.
// Variables de entorno en Netlify: WOMPI_INTEGRITY (secreta), WOMPI_PUBLIC (pub_prod_...),
// ORIGENES (dominios permitidos separados por espacio).
import worker from '../../wompi-firma.js';

export default async (req) => worker.fetch(req, {
  WOMPI_INTEGRITY: process.env.WOMPI_INTEGRITY,
  WOMPI_PUBLIC: process.env.WOMPI_PUBLIC,
  ORIGENES: process.env.ORIGENES
});

export const config = {path: '/firma'};
