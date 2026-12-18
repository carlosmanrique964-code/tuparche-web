// Servidor de firmas para Wompi (Cloudflare Worker, plan gratis).
// Guarda la clave de integridad de Wompi y firma cada pago que piden las páginas.
// Variables en Cloudflare: WOMPI_INTEGRITY (secreta), WOMPI_PUBLIC (llave pública pub_prod_...),
// ORIGENES (dominios permitidos separados por espacio).
export default {
  async fetch(req, env) {
    const origen = req.headers.get('Origin') || '';
    const permitidos = (env.ORIGENES || '').split(/\s+/).filter(Boolean);
    const cors = {
      'Access-Control-Allow-Origin': permitidos.includes(origen) ? origen : (permitidos[0] || ''),
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json'
    };
    if (req.method === 'OPTIONS') return new Response(null, {headers: cors});
    // Revisión rápida: GET muestra si las claves están puestas (sin revelarlas).
    if (req.method === 'GET') return new Response(JSON.stringify({ok: true, integridad: !!env.WOMPI_INTEGRITY, llave: !!env.WOMPI_PUBLIC, origenes: permitidos.length}), {headers: cors});
    if (req.method !== 'POST' || !permitidos.includes(origen))
      return new Response(JSON.stringify({error: 'no permitido'}), {status: 403, headers: cors});
    let d;
    try { d = await req.json(); } catch { return new Response(JSON.stringify({error: 'json'}), {status: 400, headers: cors}); }
    const monto = Math.round(Number(d.monto));
    const ref = String(d.referencia || '');
    if (!(monto >= 10000 && monto <= 50000000) || !/^[A-Za-z0-9_-]{6,60}$/.test(ref))
      return new Response(JSON.stringify({error: 'datos'}), {status: 400, headers: cors});
    const centavos = monto * 100;
    const texto = `${ref}${centavos}COP${env.WOMPI_INTEGRITY}`;
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
    const firma = [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
    return new Response(JSON.stringify({firma, centavos, llave: env.WOMPI_PUBLIC}), {headers: cors});
  }
};
