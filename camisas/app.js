{
const C = window.CATALOGO, marca = document.body.dataset.marca || 'Duvalier'; // excelente.html lleva data-marca="Excelente"
if (marca === 'Excelente') C.modelos = C.excelente;
const $ = id => document.getElementById(id);
const soles = n => 'S/ ' + n.toFixed(2).replace(/\.00$/, '');
const wa = t => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t + medir.origen)}`;
const tabla = (cab, filas) => `<table><thead><tr>${cab.map(t => `<th>${t}</th>`).join('')}</tr></thead><tbody>${filas.map(f => `<tr>${f.map(d => `<td>${d}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

// ---------- Catálogo (solo en la portada)
if ($('rejilla')) {
  const precio = m => m.precio == null ? 'Precio por WhatsApp' : `${soles(m.precio)} por unidad`;
  const filtros = [
    ['todas', 'Todas'], ['tipo:lisa', 'Lisas'], ['tipo:rayas', 'A rayas'], ['tipo:cuadros', 'A cuadros'], ['tipo:cuello', 'Cuello blanco'], ['manga:corta', 'Manga corta'],
    ['color:blanco', 'Blancas', '#fff'], ['color:celeste', 'Celestes', '#8fc1ea'], ['color:azul', 'Azules', '#26407a'],
    ['color:oscuro', 'Oscuras', '#26242c'], ['color:gris', 'Grises', '#a3a6ad'], ['color:lila', 'Lilas', '#b3a5de'],
    ['color:rosado', 'Rosadas', '#ee9db6'], ['color:rojo', 'Rojas y coral', '#a02a3f'], ['color:verde', 'Verdes y turquesas', '#4db8b0'],
    ['color:amarillo', 'Amarillas y vainilla', '#f0d396'], ['color:marron', 'Marrones', '#a5846f']
  ];
  let filtro = 'todas';
  const pasa = m => { const [k, x] = filtro.split(':'); return !x || m[k] === x; };
  const pinta = () => {
    for (const b of $('filtros').children) b.setAttribute('aria-pressed', b.dataset.f === filtro);
    $('rejilla').innerHTML = C.modelos.filter(pasa).map((m, i) =>
      `<button type="button" data-m="${m.id}"><img src="/camisas/img/${m.id}.webp" alt="Camisa ${marca} ${m.nombre.toLowerCase()}" width="640" height="800"${i > 3 ? ' loading="lazy"' : ''}><h2>${m.nombre}</h2><p>Modelo ${m.id}${m.precio == null ? '' : ` · <b>${soles(m.precio)}</b>`}</p></button>`).join('');
  };
  $('filtros').innerHTML = filtros.filter(([k]) => { const [c, x] = k.split(':'), n = C.modelos.filter(m => m[c] === x).length; return !x || (n && n < C.modelos.length); }).map(([k, t, c]) => `<button type="button" data-f="${k}">${c ? `<i style="background:${c}"></i>` : ''}${t}</button>`).join('');
  $('filtros').onclick = e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filtro = b.dataset.f; pinta();
    if ($('rejilla').getBoundingClientRect().top < 0) scrollTo({ top: $('rejilla').offsetTop - 72 });
  };
  $('total').textContent = (marca === 'Excelente' ? `${C.modelos.length} colores, todos a ${soles(C.precios.lisa)}. Tallas S a XL, manga larga. Toca uno y pídelo por WhatsApp.` : `${C.modelos.length} modelos de camisas de vestir. Un solo color: ${soles(C.precios.lisa)}. Oxford, a rayas y con diseño: ${soles(C.precios.rayas)}. Toca una y pídela por WhatsApp.`).replace(/S\/ /g, 'S/\u00a0');

  let act, talla = '', sugerida = '', ref = '', probada = false;
  const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', codigo = () => [...crypto.getRandomValues(new Uint8Array(8))].map(x => LETRAS[x % 32]).join(''); // sin I, O, 0 ni 1
  const campo = (id, texto, a, b, ej) => `<label for="${id}">${texto}<input id="${id}" type="number" inputmode="decimal" min="${a}" max="${b}" step="0.5" placeholder="${ej}"></label>`;
  const mide = `<div class="mide" id="f-mide" hidden><p>Te recomendamos una</p>${campo('f-cm', 'Cuello en cm. Abre una camisa que te quede bien y mide del centro del botón al centro del ojal.', 30, 55, 39)}${C.registro ? `<div class="par">${campo('f-est', 'Tu estatura en cm', 120, 220, 170)}${campo('f-peso', 'Tu peso en kg', 35, 250, 72)}</div>
    <label class="ok"><input type="checkbox" id="f-ok"><span>Guarden mis medidas con el código de este pedido, para recomendar mejor las tallas. Es opcional. <a href="/privacidad.html" target="_blank">Privacidad</a></span></label>` : ''}<p id="f-tu" role="status"></p></div>`;
  const vista = (src, pie) => {
    $('f-img').src = `/camisas/img/${src}.webp`; $('f-img').alt = pie ? `${act.nombre}. ${pie}` : act.nombre; $('f-pie').textContent = pie; $('f-pie').hidden = !pie;
    for (const b of $('f-vistas').children) b.setAttribute('aria-pressed', b.dataset.s === src);
  };
  const cuantas = () => Math.max(1, Math.min(999, parseInt($('f-cant').value, 10) || 1));
  const enlace = () => {
    const t = talla, n = cuantas(), p = act.precio == null ? '' : ` Precio: ${soles(act.precio)}${n === 1 ? '' : ' cada una'}.`;
    $('f-pedir').href = wa(`Hola, quiero ${n} ${n === 1 ? 'camisa' : 'camisas'}${marca === 'Duvalier' ? '' : ' ' + marca} modelo ${act.id} «${act.nombre}»${t ? `, talla ${t}` : '. Ayúdenme con la talla'}.${p}${probada ? ' Me la probé en la web.' : ''} ¿Hay stock?${C.registro ? ` Código ${ref}.` : ''}`);
  };
  $('rejilla').onclick = e => { const b = e.target.closest('[data-m]'); if (b) abre(b.dataset.m); };
  const abre = window.abreFicha = (id, yaProbada = false) => {
    act = C.modelos.find(m => m.id === id); probada = yaProbada; $('ficha').dataset.m = id;
    $('f-nombre').textContent = act.nombre;
    $('f-detalle').textContent = `Modelo ${act.id}. ${precio(act)}.`;
    const vs = [[act.id, 'Camisa', ''], ...(act.puesta ? [[act.puesta, 'Puesta', 'Modelo creado por IA']] : [])];
    $('f-vistas').innerHTML = vs.length < 2 ? '' : vs.map(([s, t, p]) => `<button type="button" data-s="${s}" data-p="${p}">${t}</button>`).join('');
    const op = (v, t) => `<button type="button" data-t="${v}" aria-pressed="${!v}">${t}</button>`;
    talla = sugerida = ''; ref = codigo();
    $('f-talla').innerHTML = '<p>Elige tu talla, en letra o en número de cuello</p>' + (act.tallas || C.tallas).map(([l, ns]) =>
      `<div>${op(`${l} (${ns.join(' a ')})`, `<b>${l}</b>`)}<span>=</span>${ns.map(n => op(`${n} (${l})`, n)).join('')}</div>`).join('') + `<div>${op('', 'No sé mi talla')}</div>${mide}`;
    $('f-cant').value = 1;
    vista(vs[0][0], vs[0][2]); enlace(); $('ficha').showModal(); medir.abre(act);
  };
  $('f-vistas').onclick = e => { const b = e.target.closest('[data-s]'); if (b) vista(b.dataset.s, b.dataset.p); };
  $('f-talla').onclick = e => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    talla = b.dataset.t; $('f-mide').hidden = !!talla && !['f-cm', 'f-est', 'f-peso'].some(numero); // si ya se midió, sus medidas se quedan aunque elija otra
    resalta(); if (!talla) $('f-cm').focus();
  };
  const numero = id => parseFloat(($(id)?.value || '').replace(',', '.')) || null;
  const resalta = () => { for (const x of $('f-talla').querySelectorAll('[data-t]')) x.setAttribute('aria-pressed', x.dataset.t === talla); enlace(); };
  // Recomendación con el cuello: el número es su contorno en pulgadas (15½ = 39,4 cm) y se busca el más cercano.
  // Con estatura y peso todavía no se recomienda: se guardan para armar ese cálculo cuando haya suficientes ventas.
  $('f-talla').oninput = e => {
    if (e.target.type !== 'number') return; const cm = numero('f-cm'), T = (act.tallas || C.tallas).flatMap(([l, ns]) => ns.map(n => [l, n, (parseFloat(n) + (n.includes('½') ? .5 : 0)) * 2.54]));
    let t = '', antes = sugerida; sugerida = '';
    if (cm >= 25) { const [l, n, c] = T.reduce((a, b) => Math.abs(b[2] - cm) < Math.abs(a[2] - cm) ? b : a); if (Math.abs(c - cm) <= .8) { sugerida = `${n} (${l})`; t = `Te recomendamos la ${l}, cuello ${n}. Si prefieres otra, elígela arriba.`; } else t = 'No tenemos esa medida en la web. Escríbenos y te ayudamos.'; }
    else if (!cm && numero('f-est') && numero('f-peso')) t = 'Con el cuello te la decimos al instante. Si no puedes medirlo, te ayudamos por WhatsApp.';
    $('f-tu').textContent = t; if (e.target.id === 'f-cm' && (!talla || talla === antes)) talla = sugerida; resalta();
  };
  // Al pedir, se anota la talla con un código que también va en el mensaje. Las medidas, solo si el cliente marca la casilla.
  const anota = () => {
    if (!C.registro) return; const si = !!$('f-ok')?.checked;
    const d = { r: ref, modelo: act.id, talla, como: talla ? (sugerida === talla ? 'medida' : 'directa') : 'no sabe', cantidad: cuantas(), ...(si && { acepta: true, sugerida, cuello: numero('f-cm'), estatura: numero('f-est'), peso: numero('f-peso') }) };
    fetch(C.registro + '/pedido', { method: 'POST', body: JSON.stringify(d), keepalive: true }).catch(() => {}); // si falla, el pedido sigue igual
  };
  $('f-cant').oninput = enlace;
  $('f-pedir').addEventListener('click', () => { medir.pide(act, talla, cuantas()); anota(); });
  $('f-cerrar').onclick = () => $('ficha').close();
  $('ficha').onclick = e => { if (e.target === $('ficha')) $('ficha').close(); };
  pinta();
}

