// MEDICIÓN DE VISITAS. Con ID vacío no se mide nada y no sale el aviso.
// ID: Google Analytics > Administrar > Flujos de datos > ID de medición (empieza con G-).
// Enlaces: ?v=fb03 = video 03 en Facebook; ?v=tt = perfil de TikTok. Redes: tt, fb, ig, yt.
// Para no contarte a ti: abre una vez fairvatex.com/?medir=no en cada equipo (?medir=si lo deshace).
window.medir = (() => {
  const ID = 'G-B7KWTHGK3B';
  const REDES = { tt: 'TikTok', fb: 'Facebook', ig: 'Instagram', yt: 'YouTube' };
  const lee = (c, k) => { try { return window[c].getItem(k) || ''; } catch { return ''; } };
  const pon = (c, k, x) => { try { window[c].setItem(k, x); } catch { /* navegación privada */ } };

  const q = new URLSearchParams(location.search);
  const llega = (q.get('v') || '').replace(/[^\w-]/g, '').slice(0, 20);
  if (llega) pon('sessionStorage', 'v', llega);
  const v = llega || lee('sessionStorage', 'v');
  const [, red = '', num = ''] = v.toLowerCase().match(/^(tt|fb|ig|yt)?(\d{1,3})?$/) || [];
  // Va escrito en el chat, para saber qué video vendió.
  const origen = !v ? '' : !red ? ` (video ${v})` : num ? ` (video ${num} de ${REDES[red]})` : ` (desde ${REDES[red]})`;

  if (/^(no|si)$/.test(q.get('medir') || '')) pon('localStorage', 'medir', q.get('medir'));
  const activo = !!ID && /(^|\.)fairvatex\.com$/.test(location.hostname);
  const quiere = () => lee('localStorage', 'medir') !== 'no';
  const aplica = () => { if (activo) window['ga-disable-' + ID] = !quiere(); };
  aplica();

  if (activo) {
    const c = { allow_google_signals: false, allow_ad_personalization_signals: false };
    if (llega) Object.assign(c, { campaign_source: red ? REDES[red].toLowerCase() : 'video', campaign_medium: 'social', campaign_name: num ? `video-${num}` : red ? 'perfil' : llega });
    gtag('config', ID, c);
    addEventListener('DOMContentLoaded', () => {
      const pie = document.querySelector('footer > div'); if (!pie) return;
      const p = document.createElement('p'), t = document.createElement('span'), b = document.createElement('button');
      const pinta = () => {
        t.textContent = quiere() ? 'Contamos las visitas con Google Analytics para mejorar la página. No vemos tu nombre ni tu teléfono. ' : 'Tus visitas no se cuentan. ';
        b.textContent = quiere() ? 'No contar las mías' : 'Volver a contarlas';
      };
      p.style.cssText = 'font-size:13px;margin-top:12px';
      b.type = 'button'; b.style.cssText = 'font:inherit;color:inherit;background:none;border:0;padding:8px 0;text-decoration:underline;cursor:pointer';
      b.onclick = () => { pon('localStorage', 'medir', quiere() ? 'no' : 'si'); aplica(); pinta(); };
      pinta(); p.append(t, b); pie.append(p);
    });
  }

  const evento = (nombre, m, extra) => activo && gtag('event', nombre, { send_to: ID, items: [{ item_id: m.id, item_name: m.nombre, item_category: m.tipo, ...extra }] });
  return {
    v, origen,
    abre: m => evento('view_item', m),
    // En Analytics sale como «añadido al carrito»: aquí significa que tocó «Pedir por WhatsApp».
    pide: (m, talla, n) => evento('add_to_cart', m, { item_variant: talla || 'No sabe su talla', quantity: n })
  };
})();
