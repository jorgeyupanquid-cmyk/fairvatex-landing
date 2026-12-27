/* El cliente cuenta cómo le quedó. Se le manda /quedo.html?r=CODIGO con el código que venía en su pedido de WhatsApp. */
{
const $ = id => document.getElementById(id), r = (new URLSearchParams(location.search).get('r') || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), dir = window.CATALOGO.registro;
const di = (tit, txt) => { $('q-tit').textContent = tit; $('q-txt').textContent = txt; $('q-tit').focus(); };
const botones = (dato, l) => { $('q-bts').innerHTML = l.map(([v, t]) => `<button type="button" data-${dato}="${v}">${t}</button>`).join(''); };
const manda = async d => { for (const b of $('q-bts').children) b.disabled = true; let c = 0; try { c = (await fetch(dir + '/resultado', { method: 'POST', body: JSON.stringify({ r, ...d }) })).status; } catch { /* sin internet */ } for (const b of $('q-bts').children) b.disabled = false; return c; };
const malo = c => c === 404 || c === 400 ? (botones('n', []), di('No encontramos ese código', 'Revisa el enlace que te mandamos o cuéntanos por WhatsApp cómo te quedó.')) : $('q-txt').textContent = 'No se pudo guardar. Revisa tu internet y toca otra vez.';
const fin = () => { botones('n', []); di('¡Gracias!', 'Con tu respuesta recomendamos mejor las tallas.'); };
let quedo;
$('q-bts').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.q) { quedo = b.dataset.q; const c = await manda({ quedo }); if (c !== 204) return malo(c); if (quedo === 'bien') return fin(); botones('d', [['cuello', 'Cuello'], ['pecho', 'Pecho'], ['barriga', 'Barriga'], ['mangas', 'Mangas'], ['largo', 'Largo']]); return di(quedo === 'chica' ? '¿Dónde te queda chica?' : '¿Dónde te queda grande?', 'Toca la parte que más se nota.'); }
  if (b.dataset.d) { const c = await manda({ quedo, donde: b.dataset.d }); if (c !== 204) return malo(c); fin(); }
};
if (!dir || r.length !== 8) malo(404);
}