// ---------- Tablas de las páginas aparte: solo salen cuando hay datos
if ($('medidas') && C.medidas.length) $('medidas').innerHTML = tabla(['Talla', 'Cuello', 'Pecho', 'Largo', 'Manga'], C.medidas.map(m => [m.talla, m.cuello, m.pecho, m.largo, m.manga]));
if ($('escala') && C.mayor.length) $('escala').innerHTML = tabla(['Cantidad', 'Precio por camisa'], C.mayor.map(m => [`Desde ${m.desde}`, soles(m.precio)]));

const textos = {
  mayor: 'Hola, quiero camisas por mayor para revender. Cantidad aproximada: ___. Ciudad: ___.',
  empresa: 'Hola, quiero cotizar camisas con logo bordado para mi empresa. Cantidad: ___.',
  talla: 'Hola, quiero saber mi talla de camisa. Mis medidas en cm son: cuello ___, pecho ___.',
  envio: 'Hola, quiero saber el envío de camisas a ___.',
  general: 'Hola, vengo de la página de camisas.'
};
for (const a of document.querySelectorAll('[data-wa]')) { a.href = wa(textos[a.dataset.wa]); a.target = '_blank'; a.rel = 'noopener'; }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="https://wa.me/"]'); if (a) gtag('event', 'contacto_whatsapp', { origen: a.dataset.wa || a.id, video: medir.v || 'directo' }); });

if (location.hostname === 'localhost' && $('aviso')) { // aviso solo para el dueño, nunca en la web publicada
  const sp = C.modelos.filter(m => m.precio == null).length;
  const f = [sp && `precio de ${sp} modelos`, !C.mayor.length && 'precios por mayor', !C.medidas.length && 'tabla de medidas'].filter(Boolean);
  $('aviso').textContent = 'Vista previa en tu PC.' + (f.length ? ' Falta: ' + f.join(', ') + '.' : ''); $('aviso').hidden = false;
}
}
